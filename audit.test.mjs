// Check the learner-facing content against the same Lean worker and library
// shipped to Pages. This is separate from checking the official solutions.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {levels} from './dist/course/compiled.mjs';
import {createNodeChecker} from 'lean4bricks/scripts/lean-node.mjs';
import {makeProofChecker} from './dist/proof.js';
import {traceImport} from './dist/runtime/trace-import.mjs';
import {studyHints} from './dist/ui/study-hints.js';
import {localizeLevel} from './dist/i18n/courses/index.js';
import {samples} from './scripts/review.mjs';
import {useTactic} from 'lean4bricks/runtime/use.js';
import {sequence} from './scripts/curriculum.mjs';
import {worlds} from './scripts/source.mjs';

const course=levels.filter(l=>l.gameId==='proofs');
const source=worlds.flatMap(w=>w.levels);
const library=course[0].authoredCourse.library;
const idFor=key=>'proofs-'+key;
const byId=new Map(course.map((l,i)=>[l.id,i]));
const levelFor=key=>course[byId.get(idFor(key))];
const rows=[];
for (const name of ['01-06','07-13','14-17']) {
  const text=await readFile('audit/worlds-'+name+'.md','utf8');
  for(const row of text.split('\n').filter(line=>/^\| \d+-\d+ \|/.test(line))){
    const cells=row.split('|').slice(1,-1).map(cell=>cell.trim());
    assert.equal(cells.length,5,row);
    assert.ok(cells.slice(1).every(cell=>cell.length>7),row);
    rows.push(cells[0]);
  }
}
assert.deepEqual(rows,source.map(s=>s.key),'Review rows in source order');
assert.equal(rows.length,158);
assert.equal(library.levels.length,180);
let reviewCount=0;
for(const [i,level] of course.entries()){
  for(const id of level.reviewIds){
    assert.ok(byId.get(id)<i,level.id+' links to missing or later '+id);
    reviewCount++;
  }
  const banned=[...sequence[i].s.matchAll(/^DisabledTheorem (.+)$/gm)].flatMap(m=>m[1].trim().split(/\s+/u));
  assert.deepEqual(level.disabledTheorems,banned,level.id);
  for (const name of banned) assert.ok(!library.levels[i].theorems.includes(name));
  if(level.withoutChoice) assert.ok(!library.levels[i].theorems.some(t=>t.startsWith('Classical.')));
  if(level.id==='proofs-10-specialize') assert.ok(!level.blocks.some(b=>b.args?.includes('general (P ∨ Q)')));
  for(const b of level.blocks) {
    const op=b.code.split(' ')[0];
    assert.ok(Object.hasOwn(level.tacticSamples,op),level.id+' needs an independent sample for '+op);
    if(op==='use')assert.match(level.prelude,/macro "use /u);
  }
}
assert.equal(course.flatMap(l=>l.disabledTheorems).length,8);
console.log(rows.length,'review rows,',reviewCount,'review links, 8 original restrictions');

const worker=await createNodeChecker();
const check=makeProofChecker(worker.check);
let proofs=0,helpStates=0,lookups=0;
try {
  const examples=await worker.check(traceImport+useTactic+'\nset_option linter.all false\n'+Object.values(samples).join('\n\n')+'\n');
  assert.equal(examples.ok,true,JSON.stringify(examples.diagnostics));
  console.log(Object.keys(samples).length,'independent Lean examples checked');
  // Batch lookups only when the entire Lean prelude is identical.
  const contexts=new Map();
  for(const page of library.levels){
    const level=course[byId.get(page.id)];
    const group=contexts.get(level.prelude)??new Set();
    for(const name of [...page.definitions,...page.theorems]){
      if(/^[A-Za-z]+\.[A-Za-z_]+$/u.test(name))group.add(name);
      if(name==='Nat')group.add('ℕ');
    }
    contexts.set(level.prelude,group);
  }
  for(const [prelude,names] of contexts) {
    if(!names.size)continue;
    const lines=[...names].map(name=>'#check '+name);
    const result=await worker.check(traceImport+prelude+'\n'+lines.join('\n')+'\n');
    assert.equal(result.ok,true,JSON.stringify(result.diagnostics.filter(d=>d.severity==='error')));
    for(const name of names) {
      assert.ok(result.diagnostics.some(d=>d.severity==='info'&&(d.message.startsWith(name) || (name==='ℕ'&&d.message.startsWith('Nat')))),name);
      lookups++;
    }
  }
  console.log(lookups,'qualified name checks in',contexts.size,'environments');

  // Direct references, dotted syntax, and proof terms assembled by automation.
  // The two And helpers are intentionally not provided until after their lessons.
  for (const [id,body] of [
    ['5-3','exact And.symm'],['5-3','intro h\nexact h.symm'],
    ['5-6','exact And.curry h'],['5-7','exact And.uncurry h'],
    ['11-4','exact Eq.symm p'],['11-4','exact p.symm'],
    ['11-5','exact Eq.trans p q'],['11-5','exact p.trans q'],
    ['16-7','intro n\nexact ⟨rfl, Nat.zero_add n⟩'],
    ['16-8','intro m n\nexact ⟨rfl, Nat.succ_add m n⟩'],
    ['16-9','exact Nat.add_comm'],['16-9','intro m n\nrw [Nat.add_comm]']
  ]) {
    const level=levelFor(id);
    const result=await check(level,body,undefined,{steps:body.split('\n')});
    assert.equal(result.ok,false,id+' accepted '+body);
    if(!['5-6','5-7'].includes(id)) assert.equal(result.blockedTheorem,level.disabledTheorems[0],id);
    proofs++;
  }
  for(const [id,body] of [
    ['2-6','exact f a'], ['4-4','intro pair\nconstructor\nexact pair.2\nexact pair.1'],
    ['5-4','constructor\nexact And.symm\nexact And.symm'],
    ['11-4','rw [← p] -- Eq.symm is the theorem being established'],
    ['11-5','rw [p, q]'], ['14-7','intro x y p\napply gf_is_inj\nexact congrArg g p'],
    ['16-5','funext n\ninduction n\nrfl\nrfl'],
    ['16-8','intro m n\nconstructor\nrfl\ninduction n\nrfl\nrw [add_succ]\nrename_i k hk\nrw [hk]\nrw [← add_succ]\nrfl'],
    ['16-9','intro m n\ninduction m\nrw [zero_add]\nrfl\nrename_i k hk\nrw [succ_add, hk, add_succ]'],
    ['16-11','intro h\nrcases h with ⟨n, hn⟩\ncases hn'],
    ['17-1','intro flag\nexact Unit']
  ]) {
    const result=await check(levelFor(id),body,undefined,{steps:body.split('\n')});
    assert.equal(result.ok,true,id+' '+JSON.stringify(result.diagnostics));
    proofs++;
  }
  const expectedAxioms=new Map([
    ['9-notNotEM',[]],['10-decidable',[]],['10-6',[]],['17-6',[]],
    ['10-1',['propext','Classical.choice','Quot.sound']],
    ['14-rightInverse',['Classical.choice']],['14-13',['Quot.sound']]
  ]);
  for(const level of course) {
    for(const other of level.solutions.slice(1)){
      assert.ok(other.note.en && other.note.zh);
      const result=await check(level,other.proof,undefined,{steps:other.proof.split('\n')});
      assert.equal(result.completion,'proof',level.id+' alternate route');
      proofs++;
    }
    const steps=level.fixtures.valid[0].split('\n');
    const full=await check(level,steps.join('\n'),undefined,{steps});
    assert.equal(full.completion,'proof',level.id);
    assert.match(full.leanTerm,/brickChallenge/,level.id);
    assert.match(full.axiomReport,/brickChallenge/,level.id);
    assert.doesNotMatch(full.axiomReport,/sorryAx/);
    const key=level.id.slice(7);
    if(expectedAxioms.has(key)){
      const actual=full.axiomReport.match(/\[([^\]]*)\]/u)?.[1].split(',').map(s=>s.trim())??[];
      assert.deepEqual(actual.sort(),expectedAxioms.get(key).sort(),level.id+' teaching note on axioms');
      expectedAxioms.delete(key);
    }
    proofs++;
    for(const language of ['zh','en']){
      const item=localizeLevel(level,{language,structure:{levels:{}}});
      for(let i=1;i<steps.length;i++){
        const state={incomplete:true,goalStates:full.stepGoals[i]};
        const prefix=steps.slice(0,i).join('\n');
        const tips=studyHints(item,prefix,state,0,language);
        const at=level.id+' '+language+' step '+(i+1);
        assert.deepEqual(tips.map(t=>t.anchor),['stage','toolbox'],at);
        assert.ok(tips.every(t=>t.text.trim()&&!t.text.includes('undefined')),at);
        assert.notEqual(tips[0].text,item.hints[0].text,at+' repeats the initial hint');
        if(language==='en') assert.doesNotMatch(tips.map(h=>h.text).join(' '),/\p{Script=Han}/u,at);
        if(state.goalStates.length>1){
          const preview=studyHints(item,prefix,state,1,language);
          assert.equal(preview.length,1,at);
          assert.match(preview[0].text,/first goal|第一个目标/u,at);
        }
        helpStates++;
      }
    }
  }
  assert.equal(expectedAxioms.size,0);
  console.log(proofs,'Wasm proof checks and',helpStates,'intermediate bilingual hint pairs');
} finally { await worker.dispose(); }

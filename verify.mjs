import {sequence} from './scripts/curriculum.mjs';
import {worlds} from './scripts/source.mjs';
import {readFile} from 'node:fs/promises';
import {localizeLevel, appliesCourseHint} from 'lean4bricks/i18n/courses/index.js';
import {localTerms} from 'lean4bricks/ui/tactic-toolbox.js';
import assert from 'node:assert/strict';
import { levels } from './course/compiled.mjs';
import { createNodeChecker } from 'lean4bricks/scripts/lean-node.mjs';
import { makeProofChecker } from 'lean4bricks/proof.js';
import { builtInStep, choices, blocksFromSource, serializeSteps } from 'lean4bricks/ui/model.js';

const checker = await createNodeChecker();
const check = makeProofChecker(checker.check);
let count = 0;
try {
  const byId = new Map(levels.map(level => [level.id, level]));
  assert.equal(byId.size, levels.length, 'Duplicate level IDs');
  const course=levels.filter(l=>l.gameId==='proofs');
  const source=worlds.flatMap(w=>w.levels);
  assert.equal(course.length,180);
  const original=course.filter(l=>!l.supplement);
  assert.equal(original.length,158);
  assert.equal(course.filter(l=>l.supplement).length,22);
  assert.deepEqual(course.map(l=>l.id),sequence.map(l=>'proofs-'+l.key));
  assert.equal(course[0],levels[0]);
  assert.deepEqual(original.map(l=>l.upstreamFile).sort(),source.map(s=>s.path).sort());
  for(const s of source) assert.equal(byId.get('proofs-'+s.key).upstreamFile,s.path);
  assert.equal(new Set(course.map(l=>l.worldId)).size,17);
  assert.equal(course.filter(l=>l.theoremHeader.startsWith('def brickChallenge ')).length,60);
  assert.equal(course.filter(l=>l.theoremHeader.startsWith('theorem brickChallenge ')).length,120);
  assert.equal(course.filter(l=>l.solutions.length>1).length,42);
  const graph=course[0].authoredCourse.graph;
  assert.equal(graph.edges.length,21);
  assert.deepEqual(graph.edges,worlds.flatMap(w=>w.prerequisites.map(k=>[k,w.id])));
  assert.equal(original.reduce((n,l)=>n+l.originalLesson.hints.length,0),361);
  assert.equal(await readFile('dist/LICENSE-original','utf8'),await readFile('upstream/LICENSE','utf8'));
  assert.equal(await readFile('dist/course/proofs.mjs','utf8'),await readFile('course/proofs.mjs','utf8'));
  const warmups = Array.from({length:6}, (_,i) => 'warmup-' + (i+1));
  assert.deepEqual(levels.filter(l=>l.worldId==='warmup').map(l=>l.id), warmups);
  const [first,second,third,branches,rewriteFact] = warmups.map(id=>byId.get(id));
  const exact = first.blocks.find(b => b.code === 'exact {arg}');
  assert.deepEqual(choices(exact), []);
  assert.deepEqual([...localTerms(first,first.context).keys()], ['hp', 'hq']);
  assert.equal(exact.liveFacts,true);
  assert.equal(first.authoredCourse.graph.source,'https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs');
  for (const [level, actions, valid] of [
    [first, [['exact', 'hq']], false],
    [first, [['exact', 'hp']], true],
    [second, [['exact', 'f hp']], true],
    [third, [['intro', 'p₁'], ['exact', 'g (f p₁)']], true],
    [third, [['intro', 'p₁'], ['have','q := f p₁'], ['exact', 'g q']], true],
    [branches, [['constructor',''],['intro','p'],['exact','p'],['intro','q'],['exact','p']], false],
    [rewriteFact, [['rw','[e]'],['exact','h']], true],
    [third, [['intro', 'h'], ['apply', 'g'], ['apply', 'f'], ['exact', 'h']], true]
  ]) {
    const steps = actions.map(([name, arg]) => {
      const block=level.blocks.find(b => b.id === name + '-arg');
      return builtInStep(block,arg,!!arg && !choices(block).some(option=>option.value===arg));
    });
    const result = await check(level, serializeSteps(steps), undefined, {steps:steps.map(s => s.text)});
    assert.equal(result.completion === 'proof', valid, serializeSteps(steps));
    count++;
  }
  for (const level of levels) {
    for (const language of ['zh','en']) {
      const localized=localizeLevel(level,{language,structure:{levels:{}}});
      const label=level.id+' '+language;
      assert.equal(localized.courseLocale,language,label);
      assert.equal(localized.courseFallback,false,label);
      for (const field of ['title','intro','conclusion','worldTitle','worldDescription']) {
        const text=localized[field];
        assert.ok(text?.trim(),label+' '+field);
        if (language==='en') assert.doesNotMatch(text,/\p{Script=Han}/u,label+' '+field);
      }
      const help=localized.hints.filter(h=>h.trigger==='help' && appliesCourseHint(h,''));
      assert.ok(help.length && help.every(h=>h.text.trim()),label+' missing initial hint');
      if (level.gameId==='proofs') {
        assert.equal(localized.worldId,level.worldId);
        assert.equal(level.showTacticNames,'lean');
        if (level.supplement) {
          assert.equal(localized.originalLesson,undefined);
          assert.ok(localized.title.startsWith(language==='zh'?'补充 · ':'Supplement · '));
        } else {
          assert.ok(localized.originalLesson.intro && localized.originalLesson.sourceUrl.endsWith(level.upstreamFile));
          assert.ok(localized.sourceUrl.endsWith('/'+level.worldId+'/level/'+level.sourceKey.split('-').at(-1)));
        }
        assert.ok(!localized.storyAxiom && !localized.prelude.includes('sorry'));
      }
      assert.deepEqual(help.map(h=>h.anchor),['stage','toolbox'],label);
      assert.ok(localized.hints.some(h=>h.trigger==='error' && h.text.trim()),label+' missing recovery hint');
      if (language==='en') assert.doesNotMatch(localized.hints.map(h=>h.text).join(' '),/\p{Script=Han}/u,label);
    }
    const reference = level.fixtures.valid[0];
    const steps = blocksFromSource(reference, level.blocks);
    assert.ok(steps.every(s => s.kind === 'brick'), level.id);
    assert.equal(serializeSteps(steps),reference);
    const result = await check(level,serializeSteps(steps),undefined,{steps:steps.map(s => s.text)});
    assert.equal(result.completion, level.storyAxiom ? 'story' : 'proof',level.id);
    count++;
    if (level.gameId==='proofs') {
      // Check the last open subgoal independently, without cached trace previews.
      const partial = steps.slice(0,-1).map(s=>s.text);
      if(!partial.length) partial.push('skip');
      const unfinished=await check(level,partial.join('\n'),undefined,{steps:partial});
      assert.equal(unfinished.ok,false,level.id+' accepted an incomplete solution');
      assert.ok(unfinished.incomplete,level.id+' incomplete proof did not return goals');
      count++;
    }
    console.log(level.id + ' ✓');
  }
  for(const [id,proof,accepted] of [
    ['1-3','exact x',false],['1-3','exact y',true],
    ['1-5','exact p',false],['1-5','exact P',true],
    ['1-6','exact Type',false],['2-1','intro alternate\nexact alternate',true],
    ['7-1','right\nexact q',true],['10-6','exact Classical.em P',false],
    ['9-notNotEM','intro reject\nexact reject (Classical.em P)',false],
    ['10-decidable','intro d\nexact Classical.em P',false],
    ['10-specialize','intro h\nexact h',false],
    ['10-specialize','intro h\napply general\nexact h',true],
    ['10-6','apply Classical.byContradiction\nintro h\nexact h (Classical.em P)',false],
    ['10-6','exact dne _ (fun h => h (Or.inr (fun p => h (Or.inl p))))',true],
    ['13-5','rcases x with a | b\nleft\nexact ⟨a, rfl⟩\nright\nexact ⟨b, rfl⟩',true],
    ['17-6','sorry',false]
  ]) {
    const result=await check(byId.get('proofs-'+id),proof);
    assert.equal(result.ok,accepted,id+' '+proof+' '+result.message);
    count++;
  }
  console.log(levels.length + ' levels, ' + count + ' Wasm checks passed.');
} finally { await checker.dispose(); }

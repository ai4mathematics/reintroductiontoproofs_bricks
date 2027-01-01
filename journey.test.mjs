// Run the actual brick controls against the shipped WebAssembly checker in memory.
// No fallback to a code editor or typing a proof from the reference is allowed.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import {JSDOM} from 'jsdom';
import {createNodeChecker} from 'lean4bricks/scripts/lean-node.mjs';
import {makeProofChecker} from './dist/proof.js';
import {mountGame} from './dist/ui/game.js';
import {levels} from './dist/course/compiled.mjs';
import {attachCourseLibrary} from './dist/ui/reference/course-library.js';
import {bindings} from './dist/ui/rewrite-scope.js';
import {readTerm,termText} from './dist/ui/term-bricks.js';
import {localizeLevel, appliesCourseHint, loadCourseLocale} from './dist/i18n/courses/index.js';
import {configureUI} from './dist/i18n/ui.js';

const language=process.argv[2]||'zh';
const defaults=process.argv.includes('--defaults');
const renamed=process.argv.includes('--rename')||defaults;
const filter=process.argv.slice(3).filter(x=>!['--rename','--defaults'].includes(x));
assert.ok(['zh','en'].includes(language));
const dom=new JSDOM('<main></main>',{url:'https://example.test/?mode=blocks&lang='+language,pretendToBeVisual:true});
const w=dom.window;
for(const key of ['window','document','localStorage','location','history','navigator','HTMLElement','Node','Event','CustomEvent','MutationObserver','requestAnimationFrame','cancelAnimationFrame','getComputedStyle']) {
  Object.defineProperty(globalThis,key,{value:w[key],configurable:true});
}
configureUI(language);
const root=document.querySelector('main');
const $=s=>root.querySelector(s);
const resources=await loadCourseLocale(language,async url=>JSON.parse(await readFile(url,'utf8')));
const main=levels.filter(l=>l.gameId==='proofs');
const lessons=attachCourseLibrary(main,main[0].authoredCourse.library,'proofs').map(l=>localizeLevel(l,resources));
const checker=await createNodeChecker();
const check=makeProofChecker(checker.check);
let outcome,pending;
const change=(select,value)=>{
  const option=[...select.options].find(o=>o.value===value && !o.hidden && !o.disabled);
  assert.ok(option,'Menu missing '+value+' from '+[...select.options].map(o=>o.value));
  option.selected=true;
  select.dispatchEvent(new w.Event('change',{bubbles:true}));
};
function pick(term){
  const menu=[...root.querySelectorAll('.term-menu')].at(-1);
  assert.ok(menu,'No menu for '+term);
  const opt=[...menu.querySelectorAll('.term-choice')].find(o=>o.dataset.value===term);
  if (opt) return opt.click();
  const tree=readTerm(term);
  assert.equal(tree?.kind,'app','Menu missing '+term+' in '+menu.textContent);
  const head=[...menu.querySelectorAll('.term-choice')].find(o=>o.dataset.value===tree.fn.name);
  assert.ok(head?.nextElementSibling,'Cannot expand '+tree.fn.name+' in '+menu.textContent);
  head.nextElementSibling.click();
  for(const arg of tree.args) pick(termText(arg));
  const partial=[...root.querySelectorAll('.term-menu')].at(-1)?.querySelector('.term-partial');
  if(partial?.textContent.includes(term))partial.click();
}
// Only name fields may be typed in the rename run. Proof expressions must
// still be available on the menus, with the learner's own identifiers.
function typeName(field,name){
  const custom=field.querySelector('option[data-manual]');
  assert.ok(custom,'Missing custom name entry');
  custom.selected=true;
  field.dispatchEvent(new w.Event('change',{bubbles:true}));
  const input=document.querySelector('.argument-dialog input');
  input.value=name;
  input.dispatchEvent(new w.Event('input',{bubbles:true}));
  const confirm=document.querySelector('.argument-actions button:last-child');
  assert.equal(confirm.disabled,false);
  confirm.click();
}

function renamedStep(step,n,before,after){
  if(/^(intro|funext) /.test(step)){
    const op=step.split(' ')[0];
    if(defaults)return $('[data-palette] [data-proof-op="'+op+'"] .palette-code').textContent;
    return op+' localName'+n;
  }
  if(!before || !after) return step;
  const reference=[...bindings(before.context).keys()];
  const current=[...bindings(after.context).keys()];
  assert.equal(current.length,reference.length,'Different number of local variables');
  const aliases=new Map(reference.map((name,i)=>[name,current[i]]));
  // Do not rename variables bound inside lambda terms or a case pattern.
  for(const match of step.matchAll(/\bfun (\S+) ↦/gu)) aliases.delete(match[1]);
  const boundary=step.startsWith('rcases ')?step.indexOf(' with '):step.length;
  if(defaults && boundary<step.length){
    // The suggested input can share a name with a binder in the pattern.
    // Preserve the pattern's shape and accept a freshly numbered binder.
    const head=step.slice(7,boundary).replace(/^\w+/u,name=>aliases.get(name)??name);
    const tail=step.slice(boundary);
    const patterns=[...$('[data-palette] [data-proof-op=rcases] select.argument').options]
      .filter(option=>!option.hidden && !option.disabled && option.value.startsWith(head+' with '))
      .map(option=>option.value);
    const matches=patterns.filter(pattern=>pattern.slice(head.length).replace(/\d+/g,'')===tail.replace(/\d+/g,''));
    assert.equal(matches.length,1,head+' '+tail);
    return 'rcases '+matches[0];
  }
  return step.slice(0,boundary).replace(/(?<![.\p{L}\p{N}_])[\p{L}_][\p{L}\p{M}\p{N}_']*/gu,
    token=>aliases.get(token)??token)+step.slice(boundary);
}

async function play(level,step,expected) {
  const op=step.split(' ')[0], arg=step.slice(op.length+1);
  const tile=$('[data-palette] [data-proof-op="'+op+'"]');
  assert.ok(tile && !tile.hidden,'Missing or hidden '+op);
  assert.equal(tile.querySelector('.piece-caption').textContent,op,'Lean tactic caption');
  if(op==='rw'){
    const [_,destination='⊢']=step.split(' at ');
    change(tile.querySelector('.rewrite-location'),destination);
  }
  if(arg) {
    const field=tile.querySelector('select.argument');
    if(defaults && ['intro','funext'].includes(op)) assert.equal(field.value,arg);
    else if(renamed && ['intro','funext'].includes(op)) typeName(field,arg);
    else if(field.matches('.theorem-native')) {
      field.nextElementSibling.click();
      pick(op==='rw'?step.split(' at ')[0]:arg);
    } else change(field,arg);
  }
  const button=tile.querySelector('.palette-piece');
  assert.equal(button.disabled,false,step+' disabled');
  const verdict=Promise.withResolvers();
  pending={...verdict,id:level.id};
  const timer=setTimeout(()=>verdict.reject(new Error('No Lean verdict for '+step)),185000);
  try {
    button.click();
    const {response,source}=await verdict.promise;
    assert.equal(source,expected);
    outcome=response;
    await delay(0); // Commit renderStage and the decorated argument menus.
  } finally {
    clearTimeout(timer);
    pending=null;
  }
  assert.ok(outcome.incomplete || outcome.ok,step+' '+JSON.stringify(outcome.diagnostics).slice(0,280));
}

let failed=0,passed=0,moves=0;
try {
  mountGame(root,{levels:lessons,resources,siteId:'brickproofs',appliesCourseHint,checkProof:async(...a)=>{
    // Associate responses with submissions. A slow cold start must not
    // allow the previous exercise to supply the next exercise's result.
    const ticket=!a[3]?.preview && pending?.id===a[0].id ? pending : null;
    try {
      const response=await check(...a);
      ticket?.resolve({response,source:a[1]});
      return response;
    } catch(error) {
      ticket?.reject(error);
      throw error;
    }
  }});
  assert.equal(lessons.length,180);
  for (const [i,l] of lessons.entries()) {
    if(filter.length && !filter.includes(l.id.slice(7))) continue;
    let step='';
    try {
      if($('[data-world-select]').value!==l.world) change($('[data-world-select]'),l.world);
      if($('[data-level]').value!==String(i)) change($('[data-level]'),String(i));
      assert.equal($('[data-title]').textContent,l.title);
      for(const hint of l.hints.filter(h=>h.trigger==='help')){
        $('[data-help]').click();
        assert.ok($('[data-hint='+hint.anchor+']').textContent.includes(hint.text),'missing hint');
      }
      const steps=l.fixtures.valid[0].split('\n');
      const baseline=renamed ? await check(l,l.fixtures.valid[0],undefined,{steps}) : null;
      const played=[];
      for(const [n,s] of steps.entries()){
        step=renamed?renamedStep(s,n,baseline.stepGoals[n][0],n?outcome.goalStates[0]:null):s;
        played.push(step);
        await play(l,step,played.join('\n'));
        moves++;
      }
      assert.equal(outcome.completion,'proof');
      assert.ok(root.textContent.includes(l.conclusion));
      passed++;
      console.log(l.id,'✓',steps.length);
    } catch(e) {
      failed++;
      console.error('FAIL',l.id,step,e.message.slice(0,310).replaceAll('\n',' '));
      $('.term-menu') && root.click();
    }
  }
} finally {await checker.dispose();dom.window.close();}
console.log({language,renamed,defaults,passed,failed,moves});
assert.equal(passed+failed,filter.length||180);
assert.equal(failed,0);

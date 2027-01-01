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
import {readTerm,termText} from './dist/ui/term-bricks.js';
import {localizeLevel, appliesCourseHint, loadCourseLocale} from './dist/i18n/courses/index.js';
import {configureUI} from './dist/i18n/ui.js';

const language=process.argv[2]||'zh';
const filter=process.argv.slice(3);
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
let outcome,submitted;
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
}
async function play(step,expected) {
  const op=step.split(' ')[0], arg=step.slice(op.length+1);
  const tile=$('[data-palette] [data-proof-op="'+op+'"]');
  assert.ok(tile,'Missing '+op);
  if(arg) {
    const field=tile.querySelector('select.argument');
    if(field.matches('.theorem-native')) {
      field.nextElementSibling.click();
      pick(op==='rw'?step:arg);
    } else change(field,arg);
  }
  const button=tile.querySelector('.palette-piece');
  assert.equal(button.disabled,false,step+' disabled');
  outcome=null;
  button.click();
  for(let i=0;i<1000&&!outcome;i++) await delay(8);
  assert.ok(outcome,'No check '+step);
  assert.equal(submitted,expected);
  assert.ok(outcome.incomplete || outcome.ok,step+' '+JSON.stringify(outcome.diagnostics).slice(0,280));
}

let failed=0,passed=0,moves=0;
try {
  mountGame(root,{levels:lessons,resources,siteId:'brickproofs',appliesCourseHint,checkProof:async(...a)=>{
    const r=await check(...a);
    if(!a[3]?.preview){outcome=r; submitted=a[1];}
    return r;
  }});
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
      for(const [n,s] of steps.entries()){
        step=s;
        await play(s,steps.slice(0,n+1).join('\n'));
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
console.log({language,passed,failed,moves});
assert.equal(failed,0);

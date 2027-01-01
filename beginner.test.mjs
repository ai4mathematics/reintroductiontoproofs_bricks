// Simulate deliberate errors and alternate routes with the same selectors,
// probes and Lean worker that the static site uses.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import {JSDOM} from 'jsdom';
import {createNodeChecker} from 'lean4bricks/scripts/lean-node.mjs';
import {makeProofChecker} from './dist/proof.js';
import {mountGame} from './dist/ui/game.js';
import {levels} from './dist/course/compiled.mjs';
import {attachCourseLibrary} from './dist/ui/reference/course-library.js';
import {localizeLevel, appliesCourseHint, loadCourseLocale} from './dist/i18n/courses/index.js';
import {configureUI} from './dist/i18n/ui.js';
import {makeTermProbe} from './dist/ui/term-probe.js';
import {makeRewriteMatchChecker} from './dist/ui/rewrite-matches.js';
import {makeApplicationMatchChecker} from './dist/ui/application-matches.js';
import {makeApplicableRulesChecker} from './dist/ui/applicable-rules.js';

async function run(language,worker){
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
  const check=makeProofChecker(worker.check);
  let result,source,level,count=0;
  const pending=new Set();
  const track=task=>(...args)=>{
    const p=task(...args);
    pending.add(p);
    const done=()=>pending.delete(p);
    p.then(done,done);
    return p;
  };
  mountGame(root,{levels:lessons,resources,siteId:'brickproofs',appliesCourseHint,
    checkTerm:track(makeTermProbe(worker.check)),
    checkRewriteMatches:track(makeRewriteMatchChecker(worker.check)),
    checkApplicationMatches:track(makeApplicationMatchChecker(worker.check)),
    checkApplicableRules:track(makeApplicableRulesChecker(worker.check)),
    checkProof:async(...args)=>{
      const r=await check(...args);
      if (!args[3]?.preview) {result=r;source=args[1];count++;}
      return r;
    }});
  function select(node,value) {
    const opt=[...node.options].find(o=>!o.hidden&&!o.disabled&&o.value===value);
    assert.ok(opt,level.id+' missing '+value+' among '+[...node.options].map(o=>o.value));
    opt.selected=true;
    node.dispatchEvent(new w.Event('change',{bubbles:true}));
  }
  function enter(key) {
    level=lessons.find(l=>l.id==='proofs-'+key);
    if($('[data-world-select]').value!==level.world)select($('[data-world-select]'),level.world);
    const index=String(lessons.indexOf(level));
    if($('[data-level]').value!==index)select($('[data-level]'),index);
    assert.equal($('[data-title]').textContent,level.title);
  }
  const tile=op=>$('[data-palette] [data-proof-op="'+op+'"]');
  const add=op=>tile(op).querySelector('.palette-piece');
  const items=()=>[...root.querySelectorAll('.term-menu')].at(-1);
  function pick(value,expand=false) {
    const option=[...items().querySelectorAll('.term-choice')].find(o=>o.dataset.value===value);
    assert.ok(option,level.id+' missing '+value+' in '+items().textContent);
    (expand?option.nextElementSibling:option).click();
  }
  function choose(op,value) {
    const field=tile(op).querySelector('select.argument');
    if(field.matches('.theorem-native')) {
      field.nextElementSibling.click();
      pick(value);
    } else select(field,value);
  }
  async function checked(click,valid=true){
    result=null;
    click();
    for(let i=0;i<750&&!result;i++) await delay(10);
    assert.ok(result,level.id+' no verdict');
    assert.equal(Boolean(result.incomplete||result.ok),valid,level.id+' '+source+' '+JSON.stringify(result.diagnostics));
    return result;
  }
  async function play(op,value,valid=true) {
    assert.ok(!tile(op).hidden,level.id+' hidden '+op);
    if(value!=null)choose(op,value);
    assert.ok(!add(op).disabled,level.id+' disabled '+op);
    return checked(()=>add(op).click(),valid);
  }
  const passed=()=>assert.equal(result.completion,'proof',level.id+' '+source);
  try {
    enter('1-3');
    assert.ok(!$('.new-tactic').textContent.includes('exact z'),'card gives away the selected answer');
    assert.ok(add('exact').disabled);
    assert.equal($('[data-solutions]').hidden,true);
    assert.equal($('[data-lean-declaration] pre').textContent,level.theoremHeader);
    assert.equal(tile('exact').querySelector('.piece-caption').textContent,'exact');
    await play('exact','x',false);
    assert.ok($('.diagnostic-raw')?.open,'Lean diagnostic should be visible');
    assert.ok(add('exact').disabled,'cannot append the failed step again');
    assert.ok($('[data-hint=stage]').textContent.includes('A'));
    await checked(()=>{
      $('.step-row .theorem-trigger').click();
      pick('y');
    });
    passed();
    assert.equal(source,'exact y');
    assert.equal($('[data-proof-output]').hidden,false);
    assert.match($('[data-lean-term]').textContent,/brickChallenge/);
    assert.match($('[data-lean-axioms]').textContent,/does not depend on any axioms/);
    assert.equal($('[data-solutions]').hidden,false);
    assert.ok($('[data-solutions]').textContent.includes('exact z'));
    $('[data-solutions] > button').click();
    assert.ok(add('exact').disabled);
    assert.equal($('.step-row'),null);
    assert.ok($('[data-solutions]').textContent.includes('exact y'));
    assert.equal($('[data-proof-output]').hidden,true);
    assert.equal($('[data-lean-term]').textContent,'');
    await play('exact','z');
    passed();
    enter('2-4');
    await play('intro','x');
    tile('exact').querySelector('.theorem-trigger').click();
    pick('g',true);pick('f',true);pick('x');
    await play('exact');
    passed();
    await checked(()=>$('[data-undo]').click());
    $('[data-undo]').click();
    assert.equal($('.step-row'),null);
    assert.ok(add('exact').disabled,'undo left a composed proof in the palette');
    assert.ok(!tile('exact').textContent.includes('g (f x)'));

    enter('2-6');
    tile('exact').querySelector('.theorem-trigger').click();
    pick('f',true);pick('a');
    items().querySelector('.term-partial').click();
    await play('exact');
    passed();
    assert.equal(source,'exact f a');

    enter('3-4');
    const name=tile('have').querySelector('.have-name');
    name.value='bridge';name.dispatchEvent(new w.Event('input',{bubbles:true}));
    for(const fact of ['h1','p']){
      await delay(0); // Let the menu observer decorate the freshly added slot.
      const hole=tile('have').querySelector('.term-hole + .have-source');
      assert.ok(hole,'missing direct selection in have');
      hole.nextElementSibling.click();
      pick(fact);
    }
    await play('have');
    tile('exact').querySelector('.theorem-trigger').click();
    pick('h2',true);pick('bridge');
    await play('exact');
    passed();

    enter('4-1');
    await play('constructor');
    const first=$('[data-goals]').textContent;
    select($('[data-branch]'),'1');
    assert.equal($('[data-goals]').textContent,'B');
    assert.equal($('[data-resume-goal]').hidden,false);
    choose('exact','b');
    assert.equal(add('exact').disabled,true,'preview submitted to wrong goal');
    add('exact').click();
    assert.equal(root.querySelectorAll('.step-row').length,1);
    $('[data-resume-goal]').click();
    assert.equal($('[data-goals]').textContent,first);
    await play('exact','a');
    await play('exact','b');
    passed();

    enter('4-4');
    await play('intro','p');
    await play('constructor');
    await play('exact','p.2');
    await play('exact','p.1');
    passed();

    enter('4-7');
    await play('intro','f');
    await play('intro','p');
    tile('exact').querySelector('.theorem-trigger').click();
    pick('f',true);pick('p.1');pick('p.2');
    await play('exact');
    passed();

    enter('5-iffElim');
    tile('exact').querySelector('.theorem-trigger').click();
    pick('h.mpr',true);pick('q');
    await play('exact');
    passed();

    enter('9-1');
    const links=[...root.querySelectorAll('[data-review] a')].map(a=>new URL(a.href));
    assert.deepEqual(links.map(url=>url.searchParams.get('level')),['3-5','5-1','5-4','7-3'].map(k=>'proofs-'+k));
    assert.ok(links.every(u=>u.searchParams.get('lang')===language));

    enter('10-4');
    await play('intro','npq');
    await play('cases','em P');
    await play('rename_i','u');
    await play('right');
    await play('intro','q');
    await play('have','pq : P ∧ Q := ⟨u, q⟩');
    await play('apply','npq');
    await play('exact','pq');
    await play('left');
    await play('assumption');
    passed();

    enter('11-transport');
    await play('rw','rw [← h]');
    await play('exact','ha');
    passed();

    enter('13-5');
    assert.equal(tile('rename_i').hidden,true);
    await play('cases','x');
    for(const side of ['left','right']){
      await play(side);
      assert.equal(tile('rename_i').hidden,false);
      assert.match($('[data-goal-reading]').textContent,/rename_i/);
      await play('rename_i','u');
      assert.equal(tile('rename_i').hidden,true);
      await play('use','u');
      await play('rfl');
    }
    passed();
    console.log(language,count,'Wasm interactions including branch recovery and alternative paths passed');
  } finally {
    await Promise.allSettled([...pending]);
    w.close();
  }
}
const worker=await createNodeChecker();
try {for(const lang of ['zh','en'])await run(lang,worker);}
finally {await worker.dispose();}

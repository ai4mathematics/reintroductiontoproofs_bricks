// Exercise the built HTML controls in memory. Lean WebAssembly judges every step.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {JSDOM} from 'jsdom';
import {createNodeChecker} from 'lean4bricks/scripts/lean-node.mjs';
import {makeProofChecker} from './dist/proof.js';
import {mountGame} from './dist/ui/game.js';
import {levels} from './dist/course/compiled.mjs';
import {localizeLevel, appliesCourseHint, loadCourseLocale} from './dist/i18n/courses/index.js';
import {configureUI} from './dist/i18n/ui.js';

const checker=await createNodeChecker();
const check=makeProofChecker(checker.check);

async function run(language) {
  const dom=new JSDOM('<main></main>',{url:'https://example.test/?mode=blocks&level=warmup-1&lang='+language,pretendToBeVisual:true});
  const w=dom.window;
  const saved=new Map();
  for(const key of ['window','document','localStorage','location','history','navigator','HTMLElement','Node','Event','CustomEvent','MutationObserver','requestAnimationFrame','cancelAnimationFrame','getComputedStyle']) {
    saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));
    Object.defineProperty(globalThis,key,{value:w[key],configurable:true});
  }
  try {
    configureUI(language);
    const root=document.querySelector('main');
    const $=s=>root.querySelector(s);
    const resources=await loadCourseLocale(language,async url=>JSON.parse(await readFile(url,'utf8')));
    const localized=levels.map(l=>localizeLevel(l,resources));
    const warmups=localized.filter(l=>l.worldId==='warmup');
    assert.equal(warmups.length,6);
    let result;
    mountGame(root,{levels:localized,resources,siteId:'brickproofs',appliesCourseHint,checkProof:async(...a)=>{
      const response=await check(...a);
      if(!a[3]?.preview) result=response;
      return response;
    }});
    async function wait(predicate,label) {
      for(let i=0;i<500&&!predicate();i++) await delay(20);
      assert.ok(predicate(),language+' '+label);
    }
    const entry=name=>$('[data-palette] [data-proof-op='+name+']');
    function change(field,value) {
      field.value=value;
      assert.equal(field.value,value);
      field.dispatchEvent(new w.Event('change',{bubbles:true}));
    }
    async function play(name,arg,at) {
      const tile=entry(name);
      assert.ok(tile,name);
      if(arg) {
        const field=tile.querySelector('select.argument');
        if(field.matches('.theorem-native')) {
          field.nextElementSibling.click();
          const pick=value=>[...root.querySelectorAll('.term-menu')].at(-1).querySelector('[data-value="'+value+'"]');
          if(Array.isArray(arg)) {
            for(const head of arg.slice(0,-1)) pick(head).nextElementSibling.click();
            pick(arg.at(-1)).click();
          } else {
            assert.ok(pick(arg),name+' '+arg+' available: '+[...root.querySelectorAll('.term-menu [data-value]')].map(n=>n.dataset.value)+' context: '+JSON.stringify(result?.goalStates));
            pick(arg).click();
          }
        } else change(field,arg);
      }
      if(at) change(tile.querySelector('.rewrite-location'),at);
      const button=tile.querySelector('.palette-piece');
      assert.equal(button.disabled,false,name+' disabled');
      result=null;
      button.click();
      await wait(()=>result,'check '+name);
      return result;
    }
    for(const level of warmups) {
      await wait(()=>$('[data-title]').textContent===level.title,level.id);
      for(const hint of level.hints.filter(h=>h.trigger==='help')) {
        $('[data-help]').click();
        assert.ok($('[data-hint='+hint.anchor+']').textContent.includes(hint.text),level.id+' '+hint.anchor);
      }
      switch(level.id) {
        case 'warmup-1':
          assert.equal((await play('exact','hq')).ok,false);
          assert.ok($('[data-hint=stage]').textContent.includes(level.hints.find(h=>h.trigger==='error').text));
          $('[data-undo]').click();
          await wait(()=>!$('.step-row'),'undo');
          await play('exact','hp');
          break;
        case 'warmup-2':
          assert.equal((await play('apply','f')).goalStates[0].target,'P');
          await play('exact','hp');
          break;
        case 'warmup-3':
          assert.equal((await play('intro')).goalStates[0].target,'R');
          await play('exact',['g','f','h']);
          break;
        case 'warmup-4': {
          assert.equal((await play('constructor')).goalStates.length,2);
          await play('intro');
          await play('exact','h');
          assert.equal(result.goalStates.length,1);
          assert.ok(!entry('exact').querySelector('option[value=h]:not([hidden])'));
          await play('intro');
          const nextName=result.goalStates[0].context.find(line=>line.endsWith(' : Q')).split(' ')[0];
          await play('exact',nextName);
          break;
        }
        case 'warmup-5':
          await play('rw','rw [← e]','h');
          assert.ok(result.goalStates[0].context.includes('h : P a'));
          await play('exact','h');
          break;
        case 'warmup-6':
          assert.equal((await play('use','n')).goalStates[0].target,'n = n');
          await play('rfl');
          break;
      }
      assert.equal(result.completion,'proof',level.id);
      assert.ok(root.textContent.includes(level.conclusion),level.id+' conclusion');
      console.log(language,level.id,'passed');
      if(level!==warmups.at(-1)) {
        assert.equal($('[data-next]').hidden,false);
        $('[data-next]').click();
      }
    }
  } finally {
    dom.window.close();
    for (const [key,desc] of saved) {
      if(desc) Object.defineProperty(globalThis,key,desc);
      else delete globalThis[key];
    }
  }
}
try {
  for(const language of ['zh','en']) await run(language);
} finally {
  await checker.dispose();
}

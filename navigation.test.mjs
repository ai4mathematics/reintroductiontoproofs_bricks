import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
import {levels} from './dist/course/compiled.mjs';
import {attachCourseLibrary} from './dist/ui/reference/course-library.js';
import {mountGame} from './dist/ui/game.js';
import {showSourceNotes} from './dist/i18n/courses/notes.js';
import {localizeLevel,loadCourseLocale} from './dist/i18n/courses/index.js';
import {configureUI} from './dist/i18n/ui.js';

for(const language of ['en','zh']) {
  const dom=new JSDOM('<main></main>',{url:'https://example.test/?lang='+language+'&mode=blocks&map=1',pretendToBeVisual:true});
  const w=dom.window;
  for(const key of ['window','document','localStorage','location','history','navigator','HTMLElement','Node','Event','CustomEvent','MutationObserver','requestAnimationFrame','cancelAnimationFrame','getComputedStyle']) {
    Object.defineProperty(globalThis,key,{value:w[key],configurable:true});
  }
  configureUI(language);
  const resources=await loadCourseLocale(language,async url=>JSON.parse(await readFile(url,'utf8')));
  const playable=[...new Set(levels.map(l=>l.authoredCourse))].flatMap(course=>
    attachCourseLibrary(levels.filter(l=>l.authoredCourse===course),course.library,course.id)
  ).map(base=>{
    const l=localizeLevel({...base,originalUrl:base.sourceUrl},resources);
    return {...l,gameTitle:l.courseTitle || l.gameTitle};
  });
  const $=s=>document.querySelector(s);
  const all=s=>[...document.querySelectorAll(s)];
  mountGame($('main'),{levels:playable,siteId:'brickproofs',resources,checkProof:()=>assert.fail('unexpected submission'),
    showSourceNotes:(l,b)=>showSourceNotes(l,b,language)});
  assert.equal($('[data-game]').value,'proofs');
  assert.equal(all('.world-map-world').length,17);
  assert.equal(all('.world-edge').length,21);
  const ids=[];
  for(const world of all('.world-map-world')) {
    world.click();
    for(const link of all('.world-map-level')) {
      const url=new URL(link.href);
      assert.equal(url.searchParams.get('lang'),language);
      const id=url.searchParams.get('level');
      assert.equal(id,playable[ids.length].id);
      assert.ok(link.textContent.includes(playable[ids.length].title));
      ids.push(id);
    }
  }
  assert.equal(ids.length,180);
  assert.equal(ids.filter(id=>/^proofs-\d+-\d+$/.test(id)).length,158);
  all('.world-map-level').at(-1).click();
  assert.equal($('[data-title]').textContent,playable[179].title);
  assert.ok(!$('[data-source-notes]').hidden);
  $('[data-source-notes]').click();
  assert.ok($('.course-notes').textContent.includes(playable[179].upstreamTitle));
  assert.ok($('.course-notes a[href*="github.com/emilyriehl"]'));
  $('.course-notes header button').click();
  const menu=$('[data-game]');
  menu.value='brickproofs';
  menu.dispatchEvent(new w.Event('change',{bubbles:true}));
  assert.equal($('[data-title]').textContent,playable[180].title);
  console.log(language, 'map, 180 ordered links, original notes and optional warm-up passed');
  dom.window.close();
}

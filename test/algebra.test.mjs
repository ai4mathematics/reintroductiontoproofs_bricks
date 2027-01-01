import assert from 'node:assert/strict';
import test from 'node:test';
import { levels } from '../course/levels.js';
import { localizeLevel, appliesCourseHint } from '../i18n/courses/index.js';
import { buildCatalog } from '../ui/catalog.js';
import { courseMapData } from '../ui/world-map.js';
import { levelReference } from '../ui/reference/index.js';
import { newDraft, restoreDraft } from '../ui/model.js';
import { makeApplicationMatchChecker } from '../ui/application-matches.js';

const course = levels.filter(level => level.gameId === 'algebra');
const worldIds = ['functions', 'operations', 'group', 'cyclic', 'cosets', 'fibers', 'hom', 'isomorphism', 'actions', 'counting'];

test('the combined algebra course has one map from fibers through finite groups', () => {
  const catalog = buildCatalog(levels);
  const drafts = new Map([[course[0].id, {...newDraft(), passed:true}]]);
  const selected = levels.indexOf(course.at(-1));
  const map = courseMapData({levels, catalog, drafts, lastVisits:new Map(), index:selected});
  assert.equal(map.id, 'algebra');
  assert.deepEqual(map.worlds.map(world => world.id), worldIds.map(world => 'algebra-' + world));
  assert.equal(map.total, course.length);
  assert.equal(map.passed, 1);
  assert.equal(map.worlds.at(-1).resume.id, course.at(-1).id);
  const hom = map.worlds.find(world => world.id === 'algebra-hom').entries[0];
  assert.ok(hom.references.some(ref => ref.id === 'algebra-group-2' && ref.rules.includes('cancelLeft')));
});

test('translations and hints preserve the proof and progress within every algebra level', () => {
  for (const level of course) {
    const en = localizeLevel(level, null, 'en');
    const zh = localizeLevel(level, null, 'zh');
    const fr = localizeLevel(level, null, 'fr');
    assert.equal(en.courseTitle, 'Abstract Algebra I & II');
    assert.notEqual(en.title, zh.title);
    assert.notEqual(en.worldTitle, zh.worldTitle);
    assert.equal(fr.courseLocale, 'en');
    assert.equal(fr.title, en.title);
    assert.ok(fr.courseFallback);
    assert.equal(en.world, zh.world);
    assert.equal(en.theoremHeader, zh.theoremHeader);
    assert.equal(en.id, zh.id);
    assert.equal(en.blocks, zh.blocks);
    assert.equal(en.prelude, zh.prelude);
    assert.doesNotMatch(level.prelude, /\b(?:Mathlib|axiom|sorry|admit)\b/u);
    const source = level.fixtures.valid[0];
    const restored = restoreDraft({source, passed:true}, en);
    assert.ok(restored.passed && restored.steps.every(step => step.kind === 'brick'));
    assert.ok(en.hints.some(hint => hint.kind === 'text' && hint.text));
    let prefix = '';
    for (const step of source.split('\n')) {
      const next = en.hints.filter(hint => hint.kind === 'example' && appliesCourseHint(hint, prefix));
      assert.deepEqual(next.map(hint => hint.text), [step]);
      prefix = [prefix, step].filter(Boolean).join('\n');
    }
  }
});

test('algebra references and application assistance use the same earlier proved theorems', async () => {
  const level = course.find(level => level.id === 'algebra-group-5');
  const reference = levelReference(level, levels, undefined, 'en', {structure:{references:{}}});
  assert.ok(reference.theorems.some(fact => fact.name === 'cancelLeft'));
  assert.ok(reference.theorems.every(fact => fact.name !== level.provedTheorem.name));
  const probes = [];
  const check = makeApplicationMatchChecker(async source => {
    probes.push(source);
    return {diagnostics:[]};
  });
  await check(level, '', 'apply');
  assert.ok(probes.some(source => source.includes('#check @cancelLeft\n')));
});

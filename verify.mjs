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
      if (warmups.includes(level.id)) {
        assert.deepEqual(help.map(h=>h.anchor),['stage','toolbox'],label);
        assert.ok(localized.hints.some(h=>h.trigger==='error' && h.text.trim()),label+' missing recovery hint');
      }
      if (language==='en') assert.doesNotMatch(localized.hints.map(h=>h.text).join(' '),/\p{Script=Han}/u,label);
    }
    const reference = level.fixtures.valid[0];
    const steps = blocksFromSource(reference, level.blocks);
    assert.ok(steps.every(s => s.kind === 'brick'), level.id);
    const result = await check(level,serializeSteps(steps),undefined,{steps:steps.map(s => s.text)});
    assert.equal(result.completion, level.storyAxiom ? 'story' : 'proof',level.id);
    count++;
    console.log(level.id + ' ✓');
  }
  console.log(levels.length + ' levels, ' + count + ' Wasm checks passed.');
} finally { await checker.dispose(); }

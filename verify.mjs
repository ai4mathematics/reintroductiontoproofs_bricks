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
  const [first, second, third] = levels;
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
    [levels[3], [['constructor',''],['intro','p'],['exact','p'],['intro','q'],['exact','p']], false],
    [levels[4], [['rw','[e]'],['exact','h']], true],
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
    assert.ok(level.editions.en.intro && level.intro && level.editions.en.hints.length && level.hints.length);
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

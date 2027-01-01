import assert from 'node:assert/strict';
import {worlds} from './source.mjs';
import basics from '../extra1.mjs';
import logic from '../extra2.mjs';
import advanced from '../extra3.mjs';

const supplements={...basics,...logic,...advanced};
// Numbers are the original level numbers, never display indices. The names
// belong to new exercises and carry their own progress keys.
const sequences={
  FunctionWorld:[1,2,3,'nested',4,5,6,'associate',9,7,8,10],
  ImplicationWorld:[1,5,2,3,4,'curryHoward',6,7,8,9,10],
  ConjunctionWorld:[1,2,'project',3,4,'iffElim',5,6,7,8,9,10],
  DisjunctionWorld:[1,2,3,'orElim',4,5,6,7,8,9],
  NegationWorld:[1,'falseElim',2,3,4,5,6,7,8,9,10,'notNotEM',11],
  ClassicalWorld:[1,2,'decidable',3,4,5,'specialize',6],
  EqualityWorld:[1,2,3,4,5,6,7,'transport',8,9,10,11],
  BooleanWorld:['witness',1,2,3,4,5,6,7,8,9],
  QuantifierWorld:[1,2,3,4,5,6,'existsElim',7,'quantifierOrder',8,9,10],
  AdvancedFunctionWorld:[1,2,3,4,5,6,7,8,9,10,11,'rightInverse',12,13,14,'leftInverse',15,16],
  EquivalenceWorld:['equivId',1,'equivField',2,3,4,5,6,7],
  NaturalNumbersWorld:[1,2,4,5,6,'induction',7,8,9,'multiply',3,10,11],
  DependentWorld:[1,'indexed',2,3,'sigma',4,5,6]
};
const used=new Set();
export const curriculum=worlds.map((world,index)=>{
  const seq=sequences[world.id]??world.levels.map((_,i)=>i+1);
  const numbers=seq.filter(Number.isInteger);
  assert.deepEqual([...numbers].sort((a,b)=>a-b),world.levels.map((_,i)=>i+1),world.id);
  const levels=seq.map((value,i)=>{
    if(Number.isInteger(value))return {...world.levels[value-1],sourceNumber:value,position:i+1};
    const extra=supplements[value];
    assert.ok(extra && !used.has(value),'Missing or duplicate exercise '+value);
    used.add(value);
    return {key:(index+1)+'-'+value,extra,s:'',position:i+1};
  });
  return {...world,levels,originalCount:world.levels.length};
});
assert.equal(used.size,Object.keys(supplements).length);
export const sequence=curriculum.flatMap(w=>w.levels);
export const extraCount=used.size;

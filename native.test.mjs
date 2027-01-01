// Independent elaboration with the project's native Lean. Disabling
// autoImplicit catches a misspelled name that would create a new binder.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {levels} from './dist/course/compiled.mjs';

const groups=new Map();
for(const level of levels){
  if(!groups.has(level.prelude)) groups.set(level.prelude,[]);
  groups.get(level.prelude).push(level);
}
let checked=0;
for (const [prelude,items] of groups) {
  const declarations=['module','import Init','set_option autoImplicit false','set_option linter.all false',prelude];
  const names=[];
  for(const level of items) {
    for(const [i,proof] of level.fixtures.valid.entries()) {
      const name='test_'+level.id.replaceAll('-','_')+'_'+i;
      names.push(name);
      declarations.push(level.theoremHeader.replace('brickChallenge',name),
        ...proof.split('\n').map(line=>'  '+line),'#print axioms '+name);
    }
  }
  const result=spawnSync('lean',['--stdin'],{input:declarations.join('\n')+'\n',encoding:'utf8',timeout:90000});
  if (result.error)throw result.error;
  const log=result.stdout+result.stderr;
  assert.equal(result.status,0,log);
  assert.doesNotMatch(log,/sorryAx|declaration uses .sorry/u);
  const reports=log.split('\n').filter(line=>line.includes('depend on any axioms')||line.includes('depends on axioms'));
  for(const name of names){
    assert.ok(reports.some(line=>line.includes(name+"'")),name+' missing axiom report');
    checked++;
  }
}
assert.equal(checked,228);
console.log(checked,'declarations checked by native Lean with autoImplicit disabled');

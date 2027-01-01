// Describe only the variables a menu template uses. Capture their types from
// Lean's pre-step state, including any earlier binders their types depend on.
import {identifiers,localType} from 'lean4bricks/ui/scoped-terms.js';

function declared(op,value) {
  const names=new Set();
  const collect=part=>identifiers(part).filter(n=>n!=='_').forEach(n=>names.add(n));
  if(op==='rcases') collect(value.split(' with ')[1]??'');
  if(op==='let'||op==='have') collect(value.split(':')[0]);
  for(const m of value.matchAll(/\bfun\s+([^↦]+)↦|\bintro\s+(\S+)\s*;|\bsucc\s+(\w+)\s*=>/gu)) {
    collect(m[1]??m[2]??m[3]);
  }
  return [...names];
}

export function operand(op,value,locals,originals) {
  const binders=declared(op,value);
  const required=new Set(identifiers(value).filter(name=>!binders.includes(name)&&locals.has(name)));
  const parameters=[], requires=[];
  // Reverse order computes the transitive dependencies in one pass.
  for(const [name,decl] of [...locals].reverse()) {
    if(!required.has(name)) continue;
    if(originals.has(name)) {
      requires.unshift(name);
      continue;
    }
    const type=localType(decl);
    // When several inputs have identical types (e.g. a chain of four
    // equalities), a renamed input can still be identified by its position.
    const peers=[...locals].filter(([,v])=>localType(v)===type);
    const param=[name,type];
    if(peers.length>1) param.push(peers.findIndex(([k])=>k===name),peers.length);
    parameters.unshift(param);
    for(const id of identifiers(type)) required.add(id);
  }
  return {value,requires,parameters,binders};
}

import {bindings} from 'lean4bricks/ui/rewrite-scope.js';
import {readTerm} from 'lean4bricks/ui/term-bricks.js';
import {slotParams} from 'lean4bricks/ui/term-types.js';

// Menus are a set, never a sequence of pre-filled steps. Local names come
// from Lean. Compound templates require their free variables in the active goal.
const simple = new Set(['assumption','constructor','rfl','left','right','exfalso']);
const labels = {
  let:['局部定义 · let','Define locally · let'],
  match:['模式匹配 · match','Pattern match · match'],
};
const alternatives={
  '3-4':['have'], '3-10':['have'], '4-9':['let'], '9-5':['exfalso'], '6-1':['right','apply'], '6-2':['left','right'],
  '7-1':['right'], '7-2':['left','right'], '8-5':['cases','intro'],
  '12-8':['rw'], '16-11':['cases'], '17-1':['cases']
};
const basics={
  '1-4':['()','Unit','True'], '1-5':['P','Q','Prop'], '1-6':['Unit','()','Type'],
  '1-7':['Prop','P','Q','R','Type'], '5-8':['And.curry','And.uncurry'],
  '8-5':['Prod.fst','Prod.snd','Empty.elim'], '10-1':['byContradiction','em'],
  '14-8':['Bool.not_injective','Bool.not_surjective'],
  '15-1':['Prod.swap','id'], '15-2':['Sum.swap','id'],
  '15-3':['Function.swap','id'], '15-4':['Function.curry','Function.uncurry'],
  '15-5':['Prod.components','Prod.lift'], '15-6':['Sum.components','Sum.lift'],
  '15-7':['()','true','false'], '17-1':['Unit','Empty'], '17-2':['id']
};

function parts(step){
  const [op,...rest]=step.split(' ');
  return [op,rest.join(' ')];
}

function needs(text,locals) {
  const tokens=text.match(/[\p{L}_][\p{L}\p{M}\p{N}_'₀-₉]*/gu)??[];
  return [...new Set(tokens.filter(token=>locals.has(token)))];
}

function byCascade(term,locals) {
  if (term?.kind==='ref') return locals.has(term.name);
  if (term?.kind!=='app'||term.fn.kind!=='ref') return false;
  const params=slotParams(term.fn.name,locals.get(term.fn.name));
  return term.args.length===params.length && term.args.every(part=>byCascade(part,locals));
}

export function palette(problem,states) {
  const {key,steps}=problem;
  const [world,number]=key.split('-').map(Number);
  const ops=new Set(steps.map(s=>parts(s)[0]));
  if (world>1 || number>=3) ops.add('exact');
  if (world>1) ops.add('intro');
  if (world>2 || (world===2 && number>=3)) ops.add('apply');
  if (world>=4 && /[×∧↔]/.test(problem.header)) ops.add('constructor');
  if (world>=11 && /=/.test(problem.header)) ops.add('rfl');
  if (world>=6 && /[∨⊕]/.test(problem.header)){ops.add('left');ops.add('right');}
  if (world>1) ops.add('assumption');
  if (ops.has('rcases')) ops.add('cases');
  for(const op of alternatives[key]??[]) ops.add(op);
  const blocks=[];
  const order=['intro','exact','apply','assumption','constructor','left','right','rcases','cases','have','let','rw','rfl','use','refine','exfalso','match','funext','induction','rename_i'];
  for (const op of ops) if(!order.includes(op)) throw Error('Unknown command '+op);
  for (const op of order.filter(x=>ops.has(x))) {
    const id=op+'-arg';
    if(simple.has(op)) {blocks.push({id,code:op});continue;}
    const block={id,code:op+' {arg}',args:[]};
    const args=new Set();
    const scoped=new Map();
    if(op==='have'&&!steps.some(s=>s.startsWith('have '))){
      blocks.push({...block,argumentKind:'have'});
      continue;
    }
    if(op==='let' && key==='4-9') block.scopedChoices=[{value:'g := f.1',requires:['f']},{value:'k := f.2',requires:['f']}];
    if(labels[op]) [block.label,block.labels]=[labels[op][0],{zh:labels[op][0],en:labels[op][1]}];
    const named=op==='intro'||op==='funext';
    if (named) block.argumentKind='name';
    else if (op==='rw') block.selectLocation=true;
    else {
      block.contextual=true;
      block.liveFacts=true;
      if(op==='use') block.argumentKind='witness';
      if(['have','let','rcases','refine','rename_i','match'].includes(op)) block.expressionsOnly=true;
    }
    if (op==='cases'&&key==='10-4') args.add('em P');
    if (['exact','apply'].includes(op)) {
      for(const term of basics[key]??[]) args.add(term);
      if (world===6) for (const term of ['Sum.inl','Sum.inr']) args.add(term);
      if (world===7) for (const term of ['Or.inl','Or.inr']) args.add(term);
      if (world===10 && number<6 || key==='13-10') for(const term of ['em','byContradiction']) args.add(term);
      if (world===12) for (const term of ['true','false']) args.add(term);
    }
    if(op==='use' && [12,13,14].includes(world) && problem.header.includes('Bool')){
      args.add('true');args.add('false');
    }
    steps.forEach((s,index)=>{
      const [cmd,arg]=parts(s);
      if(cmd!==op || !arg) return;
      if(named || op==='rw') {args.add(arg);return;}
      const locals=bindings(states[index][0].context);
      if(!block.expressionsOnly && locals.has(arg) && !['Prop','Type'].includes(locals.get(arg)))return;
      if((op==='exact'||op==='apply') && byCascade(readTerm(arg),locals) && !locals.has(arg)) return;
      const required=needs(arg,locals);
      if(!required.length) args.add(arg);
      else scoped.set(arg,{value:arg,requires:required});
      // The other projection remains selectable, even when it does not solve the goal.
      if(/^[\w.]+\.[12]$/.test(arg) && op==='exact'){
        const other=arg.slice(0,-1)+(arg.endsWith('1')?'2':'1');
        scoped.set(other,{value:other,requires:required});
      }
    });
    if(named && !args.size)args.add('h');
    if(op==='refine' && args.has('⟨?_, ?_, ?_, ?_⟩'))args.add('⟨?_, ?_⟩');
    block.args=named?[...args]:[...args].sort();
    block.scopedChoices??=[...scoped.values()].sort((a,b)=>a.value.localeCompare(b.value,'en'));
    blocks.push(block);
  }
  return blocks;
}

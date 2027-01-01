import test from 'node:test';
import assert from 'node:assert/strict';
import {createRewriteEditor} from '../ui/rewrite-editor.js';
import {atOccurrence, occurrenceOf} from '../ui/rewrite-direction.js';
import {builtInStep, choices, rewriteStep, blocksFromSource, restoreDraft} from '../ui/model.js';

const rw={id:'rw',code:'rw [{arg}]',args:['h','← h']};
const nth={id:'indexed',code:'nth_rewrite 2 [{arg}]',args:['h','← h']};
const level={context:['h : A = B'], blocks:[rw,nth]};
const tick=()=>new Promise(resolve=>setImmediate(resolve));

function testDoc() {
  return {createElement(tag) {
    const n=new EventTarget();
    Object.assign(n,{tag,children:[],attributes:{},textContent:'',
      setAttribute(k,v){this.attributes[k]=v;},getAttribute(k){return this.attributes[k];},
      append(...items){this.children.push(...items);},replaceChildren(...items){this.children=items;}});
    return n;
  }};
}
function fixture(block,props={}) {
  let current,committed;
  const editor=createRewriteEditor(testDoc(),{level,block,presets:choices(block),initial:builtInStep(block),
    difficulty:'auto',onReady:s=>{current=s;},onChange:s=>{committed=s;},...props});
  const update=(prefix='',extra={})=>editor.update({context:level.context,prefix,state:'ready',auto:true,...extra});
  return {editor,update,get current(){return current;},get committed(){return committed;}};
}
const m=(n,term='h')=>({occurrence:n,from:'A',to:'B',before:'F A A',after:n===1?'F B A':'F A B',
  auto:true,autoCount:2,autoAfter:'F B B',instantiatedTerm:term,instance:{term,after:'F B B'}});
const page=async()=>({available:true,matches:[m(1),m(2)],next:null});
function choose(control,value){control.value=value;control.dispatchEvent(new Event('change'));}

test('rw displays the rule once, never offers an occurrence, and expands the automatic result only on click',async()=>{
  const f=fixture(rw,{lookup:page});
  f.update();await tick();
  const [select,toggle]=f.editor.header.children;
  assert.equal(f.editor.header.children.length,2);
  assert.deepEqual(select.children.map(o=>o.textContent),['h : A → B','<- h : A <- B']);
  assert.equal(f.current.text,'rw [h]');
  const panel=f.editor.below.children.at(-1);
  assert.equal(panel.hidden,true);assert.deepEqual(panel.children,[]);
  toggle.dispatchEvent(new Event('click'));
  assert.equal(toggle.attributes['aria-expanded'],'true');
  assert.deepEqual(panel.children.map(n=>n.textContent),['F A A',' ⇒ ','F B B']);
  toggle.dispatchEvent(new Event('click'));assert.equal(panel.hidden,true);
  choose(select,'rw [← h]');assert.equal(f.committed.text,'rw [← h]');
  f.editor.destroy();
});

test('easy deduplicates checked ordinary instances and discards a stale result after an edit',async()=>{
  const calls=[];
  const f=fixture({...rw,args:['lemma']},{palette:true,difficulty:'easy',lookup:(_l,prefix,_r,active)=>new Promise(resolve=>calls.push({prefix,active,resolve}))});
  f.update('a');f.update('b');
  assert.equal(calls[0].active(),false);
  calls[1].resolve({available:true,matches:[m(1,'lemma b'),m(2,'lemma b'),{...m(3),instance:null}],next:null});
  await tick();
  calls[0].resolve({available:true,matches:[m(1,'lemma a')],next:null});await tick();
  assert.equal(f.current.text,'rw [lemma b]');
  assert.deepEqual(f.editor.header.children[0].children.map(o=>o.value),['rw [lemma b]']);
  f.editor.destroy();
});

test('nth chooses a single checked position and preserves the rule and location across reloads',async()=>{
  const stepBlock={...nth,code:'nth_rewrite 2 [{arg}] at hx'};
  const f=fixture(stepBlock,{lookup:page});f.update();await tick();
  const [,position,toggle]=f.editor.header.children;
  assert.deepEqual(position.children.map(o=>o.value),['1','2']);
  choose(position,'1');assert.equal(f.committed.text,'nth_rewrite 1 [h] at hx');
  toggle.dispatchEvent(new Event('click'));
  assert.equal(f.editor.below.children.at(-1).children.at(-1).textContent,'F B A');
  const {text}=f.committed;
  for(const step of [blocksFromSource(text,[stepBlock])[0],
    restoreDraft({source:text,steps:[f.committed]},{blocks:[stepBlock]}).steps[0]]) assert.deepEqual(step,f.committed);
  f.editor.destroy();
});

test('saved positions outside the first page are inspected without losing intervening pages',async()=>{
  const starts=[];
  const f=fixture(nth,{initial:rewriteStep(nth,'nth_rewrite 35 [h]'),lookup:async (_l,_p,_r,_active,start)=>{
    starts.push(start);
    const ns=start===1?[1,2]:start===35?[35]:[3,4];
    return {available:true,matches:ns.map(n=>m(n)),next:start===1?3:null};
  }});
  f.update();await tick();
  assert.deepEqual(starts,[1,35]);
  const pos=f.editor.header.children[1];
  assert.equal(pos.value,'35');
  f.editor.below.children[1].dispatchEvent(new Event('click'));await tick();
  assert.deepEqual(starts,[1,35,3]);assert.deepEqual(pos.children.map(o=>o.value),['1','2','3','4','35']);
  const legacy='rewrite (occs := .pos [2]) [h]';
  assert.equal(occurrenceOf(legacy),2);
  assert.equal(rewriteStep(rw,atOccurrence(legacy,4)).text,'rewrite (occs := .pos [4]) [h]');
  f.editor.destroy();
});

const scoped={id:'ring-rw',code:'rw {arg}',args:['[h1] at hn'],selectLocation:true};
const locals=['n : Nat','hn : 0 < n','h : ∀ (x : R), n • x = (0,0)','h1 : n = 0','hs : n = m'];
function scopedEditor(props={}) {
  const f=fixture(scoped,{level:{blocks:[scoped]},palette:true,initial:null,...props});
  const [rule,field]=f.editor.header.children;
  return {...f,rule,location:field.children[1],step:()=>f.current,change:()=>f.committed};
}

test('the rule and destination menus use the current hypotheses, not the reference tactic',()=>{
  const f=scopedEditor();
  f.update('',{context:locals});
  assert.deepEqual(f.location.children.map(o=>o.value),['⊢','hn','h','h1','hs']);
  assert.equal(f.location.value,'⊢');
  assert.ok(f.rule.children.every(o=>!o.textContent.includes(' at ')));
  assert.ok(f.rule.children.some(o=>o.textContent==='h1 : n → 0'));
  assert.ok(f.rule.children.some(o=>o.textContent==='hs : n → m'));
  choose(f.rule,'rw [hs]');
  assert.equal(f.step().text,'rw [hs]');
  choose(f.location,'hn');
  assert.equal(f.step().text,'rw [hs] at hn');
  choose(f.rule,'rw [← h1]');
  assert.equal(f.step().text,'rw [← h1] at hn');
  choose(f.location,'h');
  assert.equal(f.change().text,'rw [← h1] at h');
  choose(f.location,'⊢');
  assert.equal(f.step().text,'rw [← h1]');
  choose(f.location,'hn');
  f.update('new branch',{context:['m : Nat','pos : 0 < m','heq : m = 2']});
  assert.deepEqual(f.location.children.map(o=>o.value),['⊢','pos','heq']);
  assert.equal(f.location.value,'⊢');
  assert.equal(f.step().text,'rw [heq]');
  assert.ok(f.rule.children.every(o=>!o.textContent.includes('h1')));
  f.editor.destroy();
});

test('saved scoped rewrites keep their original target and allow re-editing without changing the equation',()=>{
  const original=rewriteStep(scoped,'rw [← hs] at h');
  const f=scopedEditor({palette:false,initial:original});
  f.update('before',{context:locals});
  assert.equal(f.location.value,'h');
  assert.equal(f.rule.value,'rw [← hs]');
  choose(f.location,'hn');
  const step=f.change();
  assert.equal(step.text,'rw [← hs] at hn');
  assert.deepEqual(restoreDraft({source:step.text,steps:[step]},{blocks:[scoped]}).steps,[step]);
  choose(f.rule,'rw [h1]');
  assert.equal(f.step().text,'rw [h1] at hn');
  f.editor.destroy();
});

test('easy mode can select a hypothesis even when the goal has no rewrite matches',async()=>{
  const calls=[];
  const f=scopedEditor({difficulty:'easy',lookup:async(_l,_p,cmd)=>{
    calls.push(cmd);
    return {available:true,matches:cmd==='rw [h1] at hn'?[m(1,'h1')]:[],next:null};
  }});
  f.update('prefix',{context:locals});
  await tick();
  assert.equal(f.step(),null);
  choose(f.location,'hn');
  await tick();
  assert.ok(calls.includes('rw [h1] at hn'));
  assert.equal(f.step()?.text,'rw [h1] at hn');
  choose(f.location,'⊢');
  await tick();
  assert.equal(f.step(),null);
  f.editor.destroy();
});

test('match-only keeps the location picker available and filters against the chosen hypothesis',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  const f=scopedEditor({checkRules:async(_level,_prefix,candidates)=>({
    available:true,applicable:candidates.filter(c=>c==='rw [hs] at hn'),
  })});
  f.update('test',{context:locals});
  t.mock.timers.tick(120);
  await Promise.resolve();
  assert.equal(f.step(),null);
  assert.ok(f.location.children.some(o=>o.value==='hn'));
  choose(f.location,'hn');
  t.mock.timers.tick(120);
  await Promise.resolve();
  assert.equal(f.step().text,'rw [hs] at hn');
  assert.deepEqual(f.rule.children.map(o=>o.value),['rw [hs]']);
  f.editor.destroy();
});

test('manual rules and grouped rewrites preserve the independent destination',()=>{
  const f=scopedEditor({manual:(_previous,save)=>save('← hs, h1')});
  f.update('test',{context:locals});
  choose(f.location,'h');
  choose(f.rule,':manual');
  assert.equal(f.step().text,'rw [← hs, h1] at h');
  choose(f.location,'⊢');
  assert.equal(f.step().text,'rw [← hs, h1]');
  f.editor.destroy();
});

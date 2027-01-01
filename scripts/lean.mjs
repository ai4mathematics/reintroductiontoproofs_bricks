import {read,extract,declaration} from './source.mjs';
import {sequence} from './curriculum.mjs';
import {useTactic} from 'lean4bricks/runtime/use.js';

// These concepts are introduced by a construction. Only later tasks can
// call the named implementation; a library entry must work in its own worker.
export const acquired={
  '5-6':`theorem And.curry {P Q R : Prop} (h : P ∧ Q → R) : P → Q → R :=
  fun p q => h ⟨p,q⟩`,
  '5-7':`theorem And.uncurry {P Q R : Prop} (h : P → Q → R) : P ∧ Q → R :=
  fun pq => h pq.1 pq.2`,
  '2-7':`def Function.swap {A B C : Type} (f : A → B → C) (b : B) (a : A) : C := f a b`,
  '4-8':`def Prod.components {X A B : Type} (f : X → A × B) : (X → A) × (X → B) :=
  ⟨fun x => (f x).1, fun x => (f x).2⟩`,
  '4-9':`def Prod.lift {X A B : Type} (f : (X → A) × (X → B)) : X → A × B :=
  fun x => ⟨f.1 x, f.2 x⟩`,
  '6-3':`def Sum.components {A B C : Type} (f : A ⊕ B → C) : (A → C) × (B → C) :=
  ⟨fun a => f (.inl a), fun b => f (.inr b)⟩`,
  '6-4':`def Sum.lift {A B C : Type} (g : A → C) (h : B → C) : A ⊕ B → C := Sum.elim g h`,
};
const order=new Map(sequence.map((l,i)=>[l.key,i]));
function unlocked(key) {
  return Object.entries(acquired).filter(([origin])=>order.get(origin)<order.get(key))
    .map(([,declaration])=>declaration);
}

const bijective=`def Function.Bijective {A B : Type} (f : A → B) : Prop :=
  Function.Injective f ∧ Function.Surjective f`;
const invertible=`def Function.Invertible {A B : Type} (f : A → B) : Prop :=
  ∃ g : B → A, g ∘ f = id ∧ f ∘ g = id`;

// Additional lemmas needed for individual challenges.
const library={
  '14-8':`theorem Bool.not_injective : ∀ x y : Bool, not x = not y → x = y := by
  intro x y
  cases x <;> cases y <;> decide
theorem Bool.not_surjective : ∀ b : Bool, ∃ x : Bool, not x = b := by
  intro b
  exact ⟨not b, by cases b <;> rfl⟩`,
  '16-10':`theorem Function.Injective.of_comp {A B C : Type} (f : A → B) (g : B → C)
    (inj : ∀ x y : A, (g ∘ f) x = (g ∘ f) y → x = y) : ∀ x y : A, f x = f y → x = y :=
  fun x y h => inj x y (congrArg g h)
theorem pred_comp_succ : pred ∘ succ = id := by funext n; rfl`
};

// Replace GameServer-specific commands, retaining the mathematical targets.
const boolTable=['cases x','cases y','rfl','rfl','cases y','rfl','rfl'];
const overrides={
  '6-8':['constructor','intro f','constructor','intro a','exact (f (Sum.inl a)).1','constructor','intro b','exact (f (Sum.inr b)).1','constructor','intro a','exact (f (Sum.inl a)).2','intro b','exact (f (Sum.inr b)).2','intro p','rcases p with ⟨f, g, h, k⟩','intro x','rcases x with a | b','exact ⟨f a, h a⟩','exact ⟨g b, k b⟩'],
  '12-6':boolTable,
  '12-7':['constructor',...boolTable,...boolTable],
  '14-5':['intro x y','intro p','cases x','cases y','rfl','cases p','cases y','cases p','rfl'],
  '14-8':['constructor','exact Bool.not_injective','exact Bool.not_surjective'],
  '14-9':['use not','constructor',...['intro b','cases b','rfl','rfl'],...['intro b','cases b','rfl','rfl']],
  '16-2':['constructor','rfl','constructor','rfl','constructor','rfl','constructor','rfl','rfl'],
  '2-5':['intro b','exact a'],
  '3-6':['intro q','exact p'],
  '5-10':['intro p h k l g f','apply l','intro u','have st := h (k u p)','have vw := f st.1','have xy := g ⟨vw.2, st.2, vw.1⟩','exact xy.2'],
  '7-1':['left','exact p'],
  '7-3':['intro h','rcases h with p | q','right','exact p','left','exact q'],
  '10-4':['intro npq','have lem := em P','rcases lem with p | np','right','intro q','have pq : P ∧ Q := ⟨p, q⟩','apply npq','exact pq','exact Or.inl np'],
  '10-6':['apply dne','intro nlem','have np : ¬ P := fun p ↦ nlem (Or.inl p)','apply nlem','right','exact np'],
  '12-1':['refine ⟨?_, ?_⟩','intro b','cases b','exact true','exact false','constructor','rfl','rfl'],
  '12-8':['intro p','let P : Bool → Prop := fun b ↦ match b with | false => False | true => True','have tr : P true → P false := by intro x; rw [p]; exact x','exact tr True.intro'],
  '12-9':['use true','use true','use false','rfl'],
  '13-5':['rcases x with a | b','left','use a','rfl','right','use b','rfl'],
  '14-12':['use (fun b ↦ Classical.choose (surj b))','constructor','intro x','apply inj','exact Classical.choose_spec (surj (f x))','intro b','exact Classical.choose_spec (surj b)'],
  '14-15':['constructor','intro hyp','rcases hyp with ⟨g, iso⟩','use g','constructor','intro a','exact congrFun iso.1 a','intro b','exact congrFun iso.2 b','intro hyp','rcases hyp with ⟨g, inv⟩','use g','constructor','funext a','exact inv.1 a','funext b','exact inv.2 b'],
  '16-5':['funext n','rfl'],
  '16-8':['intro m n','constructor','rfl','induction n','rfl','rw [add_succ]','rename_i k hk','rw [hk]','rfl'],
  '16-9':['intro m n','induction n','rw [zero_add]','rfl','rename_i k hk','rw [add_succ]','rw [hk]','rw [succ_add]'],
  '16-4':['refine ⟨?_, ?_⟩','intro n','match n with | zero => exact zero | succ k => exact k','constructor','rfl','intro n','rfl'],
  '17-5':['refine ⟨?_, ?_, ?_, ?_⟩','intro f x y','exact f ⟨x, y⟩','intro f p','exact f p.1 p.2','intro f','rfl','intro f','rfl']
};
function normalize(key,raw){
  if(overrides[key]) return overrides[key];
  const steps=[];
  if(['12-3','12-5'].includes(key)) steps.push('refine ⟨?_, ?_⟩');
  for(let line of raw){
    if(line==='constructor' && !steps.length && (key.startsWith('15-')||key==='17-6')) line='refine ⟨?_, ?_, ?_, ?_⟩';
    if(line==='constructor' && key==='17-6') line='refine ⟨?_, ?_⟩';
    if(line.endsWith(' <;> rfl')) {steps.push(line.split(' <;>')[0],'rfl','rfl'); continue;}
    if(line==='ext') line='funext x';
    line=line.replace(/^ext /,'funext ');
    if(line==='induction n with k hk'){steps.push('induction n');continue;}
    if(line==='rfl' && steps.at(-1)?.startsWith('rw ')) continue;
    if(line==='rcases hk with even | odd'||line==='rw [hk]') {
      if(!steps.includes('rename_i k hk')) steps.push('rename_i k hk');
    }
    steps.push(line);
  }
  if (['11-11','14-3','14-4','16-3'].includes(key)) steps.push('rfl');
  return steps;
}
export function challenge(l) {
  const {key}=l;
  const [w,n]=key.split('-').map(Number);
  const metadata=l.extra
    ? {...declaration(l.extra.header,key),title:l.extra.title[1],steps:l.extra.proof}
    : extract(l);
  const isData=l.extra?.data??([2,4,6,8,15,17].includes(w)||w===1&&n!==2);
  const steps=normalize(key,metadata.steps).flatMap(line=>
    line.startsWith('intro ') ? line.slice(6).split(/\s+/).map(x=>'intro '+x) : [line]);
  const prelude=['set_option linter.all false',w>=16&&read('Game/Metadata/Nat.lean'), w===16&&'open Nat',key==='16-9'&&'open Nat (zero_add)',
    ...unlocked(key), order.get(key)>=order.get('14-8')&&bijective, order.get(key)>=order.get('14-9')&&invertible,
    w>=15&&read('Game/Metadata/Equivalence.lean').replace('structure Equiv','public structure Equiv'),
    (w===10&&n<6||key==='13-10')&&'open Classical (em byContradiction)', library[key], steps.some(s=>s.startsWith('use '))&&useTactic
  ].filter(Boolean).join('\n\n');
  return {...metadata,id:'proofs-'+key,key,prelude,steps,
    theoremHeader:(isData?'def':'theorem')+' brickChallenge '+metadata.header+' := by'};
}
export const problems=sequence.map(challenge);

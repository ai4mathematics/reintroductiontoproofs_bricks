// A compact bilingual reference. Signatures here are mathematical schemas.
// Each named entry links to the source exercise where the notion is introduced.
const notes={
  Unit:['() : Unit','单位类型只有一个元素。','The unit type has just one element.'],
  Prop:['P : Prop   p : P','P 是命题，p 才是它的证明。','P is a proposition. A term p of type P is evidence for it.'],
  True:['True.intro : True','真命题有直接的证明。','True has an immediate proof.'],
  Type:['Type : Type 1','类型也有类型，且所在层级更高。','A type universe belongs to a higher universe.'],
  id:['id : A → A','恒等函数把输入原样返回。','The identity returns its input.'],
  '∘':['(g ∘ f) x = g (f x)','先做右边的 f，再做左边的 g。','Apply f first, then g.'],
  'Function.swap':['(A → B → C) → B → A → C','交换两个输入的次序。','Interchange the two inputs.'],
  'Prod.fst':['p.1 : A   (p : A × B)','取有序对的第一项。','Project the first component.'],
  'Prod.snd':['p.2 : B   (p : A × B)','取有序对的第二项。','Project the second component.'],
  'Prod.swap':['A × B → B × A','交换有序对的两个分量。','Exchange the components of a pair.'],
  'Function.curry':['(A × B → C) → A → B → C','把一个配对输入改成两个依次给出的输入。','Accept the components of a pair one at a time.'],
  'Function.uncurry':['(A → B → C) → A × B → C','把两个输入合为一对。','Pass both inputs in a single pair.'],
  'Prod.components':['(X → A × B) → (X → A) × (X → B)','用投影把一个函数拆成两个。','Project each component of the output.'],
  'Prod.lift':['(X → A) × (X → B) → (X → A × B)','对同一输入，把两个函数的输出配对。','Pair the two outputs at the same input.'],
  'And.symm':['P ∧ Q → Q ∧ P','交换两个合取分量。','Swap the two proofs in a conjunction.'],
  '↔':['P ↔ Q','分别证明 P → Q 与 Q → P。','Supply both directions, P → Q and Q → P.'],
  'And.curry':['(P ∧ Q → R) → P → Q → R','将合取前提拆成两个前提。','Separate a conjunctive premise into two premises.'],
  'And.uncurry':['(P → Q → R) → P ∧ Q → R','把两个前提放入一个合取。','Combine two premises into a conjunction.'],
  'Sum.inl':['A → A ⊕ B','保留左侧标签和 A 中的值。','Tag a value from A as left.'],
  'Sum.inr':['B → A ⊕ B','保留右侧标签和 B 中的值。','Tag a value from B as right.'],
  'Sum.components':['(A ⊕ B → C) → (A → C) × (B → C)','分别限制在左右两种输入上。','Restrict a function to each side.'],
  'Sum.lift':['(A → C) → (B → C) → A ⊕ B → C','按标签选择处理函数。','Choose the appropriate function by the tag.'],
  'Sum.swap':['A ⊕ B → B ⊕ A','把左标签换为右标签，反之亦然。','Reverse the tags.'],
  'Or.inl':['P → P ∨ Q','左边成立就可证明析取。','Evidence for the left side suffices.'],
  'Or.inr':['Q → P ∨ Q','右边成立就可证明析取。','Evidence for the right side suffices.'],
  'Or.symm':['P ∨ Q → Q ∨ P','按情况交换两个选项。','Swap the alternatives by cases.'],
  Empty:['Empty : Type','空类型没有元素。','The empty type has no inhabitants.'],
  'Empty.elim':['Empty → A','对没有可能的输入，无需提供分支。','There are no input cases to handle.'],
  False:['False : Prop','假命题没有证明。','False has no proof in a consistent context.'],
  'False.elim':['False → P','从矛盾可推出任意命题。','A contradiction implies any proposition.'],
  '¬':['¬ P = (P → False)','否定 P 就是从 P 推出矛盾。','Negating P means deriving a contradiction from P.'],
  absurd:['P → ¬ P → Q','一条证据和它的否定构成矛盾。','Evidence and its negation contradict each other.'],
  'Classical.byContradiction':['¬ ¬ P → P','经典反证法允许消去双重否定。','Classical reasoning permits double negation elimination.'],
  'Classical.em':['∀ P : Prop, P ∨ ¬ P','排中律允许按 P 是否成立分情况。','Excluded middle permits a case split on P.'],
  rfl:['a = a','两边按定义化为同一项。','Both sides reduce to the same term.'],
  'Eq.symm':['x = y → y = x','颠倒等式方向。','Reverse an equality.'],
  'Eq.trans':['x = y → y = z → x = z','连接两条等式。','Chain two equalities.'],
  congrArg:['x = y → f x = f y','同一函数作用于相等的输入。','Apply the same function to equal inputs.'],
  congrFun:['f = g → ∀ x, f x = g x','把相等的函数作用于同一输入。','Evaluate equal functions at the same input.'],
  Bool:['Bool : Type','布尔值只有 false 与 true。','The two Boolean values are false and true.'],
  'Bool.not':['not : Bool → Bool','把布尔值反转。','Flip a Boolean.'],
  'Bool.false':['false : Bool','布尔值 false 与命题 False 有不同类型。','The value false and proposition False have different types.'],
  'Bool.true':['true : Bool','布尔值 true 是数据。','The value true is data.'],
  'Bool.and':['x && y','两边都为真才返回真。','Return true when both inputs are true.'],
  'Bool.or':['x || y','至少一边为真就返回真。','Return true if at least one input is true.'],
  'Bool.noConfusion':['false = true → False','不同构造子的结果不相等。','Different Boolean constructors give unequal results.'],
  '∀':['∀ x : A, P x','对任意 x 都要给出证明。','Prove the claim for an arbitrary x.'],
  '∃':['∃ x : A, P x','给出一个见证，并证明性质成立。','Supply a witness and prove its property.'],
  'Function.surjective':['∀ b, ∃ a, f a = b','每个目标值都有原像。','Every value in the codomain has a preimage.'],
  'Function.injective':['∀ x y, f x = f y → x = y','相同输出只能来自相同输入。','Equal outputs imply equal inputs.'],
  'Function.bijective':['Injective f ∧ Surjective f','同时具有单射性和满射性。','Both injective and surjective.'],
  'Function.invertible':['∃ g, g ∘ f = id ∧ f ∘ g = id','同一个 g 在两边都是逆。','One function g is an inverse on both sides.'],
  'Classical.choose':['h : ∃ x, P x  ⟹  h.choose','经典选择给出一个见证，通常不能计算。','Classical choice gives a generally noncomputable witness.'],
  'Classical.choose_spec':['P h.choose','所选见证满足要求。','The chosen witness has the required property.'],
  Equiv:['A ≃ B','给出正反两个函数，再验证两条逆律。','Give both functions and verify both inverse laws.'],
  Nat:['ℕ = Nat','从零和后继构造自然数。','Natural numbers are built from zero and successor.'],
  'Nat.zero':['0 : Nat','零是归纳的起点。','Zero starts the induction.'],
  'Nat.succ':['Nat.succ n = n + 1','后继是下一个自然数。','The successor is the next natural number.'],
  'Nat.pred':['Nat.pred 0 = 0','前驱函数在零处仍返回零。','The predecessor of zero is defined to be zero.'],
  'Nat.pred_succ':['Nat.pred (Nat.succ n) = n','先后继再取前驱会回到原数。','Predecessor undoes successor.'],
  'Nat.add':['m + n','加法对第二个参数递归。','Addition recurses on the second argument.'],
  'Nat.add_zero':['m + 0 = m','右侧加零按定义化简。','Adding zero on the right reduces by definition.'],
  'Nat.zero_add':['0 + m = m','左侧加零可用归纳证明。','Prove the left zero law by induction.'],
  'Nat.add_succ':['m + Nat.succ n = Nat.succ (m + n)','右侧的后继可以移到和的外面。','Move the successor out of the second argument.'],
  'Nat.succ_add':['Nat.succ m + n = Nat.succ (m + n)','左侧的后继可以移到和的外面。','Move the successor out of the first argument.'],
  'Nat.add_comm':['m + n = n + m','交换加数不影响和。','Swap the summands without changing the sum.'],
  'Σ':['(a : A) × B a','第二个分量的类型由第一个分量的值决定。','The type of the second component depends on the first.'],
  'Π':['(a : A) → B a','输出类型可以随输入的值变化。','The result type can depend on the input.'],
};

const extras = {
  '1-1':['Type'], '1-2':['Prop'], '9-1':['False'], '17-2':['Π'], '17-4':['Σ']
};
const tactics=[
  ['induction','对自然数归纳，先证零，再证后继。用 rename_i 给归纳变量和假设取名。','Prove the zero and successor cases. Use rename_i to name the predecessor and induction hypothesis.'],
  ['refine','⟨?_, ?_⟩ 留下两个待填的分量。先给出数据，再验证它满足的条件。','Each ?_ in a tuple opens a new goal. Supply the data before verifying their laws.'],
  ['let','为局部对象命名，之后可以展开它的定义。','Name a local value. Its definition can be unfolded later.'],
  ['match','按构造子给出每种输入的结果。','Specify a result for each input constructor.'],
  ['assumption','在上下文中寻找一个类型符合目标的项。','Search the context for a term whose type matches the goal.'],
  ['constructor','按构造子的分量拆分目标，先处理当前分支。','Split the goal into constructor fields. Work on the active branch first.'],
  ['apply','把规则的结论与目标对齐，留下需要证明的前提。','Match the conclusion of a rule to the goal and prove the missing premises.'],
  ['intro','给任意输入或暂时假设取名。可从菜单选名字或自定义。','Name an arbitrary input or a temporary assumption. Pick a suggested name or enter another one.'],
  ['exact','选择证明或数据。点右箭头可逐层选择函数的参数。','Select evidence or data. Expand a function with the arrow to supply its arguments.'],
  ['rw','正向用等式左边换成右边，反向则相反。若剩下的等式显然成立，Lean 可能自动完成。','Rewrite left to right or reverse the equality. Lean may close a reflexive result automatically.'],
  ['use','选择见证，再证明它满足条件。','Choose a witness, then prove the remaining condition.']
].map(([id,zh,en])=>({id,meaning:{zh,en}}));

function entry(id,origin) {
  if(!notes[id]) throw Error('Missing glossary entry '+id);
  const [signature,zh,en]=notes[id];
  return {id,name:id,origin,signature,meaning:{zh,en}};
}
export function referenceLibrary(worlds){
  const defs=new Map(), facts=new Map(), levels=[];
  for(const level of worlds.flatMap(w=>w.levels)){
    const id='proofs-'+level.key;
    const before=[...facts.keys()];
    for(const name of extras[level.key]??[]) if(!defs.has(name))defs.set(name,entry(name,id));
    for(const m of level.s.matchAll(/^New(Definition|Theorem) (.+)$/gm)){
      const entries=m[1]==='Definition'?defs:facts;
      for(const raw of m[2].trim().split(/\s+/)){
        const plain=raw.replace(/[«»]/g,'').replace('ReintroductionToProofs.','');
        const key=({'Type.Type':'Type',circ:'∘',neg:'¬',iff:'↔'})[plain]??plain;
        if(!entries.has(key)) entries.set(key,entry(key,id));
      }
    }
    // Expose a library theorem only after its own exercise. The constructive
    // challenge also withholds the classical principles it asks us to compare.
    levels.push({id,definitions:[...defs.keys()],theorems:before.filter(name=>
      !(level.key==='10-6' && name.startsWith('Classical.')))});
  }
  return {definitions:[...defs.values()],theorems:[...facts.values()],tactics,levels};
}

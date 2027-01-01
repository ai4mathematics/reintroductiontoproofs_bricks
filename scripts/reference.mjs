import {acquired} from './lean.mjs';
// A compact bilingual reference. Signatures here are mathematical schemas.
// Each named entry links to the source exercise where the notion is introduced.
const notes={
  'Term':['a : A','项（term）是 Lean 检查类型的表达式。变量、函数、函数应用和证明都是项。','A term is an expression whose type Lean checks. Variables, functions, applications and proofs are terms.'],
  'Context':['Γ ⊢ t : T','这是类型判断的数学写法。局部上下文 Γ 记录当前的变量、假设与局部定义。在证明状态中，⊢ T 表示仍需构造 t。','This is a typing judgment in mathematical notation. The local context Γ contains variables, hypotheses and local definitions. A proof state showing ⊢ T asks for a term t.'],
  'Tactic':['example (U : Type) (u : U) : U := by assumption','策略（tactic）操作证明状态。Lean 检查最终构造出的项。这里 by 开始策略序列。','A tactic acts on a proof state. Lean checks the resulting term. Here by starts a tactic sequence.'],
  'Proof term':['p : P','命题 P 的证明是类型为 P 的项。证明无关性指同一命题的任意两个证明在 Lean 中定义相等。','A proof of P is a term of type P. Proof irrelevance makes proofs of the same proposition definitionally equal in Lean.'],
  'fun':['fun x : A ↦ x','λ 抽象是函数类型的引入规则。参数 x 的作用域是函数体。','Lambda abstraction introduces a function. The parameter x is bound in the body.'],
  'Application':['f a b = (f a) b','函数应用是函数类型的消去规则，向左结合。若 f : A → B → C，部分应用 f a 的类型是 B → C。','Function application eliminates a function type and associates to the left. For f : A → B → C, partial application f a has type B → C.'],
  'Curry–Howard':['P → Q','命题对应类型，证明对应项，蕴含的证明是从前件的证明构造后件证明的函数。','Propositions correspond to types and proofs to terms. An implication is proved by mapping proofs of its premise to proofs of its conclusion.'],
  'Modus ponens':['h : P → Q, p : P ⊢ h p : Q','肯定前件式又称蕴含消去。h p 是函数应用。','Modus ponens is implication elimination. The term h p is a function application.'],
  'Prod.mk':['Prod.mk a b : A × B','积类型 Prod 的构造子。在期望类型已知时可用匿名构造子语法 ⟨a, b⟩。','The constructor of Prod. With an expected type you may use the anonymous constructor notation ⟨a, b⟩.'],
  'And.intro':['And.intro p q : P ∧ Q','合取引入，给定两个证明得到合取的证明。投影是 And.left 与 And.right。','Conjunction introduction takes two proofs. Its projections are And.left and And.right.'],
  'Iff.mp':['(P ↔ Q) → P → Q','从逻辑等价中取正向蕴含。','Obtain the forward implication from an equivalence.'],
  'Iff.mpr':['(P ↔ Q) → Q → P','从逻辑等价中取反向蕴含。','Obtain the reverse implication from an equivalence.'],
  'Or.elim':['P ∨ Q → (P → R) → (Q → R) → R','析取消去。两种情况必须证明同一命题 R。','Disjunction elimination. Both cases must establish the same proposition R.'],
  'Decidable':['Decidable P : Type','判定数据的构造子为 Decidable.isFalse 和 Decidable.isTrue，分别携带 ¬P 和 P 的证明。','The constructors Decidable.isFalse and Decidable.isTrue carry proofs of ¬P and P respectively.'],
  'Eq':['Eq a b','等式命题写作 a = b。定义相等指 Lean 能通过计算与展开等内在规则识别为相同。命题相等则需要一个等式证明。','The proposition Eq a b is written a = b. Lean recognizes definitional equality by conversion. Propositional equality requires an equality proof.'],
  'Exists.intro':['Exists.intro a ha : ∃ x, P x','存在引入需要见证 a 与证明 ha : P a。','Existential introduction needs a witness a and a proof ha : P a.'],
  'Exists.elim':['(∃ x, P x) → (∀ x, P x → Q) → Q','存在消去时结论 Q 是命题，不能任意改成数据类型。','When eliminating an existential, the conclusion Q is a proposition. It cannot be replaced by an arbitrary data type.'],
  'Function.LeftInverse':['Function.LeftInverse g f','对每个 x，g (f x) = x。称 g 是 f 的左逆。','For every x, g (f x) = x. The function g is a left inverse of f.'],
  'Function.RightInverse':['Function.RightInverse g f','对每个 y，f (g y) = y。称 g 是 f 的右逆。','For every y, f (g y) = y. The function g is a right inverse of f.'],
  'Classical.choice':['Nonempty A → A','经典选择公理。Classical.choose 可从存在证明非计算地取得见证。','The axiom of choice. Classical.choose can noncomputably select a witness from an existence proof.'],
  'funext':['(∀ x, f x = g x) → f = g','函数外延性。funext 既是定理名也是策略名，congrFun 则从函数等式得到逐点等式。','Function extensionality. funext names both a theorem and a tactic. Conversely, congrFun gives pointwise equality from function equality.'],
  'Equiv.mk':['Equiv.mk f g left_inv right_inv','课程结构体 Equiv 的构造子。字段 toFun、invFun 是映射，left_inv、right_inv 是逆律证明。','Constructor of the course structure Equiv. The two maps are toFun and invFun. The fields left_inv and right_inv prove the inverse laws.'],
  'Nat.rec':['Nat.rec z step n','自然数的递归子。依赖于 n 的目标族称为 motive，z 处理零，step 处理后继。','The recursor for natural numbers. The target family is the motive. The term z handles zero and step handles successors.'],
  'Nat.mul_succ':['m * Nat.succ n = m * n + m','乘法对第二个参数递归。','Multiplication recurses on its second argument.'],
  'Sigma.mk':['Sigma.mk x y : Σ a : A, B a','依赖对的构造子。y 的类型是 B x。投影 Sigma.fst 与 Sigma.snd 分别取出两个分量。','Constructor of a dependent pair. The type of y is B x. The projections are Sigma.fst and Sigma.snd.'],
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
  'False.elim':['False.elim {C : Sort u} : False → C','False 没有构造子。False.elim 允许消去到任意 Sort u，包括命题和数据类型。','False has no constructors. False.elim eliminates into any Sort u, including propositions and data types.'],
  '¬':['(¬ P) = (P → False)','否定 P 就是从 P 推出矛盾。','Negating P means deriving a contradiction from P.'],
  absurd:['P → ¬ P → Q','一条证据和它的否定构成矛盾。','Evidence and its negation contradict each other.'],
  'Classical.byContradiction':['¬ ¬ P → P','经典反证法允许消去双重否定。','Classical reasoning permits double negation elimination.'],
  'Classical.em':['∀ P : Prop, P ∨ ¬ P','排中律允许按 P 是否成立分情况。','Excluded middle permits a case split on P.'],
  rfl:['a = a','若两边定义相等，可用自反性证明。','Reflexivity proves equality of definitionally equal terms.'],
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
  'Function.Surjective':['∀ b, ∃ a, f a = b','每个目标值都有原像。','Every value in the codomain has a preimage.'],
  'Function.Injective':['∀ x y, f x = f y → x = y','相同输出只能来自相同输入。','Equal outputs imply equal inputs.'],
  'Function.Bijective':['Function.Injective f ∧ Function.Surjective f','同时具有单射性和满射性。','Both injective and surjective.'],
  'Function.Invertible':['∃ g, g ∘ f = id ∧ f ∘ g = id','这里用函数复合等式定义可逆。由 funext 和 congrFun 可证明它等价于逐点逆律。','Invertibility here uses equalities of composites. The theorems funext and congrFun relate them to pointwise inverse laws.'],
  'Classical.choose':['Classical.choose h : A','经典选择给出一个见证，通常不能计算。','Classical choice gives a generally noncomputable witness.'],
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
  '1-1':['Type','Term','Context','Tactic'], '1-2':['Prop','Proof term'],
  '2-1':['fun'], '2-2':['Application'], '3-1':['Curry–Howard'], '3-2':['Modus ponens'],
  '4-1':['Prod.mk'], '5-1':['And.intro'], '5-4':['Iff.mp','Iff.mpr'], '7-orElim':['Or.elim'],
  '9-1':['False'], '10-decidable':['Decidable'], '10-specialize':['∀'], '11-1':['Eq'],
  '12-witness':['∃','Exists.intro'], '13-existsElim':['Exists.elim'],
  '14-9':['Function.LeftInverse','Function.RightInverse'],
  '14-rightInverse':['Classical.choice','Classical.choose'], '14-13':['funext'],
  '15-equivId':['Equiv','Equiv.mk'], '16-induction':['Nat.rec'], '16-multiply':['Nat.mul_succ'],
  '17-indexed':['Π'], '17-sigma':['Σ','Sigma.mk']
};
const tactics=[
  ['left','给出左边的证据来证明析取，或选左标签构造余积。','Prove a disjunction by its left side, or choose the left tag to construct a sum.'],
  ['right','给出右边的证据来证明析取，或选右标签构造余积。','Prove a disjunction by its right side, or choose the right tag to construct a sum.'],
  ['rename_i','为带 ✝ 的自动生成项取可用的名字。按上下文顺序命名最后几项。','Give accessible names to entries marked ✝. The last entries are named in context order.'],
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
  ['use','在本课程的 Lean Init 环境中，use w 是课程宏，展开为 refine (Exists.intro w ?_)。提供见证 w 后，还需要证明性质。','In this course’s Lean Init environment, use w is a course macro for refine (Exists.intro w ?_). Supply the witness w, then prove the property.']
].map(([id,zh,en])=>({id,meaning:{zh,en}}));

function entry(id,origin) {
  if(!notes[id]) throw Error('Missing glossary entry '+id);
  const [signature,zh,en]=notes[id];
  const courseDefined=['Equiv','Equiv.mk','Function.swap','Prod.lift','Prod.components','Sum.lift',
    'Sum.components','And.curry','And.uncurry','Function.Bijective','Function.Invertible'].includes(id);
  return {id,name:id,origin,signature,meaning:courseDefined
    ? {zh:'本课程定义。'+zh,en:'Defined in this course. '+en}
    : {zh,en}};
}
export function referenceLibrary(worlds){
  const defs=new Map(), facts=new Map(), levels=[];
  for(const level of worlds.flatMap(w=>w.levels)){
    const id='proofs-'+level.key;
    if(level.key==='14-rightInverse') facts.set('Classical.choose_spec',entry('Classical.choose_spec',id));
    const before=[...facts.keys()];
    for(const name of extras[level.key]??[]) if(!defs.has(name))defs.set(name,entry(name,id));
    for(const m of level.s.matchAll(/^New(Definition|Theorem) (.+)$/gm)){
      const entries=m[1]==='Definition'?defs:facts;
      for(const raw of m[2].trim().split(/\s+/)){
        const plain=raw.replace(/[«»]/g,'').replace('ReintroductionToProofs.','');
        const key=({'Type.Type':'Type',circ:'∘',neg:'¬',iff:'↔',
          'Function.surjective':'Function.Surjective','Function.injective':'Function.Injective',
          'Function.bijective':'Function.Bijective','Function.invertible':'Function.Invertible'})[plain]??plain;
        if(!entries.has(key)) entries.set(key,entry(key,id));
      }
    }
    // Expose a library theorem only after its own exercise. The constructive
    // challenge also withholds the classical principles it asks us to compare.
    const introduced=Object.hasOwn(acquired,level.key);
    const available=[...defs].filter(([,entry])=>!introduced || entry.origin!==id).map(([key])=>key);
    levels.push({id,definitions:available,theorems:before.filter(name=>
      !(['9-notNotEM','10-decidable','10-6'].includes(level.key) && name.startsWith('Classical.')))});
  }
  return {definitions:[...defs.values()],theorems:[...facts.values()],tactics,levels};
}

export default {
  rightInverse: {
    header: '{A B : Type} (f : A → B) (surj : Function.Surjective f) : ∃ g : B → A, Function.RightInverse g f',
    data: false,
    proof: ['use (fun b ↦ Classical.choose (surj b))', 'intro b', 'exact Classical.choose_spec (surj b)'],
    title: ['用经典选择构造右逆', 'Construct a right inverse by classical choice'],
    intro: [
      'Function.Surjective f 表示每个 b : B 都有原像。现在要选出一个函数 g : B → A，使每个 b 都满足 f (g b) = b。Lean 把这条性质写作 Function.RightInverse g f，因为 g 在复合 f ∘ g 的右侧。',
      'Function.Surjective f says that every b : B has a preimage. Choose a function g : B → A such that f (g b) = b for every b. Lean calls this Function.RightInverse g f because g appears on the right in f ∘ g.'
    ],
    reason: [
      'surj b 是存在命题 ∃ a : A, f a = b 的证明。Classical.choose 从这样的证明中选出一个 a，Classical.choose_spec 则证明所选的 a 满足条件。定义 g 时需要哪一个？验证右逆时呢？',
      'The term surj b proves ∃ a : A, f a = b. Classical.choose selects an a from such a proof. Classical.choose_spec proves that the selected a meets the condition. Which do you need to define g, and which to verify the right inverse law?'
    ],
    action: [
      '在 use 中选一个接收 b 并返回原像的函数。目标变成右逆条件后，用 intro 引入任意 b。比较 exact 菜单中证明项的结论与目标等式。',
      'In use, choose a function that takes b and returns a preimage. Once the goal is the right inverse law, introduce an arbitrary b with intro. Compare the conclusions of the proof terms in exact with the target equation.'
    ],
    conclusion: [
      '这一构造依赖选择公理 Classical.choice，未给出计算原像的算法。只用了满射性，因此即使一个 b 有多个原像，也能选出右逆。要证明另一条逆律，还得说明为什么选回的一定是原输入。',
      'This construction relies on the axiom Classical.choice and gives no algorithm for computing preimages. Surjectivity suffices even if b has several preimages. The other inverse law requires showing why the chosen preimage must be the original input.'
    ]
  },

  leftInverse: {
    header: '{A B : Type} (f : A → B) (g : B → A) (h : g ∘ f = id) : Function.LeftInverse g f',
    data: false,
    proof: ['intro a', 'exact congrFun h a'],
    title: ['从函数等式得到左逆律', 'From function equality to the left inverse law'],
    intro: [
      '已知函数等式 g ∘ f = id。目标 Function.LeftInverse g f 展开为 ∀ a : A, g (f a) = a。这里 g 是左逆，它撤销 f 对输入的作用。',
      'You have the function equality g ∘ f = id. The goal Function.LeftInverse g f unfolds to ∀ a : A, g (f a) = a. The left inverse g undoes what f does to the input.'
    ],
    reason: [
      'funext 用逐点等式证明函数相等。本题方向相反。若 h 证明两个函数相等，congrFun h 会给出它们在任意同一输入处的等式。',
      'The tactic funext proves function equality from pointwise equality. Here you need the reverse direction. If h proves that two functions are equal, congrFun h gives equality of their values at any common input.'
    ],
    action: [
      '用 intro 引入一个 A 的元素。在 exact 中找把 h 用到这个元素上的表达式。若式子里还写着复合与 id，在纸上分别展开两侧再比较。',
      'Use intro to introduce an element of A. In exact, look for an expression that evaluates h at this element. If you still see composition and id, expand both sides on paper before comparing them.'
    ],
    conclusion: [
      '在 a 处求值得到 (g ∘ f) a = id a，按定义就是 g (f a) = a。congrFun 固定输入、比较函数；congrArg 固定函数、比较相等的输入。',
      'Evaluation at a gives (g ∘ f) a = id a, which is g (f a) = a by definition. With congrFun the input stays fixed and the functions are equal. With congrArg the function stays fixed and the inputs are equal.'
    ]
  },

  equivId: {
    header: '{A : Type} : A ≃ A',
    data: true,
    proof: ['refine ⟨?_, ?_, ?_, ?_⟩', 'exact id', 'exact id', 'intro a', 'rfl', 'intro a', 'rfl'],
    title: ['用结构体构造恒等等价', 'Build the identity equivalence as a structure'],
    intro: [
      '本课程用结构体 Equiv 表示类型等价，A ≃ B 是 Equiv A B 的记号。它有四个字段：正向函数 toFun、逆向函数 invFun，以及两条逆律的证明 left_inv 和 right_inv。先构造从 A 到自身的恒等等价。',
      'This course defines a structure Equiv for type equivalences. A ≃ B denotes Equiv A B. Its four fields are the forward map toFun, the inverse map invFun, and proofs of the two laws left_inv and right_inv. Start with the identity equivalence of A with itself.'
    ],
    reason: [
      '哪个函数会把每个 a : A 原样返回？若两个方向都用这样的函数，往返一次后会得到什么？',
      'Which function returns every a : A unchanged? If you use such a function in both directions, what happens on a round trip?'
    ],
    action: [
      '用 refine 选四个 ?_ 的模板，每个空位对应一个字段。前两格用 exact 给出函数。后两格各用 intro 引入一个输入，检查往返等式能否用 rfl 证明。',
      'In refine, choose the template with four ?_ holes, one for each field. Supply the two functions with exact. For each remaining field, introduce an input with intro and see whether rfl proves the round trip equation.'
    ],
    conclusion: [
      '⟨…⟩ 在这里调用结构体的构造子 Equiv.mk。前两个字段确定后，后两个字段的类型也就确定了。恒等等价的两条逆律都归结为 id (id a) = a。',
      'Here ⟨…⟩ invokes the structure constructor Equiv.mk. The first two fields determine the types of the last two. Both inverse laws for the identity equivalence reduce to id (id a) = a.'
    ]
  },

  equivField: {
    header: '{A B : Type} (e : A ≃ B) (b : B) : e.toFun (e.invFun b) = b',
    data: false,
    proof: ['exact e.right_inv b'],
    title: ['读取等价的字段', 'Read the fields of an equivalence'],
    intro: [
      '已知 e : A ≃ B。点号可以读取结构体字段。e.toFun 的类型是 A → B，e.invFun 的类型是 B → A。目标从 b : B 出发，先回到 A，再返回 B。',
      'Given e : A ≃ B, use dot notation to read its fields. The map e.toFun has type A → B and e.invFun has type B → A. The goal starts at b : B, goes back to A and returns to B.'
    ],
    reason: [
      'e.left_inv 的输入来自 A，e.right_inv 的输入来自 B。先检查最里面的函数接收了哪个类型的元素，再决定要用哪条逆律。',
      'The law e.left_inv takes an input in A, while e.right_inv takes one in B. Check the type of the input to the innermost function before choosing the law.'
    ],
    action: [
      '目标已经指定了 b。用 exact 给出将合适的逆律应用到 b 的证明项。若只给出字段名，比较它的全称类型与当前等式。',
      'The goal already names b. Use exact to supply a proof term applying the appropriate law to b. If you supply only the field name, compare its universally quantified type with the current equation.'
    ],
    conclusion: [
      'e.right_inv 为每个 b : B 提供所需等式。e.right_inv b 是其中一个实例。一个类型等价同时保存函数和可直接使用的证明。',
      'The field e.right_inv supplies the required equation for every b : B. The term e.right_inv b is one instance. An equivalence stores both functions and proofs you can use directly.'
    ]
  },

  induction: {
    header: '(P : Nat → Prop) (z : P 0) (s : ∀ k, P k → P (Nat.succ k)) : ∀ n : Nat, P n',
    data: false,
    proof: ['intro n', 'induction n', 'exact z', 'rename_i k hk', 'exact s k hk'],
    title: ['归纳法的两个分支', 'The two cases of induction'],
    intro: [
      'P : Nat → Prop 给每个自然数指定一个命题。已知基础情形 z : P 0 和归纳步 s，它能把 P k 的证明变成 P (Nat.succ k) 的证明。用数学归纳法证明每个 n 都满足 P。',
      'The predicate P : Nat → Prop assigns a proposition to each natural number. You have the base case z : P 0 and the induction step s, which turns a proof of P k into one of P (Nat.succ k). Prove P for every n by induction.'
    ],
    reason: [
      '例如 s 0 z 证明 P 1。要从任意 k 走到它的后继，除了 k 之外，还要给 s 什么？这个证明就是归纳假设。',
      'For instance, s 0 z proves P 1. To reach the successor of an arbitrary k, what must you give s besides k? That proof is the induction hypothesis.'
    ],
    action: [
      '用 intro 引入 n，再用 induction 选择 n。先用 exact 解决零的分支。进入后继分支后，用 rename_i k hk 给已有的数和归纳假设取名。展开 exact 菜单中的归纳步，按类型填入两个参数。',
      'Introduce n with intro, then select n in induction. Use exact for the zero case. In the successor case, use rename_i k hk to name the existing number and induction hypothesis. Expand the induction step in exact and fill its two arguments by type.'
    ],
    conclusion: [
      '归纳假设 hk 只证明 P k。规则 s 在 k 处把它推进一步。与 cases 相比，induction 在后继分支还提供了较小自然数所满足的性质。',
      'The induction hypothesis hk proves only P k. The rule s advances that proof by one step at k. Unlike cases, induction also provides the property of the smaller natural number in the successor case.'
    ]
  },

  multiply: {
    header: '(d : Nat) : 2 * d + 1 + 1 = 2 * (d + 1)',
    data: false,
    proof: ['rfl'],
    title: ['乘法怎样计算后继', 'How multiplication computes at a successor'],
    intro: [
      '自然数乘法和加法一样，按第二个参数递归。Nat.mul_succ 描述计算规则 m * Nat.succ d = m * d + m。试用定义相等验证本题，即使 d 的值还不知道。',
      'Natural number multiplication, like addition, recurses on its second argument. Nat.mul_succ states the computation rule m * Nat.succ d = m * d + m. Check the goal by definitional equality even though d is unknown.'
    ],
    reason: [
      '把 d + 1 看成 Nat.succ d。右边展开后，在 2 * d 上增加了多少？左边一共取了几次后继？',
      'Read d + 1 as Nat.succ d. When the right side unfolds, how much is added to 2 * d? How many successor steps are there on the left?'
    ],
    action: [
      '不用展开未知的 2 * d。先比较两边外层的计算结果，再找能检查定义相等的策略。',
      'Leave the unknown product 2 * d intact. Compare the outer computations on the two sides and find the tactic that checks definitional equality.'
    ],
    conclusion: [
      '两边都化为 Nat.succ (Nat.succ (2 * d))，所以 rfl 成立。若一个奇数是 2 * d + 1，这个等式就说明了为什么再加一能得到偶数。',
      'Both sides reduce to Nat.succ (Nat.succ (2 * d)), so rfl works. If an odd number is 2 * d + 1, this equation explains why adding one more gives an even number.'
    ]
  },

  indexed: {
    header: ': (b : Bool) → (match b with | false => Nat | true => Bool)',
    data: true,
    proof: ['intro b', 'cases b', 'exact 0', 'exact true'],
    title: ['输入决定输出类型', 'The input determines the result type'],
    intro: [
      '上一关的类型族给每个布尔值指定一个类型。这一关给定了具体的族。match 的两个分支说明，输入 false 时结果要属于 Nat，输入 true 时结果要属于 Bool。请构造一个满足要求的依赖函数。',
      'A type family assigns a type to each Boolean. Here the family is given by match. At false the result must belong to Nat, and at true it must belong to Bool. Construct a dependent function meeting those requirements.'
    ],
    reason: [
      '目标中的 Nat 和 Bool 是返回值的类型。比如 1 可以作为其中一个分支的结果。它能放在哪个分支？',
      'Nat and Bool in the goal are the types of the required values. For example, 1 would work in one branch. Which one?'
    ],
    action: [
      '先用 intro 引入 b，再用 cases 对 b 分类。若目标仍显示 match，先看 match 后面是 false 还是 true，读出对应分支的类型，再用 exact 选择这种类型的元素。',
      'Introduce b with intro, then split on b with cases. If the goal still shows match, check whether it says match false or match true. Read the type in the corresponding branch and choose a value of that type in exact.'
    ],
    conclusion: [
      '在 false 处可以返回 0，在 true 处可以返回 true。这两个值的类型不同，却能作为同一个依赖函数在不同输入处的输出。',
      'You can return 0 at false and true at true. These two values have different types, yet both are outputs of the same dependent function at different inputs.'
    ]
  },

  sigma: {
    header: '{A : Type} (B : A → Type) (x : A) (y : B x) : Σ a : A, B a',
    data: true,
    proof: ['refine ⟨?_, ?_⟩', 'exact x', 'exact y'],
    title: ['构造依赖对', 'Construct a dependent pair'],
    intro: [
      'Σ a : A, B a 也写作 (a : A) × B a。这是依赖对类型 Sigma。第一分量是 A 中的指标，第二分量的类型由所选指标决定。',
      'The type Σ a : A, B a can also be written (a : A) × B a. This is the dependent pair type Sigma. Its first component is an index in A. The chosen index determines the type of the second component.'
    ],
    reason: [
      '假如第一分量选了 x，第二分量就必须属于 B x。查看上下文，哪一项是指标，哪一项是该指标处的值？',
      'If the first component is x, the second must belong to B x. In the context, which term is an index and which is a value at that index?'
    ],
    action: [
      '用 refine 选择两格模板。先在 exact 中选第一分量，观察 Lean 怎样把它代入第二个目标，再为新目标选择元素。',
      'Choose two slots in refine. Select the first component with exact. Watch how Lean substitutes it into the second goal before choosing the next element.'
    ],
    conclusion: [
      '这里 ⟨x, y⟩ 使用构造子 Sigma.mk。依赖对保留两个分量，下一关将用投影取出它们，并检查第二投影的类型。',
      'Here ⟨x, y⟩ uses the constructor Sigma.mk. The pair stores both components. Next you will recover them by projection and inspect the type of the second projection.'
    ]
  }
};

export default {
  orElim: {
    header: '{P Q R : Prop} (u : P → R) (v : Q → R) : P ∨ Q → R',
    data: false,
    proof: ['intro h', 'rcases h with p | q', 'exact u p', 'exact v q'],
    title: ['析取消去', 'Disjunction elimination'],
    intro: [
      '已知两条蕴含 u : P → R 和 v : Q → R。若再给你 P ∨ Q 的证明，怎样推出 R？这条推理规则叫析取消去，Lean 中的定理名为 Or.elim。',
      'You have two implications, u : P → R and v : Q → R. Given a proof of P ∨ Q, how can you derive R? This rule is disjunction elimination, called Or.elim in Lean.'
    ],
    reason: [
      '两个分支的目标都是 R，但只有一个分支会给你 P 的证明。另一支给出的证明能用在哪条规则上？',
      'Both branches have goal R, but only one gives you a proof of P. Which rule accepts the proof in the other branch?'
    ],
    action: [
      '用 intro 引入析取假设，再用 rcases 按竖线分成两支。每支在 exact 中展开一条蕴含，给它当前分支的证明作为参数。',
      'Introduce the disjunction with intro and split it using the vertical-bar pattern in rcases. In each branch, expand an implication in exact and supply the local proof as its argument.'
    ],
    conclusion: [
      '这里用 P ∨ Q 的证明推出另一个命题 R。与余积 A ⊕ B 不同，Lean 不允许按 Or 证明的构造子分类来计算一个数据标签。',
      'Here a proof of P ∨ Q yields another proposition R. Unlike a sum A ⊕ B, an Or proof cannot be inspected by constructor to compute a data tag in Lean.'
    ]
  },
  falseElim: {
    header: '{A : Type} : False → A',
    data: true,
    proof: ['intro h', 'cases h'],
    title: ['从 False 消去到任意类型', 'Eliminating False into an arbitrary type'],
    intro: [
      '上关从 False 推出任意命题。这次 A : Type，目标是构造一个函数，输入为 False 的证明，输出为 A 的元素。这里没有给定 A 的元素。',
      'Previously you derived any proposition from False. Now A : Type. Construct a function taking a proof of False to an element of A, with no element of A given.'
    ],
    reason: [
      '要定义函数，须为每一种可能的输入给出输出。False 有几个构造子？这和从 Empty 出发的函数有什么共同点？',
      'A function needs an output for every possible input. How many constructors does False have? Compare this with a function out of Empty.'
    ],
    action: [
      '用 intro 暂时引入 False 的证明，再用 cases 对这个证明分类。观察还剩多少个分支。',
      'Use intro to assume a proof of False, then use cases on that proof. Count the resulting branches.'
    ],
    conclusion: [
      'False 是没有构造子的归纳命题。它的消去规则 False.elim 允许目标属于任意 Sort u。这里 u 表示宇宙层级，Sort 0 就是 Prop，Sort 1 就是 Type。这里能构造的是 False → A，并没有无条件得到 A 的元素。',
      'False is an inductive proposition with no constructors. Its eliminator False.elim allows a target in any Sort u. Here u is a universe level, with Sort 0 denoting Prop and Sort 1 denoting Type. You have built False → A without producing an unconditional element of A.'
    ]
  },
  notNotEM: {
    header: '{P : Prop} : ¬ ¬ (P ∨ ¬ P)',
    data: false,
    proof: ['intro reject', 'apply reject', 'right', 'intro p', 'apply reject', 'left', 'exact p'],
    title: ['排中律的双重否定', 'Double negation of excluded middle'],
    intro: [
      'P ∨ ¬P 称为排中律。本关不使用经典原则，只证明它的双重否定 ¬¬(P ∨ ¬P)。也就是说，假设有一个反驳 P ∨ ¬P 的证明，从它推出 False。',
      'P ∨ ¬P is the law of excluded middle. Here we prove only its double negation ¬¬(P ∨ ¬P), without classical principles. In other words, assume a refutation of P ∨ ¬P and derive False from it.'
    ],
    reason: [
      '若某人能反驳整个析取，他也能反驳左边的 P。这样得到的 ¬P 恰好能证明析取的哪一边？',
      'Anyone who can refute the whole disjunction can also refute its left side P. Which side of the disjunction does the resulting ¬P establish?'
    ],
    action: [
      '用 intro 引入反驳，再用 apply 把 False 归约为它所需的析取。若选择证明 ¬P，可暂时假设 P。此时原来的反驳仍在上下文中。',
      'Introduce the refutation with intro. Use apply to reduce False to the disjunction it needs. If you choose to prove ¬P, temporarily assume P. The original refutation is still available.'
    ],
    conclusion: [
      '构造性地排除“排中律不成立”是可行的。从这份双重否定进一步得到 P ∨ ¬P，还需要对整个析取使用双重否定消去。',
      'We can constructively refute the denial of excluded middle. To obtain P ∨ ¬P from this proof, we would still need double negation elimination for the whole disjunction.'
    ]
  },
  decidable: {
    header: '{P : Prop} : Decidable P → P ∨ ¬ P',
    data: false,
    proof: ['intro d', 'rcases d with np | p', 'right', 'exact np', 'left', 'exact p'],
    title: ['可判定性与排中律', 'Decidability and excluded middle'],
    intro: [
      'Decidable P 是一个归纳类型。构造子 Decidable.isFalse 携带 ¬P 的证明，Decidable.isTrue 携带 P 的证明。给定这样的判定数据，证明 P ∨ ¬P。',
      'Decidable P is an inductive type. The constructor Decidable.isFalse carries a proof of ¬P and Decidable.isTrue carries a proof of P. Given such decision data, prove P ∨ ¬P.'
    ],
    reason: [
      '判定数据的第一个构造子对应否定。它在目标 P ∨ ¬P 中对应哪一边？',
      'The first constructor of the decision type carries a refutation. Which side of P ∨ ¬P does it support?'
    ],
    action: [
      '用 intro 引入判定数据，rcases 拆开两个构造子。先看分支中证明的类型，再选 left 或 right。若 exact 报类型不符，检查是否把构造子顺序当成了析取顺序。',
      'Introduce the decision with intro and split its constructors with rcases. Read the local proof type before choosing left or right. If exact fails, compare the constructor order with the order of the disjuncts.'
    ],
    conclusion: [
      '有了 Decidable P，就能构造性地证明这个 P 的排中律。这里没有为任意 P 构造判定数据，也无需调用 Classical.em。',
      'Given Decidable P, we constructively obtain excluded middle for this P. We did not construct a decision for every proposition or invoke Classical.em.'
    ]
  },
  specialize: {
    header: '{P Q : Prop} (F : Prop → Prop) (general : ∀ S : Prop, S → F S) : (P ∨ Q) → F (P ∨ Q)',
    data: false,
    proof: ['exact general (P ∨ Q)'],
    title: ['用整个命题实例化全称假设', 'Instantiating a universal hypothesis with a proposition'],
    intro: [
      'F : Prop → Prop 把命题映到命题。全称假设 general 说，对任意命题 S，都有 S → F S。把具体命题代入 S 叫作全称消去，也叫实例化。',
      'F : Prop → Prop maps propositions to propositions. The hypothesis general says that S → F S holds for every proposition S. Supplying a particular proposition for S is universal elimination, also called instantiation.'
    ],
    reason: [
      '先把目标读成某个 S → F S。箭头两侧重复的是单个字母，还是包含联结词的整个命题？',
      'Read the goal as an instance of S → F S. What repeats on both sides of the arrow, a single letter or a whole proposition containing a connective?'
    ],
    action: [
      '在 exact 中展开 general。先给第一个参数选择一个命题，然后选「使用当前项」。这里需要整个蕴含的证明，不必再传入前件的证明。',
      'Expand general under exact. Select a proposition for its first argument, then choose “Use … as is”. The goal is the entire implication, so leave the proof of its premise unapplied.'
    ],
    conclusion: [
      'P ∨ Q 的类型是 Prop。用它实例化 general 得到的是一个蕴含的证明，不要求先证明 P 或 Q。下一关也会把整个析取作为命题参数。',
      'P ∨ Q has type Prop. Instantiating general with it gives a proof of an implication without first proving P or Q. The next challenge also uses a whole disjunction as a proposition argument.'
    ]
  },
  transport: {
    header: '{A : Type} (P : A → Prop) (a b : A) (h : a = b) (ha : P a) : P b',
    data: false,
    proof: ['rw [h] at ha', 'exact ha'],
    title: ['沿等式传递证明', 'Transporting a proof along an equality'],
    intro: [
      '谓词 P : A → Prop 给每个输入指定一个命题。已知 a = b 和 P a，证明 P b。把 P a 的证明沿等式转成 P b 的证明，称为沿等式传递证明（transport）。',
      'A predicate P : A → Prop assigns a proposition to each input. Given a = b and P a, prove P b. Turning evidence for P a into evidence for P b along the equality is called transport.'
    ],
    reason: [
      '若保留目标 P b，就要在哪条局部假设里把 a 换成 b？若只改写目标，方向会怎样变化？',
      'If you keep the goal P b, which local hypothesis needs a replaced by b? How would the direction change if you rewrote the goal instead?'
    ],
    action: [
      '在 rw 中用作用位置菜单把 ⊢ 改成要改写的假设。选等式时注意方向。改写后重新查看假设的类型，再决定给 exact 哪个证明。',
      'In rw, change the destination from ⊢ to the hypothesis you want to rewrite. Check the direction of the equation. Read the updated type before choosing a proof in exact.'
    ],
    conclusion: [
      'rw [h] at ha 改写的是 ha 的类型。也可以在目标中反向改写。两种做法都使用等式的消去规则。',
      'The command rw [h] at ha rewrites the type of ha. You can also rewrite the goal in reverse. Both methods use equality elimination.'
    ]
  },
  witness: {
    header: '{A : Type} (P : A → Prop) (a : A) (ha : P a) : ∃ x : A, P x',
    data: false,
    proof: ['refine ⟨?_, ?_⟩', 'exact a', 'exact ha'],
    title: ['存在引入与见证', 'Existential introduction and witnesses'],
    intro: [
      '∃ x : A, P x 读作“存在一个 A 中的元素 x，使 P x 成立”。存在引入规则 Exists.intro 需要一个见证和一份证明，说明这个见证满足 P。',
      'Read ∃ x : A, P x as “there exists an element x of A such that P x holds.” The existential introduction rule Exists.intro requires a witness and a proof that this witness satisfies P.'
    ],
    reason: [
      '第一项的类型是 A，第二项的类型取决于第一项。上下文里哪个名字是元素，哪个是关于这个元素的证明？',
      'The first entry has type A. The type of the second depends on the first. Which name denotes an element and which denotes evidence about it?'
    ],
    action: [
      'refine 允许提交带空位的证明项，?_ 表示一个待完成的目标。选两个空位的尖括号模板。先用 exact 填见证，再看第二个目标中的 x 被替换成了什么。',
      'The refine tactic accepts a partial proof term. Each ?_ marks a goal to fill. Choose the two-slot angle-bracket template. Supply a witness with exact and inspect what replaces x in the second goal.'
    ],
    conclusion: [
      '存在性证明可写成 ⟨a, ha⟩，其中 ha : P a。只给一个 A 的元素还不够，必须验证它满足谓词。',
      'The existence proof can be written ⟨a, ha⟩, where ha : P a. Providing an element of A alone is insufficient. Its property must also be verified.'
    ]
  },
  existsElim: {
    header: '{A : Type} {P : A → Prop} {Q : Prop} (k : ∀ a : A, P a → Q) : (∃ a : A, P a) → Q',
    data: false,
    proof: ['intro h', 'rcases h with ⟨a, ha⟩', 'exact k a ha'],
    title: ['存在消去', 'Existential elimination'],
    intro: [
      '假设有某个 a 满足 P。规则 k 对每个 a 都能由 P a 推出 Q。请证明 Q。这里 Q 是预先给定的命题，不含稍后取出的局部见证。',
      'Suppose some a satisfies P. For every a, the rule k derives Q from P a. Prove Q. The proposition Q is fixed in advance and does not mention the local witness you will obtain.'
    ],
    reason: [
      '先把 k 用在某个 a 上，得到 P a → Q。还差哪份证明？存在假设的哪一部分能给出针对这个 a 的证明？',
      'Applying k to an a gives P a → Q. What evidence is missing? Which part of the existence proof supplies evidence for that particular a?'
    ],
    action: [
      '用 intro 引入存在假设，再用 rcases 的尖括号模板拆出见证和证明。在 exact 中展开 k，先给它 A 中的元素，再给它关于该元素的证明。',
      'Introduce the existential hypothesis with intro. Use the angle-bracket pattern in rcases to obtain a witness and its proof. Expand k in exact, supplying an element of A first and then evidence about that element.'
    ],
    conclusion: [
      '这是 Exists.elim 的用法。Lean 允许在证明命题 Q 时局部使用见证。一般不能直接对 ∃ 的证明做模式匹配，返回一个 Type 中的见证。',
      'This is existential elimination, Exists.elim. Lean permits local use of the witness when proving a proposition Q. In general, pattern matching on an ∃ proof cannot return a witness as data in Type.'
    ]
  },
  quantifierOrder: {
    header: ': (∀ x : Bool, ∃ y : Bool, x = y) ∧ ¬ (∃ y : Bool, ∀ x : Bool, x = y)',
    data: false,
    proof: ['constructor', 'intro x', 'use x', 'rfl', 'intro h', 'rcases h with ⟨b, hb⟩', 'have ht := hb true', 'have hf := hb false', 'rw [← ht] at hf', 'cases hf'],
    title: ['量词换序的反例', 'A counterexample to exchanging quantifiers'],
    intro: [
      '在 Bool 上比较两个要求。先给 x 再选 y，可以让 x = y。若要先固定同一个 y，让它等于每个 x，就会产生矛盾。请证明这两点。',
      'Compare two requirements over Bool. Given x first, you can choose y so that x = y. Fixing one y in advance and requiring every x to equal it leads to a contradiction. Prove both claims.'
    ],
    reason: [
      '第一部分允许见证随输入变化。第二部分假设有一个统一见证。把全称证明分别用于 true 和 false，它们就都与谁相等？',
      'The first conjunct allows the witness to depend on the input. For the second, assume there is a uniform witness. Apply its universal property to true and false. What would both values equal?'
    ],
    action: [
      '用 constructor 拆开合取。第一支先 intro 再 use。第二支用 intro 和 rcases 拆出统一见证及其性质，用 have 取得两个等式。用 rw 在一条等式里替换共同项，再用 cases 检查结果。',
      'Split the conjunction with constructor. Use intro before use in the first branch. In the second, use intro and rcases to obtain the uniform witness and its property. Use have for the two equations, rewrite the shared term in one with rw, then inspect the result with cases.'
    ],
    conclusion: [
      '即使在只有两个元素的类型上，∀ x, ∃ y 与 ∃ y, ∀ x 也不能任意交换。关键是 y 能否依赖 x。',
      'Even on a two-element type, ∀ x, ∃ y and ∃ y, ∀ x cannot in general be interchanged. The key is whether y may depend on x.'
    ]
  }
};

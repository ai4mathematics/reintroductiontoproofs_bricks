export default {
  nested: {
    header: '{A B C : Type} (x : A) (f : A → B) (g : B → C) : C',
    data: true,
    proof: ['exact g (f x)'],
    title: ['嵌套函数应用', 'Nested Function Application'],
    intro: [
      '函数应用的结果也能作为另一个函数的实参。写 u (v a) 时，括号把 v a 作为一个整体传给 u。现在从 x : A 出发，构造一个类型为 C 的项。',
      'The result of a function application can be an argument to another function. In u (v a), the parentheses make v a a single argument to u. Starting with x : A, construct a term of type C.'
    ],
    reason: [
      '哪个函数返回 C？它需要的输入是什么类型？再看另一个函数能否提供这种输入。',
      'Which function returns a C? What type of input does it need? Can the other function supply that input?'
    ],
    action: [
      '在 exact 中先展开最外层的函数。在它的参数菜单里，再展开产生中间结果的函数，最后选择输入。',
      'In exact, expand the outer function first. In its argument menu, expand the function that produces the intermediate result, then choose the input.'
    ],
    conclusion: [
      '内层的 f x : B 正好能作为 g 的实参，因此 g (f x) : C。去掉括号，Lean 会先读 g f，但 g 需要的是 B 类型的项。',
      'The inner application f x : B supplies the argument to g, so g (f x) : C. Without parentheses Lean would first read g f, but g expects a term of type B.'
    ]
  },
  associate: {
    header: '{A B C : Type} (f : A → B → C) (a : A) (b : B) : C',
    data: true,
    proof: ['exact f a b'],
    title: ['函数应用左结合，箭头右结合', 'Application Associates Left, Arrows Associate Right'],
    intro: [
      '箭头向右结合，A → B → C 表示 A → (B → C)。函数应用向左结合，u v w 表示 (u v) w。请把 f 应用于给定的两个实参，构造一个类型为 C 的项。',
      'Arrows associate to the right, so A → B → C means A → (B → C). Function application associates to the left, so u v w means (u v) w. Apply f to the two given arguments to construct a term of type C.'
    ],
    reason: [
      '只给出第一个实参时，部分应用得到的函数还需要什么类型的输入？',
      'After the first argument, what input type does the partially applied function still expect?'
    ],
    action: [
      '在 exact 中展开 f，按参数类型依次选择两项。这次目标是 C，所以填完第一个参数后还需继续。',
      'Expand f in exact and select both arguments in order by type. This time the goal is C, so continue after filling the first slot.'
    ],
    conclusion: [
      'f a : B → C 是部分应用的结果。再应用于 b，就得到 (f a) b : C，通常写成 f a b。',
      'Partial application gives f a : B → C. Applying that function to b gives (f a) b : C, usually written f a b.'
    ]
  },
  curryHoward: {
    header: '{P Q R : Prop} (h : P → Q) (k : Q → R) : P → R',
    data: false,
    proof: ['intro p', 'exact k (h p)'],
    title: ['柯里–霍华德对应：蕴含的引入与消去', 'Curry–Howard Correspondence: Introducing and Eliminating Implications'],
    intro: [
      '按照柯里–霍华德对应，命题是类型，证明是项。要证明 P → R，可以暂时假设 P，推导出 R，这叫蕴含引入。把已有蕴含的证明应用于前件的证明，得到后件的证明，这叫蕴含消去。',
      'In the Curry–Howard correspondence, propositions are types and proofs are terms. To prove P → R, temporarily assume P and derive R. This is implication introduction. Applying a proof of an implication to a proof of its premise yields a proof of its conclusion. This is implication elimination.'
    ],
    reason: [
      '想想怎样复合两个函数。哪一个命题既是第一条蕴含的后件，又是第二条蕴含的前件？',
      'Think of composing two functions. Which proposition is both the conclusion of the first implication and the premise of the second?'
    ],
    action: [
      '先用 intro 给临时假设取名。目标变为 R 后，在 exact 中展开能推出 R 的规则，再为它构造一个证明项作为实参。',
      'Use intro to name the temporary assumption. Once the goal is R, expand the rule that yields R in exact and build a proof term for its argument.'
    ],
    conclusion: [
      '在假设 p : P 下，两次函数应用得到 k (h p) : R。用 λ 抽象把 p 绑定起来，得到 fun p ↦ k (h p)，它证明 P → R，不再需要额外假设 P。',
      'Under the assumption p : P, two function applications give k (h p) : R. Lambda abstraction binds p in fun p ↦ k (h p). This term proves P → R without requiring P as an additional assumption.'
    ]
  },
  project: {
    header: '{P Q R : Prop} (h : P ∧ Q) (k : P → Q → R) : R',
    data: false,
    proof: ['exact k h.1 h.2'],
    title: ['合取消去与函数应用', 'Conjunction Elimination and Function Application'],
    intro: [
      '从合取的证明中取出一侧的证明，叫作合取消去。已知 h : P ∧ Q，而 k : P → Q → R 依次接收两份证明。请用它们证明 R。',
      'Extracting a proof of either side from a proof of a conjunction is called conjunction elimination. You have h : P ∧ Q, while k : P → Q → R takes two proofs in succession. Use them to prove R.'
    ],
    reason: [
      'h 的类型能直接匹配 k 的第一个前件吗？分别写出 h.1 和 h.2 的类型，再决定实参的次序。',
      'Does the type of h match the first premise of k directly? Work out the types of h.1 and h.2 before deciding the argument order.'
    ],
    action: [
      '在 exact 中展开 k，按两个前件的顺序选择投影。也可以用 apply 选择 k，再分别解决两个子目标。',
      'Expand k in exact and choose the projections in premise order. Alternatively, select k in apply and solve the two subgoals separately.'
    ],
    conclusion: [
      'h.1 : P 和 h.2 : Q 是合取消去得到的证明。k h.1 证明 Q → R，再应用于 h.2 就得到 R 的证明。这两次应用都是蕴含消去。',
      'Conjunction elimination gives h.1 : P and h.2 : Q. The term k h.1 proves Q → R. Applying it to h.2 gives a proof of R. Both applications are instances of implication elimination.'
    ]
  },
  iffElim: {
    header: '{P Q : Prop} (h : P ↔ Q) (q : Q) : P',
    data: false,
    proof: ['exact h.mpr q'],
    title: ['等价消去：选择蕴含方向', 'Biconditional Elimination: Choosing a Direction'],
    intro: [
      '从 h : P ↔ Q 中可以取出两个方向的蕴含。h.mp : P → Q 是正向，h.mpr : Q → P 是反向。选择其中一个方向来推理，叫作等价消去。现在已知 q : Q，要证明 P。',
      'From h : P ↔ Q you can extract two implications. The forward direction is h.mp : P → Q and the reverse is h.mpr : Q → P. Using one of these directions is called biconditional elimination. Given q : Q, prove P.'
    ],
    reason: [
      '要使用一条蕴含，已有的证明必须符合它的前件。哪个方向的前件是 Q，后件是 P？',
      'To use an implication, the proof you supply must match its premise. Which direction has Q as its premise and P as its conclusion?'
    ],
    action: [
      '在 exact 中比较 h.mp 和 h.mpr。选取能接收 q 的方向，并把 q 作为实参。检查整个应用的类型是否与目标相同。',
      'In exact, compare h.mp and h.mpr. Choose the direction that accepts q and supply q as its argument. Check the type of the whole application against the goal.'
    ],
    conclusion: [
      'h.mpr q 证明 P。若已知 p : P，要证明 Q，就用 h.mp p。能选择两个方向，是因为 h 证明了等价，单向蕴含一般不能反过来用。',
      'The term h.mpr q proves P. Given p : P instead, h.mp p would prove Q. Both directions are available because h proves an equivalence. A one-way implication cannot in general be reversed.'
    ]
  }
};

export default {
  DisjunctionWorld: {
    zh: "析取", en: "Disjunction World",
    intro: "P ∨ Q 表示至少一个成立，两个都成立也可以。要证明它，可以挑一边；要用它推出别的命题，必须照顾两种情况。这与和类型的构造和分类相似。",
    introEn: "P ∨ Q means at least one holds, possibly both. To prove it, choose a side. To use it to prove another proposition, cover both cases. Compare constructing and unpacking a sum.",
    levels: [
      [
        "证明“或”",
        "已知 p : P 和 q : Q。目标是 P ∨ Q，任一边成立就够了。",
        "p 只证明 P。怎样先告诉 Lean 你选的是哪一边？",
        "用 left 或 right 选择一边，再用 exact 找对应的证明。",
        "两条路都行。Or.inl 和 Or.inr 分别把左、右两边的证据变成析取的证明。",
        "You have p : P and q : Q. Either side suffices for P ∨ Q.",
        "The term p proves P alone. How can you tell Lean which side you chose?",
        "Choose left or right, then use exact with the corresponding proof.",
        "Both paths work. Or.inl and Or.inr turn evidence for the left or right side into a proof of the disjunction."
      ],
      [
        "从“并且”到“或”",
        "假设 P 和 Q 都成立。能否断定至少一个成立？",
        "合取的证明同时给你两份证据。",
        "用 intro 引入 h，选一边后查看 h.1 与 h.2 中哪一个匹配。",
        "合取比析取强。只知道至少一个成立，通常推不出两者都成立。",
        "Suppose P and Q both hold. Can you conclude that at least one holds?",
        "A conjunction supplies both pieces of evidence.",
        "Introduce h with intro. After choosing a side, compare h.1 and h.2 with the goal.",
        "Conjunction is stronger. Knowing at least one holds does not in general give both."
      ],
      [
        "按情况推理",
        "已知 P ∨ Q，却不知道哪边成立。请把顺序换成 Q ∨ P。",
        "每种情况都要证明同一目标，但可以选择不同的一边。",
        "先用 intro 引入 h。用 cases h 分情况，或用 rcases h with p | q 分别命名两种证据。",
        "证明 P 的证据现在位于右边，证明 Q 的证据位于左边。",
        "Given P ∨ Q, you do not know which side holds. Prove Q ∨ P.",
        "Both cases have the same goal, but you can choose a different side in each.",
        "Introduce h with intro. Use cases h to split, or rcases h with p | q to name the evidence in each case.",
        "Evidence for P goes on the right now, while evidence for Q goes on the left."
      ],
      [
        "交换两边",
        "↔ 要求两个方向。试着复用刚证明的单向交换规律。",
        "把 P、Q 的角色互换，原来的规律还能用吗？",
        "用 constructor 拆开等价，在每个目标中比较 Or.symm 的类型。",
        "同一定理可以实例化两次，第二次两个命题的位置互换。",
        "An equivalence needs both directions. Reuse the one-way swap you just proved.",
        "Does the same rule work when P and Q trade roles?",
        "Split the equivalence with constructor and compare Or.symm with each goal.",
        "The same theorem applies twice, with the propositions interchanged the second time."
      ],
      [
        "析取的泛性质",
        "从 P ∨ Q 推出 R，等价于从 P 能推出 R、从 Q 也能推出 R。",
        "正向把单边证据送进析取。反向要覆盖两种来源。",
        "用 constructor 分方向。正向对合取再拆一次；反向用 cases 分析析取，再选择对应的推理规则。",
        "两条规则缺一不可，因为事先不知道会收到哪边的证据。",
        "Deriving R from P ∨ Q is equivalent to having both a rule from P to R and a rule from Q to R.",
        "Forwards, turn evidence for either side into a disjunction. Backwards, cover both possible sources.",
        "Use constructor for the directions. Split the conjunction forwards. Backwards, use cases on the disjunction and choose the appropriate rule.",
        "You need both rules because you do not know which side will supply evidence."
      ],
      [
        "移动括号",
        "P ∨ Q ∨ R 默认读作 P ∨ (Q ∨ R)。证明移动括号不影响真假。",
        "两种括号都容纳 P、Q、R 三种来源，通往它们的左右路径却不同。",
        "每个方向用 cases 拆开外层，再拆仍有 ∨ 的分支。按目标括号逐层选 left 或 right。",
        "结合律改变的是分组，证据的来源没有变。",
        "P ∨ Q ∨ R means P ∨ (Q ∨ R). Show that regrouping does not change truth.",
        "Both groupings admit evidence from P, Q or R, but the paths differ.",
        "In each direction, use cases on the outside, then on the remaining disjunction. Follow the goal’s parentheses with left or right.",
        "Associativity changes the grouping while preserving the source of evidence."
      ],
      [
        "提取共同条件",
        "比较 P ∧ (Q ∨ R) 和 (P ∧ Q) ∨ (P ∧ R)。",
        "无论 Q、R 哪一个成立，P 都能保留。",
        "正向对合取的第二部分用 cases，反向先拆析取，再用 constructor 组织目标。",
        "合取对析取的分配律让我们把共同条件移进或移出分支。",
        "Compare P ∧ (Q ∨ R) with (P ∧ Q) ∨ (P ∧ R).",
        "P stays available whether Q or R holds.",
        "Forwards use cases on the second component. Backwards split the disjunction first, then build the goal with constructor.",
        "Distributivity lets you move a common condition into or out of the branches."
      ],
      [
        "四种组合",
        "两组条件分别是 P 或 Q、R 或 S。证明这等价于四种配对中至少一种成立。",
        "第一组的每个来源都能配上第二组的两个来源。",
        "正向分两轮 cases，按右结合的目标选路径。反向逐对拆开，分别构造两个析取。",
        "四个分支覆盖所有配对，它们不必互相排斥。",
        "You know P or Q, and R or S. Show that this is equivalent to at least one of four pairings holding.",
        "Each option in the first group can pair with either option in the second.",
        "Split twice with cases and follow the right-associated goal. In reverse, unpack each pair and build two disjunctions.",
        "The four cases cover every pairing. They need not be mutually exclusive."
      ],
      [
        "挑战：寻找分岔点",
        "目标是 Z。先找结论为 Z 的规则，读清它需要哪两种配对中的一种。",
        "共同条件是 P 和 S。得到 Q 时能构造 T，得到 R 时能构造 U。哪条规则能把它们转成同样的一对证据？",
        "用 intro 引入规则，用 apply 向后找目标。按 Q ∨ R 分类，用 have 给中间结果命名，再决定走哪一边。",
        "先找共同出口，再根据分支内可用的证据选择不同的路线。",
        "Your goal is Z. Find the rule ending in Z and identify the two possible pairs it accepts.",
        "P and S are shared. Q gives a route to T and R to U. Which rule converts either into the same pair of facts?",
        "Introduce the rules with intro and work backwards with apply. Split on Q ∨ R, name intermediate results with have, then choose a side.",
        "Find the common destination first, then plan a route using the evidence in each branch."
      ]
    ]
  },
  EmptyWorld: {
    zh: "空类型", en: "Empty World",
    intro: "Empty 没有元素。定义函数要为每个可能的输入给出输出。输入类型是 Empty 时，没有任何情况需要处理，所以总能定义从它出发的函数。",
    introEn: "Empty has no elements. A function must supply an output for each possible input. With Empty as its domain there are no cases to handle, so such a function always exists.",
    levels: [
      [
        "从空类型出发",
        "定义从 Empty 到任意类型 A 的函数。没有给定 A 的元素也可以。",
        "如果按输入分类，会有几个分支？",
        "用 intro 给输入取名，再用 cases 分析这个输入。",
        "分类产生零个分支，任务就结束了。Lean 把这种函数叫作 Empty.elim。",
        "Define a function from Empty to any type A, even without a given element of A.",
        "How many cases can the input have?",
        "Name the input with intro, then inspect it with cases.",
        "Zero cases means no goals remain. Lean calls this function Empty.elim."
      ],
      [
        "指向空类型",
        "假设同时有从 A 到 Empty 的函数和 A 的元素。能从中得到什么？",
        "看函数需要的输入和给出的输出。",
        "用 intro 依次引入函数和输入，再用 exact 组合它们。",
        "这里的矛盾来自同时接受了这两个条件。若已有 A → Empty，A 就不可能有元素。",
        "Suppose you have both a function from A to Empty and an element of A. What follows?",
        "Check the input and output types of the function.",
        "Introduce the function and input in order with intro, then combine them using exact.",
        "The contradiction comes from accepting both assumptions. Given A → Empty, A cannot have an element."
      ],
      [
        "经过空类型",
        "给定 A → Empty，构造 A → B。没有给你 B 的元素。",
        "从假设的 A 输入先到达 Empty，再想怎样去 B。",
        "引入函数和输入。用 apply Empty.elim 把目标换成 Empty，再检查能用哪个函数。",
        "经过 Empty 可以到任意类型，关键在于起点 A 也不可能有元素。",
        "Given A → Empty, construct A → B without a supplied element of B.",
        "First reach Empty from a hypothetical input of type A. How can you get to B from there?",
        "Introduce the function and input. Use apply Empty.elim to reduce the goal to Empty, then inspect your function.",
        "The route through Empty works for every B because A cannot have an element either."
      ],
      [
        "把函数接起来",
        "先给 A → B，再给 B → Empty。请构造 A → Empty。",
        "跟踪 A 的元素经过两次变换后的类型。",
        "用 intro 引入两个函数和输入。在 exact 中先选输出为 Empty 的函数，再为它构造参数。",
        "函数复合把 B 没有元素这一信息传回 A。",
        "Given A → B and then B → Empty, construct A → Empty.",
        "Track an element of A through the two transformations.",
        "Use intro for both functions and the input. In exact choose the function returning Empty, then build its argument.",
        "Composition carries the impossibility of an element of B back to A."
      ],
      [
        "与空类型配对",
        "目标是两个函数组成的有序对，分别从 Empty 到 A × Empty 和从后者返回。",
        "有序对必须同时拥有两个分量。哪一个分量已属于 Empty？",
        "用 constructor 拆成两个函数。第一个看输入是否可能，第二个考虑取出 .2。",
        "从第二分量就能看出 A × Empty 没有元素，无须知道 A 是什么。",
        "Build a pair of functions, one from Empty to A × Empty and one back.",
        "A pair must have both components. Which already belongs to Empty?",
        "Split the pair with constructor. Inspect the possible inputs of the first function and consider .2 for the second.",
        "The second projection shows that A × Empty has no elements, regardless of A."
      ],
      [
        "与空类型求和",
        "构造 A 与和类型 A ⊕ Empty 之间两个方向的函数。这里的 ⊕ 只要求提供一边的数据。",
        "和类型的右分支需要 Empty 的元素。它能出现吗？",
        "用 constructor 分开两个方向。正向考虑 Sum.inl，反向用 cases 拆开和类型，再分析不可能的输入。",
        "左分支保留 A 的元素，右分支没有输入需要处理。",
        "Build functions both ways between A and the sum A ⊕ Empty. A sum needs data from just one side.",
        "The right alternative requires an element of Empty. Can that happen?",
        "Split the directions with constructor. Consider Sum.inl going forwards and cases on the sum going back, then inspect the impossible input.",
        "The left alternative preserves an element of A. The right one has no inputs to handle."
      ],
      [
        "挑战：空类型的自映射",
        "Empty 没有元素，但 Empty → Empty 有函数。把这个函数类型看成一个整体，再读两侧的和与积。",
        "一份函数能否重复使用？一对函数能否提供和类型所需的一份？",
        "先用 constructor。正向分类讨论和类型的输入，反向选取配对中的一个函数，判断该放在哪边。",
        "函数可以存在，即使没有任何实际输入。两边都能构造元素。",
        "Empty has no elements, but Empty → Empty has a function. Read this function type as one unit inside the sum and product.",
        "Can you use a function twice? Can a pair supply the one function a sum needs?",
        "Begin with constructor. Split the sum input forwards. Going back, take one function from the pair and decide which side it belongs on.",
        "A function can exist even with no actual inputs. Both types here have inhabitants."
      ]
    ]
  },
  NegationWorld: {
    zh: "否定", en: "Negation World",
    intro: "False 是没有证明的命题，Empty 是没有元素的类型。两者作用相似，在 Lean 中却是不同的对象。¬P 表示 P → False。要证明 ¬P，可以暂时假设 P，再推出矛盾。",
    introEn: "False is a proposition with no proof. Empty is a type with no elements. They play similar roles but are distinct in Lean. The notation ¬P means P → False. To prove it, assume P temporarily and derive a contradiction.",
    levels: [
      [
        "从矛盾出发",
        "证明 False → P，其中 P 可以是任意命题。",
        "False 的证明有几种可能的构造方式？",
        "用 intro 引入假设，再用 cases 检查它。",
        "没有分支需要处理。这条推理称为 False.elim。",
        "Prove False → P for an arbitrary proposition P.",
        "How many constructors could supply a proof of False?",
        "Introduce the assumption with intro and inspect it with cases.",
        "There are no cases to handle. This rule is called False.elim."
      ],
      [
        "否定的含义",
        "已知 ¬P 和 P。把 ¬P 展开为 P → False，看看能推出什么。",
        "一条假设可以充当函数，另一条可以充当输入。",
        "用 intro 引入两条假设，在 exact 中先选给出 False 的那条。",
        "P 的否定会把任何 P 的证明转化成矛盾。",
        "You have ¬P and P. Expand ¬P to P → False and see what follows.",
        "One assumption acts as a function, the other as its input.",
        "Introduce both assumptions with intro. In exact, start with the one returning False.",
        "A negation converts any proof of P into a contradiction."
      ],
      [
        "引入双重否定",
        "从 P 推出 ¬¬P，即证明 ¬P 会导致矛盾。",
        "假设 P 已经成立，谁会与它冲突？",
        "引入 P 的证据，再对否定目标用 intro，检查此时的两条假设。",
        "得到 P → ¬¬P 不需要经典原则。反方向要另作讨论。",
        "Derive ¬¬P from P by showing that ¬P leads to a contradiction.",
        "If P already holds, what conflicts with it?",
        "Introduce evidence for P. Use intro again on the negation and inspect the two assumptions.",
        "P → ¬¬P needs no classical principle. The converse is a separate question."
      ],
      [
        "不矛盾律",
        "证明 P 与 ¬P 不可能同时成立。",
        "若两者同时成立，合取中的哪个分量可以作用于另一个？",
        "用 intro 得到合取，查看 .1 和 .2 的类型，再决定 apply 哪一个。",
        "一个命题和它的否定不能同时成立。",
        "Prove that P and ¬P cannot hold together.",
        "In a hypothetical conjunction, which component can act on the other?",
        "Use intro to obtain the conjunction. Inspect .1 and .2 to decide which to apply.",
        "A proposition and its negation cannot both hold."
      ],
      [
        "矛盾能推出什么",
        "假设 P 和 ¬P。怎样证明一个看起来毫不相关的 Q？",
        "先推出 False，再利用它没有证明这一事实。",
        "引入两个假设后，用 exfalso 或 apply False.elim 把目标转为 False。",
        "absurd 把这种推理封装起来。结论依赖那对互相冲突的假设。",
        "Assume P and ¬P. How can you prove an unrelated Q?",
        "Derive False, then use the fact that it has no proofs.",
        "After introducing both assumptions, use exfalso or apply False.elim to change the goal to False.",
        "The rule absurd packages this reasoning. The conclusion depends on the conflicting assumptions."
      ],
      [
        "逆否推理",
        "已知 P → Q 和 ¬Q。为什么 P 不可能成立？",
        "从假设的 P 出发，能否得到与 ¬Q 冲突的证据？",
        "用 intro 引入条件和临时假设 P，再从 False 倒推需要哪个命题。",
        "把 P → Q 与 Q → False 复合，就得到 ¬P。",
        "Given P → Q and ¬Q, why is P impossible?",
        "Could a hypothetical P give evidence that conflicts with ¬Q?",
        "Introduce the premises and a temporary proof of P with intro. Work backwards from False.",
        "Composing P → Q with Q → False gives ¬P."
      ],
      [
        "怎样反驳蕴含",
        "如果前提 P 成立，结论 Q 却不成立，那么 P → Q 不可能成立。",
        "暂时接受这条蕴含，用它和 P 会得到什么？",
        "用 intro 得到合取和假设的蕴含。用 .1 取前提，用 .2 找出需要反驳的结论。",
        "反驳蕴含的一种办法是给出前提的证据和结论的否定。",
        "If P holds but Q does not, show that P → Q cannot hold.",
        "Temporarily accept the implication. What does it produce from P?",
        "Use intro for the conjunction and the supposed implication. Inspect .1 for the premise and .2 for the objection.",
        "Evidence for the premise together with a refutation of the conclusion refutes the implication."
      ],
      [
        "否定析取",
        "证明“P 与 Q 至少有一个成立”的否定等价于“P 不成立且 Q 不成立”。",
        "正向任何一边都足以造成矛盾。反向需要处理析取的两种情况。",
        "用 constructor 拆开 ↔。正向分别构造两条否定，反向对假设的析取用 cases。",
        "把析取的泛性质中的结论换成 False，就得到这条德摩根律。",
        "Prove that denying P ∨ Q is equivalent to denying both P and Q separately.",
        "Either side gives a contradiction forwards. Backwards you need both cases.",
        "Use constructor on ↔. Prove two negations forwards and use cases on the assumed disjunction backwards.",
        "This De Morgan law is the universal property of disjunction with False as the conclusion."
      ],
      [
        "反驳合取",
        "已知 ¬P ∨ ¬Q，证明 P 和 Q 不可能同时成立。",
        "分情况看是哪一边被否定，再找合取中与之冲突的部分。",
        "用 cases 分析析取。每个分支用 intro 暂时接受合取，比较 .1 和 .2。",
        "知道哪边不成立就能反驳合取。只知道合取不成立，通常还不能指出哪边不成立。",
        "Given ¬P ∨ ¬Q, show that P and Q cannot both hold.",
        "Find which side is denied in each case and which part of the conjunction conflicts with it.",
        "Use cases on the disjunction. In each case use intro to assume the conjunction and compare .1 and .2.",
        "A refutation of either side refutes the conjunction. A refutation of the conjunction alone need not tell us which side fails constructively."
      ],
      [
        "三重否定",
        "证明 ¬P 与 ¬¬¬P 等价。先把最外层的 ¬ 读作“推出 False”。",
        "正向对 ¬P 引入双重否定。反向若假设 P，就可以构造 ¬¬P。",
        "用 constructor 分方向。反向引入三重否定和 P 后，用 apply 把目标换成三重否定所需的输入。",
        "三重否定能化为一次否定，这并不要求对任意命题消去双重否定。",
        "Prove ¬P equivalent to ¬¬¬P. Read the outermost negation as an implication to False.",
        "Forwards, double-negate ¬P. Backwards, a hypothetical P gives ¬¬P.",
        "Split with constructor. Backwards introduce the triple negation and P, then apply the triple negation to expose the input it needs.",
        "Reducing three negations to one does not require general double negation elimination."
      ],
      [
        "挑战：从排中律到双重否定消去",
        "这次把 P ∨ ¬P 当作已知条件。利用它从 ¬¬P 推出 P。",
        "一边已经给出目标，另一边与双重否定冲突。",
        "用 intro 引入两条假设，再对析取用 cases。在不可能的分支考虑 absurd。",
        "证明的是两个原则之间的蕴含。排中律在这里是前提。",
        "Take P ∨ ¬P as a premise. Use it to derive P from ¬¬P.",
        "One alternative gives the goal directly. The other conflicts with double negation.",
        "Introduce both premises with intro, then split the disjunction with cases. Consider absurd in the impossible case.",
        "You proved an implication between principles. Excluded middle was an assumption here."
      ]
    ]
  },
  ClassicalWorld: {
    zh: "经典逻辑", en: "Classical World",
    intro: "排中律说每个命题 P 都满足 P ∨ ¬P。双重否定消去允许从 ¬¬P 得出 P。作为适用于所有命题的原则，两者可以互相推出。注意区分证明否定和用反证法证明肯定。",
    introEn: "Excluded middle gives P ∨ ¬P for each P. Double negation elimination takes ¬¬P to P. As principles for all propositions, they imply each other. Distinguish proving a negation from proving a positive claim by contradiction.",
    levels: [
      [
        "经典反证法",
        "从 ¬¬P 得出 P。反证法先假设 ¬P 并推出矛盾，由此得到的首先是 ¬¬P。",
        "要得到 P，还差一条经典原则。",
        "在 exact 中查找 byContradiction，比较它的完整类型与目标。",
        "本关调用了双重否定消去。证明 ¬P 本身则只需从 P 导出 False。",
        "Derive P from ¬¬P. Assuming ¬P and reaching a contradiction first establishes ¬¬P.",
        "Which classical principle gives the final step to P?",
        "Look for byContradiction in exact. Compare its full type with the goal.",
        "This step invokes double negation elimination. Proving ¬P itself only requires deriving False from P."
      ],
      [
        "从逆否命题返回",
        "已知 ¬Q → ¬P，证明 P → Q。",
        "假设 P 成立。若再假设 ¬Q，会得到与什么冲突的结论？",
        "引入条件和 P，对目标 Q 使用 apply byContradiction，再引入 ¬Q。",
        "在经典逻辑中，原蕴含和它的逆否命题等价。",
        "Given ¬Q → ¬P, prove P → Q.",
        "Assume P. If you also assume ¬Q, which conclusion clashes with what you know?",
        "Introduce the rule and P. Use apply byContradiction on Q, then introduce ¬Q.",
        "In classical logic an implication is equivalent to its contrapositive."
      ],
      [
        "排中律与四种情况",
        "P 和 Q 各自成立或不成立。证明四种组合中有一种成立。",
        "排中律需要指定命题。只讨论 P 还不能确定 Q 的情况。",
        "用 have 引入 em P 和 em Q 的结果。逐层用 cases，再沿右结合的 ∨ 找对应组合。",
        "对两个命题分别应用排中律，就覆盖了四种真假组合。",
        "Each of P and Q holds or fails. Show that one of the four combinations holds.",
        "Excluded middle needs a proposition as input. Splitting on P alone cannot settle Q.",
        "Use have for the results of em P and em Q. Split them with cases and follow the right-associated disjunction.",
        "Applying excluded middle to both propositions covers all four truth assignments."
      ],
      [
        "从合取的否定出发",
        "已知 P 和 Q 不能同时成立。经典地证明 ¬P 或 ¬Q。",
        "只对 P 分类就够了。若 P 成立，Q 还能成立吗？",
        "先用 have 把 em P 记作 lem，再用 rcases 分析 lem。若有 P，选择证明 ¬Q，暂时假设 Q 后构造合取。",
        "正确的等价是 ¬(P ∧ Q) ↔ (¬P ∨ ¬Q)。只需至少一边不成立。",
        "Suppose P and Q cannot both hold. Prove classically that ¬P or ¬Q holds.",
        "Split on P alone. If P holds, can Q still hold?",
        "Use have to name em P as lem, then use rcases on lem. With P, choose to prove ¬Q and build a conjunction under a temporary Q.",
        "The equivalence is ¬(P ∧ Q) ↔ (¬P ∨ ¬Q). At least one side must fail."
      ],
      [
        "当蕴含不成立",
        "若 P → Q 不成立，证明 P 成立且 Q 不成立。",
        "有了 Q 就能忽略输入构造蕴含。若 ¬P 成立，也能从不可能的输入推出 Q。",
        "对 P 用排中律。若有 P，用 constructor 拆目标；若有 ¬P，试着用 exfalso 导出矛盾。",
        "经典地，蕴含失败恰好意味着前提成立而结论不成立。",
        "If P → Q fails, show that P holds and Q does not.",
        "Given Q you can ignore the input and return Q. Given ¬P you can derive Q from an impossible input.",
        "Split on P by excluded middle. With P, use constructor. With ¬P, try exfalso and seek a contradiction.",
        "Classically, an implication fails exactly when its premise holds and its conclusion fails."
      ],
      [
        "挑战：从双重否定消去到排中律",
        "唯一额外原则是 dne : ∀ S : Prop, ¬¬S → S。要证明 P ∨ ¬P，请把整个析取当成 S。",
        "若两种选择都不可能，拒绝左边会给出 ¬P，而这恰好支持右边。",
        "先用 apply dne，再用 intro 引入对整个析取的否定。用 have 单独建立 ¬P，想想假设 P 会使析取的哪一边成立。",
        "这里用的是对所有命题成立的双重否定消去。连同上一世界的挑战，两条原则可互推。",
        "Your only extra principle is dne : ∀ S : Prop, ¬¬S → S. Take the whole disjunction P ∨ ¬P as S.",
        "If neither choice is possible, ruling out the left gives ¬P, precisely the evidence for the right.",
        "Start with apply dne, then use intro to assume the denial of the disjunction. Use have to establish ¬P separately. Which side would a hypothetical P give you?",
        "The assumption works for every proposition. Together with the previous challenge this establishes that the two principles imply each other."
      ]
    ]
  },
  EqualityWorld: {
    zh: "等式", en: "Equality World",
    intro: "若 x 和 y 同属 A，x = y 是一个命题。证明它有时只需计算两边。已经有等式时，可以用它在更大的表达式中替换相等的部分。",
    introEn: "For x and y of the same type A, x = y is a proposition. Sometimes computation proves it directly. Once you have an equality, use it to replace equal parts of a larger expression.",
    levels: [
      [
        "自反性",
        "任取元素 a，证明它等于自己。",
        "等号两边是否已经完全相同？",
        "找表示自反性的 rfl 积木。",
        "这里 rfl 既是证明项的名字，也能作为策略使用。",
        "For an arbitrary a, show that a equals itself.",
        "Are both sides already identical?",
        "Look for the reflexivity tactic rfl.",
        "Here rfl names a proof term and can also be used as a tactic."
      ],
      [
        "拆开再配对",
        "p.1 与 p.2 是有序对 p 的两个分量。把它们重新配对，与原来的 p 比较。",
        "Lean 按定义就能认出由两个投影重建的有序对。",
        "即使两边写法不同，也可以尝试 rfl。",
        "这种相等称为定义相等。分量也可写成 p.fst 和 p.snd。",
        "The components of a pair p are p.1 and p.2. Rebuild the pair and compare it with p.",
        "Lean recognizes a pair rebuilt from its projections by definition.",
        "Try rfl even though the sides look different.",
        "This is definitional equality. The projections can also be written p.fst and p.snd."
      ],
      [
        "配对再拆开",
        "先把 a 和 b 配成一对，再分别取出两个分量。目标要求两个等式都成立。",
        ".fst 取第一项，.snd 取第二项。",
        "先对 ∧ 用 constructor，再看每个投影计算后是否能用 rfl。",
        "配对后的投影按定义算出原来的分量。",
        "Pair a with b, then project the two components. The goal requires both equalities.",
        "The projection .fst takes the first entry and .snd the second.",
        "Use constructor on ∧, then check whether each projection reduces enough for rfl.",
        "Projecting a constructed pair computes the original components by definition."
      ],
      [
        "等式的对称性",
        "由 p : x = y 证明 y = x。rw 可以在目标中用一边替换另一边。",
        "把 x 换成 y，或者把 y 换成 x，分别会得到什么？",
        "在 rw 选 p 或反向的 ← p。若还有自反等式，使用 rfl。",
        "两种方向都能让等号两边一致。",
        "Given p : x = y, prove y = x. The tactic rw replaces one side by the other inside the goal.",
        "What happens if you replace x by y? What about y by x?",
        "In rw choose p or the reverse direction ← p. Use rfl if a reflexive equality remains.",
        "Either direction makes the two sides agree."
      ],
      [
        "等式的传递性",
        "由 x = y 和 y = z 推出 x = z。",
        "中间的 y 可以把两个等式连起来。",
        "用 rw 朝 y 改写一边，再看另一条等式应朝哪个方向用。",
        "传递性把两个等式接成一个。多次改写也可写进同一个 rw 列表。",
        "Use x = y and y = z to show x = z.",
        "The middle term y connects the equalities.",
        "Use rw to move one side towards y. Check which direction to use for the other equality.",
        "Transitivity links two equalities. Several rewrites can share one rw list."
      ],
      [
        "相等的输入",
        "同一个函数 f 接受相等的输入 x 和 y。证明输出相等。",
        "只需改变括在函数里的输入。",
        "用 rw 选择输入间的等式。若目标未关闭，再检查两边。",
        "congrArg 把输入的等式送到函数值之间。",
        "The same function f receives equal inputs x and y. Prove the outputs equal.",
        "Only the argument inside the application needs to change.",
        "Use rw with the equality of inputs. Compare the sides if a goal remains.",
        "The rule congrArg takes equality of arguments to equality of function values."
      ],
      [
        "相等的函数",
        "这次输入 a 相同，已知函数 f 和 g 相等。请比较它们在 a 处的值。",
        "可以替换的是函数本身。",
        "用 rw 选 f = g 的证据，观察相同的参数 a。",
        "congrFun 让相等的函数作用于同一输入。反方向从逐点相等得函数相等称为函数外延性。",
        "The input a is fixed and the functions f and g are equal. Compare their values at a.",
        "This time the function itself can be replaced.",
        "Use rw with the evidence for f = g and observe that a stays fixed.",
        "congrFun evaluates equal functions at the same input. The converse from pointwise equality is function extensionality."
      ],
      [
        "Unit 至多有一个元素",
        "Unit 是只有一个元素的类型。证明任意 x y : Unit 相等。",
        "两个名字是否一定代表不同的元素？想想 Unit 的唯一取值。",
        "尝试用 rfl 检验这两个值是否按定义相等。",
        "任意两个元素都相等叫作 Subsingleton。Unit 属于 Type，有这个性质，但 Unit 本身并非 Prop 中的命题。",
        "Unit is a type with a single element. Prove that any x y : Unit are equal.",
        "Do different names force different values? Think of the sole value of Unit.",
        "Try rfl to check whether the values agree by definition.",
        "A type whose elements are all equal is a Subsingleton. Unit has this property and lives in Type, not Prop."
      ],
      [
        "没有元素也满足条件",
        "若给出 x y : Empty，证明 x = y。这里甚至没有一个实际的输入。",
        "只需检查 x 的所有可能情况。",
        "对一个假设的 Empty 元素使用 cases，看看分支数。",
        "Empty 也满足 Subsingleton。“至多一个”允许零个。Empty 属于 Type，False 才是命题。",
        "Given hypothetical x y : Empty, show x = y. There are no actual inputs here.",
        "It suffices to inspect all possible cases of x.",
        "Use cases on one supposed element of Empty and count the branches.",
        "Empty is a Subsingleton too. At most one permits zero. Empty lives in Type, whereas False is a proposition."
      ],
      [
        "同一等式的两个证明",
        "p 和 q 都证明 x = y。现在要比较的是这两个证明。",
        "x = y 本身是命题。Lean 如何看待同一命题的两个证明？",
        "检查 p 与 q 的类型一致后，尝试 rfl。",
        "在 Lean 中，同一命题的证明按定义相等。这称为证明无关性。",
        "Both p and q prove x = y. Compare the proofs themselves.",
        "The equality x = y is a proposition. How does Lean treat two proofs of one proposition?",
        "Check that p and q prove the same proposition, then try rfl.",
        "Lean treats proofs of the same proposition as definitionally equal. This is proof irrelevance."
      ],
      [
        "挑战：找出隐藏的复合",
        "两个有序对分别经过两层函数。已知各分量相等，两条复合函数也相等。",
        "h (f t) 是 (h ∘ f) t 的计算结果。能让两边先使用同一个输入吗？",
        "用 rw 对齐两个分量。再用 congrFun 把 r 作用于这个有序对，或用 have 写出按定义成立的复合等式。",
        "输入相同后，复合函数的等式给出输出的等式，无须分别证明各层函数相等。",
        "Two pairs each pass through two functions. Corresponding components are equal and so are the composites.",
        "The expression h (f t) is the result of computing (h ∘ f) t. Can you first make the inputs identical?",
        "Align the components with rw. Then use congrFun on r and the pair, or use have to state the definitional equality for composition.",
        "Once the inputs agree, equality of the composites suffices. The individual functions need not be equal."
      ]
    ]
  },
  BooleanWorld: {
    zh: "布尔值", en: "Boolean World",
    intro: "Bool 是只有 false、true 两个值的数据类型。小写的值可以参与计算，大写的 False、True 是命题。用 cases 检查布尔值时，先处理 false，再处理 true。",
    introEn: "Bool is a data type with two values, false and true. The lowercase values are data for computation. The capitalized False and True are propositions. With cases on a Boolean, handle false first and true second.",
    levels: [
      [
        "构造布尔取反",
        "先给出一个布尔函数，再证明它把两个输入分别变成另一个值。",
        "函数的输出取决于输入。留意分类的顺序与待验证等式的顺序可能不同。",
        "用 refine ⟨?_, ?_⟩ 留出函数与证明两个空位。先用 intro 和 cases 定义函数，再用 constructor 拆开检验条件。",
        "两个等式都成立，才说明函数满足要求。布尔取反记作 not，也写成 !。",
        "Supply a Boolean function, then prove that it flips both inputs.",
        "The output depends on the input. The cases may appear in a different order from the equations.",
        "Use refine ⟨?_, ?_⟩ for two slots, the function and the proof. Define the function with intro and cases, then split the checks with constructor.",
        "Both equations check the function’s behavior. Boolean negation is written not or !."
      ],
      [
        "取反两次",
        "证明任意 b 在取反两次后回到原值。",
        "当 b 还未知时，not 的计算可能停住。",
        "对 b 用 cases，再检查每个具体等式能否用 rfl。",
        "两个输入都验证过了。<;> 可以把后续策略应用于前一步产生的所有目标。",
        "Prove that negating any b twice returns the original value.",
        "Computation of not can get stuck on an unknown b.",
        "Split b with cases and check whether rfl works for each concrete equation.",
        "Both inputs have been checked. The operator <;> applies the next tactic to every resulting goal."
      ],
      [
        "构造布尔与",
        "给出一个双输入函数，只有两个输入都是 true 时才返回 true，并验证四个等式。",
        "若第一个输入为 false，第二个输入还影响结果吗？",
        "先用 refine ⟨?_, ?_⟩，再用 intro 引入两个输入。用 cases 分析第一个输入，需要时再检查第二个。",
        "布尔与记作 and 或 &&。实现它不必在每条路径上都读两个输入。",
        "Build a two-input function returning true only when both inputs are true. Verify four equations.",
        "If the first input is false, does the second still matter?",
        "Start with refine ⟨?_, ?_⟩ and introduce both inputs with intro. Split the first with cases and inspect the second only when needed.",
        "Boolean conjunction is and or &&. Its implementation need not inspect both inputs on every path."
      ],
      [
        "布尔与的交换律",
        "把 and 的两个输入交换，证明输出不变。",
        "两个输入各有两种可能，合起来要检查多少种？",
        "先用 cases 分析 x，再在各分支中分析 y。对具体计算结果试用 rfl。",
        "计算时可以先看某个输入，但最终的布尔值与输入顺序无关。",
        "Swap the two inputs to and and prove the output stays the same.",
        "Each input has two values. How many pairs are there?",
        "Use cases on x, then on y in each branch. Try rfl on the concrete results.",
        "The computation may inspect one input first, but the final value is independent of the order."
      ],
      [
        "构造布尔或",
        "给出一个双输入函数，只要有一个输入为 true 就返回 true。验证它对四组输入的行为。",
        "哪一个首输入能让你立即确定输出？",
        "用 refine ⟨?_, ?_⟩ 分开定义与检验。引入两个输入后对首输入用 cases，想想哪一支还需要第二个输入。",
        "布尔或可以写成 ||。两个输入都为 true 时结果也是 true。",
        "Supply a function returning true whenever at least one of its two inputs is true. Check all four pairs.",
        "Which first input immediately determines the result?",
        "Use refine ⟨?_, ?_⟩ to separate definition and verification. Introduce both inputs, split the first with cases, and decide which branch needs the second.",
        "Boolean disjunction can be written as ||. It returns true even when both inputs are true."
      ],
      [
        "布尔或的交换律",
        "证明交换 or 的两个输入不会改变结果。",
        "对照上一道交换律练习，哪些推理只依赖输入是布尔值？",
        "用 cases 拆分输入。可以用 <;> 让每个分支执行同样的下一步。",
        "四组输入都满足等式，因此布尔或具有交换性。",
        "Show that swapping the inputs to or preserves the result.",
        "Which parts of the earlier commutativity argument depended only on the inputs being Boolean?",
        "Split the inputs with cases. Use <;> to repeat a step across all branches if you like.",
        "All four pairs satisfy the equation, establishing commutativity of Boolean disjunction."
      ],
      [
        "布尔版德摩根律",
        "目标由两个等式组成。取反穿过 and 或 or 时，运算会互换，两个输入都要取反。",
        "最外层的 ∧ 连接两个命题，等式内的 && 和 || 则计算布尔值。",
        "对 ∧ 用 constructor，在每个等式下分别用 cases 检查所有输入配对。",
        "这里证明的是布尔值相等。逻辑命题之间对应的说法使用 ↔。",
        "The goal contains two equations. Moving negation inward swaps conjunction with disjunction and negates both inputs.",
        "The outer ∧ joins propositions. Inside the equations, && and || compute Boolean values.",
        "Use constructor for ∧, then cases to check every input pair for each equality.",
        "These are equalities of Boolean values. Corresponding statements about propositions use ↔."
      ],
      [
        "区分两个布尔值",
        "证明 false 与 true 不相等。若它们相等，任何性质都能从 true 转到 false。",
        "构造性质 P，使 P true 为 True，P false 为 False。把前者的证明转过去会发生什么？",
        "用 intro 假设相等，用 let 定义 P。用 have 建立 P true → P false，借助 rw 改写输入，最后想想 True.intro 的类型。",
        "两个布尔值确实不同，所以 Bool 不满足 Subsingleton。Bool.noConfusion 也能排除不同构造子相等的情况。",
        "Prove that false and true are unequal. If they were equal, any property of true would transfer to false.",
        "Choose P with P true equal to True and P false equal to False. What would transferring a proof produce?",
        "Assume equality with intro and define P with let. Use have to establish P true → P false by rewriting the input with rw. Check the type of True.intro.",
        "The distinct values show that Bool is not a Subsingleton. Bool.noConfusion can also rule out equality of distinct constructors."
      ],
      [
        "挑战：让所有条件成立",
        "! 表示取反，|| 表示“或”，&& 表示“与”。用“与”连接若干“或”条件叫合取范式。找出 p、q、r，让整个式子算出 true。",
        "前两个条件排除了 p 和 q 不同的情况。最后一个条件还排除了哪种情况？",
        "先确定 p 和 q，再用含 r 的条件约束第三个值。用 use 依次给出三个见证后，用 rfl 检查计算。",
        "一组满足所有条件的赋值就证明了可满足性。检查给定答案与寻找答案是不同的任务。",
        "Here ! means NOT, || means OR and && means AND. A conjunction of disjunctive clauses is in conjunctive normal form. Choose p, q and r to make it true.",
        "The first two clauses rule out unequal p and q. What else does the last clause exclude?",
        "Determine p and q, then use the clauses involving r. Supply the three witnesses in order with use and check the computation with rfl.",
        "One assignment meeting all clauses establishes satisfiability. Verifying an assignment and finding one are different tasks."
      ]
    ]
  },
  QuantifierWorld: {
    zh: "量词", en: "Quantifier World",
    intro: "谓词 P : A → Prop 给每个 a : A 指派一个命题 P a，例如“a 是素数”。∀ x : A, P x 表示每个元素都有该性质。∃ x : A, P x 表示至少一个元素有该性质。",
    introEn: "A predicate P : A → Prop assigns a proposition P a to each a : A, such as “a is prime”. The statement ∀ x : A, P x asserts the property for every element. The statement ∃ x : A, P x asserts it for at least one.",
    levels: [
      [
        "任取一个元素",
        "要证明每个 a 都等于自身，可以任取一个 a 来证明。",
        "“任取”意味着不能事先挑一个方便的特殊值。",
        "对 ∀ 使用 intro，观察剩下的等式是否具有自反性。",
        "全称证明像一个函数，给它任意输入，它就返回关于该输入的证明。",
        "To prove that every a equals itself, start with an arbitrary a.",
        "An arbitrary input cannot be chosen for convenience.",
        "Use intro on ∀ and inspect the remaining equality for reflexivity.",
        "A universal proof acts like a function returning a proof about whichever input you supply."
      ],
      [
        "四个元素的等式链",
        "任取 w、x、y、z，若相邻两项相等，证明首尾相等。",
        "先分清哪些名字代表元素，哪些代表等式的证明。",
        "用 intro 依次引入四个元素和三条等式。用 rw 沿着 w 到 z 的链逐步替换。",
        "同一条推理对任意四个元素都有效，前提是三条等式成立。",
        "For arbitrary w, x, y and z, show that equal neighboring terms imply equal endpoints.",
        "Distinguish the names of elements from the names of equality proofs.",
        "Introduce four elements and three equalities with intro. Use rw to follow the chain from w to z.",
        "The argument works for any four elements satisfying the three equalities."
      ],
      [
        "从一般到个别",
        "h 证明每个 x 都有性质 P。现在只需证明特定元素 a 有这个性质。",
        "把 h 看成函数，输入决定它给出的证明属于哪个命题。",
        "在 exact 中展开 h 的参数，寻找类型为 A 的输入。",
        "h a 证明 P a。输出的类型随输入变化，所以 h 是依赖函数。",
        "The proof h establishes P for every x. You need it for a particular a.",
        "Think of h as a function whose input determines which proposition the output proves.",
        "Expand h in exact and look for an argument of type A.",
        "The term h a proves P a. Since the output type depends on the input, h is a dependent function."
      ],
      [
        "给出存在的证据",
        "找一个布尔值 b，使 b 与自身做布尔与、布尔或的结果相同。",
        "存在性只要求一个例子。先选值，再检查它是否满足等式。",
        "用 use 给出布尔见证，观察代入后的目标，再尝试 rfl。",
        "任一布尔值都可作见证。存在性证明包含见证和依赖于它的证据。",
        "Find a Boolean b whose conjunction and disjunction with itself agree.",
        "Existence requires just one example. Choose a value, then test its equation.",
        "Supply a Boolean witness with use. Inspect the substituted goal and try rfl.",
        "Either Boolean works. An existential proof supplies a witness and evidence about that witness."
      ],
      [
        "和类型的元素从哪来",
        "给定 x : A ⊕ B，证明它要么来自左边某个 a，要么来自右边某个 b。",
        "先知道 x 由哪个构造子产生，才能挑选正确的见证。",
        "用 cases 或 rcases 拆开 x。每个分支先选析取的一边，再用 use 给出该分支的数据。",
        "分类后，所需等式由自反性成立。见证的类型取决于所选分支。",
        "Given x : A ⊕ B, show it comes either from some a on the left or some b on the right.",
        "Find the constructor of x before choosing a witness.",
        "Split x with cases or rcases. In each branch choose a side of the disjunction, then supply its data with use.",
        "After the split the equality follows by reflexivity. The witness type depends on the branch."
      ],
      [
        "先任取，再选择",
        "∀ x, ∃ y, x = y 表示拿到 x 后再选 y。即使 A 为空，这句话也成立。",
        "可以让 y 随 x 变化，不必先准备一个固定元素。",
        "对 ∀ 用 intro，再对 ∃ 用 use。怎样使剩下的等式两边相同？",
        "对等式 x = y，∀x∀y 表示至多一个元素，∃x∀y 表示恰好一个，∃x∃y 表示至少一个，而 ∀x∃y 对所有类型成立。两个存在量词可以交换，例如 (∃ x, ∃ y, R x y) ↔ (∃ y, ∃ x, R x y)。",
        "In ∀ x, ∃ y, x = y, choose y after receiving x. This works even for empty A.",
        "The choice of y may depend on x. No fixed element is required in advance.",
        "Use intro for ∀ and use for ∃. How can you make the sides of the equation identical?",
        "With x = y, ∀x∀y means at most one element, ∃x∀y exactly one, and ∃x∃y at least one. Every type satisfies ∀x∃y. Two existential quantifiers commute, as in (∃ x, ∃ y, R x y) ↔ (∃ y, ∃ x, R x y)."
      ],
      [
        "交换量词有代价",
        "若有一个 z 对所有输入都管用，那么每个输入都能找到适合它的见证。",
        "统一见证可以反复使用。反过来，每次选出的见证却可能不同。",
        "引入存在假设 h 和任意输入。用 rcases h with ⟨b, hb⟩ 取出见证与全称证明，再把证明用于当前输入。",
        "逆向通常不成立。对 Bool 上的相等关系，每个值都等于自己，却没有一个值等于所有值。本关在证明命题时局部使用见证，一般不能直接从存在证明计算出一个数据值。",
        "If one z works for all inputs, each input has a suitable witness.",
        "A uniform witness can be reused. Separate choices, however, may differ.",
        "Introduce the existence hypothesis h and an arbitrary input. Use rcases h with ⟨b, hb⟩ to obtain the witness and universal proof, then specialize it.",
        "The converse fails in general. Each Boolean equals itself, but no single Boolean equals every Boolean. Here we use a witness locally to prove a proposition. An existence proof does not in general let us compute a data value."
      ],
      [
        "否定存在",
        "证明“每个 x 都不满足 P”等价于“不存在满足 P 的 x”。",
        "一边可以反驳任意候选者，另一边可以反驳一整份存在性证明。",
        "用 constructor 分方向。正向拆出假设中的见证，反向把任意元素和关于它的证据打包成存在性证明。",
        "这两种否定方式可以构造性地互相推出。",
        "Prove that every x fails P exactly when no x satisfies P.",
        "One side refutes each candidate. The other refutes an entire existence proof.",
        "Split with constructor. Forwards unpack the hypothetical witness. Backwards package an arbitrary element and its evidence into an existence proof.",
        "These two forms of negation imply one another constructively."
      ],
      [
        "一个反例就够了",
        "若有一个 x 不满足 P，就不能说所有 x 都满足 P。",
        "要让两份证据发生冲突，它们必须谈论同一个元素。",
        "用 intro 接受反例和假设的全称证明。用 rcases 取出反例，再把全称证明用在它身上。",
        "具体反例足以反驳全称断言。反过来找到反例需要额外论证。",
        "If one x fails P, it cannot be true that every x satisfies P.",
        "The conflicting claims must concern the same element.",
        "Introduce the counterexample and the supposed universal proof with intro. Unpack the counterexample with rcases, then specialize the universal proof to it.",
        "One counterexample refutes a universal claim. Finding a counterexample from a denial requires further reasoning."
      ],
      [
        "挑战：从否定全称到存在反例",
        "已知并非所有 x 都满足 P。运用经典逻辑证明存在一个反例。",
        "假如根本没有反例，任取 a，P a 不成立会导致什么？",
        "引入已知条件后，用 apply byContradiction 和 intro 假设不存在反例。尝试证明全称命题，对任意 a 用 em (P a) 分类。",
        "经典逻辑给出反例存在的证明，即使这个推理没有告诉我们如何算出具体反例。",
        "Suppose not every x satisfies P. Use classical logic to prove that a counterexample exists.",
        "If there were no counterexamples, what would happen if P failed for an arbitrary a?",
        "Introduce the premise. Use apply byContradiction and intro to assume there is no counterexample. Try proving the universal claim by splitting on em (P a) for arbitrary a.",
        "Classical logic proves existence here without giving a procedure to compute a particular counterexample."
      ]
    ]
  }
};

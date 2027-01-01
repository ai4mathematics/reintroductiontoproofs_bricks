export default {
  DisjunctionWorld: {
    zh: "析取", en: "Disjunction World",
    intro: "析取 P ∨ Q 即 Or P Q。用 Or.inl 或 Or.inr 引入析取，只需一侧的证明。析取消去 Or.elim 要求两种情形都能推出同一结论。和类型 Sum 携带数据，而 P ∨ Q 是 Prop 中的命题。",
    introEn: "Disjunction P ∨ Q is Or P Q. Its introduction rules Or.inl and Or.inr require evidence for just one alternative. Disjunction elimination Or.elim requires both cases to yield the same conclusion. Sum carries data, while P ∨ Q is a proposition in Prop.",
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
        "用 intro 取名 h。比较 h.1 和 h.2 的类型，再到 exact 中找把其中一份证据送入析取的组合项。",
        "合取比析取强。只知道至少一个成立，通常推不出两者都成立。",
        "Suppose P and Q both hold. Can you conclude that at least one holds?",
        "A conjunction supplies both pieces of evidence.",
        "Name the assumption h with intro. Compare the types of h.1 and h.2, then look in exact for a term that inserts one of them into the disjunction.",
        "Conjunction is stronger. Knowing at least one holds does not in general give both."
      ],
      [
        "按情况推理",
        "假设 P ∨ Q，但不知道哪边成立。要推出 Q ∨ P，须分别处理手里有 P 证明和有 Q 证明两种情况。",
        "每种情况都要证明同一目标，但可以选择不同的一边。",
        "引入假设后选 rcases 的双分支模板。竖线分隔两个分支，p、q 是各自的证据名。完成第一支后再看第二支。",
        "Sum 的构造子可以决定计算结果。Or.elim 只消去到命题，不能通过检查 Or 证明的构造子算出一个 Bool 标签。常值函数 P ∨ Q → Bool 仍然可以定义。",
        "Suppose P ∨ Q holds. To prove Q ∨ P, handle two cases. In one you receive a proof of P, and in the other a proof of Q.",
        "Both cases have the same goal, but you can choose a different side in each.",
        "After intro, select the two-branch rcases pattern. The vertical bar separates the branches, with evidence named p and q respectively. Finish the first before working on the second.",
        "Sum constructors can determine a computed result. Or.elim eliminates into propositions. Inspecting the constructor of an Or proof cannot compute a Boolean tag, although a constant function P ∨ Q → Bool is possible."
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
        "用 constructor 拆开 ↔。正向引入规则后拆开目标 ∧，用 apply 倒推。反向用 rcases 拆开析取，按分支选合取假设的一个分量。",
        "两条规则缺一不可，因为事先不知道会收到哪边的证据。",
        "Deriving R from P ∨ Q is equivalent to having both a rule from P to R and a rule from Q to R.",
        "Forwards, turn evidence for either side into a disjunction. Backwards, cover both possible sources.",
        "Split ↔ with constructor. Going forward, introduce the rule, split the target ∧ and work backward with apply. In reverse, split the disjunction with rcases and pick the appropriate component of the conjunction hypothesis.",
        "You need both rules because you do not know which side will supply evidence."
      ],
      [
        "移动括号",
        "P ∨ Q ∨ R 默认读作 P ∨ (Q ∨ R)。证明移动括号不影响真假。",
        "两种括号都容纳 P、Q、R 三种来源，通往它们的左右路径却不同。",
        "每个方向先引入假设，用 rcases 按外层括号拆分，再拆仍有 ∨ 的分支。按新括号选 left 或 right，最后用 assumption 匹配证据。",
        "结合律改变的是分组，证据的来源没有变。",
        "P ∨ Q ∨ R means P ∨ (Q ∨ R). Show that regrouping does not change truth.",
        "Both groupings admit evidence from P, Q or R, but the paths differ.",
        "In each direction introduce the premise and use rcases on the outer disjunction, then on the branch still containing ∨. Follow the new grouping with left or right and use assumption to match the evidence.",
        "Associativity changes the grouping while preserving the source of evidence."
      ],
      [
        "提取共同条件",
        "比较 P ∧ (Q ∨ R) 和 (P ∧ Q) ∨ (P ∧ R)。",
        "无论 Q、R 哪一个成立，P 都能保留。",
        "正向用 have 给合取的两个分量取名。找到类型为 Q ∨ R 的那个，对它用 cases。反向用 rcases 同时拆解析取和每边的合取。",
        "合取对析取的分配律让我们把共同条件移进或移出分支。",
        "Compare P ∧ (Q ∨ R) with (P ∧ Q) ∨ (P ∧ R).",
        "P stays available whether Q or R holds.",
        "Going forward, use have to name both components. Find the one of type Q ∨ R and split it with cases. In reverse use rcases to split the disjunction and unpack each conjunction.",
        "Distributivity lets you move a common condition into or out of the branches."
      ],
      [
        "四种组合",
        "两组条件分别是 P 或 Q、R 或 S。证明这等价于四种配对中至少一种成立。",
        "第一组的每个来源都能配上第二组的两个来源。",
        "用 have 分别命名两组析取，先对第一组用 cases，每支再拆第二组。目标中每选一次 right 就跳过一对。反向用 rcases 的四分支模板。",
        "四个分支覆盖所有配对，它们不必互相排斥。",
        "You know P or Q, and R or S. Show that this is equivalent to at least one of four pairings holding.",
        "Each option in the first group can pair with either option in the second.",
        "Name both disjunctions with have. Split the first with cases and split the second in each branch. Each right skips one pair in the target. In reverse use the four-branch rcases pattern.",
        "The four cases cover every pairing. They need not be mutually exclusive."
      ],
      [
        "挑战：寻找分岔点",
        "目标是 Z。先找结论为 Z 的规则，读清它需要哪两种配对中的一种。",
        "共同条件是 P 和 S。得到 Q 时能构造 T，得到 R 时能构造 U。哪条规则能把它们转成同样的一对证据？",
        "用 intro 引入规则和最后的合取。用 apply 倒推 Z，用 rcases 拆开合取。Q 分支寻找 V 和 W，R 分支寻找 X 和 Y。用 have 保存途中得到的证据。",
        "先找共同出口，再根据分支内可用的证据选择不同的路线。",
        "Your goal is Z. Find the rule ending in Z and identify the two possible pairs it accepts.",
        "P and S are shared. Q gives a route to T and R to U. Which rule converts either into the same pair of facts?",
        "Introduce the rules and the final conjunction. Work backward from Z with apply and unpack the conjunction with rcases. Seek V and W in the Q branch, X and Y in the R branch. Use have to name intermediate evidence.",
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
        "构造子是造出元素的基本方式。余积有两种构造子，Empty 一个也没有，所以没有分支需要完成。Lean 把这种函数叫作 Empty.elim。",
        "Define a function from Empty to any type A, even without a given element of A.",
        "How many cases can the input have?",
        "Name the input with intro, then inspect it with cases.",
        "A constructor is a basic way to build a value. A sum has two constructors and Empty has none, so no cases remain. Lean calls this function Empty.elim."
      ],
      [
        "指向空类型",
        "假设同时有从 A 到 Empty 的函数和 A 的元素。能从中得到什么？",
        "看函数需要的输入和给出的输出。",
        "先后引入函数和输入。在 exact 菜单中点函数旁的箭头，再为它选择输入。单击函数名只能选到函数本身。",
        "这里的矛盾来自同时接受了这两个条件。若已有 A → Empty，A 就不可能有元素。",
        "Suppose you have both a function from A to Empty and an element of A. What follows?",
        "Check the input and output types of the function.",
        "Introduce the function and the input. In exact, expand the arrow beside the function and choose its input. Clicking the name alone selects the function itself.",
        "The contradiction comes from accepting both assumptions. Given A → Empty, A cannot have an element."
      ],
      [
        "经过空类型",
        "给定 A → Empty，构造 A → B。没有给你 B 的元素。",
        "从假设的 A 输入先到达 Empty，再想怎样去 B。",
        "引入函数和输入。用 let 给函数值取一个局部名字。用 apply 选 Empty.elim，把目标换成 Empty，再看哪个值适用。",
        "经过 Empty 可以到任意类型，关键在于起点 A 也不可能有元素。",
        "Given A → Empty, construct A → B without a supplied element of B.",
        "First reach Empty from a hypothetical input of type A. How can you get to B from there?",
        "Introduce the function and its input. Use let to name the result locally. With apply choose Empty.elim to change the goal to Empty, then look for a matching value.",
        "The route through Empty works for every B because A cannot have an element either."
      ],
      [
        "把函数接起来",
        "先给 A → B，再给 B → Empty。请构造 A → Empty。",
        "跟踪 A 的元素经过两次变换后的类型。",
        "用 intro 引入两个函数和输入。在 exact 中先展开输出为 Empty 的函数旁的箭头，再展开输出为 B 的函数，最后选输入。",
        "函数复合把 B 没有元素这一信息传回 A。",
        "Given A → B and then B → Empty, construct A → Empty.",
        "Track an element of A through the two transformations.",
        "Introduce both functions and the input. In exact, expand the arrow beside the function returning Empty, then the one returning B. Finally select the input.",
        "Composition carries the impossibility of an element of B back to A."
      ],
      [
        "与空类型配对",
        "目标是两个函数组成的有序对，分别从 Empty 到 A × Empty 和从后者返回。",
        "有序对必须同时拥有两个分量。哪一个分量已属于 Empty？",
        "用 constructor 得到两个函数目标。第一问看输入类型，第二问在 exact 里比较 Prod.fst 和 Prod.snd，它们分别取第一和第二分量。",
        "从第二分量就能看出 A × Empty 没有元素，无须知道 A 是什么。",
        "Build a pair of functions, one from Empty to A × Empty and one back.",
        "A pair must have both components. Which already belongs to Empty?",
        "Use constructor to get two function goals. Look at the input type for the first. For the second compare Prod.fst and Prod.snd in exact. They select the first and second components respectively.",
        "The second projection shows that A × Empty has no elements, regardless of A."
      ],
      [
        "与空类型求和",
        "构造 A 与和类型 A ⊕ Empty 之间两个方向的函数。这里的 ⊕ 只要求提供一边的数据。",
        "和类型的右分支需要 Empty 的元素。它能出现吗？",
        "用 constructor 分开两个方向。正向考虑 Sum.inl。反向引入输入，用 rcases 给两支命名，再对类型为 Empty 的局部变量用 cases。",
        "左分支保留 A 的元素，右分支没有输入需要处理。",
        "Build functions both ways between A and the sum A ⊕ Empty. A sum needs data from just one side.",
        "The right alternative requires an element of Empty. Can that happen?",
        "Split the directions with constructor. Consider Sum.inl going forward. In reverse, introduce the input and use rcases to name both alternatives, then use cases on the local of type Empty.",
        "The left alternative preserves an element of A. The right one has no inputs to handle."
      ],
      [
        "挑战：空类型的自映射",
        "暂记 F = Empty → Empty。要给出两个函数，在 Empty ⊕ F 与 F × F 之间各走一个方向。F 中有函数，即使 Empty 没有元素。",
        "一份函数能否重复使用？一对函数能否提供和类型所需的一份？",
        "用 constructor 分开两个函数目标。正向用 rcases 给两支命名，消去不可能的一支。反向看投影的类型适合和的哪一侧。",
        "函数可以存在，即使没有任何实际输入。两边都能构造元素。",
        "Write F for Empty → Empty. Give functions in both directions between Empty ⊕ F and F × F. There is a function in F even though Empty has no elements.",
        "Can you use a function twice? Can a pair supply the one function a sum needs?",
        "Use constructor for the two function goals. Going forward, name each branch with rcases and eliminate the impossible one. In reverse, see which side of the sum accepts a projection.",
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
        "证明 False → P，其中 P 可以是任意命题。与 Empty : Type 类似，False : Prop 也没有构造子。",
        "False 的证明有几种可能的构造方式？",
        "用 intro 引入假设，再用 cases 检查它。",
        "没有分支需要处理。这条规则叫 False.elim。它把 False 的证明变成 P 的证明，并没有无条件证明 P。",
        "Prove False → P for an arbitrary proposition P. Like Empty : Type, the proposition False : Prop has no constructors.",
        "How many constructors could supply a proof of False?",
        "Introduce the assumption with intro and inspect it with cases.",
        "There are no cases to handle. False.elim turns a proof of False into a proof of P. It does not give P unconditionally."
      ],
      [
        "否定的含义",
        "已知 ¬P 和 P。把 ¬P 展开为 P → False，看看能推出什么。",
        "一条假设可以充当函数，另一条可以充当输入。",
        "引入两条假设后，用 apply 选择 ¬P 的证明，看剩下的目标。若用 exact，须选含输入的完整表达式。",
        "P 的否定会把任何 P 的证明转化成矛盾。",
        "You have ¬P and P. Expand ¬P to P → False and see what follows.",
        "One assumption acts as a function, the other as its input.",
        "Introduce both assumptions. Use apply with the proof of ¬P and inspect the new goal. With exact, choose the whole expression including its input.",
        "A negation converts any proof of P into a contradiction."
      ],
      [
        "引入双重否定",
        "从 P 推出 ¬¬P，即证明 ¬P 会导致矛盾。",
        "假设 P 已经成立，谁会与它冲突？",
        "引入 P 的证据，再对否定目标用 intro，检查此时的两条假设。",
        "由 P 可以反驳 ¬P，从而得到 ¬¬P。反过来，排除了 ¬P 不会自动给出 P 的证据。第 10 世界会引入允许这一步的经典原则。",
        "Derive ¬¬P from P by showing that ¬P leads to a contradiction.",
        "If P already holds, what conflicts with it?",
        "Introduce evidence for P. Use intro again on the negation and inspect the two assumptions.",
        "A proof of P refutes ¬P, giving ¬¬P. Conversely, ruling out ¬P does not automatically supply a proof of P. Classical World introduces a principle permitting that step."
      ],
      [
        "不矛盾律",
        "证明 P 与 ¬P 不可能同时成立。",
        "若两者同时成立，合取中的哪个分量可以作用于另一个？",
        "用 intro 暂时假设整个合取。第一分量证明 P，第二分量证明 P → False。比较它们的结论，再决定用 apply 选哪一个。",
        "一个命题和它的否定不能同时成立。",
        "Prove that P and ¬P cannot hold together.",
        "In a hypothetical conjunction, which component can act on the other?",
        "Use intro to assume the entire conjunction. The first component proves P and the second proves P → False. Compare their conclusions to decide which one to apply.",
        "A proposition and its negation cannot both hold."
      ],
      [
        "矛盾能推出什么",
        "假设 P 和 ¬P。怎样证明一个看起来毫不相关的 Q？",
        "要用 False.elim 从矛盾推出 Q，需要一份 False 的证明。哪两条假设会冲突？",
        "引入两个假设后，用 exfalso 或 apply False.elim 把目标转为 False。",
        "absurd 把这种推理封装起来。结论依赖那对互相冲突的假设。",
        "Assume P and ¬P. How can you prove an unrelated Q?",
        "To derive Q with False.elim, you need a proof of False. Which assumptions conflict?",
        "After introducing both assumptions, use exfalso or apply False.elim to change the goal to False.",
        "The rule absurd packages this reasoning. The conclusion depends on the conflicting assumptions."
      ],
      [
        "逆否推理",
        "已知 P → Q 和 ¬Q。为什么 P 不可能成立？",
        "从假设的 P 出发，能否得到与 ¬Q 冲突的证据？",
        "用 intro 引入条件和临时假设 P，再从 False 倒推需要哪个命题。",
        "把 P → Q 与 Q → False 复合，就得到 ¬P。这是逆否推理，从逆否命题返回原蕴含还需另作论证。",
        "Given P → Q and ¬Q, why is P impossible?",
        "Could a hypothetical P give evidence that conflicts with ¬Q?",
        "Introduce the premises and a temporary proof of P with intro. Work backwards from False.",
        "Composing P → Q with Q → False gives ¬P. This proves the contrapositive. Recovering the original implication is a separate question."
      ],
      [
        "怎样反驳蕴含",
        "如果前提 P 成立，结论 Q 却不成立，那么 P → Q 不可能成立。",
        "暂时接受这条蕴含，用它和 P 会得到什么？",
        "用 intro 引入合取和假设的蕴含。用 have 的尖括号模板给合取的两部分取名，再找能从 P 得到 Q 的规则。",
        "反驳蕴含的一种办法是给出前提的证据和结论的否定。",
        "If P holds but Q does not, show that P → Q cannot hold.",
        "Temporarily accept the implication. What does it produce from P?",
        "Introduce the conjunction and the supposed implication. Use the angle-bracket pattern in have to name both parts of the conjunction, then look for a rule deriving Q from P.",
        "Evidence for the premise together with a refutation of the conclusion refutes the implication."
      ],
      [
        "否定析取",
        "证明“P 与 Q 至少有一个成立”的否定等价于“P 不成立且 Q 不成立”。",
        "正向任何一边都足以造成矛盾。反向需要处理析取的两种情况。",
        "用 constructor 拆开 ↔。正向分别引入待反驳的证据，用 apply 把矛盾倒推到析取。反向用 rcases 给两支取名，再选对应的否定。",
        "把析取的泛性质中的结论换成 False，就得到这条德摩根律。",
        "Prove that denying P ∨ Q is equivalent to denying both P and Q separately.",
        "Either side gives a contradiction forwards. Backwards you need both cases.",
        "Split ↔ with constructor. Going forward, assume each side in turn and use apply to reduce False to the disjunction. In reverse, name the cases with rcases and match each with its negation.",
        "This De Morgan law is the universal property of disjunction with False as the conclusion."
      ],
      [
        "反驳合取",
        "已知 ¬P ∨ ¬Q，证明 P 和 Q 不可能同时成立。",
        "分情况看是哪一边被否定，再找合取中与之冲突的部分。",
        "用 rcases 将析取分成两支，分别命名否定证据。每支用 intro 暂时接受合取，再看否定证据需要哪个分量。",
        "知道任一方不成立都能反驳合取。仅靠构造性推理，一般无法从 ¬(P ∧ Q) 得出 ¬P ∨ ¬Q。",
        "Given ¬P ∨ ¬Q, show that P and Q cannot both hold.",
        "Find which side is denied in each case and which part of the conjunction conflicts with it.",
        "Split the disjunction with rcases to name the two refutations. In each branch use intro to assume the conjunction and identify the component needed by the refutation.",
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
        "排中律说 P ∨ ¬P，双重否定消去说 ¬¬P → P。这里把前者当作已知条件，证明它能推出后者。",
        "一边已经给出目标，另一边与双重否定冲突。",
        "引入两条假设，用 rcases 给析取两支取名。若当前得到 ¬P，请在 exact 里找能将互相冲突的证据合用的 absurd 项。",
        "证明的是两个原则之间的蕴含。排中律在这里是前提。",
        "Excluded middle says P ∨ ¬P. Double negation elimination says ¬¬P → P. Take the first as a premise and show it implies the second.",
        "One alternative gives the goal directly. The other conflicts with double negation.",
        "Introduce both premises and name the cases with rcases. Where you get ¬P, look in exact for an absurd expression that combines the conflicting proofs.",
        "You proved an implication between principles. Excluded middle was an assumption here."
      ]
    ]
  },
  ClassicalWorld: {
    zh: "经典逻辑", en: "Classical World",
    intro: "排中律 Classical.em 给出 P ∨ ¬P。经典反证法 Classical.byContradiction 允许从 ¬¬P 得到 P。open Classical 只是打开命名空间，使这些名字可简写。是否使用经典选择，取决于证明项的实际依赖。",
    introEn: "Classical.em gives P ∨ ¬P. Classical.byContradiction lets you derive P from ¬¬P. The command open Classical opens a namespace so names can be abbreviated. Whether a proof uses classical choice depends on its actual dependencies.",
    levels: [
      [
        "经典反证法",
        "从 ¬¬P 得出 P。反证法先假设 ¬P 并推出矛盾，由此得到的首先是 ¬¬P。",
        "要得到 P，还差一条经典原则。",
        "比较 exact 的候选项。byContradiction 把 ¬¬P 变成 P，em P 给出 P ∨ ¬P。这里要交的是整个蕴含的证明。",
        "本关调用了双重否定消去。证明 ¬P 本身则只需从 P 导出 False。",
        "Derive P from ¬¬P. Assuming ¬P and reaching a contradiction first establishes ¬¬P.",
        "Which classical principle gives the final step to P?",
        "Compare the exact choices. byContradiction takes ¬¬P to P, while em P gives P ∨ ¬P. You need a proof of the whole implication here.",
        "This step invokes double negation elimination. Proving ¬P itself only requires deriving False from P."
      ],
      [
        "从逆否命题返回",
        "已知 ¬Q → ¬P，证明 P → Q。",
        "暂时假设 ¬Q。把它交给已知的逆否命题，会得到什么？它与先前引入的哪个条件冲突？",
        "引入条件和 P 的证明。在目标 Q 上用 apply 选择 byContradiction，再引入 ¬Q。查看 exact 中哪一项先得到 ¬P，再把它用于 P 的证明。",
        "在经典逻辑中，原蕴含和它的逆否命题等价。",
        "Given ¬Q → ¬P, prove P → Q.",
        "Temporarily assume ¬Q. What does the contrapositive give you on this input? Which earlier assumption does it contradict?",
        "Introduce the rule and a proof of P. Apply byContradiction to Q, then assume ¬Q. In exact, look for a term that first obtains ¬P and then applies it to the proof of P.",
        "In classical logic an implication is equivalent to its contrapositive."
      ],
      [
        "排中律与四种情况",
        "em P 表示排中律在命题 P 上的实例，证明 P ∨ ¬P。对 P、Q 各用一次排中律，说明四种组合中至少有一种成立。",
        "排中律需要指定命题。只讨论 P 还不能确定 Q 的情况。",
        "用 have 分别保留 em P 与 em Q 的结果。用 rcases 拆第一份，在它的每个分支再拆第二份。按目标从左到右找匹配的配对。",
        "对两个命题分别应用排中律，就覆盖了四种真假组合。",
        "The term em P instantiates excluded middle at P and proves P ∨ ¬P. Use excluded middle once each for P and Q to show that at least one of the four combinations holds.",
        "Excluded middle needs a proposition as input. Splitting on P alone cannot settle Q.",
        "Use have to save the results of em P and em Q. Split the first with rcases, then split the second in each branch. Read the target from left to right to locate the matching pair.",
        "Applying excluded middle to both propositions covers all four truth assignments."
      ],
      [
        "从合取的否定出发",
        "已知 P 和 Q 不能同时成立。经典地证明 ¬P 或 ¬Q。",
        "只对 P 分类就够了。若 P 成立，Q 还能成立吗？",
        "先引入假设。用 have 得到 em P，再用 rcases 分类。若 P 成立，选右边证明 ¬Q。此时 intro 引入的是 Q 的证据，用它与 P 构成合取。",
        "与上一世界的反方向合起来，得到 ¬(P ∧ Q) ↔ (¬P ∨ ¬Q)。若 P 真而 Q 假，可见不能把右边的 ∨ 换成 ∧。",
        "Suppose P and Q cannot both hold. Prove classically that ¬P or ¬Q holds.",
        "Split on P alone. If P holds, can Q still hold?",
        "Introduce the premise, get em P with have and split with rcases. When P holds, choose the right side to prove ¬Q. Now intro assumes Q. Combine this evidence with P to build a conjunction.",
        "Together with the other direction from the previous world this gives ¬(P ∧ Q) ↔ (¬P ∨ ¬Q). Taking P true and Q false shows why ∧ cannot replace ∨ on the right."
      ],
      [
        "当蕴含不成立",
        "若 P → Q 不成立，证明 P 成立且 Q 不成立。",
        "有了 Q 就能忽略输入构造蕴含。若 ¬P 成立，也能从不可能的输入推出 Q。",
        "用 have 和 rcases 对 P 分类。若有 P，拆开合取，证明 ¬Q 时暂设 Q。若有 ¬P，先用 exfalso。两支遇到 False 时都可用题给的否定把目标换为 P → Q。",
        "经典地，蕴含失败恰好意味着前提成立而结论不成立。",
        "If P → Q fails, show that P holds and Q does not.",
        "Given Q you can ignore the input and return Q. Given ¬P you can derive Q from an impossible input.",
        "Use have and rcases to split on P. With P, split the conjunction and assume Q to prove ¬Q. With ¬P, try exfalso. In both branches the given negation reduces False to P → Q.",
        "Classically, an implication fails exactly when its premise holds and its conclusion fails."
      ],
      [
        "挑战：从双重否定消去到排中律",
        "题给的 dne 中，∀ S : Prop 读作“对每一个命题 S”。这表示双重否定消去可以用于任意命题。请仅凭这一原则推出 P ∨ ¬P。",
        "把整个析取当成 S。若能否定这个析取，排除左边会得到 ¬P。这又支持了哪一边？",
        "先用 apply dne，再用 intro 引入对整个析取的否定。用 have 单独建立 ¬P，想想假设 P 会使析取的哪一边成立。",
        "这里用的是对所有命题成立的双重否定消去。连同上一世界的挑战，两条原则可互推。",
        "In the given dne, ∀ S : Prop means “for every proposition S”. Double negation elimination is available for any proposition. Use this principle alone to derive P ∨ ¬P.",
        "Take the whole disjunction as S. If you could refute it, ruling out the left side would give ¬P. Which side does that support?",
        "Start with apply dne, then use intro to assume the denial of the disjunction. Use have to establish ¬P separately. Which side would a hypothetical P give you?",
        "The assumption works for every proposition. Together with the previous challenge this establishes that the two principles imply each other."
      ]
    ]
  },
  EqualityWorld: {
    zh: "等式", en: "Equality World",
    intro: "若 x 和 y 同属 A，则 x = y 即 Eq x y，是一个命题。rfl 用自反性证明定义相等的两项相等。有了等式证明 e : x = y，还可以用 rw [e] 沿等式改写。",
    introEn: "For x and y of type A, the expression x = y means Eq x y, a proposition. The tactic rfl uses reflexivity when the terms are definitionally equal. With a proof e : x = y you can also rewrite using rw [e].",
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
        "先把 a 和 b 配成一对，再分别取出两个分量。括号里的 : A × B 标明这对的类型。最外层的 ∧ 读作“并且”。就像构造一对元素一样，这里需要给出两份等式证明。",
        ".fst 取第一项，.snd 取第二项。",
        "先对 ∧ 用 constructor，再看每个投影计算后是否能用 rfl。",
        "配对后的投影按定义算出原来的分量。",
        "Pair a with b and project the components. The annotation : A × B specifies the pair’s type. The outer ∧ means “and”. Just as a pair needs two components, this goal needs two proofs of equality.",
        "The projection .fst takes the first entry and .snd the second.",
        "Use constructor on ∧, then check whether each projection reduces enough for rfl.",
        "Projecting a constructed pair computes the original components by definition."
      ],
      [
        "等式的对称性",
        "由 p : x = y 证明 y = x。rw 可以在目标中用一边替换另一边。",
        "把 x 换成 y，或者把 y 换成 x，分别会得到什么？",
        "把 rw 的位置留在目标 ⊢。选 p 会把 x 换成 y，选 ← p 则反过来。若目标已消失，就不用再点 rfl。",
        "两种方向都能让等号两边一致。",
        "Given p : x = y, prove y = x. The tactic rw replaces one side by the other inside the goal.",
        "What happens if you replace x by y? What about y by x?",
        "Leave the rw destination at the goal ⊢. Choosing p replaces x by y, while ← p reverses the direction. If the goal disappears, no extra rfl is needed.",
        "Either direction makes the two sides agree."
      ],
      [
        "等式的传递性",
        "由 x = y 和 y = z 推出 x = z。",
        "中间的 y 可以把两个等式连起来。",
        "若正向选 q 时找不到 y，看看此时目标里有哪些字母。先把一侧改写为 y，再选择能接上的等式和方向。",
        "传递性把两个等式接成一个。多次改写也可写进同一个 rw 列表。",
        "Use x = y and y = z to show x = z.",
        "The middle term y connects the equalities.",
        "If a forward rewrite with q cannot find y, check which letters occur in the goal. Turn one side into y first, then choose a matching equality and direction.",
        "Transitivity links two equalities. Several rewrites can share one rw list."
      ],
      [
        "相等的输入",
        "同一个函数 f 接受相等的输入 x 和 y。证明输出相等。",
        "只需改变括在函数里的输入。",
        "用 rw 选择输入间的等式。若目标未关闭，再检查两边。",
        "同一个函数保持相等。定理 congrArg f p 从 p : x = y 得到 f x = f y。反过来一般不成立。",
        "The same function f receives equal inputs x and y. Prove the outputs equal.",
        "Only the argument inside the application needs to change.",
        "Use rw with the equality of inputs. Compare the sides if a goal remains.",
        "Every function preserves equality. The theorem congrArg f p takes p : x = y to f x = f y. The reverse implication need not hold."
      ],
      [
        "相等的函数",
        "这次输入 a 相同，已知函数 f 和 g 相等。请比较它们在 a 处的值。",
        "可以替换的是函数本身。",
        "用 rw 选 f = g 的证据，观察相同的参数 a。",
        "congrFun p a 把函数等式用在输入 a 上。若要反过来证明函数相等，需要对每个输入都证明输出相等，这称为函数外延性。",
        "The input a is fixed and the functions f and g are equal. Compare their values at a.",
        "This time the function itself can be replaced.",
        "Use rw with the evidence for f = g and observe that a stays fixed.",
        "The term congrFun p a evaluates a function equality at a. Function extensionality goes back from equality of outputs at every input, not just one."
      ],
      [
        "Unit 至多有一个元素",
        "Unit 是只有一个元素的类型。证明任意 x y : Unit 相等。",
        "两个名字是否一定代表不同的元素？想想 Unit 的唯一取值。",
        "尝试用 rfl 检验这两个值是否按定义相等。",
        "任意两个元素都相等叫作 Subsingleton。Unit 属于 Type，具有这个性质。这里 rfl 成功还因为 Lean 按定义认出 Unit 的任意值都相同。",
        "Unit is a type with a single element. Prove that any x y : Unit are equal.",
        "Do different names force different values? Think of the sole value of Unit.",
        "Try rfl to check whether the values agree by definition.",
        "A type with at most one element is a Subsingleton. Unit has this property and lives in Type. Here rfl works because Lean also treats all Unit values as equal by definition."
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
        "同一类型中的两个元素未必相等。关键在于这里的类型 x = y 本身是一个命题。",
        "检查 p 与 q 的类型一致后，尝试 rfl。",
        "在 Lean 中，同一命题的证明按定义相等。这称为证明无关性。",
        "Both p and q prove x = y. Compare the proofs themselves.",
        "Two elements of the same type need not be equal. What matters here is that their type x = y is a proposition.",
        "Check that p and q prove the same proposition, then try rfl.",
        "Lean treats proofs of the same proposition as definitionally equal. This is proof irrelevance."
      ],
      [
        "挑战：找出隐藏的复合",
        "两个有序对分别经过两层函数。已知各分量相等，两条复合函数也相等。",
        "h (f t) 是 (h ∘ f) t 的计算结果。能让两边先使用同一个输入吗？",
        "用 rw 把右边的输入对齐到 ⟨a, b⟩。若 r 找不到 h ∘ f，先用 have 建立复合与嵌套写法之间的等式，再反向改写，让复合显出来。",
        "输入相同后，复合函数的等式给出输出的等式，无须分别证明各层函数相等。",
        "Two pairs each pass through two functions. Corresponding components are equal and so are the composites.",
        "The expression h (f t) is the result of computing (h ∘ f) t. Can you first make the inputs identical?",
        "Use rw to make the right input ⟨a, b⟩. If r cannot find h ∘ f, use have to equate the composition with its nested form. Rewrite backward to expose the composition.",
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
        "∃ f 读作“存在函数 f”。你选的函数叫作见证，还要证明它满足条件。这里的见证要把每个布尔值翻转。refine 模板里的每个 ?_ 对应一个待完成的目标。",
        "函数的输出取决于输入。留意分类的顺序与待验证等式的顺序可能不同。",
        "选 refine 的双空位模板。先填函数，使用 intro 和 cases，注意 false 分支在前。再用 constructor 拆开两条检验条件。",
        "两个等式都成立，才说明函数满足要求。布尔取反记作 not，也写成 !。",
        "Read ∃ f as “there exists a function f”. The function you choose is called a witness. It must flip each Boolean. Prove the two equations that specify this behavior. Each ?_ in refine leaves one goal to fill.",
        "The output depends on the input. The cases may appear in a different order from the equations.",
        "Choose the two-slot refine template. Define the function with intro and cases, starting with false. Then split the two checks with constructor.",
        "Both equations check the function’s behavior. Boolean negation is written not or !."
      ],
      [
        "取反两次",
        "证明任意 b 在取反两次后回到原值。",
        "当 b 还未知时，not 的计算可能停住。",
        "对 b 用 cases，再检查每个具体等式能否用 rfl。",
        "这是布尔计算，不需要逻辑上的双重否定消去。若使用代码模式，<;> 能把下一条策略应用到前一步产生的所有目标。",
        "Prove that negating any b twice returns the original value.",
        "Computation of not can get stuck on an unknown b.",
        "Split b with cases and check whether rfl works for each concrete equation.",
        "Boolean computation needs no logical double negation elimination. In code mode, <;> applies the following tactic to every goal produced by the preceding one."
      ],
      [
        "构造布尔与",
        "构造布尔与。两个输入都为 true 时返回 true，其余情况返回 false。还要核对四组输入。",
        "若第一个输入为 false，第二个输入还影响结果吗？",
        "用 refine 留出函数和证明两个目标。引入两个输入后，对第一个用 cases，需要时再检查第二个。最后把四个等式分别算一遍。",
        "布尔与记作 and 或 &&。实现它不必在每条路径上都读两个输入。",
        "Build Boolean AND. Return true when both inputs are true and false otherwise. Check all four input pairs.",
        "If the first input is false, does the second still matter?",
        "Use refine to leave goals for the function and the proof. Introduce both inputs, split the first with cases and inspect the second when needed. Finally verify each of the four equations.",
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
        "构造布尔或。至少一个输入为 true 时返回 true，两个都为 false 时返回 false。验证全部四种情况。",
        "哪一个首输入能让你立即确定输出？",
        "用 refine ⟨?_, ?_⟩ 分开定义与检验。引入两个输入后对首输入用 cases，想想哪一支还需要第二个输入。",
        "布尔或可以写成 ||。两个输入都为 true 时结果也是 true。",
        "Build Boolean OR. Return true if at least one input is true and false if both are false. Verify all four cases.",
        "Which first input immediately determines the result?",
        "Use refine ⟨?_, ?_⟩ to separate definition and verification. Introduce both inputs, split the first with cases, and decide which branch needs the second.",
        "Boolean disjunction can be written as ||. It returns true even when both inputs are true."
      ],
      [
        "布尔或的交换律",
        "证明交换 or 的两个输入不会改变结果。",
        "对照上一道交换律练习，哪些推理只依赖输入是布尔值？",
        "用 cases 分析第一个输入，再在两支中分别分析第二个输入。若 rfl 失败，看看是否还留有未知的布尔变量。",
        "四组输入都满足等式，因此布尔或具有交换性。",
        "Show that swapping the inputs to or preserves the result.",
        "Which parts of the earlier commutativity argument depended only on the inputs being Boolean?",
        "Use cases on the first input and then on the second in both branches. If rfl fails, check whether a Boolean input is still unknown.",
        "All four pairs satisfy the equation, establishing commutativity of Boolean disjunction."
      ],
      [
        "布尔版德摩根律",
        "目标由两个等式组成。取反穿过 and 或 or 时，运算会互换，两个输入都要取反。",
        "最外层的 ∧ 连接两个命题，等式内的 && 和 || 则计算布尔值。",
        "对 ∧ 用 constructor，在每个等式下分别用 cases 检查所有输入配对。",
        "这里用穷举证明布尔值相等，无需排中律。命题版德摩根律用 ↔ 表述，两个方向所需的逻辑原则可能不同。",
        "The goal contains two equations. Moving negation inward swaps conjunction with disjunction and negates both inputs.",
        "The outer ∧ joins propositions. Inside the equations, && and || compute Boolean values.",
        "Use constructor for ∧, then cases to check every input pair for each equality.",
        "Exhaustive computation proves these Boolean equalities without excluded middle. The propositional laws use ↔, and their two directions can require different logical principles."
      ],
      [
        "区分两个布尔值",
        "证明 false 与 true 不相等。P : Bool → Prop 给每个布尔值指定一个命题，叫作谓词。若两个值相等，任何这样的性质都能从 true 转到 false。",
        "构造性质 P，使 P true 为 True，P false 为 False。把前者的证明转过去会发生什么？",
        "先用 intro。let 里的 match 按输入分支定义 P。have 里的 by 开始小证明，分号隔开各步，rw 把 P false 改为 P true。想想 True 的证明 True.intro 可以给哪个函数作输入。",
        "两个布尔值确实不同，所以 Bool 不满足 Subsingleton。Bool.noConfusion 也能排除不同构造子相等的情况。",
        "Prove that false and true are unequal. A predicate P : Bool → Prop assigns a proposition to each Boolean. If the values were equal, any such property of true would transfer to false.",
        "Choose P with P true equal to True and P false equal to False. What would transferring a proof produce?",
        "Assume equality with intro. In let, match defines P by cases. In have, by starts a proof with steps separated by semicolons. The rw step changes P false to P true. Which function can use True.intro, the proof of True?",
        "The distinct values show that Bool is not a Subsingleton. Bool.noConfusion can also rule out equality of distinct constructors."
      ],
      [
        "挑战：让所有条件成立",
        "每个 ∃ 都要求给出一个见证。上次用 refine 留空，这次用 use 直接把选定的值代入目标。把变量或其否定用“或”组成子句，再用“与”连接子句，就得到合取范式。选 p、q、r 让所有子句都算出 true。",
        "前两个条件排除了 p 和 q 不同的情况。最后一个条件还排除了哪种情况？",
        "先看 p 和 q，再看限制 r 的子句。按 p、q、r 的顺序用 use 选值。若 rfl 失败，检查哪一条子句变成了 false，回到对应的 use 修改。",
        "一组满足所有条件的赋值就证明了可满足性。检查给定答案与寻找答案是不同的任务。",
        "Each ∃ needs a witness. Earlier refine left the choice open. Now use substitutes a chosen value directly into the goal. Join variables or their negations with OR into clauses and combine the clauses with AND to obtain conjunctive normal form. Choose p, q and r to make every clause true.",
        "The first two clauses rule out unequal p and q. What else does the last clause exclude?",
        "Consider p and q first, then the clauses restricting r. Choose values with use in the order p, q, r. If rfl fails, find the false clause and edit the relevant use step.",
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
        "“任取”不能事先挑一个方便的特殊值。即使 A 为空，也无需先找到一个实际元素。",
        "对 ∀ 使用 intro，观察剩下的等式是否具有自反性。",
        "全称证明像一个函数，给它任意输入，它就返回关于该输入的证明。",
        "To prove that every a equals itself, start with an arbitrary a.",
        "An arbitrary input cannot be chosen for convenience. Even if A is empty, no actual element is required in advance.",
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
        "在 exact 中点 h 旁边的箭头，找类型为 A 的输入。若只选了 h，得到的仍是整条全称证明，可以重新展开。",
        "h a 证明 P a。输出的类型随输入变化，所以 h 是依赖函数。",
        "The proof h establishes P for every x. You need it for a particular a.",
        "Think of h as a function whose input determines which proposition the output proves.",
        "In exact, open the arrow beside h and choose an input of type A. If you clicked h alone, you still have the universal proof. Reopen the menu to supply its argument.",
        "The term h a proves P a. Since the output type depends on the input, h is a dependent function."
      ],
      [
        "给出存在的证据",
        "找一个布尔值 b，使 b 与自身做布尔与、布尔或的结果相同。",
        "存在性只要求一个例子。先选值，再检查它是否满足等式。",
        "用 use 给出布尔见证，观察代入后的目标，再尝试 rfl。",
        "任一布尔值都可作见证。要构造存在性证明，可以给出一个见证和一份针对该见证的证明。",
        "Find a Boolean b whose conjunction and disjunction with itself agree.",
        "Existence requires just one example. Choose a value, then test its equation.",
        "Supply a Boolean witness with use. Inspect the substituted goal and try rfl.",
        "Either Boolean works. To construct an existence proof, you can give a witness together with evidence about that witness."
      ],
      [
        "和类型的元素从哪来",
        "给定 x : A ⊕ B，证明它要么来自左边某个 a，要么来自右边某个 b。",
        "先知道 x 由哪个构造子产生，才能挑选正确的见证。",
        "用 rcases 拆开 x 并命名数据。等目标从 ∨ 经 left 或 right 变成 ∃ 后，才用 use 选择当前分支的值。",
        "分类后，所需等式由自反性成立。见证的类型取决于所选分支。",
        "Given x : A ⊕ B, show it comes either from some a on the left or some b on the right.",
        "Find the constructor of x before choosing a witness.",
        "Split x with rcases to name the data. Use left or right to change the goal from ∨ to ∃ before choosing the current branch’s value with use.",
        "After the split the equality follows by reflexivity. The witness type depends on the branch."
      ],
      [
        "先任取，再选择",
        "∀ x, ∃ y, x = y 表示拿到 x 后再选 y。即使 A 为空，这句话也成立。",
        "可以让 y 随 x 变化，不必先准备一个固定元素。",
        "对 ∀ 用 intro，再对 ∃ 用 use。怎样使剩下的等式两边相同？",
        "对 x = y，∀x∀y 表示至多一个元素，∃x∀y 表示恰好一个，∃x∃y 表示至少一个，∀x∃y 对任意 A 成立。独立范围的两个全称量词或两个存在量词可以交换，混用时要看见证是否依赖输入。",
        "In ∀ x, ∃ y, x = y, choose y after receiving x. This works even for empty A.",
        "The choice of y may depend on x. No fixed element is required in advance.",
        "Use intro for ∀ and use for ∃. How can you make the sides of the equation identical?",
        "For x = y, ∀x∀y means at most one element, ∃x∀y exactly one, ∃x∃y at least one, and ∀x∃y holds for every A. Two universal or two existential quantifiers over independent domains commute. With mixed quantifiers, check whether the witness depends on the input."
      ],
      [
        "交换量词有代价",
        "若有一个 z 对所有输入都管用，那么每个输入都能找到适合它的见证。",
        "统一见证可以反复使用。反过来，每次选出的见证却可能不同。",
        "引入存在假设和任意输入。用 rcases 的尖括号模板拆出见证与全称证明。先用 use 选见证，再把全称证明用在当前输入上。",
        "逆向通常不成立。对 Bool 上的相等关系，每个值都等于自己，却没有一个值等于所有值。本关在证明命题时局部使用见证，一般不能直接从存在证明计算出一个数据值。",
        "If one z works for all inputs, each input has a suitable witness.",
        "A uniform witness can be reused. Separate choices, however, may differ.",
        "Introduce the existence hypothesis and an arbitrary input. Use the angle-bracket pattern in rcases to obtain the witness and universal proof. Choose a witness with use before specializing the universal proof at the input.",
        "The converse fails in general. Each Boolean equals itself, but no single Boolean equals every Boolean. Here we use a witness locally to prove a proposition. An existence proof does not in general let us compute a data value."
      ],
      [
        "否定存在",
        "证明“每个 x 都不满足 P”等价于“不存在满足 P 的 x”。",
        "一边可以反驳任意候选者，另一边可以反驳一整份存在性证明。",
        "用 constructor 分方向。正向暂时接受存在证明，用 rcases 拆出见证，再用 have 得到对它的否定。反向在目标为 False 时应用对存在性的否定，就可以用 use 了。",
        "这两种否定方式可以构造性地互相推出。",
        "Prove that every x fails P exactly when no x satisfies P.",
        "One side refutes each candidate. The other refutes an entire existence proof.",
        "Split with constructor. Going forward, assume existence, unpack its witness with rcases and use have to obtain its refutation. In reverse, when the goal is False, apply the denial of existence to reach a goal for use.",
        "These two forms of negation imply one another constructively."
      ],
      [
        "一个反例就够了",
        "若有一个 x 不满足 P，就不能说所有 x 都满足 P。",
        "要让两份证据发生冲突，它们必须谈论同一个元素。",
        "用 intro 接受反例和假设的全称证明。用 rcases 取出反例，再把全称证明用在它身上。",
        "一个具体反例就能构造性地反驳全称断言。下一关将用经典逻辑证明反方向。",
        "If one x fails P, it cannot be true that every x satisfies P.",
        "The conflicting claims must concern the same element.",
        "Introduce the counterexample and the supposed universal proof with intro. Unpack the counterexample with rcases, then specialize the universal proof to it.",
        "A single counterexample constructively refutes a universal claim. The next level uses classical logic for the converse."
      ],
      [
        "挑战：从否定全称到存在反例",
        "已知并非所有 x 都满足 P。运用经典逻辑证明存在一个反例。",
        "假如根本没有反例，任取 a，P a 不成立会导致什么？",
        "引入已知条件。用 apply byContradiction 和 intro 假设没有反例。应用题给的否定，转而证明全称命题。任取 a，用 have 和 rcases 对 P a 分类。若有 ¬P a，用 False.elim 转到矛盾，想想谁能充当反例。",
        "经典逻辑给出反例存在的证明，即使这个推理没有告诉我们如何算出具体反例。",
        "Suppose not every x satisfies P. Use classical logic to prove that a counterexample exists.",
        "If there were no counterexamples, what would happen if P failed for an arbitrary a?",
        "Introduce the premise. Use apply byContradiction and intro to assume there is no counterexample. Apply the given negation to reach the universal goal. For arbitrary a, split on P a with have and rcases. Given ¬P a, use False.elim and consider which element gives a counterexample.",
        "Classical logic proves existence here without giving a procedure to compute a particular counterexample."
      ]
    ]
  }
};

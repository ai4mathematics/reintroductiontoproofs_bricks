export default {
TypeWorld: {
  "zh": "类型",
  "en": "Type World",
  "intro": "x : A 读作“x 的类型是 A”。例如 0 和 1 都是自然数。同一个数字写在不同类型中，含义也可能不同。命题也可看成类型，其元素就是证明。一个命题的不同证明在 Lean 中被视为相等。",
  "introEn": "Read x : A as “x has type A”. Both 0 and 1 are natural numbers. The same numeral can denote different objects in different types. A proposition is a special kind of type whose elements are proofs. Lean treats any two proofs of the same proposition as equal.",
  "levels": [
    [
      "元素",
      "Lean 把已知的对象和假设列在目标上方，合称上下文。A : Type 表示 A 是一个类型。目标 ⊢ A 要你给出一个 A 类型的元素。",
      "看 a : A。冒号左边是元素的名字，右边是它的类型。这个类型与目标相同吗？",
      "点 assumption 积木，让 Lean 在上下文里自动寻找类型与目标匹配的项。加入证明后查看检查结果。",
      "Lean 找到了 a。像 assumption 这样指导 Lean 处理目标的命令叫作策略。",
      "Lean lists the known objects and assumptions above the goal. Together they form the context. A : Type says A is a type. The goal ⊢ A asks for an element of A.",
      "Read a : A. The name is on the left of the colon and its type is on the right. Does the type match the goal?",
      "Click the assumption brick to ask Lean to find a matching term in the context. Check the result after adding the step.",
      "Lean found a. A command like assumption that tells Lean how to work on a goal is called a tactic."
    ],
    [
      "证明",
      "P : Prop 表示 P 是一个命题。p : P 表示 p 是它的一个证明。目标 ⊢ P 要求证明 P。",
      "哪一行只说 P 是命题，哪一行说明 P 成立？",
      "再次使用 assumption，观察 Lean 能否用已有假设完成目标。",
      "证明也有名字。以后要用到 P 成立这一事实时，可以直接引用 p。",
      "P : Prop says P is a proposition. The term p : P is a proof of it. The goal ⊢ P asks you to prove P.",
      "Which line says only that P is a proposition? Which line tells you it holds?",
      "Try assumption again. Can Lean close the goal using an existing assumption?",
      "Proofs have names too. You can refer to p whenever you need evidence that P holds."
    ],
    [
      "指定元素",
      "上下文中有 x : A 和 y z : B。空格把同一类型的多个名字分开。这一次，请明确指出要用哪个元素来完成目标 B。",
      "把 y z : B 分别读成两条声明。有哪些选择？",
      "打开 exact 的下拉菜单，选择一个元素，再点 exact 积木提交这一步。",
      "y 和 z 都能完成目标。若选 x，Lean 只知道它的类型是 A，无法把它当成 B 的元素。",
      "The context contains x : A and y z : B. A space separates names that share a type. This time specify which element you want to supply for B.",
      "Read y z : B as two separate declarations. How many choices do you have?",
      "Open the exact dropdown, choose an element, then click the exact brick to add the step.",
      "Both y and z work. For x, Lean only knows its type is A and cannot use it as an element of B."
    ],
    [
      "单位类型",
      "上下文为空，也可以使用 Lean 已定义的对象。单位类型 Unit 只有一个元素，写作 ()，也可写作 ⟨⟩。",
      "没有局部假设时，assumption 能找到什么？目标要求的是类型名还是它的元素？",
      "用 exact 选择或输入那个元素。注意括号内不需要填任何东西。",
      "在目标 Unit 下，() 和 ⟨⟩ 表示同一个元素。",
      "Even an empty context allows objects already defined in Lean. The unit type Unit has one element, written () or ⟨⟩.",
      "What could assumption find without any local assumptions? Do you need the name of a type or one of its elements?",
      "Use exact to choose or enter the element. Leave the brackets empty.",
      "With Unit as the goal, () and ⟨⟩ denote the same element."
    ],
    [
      "命题的类型",
      "目标是 Prop，要给出一个命题。P 和 Q 都是命题，但我们只知道 P 成立。另一个例子是命题 True，它有证明 ⟨⟩。",
      "比较 P、Q 和 p 各自的类型。给出命题本身，需要先证明它吗？",
      "在 exact 中选择类型为 Prop 的项。试试换一个同类型的项。",
      "P 和 Q 都可以。此处不要求证明 Q；p 则是 P 的证明。",
      "The goal is Prop, so supply a proposition. P and Q are propositions, but only P is assumed true. Another example is True, with proof ⟨⟩.",
      "Compare the types of P, Q and p. Must you prove a proposition before you can name it?",
      "Choose a term of type Prop in exact. Try a different term of that type.",
      "Both P and Q work. No proof of Q is required here. The term p is a proof of P."
    ],
    [
      "类型的层级",
      "Lean 把类型分层以避免自指悖论。Type 是 Type 0 的简写，而 Type 自身属于 Type 1。现在要给出一个属于 Type 的类型。",
      "回忆单位类型及其唯一元素。哪一个本身是类型？",
      "在 exact 中给出一个小类型的名字。若尝试 Type，看看报错中的层级相差多少。",
      "Unit : Type，而 () : Unit。目标向上移动了一层，所需的项也就不同了。",
      "Lean uses a hierarchy of universes to avoid paradoxes of self-reference. Type abbreviates Type 0, and Type itself belongs to Type 1. Supply a type in Type.",
      "Recall the unit type and its only element. Which of them is itself a type?",
      "Use exact with the name of a small type. If you try Type, compare the universe levels in the error.",
      "Unit : Type, while () : Unit. Moving up one level changes what you need to supply."
    ],
    [
      "挑战：另一个小类型",
      "目标仍是 Type。上关的答案依然有效，但请找一个不同的例子。现在上下文里有三个命题和两个证明。",
      "沿着 q : Q、Q : Prop 往上读。所有这些命题共同属于什么？",
      "用 exact 尝试一个能容纳这些命题的类型名，留意字母的大小写。",
      "Prop : Type，因此 Prop 也是一个答案。下一步将学习怎样用已有类型构造函数类型。",
      "The goal is still Type. The previous answer works, but try to find another one. You now have three propositions and two proofs.",
      "Follow q : Q and Q : Prop upwards. What do all three propositions belong to?",
      "Use exact with the name of a type containing those propositions. Capitalization matters.",
      "Prop : Type, so Prop is another answer. Next you will build function types from existing types."
    ]
  ]
},
FunctionWorld: {
  "zh": "函数",
  "en": "Function World",
  "intro": "给定类型 A 和 B，A → B 是从 A 到 B 的函数类型。引入规则告诉我们怎样定义函数：给定任意输入，构造相应的输出。消去规则告诉我们怎样使用函数：给它一个输入，得到一个输出。",
  "introEn": "A → B is the type of functions from A to B. The introduction rule defines a function by specifying an output for an arbitrary input. The elimination rule uses a function by applying it to an input.",
  "levels": [
    [
      "恒等函数",
      "要定义 A → A，需说明怎样把任意一个 A 的元素送回 A。恒等函数要求输出与输入相同。",
      "现在没有 A 的元素。把函数的输入引进来，目标会变成什么？",
      "用 intro 给输入取名，再用 exact 选择要返回的元素。",
      "恒等函数 id 也能写成 fun x ↦ x。箭头 ↦ 左边是输入名，右边是输出表达式。",
      "Define a function A → A that returns its input unchanged. This is the identity function.",
      "There is no element of A yet. What will the goal become once you introduce the input?",
      "Use intro to name the input, then choose the return value with exact.",
      "The identity function id can also be written fun x ↦ x. The input name precedes ↦ and the output expression follows it."
    ],
    [
      "使用函数",
      "给定 a : A 和 f : A → B，目标是 B。Lean 用空格表示函数作用，例如 k x 表示把 x 交给 k。",
      "哪个函数的输出类型是 B？它需要哪种输入？",
      "在 exact 菜单里悬停在函数名上或点右箭头，选择一个类型匹配的参数。",
      "f a 的类型是 B。把函数作用于输入，就是函数类型的消去规则。",
      "Given a : A and f : A → B, produce a B. Lean uses a space for application, so k x means applying k to x.",
      "Which function returns a B? What type of input does it need?",
      "In exact, hover over the function or tap its arrow and choose an argument of the required type.",
      "The term f a has type B. Applying a function is the elimination rule for function types."
    ],
    [
      "从输出倒推",
      "条件与上关相同。这次试用 apply，从目标所需的输出类型倒推还缺的输入。",
      "若把最后一步定为使用 f，剩下要给出什么？",
      "在 apply 中直接选函数名，先不展开参数。查看新目标，再用 exact 完成。",
      "apply f 把目标 B 换成 A。两关构造出的项都是 f a。",
      "The context is unchanged. Try apply to work backwards from the desired output to a missing input.",
      "If the final operation uses f, what do you still need to supply?",
      "Select the function name directly in apply, without expanding it. Read the new goal and finish with exact.",
      "The step apply f replaces B with A. Both approaches construct the same term f a."
    ],
    [
      "函数复合",
      "已知 f : A → B 与 g : B → C。要把 A 的输入送到 C，中间要经过哪个类型？",
      "从输入出发找第一步，再从目标反推最后一步。两步能否衔接？",
      "用 intro 引入输入。在 exact 中先展开最后使用的函数，再给它嵌入一个表达式。也可逐步用 apply。",
      "复合记作 g ∘ f。因为 (g ∘ f) x 等于 g (f x)，先作用的 f 写在右边。",
      "Given f : A → B and g : B → C, send an A to a C. Which type lies in between?",
      "Start at the input to find the first step and at the goal to find the last. Do the types meet?",
      "Introduce the input with intro. In exact, expand the outer function first and nest a term inside. Alternatively, work backwards with apply.",
      "The composite is g ∘ f. Since (g ∘ f) x is g (f x), the function used first appears on the right."
    ],
    [
      "常值函数",
      "已知 a : A。定义 B → A，使所有输入都得到同一个输出。",
      "上下文里哪个 A 的元素在引入输入之前就已经存在？",
      "用 intro 接收输入。选择输出时，想想是否需要用到刚取的名字。",
      "常值函数可写成 fun x ↦ a。由于输出与输入无关，也可写成 fun _ ↦ a。",
      "Given a : A, define B → A with the same output for every input.",
      "Which element of A was available even before introducing an input?",
      "Use intro to receive the input. Do you need its name when choosing the output?",
      "The constant function is fun x ↦ a. Since the output ignores the input, fun _ ↦ a works too."
    ],
    [
      "多元函数",
      "A → B → C 表示 A → (B → C)。给 f 第一个输入后，结果仍是函数。目标恰好是 B → C。",
      "先固定 a。还缺哪个类型的输入，才能得到一个 C 的元素？",
      "可直接用 exact 输入只带第一个参数的表达式。也可先 intro，再用 apply，按顺序处理两个子目标。",
      "f a 是 B → C 类型的函数，而 f a b 是 C 的元素。连续的 → 默认向右结合。",
      "A → B → C means A → (B → C). After receiving its first input, f still returns a function. Your goal is B → C.",
      "Fix a first. What input is still needed to get a C?",
      "In exact, enter a term with only the first argument. Alternatively, use intro and then apply, handling the two goals in order.",
      "The term f a is a function B → C, while f a b is an element of C. Arrows associate to the right."
    ],
    [
      "交换输入",
      "新函数接收一个二元函数，随后接收 B、A 两个输入。要按原函数要求的顺序把输入交给它。",
      "外层函数接收参数的顺序和原函数使用参数的顺序一样吗？",
      "用 intro 依次引入函数和两个元素。展开原函数时，根据参数类型选择元素。",
      "若原函数为 f，交换后得到的函数把 b、a 送到 f a b。这正是 Function.swap 的作用。",
      "Receive a binary function and then inputs of types B and A. Feed those inputs to the original function in the order it expects.",
      "Does the outer function receive the arguments in the order the original function uses them?",
      "Introduce the function and two elements with intro. Expand the original function and choose arguments by type.",
      "The swapped function sends b and a to f a b. This is what Function.swap does."
    ],
    [
      "把复合看成函数",
      "前面已有两个函数。这次函数本身也是输入，要定义一个接收两个函数并返回它们的复合的运算。",
      "引入前两个输入后，查看剩下的目标。它与先前的复合题有什么联系？",
      "按箭头顺序使用 intro。可以返回一个复合函数，也可以再引入一个 A 的元素并构造 C 的元素。",
      "Function.comp g f 和 g ∘ f 都表示复合。把第三个输入也写出来，就得到 fun g f a ↦ g (f a)。",
      "Previously you were given two functions. Now define an operation that accepts both functions as inputs and returns their composite.",
      "After introducing two inputs, compare the remaining goal with the earlier composition exercise.",
      "Use intro in arrow order. Either return a composite or introduce an A as well and construct a C.",
      "Function.comp g f and g ∘ f both denote composition. With the third input explicit, the formula is fun g f a ↦ g (f a)."
    ],
    [
      "求值",
      "在 A → (A → B) → B 中，第二个输入本身是函数。先固定 A 的元素，就能在这一点给任意 A → B 的函数求值。",
      "引入第一个输入后，剩下的目标需要你接收一个元素，还是一个函数？",
      "分别给输入点和函数取名。用 exact 组合它们，让函数名出现在参数之前。",
      "求值可写成 fun a f ↦ f a。若交换输入，就得到 fun f a ↦ f a。",
      "In A → (A → B) → B the second input is a function. Fixing an element of A lets you evaluate any function A → B at that point.",
      "After introducing the point, what kind of input does the remaining goal expect?",
      "Name the point and the function. Combine them in exact, writing the function before its argument.",
      "Evaluation is fun a f ↦ f a. Exchanging the inputs gives fun f a ↦ f a."
    ],
    [
      "挑战：层层求值",
      "V 和 F 是任意类型，无需线性代数。把 V → F 暂记作 X，先找出最外层箭头两侧的类型。",
      "引入最外层输入和一个 X 后，目标是 F。哪个已知函数可以返回 F？它缺的输入又是哪种函数？",
      "交替使用 intro 和 apply：目标是箭头时引入输入，目标为 F 时查看已有函数。最后用 exact 补齐参数。",
      "若前两个输入叫 μ、φ，结果是 μ (fun α ↦ α φ)。嵌套函数的每一层都可用普通的引入和求值规则处理。",
      "V and F are arbitrary types. No linear algebra is needed. Abbreviate V → F by X and locate the outermost arrow.",
      "After introducing the outer input and an X, the goal is F. Which function returns F, and what function does it need?",
      "Alternate intro and apply. Introduce inputs for arrow goals and look for a function when the goal is F. Finish with exact.",
      "With inputs μ and φ the result is μ (fun α ↦ α φ). Ordinary introduction and evaluation rules handle each layer."
    ]
  ]
},
ImplicationWorld: {
  "zh": "蕴含",
  "en": "Implication World",
  "intro": "P、Q 代表命题。P → Q 读作“若 P 则 Q”。它的证明是一个函数，把 P 的证明变成 Q 的证明。目标中出现箭头时可以引入假设；假设中出现箭头时可以使用它推出结论。",
  "introEn": "P and Q stand for propositions. Read P → Q as “if P then Q”. Its proof is a function taking a proof of P to a proof of Q. An arrow in the goal invites you to introduce an assumption. An arrow in the context lets you derive a conclusion.",
  "levels": [
    [
      "从假设出发",
      "回到命题。已知 P 是命题，p 是 P 的证明，目标是 P。",
      "哪个名字表示证明？",
      "用 exact 指出证明，或让 assumption 自动查找。",
      "exact p 明确记录了使用的假设。",
      "Back to propositions. P is a proposition and p proves it. Your goal is P.",
      "Which name denotes evidence?",
      "Choose a proof with exact or let assumption find one.",
      "The step exact p records which assumption you used."
    ],
    [
      "肯定前件",
      "已知 P 和 P → Q，要推出 Q。这条推理规则叫作肯定前件。先试倒推。",
      "哪条假设的结论与目标相同？",
      "用 apply 选那条蕴含，再检查新目标是否已有证明。",
      "apply h 把证明 Q 的任务化为证明 P。这与从输出倒推输入完全一致。",
      "Given P and P → Q, infer Q. This rule is called modus ponens. Try reasoning backwards.",
      "Which assumption concludes with the goal?",
      "Use apply on that implication. Look for a proof of the new goal.",
      "Applying h reduces Q to P, just as we worked backwards from an output to an input."
    ],
    [
      "正向使用蕴含",
      "同样的题目，试试从已有证明出发，直接构造 Q 的证明。",
      "把 h 看作函数。它能接收哪一个证明？",
      "在 exact 菜单里展开蕴含，选一个前件的证明作参数。",
      "h p 是 Q 的证明。正向构造和上关的倒推得到了同一个证明项。",
      "This time build evidence for Q directly from the given proofs.",
      "View h as a function. Which proof can it accept?",
      "In exact, expand the implication and supply evidence for its premise.",
      "The term h p proves Q. Forward and backward reasoning produced the same proof term."
    ],
    [
      "连接两个蕴含",
      "从 P 出发，沿两条蕴含到达 R。用 have 可以给中间结论的证明取名，供后续步骤引用。",
      "什么命题既是第一条蕴含的结论，又是第二条的前提？",
      "在 have 中给中间证明取名，选依据和参数。也可以从 R 开始反复用 apply。",
      "have q : Q := h1 p 记录了中间结果，随后可用 h2 q 证明 R。",
      "Follow two implications from P to R. Use have to name an intermediate proof so later steps can refer to it.",
      "Which proposition is both the first conclusion and the second premise?",
      "In have, name an intermediate proof and choose its rule and argument. Alternatively, work backwards with apply.",
      "The step have q : Q := h1 p records the intermediate result. Then h2 q proves R."
    ],
    [
      "证明蕴含",
      "这次箭头在目标里。证明 P → P，需要说明收到任意 P 的证明后，怎样交出一个 P 的证明。",
      "回想恒等函数怎样处理输入。",
      "用 intro 给假设取名，比较它的类型和新目标。",
      "证明 P → P 并不要求无条件地证明 P。引入的假设只在当前证明范围内有效。",
      "The arrow is now in the goal. To prove P → P, explain how to return a proof of P given any proof of P.",
      "Recall what the identity function does with its input.",
      "Name the assumption with intro and compare its type with the new goal.",
      "Proving P → P does not require proving P unconditionally. The introduced assumption is local to this proof."
    ],
    [
      "已有结论的蕴含",
      "已知 p : P，要证明 Q → P。引入 Q 后，一定要用到它吗？",
      "哪份证明在假设 Q 之前就已经有了？",
      "用 intro 接受前提，再从上下文中选出能直接完成目标的证明。",
      "fun _ ↦ p 忽略输入，是常值函数在逻辑中的例子。",
      "Given p : P, prove Q → P. Must you use the assumption Q once you introduce it?",
      "Which proof was available before assuming Q?",
      "Introduce the premise with intro, then choose a proof of the remaining goal.",
      "The proof fun _ ↦ p ignores its input. This is the logical analogue of a constant function."
    ],
    [
      "已知整个蕴含",
      "上下文中的 h 是一条蕴含的证明。先把完整目标和它的类型比较，再决定是否要拆开目标。",
      "有没有一条假设已经证明了整个目标？",
      "试用 exact 一步完成。再试着用 intro 拆开目标，看看怎样用 h。",
      "可以直接交出 h，也可写成 fun p ↦ h p。先看完整目标，常能省下步骤。",
      "The assumption h proves an implication. Compare its type with the entire goal before deciding whether to break the goal down.",
      "Does a single assumption prove the whole goal?",
      "Try exact alone. Then try introducing the premise and using h.",
      "You can supply h directly or write fun p ↦ h p. Looking at the entire goal can save steps."
    ],
    [
      "传递性",
      "箭头向右结合。P → Q → R 表示 P → (Q → R)，与 (P → Q) → R 不同。看清括号，再证明蕴含的传递性。",
      "最先引入的两个假设本身都是蕴含。第三个假设提供哪条蕴含需要的前提？",
      "可用 intro 逐个引入，或在代码中一次写多个名字。从最终目标 R 倒推。",
      "P → Q 和 Q → R 可以复合成 P → R。这里复合的函数传递的是证明。",
      "Arrows associate to the right. P → Q → R means P → (Q → R), distinct from (P → Q) → R. Check the parentheses and prove transitivity.",
      "The first two assumptions are implications. Which one takes the third assumption as its premise?",
      "Use intro repeatedly or give several names in one line of code. Work backwards from R.",
      "Composing P → Q with Q → R gives P → R. The functions being composed carry proofs."
    ],
    [
      "再看肯定前件",
      "这次肯定前件的两项条件都写在目标里。把它们变成局部假设，再推出结论。",
      "P → (P → Q) → Q 的第二个输入是什么类型？",
      "按顺序引入两个输入。检查哪一个可以用 apply，哪一个能直接交给 exact。",
      "把假设依次写到箭头左侧，就能把推理规则表述成一个命题。",
      "Both premises of modus ponens now appear in the goal. Turn them into local assumptions and derive the conclusion.",
      "What is the second input of P → (P → Q) → Q?",
      "Introduce both inputs in order. Which can you apply, and which can you supply directly?",
      "Putting the premises before arrows expresses a rule of inference as a proposition."
    ],
    [
      "挑战：从 P 到 Z",
      "十条蕴含的排列顺序打乱了。请找出一条从 P 到 Z 的推理路线。",
      "从 Z 倒着找：哪条蕴含以 Z 结尾？接下来把它的前提当作新目标。",
      "用 intro 引入各条件，名字可取首尾字母，如 sx 表示 S → X。然后逐步 apply，或用 have 记录正向结果。",
      "各条假设写下的先后顺序并不决定使用顺序。每一步要看前提和结论能否衔接。",
      "Ten implications appear out of order. Find a route from P to Z.",
      "Work backwards. Which implication ends in Z? Treat its premise as the next goal.",
      "Introduce the assumptions with descriptive names such as sx for S → X. Use apply repeatedly or record forward steps with have.",
      "The order of the assumptions need not match their order of use. What matters is how premises and conclusions fit together."
    ]
  ]
},
ProductWorld: {
  "zh": "积类型",
  "en": "Product World",
  "intro": "A × B 的元素是有序对。构造它，要同时给出一个 A 的元素和一个 B 的元素。使用它，可以取出第一或第二分量。接下来把配对与函数结合起来。",
  "introEn": "An element of A × B is an ordered pair. Construct one by supplying an A and a B. Use it by taking its first or second component. We will combine pairing with functions.",
  "levels": [
    [
      "配对",
      "已知 a : A 和 b : B，要构造一个 A × B 的元素。尖括号 ⟨x, y⟩ 表示有序对。",
      "顺序由目标中的两个类型决定。哪个分量应该在前？",
      "用 constructor 拆成两个目标，依次用 exact 提交相应元素。",
      "也可直接写 exact ⟨a, b⟩。两个子目标对应有序对的两个位置。",
      "Given a : A and b : B, build an A × B. Angle brackets ⟨x, y⟩ denote an ordered pair.",
      "The target types determine the order. Which component comes first?",
      "Use constructor to split the goal and then exact for each component.",
      "You can also write exact ⟨a, b⟩. The two goals correspond to the two positions."
    ],
    [
      "第一投影",
      "定义 A × B → A。把有序对当作一个输入，输出其中 A 类型的分量。",
      "若 p 是有序对，p.1 和 p.2 分别表示它的第一、第二分量。",
      "用 intro 给有序对取名，再在 exact 中引用所需分量。",
      "第一投影叫作 Prod.fst。它把 ⟨a, b⟩ 送到 a。",
      "Define A × B → A. Take one pair as input and return its A component.",
      "For a pair p, the expressions p.1 and p.2 denote its first and second components.",
      "Name the pair with intro and use exact to supply the appropriate projection.",
      "The first projection, Prod.fst, sends ⟨a, b⟩ to a."
    ],
    [
      "第二投影",
      "这次输入类型不变，输出类型变成 B。",
      "把 B 在 A × B 中的位置与上关比较。",
      "引入有序对，在名字后加点号和分量编号。",
      "第二投影 Prod.snd 把 ⟨a, b⟩ 送到 b。两个投影合起来可恢复原来的有序对。",
      "The input stays the same, but the output now has type B.",
      "Locate B in A × B. How does this differ from the previous goal?",
      "Introduce the pair. Append a dot and the component number to its name.",
      "The second projection Prod.snd sends ⟨a, b⟩ to b. Together the projections recover the pair."
    ],
    [
      "交换分量",
      "定义 A × B → B × A。现在输入和输出都是有序对。",
      "输出的第一个分量在输入中排第几？",
      "先 intro，再用 constructor 拆分输出，根据目标类型选择输入的投影。",
      "Prod.swap 把 ⟨a, b⟩ 变成 ⟨b, a⟩。想一想，仅给出 A → B，是否也总能反过来构造 B → A？",
      "Define A × B → B × A. Both input and output are pairs.",
      "Where does the first output component appear in the input?",
      "Use intro, then constructor for the output. Choose an input projection for each target type.",
      "Prod.swap turns ⟨a, b⟩ into ⟨b, a⟩. Can a function A → B always be reversed to give B → A?"
    ],
    [
      "重新结合",
      "(A × B) × C 与 A × (B × C) 的括号位置不同。目标是一对函数，分别完成两个方向的重新分组。",
      "先找最外面的 ×。每个函数都要保留三个元素的顺序，只改变配对方式。",
      "先用 constructor 分出两个函数。各自引入输入。若 p.1 仍是有序对，可继续取 p.1.1 或 p.1.2。",
      "⟨⟨a, b⟩, c⟩ 与 ⟨a, ⟨b, c⟩⟩ 可以互相转换。A × B × C 默认按右侧的方式分组。",
      "The grouping differs in (A × B) × C and A × (B × C). Produce a pair of functions, one for each direction of regrouping.",
      "Find the outermost ×. Keep the three elements in order and change only the grouping.",
      "Use constructor to separate the functions. Introduce each input. If p.1 is a pair, project again with p.1.1 or p.1.2.",
      "We can convert between ⟨⟨a, b⟩, c⟩ and ⟨a, ⟨b, c⟩⟩. The notation A × B × C groups to the right."
    ],
    [
      "柯里化",
      "原函数接收一个有序对。请把它改成先接收 A 的元素、再接收 B 的元素的函数。",
      "你有两个分开的输入，原函数期待几个参数？",
      "用 intro 依次引入函数和两个输入。用 apply 选原函数，再构造它需要的参数。",
      "Function.curry 把 f 变为 fun a b ↦ f ⟨a, b⟩，保留计算结果并改变输入方式。",
      "The original function accepts one pair. Make a function that receives an A first and a B second.",
      "You have two separate inputs. How many arguments does the original function expect?",
      "Introduce the function and both inputs. Use apply on the function and construct its argument.",
      "Function.curry turns f into fun a b ↦ f ⟨a, b⟩. It changes how inputs arrive while preserving the result."
    ],
    [
      "反柯里化",
      "把依次接收两个输入的函数改成接收一个有序对的函数。",
      "有序对中哪一项可作第一个参数？哪一项可作第二个？",
      "用 intro 引入函数和有序对。展开函数的两个参数，按类型填入投影。",
      "Function.uncurry 把 f 变为 fun p ↦ f p.1 p.2，恢复以有序对为参数的形式。",
      "Turn a function taking two successive inputs into one taking a single pair.",
      "Which component supplies the first argument? Which supplies the second?",
      "Introduce the function and pair. Expand the two argument slots and fill them with projections by type.",
      "Function.uncurry turns f into fun p ↦ f p.1 p.2, recovering the paired input form."
    ],
    [
      "分量函数",
      "f 的每个输出都是有序对。要把 f 拆成两个函数，它们接收相同类型的输入，分别返回不同的分量。",
      "f 是函数，f x 才是有序对。点号应该加在哪个表达式后面？",
      "引入 f 后用 constructor 分出两个函数。各自引入 x，把 f x 用括号括起来再取投影。",
      "两个分量函数是 fun x ↦ (f x).1 和 fun x ↦ (f x).2。",
      "Each output of f is a pair. Split f into two functions with the same input type, each returning one component.",
      "The function is f, while the pair is f x. Which expression should carry the projection?",
      "After introducing f, use constructor for the two functions. Introduce x in each branch and parenthesize f x before projecting.",
      "The component functions are fun x ↦ (f x).1 and fun x ↦ (f x).2."
    ],
    [
      "积的泛性质",
      "给定一对函数 X → A 和 X → B，构造一个函数 X → A × B。let 可以给局部定义取名。",
      "两个函数的定义域相同。对于任意 x : X，能得到哪两个结果？",
      "引入函数对和 x。若函数对叫 f，可写 let g := f.1。用 constructor 拆开输出，让两个分量函数分别作用于 x。",
      "从 X 到积的函数与一对从 X 出发的分量函数一一对应。这就是积的泛性质。",
      "Given a pair of functions X → A and X → B, build X → A × B. The tactic let names a local definition.",
      "The functions have the same domain. What two outputs can you obtain for any x : X?",
      "Introduce the pair and x. If the pair is f, try let g := f.1. Split the output with constructor and apply both functions to x.",
      "Maps from X to a product correspond one-to-one with pairs of component maps from X. This is the universal property of the product."
    ],
    [
      "挑战：五个输入，三个输出",
      "把四个函数组合起来，将五元组转换为三元组。先标出每个输出 X、Y、Z 依赖哪些输入。",
      "X 的构造需要 M，Z 的构造需要 N。哪个函数能同时提供 Y 和 N？",
      "引入四个函数和五元组 p。用 let 给投影取名，或写 let ⟨a, b, c, d, e⟩ := p。按目标括号分解输出。",
      "B 与 D 配对后可得到 M。把 E 交给第二个函数得到 Y 和 N。两个中间结果分别用于构造 X 和 Z。",
      "Combine four functions to turn a five-tuple into a triple. Identify the inputs needed for X, Y and Z.",
      "Constructing X requires M, and Z requires N. Which function produces both Y and N?",
      "Introduce the four functions and tuple p. Name projections with let or write let ⟨a, b, c, d, e⟩ := p. Split the output by its grouping.",
      "Pairing B and D inputs gives access to M. The second function converts the E input to Y and N. The intermediates M and N feed into X and Z respectively."
    ]
  ]
},
ConjunctionWorld: {
  "zh": "合取",
  "en": "Conjunction World",
  "intro": "P ∧ Q 读作“P 并且 Q”。要证明合取，要分别证明两项；已有合取的证明时，可以取出其中任意一项的证明。它与积类型有相似的引入和消去规则。",
  "introEn": "Read P ∧ Q as “P and Q”. To prove a conjunction, prove both parts. From a proof of the conjunction, extract either proof. These rules mirror the introduction and elimination rules for products.",
  "levels": [
    [
      "证明合取",
      "已知 p : P 和 q : Q，要同时证明 P 和 Q。",
      "想想怎样构造一个有序对。这里两个位置各需要什么证明？",
      "用 constructor 拆出两个目标，再按顺序提交证明。",
      "也可用 exact ⟨p, q⟩ 一次给出两份证明。",
      "Given p : P and q : Q, prove that P and Q both hold.",
      "Recall how to build a pair. What evidence is needed in each position?",
      "Use constructor to split the goal and supply the proofs in order.",
      "You can also give both proofs at once with exact ⟨p, q⟩."
    ],
    [
      "使用合取",
      "已有 h : P ∧ Q，目标也是 P ∧ Q。试着拆出两份证明再重新组合。",
      "h.1 证明左边的命题，h.2 证明右边的命题。",
      "拆分目标后，在 exact 中选择或输入对应的投影。再试试一步完成。",
      "可以分别使用 h.1 与 h.2，也可以直接使用完整的 h。",
      "You have h : P ∧ Q and want P ∧ Q. Try taking the proof apart and rebuilding it.",
      "The term h.1 proves the left side and h.2 proves the right.",
      "Split the goal and supply the corresponding projections in exact. Then try a one-step solution.",
      "You can use h.1 and h.2 separately or supply h intact."
    ],
    [
      "合取的交换律",
      "证明 P ∧ Q 能推出 Q ∧ P。注意目标的最外层是蕴含。",
      "假设前件成立后，目标的左项位于假设的哪一侧？",
      "用 intro 引入合取证明，再用 constructor 拆分结论，按目标顺序选取投影。",
      "交换两份证明即可改变合取的顺序。这一推理可以用 And.symm 表示。",
      "Prove that P ∧ Q implies Q ∧ P. The outermost connective is implication.",
      "After assuming the premise, which side of the assumption proves the left side of the goal?",
      "Introduce the conjunction, split the conclusion with constructor and select projections in target order.",
      "Swapping the proofs reverses the conjunction. This inference is available as And.symm."
    ],
    [
      "逻辑等价",
      "P ↔ Q 读作“P 当且仅当 Q”。要证明等价，必须证明两个方向的蕴含。本题将交换律写成等价式。",
      "交换 P 和 Q 的角色后，上关的推理还能用吗？",
      "用 constructor 拆开 ↔。分别检查两个方向能否使用同一条定理。",
      "两个方向都能用 And.symm。Lean 的 Iff 有正反两个方向，其逻辑内容与两条蕴含的合取相同。",
      "Read P ↔ Q as “P if and only if Q”. Prove both implications to express symmetry as an equivalence.",
      "Can you reuse the previous argument after exchanging P and Q?",
      "Use constructor on ↔. Check whether one theorem fits both directions.",
      "And.symm works both ways. Lean’s Iff has forward and backward directions, with the same logical content as a conjunction of two implications."
    ],
    [
      "合取的结合律",
      "证明 (P ∧ Q) ∧ R 与 P ∧ (Q ∧ R) 逻辑等价。",
      "分别画出两侧括号。每个命题需要经过几次投影才能取出？",
      "先拆 ↔，再引入各方向的假设。根据结论的括号分层使用 constructor。",
      "前一个分组里的 Q 可用 h.1.2 取出，后一个分组里可用 k.2.1 取出。嵌套尖括号也能完成重组。",
      "Prove that (P ∧ Q) ∧ R and P ∧ (Q ∧ R) are logically equivalent.",
      "Trace each grouping. How many projections reach each proposition?",
      "Split ↔, introduce each premise and use constructor according to the grouping of the conclusion.",
      "The proof of Q is h.1.2 in the first grouping and k.2.1 in the second. Nested angle brackets can also rebuild the proofs."
    ],
    [
      "依次引入前提",
      "已知 P ∧ Q → R，证明 P → Q → R。箭头向右结合；不能任意改变蕴含的括号。",
      "把 P、Q 的证明分开接收后，怎样满足 h 的输入要求？",
      "先引入两个假设，用 apply 选 h，再把所需的前提组合起来。",
      "这一方向叫作 And.curry。它把要求一份合取证明的规则改成依次接收两份证明的规则。",
      "Given P ∧ Q → R, prove P → Q → R. Arrows group to the right. Implication is not associative in general.",
      "Once you have separate proofs of P and Q, how can you meet the input requirement of h?",
      "Introduce both premises, apply h and then assemble its input.",
      "This direction is And.curry. It turns a rule taking one conjunction into a rule taking two successive proofs."
    ],
    [
      "合并前提",
      "现在已知 P → Q → R，要证明 P ∧ Q → R。",
      "引入合取假设以后，它的两个分量分别满足 h 的哪个前提？",
      "用 apply 选 h，再用投影依次解决两个子目标。",
      "And.uncurry 把两个前提合并起来。它对应积类型中的反柯里化。",
      "Now assume P → Q → R and prove P ∧ Q → R.",
      "After introducing the conjunction, which premise of h does each component supply?",
      "Apply h and solve the two goals in order with projections.",
      "And.uncurry combines the two premises. It corresponds to uncurrying for products."
    ],
    [
      "蕴含的柯里化",
      "把前两关的结论合起来，证明 (P ∧ Q → R) ↔ (P → Q → R)。",
      "对比两个方向的目标与前两条定理的完整类型。",
      "先拆开等价式，尝试在 exact 中直接使用已证定理。",
      "正向是 And.curry，反向是 And.uncurry。已经证明的结果可以直接复用。",
      "Combine the last two results to prove (P ∧ Q → R) ↔ (P → Q → R).",
      "Compare each direction with the complete types of the last two theorems.",
      "Split the equivalence and try supplying known theorems directly with exact.",
      "The forward direction is And.curry and the reverse is And.uncurry. Earlier results can be reused directly."
    ],
    [
      "合取的泛性质",
      "比较 (P → Q) ∧ (P → R) 与 P → Q ∧ R。证明这两种表达可以互相转换。",
      "正向让两个规则共用一份 P 的证明。反向先看规则的输出能取出哪些分量。",
      "拆开 ↔。正向先引入规则对和前提，反向引入规则后先拆分合取目标。",
      "要从 P 同时推出 Q 和 R，等价于分别给出从 P 推出它们的规则。",
      "Compare (P → Q) ∧ (P → R) with P → Q ∧ R. Convert each statement into the other.",
      "Going forwards, use the same proof of P twice. Going backwards, inspect the two components of the output.",
      "Split ↔. Forwards, introduce the rules and the premise. Backwards, introduce the rule and split the conjunction goal.",
      "Deriving Q and R together from P is equivalent to giving separate rules deriving each from P."
    ],
    [
      "挑战：组合多条推理",
      "目标是 Z。处理长公式时，可以把需要多次使用的中间证明单独命名。",
      "从能推出 Z 的规则入手。它需要证明一个蕴含。引入这个蕴含的前提后，P 和新假设能一起推出什么？",
      "用 have 记录 R 和 S ∧ T 的证明，再找出 V、W。构造合取时逐一核对顺序，最后从结果中取出需要的分量。",
      "关键是先证明 U → Y。利用 S 可以得到 V ∧ W，把它与 T 的证明重组后能推出 X ∧ Y，从中取出 Y。",
      "The final goal is Z. Give names to intermediate proofs you expect to reuse.",
      "Start with the rule yielding Z. It needs an implication. After introducing its premise, what can you derive from that assumption together with P?",
      "Use have to record R and S ∧ T, then find V and W. Check the order of the conjunction and project the component you need.",
      "The key is to prove U → Y. From S obtain V ∧ W. Regroup the evidence with T to derive X ∧ Y and extract Y."
    ]
  ]
},
CoproductWorld: {
  "zh": "余积类型",
  "en": "Coproduct World",
  "intro": "A ⊕ B 的元素由一个值和标明来源的标签组成。Sum.inl 表示来自左侧，Sum.inr 表示来自右侧。构造元素时选择一种来源，定义从余积出发的函数时要处理两种来源。",
  "introEn": "An element of A ⊕ B carries one value and a tag recording its origin. Sum.inl marks the left side and Sum.inr the right. Choose one side to construct an element. Handle both sides to define a function out of the coproduct.",
  "levels": [
    [
      "左侧嵌入",
      "已知 a : A，试着把它放到 A ⊕ B 中。余积的元素只携带一侧的值。",
      "A 在目标的哪一侧？还需要另一个类型的元素吗？",
      "用 left 选择左侧构造，再检查剩余目标的类型。",
      "Sum.inl : A → A ⊕ B 是左侧嵌入。Sum.inl a 保留了 a 和它的来源。",
      "Given a : A, place it in A ⊕ B. A coproduct element carries a value from just one side.",
      "Which side contains A? Do you also need an element of the other type?",
      "Use left to select the left constructor and inspect the remaining goal.",
      "Sum.inl : A → A ⊕ B is the left inclusion. Sum.inl a retains both a and its origin."
    ],
    [
      "右侧嵌入",
      "现在已知 b : B，目标仍是 A ⊕ B。试试另一条构造规则。",
      "比较 b 的类型与 ⊕ 两边的类型。",
      "用 right 或 apply Sum.inr 选右侧构造，再提供对应的值。",
      "Sum.inr b 来自右侧。即使 A 和 B 相同，左、右标签也能区分两种来源。",
      "Now b : B is given and the goal is still A ⊕ B. Try the other construction rule.",
      "Compare the type of b with the two sides of ⊕.",
      "Use right or apply Sum.inr for the right constructor and supply its input.",
      "Sum.inr b comes from the right. Even if A and B coincide, the tags distinguish the two origins."
    ],
    [
      "限制到两侧",
      "给定从 A ⊕ B 到 C 的函数，把它拆成分别从 A 和 B 到 C 的两个函数。",
      "只拿到一个 A 或 B 的元素时，怎样让它成为原函数的合法输入？",
      "引入原函数后拆分目标。各分支引入输入，给它添加相应标签，再传给原函数。",
      "两个限制函数分别是 f ∘ Sum.inl 与 f ∘ Sum.inr。",
      "Given a function from A ⊕ B to C, split it into functions from A and B to C.",
      "How can an A or a B become a valid input to the original function?",
      "Introduce the function and split the goal. In each branch, introduce the input and tag it before applying the function.",
      "The two restrictions are f ∘ Sum.inl and f ∘ Sum.inr."
    ],
    [
      "余积的泛性质",
      "现在给出 g : A → C 和 h : B → C，要定义 A ⊕ B → C。根据输入的标签决定调用哪个函数。",
      "要覆盖所有输入，必须考虑几种情形？每个分支都需要输出什么类型？",
      "引入 x 后用 cases x 分类，或用 rcases x with a | b 给两侧元素分别命名。按每个分支的上下文选函数。",
      "两个分支的目标都是 C，但可用输入不同。从余积出发的函数由它在两侧的取值唯一确定。",
      "Given g : A → C and h : B → C, define A ⊕ B → C. Let the input tag determine which function to call.",
      "How many cases cover all inputs? What output type is required in each?",
      "Introduce x and use cases x, or use rcases x with a | b to name the values. Choose a function for each local context.",
      "Both branches require C but receive different inputs. A function out of the coproduct is uniquely determined by its two restrictions."
    ],
    [
      "交换标签",
      "定义 A ⊕ B → B ⊕ A，保留元素本身，改变它在输出中的来源标签。",
      "在输入中来自左侧的 A，在输出中位于哪一侧？",
      "用 rcases 分出两种输入，在每个分支用 left 或 right 选择输出标签。",
      "先分类，再把每个值放到对侧。重复同样的交换，就能恢复原来的标签。",
      "Define A ⊕ B → B ⊕ A. Keep the value and change its tag.",
      "An A enters from the left. Which side contains A in the output?",
      "Use rcases on the input, then choose left or right in each branch for the output.",
      "Split into cases and place each value on the opposite side. Swapping again restores its original tag."
    ],
    [
      "重新组合标签",
      "构造 (A ⊕ B) ⊕ C 与 A ⊕ (B ⊕ C) 之间两个方向的函数。每个方向都有三种来源。",
      "追踪 B 的位置。在两种分组下，分别需要经过哪两个标签才能到达它？",
      "先用 constructor 拆出两个方向。rcases 的模式可写成 (a | b) | c 或 a | (b | c)。按输出的括号从外向内选标签。",
      "B 的路径由左再右变成右再左。重组只改变标签的嵌套方式，保留原值。",
      "Build maps both ways between (A ⊕ B) ⊕ C and A ⊕ (B ⊕ C). Each direction has three possible origins.",
      "Track B. Which two tags lead to it in each grouping?",
      "Split the directions with constructor. Use rcases patterns (a | b) | c or a | (b | c). Choose output tags from the outside in.",
      "The path to B changes from left then right to right then left. Regrouping changes nested tags while preserving the value."
    ],
    [
      "积对余积的分配律",
      "在 A × (B ⊕ C) 中，A 的元素始终存在。把它与 B 或 C 的元素配对，就能得到两种有标签的有序对。还要构造反方向。",
      "正向需要分类的是哪个分量？反向的标签在有序对里面还是外面？",
      "先拆两个方向。正向对输入的第二分量用 rcases，反向对整个输入用 rcases。每个分支都要保留 A 的元素。",
      "模式 ⟨a, b | c⟩ 与 ⟨a, b⟩ | ⟨a, c⟩ 都能分出相同的两类数据。这就是分配律的构造含义。",
      "In A × (B ⊕ C), the A value is always present. Pair it with either a B or a C to obtain a tagged pair. Construct the reverse map too.",
      "Which component needs a case split forwards? Going backwards, is the tag inside or outside the pair?",
      "Split the two directions. Use rcases on the second component forwards and on the whole input backwards. Keep the A value in every case.",
      "The patterns ⟨a, b | c⟩ and ⟨a, b⟩ | ⟨a, c⟩ expose the same two kinds of data. This gives a constructive account of distributivity."
    ],
    [
      "挑战：四个分量函数",
      "把 A ⊕ B → C × D 的函数拆成四个分量函数，再从四个函数重建一个函数。",
      "输入有两种来源，每种输出有两个分量。列出四种组合，对照目标中的排列顺序。",
      "先拆两个方向。正向给输入加标签，求值后取投影。反向用 rcases 拆出四个函数，再按输入标签分类，分别配对。",
      "来自 A 的值交给第一个和第三个函数，来自 B 的值交给第二个和第四个函数。余积决定怎样分类，积决定怎样组合输出。",
      "Split a function A ⊕ B → C × D into four component functions and reconstruct a function from those four.",
      "There are two input origins and two output positions. List the four combinations in the order the goal specifies.",
      "Separate the directions. Forwards, tag the input, evaluate and project. Backwards, unpack the four functions with rcases, split by input tag and pair the results.",
      "An A goes to the first and third functions, a B to the second and fourth. The coproduct determines the cases and the product determines how to assemble the outputs."
    ]
  ]
}
};

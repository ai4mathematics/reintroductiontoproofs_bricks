export default {
TypeWorld: {
  "zh": "类型",
  "en": "Type World",
  "intro": "Lean 用项（term）表示对象、函数和证明。类型判断 a : A 读作“项 a 的类型是 A”。例如 0 : Nat。在局部上下文 Γ 中，完整的类型判断写作 Γ ⊢ a : A。目标 Γ ⊢ A 要你构造这里缺少的项。",
  "introEn": "A Lean term can be an object, a function or a proof. The typing judgment a : A says that a has type A, as in 0 : Nat. In a local context Γ the full judgment is Γ ⊢ a : A. A goal Γ ⊢ A asks you to construct the missing term.",
  "levels": [
    [
      "元素",
      "在证明状态中，局部上下文列出变量和假设。A : Type 声明一个类型，a : A 声明这个类型的一个元素。⊢ A 要求一个类型为 A 的项。",
      "看 a : A。冒号左边是元素的名字，右边是它的类型。这个类型与目标相同吗？",
      "点 assumption 积木，让 Lean 在上下文里自动寻找类型与目标匹配的项。加入证明后查看检查结果。",
      "Lean 找到了 a，因为 a : A 与目标 A 匹配。像 assumption 这样指导 Lean 处理目标的命令叫作策略。",
      "The local context in the proof state lists variables and hypotheses. A : Type declares a type. The variable a : A is an element of that type. The goal ⊢ A asks for a term of type A.",
      "Read a : A. The name is on the left of the colon and its type is on the right. Does the type match the goal?",
      "Click the assumption brick to ask Lean to find a matching term in the context. Check the result after adding the step.",
      "Lean found a because its type A matches the goal. A command like assumption that guides Lean through a goal is called a tactic."
    ],
    [
      "证明",
      "P : Prop 表示 P 是一个命题。p : P 表示 p 是它的一个证明。目标 ⊢ P 要求证明 P。",
      "哪一行只说 P 是命题，哪一行说明 P 成立？",
      "再次使用 assumption，观察 Lean 能否用已有假设完成目标。",
      "P 是命题，p 是证明项。Lean 将同一命题的任意两份证明视为定义相等，这叫证明无关性。一般数据类型的两个元素则可能不同。",
      "P : Prop says P is a proposition. The term p : P is a proof of it. The goal ⊢ P asks you to prove P.",
      "Which line says only that P is a proposition? Which line tells you it holds?",
      "Try assumption again. Can Lean close the goal using an existing assumption?",
      "P is a proposition and p is a proof term. Lean regards any two proofs of the same proposition as definitionally equal. This is proof irrelevance. Two elements of a data type can be different."
    ],
    [
      "指定元素",
      "y z : B 同时声明两个项。exact 是策略（tactic），它接受一个项作为参数。Lean 会检查该项的类型能否与当前目标匹配。",
      "把 y z : B 拆成两条声明，再和 x : A 一起比较。哪些名字的类型与目标相同？",
      "打开 exact 的下拉菜单。先猜一猜选 x 时 Lean 会报告哪两种类型，再试试你的猜想。",
      "y 和 z 都能完成目标。若选 x，Lean 只知道它的类型是 A，无法把它当成 B 的元素。",
      "The declaration y z : B introduces two terms. The tactic exact takes a term as its argument. Lean checks whether its type matches the current goal.",
      "Read y z : B as two statements and compare them with x : A. Which names have the type the goal asks for?",
      "Open the exact dropdown. Predict which two types Lean will mention if you choose x, then test your prediction.",
      "Both y and z work. For x, Lean only knows its type is A and cannot use it as an element of B."
    ],
    [
      "单位类型",
      "上下文为空，也可以使用 Lean 已定义的对象。单位类型 Unit 只有一个元素，写作 ()，也可写作 ⟨⟩。",
      "这里没有局部假设可以匹配。目标要求的是类型的名字，还是该类型的一个元素？",
      "在 exact 菜单中寻找空圆括号。如果想试尖括号，可以选择手动输入。",
      "在目标 Unit 下，() 和 ⟨⟩ 表示同一个元素。",
      "Even an empty context allows objects already defined in Lean. The unit type Unit has one element, written () or ⟨⟩.",
      "There are no local assumptions to match. Does the goal ask for a type’s name or an element of that type?",
      "Look for empty parentheses in the exact menu. To try angle brackets instead, use the manual input option.",
      "With Unit as the goal, () and ⟨⟩ denote the same element."
    ],
    [
      "命题的类型",
      "目标是 Prop，要给出一个命题。P 和 Q 都是命题，但我们只知道 P 成立。另一个例子是命题 True，它有证明 ⟨⟩。",
      "比较 P、Q 和 p 各自的类型。给出命题本身，需要先证明它吗？",
      "在 exact 中选择类型为 Prop 的项。试试换一个同类型的项。",
      "P 和 Q 都可以，因为目标是 Prop。若目标改成 P，就要提供 p 这样的证明。",
      "The goal is Prop, so supply a proposition. P and Q are propositions, but only P is assumed true. Another example is True, with proof ⟨⟩.",
      "Compare the types of P, Q and p. Must you prove a proposition before you can name it?",
      "Choose a term of type Prop in exact. Try a different term of that type.",
      "Both P and Q work because the goal is Prop. If the goal changed to P, you would need a proof such as p."
    ],
    [
      "类型的层级",
      "Lean 把类型分层以避免自指悖论。Type 是 Type 0 的简写，而 Type 自身属于 Type 1。现在要给出一个属于 Type 的类型。",
      "回忆单位类型及其唯一元素。哪一个本身是类型？",
      "在 exact 中给出一个小类型的名字。若尝试 Type，看看报错中的层级相差多少。",
      "第 4 关目标是 Unit，给出 () : Unit。这次目标是 Type，给出 Unit : Type。",
      "Lean uses a hierarchy of universes to avoid paradoxes of self-reference. Type abbreviates Type 0, and Type itself belongs to Type 1. Supply a type in Type.",
      "Recall the unit type and its only element. Which of them is itself a type?",
      "Use exact with the name of a small type. If you try Type, compare the universe levels in the error.",
      "Level 4 asked for Unit and accepted () : Unit. This goal asks for Type and accepts Unit : Type."
    ],
    [
      "挑战：另一个小类型",
      "目标仍是 Type。你可以手动输入上关的答案，也可以挑战自己，从菜单中找一个不同的例子。上下文有三个命题和两个证明。",
      "沿着 q : Q、Q : Prop 往上读。所有这些命题共同属于什么？",
      "用 exact 尝试一个能容纳这些命题的类型名，留意字母的大小写。",
      "沿着 q : Q、Q : Prop、Prop : Type 就能看清三层区别。下一步将用已有类型构造函数类型。",
      "The goal is still Type. You can enter the previous answer manually, or challenge yourself to find a different example in the menu. The context contains three propositions and two proofs.",
      "Follow q : Q and Q : Prop upwards. What do all three propositions belong to?",
      "Use exact with the name of a type containing those propositions. Capitalization matters.",
      "Trace q : Q, Q : Prop and Prop : Type to see the three distinct roles. Next you will build function types from existing types."
    ]
  ]
},
FunctionWorld: {
  "zh": "函数",
  "en": "Function World",
  "intro": "A → B 是函数类型。引入规则说明怎样构造函数：在任意输入 x : A 的局部上下文中构造 t : B，再形成 λ 抽象 fun x ↦ t。消去规则说明怎样使用函数：给定 f : A → B 和 a : A，函数应用 f a 的类型是 B。",
  "introEn": "A → B is a function type. Its introduction rule constructs a function by lambda abstraction. Given an arbitrary x : A, build t : B and form fun x ↦ t. The elimination rule is function application. Given f : A → B and a : A, the term f a has type B.",
  "levels": [
    [
      "恒等函数",
      "A → A 表示输入和输出类型都是 A 的函数。恒等函数要求原样返回输入。用 intro 给一个任意输入取名，目标就变成给出输出。",
      "现在还没给你任何 A 类型的元素。引入输入后，上下文会多出什么？",
      "用 intro 给输入取名，再用 exact 选择要返回的元素。",
      "这个证明构造的函数是 fun x ↦ x，也叫恒等函数 id。λ 抽象中，↦ 左边绑定变量，右边是函数体。",
      "A → A is the type of functions with both input and output in A. The identity function returns its input unchanged. Use intro to name an arbitrary input. The new goal asks for the output.",
      "No element of A has been supplied yet. What will appear in the context after you introduce the input?",
      "Use intro to name the input, then choose the return value with exact.",
      "This constructs the identity function id, written fun x ↦ x. In a lambda abstraction the variable before ↦ is bound in the body after it."
    ],
    [
      "函数应用",
      "给定 a : A 和 f : A → B，目标是 B。Lean 用空格表示函数应用。比如 k x 中，k 是函数，x 是实参，k x 是函数应用得到的项。",
      "哪个函数的输出类型是 B？它需要哪种输入？",
      "在 exact 菜单里，直接点名称只会选中函数。要给它输入，悬停在函数名上或点右箭头，选择参数后再点积木。",
      "f a 的类型是 B。把函数作用于输入，就是函数类型的消去规则。",
      "Given a : A and f : A → B, the goal is B. Lean uses a space for function application. In k x, k is a function, x is its argument, and k x is the resulting term.",
      "Which function returns a B? What type of input does it need?",
      "In exact, clicking the name selects just the function. To give it an input, hover over the name or tap its arrow, select an argument, then click the brick.",
      "The term f a has type B. Applying a function is the elimination rule for function types."
    ],
    [
      "用 apply 倒推",
      "f a 是函数应用，apply f 是策略。apply 把函数的结果类型与当前目标匹配，为还需提供的参数产生子目标。本关能从 B 倒推到什么类型？",
      "若把最后一步定为使用 f，剩下要给出什么？",
      "在 apply 中直接选函数名，先不展开参数。查看新目标，再用 exact 完成。",
      "apply f 把目标 B 换成 A。两关构造出的项都是 f a。",
      "The term f a is a function application. The tactic apply f matches the result type of f with the current goal and generates subgoals for arguments still needed. What input type would produce B here?",
      "If the final operation uses f, what do you still need to supply?",
      "Select the function name directly in apply, without expanding it. Read the new goal and finish with exact.",
      "The step apply f replaces B with A. Both approaches construct the same term f a."
    ],
    [
      "函数复合",
      "已知 f : A → B 与 g : B → C。要把 A 的输入送到 C，中间要经过哪个类型？",
      "从输入出发找第一步，再从目标反推最后一步。两步能否衔接？",
      "用 intro 引入输入。在 exact 中先展开最后使用的函数，再给它嵌入一个表达式。也可逐步用 apply。",
      "复合记作 g ∘ f。因为 (g ∘ f) x 就是 g (f x)，先作用的 f 写在右边。在代码模式也可直接写 exact g ∘ f。",
      "Given f : A → B and g : B → C, send an A to a C. Which type lies in between?",
      "Start at the input to find the first step and at the goal to find the last. Do the types meet?",
      "Introduce the input with intro. In exact, expand the outer function first and nest a term inside. Alternatively, work backwards with apply.",
      "The composite is g ∘ f. Since (g ∘ f) x is g (f x), the function used first appears on the right. In code mode you can also write exact g ∘ f directly."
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
      "多参数函数与部分应用",
      "A → B → C 表示 A → (B → C)。先给 f 一个 A 类型的输入，得到的仍是函数。对比 (A → B) → C，后者的第一个输入就是函数。",
      "先固定 a。还缺哪个类型的输入，才能得到一个 C 的元素？",
      "先用 intro 引入 B 的元素，再用 apply 直接选择 f。现在有两个子目标。先给 A 的元素，Lean 就会移到第二个目标，再给 B 的元素。另一条路是从开头在 exact 中展开 f，填入 a 后选「使用当前项」。",
      "f a : B → C 称为部分应用。箭头向右结合，A → B → C 表示 A → (B → C)。函数应用向左结合，f a b 表示 (f a) b。",
      "A → B → C means A → (B → C). Give f an input of type A and you get a function back. Compare (A → B) → C, whose first input is itself a function.",
      "Fix a first. What input is still needed to get a C?",
      "Introduce an element of B with intro, then select f directly in apply. Supply an A first. Lean then moves to the second goal, where you supply a B. Alternatively, start by expanding f under exact. Choose a, then “Use f a as is”.",
      "The term f a : B → C is a partial application. Arrows associate to the right, so A → B → C means A → (B → C). Application associates to the left, so f a b means (f a) b."
    ],
    [
      "交换输入",
      "新函数接收一个二元函数，随后接收 B、A 两个输入。要按原函数要求的顺序把输入交给它。",
      "外层函数接收参数的顺序和原函数使用参数的顺序一样吗？",
      "按目标顺序用 intro 引入 f、b、a。接着在 exact 中展开原函数，按参数类型选择输入。",
      "新函数接收 b、a，计算时却要把 a、b 依次交给 f。写成公式就是 fun f b a ↦ f a b。",
      "Receive a binary function and then inputs of types B and A. Feed those inputs to the original function in the order it expects.",
      "Does the outer function receive the arguments in the order the original function uses them?",
      "Use intro to name the inputs f, b and a in goal order. In exact expand the original function and pick arguments by their types.",
      "The new function receives b and a but passes a and then b to f. Its formula is fun f b a ↦ f a b."
    ],
    [
      "把复合看成函数",
      "前面已有两个函数。这次函数本身也是输入，要定义一个接收两个函数并返回它们的复合的运算。",
      "引入前两个输入后，查看剩下的目标。它与先前的复合题有什么联系？",
      "用 intro 按顺序引入两个函数和一个 A 的元素。再用 exact 展开最外层函数，为它的输入嵌入另一个函数。",
      "Function.comp g f 和 g ∘ f 都表示复合。把第三个输入也写出来，就得到 fun g f a ↦ g (f a)。",
      "Previously you were given two functions. Now define an operation that accepts both functions as inputs and returns their composite.",
      "After introducing two inputs, compare the remaining goal with the earlier composition exercise.",
      "Use intro to bring in the two functions and then an element of A. In exact, expand the outer function and nest the other application inside its input.",
      "Function.comp g f and g ∘ f both denote composition. With the third input explicit, the formula is fun g f a ↦ g (f a)."
    ],
    [
      "求值与高阶函数",
      "在 A → (A → B) → B 中，第二个输入本身是函数。先固定 A 的元素，就能在这一点给任意 A → B 的函数求值。",
      "引入第一个输入后，剩下的目标需要你接收一个元素，还是一个函数？",
      "分别给输入点和函数取名。用 exact 组合它们，让函数名出现在参数之前。",
      "把函数当作输入或返回函数的函数，叫作高阶函数。这里在固定的 a 处对不同的函数求值。",
      "In A → (A → B) → B the second input is a function. Fixing an element of A lets you evaluate any function A → B at that point.",
      "After introducing the point, what kind of input does the remaining goal expect?",
      "Name the point and the function. Combine them in exact, writing the function before its argument.",
      "A higher-order function accepts a function as an argument or returns a function. Here we evaluate different functions at a fixed a."
    ],
    [
      "挑战：层层求值",
      "V 和 F 是任意类型，无需线性代数。把 V → F 暂记作 X，先找出最外层箭头两侧的类型。",
      "引入最外层输入和一个 X 后，目标是 F。哪个函数需要的输入本身又是一个函数？另一个已知函数又需要什么？",
      "用 intro 引入 μ 和 φ。对 μ 用 apply 后读新目标中的括号，再用 intro 引入 α。看看哪个已有输入符合 α 的要求。",
      "若前两个输入叫 μ、φ，结果是 μ (fun α ↦ α φ)。嵌套函数的每一层都可用普通的引入和求值规则处理。",
      "V and F are arbitrary types. No linear algebra is needed. Abbreviate V → F by X and locate the outermost arrow.",
      "After introducing the outer input and an X, the goal is F. Which function expects another function as input? What would the other available function require?",
      "Use intro to introduce μ and φ. After applying μ with apply, read the parentheses in the new goal. Introduce α with intro and look for a suitable input to α.",
      "With inputs μ and φ the result is μ (fun α ↦ α φ). Ordinary introduction and evaluation rules handle each layer."
    ]
  ]
},
ImplicationWorld: {
  "zh": "蕴含",
  "en": "Implication World",
  "intro": "命题逻辑研究怎样用逻辑联结词构造、证明和使用复合命题。P → Q 是蕴含，P 为前件，Q 为后件。按照 Curry–Howard 对应，命题是类型，证明是项。蕴含的证明就是把 P 的证明映到 Q 的证明的函数。",
  "introEn": "Propositional logic studies how connectives form compound propositions and how we prove and use them. In P → Q, P is the antecedent and Q the consequent. Under the Curry–Howard correspondence, propositions are types and proofs are terms. A proof of P → Q maps proofs of P to proofs of Q.",
  "levels": [
    [
      "从假设出发",
      "回到命题。已知 P 是命题，p 是 P 的证明，目标是 P。",
      "哪个名字表示证明？",
      "用 exact 指出证明，或让 assumption 自动查找。",
      "写 exact p 能指出用了哪个假设。如果只知道 P 是命题，还不足以证明它。",
      "Back to propositions. P is a proposition and p proves it. Your goal is P.",
      "Which name denotes evidence?",
      "Choose a proof with exact or let assumption find one.",
      "Writing exact p identifies the assumption you used. Knowing only that P is a proposition would not prove it."
    ],
    [
      "蕴含消去与肯定前件式",
      "已知 p : P 和 h : P → Q，由此得到 h p : Q。这是蕴含消去，也叫肯定前件式（modus ponens）。试用 apply 从 Q 倒推。",
      "哪条假设的结论与目标相同？",
      "用 apply 选那条蕴含，再检查新目标是否已有证明。",
      "apply h 把证明 Q 的任务化为证明 P。这与从输出倒推输入完全一致。",
      "From p : P and h : P → Q we obtain h p : Q. This is implication elimination, also called modus ponens. Use apply to reason backwards from Q.",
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
      "The term h p proves Q. Forward and backward reasoning produce the same proof term."
    ],
    [
      "连接两个蕴含",
      "从 P 出发，沿两条蕴含到达 R。用 have 可以给中间结论的证明取名，供后续步骤引用。",
      "什么命题既是第一条蕴含的结论，又是第二条的前提？",
      "在 have 中给新证明取名，例如 q。用空位的下拉菜单选择一条蕴含，在新出现的参数槽里选前提的证明。点 have 加入后，再用 q。也可从 R 连续用 apply 倒推。",
      "have q : Q := h1 p 表示把 h1 p 得到的证明命名为 q，冒号后是它的类型。随后可用 h2 q 证明 R。",
      "Follow two implications from P to R. Use have to name an intermediate proof so later steps can refer to it.",
      "Which proposition is both the first conclusion and the second premise?",
      "In have, enter a fresh name such as q. Choose an implication in the dropdown on the empty slot. Fill its new argument slot with evidence for the premise. Click have to add the fact, then use it. Alternatively, work backwards from R with apply.",
      "In have q : Q := h1 p, q names the proof h1 p and the colon introduces its type. You can now use h2 q to prove R."
    ],
    [
      "蕴含引入",
      "蕴含引入规则允许你临时假设 P，再证明结论。在目标 P → P 中，intro 把前件 P 的证明加入局部上下文，留下后件 P。",
      "回想恒等函数怎样处理输入。",
      "用 intro 给假设取名，比较它的类型和新目标。",
      "把局部假设 p 绑定在 fun p ↦ p 中，就解除了对这个临时假设的依赖。证明 P → P 不需要事先知道 P 成立。",
      "Implication introduction lets you assume the antecedent temporarily and then prove the consequent. For P → P, intro adds a proof of P to the local context and leaves P as the goal.",
      "Recall what the identity function does with its input.",
      "Name the assumption with intro and compare its type with the new goal.",
      "Binding the local hypothesis p in fun p ↦ p discharges that assumption. A proof of P → P does not require a proof of P in advance."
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
      "试用 exact 直接选择完整的蕴含，不展开参数。若改走分步路线，用 intro 引入前件，再看怎样用 h。",
      "可以直接交出 h，也可写成 fun p ↦ h p。先看完整目标，常能省下步骤。",
      "The assumption h proves an implication. Compare its type with the entire goal before deciding whether to break the goal down.",
      "Does a single assumption prove the whole goal?",
      "In exact, select the whole implication without expanding its arguments. For a stepwise route, introduce the premise with intro and then use h.",
      "You can supply h directly or write fun p ↦ h p. Looking at the entire goal can save steps."
    ],
    [
      "传递性",
      "箭头向右结合。P → Q → R 表示 P → (Q → R)，与 (P → Q) → R 不同。看清括号，再证明蕴含的传递性。",
      "最外层箭头左边是一整条蕴含。引入两条蕴含再假设 P 后，怎样把这三项接起来？",
      "可用 intro 逐个引入，或在代码中一次写多个名字。从最终目标 R 倒推。",
      "P → Q 和 Q → R 可以复合成 P → R。这里复合的函数传递的是证明。",
      "Arrows associate to the right. P → Q → R means P → (Q → R), distinct from (P → Q) → R. Check the parentheses and prove transitivity.",
      "An entire implication comes before the outermost arrow. After introducing two implications and assuming P, how can you connect the three pieces?",
      "Use intro repeatedly or give several names in one line of code. Work backwards from R.",
      "Composing P → Q with Q → R gives P → R. The functions being composed carry proofs."
    ],
    [
      "再看肯定前件",
      "这次肯定前件的两项条件都写在目标里。把它们变成局部假设，再推出结论。",
      "P → (P → Q) → Q 的第二个输入是什么类型？",
      "用 intro 依次引入两项。看哪条蕴含能用 apply 选取，再用 exact 给出所需的证据。",
      "把假设依次写到箭头左侧，就能把推理规则表述成一个命题。",
      "Both premises of modus ponens now appear in the goal. Turn them into local assumptions and derive the conclusion.",
      "What is the second input of P → (P → Q) → Q?",
      "Use intro twice. Find the implication to use with apply, then supply the required evidence with exact.",
      "Putting the premises before arrows expresses a rule of inference as a proposition."
    ],
    [
      "挑战：从 P 到 Z",
      "十条蕴含的排列顺序打乱了。请找出一条从 P 到 Z 的推理路线。",
      "从 Z 倒着找。哪条蕴含以 Z 结尾？接下来把它的前提当作新目标。",
      "用 intro 引入十条规则和最后的 P。可用首尾字母命名，例如 sx 表示 S → X。用 apply 逐步倒推，或用 have 记录正向结果。",
      "各条假设写下的先后顺序并不决定使用顺序。每一步要看前提和结论能否衔接。",
      "Ten implications appear out of order. Find a route from P to Z.",
      "Work backwards. Which implication ends in Z? Treat its premise as the next goal.",
      "Use intro for the ten rules and the final P. Name rules by their endpoints, such as sx for S → X. Work backwards with apply or record forward steps with have.",
      "The order of the assumptions need not match their order of use. What matters is how premises and conclusions fit together."
    ]
  ]
},
ProductWorld: {
  "zh": "积类型",
  "en": "Product World",
  "intro": "积类型 A × B 在 Lean 中写作 Prod A B。引入规则是配对：给定 a : A 和 b : B，构造 Prod.mk a b，也可写 ⟨a, b⟩。消去规则是投影：从 p : A × B 取出 p.1 : A 或 p.2 : B。",
  "introEn": "The product type A × B is Prod A B. Its introduction rule is pairing. Given a : A and b : B, form Prod.mk a b, also written ⟨a, b⟩. Its elimination rules are projections. From p : A × B take p.1 : A or p.2 : B.",
  "levels": [
    [
      "配对",
      "积类型 A × B 的元素是有序对 ⟨x, y⟩，其中 x : A，y : B。给定 a 和 b，试用 constructor 把这项构造任务拆成两项。",
      "顺序由目标中的两个类型决定。哪个分量应该在前？",
      "点 constructor 后，先用 exact 提交当前目标需要的元素。第一个目标完成后，Lean 会自动转到第二个。",
      "两个子目标对应有序对的两个位置。在代码模式也可直接写 exact ⟨a, b⟩。",
      "An element of the product type A × B is an ordered pair ⟨x, y⟩ with x : A and y : B. Given a and b, try constructor to split this task in two.",
      "The target types determine the order. Which component comes first?",
      "After clicking constructor, use exact to supply the element for the active goal. Lean moves to the second goal when you finish the first.",
      "The two goals correspond to the two positions in the pair. In code mode you can also write exact ⟨a, b⟩ directly."
    ],
    [
      "第一投影",
      "从有序对中取出一个分量叫作投影。定义 A × B → A，接收一个有序对，返回其中类型为 A 的分量。",
      "若 p 是有序对，p.1 和 p.2 分别表示它的第一、第二分量。",
      "用 intro 给有序对取名，再在 exact 中引用所需分量。",
      "第一投影 Prod.fst 把 ⟨a, b⟩ 送到 a。对有序对 p，p.fst 和 p.1 含义相同。",
      "Taking a component of a pair is called projection. Define A × B → A by receiving one pair and returning its A component.",
      "For a pair p, the expressions p.1 and p.2 denote its first and second components.",
      "Name the pair with intro and use exact to supply the appropriate projection.",
      "The first projection Prod.fst sends ⟨a, b⟩ to a. For a pair p, p.fst and p.1 mean the same thing."
    ],
    [
      "第二投影",
      "这次输入类型不变，输出类型变成 B。",
      "把 B 在 A × B 中的位置与上关比较。",
      "用 intro 引入有序对，在 exact 中按点号后面的编号选择所需分量。",
      "第二投影 Prod.snd 把 ⟨a, b⟩ 送到 b。p.snd 也写成 p.2。两个投影合起来可以恢复原来的有序对。",
      "The input stays the same, but the output now has type B.",
      "Locate B in A × B. How does this differ from the previous goal?",
      "Use intro to introduce the pair. In exact choose the component by the number after the dot.",
      "The second projection Prod.snd sends ⟨a, b⟩ to b. We can write p.snd as p.2. Together the projections recover the pair."
    ],
    [
      "交换分量",
      "定义 A × B → B × A。现在输入和输出都是有序对。",
      "输出的第一个分量在输入中排第几？",
      "用 intro 引入有序对。查看 exact 菜单中尖括号里的表达式，核对第一项是否为 B 类型，第二项是否为 A 类型。也可用 constructor 分别给出投影。",
      "Prod.swap 把 ⟨a, b⟩ 变成 ⟨b, a⟩。想一想，仅给出 A → B，是否也总能反过来构造 B → A？",
      "Define A × B → B × A. Both input and output are pairs.",
      "Where does the first output component appear in the input?",
      "Introduce the pair with intro. In exact inspect the expression in angle brackets. Is its first entry of type B and its second of type A? Alternatively use constructor and supply the projections separately.",
      "Prod.swap turns ⟨a, b⟩ into ⟨b, a⟩. Can a function A → B always be reversed to give B → A?"
    ],
    [
      "重新结合",
      "(A × B) × C 和 A × (B × C) 的分组不同。⟨a, b, c⟩ 是 ⟨a, ⟨b, c⟩⟩ 的简写。现在构造一对函数，分别完成两个方向的重新分组。",
      "先找最外面的 ×。每个函数都要保留三个元素的顺序，只改变配对方式。",
      "用 constructor 拆开两个函数，各自用 intro 引入输入。两个分支可以重用同一个名字。若 p.1 仍是有序对，就能再取 p.1.1 或 p.1.2。",
      "⟨⟨a, b⟩, c⟩ 与 ⟨a, ⟨b, c⟩⟩ 可以互相转换。A × B × C 默认按右侧的方式分组。",
      "The grouping differs in (A × B) × C and A × (B × C). Read ⟨a, b, c⟩ as ⟨a, ⟨b, c⟩⟩. Build a pair of functions to regroup in both directions.",
      "Find the outermost ×. Keep the three elements in order and change only the grouping.",
      "Use constructor to separate the two functions and intro for each input. The branches may reuse a name. If p.1 is still a pair, project again with p.1.1 or p.1.2.",
      "We can convert between ⟨⟨a, b⟩, c⟩ and ⟨a, ⟨b, c⟩⟩. The notation A × B × C groups to the right."
    ],
    [
      "柯里化",
      "原函数接收一个有序对。请把它改成先接收 A 的元素、再接收 B 的元素的函数。",
      "你有两个分开的输入，原函数期待几个参数？",
      "用 intro 依次引入函数和两个输入。在 apply 中选函数，再用 constructor 拆开它需要的有序对。也可在 exact 中找把有序对交给函数的表达式。",
      "Function.curry 把 f 变为 fun a b ↦ f ⟨a, b⟩，保留计算结果并改变输入方式。",
      "The original function accepts one pair. Make a function that receives an A first and a B second.",
      "You have two separate inputs. How many arguments does the original function expect?",
      "Introduce the function and both inputs with intro. Select the function in apply and split the required pair with constructor. Alternatively, look in exact for an application to a pair.",
      "Function.curry turns f into fun a b ↦ f ⟨a, b⟩. It changes how inputs arrive while preserving the result."
    ],
    [
      "反柯里化",
      "把依次接收两个输入的函数改成接收一个有序对的函数。",
      "有序对中哪一项可作第一个参数？哪一项可作第二个？",
      "用 intro 引入函数和有序对。在 exact 中展开函数，将两个投影分别填入参数槽，注意它们的类型和顺序。也可用 apply 分步处理。",
      "Function.uncurry 把 f 变为 fun p ↦ f p.1 p.2，恢复以有序对为参数的形式。",
      "Turn a function taking two successive inputs into one taking a single pair.",
      "Which component supplies the first argument? Which supplies the second?",
      "Introduce the function and the pair. Expand the function in exact. Fill its two slots with projections in the required order. You can also use apply to handle them separately.",
      "Function.uncurry turns f into fun p ↦ f p.1 p.2, recovering the paired input form."
    ],
    [
      "分量函数",
      "f 的每个输出都是有序对。要把 f 拆成两个函数，它们接收相同类型的输入，分别返回不同的分量。",
      "f 是函数，f x 才是有序对。点号应该加在哪个表达式后面？",
      "引入 f 后用 constructor 分出两个函数。在两个分支中分别用 intro 引入 x。看 exact 菜单时，先算括号中的 f x，再看点号后的编号。",
      "两个分量函数是 fun x ↦ (f x).1 和 fun x ↦ (f x).2。",
      "Each output of f is a pair. Split f into two functions with the same input type, each returning one component.",
      "The function is f, while the pair is f x. Which expression should carry the projection?",
      "After introducing f, split the functions with constructor. Use intro for a separate x in each branch. In the exact menu read the parenthesized f x first, then the projection number.",
      "The component functions are fun x ↦ (f x).1 and fun x ↦ (f x).2."
    ],
    [
      "积的泛性质",
      "给定一对函数 X → A 和 X → B，构造一个函数 X → A × B。let 可以给局部定义取名。",
      "两个函数的定义域相同。对于任意 x : X，能得到哪两个结果？",
      "引入函数对和 x 后，用 constructor 拆开输出，在 exact 中选相应的函数应用。也可先用 let 给分量取名，例如 g := f.1 表示把第一分量记为 g。",
      "从 X 到积的函数与一对从 X 出发的分量函数一一对应。这就是积的泛性质。",
      "Given a pair of functions X → A and X → B, build X → A × B. The tactic let names a local definition.",
      "The functions have the same domain. What two outputs can you obtain for any x : X?",
      "Introduce the pair and x. Split the output with constructor and select the corresponding application in exact. Optionally use let to name a component first. For example, g := f.1 names the first component g.",
      "Maps from X to a product correspond one-to-one with pairs of component maps from X. This is the universal property of the product."
    ],
    [
      "挑战：五个输入，三个输出",
      "把四个函数组合起来，将五元组转换为三元组。先标出每个输出 X、Y、Z 依赖哪些输入。",
      "X 的构造需要 M，Z 的构造需要 N。哪个函数能同时提供 Y 和 N？",
      "引入四个函数和五元组 p。用 let 分别给五个投影取名，再用 constructor 拆出 X 和 Y × Z。代码模式也可用 let ⟨a, b, c, d, e⟩ := p 一次取出五项。",
      "f 把 B 和 D 的有序对变成 M，g 从 E 得到 Y 和 N。接着 h 使用 A 和 M 得到 X，k 使用 C 和 N 得到 Z。",
      "Combine four functions to turn a five-tuple into a triple. Identify the inputs needed for X, Y and Z.",
      "Constructing X requires M, and Z requires N. Which function produces both Y and N?",
      "Introduce the four functions and tuple p. Use let to name all five projections separately, then constructor to split X from Y × Z. In code mode, let ⟨a, b, c, d, e⟩ := p extracts all five at once.",
      "The function f takes a pair from B and D to M, and g takes an E to a pair from Y and N. Then h uses A and M to produce X, and k uses C and N to produce Z."
    ]
  ]
},
ConjunctionWorld: {
  "zh": "合取",
  "en": "Conjunction World",
  "intro": "合取 P ∧ Q 即 And P Q。合取引入 And.intro 把 p : P 和 q : Q 组合为 ⟨p, q⟩。合取消去用 h.1 和 h.2 分别取出两个证明。与积类型的区别是这里构造的项证明一个命题。",
  "introEn": "Conjunction P ∧ Q is And P Q. Conjunction introduction And.intro combines p : P and q : Q into ⟨p, q⟩. Conjunction elimination projects the two proofs with h.1 and h.2. Unlike an ordinary pair of data, the result proves a proposition.",
  "levels": [
    [
      "证明合取",
      "P ∧ Q 读作“P 并且 Q”。已知 p : P 和 q : Q，要把两份证据合成一份合取的证明。",
      "想想怎样构造一个有序对。这里两个位置各需要什么证明？",
      "用 constructor 拆出两个目标，再按顺序提交证明。",
      "在代码模式也可写 exact ⟨p, q⟩。这里尖括号把两份证明组合起来，和构造有序对的写法相似。",
      "Read P ∧ Q as “P and Q”. Given p : P and q : Q, combine both pieces of evidence into a proof of the conjunction.",
      "Recall how to build a pair. What evidence is needed in each position?",
      "Use constructor to split the goal and supply the proofs in order.",
      "In code mode you can also write exact ⟨p, q⟩. Here the angle brackets combine two proofs, just as they combined elements into a pair."
    ],
    [
      "使用合取",
      "已有 h : P ∧ Q，目标也是 P ∧ Q。试着拆出两份证明再重新组合。",
      "h.1 证明左边的命题，h.2 证明右边的命题。",
      "用 constructor 拆分目标后，在 exact 中选择对应的投影。再想想怎样一步完成。",
      "可以分别使用 h.1 与 h.2，也可以直接使用完整的 h。",
      "You have h : P ∧ Q and want P ∧ Q. Try taking the proof apart and rebuilding it.",
      "The term h.1 proves the left side and h.2 proves the right.",
      "Split the goal with constructor and select the corresponding projections in exact. Then look for a one-step proof.",
      "You can use h.1 and h.2 separately or supply h intact."
    ],
    [
      "合取的交换律",
      "P ∧ Q → Q ∧ P 读作 (P ∧ Q) → (Q ∧ P)。最外层是蕴含，所以先考虑如何引入前提。",
      "假设前件成立后，目标的左项位于假设的哪一侧？",
      "用 intro 引入合取证明，再用 constructor 拆分结论，按目标顺序选取投影。",
      "交换两份证明即可改变合取的顺序。这一推理可以用 And.symm 表示。",
      "Read P ∧ Q → Q ∧ P as (P ∧ Q) → (Q ∧ P). The outermost connective is implication, so first consider how to introduce the premise.",
      "After assuming the premise, which side of the assumption proves the left side of the goal?",
      "Use intro to assume the conjunction, then constructor to split the conclusion. Choose projections in the order of the goals.",
      "Swapping the proofs reverses the conjunction. This inference is available as And.symm."
    ],
    [
      "逻辑等价",
      "P ↔ Q 读作“P 当且仅当 Q”。要证明等价，必须证明两个方向的蕴含。本题将交换律写成等价式。",
      "交换 P 和 Q 的角色后，上关的推理还能用吗？",
      "用 constructor 拆开 ↔。两个方向分别用 intro 引入前提，在 exact 中检查哪一项能把左右证据调换。",
      "在代码模式，两个方向都可用 exact And.symm。Lean 的 Iff 要求正反两个方向，与两条蕴含的合取逻辑等价。",
      "Read P ↔ Q as “P if and only if Q”. Prove both implications to express symmetry as an equivalence.",
      "Can you reuse the previous argument after exchanging P and Q?",
      "Use constructor to split ↔. In each direction introduce the premise with intro and look in exact for a term that reverses the evidence.",
      "In code mode, exact And.symm works in both directions. Lean’s Iff requires both implications and is logically equivalent to their conjunction."
    ],
    [
      "合取的结合律",
      "P ∧ Q ∧ R 默认表示 P ∧ (Q ∧ R)。证明它与 (P ∧ Q) ∧ R 逻辑等价。",
      "分别画出两侧括号。每个命题需要经过几次投影才能取出？",
      "先拆 ↔，再用 intro 分别引入两个方向的假设。按结论的括号逐层使用 constructor，在 exact 中逐层读投影编号。",
      "若 h 证明 (P ∧ Q) ∧ R，取 Q 用 h.1.2。若 k 证明 P ∧ (Q ∧ R)，取 Q 用 k.2.1。",
      "P ∧ Q ∧ R means P ∧ (Q ∧ R). Prove it equivalent to (P ∧ Q) ∧ R.",
      "Trace each grouping. How many projections reach each proposition?",
      "Split ↔, then use intro in each direction. Follow the grouping of the conclusion with constructor and read projection numbers one at a time in exact.",
      "If h proves (P ∧ Q) ∧ R, then h.1.2 proves Q. If k proves P ∧ (Q ∧ R), use k.2.1 for Q."
    ],
    [
      "依次引入前提",
      "已知 (P ∧ Q) → R，证明 P → (Q → R)。连续的箭头向右结合，请把它与 (P → Q) → R 区分开。",
      "把 P、Q 的证明分开接收后，怎样满足 h 的输入要求？",
      "先引入两个假设，用 apply 选 h，再把所需的前提组合起来。",
      "这一方向叫作 And.curry。它把要求一份合取证明的规则改成依次接收两份证明的规则。",
      "Given (P ∧ Q) → R, prove P → (Q → R). Consecutive arrows group to the right. Compare this with (P → Q) → R.",
      "Once you have separate proofs of P and Q, how can you meet the input requirement of h?",
      "Introduce both premises, apply h and then assemble its input.",
      "This direction is And.curry. It turns a rule taking one conjunction into a rule taking two successive proofs."
    ],
    [
      "合并前提",
      "现在已知 P → Q → R，要证明 P ∧ Q → R。",
      "引入合取假设以后，它的两个分量分别满足 h 的哪个前提？",
      "先用 intro 引入合取，再用 apply 选 h，最后用 exact 依次给出投影。",
      "And.uncurry 把两个前提合并起来。它对应积类型中的反柯里化。",
      "Now assume P → Q → R and prove P ∧ Q → R.",
      "After introducing the conjunction, which premise of h does each component supply?",
      "Use intro for the conjunction, choose h in apply, then supply the projections in order with exact.",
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
      "比较 (P → Q) ∧ (P → R) 与 P → (Q ∧ R)。前者给出两条规则，后者用一条规则同时得到两项结论。",
      "正向让两个规则共用一份 P 的证明。反向先看规则的输出能取出哪些分量。",
      "用 constructor 拆开 ↔。正向引入规则对和前提，再拆目标，用 apply 选择规则对中的分量。反向先引入规则，拆开合取后分别引入 P，选取规则输出的投影。",
      "要从 P 同时推出 Q 和 R，等价于分别给出从 P 推出它们的规则。",
      "Compare (P → Q) ∧ (P → R) with P → (Q ∧ R). The former gives two rules. The latter gives one rule producing both conclusions.",
      "Going forwards, use the same proof of P twice. Going backwards, inspect the two components of the output.",
      "Split ↔ with constructor. Forwards introduce the pair of rules and the premise, split the goal and apply the appropriate component. Backwards introduce the rule, split the conjunction and assume P in each branch before projecting the output.",
      "Deriving Q and R together from P is equivalent to giving separate rules deriving each from P."
    ],
    [
      "挑战：组合多条推理",
      "最终目标是 Z。先区分已给的命题与仍需证明的蕴含。这次 have 菜单提供局部证明。have q := t 表示先检查 t，再把得到的证明取名 q。主目标仍在，下一步就能引用 q。",
      "从能推出 Z 的规则入手。它需要证明一个蕴含。引入这个蕴含的前提后，P 和新假设能一起推出什么？",
      "先用 intro 引入前六项，用 apply 选择能推出 Z 的规则，再引入它所需蕴含的前提。用 have 记录 S ∧ T，再找出 V 和 W。仔细核对下一条规则要求的顺序。",
      "关键是先证明 U → Y。利用 S 可以得到 V ∧ W，把它与 T 的证明重组后能推出 X ∧ Y，从中取出 Y。",
      "The final goal is Z. Distinguish given premises from implications you still need to prove. Here have offers local proofs in a menu. The step have q := t checks t and names its proof q. The main goal stays open and you can now use q.",
      "Start with the rule yielding Z. It needs an implication. After introducing its premise, what can you derive from that assumption together with P?",
      "Use intro for the first six premises, apply the rule giving Z and introduce the premise of the implication it needs. Use have to record S ∧ T, then obtain V and W. Check the order required by the next rule.",
      "The key is to prove U → Y. From S obtain V ∧ W. Regroup the evidence with T to derive X ∧ Y and extract Y."
    ]
  ]
},
CoproductWorld: {
  "zh": "余积类型",
  "en": "Coproduct World",
  "intro": "余积 A ⊕ B 即和类型 Sum A B。引入规则 Sum.inl 和 Sum.inr 分别给来自 A、B 的元素加标签。消去规则是分类讨论。用 cases 分析构造子，或用 rcases 的模式给各分支的数据命名。",
  "introEn": "The coproduct A ⊕ B is the sum type Sum A B. Its introduction rules Sum.inl and Sum.inr tag values from A and B. Its elimination rule is case analysis. Use cases to split on constructors or rcases to name the data with patterns.",
  "levels": [
    [
      "左侧嵌入",
      "已知 a : A，试着把它放到 A ⊕ B 中。余积的元素只携带一侧的值。",
      "A 在目标的哪一侧？还需要另一个类型的元素吗？",
      "用 left 选择左侧构造，再检查剩余目标的类型。也可以在 apply 中直接选 Sum.inl。",
      "Sum.inl : A → A ⊕ B 是左侧嵌入。Sum.inl a 保留了 a 和它的来源。",
      "Given a : A, place it in A ⊕ B. A coproduct element carries a value from just one side.",
      "Which side contains A? Do you also need an element of the other type?",
      "Use left to choose the left constructor and inspect the remaining goal. Alternatively, select Sum.inl directly in apply.",
      "Sum.inl : A → A ⊕ B is the left inclusion. Sum.inl a retains both a and its origin."
    ],
    [
      "右侧嵌入",
      "现在已知 b : B，目标仍是 A ⊕ B。试试另一条构造规则。",
      "比较 b 的类型与 ⊕ 两边的类型。",
      "用 right 或 apply Sum.inr 选右侧构造，再提供对应的值。",
      "Sum.inr b 表示 b 来自右侧。即使目标是 B ⊕ B，Sum.inl b 与 Sum.inr b 的标签仍然不同。",
      "Now b : B is given and the goal is still A ⊕ B. Try the other construction rule.",
      "Compare the type of b with the two sides of ⊕.",
      "Use right or apply Sum.inr for the right constructor and supply its input.",
      "Sum.inr b records that b came from the right. Even in B ⊕ B, the terms Sum.inl b and Sum.inr b carry different tags."
    ],
    [
      "限制到两侧",
      "给定从 A ⊕ B 到 C 的函数，把它拆成分别从 A 和 B 到 C 的两个函数。",
      "只拿到一个 A 或 B 的元素时，怎样让它成为原函数的合法输入？",
      "用 intro 引入 f，再用 constructor 拆分目标。每个分支都要给出一个函数。在 exact 中比较两个 fun 表达式，看看哪个标签与输入类型相符。",
      "两个限制函数分别是 f ∘ Sum.inl 与 f ∘ Sum.inr。",
      "Given a function from A ⊕ B to C, split it into functions from A and B to C.",
      "How can an A or a B become a valid input to the original function?",
      "Introduce f with intro and split the goal with constructor. Each branch needs a function. In exact compare the two fun expressions and check which tag fits the input type.",
      "The two restrictions are f ∘ Sum.inl and f ∘ Sum.inr."
    ],
    [
      "余积的泛性质",
      "给定 g : A → C 和 h : B → C，定义 A ⊕ B → C。用 cases 可按输入标签分成两个分支。rcases 还可以给分支里的值命名。",
      "要覆盖所有输入，必须考虑几种情形？每个分支都需要输出什么类型？",
      "用 intro 引入 x。选择 rcases 的 x with a | b，竖线分隔两种来源。先用左分支的值构造 C，再在右分支检查可用的名字。",
      "两个分支的目标都是 C，但可用输入不同。从余积出发的函数由它在两侧的取值唯一确定。",
      "Given g : A → C and h : B → C, define A ⊕ B → C. The cases tactic splits the input by tag. With rcases you can also name the value in each branch.",
      "How many cases cover all inputs? What output type is required in each?",
      "Introduce x with intro. Choose x with a | b in rcases. The bar separates the two sources. Build a C in the left branch, then check the available names in the right branch.",
      "Both branches require C but receive different inputs. A function out of the coproduct is uniquely determined by its two restrictions."
    ],
    [
      "交换标签",
      "定义 A ⊕ B → B ⊕ A，保留元素本身，改变它在输出中的来源标签。",
      "在输入中来自左侧的 A，在输出中位于哪一侧？",
      "先用 intro 引入输入，再用 rcases 拆成两种情况。分别用 left 或 right 选择输出标签，再用 exact 提交该分支的值。",
      "先分类，再把每个值放到对侧。重复同样的交换，就能恢复原来的标签。",
      "Define A ⊕ B → B ⊕ A. Keep the value and change its tag.",
      "An A enters from the left. Which side contains A in the output?",
      "Introduce the input with intro and split it with rcases. In each branch choose the output tag with left or right and supply that branch’s value with exact.",
      "Split into cases and place each value on the opposite side. Swapping again restores its original tag."
    ],
    [
      "重新组合标签",
      "A ⊕ B ⊕ C 默认读作 A ⊕ (B ⊕ C)。构造它与 (A ⊕ B) ⊕ C 之间两个方向的函数，每个方向都有三种来源。",
      "追踪 B 的位置。在两种分组下，分别需要经过哪两个标签才能到达它？",
      "用 constructor 拆出两个方向，各自引入输入 p。用 rcases 时对照输入结构选 (a | b) | c 或 a | b | c。对照输出结构，从外向内选择标签。",
      "B 的路径由左再右变成右再左。重组只改变标签的嵌套方式，保留原值。",
      "Read A ⊕ B ⊕ C as A ⊕ (B ⊕ C). Build functions in both directions between this and (A ⊕ B) ⊕ C. Each direction has three possible sources.",
      "Track B. Which two tags lead to it in each grouping?",
      "Split the two directions with constructor. Introduce an input p in each. In rcases match the input grouping with (a | b) | c or a | b | c. Choose output tags from the outside in.",
      "The path to B changes from left then right to right then left. Regrouping changes nested tags while preserving the value."
    ],
    [
      "积对余积的分配律",
      "给定一个 A × (B ⊕ C) 的元素，就能从中取出一个 A 的元素。把它与 B 或 C 的元素配对，构造带标签的有序对。还要完成反方向的转换。",
      "正向需要分类的是哪个分量？反向的标签在有序对里面还是外面？",
      "先用 constructor 拆开两个方向，各自引入 p。正向对 p.2 用 rcases，反向对 p 整体用 rcases。每个分支都要保留 A 的元素。",
      "在代码模式还可把两个方向的输入分别按 ⟨a, b | c⟩ 和 ⟨a, b⟩ | ⟨a, c⟩ 拆开。得到的数据相同，标签的位置不同。",
      "Given an element of A × (B ⊕ C), you can extract an A. Pair it with a B or a C to obtain a tagged pair. Build the reverse transformation too.",
      "Which component needs a case split forwards? Going backwards, is the tag inside or outside the pair?",
      "Use constructor to separate the directions and introduce p in each. Use rcases on p.2 going forwards and on all of p going backwards. Keep the A value in every case.",
      "In code mode you can also unpack the two inputs with ⟨a, b | c⟩ and ⟨a, b⟩ | ⟨a, c⟩ respectively. The data agree, but the tag changes position."
    ],
    [
      "挑战：四个分量函数",
      "把 A ⊕ B → C × D 的函数拆成四个分量函数，再从四个函数重建一个函数。",
      "输入有两种来源，每种输出有两个分量。列出四种组合，对照目标中的排列顺序。",
      "用 constructor 拆出两个方向。正向引入 f，依次拆出四个函数，每次引入输入、加标签、求值、取投影。反向先用 rcases 拆开函数组，再对新输入用 rcases，按分支配对。",
      "来自 A 的值交给第一个和第三个函数，来自 B 的值交给第二个和第四个函数。余积决定怎样分类，积决定怎样组合输出。",
      "Split a function A ⊕ B → C × D into four component functions and reconstruct a function from those four.",
      "There are two input origins and two output positions. List the four combinations in the order the goal specifies.",
      "Split the directions with constructor. Forwards introduce f, separate the four functions in order, then introduce, tag, evaluate and project each input. Backwards unpack the functions with rcases, use rcases again on the new input, then pair the results in each branch.",
      "An A goes to the first and third functions, a B to the second and fourth. The coproduct determines the cases and the product determines how to assemble the outputs."
    ]
  ]
}
};

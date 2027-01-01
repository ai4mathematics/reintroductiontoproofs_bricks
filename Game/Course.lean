import Lean4Bricks
syntax "use " term : tactic
namespace Proofs
open Lean4Bricks

def guidance (reason action recovery : String) : Array Hint :=
  #[{text := reason, trigger := some "help", anchor := some "stage"},
    {text := action, trigger := some "help", anchor := some "toolbox"},
    {text := recovery, trigger := some "error", anchor := some "stage"}]

def lesson (id : String) (c : Challenge) (tactics : Array ToolboxTactic)
    (title intro tip action recovery finish en prompt hint step retry doneText : String) : Level :=
  {id, challenge := c, tactics, title, intro, conclusion := finish
   hints := guidance tip action recovery
   editions := [("en", {title := en, intro := prompt, conclusion := doneText, hints := guidance hint step retry})]}

def first := lesson "warmup-1"
  (challenge% (P Q : Prop) (hp : P) (hq : Q) : P := by exact hp)
  #[.exact]
  "找出证据"
  "命题是有真假的陈述，比如“2 是偶数”。证明就是用已知条件说明目标一定成立。P Q : Prop 只说明 P 和 Q 是命题，还没有证明它们。hq : Q 表示已知 Q 成立，证明叫 hq。⊢ P 是要证明的目标。打开「恰好是」旁的菜单选一条假设，再点「恰好是」积木，Lean 会自动检查。"
  "看 hp 和 hq 冒号右边的命题。哪一个和 ⊢ 右边的目标相同？"
  "选中名字只会填好参数。点「恰好是」积木，把这一步加入证明。选错了可以点「撤销」重试。"
  "如果你选了 hq，它能证明 Q，但目标是 P。可以直接改工作区这一行的下拉选项，也可以撤销后重试。"
  "hp : P 已经给出了 P 的证明。「恰好是」对应 Lean 的 exact，exact hp 把这份证明交给 Lean。"
  "Find the evidence"
  "A proposition is a statement that is true or false, such as “2 is even.” A proof shows why a goal follows from the assumptions. P Q : Prop declares two propositions without proving either one. The assumption hq : Q gives us a proof of Q named hq. Our goal is ⊢ P. Choose an assumption in the dropdown next to “Specify proof”, then click the brick. Lean checks your step automatically."
  "Compare the propositions after the colons in hp and hq with the goal after ⊢. Which matches?"
  "Choosing a name only fills the slot. Click the “Specify proof” brick to add the step. Use Undo to try again."
  "If you chose hq, it proves Q while the goal asks for P. Change the dropdown on the placed brick or undo the step and try again."
  "The assumption hp : P already gives a proof of P. “Specify proof” is Lean’s exact tactic. The step exact hp supplies that proof."

def second := lesson "warmup-2"
  (challenge% (P Q : Prop) (hp : P) (f : P → Q) : Q := by
    apply f
    exact hp)
  #[.exact, .apply]
  "倒推一步"
  "P → Q 读作“如果 P 成立，那么 Q 成立”。把这条规则叫作 f。要证明 Q，可以问自己，按这条规则还需要证明什么？"
  "看箭头的两端。右边是结论，左边是使用规则需要的前提。"
  "在「应用定理」（apply）中选择 f，点积木后看新目标。再用「恰好是」（exact）交出它的证明。"
  "先看当前目标是 P 还是 Q。hp 能直接证明 P。要用它证明 Q，还需要连接两个命题的规则。"
  "apply f 把目标从 Q 变成 P。这叫倒推。也可以正向推理，把 hp 交给 f 得到 Q 的证明，写作 exact f hp。"
  "Work backwards"
  "P → Q means “if P holds, then Q holds.” Call this rule f. To prove Q using f, what do you still need to show?"
  "The right side of the arrow is the conclusion. The left side is the premise you need."
  "Choose f under “Apply a theorem” (apply) and click the brick. Read the new goal, then use “Specify proof” (exact)."
  "Check whether the current goal is P or Q. The assumption hp proves P directly. To get Q from it, you need a rule connecting the two."
  "The step apply f changes the goal from Q to P. This is working backwards. You can also work forwards by giving hp to f, as in exact f hp."

def third := lesson "warmup-3"
  (challenge% (P Q R : Prop) (f : P → Q) (g : Q → R) : P → R := by
    intro hp
    apply g
    apply f
    exact hp)
  #[.intro, .apply, .exact, .have]
  "连接两个蕴含"
  "要证明 P → R，可以暂时假设 P 成立，再推导 R。用「引入」（intro）给这个假设取名。它只在这段证明里有效。接下来怎样从 P 走到 R？"
  "从 R 倒推。哪条规则的结论是 R？它的前提又是哪条规则的结论？"
  "用「应用定理」倒推两次，再用「恰好是」选择你引入的假设。另一种做法是引入后直接在「恰好是」菜单里依次展开 g 和 f 的右箭头，最后选假设。"
  "若目标仍是 P → R，先引入假设。若目标已经是 R，单点 g 只选中了规则。要给它参数，请悬停或点右箭头。"
  "f 把 P 的证明变成 Q 的证明，g 再把它变成 R 的证明。这叫函数复合。若假设叫 h，组合起来就是 g (f h)。也可用「建立中间结论」（have）给中间结果 f h 取名。"
  "Chain two implications"
  "To prove P → R, temporarily assume P and derive R. Use “Introduce” (intro) to name this assumption. It is available inside this proof. How can you get from P to R?"
  "Work backwards from R. Which rule concludes R? Which other rule yields its premise?"
  "Use “Apply a theorem” twice, then choose your assumption under “Specify proof”. Alternatively, just after introducing it, expand g and then f with the arrows in “Specify proof” and choose the assumption."
  "If the goal is still P → R, introduce the assumption first. If it is R, clicking g alone selects the rule. Hover or tap its arrow to supply an argument."
  "The rule f turns a proof of P into one of Q. Then g turns that into a proof of R. This is function composition. With an assumption h the term is g (f h). “Establish a fact” (have) can name the intermediate result f h."

def branches := lesson "warmup-4"
  (challenge% (P Q : Prop) : (P → P) ∧ (Q → Q) := by
    constructor
    intro p
    exact p
    intro q
    exact q)
  #[.constructor, .intro, .exact]
  "两个独立的证明"
  "∧ 表示“并且”。要证明两个命题同时成立，就要分别证明它们。用「拆分目标」（constructor）产生两个分支。先完成第一个，Lean 就会转到第二个。"
  "想一想怎样证明“如果 P 成立，那么 P 成立”。假设前半句成立后，手里已经有什么？"
  "每个分支都先点「引入」。新假设可能叫 h 或 h1。看当前假设列表，用「恰好是」选刚引入的名字。切换目标只能预览。"
  "检查当前分支的假设列表。第一个分支里引入的假设在第二个分支不能用，需要重新引入。"
  "证明“并且”需要两个证明。每个分支里临时引入的假设只在该分支内有效。"
  "Two independent proofs"
  "The symbol ∧ means “and”. To prove both statements, prove each one. Use “Split goal” (constructor) to create two branches. Finish the first and Lean moves to the second."
  "How would you prove “if P holds, then P holds”? Once you assume the first part, what do you already have?"
  "Click “Introduce” in each branch. The new name might be h or h1. Read the current assumptions and choose the new name under “Specify proof”. Other goals are previews."
  "Check the assumptions in this branch. The assumption introduced in the first branch is out of scope in the second. Introduce a fresh one."
  "Proving “and” requires two proofs. Each temporary assumption belongs to its own branch."

def rewriteFact := lesson "warmup-5"
  (challenge% (P : Nat → Prop) (a b : Nat) (e : a = b) (h : P b) : P a := by
    rw [← e] at h
    exact h)
  #[.rw, .exact]
  "用等式改写"
  "Nat 表示自然数。P : Nat → Prop 表示 P 是自然数的一种性质，比如“是偶数”。P b 说 b 具有该性质。现在已知 h 证明了 P b，而 e 说明 a = b。能用相等的数互相替换吗？"
  "目标是 P a，假设是 P b。想让两者相同，可以改写其中任意一边。两种改法的方向有什么不同？"
  "在「改写」（rw）中选择反向的 ← e，把作用位置设为 h。观察 h 变成了什么，再用「恰好是」。"
  "若改写失败，先找要替换的字母。正向 e 把 a 换成 b，反向 ← e 把 b 换成 a。检查所选位置有没有这个字母。"
  "rw [← e] at h 把假设改为 P a。也可以用 rw [e] 把目标改为 P b。两条路线都能用 exact h 收尾。"
  "Rewrite with equality"
  "Nat means natural numbers. P : Nat → Prop describes a property of numbers, such as being even. P b says that b has the property. We have a proof h of P b and an equality e showing a = b. Can we substitute equal numbers for one another?"
  "The goal is P a and the assumption is P b. You can change either one to match the other. How do the directions differ?"
  "In “Rewrite” (rw), choose the reverse direction ← e and set the destination to h. Inspect the new type of h, then use “Specify proof”."
  "Check the letter you want to replace. Forward e replaces a with b. Reverse ← e replaces b with a. Does the chosen destination contain that letter?"
  "The step rw [← e] at h changes the assumption to P a. Alternatively, rw [e] changes the goal to P b. Either way, exact h finishes the proof."

def witness := lesson "warmup-6"
  (challenge% (n : Nat) : ∃ m : Nat, m = n := by
    use n
    rfl)
  #[.use, .rfl]
  "选一个见证"
  "∃ 读作“存在”。目标是证明存在一个自然数 m 等于已知的自然数 n。先给出一个候选数，叫作见证，再证明它满足条件。"
  "不需要知道 n 具体是多少。选哪个数做 m，可以让等号两边完全一样？"
  "用「给出」（use）选定见证，观察剩下的等式。若两边相同，点「自反」（rfl）。"
  "若目标还以 ∃ 开头，先给出见证。若目标已变成等式，比较两边。候选数不合适时可以撤销重选。"
  "use n 把 m 换成 n，留下 n = n。任何数都等于它自己，这叫等式的自反性。rfl 完成了这一步。"
  "Choose a witness"
  "The symbol ∃ means “there exists”. We need to show that some natural number m equals the given number n. First supply a candidate, called a witness, then prove it satisfies the condition."
  "You do not need to know the value of n. What could you choose for m to make both sides identical?"
  "Choose the witness with “Supply” (use). Inspect the remaining equality. If both sides are identical, click “Reflexivity” (rfl)."
  "If the goal starts with ∃, supply a witness first. If it is an equality, compare the two sides. You can undo your choice and try another witness."
  "The step use n substitutes n for m, leaving n = n. Every number equals itself. This is reflexivity, and rfl proves the equality."

def game : Course where
  id := "brickproofs"
  title := "Reintroduction to Proofs · 积木版"
  sourceUrl := some "https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs"
  language := "zh"
  worlds := #[{id := "warmup", title := "原创热身", description := "从证明项到存在性证明"
               editions := [("en", {title := "Original warm-up", description := "From proof terms to existence"})]
               levels := #[first, second, third, branches, rewriteFact, witness]}]
end Proofs

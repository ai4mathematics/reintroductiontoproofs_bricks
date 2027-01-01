import Lean4Bricks
syntax "use " term : tactic
namespace Proofs
open Lean4Bricks

def lesson (id : String) (c : Challenge) (tactics : Array ToolboxTactic)
    (title intro tip finish en prompt hint doneText : String) : Level :=
  {id, challenge := c, tactics, title, intro, conclusion := finish
   hints := #[{text := tip, trigger := some "help"}]
   editions := [("en", {title := en, intro := prompt, conclusion := doneText, hints := #[{text := hint, trigger := some "help"}]})]}

def first := lesson "warmup-1"
  (challenge% (P Q : Prop) (hp : P) (hq : Q) : P := by exact hp)
  #[.exact]
  "找出证据" "目标是 P。在 exact 积木里选择 hp 或 hq。哪个能证明 P？" "看冒号右边。hp 的类型是 P。" "exact 把已有的证明交给 Lean。"
  "Find the evidence" "Select hp or hq in the exact brick. Which one proves P?" "Read the type after the colon. hp has type P." "The exact tactic gives Lean an existing proof."

def second := lesson "warmup-2"
  (challenge% (P Q : Prop) (hp : P) (f : P → Q) : Q := by
    apply f
    exact hp)
  #[.exact, .apply]
  "倒推一步" "已知 P 能推出 Q。先把目标 Q 换成 P，再找证据。" "应用 f 后，观察新的目标。" "apply 从结论倒推需要的前提。"
  "Work backwards" "Use the implication to turn the goal Q into P, then supply evidence." "Apply f and inspect the new goal." "The apply tactic works backwards from the conclusion."

def third := lesson "warmup-3"
  (challenge% (P Q R : Prop) (f : P → Q) (g : Q → R) : P → R := by
    intro hp
    apply g
    apply f
    exact hp)
  #[.intro, .apply, .exact, .have]
  "连接两个推论" "证明 P 能推出 R。先假设 P 成立，再从 R 倒推。" "在 exact 菜单里悬停在 g 上，或点右侧箭头。再展开 f，最后选择你引入的假设。" "这条证明把两个函数复合起来。"
  "Chain two implications" "Assume P and work backwards from R." "In the exact menu, hover over g or tap its arrow. Expand f the same way, then select the hypothesis you introduced." "This proof composes two functions."

def branches := lesson "warmup-4"
  (challenge% (P Q : Prop) : (P → P) ∧ (Q → Q) := by
    constructor
    intro p
    exact p
    intro q
    exact q)
  #[.constructor, .intro, .exact]
  "两个独立的证明" "目标由 ∧ 连接。拆开它，分别证明两个蕴含。" "用 constructor 拆分目标。在每个分支里各引入一次假设。" "完成第一个分支后，其中的局部假设离开了作用域。"
  "Two independent proofs" "Split the conjunction and prove each implication." "Use constructor, then introduce a hypothesis in each branch." "The local assumption in the first branch goes out of scope when that branch closes."

def rewriteFact := lesson "warmup-5"
  (challenge% (P : Nat → Prop) (a b : Nat) (e : a = b) (h : P b) : P a := by
    rw [← e] at h
    exact h)
  #[.rw, .exact]
  "改变假设" "已知 P b，希望得到 P a。试着保留目标，改写假设 h。" "在 rw 中选择反向的 e，把作用位置设为 h。" "同一个等式也能正向改写目标。"
  "Change a hypothesis" "You have P b and need P a. Keep the goal and rewrite h." "Select the reverse direction of e and set the destination to h." "You can also rewrite the goal forwards with the same equality."

def witness := lesson "warmup-6"
  (challenge% (n : Nat) : ∃ m : Nat, m = n := by
    use n
    rfl)
  #[.use, .rfl]
  "选一个见证" "给出一个等于 n 的自然数，再证明这个选择满足条件。" "选择已有的 n。剩下的等式两边有什么区别？" "存在性证明给出了一个对象和它满足条件的证据。"
  "Choose a witness" "Supply a natural number equal to n, then prove it works." "Try n itself. Compare the two sides of the remaining equality." "An existence proof supplies an object and evidence that it works."

def game : Course where
  id := "brickproofs"
  title := "Reintroduction to Proofs · 积木版"
  sourceUrl := some "https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs"
  language := "zh"
  worlds := #[{id := "warmup", title := "原创热身", description := "从证明项到存在性证明"
               editions := [("en", {title := "Warm-up", description := "From proof terms to existence"})]
               levels := #[first, second, third, branches, rewriteFact, witness]}]
end Proofs

import Lean4Bricks
namespace Proofs
open Lean4Bricks

def tactic (name zh : String) (options : Array String) : Brick :=
  {id := name ++ "-arg", code := name ++ " {arg}", label := zh
   labels := [("en", name), ("zh", zh)]
   args := some (options.map fun value => {value, label := value})}

def evidence := tactic "exact" "给出证明 exact"
def useRule := tactic "apply" "应用规则 apply"

def lesson (id : String) (c : Challenge) (bs : Array Brick) (ctx : Array String)
    (title intro tip finish en prompt hint doneText : String) : Level :=
  {id, challenge := c, blocks := bs, context := ctx, title, intro, conclusion := finish
   hints := #[{text := tip, trigger := some "help"}]
   editions := [("en", {title := en, intro := prompt, conclusion := doneText, hints := #[{text := hint, trigger := some "help"}]})]}

def first := lesson "warmup-1"
  (challenge% (P Q : Prop) (hp : P) (hq : Q) : P := by exact hp)
  #[evidence #["hp", "hq"]] #["P Q : Prop", "hp : P", "hq : Q"]
  "找出证据" "目标是 P。在 exact 积木里选择 hp 或 hq。哪个能证明 P？" "看冒号右边。hp 的类型是 P。" "exact 把已有的证明交给 Lean。"
  "Find the evidence" "Select hp or hq in the exact brick. Which one proves P?" "Read the type after the colon. hp has type P." "The exact tactic gives Lean an existing proof."

def second := lesson "warmup-2"
  (challenge% (P Q : Prop) (hp : P) (f : P → Q) : Q := by
    apply f
    exact hp)
  #[evidence #["hp", "f", "f hp"], useRule #["f", "hp"]] #["P Q : Prop", "hp : P", "f : P → Q"]
  "倒推一步" "已知 P 能推出 Q。先把目标 Q 换成 P，再找证据。" "应用 f 后，观察新的目标。" "apply 从结论倒推需要的前提。"
  "Work backwards" "Use the implication to turn the goal Q into P, then supply evidence." "Apply f and inspect the new goal." "The apply tactic works backwards from the conclusion."

def third := lesson "warmup-3"
  (challenge% (P Q R : Prop) (f : P → Q) (g : Q → R) : P → R := by
    intro hp
    apply g
    apply f
    exact hp)
  #[tactic "intro" "引入假设 intro" #["hp", "h"], useRule #["f", "g", "hp", "h"],
    evidence #["hp", "h", "f", "g", "f hp", "g (f hp)", "g (f h)"]]
  #["P Q R : Prop", "f : P → Q", "g : Q → R"]
  "连接两个推论" "证明 P 能推出 R。先假设 P 成立，再从 R 倒推。" "引入 hp 后，找结论为 R 的箭头。" "这条证明把两个函数复合起来。"
  "Chain two implications" "Assume P and work backwards from R." "Introduce hp, then find the arrow ending in R." "This proof composes two functions."

def game : Course where
  id := "brickproofs"
  title := "证明入门 · Proofs"
  language := "zh"
  worlds := #[{id := "warmup", title := "原创热身", description := "从证据到函数复合"
               editions := [("en", {title := "Warm-up", description := "From evidence to composition"})]
               levels := #[first, second, third]}]
end Proofs

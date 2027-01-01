import Lean4Bricks
namespace Proofs
open Lean4Bricks

def brick (id code zh en : String) : Brick :=
  {id, code, label := zh, labels := [("en", en), ("zh", zh)]}

def lesson (id : String) (c : Challenge) (bs : Array Brick) (ctx : Array String)
    (title intro tip finish en prompt hint doneText : String) : Level :=
  {id, challenge := c, blocks := bs, context := ctx, title, intro, conclusion := finish
   hints := #[{text := tip, trigger := some "help"}]
   editions := [("en", {title := en, intro := prompt, conclusion := doneText, hints := #[{text := hint, trigger := some "help"}]})]}

def hp := brick "hp" "exact hp" "提交 hp" "Use hp"
def hf := brick "hf" "apply f" "应用 f" "Apply f"

def first := lesson "warmup-1"
  (challenge% (P Q : Prop) (hp : P) (hq : Q) : P := by exact hp)
  #[brick "hq" "exact hq" "提交 hq" "Use hq", hp] #["P Q : Prop", "hp : P", "hq : Q"]
  "找出证据" "目标是 P。哪块积木能直接给出它的证明？" "看冒号右边。hp 的类型是 P。" "exact 把已有的证明交给 Lean。"
  "Find the evidence" "Which brick supplies a proof of P?" "Read the type after the colon. hp has type P." "The exact tactic gives Lean an existing proof."

def second := lesson "warmup-2"
  (challenge% (P Q : Prop) (hp : P) (f : P → Q) : Q := by
    apply f
    exact hp)
  #[hp, hf] #["P Q : Prop", "hp : P", "f : P → Q"]
  "倒推一步" "已知 P 能推出 Q。先把目标 Q 换成 P，再找证据。" "应用 f 后，观察新的目标。" "apply 从结论倒推需要的前提。"
  "Work backwards" "Use the implication to turn the goal Q into P, then supply evidence." "Apply f and inspect the new goal." "The apply tactic works backwards from the conclusion."

def third := lesson "warmup-3"
  (challenge% (P Q R : Prop) (f : P → Q) (g : Q → R) : P → R := by
    intro hp
    apply g
    apply f
    exact hp)
  #[hf, hp, brick "intro" "intro hp" "引入 hp" "Introduce hp", brick "g" "apply g" "应用 g" "Apply g"]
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

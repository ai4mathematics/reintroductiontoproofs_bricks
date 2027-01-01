# 学生真的会证明了吗？ · Can the student explain the proof?

做完热身题后，关掉提示，换一组字母再问。允许口述、画图或写 Lean。每题 2 分，先让学生解释，再展开评分说明。若学生只报积木名，追问“这一步用了什么条件，目标变成了什么？”

After the warm-ups, close the hints and change the variable names. Accept spoken explanations, diagrams or Lean. Each question is worth two points. If a student only names a brick, ask what it uses and what goal remains.

## 1. 哪一条是证据？ · Which assumption is evidence?

已知 `S T : Prop`、`a : S`、`b : T`，目标是 `T`。你用哪条假设？把 `a` 和 `b` 的显示位置互换，答案会变吗？

Given `S T : Prop`, `a : S` and `b : T`, which assumption proves `T`? Would swapping the display order of the assumptions change your answer?

<details>
<summary>评分 · Scoring</summary>

选 `b` 得 1 分。能说明它的类型就是目标，换位置不会改变类型，再得 1 分。若学生选 `T`，追问“知道这句话是命题，就等于知道它是真的吗？”

Award one point for `b` and one for explaining that its type matches the goal regardless of its position. If the student chooses `T`, ask whether knowing something is a proposition already makes it true.

</details>

## 2. 箭头可以倒用吗？ · Can we reverse the arrows?

已知 `A → B`、`B → C` 和 `C`，能推出 `A` 吗？请说明理由。

Given `A → B`, `B → C` and `C`, must `A` hold? Explain.

<details>
<summary>评分 · Scoring</summary>

答“不能保证”得 1 分。给出反例再得 1 分。例如，A、B 都假而 C 真时，三条已知条件都成立，A 却不成立。用 apply 倒推时，证明 A 是一种足以证明 C 的办法。已经知道 C，仍然不能反推出 A。

Award one point for “not necessarily” and one for a counterexample. If A and B are false and C is true, all three assumptions hold while A fails. Proving A would be sufficient to establish C by these rules. Knowing C does not establish A.

</details>

## 3. 哪条假设还在？ · Which assumption remains available?

尝试证明 `(S → S) ∧ (T → S)`。在第一分支引入的 S 能带到第二分支吗？第二分支还需要什么？

Consider the goal `(S → S) ∧ (T → S)`. Can you reuse the S assumed in the first branch in the second? What is missing?

<details>
<summary>评分 · Scoring</summary>

能解释假设只在第一分支有效得 1 分。指出在第二分支假设 T 后仍需证明 S，单凭 T 做不到，再得 1 分。这里故意没有给足条件，识别这一点就是成功。

Award one point for recognizing that the assumption is local to the first branch. Award another for explaining that assuming T still leaves S to prove, which T alone cannot establish. Spotting the missing premise is the intended outcome.

</details>

## 4. 同一个数的两种写法 · Two names for one number

已知自然数 `a` 和 `b` 满足 `a = b`。要证明 `∃ k : Nat, k + 1 = b + 1`，分别试试用 `a` 和 `b` 作见证。每次还需要证明什么？

Let `a` and `b` be natural numbers with `a = b`. For `∃ k : Nat, k + 1 = b + 1`, try choosing `a` and then `b`. What remains to prove each time?

<details>
<summary>评分 · Scoring</summary>

取 b 后两边相同，用自反性得 1 分。取 a 后利用已知的等式把 a 换成 b 再用自反性，得 1 分。两种写法指向同一个数。

Award one point for using reflexivity with b. Award another for substituting b for a using the given equality and then using reflexivity. Both expressions denote the same number.

</details>

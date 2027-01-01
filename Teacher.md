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

## 主课程的迁移检查 · Transfer questions for the main course

以下问题适合在相应世界通关后口头追问。请学生先读出局部上下文和目标，再解释为何所选规则适用。每题仍可按结果与理由各计一分。

After each topic, ask learners to read the context and goal aloud and justify the rule before selecting it. Award one point for the answer and one for the reasoning.

### 5. 部分应用 · Partial application

完成[函数应用练习](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-2-associate&lang=zh&mode=blocks)后，给定 `f : U → V → W` 和 `u : U`。若目标是 `V → W`，能否直接 `exact f u`？若目标改成 `W` 呢？

Given `f : U → V → W` and `u : U`, would `exact f u` solve the goal `V → W`? What if the goal were `W`?

<details>
<summary>评分 · Scoring</summary>

第一问可以。第二问还要给函数一个类型为 V 的实参。箭头向右结合，`f u` 仍然是函数。可以比较 `#print` 显示的项。

Yes for the first goal. The second still needs an argument of type V because arrows associate to the right and `f u` is a function.

</details>

### 6. 析取消去 · Disjunction elimination

有 `h : P ∨ Q` 时，能否通过分析 h 使用了哪个构造子来计算一个布尔标签？如果把 h 换成 `s : A ⊕ B` 呢？

Can inspecting the constructor of a proof `h : P ∨ Q` compute a Boolean tag? What changes for `s : A ⊕ B`?

<details>
<summary>评分 · Scoring</summary>

`Or.elim` 的结论是命题，不能这样计算标签。常值函数 `P ∨ Q → Bool` 仍然存在。`Sum` 属于数据类型，可以按 `Sum.inl` 和 `Sum.inr` 返回不同的布尔值。

The motive of `Or.elim` is propositional. It cannot compute the tag this way, although a constant function is possible. With `Sum`, pattern matching can return different values for the two constructors.

</details>

### 7. 构造性与经典原理 · Constructive and classical reasoning

比较 `¬¬(P ∨ ¬P)` 与 `P ∨ ¬P`。要用 `dne : ∀ S : Prop, ¬¬S → S` 从前者得到后者，S 应是什么？和直接写 `Classical.em P` 有什么区别？

To turn `¬¬(P ∨ ¬P)` into `P ∨ ¬P` with `dne : ∀ S : Prop, ¬¬S → S`, what is S? How does that differ from invoking `Classical.em P`?

<details>
<summary>评分 · Scoring</summary>

S 是整个 `P ∨ ¬P`。从给定的全称假设推导，得到一个以该假设为参数的定理。直接调用经典库已经使用了需要推导的原则。可检查两种路线的 `#print axioms`。

Instantiate S with the whole disjunction. The derivation takes the given principle as a hypothesis. Directly appealing to the classical library already uses the principle to be derived. Compare the axiom reports.

</details>

### 8. 归纳假设 · Induction hypothesis

已知 `z : P 0`，还需要证明什么才能得到 `∀ n : Nat, P n`？执行 `cases n` 与 `induction n` 后，后继分支里各有什么？

With `z : P 0`, what else would establish `∀ n : Nat, P n`? Compare the successor cases of `cases n` and `induction n`.

<details>
<summary>评分 · Scoring</summary>

需要 `∀ k, P k → P (Nat.succ k)`。两者都会引入前驱 k，但归纳还给出 `P k` 的证明。要求学生指出在归纳步中实际使用归纳假设的位置。

The missing step is `∀ k, P k → P (Nat.succ k)`. Both introduce a predecessor k. Only induction supplies the hypothesis `P k`. Ask the student to identify exactly where it is used.

</details>

### 9. 存在性与依赖对 · Existentials and dependent pairs

给定 `P : A → Prop` 和 `B : A → Type`。在一般情形下，为什么可以从 `p : Σ a : A, B a` 投影出 `p.1 : A`，却不能单靠 `Exists.elim` 从 `h : ∃ a : A, P a` 返回 A 中的元素？

For `P : A → Prop` and `B : A → Type`, why can we project `p.1 : A` from `p : Σ a : A, B a` while `Exists.elim` alone cannot in general extract a value of A from `h : ∃ a : A, P a`?

<details>
<summary>评分 · Scoring</summary>

`Sigma` 是数据类型，有第一投影。`Exists.elim` 允许在证明另一个命题时局部使用见证。要区分这一点与用 `Classical.choose` 作非计算性选择。

`Sigma` is a data type with a first projection. `Exists.elim` permits local use of a witness in proving another proposition. Distinguish this from noncomputable selection by `Classical.choose`.

</details>

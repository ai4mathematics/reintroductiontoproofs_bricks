# 改编与数学核对 · Adaptation notes

[中英文目录](COURSE.md) · [158 关逐关审计](audit/README.md) · [原作](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)

## 来源和编号 · Source and numbering

Emily Riehl 的 [原版源码 cca2b5d](https://github.com/emilyriehl/ReintroductionToProofs/tree/cca2b5de08d5ac0f265e04013572605edec6cee4) 提供 17 个世界、21 条先修关系和 158 道启用的题。[等价世界](upstream/Game/Levels/EquivalenceWorld.lean) 未导入 L08_UnusedBossLevel。保留的原作文件见 [upstream](upstream) 和 [MIT 许可](upstream/LICENSE)。

原版编号由 [Game.lean](upstream/Game.lean) 和每个世界的 import 关系确定。[教学顺序](scripts/curriculum.mjs) 单独管理，原关卡仍使用形如 `proofs-16-3` 的 ID，新增关使用形如 `proofs-16-induction` 的 ID。目录把两套编号列在一起。原先六道原创热身保留 `warmup-*` ID 和独立进度。

Source IDs and the 21 prerequisite edges are stable. Added lessons have distinct IDs and titles. The map and course picker follow the new teaching order. The original files and English notes retain the source version's terminology, examples and controls. Follow the adapted bilingual lesson for the current exercise.

| 世界 | World | 原版 | 补充 | 现在 |
|---|---|---:|---:|---:|
| 1 类型 | Type | 7 | 0 | 7 |
| 2 函数 | Function | 10 | 2 | 12 |
| 3 蕴含 | Implication | 10 | 1 | 11 |
| 4 积类型 | Product | 10 | 0 | 10 |
| 5 合取 | Conjunction | 10 | 2 | 12 |
| 6 余积类型 | Coproduct | 8 | 0 | 8 |
| 7 析取 | Disjunction | 9 | 1 | 10 |
| 8 空类型 | Empty | 7 | 0 | 7 |
| 9 否定 | Negation | 11 | 2 | 13 |
| 10 经典逻辑 | Classical | 6 | 2 | 8 |
| 11 等式 | Equality | 11 | 1 | 12 |
| 12 布尔值 | Boolean | 9 | 1 | 10 |
| 13 量词 | Quantifier | 10 | 2 | 12 |
| 14 函数进阶 | Advanced Function | 16 | 2 | 18 |
| 15 类型等价 | Equivalence | 7 | 2 | 9 |
| 16 自然数 | Natural Numbers | 11 | 2 | 13 |
| 17 依赖类型 | Dependent | 6 | 2 | 8 |
| **总计** | **Total** | **158** | **22** | **180** |

## 学习路径 · Learning path

1. 函数世界先对函数求值，再交换参数、构造高阶复合。先比较 `f a b` 与 `(f a) b`，再对照 `A → B → C` 与 `A → (B → C)`。
2. 蕴含世界先证明蕴含，再练习使用蕴含。结合 Curry–Howard 对应，比较 `intro` 与 λ 抽象、`apply` 与函数应用。学生应能区分策略与证明项。
3. 否定和等式世界可以从空类型支线进入。复习链接补上分支中可能错过的合取、析取及逻辑等价。打开链接前，当前证明会随学习进度保存在本地。
4. 自然数世界先做模式匹配、定义相等和简单归纳。原 16-3 移至本世界第 11 关，在乘法按后继计算之后再综合归纳、析取和存在量词。

Function application precedes higher-order argument swapping. Implication introduction precedes elimination. Review links connect branches of the prerequisite graph. Parity now follows elementary induction, the addition laws and a calculation with `Nat.mul_succ`. The 22 added exercises isolate particular skills such as using the projections of `Iff`, constructing a right inverse by classical choice, and supplying the dependent components of a `Sigma` type.

## Lean 语法与判题 · Lean syntax and checking

- 策略名与 Lean 代码一致。每关展示正式声明与局部上下文。学生提交后可对照原始诊断。通关后可以查看 `#print brickChallenge` 和 `#print axioms brickChallenge` 的输出。所有策略卡示例都是可单独检查的 Lean 声明。
- 120 道命题题使用 `theorem`，60 道数据构造使用 `def`。构造上的教学要求可能比类型更具体。例如，类型族可以是常值函数。Lean 验证类型，通关总结再引导比较其他构造。
- 采用 Lean 的 `rw`、`funext`、`induction` 和 `rename_i`。与原版定制的改写操作不同，`rw` 可以自动关闭自反性目标。部分原来预先拆开的构造由学生用 `refine` 显式给出子目标。
- 判题环境以 Lean Init 为基础。课程的 `use w` 宏展开为 `refine (Exists.intro w ?_)`。自然数记号 `ℕ`、结构体 `Equiv` 和若干辅助定义由课程提供，详见 [前导声明](scripts/lean.mjs) 和 [参考库](scripts/reference.mjs)。数学上的 Π 类型在 Lean 中可写成 `(x : A) → B x`。
- 8 条原版 `DisabledTheorem` 限制按关生效。对直接引用待证结论的尝试，系统依据 Lean 打印的证明项和调用方式给出提示。允许通过反向改写证明对称性。这是教学规则，不能证明学生没有使用任意间接依赖。
- [经典逻辑原第 6 关](upstream/Game/Levels/ClassicalWorld/L06_BossLevel.lean) 将原讲义要求的额外原则显式化为 `dne : ∀ S : Prop, ¬ ¬ S → S`。保留原结论。此关以及双重否定排中律、可判定性两道补充关检查公理依赖，拒绝依赖 `Classical.choice` 的解法。
- 解法对照仅在通关后开放。参考证明不限定学生的变量名和步骤次序。作用域模板依据局部声明和类型产生建议，遇到复杂自定义项也可使用 Lean 输入。

The studio presents the Lean tactic names, full declarations and diagnostics. The worker checks 120 theorem goals and 60 data constructions. After solving a level, inspect your elaborated Lean term and its axiom report. A local macro provides `use`, and the course supplies its own `Equiv` structure and supplementary declarations.

The checker respects the eight original restrictions on directly using a theorem under study. Classical World 6 keeps the original conclusion and makes the intended assumption explicit. That exercise and the two constructive supplements on excluded middle and decidability reject proofs depending on `Classical.choice`. Alternate correct solutions are welcome. Previously solved levels retain their progress.

## 复验 · Verification

The build reads upstream declarations, checks the adapted reference steps and derives menu choices from the local contexts returned by Lean. The tests check source coverage, the vocabulary index, review links, successful and incomplete proofs, alternate solutions, diagnostics and interactive navigation. The in-memory student journeys use jsdom with the real Lean WebAssembly checker. They do not measure browser layout, touchscreen behavior or the learning outcomes of a live class.

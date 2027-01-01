# 教学与数学核对 · Teaching and mathematical review

## 范围 · Scope

原版源码版本为 [cca2b5d](https://github.com/emilyriehl/ReintroductionToProofs/tree/cca2b5de08d5ac0f265e04013572605edec6cee4)。[课程入口](upstream/Game.lean) 给出世界的导入顺序和先修关系。世界内的顺序由各世界入口的 import 决定。[等价世界](upstream/Game/Levels/EquivalenceWorld.lean) 未导入 L08_UnusedBossLevel，故不计入正式关卡。独立热身保留原有 warmup-* 标识，以便继续旧进度。

The main course uses the source imports and declared edges. The unused eighth file in Equivalence World is excluded. The separate warm-up course keeps its previous IDs. A previously saved session may reopen the last warm-up. Use the main course link in the README to enter the first world directly.

| 世界 | World | 关数 · Levels |
|---|---|---:|
| 1 类型 | Type | 7 |
| 2 函数 | Function | 10 |
| 3 蕴含 | Implication | 10 |
| 4 积类型 | Product | 10 |
| 5 合取 | Conjunction | 10 |
| 6 余积类型 | Coproduct | 8 |
| 7 析取 | Disjunction | 9 |
| 8 空类型 | Empty | 7 |
| 9 否定 | Negation | 11 |
| 10 经典逻辑 | Classical | 6 |
| 11 等式 | Equality | 11 |
| 12 布尔值 | Boolean | 9 |
| 13 量词 | Quantifier | 10 |
| 14 函数进阶 | Advanced Function | 16 |
| 15 类型等价 | Equivalence | 7 |
| 16 自然数 | Natural Numbers | 11 |
| 17 依赖类型 | Dependent | 6 |
| **总计** | **Total** | **158** |

## 设计取舍 · Design decisions

- **新手操作**　先读条件和目标，提示先讲推理再讲操作。下拉框提供错误选项，让学生根据类型判断。遇到局部变量名与模板不一致，可以改用「手动输入」或修改引入的名字。
- **数学表述**　区分命题和命题的证明、同一命题的证明相等和一般类型中的元素相等。更正经典逻辑第 4 关德摩根律连接词、量词世界第 6 关的量词顺序和作用域。说明至多一个元素的性质与 Lean 中声明为 Prop 的区别。
- **唯一改动形式前提的关卡**　[经典逻辑第 6 关](upstream/Game/Levels/ClassicalWorld/L06_BossLevel.lean) 原文要求从双重否定消去推出排中律。原题可直接调用经典库。现在明确给出 `dne : ∀ S : Prop, ¬ ¬ S → S`，保留结论，检查证明的公理依赖。直接或经其他引理使用 Classical.choice 的证明无法在这一关通关。
- **策略差异**　用 Lean 原生 rw、funext、induction 和 rename_i。rw 可能自动关闭自反性目标。部分原版自动建立的见证和构造字段改由学生用 refine 或 use 打开，便于观察每一个子目标。非命题目标作为定义检查，命题目标作为定理检查。
- **原作与改编**　完整英文介绍和原始提示可从讲义中查阅。原文中的按钮、策略、旧表述按历史版本保留。双语教学稿按数学内容改写，未把所有英文原始提示逐字翻译。正式目标和课程世界顺序由构建程序从源文件提取。

The Chinese and English lessons follow the same mathematical objectives. Their hints separate reasoning from controls, and the English source notes remain available for comparison. The adapted explanations correct the De Morgan connective, quantifier scope and order, and the distinction between a subsingleton and Lean’s Prop universe.

Classical World 6 explicitly assumes double-negation elimination for every proposition. The goal stays the same. This level rejects proofs depending on Classical.choice, including indirect uses. Other classical exercises retain classical reasoning. The WebAssembly version uses native rewrites, function extensionality and induction. Some witnesses that the original server introduced automatically now require a refine or use step.

## 复核方法 · Reproduction

[解析器](scripts/source.mjs) 读取原文件，[适配层](scripts/lean.mjs) 替换特定于 GameServer 的指令。[工具箱](scripts/toolbox.mjs) 使用 Lean 实际返回的局部上下文生成选项。[构建](scripts/build.mjs) 合并三份双语稿、[术语与定理](scripts/reference.mjs) 和原始讲义。原始参考解只用于构建与验证，不要求学生按相同顺序作答。

The checker accepts alternate valid solutions. [Proof tests](verify.mjs) reject incomplete attempts, placeholders and incorrect terms. [Navigation tests](navigation.test.mjs) inspect every map link. [Interaction tests](journey.test.mjs) drive controls in jsdom with real Lean WebAssembly. These tests cover the controls and proof semantics. They do not measure visual layout or learner comprehension.

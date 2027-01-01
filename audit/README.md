# 从第一次读懂目标到独立构造证明项

[中英文逐关目录](../COURSE.md) · [改编与验证](../ADAPTATION.md) · [教师追问](../Teacher.md)

三个审阅者交叉阅读了他人编写的关卡，分别覆盖 55、63、40 关。第二轮分别从学习路径、数学准确性、实际操作横向检查全部 158 关。记录用**原版世界号和关卡号**定位，页面上的教学位置可能不同。审计表记录初审时的发现及修正依据，控件和教学顺序在下一轮继续调整。

- [第 1–6 世界，55 关](worlds-01-06.md)　项、类型、函数、蕴含、积、合取和余积。
- [第 7–13 世界，63 关](worlds-07-13.md)　析取、空类型、否定、经典逻辑、相等、布尔值和量词。
- [第 14–17 世界，40 关](worlds-14-17.md)　函数进阶、等价结构、自然数和依赖类型。

## 审计后如何复验

| 检查点 | 发现 | 复验 |
|---|---|---|
| 看懂第一份证明 | 初学者可能会混淆声明 `P : Prop` 与证明项 `p : P` | 1-2 区分命题与证明，1-5 反过来要求构造命题。1-3 故意提交错误类型，再就地修改。 |
| 显示 Lean 实际语法 | 原控件用教学别名代替部分策略名，新策略卡甚至可能摘出当前答案 | 菜单显示原始策略名。独立示例逐项经过 Lean 检查。通关后可查学生提交的项与公理依赖。 |
| 改名与作用域 | 更换引入的变量名会使投影、模式和改写列表消失 | 使用自定义名字从头通关。检查两个不同分支重用同名变量以及 lambda 内的绑定。 |
| 分支预览 | 显示第二个目标时仍会向第一个目标提交 | 预览时禁用追加，提供返回入口。4-1 复验两个分支的类型不同。 |
| 匿名变量 | `cases` 引入带 ✝ 的局部变量，不能直接按普通名字引用 | 13-5 走 `cases`、`rename_i` 和 `use` 的替代路线。10-4 同样检查分类和命名。 |
| 部分应用 | `f a` 已经符合函数目标，但菜单强制再填一个参数 | 2-6 在只填入第一个参数后提交，检查得到的项确为 `f a`。 |
| 归纳和改写 | 学生可以直接引用本关要推导的定理 | 恢复 8 条原作限制。检查直接引用、点记号、归纳解和反向 `rw`，验证后续参考库能实际解析相关名称。 |
| 从给定原则推理 | 10-6 能直接调用经典结论，不能据此判断学生是否会推导 | 显式给出 `dne`。比较直接调用 `Classical.em` 和仅从假设推导的公理依赖。 |
| 调整路径 | 各支线学习进度可能不同。早期奇偶性证明同时要求多种尚未练熟的规则 | 保留世界依赖，提供指向先前课程的复习链接。先练独立归纳步和乘法递归方程，再综合证明奇偶性。 |

## 22 道补充练习

选择标准是学生在下一关需要同时处理几个尚未单独练习的概念。每道补充题有正式 Lean 声明、双语讲解和独立进度。具体插入点和可点击题目见[目录](../COURSE.md)。

| 世界 | 练习 | 要检查的能力 |
|---|---|---|
| 2 | 嵌套函数应用、应用与箭头的结合性 | 分清 `g (f x)`、`f a b`、`A → B → C` 的语法树。 |
| 3 | 蕴含引入与消去 | 把函数复合与 Curry–Howard 对应联系起来。 |
| 5 | 合取投影、逻辑等价消去 | 从给定的证明项选择投影和 `Iff.mp` 或 `Iff.mpr`。 |
| 7 | 析取消去 | 用两条分支得到同一个命题，区分 `Or` 和 `Sum`。 |
| 9 | 从 False 构造数据、排中律的双重否定 | 掌握空消去，区分可构造的双重否定与经典排中律。 |
| 10 | 可判定性、全称实例化 | 区分 `Decidable P` 与任意命题的经典判定，能将整个命题作为实参。 |
| 11 | 沿等式传递 | 在指定假设中 `rw`，追踪假设类型的变化。 |
| 12 | 存在引入 | 分清见证和证明该见证满足性质的证明项。 |
| 13 | 存在消去、量词次序 | 在命题中局部使用见证，在 Bool 上构造交换量词失败的反例。 |
| 14 | 经典选择构造右逆、由复合等式得到左逆 | 分开练选择与单射，比较 `funext` 和 `congrFun` 的方向。 |
| 15 | 恒等等价、结构体字段投影 | 对应 `Equiv` 的四个字段，读取逆律证明。 |
| 16 | 归纳原理、自然数乘法计算 | 区分基础情形、归纳步及定义相等。 |
| 17 | 布尔指标上的依赖函数、构造依赖对 | 给每个输入构造正确类型的输出，理解 `Sigma.snd` 的类型依赖。 |

## 阅读说明中的数学断言

[Checks.lean](Checks.lean) 单独检验了正文和总结里用到的反例，包括倒置蕴含、从积的交换性误推函数可逆、用析取的证明计算标签、德摩根律、量词换序和截面之间的映射。可以运行 `npm run test:native`，也可以直接在项目中执行 `lean audit/Checks.lean`。

## 对照 Lean 给出的公理报告

可以让学生先预测，再在通关后打开 `#print axioms brickChallenge`。下表是参考解的实际依赖，换一种证明项时结果可能不同。

| 关卡 | 参考证明的公理依赖 | 要讨论的区别 |
|---|---|---|
| [双重否定排中律](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-9-notNotEM&lang=zh&mode=blocks) | 无 | 在构造性逻辑中可以证明排中律的双重否定。 |
| [可判定性](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-decidable&lang=zh&mode=blocks) | 无 | 题目给出了 `Decidable P`。 |
| [经典反证法](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-1&lang=zh&mode=blocks) | `propext`、`Classical.choice`、`Quot.sound` | 这里直接调用了经典库。 |
| [由双重否定消去推导排中律](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-6&lang=zh&mode=blocks) | 无 | `dne` 是定理的显式前提。“无公理依赖”不代表无条件证明了排中律。 |
| [构造右逆](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-14-rightInverse&lang=zh&mode=blocks) | `Classical.choice` | 此处通过存在证明选择原像。 |
| [函数外延性](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-14-13&lang=zh&mode=blocks) | `Quot.sound` | 函数外延性与定义相等不同。 |
| [类型论中的选择](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-17-6&lang=zh&mode=blocks) | 无 | 依赖对携带具体见证，可以投影得到函数。 |

## 验证边界

审计通过阅读源码、核对证明状态和执行自动化测试完成。界面测试使用 jsdom 和真实 Lean WebAssembly，不声称进行过真人试学、实际浏览器排版或触屏测试。选择器通过名称和 Lean 提供的类型生成建议。它不承担证明判断，复杂自定义表达式仍可直接输入 Lean。证明的可接受性由 Lean 和已列出的练习规则共同判定。

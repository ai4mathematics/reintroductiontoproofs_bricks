# Ring Theory · 厦门大学抽象代数考前训练

教师设计稿 · Lean4Bricks · 25 关

正式训练按原卷大题计数。期末 A 卷 7 题，2609 作业 13 题。下文先列正式训练，再说明从中提取的五个教学关。学生实际从 World 0 进入。每关末尾附原题 TeX，保留原文件宏、分值和小问。教师路线含答案，学生默认只见题面和当前目标。

## 关卡约定

- 每道大题对应一个地图节点。多个小问合成一个证明，全部完成后通关。草稿按关保存。
- 下表为教师备课路线。实际关卡采用[逐关定理表](ring-reference.md)中的前提与证明规则，题目原文见附录。部分分类题要求证明给出的分类正确且无遗漏。
- 课本结论和部分坐标、代表元、次数等性质作为 Lean 局部假设提供。底层结构没有全部独立构造。Lean 验证在这些前提下的推理。没有额外声明全局公理。
- 仅在学生点击「获取提示」后给出思路，再按需示范下一块。代码模式同样限制本关可用的策略。具体计算可按关使用 `decide`。1-1 可用 `simp` 化简目标，也可用 `simp at h` 化简自己选定的假设。不开放 `simp at *`、`norm_num`、`ring`、`omega`、`aesop` 或 `grind`。

## 入门关卡的设计与验收

1. 先写学生应当作出的数学选择，再确定工具箱。参考证明只是一条可行路线，不能据此隐藏其他已提供的基础策略。只在存在目标时显示对应的输入框。
2. 在出现前解释新对象，给出数学条件和符号对应。数学定义放在本关参考的源码之前。给出判据的同时保留从定义推理的入口。
3. 多条路线用同一个 Lean 命题验收。检查错误候选、非标准正确解、草稿恢复和不同难度的输入，不靠比对参考代码判定学生对错。

### 1-1 第二问的三条路线

先独立给出候选正整数 k，再验证第 k 步回到零和所有更早的正整数步数都不能回到零。下表是教师备课参考，不会在进入关卡时自动提示。

| 数学选择 | 学生要说明的理由 | 本关可用的规则 |
|---|---|---|
| 余数表 | 各项确实是对应步数的第二坐标，且其中没有 0 | `checkEarlier` |
| 逐个排除 | 将小于 m+1 的正整数分为 m 和小于 m 的正整数，递减到 1 | `excludeLast`、`belowOne` |
| 整除与范围 | 第 j 步返回等价于 6 整除 2j。若 2k ≤ 6，则 0 < j < k 时有 0 < 2j < 6 | `zero_iff_dvd`、`belowModulus` |

### 1-2 的两条路线

用子环判据一次得到四个目标，或者从子环定义逐层拆开。学生给出坐标后，可用坐标运算定理直接证明，也可改写后按定义核对等式。教师可追问为什么验证减法封闭足以处理加法逆元和加法。

## World 1 · Rings and integral domains｜环与整环

| 关卡与来源 | 教师路线与通关要求 | 关键积木 | 首次提示 |
|---|---|---|---|
| 1-1 直积环中的周期 · HW9 第4题 | 自选第一项非零的数对排除统一的正整数。独立填写周期，自选方法证明最小性。自选两个不同元素并验证三倍相等。通关后用两者的差解释为何不能消去 3。 | `have`、`simp at`、`rw`、`contradiction`、`Exists.intro`、`decide` | 两个坐标中，哪个能排除所有正整数？ |
| 1-2 高斯整数成环 · 期末二 | 用子环判别法。给出零、单位元、差和积的整数坐标。乘法须亲自给出 $ac-bd,ad+bc$，用复数坐标公式验证。 | `And.intro/Iff.intro`、`obtain`、`Exists.intro` | 要证明乘积还在集合里，需要给出哪两个整数？ |
| 1-3 范数与不可约元 · HW10 第1题 | 由素数范数排除零元和单位。任取分解，改写范数乘法公式，用素数的因子性质和范数为一的单位判据讨论两个因子。 | `intro`、`rw`、`cases`、`Or.inl/Or.inr` | 分解原元素后，范数给出了什么整数等式？ |
| 1-4 分母为二的幂 · HW9 第7题 | 通分证明差封闭并验证乘法及单位。若 3 可逆会得到 $3m=2^k$。建立分式到有理数的自然嵌入，利用整数包含关系证明像为全体有理数。 | `obtain`、`Exists.intro`、`have`、`apply` | 分式域中新允许的分母与原环里的分母有什么区别？ |

## World 2 · Ideals and quotients｜理想与商环

| 关卡与来源 | 教师路线与通关要求 | 关键积木 | 首次提示 |
|---|---|---|---|
| 2-1 整数环的理想 · HW11 第5题 | 分开 $n=0,1$ 和合数情况。素理想用整除定义，极大理想用整数理想的包含与反向整除。两条充要条件都要完成。 | `And.intro/Iff.intro`、`by_cases`、`Exists.intro` | 零理想和单位理想各满足哪些定义？ |
| 2-2 极大理想与域 · 期末四 | 正向先证商环非平凡，再由 $a\notin I$ 推出 $I+(a)=R$，从 1 的表示读取逆元。反向从商域中取逆元，证明任何严格包含 $I$ 的理想都含 1。 | `And.intro/Iff.intro`、`obtain`、`Exists.intro`、`rw` | 非零剩余类对应的代表元有什么性质？ |
| 2-3 求值映射 · HW11 第6题 | 验证保运算，用常数多项式证满。以余式定理求核 $(x-a)$。用第一同构定理与 2-2 证极大性，最后排除严格包含它的真理想。 | `Exists.intro`、`And.intro/Iff.intro`、`apply`、`exact` | 哪种多项式能在给定点取任意指定值？ |
| 2-4 互素理想的积与交 · 期末五 | 双包含。对有限和归纳，用吸收性证明每一项同时属于两个理想。反向取 $1=a+b$，将交中元素 $x$ 写成 $ax+xb$，分别给出积理想见证。 | `induction`、`obtain`、`rw`、`apply` | 为什么从一个乘积推广到积理想还差一步？ |

## World 3 · Homomorphisms and modules｜同态与模

| 关卡与来源 | 教师路线与通关要求 | 关键积木 | 首次提示 |
|---|---|---|---|
| 3-1 改变求值映射的陪域 · HW11 第7题 | 在 $-2$ 求值。证明像为整数环，核为题设理想。由商环为整环证素，由商环不是域否定极大性。 | `have`、`Exists.intro`、`apply` | 与 2-3 相比，求值结果现在落在哪个环？ |
| 3-2 八阶循环模 · HW11 第8题 | 列出由 $0,4,2,1$ 生成的四个子模，以循环群子群分类证明无遗漏。仅由 4 生成的子模为单模。对其余逐一说明。 | `Exists.intro`、`cases`、`decide` | 哪些加法子群也对整数倍封闭？ |
| 3-3 环作为自身的模 · HW11 第9题 | 对应子模与理想。单模方向从非零元生成的理想取逆元。域方向用非零理想含 1 排除非平凡真子模。 | `And.intro/Iff.intro`、`obtain`、`Exists.intro` | 非零元素生成的子模能有多大？ |
| 3-4 不可约模间的同态 · 期末六 | 按同态是否为零分支。非零时分别排除核为全模、像为零模，得到单射与满射，再合成同构。 | `by_cases`、`Or.inl/Or.inr`、`have`、`apply` | 定义域与陪域的单性分别用在哪里？ |

## World 4 · Polynomials and finite fields｜多项式与有限域

| 关卡与来源 | 教师路线与通关要求 | 关键积木 | 首次提示 |
|---|---|---|---|
| 4-1 三次不可约多项式 · HW13 第1题 | 从首一三次式出发，在 0 和 1 处逐次排除。提交 $x^3+x+1$ 和 $x^3+x^2+1$，用三次多项式根判据证明没有遗漏。 | `by_cases`、`rw`、`decide` | 三次多项式可约时必有几次因子？ |
| 4-2 四元域 · 期末七 | 验证二次式无根，推出商环为域。用余式唯一性计数。设 $u$ 为 $x$ 的类，逐个提交非零元的逆元，验证 1 自逆、$u$ 与 $u+1$ 互逆。 | `apply`、`Exists.intro`、`rw`、`decide` | 在商环里可以怎样改写 $u^2$？ |
| 4-3 三次商域 · HW11 第1题 | 用有理根判据与三次判据，或选素数 2 验证 Eisenstein 条件。用带余除法得到次数小于三的代表元，给出三个系数。 | `apply`、`obtain`、`Exists.intro`、`rw` | 对任意代表元除以模多项式后，哪一部分在商里消失？ |
| 4-4 有限域上的根 · HW13 第3题 | 分零与非零，由乘法群的阶推出 $a^q=a$。说明各根互异，比较首一性与次数，使用根数界或因式定理完成等式。 | `by_cases`、`rw`、`apply` | 两个多项式在有限域上取值相同，为什么还需要次数信息？ |

## World 5 · Extensions and automorphisms｜域扩张与自同构

| 关卡与来源 | 教师路线与通关要求 | 关键积木 | 首次提示 |
|---|---|---|---|
| 5-1 极小多项式 · HW12 第1题 | 从最低次数定义出发，带余相除，代入 $u$，假设余式非零导出次数矛盾。提交整除见证。 | `obtain`、`rw`、`by_cases`、`Exists.intro` | 若余式也以 $u$ 为根，它可能非零吗？ |
| 5-2 素数次扩张 · HW12 第10题 | 对 $F⊆F(u)⊆E$ 用塔式公式。排除中间域对底域次数为一，推出顶层次数为一并转回域相等。 | `have`、`apply`、`cases` | 素数分成两个正整数的积时，哪一项不能是 1？ |
| 5-3 两个扩张次数 · 期末八 | 引用 4-3 得第一个次数为 3。用基 $1,α,α^2$ 的线性无关性排除 $α+α^2∈ℚ$，用 5-2 得第二个次数也是 3。 | `have`、`apply`、`rw` | 第二问一定要重新求极小多项式吗？ |
| 5-4 整系数多项式环的自同构 · 期末九 | 保留五问，详见下方。以整关保存草稿，最后一问通过后点亮整关。 | `induction`、`rw`、`Exists.intro`、`And.intro/Iff.intro`、`apply` | 一个自同构在整数和 $x$ 上的取值能决定多少信息？ |

### 5-4 的五个检查点

1. 从保单位与加法出发，对自然数归纳，再处理负整数。
2. 由系数固定得代入公式。对逆映射同样处理，先排除常值，再由复合次数相乘推出一次。比较一次项得斜率为整数单位。
3. 验证代入保加法、乘法、单位，并构造双侧逆。允许引用代入运算的一般性质。
4. 验证题给下三角矩阵与参数的一一对应、保乘法和双射。先在 $x$ 上计算复合，再与矩阵乘积逐项比较，注意顺序。
5. 提交 $σ_{a,b}^{-1}=σ_{a,-ab}$ 与 $σ_{c,d}∘σ_{a,b}=σ_{ac,ad+b}$，分别验证。允许复用第三、四问已证等式。

## World 0 · ITP introduction

五关使用正式题的局部步骤和简化逻辑练习，单独计数。每关先展示当前假设与目标，再由学生放入积木。已提供的上下文和定理属于教学支架，不作为学生已证明的整题结果。

| 关卡 | 学生操作与反馈 | 迁移位置 |
|---|---|---|
| 0-1 看懂目标 | 用 `apply And.intro` 分开三个任务。用 `rfl` 检查第一投影，用 `exact h` 引用假设，再用 `decide` 核验余数。 | 1-1、3-2、4-2 |
| 0-2 等式改写 | 取 2-4 中 $h:a+b=1$。目标 $x=x(a+b)$，先 `rw [h]`，再 `rw [mul_one]`。第二屏目标 $x⋅1=x⋅(a+b)$，只用 `rw [← h]`。放置前高亮被替换的子式。 | 1-3、2-4、4-2 |
| 0-3 用 intro 引入变量和假设 | 对任意环元素 s、t，若 s∈I 且 t∈I，证明 s+t∈I。用同一块 `intro` 依次引入变量 s、t 和假设 hs、ht。然后用 `apply addMem` 和两次 `exact`。 | 1-1、1-2、2-4、3-3 |
| 0-4 逻辑连接词与排中律 | 证明 $(Q∧(P∨¬P))↔Q$。用 `Iff.intro`、`And.intro` 组织目标。`by_cases hp : P` 使用排中律，两个分支分别用 `Or.inl` 与 `Or.inr` 引入析取。 | 3-4、4-4、5-1 |
| 0-5 有限和归纳 | 取 2-4 的有限和步骤。设每项 $t_i∈I$，前缀和满足 $S(0)=0$、$S(n+1)=S(n)+t_n$。证明所有 $S(n)∈I$。对 $n$ 做 `induction`。零支改写后引用零元性质，后继支改写后应用加法封闭，分别引用归纳假设和第 $n$ 项条件。 | 2-4、5-4 第1问 |

### 正式关卡的新增操作

1-1 用 `have h1 := h (1,0)` 保存特例，用 `simp at h1` 得到 n = 0，再用 `rw [h1] at hn` 得到 0 < 0，用 `contradiction` 结束第一问。第二问自行输入周期；若选列举法，再填写此前各步的余数。第三问两次使用空白「给出」积木填写数对，系统生成 `apply Exists.intro`。1-2 用 `obtain` 提取已有坐标，所求坐标由学生填写。1-3 用 `obtain` 拆析取，比较 0-4 的主动分类。2-1 用 `have` 保存中间结论。2-4 用 `clear` 移去已使用的条件，避免干扰归纳。5-4 用辅助定理 `establish` 把中间结论拆为可逐行完成的子目标。

## 附录 · 原题源码

期末来自 2509_Abstract_Algebra_Final_A_Problems.zip。HW 来自 Overleaf Projects (13 items).zip 下的 2609-Abstract Algebra-HW 系列。按 main.tex 外层 enumerate 编号提取，略去题间分页及答题留白。题内简写沿用原文件。

### 1-1 · HW9 第 4 题

```tex
\item 设 $R=\Z\times(\Z/6\Z)$.
\begin{enumerate}
    \item 是否存在正整数 $n$, 使得对所有 $b\in R$ 都有 $nb=0$？
    说明理由。
    \item 求元素 $a=(0,2+6\Z)$ 在加群 $(R,+)$ 中的周期。
    \item 在 $R$ 中找出两个不同的元素 $x,y$, 使得 $3x=3y$.
\end{enumerate}
```

### 1-2 · 期末 A 卷 第 2 题

```tex
\item （5分）设$\mathbb{Z}[i]=\{a+bi\mid a,b\in\mathbb{Z}\}$，其中$i^2=-1$. 证明集合$\mathbb{Z}[i]$在复数加法和乘法下构成一个环。
```

### 1-3 · HW10 第 1 题

```tex
\item 设$\alpha=m + n \sqrt{-1}$是Gauss整数环$\mathbb{Z}[\sqrt{-1}]$中元素， 且$m^2 + n^2$是素数。证明：$\alpha$是$\mathbb{Z}[\sqrt{-1}]$中的不可约元。
```

### 1-4 · HW9 第 7 题

```tex
\item 设 $S=\{m/2^k\mid m\in\Z,\ k\in\Z,\ k\geq 0\}\subseteq\Q$.
\begin{enumerate}
    \item 证明 $S$ 是 $\Q$ 的子环，并判断 $3$ 在 $S$ 中是否可逆。
    \item 将 $S$ 的分式域自然嵌入 $\Q$ 中，描述其像并说明理由。
\end{enumerate}
```

### 2-1 · HW11 第 5 题

```tex
\item 设$n$为非负整数。 证明：
\begin{enumerate}
  \item $n\Z$为$\Z$的素理想当且仅当$n=0$或$n$为素数。
  \item $n\Z$为$\Z$的极大理想当且仅当$n$为素数。
\end{enumerate}
```

### 2-2 · 期末 A 卷 第 4 题

```tex
\item （10分） 设$R$是带单位元1的交换环，$I$是$R$的理想。证明： $I$是$R$的极大理想当且仅当$R/I$是域。
```

### 2-3 · HW11 第 6 题

```tex
\item 设$a\in F$，定义映射
$
\varphi:F[x]\longrightarrow F,
f(x)\longmapsto f(a).
$
\begin{enumerate}
  \item 证明$\varphi$为满的环同态.
  \item 求$\ker\varphi$.
  \item 证明$(x-a)$为$F[x]$的极大理想.
  \item 证明任意包含$(x-a)$的真理想$I$均满足$I=(x-a)$.
\end{enumerate}
```

### 2-4 · 期末 A 卷 第 5 题

```tex
\item （10分）设$R$是带单位元的交换环， $I, J$为$R$的理想。记$I+J=\{a+b \mid a\in I, b\in J\}$, $IJ=\{\sum_{\text{有限和}}a_ib_i\mid a_i\in I, b_i\in J\}$. 证明： 若$I+J=R$. 则$IJ=I\cap J$.
```

### 3-1 · HW11 第 7 题

```tex
\item 
设 \(\mathbb{Z}[x]\) 为整数系数多项式环。

\begin{enumerate}
  \item 证明
\(
I=\{\,f(x)\in \mathbb{Z}[x]\mid f(-2)=0\,\}
\)
是 \(\mathbb{Z}[x]\) 的一个素理想。

\item  \(I\) 是 \(\mathbb{Z}[x]\) 的极大理想吗？



(\textit{提示：} 考虑环同态
\(
\Phi:\mathbb{Z}[x]\longrightarrow \mathbb{Z},  \Phi(f(x))=f(-2).
\))
\end{enumerate}
```

### 3-2 · HW11 第 8 题

```tex
\item 将$\Z/8\Z$视为$\Z$-模，求其所有子模，并判断其中哪些子模是单$\Z$-模，说明理由。
```

### 3-3 · HW11 第 9 题

```tex
\item 
设$R$为带单位元$1\neq0$的交换环。
证明$R$作为$R$-模是单模当且仅当$R$为域。
```

### 3-4 · 期末 A 卷 第 6 题

```tex
\item （10分）  设$R$为带单位元的环， $M, N$ 都是不可约 $R$-模，$f$ 是从 $M$ 到 $N$ 的模同态，证明：或者 $f = 0$，
或者 $f$ 是同构。
```

### 4-1 · HW13 第 1 题

```tex
\item 试求出域$\mathbb Z_2$上的全部三次不可约多项式。
```

### 4-2 · 期末 A 卷 第 7 题

```tex
\item （10分）设$\mathbb{Z}_2=\mathbb Z/2\mathbb Z$为有限域。令$\mathbb{Z}_2[x]$是域$\mathbb{Z}_2$上的多项式环，记$I=(x^2+x+1)$是由$x^2+x+1\in\mathbb{Z}_2[x]$生成的理想。
\begin{enumerate}  [label={(\arabic*)\ }, labelsep=0pt]
  	\item
  	   证明：商环$\mathbb{Z}_2[x]/I$是域。这个域有多少个元素？
  	\item 分别求$\mathbb{Z}_2[x]/I$中所有非零元的逆元。
  \end{enumerate}
```

### 4-3 · HW11 第 1 题

```tex
\item 记$p(x)=x^3-2$. 证明：$p(x)$是$\mathbb Q[x]$中不可约多项式且域$\mathbb Q[x]/(p(x))$中的元素形如$(a_0+a_1x+a_2x^2)+(p(x))$, 其中$a_0, a_1, a_2\in \mathbb Q$.
```

### 4-4 · HW13 第 3 题

```tex
\item 设$\F=\{a_1, a_2, \cdots, a_q\}$是$q$阶有限域。证明：在$\F[x]$中有$$x^q-x=(x-a_1)(x-a_2)\cdots(x-a_q).$$
```

### 5-1 · HW12 第 1 题

```tex
\item 设$u$是域$F$上的代数元, 其极小多项式为$m_u(x)$。
证明：对任意$f(x)\in F[x]$, 若$f(u)=0$, 则$m_u(x)\mid f(x)$.
```

### 5-2 · HW12 第 10 题

```tex
\item 设$E, F$是域，且$[E:F]=p$, 其中$p$为素数。
证明：对任意$u\in E\setminus F$, 均有$E=F(u)$.
```

### 5-3 · 期末 A 卷 第 8 题

```tex
\item （10分） 设$\alpha = \sqrt[3]{2}$. 
\begin{enumerate}  [label={(\arabic*)\ }, labelsep=0pt]
  	\item
  	   求域扩张的次数 $[\mathbb{Q}(\alpha): \mathbb{Q}]$.
  	\item 求域扩张的次数 $[\mathbb{Q}(\alpha+\alpha^2): \mathbb{Q}]$.
  \end{enumerate}
```

### 5-4 · 期末 A 卷 第 9 题

```tex
\item  （15分）
考虑整数系数多项式环 $\mathbb Z[x]$ 及其自同构群 $\mathrm{Aut}(\mathbb Z[x])$. 设 $\sigma\in \mathrm{Aut}(\mathbb Z[x])$.
\begin{enumerate}  [label={(\arabic*)\ }, labelsep=0pt]
    \item  证明：$\sigma\big|_{\mathbb Z}=\mathrm{id}_{\mathbb Z}$, 即$
\sigma(n)=n,\ \forall\, n\in\mathbb Z.$

   \item  证明：$\sigma(x) = ax + b$，其中 $a \in \{1, -1\}, b \in \mathbb{Z}$；并由此说明对任意 $f(x) \in \mathbb{Z}[x]$，均有 $\sigma(f(x)) = f(ax + b)$. 
    \item 证明：对任意 $a \in \{1, -1\}, b \in \mathbb{Z}$，映射
    \[
    \sigma_{a,b}: \mathbb{Z}[x] \to \mathbb{Z}[x], \quad f(x) \mapsto f(ax + b)
    \]
    是环 $\mathbb{Z}[x]$ 的自同构。
    \item 考虑由二阶整数矩阵构成的群$ M = \left\{ \begin{pmatrix} a & 0 \\ b & 1 \end{pmatrix} \in M_{2}(\mathbb{Z}) \;\middle|\; a \in \{1, -1\}, b \in \mathbb{Z} \right\} $其运算为通常的矩阵乘法。证明映射$$ \psi: \mathrm{Aut}(\mathbb{Z}[x]) \to M, \quad \sigma_{a,b} \mapsto \begin{pmatrix} a & 0 \\ b & 1 \end{pmatrix} $$是从自同构群 $\mathrm{Aut}(\mathbb{Z}[x])$ 到矩阵群 $M$ 的一个群同构。
    \item   设$\sigma_{a,b}, \sigma_{c,d} \in \mathrm{Aut}(\mathbb{Z}[x])$，其中 $a, c \in \{1, -1\}, b, d \in \mathbb{Z}$.
    求出 $\sigma_{a,b}^{-1}$ 的具体形式，并计算复合映射 $\sigma_{c,d}\circ\sigma_{a,b}$，从而写出该群的运算规律。
\end{enumerate}
```

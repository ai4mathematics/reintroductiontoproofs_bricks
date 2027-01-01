# Reintroduction to Proofs · 证明再入门

**[从第一关开始](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&mode=blocks&lang=zh) · [Play in English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&mode=blocks&lang=en) · [中文地图](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&map=1&lang=zh) · [World map](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&map=1&lang=en)**

本课程改编自 Emily Riehl 的 [Reintroduction to Proofs](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)。17 个世界共 **180 关**，包含全部 158 道原题和 22 道标为「补充」的新题。每关提供中英文讲解、分层提示和通关总结。可以用积木、逐行 Lean 或完整的 Lean 编辑器证明同一目标。

This adaptation of [Emily Riehl’s game](https://github.com/emilyriehl/ReintroductionToProofs) includes all 158 original exercises and 22 supplementary ones in 17 worlds. Choose Chinese or English, then work with bricks, line-by-line Lean or a Lean editor. Lean WebAssembly checks the terms on the learner's device.

[按关卡查找 · Course index](COURSE.md) · [逐关审计 · Teaching review](audit/README.md) · [改编与数学核对 · Adaptation notes](ADAPTATION.md) · [教师追问 · Questions for teachers](Teacher.md)

## 第一次读 Lean · Reading Lean for the first time

在局部上下文中，`a : A` 表示项 `a` 具有类型 `A`。目标 `⊢ A` 要求构造一个具有这个类型的项。如果 `P : Prop`，类型为 `P` 的项就是证明项。声明 `P` 和证明 `P` 是两件事。

- 积木上直接显示 Lean 策略名。用 `exact` 时，点击名字选择一个项，悬停或点击右箭头展开函数参数。填好后点积木加入证明。
- `apply` 从当前目标倒推。若产生多个子目标，先解决第一个。切换到其他分支只会预览，不会向错误的目标提交。
- 可以查看完整 Lean 声明和诊断。通关后展开 `#print` 和 `#print axioms` 输出，检查 Lean 生成的项及其公理依赖。选择「另试一解」会保留先前的证明。

In the local context, `a : A` is a typing judgment. The goal `⊢ A` asks for a term of that type. If `P : Prop`, a term of type `P` is a proof of `P`. Declaring a proposition does not prove it.

- Bricks use Lean tactic names. In `exact`, click a term directly or expand a function to supply arguments. Click the brick to submit it.
- With `apply`, work backwards from the goal. Solve the first subgoal before moving to the next. Other branches are read-only previews.
- Inspect Lean's declaration and diagnostic text. After solving the level, check `#print` and `#print axioms` for your own term. “Try another proof” keeps your previous attempt.

## 选几道试试 · Try a topic

| 主题 | 中文 | English |
|---|---|---|
| 函数应用 | [嵌套应用](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-2-nested&mode=blocks&lang=zh) | [Nested application](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-2-nested&mode=blocks&lang=en) |
| Curry–Howard | [蕴含引入与消去](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-3-curryHoward&mode=blocks&lang=zh) | [Introduction and elimination](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-3-curryHoward&mode=blocks&lang=en) |
| 经典逻辑 | [从双重否定消去推导排中律](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-6&mode=blocks&lang=zh) | [Deriving excluded middle](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-6&mode=blocks&lang=en) |
| 自然数 | [归纳原理](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-16-induction&mode=blocks&lang=zh) | [Induction](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-16-induction&mode=blocks&lang=en) |
| 依赖类型 | [依赖对](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-17-sigma&mode=blocks&lang=zh) | [Dependent pairs](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-17-sigma&mode=blocks&lang=en) |

[可选热身](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-1&lang=zh&mode=blocks) · [Optional practice](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-1&lang=en&mode=blocks) — 以前的六道原创热身题单独计进度。The six original warm-ups have their own progress count.

## 来源与许可 · Credit and licensing

[原版源码](https://github.com/emilyriehl/ReintroductionToProofs/tree/cca2b5de08d5ac0f265e04013572605edec6cee4) 的课程文件保留在 [upstream](upstream)，附[原版 MIT 许可](upstream/LICENSE)。原题的「原作讲义」保留了英文介绍与原始提示，积木版双语教学文字另行修订。原题标识不随重排而变，原链接和学习记录继续可用。

The original English notes and hints are available from the original levels' menus. The English and Chinese course texts are teaching adaptations. The [MIT notice](upstream/LICENSE) for Emily Riehl’s original game also ships as [LICENSE-original](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/LICENSE-original). [Lean4Bricks](https://github.com/ai4mathproject/lean4bricks) uses [GPL-3.0](LICENSE).

## Build and test

Use Node 24 and elan. The first build fetches checksummed WebAssembly assets. The game itself runs entirely in the browser.

```sh
npm ci
npm test
npm run test:native
npm run test:journey
npm run test:defaults
```

- `npm run build` checks the reference and alternate solutions and builds the static site in dist/.
- `npm test` builds, verifies the curriculum, glossary and restrictions, checks both language versions and tests error recovery with the built interface.
- `npm run test:native` checks the independent counterexamples and re-elaborates every solution with `autoImplicit` disabled.
- `npm run test:defaults` follows 22 routes involving multiple binders or branches, accepting the names suggested by the interface.
- `npm run test:journey` exercises the 180 lessons in both languages, then repeats with custom local names. For a single case after building, try `node journey.test.mjs en 11-transport`.
- If changing the order or titles, rebuild and run `npm run catalog` before verifying the index.
- Publish the contents of dist/ including .nojekyll over HTTPS. The bundled service worker provides isolation on GitHub Pages. A browser supporting shared WebAssembly memory is required.

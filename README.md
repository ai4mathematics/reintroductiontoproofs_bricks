# Reintroduction to Proofs · 证明再入门

**[开始中文版](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&mode=blocks&lang=zh) · [Play in English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&mode=blocks&lang=en) · [中文地图](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&map=1&lang=zh) · [World map](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-1-1&map=1&lang=en)**

本课程改编自 Emily Riehl 的 [Reintroduction to Proofs](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)。保留原版 17 个世界、158 关的导入顺序和 21 条先修关系。每关都有中英文讲解、两层提示、错误反馈与通关总结。打开题目旁的更多菜单，可对照原版英文讲义、原作提示和源码。

This bilingual adaptation of [Emily Riehl’s game](https://github.com/emilyriehl/ReintroductionToProofs) follows the original 17 worlds, 158 active levels and 21 prerequisite links. Each lesson includes an introduction, two hints, error guidance and a conclusion in Chinese and English. The lesson menu also includes the original English notes and source link.

## 第一次做证明 · Your first proof

读 `a : A` 时，左边是对象的名字，右边是它的类型。看 `⊢` 右边的目标，再看已有的条件。选好参数后点积木，Lean 会检查这一步。第一次点「获取提示」看推理，第二次看操作。出错后可以修改那一行或点「撤销」。

In `a : A`, the name is on the left and its type is on the right. Compare the goal after `⊢` with what you have. Choose the arguments and click a brick to add the step. Ask for a hint once for the reasoning and again for the controls. Edit a placed brick or undo the last step to try again.

- [函数复合 · Compose functions](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-2-4&mode=blocks&lang=zh) — 在 exact 下拉菜单中悬停或点右箭头展开函数的参数。Hover or tap the arrow to fill an argument.
- [从双重否定消去推出排中律 · Classical principles](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-10-6&mode=blocks&lang=en) — 用题目给出的原则完成推导。Use the principle supplied in the exercise.
- [依赖类型终关 · Dependent types finale](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=proofs-17-6&mode=blocks&lang=zh)
- [可选热身](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-1&lang=zh&mode=blocks) · [Optional practice](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-1&lang=en&mode=blocks) — 六道原创练习单独计进度。Six original warm-ups with a separate progress count.
- [教师用理解检查题 · Follow-up questions for teachers](Teacher.md)

## 改编与来源 · Adaptation and credit

[源版本](https://github.com/emilyriehl/ReintroductionToProofs/tree/cca2b5de08d5ac0f265e04013572605edec6cee4) 的关卡、讲义和目录文件保留在 [upstream](upstream)，附[原版 MIT 许可](upstream/LICENSE)。英文讲义保留原作背景，游戏中的双语教学文字针对积木操作重写。数学与操作差异见[改编说明](ADAPTATION.md)。

The original course is by Emily Riehl. The source snapshot is distributed under the [original MIT notice](upstream/LICENSE), also included as [LICENSE-original](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/LICENSE-original) in the deployed site. The [Lean4Bricks engine](https://github.com/ai4mathproject/lean4bricks) uses [GPL-3.0](LICENSE). See [adaptation notes](ADAPTATION.md) for the pedagogical changes and the one exercise with a revised hypothesis.

## Build and test

Use Node 24 and elan. The first build fetches the pinned Lean toolchain and the checksum-verified WebAssembly assets. The browser runs the Lean checker in a worker on the learner's device.

```sh
npm ci
npm test
npm run test:journey
```

- `npm run build` exports the optional warm-ups from Game/Course.lean, reads the imported original levels, checks every adapted reference proof with Lean WebAssembly and builds dist/.
- `npm test` builds, verifies order, localization, proof completeness and alternate answers, checks the map, and exercises both warm-up editions.
- `npm run test:journey` tests the built site in memory with jsdom, selecting the bricks in every main-course level in Chinese and English. To run one case after a build, use `node journey.test.mjs en 10-6`.
- Publish the contents of dist/ over HTTPS including .nojekyll. The bundled service worker enables isolation on GitHub Pages. Open in a modern browser with shared WebAssembly memory support.

# Reintroduction to Proofs · 积木版

[中文](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=zh&mode=blocks) · [English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=en&mode=blocks)

课程灵感来自 Emily Riehl 的 [Reintroduction to Proofs 原版游戏](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)（[原版设计与源码](https://github.com/emilyriehl/reintroductiontoproofs)）。当前预览包含六道原创热身题，尚未移植原作关卡。

This independent preview takes inspiration from Emily Riehl’s [Reintroduction to Proofs](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs). See the [original design and source](https://github.com/emilyriehl/reintroductiontoproofs). The six warm-ups are original exercises. The original game's levels are not included.

## 从第一份证明开始 · Your first proof

第一关无需预先学习 Lean。先读目标，再从已知条件中找证据。第一次点「获取提示」看推理思路，第二次看操作步骤。选错可以直接修改已放置的积木或撤销。

Start with the goal and look for evidence among the assumptions. No Lean experience is needed. Request a hint once for the reasoning and again for the controls. If a step fails, edit the placed brick or undo it.

## [第三关 · Chain two implications](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-3&lang=zh&mode=blocks)

先用 `intro` 引入假设。在 `exact` 下拉菜单中，悬停在函数名上或点击右箭头展开参数。点名称直接选中，点积木内的参数可单独替换。按 Esc 取消。

[Try level 3 in English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-3&lang=en&mode=blocks). Introduce a hypothesis, then open the `exact` dropdown. Hover over a function or tap its arrow to fill arguments. Click a name to select it directly. Each argument can be edited independently. Escape cancels.

[教师用的四道理解检查题 · Four follow-up questions for teachers](Teacher.md)

## Build

With Node 24 and elan, run `npm ci && npm test`. The tests check the proof terms and exercise the built controls in both languages using jsdom and Lean WebAssembly. Publish the contents of dist/ with a .nojekyll file.
Edit Game/Course.lean to change the bilingual lessons. [Lean4Bricks](https://github.com/ai4mathproject/lean4bricks) runs Lean WebAssembly in a worker on the player's device.

# Reintroduction to Proofs · 积木版

[中文](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=zh&mode=blocks) · [English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=en&mode=blocks)

课程灵感来自 Emily Riehl 的 [Reintroduction to Proofs 原版游戏](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)（[原版仓库](https://github.com/emilyriehl/reintroductiontoproofs)）。当前预览包含六道原创热身题，尚未移植原作关卡。

This independent preview takes inspiration from Emily Riehl’s [Reintroduction to Proofs](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs). The six warm-ups are original exercises. The original game's levels are not included.

## [第三关 · Chain two implications](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-3&lang=zh&mode=blocks)

先用 `intro` 引入假设。在 `exact` 下拉菜单中，悬停在函数名上或点击右箭头展开参数。点名称直接选中，点积木内的参数可单独替换。按 Esc 取消。

[Try level 3 in English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?level=warmup-3&lang=en&mode=blocks). Introduce a hypothesis, then open the `exact` dropdown. Hover over a function or tap its arrow to fill arguments. Click a name to select it directly. Each argument can be edited independently. Escape cancels.

## Build

With Node 24 and elan, run `npm ci && npm run build && node verify.mjs`. Publish the contents of dist/ with a .nojekyll file.
Edit Game/Course.lean to change the bilingual lessons. [Lean4Bricks](https://github.com/ai4mathproject/lean4bricks) runs Lean WebAssembly in a worker on the player's device.

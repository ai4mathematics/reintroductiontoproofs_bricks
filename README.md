# Reintroduction to Proofs · 积木版

[中文](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=zh&mode=blocks) · [English](https://ai4mathematics.github.io/reintroductiontoproofs_bricks/?lang=en&mode=blocks)

课程灵感来自 Emily Riehl 的 [Reintroduction to Proofs 原版游戏](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs)（[原版仓库](https://github.com/emilyriehl/reintroductiontoproofs)）。当前预览包含六道原创热身题，尚未移植原作关卡。

This independent preview takes inspiration from Emily Riehl’s [Reintroduction to Proofs](https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs). The six warm-ups are original exercises. The original game's levels are not included.

## Build

With Node 24 and elan, run `npm ci && npm run build && node verify.mjs`. Publish the contents of dist/ with a .nojekyll file.
Edit Game/Course.lean to change the bilingual lessons. [Lean4Bricks](https://github.com/ai4mathproject/lean4bricks) runs Lean WebAssembly in a worker on the player's device.

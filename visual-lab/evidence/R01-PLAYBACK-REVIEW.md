# R01 playback refinement — 2026-12-21

The learner positively reviewed the cumulative local R01 candidate, then identified one issue: CPU autoplay is too fast. This is positive educational feedback, not explicit final round acceptance or hosted deployment.

## Change
Default CPU autoplay was 900 ms per phase and carry autoplay 850 ms per column. Both now use 3 seconds by default, with 1.5, 3, 5 and 8-second options. Speed changes restart the active timer without resetting the current step. Pause, manual step, rewind and reset retain their existing semantics. The original Lab 01 reference remains untouched. No other curriculum or simulator calculations were changed.

Exact revised candidate: `f820cf7774ab8d5e24a2572e2b6ba5950bba5496`, `visual-lab/releases/r01/index.html`; Git blob `314b264e33e7336af8a913df59627c3917902f14`; SHA-256 `46234cfbb01c734a83cc6f04ce4c93ecbe7adddfdfeffcc0af71549c4d57e97d`. Remote Git blob matched the locally tested bytes.

## Actual checks
Local Chromium through Playwright, HTML loaded using page.set_content; reduced motion and widths 1280, 390, 320 pixels. All three passed:
- Default 3-second CPU interval, no premature advance, fetch/decode/execute stepping.
- Pause stops timer; changing to 8-second interval takes effect; manual next and rewind.
- Speed selection carried into arithmetic scene; 1.5-second and changed live 5-second carry intervals.
- No horizontal page overflow or uncaught page errors in the tested interactions.

These are browser virtual-clock and emulated viewport tests, not physical-device timing or hosted/offline/storage proof. Earlier reported 134,182 deterministic model checks were not rerun for this timing-only refinement. Full R01 coverage evidence, hosted verification, physical mobile, persistent storage and educational acceptance remain outstanding; do not start R02.

Open the exact index.html in a local browser to review. Original prototype and previous classroom remain unchanged. No Cloudflare deployment was performed in this refinement.

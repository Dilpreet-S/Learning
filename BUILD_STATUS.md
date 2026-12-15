# Build status
## 0.2.0 — 2026-12-15 — Foundation F0
- Generic architecture documented in ARCHITECTURE.md.
- 29 broad curriculum tracks in curriculum/catalog.json; all explicitly planned, not authored lessons.
- Pure dependency validation, independent diagnostic scoring and spaced repetition in src/learning-engine/core.mjs.
- Nine direct synthetic JavaScript checks passed during authoring. Node test suite (nine core and three catalog checks) committed; full Node runner not yet verified. CI workflow committed; no workflow run returned at initial check.
- Acceptance matrix in tests/ACCEPTANCE.md. No browser, offline, security, physical device or end-to-end test has been performed.
- Diagnostic remains paused; no actual learner data published.
- No classroom release or hosting deployment.

Next: F1 generic responsive shell, persistence, encrypted backup and PWA build infrastructure using synthetic data. Personalized content and baseline follow explicit diagnostic resumption and completion. Refine coarse catalog prerequisites for each specialization before lesson authoring. Verify CI results; test actual released artifacts before claiming completion.

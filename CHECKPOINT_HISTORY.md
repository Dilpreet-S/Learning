# Learning — checkpoint history

Checkpoints describe evidence, decisions and remaining work. A documented plan is not implementation or learner acceptance. Private mentor exports and personal checkpoint notes stay outside public Git.

| Checkpoint | Date | State | Evidence and next action |
|---|---|---|---|
| Platform and first-pass release | 2026-12-17 | Deployed, teaching depth not accepted | BUILD_STATUS.md; preserve existing platform and stable evidence IDs. |
| CP-001 | 2026-12-17 | Teaching direction agreed | Simplify presentation, preserve knowledge; connected first-principles story, mechanism-specific visualizations, real coding. Personal handoff retained privately. |
| CP-002 | 2026-12-17 | Audit pass 1 recorded; awaiting design acceptance | research/CP-002_TEACHING_AUDIT.md, commit bcf2695fd7d4b38f0362d9913f2e4e738b385e20. Canonical deployment verified unchanged. All 67 existing groups mapped; research screening and proposed gates, not a full dependency clearance. |
| CP-003A | 2026-12-17 | Isolated proof implemented; final validation pending | Branch `cp003a-offline-python`, `experiments/offline-python/README.md`. Core 0.29.3 assets total 12,284,602 bytes (11.7 MiB); real Python and offline reload executed in CI 50102255532, but suite failed on an extra offline server request after assertions for actual output and tests passed. Corrected redundant registration and added strict request-path diagnostics; rerun 50102611737 not yet verified. No production changes. |
| CP-003B | Proposed | Not implemented | Connected M1 lesson and coding challenge, purpose-built visualization, independent transfer. |
| CP-003C | Proposed | Not implemented | CNN connected prerequisite/activation benchmark. |

Future work: read AGENTS.md and latest audit plus program, experience, decisions and build status. Verify actual source/deployment, record implementation/test/personal acceptance separately. Keep earlier checkpoints immutable; append new entries after significant changes.

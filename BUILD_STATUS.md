# Build status
## 0.3.0-dev — 2026-12-15 — F1 foundation preview
- F0 architecture, 29-track planned catalog, dependency validation, spaced repetition and independent scoring. CI run 49494943826 succeeded.
- F1 generic responsive Today/Roadmap/Visual lab/Data shell; shared-list visualization with prediction, custom input, step/play/reset and counters. All catalog tracks remain planned; prototype is not a scored lesson.
- IndexedDB local event storage, explicit localStorage fallback, schema v1 validation and conflict-rejecting merge. AES-256-GCM encrypted export/import, PBKDF2-SHA256 (600000 iterations), fresh random salt/nonce, authenticated header, no persisted passphrase.
- Reproducible standalone HTML and PWA build with manifest, service worker and icon. No hosted site or deployment.
- Verified baseline: commit 4c4edad9bd79d913d3ece0eadd68b1f00e5c6a60, GitHub Actions run 49495702084, success. Node 18/18; Chromium smoke passed at 360/390/430/1280px, including visual interaction, persistence, duplicate-safe encrypted import and simulated offline reload. Prior manifest assertion fixed; CI pinned to Ubuntu 24.04 after unsupported Ubuntu 26.04 browser install.
- Follow-up improvements: explicit correct/incorrect prediction feedback; offline status preserved when update checks fail; expanded overflow checks; wrong-password and encrypted restore in fresh browser context. New CI results not yet verified at this checkpoint. Workflow also configured to publish a temporary generic preview artifact after tests pass (not a website deployment).
- Remaining release gates: latest CI, physical Android installation and airplane-mode restart, accessibility review, backup reminders, migrations, complete mastery/retention UI and structured diagnostic state. Schema v1 rejects unknown versions; no migration or automatic cross-device sync yet. No security audit claimed.
- Diagnostic paused; no actual learner records or baseline published. No course release.

Next: verify follow-up CI and preview artifact, complete generic release gates feasible without personal input, then request explicit diagnostic resumption for personalization. Physical-device checks require the learner and an installable origin. Hosting requires separate authorization. Do not use this development preview as the only copy of real learning progress.

# Build status
## 0.3.0-dev — 2026-12-15 — F1 foundation preview, validation pending
- F0: architecture, 29-track planned catalog, dependency validator, spaced repetition and independent scoring. GitHub Actions run 49494943826 succeeded.
- F1: responsive generic Today/Roadmap/Visual lab/Data shell; interactive shared-list prototype with prediction, step/play/reset, custom input and counters. All catalog tracks remain planned; prototype is not a scored lesson.
- IndexedDB event storage, explicit localStorage fallback, local note/practice event saving; schema v1 validation and conflict-rejecting merge. AES-256-GCM encrypted export/import with PBKDF2-SHA256 (600000 iterations), per-backup salt and nonce, authenticated header and no persisted passphrase.
- Deterministic build script emits standalone course_sandbox.html and PWA index/manifest/icon/service worker. No hosted site, paid service or public deployment.
- Initial F1 Node run 49495481407: 17/18 tests passed, including storage/crypto; one build-test assertion incorrectly matched inline JS text rather than an actual manifest link. Assertion corrected in 5bcd8e6434d5f83e5f85bedc9b4927bc72eaa118; corrected run not yet verified. Browser smoke suite configured for 360/390/430/1280px, visual interaction, persistence, encrypted merge and offline reload; results pending.
- Remaining: verify corrected CI, browser tests, actual physical Android installation and airplane-mode restart, accessibility review, backup reminders/migrations, restore into a clean device, full mastery/retention UI and structured diagnostic state. Schema v1 rejects unknown versions; migration support is not implemented. Automatic cross-device sync is not implemented. No security audit claimed.
- Diagnostic paused; no actual learner data or baseline published. No classroom release.

Next: resolve F1 test failures and gaps, then obtain explicit diagnostic resumption before personalized content. Do not conflate a foundation preview with completed course. No hosting until authorized.

# Classroom architecture — foundation stage

Status: design and generic engine work, not a classroom release. No learner data, diagnostic questions or personalized baseline.

## Components
- curriculum/: versioned content and stable module IDs, dependencies, priorities, readiness and reference provenance.
- src/learning-engine/: pure prerequisite and coverage validation.
- src/retention-engine/: pure review scheduling derived from independent recall evidence.
- src/storage-engine/: versioned state, IndexedDB adapter, import/merge validation and encrypted backup in separate modules. No network access by default.
- src/classroom/: responsive shell, focus mode, keyboard/touch controls and reusable visualizations.
- scripts/: deterministic build, embeds vetted CSS/JS/content into standalone HTML; PWA wrapper and cache version generated separately.
- tests/: synthetic fixtures only; pure engine checks, content validation, browser and physical-device acceptance.
- dist/: generated release only. Never include private-data/, backups/, keys or learner state.

## Boundaries
Use native browser APIs and plain JavaScript modules during development; target a standalone offline HTML release. Use Node's built-in test runner for pure modules; browser automation may be a development-only dependency. No runtime CDN or live AI service. Store attempts in IndexedDB and settings in localStorage, with explicit warnings if storage is unavailable. Never embed real assessment records in source or HTML. Imported content is data, not executable markup. Avoid collecting private data in telemetry. Validate origin and cache scope; offline PWA requires an initial successful download. Keep release, schema and cache versions distinct.

## Incremental gates
F0: generic engine contracts, synthetic tests and public privacy boundary.
F1: responsive shell, local persistence, backup/restore, offline PWA infrastructure; validate with synthetic data.
F2: after diagnostic is explicitly resumed and completed, personalize locally; author and test priority lessons, independent assessment and real-world project candidates.
F3: validate mobile, desktop, offline, migration, encryption, content accuracy and physical device; record remaining coverage, then release only with deployment authorization.

No paid services, no external hosting changes, no real learner records committed. Do not conflate unit checks with browser/physical-device acceptance. See LEARNING_PROGRAM.md for the complete requirements.

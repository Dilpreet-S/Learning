# Classroom architecture — foundation stage

Status: foundation design retained; current implementation and promotion state are in BUILD_STATUS.md. No personal learner data in engineering.

## Components
- curriculum/: versioned content and stable module IDs, dependencies, priorities, readiness and reference provenance.
- src/learning-engine/: pure prerequisite and coverage validation.
- src/retention-engine/: pure review scheduling derived from independent recall evidence.
- src/storage-engine/: versioned state, IndexedDB adapter, import/merge validation and encrypted backup in separate modules. No learner-data network access by default; optional encrypted foreground sync follows SYNC_SETUP.md.
- src/classroom/: responsive shell, focus mode, keyboard/touch controls and reusable visualizations.
- scripts/: deterministic build, embeds vetted CSS/JS/content into standalone HTML; PWA wrapper and cache version generated separately.
- tests/: synthetic fixtures only; pure engine checks, content validation, browser and physical-device acceptance.
- dist/: generated release only. Never include private-data/, backups/, keys or learner state.

## Boundaries
Use native browser APIs and modular JavaScript; maintain the unified standalone HTML derivative and PWA, not a forced single-file authoring architecture. Use Node's built-in test runner for pure modules; browser automation may be a development-only dependency. Core lessons have no required runtime CDN or live AI service. Online capabilities must not be limited by travel mode; see operational boundaries. Store attempts in IndexedDB and settings in localStorage, with explicit warnings if storage is unavailable. Never embed real assessment records in source or HTML. Imported content is data, not executable markup. Avoid collecting private data in telemetry. Validate origin and cache scope; offline PWA requires an initial successful download. Keep release, schema and cache versions distinct.

## Incremental gates
F0: generic engine contracts, synthetic tests and public privacy boundary.
F1: responsive shell, local persistence, backup/restore, offline PWA infrastructure; validate with synthetic data.
F2: initial diagnostic already completed; personalize only through deliberate private local import; author and test priority lessons, independent assessment and real-world project candidates.
F3: validate mobile, desktop, offline, migration, encryption, content accuracy and physical device; record remaining coverage, then release only with deployment authorization.

No paid services, no external hosting changes, no real learner records committed. Do not conflate unit checks with browser/physical-device acceptance. See LEARNING_PROGRAM.md for the complete requirements.

## Operational boundaries

- **Hybrid:** normally online, dependable offline core and explicitly downloadable travel lessons/asset packs (planned where not implemented). Verify manifest size/version/checksum and transactional activation; preserve previous pack until fully downloaded and validated. Advanced online visualization/backend/AI capability must not be held back by universal offline expectations. provide graceful offline equivalents; native/GPU work may use desktop. No new stack migration without evidence or material approval.
- **Existing data and hosting:** retain approved free GitHub/Cloudflare Pages architecture, IndexedDB/event IDs, local-first saves, encrypted backups and optional D1 encrypted compare-and-swap snapshot sync. See SYNC_SETUP.md for actual limits, foreground retries, revocation/deletion gaps and origin trust. Keep production origin stable; test same-origin upgrades and rollback with synthetic data. Preview isolation, no production database binding or real progress/credential import. No GitHub sync of personal state.
- **Execution:** exact reviewed stable runtime (CP010F), isolated opaque sandbox/worker, no classroom secrets or arbitrary network, pinned integrity, cancellation/time, output and memory limits; source recipes, notices and redistribution rights for exact binary components. Actual release path must match verified artifacts, not historical CP003/CP006 runtime. Optional SQLite and other libraries need their own release evidence. No experimental build on production without authorization.
- **Zero cost is strict:** no additional paid services, trials requiring card/payment details, subscriptions, inference, infrastructure or billing/security changes. Prefer existing approved resources and open source; measure Actions minutes, artifact lifetime/storage, Cloudflare request/D1 usage, bandwidth and free-tier constraints before materially increasing load. Free compute is still a resource. Explicitly separate optional future alternatives from approved implementation.
- **Efficiency:** exact content-addressed render cache (scene/source, config, arguments, environment/renderer identity and output hash/manifest); locked npm/pip caches, actual verified warm reuse, cancel superseded same-ref work. Narrow allowlisted presentation/docs-only regression may reuse exact proven assets; new/ambiguous content, runtime, data/security, schema/build or checkpoint changes require full relevant integration and freshly verified cache proof as applicable. No release artifact from targeted-only validation. Protect expiring reproducibility artifacts via reviewed zero-cost durable preservation or reproducible recipe; never treat a cache as a permanent release registry.
- **Optional online tutoring:** zero-cost approved implementation only, authored deterministic hints first; retrieve vetted versioned lesson context, minimal explicit learner-provided artifact, least privilege, bounded usage, clear offline behavior, evaluation/security. Never send raw vault, credentials or full diagnostic to an external model; no auto independent scoring claims.

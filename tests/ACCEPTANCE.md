# Acceptance matrix
Status: planned unless an actual test record identifies otherwise.
- Pure engines: catalog IDs/dependencies, independent scoring, review schedule, invalid inputs.
- Build: deterministic single HTML; no runtime CDN; no private data; no missing assets; full catalog coverage labels.
- Learning: accurate visual state transitions, custom input validation, replay, counters, prediction before reveal, feedback and prerequisite handling.
- Storage: autosave/reload, versioned migration, failed migration recovery, duplicate attempt merge, conflict preview, storage unavailable/eviction warning.
- Backup: Web Crypto round trip, wrong password, altered ciphertext/metadata, fresh salt/nonce, malformed/oversized import, no executable content or persisted keys.
- Accessibility/mobile: 360/390/430px and desktop, 44px targets, keyboard/focus, contrast, zoom/reflow, reduced motion, portrait/landscape, readable diagrams.
- PWA: initial HTTPS installation, versioned offline cache, airplane-mode restart, failed update fallback, progress survives updates; actual Android physical-device test required.
- Privacy: synthetic fixtures only; scan tracked files and generated artifacts before release; no learner records, secrets, backups or unapproved telemetry.
- Pedagogy: original source-grounded lessons, three varied drills, independent transfer, mastery/retention tracking; separate genuine runtime from simulation.
- Release: record environment, commands, results and blockers; no deployment without authorization.
Run pure tests with Node 22+: node --test tests/*.test.mjs. No runtime dependencies.

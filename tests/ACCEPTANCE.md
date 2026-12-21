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

## CP-013+ release admission (R11)
Track each atomic concept with stable ID/prerequisites, actual human obstacle, carries-forward artifact, first-principles causal model/derivation, changed input and boundary/counterexample, actual execution vs simulation provenance, original practice and unfamiliar transfer, retention, rendered/accessibility evidence and open defects. Coverage is not depth. Public solutions and fixtures are practice evidence only; independent performance and delayed mastery require separate reviewed original attempts. Check private evidence without publishing it. The inventory/verifier checks completeness, not truth: `node scripts/check-educational-review.mjs --inventory`; `--verify <private-record.json> <candidate-source-commit>`.

Record independent states: planned, authored, mechanism correctness, browser interaction, physical mobile/offline, educational/mentor review, user personal educational acceptance, authorized release/deployment/live smoke, learner independent competence, delayed retention. Review actual rendered entry point and meaningful changes, all atomic concepts rather than representative screenshots alone; replay edges and correct discovered educational deficiencies. Verify exact runtime/security/licensing, data isolation, same-origin update preservation and rollback first; physical Android test and personal educational acceptance are mandatory before explicit authorized production promotion. No preview or emulated success substitutes for these gates. One complete milestone may be released separately; do not wait for the entire platform or ship later incomplete modules.

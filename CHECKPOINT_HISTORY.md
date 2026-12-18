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

## CP-003A validation follow-up — 2026-12-17
- Verified branch commit `f5e8979a735e371f58295b6163da6ff3af24288b` and completed successful CI run `50102611737` (job `154477925940`). Logs confirm 12,284,602 bytes of core runtime assets, real Python, errors, visible tests, CSP probe, timeout/manual stop/recovery, output limit and offline cold reload/execution. Only `/sw.js` reached the offline test server, receiving HTTP 503; this browser update probe is not a successful runtime data fetch. Automated proof gate passes; not a comprehensive security or device certification.
- Read-only production check confirmed canonical deployment `76e02e39-e270-4127-b427-9fc567a40061`, commit `71cef6e9ea2354417ad97fec22e2cf1192afe0ef`, successful. Experiment is not merged or deployed.
- Accepted direction: close remaining CP-003A gates (physical mobile/offline, resource/memory recovery, cache failure/update and license/security review), then CP-003B integrated laboratory and one connected M1 lesson, then CP-003C CNN educational benchmark, then incremental M1–M5 rebuild after personal acceptance. Preserve all existing requirements, IDs, navigation and private state. Acceptance of direction is not acceptance of the pilots, scope changes or a deployment authorization.

## CP-003A cache/resource follow-up — 2026-12-17
- Experiment commit `5ef743ae52228c8a32da7faaf8c88bdd85760829`: runtime-only reset and serialized preparation, new tests for corrupt assets, partial downloads/retry, unrelated cache/private sentinel preservation, failed test feedback, bounded 16 MiB allocation and fresh interpreter state. CI `50108038541` completed successfully; job logs explicitly confirm the new cases and prior offline/CSP/timeout/cancellation cases. No OOM test or hard memory guarantee.
- Experiment head `7a8d86bde4b6a90bf3eb0e0c327095811ad29a53`: versioned proof shell cache, obsolete proof shell cleanup, loopback-only local server and Android USB/airplane-mode instructions. Follow-up CI `50108360966` and classroom regression `50108361016` started; results not yet established at recording.
- Reviewed pinned upstream Makefile.envs (20 MiB initial WASM heap; growth enabled, 4 GB maximum) and MPL-2.0/stackframe MIT-style notices. Pinned runtime lacks a documented per-instance hard cap. Hard resource protection, comprehensive dependency/redistribution/security review, cache update migration and real phone acceptance remain open. Do not upgrade runtime, merge or deploy until separately validated/authorized. Device instructions in experiment README. No changes to production or learner data.

## CP-003A physical-device follow-up — 2026-12-18
- Physical Android normal-browser test: operator confirmed successful Python execution and example tests, followed by successful reopening in a new normal tab and rerunning the example tests with airplane mode and USB disconnected. Recorded as operator-reported PASS for basic offline cold reopening/execution, not independent telemetry. Initial incognito attempt failed; private browsing is not the supported persistent-cache mode. No device identifiers or private records retained.
- Verified completed successful CI runs `50108360966` (proof) and `50108361016` (classroom regression), both for `7a8d86bde4b6a90bf3eb0e0c327095811ad29a53`.
- Physical cancellation, resource/performance and update recovery checks, hard memory protection and comprehensive security/license clearance remain outstanding. No production or personal-state changes.

## CP-003A Android resource/recovery follow-up — 2026-12-18
- Operator reported PASS for automatic 3-second infinite-loop timeout with responsive browser, manual Stop, subsequent successful 16 MiB bytearray allocation (16,777,216 bytes), fresh-interpreter check (`buffer` absent in globals), and output truncation check. These are operator-reported physical-device results, not independent telemetry. The specific 5050 recovery calculation was not explicitly confirmed; subsequent runs establish basic recovery. No hard memory limit, process-exhaustion test, device timing measurement or complete security/license clearance claimed. Production unchanged.

## CP-003A Android error/test feedback — 2026-12-18
- Operator reported successful ZeroDivisionError and SyntaxError checks. Incorrect `count_valid` implementation returning -1 initially produced a syntax error, then normal completion using the Run action; after distinguishing Run Python from Run example tests, operator explicitly confirmed AssertionError. Record physical negative-test feedback as PASS (operator-reported); do not confuse successful code execution with passing exercise tests. Hard memory limit, update/cache recovery on physical device, comprehensive security and license review remain open. No application or deployment changes.

## CP-003A Android privacy probe — 2026-12-18
- Operator reported False for the direct JS document, parent and localStorage presence checks from Python on physical Android. Record initial direct-access privacy probe as operator-reported PASS, not proof against all storage/network/worker attacks. Hard memory protection, physical cache/update recovery and comprehensive security/license review remain outstanding. No production changes.

## CP-003A memory ceiling experiment — 2026-12-18
- First candidate `1ba7a05c0f0d78ffa818531977ce37c7200d43fd`: CI `50376163263` passed synthetic defined-memory cap tests but failed preparation on the actual pinned artifact because its WASM memory is imported. No capped real Python execution established. Candidate binary patch discarded.
- Revised experimental head `2817a8224e193d68f3f42ec63420f573aea2400a` preserves Pyodide 0.29.3 and original WASM digest; validates single imported memory, supplies a capped native memory via a bootstrap-only constructor proxy, and checks the actual interpreter uses it before running learner code. Proposed 128 MiB linear-heap ceiling, not a process-wide memory limit. Browser CI `50376452397` and engine regression `50376452216` started; not yet verified. Existing uncapped mobile proof remains prior evidence only. Cache v3 and separate runtime cache isolate candidate assets. License/security, total-memory boundary and update/device regression gates remain open. No production deployment or curriculum changes.

## CP-003A memory bootstrap follow-up — 2026-12-18
- Run `50376452397` on `2817a8224` failed real Python startup at the memory descriptor guard; no capped execution was established. Classroom regression `50376452216` passed (41 unit tests, browser workflow success).
- Candidate `39cc851ddfae13275fa61cb8c41d95672bbf552a` normalizes numeric initial/minimum/maximum descriptor fields, still rejects shared/unsupported or excessive initial memory, and reports descriptor values on rejection. Retains 128 MiB proposed cap and verifies actual interpreter memory. CI `50377616763` started and preparation passed; browser result pending at recording. No deployment or private data changes. Do not infer capped runtime readiness; prior phone results refer to uncapped proof.

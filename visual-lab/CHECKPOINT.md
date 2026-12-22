# Visual Learning Lab — current checkpoint

**Updated:** 2026-12-21  
**Scope:** Fresh Visual Learning Lab, From Bit to Intelligence.  
**Reference branch:** `visual-learning-lab-reference`  
**Governing requirements:** [Master Blueprint](../VISUAL_LEARNING_LAB_REFERENCE.md)  
**Resume or reproduce:** [HANDOVER.md](HANDOVER.md)  
**Educational feedback:** [FEEDBACK.md](FEEDBACK.md)  
**Numbered round commands:** [prompt index](prompts/README.md) and [shared contract](prompts/00-DEVELOPMENT-RULES.md)

This is the canonical current-state record for the fresh project, not the historical CP-021 classroom. Update it before ending a development session and after each preview, feedback decision, acceptance, or rollback. Keep historical evidence in Git; never invent completion.

## Current release state

| Field | Verified or recorded state |
|---|---|
| Current checkpoint | VLL-012 — learner requests simpler Python flow; targeted educational revision pending |
| Roadmap | 5 months, 3 cumulative development rounds each |
| Learner progression acceptance | R01 and R02: 2 of 15 authorized for progression; outstanding technical/physical/offline checks not waived |
| Preview-deployed rounds | 3 of 15 (R01/R02/R03; Cloudflare API deployment success, full live behavior not independently verified) |
| Active development round | M1 / R03 — reliable Python, records/storage, native checkout and SQLite, isolated preview |
| Current accepted teaching reference | Unified R01 and R02 progression authorized; R03 review pending, M1 closure not accepted |
| Current source | R03 branch `visual-lab-r03`, [exact SQL candidate](https://github.com/Dilpreet-S/Learning/blob/065be25a57f00e5244d7952411257182c21657cf/visual-lab/releases/r03/index.html); earlier R03/R02/R01 preserved |
| Exact prototype commit | `4eb4150c034efd41de23c5e67600113824f5ac70` |
| Exact prototype Git blob | `3823c8cd2c89ea50ab5e0b9ec60d67cd839050ad` |
| Prototype SHA-256 (raw bytes) | `2e9d1e660c03acc006a983dd220a1d879b17a82a8923a9e434d84b941039f985` |
| Latest deployed preview (R03) URL / deployment ID | [R03 SQL preview](https://visual-lab-r03.learning-classroom-preview.pages.dev/) · `78e4b65e-986f-4da2-bffd-c08ed80883f1` |
| Fresh accepted production URL / deployment ID | None yet |
| Deployment target | Existing Cloudflare Pages free-tier infrastructure; isolated fresh preview, verify configuration and quotas first |
| Previous classroom | CP-021 and prior history preserved; its preview/production are NOT fresh lab deployments |
| Technical evidence | Prior browser checks reported at desktop and mobile viewport sizes. Exact archived source matches local reference bytes. This checkpoint did not rerun those browser tests. |
| Educational evidence | Positive learner feedback on revised explanations and charge-to-binary/software-meaning interaction; details in feedback log |
| Still unverified | Actual hosted behavior, physical mobile, offline reload and durable workspace recovery, full runtime isolation/timeouts, comprehensive educational coverage and R03 acceptance; mastery/retention separate |
| Cost | Existing static Pages preview only; no new services or billing changes; account-wide billing/quota not independently audited |

## Active candidate and next action — VLL-012

- Learner requested Development 3 after positive R02 hosted response. Record authorization to progress from R02, not completion of outstanding tests. R02 source and preview remain recoverable.
- R03 exact source `da36705350f39f3857af988d159f1c5a48695af8`, branch `visual-lab-r03`, path `visual-lab/releases/r03/index.html`; Git blob `86de4a647557ccb1fa12536a3e43d4bd03212cf8`, SHA-256 `b8c1f6072fd80ef5cbbf545d7873c62b57f41ed3381e848fc9f73bcfd3a5dc8d`, 274127 bytes. Source/tests/asset manifest and native project committed. [Local evidence](https://github.com/Dilpreet-S/Learning/blob/da36705350f39f3857af988d159f1c5a48695af8/visual-lab/evidence/R03-LOCAL-CANDIDATE.md). Preserve R02 rollback source `3cfcbf579d31e1251e1d97374edbfe3a9f789198` and preview https://4a641652.learning-classroom-preview.pages.dev/.
- R03 adds 18 lessons (53 cumulative), real Python module/package, classes and bounded captured field ownership, composition/inheritance, exceptions, assertions/validation, tests, iterators/generators, object lifetime, file/context/encoding, JSON/CSV, relational/transaction mechanisms, native terminal/Git exercises and complete reference checkout. Actual receipt export/import and separate native checkout code; immutable receipt schema 2, integer USD cents, APP/BRD same R02 data, duplicate SKU aggregation, zero/unknown validation, 230 subtotal/10 discount/220 total. Native SQLite saves header/lines atomically, rejects duplicate IDs, exports JSON/CSV, no stock mutation.
- All 18 new starter browser Python executions passed before final UI refinement; final first nine and checkout reruns passed, combined rerun timed out before complete second group. Native 11 tests with subcases passed, real local SQLite read queries, denied ATTACH and cross-origin HTTP, parameterized commit/rollback passed. Browser local navigation blocked by environment; not full final regression, actual local browser SQL UI, PWA/offline reload or origin storage verification. Hosted browser SQLite unavailable because exact pinned matching wheel not recovered; Python SQL scenes explicitly models, actual SQLite in native project/loopback server. Do not claim M1 complete. Optional offline shell/service worker implemented, not proven installable/offline. Same workspace key; import R02 export across origins. No encrypted sync/private Git records.
- Deployment existing Pages project `learning-classroom-preview`: `https://visual-lab-r03.learning-classroom-preview.pages.dev/`, immutable https://28e96c7f.learning-classroom-preview.pages.dev/, ID `28e96c7f-d264-4719-8aa4-fc2d56a91831`, API deploy success 2026-12-21 21:11:13 UTC, exact source recorded. Four new static assets and seven reused pinned assets. Production main ID unchanged `5dd4e1d9-d3f6-4f00-8a85-2989a3212141`, no new billed resource. [Deployment evidence](https://github.com/Dilpreet-S/Learning/blob/5fa6f4d1041c1885a94512235b4cbc5acbf72ed6/visual-lab/evidence/R03-PREVIEW-DEPLOYMENT.md).
- Reproduce with source README: recover exact R02 kit runtime/notices/source recipe, run python build.py; local classroom kit python server.py at http://127.0.0.1:8766/. Actual native project: python -m unittest discover -s project -v, then cd project and python checkout_app.py, python sql_lab.py. Keep kit/runtime locally; do not assume a historical workflow artifact is retained indefinitely.
- VFB-015: approved sql.js-first browser SQL refinement and explicit SQL curriculum progression. Blueprint and prompts R03/R06/R08 updated: logical query processing in R03; comprehensive windows/subqueries/nonrecursive CTEs in R06; recursive CTEs and optimizer/physical plans in R08. The existing native project remains usable. Initial npm and raw GitHub downloads failed due to DNS; recovered official upstream gh-pages distribution version 1.17.0 at `3067bdf1a0e292d5ad2bf2835358a5379fe878b4` through GitHub repository access. Archived exact JS/WASM, upstream package metadata, MIT LICENSE and AUTHORS on R03 branch at `e840436013183f55db3aa8eaec6a977270677db3`; all five newly created Git blobs match upstream. [Pinned files and provenance](https://github.com/Dilpreet-S/Learning/tree/e840436013183f55db3aa8eaec6a977270677db3/visual-lab/releases/r03/vendor/sqljs). Historical acquisition milestone VLL-010: missing-file blocker resolved. This was before integration and testing; superseded by VLL-011 evidence below.
- VFB-015 SQL implementation now integrated into existing chapter 7, steps 49–50, exact source `065be25a57f00e5244d7952411257182c21657cf`, index blob `ecba8f33599474158ed387b38524d40c1a20425b`, 273124 bytes. Pinned sql.js 1.17.0 runs actual SQLite 3.54.1. Real intermediate query results, editable bounded single SELECT with parameters, aggregates, controlled transaction writes/rollback, export and reimport. Logical stages are teaching views, not optimizer trace. Memory-only until export; automatic persistence/sync not claimed. Prior Python examples retained optionally.
- Exact-source GitHub Actions run [50923565139](https://github.com/Dilpreet-S/Learning/actions/runs/50923565139) completed successfully. 124 tests passed, zero failed; actual SQL browser tests passed at 1280/390/320px including changed threshold, bound query, rollback, commit, export/import and shell navigation. Full final M1 educational/physical/offline/storage/isolation checks not cleared.
- Updated isolated preview deployed via Cloudflare: https://visual-lab-r03.learning-classroom-preview.pages.dev/, immutable https://78e4b65e.learning-classroom-preview.pages.dev/, deployment `78e4b65e-986f-4da2-bffd-c08ed80883f1`, API deploy success 2026-12-22 00:15:28 UTC (Dec 21 ET). Ten changed assets uploaded; all 19 hashes verified present. Production main and old R03 deployment unchanged; previous R03 rollback https://28e96c7f.learning-classroom-preview.pages.dev/. No new billed resources. Public web verification unavailable. [Deployment evidence](https://github.com/Dilpreet-S/Learning/blob/bbc359d705b46776d8d68e34955eca5e226ba927/visual-lab/evidence/R03-SQL-PREVIEW-DEPLOYMENT.md).
- Next: learner reviews live SQL in steps 49–50, finish remaining physical mobile, offline/persistence, isolation and timeout audit, notices and educational coverage; explicit R03 acceptance before R04. Windows, nested/CTE comparisons in R06; recursive CTEs and physical query plans in R08. No production promotion or new cost.

- VFB-016: learner finds Python flow/logic/code too complicated despite liking the concept. Lesson 52 screenshot illustrates excess difflib and generic full-trace detail for Git. Proposed first revision uses actual 200-cent boundary change, simple readable code, meaningful before/after visualization and guided replay with advanced trace optional. Audit all Python lessons without deleting depth, changing accepted earlier material destructively or bypassing remaining checks. Feedback recorded; implementation and verification pending. Existing VLL-011 preview stays available. M1 acceptance remains open.

## Historical R02 deployment and review evidence — VLL-007

- R01 learner responded "ok" after the direct confirmation request and prior "Development 2" command. Record acceptance for continuation; do not infer the user personally checked the hosted URL/physical mobile or actual offline/storage. R01 source and preview remain unchanged.
- R02 branch `visual-lab-r02`, exact HTML `3cfcbf579d31e1251e1d97374edbfe3a9f789198`, `visual-lab/releases/r02/index.html`; Git blob `ffd9efe3baa9b88072364d51d8776d37b8fd9a23`, SHA-256 `4c791a8ef2ddd4d39c8ec8af3df8800e3c4ba7fc8e3909060ea3c6709bb26e90`. Source and tests saved; [evidence](https://github.com/Dilpreet-S/Learning/blob/25620ec478ca5cf1c1c69bcad1d6bc80d8a7c519/visual-lab/evidence/R02-LOCAL-CANDIDATE.md). Source bundle/reproducible portable HTML generated with recovered exact CP020 runtime; portable SHA-256 `e190411b095a4fb96d4588c004748745ab8f0874a28af3ed3c22385e9eb8a2b7`. Run `python visual-lab/releases/r02/prepare-from-repo.py` from a Git checkout (convenience script not yet tested in full checkout); portable opens directly, includes all runtime files and notices. Local build tested. No external API.
- 20 new Python steps, 35 cumulative, five chapters. Actual CPython 3.13.18 (Pyodide 0.29.5), captured line/call/return/exception state, synchronized source and object identities, local frames, editable code, practice/depth, workspace export and R01 receipt import. All 20 starter outputs matched native Python in actual Chromium; first long test stopped after 12 passes due to environment timeout, separate remaining 8 passed. Focused alias/nested-call/error/output and trace limits, receipt import, 1280/390/320 navigation and changed-state tests passed; no observed external requests/uncaught errors in focus. Full extended suite not passed. R02 educational acceptance, physical mobile, actual file/offline navigation, origin persistence/version import recovery, time-based stop/restart/isolation probes and comprehensive coverage audit remain pending. R02 split-asset preview now deployed; R01 preview remains rollback.
- Learner reported portable R02 could not load. Cause not established. Deployed exact split-asset candidate on existing Pages project, alias https://visual-lab-r02.learning-classroom-preview.pages.dev/; immutable URL https://4a641652.learning-classroom-preview.pages.dev/. Deployment ID `4a641652-3750-444d-99ea-250a8bb4d267`, API success 2026-12-21 20:17:06 UTC; all seven pinned runtime/notices/source assets already present, exact 186993-byte index uploaded. Production unchanged, no new resources or billing changes. Browser navigation blocked in verification environment, so served behavior remains unverified. [Deployment evidence](https://github.com/Dilpreet-S/Learning/blob/98ed5785ca0f2014f0e8c71fc99971a2633356d2/visual-lab/evidence/R02-PREVIEW-DEPLOYMENT.md).
- Learner responded "ok good" after receiving hosted R02 link and Prepare/Run instructions. Positive response recorded; specific runtime results, full educational acceptance and mobile/offline/storage checks not established by this response.
- Next: verify live Python behavior, finish remaining technical checks and educational review. Do not start R03 until the progression gate is met.

## Historical R01 deployment and review evidence — VLL-005

- Exact revised R01 artifact: `b30e7603bb2614752a67ca14fcd7b24148ed884e` on `visual-lab-r01`, path `visual-lab/releases/r01/index.html`; blob `0fe6b5346b8fcbb8feac9e8e418048c3a85bf6c9`; SHA-256 `2861b79feb1c9ac8a66c5a77c3a40349156219d94fda58c0e6c8cc8dc9fcd4cd`. To reproduce, check out that commit and open the HTML directly in a browser. It is self-contained.
- Learner feedback VFB-009/010: positive cumulative local review; CPU playback too fast. Fixed default to 3 seconds with 1.5/3/5/8-second choices for CPU and carry playback. Actual timing checks passed in Chromium emulated 1280/390/320 viewports. Remote blob matches tested local artifact. See [playback evidence](https://github.com/Dilpreet-S/Learning/blob/8c04465414d2dae848335480b96e17baeef2c0ad/visual-lab/evidence/R01-PLAYBACK-REVIEW.md).
- VFB-011: revised signed-number explanation (stock change → counter wraps backward from zero → cancellation and signed weights). Local Playwright Chromium page.set_content tests at 1280/390/320 widths passed stock ±6, 1111 after decrement, −6 cancellation, ±6/−8 interpretation, no horizontal overflow or uncaught errors, and retained CPU 3-second default. Remote content blob matches tested local file. This was targeted verification, not full regression or physical/hosted testing.
- VFB-012: four connected encoding substeps (shared code, hex, Unicode, actual UTF-8), expanded optional depth for all nine calculation chapters. Permanent requirement in blueprint §2 and shared development rules. Node syntax check and Playwright page.set_content at 1280/390/320 passed mapping mismatch, hex toggles/derivation, four UTF-8 byte lengths/payload reconstruction, mixed label, malformed-byte example, all nine depth sections, prior Lab 01 navigation and CPU speed/step, with no uncaught errors, horizontal page overflow or observed network requests. [Exact evidence](https://github.com/Dilpreet-S/Learning/blob/8cfce09ea4d42c2a4714719dfc1c5130ad83a870/visual-lab/evidence/R01-ENCODING-DEPTH.md). Targeted checks only; not a full release or physical-device/offline persistence audit.
- VFB-013: unified shell/logo/header, chapter selector, typography, content width and segmented progress. Overall numbering 01–15 with local chapter counters; Next chapter and Previous chapter link the sections. Targeted Playwright Chromium checks via page.set_content at widths 1280/390/320 passed all 15 step jumps, chapter switching, cross-chapter forward/back, and no horizontal page overflow or uncaught errors. Inspected 390px rendering. Exact Git blob matches tested artifact. Rule added to shared development contract. No computational model or curriculum changes in this refinement.
- Learner review (2026-12-21): positively reviewed the unified local candidate ("perfect i like this"). Preserve this interface as the R01 visual baseline. This confirms the latest navigation refinement, not completion of hosted/physical validation or final round acceptance.
- Deployment: existing Cloudflare Pages project, isolated branch `visual-lab-r01`; immutable preview https://13ac40db.learning-classroom-preview.pages.dev/ and branch alias https://visual-lab-r01.learning-classroom-preview.pages.dev/. Deployment ID `13ac40db-1ca5-4367-b947-91478076db2b`; API deploy success 2026-12-21 18:57:31 UTC; exact source commit recorded above, asset hash `2b05755c9fcb8985b485cb149d404e40`. Production ID unchanged `5dd4e1d9-d3f6-4f00-8a85-2989a3212141`; automatic previews remain disabled. No new resources or billing changes. Public URL fetch unavailable from verification environment; live-body equality and physical-device behavior not independently verified.
- New regression: exact local source matches Git blob; 262840 model assertions passed across gates, signed interpretation, addition, subtraction, toy CPU, receipt and error paths. All 15 steps and receipt downloads tested in 1280/390/320 Chromium viewports without observed overflow or page errors. File URL blocked by environment; tests used page.set_content. [Deployment and validation evidence](https://github.com/Dilpreet-S/Learning/blob/f2bd7d1c2e46ffb7a73b459348db566b9be581cb/visual-lab/evidence/R01-PREVIEW-DEPLOYMENT.md).
- Next: verify actual live preview on learner's desktop/phone, complete relevant remaining educational coverage, offline reload/storage/recovery checks, record feedback and obtain explicit R01 acceptance. No final round acceptance; do not start R02. Preserve exact source and previous candidate history for rollback.

The sections below document the original reference and initial R01 plan; use the active candidate above rather than restarting R01 from scratch.

## Reproduce the current reference locally

```sh
git clone --branch visual-learning-lab-reference https://github.com/Dilpreet-S/Learning.git
cd Learning
git rev-parse HEAD
```

Open `visual-lab/labs/lab-01.html` in a browser. It is a self-contained HTML artifact with no required external assets. To use a local HTTP origin, run `python -m http.server 8766 --bind 127.0.0.1 --directory visual-lab` and open `http://127.0.0.1:8766/labs/lab-01.html`. The file itself is the reproducible visual standard; no build/install is required for it. Local storage is browser/origin dependent and currently plaintext; do not treat it as encrypted or cross-device synchronized. Use synthetic data and separate browser test profiles. Check the recorded SHA-256 with `sha256sum` or PowerShell `Get-FileHash -Algorithm SHA256` when exact reproduction matters.

## Round tracker

| Round | Month | Status | Source/review/deployment evidence |
|---|---|---|---|
| R01 | M1 | Isolated preview deployed; learner approved progression; live/physical/offline/storage checks outstanding | [candidate](https://github.com/Dilpreet-S/Learning/blob/b30e7603bb2614752a67ca14fcd7b24148ed884e/visual-lab/releases/r01/index.html), [timing evidence](https://github.com/Dilpreet-S/Learning/blob/8c04465414d2dae848335480b96e17baeef2c0ad/visual-lab/evidence/R01-PLAYBACK-REVIEW.md); [preview](https://13ac40db.learning-classroom-preview.pages.dev/) |
| R02 | M1 | Preview deployed, learner authorized progression; outstanding technical validation preserved | [R02 source](https://github.com/Dilpreet-S/Learning/blob/3cfcbf579d31e1251e1d97374edbfe3a9f789198/visual-lab/releases/r02/index.html) · [preview](https://4a641652.learning-classroom-preview.pages.dev/) |
| R03 | M1 | Preview deployed, review and remaining checks pending | [source](https://github.com/Dilpreet-S/Learning/blob/da36705350f39f3857af988d159f1c5a48695af8/visual-lab/releases/r03/index.html) · [preview](https://visual-lab-r03.learning-classroom-preview.pages.dev/) · [evidence](https://github.com/Dilpreet-S/Learning/blob/5fa6f4d1041c1885a94512235b4cbc5acbf72ed6/visual-lab/evidence/R03-PREVIEW-DEPLOYMENT.md) |
| R04 | M2 | Planned | — |
| R05 | M2 | Planned | — |
| R06 | M2 | Planned | — |
| R07 | M3 | Planned | — |
| R08 | M3 | Planned | — |
| R09 | M3 | Planned | — |
| R10 | M4 | Planned | — |
| R11 | M4 | Planned | — |
| R12 | M4 | Planned | — |
| R13 | M5 | Planned | — |
| R14 | M5 | Planned | — |
| R15 | M5 | Planned | — |

## Historical initial R01 next actions (superseded by active checkpoint)

1. Start from the exact Lab 01 artifact and master blueprint, keeping the positively reviewed mechanisms and design. Work on a dedicated fresh development branch, not the old classroom or production.
2. Implement R01 as a connected story: remembered apple quantities → binary carries and arithmetic → gates and half/full adders → conceptual CPU/register/memory instruction flow → the checkout's need to calculate a total. Explain every bridge, include meaningful experiments, mistakes, and independent recall; don't introduce unrelated complexity or real-Python claims before actual runtime integration.
3. Verify rendered desktop and mobile layouts, actual input changes, arithmetic/logic correctness, step controls, reduced-motion/keyboard behavior, feedback and regression of Lab 01. Use existing free-tier resources only; document exact source and build output. Keep accepted learner work intact.
4. Publish an isolated cumulative R01 preview when authorized and technically possible. Record immutable source commit, artifact/build ID and checksum, verified URL, deployment ID/date, configuration and cost constraints, test evidence, known limitations and rollback pointer. Provide a concise personal review guide.
5. Record learner feedback and fix blocking educational issues; only advance to R02 after explicit acceptance of the round. Studying and mentoring can continue while development is being reviewed.

## Required checkpoint fields for every future round

Record the date, round and month; exact branch and source commit; scope implemented versus planned; runnable local reproduction commands and version-pinned dependencies; build/manifest identity; preview/accepted URLs and actual deployment identifiers; latest verified live checks; privacy and cost constraints; technical/educational/physical/offline test evidence; open blockers and feedback IDs; learner acceptance decision and date; previous accepted rollback source/artifact; data migration and recovery notes; next unblocked action.

State transitions: planned → implementing → technical validation → preview deployed → learner review → fixes/review → accepted/versioned. A blocker may keep a round in its current state. An accepted engineering release does not imply mastery of its curriculum. A live preview is not necessarily production. Preserve prior entries and immutable source references; never silently advance, weaken the blueprint, or confuse these states.

## History

- VLL-000, 2026-12-21: Master Blueprint v2.0 consolidated after the Lab 01 prototype feedback. Reference HTML archived byte-for-byte. Fifteen-round governance introduced; fresh preview and accepted release still absent.

- VLL-000 operational refinement, 2026-12-21: shared development contract and all fifteen individual round prompts added. Numbered commands now resolve through HANDOVER.md and prompts/README.md. No learning implementation, deployment, review or acceptance state advanced. R01 is still the next development round.

- VLL-001, 2026-12-21: archived cumulative R01 candidate after positive local review and implemented adjustable playback; verified exact source and timing evidence, recorded VFB-009/010. No hosted deployment or final acceptance.

- VLL-002, 2026-12-21: recorded VFB-011, implemented and archived incremental signed-number teaching refinement, verified exact tested blob. No hosted deployment or final acceptance.

- VLL-003, 2026-12-21: recorded VFB-012, archived encoding/depth revision and targeted evidence; updated blueprint and common development contract. No hosted deployment or final acceptance.

- VLL-004, 2026-12-21: recorded VFB-013, archived consistent classroom shell and continuous step navigation, verified targeted navigation and layout tests and updated shared contract. No hosted deployment or final acceptance.

- VLL-005, 2026-12-21: exact approved unified source uploaded to existing Pages isolated preview, API verified success and unchanged production; exact-source local model/navigation/receipt regression passed. Live browser and physical/offline/storage verification and final acceptance still pending.

- VLL-006, 2026-12-21: user approved continuation from R01; developed R02 cumulative local candidate, tested actual pinned Python and recorded exact source, no new deployment. Do not confuse progression acceptance with full physical/hosted validation.

- VLL-007, 2026-12-21: portable load failure reported; split-asset R02 preview deployed with exact source and existing runtime, verified API success; live browser review remains pending.

- VLL-008, 2026-12-21: R02 progression authorized by explicit Development 3 command, 53-step R03 cumulative candidate and native project archived and isolated preview deployed with verified API success. Browser SQLite and actual full regression/mobile/offline/persistence/isolation/educational review remain open. No R04 work.

- VLL-009, 2026-12-21: recorded VFB-015 approved SQL engine preference and curriculum refinement; updated governing blueprint and stage prompts. Official package acquisition blocked, implementation and tests outstanding. R03 preview and source unchanged.

- VLL-010, 2026-12-21: official sql.js 1.17.0 distribution archived byte-for-byte in isolated R03 branch; runtime acquisition blocker resolved via GitHub. Compatibility, classroom integration, full notices review and actual execution tests remain pending. Deployed source/preview unchanged; no R04 work.

- VLL-011, 2026-12-21 ET: actual SQL browser integration verified in CI and deployed to existing isolated R03 preview. Prior source and deployment preserved; learner review and M1 final gates outstanding.

- VLL-012, 2026-12-21 ET: VFB-016 Python simplicity feedback recorded; learner has not accepted M1. Current SQL preview preserved; focused pedagogical revision and validation pending.

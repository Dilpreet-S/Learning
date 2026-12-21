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
| Current checkpoint | VLL-007 — R02 isolated split-asset preview deployed; positive learner response, detailed validation pending |
| Roadmap | 5 months, 3 cumulative development rounds each |
| Learner progression acceptance | R01 (learner said 'ok' to acceptance/continuation request); 1 of 15 authorized for progression, R01 physical/offline/live technical checks still outstanding |
| Preview-deployed rounds | 2 of 15 (R01/R02; Cloudflare deployment succeeded, live behavior not independently verified) |
| Active development round | M1 / R02 — Python foundations, decisions/collections, functions and checkout; isolated preview |
| Current accepted teaching reference | Unified R01 positively reviewed; explicit go-ahead to continue to R02 recorded; no claim of completed live/physical testing |
| Current source | R02 branch `visual-lab-r02`, [exact candidate](https://github.com/Dilpreet-S/Learning/blob/3cfcbf579d31e1251e1d97374edbfe3a9f789198/visual-lab/releases/r02/index.html); R01 exact source/preview preserved below |
| Exact prototype commit | `4eb4150c034efd41de23c5e67600113824f5ac70` |
| Exact prototype Git blob | `3823c8cd2c89ea50ab5e0b9ec60d67cd839050ad` |
| Prototype SHA-256 (raw bytes) | `2e9d1e660c03acc006a983dd220a1d879b17a82a8923a9e434d84b941039f985` |
| Latest deployed preview (R02) URL / deployment ID | [R02 preview](https://visual-lab-r02.learning-classroom-preview.pages.dev/) · `4a641652-3750-444d-99ea-250a8bb4d267` |
| Fresh accepted production URL / deployment ID | None yet |
| Deployment target | Existing Cloudflare Pages free-tier infrastructure; isolated fresh preview, verify configuration and quotas first |
| Previous classroom | CP-021 and prior history preserved; its preview/production are NOT fresh lab deployments |
| Technical evidence | Prior browser checks reported at desktop and mobile viewport sizes. Exact archived source matches local reference bytes. This checkpoint did not rerun those browser tests. |
| Educational evidence | Positive learner feedback on revised explanations and charge-to-binary/software-meaning interaction; details in feedback log |
| Still unverified | Served HTML/live interaction, physical mobile use, actual offline reload and persistence, accessibility beyond prototype checks, complete educational coverage, later Python/SQL, encrypted sync, independent mastery, delayed retention |
| Cost | Existing static Pages preview only; no new services or billing changes; account-wide billing/quota not independently audited |

## Active candidate and next action — VLL-007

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
| R02 | M1 | Isolated preview deployed; learner load and remaining validation/acceptance pending | [exact HTML](https://github.com/Dilpreet-S/Learning/blob/3cfcbf579d31e1251e1d97374edbfe3a9f789198/visual-lab/releases/r02/index.html); [evidence](https://github.com/Dilpreet-S/Learning/blob/25620ec478ca5cf1c1c69bcad1d6bc80d8a7c519/visual-lab/evidence/R02-LOCAL-CANDIDATE.md) |
| R03 | M1 | Planned | — |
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

## Next actions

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

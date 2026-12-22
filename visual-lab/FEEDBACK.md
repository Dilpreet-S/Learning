# Visual Learning Lab — feedback and decisions

Append public-safe educational and product feedback here. Keep actual private attempts, scores, identities, personal notes, screenshots containing private data, and credentials outside public Git. This is not a learner progress database.

**Status definitions:** Open = unresolved; Implemented = a change exists; Positively reviewed = learner liked the revised experience; Accepted = explicit acceptance at the relevant scope. Record regressions and reopened issues rather than silently erasing history.

## Baseline feedback — before R01

| ID | Scope | Learner feedback (paraphrased) | Decision / change | Status |
|---|---|---|---|---|
| VFB-001 | Historical classroom | Raw execution events, stack-depth labels and isolated boxes were confusing; technical functionality did not create intuition. | Fresh HTML-first experience; one causal mechanism at a time, progressive disclosure, actual execution versus models distinguished, optional advanced inspection. | Historical design rejected; regression guard |
| VFB-002 | Lab 01 | Initial explanations needed greater detail and intuition about why numbers are bundled. | Explain compact representation, conservation of quantity during exchange, decimal analogy, why binary weights double; progressively reveal derivation. | Implemented in reference; later prototype positively reviewed |
| VFB-003 | Lab 01 | The original memory view did not feel like the inside of a machine; unclear how writing a number worked. | Interactive conceptual computer board with input, CPU, bus, RAM, read/write and display; zoom into a memory cell. | Implemented in reference; revised explanation positively reviewed |
| VFB-004 | Lab 01 | How does electrical charge become a bit pattern such as 0110, and how does software recognize its meaning? | Show simplified capacitors and sense-amplifier output, and interpret identical bits as a number or independent switch states; explicitly distinguish electrical state, logic and software interpretation. | Positively reviewed |
| VFB-005 | Practice | Incorrect answers should lead to both basic and deep explanation of the misconception, not just the right answer. | Explain what the actual answer represents, show the mismatch, derive the rule, offer relevant foundation and a fresh problem. | Initial feedback mechanism implemented; richer error-specific coverage remains a round-level requirement |
| VFB-006 | Whole program | One continuous story from beginning to end, not random examples. | Neighborhood grocery store → multi-store logistics → data platform → deep learning and agentic AI → distributed intelligent enterprise. Carry actual learner artifacts forward. | Approved design; implementation pending |
| VFB-007 | Roadmap | Introduce system design earlier, with a dedicated track from M3. | M1 modularity, M2 interfaces/data models, M3 APIs/cache/queues and architecture, M4 AI design, M5 distributed reliability. | Approved design |
| VFB-008 | Release governance | Three development chunks per month, each deployed for hands-on review before the next. | Fifteen cumulative release rounds, exact checkpoint and feedback record, isolated previews, explicit acceptance and rollback. | Approved design |

**Reference artifact:** [Lab 01](labs/lab-01.html), commit `4eb4150c034efd41de23c5e67600113824f5ac70`. The user liked its teaching approach; this is not a claim that all R01 content, mobile testing or mastery is accepted.

## R01 local review — 2026-12-21

| ID | Observation | Decision / change | Status |
|---|---|---|---|
| VFB-009 | Learner really liked the cumulative R01 local interactive laboratory. | Preserve current teaching approach and cumulative lessons; no unnecessary redesign. | Positively reviewed; final release acceptance pending |
| VFB-010 | CPU autoplay is too fast; learner identified this as the only issue raised in this review. | Slow default from 0.9 s to 3 s per phase; add adjustable 1.5/3/5/8 s playback, shared with binary carry animation. Keep manual step, pause and rewind. | Implemented, browser timing checks passed; learner confirmation pending |

Revised local candidate: [exact HTML](https://github.com/Dilpreet-S/Learning/blob/f820cf7774ab8d5e24a2572e2b6ba5950bba5496/visual-lab/releases/r01/index.html). [Playback evidence](https://github.com/Dilpreet-S/Learning/blob/8c04465414d2dae848335480b96e17baeef2c0ad/visual-lab/evidence/R01-PLAYBACK-REVIEW.md). Treat comfortable reading pace and learner-adjustable playback as a reusable interaction standard; do not alter unrelated accepted visuals. No hosted preview or physical mobile acceptance yet.

### VFB-011 — Signed numbers (R01 local review)

Observation: the distinction between negative and positive values in the original two-interpretations diagram was confusing. Introduced three sequential interactive steps: stock changes (+6/−6), counting backward from zero in a four-bit counter and deriving the cancellation rule, and comparing unsigned/signed place weights. The optional flip-bits-plus-one explanation derives why the shortcut works. Preserve the slower playback and earlier content. Status: implemented; learner review pending. [Exact revised candidate](https://github.com/Dilpreet-S/Learning/blob/7f8f13488362f3885ca453d9815a276b4051e468/visual-lab/releases/r01/index.html). Browser checks: 1280/390/320 viewport, stock changes, wrap to 1111, −6 cancellation, signed +6/−6/−8, no overflow/errors, CPU speed remains 3 s. No hosted or physical-device acceptance implied.

### VFB-012 — Motivation, history, alternatives and explanatory depth (R01 local review)

Observation: the encoding screen provided hex, U+0041, Unicode and UTF-8 information without an intuitive explanation of what each is, why it exists, relevant history, why a particular convention is used, or whether alternatives exist. Learner explicitly wants this idea throughout the entire curriculum, with Go a little deeper as the explanatory layer. Decision: add a permanent progressive-depth teaching gate to blueprint §2 and the common contract for all 15 rounds. Main interaction first establishes necessary prerequisites; optional depth explains origin, meaning, derivation, alternatives/trade-offs, failure and engineering relevance without dumping jargon. Revised encoding into shared code agreement → interactive hex grouping → Unicode identifiers → actual UTF-8 bytes and prefix/payload decoding, alternative encoding sizes and malformed byte experiment. Expanded deeper notes across all nine calculation chapters. Original Lab 01, signed-number and playback revisions preserved. Status: implemented locally; targeted technical checks passed, learner confirmation and hosted/physical review pending. [Exact candidate](https://github.com/Dilpreet-S/Learning/blob/515a247a9ed1f180af3df3ed67738e4f7ef626a2/visual-lab/releases/r01/index.html) · [Evidence](https://github.com/Dilpreet-S/Learning/blob/8cfce09ea4d42c2a4714719dfc1c5130ad83a870/visual-lab/evidence/R01-ENCODING-DEPTH.md).

### VFB-013 — Consistent chapter shell and navigation

Observation: the original six-step number representation prototype and the nine-step calculation extension had different headers, progress styles and layouts. The visual discontinuity undermines the continuous learning experience. Decision: reuse one consistent shell, header/logo, typography, content width, progress and navigation pattern for the whole classroom; clearly distinguish chapter-local progress from overall round steps, and connect sequential navigation across chapter boundaries. Preserve reviewed content and interactive behavior. R01 now uses one shared header and chapter selector, the original segmented progress style in both chapters, overall steps 01–15 (chapter 1: 1–6; chapter 2: 7–15), consistent footer controls, and forward/back navigation between chapters. [Exact candidate](https://github.com/Dilpreet-S/Learning/blob/b30e7603bb2614752a67ca14fcd7b24148ed884e/visual-lab/releases/r01/index.html). Local Playwright Chromium page.set_content checks at widths 1280, 390 and 320 passed navigation through all 15 steps, chapter switching, cross-chapter forward/back, no horizontal page overflow or uncaught errors; inspected narrow-screen chapter 2. Status: positively reviewed by learner on 2026-12-21 ("perfect i like this") after the unified local candidate was presented; hosted/physical testing and final cumulative release acceptance remain pending. No change to simulator or lesson calculations. This is a permanent UI consistency regression guard.

### R01 progression decision — 2026-12-21

After the R01 isolated preview was deployed, the learner requested Development 2 and replied "ok" to the explicit acceptance/continuation request. Treat this as approval to continue from the reviewed R01 educational baseline. No statement from the learner specifically verifies live phone, offline reload or storage behavior; those checks remain pending. R02 is a new local cumulative candidate, not yet reviewed or accepted. See [R02 evidence](https://github.com/Dilpreet-S/Learning/blob/25620ec478ca5cf1c1c69bcad1d6bc80d8a7c519/visual-lab/evidence/R02-LOCAL-CANDIDATE.md).

### VFB-014 — R02 portable loading failure

Learner reported "cannot load" after receiving the portable R02 HTML. Exact cause unknown; the large embedded runtime may be a factor. Same candidate now hosted using small entry HTML and separately loaded pinned runtime assets. [Preview](https://visual-lab-r02.learning-classroom-preview.pages.dev/) · [Deployment evidence](https://github.com/Dilpreet-S/Learning/blob/98ed5785ca0f2014f0e8c71fc99971a2633356d2/visual-lab/evidence/R02-PREVIEW-DEPLOYMENT.md). Status: preview deployment verified by API; learner replied "ok good" after receiving the hosted link and Prepare/Run instructions. Positive response to the delivery change recorded; no explicit statement confirming individual runtime, offline or physical-device checks, or final R02 acceptance. Keep the approved R01 interface and curriculum; no redesign or acceptance inferred.

### R02 progression decision — 2026-12-21

After the R02 split-asset preview and positive response ("ok good"), the learner explicitly requested Development 3. This is authorization to continue from the R02 educational candidate; it is not a statement that hosted Python, physical phone, offline or storage checks were all verified. R02 remains preserved. R03 adds 18 steps and the validated native checkout/SQLite project. [Source](https://github.com/Dilpreet-S/Learning/tree/da36705350f39f3857af988d159f1c5a48695af8/visual-lab/releases/r03) · [R03 preview](https://visual-lab-r03.learning-classroom-preview.pages.dev/) · [evidence](https://github.com/Dilpreet-S/Learning/blob/5fa6f4d1041c1885a94512235b4cbc5acbf72ed6/visual-lab/evidence/R03-PREVIEW-DEPLOYMENT.md). R03 learner review pending; hosted SQLite and outstanding technical gates remain open.

### VFB-015 — Browser SQL and full analytical query reasoning

Learner asked for an alternative SQL runtime and whether logical execution order, window functions, nested queries versus CTEs are covered; positively responded to the proposed integrated SQL laboratory and sql.js-first approach. Decision: actual browser SQLite in R03; explicit logical order in M1, comprehensive windows/subqueries/nonrecursive CTEs in R06, recursive CTEs and physical plans in R08. Keep native SQLite project, teach all mechanisms and choices with editable results and progressive depth. No additional infrastructure or release count. Status: approved refinement, not implemented. npm retrieval of candidate sql.js 1.13.0 failed with DNS EAI_AGAIN in working environment; registry metadata/archive were also inaccessible through web retrieval. Subsequent retry through GitHub recovered official sql.js 1.17.0 distribution, pinned and archived with matching upstream blob identities and MIT license/author files. [Runtime candidate](https://github.com/Dilpreet-S/Learning/tree/e840436013183f55db3aa8eaec6a977270677db3/visual-lab/releases/r03/vendor/sqljs). Acquisition resolved; execution, full license-notice review, worker integration and compatibility/mobile/offline tests still pending. Official SQLite WASM remains fallback if needed. Existing R03 preview unchanged and not accepted for M1 closure.

### VFB-015 implementation update — 2026-12-21 ET

Real browser SQL integrated and isolated preview deployed; same prior R03 curriculum and native project retained. Exact source `065be25a57f00e5244d7952411257182c21657cf`, SQLite 3.54.1, CI run 50923565139: 124 tests passed and actual browser SQL at 1280/390/320px. [Live review](https://visual-lab-r03.learning-classroom-preview.pages.dev/) · [Evidence](https://github.com/Dilpreet-S/Learning/blob/bbc359d705b46776d8d68e34955eca5e226ba927/visual-lab/evidence/R03-SQL-PREVIEW-DEPLOYMENT.md). User authorized deployment, not final educational acceptance. Actual hosted behavior, physical phone, offline/persistence and remaining technical/educational review still open. No R04 advancement.

### VFB-016 — Simplify Python learning flow without losing depth (R03 review)

Learner reviewed the deployed R03 and reported: "for python the concept is good but its too complicated to understnde . maybe we can simplfy the flow and logic and code". Screenshots show lesson 52 (recoverable changes/Git): a generic source→shell→process diagram, difflib unified_diff with nested calls and an extensive runtime trace (call chain, object identities, clipped strings, explanatory caveat, separate replay/output). The intended Git/version-control concept is obscured by unnecessary Python mechanics and visual detail. This is an educational usability issue, not a rejection of real execution or memory depth.

Proposed focused refinement before M1 acceptance: teach the simplest meaningful working example first. For lesson 52, demonstrate a real checkout boundary (200 cents) and one change from > to >=; compare old versus fixed result (0 versus 10 cents), explain saved versions and diffs in terms of that concrete change, then actual local Git commands; retain difflib as optional advanced material. Across Python, use story/problem → small readable code (one new idea; expand compound expressions when helpful) → predict → synchronized active line, plain-language action, only relevant values and output → one editable experiment → independent reconstruction. Default guided replay should not expose full object graph, bytecode, stack, or irrelevant imports at once; preserve accessible detailed real trace when it teaches references, aliasing, recursion, classes, or internals. Keep essential prerequisites, alternatives and derivations via progressive depth; preserve real execution, workspace drafts, reference solutions, source history, SQL lab, and continuous checkout story. Do not hide information essential to the concept or reduce curriculum coverage. Prototype one representative revision and audit all Python lessons for similar unnecessary complexity before claiming acceptance.

Status: learner feedback recorded; proposed design not yet implemented or deployed. R03 real SQL preview and previously approved work unchanged. Review remains open; do not advance R04 merely because technical tests passed.

## Future entries

For each meaningful feedback item, record:

- Stable ID, date, round, preview URL or source commit, screen/concept and learner observation.
- Why it matters; specific approved or proposed change; priority (blocking educational issue, significant defect, minor improvement).
- Implementation source commit, verification/visual evidence, remaining limitation and status.
- Learner decision/date when applicable, and any reusable design rule added to the blueprint.
- Reopen rather than close an issue without supporting evidence. Distinguish actual feedback from an engineer's inference; do not invent a learner reaction.

Round review should be concise: what was intuitive, what was confusing, what must change, and whether the round is accepted. Detailed technical logs belong in versioned evidence when needed, not in daily learner interaction.

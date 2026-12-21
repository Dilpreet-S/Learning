# Learning: Research evidence and independent alternatives

Historical evidence snapshot; private conversation links omitted. See ../BUILD_STATUS.md for current status.

# What the first report did and did not establish

The [first report](INDEPENDENT_RESEARCH_2026-12-19.md) was a broad comparative review with several genuine source inspections and a hands-on check of the Learning preview. **It was preliminary as an architectural selection.** Most outside tools were checked against selected code or documentation, not run against common fixtures, timed on phones, or audited for transitive licenses. I gave stronger recommendations than those checks justified. Treat the previous recommendation to make Manim the default authoring renderer, JSXGraph the live-math default and a custom runtime trace the next implementation as **shortlist hypotheses**, not approved choices.

The expanded work found an actual alternative to building exercise authoring in-house: **Quarto Live ran Python and exposed progressive hints in a live browser check.** It also found a course that already separates genuine CPython call frames from a checked bytecode model, a declarative graph-and-response system, an accessible math-diagram build tool and a university study whose formative and summative outcomes differ. Findings follow the ledger; the architecture is still open. No project repository edits, installations into your project, account creation or deployments.

## How to read the ledger

- **Observed** = I used the demo or reproduced a narrow check. It does not mean integration or broad testing.

- **Source** = selected implementation/test/lesson file read, with a pointer. **Docs** = official documentation, license, paper section, curriculum or limited source excerpt. **Screened** = search hit or landing page only; insufficient for an adoption claim. **Blocked** = exact material did not resolve; no substantive claim based on the missing page.

- **Known** = a pre-Ghost mention in the two available Learning chats, original repository/checkpoints or user prompt. **Earlier independent** = surfaced during the first review and no prior mention found in those sources. **New expansion** = investigated further in this pass, not necessarily first surfaced now. **Unknown provenance** = accessible history cannot support either claim. “Not found” never means “no ChatGPT conversation ever mentioned it.”

## Method and discovery paths

1. **Establish a baseline before external search.** Located the Learning Project, read relevant windows of both named chats including the Manim exchange, and read CP-001/002 and pinned project code/documents. Used Project membership to filter later searches. The original project registry and mentor suggestions were a comparison set, not the search boundary.

2. **Search by mechanism and counterexample.** Queried university work, GitHub, GitLab, first-party docs and published papers; crossed “animations” with runnable traces, “judge” with assessment transfer, and “static authoring” with executable code. Followed dependency and upstream references. Examples: Pyodide → related projects → Quarto Live → QMD exercises, build entry points and worker; CodeBoot education paper → old source/implementation → interpreter fidelity; PRIMM/worked examples → subgoal-labeled study → formative vs exams; PreTeXt → Runestone → WeBWorK → PreFigure/Doenet; ManimCE → original engine → scene rights → browser and slideshow alternatives; PyodideU paper → repo → Unthrow compatibility cost.

3. **Promote evidence only where warranted.** Prefer actual manifests, test cases, renderer/runner source and official rights text over descriptions. Record redirects/failures separately. For a live alternative, selected the stock Python example and ran it, then opened a linked exercise and revealed its first hint. Did not infer performance or isolation from UI.

4. **Test novelty against accessible history.** Searched candidate terms in the two named chats via Project-filtered results, checked CP-002’s research inventory and deduped aliases. This caught prior mentions of **WeBWorK, Runestone and Nand2Tetris** that should not be billed as new. Exact strings are in the appendix. New results for uncommon names were negative in accessible project history; they are discoveries relative to that scope only.

5. **Stop at a decision boundary, not a repo count.** Keep a challenger if it gives a different credible way to teach or build. Discard search hits that do not change the decision; retain the meaningful rejected/deferred ones below. This is a targeted engineering search, not a systematic literature review or a complete census of search-engine results.

# Expanded investigations that could change the decision

## 1. Quarto Live: real competitor to custom exercise authoring

**New expansion; Observed + Source.** On the [Interactive Code Blocks demo](https://r-wasm.github.io/quarto-live/getting_started/editor.html), switched the output panel to Python and ran the stock loop. After runtime initialization the panel printed **11, 12, 13, 14, 15**. On [Creating Exercises](https://r-wasm.github.io/quarto-live/exercises/exercises.html), opened the first hint through the provided button. These were stock examples, not my code or your data. I did not time download, run offline, or test private grading.

- [`docs/exercises/exercises.qmd`](https://github.com/r-wasm/quarto-live/blob/main/docs/exercises/exercises.qmd) links exercise ID, pre-run setup, hints and solution using fenced markup. [`grading.qmd`](https://github.com/r-wasm/quarto-live/blob/main/docs/exercises/grading.qmd) pairs a Python checker with a named exercise and returns structured feedback. The checked example uses an output comparison; this is evidence of an extension point, not automatically good test design. A browser-delivered checker is not hidden.

- [`live-runtime/build.ts`](https://github.com/r-wasm/quarto-live/blob/main/live-runtime/build.ts) bundles separate runtime and worker entries. [`pyodide-worker.ts`](https://github.com/r-wasm/quarto-live/blob/main/live-runtime/src/pyodide-worker.ts) loads Pyodide and exposes a Comlink interface with proxy/Map/bitmap transfer. That establishes how cells run and return values, not the same separation from private data as Learning’s runner. [MIT license](https://github.com/r-wasm/quarto-live/blob/main/LICENSE.md) applies to the extension; Python/R runtimes, packages, fonts and published lessons need separate checks.

- **Disconfirms:** “We need to write our own lesson tooling to get live code, progressive hints and deterministic feedback.” An authored QMD lesson can already do much of that. **Still missing:** unified resume/evidence IDs, a genuine stepping interface for the function lesson, accessibility and travel behavior in our host. Compare a QMD lesson behind the existing shell versus the current scene authoring path. If one is substantially faster to maintain with equal assessment and access, use it for data/SQL/ML chapters; no need to force it onto every lesson.

## 2. Python Under the Hood vs. authoring a trace, vs. adopting a full editor

**New expansion; Source.** [`src/helper.py`](https://github.com/gt-xyz/python-under-the-hood/blob/main/src/helper.py) distinguishes stdout/error/value, real `sys.settrace` frames, actual disassembly, and a bounded, separately modeled operand stack. If the model cannot support an instruction or disagrees with the real run, the modeled trace can be withheld with a reason. [`tests/test_helper.py`](https://github.com/gt-xyz/python-under-the-hood/blob/main/tests/test_helper.py) checks seeded snippets and recorded states against CPython 3.14, and [`test.yml`](https://github.com/gt-xyz/python-under-the-hood/blob/main/.github/workflows/test.yml) configures regenerated-artifact checks and a browser walkthrough. Read the helper and tests; did not execute this repo’s test suite or confirm a current successful run. Exact root LICENSE lookup returned 404, not a complete rights search. The tool’s CPython-version-specific modeling and its representation formatting need review before any integration. **Disconfirms:** “There is no concrete off-the-shelf trace design close to our goals.” **Disposition:** copy the verification strategy, not the code, until an explicit license and runtime fit are clear. Teach line, call and return events first; do not volunteer to maintain a bytecode VM for M1.

**New expansion; Source/Docs, university implementations.**

- **[PyodideU](https://github.com/CodeinPlace/PyodideU)** and the [Stanford paper](https://web.stanford.edu/~cpiech/bio/papers/pyodideU.pdf) describe main-thread/cooperative scheduling and a worker implementation for instructional graphics, input and stepping. [Unthrow’s README](https://github.com/joemarshall/unthrow) exposes interpreter-version coupling; PyodideU repo also lists gaps in its worker demo. Exact root LICENSE lookup returned 404; the paper calling it open source is not a redistribution audit. An excellent compatibility question if synchronous input becomes indispensable, not a reason to replace a bounded worker now.

- **[codeBoot](https://github.com/udem-dlteam/codeboot)**: inspected repository `README.txt` listing through the rendered repo and the [authors’ interpreter paper](https://www.researchgate.net/publication/362225709_Teaching_Programming_to_Novices_Using_the_codeBoot_Online_Environment). They describe continuation-based fine-grained browser stepping, and explicitly say the instructional interpreters do not implement the whole languages. Current [hosted product](https://www.codeboot.org/) and historical source were not matched revision-for-revision; exact LICENSE path returned 404. **Use as teaching comparison**, not as transparent CPython semantics.

- **[Strype](https://github.com/k-pet-group/Strype)**: King’s College London’s frame editor, [package scripts](https://github.com/k-pet-group/Strype/blob/main/package.json) show separate browser/micro:bit builds, Pyodide preparation, service-worker generation and Playwright; [README](https://github.com/k-pet-group/Strype/blob/main/README.md) and [AGPL license](https://github.com/k-pet-group/Strype/blob/main/LICENSE.txt) distinguish code from visual assets/branding. Can reduce early syntax friction; it does not establish blank-editor interview transfer. Try a frame-first bridge only if syntax is the demonstrated bottleneck, then remove it. Do not fork the Vue editor for Learning as a default.

- **[laghab/python-course](https://github.com/laghab/python-course)**: README describes 102 lessons, a CodeMirror/esbuild/ESM author path and output string checks; MIT stated in README, full dependency rights not audited. **[stevenlb94/python-lab](https://github.com/stevenlb94/python-lab/blob/main/lessons.js)**: sampled first module directly; declarative runnable examples and lab tests in the learner execution namespace. More concrete alternatives to an empty editor than another shell rewrite, but neither sample establishes robust assessment or our narrative. No live comparison of these two.

- **[JupyterLite](https://jupyterlite.readthedocs.io/en/stable/howto/content/python.html)** documents browser virtual filesystem/caching, making it a serious fallback for notebook labs; [MyST/Thebe](https://github.com/jupyter-book/mystmd/blob/main/docs/in-page-execution.md) is a connected-kernel publishing direction, not automatically comparable offline. **[PyScript core](https://github.com/pyscript/pyscript/blob/main/core/README.md)** wraps interpreter bootstrap; does not by itself provide mastery analytics. **[Skulpt](https://skulpt.org/)** and Brython are interpreter/transpiler alternatives seen in docs; compatibility and package parity are not assumed. No controlled editor cold start or full language-equivalence comparison yet.

## 3. Declarative mathematics and accessible diagrams

**Earlier discovery, deepened here; Source/Docs.** [DoenetML README](https://github.com/Doenet/DoenetML) has real XML examples where a dragged point drives other coordinates and feedback; the platform maintains a dependency graph. Its [package manifest](https://github.com/Doenet/DoenetML/blob/main/packages/doenetml/package.json) brings in worker/parser, editor/i18n and virtual keyboard pieces; [AGPL-3.0-or-later](https://github.com/Doenet/DoenetML/blob/main/LICENSE) is real integration diligence, not a blanket ban. Standalone embed docs surfaced; no deploy/keyboard run. **Disconfirms:** “The selected renderer is the only reasonable starting point.” For a math lesson that needs both linked graphical state and a scored response, compare a tiny declarative activity to handwritten JSXGraph plus grader. For simple vector or slope manipulation only, JSXGraph may still be less operational overhead.

**New expansion; Docs and published outputs.** [PreFigure](https://prefigure.org/) by David Austin shows standard SVG and tactile diagrams derived from the same XML; the [implementation instructions](https://github.com/davidaustinm/prefigure) describe math font and liblouis dependencies, standard vs tactile builds, and optional screen-reader annotations. [Package metadata](https://pypi.org/project/prefig/) reports GPL-3.0-or-later; verify the exact runner and distribution scope before shipping tooling. **Opportunity:** put static accessible math diagrams at author time beside Manim, not after the fact. It cannot provide the live input loop itself; also include the native numeric equivalent. No screen-reader or embossing test performed.

## 4. Visual ML and full-platform counterfactual

**New expansion; Source/Docs.** In [Orange Educational’s `owgradientdescent.py`](https://github.com/biolab/orange3-educational/blob/master/orangecontrib/educational/widgets/owgradientdescent.py), the widget has a learner, guarded autoplay and step limits; official [Confusion Matrix docs](https://orange3.readthedocs.io/projects/orange-visual-programming/en/latest/widgets/evaluate/confusionmatrix.html) pass selected mistakes to a scatterplot so a student can inspect where failure occurs. [GPL-3.0+ add-on](https://github.com/biolab/orange3-educational/blob/master/LICENSE), desktop stack, no mobile embedding tested. **Opportunity:** optional online/desktop exploration and an M3 error-analysis design pattern; not a code replacement for model construction. [ConvNetJS](https://cs.stanford.edu/people/karpathy/convnetjs/) presents genuine toy training as a comparison; [Netron](https://github.com/lutzroeder/netron) is model graph inspection, not a training visualizer. Both screened for role, not run.

**New expansion; Docs/source layout.** [LearnHouse](https://github.com/learnhouse/learnhouse) is a credible alternative to DIY authoring, assignments, progress and tutor services. The repo separates Next.js/frontend and FastAPI/auth/backend, advertises code grading/AI, and has a [headless API guide](https://github.com/learnhouse/learnhouse/blob/dev/docs/content/guides/build-learning-platform/index.mdx) plus [AGPL license](https://github.com/learnhouse/learnhouse/blob/dev/LICENSE). This was an architecture/docs inspection, not grader or tutor verification. The project requirement it could overturn is “we should keep our authoring and backend indefinitely.” Today the documented features do not establish equivalence for cold travel study, audited learner-owned sync, actual trace and delayed unaided evidence. **Defer full migration** rather than pretending no competitor exists; reevaluate if multi-author publishing becomes a real need. Existing project continuity is one decision criterion, not proof the incumbent has the best UX.

## 5. A pedagogical challenger outside the tool list

**New expansion; primary paper and outcome sections.** [Margulieux, Morrison & Decker (2020)](https://doi.org/10.1186/s40594-020-00222-7) found that named subgoals in programming examples improved initial quizzes, but not mean exam performance in that course, while withdrawal/failure outcomes differed. This is more useful than a generic “worked examples work” claim. Compare a polished animation against a quiet worked example with subgoal labels such as “separate display from returned data.” Fade labels and ask the learner to generate them on a new task. Measure delayed transfer, not just preference. **This can beat a more sophisticated animation on our actual objective**; not yet measured for you.

# Prior investigation ledger: code, content and services

This section accounts for materially examined items from the first report and its research tracks. The “screened or blocked” subsection records candidates we considered but did not establish. The logs did not preserve every incidental search result; this is not a claim to list every link a search engine returned.

## Learning project and verification

- **Observed:** [public preview](https://learning-classroom-preview.pages.dev/) → Start next lesson → Trace → Coding Challenges. Visually confirmed stage controls and explicit downloadable visible tests/self-reported results. No browser code or private data submitted. Drafts, real sync, service worker endpoints and storage restore were not exercised.

- **Source:** [main at 383c1bfd](https://github.com/Dilpreet-S/Learning/tree/383c1bfde8cbad470210591246a919f8e2b2bc1c): README, ARCHITECTURE, BUILD_STATUS, CHECKPOINT_HISTORY, DECISIONS, LEARNING_PROGRAM, LEARNING_EXPERIENCE, SYNC_SETUP; `research/CP-002_TEACHING_AUDIT.md` and `CP-005_M1_M5_TEACHING_STANDARD.md`; `scripts/build.mjs` (assembly, generated SW); [`src/learning-engine/advanced.mjs`](https://github.com/Dilpreet-S/Learning/blob/383c1bfde8cbad470210591246a919f8e2b2bc1c/src/learning-engine/advanced.mjs#L68) (fixed path example); `src/learning-engine/challenges.mjs` (early function prerequisite mismatch/visible tests); `src/storage-engine/state.mjs`, `browser.mjs`, `sync.mjs`, `functions/api/sync.js` (storage/versioning, optimistic D1 revisions). Exact root LICENSE and guessed standalone SW/source endpoints did not return files; not an exhaustive license or deployment audit.

- **Source + narrow reproduction:** compared both pilot branches with main. CP-003A `experiments/offline-python/README.md`; CP-003B [e95da795](https://github.com/Dilpreet-S/Learning/tree/e95da795172a9ce946a3beca0f9a875053f8ec87) `research/CP-003B_LOCAL_PILOT.md`, `src/learning-engine/checkout-foundations.mjs`, `src/classroom/checkout-foundations-ui.mjs`, `src/classroom/local-python-lab.mjs`, `tests/local-python-browser.mjs`, `scripts/build.mjs`, `experiments/offline-python/SECURITY_LICENSE_REVIEW.md`. The known [browser log](https://github.com/Dilpreet-S/Learning/actions/runs/50444397219/job/155647968118) failed parsing even though [the engine job](https://github.com/Dilpreet-S/Learning/actions/runs/50444397240) passed. Isolated [the unmatched bracket](https://github.com/Dilpreet-S/Learning/blob/e95da795172a9ce946a3beca0f9a875053f8ec87/src/classroom/checkout-foundations-ui.mjs#L88) with a scratch parse of fetched source; a scratch-only correction parsed that file. This was not a corrected browser build or a new repo commit. [Earlier passing browser log](https://github.com/Dilpreet-S/Learning/actions/runs/50397529755) is distinct from later failure. Canonical deployed SHA was project-documented, not matched against Cloudflare build records.

- **Project conversations/documents:** Python Course Roadmap (private source, link omitted), learning v.2 (private source, link omitted), Manim/‘research was too narrow’ exchange (private source, link omitted), saved CP-001/002 checkpoint text. Read relevant windows, not a complete export of every Project asset or every message.

## Visualization and trace

- **Known family; Source/Docs:** [3Blue1Brown original Manim](https://github.com/3b1b/manim), [scene repository](https://github.com/3b1b/videos), and user-supplied [Manim Community](https://github.com/ManimCommunity/manim). Opened ManimCE’s [scene.py](https://github.com/ManimCommunity/manim/blob/main/manim/scene/scene.py), [gallery with sources](https://docs.manim.community/en/stable/examples.html), releases and license. Renderer/scene separation and author-time controls verified; no fresh scene render or mobile playback tests. Engine MIT is not the scene/media license; videos repo CC BY-NC-SA 4.0. Original-branch scene version mismatch is another reason not to copy or promise direct compatibility.

- **Earlier independent or nearby; Docs:** [Manim Slides](https://github.com/jeertmans/manim-slides) README/HTML reveal template (paced media, not live simulation); [ManimGX](https://github.com/academa-labs/manimgx) README/releases (browser Pyodide/WebGPU/Rust distinction, native bundled encoder terms; no phone test; previously mentioned in a separate Manim discussion, not claimed novel to you); [Motion Canvas](https://github.com/motion-canvas/motion-canvas) docs/quickstart and [Canvas Commons](https://github.com/canvas-commons/canvas-commons) fork README/release snippets; [flipdot/manim GitLab fork](https://gitlab.com/flipdot/manim) README environment. Deferred as baselines: more runtime or governance complexity than a rendered clip, or obsolete upstream relationship. Not judged broken.

- **Known + earlier independent; Source/Docs:** [JSXGraph `src/element/slider.js`](https://github.com/jsxgraph/jsxgraph/blob/master/src/element/slider.js) glider/snapping; MIT/LGPL alternatives. [Mafs](https://github.com/stevenpetryk/mafs) React/README/license, not a successful MovablePoint source read. [MathBox](https://github.com/unconed/mathbox) README/examples, [Georgia Tech linear transformations demo and text](https://textbooks.math.gatech.edu/ila/linear-transformations.html), and [`ila.xml`](https://github.com/QBobWatson/ila/blob/master/src/ila.xml) GFDL scope. These are useful against a requirement for manipulating a vector, not evidence of phone performance. [Cytoscape.js](https://github.com/cytoscape/cytoscape.js) MIT core, [Observable Plot](https://github.com/observablehq/plot) ISC and [GitLab Graphviz](https://gitlab.com/graphviz/graphviz) EPL 2.0 were reviewed at package/docs level; none run previously. Dynamic graph, data plot and author-time diagram are separate jobs.

- **Known + earlier independent; Source/Docs:** [OpenDSA quicksort](https://github.com/OpenDSA/OpenDSA/blob/master/AV/Sorting/quicksortCON.js): exact JSAV storyboard swaps, not a generalized input tracer; repo docs and exercise/standalone options. [JSAV](https://github.com/vkaravir/JSAV), Aalto JSAV exercises and [Algorithm Visualizer `tracers.js`](https://github.com/algorithm-visualizer/tracers.js): explicit array/graph/log instrumentation example, not a remote service assessment. [VisuAlgo](https://visualgo.net/en) terms explicitly restrict forks; learn from its controls, not vendoring. [PhET/SceneryStack](https://scenerystack.org/info-sync/simulation-development-overview/) docs on Joist/Scenery/simula-rasa; current [built simulation terms](https://phet-data1.colorado.edu/lt/licensing) checked separately from code. [GeoGebra mirror](https://github.com/geogebra/geogebra) and [terms](https://www.geogebra.org/license): EUPL source does not settle services and language/material assets. Neither full ecosystem considered a small dependency.

- **Known + earlier independent; Source/Docs:** [Python Tutor original paper](https://pg.ucsd.edu/publications/Online-Python-Tutor-web-based-program-visualization_SIGCSE-2013.pdf), service and historical/current repo docs, not code equivalence to hosted service; [Thonny `cp_tracers.py`](https://github.com/thonny/thonny/blob/master/thonny/plugins/cpython_backend/cp_tracers.py) expression-marker instrumentation; [Aalto Jsvee](https://github.com/Aalto-LeTech/jsvee)/[Kelmu](https://github.com/Aalto-LeTech/kelmu) MIT action/annotation documentation and same-page constraints. Use trace semantics and repeatable fixtures, not external snippet upload or a fork of the desktop IDE. [Nand2Tetris](https://github.com/nand2tetris/web-ide) IDE README/package breakdown and MIT license, [curriculum terms](https://www.nand2tetris.org/license) separate; already mentioned. [GitLab Scilab/Xcos](https://gitlab.com/scilab/scilab) docs/search-level for desktop block simulation, not source-tested or chosen as a browser module.

- **Known; Source/Docs:** [TensorFlow Playground `src/nn.ts`](https://github.com/tensorflow/playground/blob/master/src/nn.ts) true toy forward/backprop; [CNN Explainer `Overview.svelte`](https://github.com/poloclub/cnn-explainer/blob/master/src/overview/Overview.svelte) view/store detail transitions; [Transformer Explainer](https://github.com/poloclub/transformer-explainer) demo markup/docs, code license and browser model description, not weight/onnx performance or rights. [Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) opened as an author example in the first review; not license-cleared or a code package. [Bret Victor](https://worrydream.com/ExplorableExplanations/) design essay, [Hundhausen et al.](https://doi.org/10.1006/jvlc.2002.0237) article/abstract: learning behavior around a visual matters; not a claim that animation is best.

## Practice, textbooks and pathways

- **Known or previously named by project:** [futurecoder chapter `c09_functions.py`](https://github.com/alexmojaki/futurecoder/blob/main/core/chapters/c09_functions.py) actual Page/step structure, prediction and error-specific feedback (MIT listed; first-pass exact license fetch differed by path); [Exercism `flatten_array_test.py`](https://github.com/exercism/python/blob/main/exercises/practice/flatten-array/flatten_array_test.py) and [MIT license](https://github.com/exercism/python/blob/main/LICENSE); teach selected tests and variants without migrating the platform. [Runestone CodeLens](https://runestone.academy/ns/books/published/authorguide/directives/codelens.html) docs distinguish build-time recorded frames from ActiveCode, [PreTeXt interactive exercises](https://pretextbook.org/doc/guide/html/topic-interactive-exercises.html) document seeded variants, [Runestone DSA book](https://runestone.academy/ns/books/published/pythonds3/index.html) TOC and companion/license excerpts; don’t infer book reuse from tooling license. [WeBWorK `pg/LICENSE`](https://github.com/openwebwork/pg/blob/main/LICENSE) engines differ from the [OPL bank terms](https://github.com/openwebwork/webwork-open-problem-library/blob/main/OPL_LICENSE) with per-file exceptions. [Tech Interview Handbook](https://github.com/yangshun/tech-interview-handbook), [Coding Interview University](https://github.com/jwasham/coding-interview-university), AlgoMaster/AlgoMonster, LeetCode, Mimo and the prior Python-for-ADHD reference were **baseline/known, not a fresh source audit**.

- **Earlier independent or no prior mention found:** [PrairieLearn external grading example](https://github.com/PrairieLearn/PrairieLearn/blob/master/docs/externalGrading.md), concepts/getting-started, actual [mixed license file](https://github.com/PrairieLearn/PrairieLearn/blob/master/LICENSE): authored random parameters, grader containers, formative/summative separation, associated ops/rights. [STACK](https://github.com/maths/moodle-qtype_stack) docs and GPL-v3 vs CC BY-SA samples; symbolic math response trees without claiming need to lift its server stack. [H5P Interactive Video](https://github.com/h5p/h5p-interactive-video) manifest/docs, [branching scenario](https://github.com/h5p/h5p-branching-scenario) catalog level; library licenses vary, and narration/assets separate. [CMU OLI Torus](https://github.com/Simon-Initiative/oli-torus) platform architecture/README and MIT label; adaptive activity approach not a live test. [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) README and [benchmark](https://github.com/open-spaced-repetition/srs-benchmark): recall-model comparison, not coding mastery; guessed source path not accessed. [CSES](https://cses.fi/problemset/) problem index only; no bank-rights audit. [Open Data Structures](https://opendatastructures.org/) open book and linked source listings; [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) course/assignments; not graded by us.

- **Math/SQL/data:** [Levin Discrete Mathematics 4e](https://discrete.openmathbooks.org/dmoi4.html) early investigations and noncommercial share-alike vs [3e](https://discrete.openmathbooks.org/dmoi3.html) CC BY-SA; Georgia Tech above. [Harvard CS50 SQL](https://cs50.harvard.edu/sql/) course outline/project and [rights](https://cs50.harvard.edu/sql/license/); [PGExercises](https://pgexercises.com/) author’s SQL practice structure and CC BY-SA terms, no test-case audit. [Berkeley Data 8 textbook](https://github.com/data-8/textbook) repo structure and [course text](https://data8.org/sp25/textbook/); inspected as notebook/OER pattern, not full lab catalog or rights clearance. [ISLP](https://www.statlearning.com/) author’s labs/contents, [OpenIntro](https://www.openintro.org/book/os/) contents/accessible format, [Mathematics for Machine Learning](https://mml-book.github.io/) and [Missing Semester](https://missing.csail.mit.edu/) landing/overview only. [GitLab FAIR workflow](https://gitlab.com/fdm-nrw-gitlabexamples/pythondatavisualization/-/blob/main/README.md) and Snakefile page: README/pipeline shape and dataset terms used; exact source body and code license not established, correcting any earlier implication of a full Snakefile audit.

- **ML/systems:** [D2L convolution lesson](https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html) and separate [text](https://github.com/d2l-ai/d2l-en/blob/master/LICENSE) / [sample-code](https://github.com/d2l-ai/d2l-en/blob/master/LICENSE-SAMPLECODE) licenses. [micrograd engine](https://github.com/karpathy/micrograd/blob/master/micrograd/engine.py) actually inspected (topological backward, accumulating shared gradients); [Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) repo sequence and MIT code, not media. [Stanford CS336](https://stanford-cs336.github.io/) assignments outline, [assignment 1 license](https://github.com/stanford-cs336/assignment1-basics/blob/main/LICENSE) and sample lecture/assignment-2 excerpts; not run. [UC Irvine Occupancy Detection](https://archive.ics.uci.edu/dataset/357/occupancy+detection) verified dataset terms, not trained. [scikit-learn’s leakage guidance](https://scikit-learn.org/stable/common_pitfalls.html), [Full Stack Deep Learning](https://fullstackdeeplearning.com/llm-bootcamp/), [Made With ML](https://madewithml.com/) site, [DTC LLM Zoomcamp project](https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md), [MLOps Zoomcamp project](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md) and monitoring README, [MIT distributed systems](https://pdos.csail.mit.edu/6.824/) lab outline. Educational references and rubrics, not redistributed packages or substantiated interview outcomes.

## Infrastructure and educational evidence

- **Runtime/data:** [Pyodide 0.29.3](https://pyodide.org/en/0.29.3/project/about.html) and [MPL distribution FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/); [JupyterLite](https://jupyterlite.readthedocs.io/en/latest/) / [Pyodide kernel](https://github.com/jupyterlite/pyodide-kernel) docs and repo, Xeus alternative docs only; [marimo WASM](https://docs.marimo.io/guides/wasm/); [SQLite WASM storage](https://www.sqlite.org/wasm/doc/trunk/persistence.md) and public-domain docs; [DuckDB-WASM overview](https://duckdb.org/docs/stable/clients/wasm/overview) and MIT text (one execution environment, no mobile benchmarks); [SQLime](https://github.com/antonz/sqlime) example UX, not run; [gVisor architecture](https://gvisor.dev/docs/architecture_guide/intro/) defensive isolation reference, not used or tested.

- **Storage/cloud/API:** [MDN Background Sync](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API), [quota/eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria); [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/), [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [D1](https://developers.cloudflare.com/d1/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) and [Containers](https://developers.cloudflare.com/containers/platform/pricing/) limits; [Firebase Offline](https://firebase.google.com/docs/firestore/manage-data/enable-offline), [Supabase pricing](https://supabase.com/pricing), [Automerge concepts](https://automerge.org/docs/reference/concepts/); [OpenAI API data controls](https://platform.openai.com/docs/guides/your-data) and eval/pricing docs, [MCP tool specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools). These are published capabilities/limits, not project account costs, API evaluations, tested sync/guardrails or contractual terms. Default Firebase/Supabase migrations and CRDTs deferred; no need established that justifies erasing the current sync implementation.

- **Primary educational sources:** [PRIMM, Sentance/Waite/Kallia](https://eprints.gla.ac.uk/229013/) school intervention; [Ericson/Parsons](https://www.cs.uni.edu/~schafer/cohort3/Methods/ReadingsBackups/mod2/ParsonsProblems.pdf) completion scaffold; [Karpicke & Roediger](https://pubmed.ncbi.nlm.nih.gov/18276894/) delayed vocabulary retrieval; [Cepeda et al.](https://pubmed.ncbi.nlm.nih.gov/19076480/) practice interval vs retention horizon; [Butler](https://pubmed.ncbi.nlm.nih.gov/20804289/) transfer to new prose questions; [Chi et al.](https://www.sciencedirect.com/science/article/pii/0364021389900025) self-explanation. Examined abstracts/result sections and implications, not a methods/meta-analysis replication. [IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1), [CAST UDL](https://udlguidelines.cast.org/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) are guidance/standards, not individual ADHD effectiveness tests.

- **AI tutoring papers:** [Bastani et al.](https://www.pnas.org/doi/10.1073/pnas.2422633122) distinguishes performance with assistance from later unaided math performance; [Kestin et al.](https://www.nature.com/articles/s41598-025-97652-6) tests bounded college physics pedagogy; [Tutor CoPilot](https://arxiv.org/abs/2410.03017) augments human tutors. None establishes autonomous tutoring or reliable mastery scoring for Learning. The first pass correctly flagged the risk, but no assistant/eval suite was run.

## Screened, blocked, or not selected for further review

Desmos, Recharts, standalone D3, R2D3 (unavailable direct page), Tangle, Idyll, Vega, Nicky Case examples, Revideo, Cyberbrain, Birdseye, other Python Tutor forks, NN-SVG, Lucid, eMath geometry editor, Web VPython/EjsS, Berkeley Java visualizers, Cornell CS6120/Bril snippets, University of Washington Vega-Lite/Altair curriculum repo listing, SciLab/Xcos secondary results, GitLab b-data Jupyter Docker stack, GitLab Snakemake tutorial and LibreTexts (sign-in redirect), Jeff Erickson (interstitial), Runestone FOPP exact license (unavailable in that check), additional WeBWorK exercise packs, Basthon and Starboard (dependency-list discoveries only), Cubite (dependency-list only). In learning science, Freeman/Deslauriers, Hake/Mazur, Ericsson, Mayer, Atkinson/Renkl/Merrill and math interleaving appeared in search/selected excerpts but were not a critical effect-size review; no final claim depends on them. Screening and inaccessible pages do **not** constitute technical rejections.

# What would falsify each architectural choice?

- **Custom authoring vs. composable publishing.** Build the same grocery functions lesson in a scratch copy using the current shell and a Quarto document with a thin launch/return wrapper. Use the same prompt, function examples, tests and hint words. Score editing effort for a follow-up change, no-network fallback, predictable versions, accessible controls, and returning to the same study step. If Quarto wins on author effort without breaking these boundaries, drop the plan to build those controls in-house. Existing project files need not change to run the comparison.

- **Live math renderer vs. declarative activity vs. no renderer.** Give the same derivative/projection task in a native SVG-and-input baseline, an isolated Doenet model and a JSXGraph variant. Compare keyboard and touch parity, a synchronized numeric explanation, exactly redoable state and learner prediction on a new example. Choose the lowest author/runtime cost that passes, not the prettiest demo. For static reading, include an annotated PreFigure output and a Manim clip with transcript; separate tactile/transcript availability from actual screen-reader testing.

- **Trace truth vs. hyper-detailed simulation.** Use an aliased list changed once, a returning function and a printing-only function, and a normal exception fixture. Compare emitted stdout, return, reference identity and exception at defined points against the pinned interpreter. Treat a no-trace result as a valid fallback for unsupported code, not a reason to invent a trace. Use historical CodeLens as a recorded baseline and the CPython helper as a reference for fixture design; do not ship either unlicensed or unverified.

- **Instructional evidence vs. visual polish.** Match two unseen concepts and equalize time. Compare subgoal-labeled worked example vs animation on explanation and a new delayed problem, counterbalance order where possible, and report times/confidence separately. One learner’s result supports a product choice, not a general efficacy claim.

- **Full LMS vs. owned shell.** Ask whether a hosted or self-hosted comparison can carry stable evidence IDs, hide answers in independent mode, export real data, and preserve travel/recovery behavior. If authorship/publishing needs materially change and a pilot meets those constraints, revisit LearnHouse, PrairieLearn or Torus. Today the open questions are bigger than the verified win. Cloud hosting, teacher enrollment and certification are not yet the project’s gates.

# Remaining unknowns and omissions

1. **No controlled side-by-side implementation bake-off.** Live Quarto demo execution is one real check, not the above comparison. No fresh CE rendering, generated PreFigure artifact, local Doenet assembly, independent runtime suite on the Python course alternatives, or mobile bundle, battery and accessibility measurements. No formal product pricing comparison against actual usage.

2. **No validated learner outcome for a new tool.** No interview, retention or randomized results for this learner. Published results for different populations/tasks don’t rank Manim vs SVG or prove ADHD accommodation. Repeated starts, genuine equipment and two-device sync are acceptance checks still owed.

3. **No full security, content, maintenance or legal review.** Dependency and license checks were selective. Did not build an SBOM, clear transitive fonts/models/data or validate account-level quotas; did not audit every external service or use any private code/credentials in a demo. Missing root LICENSE is not evidence of permission. Compare last supported releases, active maintainers and real regression coverage before adopting; do not substitute stars or a search timestamp.

4. **History is incomplete.** “New to Learning” is relative to indexed Project chats and available checkpoints. I cannot rule out older private/unindexed references, or inspect uncommitted files, all design sketches, all 67 lessons atomically, or the private learner vault. I did not match the deployed SHA in Cloudflare’s console.

5. **Search breadth is uneven.** Strongest evidence: code/trace/authoring and the small classroom audit. Weaker: live mobile/editor UX, audio and assistive tech, graders/hosted notebooks, LMS migrations, algorithm/course coverage and pedagogy across the full 24 months, operational AI tutoring experiments, non-English OER and GitLab-only communities. Some links exposed only abstracts or source fragments. No claim of a comprehensive systematic review, nor proof no superior tool exists.

**Status:** broader research with documented comparisons and one live external check; **not final architectural approval**. Prior conclusions unsupported by an independent comparison remain candidates. No change was made to your project.

# Appendix: search log

These are entered query strings reconstructed from the actual calls, not examples of queries someone could run. Direct URL opens, repository connector lookups and follow-links are itemized in the ledger rather than represented as text searches. Some batches reused the same query or used source domain filters. An entered name is not evidence that item was inspected.

## First review: visualization, implementation and discovery

```text
Manim Community GitHub source Scene Cairo OpenGL MIT license docs 3blue1brown videos license
Motion Canvas GitHub packages 2d core MIT TypeScript editor interactive animation export release
MathBox GitHub source docs MIT maintenance JSXGraph dual LGPL MIT Desmos GeoGebra licenses
Mafs React Github MIT Plot Vector accessibility Recharts D3 Observable Plot JSXGraph
Python Tutor GitHub pg_logger execution visualizer license source Python 3.12 pedagogical model
Algorithm Visualizer OpenDSA JSAV GitHub trace license VisuAlgo license usage
University Python Tutor alternative Thonny Birdseye Cyberbrain Python debugger trace GitHub
GitLab PhET interactive simulation github joist simula rasa accessibility code license educational simulations
Gitlab mathematical animation interactive geometry educational simulation GitLab Jupyter GeoGebra manim open source
eMathStudio GitLab GeoGebra JavaScript open source geometry interactive GitLab JupyterLite
GitHub 3b1b videos license shaders 2026 manim releases Motion Canvas releases Revideo source Canvas Commons
GitHub OpenDSA JSAV Finnish Aalto JSVEE Kelmu Java Python execution GitHub license
R2D3 Observable explorable explanations Bret Victor Tangle Nicky Case Svelte examples open license TensorFlow playground
PhET licensing CC BY 4.0 CC BY-NC 4.0 HTML5 source code MIT official 2026 research PhET implicit scaffolding
Aalto JSvee Kelmu source GitHub execution animations program visualization GPL Python
VisuAlgo terms of use educational copyright source source code GitHub active National University Singapore
site:github.com TensorFlow Playground Distill CNN Explainer Georgia Tech Svelte source MIT graph Lucid interactive 3D NN-SVG
GitHub ManimGX WebGPU source license spec examples Python browser release manimgx
site:github.com canvascommons canvas commons motion canvas fork release timeline
site:github.com docs Manim interactive embed Manim Slides HTML v7 reveal.js code license
site:gitlab.com interactive simulation virtual labs JupyterLite Web VPython source library math visualization educational
GitHub transformer explainer poloclub in browser onnx model source license Svelte GitHub LLM visualization bbycroft
Hundhausen Douglas Stasko meta study algorithm visualization 2002 engagement Naps engagement taxonomy original PDF
Aalto Jsvee Kelmu modules expression evaluate annotate source pedagogical Aalto
web based interactive linear algebra Dan Margalit Joseph Rabinoff MathBox recipe source open linear transformations license
canvas commons license latest GitHub 2026 MathBox releases 2026 Manim releases latest
site:gitlab.com Graphviz Graphviz gitlab EPL license DOT source svglite classroom interactive pipeline
site:github.com cytoscape js license MIT network graph compound dag accessibility source Observable Plot license ISC
site:github.com pyodide pyodide timeouts setInterruptBuffer isolation docs SharedArrayBuffer trace 2026 Python sys.settrace
site:github.com margalit rabinoff interactive linear algebra GitHub mathbox demos build license
site:github.com thinkpy interactive DSA text source Runestone pythonds3 license sample activecode codelens
site:github.com algs4 visual trace data structures algorithm Berkeley CS61B visualizer data structures source
site:github.com Plot visual regression raster browser canvas Vega accessibility ARIA Observable Plot license
Runestone Academy PreTeXt ActiveCode CodeLens Parsons GitHub license interactive textbook architecture open source university
PrairieLearn question generation external grader university github AGPL source python assessment examples variant workspace
GitLab upstream Moodle STACK Maxima JSXGraph STACK assessment license GitHub authoritative Moodle quiz
Berkeley Data 8 computational and inferential thinking textbook GitHub license notebook data 8 randomness sampling prediction
Carnegie Mellon Open Learning Initiative OLI Torus Github AGPL adaptive learning activities knowledge components
H5P GitHub interactive video branching scenario xAPI licenses core MIT GPL content library H5P official
Nand2Tetris web IDE source github NAND emulator hardware simulator license course official
Cornell CS 6120 Bril GitHub interactive compiler interpreter trace lesson license education
algorithm visualization GitLab open source university interactive Jupyter notebook Observable GitLab examples scientific educational software
site:gitlab.com GeoGebra source repository gitlab geogebra engine EUPL official
site:gitlab.com scilab official xcos open source simulation learning visual GitLab
site:gitlab.com open educational interactive mathematics learning assessment WIMS AMC free software
GitLab open educational resource interactive mathematics JSXGraph IDE SageMath Jupyter GitLab virtual labs source official
```

## First review: learning science, curricula and architecture

```text
Karpicke Roediger 2008 repeated retrieval Science 80 percent test original paper Cepeda spacing 2008 optimal gap distributed practice
Eric Mazur Hake interactive engagement physics original paper Freeman active learning 2014 PNAS Deslauriers 2019 learning feeling
Ericsson Krampe deliberate practice original 1993 Parsons problems systematic review Ericson programming PRIMM Sentance original study
CAST UDL Guidelines 3.0 W3C WCAG 2.2 reduce motion ADHD learning multimedia Mayer segmenting study
PRIMM teaching programming Sentance Waite Kallia 2019 13 schools study
Barbara Ericson Parsons problems randomised solve write code efficiency 2017 University Michigan
Kestin AI tutoring outperforms in class active learning 2025 Harvard randomized Scientific Reports
Bastani generative AI can harm learning randomized tutors 2025 PNAS guardrails Kestin AI tutoring Harvard
site:github.com fsrs typescript ts-fsrs license optimizer benchmarks py fsrs
site:github.com d2l-ai d2l-en LICENSE CC BY SA Apache 2 chapter attention transformers
site:github.com karpathy nn-zero-to-hero micrograd makemore license MIT attention GPT
site:gitlab.com snakemake workflow tutorial reproducible scientific computing source GitLab
site:gitlab.com fdm-nrw gitlabexamples pythondatavisualization Snakefile licensing
site:pretextbook.org interactive fill in exercise Runestone PreTeXt GitLab textbook open discrete mathematics Oscar Levin
site:github.com PrairieLearn prairielearn license randomized assessment question server.py
site:github.com Dailos WeBWorK PG source license Open Problem Library
site:github.com Stanford CS336 assignment systems tokenization transformer license public course 2026
site:github.com DataTalksClub llm-zoomcamp retrieval evaluation monitoring license
site:github.com DataTalksClub mlops-zoomcamp license monitoring orchestration homework
site:archive.ics.uci.edu occupancy detection Candanedo Feldheim CC BY 4.0 dataset
site:github.com open-spaced-repetition srs-benchmark recall log loss retentions fsrs
Chi Bassok Lewis Reimann Glaser 1989 self explanations study worked examples original pdf
Atkinson Renkl Merrill 2003 fading worked solution steps self explanation prompts experiment
Rohrer Dedrick Stershic interleaved practice mathematics randomized original pdf
Butler 2010 repeated testing transfer novel questions original experiment
site:developer.mozilla.org service worker background sync limited availability storage quotas persistence IndexedDB offline cache PWA
site:pyodide.org web worker interrupt SharedArrayBuffer Pyodide requirements packages
site:docs.jupyter.org jupyterlite browser limitations indexeddb pyodide xeus licensing
site:sqlite.org wasm OPFS sqlite browser worker cross origin isolated DuckDB WASM docs
site:developers.cloudflare.com workers pricing free 100000 D1 pricing Pages functions R2 pricing
site:firebase.google.com firestore offline persistence last write wins Web authentication pricing Spark
site:supabase.com pricing free paused inactivity realtime postgres row level security
site:automerge.org docs CRDT storage sync merge text Automerge license
site:platform.openai.com docs evals API pricing data controls retention Responses API OpenAI
site:modelcontextprotocol.io specification authorization security best practices prompt injection human in the loop tools
site:arxiv.org AI tutoring guardrails Bastani Kestin Tutor CoPilot randomized learning evidence
site:w3.org WCAG 2.2 reduced motion target size focus not obscured accessibility mobile
generative AI can harm learning Bastani tutor guardrails randomized PNAS actual study open access
Tutor CoPilot real time expert like AI assistance human tutors randomized paper Stanford grade mastery
Kestin AI tutoring significantly outperforms active learning classroom Scientific Reports randomized college physics
JupyterLite pyodide kernel source JupyterLite Xeus Python BSD GitHub serviceworker contents storage
Pyodide 0.29.3 MPL 2.0 pyodide license about pinned
DuckDB wasm official docs browser default single thread memory MIT SQL tutorial Arrow
site:gitlab.com sandbox browser wasm education notebook code Jupyter pyodide MARIMO PyCafe sqlime open source
site:developers.cloudflare.com r2 workers pages static 25 MiB file limit pages
```

Project history queries included `Learning` (Projects), `why are we making everything`, `12, 16`, `diagnostic baseline`, `research gate`, `CP-003C`, `learning pilot`, `M1_SOURCE`, and `machine mechanism`. Then opened relevant message windows, checkpoint files and pinned vendor/project paths. Those were reads, not a claim to cover every chat turn.

## Expanded searches, December 19

```text
browser Python educational debugger Skulpt Brython PyScript Pyodide trace source sys.settrace step debugger Blockly execution Open source GitHub
github local browser educational coding trace pyodide snoop debugger pyscript turing Python sys.settrace curriculum Python online editor source pythontutor
JupyterLite service worker cross origin isolation kernel docs offline WebAssembly puzzle JupyterLite content GitHub
GitLab interactive textbook CodeBoot pythontutor jsav interactive CS Academy cs academy source portable tracing Parsons open source Trail repository official
Runestone components source codelens activecode github parsons adaptive runestonecomponents lib interactive textbook tutorial
Jupyter Book MyST Thebe Quarto live Pyodide standalone quarto live webR GitHub license service worker interactive open textbook
site:github.com learnhouse open-source LMS license courses video interactive learning framework H5P Open edX activities GitHub
open source machine learning interactive playground Orange visual programming Orange3 learning source scatter classification confusion matrix open source educational official
github ml visualizations Falstad neural network convnetjs netron ml educational model explorer interpretable ml Shiny learn source tool
IDE educational Python MIT Scratch blocks open source Strype frame based editing Python source BlueJ object bench visualization official
site:github.com/r-wasm/quarto-live pyodide-worker editor grader exercise source live-runtime quarto-live
site:github.com/Doenet/DoenetML `answer` packages doenetml test graph variant credit achieved license
site:github.com/k-pet-group/Strype src pyodide frame parser package repository typescript
site:github.com/biolab/orange3-educational logistic regression gradient ows gradient descent world owgradientdescent.py license
PyodideU Unlocking Python Entirely in a Browser for CS1 Stanford MIT GitHub code checker conference 2024
CodeBoot Marc Feeley Universite Montreal Github codeboot debugger source javascript pyide step Python repository license
DoenetML official documentation answer variants graph npm DoenetViewer license source package DoenetML
Buggy exercises feedback novice programming randomized adult correction code tracing worked examples subgoal labels Margulieux CS1 independent transfer original paper
PreFigure accessible tactile math diagrams official prefigure GitHub source braille SVG XML license David Farmer
site:github.com/learnhouse/learnhouse apps api assignments playgrounds ai tutor point code execution source routes Docker compose README
site:github.com/udem-dlteam/codeboot codeboot source Skulpt interpreter parser tokenizer JavaScript license scm
```

The Runestone-components search used GitHub/Runestone domain filters. Exact-name provenance searches: `python-under-the-hood`, `quarto-live`, `Strype`, `Orange3`, `codeBoot`, `PyodideU`, `learnhouse`, `PrairieLearn`, `Manim Slides`, `FSRS`, `WeBWorK`, `OpenDSA`, `Graphviz`, `Nand2Tetris`, `PreTeXt`, `JupyterLite`, `Thonny`, `Cytoscape`, `JSXGraph`, `Skulpt`, `Runestone`, `Mafs`, `Python Tutor`, `Beaker`, `Thebe`, `futurecoder`, `PreFigure`, `Doenet`, `Margulieux`, `subgoal labeled`, `PyScript`, `ConvNetJS`, `Netron`, `OLI Torus`, `STACK assessment`, `ManimGX`, `CSES`, `Observable Plot`, `Jsvee`, `Kelmu`, `H5P`, `Hundhausen`, `Quarto Live`, and `Python Under the Hood`. Checked matches belonged to Learning, not a similarly named project. A negative result never establishes absence across unindexed messages or historical documents.

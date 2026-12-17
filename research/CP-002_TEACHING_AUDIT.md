# CP-002 — Teaching architecture and curriculum gap audit
2026-12-17 | Audit pass 1, awaiting educational-design acceptance. Documentation only; no app change or deployment.

## Evidence and scope
Read current main AGENTS, program/experience/decisions/build-status documents, sprint roadmap and assessment source, advanced lesson generator, visual renderer, challenge bank/selector, coding UI and build/cache script. Current Cloudflare canonical deployment verified by read-only API: 76e02e39-e270-4127-b427-9fc567a40061, commit 71cef6e9ea2354417ad97fec22e2cf1192afe0ef, success. Source-level observations below are not a fresh runtime or accessibility test. Historical CI is recorded in BUILD_STATUS. No private learning data accessed. Prior prototypes are isolated, not production. This audit maps all 67 groups, not a line-by-line mathematical or license audit of all upstream repositories.

## Findings (severity: P0 blocks educational acceptance; P1 major missing depth; P2 refinement)
- P0: advanced.mjs advLab creates three generic frames (input/process/result), a single digit slider, one missing-line exercise and generic reasoning distractors. The shared foundationDraw uses fixed-size rectangular nodes. This is why graph algorithms show path costs but no graph, neurons show scalar arrays but no network, and word tokens overlap fixed cells. Correct arithmetic is not a correct visual account of a mechanism. Replace by topic-specific scene adapters and actual state transitions. Fixed cases remain explicitly labeled toy models.
- P0: the roadmap has no CNN group and no explicit calculus/function/nonlinearity prerequisite path. Vectors/matrices and probability are compressed; scalar dot product does not teach matrix transformations. Split groups into connected micro-stops while preserving original group IDs and existing evidence. Add CNN after neuron/activation/backprop/training basics; connect image representation, kernels, feature maps, pooling, channels and training. Budget as a proposed scope change; do not silently add weeks.
- P0: codingOpen has textarea, download-to-local-Python, manually reported score, plain hint/reference. ch01 unlocks before functions/return; wrapper does not teach what return means. Many advanced tasks assume slicing/comprehensions/while/dicts/lambda/imports not explicitly taught. Gate by concept prerequisites, not a single group. Add scaffolded then independent problem modes, integrated runtime, progressive visual remediation and real tests. Keep old self-reported evidence separately.
- P0: all advanced concept prerequisites form a linear previous-group chain, which is sequencing, not a dependency graph. Map atomic concepts and teach any essential missing prerequisite in the core sequence, never hidden in optional detail. Distinguish taught, practised, independently demonstrated and retained.
- P1: quiz questions are distinct fixed IDs but visible in source and many are variations on a small numerical model. Need varied transfer, counterexamples, debugging, independent implementation, explicit confidence and explanation, delayed novel tasks. Public client tests are not secret hidden tests. Mentor review remains important.
- P1: daily adaptive recommendation currently uses self-reported test success and a repeat of the same task for delayed evidence. Preserve historical records; new recommendation should distinguish automated runs, assistance and independent delayed transfer on a different problem. Validate promotion with synthetic fixtures, not claims about the learner.
- P1: build.mjs concatenates vanilla JS, no package manifest at root, PWA caches only shell and icons. Runtime/large media assets are not cached. Introduce a pinned modular bundler incrementally, retaining origin/state/IDs and standalone core fallback. No full React rewrite.
- P1: story bridges are often only “earlier: [title]” or a one-sentence context. An actual mission must make the next abstraction necessary. Begin each chapter with a problem, show competing approaches, let the learner choose/experiment, derive, name, formalize, implement, check boundaries and transfer.
- P2: diagram labels, contrast, resizing, touch targets, replay, reduced motion, keyboard and screen-reader equivalence need real visual review on devices. Preserve the accepted sticky rails, concise outline, four stages and private journal. Do not solve this by adding a dozen visible tabs.

## Proposed instructional architecture
Preserve Discover / Trace / Practice / Explain. Within Discover, maintain a short chain of question → obstacle → experiment → discovered rule → term → bridge. Trace executes a real model with reversible snapshots, source lines, relevant state, manual/play controls and input variants. Practice starts with a prediction or worked example, fades help into modify/debug then make. Explain compares alternatives, states constraints and complexity after prerequisites, elicits an independent explanation and schedules later transfer. Essential derivations are in the core path, split into digestible steps; deeper proofs/history and optional external media can expand. Original short offline videos with captions/transcripts complement interactive scenes, not replace them. Links are supplemental only; no external study requirement. Do not promise a personalized medical outcome.

Content schema proposal: stable groupId + conceptId; prerequisites; learning objective; mission and prior/next bridges; misconception; core micro-scenes; visual adapter and model version; meaningful controls; derivation; vocabulary; executable examples; transfer and validation rubric; optional depth/video/source/licensing; evidence and acceptance state. A compiler verifies ID uniqueness, dependency DAG and availability, not the pedagogical quality of prose. Each visual adapter owns geometry and renders state generated by a separate deterministic model. Reusable transport/controls/theme/accessibility are shared; subject geometry is not. Store new evidence versioned and preserve existing history. Preview remains non-recording except explicitly saved questions.

## All 67 roadmap groups — proposed rebuild map
Each row gives key prerequisites or missing bridge, necessary mechanism/derivation, and a practical transfer. All groups are first-pass in production; none is upgraded or accepted by this audit. P0 for missing core prerequisites, P1 for depth/visual remediation; exact micro-stop ordering requires review.

| Week/group (existing ID suffix) | Prerequisite/why | Mechanism to reveal and derive | Independent transfer |
|---|---|---|---|
| W1 computation 01 | Human goal vs exact rule | Manipulate samples; total vs mean; CPU abstraction layers | Pick correct rule for stock |
| W1 execution 02 | Input/rule/output | Program counter, instruction order, evaluation, output vs expression | Predict and repair ordering |
| W1 representation 03 | Value vs physical bits | Binary switches, place value, character encodings, typed conversion | Diagnose text concatenation |
| W1 variables 04 | Values/objects | Names→objects, RHS before binding, rebind vs change | Trace aliases of immutable values |
| W2 operators 05 | Types and names | Groups/remainders, operator tree, precedence, type behavior | Pagination incl zero/boundary |
| W2 Boolean 06 | Comparisons | Truth tables/gates, short circuit, conditions and negation | Design two-factor release rule |
| W2 branching 07 | Predicate | Forked control flow, indentation, mutually exclusive paths | Temperature classification boundaries |
| W3 loops 08 | Branches, sequence mini-prerequisite | Cursor over items, accumulator invariant, zero iterations, while termination | Count/filter unseen inputs |
| W3 collections 09 | Representation/iteration | Index ruler, strings vs lists, length, slicing, bounds | Extract and reverse identifiers |
| W3 references 10 | Names and mutable lists | Object identity graph, append/rebind, shallow/nested copies | Preserve original batch |
| W4 functions 11 | Names/control flow | Input-output contract, call stack, local binding, return vs print | Implement reusable transformation |
| W4 exceptions 12 | Calls and invalid types | Exception propagation, specific handler, assertions, test boundaries | Parse valid and invalid inputs |
| W4 modular 13 | Functions/tests | Dependency/dataflow diagram, imports, interfaces | Compose and test a small pipeline |
| W5 growth 14 | Loops, counting, function graphs | Plot operation counts vs n, asymptotic bounds and memory | Compare two approaches from counts |
| W5 arrays 15 | Indexing/loops | Random access vs scan, insert/shift, substring | First occurrence and longest run |
| W5 hashing 16 | Equality/arrays | Hash→bucket, collisions/resizing, set/map, frequency counts | Duplicate and complement pair |
| W6 stack/queue 17 | Collections | Push/pop vs enqueue/dequeue; animated order and costs | Balanced delimiters, FIFO jobs |
| W6 linked 18 | References | Nodes, next pointers, traversal, insert/delete, cycles | Insert after node; detect cycle |
| W6 search/sort 19 | Indexing, order, complexity | Bubble comparison/swaps/invariant; insertion/merge intuition; binary search interval | Implement boundary search; compare sorting costs |
| W7 recursion 20 | Calls/conditions | Expand/shrink frames; base case, return unwinding, stack space | Recursive tree/digit problem |
| W7 trees/heaps 21 | Nodes/recursion | Tree traversals, BST vs heap invariants, sift swaps | Top-k and traversals |
| W7 graphs 22 | Queue/stack/set | Node-edge topology, BFS/DFS frontier, visited, components | Reachability and shortest unweighted path |
| W8 vectors/matrices 23 | Coordinates, functions, arithmetic | Vector arrows, dot-product projection, basis and matrix transform; dimensions | Weighted score and matrix-vector prediction |
| W8 probability/statistics 24 | Fractions, functions | Sampling histogram, conditional probability, expectation, variance, uncertainty | Compare sample rates honestly |
| W8 DSA review 25 | Previously taught patterns | Brute force→complement lookup with index trace; observed costs | New mixed unlabeled problems |
| W9 pointers/window 26 | Arrays, invariants | Moving pointers and window, update vs recompute; when negative values break rule | Fixed and valid variable windows |
| W9 prefix/interval 27 | Accumulation/index | Cumulative ruler, subtraction, half-open intervals | Multi-range totals and overlaps |
| W9 greedy/search 28 | Order, bounds | Interval timeline, exchange argument, monotone feasibility | Scheduling and threshold search |
| W10 backtracking 29 | Recursion, constraints | Choice tree, undo, prune proof, exponential growth | Enumerate constrained subsets |
| W10 DP 30 | Recursion/state | Repeated subproblems→memo/table→rolling state, base/dependency order | Count paths/minimum coins |
| W10 weighted graph 31 | BFS/heap/nonnegative weights | Relax edges, distance table, priority queue, chosen path, negative counterexample | Implement Dijkstra on new graph |
| W11 SQL joins 32 | Tabular schema/keys, introduce SELECT/WHERE | Relational rows and join multiplicity, group vs filter, NULL | Diagnose doubled aggregate |
| W11 SQL windows 33 | Joins/order/grouping | Rows retained, moving frames, execution plan tree | Running total/ties/index plan |
| W11 pipelines 34 | Functions, data contracts | Event flow, retry, dedup, conflicts, durable writes | Idempotent aggregation |
| W12 features 35 | Matrices/data tables/probability | Feature availability timeline, X/y, preprocessing fit | Spot leakage and build dataset |
| W12 regression 36 | Functions, vectors, scatter plots | Fit line/residuals; class boundary, score vs probability | Compare regression/classification baseline |
| W12 loss/gradients 37 | Add core function graph, slope, derivative, partial derivative and chain rule bridge | Residuals→loss curve/surface→local slope→gradient update, learning-rate overshoot | Derive and implement gradient step |
| W13 metrics 38 | Conditional counts, evaluation splits | Confusion matrix, threshold slider, precision/recall tradeoff | Select metric for rare events |
| W13 leakage 39 | Training/validation, data pipeline | Train/held-out curves, capacity, split and leakage counterexamples | Diagnose evaluation failure |
| W13 ML practice 40 | Fit/evaluate/baseline | Actual tiny fit loop, held-out scores, compare baseline | Reproduce controlled experiment |
| W14 neurons 41 | Functions, weighted sum/bias, matrix, nonlinearity | Signal flow and weight controls; linear layer collapse, XOR; sigmoid/tanh/ReLU comparison and limitations | Explain/implement activation, classify XOR |
| W14 backprop 42 | Chain rule, forward graph/loss | Forward values and reverse derivative arrows; summed contributions | Hand derive then verify gradients |
| W14 training 43 | Gradients/backprop, evaluation | Train actual tiny network, epochs/batches, loss, decision boundary, overfit | Train/measure held-out performance |
| W14 NEW CNN bridge (proposal, not existing ID) | Pixels, matrices, weighted sums, activations, training | Compare brightness differences→kernel→feature map→ReLU→pool→channels→learn filters→classification | Draw new patterns, derive convolution, train tiny example if feasible |
| W15 tokens 44 | Text encodings, vectors | Character/subword splits, vocabulary IDs vs vectors, embedding lookup, positions | Tokenize and retrieve embeddings |
| W15 attention 45 | Dot product, exponent/softmax, weighted mixtures | Q/K/V, score heatmap, scaling, causal mask, multihead/residual/norm/FFN overview | Compute small masked attention |
| W15 inference 46 | Attention, probability, autoregression | Next-token logits→distribution→sampling, append, KV reuse and memory | Compare temperature/context budget |
| W16 ranking 47 | Embeddings, norms, distance | Vector geometry, cosine vs dot, exact vs approximate search | Rank with normalization and ties |
| W16 chunking 48 | Text/tokenization/ranking | Moving boundaries/overlap, metadata, indexing and retrieval trace | Design retrieval chunks and evaluate |
| W16 grounding 49 | Ranking, precision/recall | Question→retrieved evidence→answer/citations; separate retrieval and generation metrics | Detect unsupported claim |
| W17 tools 50 | Functions/APIs mini-bridge, state | Plan/request/validation/result state machine, no result vs success | Design a controlled tool workflow |
| W17 MCP 51 | Tool/schema/JSON, client-server, auth | Host/client/server message sequence, capability discovery and permission boundary | Reject unauthorized or malformed call |
| W17 failure 52 | Exceptions, idempotency | Retry timeline, timeout/backoff/budget, transient/permanent failures | Handle duplicated action safely |
| W18 HTTP 53 | Networks mini-bridge, request/response | Animated client/DNS/server path at appropriate abstraction; methods/status/body | Debug failed API contract |
| W18 storage/cache 54 | Data models/keys | Cache hits/misses, eviction/TTL, stale data, indexes | Implement LRU and consistency trade-off |
| W18 queues 55 | FIFO, rates and time | Animated arrivals/workers/backlog, bottleneck/failure/retry | Estimate capacity from stated assumptions |
| W19 deploy 56 | Modules/dependencies, APIs | Build artifact→environment→deployment, version and rollback | Reproduce package/config safely |
| W19 monitoring 57 | Statistics, metrics/evaluation | Input distribution/label changes, delayed outcome, alerts | Distinguish drift hypotheses |
| W19 reliability 58 | APIs/queues, permissions | Failure injection, availability/error budget, trust boundaries | Propose reliability/security tests |
| W20 project baseline 59 | Requirements, metrics | Problem/user/constraints/measurement pipeline | Select fresh public-data project and real baseline |
| W20 experiments 60 | Controlled comparisons | Compare identical held-out cases, variability and ablations | Run and document one actual experiment |
| W20 testing/docs 61 | Tests and reproducibility | Test pyramid, data/version provenance, failure report | Reproduce a project from documentation |
| W21 coding/SQL mocks 62 | Eligible independent problems | Timed editor, contract/trace/test/explain, hints disabled in mock | Unseen coding and SQL assessment |
| W21 ML/system mocks 63 | Models, systems, evaluation | Requirements, trade-off diagrams, evidence and follow-up | Defend an unseen design |
| W21 revision 64 | Recorded attempts | Misconception map and due novel transfer | Delayed test of weak skills |
| W22 timed practice 65 | Untimed competence | Visible optional pacing, result and reflection | Representative mixed timed set |
| W22 project explanation 66 | Actual measured work | Baseline vs result, diagram and limitations | Present defensible project story |
| W22 applications 67 | Evidence and role requirements | Skill→evidence map, gaps, truthful claims | Tailor materials to real roles |

CNN insertion and prerequisite mini-bridges are proposed; keep week budget via core vs optional depth, not by deleting essential foundations. Some grouped items need multiple days. No claim of feasibility for all extensions until timeboxed against actual study pace.

## Research audit: primary pages and repository documentation reviewed
Reviewed on 2026-12-17. This is a source/README/documentation-level screening, not a full video watch, code audit or dependency-license clearance. Each entry names the adoption decision. No upstream code imported; all implementation decisions below are proposals.

| Source | Observed pattern and adoption decision | License/reuse boundary |
|---|---|---|
| https://www.3blue1brown.com/lessons/neural-networks/ ; /lessons/gradient-descent/ ; /lessons/vectors/ ; /lessons/essence-of-calculus/ | Start with digit recognition, build layers/weights/bias, objective and gradient; geometric interpretations before symbol manipulation. Use this sequencing for M2–M4 with original interactive examples. | Link original lessons/videos optionally; do not redistribute media without clearance. |
| https://github.com/3b1b/videos ; https://github.com/3b1b/manim | Separate source scenes from animation engine; use original scripted explanations with Manim as build-time tool. | Video scene repo CC BY-NC-SA 4.0; engine MIT. Do not conflate licenses. |
| https://github.com/karpathy/nn-zero-to-hero ; https://github.com/karpathy/micrograd | Build scalar autograd, then neural net and training. M4 computational graph and real small training exercise. | Inspiration only until pinned code/license review. |
| https://github.com/rasbt/LLMs-from-scratch | Token preparation→attention→GPT architecture→training. Adopt progressive construction; browser scope smaller than full PyTorch model. | Code and book/media rights separate; no copied material. |
| https://github.com/alexmojaki/futurecoder | Interactive book requires code execution; contribution guide describes checker/worker and step tests. Use progressive exercise feedback and test authoring. | Candidate for further source/license review, not a drop-in import. |
| https://exercism.org/docs/building/tracks/syllabus ; /concept-exercises ; /practice-exercises | Teach atomic concepts and separate prerequisite-matched practice. Map each core concept to varied exercises (not forced quantity). | Original exercises here; verify track/spec license before any reuse. |
| https://github.com/jwasham/coding-interview-university ; https://www.techinterviewhandbook.org/coding-interview-study-plan/ | Under-the-hood CS, interview topic priorities and time-budgeted practice. Use to decide Must/Should/Reference and independent mock progression. | Reference only; no copied questions. |
| https://algomaster.io/learn/dsa/bubble-sort | Explains adjacent swaps, passes, early exit and trade-offs; screenshot shows counters/playback. Adapt mechanism, not layout/assets. | Free-access page is not permission to copy. |
| https://github.com/algorithm-visualizer/algorithm-visualizer | Code-linked algorithm visualization. Evaluate event-trace ideas against own deterministic models. | MIT repo license confirmed; dependency audit still needed. |
| https://pythontutor.com/visualize.html | Code execution visualizer. Adopt names/objects/stack diagrams, investigate local Python trace instrumentation. | No external runtime service; upstream code/license not cleared. |
| https://github.com/tensorflow/playground | D3/TypeScript interactive neural network training and decision boundaries. Use small controllable real training in M4. | Apache 2.0 repository license; legacy implementation suitability not tested. |
| https://github.com/poloclub/cnn-explainer | Interactive CNN mechanism; architecture and layer-level feature inspection. Extend accepted pixel/filter pilot to full connected CNN story. | MIT software; model/data/assets separately verify. |
| https://github.com/poloclub/transformer-explainer | Interactive transformer computation. Study flow and attention geometry for M4. | MIT software; model/assets/dependencies separate; no full model imported. |
| https://github.com/donnemartin/system-design-primer | Architecture trade-offs and design interview reference. Develop request-flow simulations and realistic prompts. | Reference only pending asset-specific review. |
| https://blog.ncase.me/how-i-make-an-explorable-explanation/ | Guided discovery then sandbox for own questions; turn why into experiments. | Original story and illustrations. |
| https://primmportal.com/ | Predict/run/investigate/modify/make, progressively increasing learner ownership. | Pedagogical adaptation; school-context research, not individualized efficacy proof. |
| https://ies.ed.gov/ncee/wwc/PracticeGuide/1 | Worked example/problem interleaving, graphics + verbal explanations, active retrieval. | Evidence informs design; not proof this app works. |
| https://udlguidelines.cast.org/ | Choice/autonomy and multiple representations. Keep pause/replay/focus and accessible alternatives. | General design framework, not clinical claim. |

Prior registry items not freshly inspected in depth: Mimo, Python for ADHD, AlgoMonster, LeetCode, VisuAlgo, JSXGraph, Motion and specific video catalog, plus full upstream source/dependency trees. Retain as candidates. No unsupported “all resources audited” claim. Add per-lesson source/version/license notes and video references only after reviewing the relevant material. Do not make learning dependent on external websites.

## Technical adoption plan
- Default D3 selections/transitions (ISC selection package; verify each pinned module), native SVG/Canvas, deterministic model events: arrays/sorting, execution, math, neural signals, convolution, attention. D3 data joins update objects rather than redraw identical cards. Reference https://d3js.org/d3-selection/joining .
- Cytoscape.js core MIT: evaluate for editable graph topology, BFS/Dijkstra, node/edge state. Use computed algorithm trace, not just graph layout. https://js.cytoscape.org/
- Mafs MIT React math components: evaluate for draggable coordinates and loss/activation plots. D3 can handle simple charts; avoid two libraries for same need unless justified. https://github.com/stevenpetryk/mafs
- React Flow MIT: optional system/agent graph adapter only after comparing bundle/mobile cost with SVG. https://github.com/xyflow/xyflow
- Manim MIT build-time: create short original videos with caption/transcript; no Python install required for learner playback. TensorFlow.js candidate for actual training after small transparent arithmetic model; benchmark and inspect dependencies. https://github.com/tensorflow/tfjs
- CodeMirror 6: preferred editor candidate, exact package/version/license audit and keyboard/mobile testing required. Official site fetch failed in this pass. Do not adopt legacy pilot bundle as production.
- Pyodide: WebAssembly Python distribution, worker support, MPL 2.0 project; self-host selected pinned assets and verify third-party notices. https://pyodide.org/en/stable/usage/webworker.html ; https://pyodide.org/en/stable/project/about.html . No version chosen yet; no installation on learner device.
- Retain Cloudflare Pages free deployment, no new cost. Current docs limit single Pages asset to 25 MiB (https://developers.cloudflare.com/pages/platform/limits/). Measure release file sizes, first download, cache storage and phone memory; split runtime/media packages or reconsider if any asset exceeds limit. Do not claim fit before measurements.

## Offline Python proof gate (CP-003A candidate)
A worker prevents UI blocking, not access to same-origin private data. Evaluate separate isolated execution origin or sandboxed opaque iframe with bundled worker, restrictive CSP/egress and narrow message bridge; no credentials/notes/state passed. Verify worker launch and offline cache from actual browser origin before choosing; opaque origin may constrain loading/storage. Avoid same-origin allow-scripts + allow-same-origin sandbox combination (MDN iframe and CSP sandbox docs). Parent validates message source, origin where available, per-run nonce/schema and output limits; never trusts arbitrary worker HTML. No external network after setup; restrict imports/package fetches; bound output/time, terminate/recreate worker on timeout, memory exhaustion recovery and resource tests. Public browser tests cannot be hidden from a determined user. A local pass is actual execution evidence, not independent mastery proof.
Acceptance: on clean browser, install runtime through app; run Python arithmetic, functions, syntax/runtime errors, multiple tests and cancellation; disconnect network and reload; run same tests with zero external requests; verify code cannot read parent state or send unauthorized network requests; test repeated runs, cache update/failure, actual phone and desktop. Distinguish desktop simulation from physical airplane-mode evidence. Do not make ordinary lesson shell require all optional assets.

## Vertical slice and next checkpoint (proposed)
CP-003A isolated offline runtime proof and CP-003B connected foundational lesson + challenge, then CP-003C CNN activation/why benchmark. Start with M1 loops/accumulation (or initial computation if sequencing requires), not another entire 67-topic rewrite. Story: human repeatedly adds readings; duplicate code fails with variable-length input; discover repeat rule and running total by moving cursor; define iterable/loop/accumulator; source-synced trace with empty/single/multiple inputs; compare initialization location and count-vs-sum; real code modify/debug/make and independent transfer. Challenge "count valid readings" follows taught predicates/loops; no function-wrapper requirement before it is taught. Then CNN chapter benchmark: function→weighted sum/bias→linear collapse→nonlinearity→activation alternatives→convolution response→ReLU (note negative edge evidence may be lost)→pooling→channels/network→loss/backprop/learned filter. Avoid isolated formula panels.

Quality gate per pilot: no unexplained required term; mission/bridge explicit; at least one meaningful counterexample and learner decision; visual state matches mechanism and code; complete math/technical derivation at appropriate level; original worked example then distinct unassisted transfer; test correctness/assistance provenance; accessibility/offline/real-device checks; source attribution; user personal acceptance. Each gate recorded independently. Freeze approved navigation. Only then expand M1 onward, with priority interview topics and daily study time protected. No bulk count-based acceptance, no deploy from audit. Maintain checkpoint history and public generic specs; private mentor data remains private.

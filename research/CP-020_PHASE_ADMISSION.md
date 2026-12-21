# CP-020 atom-level admission matrix

Evidence snapshot, not educational acceptance. A = authored, P = partial evidence, E = verified engineering fixture/render only, U = unverified learner evidence, P0 = planned. Nine phases: Story / Discover / Visualize / Derive / Experiment / Execute / Apply / Independent / Retention. M1 derives from original visual locators and CP019 worked-output evidence; M2 uses CP015–018 actual 44 scene/replay evidence. Current CP020 project/ownership/stack/bridge checks are additional, not proof every phase is mature. Each row has a concrete next QA concern; no row has all nine accepted. All public exercise evidence is practice.

| Atomic ID | S | D | V | Der | X | Run | Apply | Ind | Ret | Next unresolved educational evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| computation-01.goal | A | A | P | A | E | E | P | U | P | Separate objective from arbitrary calculation; learner must choose an unfamiliar goal and explain wrong-rule counterexample. |
| computation-01.contract | A | A | P | A | E | E | P | U | P | Check invalid negative quantities and units before calculation, not just zero and normal cases. |
| execution-02.statement | A | A | P | A | E | E | P | U | P | Trace expression evaluation, syntax failure and runtime failure in the same changed script. |
| execution-02.machine | A | A | P | A | E | E | P | U | P | Tie source compile/bytecode to measured disassembly, do not impersonate CPU execution. |
| representation-03.number | A | A | P | A | E | E | P | U | P | Deepen sign/width/overflow vs unbounded Python int; verify binary carry and roundoff boundaries. |
| representation-03.text | A | A | P | A | E | E | P | U | P | Exercise multibyte Unicode, normalization and invalid decoding, not only ASCII product labels. |
| variables-04.bind | A | A | P | A | E | E | P | U | P | Check value/type/binding and rebinding actual events with novel identifiers. |
| operators-05.arithmetic | A | A | P | A | E | E | P | U | P | Exercise negative quotient/remainder and division-by-zero, precedence and units against chosen rule. |
| variables-04.state | A | A | P | A | E | E | P | U | P | Trace RHS before rebinding and mutable augmented assignment vs immutable integer update. |
| representation-03.precision | A | A | P | A | E | E | P | U | P | Compare Decimal from string vs float and chosen rounding boundary on changed amounts. |
| operators-05.format | A | A | P | A | E | E | P | U | P | Compare signed/zero formatted output with stored cents and type. |
| operators-05.math | A | A | P | A | E | E | P | U | P | Derive ceiling identity and ratio assumptions, test zero/exact multiple and nonintegral boundary. |
| boolean-06.compare | A | A | P | A | E | E | P | U | P | Test chained comparison, value vs identity and inclusive/exclusive boundary. |
| boolean-06.logic | A | A | P | A | E | E | P | U | P | Use actual short-circuit with an unsafe second operand and operand-return truthiness. |
| conditions-07.branch | A | A | P | A | E | E | P | U | P | Inspect skipped alternate/nested path and guard closure with changed conditions. |
| collections-09.sequence | A | A | P | A | E | E | P | U | P | Test empty/index out-of-range, negative position and nontrivial slice. |
| loops-08.for | A | A | P | A | E | E | P | U | P | Prove prefix-sum invariant and trace empty, index/value confusion and range bounds. |
| loops-08.while | A | A | P | A | E | E | P | U | P | Exercise termination/continue/break/nested path, show why incorrect update loops. |
| collections-09.list | A | A | P | A | E | E | P | U | P | Trace list edit aliasing, comprehension vs mutation and index/value removal. |
| collections-09.tuple | A | A | P | A | E | E | P | U | P | Show tuple immutable outer with nested mutable child and invalid unpack. |
| collections-09.map | A | A | P | A | E | E | P | U | P | Inspect missing key, unhashable key and set uniqueness versus item quantity; model vs CPython. |
| collections-09.text | A | A | P | A | E | E | P | U | P | Test malformed fields, whitespace, type conversion and Unicode input. |
| references-10.identity | A | A | P | A | E | E | P | U | P | Review actual rebinding and mutation graph across changed list/dict inputs. |
| references-10.copy | A | A | P | A | E | E | P | U | P | Exercise shared nested object, shallow/deep copy and cycles; do not imply physical addresses. |
| functions-11.call | A | A | P | A | E | E | P | U | P | Actual caller frame, argument/return binding, None vs print and early/multiple returns. |
| functions-11.bind | A | A | P | A | E | E | P | U | P | Include mutable default trap, keyword/positional mismatch and unpacking. |
| functions-11.scope | A | A | P | A | E | E | P | U | P | Trace closure bindings, LEGB shadowing, UnboundLocalError and independent calls. |
| functions-11.contract | A | A | P | A | E | E | P | U | P | Counterexamples to side effects, type hints versus enforcement and invalid values. |
| functions-11.higher | A | A | P | A | E | E | P | U | P | Trace closure late binding and stable key tie, not just ordering example. |
| functions-11.wrap | A | A | P | A | E | E | P | U | P | Compare wrapper return loss, metadata, nested composition and exception propagation. |
| exceptions-12.trace | A | A | P | A | E | E | P | U | P | Actually produce and classify multiple runtime/syntax/logic failures, not only good lookup. |
| exceptions-12.handle | A | A | P | A | E | E | P | U | P | Trace specific except/else/finally/raise under invalid input and cleanup. |
| exceptions-12.test | A | A | P | A | E | E | P | U | P | Run a deliberate mutation of threshold and confirm boundary regression detects it. |
| modules-13.import | A | A | P | A | E | E | P | U | P | Inspect namespaces/main guard, dependency and circular import consequence. |
| modules-13.files | A | A | P | A | E | E | P | U | P | Verify invalid structured input, missing file and encoding error in isolated runtime. |
| modules-13.oop | A | A | P | A | E | E | P | U | P | Verify constructor ownership, frozen scalar rows, separate copies and explicit alias counterexample. |
| modules-13.iter | A | A | P | A | E | E | P | U | P | Trace iter/next/yield/resumption and exhaustion using lazy, one-shot changed inputs. |
| modules-13.integration | A | A | P | A | E | E | P | U | P | Learner-owned version must survive stage handoff, validate error cases and M2 data contract. |
| modules-13.objectprotocol | A | A | P | A | E | E | P | U | P | Show repr/str/eq/hash agreement and read-only property versus rebinding; MRO/context protocols. |
| modules-13.internals | A | A | P | A | E | E | P | U | P | Measured disassembly and shallow vs total memory; conceptual GC versus observed weakref, no lifetime claim from retained references. |
| growth-14.growth | A | A | E | P | E | E | P | U | P | Actual changed n, count versus latency and finite-domain counterexample. |
| growth-14.bounds | A | A | E | P | E | E | P | U | P | Prove tight bounds under stated input assumptions; empty and missing match. |
| growth-14.amortized | A | A | E | P | E | E | P | U | P | Derive sum of geometric copies, potential or aggregate proof, not exact CPython allocation. |
| arrays-15.scan | A | A | E | P | E | E | P | U | P | Define earliest duplicate match, show actual missing/empty and search cost. |
| arrays-15.shift | A | A | E | P | E | E | P | U | P | Derive right-to-left invariant; invalid index and capacity/copy alternative. |
| arrays-15.substring | A | A | E | P | E | E | P | U | P | Derive worst-case comparison bound and empty pattern semantics; changed input. |
| hashing-16.bucket | A | A | E | P | E | E | P | U | P | Show collision vs equality and actual map not physical CPython layout; varied capacity. |
| hashing-16.rehash | A | A | E | P | E | E | P | U | P | Derive load factor and rehash amortization, duplicate keys versus entries. |
| hashing-16.frequency | A | A | E | P | E | E | P | U | P | Carry real M1 receipt schema, aggregate duplicate quantities; verify no partial reservation. |
| stack-17.stack | A | A | E | P | E | E | P | U | P | Empty pop policy, invariant and actual mutable state. |
| stack-17.queue | A | A | E | P | E | E | P | U | P | Carry accepted receipt, FIFO invariant, empty/rejected dispatch; deque vs list costs. |
| stack-17.brackets | A | A | E | P | E | E | P | U | P | Counterexample crossed nesting and empty closing; variable text. |
| linked-18.linked-insert | A | A | E | P | E | E | P | U | P | True object reference redirection and head/tail cases; not just dict links. |
| linked-18.linked-delete | A | A | E | P | E | E | P | U | P | Preserve reachability without inferring memory reclamation; missing predecessor. |
| linked-18.cycle | A | A | E | P | E | E | P | U | P | Explain identity meeting and termination; shorten/lengthen loop with actual call/step evidence. |
| search-sort-19.binary | A | A | E | P | E | E | P | U | P | Prove half-open lower-bound invariant, duplicates, empty and unsorted precondition. |
| search-sort-19.bubble | A | A | E | P | E | E | P | U | P | Derive sorted suffix and comparison bound, early exit/stable ties. |
| search-sort-19.insertion | A | A | E | P | E | E | P | U | P | Derive sorted prefix, shifts and stable duplicate behavior. |
| search-sort-19.merge | A | A | E | P | E | E | P | U | P | Trace remaining halves, stable tie and boundary exhaustion. |
| search-sort-19.merge-sort | A | A | E | P | E | E | P | U | P | Actual recursive stack, merge invariant and recurrence under different inputs. |
| search-sort-19.quick-sort | A | A | E | P | E | E | P | U | P | Pivot partition invariant, worst-case all equal/adversarial order, stack bounds. |
| recursion-20.recursion | A | A | E | P | E | E | P | U | P | Trace actual call stack base/progress/unwind and contrasting iterative implementation. |
| recursion-20.recursive-tree | A | A | E | P | E | E | P | U | P | Compare branching recursion call tree vs live stack, repeated subproblems and bounded depth. |
| trees-21.tree | A | A | E | P | E | E | P | U | P | Editable tree structure, traversal contract and actual stack/empty tree. |
| trees-21.bst | A | A | E | P | E | E | P | U | P | Derive ordered-search invariant; duplicate policy and skew/balance complexity. |
| trees-21.heap | A | A | E | P | E | E | P | U | P | Parent/child index and local invariant, arbitrary insertion data and complexity. |
| trees-21.heap-pop | A | A | E | P | E | E | P | U | P | Trace sift-down with tie policy and one/empty heap, not a sorted-array claim. |
| trees-21.trie | A | A | E | P | E | E | P | U | P | Prefix vs terminal word and changed insertion/deletion; bounded runtime graphs. |
| trees-21.union-find | A | A | E | P | E | E | P | U | P | Derive representative invariants and path compression, repeated/self union; amortized claim conditions. |
| graphs-22.bfs | A | A | E | P | E | E | P | U | P | Queue/layer invariant, arbitrary directed/disconnected topology, predecessor state. |
| graphs-22.dfs | A | A | E | P | E | E | P | U | P | Actual recursive stack and visited invariant, disconnected/cyclic topology. |
| graphs-22.components | A | A | E | P | E | E | P | U | P | Prove membership partition; directed graph distinction and editable topology. |
| graphs-22.path | A | A | E | P | E | E | P | U | P | Carry actual dispatch route; broken edge no path, derive unweighted shortest path. |
| vectors-23.vector | A | A | E | P | E | E | P | U | P | Geometric sum and component algebra, zero/negative and unit interpretation. |
| vectors-23.dot | A | A | E | P | E | E | P | U | P | Derive cosine/projection, zero-vector undefined angle and orthogonal counterexample. |
| vectors-23.matrix | A | A | E | P | E | E | P | U | P | Connect basis columns to map composition, singular and non-square boundary. |
| vectors-23.matrix-product | A | A | E | P | E | E | P | U | P | Derive inner dimension, row-column computation and noncommutativity. |
| probability-24.sample | A | A | E | P | E | E | P | U | P | Define sample space, unequal outcomes and assumptions; vary distribution. |
| probability-24.conditional | A | A | E | P | E | E | P | U | P | Derive normalization and zero denominator; distinguish independence from disjointness. |
| probability-24.variance | A | A | E | P | E | E | P | U | P | Derive squared deviations, population/sample distinction and changed distribution. |
| probability-24.expectation | A | A | E | P | E | E | P | U | P | Derive weighted expectation and linearity; asymmetric payoff and distribution. |
| probability-24.sampling | A | A | E | P | E | E | P | U | P | Derive standard error under independence; compare distribution shapes/seeds and limitations. |
| dsa-review-25.pair | A | A | E | P | E | E | P | U | P | Fresh unseen changed constraints select structure, not recognition of public pattern. |
| dsa-review-25.mixed | A | A | E | P | E | E | P | U | P | Timed unaided novel mixed problems and reasoned complexity trade-offs. |

## Later milestones

Every ID below is in the existing CP014 prerequisite scope, planned for all nine phases (P0 ×9); no authored or validated educational phase is inferred. Build and test the existing per-group experiment and visualization contract. Deferred M1 map entries preserved separately: functions-11.recursion (M2), modules-13.async (later), modules-13.advanced (later).

- **window-26**: window-26/two-pointers, window-26/fixed-window, window-26/variable-window
- **prefix-27**: prefix-27/prefix-sum, prefix-27/range-difference, prefix-27/half-open-overlap, prefix-27/merge-intervals
- **greedy-28**: greedy-28/interval-exchange, greedy-28/monotone-predicate, greedy-28/binary-search-answer
- **backtracking-29**: backtracking-29/choice-tree, backtracking-29/pruning, backtracking-29/undo-invariant, backtracking-29/bitmask-enumeration
- **dp-30**: dp-30/state-recurrence, dp-30/base-case, dp-30/memoization, dp-30/topological-tabulation, dp-30/rolling-space
- **weighted-31**: weighted-31/bfs-dfs-revisit, weighted-31/relaxation, weighted-31/priority-queue, weighted-31/dijkstra-preconditions, weighted-31/topological-sort
- **sql-joins-32**: sql-joins-32/relational-keys, sql-joins-32/inner-left-join, sql-joins-32/null-three-valued-logic, sql-joins-32/group-aggregate
- **sql-windows-33**: sql-windows-33/cte, sql-windows-33/window-partition-order-frame, sql-windows-33/index, sql-windows-33/query-plan
- **pipelines-34**: pipelines-34/schema-modeling, pipelines-34/transaction, pipelines-34/etl, pipelines-34/dedup-idempotency
- **features-35**: features-35/features-targets, features-35/data-provenance, features-35/availability-time, features-35/split-fit-transform
- **regression-36**: regression-36/linear-regression, regression-36/residuals, regression-36/logistic-classification, regression-36/clustering
- **loss-37**: loss-37/function-rate-of-change, loss-37/derivative, loss-37/partial, loss-37/chain-rule, loss-37/gradient-descent
- **metrics-38**: metrics-38/confusion-matrix, metrics-38/precision-recall, metrics-38/roc-pr, metrics-38/threshold-cost
- **leakage-39**: leakage-39/random-group-time-split, leakage-39/leakage, leakage-39/learning-curves, leakage-39/regularization
- **ml-practice-40**: ml-practice-40/baseline-comparison, ml-practice-40/reproducibility, ml-practice-40/uncertainty
- **neurons-41**: neurons-41/affine-neuron, neurons-41/relu, neurons-41/linear-collapse, neurons-41/xor
- **backprop-42**: backprop-42/computation-graph, backprop-42/reverse-chain-rule, backprop-42/fanout-sum, backprop-42/gradient-check
- **training-43**: training-43/batch-epoch, training-43/optimizer, training-43/holdout, training-43/pixel-array, training-43/convolution-feature-map, training-43/pooling-channels
- **tokens-44**: tokens-44/subwords, tokens-44/token-id, tokens-44/embedding-lookup, tokens-44/position
- **attention-45**: attention-45/qkv-projection, attention-45/scaled-dot-product, attention-45/softmax, attention-45/causal-mask, attention-45/multihead, attention-45/residual-norm-ffn
- **inference-46**: inference-46/autoregressive-decode, inference-46/temperature-top-k, inference-46/context-cost, inference-46/kv-cache
- **ranking-47**: ranking-47/inverted-index, ranking-47/bm25, ranking-47/cosine-dot, ranking-47/exact-ann, ranking-47/hybrid, ranking-47/reranking
- **chunking-48**: chunking-48/chunk-boundaries, chunking-48/overlap-metadata, chunking-48/versioned-index, chunking-48/retrieval-recall
- **grounding-49**: grounding-49/retrieve-compose-cite, grounding-49/faithfulness, grounding-49/answer-evaluation, grounding-49/abstention
- **agents-50**: agents-50/typed-tool-call, agents-50/structured-output, agents-50/state-machine, agents-50/result-validation
- **mcp-51**: mcp-51/host-client-server, mcp-51/capability-discovery, mcp-51/protocol-validation, mcp-51/least-privilege
- **agent-failure-52**: agent-failure-52/transient-timeout, agent-failure-52/bounded-retry, agent-failure-52/idempotent-effects, agent-failure-52/safe-stop
- **http-53**: http-53/dns-network-path, http-53/http-request-response, http-53/api-contract, http-53/status
- **cache-54**: cache-54/durable-store, cache-54/cache-hit-miss, cache-54/ttl-lru, cache-54/invalidation
- **queues-55**: queues-55/arrival-service-rate, queues-55/backpressure, queues-55/parallel-workers, queues-55/retry-delivery
- **deployment-56**: deployment-56/git-linux-workflow, deployment-56/docker-package, deployment-56/versioned-artifact, deployment-56/ci-cd, deployment-56/rollback, deployment-56/model-registry
- **drift-57**: drift-57/metrics-logs-traces, drift-57/data-vs-concept-drift, drift-57/delayed-labels, drift-57/monitoring
- **reliability-58**: reliability-58/slo-error-budget, reliability-58/timeouts-fallback, reliability-58/trust-boundaries, reliability-58/testing-and-eval
- **baseline-59**: baseline-59/requirements, baseline-59/license-and-data, baseline-59/metric-selection, baseline-59/non-ai-baseline
- **experiments-60**: experiments-60/controlled-comparison, experiments-60/ablation, experiments-60/variability, experiments-60/resource-tradeoff
- **testing-docs-61**: testing-docs-61/unit-integration-e2e, testing-docs-61/provenance, testing-docs-61/reproducible-handoff
- **coding-mock-62**: coding-mock-62/unseen-coding, coding-mock-62/sql-mock, coding-mock-62/complexity-explanation
- **system-mock-63**: system-mock-63/ml-design, system-mock-63/system-design, system-mock-63/failure-tradeoffs
- **revision-64**: revision-64/misconception-classification, revision-64/delayed-novel-transfer
- **timed-65**: timed-65/mixed-medium-timing, timed-65/accuracy-calibration
- **project-story-66**: project-story-66/project-evidence, project-story-66/tradeoff-explanation
- **applications-67**: applications-67/role-evidence-map, applications-67/gap-prioritization
- **modern-cpp**: modern-cpp/references-pointers, modern-cpp/object-lifetime-raii, modern-cpp/ownership-smart-pointers, modern-cpp/stl, modern-cpp/templates, modern-cpp/memory-layout, modern-cpp/compile-link
- **advanced-python**: advanced-python/async-event-loop, advanced-python/concurrency-models, advanced-python/profiling
- **deep-learning**: deep-learning/multivariable-calculus, deep-learning/linear-algebra, deep-learning/statistics-numerics, deep-learning/autodiff-pytorch, deep-learning/cnn, deep-learning/sequence-model, deep-learning/mini-transformer, deep-learning/fine-tuning, deep-learning/inference, deep-learning/advanced-rag-eval, deep-learning/permissioned-agents, deep-learning/mlops-llmops
- **os-hardware**: os-hardware/processes-threads, os-hardware/virtual-memory, os-hardware/scheduling, os-hardware/sync, os-hardware/cpu-gpu-cache, os-hardware/ram-vram-bandwidth, os-hardware/cpp-concurrency
- **distributed-systems**: distributed-systems/replication, distributed-systems/consistency, distributed-systems/partitioning, distributed-systems/fault-tolerance
- **gpu-programming**: gpu-programming/parallel-kernels, gpu-programming/cuda, gpu-programming/triton, gpu-programming/memory-coalescing
- **numerical-computing**: numerical-computing/floating-point-error, numerical-computing/stable-reductions, numerical-computing/simd-vectorization, numerical-computing/conditioning
- **inference-optimization**: inference-optimization/serving-batching, inference-optimization/quantization, inference-optimization/kv-cache-reuse, inference-optimization/distributed-training, inference-optimization/resource-budget
- **specialization**: specialization/evidence-based-track-selection, specialization/advanced-math, specialization/compiler-hardware-optimization, specialization/formal-model-checking, specialization/research-reproduction, specialization/substantive-contribution

Totals: 40 M1 + 44 M2 + 217 later = 301 distinct active/planned atoms; deferred map entries are not removed or counted as authored M1. Independent mentor review and delayed real learner transfer remain distinct from source and automated evidence.

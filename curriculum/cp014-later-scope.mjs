// Planning contract only. No lesson, release or mastery is implied.
const rows = `
window-26|arrays-15,collections-09|two-pointers;fixed-window;variable-window|Change target and sign of one value; compare pointer trace against brute force|SVG
prefix-27|window-26|prefix-sum;range-difference;half-open-overlap;merge-intervals|Drag endpoints over cumulative counts and compare direct sum, including empty range|SVG
greedy-28|prefix-27,search-sort-19|interval-exchange;monotone-predicate;binary-search-answer|Move one endpoint and break an earliest-start rule; replay feasibility bounds|SVG
backtracking-29|recursion-20|choice-tree;pruning;undo-invariant;bitmask-enumeration|Toggle one constraint and compare expanded nodes; show restoration on every return|Graph
dp-30|backtracking-29|state-recurrence;base-case;memoization;topological-tabulation;rolling-space|Move one item cost; count states evaluated versus calls and inspect dependency order|SVG
weighted-31|graphs-22,trees-21|bfs-dfs-revisit;relaxation;priority-queue;dijkstra-preconditions;topological-sort|Edit edge weight; compare BFS and Dijkstra, reject negative weight, detect cycle|Graph
sql-joins-32|modules-13,hashing-16|relational-keys;inner-left-join;null-three-valued-logic;group-aggregate|Duplicate one joined key and add NULL; inspect intermediate rows and counts|SQL
sql-windows-33|sql-joins-32|cte;window-partition-order-frame;index;query-plan|Change a tie/frame/index, execute query and explain result versus physical plan|SQL
pipelines-34|sql-windows-33,exceptions-12|schema-modeling;transaction;etl;dedup-idempotency|Replay identical receipt and interrupt a write; inspect committed keys and rollback|SQL
features-35|pipelines-34,vectors-23,probability-24|features-targets;data-provenance;availability-time;split-fit-transform|Move feature arrival after label cutoff; inspect rejected features and split membership|SVG
regression-36|features-35|linear-regression;residuals;logistic-classification;clustering|Vary one point and compare least-squares residual, sigmoid boundary and centroid assignment|Plot+Python
loss-37|regression-36|function-rate-of-change;derivative;partial;chain-rule;gradient-descent|Drag step size and compare analytical and finite-difference slopes; display overshoot|Plot+Python
metrics-38|loss-37,probability-24|confusion-matrix;precision-recall;roc-pr;threshold-cost|Move threshold and show changed counts on same held-out set and asymmetric costs|Plot+Python
leakage-39|metrics-38|random-group-time-split;leakage;learning-curves;regularization|Switch time split to random and add future feature; compare held-out curves|Plot+Python
ml-practice-40|leakage-39|baseline-comparison;reproducibility;uncertainty|Fit deterministic small model on public/synthetic data; compare paired held-out errors across seeds|Plot+Python
neurons-41|ml-practice-40|affine-neuron;relu;linear-collapse;xor|Toggle activation; compare decision boundaries then derive why stacked affine maps collapse|Plot+Python
backprop-42|neurons-41,loss-37|computation-graph;reverse-chain-rule;fanout-sum;gradient-check|Change one weight in a branching graph; compare manual reverse accumulation and numerical check|Graph
training-43|backprop-42,representation-03|batch-epoch;optimizer;holdout;pixel-array;convolution-feature-map;pooling-channels|Rotate a hand-designed filter, vary stride and compare outputs; distinguish from fitting a tiny network|Grid+Python
tokens-44|training-43|subwords;token-id;embedding-lookup;position|Compare a real pinned tokenizer on uncommon text and locate selected embedding/position rows|Plot+Python
attention-45|tokens-44,vectors-23|qkv-projection;scaled-dot-product;softmax;causal-mask;multihead;residual-norm-ffn|Change one key then mask it; compare actual weights and weighted values with hand calculation|Grid+Python
inference-46|attention-45|autoregressive-decode;temperature-top-k;context-cost;kv-cache|Hold random seed and vary temperature/context, trace append and estimate memory from tensor shapes|Grid+Python
ranking-47|inference-46,hashing-16|inverted-index;bm25;cosine-dot;exact-ann;hybrid;reranking|Add a rare term then rescale a vector; compare lexical, dense and fused positions|Plot+Python
chunking-48|ranking-47|chunk-boundaries;overlap-metadata;versioned-index;retrieval-recall|Move split across a known answer then measure recall and duplicate retrieval on same queries|Plot+Python
grounding-49|chunking-48,metrics-38|retrieve-compose-cite;faithfulness;answer-evaluation;abstention|Remove supporting passage and compare retrieval failure, unsupported claim and valid abstention|Graph
agents-50|grounding-49,functions-11|typed-tool-call;structured-output;state-machine;result-validation|Replay a synthetic denied or malformed action and ensure only validated result changes state|SVG
mcp-51|agents-50|host-client-server;capability-discovery;protocol-validation;least-privilege|Use read-only synthetic tool; deny capability and show no invocation in transcript|SVG
agent-failure-52|mcp-51,pipelines-34|transient-timeout;bounded-retry;idempotent-effects;safe-stop|Deliver duplicate and timeout during test workflow; prove bounded calls and no duplicate effects|SVG
http-53|agent-failure-52|dns-network-path;http-request-response;api-contract;status|Change one request field; compare trace and actual validation in local service|SVG
cache-54|http-53,sql-windows-33|durable-store;cache-hit-miss;ttl-lru;invalidation|Run same synthetic traffic under two policies; inspect stale-read counterexample|SVG
queues-55|cache-54|arrival-service-rate;backpressure;parallel-workers;retry-delivery|Vary arrival/service rates and worker count; compare observed backlog with estimate|Plot+Python
deployment-56|queues-55,modules-13|git-linux-workflow;docker-package;versioned-artifact;ci-cd;rollback;model-registry|Deploy versioned synthetic service in local sandbox and roll back changed config|SVG
drift-57|deployment-56,metrics-38|metrics-logs-traces;data-vs-concept-drift;delayed-labels;monitoring|Vary data and fixed-label relation separately; compare alerts before/after labels arrive|Plot+Python
reliability-58|drift-57,mcp-51|slo-error-budget;timeouts-fallback;trust-boundaries;testing-and-eval|Inject dependency timeout and denied permission into synthetic workflow; inspect error budget and recovery|Graph
baseline-59|reliability-58,ml-practice-40|requirements;license-and-data;metric-selection;non-ai-baseline|Compare two measurable baselines on frozen synthetic cases and select feasibility metric|Plot+Python
experiments-60|baseline-59|controlled-comparison;ablation;variability;resource-tradeoff|Remove feature or component, keep split fixed; compare quality/time with uncertainty|Plot+Python
testing-docs-61|experiments-60|unit-integration-e2e;provenance;reproducible-handoff|Use clean environment and inject bad fixture; identify exact test that should catch it|SVG
coding-mock-62|testing-docs-61,dp-30,sql-windows-33|unseen-coding;sql-mock;complexity-explanation|Record first answer without hints; replay edge-case checks only after submission|Plain
system-mock-63|coding-mock-62|ml-design;system-design;failure-tradeoffs|Vary throughput and label delay on a novel prompt; justify revised design after first attempt|Graph
revision-64|system-mock-63|misconception-classification;delayed-novel-transfer|Select a fresh problem targeting identified mechanism; compare assisted vs unaided attempts|Plain
timed-65|revision-64|mixed-medium-timing;accuracy-calibration|Compare equally difficult mixed sets under optional fixed time budget|Plain
project-story-66|timed-65|project-evidence;tradeoff-explanation|Reviewer changes constraint and asks for measured baseline, limitation and redesign|Graph
applications-67|project-story-66|role-evidence-map;gap-prioritization|Use two real role descriptions and point to demonstrated evidence without claiming untested skills|Plain
modern-cpp|testing-docs-61|references-pointers;object-lifetime-raii;ownership-smart-pointers;stl;templates;memory-layout;compile-link|Trace scope exit and move ownership; compile/run a small independent native example|SVG+Native
advanced-python|testing-docs-61|async-event-loop;concurrency-models;profiling|Measure IO-bound versus CPU-bound toy tasks under different worker counts|Plot+Python
deep-learning|training-43,inference-46|multivariable-calculus;linear-algebra;statistics-numerics;autodiff-pytorch;cnn;sequence-model;mini-transformer;fine-tuning;inference;advanced-rag-eval;permissioned-agents;mlops-llmops|Implement small autodiff/transformer, then ablate CNN feature or retrieval choice; reproduce scored inference and deploy monitored model|Grid+Python
os-hardware|modern-cpp|processes-threads;virtual-memory;scheduling;sync;cpu-gpu-cache;ram-vram-bandwidth;cpp-concurrency|Run bounded memory locality and synchronized counter experiments; compare profile to model|SVG+Native
distributed-systems|advanced-python,queues-55|replication;consistency;partitioning;fault-tolerance|Inject replica lag or partition in simulator; show accepted/rejected reads per consistency contract|Graph
gpu-programming|modern-cpp,os-hardware,vectors-23|parallel-kernels;cuda;triton;memory-coalescing|Benchmark simple kernels on supported backend; distinguish host transfer and kernel time|Grid+Native
numerical-computing|modern-cpp,loss-37,os-hardware|floating-point-error;stable-reductions;simd-vectorization;conditioning|Change summation order and precision; compare error against high-precision reference and measured timings|Plot+Native
inference-optimization|deep-learning,gpu-programming,numerical-computing,distributed-systems,drift-57|serving-batching;quantization;kv-cache-reuse;distributed-training;resource-budget|Benchmark batch and precision on fixed workload; report latency percentiles, throughput, memory, accuracy and cost|Plot+Native
specialization|inference-optimization,reliability-58,testing-docs-61|evidence-based-track-selection;advanced-math;compiler-hardware-optimization;formal-model-checking;research-reproduction;substantive-contribution|Replicate a published baseline in AI systems, applied ML, autonomous systems or ML infrastructure; predeclare and test one controlled extension|Plot+Native
`.trim().split("\n");

export const VISUAL_CONTRACTS = {
  SVG: "Native SVG/DOM and tabular equivalent; animate measured state, not labels.",
  Graph: "Deterministic trace plus Cytoscape adapter only when editable topology warrants it; keep text edge/state table.",
  SQL: "SQLite or PostgreSQL pinned by exercise semantics; read-only fixture, visible result/provenance and EXPLAIN.",
  "Plot+Python": "SVG or D3 for scales and live marks; Python results with fixed inputs, units and baseline.",
  "Grid+Python": "Canvas or SVG tensor cells with readable indexed table; actual arrays from small Python reference.",
  Plain: "Semantic DOM with keyboard-first flow; no visual library without a mechanism to show.",
  "SVG+Native": "Native execution artifacts and semantic SVG traces; use separate sandbox, not browser pseudo-runtime.",
  "Grid+Native": "Native profile with explicit tensor shapes and textual timing equivalent.",
  "Plot+Native": "Plot measured benchmark distributions and uncertainty with source data export."
};
export const RUBRIC = {
  prediction: "Record before the reveal: expected direction plus mechanism; preserve wrong answers.",
  correctness: "0 lacks a result, 1 partial or missing boundary, 2 agrees with reference plus counterexample.",
  reasoning: "0 unsupported, 1 names rule only, 2 causally explains state transition and limitation.",
  transfer: "New scenario without scaffolding; log first answer, assistance and confidence separately.",
  retention: "Delayed new problem, not the same fixture; no mastery from a public key, CI, assisted work or a finished animation.",
  validation: "Browser works by keyboard/touch with reduced motion and text alternative; reference checked independently."
};
export const LATER_SCOPE = rows.map(row=>{
 const [group, prereqs, slugs, experiment, visual] = row.split("|");
 return {group, prerequisites:prereqs.split(","), concepts:slugs.split(";").map((slug,i,all)=>({
   id:group+"/"+slug, prerequisites:i?[group+"/"+all[i-1]]:prereqs.split(","), status:"planned"
 })), experiment, visual, status:"planned"};
});

// M3–M5 use the existing quality-spine entry/exit/transfer contract by group ID.
// Cross-phase stories below extend that same receipt→evidence→service narrative.
export const ADVANCED_HANDOFF = {
 "modern-cpp": ["Profiling identifies a costly service path","Native ownership and compilation trace","Implement an RAII resource owner for a new stream input"],
 "advanced-python": ["Receipt service needs overlapping I/O without hiding CPU cost","Measured async/sync comparison","Choose and benchmark a model for different I/O and CPU proportions"],
 "deep-learning": ["A scored retrieval service needs independent model/eval depth","Reproducible monitored training and retrieval baseline","Reproduce an evaluated model for a different permitted dataset"],
 "os-hardware": ["Native and Python profiles disagree about bottleneck","Measured scheduling/locality explanation","Explain throughput of an unfamiliar traced workload"],
 "distributed-systems": ["One service instance cannot meet availability objective","Failure trace and explicit consistency contract","Design reads/writes during a different partition"],
 "gpu-programming": ["Profiles show a data-parallel model kernel is costly","Pinned kernel benchmark","Port a new reduction and compare host-transfer cost"],
 "numerical-computing": ["A kernel is faster but changes the result","Numerical accuracy/performance report","Verify a novel unstable reduction against exact reference"],
 "inference-optimization": ["Kernel and replica evidence constrain the serving budget","Measured service operating envelope","Defend a deployment under different traffic and latency goals"],
 "specialization": ["Measured operating envelope identifies a tractable open research question","Reproducible report or substantive contribution","Reproduce a held-out result before defending one independently measured improvement"]
};

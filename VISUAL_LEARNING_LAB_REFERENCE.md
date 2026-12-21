# Visual Learning Lab — foundational design reference v1.0

**Date:** 2026-12-21  
**Status:** User-approved direction; design reference, not implemented product or release approval.  
**Reference baseline:** CP-021 `d9a8b081b4603473d33aaa4fb3425c2b45d14d35` retained unchanged as engineering history. This document defines a fresh educational design, not a mandate to extend the prior classroom UI.  
**Primary career targets:** Data Engineer and AI Engineer (including applied deep learning, LLM and agentic AI engineering).

## 1. Mission

Learn how computers process information, how code executes, how mathematics works, and how everything connects. Develop the ability to mentally reconstruct computation, write and debug code independently, reason about correctness and performance, build real systems, and retain knowledge.

Build an interactive computer science laboratory, not an LMS, interactive textbook, dashboard, or debugger masquerading as a lesson. Simplify the learning process, not the knowledge. No decorative visualizations, walls of text, or unexplained runtime metadata.

The earlier classroom's engineering checks did not establish intuitive educational quality. Preserve that implementation and its evidence; learn from the failed educational acceptance rather than repeating the same interface.

## 2. Six connected perspectives

Every concept connects the relevant perspectives, progressively rather than all at once:

- Human intuition: what problem are we solving and why?
- Mathematics: what logical or mathematical rule makes the mechanism work?
- Programming: how do we express the rule in code?
- Execution: what happens as the program runs, including evaluation, binding, control flow, objects, calls and results?
- Computer architecture: how can we understand the underlying machine, from representation and logic to processor, memory, and operating system?
- Engineering: how do we apply, verify, debug, optimize and choose among alternatives?

Computers do not literally think. Develop accurate mental models, and distinguish actual observed execution from a deliberately simplified conceptual model. Python source lines are not CPU instructions; Python object references are not necessarily physical memory addresses. Introduce machine internals in parallel with practical programming, not as a lengthy prerequisite that delays useful coding.

## 3. Five connected laboratories

| Lab | Purpose |
|---|---|
| Computer Lab | Binary, encodings, logic gates, arithmetic circuits, registers, CPU instructions, memory, operating systems and hardware/software relationships |
| Code Lab | Actual Python execution, expressions, names, objects, memory relationships, functions, stack, scope, data structures and algorithms |
| Math Lab | Arithmetic, algebra, logic, geometry, probability, statistics, linear algebra, calculus, optimization and their computational applications |
| Engineering Lab | Accumulating real software, data pipelines, databases, ML and AI systems; testing, design, deployment and trade-offs |
| Memory Lab | Active recall, independent coding, deliberate practice, error-driven remediation, mixed challenges and delayed transfer |

The laboratories share one conceptual map. At a given moment show one meaningful mechanism and one main action, not five competing panels. A learner can deepen an explanation through a linked perspective, then return to the same task.

## 4. Illustrative lesson: how does a computer add two numbers?

Begin with two apples and three apples. Allow the learner to manipulate quantities. Discover the same operation progressively:

1. Mathematics: 2 + 3 = 5; combine quantities and explain addition.
2. Binary: 010 + 011 = 101; change bits, see place values, observe carries and discover why place weights double. Include width and overflow only when the learner has the prerequisite intuition.
3. Digital logic: a half-adder produces sum A XOR B and carry A AND B; manipulate input signals and verify the truth table. Progress to full adders and multi-bit arithmetic.
4. Processor: show a labeled toy machine moving operands through registers, an arithmetic unit and a result destination. Its steps are a conceptual model, not a trace of CPython or a modern CPU.
5. Python: run the actual code below; visualize expression evaluation, name binding, integer objects and output with synchronized source highlighting.

```python
a = 2
b = 3
result = a + b
print(result)
```

6. Experiment: change quantities, compare a negative value and representation limits, predict and observe a changed result.
7. Independent practice: create a small calculation program without seeing the reference solution; revisit with a different problem later.

Each animation has a causal purpose. Show values moving, relationships changing, skipped instructions, and visible results. Explain in plain language before naming a technical term. Introduce stack frames through a real call and return only after functions are understood. Expose raw trace events, bytecode and detailed runtime internals in an optional advanced layer. Keep actual execution and simulations visibly distinct. A line-only trace must not be passed off as instruction-level or subexpression execution.

## 5. Learning and retention cycle

Discover → Visualize → Predict → Execute → Experiment → Explain → Create → Transfer → Retain.

- Discover the need through a meaningful human or engineering problem.
- Observe an intuitive causal animation or interactive experiment; derive the rule with its assumptions and counterexamples.
- Predict before revealing the result; run genuine code where applicable.
- Modify meaningful inputs and code; investigate boundary conditions and failures.
- Reconstruct the explanation and mechanism from memory, then independently implement it.
- Transfer to a new problem without the worked example or hints; track assistance and confidence separately.
- Revisit on an adaptive starting schedule of 1, 3, 7, 16 and 35 days: recall, predict execution, reimplement, apply in a different context and solve mixed challenges. Earlier 1/3/7/14/30 discussions were variants; use the approved current schedule as a starting point, not a universal optimum.

Use PRIMM-inspired progression (Predict, Run, Investigate, Modify, Make), retrieval practice, spacing, interleaving and fading of assistance. Short tutoring microsteps (normally no more than six short lines; code, meaningful visualizations and requested reference artifacts excepted); wait for the learner's response. One concept at a time, no required external website study, no punitive backlog. Keep concise notes and an optional deeper explanation with history, derivations, prerequisites, alternatives, practical applications and trade-offs. Record real attempts, first answers, time, hints, errors, confidence, and delayed review locally. Public reference solutions and visible tests are practice, not proof of independent mastery.

## 6. Career-aligned five-month program

Primary interview targets: Data Engineer and AI Engineer, with strong shared Python, SQL, DSA, mathematical reasoning and software engineering foundations. Deep learning and agentic AI are core five-month subjects, not deferred entirely to the 12-month track.

| Month | Core learning and applied engineering |
|---|---|
| 1 — Computation and Python | Binary and encodings, logic and machine intuition in parallel; Python execution, values, references, types, expressions, branches, loops, collections, functions, scope, exceptions, debugging, testing, modules, OOP, iterators/generators and practical internals; SQL fundamentals, Git and basic Linux. Build a validated checkout/transaction program and structured data output. |
| 2 — DSA, math and data engineering | Complexity and operation counting, arrays, strings, hash maps, stacks/queues, linked lists, recursion, search/sort, trees, heaps and graphs; vectors, matrices, probability and statistics. SQL joins, grouping, windows, relational modeling, keys and data quality; batch ingestion, schemas, CSV/JSON/Parquet, ETL/ELT, incremental loads and idempotency. Extend checkout into inventory, dispatch and an analytics-ready dataset. |
| 3 — Advanced algorithms, analytics and ML | Two pointers, sliding windows, prefix sums, monotonic structures, intervals, greedy, binary-search feasibility, backtracking, dynamic programming, graph traversal and shortest paths. SQL CTEs, query plans, indexes, transactions, dimensional models; pipeline testing, orchestration and warehouse/lake/lakehouse concepts; calculus, partial derivatives, chain rule and optimization; classical ML regression, classification, clustering, loss, regularization, leakage and evaluation. Introduce neural networks through a small model and gradient descent/backprop from first principles, moving from scalar autodiff to tensor operations. Build multi-site data pipelines and demand prediction. |
| 4 — Deep learning and AI engineering | Neurons, activation functions and why nonlinearity matters; computation graphs, forward/backward passes, optimization, PyTorch, training and validation; CNNs after prerequisites, sequence models and transformers (tokenization, embeddings, positional information, Q/K/V, attention, masking, decoding); inference, model evaluation, retrieval (BM25, similarity, embeddings, reranking), RAG, grounding and citation; structured outputs, tool calling, agentic workflows, state, MCP, permissions, retries, idempotency, safe stops and agent evaluation. Build an evaluated commerce assistant using the prior data pipeline, with a small locally runnable model or deterministic baseline when compute is limited. |
| 5 — Production-oriented data and AI engineering, interviews | APIs, networks, caching, queues, distributed data processing concepts, partitioning, consistency, reliability, streaming fundamentals, observability, orchestration, data contracts and security; Docker, CI/CD, reproducibility, model registry, deployment, monitoring, data/concept drift, MLOps/LLMOps, inference cost and latency, RAG/agent quality and failure evaluation. Integrate and document an end-to-end data-to-AI project. Mixed timed coding, SQL, data modeling/pipeline design, ML/AI design and system-design interviews, targeted revision and job applications. |

Use one evolving real-world engineering story (neighborhood checkout → inventory and dispatch → multi-site data platform → predictive and agentic intelligence → reliable distributed commerce system). Carry actual code, data and engineering decisions across stages; include independent unfamiliar-domain exercises and authentic portfolio projects, rather than confining all practice to this story.

Protect the five-month deadline: approximately 2–3 hours per study day, six days a week, 260–390 hours total. Prioritize high-yield role skills and learn practical coding from the start. Aim for 200–300 varied practice problems, including the earlier 50–75 independently evaluated unseen problem target as a subset; aim toward ~90% independent accuracy on a defined representative held-out set, with no guarantee. Evaluate actual ability, not course completion. Begin job applications as readiness permits. Five months establishes interview-relevant working foundations and portfolio evidence, not exhaustive mastery of all listed fields. Continue deeper study beyond the deadline.

## 7. Longer-term depth

- **Month 12:** Modern C++ directly, pointers/references, ownership/RAII, STL/templates, compilation/linking; advanced Python concurrency and profiling; multivariate calculus, linear algebra, statistics/numerical methods, PyTorch/autodiff, CNNs, transformers, tuning and inference, advanced RAG and permissioned agents, production data/ML workflows and reproducibility. Implement core mechanisms and deploy/evaluate an integrated system.
- **Month 16:** OS processes/threads, virtual memory, scheduling, synchronization, CPU/GPU/cache/RAM/VRAM/bandwidth, SIMD, CUDA/Triton, numerical stability, parallel and distributed computing, replication/consistency/fault tolerance, batching, quantization, KV-cache, distributed training and serving.
- **Month 24:** Evidence-based specialization in AI systems/optimization, applied ML research, data/AI infrastructure or other justified track; advanced math and numerical computing, compiler/hardware optimization, formal methods where useful, research reproduction and substantive open-source or research contribution. Preserve remaining prior scope; specialize based on demonstrated skill and interests, not a fixed promise.

## 8. Reference mechanisms and proposed reuse

These are resources to learn from, not a requirement to bundle every stack. Earlier research ledgers remain relevant. Check exact licenses, source provenance, compatibility, learner experience, offline behavior and resource costs before incorporating any third-party code, assets or data.

| Reference | Design mechanism |
|---|---|
| [Nand2Tetris](https://www.nand2tetris.org/) / [web IDE](https://github.com/nand2tetris/web-ide) | Build causal hardware-to-software intuition with working toy machine simulations |
| [Bret Victor: Learnable Programming](https://worrydream.com/LearnableProgramming/) | Make program flow and changing data visible, connect code with behavior |
| [3Blue1Brown](https://www.3blue1brown.com/) / [Manim Community](https://github.com/ManimCommunity/manim) | Original animations that reveal mathematical mechanisms |
| [Python Tutor](https://pythontutor.com/) / [Live Py Tutor](https://github.com/livinNector/live-py-tutor) / [Thonny](https://github.com/thonny/thonny) | Synchronized actual execution, stack/reference relationships, inspectable traces |
| [Futurecoder](https://futurecoder.io/) / [Exercism](https://exercism.org/) | Progressive runnable instruction, helpful feedback and independent practice |
| [py5 / Processing](https://py5coding.org/) | Creative programmable visual experiments; browser-native equivalent when appropriate |
| [Nicky Case](https://ncase.me/) | Interactive explorable explanations |
| [VisuAlgo](https://visualgo.net/en) / [OpenDSA](https://github.com/OpenDSA/OpenDSA) / [CS Visual Tool](https://csvistool.com/) | Algorithm and data structure intuition, causal states, invariants, exploration |
| [Khan Academy](https://www.khanacademy.org/) | Mathematical foundations |
| [Karpathy: Neural Networks Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) | Build neural networks from first principles |
| [Coddy](https://github.com/coddytech) | Compact hands-on progression, not a claim of an open-source platform runtime |
| [Project-based learning](https://github.com/practical-tutorials/project-based-learning) | Authentic accumulating engineering artifacts |
| [Awesome Python](https://github.com/vinta/awesome-python) | Library discovery by genuine project need |

See also [research index](research/INDEX.md), [independent technical review](research/INDEPENDENT_RESEARCH_2026-12-19.md), and [evidence ledger](research/EVIDENCE_LEDGER_2026-12-19.md) for earlier source comparisons, Quarto, SQLite WASM, JSXGraph, Cytoscape, PhET, and alternatives. Do not assume a resource's public accessibility grants redistribution rights. No external study required of the learner.

## 9. Minimal architecture and constraints

Start with small standalone HTML laboratories. Native HTML/CSS/JavaScript with SVG/Canvas for fluid manipulable causal visualization; original Manim animations only when author-time rendering is useful, JSXGraph for genuinely interactive math, Pyodide for real browser Python with isolated bounded execution, Python Tutor/Thonny-inspired trace mechanisms where correct, Cytoscape for editable graph topology when beneficial, SQLite WASM for real SQL when justified, IndexedDB for progress, PWA offline/travel capability. Quarto and other researched approaches remain candidates, not mandatory dependencies. Local CPU-sized deep learning/AI exercises, small synthetic data, no paid model calls or cloud GPU requirement; advanced large-scale experiments may use small faithful analogues with clear limits. Add features only when a lesson demonstrates a need.

Maintain zero additional and recurring monetary cost within existing approved resources (GitHub, Cloudflare free tier, local/browser computation); verify actual quotas before adoption. No paid APIs, external runtime services, subscriptions, billing enablement, new infrastructure, or compulsory account creation. Cache verified assets and dependencies, do not repeatedly render unchanged animations. Prefer one small offline-capable artifact and progressive optional assets, not a large mandatory download. Maintain privacy, local-first progress, encrypted backups and existing authorized synchronization as appropriate; distinguish local plaintext drafts from encrypted backup/sync, never commit private learner records, scores, notes, identifiers, credentials or employer data to public Git. No production change without explicit authorization.

## 10. Fresh prototype sequence and acceptance

1. How a machine represents numbers.
2. How a machine performs arithmetic.
3. How instructions execute.
4. How Python variables and memory work.
5. How functions and the call stack work.

Begin with one exceptional interactive prototype, not a full course, dashboard, authentication flow, or another large engineering program. Teach directly in parallel; never make study contingent on completing the software.

Research relevant mechanism → design the learning interaction → build one standalone prototype → personally experience and assess comprehension → refine → extract reusable mechanisms only after approval. Verify actual changed inputs and causal visuals, real execution vs simulations, accessibility, phone usability, retention and independent transfer. Teach concepts before exposing technical metadata. Automated tests demonstrate functionality, not educational acceptance. Do not expand to hundreds of lessons until the teaching standard is demonstrated.

Preserve existing research, curriculum depth and milestones, diagnostic (privately), and earlier repository history. Selectively reuse validated components where appropriate; no automatic inheritance of the previous interface. Treat this document as the approved educational direction for a fresh design. Any later modification must be explicit and version controlled; do not silently replace its principles or career targets. This is documentation only; it does not certify implementation, external licensing, resource use, mastery or production readiness.

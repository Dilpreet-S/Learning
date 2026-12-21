# Visual Learning Lab — Master Blueprint v2.1
## From Bit to Intelligence

**Date:** 2026-12-21  
**Status:** User-approved master blueprint; latest Lab 01 educational approach positively reviewed. This is the governing design reference for fresh development, not a claim that the whole classroom or curriculum is implemented.
**Previous approved reference:** [v1.0](https://github.com/Dilpreet-S/Learning/blob/7e3adf7da76c2ddca557f1f9a5c951f05c5b6312/VISUAL_LEARNING_LAB_REFERENCE.md). Version 2.0 preserves the earlier requirements and adds the accepted prototype feedback, continuous narrative, early system design, detailed technology mapping and development strategy. Version 2.1 retains all of that scope and formalizes fifteen cumulative release rounds, portable handover, deployment checkpoint and learner feedback. [v2.0 snapshot](https://github.com/Dilpreet-S/Learning/blob/92f86a7414625c597075829bee2ad63fe28f73e0/VISUAL_LEARNING_LAB_REFERENCE.md).  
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

### Teaching standard established through Lab 01

The learner positively reviewed the standalone HTML learning experience and its revised explanations of physical memory, electrical charge, binary interpretation and software meaning. Preserve its clean, mature, minimal visual approach. The accepted teaching reference is the positively reviewed local prototype originally named `visual-learning-lab-01-charge-to-binary.html`, now archived byte-for-byte at [visual-lab/labs/lab-01.html](visual-lab/labs/lab-01.html), commit `4eb4150c034efd41de23c5e67600113824f5ac70`. It has not yet been deployed as a fresh release.

Every substantial concept should answer:
- **Why?** What limitation or need motivated this concept?
- **What?** What exactly does it mean?
- **How?** What happens, step by step, and how can we see it?
- **Why does it work?** What mathematical, logical or physical mechanism explains it?
- **What if?** What changes when inputs, assumptions or boundaries change?
- **Where is it used?** How does this connect to realistic engineering?
- **Can I reconstruct it?** Can I explain and apply it without assistance?

Do not leave unexplained gaps between mechanisms. For example, do not merely say binary uses bundles of two: establish the motivation for compact representations, demonstrate preserving quantity during exchange, and derive why place weights double. Do not merely show RAM as boxes labeled 0/1: follow an input through a processor, data bus and selected memory location, distinguish writing from reading, and optionally zoom into a simplified DRAM cell, sense amplifier and digital interpretation. Explicitly connect physical charge to sensed signals to a bit pattern and show that software determines its interpretation (e.g. 0110 as unsigned six or four independent switches). Clearly label models and limitations, including refresh and simplified electronics. The original toy memory model is not a physical CPU trace.

Default to one primary visual mechanism and action per screen; short plain-language explanation first, optional history, theory, derivation, examples and deeper internals next. Animate actual causal changes, not decorative movement. Give meaningful adjustable inputs, predictions, step forward/backward, play/pause and reset where useful; support keyboard/touch and reduced motion. Do not present unexplained debugger events or stack depth as the default learning experience. Preserve the learner's place when exploring deeper context.

### Permanent depth standard — VFB-012

The learner explicitly requires the reasoning, history and alternatives behind every substantial new concept throughout all fifteen rounds. Information being present on screen is not proof of understanding. The main lesson must introduce the need, prerequisite, plain-language meaning and causal bridge before using technical notation or acronyms. Do not bury a prerequisite essential to following the main interaction in optional notes.

"Go a little deeper" must be a genuine explanatory layer, not a glossary or longer list of terms. Organize it into short, independently expandable sections appropriate to the topic:
- Why the concept was invented or adopted; the limitation of the earlier approach and historically meaningful context, verified when included.
- What each new term, symbol, unit or convention means, and how it connects to prior concepts.
- How the mechanism works, with an intuitive example, derivation or counterexample where meaningful.
- Why this design or standard is chosen over viable alternatives, their trade-offs, and what changes if a different approach is used. Distinguish necessity from convention or context-dependent engineering preference.
- Where it appears in actual engineering and what failures or limits matter.

Use specific examples and manipulable comparisons where they aid understanding. Do not force irrelevant historical trivia into every small step or overwhelm the learner with all depth at once. No unexplained acronym chains, and no assertion that one convention is the only possible implementation unless that is true.

R01 encoding example: shared character mapping (ASCII and competing mappings) → why four bits map to one hex digit (base 16 versus decimal/octal) → Unicode identifiers and U+ notation → UTF-8 byte structure and comparison with UTF-16/32. Distinguish number notation, character identity, stored bytes and rendered glyph. Teach with actual browser encoding, adjustable values and wrong-encoding experiments. Apply the same pattern to Python references, algorithms and data structures, SQL/data contracts, mathematical definitions, activation functions, attention, model and retrieval choices, MCP and distributed architecture. Include this depth coverage and prerequisite audit in every round's evidence; the learner must be able to explain the choice, not merely reproduce the output.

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

### Practice, feedback and depth

The three progressive depths are **Intuition**, **Deep understanding**, and **Mastery**. Keep the main screen uncluttered; depth is available without forcing the learner to navigate away. Practice activities include prediction of output, diagram reconstruction, code modification, failure/debugging investigations, implementation from scratch, unfamiliar-context transfer, explanation in the learner's own words and timed interviews.

For a meaningful incorrect answer: inspect the learner's actual answer and reasoning → identify the demonstrated misconception (do not invent the learner's thought process) → revisit the prerequisite → visualize the mechanism → derive the correct answer → offer a fresh equivalent or transfer problem. Give both a basic explanation and optional deeper reasoning, not a red cross or answer alone. Track original attempts separately from assisted attempts. Keep cumulative notes, delayed recall and error-driven review, with no false mastery credit for merely clicking Continue, reading or replaying examples.

## 6. Career-aligned five-month program

Primary interview targets: Data Engineer and AI Engineer, with strong shared Python, SQL, DSA, mathematical reasoning and software engineering foundations. Deep learning and agentic AI are core five-month subjects, not deferred entirely to the 12-month track.

| Month | Core learning and applied engineering |
|---|---|
| 1 — Computation and Python | Binary and encodings, logic and machine intuition in parallel; Python execution, values, references, types, expressions, branches, loops, collections, functions, scope, exceptions, debugging, testing, modules, OOP, iterators/generators and practical internals; SQL fundamentals, Git and basic Linux. Build a validated checkout/transaction program and structured data output. |
| 2 — DSA, math and data engineering | Complexity and operation counting, arrays, strings, hash maps, stacks/queues, linked lists, recursion, search/sort, trees, heaps and graphs; vectors, matrices, probability and statistics. SQL joins, grouping, windows, relational modeling, keys and data quality; batch ingestion, schemas, CSV/JSON/Parquet, ETL/ELT, incremental loads and idempotency. Extend checkout into inventory, dispatch and an analytics-ready dataset. |
| 3 — Advanced algorithms, analytics and ML | Two pointers, sliding windows, prefix sums, monotonic structures, intervals, greedy, binary-search feasibility, backtracking, dynamic programming, graph traversal and shortest paths. SQL CTEs, query plans, indexes, transactions, dimensional models; pipeline testing, orchestration and warehouse/lake/lakehouse concepts; calculus, partial derivatives, chain rule and optimization; classical ML regression, classification, clustering, loss, regularization, leakage and evaluation. Introduce neural networks through a small model and gradient descent/backprop from first principles, moving from scalar autodiff to tensor operations. Build multi-site data pipelines and demand prediction. |
| 4 — Deep learning and AI engineering | Neurons, activation functions and why nonlinearity matters; computation graphs, forward/backward passes, optimization, PyTorch, training and validation; CNNs after prerequisites, sequence models and transformers (tokenization, embeddings, positional information, Q/K/V, attention, masking, decoding); inference, model evaluation, retrieval (BM25, similarity, embeddings, reranking), RAG, grounding and citation; structured outputs, tool calling, agentic workflows, state, MCP, permissions, retries, idempotency, safe stops and agent evaluation. Build an evaluated commerce assistant using the prior data pipeline, with a small locally runnable model or deterministic baseline when compute is limited. |
| 5 — Production-oriented data and AI engineering, interviews | APIs, networks, caching, queues, distributed data processing concepts, partitioning, consistency, reliability, streaming fundamentals, observability, orchestration, data contracts and security; Docker, CI/CD, reproducibility, model registry, deployment, monitoring, data/concept drift, MLOps/LLMOps, inference cost and latency, RAG/agent quality and failure evaluation. Integrate and document an end-to-end data-to-AI project. Mixed timed coding, SQL, data modeling/pipeline design, ML/AI design and system-design interviews, targeted revision and job applications. |

### Continuous story — one apple to an intelligent global enterprise

The learner is the engineer responsible for a fictional grocery business as it grows from one neighborhood store into a large commerce and logistics enterprise, inspired by real corporate problems rather than a claim of recreating any named company's internal architecture. Use synthetic business data.

| Month | Narrative limitation and discovery | Accumulating artifact |
|---|---|---|
| M1 | Manual counting and bills: how a machine remembers an apple quantity, calculates prices, follows instructions, processes products, reuses calculations, and preserves receipts. | Tested checkout and transaction management program. |
| M2 | More stores, customers, products and warehouses: searching, queues, stacks, inventory, sorting, delivery routing, combining transaction records and data quality. | Inventory, dispatch, logistics and analytics-ready pipelines. |
| M3 | Hundreds of stores generate data: centralized APIs, orchestration, warehouse analytics, predicting demand and discovering relationships. | Multi-site data platform, explicit architecture and ML demand forecasting. |
| M4 | The business needs image recognition, language understanding, grounded answers and tool-assisted multi-step workflows. | Evaluated intelligent business assistant connected to the existing data platform. |
| M5 | Continuous transactions and intelligent services must be reliable, secure and efficient under failure and scale. | Integrated production-oriented distributed data/AI engineering portfolio project. |

The same story carries actual learner-owned code, schemas, data, tests and architectural decisions forward; keep reference implementations separate and versioned. Revisit earlier knowledge in new contexts (binary → encoding → bitwise algorithms → storage → quantization when prerequisites are ready). Also provide unfamiliar-domain exercises and authentic interview tasks so that transfer is not confined to grocery examples.

### System design as a continuous track (dedicated from M3)

| Month | System design progression | Motivation |
|---|---|---|
| M1 | Modular design, separation of responsibilities, input/output, persistence, validation and testing | Reliable checkout |
| M2 | Interfaces, database design, relational models, data contracts, efficiency and component boundaries | Connect checkout, inventory and warehouse |
| M3 | Client-server architecture, APIs and basic networking, caching, queues, batch processing, indexes, bottlenecks, throughput and scalability | Connect multiple stores to a central data platform; visualize 100 stores sending concurrent transactions and derive the need for architectural changes |
| M4 | Model serving and inference pipelines, vector retrieval, RAG architecture, tool contracts and permissioned agent orchestration | Connect intelligence to the business data platform |
| M5 | Distributed processing, streaming, partitioning, replication, consistency, fault tolerance, load management, security, reliability, observability and trade-offs | Scale the whole system; synthesize earlier design decisions in interview practice |

M3 is the dedicated starting point for system design; M5 revisits and deepens the concepts, rather than introducing them all for the first time. Use interactive causal architecture simulations (requests, queue buildup, latency, retries, failures and recovery), actual local exercises, capacity estimation and design trade-offs. Do not teach architecture as memorization of diagrams.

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

### Additional research references from the approved consolidation

| Resource | Mechanism to learn from |
|---|---|
| [PhET](https://phet.colorado.edu/) | Manipulable scientific mechanisms, controllable inputs and immediate feedback |
| [Algorithm Visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer) | Causal algorithm tracing and array/graph state changes |
| [Micrograd](https://github.com/karpathy/micrograd) | Scalar autodiff, computation graphs, backpropagation |
| [TensorFlow Playground](https://github.com/tensorflow/playground) | Interactive training, feature transformations and model behavior |
| [CNN Explainer](https://github.com/poloclub/cnn-explainer) | Convolution, feature maps and neural-network visualization |
| [Transformer Explainer](https://github.com/poloclub/transformer-explainer) | Tokenization, attention, intermediate activations and predictions |
| [Quarto Live](https://github.com/r-wasm/quarto-live) | Executable documents and progressive exercise hints |
| [PrairieLearn](https://github.com/PrairieLearn/PrairieLearn) | Parameterized assessment, variants and evidence |
| [Futurecoder source](https://github.com/alexmojaki/futurecoder) | Progressive, runnable Python learning mechanisms |
| [Coddy curriculum](https://github.com/coddytech/curriculum) | Compact practice progression; reference only, not a license to copy content |

Keep the earlier research index and evidence ledgers as historical records; they also cover Aalto JSvee/Kelmu, OpenDSA/JSAV, Motion Canvas, DoenetML, PreFigure, MathBox, Mafs, Observable Plot, Graphviz, Runestone, PreTeXt, WeBWorK, FSRS, and other alternatives. This list does not claim every repository was re-inspected, tested, or licensed for reuse in v2.0. Use the references to guide original educational experiences; where adapting code/assets, pin revisions, review component/data/weight licenses and provide required attribution. Do not indiscriminately combine their stacks or require the learner to visit these sites.

## 9. Minimal architecture and constraints

Start with small standalone HTML laboratories. Native HTML/CSS/JavaScript with SVG/Canvas for fluid manipulable causal visualization; original Manim animations only when author-time rendering is useful, JSXGraph for genuinely interactive math, Pyodide for real browser Python with isolated bounded execution, Python Tutor/Thonny-inspired trace mechanisms where correct, Cytoscape for editable graph topology when beneficial, SQLite WASM for real SQL when justified, IndexedDB for progress, PWA offline/travel capability. Quarto and other researched approaches remain candidates, not mandatory dependencies. Local CPU-sized deep learning/AI exercises, small synthetic data, no paid model calls or cloud GPU requirement; advanced large-scale experiments may use small faithful analogues with clear limits. Add features only when a lesson demonstrates a need.

Maintain zero additional and recurring monetary cost within existing approved resources (GitHub, Cloudflare free tier, local/browser computation); verify actual quotas before adoption. No paid APIs, external runtime services, subscriptions, billing enablement, new infrastructure, or compulsory account creation. Cache verified assets and dependencies, do not repeatedly render unchanged animations. Prefer one small offline-capable artifact and progressive optional assets, not a large mandatory download. Maintain privacy, local-first progress, encrypted backups and existing authorized synchronization as appropriate; distinguish local plaintext drafts from encrypted backup/sync, never commit private learner records, scores, notes, identifiers, credentials or employer data to public Git. No production change without explicit authorization.

### A. Classroom technology map

| Technology | Purpose | Decision |
|---|---|---|
| HTML5, CSS, JavaScript | Lesson structure, responsive interface, interaction, deterministic simulation state | Core; preserve standalone HTML-first experience |
| SVG | Circuits, memory, signal flow, code-state diagrams and causal architectural illustrations | Core |
| Canvas | Dynamic simulations where useful | Selective |
| Manim Community | Original author-time math and mechanism animations | Selective; cache rendered media, accessible fallback |
| JSXGraph | Live vectors, equations, geometry, calculus experiments | Selective |
| Cytoscape.js | Editable graph topology, graph algorithms and relationships | Selective |
| WebGL / Three.js | Spatial or hardware models | Optional only if pedagogically justified, not decorative |
| Pyodide | Actual isolated browser Python | Core for real coding labs; pinned assets, offline after download |
| Python Tutor / Thonny-inspired trace adapter | Actual bounded execution, stack frames, names, object relationships | Adapt prior validated mechanisms selectively; novice-friendly causal presentation |
| sql.js (SQLite compiled to WASM) | Actual browser SQL, independent of Pyodide | Approved R03 first choice; pin and verify assets, license, isolation, persistence and offline behavior before release |
| Official SQLite WASM | Alternative browser database runtime | Evaluate if sql.js cannot meet verified requirements |
| DuckDB WASM | Local analytical SQL and Parquet | M2–M3 candidate; evaluate and introduce only when justified |
| IndexedDB | Local notes, progress, attempts and project versions | Introduce with persistence needs |
| Web Crypto | Encrypted backup and authorized synchronization | Introduce with privacy requirements; distinguish saved encrypted records from local plaintext drafts |
| Service workers / PWA | Offline and installable mobile classroom | Introduce after laboratory validation; verify actual close/reopen offline and update/recovery |
| GitHub | Versioned source, references and engineering artifacts | Existing resources |
| Cloudflare Pages | Free online distribution | Existing resources; no production changes without approval |

Avoid a large framework (React, Next.js or full LMS) initially. Modularize implementation as it grows while maintaining the lightweight standalone learning experience. Use original SVG/DOM/Canvas for causal interactive state; use rendered animation for explanations where a live control is unnecessary. Do not build supporting infrastructure before the lesson needs it.

### B. Engineering technologies taught in the evolving project

This is distinct from the classroom stack. The following are approved learning targets and candidate tools to introduce at the appropriate stage, not a mandate to install all tools or operate paid infrastructure. Select exact versions and alternatives by genuine engineering need, hardware capability, license, cost and learning value.

| Domain | Proposed technologies | Introduction |
|---|---|---|
| Programming and shell | Python, SQL, Bash | M1 onward |
| Numerical and tabular data | NumPy, pandas; Polars when comparing columnar approaches | M2–M3 |
| Databases and analytics | SQLite, PostgreSQL, DuckDB | SQLite M1; relational/analytical comparisons M2–M3 |
| Data formats | CSV, JSON, Parquet | M1–M2 |
| Pipelines and transformations | Python, dbt | M2–M3 |
| Orchestration | Apache Airflow or lighter local alternative | M3 |
| APIs | FastAPI | M3 |
| Distributed data processing | PySpark | M5, with earlier conceptual grounding |
| Streaming | Apache Kafka | M5, small local demonstration |
| Classical machine learning | scikit-learn | M3 |
| Deep learning | PyTorch | M3 fundamentals, M4 development |
| LLM engineering | Hugging Face Transformers | M4 |
| Local model inference | llama.cpp or compatible local runtime | M4–M5; small compatible weights or faithful baseline |
| Vector retrieval | FAISS or pgvector | M4 |
| Agentic AI | Native Python tool calling/workflows, followed by LangGraph when justified | M4 |
| MCP | Official MCP Python SDK | M4 |
| Testing | pytest | M1 onward |
| Containerization and automation | Docker or Podman, GitHub Actions | Progressive, consolidated M5 |
| MLOps | MLflow | M5 |
| Observability | Structured logging, metrics and OpenTelemetry concepts | Progressive, consolidated M5 |

Favor small synthetic datasets, CPU-sized models and local services. Production-scale systems are explored through representative local exercises and clearly labeled scale simulations; full large-model training or operating an enterprise cluster is not a five-month deliverable. Keep core learning offline after preparation where feasible; local-heavy exercises can be desktop-specific, with explicit mobile alternatives. No paid model service or cloud GPU requirement.

### C. Architecture and integration direction

Continuous story → progressive lesson experience → connected Computer/Code/Math/Engineering/Memory laboratories → interactive visualization and real Python/SQL/simulation engines → local learner workspace → practice/retention/project evidence → encrypted saved-version persistence and authorized synchronization → offline PWA → existing GitHub/Cloudflare distribution.

Implement only the layer a validated learning experience actually requires. The learner should be able to continue studying while later features are developed. Versioned project artifacts should support evolving code, data, tests, drafts, recovery and provenance; do not overwrite learner work with a reference solution. Preserve prior requirements for privacy, cross-device encrypted saved-version sync when supported, no closed-app sync promises and no private learner data in public Git.

## 10. Fresh prototype sequence and acceptance

1. How a machine represents numbers.
2. How a machine performs arithmetic.
3. How instructions execute.
4. How Python variables and memory work.
5. How functions and the call stack work.
6. Control flow, loops and collections.
7. Assemble the connected M1 experience, including the real checkout project and remaining foundational topics.
8. Extend to M2–M5 using the demonstrated teaching mechanisms, introducing new visual families with focused educational review.

### Current position (2026-12-21)

- Approved direction: visual learning philosophy, Lab 01's revised teaching approach, continuous story, Data Engineer / AI Engineer career targets, deep learning, agentic AI, system design from M3 and retention strategy.
- Lab 01: standalone HTML prototype positively reviewed, including charge → binary → software interpretation; prior revisions preserved. No claim of complete physical mobile, storage, retention or production acceptance. The exact HTML is now archived in Git; a fresh hosted deployment remains pending. See [current checkpoint](visual-lab/CHECKPOINT.md) for actual evolving state.
- Next at the v2.1 baseline: use the archived Lab 01 artifact as a reference implementation and build Lab 02 (arithmetic and logic gates), connecting remembered apple quantities to how the checkout calculates a total price. Teach the intervening mathematical and physical mechanisms; introduce addition, gates, half/full adders and carries before jumping to more advanced operations.
- Future: actual Python visual execution, project continuity, assessment, offline and encrypted persistence must be verified when integrated, not assumed from the standalone prototype or old classroom.

Reuse an accepted visual family without repeatedly asking the learner to approve minor engineering decisions. New instructional mechanisms (e.g. call-stack growth/unwinding, recursion, graph traversal, backpropagation, attention, system load and failure) merit focused validation of comprehension, not merely screenshot geometry or passing tests. Keep brief versioned decisions and evidence; avoid returning to a burdensome checkpoint process. No dependence on a separate development agent is required by this blueprint.

Begin with one exceptional interactive prototype, not a full course, dashboard, authentication flow, or another large engineering program. Teach directly in parallel; never make study contingent on completing the software.

Research relevant mechanism → design the learning interaction → build one standalone prototype → personally experience and assess comprehension → refine → extract reusable mechanisms only after approval. Verify actual changed inputs and causal visuals, real execution vs simulations, accessibility, phone usability, retention and independent transfer. Teach concepts before exposing technical metadata. Automated tests demonstrate functionality, not educational acceptance. Do not expand to hundreds of lessons until the teaching standard is demonstrated.

Preserve existing research, curriculum depth and milestones, diagnostic (privately), and earlier repository history. Selectively reuse validated components where appropriate; no automatic inheritance of the previous interface. Treat this document as the approved educational direction for a fresh design. Any later modification must be explicit and version controlled; do not silently replace its principles or career targets. This is documentation only; it does not certify implementation, external licensing, resource use, mastery or production readiness.


## 11. Approved 15-round cumulative release strategy (v2.1)

Five months, three development releases per month, fifteen total planned release rounds. Rounds are cohesive usable increments of the existing curriculum, **not** individual lessons, a substitute for detailed topic coverage, mastery claims, or fixed equal-duration deadlines. Grouping topics here does not delete any requirements in Sections 1–10. Preserve the existing detailed curriculum and prerequisite progression, with parallel practice and retention. Begin studying as soon as R01 is usable, not after all fifteen rounds.

| Round | Month | Development scope |
|---|---|---|
| R01 | M1 — Foundations | Number representation and encoding, binary arithmetic, logic gates, half/full adders, CPU/registers/instructions and memory; extend the positively reviewed Lab 01 into the connected foundations of the checkout story. |
| R02 | M1 | Genuine Python execution, interpreter intuition, variables, objects/references, types/operators, conditions, loops, collections, functions, scope and call stack. |
| R03 | M1 | OOP, exceptions, modules, iterators/generators, practical internals, debugging/testing, Git/Linux, files, SQL fundamentals and the complete validated checkout/transaction project. |
| R04 | M2 — DSA and data engineering | Complexity and operation counting, arrays, strings, hashing, searching and sorting. |
| R05 | M2 | Stacks, queues, linked lists, recursion, trees, heaps, graphs, vectors, matrices, probability and statistics foundations. |
| R06 | M2 | SQL, joins/windows, data models, schemas, ETL/ELT, formats, incremental/idempotent processing, statistics/data quality, inventory and logistics project. |
| R07 | M3 — Advanced algorithms, ML and system design | Advanced problem-solving patterns (see detailed M3 curriculum), calculus, optimization, mathematical reasoning. |
| R08 | M3 | Dedicated system design, APIs, client-server/network basics, caches, queues, databases and query plans, transactions, orchestration, warehouse/lake architecture, dimensional modeling, scalability and reliability. |
| R09 | M3 | Classical ML, evaluation, neural-network foundations, scalar autodiff and tensor operations, backpropagation, demand-forecasting project. |
| R10 | M4 — Deep learning and AI | PyTorch, tensors, deep learning, optimization, CNNs after prerequisites and sequence models. |
| R11 | M4 | Transformers, tokenization, embeddings, positional information, attention, LLM inference, vector retrieval, BM25, reranking, RAG and grounding. |
| R12 | M4 | Agentic AI, structured outputs, tool calling, MCP, state, permissions, failure/recovery, orchestration, evaluation and intelligent assistant. |
| R13 | M5 — Production and interviews | Distributed systems, Spark/local equivalent, Kafka/local equivalent, streaming, advanced system design, partitioning and consistency. |
| R14 | M5 | MLOps, LLMOps, Docker/Podman, CI/CD, monitoring, security, reliability, reproducibility, drift and inference trade-offs. |
| R15 | M5 | Integrated portfolio project, cumulative independent assessments and role-aligned interview preparation. |

### Release lifecycle

Develop one round → verify technical behavior and educational evidence → deploy isolated cumulative online preview → personal desktop/mobile review and experimentation → address meaningful feedback → explicitly accept and version the release → proceed to the next round.

- Work in an isolated development branch. Maintain accepted prior content and exact source/build snapshots; do not overwrite the historical classroom. Reuse existing free-tier Cloudflare Pages only with verified configuration, quotas, and authorization. Do not promote a preview to production without explicit approval.
- Test changed interactions, accuracy, accessibility, actual code/SQL execution where relevant, responsiveness, offline/recovery when in scope, regression of earlier lessons, and learner-owned artifact preservation. Run the relevant physical-device checks; record what was and was not tested. Automated success and generated screenshots are not educational acceptance.
- Review visual intuition, educational depth, meaningful input manipulation, mistake-specific foundational explanations, continuous story and project continuity, independent reconstruction and retention mechanisms. Measure actual delayed mastery separately during study; do not withhold a usable lesson solely until a future retention date.
- Give the learner a direct verified preview link and a concise review guide; document feedback and fix blocking issues. No next development round until explicit acceptance of this one. Avoid unnecessary requests for approval on minor implementation choices within the agreed design.
- Record the exact deployed commit/artifact, preview URL and deployment ID, acceptance date, outstanding gaps and rollback pointer. Keep the prior accepted release recoverable. Maintain compatible/migratable learner storage and preserve versions; never discard progress or silently introduce incompatible updates.
- Each round includes appropriate theory and mathematical intuition, interactive mechanisms, practice, independent challenges and retention. All earlier detailed requirements, zero additional cost, privacy, genuine execution versus conceptual modeling, mobile and offline constraints continue unchanged.

### Numbered development prompts

Use **Prompt N**, **Development N**, or **Round N** (N = 1–15) to execute the corresponding saved brief in [visual-lab/prompts/README.md](visual-lab/prompts/README.md). Every brief incorporates the [shared development contract](visual-lab/prompts/00-DEVELOPMENT-RULES.md), current checkpoint, feedback and relevant sections of this blueprint. The prompts operationalize the already approved scope; they do not supersede it or imply a round is accepted. Inspect the exact previous cumulative implementation, retrieve only relevant material, verify prerequisites and actual deployment evidence, and continue from the next permitted round. See [HANDOVER.md](visual-lab/HANDOVER.md) for switching assistants or reproducing independently.

### SQL visual laboratory — approved refinement VFB-015

SQL receives the same first-principles educational depth as Python. Keep one continuous checkout/inventory/multi-store story. R03 must execute actual editable SQL in the browser without dependence on the Python sqlite3 wheel or a local server. Prefer [sql.js](https://github.com/sql-js/sql.js) with exact pinned, licensed, self-hosted assets and a bounded worker; evaluate official SQLite WASM as a fallback. No external paid execution, mandatory CDN, invented results or silent substitution with a conceptual model. A browser database is normally in-memory; explicitly teach durable export/import and verify any IndexedDB persistence separately. Preserve existing native SQLite project and prior lessons. Use actual receipts/lines from the agreed schema. Native and browser engines must agree on fixture results.

R03: SQL purpose, tables/rows/columns, types, keys/constraints, SELECT/FROM/WHERE, ORDER BY/LIMIT, INSERT/UPDATE, aggregates, parameter binding and actual atomic transaction/rollback. Introduce written versus logical query processing order now. Show each intermediate row set as an explicitly labeled logical teaching model and run equivalent real SQL stages/final query against the same fixture; distinguish these from a physical execution plan. 
R06: deepen joins and cardinality, NULL, aggregation and HAVING, DISTINCT, logical processing order including window evaluation, subqueries (scalar, derived-table, correlated, EXISTS/NOT EXISTS), nonrecursive CTEs and equivalent nested-query vs CTE comparisons, windows (PARTITION BY, ORDER BY, ROW_NUMBER, RANK/DENSE_RANK, LAG/LEAD, running totals, ROWS versus RANGE and ties), set operations. Show actual result tables, counterexamples and unfamiliar analytical exercises. Compare CTE readability, reuse and materialization/inlining without asserting an automatic performance advantage. Evaluate DuckDB WASM for analytics/Parquet, not as a replacement for all SQLite learning.
R08: recursive CTEs with termination, indexes, EXPLAIN and actual measured local query plans, optimizer decisions, transactions/isolation, relational versus analytical trade-offs, PostgreSQL where feasible. Logical SQL evaluation is not the optimizer's guaranteed physical sequence. Compare plans rather than invent timings.

This refinement is part of the existing 15 rounds, not a new release count or a waiver of R03 acceptance. Retain offline, privacy, zero-cost, visual pacing, error-specific explanations, progressive depth and test evidence requirements.

### Canonical continuity files

| File | Purpose and update trigger |
|---|---|
| [Master Blueprint](VISUAL_LEARNING_LAB_REFERENCE.md) | This governing approved design; change only for explicit approved decisions, retaining Git history. |
| [Current checkpoint](visual-lab/CHECKPOINT.md) | Source, scope, deployment and review state, exact evidence, reproduction and rollback, blockers and next action. Update at meaningful progress, deployment, review and acceptance. |
| [Feedback log](visual-lab/FEEDBACK.md) | Stable feedback IDs, observations, approved refinements, source/evidence, status and remaining issues. Update on feedback and fixes. |
| [Portable AI handover](visual-lab/HANDOVER.md) | Copyable prompt, required reading order, resume/reproduce/mentor modes and operational constraints. Keep current when paths or governing workflow change. |
| [Lab 01 reference](visual-lab/labs/lab-01.html) | Exact reviewed standalone HTML baseline, preserved in Git. Later accepted releases are identified by the checkpoint. |
| [Research registry](research/INDEX.md) | Historical research and source/license evidence. Use relevant mechanisms rather than reinventing or blindly importing libraries. |
| [Development prompt index](visual-lab/prompts/README.md) and [shared rules](visual-lab/prompts/00-DEVELOPMENT-RULES.md) | Fifteen stage-specific briefs and shared operational checks; update only to reflect approved scope and workflow. |

These files make the project independent of any chat's context window or a particular AI. A new assistant must read them and inspect actual source, then resume from the verified checkpoint or independently reproduce it using its own authorized environment. Public source does not include private learner data or account access. Historical documents remain available but cannot override the approved fresh blueprint. No claim of deployment or acceptance without exact evidence.

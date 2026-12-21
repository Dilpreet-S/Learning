# R04 · M2 · Complexity and core DSA

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R03 checkout, transactions/schema and actual Python tests. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The store has thousands of SKUs; a correct checkout can still be slow when finding products and processing records.

## Required learning mechanisms
- Teach operation counting, input size, time/space complexity, best/average/worst cases, asymptotic growth (constant, logarithmic, linear, n log n, quadratic and exponential intuition), amortized cost introduction and why wall-clock measurements are different from theoretical operations. Derive doubling/halving and plot growth with manipulable n.
- Arrays, Python lists and conceptual contiguous storage vs Python object references, strings/encoding, indexing/slicing cost, insertion/deletion/resizing, hash tables/dicts/sets, hashes, collisions, equality, load factor and resizing. Visualize indices, movement, buckets and probes/chains as explicitly chosen models, not undocumented CPython internals.
- Linear and binary search with sorted-input prerequisites and invariants; elementary sorting (selection, insertion, bubble where educational), merge sort, quicksort and comparison of stability, in-place behavior, trade-offs and complexity. Teach the underlying algorithms before relying on built-ins.

## Targeted resources and stack
[VisuAlgo](https://visualgo.net/en), [OpenDSA](https://github.com/OpenDSA/OpenDSA), [Algorithm Visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer), [CS Visual Tool](https://csvistool.com/), [Futurecoder](https://github.com/alexmojaki/futurecoder) and prior visual/trace research. Use SVG/Canvas and genuine Python for algorithm implementations; JSXGraph only for useful editable growth graphs.

## Cumulative deliverables
Extend the checkout product lookup and ordering into an inventory catalog with baseline and optimized algorithms; compare instrumented operation counts on synthetic sizes. Keep original checkout compatibility. Interactive array movement, hash collisions, binary search and sorting with editable arrays, step/rewind and synchronized implementation. Independent challenges include unfamiliar search/sort/hash contexts.

## Round-specific evidence and handoff
Test empty, singleton, duplicate, sorted/reverse, absent values, collision-heavy inputs, invalid preconditions and stable-sort examples; compare real results with trusted built-ins and check operation counters/invariants. Distinguish theoretical complexity from empirical timings. R05 receives catalog interfaces, synthetic SKU fixtures and instrumentation.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.

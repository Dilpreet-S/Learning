# R05 · M2 · Data structures and mathematical foundations

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R04 optimized catalog and instrumented DSA examples. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
Multiple checkout lines, warehouse jobs and deliveries require order, priorities, relationships and reasoning about uncertain demand.

## Required learning mechanisms
- Teach stacks and queues/deques through undo and customer/dispatch queues; linked-list nodes, references, insertion/deletion/traversal, trade-offs; recursion with base case, actual frames and unwinding, iterative alternatives and resource limits. Introduce trees (binary/BST, traversals, balanced-tree intuition), heaps/priority queues, tries where relevant, graphs (directed/undirected, weighted/unweighted, adjacency representations), BFS/DFS, visited state, connectivity and union-find introduction; bridge shortest paths to R07.
- Visualize topology and data movement, actual running Python and invariants; show queue order, push/pop, aliasing, tree traversal, heap swaps and graph frontier, not only final states.
- Math foundations: vectors as quantities/directions/features, matrices as tables and transformations, dimensions, dot products and matrix multiplication derived visually; descriptive statistics (mean, median, variance/std, distributions), sample space, conditional probability, independence and Bayes intuition. Connect to inventory/delivery/demand using adjustable data and geometry rather than formulas alone.

## Targeted resources and stack
[OpenDSA](https://github.com/OpenDSA/OpenDSA), [VisuAlgo](https://visualgo.net/en), [CS Visual Tool](https://csvistool.com/), [3Blue1Brown](https://www.3blue1brown.com/), [Khan Academy](https://www.khanacademy.org/), [JSXGraph](https://github.com/jsxgraph/jsxgraph), [Cytoscape.js](https://github.com/cytoscape/cytoscape.js). Use editable graph engine only where topology requires it; native SVG and Pyodide for actual algorithms. NumPy as an optional local numeric comparison after manual derivation.

## Cumulative deliverables
Add inventory reservation and dispatch queues, priority handling and editable delivery graph to the continuing project. Carry forward actual catalog/receipt records. Implement stack/queue/tree/heap/graph operations in real Python with tests; create vector/matrix and probability experiments from synthetic sales. Practice recursion, traversal and math transfer in unfamiliar contexts.

## Round-specific evidence and handoff
Verify LIFO/FIFO, empty structures, duplicates, pointer/reference invariants, recursive base/return behavior, BST/heap invariants, cycle/disconnected traversal, dimension mismatch, hand-calculated vector/matrix results, small exact probability/statistics fixtures. Preserve checkout/inventory correctness and explain route model limits. R06 receives validated transaction, stock and dispatch records plus statistical definitions.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.

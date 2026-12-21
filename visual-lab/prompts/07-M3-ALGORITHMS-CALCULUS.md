# R07 · M3 · Advanced algorithms and calculus

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R06 dataset/pipeline and earlier DSA/math prerequisites. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
The company must optimize routes, inventory and resource allocation; brute-force solutions and static summaries do not scale or predict well.

## Required learning mechanisms
- Derive problem patterns and invariants: two pointers, sliding window, prefix sums, monotonic stack/queue, interval operations, greedy with counterexamples, binary search on feasible answer, divide and conquer, backtracking and dynamic programming (state, recurrence, base cases, memoization/tabulation). Graph connectivity/union-find, topological sort, shortest paths (BFS vs Dijkstra and negative-edge limitations), and bit operations. Show operation/space trade-offs, failure cases and actual code, not lists of memorized patterns.
- Build calculus intuition: rates of change, limits/finite differences, tangent and derivative from slope, partial derivatives, chain rule, gradients, loss surfaces and optimization/gradient descent; derive by changing inputs and compare symbolic/analytic and numerical results. Review vectors, dot product, probability/statistics from M2 when needed. Connect to demand forecasting error and later neural backpropagation.
- Teach pattern recognition without revealing the solution in unfamiliar problems; include independent route/interval/capacity tasks and mathematical reconstruction. Show how the prior warehouse and dispatch data motivate constraints and objectives.

## Targeted resources and stack
[OpenDSA](https://github.com/OpenDSA/OpenDSA), [VisuAlgo](https://visualgo.net/en), [Algorithm Visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer), [3Blue1Brown](https://www.3blue1brown.com/), [Khan Academy](https://www.khanacademy.org/), [JSXGraph](https://github.com/jsxgraph/jsxgraph), [Manim Community](https://github.com/ManimCommunity/manim). Use real Python for algorithms, native SVG/Canvas, editable plots and optionally cached original mathematical animations.

## Cumulative deliverables
Extend the dispatch system with tested optimization algorithms and a simple differentiable loss/optimization experiment using prior synthetic sales data. Show recursion/state transitions, queue/frontier changes, DP table dependencies and gradient descent paths. Preserve R06 contracts and learner workspace; provide complexity reasoning and unfamiliar challenges.

## Round-specific evidence and handoff
Compare algorithms against brute-force oracles on small cases; verify edge/invariant conditions, greedy counterexamples, disconnected/cyclic graphs and invalid shortest-path assumptions. Check derivatives/gradients against analytic and finite-difference fixtures with explicit tolerances; vary learning rate to demonstrate convergence/failure. R08 receives optimization services and data contracts; R09 receives loss and gradient foundations.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.

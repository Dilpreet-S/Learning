# CP-011 — M2 development begins with observable sorting stability

2026-12-20. Development branch: cp011-m2-stability, based on the frozen CP-010F source commit. M1 production release is independent of this branch.

## M1 release baseline
The exact candidate from [CP-010F run 50683159329](https://github.com/Dilpreet-S/Learning/actions/runs/50683159329) was manually deployed to the existing Pages project. Canonical deployment 5dd4e1d9-d3f6-4f00-8a85-2989a3212141, production stage successful. ZIP SHA-256 feef05c532e36f868f9204dd3d68a5fed0e9079024220b13387fe1b23bb907e6; all manifest assets verified before upload. The existing sync function was preserved from blob 5c331aac64dd4a74ee576f66e74ceecad33da1b2 with unchanged production D1 binding. Observed canonical browser opening and reloading, runtime preparation and actual CPython 3.13.18 returning 42, offline-cache installed, and anonymous sync endpoint rejecting access. Prior automated offline/upgrade checks passed; physical Android airplane-mode validation is explicitly deferred, not passed. No personal vault accessed. The exact release is frozen; M2 changes do not alter it.

## Finding and implementation
The former stable merge task accepted integer-only fixtures: two equal integers cannot reveal reordering. Comparing entire tagged records or selecting the right item on ties can appear correct on those tests. Keep the existing concept/assessment IDs and the integer recursion-tree case. The experimental transfer task now sorts by priority while preserving ticket arrival order. Case B shows labeled records and the actual left/right remaining runs and emitted output. Predict before advancing a tie frame; rewind to compare. Custom examples accept up to four labeled records or eight integers; labels are bounded and unique. Generated Python compares only keys, matches the semantic trace, and supports genuine execution in the existing isolated runner. A sorted-prefix invariant and O(n log n) time / O(n) peak auxiliary-array-space reasoning are required; no automatic credit for running public fixtures.

Tests include the non-lexicographically ordered ties [[2,"Z"],[1,"A"],[2,"B"],[1,"Y"] and all-equal negative priorities, reject both wrong tie rules, and independently compare model output with CPython. Browser test checks visual tie frame, text equivalent, step/back and real test execution. These are formative fixtures, not unseen mastery or learner acceptance.

## Remaining M2 priorities
1. Growth/arrays: custom operation counts, logarithm derivation, time versus auxiliary/output space and amortized copies; arrays/strings boundary and overlap.
2. Hashing/linear structures: custom collisions, search/delete and growth, empty/underflow sequences; implement node-based linked list and custom cycle topology.
3. Recursion/search/sort: explicit invariants, counterexamples, recursion depth and time/space; validate stability and worst-case quicksort across distinct inputs.
4. Trees/heaps/graphs: custom traversal and heap updates; choose start/end and graph structure; actual BFS route reconstruction, distinguish tree/heap invariants and union-find connectivity.
5. Math: editable coordinates and matrices with geometric derivations/dimensions/zero-vector cases; repeatable sampling distribution, conditional denominators, expectation/variance/independence and uncertainty.
6. Mixed independent practice: unlabeled problem selection, original code and reasoning saved privately before hints, timed optional interview drills, different-context delayed transfer with mentor grading, not fixed repeats.
7. Release: all 44 current M2 concepts audited against prerequisites, valid/invalid inputs and measured accessibility, real Python, retention, M1 regressions, offline/upgrade and physical-device review. No M2 production release until separately verified and authorized. M3 remains paused. No external package is adopted by this change.

Learning quality remains measured separately from engineering verification. No learner data, paid infrastructure, scope cuts or production M2 changes.

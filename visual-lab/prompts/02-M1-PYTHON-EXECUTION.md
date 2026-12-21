# R02 · M1 · Python execution

**Execute this development round.** Read [shared development rules](00-DEVELOPMENT-RULES.md), [checkpoint](../CHECKPOINT.md), [feedback](../FEEDBACK.md) and [blueprint](../../VISUAL_LEARNING_LAB_REFERENCE.md) §§1–6, relevant §§8–11. Apply all shared requirements; this brief adds round-specific scope.

## Prerequisite and continuity
Accepted R01 cumulative source, review evidence and checkout calculation artifact. Verify the exact source and explicit acceptance gate before proceeding.

## Story and objective
Our toy machine can calculate, but a checkout engineer needs an expressive language and reusable logic rather than hand-written machine instructions.

## Required learning mechanisms
- Connect source text → parsing/compilation to CPython bytecode at an optional depth → interpreter execution → OS/hardware abstraction; use real Python, not a JS mimic. Teach literals/types (int, float, bool, str, None), names bound to objects, rebinding, identity/equality, mutability, references and aliasing. Derive arithmetic/comparison/Boolean operators, precedence, short-circuiting, conversions, floating point limitations and integer cents.
- Teach input/output, strings, indexing/slicing, if/elif/else, for/while, range, break/continue, lists/tuples/dicts/sets, iteration, comprehensions and appropriate operations through checkout examples. Visualize item traversal, conditional decisions, running totals, skipped lines and output. Explain why data structure choices differ, without front-loading advanced complexity.
- Teach functions, parameters/arguments, return versus print, local/global/nonlocal scope and LEGB, defaults (including mutable-default failure), nested calls, stack-frame creation/unwinding and caller/callee sharing. Introduce simple recursion only after functions; deeper recursion is R05. Keep low-level trace metadata optional, show actual pre-line/post-run semantics honestly.

## Targeted resources and stack
[Futurecoder](https://github.com/alexmojaki/futurecoder), [Python Tutor](https://pythontutor.com/), [Live Py Tutor](https://github.com/livinNector/live-py-tutor), [Thonny](https://github.com/thonny/thonny), [Bret Victor](https://worrydream.com/LearnableProgramming/) and prior pinned Pyodide/trace evidence in the research index. Inspect the historical runtime and isolation/stop tests selectively; do not import its teaching UI. Use pinned Pyodide in an isolated worker with verified bounds, offline asset pack and actual trace adapter.

## Cumulative deliverables
Extend the same quantity/price artifact into editable Python checkout functions for multiple items, discounts and totals; actual run/output, synchronized stepping, changed inputs, stack/reference visuals and a learner-owned draft/version recovery path separate from reference code. Practice predicting, modifying, debugging and writing functions and loops from scratch.

## Round-specific evidence and handoff
Verify actual Python results for varied code, aliases, nested calls, mutable defaults, exceptions, short-circuiting, print vs return and rebinding; use real trace snapshots with honest granularity and explicit truncation. Test syntax/runtime errors, timeout/stop/restart, output limits, isolation from storage/network, offline after preparation and previous content regression. R03 receives the learner/reference checkout modules, tests, data contract and saved drafts.

Follow the shared deployment/acceptance gate: record exact source, tests, actual preview identity or blocker, feedback and rollback in the checkpoint; provide a short review walkthrough. Stop before the next round until explicit acceptance.

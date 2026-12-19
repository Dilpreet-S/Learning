# CP-009 — M1/M2 educational closure audit
2026-12-19 | Closure in progress. **M3 paused.** No scope cuts, paid resource changes or production deployment. Automated validation is distinct from educational acceptance.

## Evidence
Compared experimental source at 3905913d514cdc74d3398066244c7915039b31c9 with main AGENTS.md, CP-002 teaching audit, CP-004 atomic Python blueprint, CP-005 M1–M5 standard, LEARNING_PROGRAM.md, LEARNING_EXPERIENCE.md and DECISIONS.md. Inspected checkout/representation scene source, M1 scene catalog, M2 model/renderer, transfer UI and fixtures, checkpoint/review engine and actual CI logs. Source-level audit, not a personal review of every rendered frame or physical-device test. No private learning records accessed.

M1 baseline a1ab3bfc3e3c1fba35101eb9f36ef8cbf9ea4d9c passed 60 native, 40 M1 scripts and 57 legacy references, existing integrated visual/runtime/cold offline tests. M2 baseline native 62/63: variance mutated a const. Browser passed M1 and previous integrations, failed first M2 transfer because SPRINT_BUILD registered only FOUNDATION_UNITS, not all COURSE_UNITS; new M2 browser references and final legacy rerun not reached. Both source fixes authored in closure batch; verification pending.

## Topic-level crosswalk
| Group | Existing content | Confirmed remaining requirements / action |
|---|---|---|
| M1 01 computation | Human goal, receipt rule, quantity/price contract | Review arbitrary valid/invalid units, boundary cases and independent contract reasoning. |
| M1 02 execution | Statements, expressions, compile/dis, real Python | Editable actual-event replay added. Distinguish browser CPython/WASM from native CPU; review conceptual diagram. |
| M1 03 representation | Carry/bit controls, code points/UTF-8, signed, float/Decimal, escapes | Inspect signed weights and encoding/precision visualization with input changes and physical device. |
| M1 04 variables | Binding, assignment, alias, types, unpacking | Verify RHS-first spatial transitions; semantic identity is not physical memory. |
| M1 05 operators | Precedence, division, negative/zero divisor, ratios/format, mappings | Review derivation, units, stored vs displayed value and exponent/log bridge. |
| M1 06 Boolean | Comparisons, truth table, short circuit, truthiness/membership | Verify skipped operand and non-Boolean selected operand visibly. |
| M1 07 conditions | Branches, boundaries, nesting, guard and conditional expression | Verify actual branch trace and equivalent solutions. |
| M1 08 loops | Accumulators, range, nested iteration, enumerate, break/continue | Real replay added. Ensure sequence prerequisite before iteration; verify empty/termination cases. |
| M1 09 collections | Index/slice, list methods, comprehension, zip, dict/set, text | Editable collection inputs and truncation/mutation/hashability visual edge cases need review. |
| M1 10 references | Aliases, identity, shallow/deep copy, mutation | Real replay added; arbitrary nested object graph/alias inspector remains open. |
| M1 11 functions | Return/print, arguments/defaults, LEGB, closures, decorators, contracts | Editable actual replay added. Verify frame lifetime and binding. Recursion in M2 by original blueprint. |
| M1 12 exceptions | Types, traceback, handlers, assertions, tests | Actual replay captures exception/unwind events, not live suspension. Verify targeted remediation. |
| M1 13 modules | Imports, package/files, CSV/JSON, OOP, iterators/generators | Seven protocol/internals scenes added: repr/str, equality/hash, properties, MRO/super, context protocol, refcounts/GC, dis/measurement. Review behavior; P2 async/advanced typing/packaging remains original 5–12 month scope. |
| M2 14 growth | Counts, scan bounds, capacity doubling | Review auxiliary/output space, logarithm intuition and user-set inputs. |
| M2 15 arrays | Scan, shift, substring | General input controls, longest run and boundary/overlap transfer. |
| M2 16 hashing | Toy chains, resizing, frequencies | Distinguish CPython implementation; editable keys/capacities, lookup/deletion and collision bounds. |
| M2 17 stack/queue | FIFO/LIFO, deque, delimiters | Editable operation sequence and underflow cases. |
| M2 18 linked | Insert/delete, two-speed cycle | Actual node-class bridge, head/empty/cycle custom topology. |
| M2 19 search/sort | Binary boundary, bubble, insertion, merge | Added full recursive merge sort and three-way quicksort, editable arrays and recursion-tree states. Tagged equal-key stability and other custom input traces still need review. |
| M2 20 recursion | Stack/unwind, nested tree | Custom arguments/shape, base/failure/depth/iterative comparison. |
| M2 21 trees/heaps | Pre/inorder, BST, heap repair | Added trie/prefix/terminal and union-find by size/path compression with custom inputs. Postorder transfer exists; custom traversal and heap controls remain. |
| M2 22 graphs | BFS/DFS/frontier/components | Added predecessor/path reconstruction with editable edge subset and unreachable cases. General node set/start/end controls still open. |
| M2 23 linear algebra | Arrows, projection, basis, products | Direct coordinate/matrix manipulation, dimensions and zero-vector cases, derivation and geometry review. |
| M2 24 probability | Rates, conditional counts, variance, expectation, sampling | Fixed variance. Editable distributions, repeated sampling histogram, independence/zero denominator and derivations remain. |
| M2 25 mixed DSA | Complement and duplicate counts | Unlabeled novel problems, timed independent attempts and delayed transfer. |

## Acceptance gates
- C1 Correctness: verify new M2 5 mechanisms, new M1 7 scenes, existing regressions. Model frames and illustrative source highlights must match behavior; actual tracing clearly distinguished. CI pending.
- C2 Dynamic input and playback: custom input implemented for five new M2 mechanisms with explicit bounded sizes; other models still need meaningful variable inputs or justified discrete controls. Step/back/replay/seek/play/pause as appropriate; responsive geometry and readable labels. Not fully closed.
- C3 Execution: editable recorded real Python call/line/return/exception replay, 40-event and 4k script limits, local variables/depth, existing isolation/timeouts; not live paused debugger or complete arbitrary object graph inspector. Native/browser tests authored, not validated.
- C4 Concept retention: separate per-child formative recall across 40 M1 and 44 M2 transfer concepts, answer/mechanism/confidence/assistance, 1/3/7/16/35-day scheduling and shared six-card cap, private recorded events and mentor export. Initial evidence from explicit concept checks and depth checkpoints. Public fixture retrieval is NOT independent novel transfer; needs browser validation and device review.
- C5 Independent transfer: 40 M1 + 44 M2 script tasks plus 57 prior interview-style tasks. 44-question M2 depth-v2 preserves earlier 39-question bank. New different-context unseen tasks, delayed alternate cases, recorded original code/reasoning and mentor assessment remain open. No hidden-test claims.
- C6 Prerequisites: complete atomic DAG/gating, sequence-before-loops, arithmetic-before-state, function-before-wrapper and M2 prerequisite bridges. Legacy parent completion cannot imply child mastery.
- C7 Educational quality: core mission→why→derive→apply, meaningful visual causality, concise pacing, mobile/desktop personal review, accessible text alternatives, keyboard/touch/reduced-motion, labels and overflow. Source audit cannot pass this gate.
- C8 Release: full regression including existing offline/sync/history, physical Android, offline optional assets, security/license clearance and explicit deployment authorization. No new dependencies or paid services.

## Batch status
Authored fixes and expansions above, not yet validated. Full M1/M2 current-commit regression required. Preserve prior progress and evidence. M3 remains paused until known deficiencies addressed, representative personal review complete, and any remaining limits explicitly agreed rather than silently waived.

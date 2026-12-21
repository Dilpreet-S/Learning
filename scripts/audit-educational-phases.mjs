// Evidence admission, not a curriculum copy. Never convert passing public
// fixtures into learner acceptance or a claim of genuine independent mastery.
import {M1_PROJECT_THREAD} from "../src/learning-engine/m1-project-thread.mjs";
import {M2_SCENES} from "../src/learning-engine/m2-depth.mjs";
import {LATER_SCOPE} from "../curriculum/cp014-later-scope.mjs";
import {readFileSync} from "node:fs";
const map=JSON.parse(readFileSync(new URL("../curriculum/m1-closure-map.json",import.meta.url)));
const gaps=Object.fromEntries(`
computation-01.goal|Separate objective from arbitrary calculation; learner must choose an unfamiliar goal and explain wrong-rule counterexample.
computation-01.contract|Check invalid negative quantities and units before calculation, not just zero and normal cases.
execution-02.statement|Trace expression evaluation, syntax failure and runtime failure in the same changed script.
execution-02.machine|Tie source compile/bytecode to measured disassembly, do not impersonate CPU execution.
representation-03.number|Deepen sign/width/overflow vs unbounded Python int; verify binary carry and roundoff boundaries.
representation-03.text|Exercise multibyte Unicode, normalization and invalid decoding, not only ASCII product labels.
variables-04.bind|Check value/type/binding and rebinding actual events with novel identifiers.
operators-05.arithmetic|Exercise negative quotient/remainder and division-by-zero, precedence and units against chosen rule.
variables-04.state|Trace RHS before rebinding and mutable augmented assignment vs immutable integer update.
representation-03.precision|Compare Decimal from string vs float and chosen rounding boundary on changed amounts.
operators-05.format|Compare signed/zero formatted output with stored cents and type.
operators-05.math|Derive ceiling identity and ratio assumptions, test zero/exact multiple and nonintegral boundary.
boolean-06.compare|Test chained comparison, value vs identity and inclusive/exclusive boundary.
boolean-06.logic|Use actual short-circuit with an unsafe second operand and operand-return truthiness.
conditions-07.branch|Inspect skipped alternate/nested path and guard closure with changed conditions.
collections-09.sequence|Test empty/index out-of-range, negative position and nontrivial slice.
loops-08.for|Prove prefix-sum invariant and trace empty, index/value confusion and range bounds.
loops-08.while|Exercise termination/continue/break/nested path, show why incorrect update loops.
collections-09.list|Trace list edit aliasing, comprehension vs mutation and index/value removal.
collections-09.tuple|Show tuple immutable outer with nested mutable child and invalid unpack.
collections-09.map|Inspect missing key, unhashable key and set uniqueness versus item quantity; model vs CPython.
collections-09.text|Test malformed fields, whitespace, type conversion and Unicode input.
references-10.identity|Review actual rebinding and mutation graph across changed list/dict inputs.
references-10.copy|Exercise shared nested object, shallow/deep copy and cycles; do not imply physical addresses.
functions-11.call|Actual caller frame, argument/return binding, None vs print and early/multiple returns.
functions-11.bind|Include mutable default trap, keyword/positional mismatch and unpacking.
functions-11.scope|Trace closure bindings, LEGB shadowing, UnboundLocalError and independent calls.
functions-11.contract|Counterexamples to side effects, type hints versus enforcement and invalid values.
functions-11.higher|Trace closure late binding and stable key tie, not just ordering example.
functions-11.wrap|Compare wrapper return loss, metadata, nested composition and exception propagation.
exceptions-12.trace|Actually produce and classify multiple runtime/syntax/logic failures, not only good lookup.
exceptions-12.handle|Trace specific except/else/finally/raise under invalid input and cleanup.
exceptions-12.test|Run a deliberate mutation of threshold and confirm boundary regression detects it.
modules-13.import|Inspect namespaces/main guard, dependency and circular import consequence.
modules-13.files|Verify invalid structured input, missing file and encoding error in isolated runtime.
modules-13.oop|Verify constructor ownership, frozen scalar rows, separate copies and explicit alias counterexample.
modules-13.iter|Trace iter/next/yield/resumption and exhaustion using lazy, one-shot changed inputs.
modules-13.integration|Learner-owned version must survive stage handoff, validate error cases and M2 data contract.
modules-13.objectprotocol|Show repr/str/eq/hash agreement and read-only property versus rebinding; MRO/context protocols.
modules-13.internals|Measured disassembly and shallow vs total memory; conceptual GC versus observed weakref, no lifetime claim from retained references.
growth-14.growth|Actual changed n, count versus latency and finite-domain counterexample.
growth-14.bounds|Prove tight bounds under stated input assumptions; empty and missing match.
growth-14.amortized|Derive sum of geometric copies, potential or aggregate proof, not exact CPython allocation.
arrays-15.scan|Define earliest duplicate match, show actual missing/empty and search cost.
arrays-15.shift|Derive right-to-left invariant; invalid index and capacity/copy alternative.
arrays-15.substring|Derive worst-case comparison bound and empty pattern semantics; changed input.
hashing-16.bucket|Show collision vs equality and actual map not physical CPython layout; varied capacity.
hashing-16.rehash|Derive load factor and rehash amortization, duplicate keys versus entries.
hashing-16.frequency|Carry real M1 receipt schema, aggregate duplicate quantities; verify no partial reservation.
stack-17.stack|Empty pop policy, invariant and actual mutable state.
stack-17.queue|Carry accepted receipt, FIFO invariant, empty/rejected dispatch; deque vs list costs.
stack-17.brackets|Counterexample crossed nesting and empty closing; variable text.
linked-18.linked-insert|True object reference redirection and head/tail cases; not just dict links.
linked-18.linked-delete|Preserve reachability without inferring memory reclamation; missing predecessor.
linked-18.cycle|Explain identity meeting and termination; shorten/lengthen loop with actual call/step evidence.
search-sort-19.binary|Prove half-open lower-bound invariant, duplicates, empty and unsorted precondition.
search-sort-19.bubble|Derive sorted suffix and comparison bound, early exit/stable ties.
search-sort-19.insertion|Derive sorted prefix, shifts and stable duplicate behavior.
search-sort-19.merge|Trace remaining halves, stable tie and boundary exhaustion.
search-sort-19.merge-sort|Actual recursive stack, merge invariant and recurrence under different inputs.
search-sort-19.quick-sort|Pivot partition invariant, worst-case all equal/adversarial order, stack bounds.
recursion-20.recursion|Trace actual call stack base/progress/unwind and contrasting iterative implementation.
recursion-20.recursive-tree|Compare branching recursion call tree vs live stack, repeated subproblems and bounded depth.
trees-21.tree|Editable tree structure, traversal contract and actual stack/empty tree.
trees-21.bst|Derive ordered-search invariant; duplicate policy and skew/balance complexity.
trees-21.heap|Parent/child index and local invariant, arbitrary insertion data and complexity.
trees-21.heap-pop|Trace sift-down with tie policy and one/empty heap, not a sorted-array claim.
trees-21.trie|Prefix vs terminal word and changed insertion/deletion; bounded runtime graphs.
trees-21.union-find|Derive representative invariants and path compression, repeated/self union; amortized claim conditions.
graphs-22.bfs|Queue/layer invariant, arbitrary directed/disconnected topology, predecessor state.
graphs-22.dfs|Actual recursive stack and visited invariant, disconnected/cyclic topology.
graphs-22.components|Prove membership partition; directed graph distinction and editable topology.
graphs-22.path|Carry actual dispatch route; broken edge no path, derive unweighted shortest path.
vectors-23.vector|Geometric sum and component algebra, zero/negative and unit interpretation.
vectors-23.dot|Derive cosine/projection, zero-vector undefined angle and orthogonal counterexample.
vectors-23.matrix|Connect basis columns to map composition, singular and non-square boundary.
vectors-23.matrix-product|Derive inner dimension, row-column computation and noncommutativity.
probability-24.sample|Define sample space, unequal outcomes and assumptions; vary distribution.
probability-24.conditional|Derive normalization and zero denominator; distinguish independence from disjointness.
probability-24.variance|Derive squared deviations, population/sample distinction and changed distribution.
probability-24.expectation|Derive weighted expectation and linearity; asymmetric payoff and distribution.
probability-24.sampling|Derive standard error under independence; compare distribution shapes/seeds and limitations.
dsa-review-25.pair|Fresh unseen changed constraints select structure, not recognition of public pattern.
dsa-review-25.mixed|Timed unaided novel mixed problems and reasoned complexity trade-offs.
`.trim().split("\n").map(x=>x.split("|")));
const m1=M1_PROJECT_THREAD.map(x=>({id:x.id,scope:"M1",phase:["A","A","P","A","E","E","P","U","P"]}));
const m2=Object.entries(M2_SCENES).flatMap(([g,scenes])=>scenes.map(([k])=>({id:g+"."+k,scope:"M2",phase:["A","A","E","P","E","E","P","U","P"]})));
const planned=LATER_SCOPE.flatMap(g=>g.concepts.map(c=>({id:c.id,scope:"later",phase:Array(9).fill("P0")})));
if(m1.length!==40||m2.length!==44||planned.length!==217||Object.keys(gaps).length!==84||[...m1,...m2].some(x=>!gaps[x.id]))throw Error("Scope or audit gaps do not reconcile");
const deferred=map.concepts.filter(x=>x.scope!=="M1");
console.log("# CP-020 atom-level admission matrix\n\nEvidence snapshot, not educational acceptance. A = authored, P = partial evidence, E = verified engineering fixture/render only, U = unverified learner evidence, P0 = planned. Nine phases: Story / Discover / Visualize / Derive / Experiment / Execute / Apply / Independent / Retention. M1 derives from original visual locators and CP019 worked-output evidence; M2 uses CP015–018 actual 44 scene/replay evidence. Current CP020 project/ownership/stack/bridge checks are additional, not proof every phase is mature. Each row has a concrete next QA concern; no row has all nine accepted. All public exercise evidence is practice.\n\n| Atomic ID | S | D | V | Der | X | Run | Apply | Ind | Ret | Next unresolved educational evidence |\n|---|---|---|---|---|---|---|---|---|---|---|");
for(const x of [...m1,...m2])console.log("| "+[x.id,...x.phase,gaps[x.id]].join(" | ")+" |");
console.log("\n## Later milestones\n\nEvery ID below is in the existing CP014 prerequisite scope, planned for all nine phases (P0 ×9); no authored or validated educational phase is inferred. Build and test the existing per-group experiment and visualization contract. Deferred M1 map entries preserved separately: "+deferred.map(x=>x.id+" ("+x.scope+")").join(", ")+".\n");
for(const g of LATER_SCOPE)console.log("- **"+g.group+"**: "+g.concepts.map(x=>x.id).join(", "));
console.log("\nTotals: 40 M1 + 44 M2 + 217 later = 301 distinct active/planned atoms; deferred map entries are not removed or counted as authored M1. Independent mentor review and delayed real learner transfer remain distinct from source and automated evidence.");

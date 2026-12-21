# CP-021 — final M1 boundary and workspace readiness refinement

**Baseline:** CP020 1a32d6936cb6cb94cf02eaee57955eaa91b2e1e4; [run 50736329168](https://github.com/Dilpreet-S/Learning/actions/runs/50736329168) completed the M1 checks and uploaded [review-only artifact 17409899683](https://github.com/Dilpreet-S/Learning/actions/runs/50736329168/artifacts/17409899683). Archive SHA256 fdc0a039c63ce0d2f63f06fa8cd599076751f84750c8e7cec1abda8ff8f50fb9, 7,083,028 bytes; verified exact source, workflow, runtime source, 26 manifest assets (all sizes/hashes) and five runtime assets. Retained privately. That candidate is not the revised CP021 build and has not received physical/personal or mentor educational acceptance. M1 remains independent from later modules.

## Mentor's four findings mapped to existing requirements

| Finding | Existing IDs | Correction / verification |
|---|---|---|
| Unknown SKU/zero quantity, no partial rejection | R02.1, R03.4–6, R10, R11 | CP020 used stock.get(sku,0); for unknown SKU with quantity zero this passed the availability check and could decrement earlier valid lines before raising KeyError. CP021 checks actual membership and validates every aggregated SKU/quantity before constructing an updated dictionary or committing any stock change. Known zero quantity is valid and unchanged; unknown SKU is rejected even at zero. Native tests cover both line orders, unknown zero/positive, duplicate over-demand, invalid negative/bool/type quantity, valid zero and valid duplicates; real browser uses actual M1 receipt + invalid zero line at inventory, dispatch and route stages. Rejected stock remains A=10,B=3 and no dispatch/route. This is a plain-dict synthetic all-or-nothing calculation, not a database or concurrent transaction. |
| 4K workspace limit | R05, R07–09, R11 | Measured largest authored M1 source 1,822 chars and current linked M2 source up to 3,601 chars after the inventory fix. Raise saved code/local draft limit to 8,000 chars, with existing 12,000-character JSON note envelope and 1 MB sync/5 MB local vault limits unchanged. Real ordinary runner already accepts up to 16,000 chars; keep actual replay at 4,000 chars to preserve capture/output bounds. Larger script can run normally; selected excerpt ≤4,000 can be replayed as a separate editable copy and cannot replace the full project. Over-limit pasted source remains visible, previous persisted draft/history unchanged, prominent download before leaving. Browser verified a >6K saved version, real console 425, excerpt editing that cannot replace full source, and offline recovery after an oversized edit. 8,000 ASCII chars make ~8,159-byte note before event overhead; 100 such saved versions approach 816 KB, 301 such versions would exceed 1 MB sync. Future large projects need modular files/revision deltas and archive portability; do not silently delete historical snapshots or increase existing storage/billing. No new backend. |
| Remaining educational gaps | R02–04, R06, R11 | Added one original runnable boundary/debug case for every authored M1 atom, directly mapped to the [existing phase-admission matrix](CP-020_PHASE_ADMISSION.md). Preserve story, actual visual, derivation, worked source, independent-context practice and retention. Predict, run/edit, then explain observed output/failure. Actual error display keeps printed prefix and genuine user-script traceback excerpt, with complete raw traceback in disclosure; no invented frames or hidden diagnostic. Source and tests match all 40 IDs. These address concrete gaps, not a claim of complete educational acceptance. |
| Consolidated readiness | R05, R07–09, R11–12 | Exact M1-only release-review package from same frozen runtime/media; full M1 learner-entry, semantic/visual, boundary, workspace/offline and 5-width checks, manifest, evidence; M2 bridge independently tested. No new paid services, private learner records, or deployment. Fresh CP021 hosted validation and exact artifact verification required before review. |

## Admission addendum: actual worked boundary cases

Each entry below corresponds to the existing atomic ID; no requirements or IDs replaced. CP020 ledger stays historical. Experiment/execute evidence is engineering-only public practice; remaining theoretical/visual depth, independent mentor-reviewed unfamiliar tasks and delayed learner retention stay separately open. The CP021 baseline actual browser walk used every M1 Trace → Boundary lab entry point at 390 px on pinned Python. The source has an independently declared expected output/error. Focused final rendering was refined after actual inspection of noisy Pyodide internal traceback, retaining the full raw traceback separately.

| Atomic concept | Focused boundary / failure | Actual expected output/failure type |
|---|---|---|
| computation-01.goal | Wrong objective | 150.0 425 |
| computation-01.contract | Invalid quantity | 50 |
| execution-02.statement | Syntax before execution | Intentional SyntaxError |
| execution-02.machine | Runtime failure after execution | Intentional ZeroDivisionError; prior output 175 |
| representation-03.number | Same bits, two meanings | 128 -128 |
| representation-03.text | Characters versus encoded bytes | 1 2 00125 |
| representation-03.precision | Float versus exact decimal | 0.30000000000000004 / 0.3 |
| variables-04.bind | Rebinding versus old value | 125 130 |
| variables-04.state | State depends on ordering | 175 125 |
| operators-05.arithmetic | Packing with a negative value | Intentional ZeroDivisionError; prior output -1 3 |
| operators-05.format | Signed display trap | -1.95 / -0.05 |
| operators-05.math | Exact multiple and zero | 0 1 2 |
| boolean-06.compare | Inclusive boundary | True False |
| boolean-06.logic | Skipped unsafe operand | False / 7 |
| conditions-07.branch | Guard before discount | invalid |
| collections-09.sequence | Positions and the empty basket | Intentional IndexError; prior output 175 [130, 175] |
| loops-08.for | Empty accumulation and range | 0 / 0 / 2 |
| loops-08.while | Continue without losing progress | 305 3 |
| collections-09.list | New list versus mutation | [130, 175] [130, 130, 175] |
| collections-09.tuple | Nested mutability | Intentional TypeError; prior output ('A', [130, 175]) |
| collections-09.map | Missing SKU and quantity | Intentional KeyError; prior output None 1 |
| collections-09.text | Malformed scanner fields | Intentional ValueError |
| references-10.identity | Mutation versus rebinding | [130, 50] [] False |
| references-10.copy | Copy a cyclic structure | False True |
| functions-11.call | Print is not return | 425 / None 425 |
| functions-11.bind | Mutable default trap | ['A'] / ['A', 'B'] |
| functions-11.scope | Shadowing before binding | Intentional UnboundLocalError |
| functions-11.contract | Annotation is not enforcement | 6 33 |
| functions-11.higher | Late binding in closures | B B A B |
| functions-11.wrap | Wrapper drops the return | None |
| exceptions-12.trace | Follow the failing call | Intentional KeyError |
| exceptions-12.handle | Specific handler and cleanup | correct scan / close |
| exceptions-12.test | Mutation exposes a missing boundary | Intentional AssertionError |
| modules-13.import | Module versus script namespace | json __main__ |
| modules-13.files | Damaged receipt data | Intentional JSONDecodeError |
| modules-13.oop | Shared class attribute | [130] [130] True |
| modules-13.iter | One-shot exhaustion | Intentional StopIteration; prior output 130 [175] |
| modules-13.integration | Reject unknown scanner data | Intentional KeyError |
| modules-13.objectprotocol | Broken length protocol | Intentional ValueError |
| modules-13.internals | Shallow size is not total storage | True 100 |

## Consolidated M1 acceptance checklist — before any production promotion

### Engineering owner, exact review artifact
1. Successful exact-commit hosted M1 checks: full native suite; original 40 transfers, 80 worked projects, 40 new boundary cases, project versions/ownership/stack/capacity, actual isolated Python, visual/semantic evidence across 320/360/390/430/1280 widths, synthetic same-origin update and no-credit/privacy gates. Verify 26 manifest files, five runtime files and notices/source recipe, archive digest, source commit and build run; preserve the exact artifact. Warm immutable archive reuse should be proven from actual logs, not assumed. M2 may continue without blocking the M1 candidate if unrelated.
2. Independent technical and rendered review: inspect the actual story and source/visual relationship, changed states, causal counterexamples and learner-owned project flow. Record specific residual deficiencies in the nine-phase ledger; don't mark education complete because layout/fixture tests pass. Correct material M1 deficiencies rather than add indefinite cosmetic or infrastructure work.
3. Offer one synthetic isolated phone-review preview of the exact current M1 candidate, after applicable authorization. Do not send private study records, sync codes, or actual personal data to the review origin. Do not confuse the previous CP014/CP020 candidates with CP021. No production changes.

### Physical Android and personal experience (one consolidated learner review)
- Open current isolated preview in the intended Chrome/Brave browser. Confirm readable first lesson and course map at phone width; touch controls and step/rewind work, no clipping or horizontal page overflow; system reduced-motion setting respected. Install/open PWA if desired; the physical phone must actually run it, not emulation.
- Prepare Python with Wi-Fi, note the runtime preparation result; run real print(6*7) → 42, choose one boundary (e.g. negative floor result −1,3 then ZeroDivisionError), and step an actual call/reference replay. Confirm user-relevant failure and original trace accessible.
- Use synthetic project code only: save a version, edit or restore a previous version, stop/reopen the app. Ensure the old version remains and the newer draft is intact. Use a longer valid script and selected excerpt if desired; do not use real personal data.
- Turn off Wi-Fi and cellular (airplane mode), fully close and reopen the installed app; open an already cached M1 lesson, repeat Python execution and recover synthetic draft/version. No fresh download expected. Reconnect and confirm normal behavior. Test-only preview must not allow real sync/import.
- Learner confirms the experience makes concepts intuitive and progressive, or names the specific blocking lesson/interaction. Physical and educational acceptance belong to the exact candidate, not an earlier build.

### Independent mentor acceptance
- Review the 40 atom evidence rows, actual rendered source/visual/project examples, causal derivation and changed conditions. Check the continuous checkout story and how each step creates the next need; distinguish complete concept depth from public fixture pass. Review the admission matrix for remaining material M1 deficiencies.
- Assess unfamiliar transfer and reasoning separately; independent mastery and delayed retention are measured during actual learning, not prerequisites for opening the classroom. Return educational acceptance or concrete blocker(s), not merely an engineering checkpoint.

### Live release only after the gates above
Obtain applicable production authorization; preserve current encrypted state and the stable HTTPS origin. Verify exact runtime/security/licensing, same-origin synthetic migration/update and rollback, deploy the exact accepted M1 package only, verify canonical live version, open/run/update/offline, sync endpoint authentication and no loss of learner state. Keep M2 development separate. Actual learner records remain only with the learner; no fabricated physical or mentor acceptance.

No new billing, infrastructure or third-party service. No scope reduction. The unresolved independent/retention phases are not claims of failure or prerequisites to beginning study; resolve material learning-readiness blockers before the exact release and continue subsequent curriculum work.

## Local verification before hosted candidate
- Native suite 120/120. All 40 new actual Python boundary/failure paths executed from the rendered learner UI at 390 px, then final focused traceback projection retested across 15 targeted cases and final 17-case subset including prior printed output assertions. Actual screenshot shows negative floor quotient/remainder −1,3 followed by real ZeroDivisionError at user line 2; prior original raw trace still inspectable. All current original tests and sources retained.
- Final capacity test using 6,013-character source: version saved in private synthetic vault, genuine output 425, selected excerpt executes and editing excerpt cannot overwrite full script; 10,013-character paste is not truncated and prior draft not replaced, recovery download shown, offline reopen restored saved 6K script. Exact existing source limits remain for trace, runtime and event envelope.
- M2 actual learner UI: base and changed six cases, zero/unknown SKU at inventory, dispatch and route (three), plus edited insufficient-route case (ten total). Native permutations verify no partial stock update; actual unknown-zero includes valid original SKU lines then unknown zero, returns False, stock A10/B3, no dispatch, no route.
- Exact CP020 full hosted verification succeeded (see historical report), 204 scene/trace states × five widths, no clipping found; original artifact archived. CP021 is its bounded refinement, so require exact final hosted candidate rather than accept CP020 by substitution. Independent educational and phone acceptance are not yet asserted.

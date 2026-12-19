# CP-010 — Month 1 closure and release gates

**Decision:** finish the whole Month 1 slice together before a public update. Month 2 is not part of the release scope, even though its experimental regression must continue to pass. Do not claim the live preview already serves any of this work.

## Evidence now available

- [CP-004 prerequisite design](../curriculum/m1-closure-map.json) is represented as 43 concept records, of which 40 apply to M1, one starts in M2 (recursion) and two are later scope. Tests fail on unknown prerequisites, cycles, missing or duplicate scripts, or a mismatch between the 35 required M1 concepts and their authored checkpoint questions. The graph is a review map, not a new unlock rule or a claim that every adjacent mechanism has passed learner review.
- M1's capstone can preserve code, an explanation and confidence before feedback. It records whether in-app help or a visible-test run occurred before saving. It is a private journal note and enters only the existing learner-controlled mentor export and optional private sync. Edits do not overwrite saved events. Explore mode offers no snapshot control. The public task and its visible tests are formative; a mentor needs to set a different task to obtain novel transfer evidence.
- Earlier fixes: [CP-009A](CP-009A_REFERENCE_REPLAY.md) shows actual shared list references; [CP-009B](CP-009B_SEQUENCE_TO_LOOPS.md) teaches length and index bounds before loop iteration; [CP-009C](CP-009C_REPRESENTATION.md) shows signed weights and editable UTF-8. These checks are not proof of general object inspection or a full Python debugger.

## How to close what remains

| Gate | Current evidence / next action |
|---|---|
| 13 topic groups, 40 concepts | Use the map and authored practice coverage as starting evidence. A local reviewer should trace each required topic in the rendered classroom, checking mechanics, learner-facing prerequisites, edge cases and clarity. Count models, actual runtime and instruments separately. |
| Independent and delayed transfer | Mentor authors a different task, then a later variant. On the first attempt, score the input contract, correct result, boundary cases and mechanism separately from the learner's confidence; record any help and do not infer mastery from CI. Learner mastery is observed after study, not a software release label. |
| Candidate artifact | A bare `node scripts/build.mjs` intentionally omits the deeper M1 classroom modules. `--local-python` includes the later experimental modules and copies Pyodide assets; `--reuse-proof` adds optional SQLite and visual assets. Neither experimental output is a public M1-only candidate. An allowlisted M1 package must retain existing production history without publishing unapproved experimental execution or M2 material. |
| Redistribution and runtime | Complete the [distribution inventory and execution boundary review](../experiments/offline-python/SECURITY_LICENSE_REVIEW.md) for the exact assets that will ship; retain applicable rights and notices. No credential, account or deployment change is included in this checkpoint. |
| Device, installation and upgrade | Test the exact candidate on Android: install/reopen, usable interaction, cached offline path, and update from the current public version with a synthetic old profile. Separately confirm no sync/storage regressions and reproduce the release artifact. |
| Go live | Review the candidate and blocker list before any production action. Keep the current version live until gates are satisfied, retain a rollback target, and verify the actual production revision and smoke checks after an authorized release. |

## Representative mentor review
In a new scenario, have the learner parse and validate a set of measurement records and explain the unit, one rejection rule, and why their test identifies a faulty implementation. Keep the actual unseen fixtures out of the repo until after the attempt. Then revisit in a different context and check whether the learner retains the reasoning without prompts.

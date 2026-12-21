# CP-018 — actual Python replay audit and post-run state

**Requirements:** R03.2, R03.4, R03.5, R05, R07, R08, R11. Base CP017 d1d22aeee0fe1b31d021a89ceffd488e9b51ca38, exact hosted run 50729479726 passed; see CP017 audit for immutable evidence. No production, storage, runtime asset, private state, third-party or billing changes.

## Observed baseline: every M2 actual replay entry point

Used the genuine classroom at a loopback URL, 390×844 Chromium, synthetic Explore mode, exact frozen CP010F Python and existing CP013 visual bytes (both ZIP digests reverified). For every one of the 44 atomic M2 scenes, entered through the course map, selected Case A, pressed Replay actual Python events, prepared/ran real Python, checked the observable console against the existing semantic output, stepped/rewound and inspected active source. 44/44 matched output and could replay; 11 were explicitly prefix-only:

- Growth; merge-sort; quick-sort; tree; trie; union-find; BFS; DFS; components; shortest path; matrix-product.
- The other 33 reached an actual module return in the default fixture. This is measurement of the default fixture only, not proof for arbitrary inputs or educational acceptance.

At 390px the growth and path screenshots revealed that a learner could follow the prefix but never see the resulting module state; long source dominated the screen. A console result alone is not equivalent to a causal trace of completion. Do not silently infer an uncaptured sequence.

## Implementation

- Preserve the original first 40 actual events / 11,000-character trace budget, captured identity semantics, 3-second execution deadline, and fixed runtime. For truncated recordings only, capture a separate **actual post-run module state** after execution has stopped (including an exception when present). It is not made-up replay events; example growth shows final counts linear=4, pairs=16, halves=3. Module state is not inaccessible function locals; list/dict/tuple references remain bounded. The separate snapshot has a 2,400-character budget and discloses omitted material. No enlarged execution or memory caps.
- Add an explicit jump from prefix to final state, with distinct no-active-line wording and one return-to-captured-event button. Actual event source stays highlighted within a bounded scrollable source pane with keyboard focus; final-only view places locals and captured references first and source in an optional disclosure. Keep old step and rewind controls in captured prefix.
- Add a native test for long actual mutation, error state, limits and rejected false-final input; full 44-scene browser audit captures selected actual events, verifies output parity, source highlight, rewind, no overflow, final state jump/return with no fictional source line and actual growth locals. Native prior tests preserved.
- Validation does not fabricate omitted middle events. It does not capture all live stack frames, user-defined objects, deque or set contents as identity graphs. Future lessons must provide genuine educational views of those structures with correct boundaries/labels. Module result can sometimes exist only in console when source prints a function's return directly; final module state is not a substitute for a full recursive call tree.

## Remaining educational work

CP018 is a targeted execution-quality slice, not whole-course alignment. Next: atomic nine-phase admission for M1/M2, formal derivations and counterexamples, changed inputs where useful and carried runnable artifact progression; M3–M5 and advanced tracks remain planned. Retain accepted M1/M2 behavior, physical-device and personal/mentor acceptance separate, review exact current candidate before any authorized release. The CP014 phone preview is unchanged. Public fixture success is not unseen competence or longitudinal retention.

## Local validation evidence

- Baseline 44/44 output parity, 11 truncated. After implementation, full 108/108 Node tests passed; 44/44 genuine browser replays passed, including each of 11 final-state jumps and back to the prior event. Actual growth final count values verified.
- Personal inspection of rendered growth/path before, and growth/BFS after, showed the first implementation still placed long source above post-run state. Reduced post-run controls to Back, moved source after actual state in a disclosure, and bounded synchronized source pane. On the final exact UI source, targeted 23/23 scenes (all 11 truncated plus other scenes in affected chapters) passed again, as did CP017 M1 alias/mutation rewind, source edit invalidation, M2 changed hash, and focused native 6/6 trace tests. This is 390px emulation, not physical Android. Fresh full hosted regression still required.
- New test in existing checkpoint workflow; no Manim re-render or new runtime/dependency; source and fixture tests do not make independent learner mastery claims.

## Exact hosted status (00:12 ET, 2026-12-21)
[Run 50731935461](https://github.com/Dilpreet-S/Learning/actions/runs/50731935461), job 156547637598, exact source 7a4759b3142ab44af3c7e85180e08f5357dacafc completed success. Actual logs: 108/108 native, 40 M1 and 44 M2 complete reference scripts, 88 M2 endpoints plus custom examples, synthetic mentor/retention, CP017 replay, all 44 default M2 actual replays with 11 distinct final-state jumps/returns, extra 320/1280 geometry (not repeated Python refs). npm primary cache hit; exact CP010F assets/notices and CP014 media reused, no re-render. Artifact [17408104212](https://github.com/Dilpreet-S/Learning/actions/runs/50731935461/artifacts/17408104212), 32,251,430 bytes, SHA256 3e0a92c5663159ebc27b4b61d17aee59623cbcc799c9efcaeda3390837eaccf9, expires Jan 4, 2027 UTC. Engineering success only; production and CP014 phone preview unchanged.

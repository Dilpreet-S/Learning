# CP-003B local classroom pilot — slice 1
Experimental branch only; no public runtime distribution. Standard build remains runtime-free; opt-in --local-python writes dist-local-python, which must never be uploaded. Use a separate localhost port and synthetic data, not the live classroom or a sync recovery code.
```sh
npm install --no-save --ignore-scripts --prefix experiments/offline-python pyodide@0.29.3
node experiments/offline-python/prepare.mjs experiments/offline-python/node_modules/pyodide
node scripts/build.mjs --local-python
node scripts/serve-local-python.mjs
```
Open http://127.0.0.1:8766/. In Coding Challenges, open Clamp a value (ch13, requires functions-11; locked preview is trial/no credit). Prepare local Python, enter body, run visible tests. Existing self-reported result saving is unchanged and separate; no automatic scoring or mastery claims. Only this one challenge is integrated; existing early challenge prerequisite gaps, connected M1 lesson and reversible visualization/independent transfer are next. Standalone file remains core-only; local hosted PWA is needed for offline real execution. The bootstrap/frame functions are copied from the verified proof to keep that branch intact; consolidate after validation. Main WASM heap cap is not a process-wide quota. Full redistribution and security release review remains open. No production changes.

Slice 2: local-only functions-11 visual pilot replaces generic graph with caller/global and local call frame regions, changeable argument, return vs print, reversible snapshots and a bridge to ch13 Clamp a value (different problem). Existing IDs, drills, guided checker and credit rules retained. Trial link explicitly carries non-recording mode. This is a semantic model, not an interpreter trace; actual tests execute separately. Browser harness replaces CLI SystemExit with an assertion to avoid unhandled exit. Educational acceptance, independent evidence capture and physical review pending. No change to default release.

## CP-004 first learning slice
Local-only compact header and first two connected checkout stops, original prices in integer cents. Goal vs rule (total vs mean), expression evaluation vs display, five reversible trace frames and raw script lab without functions. Existing question IDs and legacy applied scoring preserved; transfer framing uses different-context bus fare with same numeric contract. Real runner is formative, not automatic credit. Later representation/variables, remaining concepts, full story and independent mastery evidence not rebuilt yet. Header overview retains objective. No public deployment. Validation pending.

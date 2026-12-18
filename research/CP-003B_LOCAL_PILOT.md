# CP-003B local classroom pilot — slice 1
Experimental branch only; no public runtime distribution. Standard build remains runtime-free; opt-in --local-python writes dist-local-python, which must never be uploaded. Use a separate localhost port and synthetic data, not the live classroom or a sync recovery code.
```sh
npm install --no-save --ignore-scripts --prefix experiments/offline-python pyodide@0.29.3
node experiments/offline-python/prepare.mjs experiments/offline-python/node_modules/pyodide
node scripts/build.mjs --local-python
node scripts/serve-local-python.mjs
```
Open http://127.0.0.1:8766/. In Coding Challenges, open Clamp a value (ch13, requires functions-11; locked preview is trial/no credit). Prepare local Python, enter body, run visible tests. Existing self-reported result saving is unchanged and separate; no automatic scoring or mastery claims. Only this one challenge is integrated; existing early challenge prerequisite gaps, connected M1 lesson and reversible visualization/independent transfer are next. Standalone file remains core-only; local hosted PWA is needed for offline real execution. The bootstrap/frame functions are copied from the verified proof to keep that branch intact; consolidate after validation. Main WASM heap cap is not a process-wide quota. Full redistribution and security release review remains open. No production changes.

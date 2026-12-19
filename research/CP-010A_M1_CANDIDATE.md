# CP-010A — whole-M1 local candidate

Run from a clean checkout with the same pinned core runtime prepared as CP-003A:

```sh
npm install --no-save --ignore-scripts --prefix experiments/offline-python pyodide@0.29.3
node experiments/offline-python/prepare.mjs experiments/offline-python/node_modules/pyodide
node scripts/build.mjs --m1-candidate
LEARNING_LOCAL_VARIANT=m1-candidate node scripts/serve-local-python.mjs
```

The build refuses a nonempty destination or the reuse-proof flag. Review output is **dist-m1-candidate** and never the public output directory. The landing, manifest, icons, worker and recovery files are retained. The candidate has five pinned Python runtime assets and no SQLite wheel, JSXGraph/Cytoscape extras or animation proof artifacts. It includes revised M1 lessons, depth practice and capstone. The baseline Months 2–5 roadmap and first-pass content remain, but no new M2 expanded experiments, transfer bank or expanded quiz is delivered. The existing private event format is unchanged; historical data is not deleted by excluding experimental M2 features.

For the local same-origin rehearsal, install Playwright as a development tool, use `node scripts/build.mjs` to create the baseline shell, and run `node tests/m1-candidate-browser.mjs`. This updates a synthetic pre-update classroom on the same test origin, activates the new service worker, then reopens offline and checks the original journal note and the candidate. The standard-build baseline is not evidence about an arbitrary previously deployed production revision. A fresh Android preview origin cannot read production IndexedDB. Use it only to check touch, first install, prepared offline Python and re-open. Never ask the learner to export or share actual progress for the upgrade rehearsal.

The candidate is local only. The exact five assets still need full attribution/redistribution and runtime acceptance; the old production-site baseline and physical Android need independent release review. Do not mistake a prepared candidate, browser regression or an installed PWA for deployment authorization or M1 educational acceptance.

## Local verification
- Passed the 77 engine tests and the complete M1 classroom browser suite against the candidate, including prepared Python cold offline and capstone review.
- Passed the same-origin synthetic rehearsal when using the classroom's actual Apply Update control: verified offline navigation came from the candidate service worker and the pre-update note remained accessible.
- Refused an already-populated destination and the combined candidate/reuse flag. No artifact was uploaded or made public.

# CP-003A security and redistribution review — 2026-12-18

## Scope and release boundary
Local single-learner core-Python experiment only. No production deployment, no public arbitrary-code service, no secrets or private learner state passed to runtime. The experimental heap limit is 128 MiB for the main WASM linear memory, not a browser/worker quota. Browser JavaScript bridge remains reachable; separate JS allocations, nested workers, message floods, output conversion, browser vulnerabilities and resource exhaustion remain possible. Test feedback is formative, not an adversarially trustworthy grade. An origin compromise can replace the entire shell; pins do not authenticate a compromised origin. No claim of complete sandbox security.

## Evidence
- 50379225599: capped real Python, excessive allocation rejected, fresh-worker recovery, errors, timeout, CSP XHR probe, output cap and offline execution.
- 50379896329: actual historical shell upgrade, interrupted preparation, fail-closed offline and synthetic private state/cache preservation.
- 50379896393: 41/41 classroom unit tests.
- Physical Android Brave: operator-reported normal, offline and reset/reprepare/offline tests passed. No physical exhaustion test.
- New independent pins and coordinated cache tamper regression: pending CI.

## Source and license inventory (screening, not legal clearance)
| Component | Pinned source / license evidence | Status |
|---|---|---|
| Pyodide 0.29.3 | https://github.com/pyodide/pyodide/tree/0.29.3 ; https://github.com/pyodide/pyodide/blob/0.29.3/LICENSE | MPL-2.0; source and license link; preserve notices and make corresponding covered source available with redistributed executables |
| CPython 3.13.2 | https://github.com/python/cpython/blob/v3.13.2/LICENSE ; https://github.com/pyodide/pyodide/tree/0.29.3/cpython/patches | CPython license and bundled notices must be retained; patched sources identified |
| Emscripten 4.0.9 | https://github.com/emscripten-core/emscripten/blob/4.0.9/LICENSE ; https://github.com/pyodide/pyodide/blob/0.29.3/Makefile.envs | toolchain/runtime and third-party notices require inventory |
| Vendored stackframe | https://github.com/pyodide/pyodide/blob/0.29.3/src/js/vendor/stackframe/LICENSE | separate MIT-style notice |
| Emscripten ports, statically linked libraries, stdlib bundled components and JS dependencies | inspect exact distributed npm artifact and corresponding build inputs | OPEN; do not assume npm metadata is a full notice inventory |

The original upstream WASM digest is unchanged; the heap cap is supplied by our worker bootstrap, not by a modified upstream binary. The npm metadata declares MPL-2.0; dependency declarations include ws and @types/emscripten, which are not separately served as files by this proof. Actual inclusion in bundles must be checked, not inferred solely from dependency declarations. No optional package wheels distributed. Local downloads and tests do not constitute permission to redistribute runtime publicly. Before publishing, collect complete applicable notices and source availability, verify current vulnerability/advisory status and have an appropriate reviewer approve the release boundary. No legal opinion or assurance of compliance.

## Recommendation
Proceed with CP-003B local-only integration and synthetic lesson development after validating the new proof tests, in parallel with completing the distribution inventory. Keep release/public classroom runtime blocked until redistribution and security acceptance. Do not require the learner to repeat routine Android tests for documentation or test-only changes. No change to five-month curriculum or production.

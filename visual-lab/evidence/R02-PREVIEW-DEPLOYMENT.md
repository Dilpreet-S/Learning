# R02 isolated preview — 2026-12-21

Learner reported that the portable R02 file could not load. Exact cause not established; the embedded portable file is approximately 16 MiB. Provide the same lesson implementation through a small HTML entry point (186993 bytes) and separately loaded pinned runtime assets.

- Source commit: `3cfcbf579d31e1251e1d97374edbfe3a9f789198`, path `visual-lab/releases/r02/index.html`, blob `ffd9efe3baa9b88072364d51d8776d37b8fd9a23`, SHA-256 `4c791a8ef2ddd4d39c8ec8af3df8800e3c4ba7fc8e3909060ea3c6709bb26e90`.
- Existing Pages project learning-classroom-preview. Preview deployment ID `4a641652-3750-444d-99ea-250a8bb4d267`, API deployment stage success 2026-12-21T20:17:06.599206Z; environment preview and commit metadata match. Immutable URL https://4a641652.learning-classroom-preview.pages.dev/; alias https://visual-lab-r02.learning-classroom-preview.pages.dev/.
- Production remains `5dd4e1d9-d3f6-4f00-8a85-2989a3212141` on main, automatic previews disabled. R01 branch deployment unchanged. No new services or billing changes.
- Calculated Pages BLAKE3 keys from exact local asset bytes encoded as base64 plus extension; hash implementation verified against empty and abc known vectors and previously deployed R01 key. Cloudflare check-missing confirmed all seven pinned runtime/notices/source recipe assets already present. Only exact new index uploaded. Manifest:
```json
{"/index.html":"5bc87403d926059f689dbbc46149a6e2","/runtime-notices.txt":"f0cefd35c489463499b5f9cc9a0b3dc8","/runtime-source-recipe.zip":"c68e2130230d341b1328d1082f175a75","/runtime/pyodide-lock.json":"743221a1b1b795ee00665bc7082823d7","/runtime/pyodide.asm.js":"a7b4ac32c24a5fa74c42329eb48b3199","/runtime/pyodide.asm.wasm":"34009a4e04b1901cd6e81d91c2f4c456","/runtime/pyodide.js":"08e333a55783ce594e5769604034033c","/runtime/python_stdlib.zip":"23b65e7825164f011f4026b698b40896"}
```
- Actual file and intercepted HTTPS browser navigation in verification environment blocked by administrator. Prior portable page.set_content tests remain applicable to lesson/runtime behavior but are not proof that split-asset live preparation works. Live browser loading, Python preparation/run, physical mobile, storage/offline reload, full isolation checks and learner acceptance remain pending. First check: open preview, choose Python foundations, Prepare Python then Run Python. No R03 work.

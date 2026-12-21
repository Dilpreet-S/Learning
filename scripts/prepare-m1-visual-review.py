"""Prepare only the frozen CP-010F runtime and its exact provenance files."""
import hashlib
import json
import pathlib
import sys
import zipfile

root = pathlib.Path(__file__).resolve().parent.parent
archive = pathlib.Path(sys.argv[1])
if hashlib.sha256(archive.read_bytes()).hexdigest() != "feef05c532e36f868f9204dd3d68a5fed0e9079024220b13387fe1b23bb907e6":
    raise SystemExit("CP-010F archive integrity mismatch")
runtime = root / "experiments/offline-python/runtime"
provenance = root / "experiments/cp012-visuals/runtime-provenance"
runtime.mkdir(parents=True, exist_ok=True)
provenance.mkdir(parents=True, exist_ok=True)
names = ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]
with zipfile.ZipFile(archive) as z:
    manifest = json.loads(z.read("release-manifest.json"))
    for name, destination in [(f"runtime/{n}", runtime/n) for n in names] + [(n, provenance/n) for n in ["runtime-notices.txt","runtime-source-recipe.zip"]]:
        data = z.read(name)
        expected = manifest["files"][name]
        if len(data) != expected["bytes"] or hashlib.sha256(data).hexdigest() != expected["sha256"]:
            raise SystemExit(f"Mismatch: {name}")
        destination.write_bytes(data)
print("Verified CP-010F ZIP, exact 5 runtime assets, notices and source recipe")

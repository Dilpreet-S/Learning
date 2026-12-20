"""Local source-build proof only. Rebase exact 0.29.5 patches onto CPython 3.13.18."""
from pathlib import Path
import hashlib
import subprocess
import sys
import tarfile

UPSTREAM = "05804b32e55628ad2269655f3c5a097fb4a966ee"
ARCHIVE_SHA = "99dbc847fb6a3fb26358370fb4c591215864116ebb584f2b89ab0b74c51dfa2a"
root = Path(sys.argv[1]).resolve()
archive = Path(sys.argv[2]).resolve()
assert subprocess.check_output(["git", "-C", root, "rev-parse", "HEAD"], text=True).strip() == UPSTREAM
assert hashlib.sha256(archive.read_bytes()).hexdigest() == ARCHIVE_SHA
target = root / "cpython/build"
source = target / "Python-3.13.18"
assert not source.exists()
target.mkdir(parents=True, exist_ok=True)
with tarfile.open(archive) as tf:
    tf.extractall(target, filter="data")

def replace(path, old, new):
    text = path.read_text()
    assert text.count(old) == 1, f"Unexpected source for {path.name}"
    path.write_text(text.replace(old, new))

patches = sorted((root / "cpython/patches").glob("*.patch"))
assert len(patches) == 10
for patch in patches:
    n = patch.name[:4]
    print("Applying", patch.name, flush=True)
    if n == "0001":
        replace(source / "Modules/main.c", "static void\npymain_run_python(int *exitcode)", "void\npymain_run_python(int *exitcode)")
    elif n == "0004":
        # Preserve the CPython maintenance release's new IsADirectoryError handling.
        replace(source / "Lib/zoneinfo/_common.py",
                "    except (ImportError, FileNotFoundError, UnicodeEncodeError, IsADirectoryError):\n",
                "    except (ImportError, FileNotFoundError, UnicodeEncodeError, IsADirectoryError):\n"
                "        import sys\n"
                "        if \"tzdata\" not in sys.modules:\n"
                "            raise ZoneInfoNotFoundError(\n"
                "                f\"No time zone found with key {key}. \\n\"\n"
                "                \" On Pyodide you must do pyodide.loadPackage('tzdata')\"\n"
                "                \" package before you use zoneinfo.\")\n")
    elif n == "0006":
        anchor = "static int\nimport_all_from(PyThreadState *tstate, PyObject *locals, PyObject *v)"
        replace(source / "Python/intrinsics.c", anchor,
                "int __attribute__((weak))\nJsModule_GetAll(PyObject* self, PyObject** all) {\n    return 0;\n}\n\n" + anchor)
        replace(source / "Python/intrinsics.c",
                "    if (all == NULL) {\n        if (PyObject_GetOptionalAttr(v, &_Py_ID(__dict__), &dict) < 0)",
                "    if (all == NULL && JsModule_GetAll(v, &all) == -1) {\n        return -1; /* Unexpected error */\n    }\n"
                "    if (all == NULL) {\n        if (PyObject_GetOptionalAttr(v, &_Py_ID(__dict__), &dict) < 0)")
    else:
        subprocess.run(["patch", "--batch", "--forward", "--fuzz=0", "-p1", "-i", patch], cwd=source, check=True)
assert not list(source.rglob("*.rej"))
downloads = root / "cpython/downloads"
downloads.mkdir(exist_ok=True)
(downloads / archive.name).write_bytes(archive.read_bytes())
assert archive.name == "Python-3.13.18.tgz"
(source / ".patched").touch()
replace(root / "Makefile.envs", "export PYVERSION ?= 3.13.2", "export PYVERSION ?= 3.13.18")
replace(root / "Makefile.envs",
        "export PYTHON_ARCHIVE_SHA256=b8d79530e3b7c96a5cb2d40d431ddb512af4a563e863728d8713039aa50203f9",
        "export PYTHON_ARCHIVE_SHA256=" + ARCHIVE_SHA)
# Both link configurations must carry the same physical cap, independent of UI.
p = root / "Makefile.envs"
s = p.read_text()
assert s.count("MAXIMUM_MEMORY=4GB") == 2
p.write_text(s.replace("MAXIMUM_MEMORY=4GB", "MAXIMUM_MEMORY=134217728"))
print("Prepared exact, capped source proof; no release authorization.")

"""Manage only the exact Manim carry-render cache, independent of CI vendor."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

BASE = Path("experiments/cp012-visuals")
MEDIA = BASE / "rendered"
VIDEO = MEDIA / "binary-carry.mp4"
MANIFEST = MEDIA / "carry-manifest.json"
CONFIG = BASE / "manim.cfg"
SCENE = BASE / "binary_carry.py"
LOCK = Path(".github/locks/manim-py312-linux.txt")
THIS = Path(__file__)
LEGACY_MANIFEST = Path("scripts/record-m1-carry-render.py")
ARGS = ["-qm", "--disable_caching", "--config_file", str(CONFIG), "--media_dir", "/tmp/learning-m1-manim", "--output_file", "binary-carry.mp4", str(SCENE), "BinaryCarryReview"]
NATIVE = ("libcairo2", "libcairo2-dev", "libpango-1.0-0", "libpango1.0-dev", "ffmpeg", "pkg-config", "fonts-dejavu-core")


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def environment():
    # Candidate versions are refreshed by CI before this script runs. Render installs these exact versions.
    versions = {}
    for pkg in NATIVE:
        result = subprocess.check_output(["apt-cache", "policy", pkg], text=True)
        versions[pkg] = next(row.split(":", 1)[1].strip() for row in result.splitlines() if "Candidate:" in row)
        if versions[pkg] == "(none)":
            raise ValueError(f"No native package candidate: {pkg}")
    return {"image": os.environ["ImageVersion"], "python": sys.version, "native": versions}


def identity(env):
    inputs = {str(p): sha(p) for p in (CONFIG, SCENE, LOCK, THIS, LEGACY_MANIFEST)}
    contract = {"environment": env, "inputs": inputs, "args": ARGS}
    return hashlib.sha256(json.dumps(contract, sort_keys=True).encode()).hexdigest()


def verify(key):
    try:
        m = json.loads(MANIFEST.read_text())
        size = VIDEO.stat().st_size
        return (
            m.get("cache_key") == key and m.get("source_sha256") == sha(SCENE)
            and 0 < size < 5 * 1024 * 1024 and m.get("bytes") == size
            and m.get("sha256") == sha(VIDEO) and m.get("codec") == "h264"
            and m.get("width") == 1280 and m.get("height") == 720
            and 3 < m.get("duration", 0) < 30
        )
    except (OSError, TypeError, ValueError, AttributeError):
        return False


def main():
    command = sys.argv[1]
    if command == "verify":
        return 0 if verify(sys.argv[2]) else 1
    env = environment()
    key = identity(env)
    if command == "key":
        print(key)
        return 0
    if command != "render" or key != sys.argv[2]:
        raise ValueError("Unexpected command or render inputs changed")
    subprocess.run(["sudo", "apt-get", "install", "-y", *(f"{pkg}={v}" for pkg,v in env["native"].items())], check=True)
    subprocess.run([sys.executable, "-m", "pip", "install", "--require-hashes", "-r", str(LOCK)], check=True)
    subprocess.run(["manim", *ARGS], check=True)
    rendered, = Path("/tmp/learning-m1-manim").rglob("binary-carry.mp4")
    MEDIA.mkdir(parents=True, exist_ok=True)
    VIDEO.write_bytes(rendered.read_bytes())
    subprocess.run([sys.executable, str(LEGACY_MANIFEST)], check=True)
    meta = json.loads(MANIFEST.read_text())
    MANIFEST.write_text(json.dumps({**meta, "cache_key": key}, indent=2) + "\n")
    if not verify(key):
        raise ValueError("Rendered output failed verification")
    return 0


if __name__ == "__main__":
    sys.exit(main())

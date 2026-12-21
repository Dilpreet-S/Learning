"""Assert exact key sensitivity and reject missing, mismatched or tampered cache inputs."""
from importlib.util import spec_from_file_location, module_from_spec
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

spec = spec_from_file_location("cache", "scripts/cp013-manim-cache.py")
cache = module_from_spec(spec)
spec.loader.exec_module(cache)


class CacheTests(unittest.TestCase):
    def test_identity(self):
        env = {"manim": "locked", "python": "3.12", "native": {"pkg": "1"}}
        key = cache.identity(env)
        self.assertEqual(cache.identity(env), key)
        self.assertNotEqual(cache.identity({**env, "python": "3.13"}), key)
        with TemporaryDirectory() as d:
            changed = Path(d) / "lock"
            changed.write_text("new dependency version")
            with patch.object(cache, "LOCK", changed):
                self.assertNotEqual(cache.identity(env), key)
            with patch.object(cache, "SCENE", changed):
                self.assertNotEqual(cache.identity(env), key)
        with patch.object(cache, "ARGS", cache.ARGS + ["--disable_latex_cleanup"]):
            self.assertNotEqual(cache.identity(env), key)

    def test_manifest(self):
        with TemporaryDirectory() as d:
            video, manifest = Path(d) / "a.mp4", Path(d) / "manifest.json"
            video.write_bytes(b"valid cached bytes")
            meta = dict(cache_key="key", source_sha256=cache.sha(cache.SCENE), sha256=cache.sha(video),
                        bytes=video.stat().st_size, codec="h264", width=1280, height=720, duration=10)
            with patch.multiple(cache, VIDEO=video, MANIFEST=manifest):
                self.assertFalse(cache.verify("key"))
                manifest.write_text(json.dumps(meta))
                self.assertTrue(cache.verify("key"))
                self.assertFalse(cache.verify("wrong"))
                video.write_bytes(b"corrupted bytes!!!")
                self.assertFalse(cache.verify("key"))
                manifest.write_text("{")
                self.assertFalse(cache.verify("key"))


if __name__ == "__main__":
    unittest.main()

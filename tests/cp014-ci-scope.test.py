from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unittest
import os

spec = spec_from_file_location("scope", "scripts/cp013-ci-scope.py")
scope = module_from_spec(spec)
spec.loader.exec_module(scope)


class ScopeTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        cwd = Path.cwd()
        self.addCleanup(os.chdir, cwd)
        os.chdir(tmp.name)
        self.git("init", "-q")
        self.style = Path(scope.STYLES)
        self.style.parent.mkdir(parents=True)
        self.style.write_text("/* review note */\nbody{display:block}\n")
        self.base = self.commit("baseline")

    def git(self, *args):
        return subprocess.check_output(["git", "-c", "user.email=ci@example.test", "-c", "user.name=CI", *args], text=True).strip()

    def commit(self, subject):
        self.git("add", ".")
        self.git("commit", "--allow-empty", "-qm", subject)
        return self.git("rev-parse", "HEAD")

    def test_targeted_only_non_executable_css_diff(self):
        self.style.write_text("/* replaced review note */\nbody{display:block}\n")
        minor = self.commit("adjust style note")
        self.assertEqual(scope.classify("push", "", self.base, minor), "targeted")
        self.style.write_text("/* replaced review note */\nbody{display:none}\n")
        code = self.commit("adjust display")
        self.assertEqual(scope.classify("push", "", minor, code), "full")

    def test_docs_checkpoint_and_mixed_code(self):
        Path("README.md").write_text("new")
        docs = self.commit("docs")
        self.assertEqual(scope.classify("push", "", self.base, docs), "docs")
        Path("README.md").write_text("checkpoint")
        check = self.commit("CP-014 checkpoint")
        self.assertEqual(scope.classify("push", "", docs, check), "full")
        Path("runtime").write_text("changed")
        mixed = self.commit("minor")
        self.assertEqual(scope.classify("push", "", docs, mixed), "full")

    def test_isolated_mobile_ui_route(self):
        helper = Path("src/classroom/mobile-map-ui.mjs")
        helper.write_text("export const ui = 1")
        test = Path("tests/cp014-mobile-map-browser.mjs")
        test.parent.mkdir()
        test.write_text("assertions")
        create = self.commit("add ui")
        self.assertEqual(scope.classify("push", "", self.base, create), "full")
        helper.write_text("export const ui = 2")
        test.write_text("expanded assertions")
        update = self.commit("adjust helper")
        self.assertEqual(scope.classify("push", "", create, update), "targeted")
        Path("scripts").mkdir()
        Path("scripts/build.mjs").write_text("change")
        mixed = self.commit("adjust wiring")
        self.assertEqual(scope.classify("push", "", create, mixed), "full")
        helper.unlink()
        removed = self.commit("remove helper")
        self.assertEqual(scope.classify("push", "", mixed, removed), "full")

    def test_probe_rules_and_new_ref(self):
        probe = self.commit(scope.PROBE)
        self.assertEqual(scope.classify("push", "", self.base, probe), "probe-warm")
        self.assertEqual(scope.classify("push", "", "0"*40, probe), "full")
        self.assertEqual(scope.classify("workflow_dispatch", "probe-seed", "", ""), "probe-seed")
        self.assertEqual(scope.classify("workflow_dispatch", "other", "", ""), "full")
        Path("runtime").write_text("changed")
        bad = self.commit(scope.PROBE)
        self.assertEqual(scope.classify("push", "", probe, bad), "full")


if __name__ == "__main__":
    unittest.main()

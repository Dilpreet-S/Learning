"""Fail closed unless an exact, auditable low-risk diff or cache probe is proven."""
import os
import re
import subprocess

STYLES = "src/classroom/styles.css"
MINOR_UI = {b"src/classroom/mobile-map-ui.mjs", b"tests/cp014-mobile-map-browser.mjs"}
PROBE = "ci: verify warm review cache"


def git(*args):
    return subprocess.check_output(["git", *args], stderr=subprocess.DEVNULL)


def style_fingerprint(css):
    # Only simple whitespace-delimited standalone comments. No selectors,
    # executable tokens, URL strings, declarations or layout values may change.
    return re.sub(rb"(?m)^/\* [a-zA-Z0-9 .,:;()/_-]+ \*/$", b"", css)


def classify(event, requested, before, after):
    if event == "workflow_dispatch":
        return requested if requested in {"probe-seed", "probe-warm"} else "full"
    if event != "push" or not all(re.fullmatch("[0-9a-f]{40}", x) and int(x, 16) for x in (before, after)):
        return "full"
    try:
        git("merge-base", "--is-ancestor", before, after)
        entries = git("diff", "--no-renames", "--name-status", "-z", before, after, "--").split(b"\0")
        subjects = git("log", "--format=%s", f"{before}..{after}").decode("utf-8").splitlines()
        if entries == [b""] and subjects == [PROBE] and git("rev-parse", after + "^").decode().strip() == before:
            return "probe-warm"
        if not subjects or any(re.search(r"(?i)(?:checkpoint|\bcp[- ]?\d+|ci: full)", s) for s in subjects):
            return "full"
        changes = list(zip(entries[:-1:2], entries[1:-1:2], strict=True))
        if changes and all(re.fullmatch(rb"(?:docs/[^\0]+|README|CHANGELOG|BUILD_STATUS|CHECKPOINT_HISTORY)\.md", p) for _, p in changes):
            return "docs"
        # Only existing files may use this route. Introduction, deletion or
        # wiring changes require full CI. Tests exercise this isolated UI boundary.
        if changes and all(status == b"M" and path in MINOR_UI for status, path in changes):
            return "targeted"
        if changes == [(b"M", STYLES.encode())]:
            old = git("show", f"{before}:{STYLES}")
            new = git("show", f"{after}:{STYLES}")
            if style_fingerprint(old) == style_fingerprint(new):
                return "targeted"
    except (subprocess.CalledProcessError, ValueError, UnicodeError):
        pass
    return "full"


if __name__ == "__main__":
    print("mode=" + classify(*(os.getenv(k, "") for k in ("GITHUB_EVENT_NAME", "REQUESTED_MODE", "BEFORE", "GITHUB_SHA"))))

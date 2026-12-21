"""Only existing documentation-only push diffs may select the fast check."""
import os
import re
import subprocess

mode = "full"
before = os.getenv("BEFORE", "")
after = os.getenv("GITHUB_SHA", "")
if os.getenv("GITHUB_EVENT_NAME") == "push" and all(re.fullmatch("[0-9a-f]{40}", x) and int(x, 16) for x in (before, after)):
    result = subprocess.run(["git", "diff", "--no-renames", "--name-only", "-z", before, after, "--"], capture_output=True)
    paths = result.stdout.decode("utf-8", errors="surrogateescape").strip("\0").split("\0")
    if result.returncode == 0 and paths and all(
        re.fullmatch(r"(?:docs/[^\0]+|(?:README|CHANGELOG|BUILD_STATUS|CHECKPOINT_HISTORY))\.md", p)
        for p in paths
    ):
        mode = "docs"
print(f"mode={mode}")

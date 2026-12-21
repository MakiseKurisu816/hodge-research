"""Rebuild and check both enumerations against the reference transcript."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from difflib import unified_diff

root = Path(__file__).resolve().parent
compiler = os.environ.get("CXX", "g++")
logs = []
def record(name, *argv):
    result = subprocess.run(argv, cwd=root, check=True, stdout=subprocess.PIPE, text=True)
    logs.append(f"[{name}]\n" + result.stdout)
    print(logs[-1], flush=True, end="")

record("spectrum.py", sys.executable, str(root / "spectrum.py"))
with tempfile.TemporaryDirectory(prefix="klein-check-") as tmp:
    for stem in ("primary", "independent"):
        exe = str(Path(tmp) / stem)
        subprocess.run([compiler, "-std=c++17", "-O3", "-Wall", "-Wextra",
                        str(root / (stem + ".cpp")), "-o", exe], check=True)
        record(stem + ".cpp", exe)

expected = (root / "results.txt").read_text(encoding="utf-8")
actual = "".join(logs)
if expected != actual:
    sys.exit("".join(unified_diff(expected.splitlines(True), actual.splitlines(True),
                                  fromfile="results.txt", tofile="computed")))
print("PASS: all assertions and the reference transcript match.")

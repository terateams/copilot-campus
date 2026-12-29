"""Run this project's tests with its own virtual environment."""
import os
from pathlib import Path
import subprocess

python = Path(".venv/Scripts/python.exe" if os.name == "nt" else ".venv/bin/python")
if not python.is_file():
    raise SystemExit("Create .venv first")
args = [str(python), "-m", "unittest", "-v"]
print(" ".join(args), flush=True)
raise SystemExit(subprocess.call(args))

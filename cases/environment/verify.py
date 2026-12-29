"""Run this project's tests with its own virtual environment."""
import os
from pathlib import Path
import subprocess

folder = Path(__file__).resolve().parent
if not (folder / "test_duration.py").is_file():
    raise SystemExit("请把 test_duration.py 和 verify.py 放在同一个文件夹，再运行。")
python = Path(".venv/Scripts/python.exe" if os.name == "nt" else ".venv/bin/python")
if not (folder / python).is_file():
    raise SystemExit("请先在练习文件夹里创建 .venv，步骤见环境练习说明。")
args = ["-m", "unittest", "-v"]
print(python, *args, flush=True)
raise SystemExit(subprocess.call([str(folder / python), *args], cwd=folder))

"""从本地伪终端捕获固定演示命令，输出只含命令、返回值和相对时间的 JSON。"""
import errno
import json
import os
import pty
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def run(command, expected_code=0):
    args = command.split()
    if args[0] == "python3":
        args[0] = sys.executable
    master, slave = pty.openpty()
    start = time.monotonic()
    proc = subprocess.Popen(
        args, cwd=ROOT, stdin=subprocess.DEVNULL, stdout=slave, stderr=slave,
        env={**os.environ, "PYTHONDONTWRITEBYTECODE": "1", "PYTHONUTF8": "1"},
    )
    os.close(slave)
    chunks = []
    with os.fdopen(master, "rb", buffering=0) as f:
        while True:
            try:
                data = f.readline()
            except OSError as exc:
                if exc.errno != errno.EIO:
                    raise
                break
            if not data:
                break
            chunks.append([round((time.monotonic() - start) * 1000), data.decode().rstrip()])
    if proc.wait() != expected_code:
        sys.exit(f"{command} 结果不符。请在本地单独运行并检查。")
    return {"cmd": command, "rows": chunks, "exit": proc.returncode}


steps = [
    [run("python3 lab/starter.py"), run("python3 lab/test_signups.py starter", 1)],
    [run("python3 lab/solution.py"), run("python3 lab/test_signups.py solution")],
    [run("cat lab/signups.csv"), run("python3 lab/check_sql.py")],
    [run("python3 lab/check_mcp.py")],
]
# 若演示样本或依赖发生了变化，需先重新核对讲解词。
expected = ("8", "2/8 通过", "5", "8/8 通过", "S06,ACTIVE", "5", 'tools/call {"count": 5}')
if tuple(c["rows"][-1][1] for s in steps for c in s) != expected:
    sys.exit("结果已变化，请先核对演示数据。")
if len(steps[2][0]["rows"]) != 9 or len(steps[3][0]["rows"]) != 3:
    sys.exit("日志行数已变化，请先检查输出。")
print(json.dumps(steps, ensure_ascii=False, indent=2))

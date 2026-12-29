"""运行 python3 lab/test_signups.py starter 检查自己的实现，省略参数检查参考版。"""
import csv
import sys
from pathlib import Path


def active(student_id):
    return {"student_id": student_id, "status": "ACTIVE"}


def cancelled(student_id):
    return {"student_id": student_id, "status": "CANCELLED"}


def cases():
    with Path(__file__).with_name("signups.csv").open(encoding="utf-8", newline="") as f:
        sample = list(csv.DictReader(f))
    return [
        ("A01 正常", [active("A"), active("B")], 2),
        ("A02 取消", [cancelled("A")], 0),
        ("A03 重复", [active("A"), active("A")], 1),
        ("A04 缺号", [active("")], 0),
        ("A05 空格", [active(" "), active(" A "), active("A")], 1),
        ("A06 空表", [], 0),
        ("A07 混合", [active("A"), cancelled("A")], 1),
        ("A08 样本", sample, 5),
    ]


def run(count_signups):
    checks = cases()
    passed = 0
    for name, rows, expected in checks:
        result = count_signups(rows)
        ok = type(result) is int and result == expected
        passed += ok
        print(f"{'PASS' if ok else 'FAIL'}  {name}  预期 {expected}  实际 {result!r}")
    print(f"{passed}/{len(checks)} 通过")
    return 0 if passed == len(checks) else 1


if __name__ == "__main__":
    if sys.argv[1:] == ["starter"]:
        from starter import count_signups
    elif sys.argv[1:] in ([], ["solution"]):
        from solution import count_signups
    else:
        sys.exit("请选择 starter 或 solution")
    sys.exit(run(count_signups))

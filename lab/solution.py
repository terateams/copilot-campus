"""参考实现。只计算有效报名人数，不推断到场人数。"""
import csv
from pathlib import Path


def count_signups(rows):
    active_ids = set()
    for row in rows:
        student_id = row["student_id"].strip(" ")
        if row["status"] == "ACTIVE" and student_id:
            active_ids.add(student_id)
    return len(active_ids)


def count_sample():
    with Path(__file__).with_name("signups.csv").open(encoding="utf-8", newline="") as f:
        return count_signups(list(csv.DictReader(f)))


if __name__ == "__main__":
    print(count_sample())

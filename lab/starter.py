"""课堂练习。保留函数名、输入和输出，只修复 count_signups。"""
import csv
from pathlib import Path


def count_signups(rows):
    return len(rows)  # 这里究竟数的是什么？


if __name__ == "__main__":
    with Path(__file__).with_name("signups.csv").open(encoding="utf-8", newline="") as f:
        print(count_signups(list(csv.DictReader(f))))

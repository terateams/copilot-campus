"""用另一套实现复算同一份数据。只使用 Python 自带的内存数据库。"""
import csv
import sqlite3
from contextlib import closing
from pathlib import Path


def count_sql():
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE TABLE signups (student_id TEXT, status TEXT)")
        with Path(__file__).with_name("signups.csv").open(encoding="utf-8", newline="") as f:
            rows = csv.reader(f)
            if next(rows, None) != ["student_id", "status"]:
                raise ValueError("请检查 CSV 表头和列顺序")
            db.executemany("INSERT INTO signups VALUES (?, ?)", rows)
        query = """
            SELECT COUNT(DISTINCT TRIM(student_id))
            FROM signups
            WHERE status = 'ACTIVE' AND TRIM(student_id) <> ''
        """
        return db.execute(query).fetchone()[0]


if __name__ == "__main__":
    print(count_sql())

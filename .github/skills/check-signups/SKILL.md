---
name: check-signups
description: 核对夜读计划的有效报名人数或验收自习室报名计数程序时使用，输出规则、测试和独立复算证据。
---

从项目根目录执行。保持样本、测试与代码不变。

1. 读 lab/signups.csv。只统计 ACTIVE，去掉编号两端普通空格，排除空编号，同一编号只计一次。先手算，分别给出原始行数和有效人数。
2. 验收学生版时运行 `python3 lab/starter.py` 和 `python3 lab/test_signups.py starter`。用户指定参考版时改用 solution.py 和 `python3 lab/test_signups.py solution`。记录失败用例，继续复算。
3. 运行 `python3 lab/check_sql.py`，比较手算、程序和 SQL。若不一致，给出能复现偏差的最小样例。MCP 工具复用参考实现，不充当独立证据。
4. 输出「规则｜用例｜期望｜实测｜证据」表格，附一句说明数据能支持什么结论。命令无法运行时明确标成“未运行”，推算和实测分列。只汇报汇总，不贴人员明细。

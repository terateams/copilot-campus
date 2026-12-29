"""用标准库核对论文 A 的均值降幅和论文 B 的主效应点估计。"""
import argparse
import csv
from dataclasses import dataclass
import hashlib
import io
from math import expm1, fsum, isclose, log
from statistics import fmean
from urllib.request import urlopen

URL = ("https://raw.githubusercontent.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/"
       "7ff2d7670235f531dff77eff58355bd77392f396/data_complete.csv")
DIGEST = "1493fc46dc379b15d2c39273fa7a7ee98767ff0d90dea113f300d7338f165746"


@dataclass(frozen=True)
class Group:
    count: int
    minutes: float
    x: float    # 组内均值，x 是事前预估禁用 AI 所需分钟数的自然对数
    y: float    # 组内均值，y 是总用时分钟数的自然对数
    xx: float   # 组内 x 离均差平方和
    xy: float   # 组内 x、y 离均差乘积和


# 独立从指定版本公开数据计算的汇总量。先禁用，后允许。
SUMMARY = (
    Group(110, 100.60873786407767, 4.471262244746713, 4.290757610090062,
          46.952937529745036, 38.29834073989694),
    Group(136, 134.48532306623437, 4.511279733082526, 4.49743354571067,
          71.53051257428571, 62.57027011082033),
)


def summarize(rows):
    field = "post_review_implementation_time"
    observed = [float(r[field]) for r in rows if r[field]]
    # 按作者的数据处理方法，以同组已知值的均值填补缺失的评审后时间。
    fill = fmean(observed)
    minutes = [float(r["initial_implementation_time"]) + float(r[field] or fill)
               for r in rows]
    x = [log(float(r["predicted_time_no_ai"])) for r in rows]
    y = [log(t) for t in minutes]
    mx, my = fmean(x), fmean(y)
    return Group(len(rows), fmean(minutes), mx, my,
                 fsum((v-mx)**2 for v in x),
                 fsum((v-mx)*(w-my) for v, w in zip(x, y)))


def from_source():
    with urlopen(URL, timeout=20) as response:
        raw = response.read()
    if hashlib.sha256(raw).hexdigest() != DIGEST:
        raise ValueError("数据指纹与记录不符，请核查版本")
    rows = list(csv.DictReader(io.StringIO(raw.decode("utf-8"))))
    if (len(rows), len({r["issue_id"] for r in rows}),
            len({r["dev_id"] for r in rows})) != (246, 246, 16):
        raise ValueError("任务总数、独立任务数或开发者数与原文不符")
    groups = []
    for flag, baseline in enumerate(SUMMARY):
        subset = [r for r in rows if float(r["ai_treatment"]) == flag]
        actual = summarize(subset)
        for key, expected in vars(baseline).items():
            if not isclose(getattr(actual, key), expected, rel_tol=1e-10):
                raise ValueError(f"组别 {flag} 的 {key} 与离线汇总不符")
        groups.append(actual)
    print("B  已在线核对文件指纹、16 名开发者、246 项任务和两组汇总量")
    return groups


def estimate(control, allowed):
    # 论文 B 附录 D.1 的普通最小二乘回归。先求共同斜率，再比较两组截距。
    delta = (control.xy + allowed.xy) / (control.xx + allowed.xx)
    beta = allowed.y - control.y - delta * (allowed.x - control.x)
    raw = 100 * (allowed.minutes / control.minutes - 1)
    adjusted = 100 * expm1(beta)
    return raw, adjusted


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--online", action="store_true", help="从 METR 固定提交取 CSV 并校验")
    args = parser.parse_args()
    control, copilot = 160.89, 71.17
    saving = (control - copilot) / control * 100
    print(f"A  完成者均值相差 {control-copilot:.2f} 分钟，Copilot 组耗时少 {saving:.4f}%")
    print(f"A  交换分母后，对照组比 Copilot 组耗时多 {(control/copilot-1)*100:.4f}%")
    groups = from_source() if args.online else SUMMARY
    if not args.online:
        print("B  离线模式，使用预先计算的两组汇总量")
    off, on = groups
    raw, adjusted = estimate(off, on)
    print(f"B  禁用 {off.count} 项，均值 {off.minutes:.4f} 分钟；允许 {on.count} 项，均值 {on.minutes:.4f} 分钟")
    print(f"B  允许组耗时多 {raw:.4f}%（均值比），多 {adjusted:.4f}%（回归估计）")
    if (round(saving, 1), round(raw), round(adjusted)) != (55.8, 34, 19):
        raise ValueError("与原文公布的舍入结果不一致")


if __name__ == "__main__":
    main()

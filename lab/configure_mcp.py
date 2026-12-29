"""显示工作区 MCP 配置。仅在指定 --write 且目标不存在时写入。"""
import argparse
import json
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="在项目根目录新建 .mcp.json")
    args = parser.parse_args()
    try:
        if version("mcp") != "2.4.1":
            parser.error("请使用安装了 lab/requirements.txt 的虚拟环境。")
    except PackageNotFoundError:
        parser.error("未找到 mcp，请先按 lab/README.md 安装依赖。")

    lab = Path(__file__).resolve().parent
    config = {
        "mcpServers": {
            "nightStudy": {
                "type": "stdio",
                "command": sys.executable,
                "args": ["-B", str(lab / "server.py")],
                "tools": ["count_signups"],
            }
        }
    }
    text = json.dumps(config, indent=2, ensure_ascii=False)
    print(text)
    if args.write:
        try:
            with (lab.parent / ".mcp.json").open("x", encoding="utf-8") as f:
                f.write(text + "\n")
        except FileExistsError:
            parser.error(".mcp.json 已存在，未改动。请按上方预览手动合并到 mcpServers。")
        print("已生成 .mcp.json，含本机路径，请勿提交。", file=sys.stderr)


if __name__ == "__main__":
    main()

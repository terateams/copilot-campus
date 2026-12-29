"""预览 Copilot CLI 项目配置。显式 --write 才新建文件，保留已有配置。"""
import argparse
import json
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="在仓库根目录新建 .mcp.json")
    args = parser.parse_args()
    try:
        if version("mcp") != "2.4.1":
            parser.error("请在已安装 cases/research/requirements.txt 的虚拟环境运行。")
    except PackageNotFoundError:
        parser.error("未安装 mcp，见 cases/research/README.md。")

    folder = Path(__file__).resolve().parent
    config = {"mcpServers": {"researchCards": {
        "type": "stdio",
        "command": sys.executable,
        "args": ["-B", str(folder / "server.py")],
        "tools": ["get_evidence"],
    }}}
    text = json.dumps(config, indent=2, ensure_ascii=False)
    print(text)
    if args.write:
        target = folder.parents[1] / ".mcp.json"
        try:
            with target.open("x", encoding="utf-8") as f:
                f.write(text + "\n")
        except FileExistsError:
            parser.error("已有 .mcp.json，文件未改动。请按预览合并到 mcpServers。")
        print("已生成本机 .mcp.json，含本机路径，请勿提交。", file=sys.stderr)


if __name__ == "__main__":
    main()

"""本地只读工具。请求只用于选择卡片，不能指定路径或网址。"""
from pathlib import Path

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations

mcp = MCPServer("researchCards")
BOOK = Path(__file__).with_name("evidence.md")
CARDS = {
    "2302.06590v1": "A",
    "2507.09089v2": "B",
}


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True, open_world_hint=False))
def get_evidence(paper_id: str) -> dict[str, str]:
    """查本地预印本证据卡。传入版本号 2302.06590v1 或 2507.09089v2。"""
    if paper_id not in CARDS:
        raise ToolError("未收录该版本，请输入 " + " 或 ".join(CARDS))
    key = CARDS[paper_id]
    for part in BOOK.read_text(encoding="utf-8").split("\n## ")[1:]:
        if part.startswith(key + "　") and paper_id in part:
            return {"paper_id": paper_id, "url": f"https://arxiv.org/abs/{paper_id}",
                    "evidence": part.strip()}
    raise ToolError("证据卡编号与本地目录不匹配")


if __name__ == "__main__":
    mcp.run(transport="stdio")

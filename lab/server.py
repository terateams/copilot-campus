"""只向客户端提供固定教学样本的汇总值。"""
from mcp.server import MCPServer
from mcp.types import ToolAnnotations

from solution import count_sample

mcp = MCPServer("nightStudy")


@mcp.tool(annotations=ToolAnnotations(read_only_hint=True, open_world_hint=False))
def count_signups() -> dict[str, int]:
    """查询夜读计划固定模拟样本的有效报名人数。无参数，不返回明细。"""
    return {"count": count_sample()}


if __name__ == "__main__":
    mcp.run(transport="stdio")

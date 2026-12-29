"""实际启动 stdio 子进程，测试发现、查询和拒绝未收录版本。"""
import asyncio
from pathlib import Path
import sys

from mcp import Client, StdioServerParameters


async def check():
    server = Path(__file__).resolve().with_name("server.py")
    params = StdioServerParameters(command=sys.executable, args=["-B", str(server)])
    async with Client(params, mode="legacy", read_timeout_seconds=10) as client:
        print("initialize", client.server_info.name, client.protocol_version)
        tools = (await client.list_tools()).tools
        if [t.name for t in tools] != ["get_evidence"] or (
                tools[0].input_schema["required"] != ["paper_id"]):
            raise RuntimeError("工具名、数量或必填参数与预期不符")
        print("tools/list  get_evidence(paper_id)")
        for paper_id, value in [("2302.06590v1", "71.17"), ("2507.09089v2", "19%")]:
            result = await client.call_tool("get_evidence", {"paper_id": paper_id})
            data = result.structured_content or {}
            if (result.is_error or data.get("paper_id") != paper_id or
                    value not in data.get("evidence", "") or
                    data.get("url") != "https://arxiv.org/abs/" + paper_id):
                raise RuntimeError("读卡失败 " + paper_id)
            print("tools/call ", paper_id, value)
        print("接下来故意请求未收录版本，预期返回错误。", flush=True)
        unknown = await client.call_tool("get_evidence", {"paper_id": "2507.09089v1"})
        if not unknown.is_error:
            raise RuntimeError("错误地返回了未收录的版本")
        print("tools/call  已拒绝未收录的 2507.09089v1")


if __name__ == "__main__":
    asyncio.run(check())

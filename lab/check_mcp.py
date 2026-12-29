"""在本机启动子进程，验证 MCP 握手、工具列表和结构化结果。"""
import asyncio
import json
import sys
from pathlib import Path

from mcp import Client, StdioServerParameters


async def check():
    server = Path(__file__).resolve().with_name("server.py")
    params = StdioServerParameters(command=sys.executable, args=["-B", str(server)])
    # 选择使用 initialize 握手的协议版本，便于观察课堂演示的三步。
    async with Client(params, mode="legacy", read_timeout_seconds=10) as client:
        print("initialize", client.server_info.name, client.protocol_version)
        tools = (await client.list_tools()).tools
        if [t.name for t in tools] != ["count_signups"] or tools[0].input_schema["properties"]:
            raise RuntimeError("工具名、数量或参数与预期不符")
        print("tools/list", tools[0].name, "()")
        result = await client.call_tool("count_signups", {})
        if result.is_error or result.structured_content != {"count": 5}:
            raise RuntimeError("调用失败，或原始样本的统计值已改变")
        print("tools/call", json.dumps(result.structured_content))


if __name__ == "__main__":
    asyncio.run(check())

# github_client.py: call the wrapper like any MCP tool
import asyncio
from mcp import Client, StdioServerParameters

server = StdioServerParameters(
    command="python", args=["github_server.py"])

async def main():
    async with Client(server) as client:
        result = await client.call_tool(
            "list_repos", {"user": "modelcontextprotocol"})
        print(result.content[0].text)

asyncio.run(main())

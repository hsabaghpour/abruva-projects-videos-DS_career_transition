# many_servers.py: one loop works for every MCP server
import asyncio
from mcp import Client, StdioServerParameters

SERVERS = [
    "weather_server.py", "primitives_server.py", "github_server.py"]

async def main():
    for path in SERVERS:
        server = StdioServerParameters(
            command="python", args=[path])
        async with Client(server) as client:
            tools = await client.list_tools()  # same call
            print(path, "->", [t.name for t in tools.tools])

asyncio.run(main())

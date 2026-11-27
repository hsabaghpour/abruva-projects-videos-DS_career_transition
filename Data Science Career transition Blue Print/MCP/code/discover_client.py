# discover_client.py: ask the server what it offers, then use it
import asyncio
from mcp import Client, StdioServerParameters

server = StdioServerParameters(
    command="python", args=["primitives_server.py"])

async def main():
    async with Client(server) as client:
        tools = await client.list_tools()        # tools/list
        resources = await client.list_resources()
        prompts = await client.list_prompts()    # prompts/list
        print([t.name for t in tools.tools])
        print([r.uri for r in resources.resources])
        print([p.name for p in prompts.prompts])

        done = await client.call_tool(
            "create_event",
            {"title": "Demo day", "date": "2026-12-04"})
        print(done.content[0].text)
        data = await client.read_resource("calendar://holidays")
        print(data.contents[0].text)

asyncio.run(main())

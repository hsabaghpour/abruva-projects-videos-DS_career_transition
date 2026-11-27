# client.py: the host opens a client session to the server
import asyncio
from mcp import Client, StdioServerParameters

server = StdioServerParameters(
    command="python", args=["weather_server.py"])

async def main():
    async with Client(server) as client:
        tools = await client.list_tools()  # "what can you do?"
        for tool in tools.tools:
            print(tool.name, "-", tool.description)

        result = await client.call_tool(
            "get_weather", {"city": "Paris"})
        print(result.content[0].text)

asyncio.run(main())

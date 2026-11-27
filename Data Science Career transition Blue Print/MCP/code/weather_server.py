# weather_server.py: a tiny MCP server with one tool
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("weather")

FAKE_WEATHER = {"Paris": "12°C, cloudy", "Rabat": "21°C, sunny"}

@mcp.tool()
def get_weather(city: str) -> str:
    """Get today's weather for a city."""
    return FAKE_WEATHER.get(city, "No data for this city")

if __name__ == "__main__":
    mcp.run()  # talks JSON-RPC over stdin / stdout

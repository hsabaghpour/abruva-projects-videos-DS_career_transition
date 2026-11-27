# primitives_server.py: the three MCP primitives in one server
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("calendar")

# 1. TOOL: an action the AI can run
@mcp.tool()
def create_event(title: str, date: str) -> str:
    """Add an event to the calendar."""
    return f"Created '{title}' on {date}"

# 2. RESOURCE: read-only data
@mcp.resource("calendar://holidays")
def holidays() -> str:
    return "2026-12-25 Christmas\n2027-01-01 New Year"

# 3. PROMPT: a ready-made template
@mcp.prompt()
def plan_week(goal: str) -> str:
    return f"Plan my week around this goal: {goal}"

if __name__ == "__main__":
    mcp.run()

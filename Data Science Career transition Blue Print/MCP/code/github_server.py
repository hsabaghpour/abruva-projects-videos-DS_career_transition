# github_server.py: an MCP server that wraps a REST API
import requests
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("github")

@mcp.tool()
def list_repos(user: str) -> str:
    """List a GitHub user's public repositories."""
    r = requests.get(f"https://api.github.com/users/{user}/repos")
    r.raise_for_status()
    return ", ".join(repo["name"] for repo in r.json())

if __name__ == "__main__":
    mcp.run()

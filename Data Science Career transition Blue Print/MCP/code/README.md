# MCP vs API: code for the slides

Each file matches a code slide in `../MCP_vs_API_Slides.html`.

```bash
python -m venv .venv && source .venv/bin/activate
pip install "mcp>=2" requests
```

| Slide | File | Run |
|---|---|---|
| A tiny MCP server | `weather_server.py` | started by the client |
| The client connects | `client.py` | `python client.py` |
| Tools, resources, prompts | `primitives_server.py` | started by the client |
| Discovery at runtime | `discover_client.py` | `python discover_client.py` |
| REST with requests | `rest_api.py` | `python rest_api.py` (the library part is an imaginary API; the weather call is real) |
| Same calls, every server | `many_servers.py` | `python many_servers.py` |
| MCP wraps an API | `github_server.py` + `github_client.py` | `python github_client.py` |

Note: this is the MCP Python SDK v2 (`MCPServer`, `Client`). In v1 the server class was `FastMCP` (`from mcp.server.fastmcp import FastMCP`).

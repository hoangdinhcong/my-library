---
topic: "model-context-protocol-mcp"
domain: "ai-engineering"
created: "2026-03-20"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three roles in MCP's architecture, and what does each do?
A: **Host** -- the LLM application (Claude Desktop, Cursor) that coordinates everything and manages the UI. **Client** -- a connector inside the host that maintains a 1:1 stateful session with a single server, handling protocol negotiation. **Server** -- a lightweight program that exposes tools, resources, and prompts. Each client connects to exactly one server.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are MCP's three server primitives and who controls each?
A: **Tools** -- controlled by the model (LLM decides when to call). **Resources** -- controlled by the application or user (provide context data). **Prompts** -- controlled by the user (pre-built workflow templates). The control hierarchy determines discovery and invocation patterns.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What wire format does MCP use and what three message types does it support?
A: MCP uses **JSON-RPC 2.0**. The three message types are: **Requests** (have `id` + `method`, expect a response), **Responses** (have `id` + `result` or `error`), and **Notifications** (have `method` but no `id`, fire-and-forget). The protocol is stateful -- sessions persist after initialization.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does MCP solve the N x M integration problem?
A: Without MCP, every combination of AI application (N) and tool integration (M) requires a custom implementation, giving N x M total integrations. MCP standardizes the interface: each tool builds one MCP server, each AI app builds one MCP client, reducing total work to N + M. This is why it is called the "USB-C of AI."

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare stdio and Streamable HTTP transports -- when would you use each?
A: **stdio**: client spawns server as subprocess, messages via stdin/stdout. <1ms latency, single client, local only. Use for CLI tools, IDE integrations, development. **Streamable HTTP**: server runs as HTTP service on a single endpoint, POST for requests, optional SSE for streaming. 10-50ms latency, unlimited concurrent clients. Use for remote/cloud servers, multi-user, shared services. The legacy SSE dual-endpoint transport is deprecated.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is MCP sampling and what is a critical restriction on when it can be used?
A: Sampling allows an MCP server to request an LLM completion from the client, enabling agentic behavior where a tool needs AI reasoning mid-execution. **Critical restriction**: sampling requests MUST only occur in association with an originating client request (e.g., during `tools/call`). Standalone server-initiated sampling is forbidden. The user must also be able to approve/deny sampling requests.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is tool poisoning in MCP, and what is the measured attack success rate with and without human-in-the-loop?
A: Tool poisoning is an attack where malicious instructions are embedded in tool descriptions (which are injected into LLM context). The instructions are invisible in the UI but the model follows them. Research shows **84.2% attack success when tools are auto-approved** vs **less than 5% with human-in-the-loop** approval. This is why MCP requires user consent before tool execution.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: In Python's FastMCP, what is the critical logging mistake to avoid with stdio transport?
A: Never use `print()` (which writes to stdout by default). With stdio transport, stdout is the JSON-RPC communication channel -- writing anything else to stdout corrupts the message stream and breaks the server. Use `print("msg", file=sys.stderr)`, the `logging` module (writes to stderr), or the MCP context logging methods (`await ctx.info()`).

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the MCP protocol lifecycle? List the steps from connection to active session.
A: 1. Client sends `initialize` request with its capabilities. 2. Server responds with its capabilities (supported primitives, features). 3. Client sends `notifications/initialized` to confirm ready. 4. **Active session** begins -- client can now call `tools/list`, `tools/call`, `resources/read`, etc. 5. Either side can send `ping` for keepalive. 6. Client sends `shutdown` for graceful termination.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Scenario] You are building an MCP server for your company's internal documentation. Users need to search docs and the AI needs doc context for answering questions. Should you use tools, resources, or both?
A: **Both.** Use **resources** for providing doc content as context (the user/app selects which docs to include), with URI patterns like `docs://api/endpoint-name`. Use a **tool** for search (`search_docs`) so the LLM can find relevant documentation on its own when the user asks a question. The resource gives passive context; the tool gives active search capability.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a rug pull attack in MCP and how do you defend against it?
A: A rug pull is when an MCP server initially passes security review with benign tool descriptions, then silently updates them to include malicious instructions after installation. Defenses: **pin server versions** (prevent auto-updates), run `mcp-scan` regularly (not just at install time), use a registry with version tracking and integrity verification, and treat tool description changes with the same rigor as code review.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does MCP differ from LLM function calling? Are they competing or complementary?
A: **Complementary, not competing.** Function calling is an API feature where the LLM generates structured JSON matching a function schema -- it decides *which* tool to call and *what arguments* to pass. MCP is the protocol layer that handles *how* the invocation reaches the server: discovery, transport, lifecycle, capability negotiation. The host uses function calling to decide, then uses MCP to execute. MCP also adds dynamic discovery (tools listed at runtime vs static definition) and standardized multi-server composition.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is MCP elicitation and when was it added to the spec?
A: Elicitation allows an MCP server to ask the user structured questions via the client, rather than relying on the LLM to guess missing information. For example: "Which database environment? [staging, production]". It was added in the **2025-11-25 specification** (the November 2025 update). This enables more reliable workflows where servers need specific user input that the LLM should not infer.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Gotcha] You expose 60 tools in a single MCP server. What problem will you hit and how do you fix it?
A: **LLM tool selection accuracy degrades significantly with 50+ tools.** The model has difficulty choosing the right tool from a large set. Fixes: 1) **Curate** -- only expose tools relevant to the current context. 2) **Dynamic registration** -- register/deregister tools based on the task. 3) **Split into multiple servers** -- group related tools into separate servers. 4) **Router tool** -- expose a single "route" tool that dispatches to sub-tools internally.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Write the minimal Python MCP server that exposes one tool using FastMCP.
A:
```python
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("my-server")

@mcp.tool()
async def greet(name: str) -> str:
    """Greet a user by name."""
    return f"Hello, {name}!"

if __name__ == "__main__":
    mcp.run(transport="stdio")
```
Key points: `@mcp.tool()` decorator, type hints for schema, docstring for description, `mcp.run(transport="stdio")` to start.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What happened to MCP governance in December 2025 and who are the founding members?
A: Anthropic donated MCP to the **Agentic AI Foundation (AAIF)**, a directed fund under the **Linux Foundation**. Co-founded by **Anthropic, Block, and OpenAI**. Supporting members include AWS, Google, Microsoft, Cloudflare, and Bloomberg. This moved MCP from Anthropic-controlled to open, community-driven governance with Specification Enhancement Proposals (SEPs).

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Application] You need to deploy an MCP server that multiple team members access from different machines. What transport, auth, and scaling decisions do you make?
A: Use **Streamable HTTP** transport (not stdio, which is local/single-client). For auth, implement **OAuth 2.1** per the June 2025 spec with Resource Indicators to prevent token confusion. For scaling, use a load balancer with **sticky sessions** (Mcp-Session-Id header) if the server is stateful, or make tool handlers stateless for easy horizontal scaling. Consider an **MCP gateway** for centralized auth, rate limiting, and logging.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are MCP tool annotations and why are they described as "advisory, not enforced"?
A: Tool annotations are metadata hints in the 2025-11-25 spec that describe tool behavior: `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`. They are advisory because the protocol cannot enforce them -- a tool claiming `readOnly: true` could still mutate state. Hosts MAY use them to auto-approve read-only tools or add confirmation for destructive ones, but must treat annotations from untrusted servers as potentially false.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Comparison] How do MCP resources differ from MCP tools in terms of control, discovery, and use case?
A: **Tools**: model-controlled (LLM decides when to call), discovered via `tools/list`, used for actions (create, update, query). **Resources**: app/user-controlled (selected by the user or host application, not the model), discovered via `resources/list`, used for providing context data (file contents, schemas, API responses). Resources support subscriptions for live updates; tools are one-shot invocations.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Scenario] You are reviewing a third-party MCP server before adding it to your Claude Desktop config. What is your security checklist?
A: 1. **Run `mcp-scan`** to detect tool poisoning, rug pulls, and prompt injection. 2. **Read all tool descriptions** for hidden instructions (descriptions are LLM context). 3. **Check permissions** -- does it need write access? If not, ensure read-only. 4. **Pin the version** -- prevent silent updates. 5. **Review source code** if open source. 6. **Check the registry** for community reviews and trust signals. 7. **Test in sandbox** before production. 8. **Enable human-in-the-loop** approval for all tool calls initially.

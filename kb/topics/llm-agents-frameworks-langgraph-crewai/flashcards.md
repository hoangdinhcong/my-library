---
topic: "llm-agents-frameworks-langgraph-crewai"
domain: "ai-engineering"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the core architectural abstraction in LangGraph, and how does it differ from CrewAI's approach?
A: LangGraph uses a **directed graph** (StateGraph) where nodes are computation functions and edges define control flow with explicit typed state. CrewAI uses a **role-based team** metaphor where Agents (with role, goal, backstory) execute Tasks in a Crew. LangGraph gives maximum control over execution; CrewAI prioritizes intuitive team modeling.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the three fundamental multi-agent orchestration patterns, and which framework is strongest at each?
A: 1. **Sequential Pipeline** (A->B->C) — all frameworks handle well, LangGraph most explicit. 2. **Hierarchical Delegation** (manager decomposes + delegates) — CrewAI has `Process.hierarchical` built-in. 3. **Collaborative Discussion** (agents debate/refine) — AutoGen's GroupChat designed for this. LangGraph can model all three but requires more code.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In LangGraph, what is the purpose of `add_conditional_edges`, and how does it enable dynamic routing?
A: `add_conditional_edges(node, router_fn)` lets you define a function that inspects the current state and returns the name of the next node to execute. This enables dynamic branching — e.g., routing to "research" or "direct_response" based on query complexity. The router function receives the TypedDict state and returns a string matching a node name.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is CrewAI's two-layer architecture, and what does each layer handle?
A: **Crews** handle dynamic, role-based agent collaboration — agents with roles, goals, and tools work together on tasks. **Flows** handle deterministic, event-driven task orchestration — controlling the order and dependencies between crews. Crews = autonomous collaboration; Flows = predictable pipeline control.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What happened to AutoGen in 2024-2025, and what are the two evolution paths?
A: In late 2024, AutoGen's original creators left Microsoft to fork **AG2** (community-driven, maintains v0.2 API compatibility). Microsoft continued with **AutoGen v0.4**, rewritten with event-driven architecture, later branded as **Microsoft Agent Framework** targeting enterprise GA. Two paths: AG2 (community, stable) and Microsoft Agent Framework (enterprise, async-first).

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to build a customer support pipeline where certain queries require human approval before escalation. Which framework and specific feature would you use?
A: **LangGraph** with `interrupt_before` or `interrupt_after` on the escalation node. LangGraph's checkpointer saves state, pauses execution, waits for human input without blocking threads, then resumes exactly where it left off. This is LangGraph's strongest differentiator for human-in-the-loop workflows.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when using AutoGen's GroupChat with `speaker_selection_method="auto"` in production?
A: The conversation can **spiral** — agents keep talking, debating, or going off-topic because the LLM selects speakers non-deterministically. This leads to unpredictable token costs (potentially 10x a sequential pipeline) and unreliable outputs. Always set `max_round` limits and consider using `speaker_selection_method="round_robin"` for predictable costs.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does state management differ between LangGraph, CrewAI, and AutoGen?
A: **LangGraph**: Explicit TypedDict state passed between nodes, checkpointed at every transition. Inspectable, replayable. **CrewAI**: Four memory types (short-term, long-term, entity, contextual) managed at crew level. More automated, less explicit. **AutoGen**: State lives in conversation message history. Agents read/write to shared thread. Least structured.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team prototyped a research automation pipeline in CrewAI and it works well. Now you need production-grade state persistence, error recovery, and streaming. What is the recommended migration path?
A: **Migrate to LangGraph**. This is a common industry pattern: prototype with CrewAI (fast, intuitive) then port to LangGraph for production. Map CrewAI agents to LangGraph nodes, task dependencies to graph edges, and add PostgresSaver checkpointing, streaming via `app.stream()`, and explicit error-handling nodes.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In LangGraph, what does `thread_id` in the config do, and why is it critical for production?
A: `thread_id` provides **state isolation** between concurrent users/conversations. Each thread gets its own checkpoint history. Without it, multiple users would share state, causing data leakage. Usage: `app.invoke(input, config={"configurable": {"thread_id": "user-123"}})`. Essential for any multi-tenant deployment.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four memory types in CrewAI, and when is each used?
A: 1. **Short-term**: Current task execution context, cleared between runs. 2. **Long-term**: Persists across crew executions, learned knowledge. 3. **Entity**: Knowledge about specific entities (people, products, concepts). 4. **Contextual**: Relevant background information for the current context. Enable with `memory=True` in the Crew constructor.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Which framework is most testable and why? How would you unit test a LangGraph agent?
A: **LangGraph** is most testable because nodes are pure functions that take state and return state updates. Test by: 1) Create a mock state TypedDict. 2) Call the node function directly. 3) Assert the returned state changes. No need to run the full graph. For integration tests, compile the graph with an in-memory checkpointer and assert state at each step.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is `allow_delegation=True` in CrewAI, and what problem does it solve?
A: It allows an agent to **hand off sub-tasks** to other agents in the crew when it determines another agent is better suited. Solves the problem of rigid task assignment — e.g., a Writer agent discovers it needs more data and delegates a sub-research task to the Researcher agent without the developer pre-defining that path.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A stakeholder wants you to use AutoGen because "Microsoft backs it." Your system needs deterministic execution, cost predictability, and easy debugging. How do you respond?
A: Acknowledge AutoGen's strengths (collaborative reasoning, code execution, Microsoft ecosystem) but explain: 1) AutoGen's conversation-based coordination is **non-deterministic** with unpredictable token costs. 2) Debugging requires reading full conversation transcripts vs. inspecting state at each node. 3) Recommend **LangGraph** for these requirements, or suggest AutoGen for the code-generation components only within a LangGraph-orchestrated pipeline.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is LangGraph's checkpointing mechanism, and how does it handle server crashes?
A: LangGraph saves the full state TypedDict at **every node transition** via a checkpointer backend (PostgresSaver, SQLiteSaver, etc.). If the server crashes mid-workflow, on restart it loads the last checkpoint and resumes from that exact node. No lost work, no re-execution of completed steps. Called "durable execution."

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does error handling differ across the three frameworks?
A: **LangGraph**: Define explicit error nodes and retry logic in the graph. Conditional edges can route to fallback paths. Most reliable. **CrewAI**: Built-in task retry with configurable max attempts. Less granular than LangGraph. **AutoGen**: Relies on agents self-correcting in conversation (e.g., Reviewer catches Coder's error). Unreliable for critical paths — no guarantee agents will catch errors.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the `context` parameter in a CrewAI Task, and how does it create dependencies?
A: `context=[other_task]` tells CrewAI that this task depends on the output of `other_task`. The dependent task receives the output of all context tasks as input. This creates an implicit dependency graph — CrewAI ensures context tasks complete first. Example: `writing_task = Task(..., context=[research_task])` means the writer gets research results as input.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to build a code generation system where code is written, reviewed, executed, and iterated on until tests pass. Which framework handles this most naturally and why?
A: **AutoGen/AG2** handles this most naturally because: 1) GroupChat enables natural write-review-fix conversation cycles. 2) Built-in `code_execution_config` with Docker sandboxing runs code safely. 3) Agents naturally iterate — Coder writes, Reviewer critiques, Executor runs, and the conversation continues until tests pass. LangGraph could do this but requires manually modeling the review cycle as graph edges.

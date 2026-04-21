---
topic: "ai-agents-agentic-workflows"
domain: "ai-engineering"
created: "2026-03-20"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the key distinction between an AI "workflow" and an AI "agent" according to Anthropic's framework?
A: A **workflow** orchestrates LLMs through predefined code paths with predetermined decision points. An **agent** is a system where the LLM dynamically directs its own processes and tool usage -- the LLM decides what to do next, not hardcoded logic.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Describe the four phases of the fundamental agent loop.
A: 1. **Observe** -- read environment state, tool results, user input. 2. **Think** -- LLM reasons about what to do next. 3. **Act** -- execute tool call, generate output, or delegate. 4. **Evaluate** -- check if task is complete or needs another iteration. Loop repeats until termination condition is met.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does the ReAct pattern work, and when should you use it?
A: ReAct alternates between **Thought** (chain-of-thought reasoning), **Action** (tool call), and **Observation** (result) in a continuous loop. Use it for interactive systems, live troubleshooting, and tasks requiring real-time adaptation. Trade-off: high token usage and sequential latency, but excellent explainability.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does ReWOO differ from ReAct, and what is its key advantage and disadvantage?
A: ReWOO separates into three phases: **Planner** (generates full plan with placeholders), **Workers** (execute tool calls in parallel, no LLM reasoning between calls), **Solver** (synthesizes results). Advantage: 5-10x token reduction and parallel execution. Disadvantage: fragile -- cannot recover if the initial plan is wrong, no self-correction during execution.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three types of memory an AI agent uses, and how do they differ?
A: **Short-term memory** -- conversation history in the context window (what was said). **Working memory** -- agent's internal reasoning scratchpad during a task (what it's currently thinking). **Long-term memory** -- persists across sessions with three subtypes: episodic (past experiences), semantic (facts/knowledge), procedural (learned skills).

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your agent has 95% accuracy per step. How accurate is a 5-step chain? A 10-step chain? What should you do about it?
A: 5 steps: 0.95^5 = ~77%. 10 steps: 0.95^10 = ~60%. Mitigation: add explicit verification steps after critical actions, use human-in-the-loop for high stakes, implement graceful degradation (fall back to simpler workflows), and build comprehensive evaluation datasets.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the Orchestrator-Workers pattern and when would you use it?
A: A central orchestrator LLM dynamically decomposes tasks and delegates subtasks to specialized worker LLMs, then synthesizes their results. Use when: tasks require diverse capabilities, subtasks cannot be predetermined, or you need parallel specialist execution. Trade-off: flexible but expensive (multiple LLM calls).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is Agentic RAG and how does it improve on traditional RAG?
A: Agentic RAG wraps the retrieval pipeline in an agent loop. Instead of a static retrieve-then-read flow, the agent decides retrieval strategy: decomposes complex queries into sub-queries, adaptively retries with rewritten queries if results are poor, searches multiple sources/indexes, and self-verifies retrieved documents for relevance before generating.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You need to build a complex, stateful workflow with conditional branching and human-in-the-loop. Which framework should you consider first and why?
A: **LangGraph** -- it uses a graph-based architecture (directed state machine) that explicitly models states, transitions, and conditional edges. It has built-in support for durable execution, checkpointing, and human-in-the-loop patterns. Most mature and production-tested for this use case, though it has a steep learning curve.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when building your first AI agent?
A: **Over-engineering from the start.** Common mistake: jumping to multi-agent systems or complex frameworks when a simple LLM call or deterministic workflow would suffice. Anthropic's advice: start with the simplest solution (single LLM call), add complexity only when measurement proves the simpler approach fails. Also, underinvesting in tool design -- tool quality matters more than prompt engineering.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare CrewAI and LangGraph in terms of approach, best use case, and learning curve.
A: **CrewAI**: Role-based agent teams (like job titles), YAML-driven config, intuitive mental model. Best for multi-agent teams with clear role separation. Gentle learning curve. **LangGraph**: Graph-based directed state machine, explicit nodes and edges. Best for complex stateful workflows with conditional logic. Steep learning curve but maximum flexibility.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the key principles for designing good agent tools?
A: From Anthropic: invest as much effort in agent-computer interfaces (ACI) as in human-computer interfaces. Specific principles: (1) Crystal-clear descriptions with example usage and edge cases, (2) Poka-yoke design -- structure arguments to prevent misuse, (3) Keep formats close to natural text patterns, (4) Test extensively with real LLM calls to find model mistakes, (5) Include clear boundaries for what the tool can and cannot do.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your agent costs $0.30 per interaction and takes 12 seconds. Stakeholders want it faster and cheaper. What patterns and strategies can you apply?
A: (1) Use smaller/faster models for routing and simple tool calls (not every step needs the most capable model). (2) Switch from ReAct to ReWOO or Plan-and-Execute for predictable tasks (5-10x token reduction). (3) Parallelize independent tool calls. (4) Cache common queries and tool results. (5) Set tighter iteration limits. (6) Use routing to handle simple queries without the full agent loop.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the Evaluator-Optimizer pattern and when is it most effective?
A: One LLM generates a response, another LLM evaluates it against quality criteria and provides feedback, then the generator revises. This loop continues until the evaluator is satisfied. Most effective when: clear evaluation criteria exist, iterative refinement demonstrably improves output quality (writing, code generation, analysis), and quality justifies the additional latency and cost.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four common multi-agent topologies and when would you use each?
A: (1) **Sequential pipeline** (A->B->C) -- assembly line for staged processing. (2) **Hierarchical** -- manager delegates to workers, good for complex task decomposition. (3) **Decentralized/swarm** -- peer-to-peer communication, no coordinator, good for distributed problem-solving. (4) **Debate** -- agents argue different positions, a judge synthesizes, good for analysis requiring multiple perspectives.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the CodeAct pattern and what are its unique risks?
A: CodeAct has agents write and execute code (Python, SQL) to solve problems, with a Reason -> Code Generation -> Sandboxed Execution -> Observe/Debug loop. Unique advantage: can solve novel computational problems through custom code. Unique risk: **security** -- requires strict sandboxing to prevent malicious or unintended code execution. Also high cost on failed iterations when code errors compound.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What makes coding agents particularly effective compared to other agent applications?
A: Three factors: (1) **Verifiable solutions** -- automated tests provide objective success criteria. (2) **Natural feedback loops** -- the edit-compile-test cycle gives clear signals. (3) **Well-defined problem space** -- programming tasks have measurable outcomes and structured error messages that guide self-correction. This contrasts with open-ended tasks like creative writing where evaluation is subjective.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You are deploying an agent to production for the first time. List the 5 most critical guardrails to put in place.
A: (1) **Max iteration limits** -- prevent runaway loops and cost explosions. (2) **Human-in-the-loop** for high-stakes actions (money transfers, data deletion, customer contact). (3) **Comprehensive logging** -- log every thought, action, and observation for debugging. (4) **Gradual rollout** -- internal users first, then small traffic %, then full. (5) **Evaluation datasets** with regression tests -- validate agent behavior against known good answers before each deployment.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the Reflexion pattern and when should you use it vs when should you avoid it?
A: Reflexion is a self-improving loop: act -> evaluate -> self-reflect -> retry with accumulated feedback in working memory. **Use when:** success criteria are verifiable (unit tests, factual checks, heuristic scores). Coding tasks are ideal. **Avoid when:** you cannot automatically evaluate correctness -- without reliable scoring, the reflection loop learns nothing. Multi-Agent Reflexion (MAR) extends this with agent debate but costs ~3x more.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is MCP (Model Context Protocol) and why is it called "USB-C for AI"?
A: MCP is Anthropic's open standard for connecting LLMs to external tools and data sources. It uses a client-server model: the agent is the MCP client, tools are MCP servers. Like USB-C provides a universal connector for hardware, MCP provides a universal interface for tools -- write a tool once as an MCP server, and any MCP-compatible agent can use it without custom integration. This future-proofs tool investments across frameworks and models.

### Card 21
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four layers of a production guardrails architecture, and why must the most reliable guardrails be in code rather than prompts?
A: Layers: (1) Input validation -- schema checks, PII detection, injection defense. (2) Tool-level controls -- rate limits, allowed actions, parameter bounds. (3) Output filtering -- toxicity, hallucination detection, format checks. (4) Human escalation -- confidence thresholds, risk routing. Prompt-based guardrails can be circumvented (prompt injection, model drift). Code-level guardrails (API permissions, schema enforcement) provide deterministic guarantees that cannot be bypassed by the LLM.

### Card 22
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is session tainting and why is it important for agent safety?
A: Session tainting means that once an agent encounters an edge case or low-confidence situation, the **entire session** is flagged for human review -- not just the single decision. This prevents cascading errors: a bad intermediate decision can corrupt subsequent steps that individually look fine. Without session tainting, you might catch the triggering error but miss the downstream damage it caused.

### Card 23
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is LATS (Language Agent Tree Search) and what problem does it solve that ReAct cannot?
A: LATS combines planning with Monte Carlo Tree Search to explore multiple reasoning paths simultaneously. While ReAct commits to a single trajectory (and may get stuck), LATS selects promising nodes, expands candidates, evaluates them, and backpropagates scores. When one path fails, it backtracks. This makes it significantly more robust for complex reasoning (math, programming contests) but much more expensive due to branch exploration.

### Card 24
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What five elements should every agent execution trace contain for production observability?
A: (1) **Span tree** -- nested spans for each LLM call, tool call, and decision point. (2) **Input/output pairs** -- full prompts and responses at each step. (3) **Token usage and cost** -- per-step and aggregate. (4) **Latency breakdown** -- LLM inference time vs tool execution time. (5) **Decision audit** -- reasoning for why the agent chose action A over B. Tools: Langfuse (open-source, self-hosted), LangSmith (LangChain native, near-zero overhead), AgentOps (multi-agent focus).

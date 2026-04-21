---
topic: "system-design-ai-systems"
domain: "ai-engineering"
created: "2026-03-24"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the four stages of the model steering pipeline in an AI platform, and what does each stage determine?
A: **Track** (WHERE: lane, queue, priority), **Guard** (WHAT IS ALLOWED: input validation, tool permissions, budget), **Hint** (WHAT SHOULD HAPPEN: guidance, nudges, formatting), and then the **Agent Loop** executes. Guards also run post-loop on output. Track routes, Guard enforces, Hint guides.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the critical difference between a Guard and a Hint in the steering pipeline?
A: **Guards block** -- they enforce hard constraints (reject disallowed tools, block budget overruns, filter toxic output). **Hints guide** -- they inject soft suggestions (budget warnings, formatting preferences, skill nudges). Mixing them causes either false blocks (treating guidance as policy) or ignored violations (treating policy as suggestion).

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: In a multi-tenant AI platform, why must every database query include `WHERE tenant_id = $N` rather than relying on application-layer checks?
A: Application-layer checks are a single point of failure -- one missed check exposes all tenant data. Query-level scoping ensures data isolation is enforced at the database layer regardless of which code path executes. It also enables database-level optimizations (indexes on tenant_id) and makes it impossible for a bug in business logic to leak cross-tenant data. Defense in depth.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three agent lifecycle states and their approximate monthly costs? Why does this matter?
A: **Active** (~$5/mo): pod running, volume attached. **Paused** (~$1.60/mo): pod terminated, volume retained (68% savings). **Archived** (~$0.50/mo): snapshot taken, volume deleted (90% savings). It matters because most agents are idle most of the time -- auto-transitioning idle agents saves massive infrastructure cost at scale.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Why should you use gVisor or Kata Containers for agent sandboxes instead of standard Docker containers?
A: Standard containers share the host kernel with all other containers. An agent that executes arbitrary tool calls or generated code could exploit a kernel vulnerability to escape the container and access other tenants' workloads. gVisor intercepts syscalls in user space (lighter, 10-30% overhead). Kata runs a dedicated microVM kernel per container (stronger isolation, ~200ms boot). Both prevent kernel-level escape.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: Your AI platform has 200 tenants. Tenant A runs a batch job that spawns 50 concurrent agent sessions. Interactive users on Tenants B and C start experiencing 30-second response delays. What architectural pattern prevents this?
A: **Lane-based scheduling.** Batch jobs go to the Team Lane (capacity 100) while interactive requests go to the Main Lane (capacity 30). Each lane has independent capacity, so Tenant A's batch cannot starve Tenants B and C's interactive sessions. Additionally, per-tenant fair-share allocation within each lane prevents one tenant from monopolizing even the batch lane.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the warm pool pattern and what problem does it solve?
A: A warm pool maintains pre-created, generic sandbox pods ready for immediate assignment. Without it, creating a new agent requires pod scheduling + volume provisioning (10-30 seconds). With a warm pool, the controller claims a ready pod and assigns it to the new agent in under 1 second. Implemented via a WarmPool CRD that maintains a target count of ready pods.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Why do DM (direct message) sessions use serial execution (max 1 concurrent) while Group sessions allow parallel (max 3)?
A: DM sessions are stateful conversations where each message depends on the previous response. Parallel execution would cause race conditions -- two messages processed simultaneously could both read the same context state and produce conflicting updates. Group sessions involve multiple independent users, so limited parallelism (max 3) is safe because each user's message can be processed against the shared context without conflicting with others. The cap at 3 prevents context corruption from too many simultaneous writes.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is adaptive throttling in the lane scheduler, and what threshold triggers it?
A: When an agent's context usage exceeds **60%** of its maximum context length, the scheduler reduces that agent's effective lane capacity. The formula: `effectiveCapacity = laneCapacity * (1.0 - contextUsage)`. This prevents a single long-running conversation from consuming all capacity in its lane, and naturally slows down agents that are approaching context limits -- giving them time to wrap up rather than hitting a hard wall.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Name the 8 hint types in the guidance injection system and their injection points.
A: 1. **Budget Hints** (system prompt) 2. **Output Truncation** (tool result) 3. **Skill Evolution Nudges** (LLM iteration) 4. **Team Progress Nudges** (system prompt) 5. **Sandbox Hints** (system prompt) 6. **Channel Formatting** (LLM iteration) 7. **Task Creation Guidance** (tool result) 8. **System Prompt Reminders** (every N iterations). Three injection phases: system prompt, LLM iteration, tool result processing.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Gotcha: What happens if you forget to scope MCP server connections per tenant in a multi-tenant AI platform?
A: Tenant A's agents could access Tenant B's MCP servers -- meaning Tenant A could read Tenant B's databases, files, or APIs through the MCP tool interface. MCP servers often have broad access (filesystem, database queries, API calls), so cross-tenant MCP access is essentially a full data breach. Each tenant must have their own `mcp_server_configs` table entries, and the agent runtime must only connect to MCP servers authorized for that tenant.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does semantic caching work for LLM calls, and what hit rate is typical?
A: Hash the combination of system prompt + recent messages to create a cache key. When a near-identical request comes in (same prompt structure, similar user input), serve the cached response instead of making a new LLM call. Typical hit rates are **15-30%** for enterprise platforms, mostly from repeated queries (status checks, common questions, re-asked questions with slight rephrasing). Use embedding similarity with a threshold rather than exact hash matching for better coverage.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Compare network isolation approaches: what should an agent sandbox whitelist for egress vs. what should be blocked?
A: **Whitelist (allow):** API gateway (internal), LLM proxy (internal), and any explicitly configured external endpoints per tenant config. **Block (default deny everything else):** direct internet access, other pods in the cluster, internal services not in the whitelist, DNS resolution for unauthorized domains. Zero-trust: all connections explicitly allowed, never implicitly permitted. Implemented via Kubernetes NetworkPolicy with egress rules.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: You are designing the data model for a new AI platform. A PM asks: "Should we use a shared database with row-level isolation or database-per-tenant?" What is your decision framework?
A: **Shared DB with row-level isolation** when: < 100 tenants, no strict compliance requirements, need fast iteration, tenants have similar data volumes. **DB-per-tenant** when: enterprise customers require contractual data isolation, regulatory compliance (HIPAA, SOC2) demands physical separation, tenants have vastly different data volumes, or you need per-tenant backup/restore. Start shared, migrate high-value enterprise tenants to dedicated databases. The hybrid approach is common.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the connection abstraction pattern and why is it critical for AI platforms?
A: A unified `Connection` interface that all transport types implement (HTTP, WebSocket, Slack, Dashboard). Each exposes `Send()`, `Receive()`, `TenantID()`, `ChannelType()`, `SessionID()`. Critical because: (1) the agent loop should not care HOW the user is connected, (2) channel-specific formatting is handled by hints not business logic, (3) adding a new channel (e.g., Discord) means implementing one interface, not changing agent code, (4) session management is transport-agnostic.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is model routing and when should you implement it?
A: Model routing uses a classifier (heuristic or small model) to decide which LLM handles each request. Simple tasks (classification, extraction, formatting) go to cheap models (Haiku, GPT-4o-mini at ~$0.15/1M tokens). Complex tasks (multi-step reasoning, code generation, analysis) go to expensive models (Opus, GPT-4 at ~$15/1M tokens). Implement when LLM costs exceed ~$1K/month. A 100x price difference between tiers means even a 30% routing rate to cheap models saves significantly.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Gotcha: Why is "System Prompt Reminders" one of the 8 hint types, and what failure mode does it prevent?
A: In long conversations (many iterations), LLMs exhibit **instruction drift** -- early system prompt instructions get diluted as the context fills with conversation turns. The model gradually "forgets" its original instructions. System Prompt Reminders re-inject critical instructions every N iterations (e.g., every 5 tool calls). Without this, an agent that starts as a careful code reviewer might drift into generating code instead of reviewing it after 20+ iterations.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How do the four scheduling lanes (Main, Subagent, Team, Cron) map to real workload types in an AI agent platform?
A: **Main (30):** User sends a chat message, expects a response in seconds. Interactive, highest priority. **Subagent (50):** An agent delegates a subtask to another agent (e.g., "research this while I code"). Agent-to-agent, medium priority. **Team (100):** Background workflows like "review all PRs from this week." Large capacity, lower priority. **Cron (30):** Scheduled tasks like daily standup summaries, weekly reports. Predictable, lowest priority. Numbers are max concurrent executions per lane.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: An agent is generating a code review. The `ShellDenyGuard` blocks the agent from running `curl https://external-api.com/data`. The agent then asks the LLM to use a Python script to make the same HTTP call. Does ShellDenyGuard catch this? What additional pattern is needed?
A: No. ShellDenyGuard only blocks direct shell commands. A Python script using `requests.get()` or `urllib` bypasses it entirely. You need **network-level isolation** (Kubernetes NetworkPolicy blocking egress to unauthorized endpoints) as the defense-in-depth layer. The guard is application-level; the network policy is infrastructure-level. Both are needed -- the guard catches the obvious case fast, the network policy catches all evasion attempts.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three main cost levers for AI platform optimization, and which typically has the highest impact?
A: 1. **Compute lifecycle management** (Active/Paused/Archived states, warm pools) -- saves 68-90% on idle agents. 2. **LLM call optimization** (semantic caching, model routing, context pruning) -- directly reduces the dominant cost. 3. **Per-tenant budget enforcement** (daily/monthly caps, overage alerts). **LLM API calls** are typically 80%+ of total cost, so LLM call optimization has the highest absolute impact. But lifecycle management has the highest percentage savings for compute specifically, and it is the easiest to implement first.

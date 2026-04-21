---
topic: "observability-sre-practices"
domain: "devops"
created: "2026-03-24"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three pillars of observability, and what question does each answer?
A: **Logs** -- "What happened?" (discrete events with context). **Metrics** -- "How is the system performing?" (numeric measurements over time: counters, gauges, histograms). **Traces** -- "Where is the bottleneck?" (request flow across services as a tree of spans). All three must be correlated via trace_id.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the RED method, and when do you apply it?
A: RED = **Rate** (requests/sec), **Errors** (failed requests/sec), **Duration** (latency distribution p50/p95/p99). Apply it to every **request-driven service** (APIs, LLM endpoints). It measures how well your service handles user-facing traffic.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the USE method, and how does it differ from RED?
A: USE = **Utilization** (% capacity in use), **Saturation** (work queued/waiting), **Errors** (resource errors). Apply it to **infrastructure resources** (CPU, memory, GPU, disk). RED measures service behavior; USE measures resource health. Use both together for complete coverage.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Explain the relationship between SLI, SLO, SLA, and error budget with a concrete example.
A: **SLI** = measurement (availability = 99.92%). **SLO** = target (availability >= 99.9% over 30 days). **SLA** = contract with consequences (if below 99.5%, customer gets credit). **Error budget** = 1 - SLO = 0.1% = 43.2 minutes of allowed downtime per month. The error budget is "permission to fail" that balances reliability with shipping speed.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is burn rate alerting, and what are the recommended thresholds for a 30-day SLO window?
A: Burn rate measures how fast the error budget is consumed relative to the SLO. A burn rate of 1 means budget exhausts exactly on schedule. Recommended multi-window thresholds: **Critical (page):** 14.4x over 1h (budget gone in ~2 days). **Warning (ticket):** 6x over 6h (budget gone in ~5 days). **Info (dashboard):** 3x over 3d (budget gone in ~10 days). Each uses a short confirmation window to prevent false alarms.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Why should you alert on symptoms (SLO burn rate) rather than causes (CPU > 80%)?
A: Cause-based alerts produce **false positives** (CPU at 85% but service is fine) and **miss real issues** (service broken but CPU is normal). Symptom-based alerts directly measure user impact. If the error budget is burning fast, users are definitely affected -- regardless of the root cause. You investigate causes after the symptom alert fires.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three main components of OpenTelemetry, and how do they fit together?
A: 1. **SDK** -- Instruments your code. Auto-instrumentation for HTTP/gRPC/DB, manual instrumentation for business logic. 2. **Collector** -- Receives, processes (batching, sampling), and exports telemetry. Runs as DaemonSet on K8s. 3. **Exporters** -- Ship data to backends via OTLP protocol (gRPC port 4317, HTTP port 4318). Flow: Your Service (SDK) -> Collector -> Backends (Prometheus, Loki, Tempo).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the difference between head-based and tail-based trace sampling? Which is better for AI services?
A: **Head-based**: Decision made at trace start (random %). Simple but misses rare errors. **Tail-based**: Decision made after trace completes, so you can keep all errors and slow traces while sampling normal ones. **Tail-based is better for AI services** because LLM errors are rare but expensive. Rule: keep 100% errors + traces > 2x p95 latency, sample 10% of normal traces.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Your LLM service has a 99.9% availability SLO (30-day window). It is March 15th and you have used 60% of your error budget. A PM wants to ship a risky new feature. What do you do?
A: **Proceed with caution.** You have 40% budget remaining with 15 days left -- roughly on track. However, 60% consumed in 15 days means you are burning slightly faster than sustainable (burn rate ~1.2x). Ship the feature with **progressive rollout**: canary at 1-5% with automated SLO monitoring, and set an automatic rollback trigger if burn rate exceeds 6x during rollout. This balances velocity with remaining budget.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the components of the LGTM stack, and what signal does each handle?
A: **L**oki = Logs (label-based indexing, cost-efficient). **G**rafana = Visualization (dashboards, alerting UI, data source federation). **T**empo = Traces (distributed tracing backend, accepts OTLP/Jaeger/Zipkin). **M**imir = Metrics (horizontally scalable long-term Prometheus storage). Deployed on K8s with Helm charts. Prometheus can replace Mimir for smaller deployments.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a blameless postmortem, and what are its essential sections?
A: A postmortem that focuses on **systems and processes, not individuals**, conducted within 48 hours of a significant incident. Essential sections: 1. Summary (what happened, impact). 2. Timeline (UTC, key events from detection to resolution). 3. Root cause (using Five Whys). 4. What went well. 5. What went wrong. 6. Action items (with owner, priority, due date). 7. Lessons learned. The goal is systemic improvement, not blame.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the role of the Incident Commander (IC), and what should they NOT do?
A: The IC coordinates the incident response for SEV1/SEV2 incidents. They: assign roles, track progress, communicate status updates (to stakeholders, status page), make decisions about mitigation approaches, and manage the timeline. **The IC should NOT debug the problem themselves.** They delegate technical investigation to engineers while maintaining the big picture and keeping communication flowing.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is "toil" in SRE, and what is the target ratio?
A: Toil is manual, repetitive, automatable work that scales linearly with service size and has no lasting value. Examples for AI services: manually restarting stuck agent workers, manually updating model configs, manually checking cost dashboards. **Target: < 50% toil, > 50% engineering work.** If an oncall engineer spends most of their time on toil, the service needs automation investment.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does Langfuse differ from standard observability tools like Grafana/Prometheus for monitoring LLM services?
A: Standard tools track infrastructure metrics (latency, error rate, CPU). Langfuse adds **AI-specific observability**: prompt versioning and management, token-level cost tracking per request, evaluation scoring (quality metrics), multi-turn conversation tracing, input/output capture for debugging. It is purpose-built for the LLM layer. Use both: LGTM for infrastructure health + Langfuse for AI-specific quality and cost visibility.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when defining SLOs for AI/LLM services compared to traditional APIs?
A: Setting latency SLOs too tight. Traditional APIs target p99 < 200-500ms, but LLM calls inherently take 1-10 seconds. A realistic SLO for a chat API is **p99 < 5s** (single LLM call) or **p95 < 30s** (multi-step agent). Another mistake: only measuring availability and latency. AI services also need **quality SLOs** (e.g., >85% of responses pass automated eval) because an LLM can return 200 OK with a hallucinated answer.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You see an alert: "Agent loop exceeded 50 iterations." What is your investigation and mitigation approach?
A: 1. **Check traces** in Tempo/Jaeger for the offending request -- look at the span hierarchy to see which tool calls are repeating. 2. **Check logs** for the agent's reasoning at each step -- is it stuck in a retry loop or genuinely planning new steps? 3. **Immediate mitigation**: kill the running agent task if still active (it is burning tokens). 4. **Root cause**: often a prompt issue causing the agent to loop on ambiguous inputs, or a tool returning errors that the agent keeps retrying. 5. **Fix**: adjust prompt, add explicit max iteration limits in code, add circuit breaker for failing tools.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the OTel GenAI semantic conventions for tracing LLM calls? Name 5 key attributes.
A: 1. `gen_ai.system` -- provider name (e.g., "openai", "anthropic"). 2. `gen_ai.request.model` -- requested model (e.g., "gpt-4o"). 3. `gen_ai.response.model` -- actual model used. 4. `gen_ai.usage.prompt_tokens` -- input token count. 5. `gen_ai.usage.completion_tokens` -- output token count. Also: `gen_ai.request.temperature`, `gen_ai.operation.name` ("chat"), `gen_ai.agent.name` for agent spans. These are experimental (v1.37+) but widely adopted.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How do you correlate logs, metrics, and traces in Grafana? What is the key linking field?
A: The key linking field is **trace_id**. Every log line and span must carry the same trace_id. In Grafana: configure Tempo with `tracesToLogsV2` (link traces to Loki logs filtered by trace_id) and `tracesToMetrics` (link traces to Prometheus metrics). Workflow: see anomaly in metrics dashboard -> click "Explore" to find traces in that time window -> click a trace to see spans -> click a span to see correlated logs in Loki.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the difference between SRE, DevOps, and Platform Engineering?
A: **DevOps** is a cultural movement -- "everyone owns production," break silos between dev and ops. **SRE** is a specific discipline with quantitative reliability targets -- uses error budgets, SLOs, and engineering practices to balance reliability vs velocity. **Platform Engineering** builds internal platforms so product teams self-serve infrastructure. Relationship: DevOps is the "why" (culture), SRE is the "what" (practices and targets), Platform Engineering is the "how" (tooling and self-service).

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You are choosing between self-hosted LGTM stack and Datadog for your AI startup (5 engineers, 3 production services on K8s). What do you recommend and why?
A: For a 5-person team, **Datadog** (or Grafana Cloud) is likely the better choice despite higher cost. Reasons: 1. Operating LGTM stack is significant toil -- upgrades, scaling, storage management -- that a small team cannot afford. 2. Datadog has built-in LLM observability features. 3. Engineering time is more expensive than SaaS fees at this scale. **Switch to self-hosted LGTM when**: you hit $5K+/month in Datadog bills, you need data sovereignty, or you have a dedicated platform team. Start managed, migrate when the cost-benefit flips.

---
topic: "chaos-engineering-resilience-testing"
domain: "devops"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the definition of Chaos Engineering according to principlesofchaos.org?
A: Chaos Engineering is the discipline of experimenting on a system in order to build confidence in the system's capability to withstand turbulent conditions in production. The key word is "confidence" -- it produces evidence, not guarantees.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a steady-state hypothesis and why is it essential to chaos experiments?
A: A steady-state hypothesis defines measurable system outputs that indicate normal behavior (e.g., p99 latency < 200ms, error rate < 0.1%). It is essential because without it, you have no way to determine whether an injected fault actually degraded the system -- you need a quantifiable baseline to compare against.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is "blast radius" in chaos engineering, and what are four ways to control it?
A: Blast radius is the scope of potential impact if an experiment causes unintended harm. Control it through: (1) Environment -- start in staging before production, (2) Scope -- target one pod/node/AZ, not everything, (3) Traffic percentage -- experiment on a small % of traffic first, (4) Duration -- keep experiments short (30s-5min), and always have a kill switch.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Chaos Mesh differ from LitmusChaos in architecture and approach?
A: Both are CNCF Kubernetes-native tools using CRDs, but they differ in key ways. Chaos Mesh uses a Controller Manager + privileged DaemonSet (Chaos Daemon) that enters target pod namespaces to inject faults at the kernel level. LitmusChaos uses ChaosEngine/ChaosExperiment CRDs with a public ChaosHub of predefined experiments and emphasizes CI/CD integration. Litmus has a steeper learning curve but offers a broader experiment library across cloud providers.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team wants to start chaos engineering but has no observability in place (no metrics, no distributed tracing). What should you do first and why?
A: Do NOT start chaos experiments yet. First establish observability -- metrics (Prometheus/Datadog), logging (structured logs), and tracing (Jaeger/OpenTelemetry). Without observability, you cannot define a steady-state hypothesis, observe experiment effects, or distinguish between experiment-induced failures and pre-existing issues. Chaos engineering without observability is just breaking things randomly.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five principles of chaos engineering from principlesofchaos.org?
A: (1) Build a hypothesis around steady-state behavior -- focus on measurable outputs. (2) Vary real-world events -- simulate actual failures prioritized by frequency/impact. (3) Run experiments in production -- staging cannot replicate real conditions. (4) Automate experiments to run continuously -- manual tests do not scale. (5) Minimize blast radius -- start small with kill switches.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when defining steady-state metrics for a chaos experiment?
A: Using binary "service is up/down" instead of quantifiable metrics. A service can be "up" but returning 30% errors or responding with 5-second latency. Good steady-state metrics are specific and measurable: p99 latency < 200ms, error rate < 0.1%, throughput > 5000 req/s. Another gotcha is measuring averages instead of percentiles -- averages hide tail latency problems.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You run a pod-kill experiment against your payment service (3 replicas). During the experiment, error rate spikes from 0.05% to 12% for 45 seconds. What does this tell you and what should you investigate?
A: This reveals a resilience gap. With 3 replicas, killing one pod should cause zero or near-zero customer impact if load balancing and health checks are configured correctly. Investigate: (1) Are readiness probes configured so traffic stops routing to the terminating pod immediately? (2) Is the load balancer draining connections gracefully? (3) Are there in-flight requests being dropped without retry? (4) Is the replacement pod starting fast enough? The 45-second spike suggests connection draining or health check intervals need tuning.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When would you choose Gremlin (commercial) over Chaos Mesh (open source)?
A: Choose Gremlin when: (1) You need a managed SaaS experience without operating your own chaos platform, (2) Your team needs built-in safety controls, permissions management, and audit trails, (3) You target non-Kubernetes infrastructure (VMs, bare metal), (4) You want vendor support and guided attack recommendations. Choose Chaos Mesh when: you are Kubernetes-native, want free/open-source, need deep CRD integration, or want to customize experiments with K8s-native tooling.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four roles needed during a Game Day, and what does each do?
A: (1) **Experiment Lead** -- triggers faults, controls blast radius, decides when to abort. (2) **Observers** -- monitor dashboards, capture system behavior and anomalies. (3) **Incident Commander** -- coordinates response if the experiment causes unintended impact, makes escalation calls. (4) **Scribe** -- documents findings, timestamps, and observations in real time for the post-mortem.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Netflix's ChAP (Chaos Automation Platform) integrate chaos into their deployment pipeline?
A: ChAP runs chaos experiments on every deployment using a canary setup. The canary version receives fault injection while the baseline version does not. Metrics from both are compared automatically. If the canary (under chaos) performs similarly to the baseline, the deployment is promoted. If the canary degrades significantly, the deployment is rolled back. This makes resilience validation a continuous, automated gate -- not a periodic manual exercise.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What five categories of fault injection exist, and give one example for each?
A: (1) **Infrastructure** -- kill a pod or VM (tests redundancy/auto-scaling). (2) **Network** -- inject 500ms latency (tests timeouts, circuit breakers). (3) **Application** -- CPU/memory stress (tests resource limits, back-pressure). (4) **State** -- database failover (tests data consistency, fallback behavior). (5) **Dependency** -- block a third-party API (tests bulkheads, fallback paths).

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your CI/CD pipeline includes chaos experiments in staging. A developer complains that the chaos step adds 10 minutes to every build and sometimes fails the pipeline for "false positives." How do you address this?
A: Several approaches: (1) Run chaos experiments only on the main/release branch, not every feature branch push. (2) Run a subset of fast experiments (pod-kill, basic network tests) on every build, and the full suite on a nightly schedule. (3) Tune steady-state thresholds to avoid flaky failures -- if your threshold is too tight, normal variance triggers false positives. (4) Run chaos experiments in parallel with other post-deploy validation. (5) Create a separate "resilience gate" stage that runs asynchronously and reports results without blocking merges.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between chaos engineering and traditional fault tolerance testing?
A: Traditional fault tolerance testing verifies known failure modes ("if DB goes down, does the app show the cached version?") with predetermined pass/fail criteria. Chaos engineering explores unknown failure modes by forming hypotheses about steady-state behavior and running experiments to disprove them. The goal is discovery -- finding unexpected weaknesses -- not verification of known requirements. Chaos experiments often reveal emergent behaviors from complex system interactions that no one anticipated.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the recommended progression for adopting chaos engineering in an organization (maturity levels)?
A: Level 0: No chaos engineering. Level 1: Ad hoc manual experiments in staging. Level 2: Automated experiments in staging, manual in production. Level 3: Automated experiments in production with blast radius controls and kill switches. Level 4: Continuous chaos integrated into CI/CD pipeline plus regular game days. Level 5: Chaos engineering drives architecture decisions (Netflix/Google level).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In Chaos Mesh, what are the three core components and what role does each play?
A: (1) **Kubernetes API Server** with CRDs (PodChaos, NetworkChaos, IOChaos, etc.) -- defines experiments as K8s resources. (2) **Chaos Controller Manager** -- watches CRDs and orchestrates experiments via controllers (Workflow Controller, Scheduler Controller, fault-type controllers). (3) **Chaos Daemon** -- runs as a privileged DaemonSet, enters target pod namespaces, and manipulates network, filesystem, and kernel to inject actual faults.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why do the principles of chaos engineering emphasize running experiments in production rather than only in staging?
A: Production has unique characteristics that staging cannot replicate: real traffic patterns and volumes, actual data distributions, production infrastructure configuration (which may have drifted from staging), real third-party dependency behavior, and genuine resource contention. A system that survives chaos in staging may still fail in production because the failure mode only emerges under real-world conditions. The key is to run production experiments with strict blast radius controls.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A stakeholder says "We already have unit tests, integration tests, and load tests. Why do we need chaos engineering too?" How do you respond?
A: Each testing type covers different failure dimensions. Unit/integration tests verify functional correctness (does the code do what it should?). Load tests verify performance under expected traffic. Chaos engineering verifies resilience under failure conditions -- what happens when things go wrong in ways nobody planned for. It answers questions like: "What if a downstream service is slow instead of down?" or "What if one AZ loses connectivity?" These are emergent behaviors in distributed systems that cannot be caught by functional or load tests alone.

---
topic: "microservices-vs-monolith-architecture"
domain: "system-design"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Conway's Law, and what is its practical implication for architecture decisions?
A: Conway's Law states that systems reflect the communication structure of organizations that design them. Practical implication: your architecture will mirror your org chart whether you intend it or not. If you split code into microservices but have a single team, you will create a distributed monolith. Use the Inverse Conway Maneuver — deliberately structure teams to encourage the desired architecture.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a bounded context in DDD, and why is it NOT the same as a microservice?
A: A bounded context is a semantic boundary where a domain model is consistent and unambiguous (e.g., "Customer" means different things in billing vs. shipping contexts). It is NOT a microservice because: (1) a single bounded context may contain multiple services, (2) multiple bounded contexts may live in one deployable unit (modular monolith), and (3) how bounded contexts map to deployable services depends on non-functional requirements, team structure, and scaling needs.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your startup has 8 engineers and a product that is 6 months old. The CTO wants to adopt microservices "to scale properly." What is your recommendation and why?
A: Recommend a monolith or modular monolith. Reasons: (1) Research shows microservices benefits only appear with 10-15+ developers — 8 engineers will experience net productivity loss. (2) At 6 months, domain boundaries are not well understood; premature decomposition locks you into wrong boundaries. (3) No platform team to absorb operational overhead. (4) A well-structured modular monolith can be decomposed later when genuine scaling needs and stable boundaries emerge.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the Strangler Fig migration pattern work? What are the key steps?
A: Named by Martin Fowler after Australian strangler fig trees. Steps: (1) Identify a bounded context to extract. (2) Build new service alongside the running monolith. (3) Place a facade/API gateway in front of both. (4) Route traffic for the extracted context to the new service. (5) Verify new service is stable in production. (6) Remove old code from monolith. (7) Repeat for the next bounded context. Key principle: never do a big-bang rewrite — incremental extraction with the monolith running throughout.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Saga pattern, and what critical guarantee does it lack compared to ACID transactions?
A: The Saga pattern coordinates distributed transactions across microservices as a sequence of local transactions, each with a compensating transaction for rollback. It provides ACD (Atomicity, Consistency, Durability) but lacks Isolation. This means concurrent sagas can read intermediate/uncommitted state from other sagas, leading to data anomalies. Countermeasures include semantic locks, commutative updates, and optimistic/pessimistic concurrency controls.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the two Saga coordination approaches, and when would you choose each?
A: **Choreography**: Services communicate via events without a central controller. Best for simple flows (3-4 steps), promotes loose coupling, but becomes hard to understand as the flow grows. **Orchestration**: A central orchestrator tells each participant what to do. Best for complex flows (5+ steps) or when you need clear visibility into the process state. Trade-off: choreography is more decoupled but harder to debug; orchestration is more coupled but provides a single place to see the workflow.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What happened when Amazon Prime Video moved from microservices to a monolith, and what is the real lesson?
A: Prime Video's Video Quality Analysis team replaced a Step Functions + Lambda + S3 architecture with a single process, cutting costs by 90%. The real lesson is NOT "monoliths are better." It is: microservices were the wrong abstraction for a tightly-coupled data processing pipeline where components had no independent scaling needs. Adrian Cockcroft (ex-AWS VP) noted it was "a Step Functions-to-microservices story" — about choosing the right granularity, not rejecting microservices entirely.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four detection signals of a distributed monolith (the worst anti-pattern)?
A: (1) Lockstep deployments — deploying service A requires deploying service B. (2) Shared database schemas across services. (3) Chatty inter-service communication — more than 5 synchronous calls per request path. (4) Single team owns multiple services. A distributed monolith gives you all the complexity of microservices (network calls, distributed debugging, operational overhead) with none of the benefits (independent deployment, autonomous teams, fault isolation).

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How did Shopify approach modular monolith architecture, and why did they reject microservices?
A: Shopify evolved their massive Rails app into a modular monolith using Rails Engines as module boundaries. Each module (Checkout, Inventory, Payments) operates as if separate — no cross-module DB queries, strict interface boundaries — but deploys as a single artifact. They rejected microservices because: (1) distributed system complexity was too high, (2) they wanted a single test/deployment pipeline, (3) modules can be extracted later if genuine need arises. Result: handles 30TB/min on Black Friday with 3000+ engineers.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Inverse Conway Maneuver, and how does it relate to microservices adoption?
A: The Inverse Conway Maneuver deliberately structures teams to encourage the desired architecture (reversing Conway's Law from observation to strategy). For microservices: organize small, autonomous, stream-aligned teams that own a bounded context end-to-end (including data, deployment, and on-call). Each team should be able to ship independently. If you cannot restructure your org this way, microservices will fail — the code will split but ownership will not, creating a distributed monolith.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four team types in Team Topologies, and which are prerequisites for microservices?
A: (1) **Stream-aligned**: Own end-to-end delivery for a business capability. (2) **Platform**: Provide self-service infrastructure/tooling. (3) **Enabling**: Help stream-aligned teams adopt new capabilities. (4) **Complicated-subsystem**: Own complex technical domains. For microservices, you need: strong platform team (2-4 engineers minimum) + autonomous stream-aligned teams with full-stack ownership. Without the platform team, operational burden falls on product teams and kills velocity.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the most commonly underestimated cost category when adopting microservices?
A: **Cognitive load**. While infrastructure costs (3-5x) and staffing (platform team + salary premiums) are measurable, cognitive load is the biggest hidden cost. Developers must understand: service boundaries, API contracts, event flows, ownership models, failure modes, distributed tracing, and partial failure scenarios. This increases onboarding time, slows feature development, and creates coordination overhead. A single request traversing 10 services through queues and async events becomes guesswork to debug without robust tooling.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when defining microservice boundaries, and what should you do instead?
A: Common mistake: splitting by technical layer (UI service, business logic service, data service). This creates tight coupling between services because every feature requires changes across all layers. Instead: split by business capability (bounded context). Each service owns a vertical slice — its own UI/API, business logic, and data. This aligns with Conway's Law (one team per service), enables independent deployment, and reduces cross-service coordination.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: According to the 2025 CNCF survey, what percentage of organizations that adopted microservices have consolidated services back? What were the top reasons?
A: 42% have consolidated at least some services back into larger deployable units. Top reasons: (1) Debugging complexity — tracing issues across distributed services. (2) Operational overhead — CI/CD, monitoring, and deployment per service. (3) Network latency issues impacting user experience. This data supports the principle of starting simple and extracting services only when real constraints demand it.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You have a modular monolith and one module (Payments) needs to scale 100x more than others and requires PCI compliance isolation. What migration approach do you take?
A: Extract Payments as a standalone microservice using the Strangler Fig pattern: (1) Build the new Payments service alongside the monolith with its own PCI-compliant database. (2) Place an API gateway in front. (3) Gradually route payment traffic to the new service. (4) Keep the monolith handling all other domains. This is selective extraction — you do not need to go full microservices. Extract only the bounded contexts that have genuine, differentiated non-functional requirements (in this case: independent scaling + compliance isolation).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the three prerequisites you should validate before adopting microservices?
A: (1) **Platform engineering capability**: Can you fund 2-4 platform engineers? Microservices require CI/CD per service, service discovery, observability infrastructure, and deployment orchestration. (2) **Distributed tracing/observability**: Must be in place BEFORE splitting — not an afterthought. Need Jaeger/Zipkin/Datadog, log correlation, and metrics aggregation. (3) **Team autonomy**: Each service needs an owning team with full-stack capability that can deploy independently. Without these three, microservices will create more problems than they solve.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does data ownership work in a modular monolith vs. microservices?
A: **Modular monolith**: Logical separation — modules own their data conceptually (no cross-module DB queries), but may share a physical database. This allows ACID transactions across modules when needed. **Microservices**: Physical separation — each service has its own database. Cross-service consistency requires Saga pattern (eventual consistency). The modular monolith approach is simpler but creates extraction friction later. Microservices approach is harder but provides true isolation and independent scaling of data stores.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A team is experiencing slow deployments and merge conflicts in their monolith. Should they move to microservices?
A: Not necessarily. First diagnose the root cause: (1) If slow deployments are due to a large test suite, optimize tests or parallelize — this does not require microservices. (2) If merge conflicts are due to lack of module boundaries, adopt a modular monolith with clear ownership — cheaper than microservices. (3) If both issues persist AFTER modularizing, and different modules have genuinely different deployment cadences, THEN selectively extract the highest-churn modules. The key question: "Would splitting this out let a specific team ship faster without coordinating?" If yes, extract. If no, fix the monolith.

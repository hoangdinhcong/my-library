---
topic: "serverless-architecture-lambda-edge"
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

Q: What is the fundamental difference between how AWS Lambda and Cloudflare Workers handle execution environments?
A: AWS Lambda uses **Firecracker microVMs** — each concurrent invocation gets its own isolated VM, leading to cold starts when new VMs must boot. Cloudflare Workers use **V8 isolates** — many isolates share a single process, providing memory isolation without VM overhead. This is why Workers have near-zero cold starts but are limited to JS/Wasm with 128MB memory, while Lambda supports any runtime with up to 10GB memory.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five phases of an AWS Lambda cold start, and at which phase does a "warm" execution begin?
A: 1. **Provision** compute resources (microVM) 2. **Download** and extract deployment package 3. **Initialize runtime** (JVM, Node.js, Python interpreter) 4. **Execute initialization code** (imports, connections, SDK setup) 5. **Run handler function** — this is where warm execution starts. Warm invocations skip phases 1-4 entirely by reusing a frozen execution environment.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does AWS SnapStart reduce cold starts, and which runtimes does it support as of 2025?
A: SnapStart takes a **snapshot of the initialized execution environment** (after init code runs) and restores from that snapshot instead of re-initializing from scratch. It supports **Java** (original), **Python** (added November 2024), and **.NET 8** with Native AOT. It delivers 4-10x cold start improvement with minimal code changes — ideal for Java/Spring Boot apps that would otherwise have 1-5 second cold starts.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the cost crossover point between Lambda and containers, and what rule of thumb helps decide?
A: Lambda is cheaper when utilization is **below ~20-30%**. Above that, containers (especially with Reserved Instances or Savings Plans) win on raw compute cost. **Rule of thumb**: if your function runs >50% of the time, you are likely paying more than containers. If it runs <10% of the time, serverless is dramatically cheaper. Always factor in hidden container costs (ALB, NAT Gateway, CloudWatch, on-call burden).

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team runs a Java Lambda function with 2-second cold starts handling 1 million invocations/month. Since August 2025, what hidden cost should you be aware of?
A: **INIT phase billing**. AWS now charges for the initialization phase (cold start), not just handler execution time. With 2-second cold starts at 1M invocations, this adds approximately **$400-600/month** in INIT costs alone. Mitigation: enable SnapStart (reduces cold start to 200-500ms), switch to GraalVM Native Image (<100ms), or use a lighter runtime like Node.js/Rust.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare the P50 latency, cost at 10M requests/month, and best use case for Lambda vs. Cloudflare Workers vs. Vercel Edge Functions.
A: **Lambda**: P50 50-200ms, ~$17/10M req, best for deep AWS integration and complex backends. **Cloudflare Workers**: P50 10-30ms globally, ~$5/10M req, best for latency-critical API routes and middleware. **Vercel Edge Functions**: P50 20-50ms, ~$20/10M req, best for Next.js/SvelteKit deployments. Workers are 210% faster than Lambda@Edge because V8 isolates eliminate cold starts and run across 300+ PoPs.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "Lambda as orchestrator" anti-pattern, and what is the recommended alternative?
A: The anti-pattern is using a Lambda function to coordinate multiple steps (call Service A, wait, call Service B, handle errors, retry). Problems: Lambda has a 15-minute timeout, you pay for wait time, error handling is complex, and the function becomes a single point of failure. The alternative is **AWS Step Functions**, which provides state machines that orchestrate services with built-in retries, parallel execution, error handling, and can run for up to 1 year.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the two types of Step Functions workflows, and when would you choose each?
A: **Standard Workflows**: up to 1-year execution, exactly-once semantics, full audit history — use for order processing, ETL pipelines, human-approval workflows. **Express Workflows**: up to 5-minute execution, at-least-once semantics, 100K+ executions/second — use for high-throughput streaming data processing, IoT event handling, and real-time transformations where idempotency is handled at the application level.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when estimating ECS/Fargate costs, and by how much do teams typically underestimate?
A: Teams typically underestimate by **30-50%** because they only account for Fargate compute pricing (vCPU + memory per second). Hidden costs include: **ALB** running 24/7 (~$18/mo + data processing), **NAT Gateway** processing traffic (expensive at scale), **CloudWatch Logs** accumulating indefinitely, container image storage in ECR, and operational overhead (on-call, patching). This is important context when comparing against Lambda's all-inclusive per-invocation pricing.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are designing a system that processes user-uploaded images (resize, watermark, generate thumbnails). Should you use Lambda or containers? Justify your choice.
A: **Lambda is the better choice** for this workload. Reasons: (1) File processing is **event-driven** — triggered by S3 upload events, natural fit for Lambda. (2) Traffic is **bursty** — uploads spike unpredictably, Lambda scales automatically from zero. (3) Each task is **stateless and short-lived** — typically <30 seconds. (4) **Fan-out pattern** works well — S3 event triggers multiple Lambdas (resize, watermark, thumbnail) in parallel via EventBridge. Containers would make sense only if processing exceeds 15 minutes or needs >10GB memory.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four main sources of vendor lock-in in serverless, and which mitigation strategy addresses the most critical one?
A: The four sources: (1) **Function runtime API** (handler signatures, context objects), (2) **Event source integrations** (API Gateway, S3 triggers, EventBridge), (3) **State services** (DynamoDB, SQS, Step Functions), (4) **IAM and security model**. The most impactful mitigation is **hexagonal architecture** (ports & adapters) — keeping business logic in pure, portable modules with platform-specific code isolated in thin adapter layers. This addresses sources 1-3 by making the core logic vendor-agnostic.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the recommended cold start optimization priority order, from most to least impactful?
A: 1. **Use lightweight runtimes** (Rust < Go < Node.js < Python << Java — Rust/Go achieve <100ms). 2. **Minimize package size** (tree-shake, use Lambda layers for shared dependencies). 3. **Move init code outside the handler** (runs once per container lifecycle, not per invocation). 4. **Use Arm64/Graviton** (13-24% faster initialization + 20% cheaper). 5. **Enable SnapStart** (for Java, Python, .NET). 6. **Provisioned Concurrency** (last resort — eliminates cold starts but costs ~$44/mo per instance at 1GB).

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a "gotcha" about attaching Lambda functions to a VPC, and how has this improved?
A: Attaching Lambda to a VPC historically added **10+ seconds** to cold starts because Lambda had to create an Elastic Network Interface (ENI) for each execution environment. This was largely solved with **Hyperplane ENIs** (shared ENIs), reducing VPC cold start penalty to **under 1 second**. The gotcha remains: only attach Lambda to a VPC if you actually need to access VPC resources (RDS, ElastiCache, private APIs). If you only need internet access or public AWS services, stay out of the VPC — it still adds latency and complexity.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the Distributed Map feature in Step Functions change how you handle large-scale parallel processing?
A: Distributed Map enables processing **millions of items in parallel** directly within Step Functions, replacing custom fan-out code. Traditional Map states were limited to 40 concurrent iterations. Distributed Map can iterate over S3 objects or large datasets, launching thousands of parallel executions. Use case: processing millions of S3 objects (e.g., daily data transformation) — instead of writing custom SQS-based fan-out with Lambda consumers, you define it declaratively in the state machine.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You have a steady-state API handling 1000 req/s consistently 24/7. A colleague suggests migrating from ECS Fargate to Lambda. What is your recommendation and why?
A: **Keep it on ECS Fargate** (or consider EC2 with Reserved Instances). At 1000 req/s 24/7, this workload has very high utilization (~100%), well above the 20-30% crossover where containers become cheaper. Lambda would cost significantly more: ~2.6B invocations/month at $0.20/1M = $520 in request fees alone, plus GB-seconds. Fargate with reserved capacity or EC2 RIs would be a fraction of that. Lambda should be reserved for the bursty, event-driven parts of the system, not steady-state high-throughput APIs.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are Cloudflare Durable Objects, and what problem do they solve that standard serverless state stores do not?
A: Durable Objects provide **strongly consistent, single-threaded state** co-located with compute at the edge. Standard serverless state stores (KV, DynamoDB) are eventually consistent or require careful coordination for writes. Durable Objects solve the **coordination problem**: each object is a single-threaded actor that processes requests sequentially, making them ideal for real-time collaboration (document editing), rate limiting, leader election, and any use case needing strong consistency without a centralized database.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the key observability challenges specific to serverless (vs. containers), and what metrics should you always instrument?
A: Challenges: (1) Functions are **ephemeral** — no SSH, no persistent logs. (2) **Distributed traces** span many functions and services. (3) Cold starts create **latency variance** that obscures real performance. (4) Per-invocation billing requires **function-level cost attribution**. Always instrument: **duration** (P50/P99), **cold start frequency** (% of invocations), **error rate**, **concurrency utilization** (vs. limit), and **cost per function**. Use AWS X-Ray, Datadog Serverless, or OTEL-based solutions.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In a hybrid serverless + container architecture, how should you decide which workloads go where?
A: Use the **4-dimension framework**: (1) **Traffic pattern** — bursty/unpredictable goes to serverless, steady goes to containers, mixed uses both. (2) **Execution profile** — short stateless tasks (<1s) to serverless/edge, long-running (>15min) or GPU to containers. (3) **Latency requirements** — sub-50ms global needs edge functions, regional <200ms uses Lambda with provisioned concurrency. (4) **Team capacity** — small teams without SRE benefit from serverless ops reduction, mature platform teams choose based on workload fit. The core API typically runs on containers; webhooks, events, and scheduled tasks run on Lambda.

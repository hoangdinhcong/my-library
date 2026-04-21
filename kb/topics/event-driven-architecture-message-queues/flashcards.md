---
topic: "event-driven-architecture-message-queues"
domain: "system-design"
created: "2026-03-26"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What are the three types of events in event-driven architecture (per Martin Fowler), and when would you choose each?
A: **Event Notification** -- thin signal (just event type + ID), consumer must call back for details. Use when you want minimal coupling and consumers rarely need full data. **Event-Carried State Transfer** -- fat event with all data consumers need, no callbacks. Use when consumers need autonomy and low latency. **Event Sourcing** -- every state change stored as immutable event, state derived by replay. Use when you need audit trails, temporal queries, or the ability to rebuild state.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How does Kafka achieve exactly-once semantics? Name the three components.
A: 1) **Idempotent Producer** -- each producer gets a PID, each message gets a sequence number, broker deduplicates retries. 2) **Transactions** -- atomic writes across multiple topics/partitions via a transaction coordinator. 3) **Consumer read_committed isolation** -- consumers only see messages from committed transactions. The cost is a few ms of latency per transaction.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the difference between choreography and orchestration in the Saga pattern? When should you use each?
A: **Choreography** -- each service listens for events and autonomously decides what to do next. No central coordinator. Good for simple flows (2-3 steps). Risk: "event soup" as complexity grows. **Orchestration** -- a central coordinator tells each service what to do and manages compensation on failure. Better for 4+ steps, conditional logic, or complex rollback. Risk: single point of failure (mitigate with HA).

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Your team's Kafka consumers are falling behind (consumer lag growing). What are your options?
A: 1) **Add more consumers** to the consumer group (max = number of partitions). 2) **Increase partitions** on the topic to allow more parallelism (cannot decrease later). 3) **Optimize consumer processing** -- batch writes, reduce per-message overhead. 4) **Check for hot partitions** -- poor partition key causing uneven load. 5) **Scale vertically** -- faster consumer instances. Never use DLQ as a backpressure mechanism.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How does CQRS differ from a standard CRUD architecture, and why would you pair it with event sourcing?
A: In CQRS, the write model (commands) and read model (queries) are separate. The write side validates commands and emits events. The read side consumes events to build query-optimized projections. Pairing with event sourcing means the event log feeds the projections -- you can build multiple read models (SQL for search, Redis for real-time, Elasticsearch for full-text) from the same stream. Key benefit: scale reads and writes independently.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when publishing "UserUpdated" events, and how should you fix it?
A: **Publishing CRUD events instead of domain events.** "UserUpdated" does not convey business intent -- consumers cannot tell if the user changed their email, verified their phone, or updated their address. Fix: use domain events that express meaning -- "UserEmailVerified", "UserAddressChanged", "UserPhoneConfirmed". This is the CRUD-events-as-domain-events anti-pattern.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Compare Kafka and RabbitMQ in terms of broker intelligence model. Which is "smart broker" and which is "smart consumer"?
A: **RabbitMQ = smart broker / dumb consumer.** The broker handles routing (exchanges), delivery, acknowledgments, retry, and message TTL. **Kafka = dumb broker / smart consumer.** The broker is a distributed log. Consumers manage their own offsets, replay logic, and processing semantics. This difference drives when to use each: RabbitMQ for complex routing and task queues, Kafka for event streaming and replay.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: You are building a system where Service A must update its database AND publish an event atomically. How do you solve this?
A: Use the **Transactional Outbox Pattern**. Write the business data AND the event to an outbox table in the same database transaction. A separate process (outbox relay/CDC connector like Debezium) reads the outbox table and publishes events to the broker. This guarantees atomicity -- if the transaction commits, the event will eventually be published. If it rolls back, no event is published.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What are the four schema compatibility modes in Confluent Schema Registry, and which should you use in production?
A: **BACKWARD** (default) -- new schema can read old data. **FORWARD** -- old schema can read new data. **FULL** -- both backward and forward compatible. **NONE** -- no checking. In production, use **BACKWARD** or **FULL**. Rule: never remove required fields, always add defaults for new fields. NONE is dangerous because breaking changes silently corrupt consumers.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: You need to choose a message broker for a serverless AWS application that processes background jobs with strict ordering. Which do you pick and why?
A: **SQS FIFO queues + SNS** for fan-out. SQS FIFO guarantees ordering per message group ID and exactly-once processing. Zero operational overhead (fully managed). Trade-off: 300 msg/sec baseline (3,000 with batching) vs. SQS Standard's near-unlimited throughput. For strict ordering at AWS-native scale without managing Kafka clusters, FIFO SQS is the right call.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the "distributed monolith" anti-pattern in event-driven architecture?
A: Services communicate via events but are so tightly coupled to each other's schemas, timing, and event ordering that they cannot be deployed or scaled independently. It looks distributed but behaves like a monolith -- changing one service requires coordinated changes in others. Fix: use event-carried state transfer (fat events so services maintain local state), avoid temporal coupling, enforce schema compatibility rules, and ensure each service owns its data.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How does Uber's retry topic pattern work for handling failed messages?
A: Failed messages are published to **successive retry topics** with increasing delays. Main Topic -> Retry-1 (1 min delay) -> Retry-2 (10 min delay) -> DLQ (manual review). Each retry topic has its own consumer. This is **non-blocking** -- failures do not hold up the main consumer. The DLQ only receives messages after all retries are exhausted. Key: separate retryable (timeouts) from non-retryable (bad data) errors -- non-retryable go directly to DLQ.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the maximum consumer parallelism for a Kafka topic, and how do you increase it?
A: Maximum parallelism = **number of partitions** in the topic. Each partition is consumed by exactly one consumer within a consumer group. To increase parallelism, increase the partition count. Caveat: you **cannot decrease** partitions after increasing them, and existing messages will not be redistributed. Choose partition count carefully upfront based on expected throughput. Also: messages with the same key will no longer be colocated after repartitioning.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Compare Avro, Protobuf, and JSON Schema for event serialization. When would you pick each?
A: **Avro** -- binary encoding, schema stored in registry (not in message), built for schema evolution. Best for Kafka/data pipelines. **Protobuf** -- binary encoding, uses .proto files, field tags enable evolution, great cross-language support. Best for gRPC + event systems. **JSON Schema** -- text encoding (verbose), human-readable, optional schema validation. Best for REST APIs and debugging. For high-throughput Kafka systems, Avro or Protobuf. For developer experience and debugging, JSON Schema.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How do event-driven architectures integrate with real-time ML pipelines?
A: User action events flow to **Kafka**, are processed by **Flink/Spark Streaming** for feature computation, and results are written to a **feature store** (Redis/DynamoDB). At inference time, the model service reads fresh features from the store. Predictions are published back as events for downstream consumption. Same events also flow to data lakes for batch model training, closing the **online/offline feature skew gap**. For RAG systems, document change events trigger real-time re-embedding and index updates.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: You receive at-least-once delivery from your broker. Name three patterns to make your consumer idempotent.
A: 1) **Deduplication table** -- store processed event IDs in DB with unique constraint; check before processing. 2) **Idempotent operations** -- design state changes as absolute ("set balance to 150") not relative ("add 50"). 3) **Optimistic concurrency** -- use version numbers: "UPDATE WHERE version = N" fails silently if already processed. Bonus: **Transactional outbox** ensures atomic state change + event publication.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Scenario: Your e-commerce platform uses choreography-based sagas across 6 microservices. The team struggles to understand why orders occasionally get stuck in a partial state. What is wrong, and how do you fix it?
A: 6 services is too many for choreography -- the workflow is **implicit** in the event chain, making it nearly impossible to trace where failures occur. This is the **event soup** problem. Fix: migrate to **orchestration** with a central saga coordinator that explicitly defines the workflow steps, handles timeouts, and manages compensating transactions. Add **distributed tracing** (OpenTelemetry) to correlate events across services. Consider a workflow engine (Temporal, Cadence) for complex sagas.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: When should you NOT use event-driven architecture?
A: 1) **Simple CRUD apps** with few services -- adds unnecessary complexity. 2) **Strong consistency requirements** -- EDA is eventually consistent by default. 3) **Low-latency synchronous workflows** where the user needs immediate confirmation from downstream services. 4) **Small teams** that cannot manage broker operations, schema registries, and distributed tracing. 5) When the **debugging/tracing overhead** outweighs the decoupling benefit. Always ask: does the decoupling benefit justify the operational complexity?

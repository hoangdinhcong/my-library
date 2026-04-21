---
topic: "database-scaling-sharding-replication"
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

Q: What is the recommended scaling ladder for databases, in order from simplest to most complex?
A: 1. Optimize queries/indexes → 2. Connection pooling → 3. Vertical scaling → 4. Read replicas → 5. Caching layer → 6. Table partitioning → 7. Functional sharding → 8. Horizontal sharding. Always exhaust simpler options before escalating.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four properties of a good shard key?
A: 1. **High cardinality** — many distinct values. 2. **Even distribution** — no single value dominates traffic. 3. **Query affinity** — most queries include the shard key. 4. **Growth-proof** — distribution stays even as data grows. Example: `user_id` is usually good; `country_code` is usually bad (low cardinality).

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does hash-based sharding differ from range-based sharding? When would you choose each?
A: **Hash-based**: `shard = hash(key) % N`. Even distribution but loses range query efficiency; best for OLTP point lookups (user profiles, sessions). **Range-based**: sequential key ranges per shard. Supports efficient range scans but risks hotspots on the newest range; best for time-series or sequential ID workloads.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the practical difference between partitioning and sharding?
A: **Partitioning** splits a table into smaller pieces within the same database instance — same ACID guarantees, simpler operations, limited by single-machine capacity. **Sharding** distributes data across multiple independent database instances — unlimited horizontal scale but introduces distributed transaction complexity, cross-shard join problems, and operational overhead. Always try partitioning before sharding.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your PostgreSQL database has 500 connections from 50 microservice pods. Queries are fast but new connections are being refused. What is the first thing you should implement?
A: **Connection pooling** with PgBouncer in transaction mode. This multiplexes many application connections over a small pool of actual database connections. A typical setup: `max_client_conn = 500` (from apps) but `default_pool_size = 25` (to Postgres). This can provide 3-5x throughput improvement. Reserve 5-10 direct connections for admin/emergency access.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the three replication modes and their core trade-offs?
A: **Synchronous**: primary waits for all replicas to ACK. Zero data loss but write latency = max(replica_latency). Not viable > 100km. **Asynchronous**: primary confirms immediately, propagates later. Fast writes but data loss risk if primary crashes. **Semi-synchronous**: primary waits for K-of-N replicas. Pragmatic middle ground — most production systems use this.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In the CAP theorem, why is the real choice between CP and AP rather than any two of three?
A: Network partitions are unavoidable in distributed systems, so P is always required. The real choice during a partition is: **CP** — reject writes to maintain consistency (CockroachDB, Spanner), or **AP** — accept writes on both sides, resolve conflicts later (Cassandra, DynamoDB). Most OLTP workloads want CP for writes and can tolerate AP for reads.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Two-Phase Commit (2PC) protocol and what is its main weakness?
A: **Phase 1 (Prepare)**: coordinator asks all participants "Can you commit?" **Phase 2 (Commit)**: if all say yes, coordinator says "Commit"; if any says no, "Abort". **Main weakness**: it is a blocking protocol — if the coordinator crashes between phases, participants hold locks indefinitely. Also has high latency (all must respond before any proceed) and doesn't scale beyond ~10 participants.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the Saga pattern handle distributed transaction failures? What are the two orchestration styles?
A: Each step commits locally. On failure, compensating transactions are executed in reverse order (e.g., cancel flight → cancel hotel → refund payment). Two styles: **Choreography** — services publish events, others react (decoupled, harder to debug). **Orchestration** — central coordinator drives the flow (explicit control, single point of failure). Sagas provide eventual consistency with higher availability than 2PC.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A team wants to shard their database. Their most common query is: "SELECT * FROM orders WHERE created_at > '2026-01-01' AND customer_id = 123". What shard key should they choose and why?
A: **customer_id** is the better shard key. Using `created_at` would create hotspots (all new writes go to the latest shard). Using `customer_id` gives: high cardinality, even distribution, and query affinity (most queries filter by customer). The `created_at` filter can be handled by partitioning within each shard for efficient range scans.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when using asynchronous read replicas for a "read your own writes" scenario?
A: After a user writes data, their next read might be routed to a replica that hasn't received the write yet (replication lag), causing them to see stale data. **Fix**: route post-write reads to the primary for a brief window (e.g., 2-5 seconds), or include a timestamp/LSN in the session and only read from replicas that have caught up past that point.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When would you choose CockroachDB over Citus for horizontal scaling?
A: Choose **CockroachDB** when you need: multi-region deployment with strong consistency everywhere, automatic rebalancing without manual shard management, and serializable isolation across distributed data. Choose **Citus** when: you are already on PostgreSQL and want minimal app changes, your workload is multi-tenant SaaS (shard by tenant_id), or you need PostgreSQL's full extension ecosystem. CockroachDB has higher write latency due to consensus overhead.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five main challenges introduced by horizontal sharding?
A: 1. **Cross-shard joins** — expensive scatter-gather or impossible; mitigate by denormalizing or co-locating related data. 2. **Distributed transactions** — no single ACID boundary; requires 2PC or Saga. 3. **Global uniqueness** — hard to enforce unique constraints; use UUIDs or application-level checks. 4. **Resharding** — major data migration project; mitigate with consistent hashing. 5. **Coordinated schema changes** — DDL must apply to all shards; use tools like Vitess online DDL.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your e-commerce platform uses PostgreSQL. The orders table has 2 billion rows and queries are slowing down, but write throughput is fine and the server has capacity. Should you shard or partition? Why?
A: **Partition** the orders table by range on `created_at` (e.g., monthly partitions). Since write throughput is fine and the server has capacity, the problem is table scan performance on a large table — not a capacity issue. Partitioning solves this within a single database, preserving ACID guarantees and avoiding distributed systems complexity. Sharding would be premature overkill here.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is geo-sharding and what two benefits does it provide beyond performance?
A: Geo-sharding routes data to database instances based on geographic location (e.g., EU users → EU shard, US users → US shard). Beyond lower latency: 1. **Regulatory compliance** — keeps data within jurisdictions (e.g., GDPR requires EU data on EU servers). 2. **Fault isolation** — a regional outage only affects that region's users. The main downside is cross-region queries become expensive (e.g., global leaderboards, cross-region analytics).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you choose 2PC over the Saga pattern for distributed transactions?
A: Choose **2PC** when: you need immediate strong consistency (not eventual), the operation requires strict audit/compliance guarantees (e.g., financial ledger updates), participants are few (<10), and higher latency is acceptable. Choose **Saga** for: user-facing workflows needing low latency, many participants, and where eventual consistency with compensating transactions is acceptable (e-commerce, booking flows).

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is PgBouncer's "transaction pooling" mode and why is it recommended over "session pooling" for web workloads?
A: In **session pooling**, a database connection is assigned to a client for the entire session — even during idle time. In **transaction pooling**, the connection is assigned only for the duration of a transaction, then returned to the pool. Transaction mode provides much better connection utilization (3-5x throughput) because web requests are typically short-lived. Limitation: session-level features like prepared statements and LISTEN/NOTIFY don't work in transaction mode.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is consistent hashing and why does it matter for sharding?
A: With naive modular hashing (`hash(key) % N`), adding or removing a shard requires remapping nearly all keys. **Consistent hashing** maps both keys and shard nodes onto a ring. Adding/removing a node only remaps keys in the adjacent range (~1/N of total keys). This dramatically reduces data migration during resharding. Used by DynamoDB, Cassandra, and many custom sharding implementations.

---
topic: "rate-limiting-api-throttling-patterns"
domain: "system-design"
created: "2026-04-10"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the "boundary burst" problem with the Fixed Window Counter algorithm, and how bad can it get?
A: A client can cluster requests at the end of one window and the start of the next, effectively getting **2x the limit** within a short span crossing the boundary. For example, with a limit of 100/minute, a client could send 100 requests at 00:59 and 100 at 01:01 — 200 requests in 2 seconds.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does the Sliding Window Counter algorithm work, and what formula does it use?
A: It maintains counters for the current and previous windows, then computes a weighted count: `weighted_count = prev_count * (1 - elapsed_fraction) + curr_count`. This approximates a true sliding window with only 2 keys of memory (O(1) per client), assuming uniform distribution in the previous window.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does Token Bucket differ from Leaky Bucket in handling traffic bursts?
A: **Token Bucket** allows controlled bursts up to the bucket's capacity — tokens accumulate over time, and a burst can consume them all at once, then enforces the average rate. **Leaky Bucket** enforces a strict constant-rate output with zero burst tolerance: in policing mode, overflow is rejected immediately; in shaping mode, overflow is queued and drained at a fixed rate.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Why are Redis Lua scripts essential for distributed rate limiting instead of MULTI/EXEC or separate commands?
A: Rate limiting is a read-modify-write cycle (check count, decide, update). Separate commands have TOCTOU race conditions. MULTI/EXEC cannot branch on intermediate read results. WATCH/MULTI/EXEC works but retries are expensive under high contention. Lua scripts execute atomically with conditional logic in a single round trip, solving all three problems.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: In a Redis Cluster, how do you ensure a Lua script that accesses multiple keys (e.g., sliding window counter's current + previous keys) works correctly?
A: Use **hash tags** to force related keys to the same slot. Wrap the common identifier in curly braces: `{user:123}:rate:current` and `{user:123}:rate:previous`. Redis hashes only the content inside `{}` to determine the slot, so both keys land on the same shard.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the difference between "rate limiting" and "throttling" in API design?
A: **Rate limiting** is a binary allow/deny decision based on request count within a time window. **Throttling** is the broader strategy that includes rate limiting plus request queuing, priority-based scheduling, shaping (delaying requests), and dynamically adapting limits based on system health. Rate limiting is one mechanism within a throttling strategy.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What four HTTP headers should an API return for rate limiting, and when should each appear?
A: On **every response**: `X-RateLimit-Limit` (max allowed), `X-RateLimit-Remaining` (requests left), `X-RateLimit-Reset` (Unix timestamp when window resets). On **429 responses only**: `Retry-After` (seconds or HTTP-date until client should retry). Returning headers on all responses (not just 429s) lets clients self-throttle proactively.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: You're designing rate limiting for a SaaS API. A customer complains their mobile app gets throttled on launch because it fires 50 concurrent requests. Which algorithm and parameters would you recommend?
A: **Token Bucket** with capacity set to handle the burst (e.g., capacity=50, refill_rate matching their per-second allowance). This lets the app burst 50 requests on launch, then enforces the sustained rate. Sliding window counter would reject the burst. Leaky bucket would either reject or delay, both hurting UX.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the "thundering herd" problem in the context of rate limiting, and how does full jitter solve it?
A: When multiple clients are rate-limited simultaneously, they all retry at the same time (e.g., after exactly N seconds), causing another burst of 429s. **Full jitter** (`wait = random(0, min(cap, base * 2^attempt))`) spreads retries randomly across the entire backoff window, preventing synchronized waves. It produces the lowest total completion time under contention.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the three jitter strategies for exponential backoff, and which is generally recommended?
A: **Full Jitter**: `random(0, min(cap, base * 2^attempt))` — maximum spread. **Equal Jitter**: `temp/2 + random(0, temp/2)` — guarantees at least half the backoff. **Decorrelated Jitter**: `min(cap, random(base, prev_wait * 3))` — derived from previous wait. **Full jitter** is generally recommended because it maximizes spread and produces the best performance under contention.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the common mistake of only handling rate limit headers on 429 responses?
A: Many developers only check for `X-RateLimit-Remaining` after getting a 429. The correct approach is to monitor rate limit headers on **every response** and proactively slow down as `Remaining` approaches zero — don't wait until you hit the wall. This prevents unnecessary 429s and shows good API citizenship.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Your Redis instance used for distributed rate limiting goes down. What are the three failure mode options and their trade-offs?
A: **Fail open** (allow all): Preserves availability but exposes backend to overload. **Fail closed** (deny all): Safe for the backend but causes a complete outage for clients. **Fallback to local rate limiting**: Compromise — less accurate (each node enforces independently, so N nodes = Nx effective limit) but functional. The right choice depends on whether availability or protection is more critical.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What Redis data structure does the Sliding Window Log algorithm use, and what are the key operations?
A: A **Sorted Set (ZSET)** where the score is the request timestamp in milliseconds and the value is a unique identifier. Key operations: `ZREMRANGEBYSCORE` to prune entries older than the window, `ZCARD` to count remaining entries, `ZADD` to record the new request, and `EXPIRE` to auto-clean the key. Memory cost is O(n) per client.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does Envoy handle global rate limiting across multiple instances, and how does it differ from local rate limiting?
A: **Local rate limiting**: Each Envoy instance independently enforces limits — with 3 replicas, the effective limit is 3x the configured value. **Global rate limiting**: Envoy sends descriptors to an external Rate Limit Service (backed by Redis), which makes centralized allow/deny decisions. Global is accurate but adds latency (network hop to the external service); local is fast but inaccurate in multi-instance deployments.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the five dimensions you can apply rate limits on, and when would you combine them?
A: **Per-user/API-key** (tenant fairness), **per-IP** (unauthenticated endpoints, fragile behind NAT), **per-endpoint** (different limits for read/write/search), **per-plan/tier** (Free vs. Pro vs. Enterprise), **global** (total system capacity). You combine them in a multi-layer architecture: e.g., global limit at the edge, per-key at the gateway, per-endpoint in the application. A request must pass ALL applicable limits.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the difference between a "quota" and a "rate limit" in SaaS API design?
A: **Rate limit** = requests per time window (e.g., 100 requests/minute) — protects infrastructure from burst overload. **Quota** = total requests per billing period (e.g., 1M requests/month) — controls costs and enforces plan limits. Both are needed: rate limits prevent traffic spikes from degrading service, while quotas ensure fair billing and usage tracking over longer periods.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: In Nginx rate limiting, what is the difference between `burst` with and without the `nodelay` flag?
A: Without `nodelay`: Burst requests are queued and released at the base rate, smoothing traffic (shaping behavior). With `nodelay`: All burst requests are processed immediately, but they consume burst capacity. Once the burst buffer is full, further excess requests get 503/429. Use `nodelay` when you want to allow bursts without added latency; omit it when you want to smooth traffic.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: You're choosing between Sliding Window Log and Sliding Window Counter for a billing API that processes 10,000 requests/second per tenant. Which do you pick and why?
A: **Sliding Window Counter**. The Sliding Window Log stores every timestamp (O(n) = 10,000 entries per second per tenant in a sorted set), which is prohibitively expensive in memory and CPU for ZREMRANGEBYSCORE at that volume. The Sliding Window Counter uses just 2 keys per tenant with near-exact accuracy. The slight approximation (assumes uniform distribution in previous window) is acceptable — the memory savings at 10K req/s are not.

---
topic: "caching-strategies-redis-cdn"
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

Q: What are the five main application-level caching patterns, and how do they differ in who manages the cache?
A: **Cache-Aside** — App manages reads/writes to cache manually. **Read-Through** — Cache auto-loads on miss (cache manages reads). **Write-Through** — Cache writes to DB synchronously on every write. **Write-Behind** — Cache writes to DB asynchronously (batched). **Refresh-Ahead** — Background process preloads entries before TTL expires. Key distinction: cache-aside puts control in the app; read/write-through abstracts the DB behind the cache.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: In cache-aside, why should you DELETE the cache key on write rather than UPDATE it with the new value?
A: Deleting avoids a race condition. If Thread A reads old data from DB, then Thread B writes new data to DB and cache, Thread A can overwrite the cache with stale data. Deleting the key means the next read will always fetch fresh data from DB. The pattern is: write to DB first, then delete from cache (not update).

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the critical risk of the write-behind (write-back) pattern, and how can you mitigate it?
A: **Risk:** If the cache (e.g., Redis) crashes before flushing buffered writes to the database, those writes are permanently lost. **Mitigation:** Enable Redis AOF persistence (fsync every second), use replication so a replica has the data, and accept that there is always a small window of vulnerability. Only use write-behind when some data loss is tolerable (analytics counters, gaming scores) — never for financial transactions.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a cache stampede (thundering herd), and name three prevention strategies.
A: A cache stampede occurs when a popular cache key expires and hundreds of concurrent requests simultaneously discover the miss, all hitting the database at once. **Prevention:** (1) **Distributed locking** — one request acquires a lock (SET NX EX), recomputes, others wait or get stale data. (2) **Probabilistic Early Recomputation (PER/XFetch)** — requests probabilistically refresh the entry before TTL expires. (3) **Singleflight/request coalescing** — collapse duplicate concurrent requests into one computation.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the `s-maxage` Cache-Control directive differ from `max-age`, and why does this matter for CDN caching?
A: `max-age` controls how long browsers (private caches) cache the content. `s-maxage` overrides `max-age` specifically for shared/CDN caches. This lets you set a short browser cache (e.g., `max-age=0`) so users always revalidate, while keeping a longer CDN cache (`s-maxage=60`) to reduce origin load. Without `s-maxage`, CDNs fall back to `max-age`.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you choose Redis Sentinel vs. Redis Cluster?
A: **Sentinel** — When your dataset fits on a single node (<~25GB) and you primarily need high availability (automatic failover from master to replica). Simpler to operate. **Cluster** — When you need horizontal scaling (dataset > 25GB or throughput > 100K ops/sec). Cluster shards data across multiple masters using 16,384 hash slots, each with replicas for HA. Cluster adds complexity (multi-key operations restricted to same hash slot).

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What Redis eviction policy should you use as a default, and when would you switch to allkeys-lfu?
A: Start with **allkeys-lru** (evict least recently used keys) — it works well for most workloads. Switch to **allkeys-lfu** (least frequently used) when you have a stable "hot set" of frequently accessed keys and observe that LRU is evicting them just because a burst of one-time accesses pushed them out. LFU tracks access frequency, so frequently-accessed keys survive even if not accessed in the last few seconds.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You have a product catalog with 50,000 items. After a bulk price update, you need to invalidate all cached product data. What invalidation strategy is most appropriate and why?
A: **Version-based invalidation.** Increment a single version counter (`INCR product_catalog_version`), and include the version in cache keys (e.g., `v42:product:123`). All old keys become orphaned — they are never accessed again and expire via TTL. This is far more efficient than deleting 50,000 individual keys. One atomic operation, no iteration, no risk of partial invalidation.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between `no-cache` and `no-store` in Cache-Control headers? This is a common gotcha.
A: **`no-cache`** does NOT mean "don't cache" — it means "cache the response but always revalidate with the origin before serving." The cached copy is still stored; it just can't be served without checking freshness (via ETag/If-None-Match). **`no-store`** means truly never store the response anywhere — not in browser cache, CDN, or proxy. Use `no-store` for sensitive data (auth tokens, PII).

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does stale-while-revalidate work at the CDN level, and what problem does it solve?
A: When a cached entry expires and `stale-while-revalidate=N` is set, the CDN serves the stale content immediately to the requesting client (no latency penalty) while triggering a background request to the origin to fetch a fresh copy. This solves the latency spike problem on cache expiration — users never experience the delay of an origin fetch. The tradeoff is that the first request after expiry gets slightly stale data.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why is the KEYS command dangerous in production Redis, and what should you use instead?
A: `KEYS pattern` scans ALL keys in the database in a single blocking O(N) operation. On a Redis instance with millions of keys, this can block the server for seconds, causing timeouts for all other clients. Use **SCAN** instead — it iterates incrementally with a cursor, returning small batches without blocking. `SCAN 0 MATCH user:* COUNT 100` processes keys in non-blocking chunks.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team deploys a new version of a web app. The CDN is serving stale JavaScript files. What is the best long-term strategy to avoid this problem entirely?
A: **Content-hashed filenames** (fingerprinting). Include a hash of the file contents in the filename: `app.a3f8c2.js`. Set `Cache-Control: max-age=31536000, immutable` (cache forever). When code changes, the filename changes, so browsers fetch the new URL. Old files expire naturally. This eliminates the need for CDN cache invalidation entirely — you never invalidate, you just deploy new URLs.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare in-process cache (e.g., Caffeine/lru_cache) vs. distributed cache (Redis) — when do you use each?
A: **In-process:** ~1 microsecond latency, no network hop, but limited by heap size, not shared across instances (each instance has its own copy), and lost on restart. Use for hot config, computed values, small reference data. **Distributed (Redis):** ~1ms latency (network), shared across all app instances, survives deploys, supports terabytes via clustering. Use for sessions, shared state, API response caching. Best practice: use both as layers — in-process L1, Redis L2.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A user updates their profile. Your app uses cache-aside with Redis. Immediately after the update, the user refreshes and sees old data. What went wrong, and how do you fix it?
A: Likely causes: (1) The cache delete happened before the DB write committed (delete must come AFTER successful DB write). (2) A read replica served the DB query before replication caught up (replication lag). (3) The app wrote to cache instead of deleting, and a race condition overwrote with stale data. Fix: ensure DB write commits first, then delete cache key. For read-after-write consistency, route the immediate follow-up read to the primary DB, or use write-through pattern for this data.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What Redis data structure would you use for sliding-window rate limiting, and why?
A: **Sorted Set (ZSET).** Store each request as a member with the timestamp as the score. To check the rate: (1) ZREMRANGEBYSCORE to remove entries outside the window, (2) ZADD the current request, (3) ZCARD to count requests in the window. This gives exact counts within a sliding window. Use PIPELINE to batch these commands atomically. Alternative: Redis Strings with a fixed-window counter (simpler but less precise at window boundaries).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Probabilistic Early Recomputation (XFetch) algorithm, and what advantage does it have over simple TTL expiration?
A: XFetch makes cache entries probabilistically refresh before their TTL expires. As remaining TTL decreases, the probability of a request triggering a background recomputation increases. The formula: recompute if `remaining_ttl - beta * ln(random()) * delta <= 0`. **Advantage over simple TTL:** Popular keys are refreshed during normal traffic before they expire, so there is never a cache miss on hot data. This eliminates cache stampedes without the complexity of distributed locks.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What cache hit ratio should you target, and what does a ~50% hit ratio indicate?
A: Target **>80%** for general workloads, **>95%** for hot-path data. A ~50% hit ratio means your cache is serving only half of requests — you are paying for cache infrastructure (memory, network, operational complexity) while still hitting the database for half the traffic. This usually indicates: cache is too small for the working set, TTLs are too short, access patterns are too uniform (no hot set), or you are caching the wrong data.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your application caches user sessions in Redis. Redis goes down unexpectedly. What should happen, and what is the common mistake teams make?
A: **Correct behavior:** The application degrades gracefully — cache calls fail, the app falls back to the database for session reads (slower but functional). Users experience higher latency but the system stays up. **Common mistake:** Treating Redis as a hard dependency — cache failures throw unhandled exceptions that crash the request or return 500 errors. Always wrap cache operations in try/catch with fallback logic. Redis should be a performance optimization, not a single point of failure (unless used as a primary data store).

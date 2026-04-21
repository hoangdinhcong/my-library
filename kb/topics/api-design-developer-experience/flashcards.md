---
topic: "api-design-developer-experience"
domain: "programming"
created: "2026-03-24"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the Principle of Least Surprise in API design, and why does it matter?
A: Every design decision should optimize for predictability -- when a developer guesses how your API works based on patterns they have seen before, they should be right. It matters because inconsistency creates a tax on every developer: they must read docs for every endpoint instead of transferring knowledge from one to the next. Concrete implication: if GET /users/{id} returns a user object, then GET /teams/{id} must return a team object with the same envelope structure, error format, and pagination style.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the 4 levels of the Richardson Maturity Model, and which level should most production APIs target?
A: Level 0 (Swamp of POX): single endpoint, POST everything. Level 1 (Resources): multiple URIs but only POST. Level 2 (HTTP Verbs): resources + proper HTTP methods + status codes. Level 3 (HATEOAS): responses contain links to related actions/resources. Most production APIs should target Level 2. Level 3 adds discoverability but rarely justifies the complexity for APIs where SDK usage dominates.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does cursor-based pagination differ from offset-based, and why is cursor preferred for AI APIs?
A: Offset uses limit+offset params and allows jumping to arbitrary pages, but breaks with rapidly changing data (items shift between pages) and degrades on large offsets (OFFSET 100000 is slow in SQL). Cursor uses a pointer (e.g., after=cursor_abc123) to the last seen item. It provides stable results regardless of data changes and consistent performance at any position. Cursor is preferred for AI APIs because data changes frequently (new messages, completions) and offset would produce inconsistent results.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the difference between HTTP status 401 and 403, and when do you use each?
A: 401 Unauthorized means the request lacks valid authentication credentials -- the client either did not send credentials or sent invalid ones. The client should re-authenticate. 403 Forbidden means the client IS authenticated but does not have permission to access the resource. Re-authenticating will not help; the client needs different permissions/scopes. Common mistake: returning 401 for authorization failures or 403 for missing auth.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You are designing an AI platform API. A user starts an agent task that takes 3 minutes to complete. What response pattern do you use?
A: Return 202 Accepted immediately with a job ID and status. Provide three consumption patterns: (1) Polling -- GET /v1/agents/{id}/runs/{run_id} with a Retry-After header suggesting poll interval. (2) Webhooks -- register a callback URL to receive a POST when the job completes. (3) SSE stream -- GET /v1/agents/{id}/runs/{run_id}/events for real-time progress in interactive UIs. Never block the HTTP connection for 3 minutes -- that breaks proxies, load balancers, and client timeouts.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the 5 fields defined by RFC 9457 (Problem Details for HTTP APIs)?
A: (1) type -- URI reference identifying the problem type. (2) title -- short human-readable summary. (3) status -- HTTP status code. (4) detail -- specific explanation for this occurrence. (5) instance -- URI identifying this specific occurrence. Best practice: extend with request_id and docs_url for actionability. Use Content-Type: application/problem+json.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does Stripe's API key design enable both debugging and safe testing? What can you steal for your AI platform?
A: Stripe prefixes keys with type and mode: sk_live_ (secret, production), sk_test_ (secret, sandbox), pk_live_ (publishable, client-side). Prefixes enable instant identification in logs without exposing the full key. Test mode keys route to a sandbox that does not process real transactions. For an AI platform: sk_test_ keys could route to mocked LLM responses (no real API calls, no cost), wh_ prefix for webhook signing secrets. This makes development safe and debugging fast.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: When should you choose SSE over WebSocket for an AI API, and vice versa?
A: Use SSE for LLM streaming output -- it is simpler (unidirectional server-to-client), works through HTTP proxies and CDNs, has automatic reconnection built into the browser API, and is what every major LLM API (OpenAI, Anthropic, Google) uses. Use WebSocket only when you need bidirectional real-time communication (e.g., collaborative editing, interactive agent sessions where the client streams input while the agent streams output). WebSocket adds connection management complexity that is unnecessary for the common "send prompt, stream response" pattern.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is an idempotency key, and what should the server do when it receives a duplicate request with the same key but a different body?
A: An idempotency key is a unique client-generated token sent in a header (e.g., Idempotency-Key: idem_8a3f2b1c) that the server uses to deduplicate requests. First request: process normally, store result keyed by the idempotency key (TTL 24-48 hours). Duplicate with same body: return stored result without re-processing. Same key but different body: return 422 Unprocessable Entity -- this indicates client misuse (reusing a key for a different operation). This prevents double-charges, duplicate agent runs, etc.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the circuit breaker pattern, and how would you apply it in an AI platform that uses multiple LLM providers?
A: Circuit breaker has three states: CLOSED (normal, requests flow, track failures), OPEN (tripped, all requests fail fast with 503), HALF-OPEN (allow one test request). Transitions: CLOSED to OPEN when failure rate exceeds threshold (e.g., 50% of last 10 requests). OPEN to HALF-OPEN after a timeout (e.g., 30s). HALF-OPEN to CLOSED on success, back to OPEN on failure. For AI platforms: implement per-provider circuit breakers. If OpenAI is down, break OpenAI calls, fall back to Anthropic. Prevents one provider's outage from consuming your entire connection pool.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What makes a change "breaking" vs "non-breaking" in API design?
A: Non-breaking (safe): adding new optional response fields, adding new optional query parameters, adding new endpoints, adding new enum values (if clients handle unknowns), adding new webhook event types. Breaking (requires new version): removing or renaming fields, changing field types, changing URL structure, changing auth method, making optional fields required, changing error format, removing endpoints. Rule of thumb: additive changes are safe; subtractive or mutative changes break clients.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: A developer signs up for your AI API platform. What is the target time-to-first-successful-request, and what are the 4 steps to optimize for it?
A: Target: under 5 minutes total. Steps: (1) Signup to API key in under 60 seconds -- no sales calls, no approval queues. (2) First request: copy-pasteable curl command on the landing page/docs homepage. (3) First success: the example MUST work -- test it in CI. (4) First "aha" moment: the response should demonstrate real value (e.g., an actual LLM response, not just {"status": "ok"}). Every friction point in this flow costs you developers.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does Anthropic's API versioning strategy differ from URL-path versioning, and what advantage does it offer?
A: Anthropic uses header-based date versioning (anthropic-version: 2023-06-01) combined with URL path for major versions (/v1/). This allows shipping minor breaking changes behind new version dates while old clients keep working on their pinned date. Advantage: finer granularity than URL versioning alone -- you can evolve the API continuously without accumulating /v2/, /v3/ paths. Clients opt into new behavior by updating the version header. Stripe uses a similar approach with automatic version pinning per API key.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is doc-driven development, and why is it cheaper than code-first API development?
A: Doc-driven development means writing the API documentation (or OpenAPI spec) before writing the implementation. You design the endpoints, request/response shapes, and error cases in the spec first, then implement to match. It is cheaper because confusing or inconsistent designs are caught during doc review -- before any server code is written. Changing a YAML file is orders of magnitude cheaper than refactoring a deployed API with existing consumers. The spec also generates SDKs, mock servers, and interactive docs automatically.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Why is exponential backoff alone insufficient for retry logic? What must you add?
A: Exponential backoff without jitter causes the thundering herd problem: all clients that were rate-limited at the same time will retry at the same time (after 1s, then 2s, then 4s), creating synchronized spikes. You must add full jitter -- randomize the delay uniformly between 0 and the calculated backoff time. Also: respect the Retry-After header if present (use it as the minimum delay), and cap the maximum delay (e.g., 60 seconds) to prevent unbounded waits.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three layers of API documentation, and what developer mental state does each serve?
A: (1) Quickstart -- serves "I want to try this" -- a 5-minute tutorial with curl or SDK that gets to a working request. (2) Guides -- serves "I want to build something" -- conceptual docs on streaming, auth, tool use, error handling workflows. (3) API Reference -- serves "I need the details" -- exhaustive per-endpoint documentation with all parameters, response shapes, and error codes (typically generated from OpenAPI spec). Stripe's three-column layout (nav, content, code) excels because it puts guides and working code side-by-side.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You are reviewing an API design that uses POST /v1/createUser and POST /v1/deleteUser. What is wrong, and how do you fix it?
A: This violates resource-oriented design. URLs should represent resources (nouns), not actions (verbs) -- HTTP methods already provide the verbs. Fix: POST /v1/users (create user), DELETE /v1/users/{id} (delete user), GET /v1/users/{id} (get user), PATCH /v1/users/{id} (update user). Additional issues to flag: "User" should be plural "users", and the URL should use kebab-case for multi-word resources (e.g., /api-keys not /apiKeys).

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How should AI APIs handle rate limiting differently from traditional APIs, and what headers should you return?
A: Traditional APIs rate-limit by requests per time window. AI APIs need dual-dimension rate limiting because one request might consume 100 tokens or 100,000 tokens. Rate-limit both requests AND tokens independently. Return these headers: x-ratelimit-limit-requests, x-ratelimit-remaining-requests, x-ratelimit-limit-tokens, x-ratelimit-remaining-tokens, x-ratelimit-reset-requests, x-ratelimit-reset-tokens, and retry-after (seconds until the client can retry). This lets SDK clients self-throttle before hitting limits.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the proper deprecation sequence for an API endpoint, and what HTTP headers and status codes are involved?
A: Three phases: (1) Announce -- set Deprecation: true and Sunset: <date> headers (give 6+ months). Include Link header pointing to migration docs. (2) Warn -- add deprecation warnings in response body alongside normal data. Monitor traffic to the deprecated endpoint. (3) Remove -- after the sunset date, return 410 Gone with a body explaining what replaced it and linking to migration docs. Never surprise-remove an endpoint. The Sunset header (RFC 8594) is the standard mechanism.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Your AI platform error returns {"error": "Something went wrong"}. A frustrated developer opens a support ticket. What 5 things should that error response include instead?
A: (1) Error type/code -- machine-readable category like "context_length_exceeded" so clients can handle it programmatically. (2) Detail message -- specific explanation: "This request would use 132,000 tokens, but the model maximum is 200,000 and your conversation already has 180,000 tokens." (3) Parameter -- which field caused the error (e.g., "messages"). (4) Request ID -- "req_abc123" so support can trace the exact request. (5) Documentation URL -- link to the specific error page with resolution steps. Follow RFC 9457 format and Stripe's error structure as models.

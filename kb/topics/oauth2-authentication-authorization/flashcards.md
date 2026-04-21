---
topic: "oauth2-authentication-authorization"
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

Q: What is the fundamental difference between OAuth2 and OpenID Connect?
A: OAuth2 is an **authorization** framework — it grants scoped access to resources without sharing credentials. OpenID Connect (OIDC) is an **authentication** layer built on top of OAuth2 — it adds an ID token (JWT) that conveys user identity. OAuth2 answers "what can you access?"; OIDC answers "who are you?"

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is PKCE and why is it now mandatory in OAuth 2.1?
A: PKCE (Proof Key for Code Exchange) binds the authorization code to the original client that requested it. The client generates a random `code_verifier`, sends a SHA-256 hash (`code_challenge`) with the auth request, then proves possession of the original verifier during token exchange. This prevents authorization code interception attacks (redirect URI hijacking, custom scheme hijacking on mobile). RFC 9700 (Jan 2025) and OAuth 2.1 mandate PKCE for all clients.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: You're building a SPA that needs to authenticate users and call your API. What is the most secure architecture?
A: The **Backend-for-Frontend (BFF) pattern**: The SPA communicates with a thin backend proxy that performs the OAuth2 Authorization Code + PKCE flow, stores tokens server-side in a session, and proxies API calls. The browser only ever sees an HttpOnly, Secure, SameSite=Strict session cookie — never a raw access or refresh token. This eliminates XSS-based token theft from the browser entirely.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the four roles in every OAuth2 flow?
A: 1. **Resource Owner** — the user who owns the data. 2. **Client** — the application requesting access. 3. **Authorization Server** — authenticates the user and issues tokens (e.g., Auth0, Keycloak). 4. **Resource Server** — the API that hosts the protected resources and validates access tokens.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the "mutable claims attack" in OIDC, and how do you prevent it?
A: If an application uses a mutable claim like `email` as the user identifier, an attacker can change their email on the identity provider to match a victim's email, then log in and take over the victim's account. **Prevention**: Always use the immutable `sub` (subject) claim as the primary user identifier — never email, username, or other changeable fields.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: When should you use the Client Credentials flow vs. the Authorization Code flow?
A: **Client Credentials**: Machine-to-machine (M2M) communication with no user involved — microservice-to-microservice calls, cron jobs, CI/CD pipelines, backend batch processing. The client IS the resource owner. **Authorization Code**: Any flow involving a user — web apps, SPAs, mobile apps. The user delegates specific permissions to the client application.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the `alg: none` JWT attack, and how do you defend against it?
A: An attacker modifies a JWT header to set `"alg": "none"`, then strips the signature. If the server accepts unsigned tokens, the attacker can forge any claims. **Defense**: Never accept `alg: none`. Whitelist specific allowed algorithms (e.g., only RS256) rather than blacklisting — reject any token with an algorithm not on the whitelist.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is refresh token rotation, and what happens when token reuse is detected?
A: Refresh token rotation means every time a refresh token is used, the auth server issues a new refresh token and invalidates the old one. If the old token is used again (reuse detected), the server revokes the **entire token family** — all refresh tokens from that grant — and forces the user to re-authenticate. This detects token theft: if both attacker and legitimate user try to use the same token, the reuse triggers the security response.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the RS256 vs HS256 JWT signing algorithm trade-off?
A: **RS256** (asymmetric RSA): Auth server signs with a private key; any resource server can verify with the public key. Best for distributed systems — resource servers never need the secret. **HS256** (symmetric HMAC): Uses a single shared secret for both signing and verification. Simpler, but the secret must be shared with every verifier — only use when signer and verifier are the same system. **Attack vector**: If a server expects RS256 but doesn't enforce it, an attacker can switch to HS256 and sign with the public key (which is widely known).

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How should authorization be structured in a microservices architecture?
A: **API Gateway** handles authentication: validates JWT signature, checks expiration, extracts claims. **Individual services** handle authorization: enforce domain-specific permission checks (RBAC, ABAC, or policy engine like OPA). For user-initiated requests, propagate the JWT downstream. For service-to-service calls not on behalf of a user, use the Client Credentials flow with tightly scoped service identities.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: A stakeholder wants to use a single long-lived JWT (24h) to simplify the auth flow and reduce refresh overhead. What are the risks, and what do you recommend?
A: **Risks**: Long-lived JWTs cannot be revoked until they expire — if leaked, an attacker has 24 hours of access. There is no server-side state to invalidate. **Recommendation**: Keep access tokens short-lived (15 min), use refresh token rotation for seamless token renewal. If instant revocation is critical, either use opaque tokens with server-side lookup or add a token denylist/cache check at the gateway. The overhead of refresh is negligible compared to the breach window of a 24h JWT.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the difference between RBAC and ABAC, and when should you use each?
A: **RBAC** assigns permissions to roles, users get roles: `alice → admin → [CRUD]`. Simple to implement and audit, but suffers "role explosion" at scale. Best for static, predictable access patterns. **ABAC** evaluates policies against attributes (user department, resource classification, time, location). Handles dynamic, context-aware decisions but is more complex to implement. **Practical SaaS recommendation**: Use RBAC for coarse-grained base (admin/member/viewer) + ABAC overlay for fine-grained contextual rules.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when validating OAuth2 redirect URIs, and what is the correct approach?
A: **Common mistake**: Validating only the domain/origin, allowing subdomains, using partial path matching, or permitting wildcards in redirect URIs. This enables redirect attacks where an attacker crafts a URI that passes loose validation but redirects the authorization code to their server. **Correct approach**: Exact string matching of the full redirect URI including scheme, hostname, port, and path. No wildcards, no regex, no subdomain flexibility.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the `state` parameter in OAuth2, and what attack does it prevent?
A: The `state` parameter is a random, unguessable value sent with the authorization request and validated in the callback. It prevents **CSRF attacks**: without `state`, an attacker can initiate their own OAuth flow, then trick the victim's browser into completing it — binding the victim's account to the attacker's authorization. The callback must reject any response where `state` does not match the value stored in the user's session.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Why should you never store access tokens in localStorage for a SPA?
A: localStorage is accessible to any JavaScript running on the page, making it vulnerable to **XSS attacks**. If an attacker injects malicious script (via a vulnerability or compromised dependency), they can read all tokens from localStorage and exfiltrate them. Unlike HttpOnly cookies, there is no browser mechanism to prevent JavaScript access to localStorage. Tokens should be stored in HttpOnly, Secure, SameSite=Strict cookies or kept server-side via the BFF pattern.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the Device Authorization Flow, and what is the 2025 phishing risk associated with it?
A: The Device Authorization Flow (RFC 8628) is for input-constrained devices (smart TVs, CLIs). The device displays a user code and URL; the user visits the URL on another device and enters the code to authenticate. **Phishing risk**: Attackers generate their own device codes and send phishing emails saying "enter this code to verify your account." The victim authenticates the attacker's session, granting them an access token. **Mitigation**: Require explicit device identity confirmation, use short-lived device codes, rate-limit polling.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What five claims must you always validate when receiving a JWT access token?
A: 1. **`exp`** — token not expired (allow ≤30s clock skew). 2. **`iss`** — issuer matches your trusted authorization server. 3. **`aud`** — audience matches your service identifier (prevents cross-service token misuse). 4. **`alg`** — algorithm matches expected (whitelist, reject `none`). 5. **Signature** — cryptographic signature is valid using the correct key (matched via `kid` header).

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the difference between an API key and an OAuth2 access token? When would you use each?
A: **API keys** identify the calling application — used for rate limiting, usage tracking, and simple server-to-server integrations. They do not represent user identity or delegated permissions. **OAuth2 access tokens** represent delegated authorization — they carry scoped permissions granted by a specific user (or service identity). Use API keys for public API identification and quotas. Use OAuth2 tokens when you need user-level permissions, scoped access, or token lifecycle management (expiry, rotation, revocation).

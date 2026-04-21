---
topic: "zero-trust-security-architecture"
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

Q: What is the core principle of Zero Trust security, and how does it differ from traditional perimeter-based security?
A: Zero Trust operates on "never trust, always verify" — every request must be authenticated and authorized regardless of network location. Traditional perimeter security trusts anything inside the network boundary (the "castle and moat" model). Zero Trust assumes the network is always hostile, even internally.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the three logical components defined by NIST SP 800-207 for the zero trust control plane?
A: 1. **Policy Engine (PE)** — Makes access decisions based on policy, threat intel, and context. 2. **Policy Administrator (PA)** — Executes PE decisions by generating credentials and configuring enforcement. 3. **Policy Enforcement Point (PEP)** — Sits in the data path, enabling or terminating connections. In Kubernetes, PEPs map to service mesh sidecars, NetworkPolicies, or API gateways.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a SPIFFE ID and what format does it follow?
A: A SPIFFE ID is a URI that uniquely identifies a workload across any environment. Format: `spiffe://trust-domain/path` — for example, `spiffe://prod.mycompany.com/payment-service`. It is embedded inside short-lived X.509 certificates called SVIDs (SPIFFE Verifiable Identity Documents).

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does SPIRE perform workload attestation in Kubernetes? What signals does it check?
A: The SPIRE Agent on each node inspects the requesting pod's properties against registered entries: Kubernetes namespace, service account, pod labels, and container image hash. If these match a registration entry, the agent fetches a short-lived SVID from the SPIRE Server. This happens automatically without the workload managing any secrets.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between SPIFFE and SPIRE?
A: **SPIFFE** is the open standard (a set of specifications) defining how to identify workloads and issue cryptographic identity documents. **SPIRE** is the reference implementation of those standards — the actual software you deploy (SPIRE Server + SPIRE Agents) that performs attestation and issues SVIDs. Both are CNCF graduated projects.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What problem drove Google to create BeyondCorp, and what was the key architectural insight?
A: Google created BeyondCorp in 2011 after Operation Aurora (2009), a series of nation-state attacks on Silicon Valley companies. The key insight: the network perimeter is not a security boundary. Instead of trusting internal network location, BeyondCorp routes all requests through an access proxy that validates both user identity (SSO) and device trust (posture, patch level, encryption) before granting access.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Scenario: You are deploying SPIRE in a Kubernetes cluster. A developer asks why they cannot just use Kubernetes Secrets to store API keys for service-to-service auth. What is your argument for SPIFFE/SPIRE instead?
A: Kubernetes Secrets are static, long-lived, and stored as base64-encoded text — they can be leaked, forgotten in repos, or accessed by any pod in the namespace unless RBAC is locked down. SPIFFE/SPIRE provides: (1) zero static secrets — identity is derived from the runtime environment, (2) short-lived certificates that auto-rotate (minutes/hours, not months), (3) cryptographic attestation tied to workload properties, (4) mTLS out of the box. This eliminates "secret sprawl," the leading cause of modern breaches.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is microsegmentation, and how does it differ from traditional network segmentation?
A: Traditional network segmentation divides a network into broad zones (DMZ, internal, database). Microsegmentation applies granular, least-privilege policies between individual workloads — each service pair has explicit allow/deny rules. In Kubernetes, this is implemented with NetworkPolicies (L3/L4) and service mesh AuthorizationPolicies (L7). The default posture is deny-all, with explicit allowlists per service pair.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five pillars of the CISA Zero Trust Maturity Model?
A: 1. **Identity** — User and service authentication (MFA, SSO, SPIFFE). 2. **Devices** — Device inventory, health checks, compliance posture. 3. **Networks** — Microsegmentation, encrypted traffic. 4. **Applications** — Secure app access, API security, admission control. 5. **Data** — Classification, encryption at rest and in transit, DLP. Cross-cutting capabilities: Visibility & Analytics, Automation & Orchestration.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Gotcha: What is a common mistake when first deploying OPA Gatekeeper in a Kubernetes cluster?
A: Deploying Gatekeeper directly in **enforce** mode without first running in **audit** mode. This can block legitimate deployments and cause outages. The correct approach: deploy in audit mode first to observe which existing workloads violate policies, fix violations, communicate with teams, then switch to enforce. Similarly, start with broad policies (no privileged containers) before adding fine-grained rules.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does OPA (Open Policy Agent) fit into the NIST zero trust architecture model?
A: OPA serves as the **Policy Engine (PE)** from NIST SP 800-207. It receives access requests (as JSON input), evaluates them against Rego policies combined with external context data (user roles, device posture, threat feeds), and returns allow/deny decisions. The PEP (e.g., Envoy sidecar, API gateway) enforces OPA's decision. OPA decouples policy logic from application code, enabling centralized, auditable policy management.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Scenario: Your team runs services across both AWS EKS and an on-prem Kubernetes cluster. How would you handle service identity across these environments?
A: Deploy SPIRE with separate trust domains for each environment (e.g., `spiffe://aws-prod.mycompany.com` and `spiffe://onprem-prod.mycompany.com`). Use SPIFFE Federation to establish explicit trust between the domains, enabling cross-environment mTLS. Each environment performs its own node attestation (AWS uses instance identity documents, on-prem uses join tokens or TPM attestation). This gives you a unified identity framework without coupling the environments.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between L3/L4 network policies and L7 authorization policies in a zero trust Kubernetes setup?
A: **L3/L4 (NetworkPolicy)** — Controls which pods can communicate over which ports/protocols. Operates at the IP/TCP level. Example: "only payment-service pods can reach postgres on port 5432." **L7 (AuthorizationPolicy, e.g., Istio)** — Controls which services can call which HTTP methods and paths, based on service identity. Example: "only order-service can POST to /api/v1/charges on payment-service." L7 is more granular but requires a service mesh.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How should zero trust principles be applied to CI/CD pipelines?
A: Four key practices: (1) **Signed commits** — verify developer identity at commit time. (2) **Signed container images** — use cosign/Sigstore; admission controllers reject unsigned images. (3) **Ephemeral credentials** — CI runners use OIDC federation (GitHub Actions OIDC, GitLab CI) instead of long-lived service account keys. (4) **Policy gates** — OPA checks run as pipeline stages before deployment. (5) **Supply chain verification** — SLSA framework ensures build provenance.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Gotcha: Why can't SPIFFE/SPIRE completely replace all secret management in a real-world system?
A: SPIFFE/SPIRE handles service-to-service authentication via cryptographic identity, eliminating static secrets for internal communication. However, it cannot replace secrets for: (1) External third-party APIs requiring API keys, (2) Legacy databases that only accept passwords, (3) Systems using deprecated auth protocols. You still need a secret manager (Vault, AWS Secrets Manager) for these — though you can wrap such services with SPIFFE-aware proxies to minimize exposure.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the recommended phased approach for implementing zero trust in an existing cloud-native environment?
A: **Phase 1 (Discover):** Audit service communication patterns, map identity systems, inventory secrets, deploy monitoring. **Phase 2 (Identity):** Deploy SPIRE on non-critical services, migrate to certificate-based identity, enable mTLS in permissive mode. **Phase 3 (Enforce):** Deploy OPA Gatekeeper in audit mode, write default-deny NetworkPolicies, switch mTLS to strict. **Phase 4 (Harden):** Tighten policies based on observed patterns, add device trust, integrate policy into CI/CD, automate remediation.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does a Trust Inferrer work in Google's BeyondCorp model?
A: The Trust Inferrer continuously evaluates device trustworthiness by analyzing: OS patch level, disk encryption status, endpoint protection presence, screen lock settings, and certificate validity. It feeds a trust score to the Access Control Engine, which combines it with user identity and resource sensitivity to make access decisions. Trust is not binary — it is a continuous spectrum, and access policies can require different trust levels for different resources.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Comparison: How do Kubernetes NetworkPolicy and Istio AuthorizationPolicy complement each other in a zero trust architecture?
A: They enforce at different layers and should be used together: **NetworkPolicy** provides the L3/L4 foundation — default-deny posture, controls which pods can reach which ports. It works without a service mesh but cannot inspect HTTP content. **Istio AuthorizationPolicy** adds L7 enforcement — controls which service identities can call which HTTP methods/paths, based on mTLS-verified SPIFFE identities. NetworkPolicy is the safety net (even if Istio is bypassed), while AuthorizationPolicy provides fine-grained application-level control.

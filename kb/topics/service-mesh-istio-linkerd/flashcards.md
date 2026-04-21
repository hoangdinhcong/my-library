---
topic: "service-mesh-istio-linkerd"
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

Q: What are the two architectural layers of a service mesh, and what does each do?
A: **Data plane** — fleet of proxies (sidecars or node-level) that intercept all service-to-service traffic, enforce policies, collect telemetry, and handle mTLS. **Control plane** — management component that configures proxies, distributes routing rules, manages certificates, and provides APIs for operators.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does a sidecar proxy intercept traffic without application code changes?
A: An init container configures iptables rules in the pod's network namespace to redirect all inbound and outbound traffic through the sidecar proxy container. The application thinks it communicates directly with other services, but every packet passes through the proxy first.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Istio's Envoy sidecar differ from Linkerd's linkerd2-proxy in design philosophy and resource usage?
A: **Envoy** (C++): general-purpose, feature-rich, extensible via Wasm, 40-100+ MB RAM per sidecar. **linkerd2-proxy** (Rust): purpose-built micro-proxy for the mesh use case only, minimal feature surface, 10-20 MB RAM, very low CPU. Linkerd trades extensibility for operational simplicity and lower overhead.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is mTLS and why is it fundamental to the zero-trust model in a service mesh?
A: Mutual TLS (mTLS) requires both client and server to authenticate each other using X.509 certificates, not just the server. It provides: (1) cryptographic identity verification — every service proves who it is, (2) encryption of data in transit, (3) integrity protection against payload tampering. This eliminates implicit trust within the cluster network.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the two components of Istio Ambient Mesh, and what layer does each handle?
A: **ztunnel** — a lightweight Rust-based L4 proxy deployed as a DaemonSet (one per node). Handles mTLS, L4 auth, and basic telemetry using the HBONE tunneling protocol. **Waypoint proxy** — an optional Envoy-based L7 proxy deployed per-namespace or per-service-account. Only needed for HTTP routing, L7 authorization, or advanced traffic management.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team has 8 microservices, a 3-person platform team, and no compliance requirements for encryption in transit. A colleague proposes adopting Istio. What is your recommendation?
A: Push back. With only 8 services, a small team, and no compliance mandate, the operational overhead of a service mesh (especially Istio) likely exceeds the benefit. Consider simpler alternatives: application-level mTLS, an API gateway, or basic Kubernetes NetworkPolicies. Revisit when the service count grows past 10-15 or compliance requirements emerge.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when teams first adopt a service mesh regarding scope of deployment?
A: Trying to mesh everything at once. The recommended approach is incremental: start with mTLS-only for a single namespace, add observability, then gradually introduce traffic policies and authorization rules. Big-bang rollouts across all namespaces create debugging nightmares when proxy misconfiguration breaks service communication.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Linkerd handle automatic mTLS certificate lifecycle?
A: The control plane's `identity` component acts as a CA. At startup, each proxy generates a private key (stored in tmpfs, never leaves the pod), sends a CSR to the identity service, and receives a certificate bound to the pod's Kubernetes ServiceAccount. Certificates expire after 24 hours and are automatically rotated. Zero configuration required — mTLS is on by default.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What traffic management capabilities does a service mesh provide that Kubernetes Services alone cannot?
A: Kubernetes Services only do basic L4 load balancing (round-robin via kube-proxy/iptables). A service mesh adds: (1) L7 routing by headers, path, or percentage, (2) retries with configurable budgets, (3) circuit breaking, (4) fault injection, (5) traffic mirroring/shadowing, (6) canary and weighted routing, (7) rate limiting per endpoint.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What observability do you get "for free" (without code changes) from a service mesh, and what still requires code changes?
A: **Free (no code changes):** golden metrics (latency, throughput, error rate) for every service-to-service edge, access logs, service topology maps. **Requires code changes:** distributed tracing — you must propagate trace context headers (e.g., `x-request-id`, `traceparent`) through your application for end-to-end trace correlation.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Istio Ambient mode achieve over 90% memory reduction compared to sidecar mode?
A: Instead of deploying an Envoy sidecar (40-100 MB) in every pod, Ambient uses a single ztunnel DaemonSet per node (a few MB total) for L4 functions. L7 features use shared waypoint proxies deployed per-namespace rather than per-pod. Application pods have zero mesh-related containers, eliminating per-pod proxy memory entirely.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are debugging an intermittent 503 error between service A and service B in an Istio mesh. What mesh-specific diagnostic steps would you take?
A: (1) Check `istioctl proxy-status` to verify both sidecars are in sync with the control plane. (2) Use `istioctl proxy-config cluster/route/endpoint` to inspect the Envoy config on service A's sidecar. (3) Check DestinationRule and VirtualService for misconfigurations. (4) Examine Envoy access logs for upstream connection failures. (5) Run `istioctl analyze` to catch config errors. (6) Check if circuit breaker thresholds are being hit via Envoy stats.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the HBONE protocol used in Istio Ambient, and why was it chosen?
A: HBONE (HTTP-Based Overlay Network Encapsulation) uses HTTP CONNECT to tunnel service mesh traffic between ztunnel proxies. It was chosen because HTTP CONNECT is a well-understood, firewall-friendly protocol that works through standard infrastructure, supports multiplexing, and can carry both L4 TCP streams and L7 metadata through the same tunnel.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When would you choose Linkerd over Istio for a new service mesh deployment?
A: Choose Linkerd when: (1) you want the fastest path to mTLS + observability with minimal config, (2) your platform team is small and values operational simplicity, (3) you run fewer than ~100 services, (4) you do not need Wasm extensibility or advanced L7 traffic management, (5) lower per-pod resource overhead matters (Rust micro-proxy at 10-20 MB vs Envoy at 40-100+ MB).

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between Istio's PeerAuthentication STRICT and PERMISSIVE modes?
A: **STRICT**: Only accepts mTLS connections. Any plaintext request is rejected. Use in production after verifying all clients are meshed. **PERMISSIVE**: Accepts both mTLS and plaintext. Useful during migration when some services are not yet in the mesh. The gotcha: staying in PERMISSIVE long-term defeats the zero-trust model because unmeshed services can still communicate without authentication.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does a service mesh integrate with progressive delivery tools like Argo Rollouts?
A: The mesh provides the traffic-splitting primitive. Argo Rollouts (or Flagger) defines canary steps (e.g., 10% -> 30% -> 60% -> 100%) and the mesh's VirtualService (Istio) or TrafficSplit (Linkerd/SMI) routes the corresponding percentage of live traffic to the canary. The delivery tool monitors mesh metrics (error rate, latency) and automatically promotes or rolls back.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a gotcha with sidecar proxy lifecycle management that Istio Ambient solves?
A: In sidecar mode, the proxy and application share a pod lifecycle. Problems include: (1) sidecar not ready when app starts, causing connection failures, (2) proxy upgrades require pod restarts, (3) sidecar resource limits compete with application containers, (4) init container failures block the entire pod. Ambient mode decouples proxy lifecycle from application lifecycle — ztunnel runs as a DaemonSet, waypoints as separate Deployments.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare the control plane resource requirements of Istio vs Linkerd in production.
A: **Istio (istiod)**: Typically needs 1-2 GB RAM in production. Single binary combining Pilot, Citadel, and Galley functions. Heavier because it manages Envoy's complex configuration model. **Linkerd**: Control plane sits at 200-300 MB RAM. Lighter because the Rust micro-proxy needs less configuration and the overall feature surface is smaller. Both scale horizontally, but Linkerd's baseline is significantly lower.

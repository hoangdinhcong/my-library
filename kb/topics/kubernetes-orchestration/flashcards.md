---
topic: "kubernetes-orchestration"
domain: "devops"
created: "2026-03-20"
total_cards: 25
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four components of the Kubernetes control plane, and what does each do?
A: **kube-apiserver** -- Front door to the cluster, handles all API requests, the only component that talks to etcd. **etcd** -- Distributed key-value store holding all cluster state (Raft consensus). **kube-scheduler** -- Assigns Pods to Nodes via filter-then-score pipeline. **controller-manager** -- Runs reconciliation loops (Deployment, Node, Job controllers) that drive actual state toward desired state.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does the kube-scheduler decide which node to place a Pod on?
A: Two-phase pipeline: (1) **Filtering** -- eliminate nodes that cannot run the Pod (insufficient resources, taints, affinity violations). (2) **Scoring** -- rank remaining nodes by criteria (least-requested resources, topology spread, node affinity). The Pod is bound to the highest-scoring node. For GPU workloads, filtering checks extended resources like `nvidia.com/gpu`.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between ClusterIP, NodePort, LoadBalancer, and Ingress in Kubernetes?
A: **ClusterIP** -- Internal-only service, accessible within the cluster via DNS (`svc.cluster.local`). **NodePort** -- Exposes service on a static port (30000-32767) on every node's IP. **LoadBalancer** -- Provisions a cloud load balancer with an external IP. **Ingress** -- Layer 7 (HTTP/HTTPS) routing with host/path-based rules, requires an Ingress Controller. ClusterIP/NodePort/LB are L4; Ingress is L7.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why should you never use memory as a primary HPA metric for autoscaling?
A: Memory is too laggy -- it rises slowly (allocations build up) and drops slowly (garbage collection timing varies). Scaling down based on memory often causes OOMKills because pods get killed before they release memory. Use CPU or custom metrics (request rate, queue depth, inference latency) as primary HPA metrics instead.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How do VPA and HPA conflict, and how do you use them together safely?
A: If both target CPU/memory, they fight: HPA adjusts pod count based on usage while VPA adjusts resource requests, creating oscillation. Safe combination: let HPA scale horizontally on **custom metrics** (request rate, queue length) while VPA right-sizes **CPU/memory requests**. Alternatively, run VPA in "Off" mode for recommendations only, then manually set requests.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is KEDA and when would you use it over HPA?
A: KEDA (Kubernetes Event-Driven Autoscaling) extends HPA with 60+ event sources (Kafka, RabbitMQ, Redis, Prometheus, HTTP, cron). Use KEDA when scaling should be driven by external signals (queue depth, event count, scheduled times) rather than CPU/memory. Key advantage: KEDA can **scale to zero** replicas, saving costs for async/batch workloads with intermittent traffic.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three Kubernetes QoS classes and how are they determined?
A: **Guaranteed** -- requests == limits for ALL containers in the Pod. Last to be evicted, ideal for GPU/critical workloads. **Burstable** -- at least one container has requests != limits. Evicted before Guaranteed. **BestEffort** -- no requests or limits set. First to be evicted. QoS is automatically assigned based on resource spec, not explicitly set. Never use BestEffort in production.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: Your ML inference service takes 3 minutes to load model weights into GPU memory. Pods keep getting killed during startup. What probes do you configure?
A: Add a **startupProbe** with high failureThreshold: `failureThreshold: 30, periodSeconds: 10` gives 300 seconds (5 min) to start. Then configure **readinessProbe** (checks if model is loaded and ready for traffic) and **livenessProbe** (checks process is alive). Without startupProbe, the livenessProbe kills slow-starting pods before they finish loading.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Argo Rollouts canary deployment differ from a standard Kubernetes rolling update?
A: Rolling update blindly replaces pods with no traffic control or metric validation. Argo Rollouts canary provides: (1) **granular traffic splitting** (e.g., 10% -> 50% -> 100%), (2) **automated analysis** via Prometheus/Datadog metrics at each step, (3) **automatic rollback** if metrics degrade, (4) **pause steps** for manual approval. It uses separate stable/canary Services and integrates with ingress controllers for traffic routing.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between ArgoCD and Flux for GitOps? When would you choose each?
A: **ArgoCD** -- Rich web UI, project-based RBAC, great for teams that value visibility and manage <50 apps. Lower learning curve. **Flux** -- CLI-first, modular controllers (install only what you need), native HelmRelease CRD, built-in image automation. More Kubernetes-native. Choose ArgoCD for developer teams wanting visibility. Choose Flux for platform teams managing infrastructure at scale with IaC patterns.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why must GPU resource requests equal limits in Kubernetes, unlike CPU and memory?
A: GPUs are not overcommittable -- there is no "fractional GPU time-sharing" at the scheduler level. When a Pod requests 1 GPU, it gets exclusive access to that physical GPU. If requests != limits, the scheduler cannot guarantee GPU availability. This is why GPU Pods always get Guaranteed QoS class. For sharing a GPU, you must use MIG partitioning or time-slicing at the device plugin level.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is MIG (Multi-Instance GPU) and how does it differ from GPU time-slicing?
A: **MIG** (A100/H100 only) physically partitions a GPU into up to 7 isolated instances, each with dedicated compute cores and memory. Resource: `nvidia.com/mig-3g.20gb`. Provides true isolation -- one instance cannot affect another's performance. **Time-slicing** shares the full GPU across Pods by switching context rapidly. No memory isolation -- if one Pod uses too much memory, others crash. MIG for production multi-tenant; time-slicing for dev/test.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha with Kubernetes NetworkPolicies?
A: By default, Kubernetes allows **all** Pod-to-Pod traffic. NetworkPolicies are additive -- they only whitelist traffic, never explicitly deny it. The gotcha: if no NetworkPolicy selects a Pod, all traffic is allowed. You must apply a **default-deny** policy first, then add specific allow rules. Also, NetworkPolicies require a CNI plugin that supports them (Calico, Cilium -- not Flannel).

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are PV access modes (RWO, ROX, RWX) and which should you use for shared model weights in inference?
A: **RWO (ReadWriteOnce)** -- Single node read/write. For checkpoints, single-writer logs. **ROX (ReadOnlyMany)** -- Many nodes read-only. Ideal for **shared model weights across inference replicas** -- all pods read the same weights without write contention. **RWX (ReadWriteMany)** -- Many nodes read/write. For distributed training shared storage (EFS, NFS). ROX is the right choice for inference because model weights are immutable during serving.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: A team member committed a Kubernetes Secret manifest with API keys to Git. What should you do immediately, and what is the correct long-term solution?
A: **Immediately**: (1) Rotate the compromised API keys, (2) remove the secret from Git history (`git filter-repo`), (3) force-push the cleaned history. **Long-term**: Use External Secrets Operator to sync secrets from a vault (AWS Secrets Manager, HashiCorp Vault) or Sealed Secrets to encrypt secrets in Git. Enable encryption at rest for etcd. Add pre-commit hooks to scan for secrets (e.g., `trufflehog`, `gitleaks`).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three Pod Security Standards levels and which should you use for ML serving workloads?
A: **Privileged** -- Unrestricted, for system namespaces only. **Baseline** -- Prevents known privilege escalations (no hostNetwork, no privileged containers). **Restricted** -- Hardened: no root, read-only rootfs, drop all capabilities. For ML serving, use **Restricted** unless the workload needs GPU device access, in which case **Baseline** with specific capability additions. Apply via namespace labels: `pod-security.kubernetes.io/enforce: restricted`.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Karpenter differ from Cluster Autoscaler, and when should you use each?
A: **Cluster Autoscaler** -- Scales predefined node groups up/down. Takes 2-5 min. Supports AWS, GCP, Azure. **Karpenter** -- Provisions individual right-sized nodes per pending Pod in 30-60 seconds. Auto-selects instance types, first-class spot support with consolidation. EKS-primary (expanding to other clouds). Use Karpenter on EKS for faster scaling and better cost optimization. Use Cluster Autoscaler on GKE/AKS or when you need strict control over node configurations.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a PodDisruptionBudget and why is it critical for production services?
A: A PDB defines the minimum number of pods that must remain available during voluntary disruptions (node drains, cluster upgrades, scaling down). Without a PDB, `kubectl drain` or cluster autoscaler can kill ALL replicas simultaneously, causing downtime. Example: `minAvailable: 2` ensures at least 2 pods survive any disruption. Also supports `maxUnavailable` for percentage-based rules.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a Helm chart and what are the best practices for using Helm in production?
A: A Helm chart is a package of templated Kubernetes YAML manifests with configurable `values.yaml`. Best practices: (1) Pin chart versions in dependencies, (2) use `helm diff` plugin before upgrades to preview changes, (3) store values files in Git, never pass secrets via `--set`, (4) use `helm template` in CI to validate before deploying, (5) prefer Helm + ArgoCD over `helm install` directly for GitOps workflow, (6) create separate values files per environment (dev/staging/prod).

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: Your inference deployment has all replicas on the same node. That node goes down and you lose 100% of capacity. How do you prevent this?
A: Use **topologySpreadConstraints** to distribute pods across failure domains:
```yaml
topologySpreadConstraints:
- maxSkew: 1
  topologyKey: topology.kubernetes.io/zone
  whenUnsatisfiable: DoNotSchedule
```
This ensures pods spread evenly across availability zones. Also use **PodDisruptionBudget** to prevent voluntary disruptions from removing too many pods, and configure **anti-affinity** rules to avoid co-locating replicas on the same node.

### Card 21
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is KServe and what advantages does it provide over a plain Kubernetes Deployment for model serving?
A: KServe is a Kubernetes-native model serving framework that adds: (1) **Scale to zero** -- saves GPU costs when no traffic (cold start ~30s), (2) **Canary rollouts** -- percentage-based traffic routing between model versions, (3) **Multi-framework support** -- PyTorch, TensorFlow, Triton, vLLM via runtime configs, (4) **Autoscaling on concurrency** -- scales based on inference requests, not just CPU, (5) **Transformer pipeline** -- pre/post-processing as separate containers, (6) **Explainability** -- built-in SHAP/LIME support.

### Card 22
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the gotcha with omitting CPU limits in Kubernetes, and when is it actually a good practice?
A: The gotcha: without CPU limits, a single pod can consume all node CPU, starving other pods (noisy neighbor). However, **omitting CPU limits is often recommended** because CPU limits cause throttling via CFS (Completely Fair Scheduler) even when the node has spare capacity, reducing performance for bursty workloads. The safe approach: always set CPU **requests** (for scheduling guarantees) but omit CPU **limits** for non-GPU workloads. For GPU workloads, set requests == limits (Guaranteed QoS).

### Card 23
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How do Kueue and Volcano differ for GPU job scheduling in multi-tenant clusters?
A: **Kueue** -- Kubernetes-native job queuing system. Manages quotas, fair-sharing, and priority across teams. Uses ResourceFlavors to map queues to specific hardware. Recommended for most cases (2025+), lightweight, integrates with standard Jobs. **Volcano** -- Batch scheduler with gang scheduling (all-or-nothing Pod groups). Essential for distributed training where all workers must start together -- if 1 of 8 GPUs is unavailable, the entire job waits rather than partially starting. Use Kueue by default; add Volcano when you need gang scheduling.

### Card 24
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the "self-healing" mechanism in Kubernetes and which component is responsible?
A: Self-healing is driven by **controllers** in the controller-manager, each running a reconciliation loop: (1) Observe actual state via API server, (2) Compare to desired state stored in etcd, (3) Take corrective action. Example: Deployment controller sees 3 desired replicas but only 2 running -- it creates a new Pod. Node controller detects an unhealthy node -- it marks it NotReady and evicts Pods after a grace period. This is the "level-triggered" (not "edge-triggered") design: controllers always reconcile toward the full desired state, not just react to individual events.

### Card 25
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What right-sizing strategy should you follow for setting resource requests and limits on a new workload?
A: Five-step approach: (1) Deploy with VPA in "Off" (recommend-only) mode for 1 week. (2) Set CPU/memory **requests** to VPA's recommended p95 values. (3) Set memory **limits** to 1.5x requests (buffer for spikes). (4) **Omit CPU limits** for most workloads (avoids CFS throttling, lets pods burst). (5) For GPU workloads, set requests == limits (Guaranteed QoS required). Re-evaluate monthly as traffic patterns change. Use namespace ResourceQuotas as a safety net against over-provisioning.

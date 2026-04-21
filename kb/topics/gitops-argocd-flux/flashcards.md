---
topic: "gitops-argocd-flux"
domain: "devops"
created: "2026-04-02"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are the four OpenGitOps principles?
A: 1) **Declarative** — desired state expressed as config, 2) **Versioned and Immutable** — stored in Git with full history, 3) **Pulled Automatically** — agents pull from Git (not pushed by CI), 4) **Continuously Reconciled** — agents detect and correct drift automatically.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How does pull-based GitOps deployment differ from traditional CI push deployment in terms of security?
A: In pull-based GitOps, only the in-cluster agent needs Git access — CI pipelines no longer need cluster credentials. This eliminates credential sprawl and reduces the attack surface. In push-based CI/CD, the CI system needs direct `kubectl` access to the cluster, meaning cluster credentials must be stored in CI secrets.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are the three core ArgoCD server components and their roles?
A: 1) **API Server** — gRPC/REST gateway for UI, CLI, and CI integrations; handles auth/RBAC/SSO. 2) **Repo Server** — clones Git repos and generates K8s manifests (Helm template, Kustomize build, plain YAML). 3) **Application Controller** — core reconciliation loop that compares desired vs live state and triggers syncs.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How does Flux's architecture differ from ArgoCD's architecture?
A: Flux uses a **modular controller architecture** (GitOps Toolkit) — separate controllers for sources, kustomize, helm, notifications, and image automation that communicate via artifacts and CRDs. ArgoCD is more **monolithic** — API Server, Repo Server, and Application Controller work as a tightly integrated unit with a shared Redis cache. Flux has no UI; ArgoCD has a rich web dashboard.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What does `selfHeal: true` do in an ArgoCD Application sync policy?
A: It automatically reverts any manual changes made directly to the cluster (e.g., someone runs `kubectl scale` or `kubectl edit`). The Application Controller detects the drift between Git (desired state) and the cluster (live state) and reapplies the Git-declared manifests within the reconciliation interval.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What does `prune: true` do in both ArgoCD and Flux, and why is it important for GitOps?
A: It deletes Kubernetes resources that have been removed from the Git repository. Without pruning, removing a manifest from Git would leave the resource running in the cluster (orphaned). Pruning ensures Git remains the single source of truth — if it is not in Git, it should not be in the cluster.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: You need to deploy the same app to 15 clusters with slight config variations. Which ArgoCD feature handles this, and how?
A: **ApplicationSet** with a generator (list, cluster, git, matrix, etc.). You define a template Application and a generator that produces parameter sets. ArgoCD automatically creates and manages one Application per cluster. Example: a list generator with cluster name/URL pairs, and the template uses `{{cluster}}` to select the right overlay path.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: Name the four Flux core controllers and what CRDs each manages.
A: 1) **Source Controller** — `GitRepository`, `OCIRepository`, `HelmRepository`, `Bucket`. 2) **Kustomize Controller** — `Kustomization`. 3) **Helm Controller** — `HelmRelease`. 4) **Notification Controller** — `Alert`, `Provider`, `Receiver`.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is the "App repo + Config repo" pattern and why is it recommended as a starting point for GitOps?
A: Application source code lives in one repo (with CI that builds/tests/pushes images), and Kubernetes manifests live in a separate config repo (which the GitOps controller watches). This separates concerns: developers work in the app repo, CI handles image builds, and the config repo is the single source of truth for deployment state. It prevents CI from needing cluster credentials and makes the deployment audit trail clean.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: When would you choose a monorepo over a multi-repo structure for GitOps?
A: Choose monorepo when: a single platform team manages all infrastructure, you want atomic commits across cluster and app changes, and the org is small (< 5 services). Choose multi-repo when: different teams own different services, you need per-repo access control, and repos would otherwise grow too large (slowing reconciliation).

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: Compare three GitOps secrets management approaches: Sealed Secrets, SOPS, and External Secrets Operator.
A: **Sealed Secrets**: encrypt with `kubeseal` CLI, commit SealedSecret CRD to Git, controller decrypts in-cluster. Best for simple/single-cluster. **SOPS + age**: encrypt YAML values in-place, decrypt at apply time. Native Flux support. Best for multi-cloud. **External Secrets Operator**: ExternalSecret CRD references Vault/AWS SM/GCP SM, ESO fetches real secrets. Best for enterprises with existing secret stores.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when first enabling `prune: true` in a GitOps setup?
A: Resources that were deployed manually (not via Git) or that predate the GitOps adoption will be **deleted** because they do not exist in the Git source. Before enabling pruning, you must ensure all existing resources are represented in Git. A safe migration path: start with `prune: false`, verify everything is Synced, add any missing manifests to Git, then enable pruning.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How do you perform a rollback in a GitOps workflow?
A: Run `git revert <bad-commit>` and push. The GitOps controller detects the change and automatically syncs the cluster to the reverted state. ArgoCD also supports `argocd app rollback <app> <history-id>` for quick rollbacks via its application history. The key insight: rollback is just another Git commit, so it is auditable and repeatable.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: Your team uses Terraform for infrastructure and is adopting GitOps. How do Terraform and GitOps complement each other?
A: They operate at different layers. **Terraform** manages the infrastructure layer: VPCs, EKS/GKE clusters, databases, DNS, IAM. **GitOps (ArgoCD/Flux)** manages the workload layer: Deployments, Services, ConfigMaps, Ingresses running inside those clusters. Typical flow: Terraform provisions the cluster, then the GitOps controller is bootstrapped onto it, and all application workloads are managed via Git.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: Scenario: Your staging cluster shows "OutOfSync" in ArgoCD but nobody has merged a PR recently. What are the likely causes?
A: 1) Someone made a manual `kubectl` change to the cluster (drift). 2) An admission webhook or controller mutated a resource (e.g., added default labels). 3) A CRD defaulting added fields not present in Git manifests. 4) Helm chart rendered differently due to upstream chart update. Debug with `argocd app diff <app>` to see exactly what differs.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: When should you choose ArgoCD over Flux for a new project?
A: Choose ArgoCD when: the team is mixed (devs + ops) and needs a web UI for visibility; you want built-in SSO/RBAC; you need to demo deployments to non-technical stakeholders; or it is your first GitOps project (lower learning curve). Choose Flux when: the team is Kubernetes-savvy and prefers CLI/CRDs; you need native SOPS secret decryption; you want lighter resource footprint; or you are building a platform engineering layer.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are ArgoCD sync waves and when would you use them?
A: Sync waves are numeric annotations (`argocd.argoproj.io/sync-wave: "N"`) that control the order in which resources are applied. Lower numbers are applied first. Use cases: ensure namespaces and CRDs are created before resources that depend on them (wave 0), then config/secrets (wave 1), then deployments (wave 2), then ingress routes (wave 3). Flux uses `dependsOn` between Kustomizations for the same purpose.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when storing ArgoCD Application resources in Git (the "app of apps" pattern)?
A: Circular dependency or infinite reconciliation loops. If the Application that manages ArgoCD itself is also managed by ArgoCD, a misconfiguration can lock you out. Best practice: bootstrap ArgoCD with a minimal "root" Application applied manually (or via Terraform), then let that root Application manage all other Applications declaratively. Also, always set `selfHeal: true` carefully on the root app — a typo could delete ArgoCD itself.

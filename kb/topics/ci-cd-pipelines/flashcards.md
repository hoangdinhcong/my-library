---
topic: "ci-cd-pipelines"
domain: "devops"
created: "2026-03-20"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three distinct practices in CI/CD, and how do they differ?
A: **CI (Continuous Integration)**: merge frequently + automated build/test on every commit. **CD (Continuous Delivery)**: mainline is always deployable, manual approval gate before production. **CD (Continuous Deployment)**: every passing commit is automatically deployed to production with no manual gate.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the "immutable artifact promotion" principle and why does it matter?
A: Build the application exactly once to produce an immutable artifact (e.g., a container image with SHA digest), then promote that exact artifact through environments (dev, staging, prod) changing only configuration. This eliminates environment drift caused by rebuilding with different dependencies or toolchain versions.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How do GitHub Actions reusable workflows differ from composite actions?
A: **Reusable workflows** are full workflow templates (multiple jobs) invoked via `workflow_call`, can receive secrets, but cannot call other reusable workflows. **Composite actions** combine multiple steps within a single job step, cannot access secrets directly, but can nest up to 10 levels. Use reusable workflows as "pipeline templates" and composite actions as "shared task templates."

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the correct order for security scanning in a CI/CD pipeline?
A: 1) **Secrets scanning** (pre-commit hook), 2) **SAST + SCA** (on every PR/commit -- static code analysis + dependency vulnerabilities), 3) **Container scanning** (after image build), 4) **DAST** (against staging/running application), 5) **SBOM generation** (at release time). Run scans in parallel with tests where possible.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare blue-green, canary, and rolling deployment strategies. When would you choose each?
A: **Rolling**: gradual pod replacement, zero downtime, simple, but slow rollback and mixed versions during rollout. Default for most apps. **Blue-green**: instant traffic switch, instant rollback, but requires double infrastructure. Good for critical apps needing fast rollback. **Canary**: gradual traffic shift (1-100%) with metric-driven promotion, best for high-traffic apps where you want real-user validation before full rollout.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four DORA metrics, and what are the "elite" benchmarks for each?
A: 1) **Deployment Frequency**: multiple times per day. 2) **Lead Time for Changes**: less than 1 hour from commit to production. 3) **Change Failure Rate**: 0-15% of deployments cause failures. 4) **Time to Restore (MTTR)**: less than 1 hour to recover from a failed deployment.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Scenario] Your team's CI pipeline takes 40 minutes per PR. Developers are stacking PRs and context-switching. What are 3 concrete actions to reduce build time?
A: 1) **Parallelize stages**: run lint, unit tests, and security scans concurrently instead of sequentially. 2) **Add aggressive caching**: dependency cache (npm/pip), Docker layer cache (`cache-from: type=gha`), and build output cache. 3) **Use affected detection**: only run tests for changed packages and their dependents (Nx affected or Turborepo filter) instead of the full suite. Additional: use `concurrency.cancel-in-progress` to stop stale runs, right-size runners, move slow E2E tests to a separate nightly job.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is SLSA and what are its four levels?
A: SLSA (Supply-chain Levels for Software Artifacts) is a security framework for build integrity. **Level 1**: documented, automated build process. **Level 2**: tamper-resistant build service with authenticated provenance. **Level 3**: hardened build platform with non-falsifiable provenance. **Level 4**: two-person review, hermetic and reproducible builds. Implemented via Sigstore Cosign signatures and provenance attestations.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Gotcha] Why should you never rebuild artifacts for different environments, and what should you do instead?
A: Rebuilding introduces drift: different dependency versions may resolve, build tools may differ, or environment-specific code paths may diverge. Instead, build once to create an immutable artifact (container image with SHA digest) and promote that exact artifact through environments, injecting environment-specific configuration via environment variables, ConfigMaps, or secrets at deploy time.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does GitLab CI's `needs:` keyword change pipeline execution compared to default stage-based ordering?
A: By default, GitLab CI runs jobs sequentially by stage (all jobs in stage N must complete before stage N+1 starts). The `needs:` keyword enables DAG (Directed Acyclic Graph) pipelines where a job starts as soon as its declared dependencies finish, regardless of stage boundaries. This can significantly reduce total pipeline time by eliminating unnecessary waiting.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between SAST and DAST? When do you run each?
A: **SAST** (Static Application Security Testing) analyzes source code without running it, finding issues like SQL injection and XSS patterns. Run on every commit/PR for fast feedback. **DAST** (Dynamic Application Security Testing) tests a running application by sending HTTP requests and observing responses. Run against staging environments. SAST catches code-level patterns; DAST catches runtime issues like misconfigurations and authentication flaws.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Application] You are setting up CI/CD for an ML model that predicts customer churn. What pipeline stages would you add beyond standard code CI?
A: Beyond lint/test/build: 1) **Data validation** -- schema checks, distribution drift detection against reference data (Great Expectations/Pandera). 2) **Training** -- reproducible with DVC for data versioning. 3) **Model evaluation** -- performance thresholds (accuracy, F1), regression tests against critical data slices, bias/fairness checks. 4) **Model registration** -- push passing model to MLflow registry with metrics. 5) **PR reporting** -- use CML to post metrics/plots as PR comments. 6) **Deployment** -- canary or shadow mode with production monitoring.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Gotcha] What is a common mistake with security scanning in pipelines, and how should it be handled?
A: Blocking every PR on any security finding, including low-severity or false positives. This leads to developers ignoring or circumventing the pipeline. Instead: start in "informational" mode (report but do not block), progressively enforce starting with critical/high findings only, run scans in parallel with tests (not as a sequential gate), and establish a triage process for findings rather than treating all alerts equally.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the role of feature flags in continuous deployment, and how do they relate to trunk-based development?
A: Feature flags decouple deployment from release. Code is deployed to production with the feature disabled behind a flag, then enabled gradually for specific users or percentages via a flag service (LaunchDarkly, Unleash, Flipt). This enables trunk-based development: developers merge incomplete features to main safely because the code is dormant until the flag is enabled. Instant disable provides a faster rollback than redeploying.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Nx's "affected" detection work for monorepo CI optimization, and why is it more effective than caching alone?
A: Nx builds a dependency graph of all projects in the monorepo. When code changes, `nx affected` determines which projects are impacted (changed + their dependents) and runs tasks only for those. This is more impactful than caching because it eliminates entire jobs: running 4 packages instead of 45 beats any cache hit optimization. Remote caching is complementary -- it speeds up the tasks that do run.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Scenario] Your team deploys once a week with a 25% change failure rate. Which DORA metrics category does this place you in, and what are two concrete steps to improve?
A: Weekly deployment = High (not Elite). 25% CFR = Medium/High. Steps: 1) **Add canary deployments** with automated metric analysis (Argo Rollouts) to catch failures before full rollout, reducing CFR. 2) **Reduce batch size** -- deploy smaller changes more frequently (aim for daily) so each deployment has less risk and failures are easier to diagnose, improving both frequency and CFR.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is an SBOM and why is it important for CI/CD security?
A: An SBOM (Software Bill of Materials) is a machine-readable inventory of every software component in your application, generated in SPDX or CycloneDX format. It enables: rapid vulnerability response (know if you use a vulnerable library), compliance auditing, license tracking, and supply chain transparency. Generate during builds using tools like Syft, Trivy, or native package managers.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Gotcha] Why is pinning GitHub Actions to `@v4` (tag) instead of a commit SHA a security risk?
A: Tags are mutable -- a compromised action maintainer could push malicious code to an existing tag. Pinning to a commit SHA (e.g., `actions/checkout@a5ac7e51b41094c92402da3b24376905380afc29`) ensures you run exactly the code you reviewed. This is a supply chain security best practice aligned with SLSA principles. Use Dependabot or Renovate to automate SHA updates when new versions are released.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the Terraform plan/apply pipeline pattern and why is it important?
A: Run `terraform plan -out=tfplan` on PRs and post the plan as a PR comment for review. On merge to main, download the saved plan artifact and run `terraform apply tfplan` with a manual approval gate (environment protection). The key: apply the exact plan that was reviewed, never re-plan at apply time. This prevents infrastructure drift and ensures reviewers see exactly what will change.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: [Application] You have a monorepo with a React frontend, Node API, Python ML service, and shared protobuf definitions. A PR changes only the protobuf files. Which services should your CI pipeline test?
A: All three services (React frontend, Node API, Python ML service) because they all depend on the shared protobuf definitions. This is where graph-aware affected detection (Nx, Turborepo, Bazel) is essential -- it traces the dependency graph from the changed package to all its dependents. Simple path filters would miss this transitive dependency and only trigger the protobuf package's own tests.

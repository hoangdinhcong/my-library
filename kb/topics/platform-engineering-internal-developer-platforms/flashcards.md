---
topic: "platform-engineering-internal-developer-platforms"
domain: "devops"
created: "2026-03-26"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is platform engineering, and why did it emerge from DevOps?
A: Platform engineering is the discipline of designing and maintaining self-service internal developer platforms (IDPs) that reduce cognitive load on development teams. It emerged because "you build it, you run it" DevOps overwhelmed developers with infrastructure complexity -- instead of every team becoming infra experts, a dedicated platform team builds curated tooling and abstractions as a product.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What are the three architectural layers of an Internal Developer Platform (IDP)?
A: 1. **Developer Interface Plane** -- portal, CLI, API, IDE plugins (how developers interact). 2. **Platform Orchestration Plane** -- resolves developer intent into infrastructure actions, manages config per environment (the brain). 3. **Infrastructure Plane** -- actual resources: Kubernetes, Terraform, CI/CD, observability, secrets management.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is a "golden path" in platform engineering, and what is the key design principle?
A: A golden path is an opinionated, well-supported default way to accomplish a common task (e.g., "create a microservice"). The key principle is **optional but convenient** -- it should be the path of least resistance so developers voluntarily choose it, but they CAN deviate if needed.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How does the "platform-as-a-product" mindset differ from treating platform as an ops/infra team?
A: Platform-as-a-product means: developers are your users (do user research), the platform has a roadmap (prioritize by user impact), adoption is earned not mandated (if devs route around you, that's a UX problem), and you measure outcomes (time-to-deploy, satisfaction). An ops team takes tickets and fulfills requests; a product team identifies needs and builds self-service solutions.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: In Team Topologies, what are the four team types and how do they relate to platform engineering?
A: 1. **Stream-aligned teams** -- own features, consume the platform. 2. **Platform teams** -- own developer experience, build self-service capabilities. 3. **Enabling teams** -- help stream-aligned teams adopt new capabilities, then step back. 4. **Complicated-subsystem teams** -- own deep specialist domains (ML infra, video encoding). The platform team's goal is reducing cognitive load on stream-aligned teams.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the difference between Backstage and Humanitec in the IDP architecture?
A: **Backstage** is a developer portal framework (interface plane) -- it provides service catalog, templates, docs, and plugin ecosystem. **Humanitec** is a platform orchestrator (orchestration plane) -- it resolves developer intent into environment-specific infrastructure configs. They solve different layers: Backstage is the UI, Humanitec is the brain. You might use both together.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the anti-pattern of "building the front end first," and why is it dangerous?
A: Teams mistake the developer portal (like Backstage) for the entire platform and build the UI before the backend automation exists. This creates a portal that is just a prettier ticket queue -- developers fill a form, but someone still manually provisions resources behind the scenes. Fix: build APIs and automation first, add the portal UI as a layer on top.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What are the 5 dimensions of the CNCF Platform Engineering Maturity Model?
A: 1. **Investment** -- how staff/funds are allocated. 2. **Adoption** -- why and how users discover/use capabilities. 3. **Interfaces** -- how users interact with the platform. 4. **Operations** -- how the platform is planned, developed, maintained. 5. **Measurement** -- how feedback is gathered and incorporated. Each dimension progresses independently through 4 levels: Provisional, Operationalized, Scalable, Optimizing.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Scenario: Your company has 80 developers across 6 teams. Provisioning a new service takes 5 days because teams must file tickets to infra. Leadership says "just hire more infra engineers." What's the platform engineering counterargument?
A: Adding infra engineers scales linearly -- each new service still takes tickets. Platform engineering creates self-service capabilities that scale sublinearly: build golden path templates once, every team uses them independently. The 5-day wait drops to under an hour. Measure: if 6 teams each deploy 2 new services/quarter, that's 60 days of wait time eliminated per quarter vs. the cost of one platform engineer.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is Crossplane, and how does it differ from Terraform for platform engineering?
A: Crossplane manages cloud infrastructure as Kubernetes custom resources (CRDs), making infrastructure provisioning GitOps-native and declarative within the K8s ecosystem. Terraform uses HCL files and state management outside K8s. Key difference: Crossplane enables a K8s-native control plane where developers can request resources via kubectl/YAML; Terraform requires a separate workflow. Crossplane needs deeper K8s expertise; Terraform is more broadly known.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the "golden cage" anti-pattern?
A: When a platform is designed as a rigid, one-size-fits-all solution that fails to accommodate diverse team needs. Example: the platform only supports Java microservices, but the data team needs Python and the frontend team needs Node.js. Fix: design for extensibility with composable building blocks, not monolithic templates. Allow teams to contribute their own golden paths within the platform framework.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is Score (CNCF), and what problem does it solve?
A: Score is a workload specification that lets developers declare what their service needs (containers, databases, DNS) in a single, environment-agnostic YAML file (~10 lines). The platform orchestrator then resolves this to environment-specific infrastructure (shared Postgres in dev, managed Cloud SQL with HA in prod). It solves the problem of developers needing to understand infrastructure differences across environments.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Gotcha: Why is "copying Spotify's platform" a common mistake, and what should you extract instead?
A: Spotify built Backstage for 1000+ engineers with unique cultural norms (autonomous squads, deep open-source investment). Copying their architecture at 50 engineers creates overengineering. Extract their **principles** instead: treat platform as a product, give teams ownership to contribute, make golden paths optional but convenient, measure developer satisfaction. The architecture must fit YOUR scale and constraints.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What is the recommended incremental approach to building an IDP? (4 phases)
A: **Phase 1 (Month 1-3):** Standardize CI/CD templates, create common Terraform modules, basic service catalog. **Phase 2 (Month 3-6):** Add developer portal with templates that actually provision infrastructure. **Phase 3 (Month 6-12):** Platform orchestrator for dynamic config management and policy enforcement. **Phase 4 (Month 12+):** Plugin ecosystem, self-service for non-standard resources, cost visibility.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: What are the three interaction modes in Team Topologies, and which should platform teams primarily use?
A: 1. **X-as-a-Service** -- provide capabilities via self-service APIs (platform teams' primary mode). 2. **Facilitation** -- teach and coach (enabling teams' mode). 3. **Collaboration** -- work closely together on shared goals (should be temporary). If a platform team is permanently in collaboration mode with stream-aligned teams, it signals unclear boundaries or missing self-service capabilities.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: Scenario: You've built a platform with Backstage and automated provisioning. After 3 months, only 2 of 8 teams use it. The others still file infra tickets. What went wrong, and how do you fix it?
A: Likely anti-patterns: "if you build it, they will come" (no internal marketing), no shared ownership (teams weren't involved in design), or the golden paths don't match their actual workflows. Fix: 1) Survey non-adopting teams to understand their friction, 2) Co-develop templates with those teams, 3) Share success stories from adopting teams, 4) Run office hours, 5) Track and eliminate the top 3 friction points. Never mandate -- earn adoption.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: How do DORA metrics and the SPACE framework complement each other for measuring platform success?
A: DORA measures **deployment performance** (frequency, lead time, failure rate, recovery time) -- tells you if the platform is improving delivery speed and reliability. SPACE measures **developer experience** (satisfaction, performance, activity, communication, efficiency) -- tells you if developers are actually happier and more productive. A platform could improve DORA metrics through mandates while tanking SPACE scores. Both are needed.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-27"
- repetitions: 0
- last_quality: null

Q: When should an organization NOT invest in platform engineering yet?
A: Under 20 developers (overhead exceeds benefit), single product with a single team (good DevOps practices suffice), or the organization isn't ready for product-thinking culture (the platform will degrade into a ticket queue with a portal skin). Platform engineering requires executive sponsorship, dedicated team, and willingness to treat developers as customers -- without these prerequisites, start with standardizing CI/CD and Terraform modules instead.

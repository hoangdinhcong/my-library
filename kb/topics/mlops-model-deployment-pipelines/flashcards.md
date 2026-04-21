---
topic: "mlops-model-deployment-pipelines"
domain: "ai-engineering"
created: "2026-03-24"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the three MLOps maturity levels in Google's framework, and what distinguishes each?
A: **Level 0 (Manual):** Data scientists train in notebooks, hand off model files to engineers. No automation, no monitoring. **Level 1 (ML Pipeline Automation):** Containerized, reproducible training pipelines with automated retraining triggers (schedule, drift, data arrival). Key principle: experimental-operational symmetry. **Level 2 (CI/CD/CT):** Full automation -- CI tests data schemas + model quality (not just code), CD deploys training pipelines (not just artifacts), CT (Continuous Training) automatically retrains on drift detection.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does ML CI/CD differ from traditional software CI/CD?
A: Three key differences: (1) **CI tests more than code** -- also tests data schemas, feature distributions, and model quality metrics. (2) **CD deploys a training pipeline**, not a single artifact -- the pipeline produces the serving model. (3) **CT (Continuous Training)** is unique to ML -- automatically retrains models when drift is detected or on schedule. Traditional CD has no equivalent of "the deployed thing degrades because its input distribution changed."

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is training-serving skew and how does a feature store solve it?
A: Training-serving skew occurs when features are computed differently at training time vs. inference time, causing silent accuracy degradation. A feature store solves this by providing a single feature definition used for both offline (training) and online (serving) computation. The offline store serves historical features for training; the online store serves low-latency lookups at inference. Same transformation logic, same feature values.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the difference between data drift and concept drift? Which is harder to detect and why?
A: **Data drift:** the distribution of input features changes (e.g., users start behaving differently). Detectable via statistical tests (KS, PSI) comparing production data to training data. **Concept drift:** the relationship between inputs and outputs changes (e.g., what constitutes fraud evolves). Harder to detect because it requires ground truth labels, which often arrive with significant delay (days/weeks). You can have data drift without model degradation, and concept drift without data drift.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: When would you use shadow deployment vs. canary deployment for an ML model?
A: **Shadow deployment** when the new model is fundamentally different (new architecture, new features) or in high-stakes domains (finance, healthcare). The new model sees 100% of live traffic but predictions are only logged, never served -- zero user risk. **Canary deployment** when making incremental improvements to an existing model. Route 5-10% of traffic to the new version, monitor quality metrics, gradually increase. Faster feedback loop than shadow but with controlled user exposure.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Compare KServe and Seldon Core for model serving on Kubernetes. When would you choose each?
A: **KServe:** CNCF project, lighter footprint, native Knative autoscaling (scale-to-zero for cost savings), simpler single-model deployments, better serverless story. Choose for: standard model serving, cost-sensitive environments, simpler setups. **Seldon Core:** Richer deployment strategies (canary, A/B, multi-armed bandit), inference graphs (chain preprocessor -> model -> explainer), heavier. Choose for: complex inference pipelines, advanced deployment strategies, when you need built-in explainability.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a model registry and what should be versioned alongside the model weights?
A: A model registry is the single source of truth for production models -- it tracks versions and manages lifecycle stages (Staging -> Production -> Archived). Beyond weights, you must version: (1) training data snapshot/hash (DVC, lakeFS), (2) feature transformation code, (3) hyperparameters and training config, (4) evaluation metrics on holdout sets, (5) environment/dependency spec (conda.yaml), (6) model card (purpose, limitations, author).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: Your fraud detection model's precision has dropped from 82% to 68% over the past two weeks, but your data drift monitors show no significant feature distribution changes. What is likely happening and how do you investigate?
A: This is likely **concept drift** -- the relationship between features and fraud patterns has changed (e.g., new fraud techniques emerged). Investigation steps: (1) Check ground truth labels -- are new fraud patterns appearing that were absent from training data? (2) Analyze false positives/negatives -- what segments are failing? (3) Check for label distribution shift. (4) Look at upstream data pipelines for silent schema changes that pass drift tests but alter semantics. Remediation: retrain on recent labeled data, possibly add new features targeting the new fraud patterns.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the Population Stability Index (PSI) and what thresholds indicate significant drift?
A: PSI measures the magnitude of distribution shift between a reference (training) and current (production) dataset. Calculated as: PSI = sum((actual% - expected%) * ln(actual%/expected%)). Thresholds: **PSI < 0.1** = no significant drift. **0.1 < PSI < 0.2** = moderate drift, investigate. **PSI > 0.2** = significant drift, likely retraining needed. Commonly used for tabular feature monitoring.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the four common triggers for Continuous Training (CT), and when is each appropriate?
A: (1) **Scheduled** (weekly/monthly) -- simplest, good when data arrives regularly and drift is gradual. (2) **Data-driven** -- trigger when new data volume exceeds threshold, good for data that arrives in bursts. (3) **Performance-driven** -- trigger when drift detected or accuracy drops below threshold, most resource-efficient but requires monitoring infrastructure. (4) **On-demand** -- manual trigger after feature engineering changes or architecture updates. Most teams start with scheduled + performance-driven hybrid.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when implementing drift detection that leads to false alarms?
A: **Monitoring individual features independently without considering multivariate relationships.** A feature might shift distribution without affecting model performance (the model may not even use that feature heavily), triggering unnecessary retraining. Also: using too-sensitive thresholds, not accounting for natural seasonal patterns (weekend vs. weekday data looks "drifted"), and running tests on too-small sample windows that produce noisy statistics. Always correlate drift signals with actual model performance degradation before triggering retraining.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: You need to deploy an ML system that serves 10,000 requests/second with P99 latency under 50ms. The model is an XGBoost classifier. What serving architecture would you choose?
A: XGBoost is CPU-friendly and fast. Architecture: (1) **KServe** with the XGBoost runtime on Kubernetes -- native autoscaling handles the throughput. (2) Use **horizontal pod autoscaling** based on request rate. (3) Pre-compute features in an **online feature store** (Feast/Redis) to avoid feature computation latency. (4) Consider **ONNX conversion** of the XGBoost model for optimized inference. (5) Put an **inference cache** (Redis) in front for repeated identical inputs. Do NOT use vLLM/TGI (those are for LLMs) or GPU instances (XGBoost doesn't benefit).

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does MLflow integrate with Kubeflow Pipelines and Seldon Core in a typical MLOps stack?
A: They handle different layers: **Kubeflow Pipelines** orchestrates the training DAG (data prep -> training -> evaluation -> registration). **MLflow** is called within pipeline steps to log experiments, metrics, and register model versions. **Seldon Core** deploys the registered model from MLflow's model registry as a Kubernetes-native inference service. The flow: Kubeflow runs training step -> step logs to MLflow -> step registers model in MLflow registry -> deployment step creates/updates Seldon SeldonDeployment pointing to the new model URI.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: When do you NOT need a feature store? When is it essential?
A: **Skip it if:** fewer than 5 models in production, features are simple transformations, batch-only inference, single team owns all features. **Essential when:** training-serving skew is causing production accuracy issues, multiple teams share features, you need real-time features from streaming data, regulatory requirements demand feature lineage/auditing, or you need point-in-time correct feature joins for training data.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Compare Kubeflow Pipelines vs. Airflow for ML pipeline orchestration. What is the key architectural difference?
A: **Kubeflow Pipelines** is ML-native and Kubernetes-native: each pipeline step runs as a container with built-in artifact caching, ML metadata tracking, and GPU scheduling. Designed for ML from the ground up. **Airflow** is a general-purpose DAG scheduler originally built for ETL; ML support comes through plugins/custom operators. Key difference: Kubeflow treats pipelines as first-class ML artifacts (versioned, reproducible, cached), while Airflow treats them as scheduled task graphs. Choose Kubeflow for ML-heavy workloads on K8s; Airflow when ML is one of many scheduled workloads.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is "experimental-operational symmetry" in MLOps and why does it matter?
A: It means the ML pipeline you run during development/experimentation is identical to the one that runs in production for retraining. Same code, same containerized steps, same feature transformations. It matters because without it, models that work in notebooks fail silently in production due to environment differences, different preprocessing, or missing dependencies. This is the core principle of MLOps Level 1 -- eliminating the gap between how a data scientist trains a model and how production retrains it.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when using A/B testing for ML model comparison in production?
A: **Insufficient sample size and duration.** ML model differences often produce small effect sizes on business metrics, requiring large samples for statistical significance. Teams often declare a winner too early (peeking problem) or don't account for novelty effects (users interact differently with new predictions simply because they are different, not better). Also: not controlling for confounders -- time-of-day, seasonal patterns, or marketing campaigns can corrupt A/B results. Run power analysis before starting, use sequential testing methods, and always have a holdout group.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Scenario: Your team has a fine-tuned LLM and a RAG pipeline. You need to deploy both in production with proper MLOps. What are the MLOps-specific concerns beyond standard deployment?
A: (1) **Embedding model versioning** -- track which embedding model version created each vector index; changing the model requires full re-indexing. (2) **Index refresh pipeline** -- orchestrate re-embedding when documents update or embedding model changes. (3) **Retrieval quality monitoring** -- track relevance scores, retrieval latency, and context utilization over time. (4) **LLM serving** -- use vLLM/TGI for efficient batched inference with GPU, not standard model servers. (5) **Prompt versioning** -- version prompts alongside model versions in the registry. (6) **Hallucination monitoring** -- track grounding metrics (is the LLM using retrieved context?). (7) **A/B test retrieval strategies** -- chunk sizes, reranking models, number of retrieved docs.

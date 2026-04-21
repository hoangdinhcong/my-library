---
title: "MLOps & ML Model Deployment Pipelines"
domain: "ai-engineering"
tags: [mlops, model-serving, model-registry, feature-store, experiment-tracking, drift-detection, kubeflow, mlflow, seldon-core, kserve, model-monitoring, pipeline-orchestration, continuous-training]
created: "2026-03-24"
updated: "2026-03-24"
sources:
  - "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  - "https://ubuntu.com/blog/mlops-pipeline-with-mlflow-seldon-core-and-kubeflow-pipelines"
  - "https://www.evidentlyai.com/ml-in-production/data-drift"
  - "https://www.evidentlyai.com/ml-in-production/concept-drift"
  - "https://lakefs.io/mlops/mlops-tools/"
  - "https://www.databricks.com/blog/mlops-frameworks-complete-guide-tools-and-platforms-production-ml"
  - "https://www.marktechpost.com/2026/03/21/safely-deploying-ml-models-to-production-four-controlled-strategies-a-b-canary-interleaved-shadow-testing/"
  - "https://ml-ops.org/content/mlops-principles"
connections:
  - "docker-containerization"
  - "kubernetes-orchestration"
  - "ci-cd-pipelines"
  - "llm-fine-tuning-model-customization"
  - "rag-retrieval-augmented-generation"
  - "terraform-infrastructure-as-code"
  - "system-design-ai-systems"
  - "vector-databases-embeddings"
  - "observability-sre-practices"
  - "event-driven-architecture-message-queues"
status: "draft"
---

## Overview

MLOps is the discipline of deploying, monitoring, and managing machine learning models in production -- reliably, repeatedly, and at scale. If you already know CI/CD and Kubernetes, think of MLOps as extending those principles to handle the unique challenges of ML: models degrade silently (data drift), their behavior depends on both code *and* data, and "deploying a model" is not a one-time event but a continuous loop of training, validating, serving, monitoring, and retraining. The Google Cloud MLOps whitepaper puts it bluntly: only a small fraction of a production ML system is actual model code; the required surrounding infrastructure is vast.

For an AI engineer shipping fine-tuned LLMs, RAG pipelines, or classical ML models, MLOps is where your prototypes become products. The gap between a Jupyter notebook that achieves 95% accuracy and a production system that maintains that accuracy at 10,000 requests/second with sub-100ms latency -- that gap is MLOps. This note focuses on the operational patterns and tools that bridge it: experiment tracking, model registries, feature stores, serving infrastructure, drift detection, and pipeline orchestration.

The ecosystem has matured rapidly. By 2026 the dominant open-source stack has converged around MLflow (experiment tracking + registry), Kubeflow (pipeline orchestration), and KServe/Seldon Core (model serving on Kubernetes), with commercial platforms like Databricks, SageMaker, and Vertex AI offering integrated alternatives. The patterns are tool-agnostic; the tools are interchangeable.

## Core Concepts

### MLOps Maturity Levels (Google's Framework)

**Level 0 -- Manual.** Data scientists train in notebooks, hand off a serialized model file to engineers, who write custom serving code. No automation, no monitoring, no reproducibility. Every deployment is a snowflake.

**Level 1 -- ML Pipeline Automation.** Training is a reproducible, containerized pipeline that runs on a trigger (schedule, data arrival, performance degradation). Feature engineering, training, validation, and deployment are automated steps. The key principle is *experimental-operational symmetry*: the pipeline you run in development is identical to the one that runs in production.

**Level 2 -- CI/CD/CT Automation.** Full automation of the entire lifecycle. CI tests not just code but also data schemas and model quality. CD deploys not a model artifact but a *training pipeline* that produces a serving model. CT (Continuous Training) -- unique to ML -- automatically retrains when drift is detected or on schedule. This is the target state.

### The ML Lifecycle Loop

```
Data Ingestion → Feature Engineering → Training → Evaluation → Registry → Deployment → Monitoring → Retraining
      ↑                                                                                                    |
      └────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

Unlike software deployments that are "done" once code ships, ML deployments are inherently cyclical. The model's operating environment (data) constantly shifts, so the system must detect degradation and trigger retraining autonomously.

## How It Works

### 1. Experiment Tracking

Every training run produces artifacts: hyperparameters, metrics, model weights, dataset versions, environment specs. Experiment tracking captures all of this so any run can be reproduced.

**MLflow Tracking -- the standard:**

```python
import mlflow

mlflow.set_experiment("fraud-detection-v2")

with mlflow.start_run(run_name="xgboost-tuned"):
    mlflow.log_params({
        "max_depth": 8,
        "learning_rate": 0.05,
        "n_estimators": 500,
        "scale_pos_weight": 12.3,  # class imbalance ratio
    })

    model = train_xgboost(X_train, y_train, **params)

    mlflow.log_metrics({
        "auc_roc": 0.974,
        "precision_at_95_recall": 0.82,
        "inference_latency_p99_ms": 4.2,
    })

    # Log model with signature for serving
    mlflow.xgboost.log_model(
        model, "model",
        registered_model_name="fraud-detector",
        signature=mlflow.models.infer_signature(X_train, y_train),
    )
```

**Tool comparison:**

| Feature | MLflow | Weights & Biases | Neptune | Comet |
|---------|--------|-------------------|---------|-------|
| Open source | Yes | No (free tier) | No | No |
| Self-hosted | Yes | Yes (enterprise) | No | No |
| Model registry | Built-in | Artifacts only | No | No |
| Kubernetes-native | Via plugins | No | No | No |
| LLM tracking | MLflow 2.x+ | Native | Basic | Basic |
| Best for | Full lifecycle | Visualization/collab | Research | Research |

### 2. Model Registry

A model registry is the single source of truth for production models. It tracks model versions, manages lifecycle stages (Staging → Production → Archived), and provides an audit trail.

**MLflow Model Registry workflow:**

```python
from mlflow.tracking import MlflowClient

client = MlflowClient()

# Transition a validated model to production
client.transition_model_version_stage(
    name="fraud-detector",
    version=7,
    stage="Production",
    archive_existing_versions=True,  # auto-archive previous prod version
)

# Load the current production model for serving
import mlflow.pyfunc
model = mlflow.pyfunc.load_model("models:/fraud-detector/Production")
```

**What to version (beyond the weights):**
- Training data snapshot or hash (DVC, lakeFS)
- Feature transformation code
- Hyperparameters and training config
- Evaluation metrics on holdout sets
- Environment/dependency specification (`conda.yaml`, `requirements.txt`)
- Model card (who trained it, for what purpose, known limitations)

### 3. Feature Stores

A feature store solves the *training-serving skew* problem: features computed differently at training time vs. serving time cause silent accuracy degradation.

**Core architecture:**

```
                    ┌──────────────┐
  Batch pipeline →  │  Offline     │  → Training
  (Spark, SQL)      │  Store       │    (historical features)
                    └──────────────┘

                    ┌──────────────┐
  Stream pipeline → │  Online      │  → Serving
  (Kafka, Flink)    │  Store       │    (low-latency lookups)
                    └──────────────┘
```

**Feast (open-source feature store) example:**

```python
# feature_repo/features.py
from feast import Entity, Feature, FeatureView, FileSource, ValueType
from datetime import timedelta

driver = Entity(name="driver_id", value_type=ValueType.INT64)

driver_stats_source = FileSource(
    path="s3://features/driver_stats.parquet",
    timestamp_field="event_timestamp",
)

driver_stats_fv = FeatureView(
    name="driver_stats",
    entities=[driver],
    ttl=timedelta(days=1),
    schema=[
        Feature(name="trips_today", dtype=ValueType.INT64),
        Feature(name="avg_rating_7d", dtype=ValueType.DOUBLE),
        Feature(name="acceptance_rate_30d", dtype=ValueType.DOUBLE),
    ],
    source=driver_stats_source,
)
```

```python
# At serving time -- identical feature computation
features = store.get_online_features(
    features=["driver_stats:trips_today", "driver_stats:avg_rating_7d"],
    entity_rows=[{"driver_id": 1001}],
).to_dict()
```

**Feature store landscape:** Feast (open-source, K8s-native), Tecton (managed, real-time), Databricks Feature Store (Spark-native), Vertex AI Feature Store (GCP), SageMaker Feature Store (AWS).

### 4. Model Serving

Model serving exposes trained models as scalable inference endpoints. The choice depends on latency requirements, throughput, and model framework.

**Serving patterns:**

| Pattern | Latency | Use Case | Tools |
|---------|---------|----------|-------|
| REST/gRPC endpoint | <100ms | Real-time predictions | KServe, Seldon, TF Serving |
| Batch inference | Minutes-hours | Score entire datasets | Spark, Ray |
| Streaming inference | Low, continuous | Event-driven predictions | Kafka + model sidecar |
| Edge inference | <10ms | On-device/IoT | ONNX Runtime, TFLite |
| LLM serving | Variable | Token generation | vLLM, TGI, TensorRT-LLM |

**KServe (successor to KFServing) on Kubernetes:**

```yaml
apiVersion: serving.kserve.io/v1beta1
kind: InferenceService
metadata:
  name: fraud-detector
spec:
  predictor:
    model:
      modelFormat:
        name: mlflow
      storageUri: "s3://models/fraud-detector/7"
      resources:
        requests:
          cpu: "2"
          memory: "4Gi"
        limits:
          cpu: "4"
          memory: "8Gi"
  transformer:
    containers:
      - name: feature-enricher
        image: my-registry/feature-transformer:v1.2
```

**Seldon Core deployment with canary:**

```yaml
apiVersion: machinelearning.seldon.io/v1
kind: SeldonDeployment
metadata:
  name: fraud-detector
spec:
  predictors:
    - name: default
      replicas: 3
      traffic: 90
      graph:
        name: model
        implementation: MLFLOW_SERVER
        modelUri: "s3://models/fraud-detector/7"
    - name: canary
      replicas: 1
      traffic: 10
      graph:
        name: model
        implementation: MLFLOW_SERVER
        modelUri: "s3://models/fraud-detector/8"
```

**Seldon vs KServe decision:**

- **Seldon Core** -- richer deployment strategies (canary, A/B, MAB), inference graph (chain preprocessor → model → explainer), heavier footprint
- **KServe** -- lighter, CNCF project, native Knative autoscaling (scale-to-zero), simpler single-model deployments, better serverless story

### 5. Deployment Strategies for ML

ML deployment strategies borrow from software but add model-specific concerns: you must compare *prediction quality* not just error rates.

**Shadow deployment (safest):**
New model receives 100% of live traffic but its predictions are logged, never served to users. Compare new vs. current model's predictions offline. Use when: deploying a fundamentally different model architecture, or in high-stakes domains (finance, healthcare).

**Canary deployment (progressive):**
Route 5% of traffic to the new model, monitor metrics, gradually increase. Use when: incremental model updates where you expect improvement but want safety.

**A/B testing (statistical):**
Split traffic evenly (or weighted) between model versions. Measure business metrics (CTR, revenue, engagement) with statistical significance tests. Use when: optimizing for business outcomes, not just ML metrics.

**Blue-green (fast rollback):**
Run two identical environments. Switch all traffic at once. Roll back instantly if problems. Use when: batch-updated models with clear go/no-go criteria.

### 6. Monitoring & Drift Detection

ML monitoring extends beyond standard application monitoring (latency, errors, throughput) to track *model quality* in production.

**What to monitor:**

| Layer | Metrics | Tools |
|-------|---------|-------|
| Infrastructure | CPU, GPU, memory, latency, error rate | Prometheus, Grafana |
| Data quality | Missing values, schema violations, feature distributions | Great Expectations, Evidently |
| Data drift | Feature distribution shift (KS-test, PSI, JS divergence) | Evidently, Whylogs, NannyML |
| Prediction drift | Output distribution shift | Evidently, Fiddler |
| Concept drift | Degradation in ground-truth metrics (when labels arrive) | NannyML, custom |
| Business metrics | Revenue, CTR, conversion -- the real target | Application-level |

**Evidently for drift detection:**

```python
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset, TargetDriftPreset

report = Report(metrics=[
    DataDriftPreset(),
    TargetDriftPreset(),
])

report.run(reference_data=training_data, current_data=production_data)
report.save_html("drift_report.html")

# Programmatic check for CI/CD integration
drift_results = report.as_dict()
n_drifted = drift_results["metrics"][0]["result"]["number_of_drifted_columns"]
if n_drifted > 3:
    trigger_retraining_pipeline()
```

**Statistical tests for drift:**

- **Kolmogorov-Smirnov (KS) test** -- compares two distributions; good for continuous features
- **Population Stability Index (PSI)** -- measures distribution shift magnitude; PSI > 0.2 = significant drift
- **Jensen-Shannon divergence** -- symmetric divergence metric; works for categorical and continuous
- **Chi-squared test** -- categorical features

**Key insight:** Data drift does not always cause model degradation, and model degradation can occur without data drift (concept drift). Monitor both independently. The gold standard is *ground truth monitoring* -- comparing predictions to actual outcomes -- but this often has latency (days/weeks for labels to arrive).

### 7. Pipeline Orchestration

ML pipelines are DAGs of containerized steps. Orchestrators manage execution order, retry logic, caching, and artifact passing.

**Kubeflow Pipelines:**

```python
from kfp import dsl, compiler

@dsl.component(base_image="python:3.11", packages_to_install=["pandas", "scikit-learn"])
def preprocess(input_path: str, output_path: dsl.OutputPath("Dataset")):
    import pandas as pd
    df = pd.read_parquet(input_path)
    # feature engineering...
    df.to_parquet(output_path)

@dsl.component(base_image="python:3.11", packages_to_install=["mlflow", "xgboost"])
def train(dataset: dsl.Input["Dataset"], model_name: str) -> str:
    import mlflow
    # training logic...
    mlflow.xgboost.log_model(model, "model", registered_model_name=model_name)
    return run_id

@dsl.pipeline(name="fraud-detection-pipeline")
def fraud_pipeline(data_path: str = "s3://data/transactions/latest/"):
    preprocess_task = preprocess(input_path=data_path)
    train_task = train(dataset=preprocess_task.outputs["output_path"], model_name="fraud-detector")

compiler.Compiler().compile(fraud_pipeline, "pipeline.yaml")
```

**Orchestrator comparison:**

| Feature | Kubeflow Pipelines | Airflow | Prefect | Dagster | Argo Workflows |
|---------|-------------------|---------|---------|---------|---------------|
| ML-native | Yes | No (ML plugin) | No | Partial | No |
| K8s-native | Yes | Optional | Optional | Optional | Yes |
| Caching | Built-in | No | No | Asset-level | No |
| UI | Good | Good | Good | Great | Basic |
| LLM pipeline support | Emerging | Via custom ops | Good | Good | Via containers |
| Best for | Full ML pipelines | General ETL+ML | Data pipelines | Data+ML assets | K8s workflows |

### 8. Continuous Training (CT)

CT is the ML-specific addition to CI/CD. Triggers for retraining:

1. **Scheduled** -- retrain weekly/monthly regardless (simplest)
2. **Data-driven** -- new data volume exceeds threshold
3. **Performance-driven** -- drift detected or accuracy drops below threshold
4. **On-demand** -- manual trigger after feature engineering changes

**CT pipeline pattern:**

```yaml
# GitHub Actions CT trigger
name: continuous-training
on:
  schedule:
    - cron: '0 2 * * 1'  # Weekly Monday 2am
  workflow_dispatch:       # Manual trigger

jobs:
  check-drift:
    runs-on: ubuntu-latest
    outputs:
      should_retrain: ${{ steps.drift.outputs.drifted }}
    steps:
      - uses: actions/checkout@v4
      - name: Check drift
        id: drift
        run: python scripts/check_drift.py --threshold 0.2

  retrain:
    needs: check-drift
    if: needs.check-drift.outputs.should_retrain == 'true' || github.event_name == 'schedule'
    runs-on: [self-hosted, gpu]
    steps:
      - name: Trigger Kubeflow pipeline
        run: |
          kfp run submit --pipeline-name fraud-detection \
            --experiment retrain-$(date +%Y%m%d) \
            --param data_path=s3://data/transactions/latest/
```

## Practical Applications

### End-to-End Architecture: Fraud Detection System

```
┌─────────────┐    ┌──────────────┐    ┌────────────┐    ┌──────────────┐
│ Transaction  │    │  Feature     │    │  KServe    │    │  Decision    │
│ Stream       │ →  │  Store       │ →  │  Inference │ →  │  Service     │
│ (Kafka)      │    │  (Feast)     │    │  (GPU)     │    │  (Rules+ML)  │
└─────────────┘    └──────────────┘    └────────────┘    └──────────────┘
                          ↑                    ↑                   |
                   ┌──────────────┐    ┌────────────┐      ┌──────────────┐
                   │  Batch       │    │  Model     │      │  Monitoring  │
                   │  Pipeline    │    │  Registry  │      │  (Evidently) │
                   │  (Kubeflow)  │    │  (MLflow)  │      └──────┬───────┘
                   └──────────────┘    └────────────┘             |
                                              ↑            ┌──────────────┐
                                       ┌──────────────┐   │  Retrain     │
                                       │  Experiment  │   │  Trigger     │
                                       │  Tracking    │ ← └──────────────┘
                                       │  (MLflow)    │
                                       └──────────────┘
```

### LLM Deployment Stack

For deploying fine-tuned LLMs (connecting to your [LLM Fine-Tuning](../llm-fine-tuning-model-customization/note.md) knowledge):

```python
# vLLM serving -- the production standard for LLMs
# Dockerfile
FROM vllm/vllm-openai:latest
ENV MODEL_NAME="my-org/fraud-llm-v2"
ENV QUANTIZATION="awq"
ENV MAX_MODEL_LEN=4096

# Deploy on K8s
# kubectl apply -f:
apiVersion: apps/v1
kind: Deployment
metadata:
  name: llm-serving
spec:
  replicas: 2
  template:
    spec:
      containers:
        - name: vllm
          image: my-registry/fraud-llm:v2
          command: ["python", "-m", "vllm.entrypoints.openai.api_server"]
          args:
            - "--model=/models/fraud-llm-v2"
            - "--quantization=awq"
            - "--tensor-parallel-size=1"
            - "--max-model-len=4096"
          resources:
            limits:
              nvidia.com/gpu: 1
          ports:
            - containerPort: 8000
```

### RAG System Deployment

Connecting to your [RAG](../rag-retrieval-augmented-generation/note.md) and [Vector Databases](../vector-databases-embeddings/note.md) knowledge -- deploying a RAG pipeline in production requires MLOps for the retrieval model:

1. **Embedding model versioning** -- track which embedding model version was used to create each index
2. **Index refresh pipeline** -- Kubeflow pipeline to re-embed documents when the embedding model changes
3. **Retrieval quality monitoring** -- track retrieval relevance scores over time, detect degradation
4. **A/B test retrieval strategies** -- compare chunk sizes, overlap, reranking models

## Key Trade-offs

### Build vs. Buy

| Approach | Pros | Cons | When |
|----------|------|------|------|
| Full OSS (MLflow + Kubeflow + KServe) | Full control, no vendor lock-in, customizable | Operational burden, K8s expertise required | Strong platform team, multi-cloud |
| Managed platform (SageMaker, Vertex AI) | Fast setup, integrated, managed infra | Vendor lock-in, less flexible, expensive at scale | Small team, single cloud, speed priority |
| Hybrid (OSS tracking + managed serving) | Best of both, portable experiments | Integration complexity | Most real teams |

### Model Serving: Real-time vs. Batch

- **Real-time** -- low latency, scales with traffic, more infrastructure complexity, per-request cost
- **Batch** -- high throughput, simpler infra, stale predictions, suited for recommendations/scoring

### Feature Store: Do You Need One?

You probably do NOT need a feature store if:
- You have <5 models in production
- Features are simple transformations
- No online serving (batch-only)

You definitely need one if:
- Training-serving skew is causing production issues
- Multiple teams share features
- Real-time features from streaming data
- Regulatory requirement for feature lineage

### Monitoring: How Much Is Enough?

Start with: infrastructure metrics + prediction distribution monitoring + periodic ground truth evaluation. Add statistical drift tests once you have baseline distributions. Do not over-invest in drift detection for models retrained frequently on fresh data -- the retraining itself handles drift.

## Further Reading

- [Google Cloud MLOps Whitepaper](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) -- definitive maturity model and architecture patterns
- [MLflow Documentation](https://mlflow.org/docs/latest/) -- experiment tracking, model registry, serving
- [KServe Documentation](https://kserve.github.io/kserve/) -- Kubernetes-native model serving
- [Seldon Core Documentation](https://docs.seldon.io/projects/seldon-core/) -- advanced serving with inference graphs
- [Kubeflow Pipelines](https://www.kubeflow.org/docs/components/pipelines/) -- ML pipeline orchestration
- [Feast Documentation](https://docs.feast.dev/) -- open-source feature store
- [Evidently AI](https://docs.evidentlyai.com/) -- ML monitoring and drift detection
- [ML-Ops.org Principles](https://ml-ops.org/content/mlops-principles) -- community best practices
- [Chip Huyen -- Designing Machine Learning Systems](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/) -- the best book on production ML

## Cheatsheet

**MLOps Maturity:** Level 0 (manual) → Level 1 (pipeline automation + CT) → Level 2 (full CI/CD/CT)

**Core components:** Experiment Tracking (MLflow) → Model Registry (MLflow) → Feature Store (Feast) → Serving (KServe/Seldon) → Monitoring (Evidently) → Orchestration (Kubeflow)

**ML CI/CD differs from software CI/CD:** CI tests data + schemas + models (not just code). CD deploys a training pipeline (not just an artifact). CT is unique to ML.

**Deployment strategies:** Shadow (safest, no user impact) → Canary (progressive rollout) → A/B (statistical comparison) → Blue-Green (instant switch)

**Drift types:**
- Data drift = feature distributions shift (KS test, PSI > 0.2)
- Concept drift = input-output relationship changes (monitor ground truth)
- Prediction drift = model output distribution shifts (proxy for concept drift)

**Feature store solves:** training-serving skew, feature reuse across teams, point-in-time correctness

**Serving stack decision:**
- Classical ML → KServe or Seldon on K8s
- LLMs → vLLM or TGI with GPU nodes
- Batch → Spark or Ray
- Edge → ONNX Runtime or TFLite

**Key tools by function:**
- Track experiments: MLflow, W&B
- Version data: DVC, lakeFS
- Store features: Feast, Tecton
- Orchestrate: Kubeflow, Airflow, Dagster
- Serve models: KServe, Seldon, vLLM, BentoML
- Monitor drift: Evidently, NannyML, Whylogs
- Explain models: SHAP, LIME, Seldon Alibi

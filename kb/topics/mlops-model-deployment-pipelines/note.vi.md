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
status: "draft"
---

## Tổng quan

MLOps là nguyên tắc triển khai, giám sát và quản lý model machine learning trong production -- một cách đáng tin cậy, lặp lại được và ở quy mô lớn. Nếu bạn đã biết CI/CD và Kubernetes, hãy nghĩ MLOps là mở rộng các nguyên tắc đó để xử lý các thách thức riêng của ML: model suy giảm âm thầm (data drift), hành vi của chúng phụ thuộc vào cả code *và* dữ liệu, và "triển khai model" không phải sự kiện một lần mà là vòng lặp liên tục của training, validation, serving, monitoring, và retraining. Whitepaper MLOps của Google Cloud nói thẳng: chỉ một phần nhỏ của hệ thống ML production là code model thực tế; hạ tầng xung quanh cần thiết là rất lớn.

Với kỹ sư AI đang ship LLM fine-tune, RAG pipeline, hoặc model ML cổ điển, MLOps là nơi prototype của bạn trở thành sản phẩm. Khoảng cách giữa Jupyter notebook đạt 95% accuracy và hệ thống production duy trì accuracy đó ở 10,000 request/giây với latency dưới 100ms -- khoảng cách đó chính là MLOps. Ghi chú này tập trung vào các mẫu vận hành và công cụ nối khoảng cách đó: experiment tracking, model registry, feature store, hạ tầng serving, phát hiện drift, và điều phối pipeline.

Hệ sinh thái đã trưởng thành nhanh chóng. Đến 2026, stack open-source chủ đạo đã hội tụ quanh MLflow (experiment tracking + registry), Kubeflow (điều phối pipeline), và KServe/Seldon Core (phục vụ model trên Kubernetes), với các nền tảng thương mại như Databricks, SageMaker, và Vertex AI cung cấp giải pháp tích hợp. Các mẫu là tool-agnostic; các công cụ có thể thay thế lẫn nhau.

## Khái niệm cốt lõi

### Mức độ trưởng thành MLOps (Framework của Google)

**Level 0 -- Thủ công.** Data scientist training trong notebook, bàn giao file model serialized cho kỹ sư, kỹ sư viết serving code tùy chỉnh. Không tự động hóa, không giám sát, không tái tạo được. Mỗi deployment là snowflake.

**Level 1 -- Tự động hóa ML Pipeline.** Training là pipeline tái tạo được, container hóa, chạy khi có trigger (lịch, dữ liệu mới đến, hiệu năng suy giảm). Feature engineering, training, validation, và deployment là các bước tự động. Nguyên tắc chính là *đối xứng thực nghiệm-vận hành*: pipeline bạn chạy trong development giống hệt pipeline chạy trong production.

**Level 2 -- Tự động hóa CI/CD/CT.** Tự động hóa đầy đủ toàn bộ vòng đời. CI test không chỉ code mà còn data schema và chất lượng model. CD deploy không phải model artifact mà là *training pipeline* tạo ra serving model. CT (Continuous Training) -- riêng biệt cho ML -- tự động retrain khi phát hiện drift hoặc theo lịch. Đây là trạng thái mục tiêu.

### Vòng lặp vòng đời ML

```
Data Ingestion → Feature Engineering → Training → Evaluation → Registry → Deployment → Monitoring → Retraining
      ↑                                                                                                    |
      └────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

Khác với deployment phần mềm "xong" khi code ship, ML deployment vốn có tính chu kỳ. Môi trường hoạt động của model (dữ liệu) liên tục thay đổi, nên hệ thống phải phát hiện suy giảm và kích hoạt retraining tự động.

## Cách hoạt động

### 1. Experiment Tracking

Mỗi training run tạo ra artifact: hyperparameter, metric, model weight, phiên bản dataset, spec môi trường. Experiment tracking ghi lại tất cả để bất kỳ run nào cũng có thể tái tạo.

**MLflow Tracking -- tiêu chuẩn:**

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

**So sánh công cụ:**

| Tính năng | MLflow | Weights & Biases | Neptune | Comet |
|-----------|--------|-------------------|---------|-------|
| Open source | Có | Không (tier miễn phí) | Không | Không |
| Tự host | Có | Có (enterprise) | Không | Không |
| Model registry | Tích hợp | Chỉ artifact | Không | Không |
| Kubernetes-native | Qua plugin | Không | Không | Không |
| Tracking LLM | MLflow 2.x+ | Native | Cơ bản | Cơ bản |
| Phù hợp nhất | Toàn bộ vòng đời | Visualization/cộng tác | Nghiên cứu | Nghiên cứu |

### 2. Model Registry

Model registry là nguồn sự thật duy nhất cho model production. Nó theo dõi phiên bản model, quản lý giai đoạn vòng đời (Staging -> Production -> Archived), và cung cấp audit trail.

**Workflow MLflow Model Registry:**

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

**Cần version gì (ngoài weight):**
- Snapshot hoặc hash dữ liệu training (DVC, lakeFS)
- Code biến đổi feature
- Hyperparameter và config training
- Metric đánh giá trên holdout set
- Specification môi trường/dependency (`conda.yaml`, `requirements.txt`)
- Model card (ai train, cho mục đích gì, hạn chế đã biết)

### 3. Feature Store

Feature store giải quyết vấn đề *training-serving skew*: feature tính toán khác nhau lúc training vs. serving gây suy giảm accuracy âm thầm.

**Kiến trúc cốt lõi:**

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

**Ví dụ Feast (feature store open-source):**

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

**Bối cảnh feature store:** Feast (open-source, K8s-native), Tecton (managed, real-time), Databricks Feature Store (Spark-native), Vertex AI Feature Store (GCP), SageMaker Feature Store (AWS).

### 4. Model Serving

Model serving expose model đã train thành endpoint inference có khả năng mở rộng. Lựa chọn phụ thuộc vào yêu cầu latency, throughput, và framework model.

**Các mẫu serving:**

| Mẫu | Latency | Trường hợp sử dụng | Công cụ |
|------|---------|---------------------|---------|
| REST/gRPC endpoint | <100ms | Dự đoán real-time | KServe, Seldon, TF Serving |
| Batch inference | Phút-giờ | Chấm điểm toàn bộ dataset | Spark, Ray |
| Streaming inference | Thấp, liên tục | Dự đoán event-driven | Kafka + model sidecar |
| Edge inference | <10ms | On-device/IoT | ONNX Runtime, TFLite |
| LLM serving | Biến đổi | Token generation | vLLM, TGI, TensorRT-LLM |

**KServe (kế nhiệm KFServing) trên Kubernetes:**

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

**Seldon Core deployment với canary:**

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

**Quyết định Seldon vs KServe:**

- **Seldon Core** -- chiến lược deployment phong phú hơn (canary, A/B, MAB), inference graph (chain preprocessor -> model -> explainer), footprint nặng hơn
- **KServe** -- nhẹ hơn, dự án CNCF, Knative autoscaling native (scale-to-zero), deployment single-model đơn giản hơn, câu chuyện serverless tốt hơn

### 5. Chiến lược triển khai cho ML

Chiến lược triển khai ML mượn từ phần mềm nhưng thêm mối quan tâm đặc thù model: bạn phải so sánh *chất lượng dự đoán* không chỉ tỷ lệ lỗi.

**Shadow deployment (an toàn nhất):**
Model mới nhận 100% live traffic nhưng dự đoán của nó chỉ được log, không bao giờ phục vụ người dùng. So sánh model mới vs. model hiện tại offline. Dùng khi: triển khai kiến trúc model khác biệt cơ bản, hoặc trong domain rủi ro cao (tài chính, y tế).

**Canary deployment (tuần tự):**
Định tuyến 5% traffic đến model mới, giám sát metric, tăng dần. Dùng khi: cập nhật model tăng dần mà bạn kỳ vọng cải thiện nhưng muốn an toàn.

**A/B testing (thống kê):**
Chia traffic đều (hoặc có trọng số) giữa các phiên bản model. Đo metric kinh doanh (CTR, doanh thu, engagement) với kiểm định ý nghĩa thống kê. Dùng khi: tối ưu cho kết quả kinh doanh, không chỉ metric ML.

**Blue-green (rollback nhanh):**
Chạy hai môi trường giống nhau. Chuyển tất cả traffic cùng lúc. Rollback ngay nếu có vấn đề. Dùng khi: model cập nhật batch với tiêu chí go/no-go rõ ràng.

### 6. Giám sát & phát hiện Drift

Giám sát ML mở rộng ngoài giám sát ứng dụng tiêu chuẩn (latency, lỗi, throughput) để theo dõi *chất lượng model* trong production.

**Cần giám sát gì:**

| Tầng | Metric | Công cụ |
|------|--------|---------|
| Hạ tầng | CPU, GPU, memory, latency, tỷ lệ lỗi | Prometheus, Grafana |
| Chất lượng dữ liệu | Giá trị thiếu, vi phạm schema, phân phối feature | Great Expectations, Evidently |
| Data drift | Thay đổi phân phối feature (KS-test, PSI, JS divergence) | Evidently, Whylogs, NannyML |
| Prediction drift | Thay đổi phân phối output | Evidently, Fiddler |
| Concept drift | Suy giảm metric ground-truth (khi label đến) | NannyML, tùy chỉnh |
| Metric kinh doanh | Doanh thu, CTR, conversion -- mục tiêu thực | Cấp ứng dụng |

**Evidently cho phát hiện drift:**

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

**Kiểm định thống kê cho drift:**

- **Kolmogorov-Smirnov (KS) test** -- so sánh hai phân phối; tốt cho feature liên tục
- **Population Stability Index (PSI)** -- đo độ lớn thay đổi phân phối; PSI > 0.2 = drift đáng kể
- **Jensen-Shannon divergence** -- metric divergence đối xứng; hoạt động cho categorical và liên tục
- **Chi-squared test** -- feature categorical

**Insight chính:** Data drift không phải lúc nào cũng gây suy giảm model, và model suy giảm có thể xảy ra mà không có data drift (concept drift). Giám sát cả hai độc lập. Tiêu chuẩn vàng là *giám sát ground truth* -- so sánh dự đoán với kết quả thực -- nhưng điều này thường có latency (ngày/tuần để label đến).

### 7. Điều phối Pipeline

ML pipeline là DAG các bước container hóa. Orchestrator quản lý thứ tự thực thi, retry logic, caching, và truyền artifact.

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

**So sánh orchestrator:**

| Tính năng | Kubeflow Pipelines | Airflow | Prefect | Dagster | Argo Workflows |
|---------|-------------------|---------|---------|---------|---------------|
| ML-native | Có | Không (ML plugin) | Không | Một phần | Không |
| K8s-native | Có | Tùy chọn | Tùy chọn | Tùy chọn | Có |
| Caching | Tích hợp | Không | Không | Asset-level | Không |
| UI | Tốt | Tốt | Tốt | Rất tốt | Cơ bản |
| Hỗ trợ LLM pipeline | Đang phát triển | Qua custom op | Tốt | Tốt | Qua container |
| Phù hợp nhất | ML pipeline đầy đủ | ETL+ML chung | Data pipeline | Data+ML asset | K8s workflow |

### 8. Continuous Training (CT)

CT là phần bổ sung đặc thù ML vào CI/CD. Trigger cho retraining:

1. **Theo lịch** -- retrain hàng tuần/tháng bất kể (đơn giản nhất)
2. **Dựa trên dữ liệu** -- khối lượng dữ liệu mới vượt ngưỡng
3. **Dựa trên hiệu năng** -- phát hiện drift hoặc accuracy giảm dưới ngưỡng
4. **Theo yêu cầu** -- trigger thủ công sau thay đổi feature engineering

**Mẫu CT pipeline:**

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

## Ứng dụng thực tế

### Kiến trúc end-to-end: Hệ thống phát hiện gian lận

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

### Stack triển khai LLM

Để triển khai LLM fine-tune (kết nối với kiến thức [LLM Fine-Tuning](../llm-fine-tuning-model-customization/note.md)):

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

### Triển khai hệ thống RAG

Kết nối với kiến thức [RAG](../rag-retrieval-augmented-generation/note.md) và [Vector Database](../vector-databases-embeddings/note.md) -- triển khai RAG pipeline trong production yêu cầu MLOps cho retrieval model:

1. **Version embedding model** -- theo dõi phiên bản embedding model nào được dùng để tạo mỗi index
2. **Pipeline refresh index** -- Kubeflow pipeline để re-embed document khi embedding model thay đổi
3. **Giám sát chất lượng retrieval** -- theo dõi điểm relevance retrieval theo thời gian, phát hiện suy giảm
4. **A/B test chiến lược retrieval** -- so sánh chunk size, overlap, reranking model

## Đánh đổi quan trọng

### Xây vs. Mua

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào |
|---------------|---------|------------|---------|
| Full OSS (MLflow + Kubeflow + KServe) | Toàn quyền kiểm soát, không vendor lock-in, tùy chỉnh | Gánh nặng vận hành, cần chuyên môn K8s | Nhóm platform mạnh, multi-cloud |
| Nền tảng managed (SageMaker, Vertex AI) | Setup nhanh, tích hợp, hạ tầng managed | Vendor lock-in, ít linh hoạt, đắt ở quy mô lớn | Nhóm nhỏ, single cloud, ưu tiên tốc độ |
| Hybrid (OSS tracking + managed serving) | Tốt nhất cả hai, experiment portable | Phức tạp tích hợp | Hầu hết nhóm thực tế |

### Model Serving: Real-time vs. Batch

- **Real-time** -- latency thấp, mở rộng theo traffic, hạ tầng phức tạp hơn, chi phí per-request
- **Batch** -- throughput cao, hạ tầng đơn giản hơn, dự đoán cũ, phù hợp cho recommendation/scoring

### Feature Store: Bạn có cần không?

Bạn có thể KHÔNG cần feature store nếu:
- Bạn có <5 model trong production
- Feature là biến đổi đơn giản
- Không có online serving (chỉ batch)

Bạn chắc chắn cần nếu:
- Training-serving skew đang gây vấn đề production
- Nhiều nhóm chia sẻ feature
- Feature real-time từ streaming data
- Yêu cầu quy định về feature lineage

### Giám sát: Bao nhiêu là đủ?

Bắt đầu với: metric hạ tầng + giám sát phân phối dự đoán + đánh giá ground truth định kỳ. Thêm kiểm định drift thống kê khi bạn có phân phối baseline. Không nên đầu tư quá nhiều vào phát hiện drift cho model retrain thường xuyên trên dữ liệu mới -- việc retraining tự xử lý drift.

## Đọc thêm

- [Google Cloud MLOps Whitepaper](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) -- mô hình maturity và mẫu kiến trúc chính thức
- [MLflow Documentation](https://mlflow.org/docs/latest/) -- experiment tracking, model registry, serving
- [KServe Documentation](https://kserve.github.io/kserve/) -- model serving Kubernetes-native
- [Seldon Core Documentation](https://docs.seldon.io/projects/seldon-core/) -- serving nâng cao với inference graph
- [Kubeflow Pipelines](https://www.kubeflow.org/docs/components/pipelines/) -- điều phối ML pipeline
- [Feast Documentation](https://docs.feast.dev/) -- feature store open-source
- [Evidently AI](https://docs.evidentlyai.com/) -- giám sát ML và phát hiện drift
- [ML-Ops.org Principles](https://ml-ops.org/content/mlops-principles) -- best practice cộng đồng
- [Chip Huyen -- Designing Machine Learning Systems](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/) -- sách tốt nhất về production ML

## Bảng tóm tắt nhanh

**Trưởng thành MLOps:** Level 0 (thủ công) -> Level 1 (tự động hóa pipeline + CT) -> Level 2 (full CI/CD/CT)

**Thành phần cốt lõi:** Experiment Tracking (MLflow) -> Model Registry (MLflow) -> Feature Store (Feast) -> Serving (KServe/Seldon) -> Monitoring (Evidently) -> Orchestration (Kubeflow)

**ML CI/CD khác với software CI/CD:** CI test dữ liệu + schema + model (không chỉ code). CD deploy training pipeline (không chỉ artifact). CT là riêng biệt cho ML.

**Chiến lược triển khai:** Shadow (an toàn nhất, không ảnh hưởng người dùng) -> Canary (rollout tuần tự) -> A/B (so sánh thống kê) -> Blue-Green (chuyển đổi tức thì)

**Các loại drift:**
- Data drift = phân phối feature thay đổi (KS test, PSI > 0.2)
- Concept drift = mối quan hệ input-output thay đổi (giám sát ground truth)
- Prediction drift = phân phối output model thay đổi (proxy cho concept drift)

**Feature store giải quyết:** training-serving skew, tái sử dụng feature giữa các nhóm, tính đúng đắn point-in-time

**Quyết định serving stack:**
- ML cổ điển -> KServe hoặc Seldon trên K8s
- LLM -> vLLM hoặc TGI với GPU node
- Batch -> Spark hoặc Ray
- Edge -> ONNX Runtime hoặc TFLite

**Công cụ chính theo chức năng:**
- Theo dõi experiment: MLflow, W&B
- Version dữ liệu: DVC, lakeFS
- Lưu trữ feature: Feast, Tecton
- Điều phối: Kubeflow, Airflow, Dagster
- Phục vụ model: KServe, Seldon, vLLM, BentoML
- Giám sát drift: Evidently, NannyML, Whylogs
- Giải thích model: SHAP, LIME, Seldon Alibi

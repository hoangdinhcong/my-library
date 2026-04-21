---
topic: "data-engineering-etl-pipelines"
domain: "devops"
created: "2026-04-10"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the fundamental difference between ETL and ELT, and why has ELT become the modern default?
A: **ETL** transforms data before loading into the target (on a staging server). **ELT** loads raw data first, then transforms inside the warehouse. ELT is the default because cloud warehouses (Snowflake, BigQuery) offer elastic compute — it is cheaper and faster to transform in-place than to maintain separate transformation infrastructure. ELT also preserves raw data for reprocessing.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: When would you still choose ETL over ELT in a modern architecture?
A: ETL is still preferred when: (1) **PII/GDPR compliance** requires masking or filtering sensitive data before it reaches the warehouse, (2) **bandwidth constraints** make it impractical to load full raw data, (3) **cost-sensitive targets** where you need to reduce data volume before loading. The key insight: ETL is about control before storage; ELT is about flexibility after storage.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the four dbt materialization types and when would you use each?
A: **view** — default, lightweight, no storage cost, recomputed on query (good for simple transforms). **table** — full rebuild each run, fast queries (good for heavily-queried models). **incremental** — appends/merges only new rows, efficient for large tables with append-only patterns. **ephemeral** — compiled as CTE, never materialized, used for reusable intermediate logic.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does a data lakehouse differ from a data warehouse and a data lake? What technologies enable it?
A: A **data lake** is cheap object storage (S3) for any format but lacks transactions and governance. A **data warehouse** is structured columnar storage with ACID but expensive at scale. A **lakehouse** combines both: cheap object storage + ACID transactions + schema enforcement + time travel. Enabled by open table formats: **Apache Iceberg**, **Delta Lake**, and **Apache Hudi** layered on top of Parquet files.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What are the five pillars of data observability?
A: **Freshness** — is data arriving on time? **Volume** — are row counts within expected ranges? **Distribution** — are values within expected statistical ranges? **Schema** — have columns or types changed unexpectedly? **Lineage** — where did this data come from and what depends on it? These pillars cover the "known unknowns" and, with ML-powered monitoring (Monte Carlo), also catch "unknown unknowns."

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does Dagster's asset-centric model differ from Airflow's task-centric model? When does this matter?
A: **Airflow** organizes pipelines as DAGs of **tasks** (steps to execute). You think about "what to do." **Dagster** organizes pipelines around **software-defined assets** (the data artifacts produced). You think about "what data to produce." This matters when: you want automatic lineage tracking, need to understand what data is stale, or want to re-materialize specific assets without rerunning an entire DAG. Dagster's model maps more naturally to data engineering where the output (tables, models) matters more than the process.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is Change Data Capture (CDC) and why is it preferred over periodic full-table extraction?
A: CDC captures **row-level changes** (inserts, updates, deletes) from a source database's transaction log in real-time. Compared to periodic full-table extraction: (1) **lower latency** — changes propagate in seconds/minutes, (2) **lower source load** — reads the WAL/binlog instead of querying tables, (3) **captures deletes** — full extracts miss deleted rows. **Debezium** (open-source, Kafka-based) is the standard CDC tool.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Scenario: Your analytics team complains that dashboard numbers differ from what the product database shows. What is likely happening and how do you diagnose it?
A: This is a classic data quality issue. Diagnosis: (1) Check **freshness** — is the pipeline running on schedule? Look at orchestrator logs. (2) Check **schema changes** — did the source add/rename columns that broke transformations? (3) Check **volume** — compare source row counts vs warehouse row counts to find dropped records. (4) Check **transformation logic** — review dbt models for incorrect joins or filters. (5) Check **lineage** — trace the specific metric back to its source tables. Tools: dbt tests for schema validation, Monte Carlo/Great Expectations for automated anomaly detection.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the standard dbt project layer convention (staging, intermediate, marts) and why does it exist?
A: **Staging** (stg_) — 1:1 with source tables. Light cleaning: renaming columns, casting types, filtering deleted rows. **Intermediate** (int_) — business logic: joins across staging models, enrichments, calculations. **Marts** — final consumption layer organized by business domain (fct_ for facts, dim_ for dimensions). This exists to enforce separation of concerns: staging isolates source changes, intermediate encapsulates logic, marts provide stable interfaces for BI/analytics consumers.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is a feature store and why does it solve training-serving skew?
A: A **feature store** (Feast, Tecton, Hopsworks) is a centralized repository for ML features with **dual storage**: an **offline store** (columnar, e.g., Snowflake/S3) for training data and an **online store** (low-latency, e.g., Redis/DynamoDB) for real-time serving. It solves training-serving skew because both training and serving read the same feature definitions and transformations — eliminating the common bug where features are computed differently during training vs. production inference.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when using dbt incremental models?
A: The most common gotcha is **late-arriving data**. Incremental models typically filter on a timestamp (e.g., `WHERE updated_at > (SELECT MAX(updated_at) FROM {{ this }})`). If records arrive with older timestamps (backfills, timezone issues, source system delays), they are silently missed. Mitigation: use a lookback window (e.g., subtract 3 hours from the max timestamp), or implement a `--full-refresh` schedule periodically. Another gotcha: schema changes require `--full-refresh` since incremental models do not automatically add new columns.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How does the Kafka + Flink + Iceberg stack replace the traditional Lambda architecture?
A: The **Lambda architecture** maintained separate batch and speed (streaming) layers, requiring duplicate logic and complex reconciliation. **Kafka + Flink + Iceberg** unifies both: Kafka provides the event stream, Flink processes events with stateful stream processing (windowing, joins, exactly-once), and writes directly to Iceberg tables via the Dynamic Iceberg Sink. The same Iceberg tables serve both real-time queries and historical batch analytics — one codebase, one storage layer, no reconciliation.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is Reverse ETL and when would you use it?
A: **Reverse ETL** syncs data from the warehouse back to operational tools (Salesforce, HubSpot, Braze, ad platforms). Use it when: (1) you have computed metrics in the warehouse (e.g., customer health score, lead score from dbt) that sales/marketing teams need in their daily tools, (2) you want to activate data for personalization or campaigns. Tools: Census, Hightouch. It completes the data loop: operational systems → warehouse → analytics → back to operational systems.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: How do data contracts differ from dbt tests, and what problem do they solve that tests cannot?
A: **dbt tests** validate data *after* it reaches the warehouse — they catch issues downstream. **Data contracts** are agreements between data producers (upstream services) and consumers, defining schema, SLAs, and quality guarantees *at the source*. They shift quality left: instead of discovering a breaking schema change after your pipeline fails, the producing team guarantees the contract and is accountable for violations. This is crucial at scale where many teams produce data consumed by many downstream systems.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: Scenario: You need to build a pipeline for a new analytics dashboard. Data lives in Postgres (transactional), Stripe (payments API), and Segment (event tracking). Budget is limited. What stack do you recommend?
A: **Airbyte** (open-source) for ingestion — it has connectors for Postgres (CDC via Debezium), Stripe API, and Segment. **Snowflake or BigQuery** for storage (pick based on cloud provider). **dbt** for transformations — staging models per source, marts for dashboard metrics. **Airflow** (or Dagster if greenfield) for orchestration. **dbt tests** for quality (start here before adding Monte Carlo). **Metabase** (open-source BI) if budget is tight, otherwise Looker. This gives a complete modern ELT stack with minimal cost.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is Apache Iceberg and why has it become the dominant open table format by 2025?
A: Apache Iceberg is an open table format that adds ACID transactions, schema evolution, hidden partitioning, and time travel to data stored as Parquet files on object storage (S3/GCS). It became dominant because: (1) **vendor-neutral** — supported by Snowflake, Databricks, AWS, Dremio, Flink, Spark, (2) **hidden partitioning** — users query without knowing partition layout, (3) **partition evolution** — change partitioning without rewriting data, (4) **snapshot isolation** — concurrent reads/writes without conflict. It effectively makes data lakes as reliable as warehouses.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the FTI (Feature-Training-Inference) pipeline architecture and how does it improve ML system design?
A: FTI decomposes ML systems into three independent pipelines: **Feature pipelines** (owned by data engineers) — ingest and transform raw data into features, stored in a feature store. **Training pipelines** (owned by data scientists) — read offline features, train models, register in model registry. **Inference pipelines** (owned by ML engineers) — read online features, load model, serve predictions. Benefits: each pipeline is independently developed, tested, deployed, and scaled. Teams own their pipeline without blocking others.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-11"
- repetitions: 0
- last_quality: null

Q: What is the gotcha with choosing Snowflake/BigQuery warehouse compute costs in an ELT architecture, and how do you manage it?
A: In ELT, all transformations run on warehouse compute — poorly written SQL, unnecessary full-table scans, or materializing too many large tables can cause **runaway costs**. Common gotchas: (1) `SELECT *` in dbt models pulling unused columns, (2) full-refresh on tables that should be incremental, (3) redundant models that could be ephemeral CTEs, (4) BI tools running expensive ad-hoc queries on raw tables. Mitigation: use Snowflake's resource monitors / BigQuery's slot reservations, review dbt model materializations regularly, set up cost alerts, use warehouse query tagging to attribute costs to specific pipelines.

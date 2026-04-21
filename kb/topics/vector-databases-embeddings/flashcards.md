---
topic: "vector-databases-embeddings"
domain: "ai-engineering"
created: "2026-03-20"
total_cards: 25
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four main similarity metrics used in vector search, and when should you use each?
A: **Cosine similarity** (direction-based, [-1,1]) -- use for text embeddings where models normalize vectors. **Dot product** (fastest, equivalent to cosine on normalized vectors) -- default choice for speed. **Euclidean/L2** (magnitude-sensitive) -- use for image embeddings. **Manhattan/L1** -- robust to outliers in high dimensions, useful for sparse data. Practical rule: if vectors are normalized (most text models), use dot product for speed.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Explain how HNSW works in 3 sentences. What makes it different from IVF?
A: HNSW builds a multi-layer graph where each layer is a navigable small-world network -- top layers are sparse (long-range navigation), bottom layers are dense (fine-grained search). Search greedily descends from top to bottom, narrowing candidates at each layer. Unlike IVF (which clusters vectors and searches within clusters), HNSW uses graph traversal, supports online insertion without re-clustering, and achieves better recall at the cost of higher memory.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three key HNSW parameters, what do they control, and what are good production values?
A: **M** (max connections per node, 4-64): controls graph connectivity. Higher = better recall, more memory. Production: 32. **ef_construction** (100-500): search breadth during index build. Higher = better graph quality, slower build. Production: 256. **ef_search** (tune at query time): candidate list size during search. The primary latency/recall knob. Production: start at 128, increase for higher recall.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Product Quantization (PQ) compress vectors, and what compression ratio can it achieve?
A: PQ splits each d-dimensional vector into m subvectors, then independently clusters each subspace into 256 centroids (8-bit codebook). The original vector is represented by m centroid IDs (m bytes total). A 768-dim float32 vector (3072 bytes) compressed to 96 bytes (m=96) gives a **32x reduction**. Trade-off: lower recall than uncompressed; typically used as a second stage (IVF-PQ or HNSW-PQ) with rescoring from full vectors.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You have 2 billion vectors at 768 dimensions. Which indexing algorithm should you choose and why?
A: **DiskANN** (or IVF-PQ). At 2B vectors, HNSW alone would require ~7TB RAM (impractical). DiskANN builds a Vamana graph with PQ-compressed vectors in memory (~64GB) and full vectors on SSD. It achieves 95%+ recall with 5-10ms latency on commodity SSDs. IVF-PQ is the alternative if you need batch-oriented workloads. Key: DiskANN supports online queries efficiently while keeping infrastructure costs manageable.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Reciprocal Rank Fusion (RRF) combine dense and sparse search results? Write the formula.
A: `RRF_score(doc) = sum(1 / (k + rank_i(doc)))` for each result list i, where k is typically 60. Each document gets a score based on its rank in each list (not its raw similarity score). This avoids the need for score normalization across different metrics. A document ranked 1st in both lists: score = 1/61 + 1/61 = 0.033. A document ranked 1st in one, 10th in another: 1/61 + 1/70 = 0.031.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between pre-filter and post-filter in vector search, and what is Qdrant's ACORN solution?
A: **Pre-filter**: apply metadata filter first, then ANN search on remaining vectors. Accurate count but slow for broad filters. **Post-filter**: ANN search first, then filter results. Fast but may return fewer than k results. **ACORN** (Qdrant, 2025): filter-aware HNSW traversal that integrates filtering into graph navigation. Maintains high recall even when filters pass <1% of data, where standard HNSW post-filtering can drop recall below 50%.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare Pinecone, Qdrant, and pgvector for a team adding vector search to an existing PostgreSQL-based SaaS product with 2M documents.
A: **pgvector** is the best choice here: no new infrastructure, SQL integration with existing data (JOINs, transactions), adequate performance for 2M vectors. HNSW index in pgvector handles this scale well. **Qdrant** would be overkill -- adds operational complexity for a team that already has Postgres. **Pinecone** adds a managed dependency and requires syncing data between Postgres and Pinecone. Switch to Qdrant/Pinecone only if you grow past 5-10M vectors or need sub-10ms p99 latency.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are Matryoshka embeddings, and how can you combine them with binary quantization for maximum savings?
A: Matryoshka Representation Learning (MRL) trains models to front-load semantic information into earlier dimensions, allowing truncation with minimal quality loss (e.g., 3072 -> 256 dims = -5% MTEB, 12x memory savings). **Combined with binary quantization**: truncate 3072 -> 256 dims (12x), then binary quantize from float32 to 1-bit (32x) = **384x total reduction**. A 10M vector dataset goes from ~115GB to ~300MB. Use funnel search: initial retrieval on binary + truncated, then rescore top candidates with full-precision vectors.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when switching embedding models in a production vector database?
A: **Dimension mismatch / embedding model lock-in**. If you switch from text-embedding-3-small (1536-dim) to Cohere embed-v4 (1024-dim), every existing vector becomes incompatible -- you must re-embed your entire corpus. Mitigation: (1) store raw text alongside vectors so you can re-embed, (2) version your embedding model in metadata, (3) support parallel collections during migration (old model + new model), (4) evaluate new models on a test set BEFORE committing to re-embedding.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does SPLADE differ from BM25 for sparse retrieval, and when would you choose each?
A: **BM25**: statistical term-frequency method, no ML required, excellent for exact keyword matching, proper nouns, technical jargon. Zero computational overhead at query time. **SPLADE**: learned sparse model where a transformer generates sparse vectors with semantic term expansion (handles synonyms, paraphrases). Outperforms BM25 on most BEIR benchmarks but requires GPU at index time. Choose BM25 for: simple setup, exact term matching. Choose SPLADE for: better semantic coverage in sparse retrieval, when you can afford indexing compute.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is ColBERT's "late interaction" approach, and why is it used as a reranker rather than a first-stage retriever?
A: ColBERT keeps per-token embeddings for both queries and documents (instead of one vector per document). Similarity = MaxSim: for each query token, find max similarity with any document token, then sum across query tokens. This captures fine-grained token-level matching. It is too expensive for first-stage retrieval (must compare all token pairs for every document) but excellent as a reranker over 50-200 candidates from dense/sparse first-stage retrieval. ColBERT v2 uses residual compression for 6-10x storage reduction.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You are building a multi-tenant RAG system. Compare three namespace strategies for vector storage.
A: **Tenant-per-collection**: full isolation (no noisy neighbors), easy deletion (drop collection), but more resource overhead (separate HNSW index per tenant). Best for: few large tenants, strict isolation. **Tenant-as-metadata-filter**: shared collection with tenant_id filter. Simpler, efficient for many small tenants, but noisy neighbor risk and filter performance matters (use ACORN). Best for: many small tenants. **Partitioned namespaces** (Pinecone): dedicated partitions within a single index, middle ground. Best for: Pinecone users wanting isolation without separate indexes.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How much memory does 1M vectors at 768 dimensions require with HNSW (M=16) under different quantization schemes?
A: **Float32** (no quantization): 768 dims * 4 bytes * 1M = 3.07GB vectors + ~0.5GB graph = **~3.5GB**. **Scalar/int8**: 768 * 1 byte * 1M = 0.77GB + 0.5GB graph = **~1.25GB** (4x savings). **Binary**: 768/8 * 1M = 96MB + 0.5GB graph = **~0.6GB** (but need full vectors on disk for rescoring, add 3GB disk). Production default: int8 scalar quantization (4x savings, ~1% recall loss).

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between IVF and HNSW in terms of handling dynamic inserts?
A: **IVF** relies on pre-computed k-means clusters. New vectors are assigned to the nearest centroid but do not update cluster boundaries. Over time, as data distribution shifts, clusters become stale and recall degrades. Requires periodic re-clustering (index rebuild). **HNSW** supports online insertion: new nodes are connected to existing graph neighbors naturally. No rebuild needed. This makes HNSW strongly preferred for dynamic datasets with frequent writes, while IVF is better suited for large static/batch workloads.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When would you choose Milvus over Qdrant for a production vector search system?
A: Choose Milvus when: (1) you need **billion-scale** (Milvus handles 100M-10B+ vectors natively with separated storage/compute), (2) you need **GPU-accelerated** indexing/search, (3) you want **maximum index diversity** (IVF, HNSW, DiskANN, GPU-IVF, ScaNN), (4) you need native **Sparse-BM25** full-text search (6ms vs Elasticsearch 200ms at 1M vectors). Choose Qdrant when: (1) you want **simpler operations** (Milvus is complex to deploy), (2) you need **ACORN** filter-aware search, (3) your scale is 1M-100M vectors, (4) you prefer Rust performance + lower resource footprint.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is ImageBind and how does it extend beyond CLIP for multimodal search?
A: CLIP aligns 2 modalities (text + image) via contrastive learning on paired data. **ImageBind** (Meta, 2023) aligns **6 modalities** -- text, image, audio, depth, thermal, and IMU (motion) -- into a single embedding space, using images as the anchor modality. This enables cross-modal retrieval without explicit paired training data: e.g., find images matching an audio clip, or find thermal images matching a text description. Each modality is projected into the shared space via modality-specific encoders aligned to the image encoder.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the "stale embeddings" problem, and how do you prevent it in production?
A: When source documents are updated but their vector embeddings are not re-generated, search results become increasingly inaccurate over time. Prevention: (1) hash source content and store the hash alongside vectors, (2) implement a change-detection pipeline that compares content hashes and triggers re-embedding on change, (3) use a document processing queue (e.g., Kafka) that handles both initial embedding and updates, (4) version your embeddings (track which model version generated each vector), (5) schedule periodic bulk re-embedding audits.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You need to add semantic search to an existing app. You have 200K documents, already use PostgreSQL, and want to launch in 2 weeks. What do you choose?
A: **pgvector**. Rationale: (1) no new infrastructure -- add the extension to existing Postgres, (2) 200K vectors is well within pgvector's comfortable range (<5M), (3) SQL integration means you can JOIN vector results with your existing relational data in a single query, (4) HNSW index gives good recall, (5) ACID transactions keep vectors consistent with documents. Create HNSW index: `CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 200)`. Done in hours, not weeks.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the "two-stage" pattern in vector search cost optimization, and why does it work?
A: Store vectors in two forms: **compressed** (binary or scalar quantized, kept in RAM) and **full-precision** (kept on disk). Stage 1: search compressed vectors in RAM for fast candidate generation (e.g., top 200). Stage 2: rescore only the top candidates using full-precision vectors loaded from disk. This works because ANN search is approximate anyway -- you only need high precision for the final ranking, not the entire index scan. Qdrant supports this natively via `quantization.rescore=True` with `oversampling` parameter.

### Card 21
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the key difference between ScaNN and standard Product Quantization?
A: Standard PQ minimizes **overall reconstruction error** -- it compresses vectors to be as close as possible to the originals across all dimensions equally. **ScaNN** uses **anisotropic vector quantization** -- it minimizes quantization error specifically in the direction that matters for inner product (MIPS) search. Dimensions that contribute more to the inner product computation get more accurate quantization. This makes ScaNN match or exceed HNSW on inner product benchmarks while using less memory, particularly at high recall targets.

### Card 22
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between cosine similarity 0.92 and 0.85, and why is this a gotcha?
A: The raw similarity score is **relative within a model**, not an absolute measure of relevance. Cosine 0.92 does not mean "92% relevant." Different embedding models produce different score distributions -- model A might cluster all results between 0.80-0.95 while model B spreads them 0.40-0.90. The gotcha: teams set hard thresholds (e.g., "only return results above 0.85") that break when switching models. Instead: (1) use ranking-based evaluation (MRR, NDCG), (2) calibrate thresholds per model on your data, (3) always rerank top-k results rather than threshold-filtering.

### Card 23
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: A startup asks you to design their vector search infrastructure. They have 50K documents today, expect 5M in 2 years, and have a small DevOps team. What architecture do you recommend?
A: Start with **pgvector** (already in their stack or trivial to add). At 50K documents, flat index is fine; add HNSW when they hit 500K. As they approach 5M, evaluate migration path: if latency/feature needs outgrow pgvector, migrate to **Qdrant Cloud** (managed, reduces DevOps burden) or **Pinecone** (zero-ops). Key design decisions NOW for future flexibility: (1) store raw text alongside vectors, (2) abstract the vector DB behind a service interface, (3) version embedding model in metadata. This avoids premature optimization while keeping the migration path clean.

### Card 24
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Weaviate's hybrid search implementation (BlockMax WAND + Relative Score Fusion) differ from Qdrant's RRF-based approach?
A: **Weaviate**: Uses BlockMax WAND for efficient sparse retrieval (skips blocks of low-scoring documents), then combines with dense scores using **Relative Score Fusion** (min-max normalizes both score lists to [0,1], then weighted combination). More tunable -- you control the weight between dense and sparse. **Qdrant**: Runs dense and sparse searches as separate prefetch stages, then combines via **RRF** (rank-based, no score normalization needed, parameter k=60). RRF is simpler and more robust (no normalization artifacts), while RSF gives finer control. Weaviate is the more mature native hybrid implementation as of 2026.

### Card 25
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What embedding model would you choose for a multilingual RAG system that must support 50+ languages and run on your own infrastructure?
A: **BGE-M3** (BAAI). It supports 100+ languages, produces both dense and sparse vectors from a single model (eliminating the need for a separate BM25 pipeline), scores 63.0 on MTEB, handles up to 8192 tokens, and is fully open-source (MIT license). Self-hosting on a single A10G GPU (~$0.75/hr) gives ~200-500 embeddings/sec with zero per-token cost. The dense+sparse dual output is particularly valuable -- you get hybrid search capability without running two separate models.

---
topic: "rag-retrieval-augmented-generation"
domain: "ai-engineering"
created: "2026-03-20"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the three core stages of a RAG pipeline?
A: **Indexing** (ingest, chunk, embed, store), **Retrieval** (find relevant chunks for a query), and **Generation** (feed context + query to LLM). Quality compounds across stages -- 95% accuracy per stage yields only 81% overall.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does Naive RAG differ from Advanced RAG?
A: **Naive RAG**: embed query -> vector search -> top-k -> stuff in prompt -> generate. No optimization. **Advanced RAG** adds pre-retrieval (query transformation, HyDE), hybrid search (dense + sparse), post-retrieval reranking, and context compression. Advanced RAG is the production standard.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the fundamental tension in RAG chunking, and what faithfulness scores does it produce?
A: Small chunks (100-256 tokens) give precise semantic matching but lose context. Large chunks (1024+ tokens) preserve context but reduce retrieval precision. Studies show optimized semantic chunking achieves faithfulness of 0.79-0.82 vs. 0.47-0.51 for naive fixed-size chunking.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does parent-child (small-to-big) chunking solve the precision-vs-context tradeoff?
A: Embed **small** chunks (256 tokens) for precise vector search, but store a pointer to the **larger parent** chunk (1024 tokens). At retrieval time, search matches small chunks but the system returns the parent chunk, giving the LLM full context.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is HyDE (Hypothetical Document Embeddings) and why does it improve retrieval?
A: HyDE asks the LLM to generate a **hypothetical answer** to the query, then embeds that answer as the search query instead of the original question. This bridges the asymmetry between question-style queries and document-style content in the vector space, improving recall.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Why is hybrid search (dense + sparse) always recommended over either method alone?
A: Dense (vector) search captures **semantic meaning** but can miss exact terms, acronyms, and rare tokens. Sparse (BM25) search catches **exact keywords** but misses semantic similarity. Hybrid merges both via Reciprocal Rank Fusion (RRF), covering both failure modes. Example: "PostgreSQL VACUUM freeze" -- BM25 matches the exact term, dense search might generalize to "database maintenance."

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is Reciprocal Rank Fusion (RRF) and how is it calculated?
A: RRF merges multiple ranked result lists into one. For each document, score = sum(1/(k + rank)) across all lists, where k is a constant (typically 60). Higher score = appeared at high ranks across multiple lists. Used to merge dense and sparse search results in hybrid retrieval.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the standard production reranking pattern? Why not use cross-encoders for initial retrieval?
A: Pattern: retrieve **20-50 candidates** with bi-encoder (fast, precomputed), then **rerank to top 5-10** with cross-encoder (accurate, joint encoding). Cross-encoders can't do initial retrieval because they must process each (query, doc) pair jointly -- scoring 1M pairs per query is prohibitively slow (O(n)).

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does ColBERT differ from cross-encoders for reranking?
A: ColBERT uses **late interaction**: encodes query and document independently (like bi-encoders) but computes **token-level MaxSim scores** between all query-token and document-token pairs. Document encodings can be precomputed, giving near cross-encoder accuracy with much better efficiency.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the "lost-in-the-middle" effect and how should you handle it?
A: LLMs attend disproportionately to the **beginning and end** of their context window, often missing information placed in the middle. Mitigation: place the most relevant retrieved chunks **first** in the context, not in the middle. Also consider context compression to reduce total context size.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the four core RAGAS evaluation metrics?
A: 1. **Faithfulness**: claims in answer supported by context (supported/total). 2. **Answer Relevancy**: answer relevant to question (cosine sim of original vs synthetic questions). 3. **Context Precision**: relevant chunks ranked higher in results (weighted precision). 4. **Context Recall**: all needed info retrieved (ground truth coverage).

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Your RAG system has high context recall (0.92) but low faithfulness (0.55). What is the likely problem and how do you fix it?
A: The retrieval stage is working well (relevant docs are found) but the **generation stage is failing** -- the LLM is making claims not supported by the retrieved context. Fixes: improve the system prompt to instruct the LLM to only use provided context, add "say I don't know if unsure," reduce context length to reduce noise, or use a more instruction-following model.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is Corrective RAG (CRAG)?
A: CRAG evaluates retrieval quality before generation. If retrieved documents have **low confidence scores**, the system triggers a **fallback** (e.g., web search, different knowledge source) instead of generating from poor context. This adds a quality gate between retrieval and generation.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when choosing an embedding model for RAG?
A: **Embedding lock-in**: changing your embedding model later requires **re-embedding your entire corpus** -- costing time, compute, and potentially causing service disruption. Choose carefully upfront. Also: benchmark on YOUR domain data, not just MTEB leaderboard scores. Matryoshka-capable models (e.g., OpenAI text-embedding-3) offer dimension flexibility.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When should you use RAG vs. fine-tuning vs. long-context stuffing?
A: **RAG**: dynamic knowledge, source attribution needed, large corpus. **Fine-tuning**: style/behavior adaptation, consistent formatting (not for knowledge). **Long context**: small document set, single-session analysis. **RAG + fine-tuning**: best accuracy when both knowledge and behavior matter. Use long-context when corpus fits in window and you don't need a persistent index.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: You're building a RAG system for a codebase with 50K files. What chunking and retrieval strategies should you prioritize?
A: **Chunking**: use document-aware/code-aware chunking that respects function boundaries, class definitions, and file structure -- never split a function across chunks. **Retrieval**: hybrid search is critical because code has exact identifiers (function names, variable names) that dense search may miss. Use code-specific embeddings if available. Consider parent-child chunking (embed function signatures, return full functions).

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is RAG-Fusion and how does it differ from standard RAG retrieval?
A: RAG-Fusion generates **multiple query variations** using an LLM (e.g., 3-5 rephrased versions of the user's question), retrieves for **each variation independently**, then merges all results using **RRF**. This improves recall by capturing different phrasings of the same intent that might match different documents.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the compound error problem in RAG, and what is the practical mitigation?
A: When multiple pipeline stages each have less-than-perfect accuracy, errors multiply: 0.95^3 = 0.857 (3 stages at 95% each yield only 86% overall). Mitigation: **test each component independently** with its own metrics -- retrieval recall/precision, reranking NDCG, generation faithfulness. Don't just evaluate end-to-end. Fix the weakest link first.

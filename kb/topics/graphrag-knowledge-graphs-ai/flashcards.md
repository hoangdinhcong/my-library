---
topic: "graphrag-knowledge-graphs-ai"
domain: "ai-engineering"
created: "2026-03-27"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is a knowledge graph triple? Give an example.
A: A triple is the fundamental unit of a knowledge graph: **(subject, predicate, object)**. Example: `(OpenAI, developed, GPT-4)`. The subject and object are entities (nodes), and the predicate is the relationship (edge) connecting them.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What are the two main knowledge graph data models, and when would you choose each for a GraphRAG application?
A: **Property Graphs** (Neo4j/Cypher) -- nodes and edges carry arbitrary key-value properties. Best for GraphRAG because you need metadata like source document, extraction confidence, and timestamps. **RDF** (SPARQL) -- W3C standard using URIs for globally unique identifiers. Best for linked open data and ontology-heavy domains. For GraphRAG, property graphs are the dominant choice.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: List the 6 steps of Microsoft GraphRAG's indexing pipeline in order.
A: 1) **Text Chunking** -- split documents into overlapping chunks. 2) **Entity & Relationship Extraction** -- LLM extracts entities with types/descriptions and relationships. 3) **Entity Summarization** -- merge and summarize multiple mentions of the same entity. 4) **Graph Construction** -- form property graph from extracted data. 5) **Community Detection** -- Leiden algorithm partitions graph into hierarchical communities. 6) **Community Summarization** -- LLM generates natural language summaries per community per level.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: How does GraphRAG's Local Search differ from Global Search?
A: **Local Search**: Entity-centric. Finds relevant entities via embedding similarity, traverses their graph neighborhood (connected entities, relationships, community reports), combines with text chunks, and sends to LLM. Good for specific questions. **Global Search**: Dataset-wide. Uses community summaries in a map-reduce pattern -- scores each community summary for relevance, aggregates top summaries, and synthesizes a final answer. Good for "what are the main themes" type questions.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is DRIFT Search in Microsoft GraphRAG and what problem does it solve?
A: **DRIFT** (Dynamic Reasoning and Inference with Flexible Traversal) combines local and global search by starting from community-level context then drilling into specific entities. It solves the gap between Local Search (too narrow, misses broader context) and Global Search (too broad, expensive map-reduce over all communities). DRIFT starts with community information to expand the query's starting point, then drills into relevant entities for specifics.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is LazyGraphRAG and why is it significant for GraphRAG adoption?
A: LazyGraphRAG (Microsoft, 2025) skips pre-computed community summaries at indexing time, making indexing cost equivalent to vector RAG (0.1% of full GraphRAG). Community summaries are built on-demand at query time. It outperforms all competing methods on local queries and matches Global Search quality at 700x lower query cost. Significant because the #1 adoption barrier for GraphRAG was indexing cost.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is the Leiden algorithm and why is it preferred over Louvain for GraphRAG community detection?
A: The Leiden algorithm finds communities (clusters of densely connected nodes) by iteratively moving nodes between communities to maximize modularity. It improves on Louvain by guaranteeing well-connected communities -- Louvain can produce communities where some nodes are poorly connected internally. In GraphRAG, Leiden is applied hierarchically to create multiple levels of community granularity (fine-grained to coarse), enabling queries at different abstraction levels.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: You have a working vector RAG pipeline. A PM asks: "Can our system answer 'What are the top 5 themes across all 10,000 customer complaint documents?'" Can traditional RAG handle this? What would you recommend?
A: Traditional RAG cannot reliably handle this. It only retrieves top-k chunks via similarity to the query, so it sees a small fraction of the dataset and cannot synthesize global themes. **Recommendation**: GraphRAG with Global Search. The indexing pipeline would build a knowledge graph from all complaints, detect communities of related entities, and generate hierarchical summaries. Global Search then uses map-reduce over community summaries to synthesize dataset-wide themes. Alternatively, LazyGraphRAG to avoid heavy upfront indexing costs.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What are the critical steps in constructing a knowledge graph from unstructured text, and which step is most error-prone?
A: 1) Entity extraction (LLM identifies entities and types). 2) Relation extraction (LLM identifies relationships). 3) Coreference resolution ("the company" = "Microsoft" = "MSFT"). 4) Entity disambiguation ("Apple" company vs fruit). 5) Entity merging (deduplicate across chunks). 6) Graph refinement (remove low-confidence edges). **Most error-prone**: Entity resolution/disambiguation -- without it, you get parallel disconnected subgraphs for the same entity, breaking multi-hop traversal.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is the hybrid vector + graph retrieval pattern? Describe the flow.
A: Query -> **Vector Search** finds candidate entities by embedding similarity -> **Graph Traversal** expands to neighbors, relationships, and community context -> **Reranking** scores the combined context -> **LLM Generation** produces answer with graph-enriched context. This combines semantic similarity (vector) with structural reasoning (graph), capturing the best of both approaches.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is the approximate cost difference between Vector RAG, Full GraphRAG, and LazyGraphRAG for indexing 1M tokens of source text?
A: **Vector RAG**: ~$0.10 (embedding only). **Full GraphRAG**: ~$25-80 (entity extraction + community summaries via LLM). **LazyGraphRAG**: ~$15-50 (entity extraction only, defers summarization to query time). Full GraphRAG indexing is 250-800x more expensive than vector RAG. LazyGraphRAG is still 150-500x more but saves on pre-computed summaries.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is a common anti-pattern when building knowledge graphs for GraphRAG, related to entity extraction?
A: **Over-extracting entities** -- treating every noun as an entity creates an extremely noisy graph where signal is lost in irrelevant connections. Fix: constrain entity types to domain-relevant categories (e.g., only Person, Organization, Technology, Regulation for a compliance use case) and filter by extraction confidence scores. A smaller, high-quality graph outperforms a large, noisy one.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: Compare when you would use Cypher, Gremlin, and SPARQL for GraphRAG.
A: **Cypher** (Neo4j, Memgraph, FalkorDB): Declarative, SQL-like pattern matching. Most popular for GraphRAG due to readability and Neo4j ecosystem. Use for most application-embedded graphs. **Gremlin** (Apache TinkerPop, Amazon Neptune): Imperative graph traversal. Use when you need AWS-native (Neptune) or multi-database portability. **SPARQL** (RDF stores, Neptune): For RDF triple stores and linked data. Use when integrating with semantic web standards or ontology-heavy domains. For typical GraphRAG, Cypher is the default choice.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: Your team is deciding between three implementation paths for GraphRAG. Compare: Microsoft graphrag package vs LlamaIndex PropertyGraphIndex vs LangChain GraphCypherQAChain.
A: **Microsoft graphrag**: Full pipeline (indexing + querying) with Local/Global/DRIFT search. Best for: complete GraphRAG implementation, research-grade quality. Trade-off: opinionated, Azure-centric. **LlamaIndex PropertyGraphIndex**: Integrates graph store with LlamaIndex's retrieval abstractions. Best for: teams already using LlamaIndex, gradual adoption. **LangChain GraphCypherQAChain**: Converts natural language to Cypher queries against an existing graph. Best for: querying pre-built graphs, simpler use cases. Trade-off: no built-in graph construction pipeline, no community detection.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What is an ontology in the context of knowledge graphs, and what are the three approaches to defining one for LLM-based graph construction?
A: An ontology defines the schema -- what entity types exist and what relationships are valid. Three approaches: 1) **Predefined**: Specify entity types (Person, Organization) and relation types (works_at, acquired) upfront. More constrained, cleaner graph. 2) **Open**: LLM extracts whatever it finds. More coverage but noisier. 3) **Hybrid**: Predefined core types with open extraction for edge cases. Best balance for most GraphRAG applications.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: A colleague says "We should use GraphRAG for our customer support chatbot that answers product FAQ questions." Is this a good idea? Why or why not?
A: Likely **not a good idea**. Product FAQ questions are typically factoid lookups ("How do I reset my password?", "What are the pricing tiers?") where traditional vector RAG excels. GraphRAG adds latency (2-10x), complexity (graph DB, extraction pipeline), and cost without improving answer quality for simple retrieval tasks. GraphRAG is justified when queries require multi-hop reasoning, global summarization, or relationship traversal -- none of which apply to standard FAQ chatbots.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What does "hierarchical community detection" mean in GraphRAG, and why does it matter for query answering?
A: Leiden algorithm produces communities at multiple levels: Level 0 has fine-grained communities (5-20 entities), Level 1 aggregates those into medium communities, and so on up to coarse topic-level clusters. Each level gets its own LLM-generated summary. This matters because different query types need different granularity -- local/specific queries use lower-level communities for precise context, while global/thematic queries use higher-level summaries for broad coverage. The hierarchy is what makes GraphRAG handle both specific and holistic questions.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-28"
- repetitions: 0
- last_quality: null

Q: What are the top 3 factors that determine GraphRAG system quality, ranked by impact?
A: 1) **Entity extraction accuracy** -- if the LLM misidentifies or misses entities, the entire graph is flawed. Garbage in = garbage out. 2) **Entity resolution quality** -- without proper deduplication and disambiguation, the graph has disconnected subgraphs for the same real-world entity, breaking multi-hop traversal. 3) **Relationship extraction quality** -- incorrect or hallucinated relationships propagate errors through community detection and summarization. Graph quality is the ceiling for retrieval quality.

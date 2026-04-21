---
title: "RAG (Retrieval-Augmented Generation)"
domain: "ai-engineering"
tags: [rag, retrieval, llm, embeddings, vector-search, information-retrieval, production-ai]
created: "2026-03-20"
updated: "2026-03-20"
sources:
  - "https://arxiv.org/abs/2309.15217"
  - "https://arxiv.org/html/2506.00054v1"
  - "https://arxiv.org/html/2601.05264v1"
  - "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/"
  - "https://superlinked.com/vectorhub/articles/optimizing-rag-with-hybrid-search-reranking"
  - "https://weaviate.io/blog/chunking-strategies-for-rag"
  - "https://ragflow.io/blog/rag-review-2025-from-rag-to-context"
connections:
  - "ai-agents-agentic-workflows"
  - "prompt-engineering-llm-optimization"
  - "docker-containerization"
  - "llm-fine-tuning-model-customization"
  - "model-context-protocol-mcp"
  - "mlops-model-deployment-pipelines"
  - "vector-databases-embeddings"
status: "draft"
---

## Tổng quan

Retrieval-Augmented Generation (RAG) là một pattern kiến trúc giúp neo câu trả lời của LLM vào tri thức bên ngoài bằng cách truy xuất tài liệu liên quan tại thời điểm inference và đưa chúng vào context sinh văn bản. Thay vì chỉ dựa vào tri thức tham số (parametric knowledge) được nhúng vào trọng số model trong quá trình training, hệ thống RAG tự động truy xuất thông tin mới nhất, đặc thù theo domain từ cơ sở tri thức. Điều này khiến RAG trở thành pattern chủ đạo để xây dựng hệ thống AI production cần trả lời câu hỏi trên dữ liệu độc quyền, cung cấp hỗ trợ khách hàng chính xác, hoặc suy luận trên tài liệu không tồn tại khi model được training.

Ý tưởng cốt lõi rất đơn giản: LLM giỏi suy luận và tổng hợp nhưng không đáng tin cậy khi làm kho tri thức. Bằng cách tách biệt việc truy xuất tri thức khỏi việc sinh văn bản, hệ thống RAG đạt được độ chính xác thực tế tốt hơn, giảm ảo giác (hallucination), và cho phép cập nhật tri thức mà không cần training lại. Bài báo RAG gốc (Lewis et al., 2020) kết hợp model seq2seq đã pre-train với thành phần truy xuất dày đặc (DPR), nhưng RAG hiện đại đã tiến xa hơn nhiều thành một hệ sinh thái phong phú các pattern kiến trúc, từ truy xuất đơn bước đơn giản đến hệ thống agentic đa bước.

Đối với kỹ sư AI xây dựng hệ thống production, RAG không chỉ là "embed + retrieve + prompt." Một pipeline RAG production đòi hỏi quyết định cẩn thận về chiến lược chunking, chọn embedding model, tối ưu truy xuất, reranking, quản lý context window, và đánh giá có hệ thống. Nghiên cứu cho thấy hệ thống RAG được đánh giá kém có thể ảo giác tới 40% phản hồi ngay cả khi thông tin đúng đã được truy xuất -- bước sinh văn bản vẫn có thể sai. Ghi chú này bao quát toàn bộ stack quyết định bạn cần thực hiện.

## Khái niệm Cốt lõi

### Bộ ba RAG

Mọi hệ thống RAG có ba thành phần phải phối hợp:

1. **Indexing** -- Nạp tài liệu, chia chunk, embed, lưu vào vector database
2. **Retrieval** -- Với truy vấn người dùng, tìm các chunk liên quan nhất
3. **Generation** -- Đưa chunk đã truy xuất + truy vấn cho LLM để tạo phản hồi có cơ sở

Chất lượng mỗi giai đoạn tích lũy: nếu retrieval trả về chunk không liên quan, LLM sẽ ảo giác hoặc tạo phản hồi lộn xộn. Nếu chunking phá hủy ngữ cảnh, dù retrieval hoàn hảo cũng không thể khôi phục thông tin. Với 95% độ chính xác mỗi giai đoạn qua retrieval, reranking, và generation, độ tin cậy tổng thể giảm còn ~81%.

### Các Pattern Kiến trúc

**Naive RAG** là pattern đơn giản nhất: embed truy vấn -> tìm kiếm vector -> top-k kết quả -> nhồi vào prompt -> sinh văn bản. Nó hoạt động cho prototype nhưng sẽ hỏng với truy vấn phức tạp, corpus lớn, hoặc ứng dụng nhạy cảm chất lượng. Các failure mode phổ biến: retrieval không liên quan, mất ngữ cảnh do chunking kém, tràn context window.

**Advanced RAG** thêm tối ưu trước và sau retrieval:
- Trước retrieval: viết lại truy vấn, phân rã truy vấn, HyDE (Hypothetical Document Embeddings)
- Retrieval: hybrid search (dense + sparse), truy vấn đa index
- Sau retrieval: reranking, nén ngữ cảnh, lọc chunk
- Đây là pattern mà hầu hết hệ thống production sử dụng hiện nay.

**Modular RAG** coi pipeline như các module có thể kết hợp linh hoạt. Mỗi module (retriever, reranker, generator, router) độc lập và có thể thay thế. Điều này cho phép các pattern như:
- Adaptive RAG: định tuyến truy vấn đơn giản thẳng đến LLM, truy vấn phức tạp qua retrieval đầy đủ
- Corrective RAG (CRAG): đánh giá chất lượng retrieval và kích hoạt tìm kiếm web fallback nếu độ tin cậy thấp
- Self-RAG: LLM tự quyết khi nào cần retrieve và tự đánh giá output

**Agentic RAG** trao cho LLM agent quyền kiểm soát quá trình retrieval. Agent có thể:
- Quyết định liệu retrieval có cần thiết không
- Chọn nguồn tri thức nào để truy vấn
- Phân rã câu hỏi đa bước thành truy vấn con
- Lặp lại retrieval dựa trên kết quả trung gian
- Mạnh mẽ nhưng thêm độ trễ và failure mode (lỗi chọn tool, sai số tích lũy)

## Cách Hoạt động

### Chiến lược Chunking

Chunking là quyết định bị đánh giá thấp nhất trong RAG. Có một mâu thuẫn cơ bản: chunk nhỏ (100-256 token) cho khớp ngữ nghĩa chính xác nhưng mất ngữ cảnh; chunk lớn (1024+ token) giữ ngữ cảnh nhưng giảm độ chính xác retrieval. Nghiên cứu cho thấy semantic chunking tối ưu đạt điểm faithfulness 0.79-0.82 so với 0.47-0.51 cho chunking cố định đơn giản.

**Chunking cố định kích thước** chia văn bản thành cửa sổ N-token có chồng lấp. Đơn giản, nhanh, hiệu quả cho văn bản đồng nhất. Dùng 256-512 token với 10-20% chồng lấp làm baseline.

```python
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=512,
    chunk_overlap=64,
    separators=["\n\n", "\n", ". ", " ", ""]
)
chunks = splitter.split_text(document_text)
```

**Chunking đệ quy** dùng hệ thống phân cách theo thứ bậc (đoạn văn -> câu -> từ) và chia đệ quy cho đến khi chunk vừa kích thước mục tiêu. Tôn trọng cấu trúc tài liệu tốt hơn chunking cố định.

**Semantic chunking** nhóm các câu theo độ tương đồng embedding. Các câu liền kề có embedding tương tự được giữ chung; sự sụt giảm tương đồng kích hoạt điểm chia. Tạo ra chunk mạch lạc về ý nghĩa, không chỉ về độ dài.

```python
from langchain_experimental.text_splitter import SemanticChunker
from langchain_openai import OpenAIEmbeddings

splitter = SemanticChunker(
    OpenAIEmbeddings(),
    breakpoint_threshold_type="percentile",
    breakpoint_threshold_amount=95
)
chunks = splitter.create_documents([document_text])
```

**Chunking nhận biết tài liệu** dùng cấu trúc tài liệu (header Markdown, tag HTML, code block, ranh giới bảng) để chia tại các ranh giới tự nhiên. Quan trọng cho tài liệu kỹ thuật, code, và dữ liệu có cấu trúc.

**Chunking cha-con** (còn gọi là nhỏ-đến-lớn) embed chunk nhỏ cho retrieval chính xác nhưng trả về chunk cha lớn hơn để có ngữ cảnh. Giải quyết trực tiếp sự đánh đổi giữa độ chính xác và ngữ cảnh.

```python
# Index small chunks (256 tokens) for retrieval
# But store a pointer to the parent chunk (1024 tokens)
# At retrieval time: search small chunks, return parent chunks
```

**Late chunking** (kỹ thuật mới) embed toàn bộ tài liệu trước bằng embedding model context dài, rồi chia embedding. Điều này giữ ngữ cảnh xuyên chunk mà chunking-rồi-embed truyền thống phá hủy.

### Embedding Model

Lựa chọn embedding model ảnh hưởng trực tiếp đến chất lượng retrieval. Tiêu chí chọn chính:

| Model | Chiều | Token tối đa | Điểm mạnh |
|-------|-----------|------------|-----------|
| OpenAI text-embedding-3-large | 3072 | 8191 | Đa năng tốt, hỗ trợ Matryoshka |
| Voyage-3-large | 1024 | 32000 | Benchmark tốt nhất, context dài |
| Cohere embed-v4 | 1024 | 512 | Đa ngôn ngữ tốt, nén |
| BGE-M3 (open source) | 1024 | 8192 | Đa ngôn ngữ, đa granularity |
| Nomic-embed-text (open source) | 768 | 8192 | Tỷ lệ chất lượng/chi phí tốt |

Các cân nhắc quan trọng:
- **Thay đổi embedding model đòi hỏi re-embed toàn bộ corpus** -- chọn cẩn thận từ đầu
- Phù hợp số chiều embedding với ngân sách độ trễ/chi phí (model Matryoshka cho phép cắt ngắn)
- Test trên DỮ LIỆU CỦA BẠN, không chỉ benchmark MTEB
- Embedding model context dài (Voyage, Jina) cho phép late chunking và embed toàn tài liệu

### Tối ưu Retrieval

**Hybrid search** kết hợp retrieval dense (vector) và sparse (BM25/keyword). Dense search nắm bắt ý nghĩa ngữ nghĩa; sparse search bắt các thuật ngữ chính xác, viết tắt, và token hiếm mà embedding có thể bỏ lỡ. Gộp kết quả bằng Reciprocal Rank Fusion (RRF):

```python
# Reciprocal Rank Fusion
def rrf(results_lists, k=60):
    scores = {}
    for results in results_lists:
        for rank, doc in enumerate(results):
            scores[doc.id] = scores.get(doc.id, 0) + 1 / (k + rank + 1)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)

# Combine dense and sparse results
dense_results = vector_store.similarity_search(query, k=20)
sparse_results = bm25_index.search(query, k=20)
merged = rrf([dense_results, sparse_results])
```

**Kỹ thuật biến đổi truy vấn** cải thiện retrieval bằng cách cải biên truy vấn người dùng:

- **HyDE (Hypothetical Document Embeddings)**: Yêu cầu LLM tạo câu trả lời giả định, rồi embed CÂU TRẢ LỜI ĐÓ làm truy vấn tìm kiếm. Điều này thu hẹp sự bất đối xứng giữa truy vấn dạng câu hỏi và nội dung dạng tài liệu.
- **Phân rã truy vấn**: Tách câu hỏi phức tạp thành truy vấn con, truy xuất cho mỗi cái, gộp kết quả.
- **Step-back prompting**: Tạo phiên bản trừu tượng hơn của truy vấn để truy xuất ngữ cảnh rộng hơn.
- **RAG-Fusion**: Tạo nhiều biến thể truy vấn, truy xuất cho mỗi cái, gộp qua RRF.

```python
# HyDE example
hypothetical_answer = llm.generate(
    f"Write a short passage that would answer: {user_query}"
)
results = vector_store.similarity_search(hypothetical_answer, k=10)
```

**Retrieval đa index** tìm kiếm qua nhiều vector store hoặc nguồn tri thức (tài liệu, knowledge graph, database SQL) và gộp kết quả. Hữu ích khi cơ sở tri thức của bạn không đồng nhất.

### Reranking

Retrieval ban đầu (bi-encoder) nhanh nhưng gần đúng. Reranking bằng cross-encoder chậm hơn nhưng chính xác hơn nhiều vì nó xử lý đồng thời query + document thay vì so sánh embedding độc lập.

**Cross-encoder reranking** truyền từng cặp (query, document) qua model và cho ra điểm liên quan. Chính xác hơn nhiều so với bi-encoder nhưng O(n) mỗi truy vấn.

```python
from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-12-v2")
pairs = [(query, doc.text) for doc in retrieved_docs]
scores = reranker.predict(pairs)
reranked = sorted(zip(retrieved_docs, scores), key=lambda x: x[1], reverse=True)
```

**ColBERT** dùng "late interaction" -- encode query và document độc lập (như bi-encoder) nhưng tính điểm MaxSim ở cấp token. Điều này cho độ chính xác như cross-encoder với hiệu suất tốt hơn nhiều vì encoding tài liệu có thể được tính trước.

**Cohere Rerank** và **Jina Reranker** là dịch vụ reranking qua API. Giải pháp drop-in cho production khi bạn không muốn host model reranking.

**Pattern production**: Truy xuất 20-50 ứng viên bằng hybrid search, rerank xuống top 5-10 bằng cross-encoder, đưa những cái đó cho LLM.

### Quản lý Context Window

Ngay cả với retrieval và reranking tốt, bạn cần quản lý những gì đi vào context của LLM:

- **Nén ngữ cảnh**: Dùng LLM để tóm tắt hoặc trích xuất chỉ các câu liên quan từ mỗi chunk trước khi nhồi vào prompt.
- **Lost-in-the-middle**: LLM chú ý nhiều hơn đến đầu và cuối context. Đặt chunk liên quan nhất lên đầu hoặc xen kẽ thông tin quan trọng.
- **Phân bổ token**: Dành token cho system prompt, few-shot example, và generation. Không lấp đầy toàn bộ context window bằng chunk đã truy xuất.
- **Đưa metadata vào**: Bao gồm nguồn trích dẫn, timestamp, và điểm tin cậy để LLM có thể cân nhắc thông tin phù hợp.

## Ứng dụng Thực tế

### Mẫu Pipeline RAG Production

```python
class ProductionRAGPipeline:
    def __init__(self, vector_store, bm25_index, reranker, llm):
        self.vector_store = vector_store
        self.bm25_index = bm25_index
        self.reranker = reranker
        self.llm = llm

    def query(self, user_query: str) -> str:
        # 1. Query transformation
        expanded_queries = self._expand_query(user_query)

        # 2. Hybrid retrieval
        all_candidates = []
        for q in expanded_queries:
            dense = self.vector_store.search(q, k=20)
            sparse = self.bm25_index.search(q, k=20)
            all_candidates.extend(dense + sparse)

        # 3. Deduplicate
        unique = self._deduplicate(all_candidates)

        # 4. Rerank
        reranked = self.reranker.rerank(user_query, unique, top_k=5)

        # 5. Context assembly
        context = self._assemble_context(reranked, max_tokens=4000)

        # 6. Generate
        return self.llm.generate(
            system="Answer based on the provided context. "
                   "If the context doesn't contain the answer, say so.",
            context=context,
            query=user_query
        )
```

### Khi nào Dùng RAG so với Fine-tuning so với Long Context

| Cách tiếp cận | Phù hợp nhất cho | Hạn chế |
|----------|----------|-------------|
| RAG | Tri thức động, trích nguồn, corpus lớn | Độ trễ retrieval, phức tạp chunking |
| Fine-tuning | Thích ứng phong cách/hành vi, format nhất quán | Tri thức cũ, không trích nguồn, đắt |
| Long context | Tập tài liệu nhỏ, phân tích một phiên | Chi phí tăng tuyến tính, không có index bền vững |
| RAG + Fine-tuning | Độ chính xác cao nhất khi cả tri thức và hành vi đều quan trọng | Phức tạp nhất để xây dựng và bảo trì |

### Trường hợp Sử dụng Thực tế

- **Hỏi đáp doanh nghiệp**: Tìm kiếm tài liệu nội bộ, wiki, Confluence, Slack. Hybrid search + reranking là thiết yếu.
- **Hỗ trợ khách hàng**: RAG trên tài liệu sản phẩm + lịch sử ticket. Cần trích nguồn và điểm tin cậy.
- **Trợ lý code**: RAG trên codebase + tài liệu. Yêu cầu chunking nhận biết code và embedding đặc thù code.
- **Pháp luật/tuân thủ**: RAG trên hợp đồng và quy định. Đòi hỏi faithfulness cao và khả năng kiểm toán.
- **Tổng hợp nghiên cứu**: RAG đa tài liệu với theo dõi trích dẫn. Hưởng lợi từ retrieval agentic đa bước.

## Đánh đổi Quan trọng

**Ưu điểm**
- Không cần training lại để cập nhật tri thức -- chỉ cần re-index tài liệu
- Cung cấp trích dẫn nguồn -- người dùng có thể xác minh câu trả lời
- Hoạt động với bất kỳ LLM nào (open-source hoặc API)
- Mở rộng đến hàng triệu tài liệu với hạ tầng phù hợp
- Giảm ảo giác so với sinh văn bản LLM thuần

**Nhược điểm**
- Chất lượng retrieval là nút thắt cứng -- rác vào, rác ra
- Độ trễ: retrieval + reranking thêm 200ms-2s mỗi truy vấn
- Quyết định chunking ảnh hưởng đáng kể đến chất lượng và khó làm đúng
- Bị khóa vào embedding model: chuyển đổi đòi hỏi re-embed toàn bộ
- Đánh giá khó khăn và đòi hỏi tập test đặc thù domain

**Khi nào KHÔNG dùng RAG**
- Khi LLM đã biết câu trả lời một cách đáng tin cậy (tri thức chung)
- Khi corpus đủ nhỏ để vừa context window trực tiếp
- Khi bạn cần độ trễ dưới 50ms (cân nhắc caching hoặc tính toán trước)
- Khi nhiệm vụ thiên về suy luận/phong cách hơn là truy xuất tri thức

### Đánh giá RAG với RAGAS

Framework RAGAS cung cấp bốn metric chính cho đánh giá không cần tham chiếu:

| Metric | Đo gì | Trực giác công thức |
|--------|-----------------|-------------------|
| **Faithfulness** | Các tuyên bố trong câu trả lời có được hỗ trợ bởi context đã truy xuất không? | supported_claims / total_claims |
| **Answer Relevancy** | Câu trả lời có liên quan đến câu hỏi không? | Cosine similarity trung bình giữa câu hỏi và câu hỏi tổng hợp từ câu trả lời |
| **Context Precision** | Các chunk liên quan có được xếp hạng cao hơn không? | Precision có trọng số tại mỗi vị trí xếp hạng |
| **Context Recall** | Tất cả thông tin cần thiết đã được truy xuất chưa? | Câu ground truth có thể quy cho context / tổng câu ground truth |

```python
from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevancy, context_precision, context_recall

result = evaluate(
    dataset,  # HuggingFace Dataset with question, answer, contexts, ground_truth
    metrics=[faithfulness, answer_relevancy, context_precision, context_recall]
)
print(result)  # {'faithfulness': 0.82, 'answer_relevancy': 0.91, ...}
```

Các phương pháp đánh giá bổ sung:
- **LLM-as-judge**: Dùng LLM mạnh để đánh giá chất lượng câu trả lời theo rubric tùy chỉnh
- **Đánh giá con người**: Thiết yếu cho domain đòi hỏi cao; dùng inter-annotator agreement
- **Test end-to-end**: Theo dõi độ chính xác câu trả lời trên tập test chuẩn theo thời gian
- **Test cấp thành phần**: Test recall/precision của retrieval độc lập với generation

## Tài liệu Đọc thêm

- [RAGAS: Automated Evaluation of Retrieval Augmented Generation](https://arxiv.org/abs/2309.15217) -- Bài báo framework đánh giá nền tảng
- [Retrieval-Augmented Generation: A Comprehensive Survey](https://arxiv.org/html/2506.00054v1) -- Khảo sát 2025 bao quát tất cả biến thể kiến trúc RAG
- [Engineering the RAG Stack](https://arxiv.org/html/2601.05264v1) -- Kiến trúc và framework tin cậy cho hệ thống RAG
- [Optimizing RAG with Hybrid Search and Reranking](https://superlinked.com/vectorhub/articles/optimizing-rag-with-hybrid-search-reranking) -- Hướng dẫn thực tế cho retrieval production
- [Chunking Strategies for RAG](https://weaviate.io/blog/chunking-strategies-for-rag) -- Đi sâu về các phương pháp chunking
- [Advanced RAG Techniques (Neo4j)](https://neo4j.com/blog/genai/advanced-rag-techniques/) -- Các pattern RAG tăng cường đồ thị
- [RAGAS Documentation](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) -- Tham chiếu đầy đủ về metric

## Cheatsheet

- **RAG = Retrieve + Augment + Generate** -- neo phản hồi LLM vào tri thức bên ngoài
- **Tầng kiến trúc**: Naive (embed/search/generate) -> Advanced (+ biến đổi query, hybrid search, reranking) -> Modular (thành phần kết hợp) -> Agentic (LLM điều khiển retrieval)
- **Kích thước chunk**: 256-512 token baseline; semantic chunking > cố định cho faithfulness (0.79 so với 0.47)
- **Chunking cha-con**: Embed nhỏ (256t), trả về lớn (1024t) -- giải quyết đánh đổi precision so với context
- **Hybrid search**: Dense (vector) + Sparse (BM25) gộp bằng RRF -- luôn tốt hơn từng cái riêng lẻ
- **HyDE**: Tạo câu trả lời giả định -> embed làm query -> thu hẹp bất đối xứng câu hỏi/tài liệu
- **Pipeline reranking**: Truy xuất 20-50 bằng bi-encoder -> rerank xuống top 5-10 bằng cross-encoder
- **ColBERT**: Reranking late interaction -- độ chính xác cross-encoder với encoding tài liệu tính trước
- **Lost-in-the-middle**: LLM chú ý đến đầu/cuối context; đặt chunk tốt nhất lên đầu
- **Bị khóa embedding**: Đổi model = re-embed toàn bộ corpus; chọn cẩn thận
- **Metric RAGAS**: Faithfulness (tuyên bố có cơ sở?), Answer Relevancy (đúng chủ đề?), Context Precision (xếp hạng tốt?), Context Recall (tìm đủ thông tin?)
- **Sai số tích lũy**: 95% chính xác mỗi giai đoạn ^ 3 giai đoạn = 81% tổng thể -- test từng thành phần độc lập
- **Khi nào bỏ qua RAG**: LLM đã biết, corpus vừa context, cần <50ms độ trễ

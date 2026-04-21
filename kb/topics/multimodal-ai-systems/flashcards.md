---
topic: "multimodal-ai-systems"
domain: "ai-engineering"
created: "2026-04-02"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are the three main components of a modern Vision-Language Model (VLM) architecture?
A: 1) **Vision Encoder** (SigLIP/CLIP ViT) -- converts images into patch embeddings. 2) **Projection Layer** (typically 2-layer MLP) -- maps vision encoder dimensions to LLM embedding dimensions. 3) **LLM Decoder** (LLaMA, Qwen, Mistral) -- generates text conditioned on the concatenated visual + text tokens.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How does CLIP's contrastive training objective work?
A: CLIP jointly trains an image encoder and text encoder on batches of N image-text pairs. It maximizes cosine similarity for the N correct (matching) pairs while minimizing similarity for the N^2 - N incorrect pairs. Uses a symmetric cross-entropy (InfoNCE) loss. This is 4-10x more efficient than generative image-to-text approaches for zero-shot classification.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How does SigLIP differ from CLIP, and why does it matter?
A: SigLIP replaces CLIP's softmax-based contrastive loss with a **sigmoid loss computed per image-text pair independently**. This removes the need for a global softmax across the batch, enabling much larger batch sizes and better scaling. Most 2025-2026 open-source VLMs (LLaVA-NeXT, InternVL3.5, Qwen2.5-VL) use SigLIP instead of CLIP as their vision encoder.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: Compare early fusion vs. late fusion in multimodal architectures. Give an example model for each.
A: **Early fusion** combines all modalities before processing -- all transformer layers attend across modalities (GPT-4o, Gemini). Enables deep cross-modal reasoning but has quadratic attention cost. **Late fusion** processes modalities independently through separate encoders, combining only at the final layers (CLIP). Computationally efficient and modular but limited cross-modal reasoning since interaction only happens at the end.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is a Q-Former and which model introduced it?
A: Q-Former was introduced in **BLIP-2**. It is an attention bottleneck mechanism that uses a small set of learnable "query tokens" that cross-attend to vision encoder outputs, producing a fixed-size set of compressed visual embeddings. These get prepended to the text sequence for the LLM. It compresses visual information to reduce token count but can lose information in the compression.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: You need to extract structured data from 10,000 scanned invoices daily. Which multimodal model and approach would you choose, and why?
A: **Claude Vision** for the extraction -- it excels at structured document parsing and table extraction. Send page images directly (skip OCR). Use `"detail": "high"` for fine text. Preprocess images to max 1024px to control costs. For retrieval across the corpus, use **ColPali** to index page screenshots as multi-vector embeddings, enabling search without OCR pipelines. Validate extracted numbers against source since VLMs can misread fine text.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is ColPali and how does it change document retrieval?
A: ColPali is a vision-first document retrieval model that takes **screenshots of document pages** and produces multi-vector embeddings directly from the visual representation using PaliGemma-3B. It uses ColBERT-style "late interaction" matching: for each query token, it finds the most similar document patch. ColPali outperforms text-based RAG by 20-40% and **eliminates the need for OCR and layout extraction pipelines entirely**.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is a common gotcha when sending images to VLM APIs in production?
A: Forgetting to **preprocess image resolution**. A 2048x2048 image at high detail costs ~2,890 tokens -- equivalent to a 4,000-word document. Most tasks do not benefit from resolution above 1024px. Always resize before sending, use `"detail": "low"` for classification tasks (cuts tokens by 3-4x), and cache results by image hash since VLM calls are expensive.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are the two training stages in LLaVA's visual instruction tuning approach?
A: **Stage 1 (Pre-training for Feature Alignment)**: Only the projection layer is trained while the vision encoder and LLM remain frozen. Uses image-caption pairs (e.g., CC3M). Goal: teach projection to translate visual features into the LLM's embedding space. **Stage 2 (Visual Instruction Tuning)**: Projection layer + LLM are fine-tuned together (vision encoder stays frozen). Uses instruction-following data with images generated by GPT-4.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: How does GPT-4o's architecture differ from the LLaVA-style modular VLM approach?
A: LLaVA uses a **modular approach**: separate pretrained vision encoder (SigLIP) + projection layer + pretrained LLM, connected through training. GPT-4o uses a **single unified transformer** that processes all modalities (text, images, audio) natively from the first layer -- no separate vision encoder or projection layer. Image patches, text tokens, and audio frames are tokenized into a shared vocabulary and processed end-to-end. This enables ~320ms real-time multimodal interaction.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: You are building a multimodal RAG system for a legal firm with 50,000 contract PDFs. Some contain complex tables, stamps, and handwritten annotations. Should you use text-based RAG or ColPali? What are the trade-offs?
A: Use **ColPali** for retrieval (indexes page screenshots, captures tables/stamps/handwriting without OCR) + a strong VLM (Claude Vision) for generation. Trade-offs: ColPali embeddings are larger (multi-vector per page vs. single vector per chunk), storage costs increase. Retrieval is slower than single-vector search. But you gain 20-40% better retrieval accuracy and eliminate the brittle OCR pipeline that would fail on handwriting and stamps. Hybrid approach is possible: ColPali for visually complex pages, text-based RAG for text-heavy sections.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is cross-attention fusion and which model family uses it?
A: In cross-attention fusion, one modality (typically text) attends to another (typically vision) through dedicated cross-attention layers inserted into the transformer. Queries come from text tokens, keys and values come from vision tokens. This allows the text decoder to selectively attend to relevant visual features at each layer. Used by **Flamingo** (DeepMind) and some LLaVA variants. It is a middle ground between early fusion (expensive but powerful) and late fusion (cheap but limited).

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What are the key weaknesses of current VLMs that you must account for in production systems?
A: 1) **Hallucination of visual details** -- VLMs can confidently describe things not in the image. 2) **Weak spatial reasoning** -- counting objects, precise measurements, and relative positioning are unreliable. 3) **Fine text misreading** -- critical for numbers, amounts, phone numbers in documents. 4) **Multi-image degradation** -- reasoning quality drops beyond 3-5 images per request. Always validate structured extraction and implement human-in-the-loop for high-stakes outputs.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: When would you choose Gemini over GPT-4o or Claude for a multimodal task?
A: Choose **Gemini** when you need to process **long video content** (10+ minutes) or **very large multimodal contexts**. Gemini's 1M+ token context window can handle entire meetings, lecture recordings, or multi-document analysis that would exceed other models' context limits. At 1 FPS sampling, a 60-second video produces ~45,000 visual tokens. Gemini handles this natively. GPT-4o is better for real-time interaction (~320ms latency), and Claude is better for structured document extraction.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is the difference between how OpenAI and Anthropic APIs accept image inputs?
A: **OpenAI**: Uses `{"type": "image_url", "image_url": {"url": "data:image/jpeg;base64,{data}", "detail": "high|low"}}` in the content array. Supports URL references and base64. Has explicit `detail` parameter for controlling resolution/cost. **Anthropic (Claude)**: Uses `{"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": "{data}"}}`. Requires explicit `media_type` field. No URL reference -- base64 only (or file upload via API).

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is a Vision Transformer (ViT) and how does it process images?
A: A ViT divides an input image into fixed-size patches (e.g., 14x14 or 16x16 pixels), flattens each patch into a vector, adds positional embeddings, and processes the sequence of patch embeddings through standard transformer encoder layers. The notation "ViT-L/14" means "Vision Transformer Large with patch size 14." Each patch becomes one token in the sequence, so a 224x224 image with patch size 14 produces 16x16 = 256 tokens.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: A product manager asks you to add "AI image understanding" to your app. Users will upload photos of physical products to get specifications and pricing. What architecture decisions do you need to make?
A: Key decisions: 1) **Model choice**: GPT-4o for visual reasoning + structured extraction, or Claude Vision for detail-focused parsing. 2) **Resolution strategy**: Resize to 1024px max, use high detail for spec reading. 3) **Structured output**: Use function calling or JSON mode to get reliable structured data. 4) **Validation layer**: VLMs hallucinate details -- cross-reference extracted specs against a product database. 5) **Cost control**: Cache results by image hash, batch similar products. 6) **Fallback**: Human review queue for low-confidence extractions. Budget ~765 tokens per image at high detail.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-03"
- repetitions: 0
- last_quality: null

Q: What is VisRAG and how does it extend the ColPali approach?
A: VisRAG extends ColPali from retrieval-only to the **full RAG pipeline** (retrieval + generation). While ColPali indexes document pages as visual embeddings for retrieval, VisRAG keeps documents in visual form throughout both retrieval AND generation -- the VLM receives retrieved page images directly rather than extracted text. This maximizes information retention from original documents, eliminating information loss at every stage. VisRAG outperforms traditional text-based RAG by preserving layout, figures, and formatting that text extraction would lose.

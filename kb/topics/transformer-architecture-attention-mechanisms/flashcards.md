---
topic: "transformer-architecture-attention-mechanisms"
domain: "ai-engineering"
created: "2026-04-09"
total_cards: 18
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are Q, K, and V in the attention mechanism, and what is each one's role?
A: **Query (Q)**: "What am I looking for?" — the current token's search vector. **Key (K)**: "What do I contain?" — each token's label for matching. **Value (V)**: "Here is my content" — what gets returned when a match is found. All three are linear projections of the same input: `Q = X @ W_q`, `K = X @ W_k`, `V = X @ W_v`.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Write the scaled dot-product attention formula and explain why the scaling factor `sqrt(d_k)` is necessary.
A: `Attention(Q, K, V) = softmax(Q @ K^T / sqrt(d_k)) @ V`. Without scaling, for large `d_k`, dot products grow large in magnitude, pushing softmax into saturated regions with near-zero gradients. Dividing by `sqrt(d_k)` keeps the variance of the dot products at approximately 1, ensuring healthy gradient flow.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why does multi-head attention use multiple heads instead of a single attention function? What do different heads learn?
A: Different heads learn to attend to different types of relationships in parallel — some track syntax (subject-verb agreement), some track coreference (pronoun resolution), some track semantic similarity, some focus on local context. Each head operates on a `d_k = d_model / n_heads` dimensional subspace. Outputs are concatenated and projected back: `MultiHead = Concat(head_1, ..., head_h) @ W_o`.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does RoPE encode positional information, and why is it preferred over sinusoidal encoding in modern LLMs?
A: RoPE rotates Q and K vectors by position-dependent angles: pairs of dimensions are rotated in 2D planes at different frequencies. After rotation, the dot product `q_m^T @ k_n` depends only on relative distance `m-n`, not absolute positions. Advantages over sinusoidal: (1) relative position awareness without explicit matrices, (2) zero learnable parameters, (3) doesn't mix positional and semantic information (modifies attention, not embeddings), (4) graceful extrapolation with techniques like YaRN.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "lost in the middle" problem and how does it relate to transformer attention?
A: In long-context scenarios, models attend more strongly to tokens at the beginning and end of the input, while tokens in the middle receive less attention. This is a property of attention distributions — early tokens are always in every subsequent token's context, and recent tokens have strong positional proximity effects. Practical implication: place critical information at the start or end of prompts, not buried in the middle of long contexts.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does KV cache work during autoregressive generation? What is its memory cost?
A: During generation, K and V matrices from all previous tokens are cached. For each new token, only its Q is computed, then attention is calculated against the cached K and V. This avoids recomputing K/V for the entire sequence at each step. Memory cost: for LLaMA-2-13B, ~1 MB per cached token. A 4K context requires ~4 GB of cache per sequence — comparable to the model weights themselves. This is why batch size and context length are the primary memory bottlenecks in serving.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between Pre-Norm and Post-Norm in transformers? Which is standard today and why?
A: **Post-Norm** (original): `LayerNorm(x + Sublayer(x))` — normalization after residual. Gradients must pass through normalization, causing instability in deep networks. **Pre-Norm** (modern): `x + Sublayer(LayerNorm(x))` — normalization before sublayer. Gradients flow directly through the residual path, enabling much deeper networks. Pre-Norm is the standard today (GPT-2+, LLaMA, etc.) because it makes training more stable.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare encoder-only, decoder-only, and encoder-decoder transformer architectures. Give one model example for each.
A: **Encoder-only** (BERT): bidirectional attention, all tokens see all tokens. Great for classification, embeddings, retrieval. **Decoder-only** (GPT, LLaMA, Claude): causal attention, each token only sees previous tokens. Dominant for generation. Simpler to scale and serve. **Encoder-decoder** (T5, BART): encoder is bidirectional, decoder is causal with cross-attention to encoder. Best for sequence-to-sequence (translation, summarization) but harder to scale.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Flash Attention achieve 2-4x speedup and O(n) memory? What are the three key techniques?
A: (1) **Tiling**: Breaks Q, K, V into blocks that fit in fast SRAM (~20MB on A100) instead of materializing the full n*n attention matrix in HBM. (2) **Online softmax**: Computes softmax incrementally within each tile, never needing the full row. (3) **Kernel fusion**: Combines matmul, scaling, masking, softmax, and weighted sum into a single GPU kernel, eliminating intermediate HBM reads/writes. Result: O(n) memory instead of O(n^2), and much faster due to reduced memory bandwidth usage.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Grouped Query Attention (GQA) and why has it replaced standard multi-head attention in most modern LLMs?
A: GQA shares K and V heads across groups of Q heads. Example: 32 Q heads share 8 K/V heads instead of each having its own. The KV cache becomes 4x smaller, enabling larger batch sizes and longer contexts during inference. Quality is nearly identical to full MHA. It interpolates between MHA (all separate) and MQA (single shared KV). Used by LLaMA-2-70B, LLaMA-3, Mistral, Gemma, Qwen.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You're serving a LLaMA-3-70B model and running out of GPU memory with a 32K context window. Rank 3 optimizations you'd try, from highest to lowest impact.
A: (1) **KV cache quantization** (INT8/FP8) — reduces cache memory 2-4x with minimal quality loss, biggest immediate win for memory. (2) **PagedAttention (vLLM)** — eliminates KV cache memory fragmentation, better utilization of available memory. (3) **Sliding window attention** (if supported) — caps KV cache at fixed size regardless of context length. Other options: reduce batch size, use GQA model variant, enable continuous batching to improve throughput without more memory.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Mixture of Experts (MoE) in transformers? What are the main challenges?
A: MoE replaces the single FFN per layer with multiple "expert" FFNs and a learned router. The router selects top-k experts per token (typically k=2). Example: Mixtral 8x7B has 47B total parameters but only ~13B active per token. **Challenges**: (1) Load balancing — ensuring even distribution across experts requires auxiliary loss. (2) Communication overhead — experts may live on different GPUs in distributed setups. (3) Expert collapse — some experts monopolize traffic while others go unused.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why does "Let's think step by step" (chain-of-thought prompting) work, from an architecture perspective?
A: In decoder-only transformers, each new token can only attend to previous tokens. By generating intermediate reasoning tokens, the model creates additional K/V entries in the context that subsequent tokens can attend to. This effectively gives the model "working memory" — the attention mechanism can reference intermediate results rather than trying to compute everything in a single forward pass through the layers. More generated tokens = more information for attention to work with.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when reasoning about transformer context windows and why is it wrong?
A: **Common mistake**: Assuming longer context = better results, so stuffing the maximum context window with information. **Why it's wrong**: (1) Attention is O(n^2) — more tokens means slower inference and higher cost. (2) The "lost in the middle" effect means information buried in long contexts gets less attention. (3) KV cache memory scales linearly with context, limiting batch size. (4) Models may not have been trained on sequences of that length. **Better approach**: Use shorter, highly relevant chunks (good retrieval) rather than maximal context.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is RMSNorm and why do modern LLMs prefer it over LayerNorm?
A: RMSNorm: `x / sqrt(mean(x^2) + eps) * gamma`. It drops the mean-centering step of LayerNorm (which subtracts the mean before normalizing). Research showed re-centering has little impact on training stability, and re-scaling alone works equally well. RMSNorm is 7-64% faster than LayerNorm due to fewer operations, with comparable model quality. Used by LLaMA, Mistral, Qwen, and most modern LLMs.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does sliding window attention maintain a large effective receptive field despite only attending to recent tokens?
A: With window size w and L layers, information propagates through residual connections across layers. Layer 1 attends to tokens within distance w, layer 2 attends to those representations (which already encode w-distance info), so it effectively covers 2w tokens. After L layers, the effective receptive field is L * w. A 32-layer model with w=4096 covers 131K tokens. The key insight: attention window limits per-layer computation, but the residual stream carries information across layers.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is SwiGLU and why has it replaced ReLU in modern transformer FFN blocks?
A: SwiGLU: `Swish(x @ W_gate) * (x @ W_up)`. It combines Swish activation with a gating mechanism (GLU). The gate path learns which neurons to activate, while the up path carries the signal. Advantages over ReLU: (1) No "dead neuron" problem — Swish has non-zero gradients everywhere. (2) Gating provides selective information flow. (3) Empirically better quality. Trade-off: requires an extra weight matrix (W_gate), so FFN has 3 matrices instead of 2. Used by LLaMA, Mistral, Qwen.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A colleague says "attention is where all the compute goes in transformers." Is this accurate? Where do parameters and compute actually concentrate?
A: **Partially correct but misleading.** Attention is O(n^2*d) in sequence length, so it dominates for long sequences. But for typical context lengths, the FFN block often uses more compute — it has ~2/3 of the parameters per layer (with SwiGLU: 3 matrices of d_model*d_ff vs attention's 4 matrices of d_model*d_k*n_heads). For LLaMA-7B with 4K context, FFN and attention are roughly comparable. For very long contexts (32K+), attention dominates. The real bottleneck at inference is memory bandwidth (loading weights from HBM), not raw compute.

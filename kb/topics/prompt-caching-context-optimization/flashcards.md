---
topic: "prompt-caching-context-optimization"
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

Q: What is the KV cache in Transformer inference, and what computational complexity improvement does it provide?
A: The KV cache stores precomputed Key and Value tensors from attention layers for all previously processed tokens. Without it, generating each new token requires recomputing attention over all previous tokens (O(n^2) total for a sequence). With KV cache, each new token only computes its own Q/K/V and attends to cached K/V, reducing per-token attention cost from O(n^2) to O(n).

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the fundamental requirement for a prompt caching "hit" across all major providers (Anthropic, OpenAI, Google)?
A: Exact prefix matching. The cached portion of the prompt must be byte-for-byte identical from the start of the prompt up to the cache breakpoint. A single changed character, token, or reordering in the prefix invalidates the entire cache.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Anthropic's prompt caching pricing work? What are the write and read multipliers relative to the base input token price?
A: Cache write (5-minute TTL): 1.25x base input price (25% premium). Cache write (1-hour TTL): 2.0x base input price. Cache read (hit): 0.1x base input price (90% discount). This means you break even after approximately 4 cache reads to recover the 5-minute write premium.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does OpenAI's prompt caching differ from Anthropic's in terms of developer control and pricing?
A: OpenAI's caching is fully automatic with zero code changes required and no write premium. Cached tokens get a flat 50% discount. Developers have no explicit control over what gets cached or TTL. Anthropic gives explicit control via `cache_control` markers (up to 4 breakpoints), charges a 25% write premium, but offers a deeper 90% read discount. OpenAI is simpler; Anthropic offers more optimization potential for high-volume use cases.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the minimum token threshold for prompt caching on each major provider?
A: Anthropic: 2,048 tokens (Sonnet 4.6, Haiku 3.5) or 4,096 tokens (Opus, Sonnet 4.5 and older). OpenAI: 1,024 tokens. Google Gemini: Varies by model. Prompts below these thresholds are processed normally without caching -- no error is returned, caching simply does not activate.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are building a document Q&A system where users ask ~20 questions about a 50K-token contract over 45 minutes. Which provider's caching strategy is most cost-effective, and how would you configure it?
A: Anthropic with 1-hour TTL is ideal. Configure the contract as a system message with `cache_control: {"type": "ephemeral", "ttl": "1h"}`. Write cost: 50K tokens * 2x rate (one-time). Each of the 20 reads: 50K tokens * 0.1x rate. Total savings vs. uncached: ~85-90%. The 1h TTL covers the full 45-minute session. OpenAI's auto-caching would also work but with only 50% discount vs. 90%, and the cache might expire mid-session.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the "lost in the middle" effect, and how should it influence prompt structure?
A: LLMs demonstrate stronger recall for information at the beginning and end of the context window, with weaker recall for content in the middle. To exploit this: place critical instructions in the system prompt (beginning), put the user query at the end, and relegate reference/supporting material to the middle. This is also cache-friendly since system prompts at the start form the cacheable prefix.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when setting up Anthropic prompt caching that causes cache misses on every request?
A: Placing the `cache_control` breakpoint on a content block that changes every request (e.g., one containing timestamps, request IDs, or per-user context). Since caching requires exact prefix match, any change before or at the breakpoint invalidates the cache. The fix: always place `cache_control` on the last block that stays identical across requests, and put variable content after all cached blocks.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does the memory cost of the KV cache scale, and what is a practical example of its size?
A: KV cache memory = 2 * num_layers * num_heads * head_dim * sequence_length * bytes_per_param. It grows linearly with sequence length. Practical example: Llama 3.1-70B at 128K context consumes approximately 40GB of GPU HBM just for the KV cache of a single sequence. This is why KV cache management (PagedAttention, offloading, compression) is critical for serving long-context models.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is PagedAttention (used in vLLM), and what problem does it solve?
A: PagedAttention treats GPU memory for KV cache like virtual memory pages in an OS. Instead of pre-allocating a contiguous block for each sequence's full potential KV cache (wasteful when sequences vary in length), it allocates fixed-size blocks ("pages") on demand and can reuse freed pages. This dramatically reduces memory fragmentation and increases GPU utilization, enabling higher throughput for serving multiple concurrent requests.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you use RAG (retrieve relevant chunks) versus stuffing the full document into the context window?
A: Use RAG when: documents are too large for the context window, only portions are relevant to each query, you need source citations, or cost is a concern. Use full context when: the model needs holistic understanding (summarization, translation), the document is small enough to fit easily, or the task requires cross-referencing distant sections. Key insight: 5 highly relevant chunks outperform 50 marginally relevant chunks even when both fit in context.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Sliding Window Attention (SWA), and how does it relate to context window optimization?
A: SWA limits each token to attending only to its nearby neighbors within a fixed window size w, instead of all tokens. This reduces attention complexity from O(n^2) to O(w*n), enabling efficient processing of very long sequences. Models like Mistral use SWA in alternating layers. For context optimization, SWA means the model inherently has limited "direct" attention range, so placing critical information within the attention window of relevant tokens matters. Longformer extends SWA with selective global attention tokens for long-range dependencies.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You have an agentic workflow where each step takes 3-8 minutes and shares 5K tokens of tool definitions + system prompt. The agent runs 15 steps. How should you configure caching?
A: Use Anthropic's 1-hour TTL (`cache_control: {"type": "ephemeral", "ttl": "1h"}`) on the tool definitions and system prompt. The 5-minute default TTL would expire between steps. With 1h TTL: write cost = 5K * 2x = 10K token-equivalents (once). Read cost = 5K * 0.1x * 14 remaining steps = 7K token-equivalents. Without caching: 5K * 15 = 75K token-equivalents. Savings: ~77%.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the key differences between Google Gemini's implicit and explicit context caching?
A: Implicit caching (Gemini 2.5+): automatic, no code changes, no storage costs, discount applied when the system detects reusable prefixes but no guaranteed savings. Explicit caching: developer creates a named cache object with a custom TTL, pays storage costs ($1/M tokens/hour), but gets guaranteed 90% discount on cached reads. Use implicit for standard API usage; use explicit for large, frequently-reused contexts (video analysis, large document sets) where the guaranteed discount justifies storage costs.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the map-reduce pattern for LLM document processing, and when is it appropriate?
A: Split a large document into chunks that fit in context. Process each chunk independently with the same prompt (map step). Combine the chunk results and synthesize a final answer (reduce step). Appropriate when: document exceeds context window, processing the full document is too expensive, or partial results can be meaningfully combined (e.g., extracting entities, summarizing sections). Not appropriate when: the task requires understanding relationships across distant parts of the document simultaneously.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do you calculate the breakeven point for Anthropic's prompt caching (number of reads needed to justify the write cost)?
A: Breakeven reads = write_premium / (base_price - read_price). For 5-minute TTL: write premium = 0.25x per token. Savings per read = 1x - 0.1x = 0.9x per token. Breakeven = 0.25 / 0.9 = ~0.28, meaning even a single cache read is profitable. For 1-hour TTL: premium = 1.0x, breakeven = 1.0 / 0.9 = ~1.11, so you need at least 2 reads. The real constraint is whether reads happen within the TTL window.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the gap between advertised and effective context window sizes, and how should this affect your architecture?
A: Research shows most models degrade significantly before reaching their advertised context limit. A model claiming 200K tokens may become unreliable around 130K, with sudden performance drops rather than gradual degradation. Some models fail with as few as 100 tokens of relevant context buried in noise. Architectural implication: never assume you can use the full advertised window effectively. Design for 60-70% of the stated limit, use RAG to prioritize relevant content, and test with your actual workload to find the effective ceiling.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are processing 1,000 customer support tickets through the same extraction pipeline using Claude Sonnet 4.5. Each request has a 4K-token instruction prefix and a 500-token ticket. How should you structure this for maximum cost efficiency?
A: Structure the 4K-token instruction as a system message with `cache_control: {"type": "ephemeral"}` and place each ticket as the user message. First request: cache write = 4K * $3.75/M = $0.015. Remaining 999 requests: cache read = 4K * $0.30/M * 999 = $1.20. Uncached tickets: 500 * $3/M * 1000 = $1.50. Total: ~$2.72. Without caching: 4,500 * $3/M * 1000 = $13.50. Savings: ~80%. Key: ensure the instruction prefix is identical across all requests -- no timestamps, no per-ticket metadata in the cached portion.

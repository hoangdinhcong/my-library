---
topic: "llm-fine-tuning-model-customization"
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

Q: What is the key mental model for distinguishing prompting, RAG, and fine-tuning?
A: Prompting changes what the model sees right now. RAG changes what facts it can access at inference time. Fine-tuning changes how the model behaves every time by modifying its weights. Each operates at a different level of permanence and cost.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does LoRA reduce the number of trainable parameters? Explain the math.
A: LoRA decomposes the weight update delta-W (d x d) into two smaller matrices: B (d x r) and A (r x d), where r << d. The update is W' = W + (alpha/r) * B @ A. For a 4096x4096 matrix with rank 16, this reduces parameters from 16.7M to 131K (0.8% of full), cutting trainable parameters by 100-10,000x.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does QLoRA differ from standard LoRA, and what is the trade-off?
A: QLoRA loads the base model in 4-bit NF4 quantization (dequantizing on-the-fly during forward pass) while training LoRA adapters in bf16/fp16. It also uses paged optimizers to handle VRAM spikes. Trade-off: saves ~33% GPU memory vs LoRA but training is ~39% slower due to quantization/dequantization overhead.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is catastrophic forgetting in the context of LLM fine-tuning, and how do you prevent it?
A: Catastrophic forgetting occurs when fine-tuning causes the model to lose previously learned capabilities (e.g., medical fine-tuning degrades coding ability). Prevention: use low learning rates (1e-5 to 5e-5 for full FT), parameter-efficient methods like LoRA that freeze most weights, mix domain data with general-purpose data, and use early stopping based on validation loss on general benchmarks.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How does DPO differ from RLHF, and why has it become the standard for alignment in 2025-2026?
A: RLHF requires training a separate reward model then using PPO (RL) to optimize against it -- 3 models in memory, unstable training, reward hacking risk. DPO eliminates the reward model by reframing preference learning as a classification problem: directly optimize the LLM to prefer chosen over rejected outputs using a binary loss. DPO is simpler, more stable, and achieves comparable quality with just preference pairs.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is GRPO and why is it significant for reasoning models?
A: GRPO (Group Relative Policy Optimization), pioneered by DeepSeek-R1, eliminates both the reward model AND the critic model. It samples multiple responses per prompt, ranks them within the group, and uses relative advantages for policy updates. Significance: it enables emergent reasoning capabilities (self-reflection, verification, dynamic strategy adaptation) without explicit reasoning training data -- pure RL with verifiable rewards.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the recommended starting LoRA hyperparameters for fine-tuning?
A: Rank (r): 16 (increase to 32-64 for complex tasks). Alpha: 2x rank (e.g., 32). Learning rate: 1e-4 to 3e-4. Dropout: 0.05-0.1. Target modules: q_proj, k_proj, v_proj, o_proj (attention layers), optionally add gate_proj, up_proj, down_proj (MLP) for ~5-10% quality boost. Epochs: 1-3.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: Your team is building a customer support chatbot. The bot needs to answer questions about your product docs (updated weekly) AND maintain a specific brand voice. What customization approach do you recommend?
A: Hybrid approach: Use RAG for product documentation (handles weekly updates without retraining) + fine-tune the base model with LoRA on examples of your desired brand voice and response style. RAG provides dynamic knowledge, fine-tuning provides consistent behavior. Do NOT fine-tune the product knowledge -- it will go stale.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when teams decide to fine-tune an LLM?
A: The most common mistake is fine-tuning when better prompting or RAG would suffice. Many teams jump to fine-tuning before exhausting cheaper options. Other common mistakes: poor data quality (the #1 cause of failed projects), training too many epochs (>5 almost always overfits), choosing the wrong base model, and not establishing proper evaluation before training.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: How much training data do you need for different fine-tuning tasks?
A: Style/tone adaptation: 50-100 minimum, 500-1,000 sweet spot. Domain Q&A: 200-500 minimum, 1,000-5,000 sweet spot. Classification: 100-200 minimum, 500-2,000 sweet spot. Code generation: 500-1,000 minimum, 5,000-10,000 sweet spot. Complex reasoning: 1,000+ minimum, 5,000-10,000 sweet spot. Quality always beats quantity -- 1,000 excellent examples > 10,000 mediocre ones.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare Unsloth, Axolotl, and LLaMA Factory -- when would you choose each?
A: Unsloth: best for single-GPU training, 2-5x faster with 80% less VRAM via custom CUDA kernels. Choose for resource-constrained environments. Axolotl: best for research and multi-GPU, supports FSDP/DeepSpeed/GRPO/QAT. Choose for advanced experiments and scale. LLaMA Factory: best for beginners with web UI (LlamaBoard), supports 100+ models. Choose for quick experiments without deep ML expertise.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the VRAM requirement difference between full fine-tuning and QLoRA for a 7B model?
A: Full fine-tuning 7B fp16: ~14GB model weights + ~28GB optimizer states (Adam stores 2x weights) = ~42GB minimum. Needs 1-2x A100 80GB. QLoRA 7B: ~4GB model (4-bit) + ~1GB LoRA adapters + ~2GB optimizer = ~7GB. Fits on a single RTX 4090 (24GB) or even RTX 4070 Ti (16GB).

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are TIES-Merging, DARE, and SLERP in the context of LLM deployment?
A: These are model merging techniques to combine multiple fine-tuned models. SLERP: spherical interpolation between two models on the weight hypersphere -- best for combining similar models. TIES-Merging: trims small deltas, resolves sign conflicts, merges -- works with 3+ models. DARE: randomly drops parameters during merge and rescales -- produces good results with high sparsity (90%+ dropped). Use case: merge a code-tuned and reasoning-tuned model.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Compare GPTQ, AWQ, and GGUF quantization methods for deploying fine-tuned models.
A: GPTQ: 4-bit, uses Hessian-based optimization per layer to minimize output error. Good for GPU serving. AWQ: 4-bit, prioritizes important weights based on activation influence. Best quality-to-speed ratio with Marlin kernels (10.9x speedup). Best for GPU production serving via vLLM. GGUF: variable 2-8 bit, format for llama.cpp/Ollama. Best for CPU and local/edge deployment. Q4_K_M is the sweet spot for quality vs size.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: You fine-tuned a model and training loss is decreasing, but validation loss started increasing after epoch 2. What is happening and what should you do?
A: The model is overfitting -- memorizing training examples instead of generalizing. Actions: 1) Stop training and use the epoch 2 checkpoint. 2) For future runs: increase LoRA dropout (0.05-0.1), reduce rank, reduce learning rate, add more diverse training data, or reduce epochs to 2. Also check for data quality issues -- near-duplicate examples exacerbate overfitting.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the modern post-training stack for LLMs in 2025-2026?
A: A modular pipeline: Base Model -> SFT (instruction following on demonstration data) -> Preference Optimization (DPO/SimPO/KTO for behavioral alignment) -> RL with Verifiable Rewards (GRPO/DAPO for reasoning capabilities) -> Model Merging/Quantization (deployment optimization). The key shift in 2025 was from human preference labels to verifiable rewards for reasoning tasks.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: When does fine-tuning a smaller model to replace a larger API model make financial sense?
A: When you have high inference volume (100K+ calls/month), tight latency requirements (fine-tuned 8B at 50ms vs GPT-4o at 2-5s), or significant prompt token costs. Example: GPT-4o at 100K calls/mo with 1,500 avg tokens = ~$750/mo. Fine-tuned Llama-8B on vLLM = ~$200/mo server + $50 one-time training. Break-even in month 1. Also valuable when you need data privacy (no data leaving your infrastructure).

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the risks of using synthetic data for fine-tuning, and how do you mitigate them?
A: Risks: model collapse (recursive generation degrades diversity), style homogenization (synthetic data inherits biases of the teacher model), factual errors propagated from the generator, reduced output diversity. Mitigation: validate a random sample manually, maintain diversity in generation prompts, mix synthetic with human-written data, deduplicate aggressively, use multiple teacher models, and measure diversity metrics alongside quality.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the difference between SFT, preference optimization, and RL with verifiable rewards?
A: SFT (Supervised Fine-Tuning): teaches instruction following via input-output pairs -- "do it like this." Preference Optimization (DPO/ORPO): teaches alignment via chosen/rejected pairs -- "this response is better than that one." RL with Verifiable Rewards (GRPO/DAPO): teaches reasoning via verifiable outcomes -- "the answer is correct or not." Each addresses a different capability layer: compliance, alignment, and reasoning.

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Gotcha: A team fine-tuned their LLM on 50 examples and reports "amazing results" on their test set. What's likely wrong?
A: With only 50 examples, the model has almost certainly memorized the training data rather than learning generalizable patterns. If the test set is similar to training data (or worse, overlapping), the results are misleading. Issues: 1) Test set likely leaks training data or is from the same narrow distribution. 2) 50 examples is below the minimum for most tasks. 3) They need a truly held-out test set from a different time period or source, and should test on edge cases the model hasn't seen.

### Card 21
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is Multi-LoRA serving in vLLM, and when would you use it?
A: Multi-LoRA serving allows you to load one base model and serve dozens of different LoRA adapters simultaneously, switching per-request. vLLM v0.17+ supports this natively. Use it when you have multiple fine-tuned variants (e.g., per-customer models, different domain adapters) sharing the same base model -- avoids loading separate full models for each, dramatically reducing GPU memory. On H200, it reaches 26 OTPS for 20B models.

### Card 22
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What are the key innovations in Unsloth's 2026 update for MoE model training?
A: Unsloth's Feb 2026 update introduced: 1) 12x faster MoE training with >35% less VRAM via new Triton and math kernels, 2) GRPO support for training reasoning models, 3) Embedding/BERT model support (1.8-3.3x faster, 20% less VRAM), 4) Ultra-long context RL with ~7x longer context and no accuracy degradation. MoE models (like Mixtral, DeepSeek) were previously expensive to fine-tune; Unsloth makes single-GPU MoE fine-tuning practical.

### Card 23
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Scenario: You need to deploy 15 customer-specific fine-tuned models in production. Each was trained with LoRA on the same Llama-3.1-8B base. How do you architect the serving layer?
A: Use vLLM with Multi-LoRA serving. Load the base Llama-3.1-8B model once, then serve all 15 LoRA adapters from the same process, routing per-request based on customer ID. This uses roughly the memory of one model + small adapter overhead (~50-100MB per adapter), instead of 15 separate 8B model instances. Quantize the base model with AWQ for additional memory savings. Use the --performance-mode flag to tune for your latency/throughput needs.

### Card 24
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: What is the hybrid RAG + fine-tuning pattern, and why is it the dominant production architecture in 2025-2026?
A: Use RAG for dynamic/frequently-updated factual knowledge (product docs, policies, news) and fine-tuning for consistent behavior, style, domain reasoning, and output format. This separation works because: RAG handles knowledge that changes (no retraining needed), while fine-tuning handles patterns that are stable (brand voice, domain expertise, classification logic). Trying to fine-tune facts = stale model. Trying to prompt-engineer complex behavior = unreliable. The hybrid gets the best of both.

### Card 25
- ease: 2.5
- interval: 1
- next_review: "2026-03-21"
- repetitions: 0
- last_quality: null

Q: Gotcha: What happens if you set LoRA alpha too high relative to rank, and how should you set it?
A: If alpha is too high relative to rank, the LoRA update magnitude (scaled by alpha/r) becomes too large, causing training instability -- the adapted weights deviate too far from the pre-trained base, similar to using an excessively high learning rate. Best practice: set alpha = 2 * rank (e.g., rank=16, alpha=32). Some practitioners use alpha = rank for more conservative updates. If training is unstable, reduce alpha before reducing learning rate.

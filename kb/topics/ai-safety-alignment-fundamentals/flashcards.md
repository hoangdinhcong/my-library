---
topic: "ai-safety-alignment-fundamentals"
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

Q: What are the three stages of RLHF and what does each produce?
A: 1) **Supervised Fine-Tuning (SFT)** — trains on curated (prompt, ideal-response) pairs to establish instruction-following. 2) **Reward Model Training** — learns to predict human preferences from pairwise comparisons, outputting a scalar score. 3) **PPO Optimization** — maximizes reward model scores with a KL divergence penalty to stay close to the SFT baseline, producing the final aligned model.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does DPO differ from RLHF, and what is its key mathematical insight?
A: DPO eliminates the separate reward model and RL training loop entirely. Its key insight is that the RLHF objective can be reparameterized so the policy itself serves as an implicit reward model. It optimizes a binary cross-entropy loss directly on preference pairs (chosen vs. rejected), requiring only 2 models in memory instead of 4, making it more stable and simpler to implement.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When should you choose PPO/RLHF over DPO for alignment?
A: Choose PPO/RLHF when: 1) Your preference dataset is sparse or incomplete and you need online exploration to discover failure modes not in existing data. 2) You have reliable automated reward signals. 3) You are operating at frontier scale where the engineering investment yields measurable improvements. PPO's online nature lets it correct failure modes that offline DPO would miss.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Constitutional AI and how does it differ from standard RLHF?
A: Constitutional AI (Anthropic) defines a set of written principles (a "constitution") that the model uses to self-evaluate. The process: 1) Generate potentially harmful responses. 2) Model critiques its own output against constitutional principles. 3) Model revises the response. 4) Use revised responses as preference data for RLAIF training. Unlike RLHF, it reduces reliance on human annotators and produces auditable alignment — you can read the constitution.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is RLAIF and what are its two strategies?
A: RLAIF (Reinforcement Learning from AI Feedback) replaces human annotators with an AI model for preference labels. Two strategies: 1) **Distilled RLAIF** — AI preferences train a reward model, which trains the policy (same RLHF pipeline with AI labels). 2) **Direct RLAIF** — AI directly scores responses as reward signals for policy training. It achieves comparable quality to RLHF at much lower cost.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four layers of a production LLM safety architecture?
A: 1) **Input guardrails** — prompt injection detection, PII scrubbing, topic classification, rate limiting (before the model). 2) **Model-level alignment** — RLHF/DPO training + system prompt safety instructions. 3) **Output guardrails** — toxicity detection, hallucination checks, schema validation, PII detection (after the model). 4) **Monitoring** — log all inputs/outputs, anomaly detection, safety dashboards, human review queue.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the fundamental tension in AI alignment, and how do you manage it in practice?
A: The safety vs. helpfulness trade-off: making a model safer (more refusals) often makes it less helpful (false refusals on benign queries). Manage it by: 1) Defining clear, use-case-specific safety policies rather than one-size-fits-all. 2) Implementing tiered safety levels (strict for medical/legal, relaxed for creative writing). 3) Monitoring both safety violations AND false refusal rates continuously.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five main vulnerability categories that LLM red-teaming should cover?
A: 1) **Responsible AI** — bias, discrimination, toxic outputs. 2) **Illegal content** — violence, weapons, exploitation. 3) **Data privacy** — PII leakage, training data extraction, credential exposure. 4) **Unauthorized access** — SQL injection via prompts, malicious code execution. 5) **Brand safety** — misinformation, competitive harm, reputation damage.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your team is deploying a customer-facing chatbot. You have limited GPU budget and no RL expertise. Which alignment method should you use for fine-tuning, and why?
A: **DPO** (or ORPO if extremely memory-constrained). DPO requires only 2 models in memory (vs. 4 for PPO), has stable training without RL hyperparameter tuning, and needs no RL engineering expertise. As one practitioner put it: "DPO is often the difference between alignment fine-tuning being feasible or not" for resource-limited teams.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is "reward hacking" in RLHF, and how is it prevented?
A: Reward hacking occurs when the model learns to exploit weaknesses in the reward model to get high scores without genuinely improving output quality (e.g., generating verbose but empty responses). It is prevented by the KL divergence penalty, which constrains the aligned policy to stay close to the SFT baseline model, preventing the policy from drifting too far in pursuit of reward.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when implementing LLM safety — relying on a single layer of defense?
A: Relying solely on model-level alignment (RLHF/DPO) without deployment-time guardrails. Prompt injection attacks have an 86.1% success rate against unprotected systems. A layered defense (input guardrails + aligned model + output guardrails + monitoring) reduces successful prompt injection by ~82% and toxic content by ~75%. Safety must be defense-in-depth, not a single checkpoint.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How do ORPO and KTO differ from standard DPO, and when would you choose each?
A: **ORPO** eliminates the reference model entirely (only 1 model in memory vs. DPO's 2) using odds ratio optimization — choose it when GPU memory is severely constrained. **KTO** works with binary feedback (good/bad) instead of preference pairs (A > B) using Kahneman-Tversky loss — choose it when you only have thumbs-up/down data rather than pairwise comparisons.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is mechanistic interpretability, and what are its practical applications for engineers?
A: Mechanistic interpretability reverse-engineers the computational algorithms inside neural networks. Practical applications: 1) **Debugging** — identify which internal features/circuits cause specific failures. 2) **Safety auditing** — detect deceptive behaviors that red-teaming might miss. 3) **Feature attribution** — understand why a model produces a particular output. Named MIT Technology Review's "breakthrough technology for 2026."

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You are building an AI agent with tool access (web search, code execution, database queries). What safety measures should you implement?
A: 1) **Principle of least privilege** — only grant tools the agent actually needs. 2) **Human-in-the-loop** — require approval for destructive actions (deletes, writes, payments). 3) **Audit logging** — record all tool invocations with inputs and outputs. 4) **Sandboxing** — run code execution in isolated environments. 5) **Rate limiting** — cap tool calls per session to prevent runaway loops.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the two main approaches to red-teaming LLMs, and how do they complement each other?
A: **Manual red-teaming** — domain experts craft adversarial prompts targeting specific vulnerabilities. Excels at uncovering nuanced, subtle edge cases that require creative thinking and context. **Automated red-teaming** — tools (PyRIT, DeepTeam, promptfoo) generate adversarial prompts at scale with automated scoring. Provides broad, repeatable coverage. They complement each other: automation catches common patterns at scale, humans find novel creative attacks.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Why does multi-language input represent a safety vulnerability for LLMs, and what should you do about it?
A: Safety training is typically strongest in English and weaker in other languages, because training data and preference annotations are English-dominated. Attackers can bypass safety guardrails by switching to low-resource languages. Mitigation: 1) Include multilingual adversarial prompts in red-teaming. 2) Add language detection to input guardrails. 3) Test safety behavior across all languages your product supports.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your company needs to comply with the EU AI Act for a high-risk AI system. Which alignment approach offers the best auditability, and why?
A: **Constitutional AI** offers the best auditability because the alignment principles are explicitly written and readable by auditors. Unlike RLHF (where alignment is encoded in an opaque reward model) or DPO (where preferences are implicit in training data), Constitutional AI produces a documented "constitution" that can be reviewed, version-controlled, and presented to regulators as evidence of safety methodology.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the difference between model-level and system-level safety vulnerabilities in LLM applications?
A: **Model-level vulnerabilities** stem from training: bias in training data, tendency to hallucinate, PII memorized during pre-training, weak safety alignment. These require retraining or fine-tuning to fix. **System-level vulnerabilities** arise from deployment: unprotected APIs, weak prompt design, poor access controls, missing output filters, lack of monitoring. These are fixed through engineering guardrails and architecture decisions — and are within every engineer's control.

---
topic: "synthetic-data-generation-llm-training"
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

Q: What is Self-Instruct and how does it work?
A: Self-Instruct is a bootstrapping method where an LLM generates its own instruction-input-output triples from a small seed set (~175 seeds). The loop: generate candidates, filter for quality and diversity, add to the pool, repeat. Originally used to generate 52K instructions for GPT-3.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Evol-Instruct differ from Self-Instruct?
A: Self-Instruct generates new instructions from seeds. Evol-Instruct takes existing instructions and mutates them through complexity evolution: **in-depth** (add constraints, deepen reasoning), **in-breadth** (generate diverse variations), and **elimination** (remove low-quality results). Evol-Instruct focuses on increasing complexity rather than just quantity.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is knowledge distillation in the context of synthetic data, and what is a key finding from the Phi-4 project?
A: Knowledge distillation uses a stronger "teacher" model to generate training data (especially reasoning traces) for a smaller "student" model. Key Phi-4 finding: with careful data curation across 50 dataset types, the 14B student model surpassed its teacher (GPT-4o) on STEM benchmarks like MATH (80.4%) and GPQA (56.1%).

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the Magpie method for synthetic data generation?
A: Magpie (ICLR 2025) prompts aligned LLMs with just their pre-query system template (no actual user prompt) and lets the model generate both the user query and the response. It works because aligned models have internalized diverse task distributions during RLHF. It is zero-shot -- no seed data or prompt engineering required.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is "instruction reversal" and when is it used?
A: Instruction reversal takes existing outputs (code snippets, solutions) and generates the corresponding instructions. It then verifies quality by regenerating the output from the generated instruction and checking fidelity between original and regenerated output. Primarily used for code datasets where high-quality outputs already exist.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the five stages of a typical synthetic data generation pipeline?
A: 1. **Seed Curation** -- select high-quality source material, filter for complexity and educational value. 2. **Generation** -- use prompt templates + persona sampling with teacher LLM. 3. **Quality Control** -- LLM-as-Judge scoring, execution tests, deduplication. 4. **Evolution** -- Evol-Instruct to increase complexity and diversity. 5. **Balancing** -- enforce difficulty distribution and domain coverage.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is model collapse and how do you mitigate it?
A: Model collapse occurs when models trained iteratively on synthetic outputs lose tail distribution diversity -- outputs converge to repetitive, average-quality text. Each generation narrows the distribution further. Mitigations: (1) mix synthetic with organic data (Phi-4 used 60/40 organic/synthetic), (2) use diverse teacher models, (3) explicitly measure and enforce diversity metrics.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to create an evaluation benchmark for a custom task. What are the risks of using the same model family to generate eval data and evaluate results?
A: LLM-as-judge evaluators show systematic bias favoring outputs from architecturally similar models, creating circular validation. The eval model may rate responses from a sibling model higher regardless of actual quality. Mitigation: use a different model family for eval generation than the one being evaluated, and include objective/execution-based metrics where possible.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the key quality filtering criteria when using LLM-as-Judge for synthetic data?
A: Score on multiple criteria: **Accuracy** (factual correctness), **Completeness** (covers the topic adequately), **Clarity** (understandable, well-structured), **Reasoning depth** (shows thinking, not just surface answers), **Relevance** (on-topic for the target task). Common threshold: average score >= 0.7 (or 4/5). Always complement with execution-based verification for code/math.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What was Cosmopedia's key insight about why synthetic data improves pre-training?
A: Cosmopedia (25B tokens of synthetic textbooks) found that simple summarization-based rephrasing of web content nearly matched the performance of more expensive generator-driven approaches. The primary mechanism of benefit is **increasing per-token information density** -- synthetic text is more focused and educational than raw web crawl, not necessarily more sophisticated.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Persona Hub and what problem does it solve?
A: Persona Hub is a collection of 1 billion diverse personas automatically curated from web data (e.g., "marine biologist writing for graduate students"). It solves the **homogeneity problem** in synthetic data -- LLM outputs naturally cluster around average style/content. By conditioning generation on diverse personas, outputs vary in domain, complexity, style, and perspective.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: A common mistake: you generate 100K synthetic instruction-response pairs and fine-tune directly. What are you likely missing?
A: Several critical steps: (1) **Deduplication** -- synthetic data naturally clusters, so you may have many near-duplicates inflating apparent volume without adding signal. (2) **Diversity balancing** -- without explicit enforcement, topic/difficulty distribution will be skewed. (3) **Quality filtering** -- not all generated pairs are high quality; LLM-as-Judge or execution-based verification is needed. (4) **Mixing with organic data** -- pure synthetic training risks model collapse.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What legal/ToS considerations apply to synthetic data generated via distillation from proprietary models?
A: (1) OpenAI, Anthropic, and Google have varying restrictions on using outputs to train competing models -- check current ToS. (2) EU AI Act may regulate synthetic data depending on application domain (healthcare, finance). (3) Best practice: document synthetic data usage in model cards for transparency. (4) Track seed source provenance to avoid laundering copyrighted content through synthetic generation. NVIDIA published guidelines for license-compliant distillation.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: When would you choose synthetic data over human annotation? When would you NOT?
A: **Choose synthetic when**: data scarcity in target domain, need 10-100x cost reduction, need to control difficulty/diversity distribution, need contamination-free eval sets, need fast iteration (hours vs. weeks). **Avoid synthetic when**: domain requires high factual precision (medical, legal) and errors are costly, when the teacher model lacks domain expertise, when you need genuine human judgment/preference data, when ToS prohibits distillation.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does LiveBench address the benchmark contamination problem?
A: LiveBench uses three strategies: (1) **Frequently updated** questions from recent information sources (post-training-cutoff), (2) **Objective ground truth** scoring (not LLM-as-judge), eliminating model bias, (3) **Challenging tasks** spanning math, coding, reasoning, language, instruction following, and data analysis. The continuous refresh means test data is unlikely to appear in training corpora.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You want to generate synthetic preference pairs for DPO training. Describe the approach.
A: (1) Generate multiple responses per prompt from the model (typically 4-8 completions with temperature > 0). (2) Score each response using LLM-as-Judge, reward model, or execution-based verification. (3) Create (chosen, rejected) pairs by pairing high-scored with low-scored responses to the same prompt. (4) Filter pairs where the quality gap is too small (not informative) or too large (trivial). (5) Balance across difficulty levels and topics.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the four categories of synthetic data based on training purpose?
A: (1) **Pre-training data** -- synthetic textbooks, articles, code to increase information density (Cosmopedia). (2) **Instruction tuning / SFT data** -- instruction-response pairs via Self-Instruct, Evol-Instruct, distillation. (3) **Alignment data** -- preference pairs (chosen/rejected) for RLHF or DPO. (4) **Evaluation data** -- synthetic benchmarks and test sets designed to avoid contamination.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your synthetic data pipeline produces high-quality individual examples, but the fine-tuned model performs worse than expected. What distribution-level issues should you investigate?
A: (1) **Difficulty imbalance** -- too many easy examples, model doesn't learn hard cases. (2) **Topic skew** -- overrepresentation of some domains, underrepresentation of others. (3) **Style homogeneity** -- all examples written in same voice/format, model becomes inflexible. (4) **Instruction type bias** -- e.g., too many definition questions, not enough multi-step reasoning. (5) **Near-duplicate clusters** -- inflated volume without actual signal diversity. Check distributions explicitly before training.

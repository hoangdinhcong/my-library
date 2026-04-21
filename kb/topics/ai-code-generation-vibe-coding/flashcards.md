---
topic: "ai-code-generation-vibe-coding"
domain: "trending-tech"
created: "2026-03-24"
total_cards: 20
---

### Card 1
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is "vibe coding" and who coined the term?
A: Coined by Andrej Karpathy (Feb 4, 2025). "A new kind of coding where you fully give in to the vibes, embrace exponentials, and forget that the code even exists." You describe intent in natural language, accept AI output without deep review, and iterate on results. One year later (Feb 2026), Karpathy declared it "passe" and replaced it with "agentic engineering."

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is "agentic engineering" and how does it differ from vibe coding?
A: Karpathy's evolution of vibe coding (Feb 2026). "Agentic" because you're not writing code directly 99% of the time -- you're orchestrating agents who do. "Engineering" to emphasize there is art, science, and expertise to it. Key difference: vibe coding = accept everything, no review; agentic engineering = structured oversight, professional discipline, more scrutiny.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What did the METR study (2025) find about AI coding tool productivity for experienced developers?
A: Experienced open-source developers were **19% slower** with AI tools, despite believing they were 20% faster. Key stats: 16 developers, 246 issues, Feb-June 2025, using Cursor Pro with Claude 3.5/3.7 Sonnet. Acceptance rate was less than 44%. The perception-reality gap is the most striking finding -- developers' subjective experience of AI-assisted "flow" was misleading.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the 6 levels of the AI coding autonomy spectrum?
A: L0: Manual (no AI). L1: Autocomplete (Copilot inline). L2: Chat-assisted (Copilot Chat). L3: Copilot agent (Cursor Composer, Claude Code). L4: Autonomous agent (Devin, Codex CLI background). L5: Multi-agent teams (orchestrated specialist agents). The appropriate level depends on stakes, familiarity, complexity, and maintenance horizon.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What percentage of AI-generated code contains security flaws, and does model scaling fix this?
A: 45% of AI-generated code contains security flaws (Veracode research). Specific rates: 2.74x more XSS vulnerabilities, 1.91x more insecure object references, 86% fail cross-site scripting defense. **Critically: newer and larger models do NOT generate significantly more secure code.** Security wasn't solved by scaling -- it requires explicit threat modeling and defensive prompting.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Compare CLI agent (Claude Code), IDE fork (Cursor), and autonomous agent (Devin) architectures. When would you choose each?
A: **Claude Code (CLI)**: Maximum flexibility, works with any editor, best reasoning, MCP integration. Choose for: hard multi-file problems, architectural reasoning, complex agentic workflows. **Cursor (IDE)**: Visual diffing, embedded experience, background agents. Choose for: day-to-day development, visual exploration, large community. **Devin (Autonomous)**: Sandboxed cloud, async. Choose for: well-specified bounded tasks you don't need to supervise. Trade-off spectrum: flexibility vs ease-of-use vs autonomy.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is spec-driven development and why is it the most effective prompting pattern for AI coding?
A: Write a detailed specification BEFORE asking AI to code: requirements, constraints, interfaces, test cases. Why it's most effective: eliminates ambiguity (AI stops guessing), provides clear success criteria (reviewable output), constrains the solution space (less over-engineering), and produces code that matches project needs rather than generic patterns. It's prompt engineering at the task level rather than the line level.

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: Explain the agentic coding loop. What makes it different from autocomplete?
A: The loop: Understand (read files, analyze structure) -> Plan (break into subtasks) -> Execute (write code, modify files) -> Validate (run tests, check builds) -> Fix (diagnose failures) -> Loop until passing. Key difference from autocomplete: the agent has **agency** -- it decides what to read, what to modify, and how to recover from errors. The quality of the outer loop (planning, error recovery) is often more important than single code generation quality.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the METR paradox and what does it imply about how you should use AI coding tools?
A: The paradox: AI tools make experienced developers slower on familiar code, but developers believe they're faster. Implication: AI is most valuable in **unfamiliar territory** (new frameworks, unknown codebases) and least valuable (potentially harmful) for expert work on familiar code. The equilibrium: use AI for exploration, scaffolding, and boilerplate; write critical familiar-domain logic yourself. Don't trust your subjective feeling of productivity.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is the "review tax" in AI-assisted development? How should you manage it?
A: Every line of AI-generated code requires review, and this review cost often exceeds the generation time savings. Management: (1) Read every line, don't skim. (2) Run tests yourself, don't trust agent claims. (3) Check the diff, not the final file. (4) Question unnecessary changes. (5) Use incremental generation (small prompt -> small output -> review) to keep review scope manageable. The smaller each generation, the lower the review burden.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You're building a payment processing feature. Your readiness assessment shows high stakes, long maintenance horizon, and security-critical code. What autonomy level and prompting strategy should you use?
A: Level 0-1 (Manual or minimal assist). Use AI only for boilerplate and documentation. Write all payment logic, input validation, and auth checks manually. If using AI at all, use threat-model-first prompting: define attack vectors, require parameterized queries, constant-time comparisons, output encoding. The 45% security flaw rate is unacceptable for payment code. Review every line even if AI only does scaffolding.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What are the top 3 product opportunities in the AI coding tools market that are NOT yet crowded?
A: (1) **Vertical code generation**: Domain-specific tools for healthcare, finance, legal compliance -- generic models struggle with domain constraints. (2) **AI coding infrastructure**: Token routers, model evaluation for code, codebase indexing-as-a-service. (3) **Compliance/governance layer**: Ensuring AI code meets org standards, tracking AI vs human code, audit trails. Also strong: migration tools (framework upgrades), formal verification + AI (vericoding). The general code completion category is overcrowded.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is a common mistake when asking AI to write both code and tests simultaneously?
A: **Test-gaming**: The model writes tests that pass by construction rather than testing meaningful behavior. It tailors the tests to match the implementation rather than specifying independent requirements. Mitigation: write tests FIRST (test-first prompting), then have the AI implement code to make them pass. Alternatively, have one AI generate code and a different prompt/session generate tests, then cross-validate.

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does CLAUDE.md / rules files work as a prompting technique, and why is it underrated?
A: CLAUDE.md files provide persistent project-level context: conventions, tech stack, patterns, domain rules. They're read hierarchically (home -> project root -> directory). Why it's underrated: it's **prompt engineering at the project level** rather than per-request. Every interaction benefits from accumulated context. It compounds over time. Instead of repeating "use pytest, follow this naming convention, handle errors this way" in every prompt, you encode it once and the AI follows it automatically.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: How does Code RAG (retrieval-augmented generation) work, and how do Cursor and Claude Code implement it differently?
A: Code RAG: (1) Index the codebase (AST parsing, embeddings, symbol tables). (2) Retrieve relevant context for a given prompt. (3) Augment the prompt with retrieved snippets. (4) Generate code with project-specific awareness. **Cursor**: Pre-embeds entire codebase, uses reranking model to select relevant snippets, injects them into prompt automatically. **Claude Code**: Reads files on-demand via tool use, building context dynamically during agentic loops. Trade-off: Cursor is faster for context retrieval; Claude Code is more flexible and handles novel context needs better.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is "vericoding" and why could it be revolutionary for critical systems?
A: MIT's approach (Max Tegmark) where AI generates code alongside mathematical proofs of correctness via formal verification. The AI cannot finish a task unless it can prove the code is correct. Still research-phase, but potentially revolutionary because: (1) it addresses the 45% security flaw rate at a fundamental level, (2) it could make AI-generated code MORE reliable than human code for critical paths, (3) it combines the speed of AI generation with the rigor of formal methods. Main limitation: formal verification is computationally expensive and not applicable to all code types.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: The AI coding tools market is $12.8B in 2026. What is the projected growth, and what's driving it?
A: Projected to reach $70B by 2034. Drivers: (1) 84% developer adoption rate. (2) AI writing ~41% of all code. (3) Enterprise tooling needs (governance, compliance, IP indemnity). (4) Expansion from dev tools to non-developer coding (product managers, designers). (5) Shift from completion to agentic workflows increasing per-user spend. Key segments: code editors (Cursor, Copilot), app builders (Bolt.new, Lovable, Replit), hybrid platforms, and infrastructure/governance layers.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: What is context window amnesia in AI coding sessions, and how do you mitigate it?
A: In long agentic sessions, the model loses track of decisions made earlier. Symptoms: contradicts its own plan, reintroduces bugs it previously fixed, overwrites important code, forgets constraints. Mitigations: (1) Use CLAUDE.md/rules files for persistent context that doesn't rely on conversation history. (2) Keep sessions focused -- start new sessions for new tasks. (3) Periodically restate key decisions and constraints. (4) Use task decomposition so each session handles a bounded scope. (5) Commit frequently so you can revert amnesia-induced damage.

### Card 19
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: A colleague says "AI coding tools make everyone 55% faster, the GitHub study proved it." How do you respond?
A: The GitHub 2023 study measured task completion time for specific, isolated tasks -- not real-world engineering productivity. Counter-evidence: METR 2025 study found experienced OSS devs 19% slower. Resolution: (1) AI increases throughput (more code) but impact on productivity (value/time) varies. (2) Greenfield + well-specified + familiar tech = speedup. Complex + nuanced + maintenance-heavy = marginal or negative. (3) Benchmarks test isolated tasks; real work includes context-building, architecture, review, integration. (4) Developer self-reports are unreliable (METR showed 39% perception-reality gap).

### Card 20
- ease: 2.5
- interval: 1
- next_review: "2026-03-25"
- repetitions: 0
- last_quality: null

Q: You're building an AI agent platform. What are the highest-leverage product opportunities at the intersection of AI coding and agent systems?
A: (1) **MCP-powered code agents**: Build specialized code agents with rich tool access via MCP -- database queries, deployment, monitoring all accessible to the coding agent. (2) **Agent evaluation/observability for code**: Tracing, benchmarking, quality metrics for coding agents -- how do you know if your agent is actually good? (3) **Multi-agent development orchestration**: Specialized agents (coder, tester, security reviewer) that check each other's work. (4) **Vertical code generation with domain context**: Inject domain knowledge (healthcare, finance) into the agentic coding loop for domain-specific generation.

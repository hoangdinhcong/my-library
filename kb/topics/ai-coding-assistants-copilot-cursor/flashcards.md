---
topic: "ai-coding-assistants-copilot-cursor"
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

Q: What are the three paradigms of AI coding assistants in 2026, and name one tool that exemplifies each?
A: **1. Inline completion + chat** (GitHub Copilot) -- LLM predicts tokens as you type, lives inside existing editors as a plugin. **2. AI-native editor** (Cursor, Windsurf) -- VS Code forks rebuilt around AI with deeper integration. **3. Terminal-based agentic** (Claude Code, Aider) -- no editor, AI operates in terminal with full filesystem and shell access.

### Card 2
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Cursor's architectural approach differ from GitHub Copilot's?
A: Copilot is a **plugin** that bolts AI onto existing IDEs (VS Code, JetBrains, etc.) and must work within the IDE's extension API limits. Cursor is a **VS Code fork** that rebuilds the editor around AI, giving it deeper access to the file tree, terminal, and debugger as first-class tools. This is why Cursor can offer features like Composer (multi-file diffs) and Supermaven (72% autocomplete acceptance) that Copilot cannot match.

### Card 3
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Claude Code's defining architectural advantage over other AI coding tools?
A: Its **1M-token context window** (Opus 4.6). It can ingest entire medium-sized repositories in a single prompt, enabling deep architectural reasoning across the full codebase. Combined with unconstrained agentic loops (read files, run commands, execute tests, commit changes), it excels at complex multi-file refactoring where other tools lose coherence due to context limits.

### Card 4
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Describe the 5-step agentic loop that modern AI coding assistants use. How does the depth of this loop vary between Claude Code and Copilot Agent Mode?
A: The loop: **1. Receive task** -> **2. Plan steps** -> **3. Execute** (read/edit files, run commands) -> **4. Observe output** -> **5. Iterate** until success. Claude Code runs **unconstrained** loops -- can touch dozens of files, run test suites, self-correct for minutes. Copilot Agent Mode uses the same loop but is **more conservative** in autonomy and scope, iterating within the editor's constraints.

### Card 5
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is GitHub Copilot's Coding Agent, and how does it differ from Copilot Agent Mode?
A: **Agent Mode** runs locally in your IDE (VS Code/JetBrains), executing multi-step tasks interactively. **Coding Agent** is a separate, cloud-based agent that runs in an ephemeral **GitHub Actions** VM. You assign it a GitHub issue; it creates a branch, writes code, runs tests, and opens a PR **asynchronously** -- you do not need to have your editor open. It is designed for routine, well-defined tasks.

### Card 6
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Cursor's Composer mode, and why is it significant?
A: Composer lets you select multiple files, describe coordinated changes in natural language, and generates **diffs across all selected files** with visual review. It is significant because multi-file editing is where most AI tools struggle -- Composer handles it with parallel diff generation and a unified review interface. Nothing in Copilot matches it for coordinated multi-file edits.

### Card 7
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is Aider's core differentiator in the AI coding tool market?
A: Aider is **free, open-source, and model-agnostic** (supports 75+ LLM providers). Its key differentiator is a **git-native workflow**: every AI edit is automatically committed with a descriptive message, making all AI changes reviewable via standard git tooling. It also runs linters/tests and auto-fixes detected problems. Cost is API tokens only (~$30-60/month).

### Card 8
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: You need to refactor a 50-file authentication module. Which tool would you choose and why?
A: **Claude Code**. Its 1M-token context window can ingest the entire module (and its dependencies) in a single prompt, maintaining coherence across all 50 files. Its unconstrained agentic loop can execute the refactoring, run the test suite, and iterate on failures autonomously. Cursor's Composer works for smaller multi-file edits but struggles at this scale. Copilot's agent mode is too constrained for this scope.

### Card 9
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Your enterprise team uses JetBrains IDEs and requires SOC 2 compliance for AI tools. Which tool fits best?
A: **GitHub Copilot**. It is the only major AI coding assistant with native JetBrains support (Cursor and Windsurf are VS Code forks). It has enterprise compliance guarantees, corporate licensing through GitHub/Azure, and data privacy controls required for SOC 2 environments. Copilot Business ($39/mo) includes IP indemnity and admin controls.

### Card 10
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are .cursorrules and CLAUDE.md, and why are they important for AI-assisted development?
A: Both are **project-level AI configuration files** that persist conventions across sessions. **.cursorrules** (Cursor) and **CLAUDE.md** (Claude Code) contain project structure, coding conventions, forbidden patterns, and behavioral instructions the AI follows. They are critical because they replace repeated manual context-setting -- the AI reads them automatically, ensuring consistent behavior aligned with your team's standards.

### Card 11
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is a common mistake developers make when first using Claude Code?
A: Describing **individual steps** instead of the **desired end state**. Because Claude Code has deep reasoning and a massive context window, it performs best when you describe what the final result should look like ("Refactor auth to use JWT with refresh tokens, update all tests") rather than micromanaging steps ("Open auth.ts, change line 42..."). Micromanaging prevents the model from using its architectural reasoning ability.

### Card 12
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: How does Windsurf's Cascade engine differ from Cursor's context approach?
A: Cascade **indexes the entire project on open** and maintains a **persistent codebase model across sessions** -- it remembers project context between coding sessions. Cursor uses **on-demand context gathering** through @-mentions and automatic file selection in Composer mode. Cascade's approach provides deeper ambient awareness but may be slower to adapt to rapid file changes, while Cursor's approach is more explicit and user-controlled.

### Card 13
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: Compare the pricing models of the five major AI coding assistants (as of April 2026).
A: **Copilot**: $10/mo (Pro), $39/mo (Business) -- fixed, best value. **Windsurf**: $15/mo -- fixed with daily/weekly quotas. **Claude Code**: $17/mo (Pro) to $100/mo (Max), or API usage-based -- variable, can spike to $300/mo with heavy use. **Cursor**: $20/mo (Pro), $60/mo (Pro+), $200/mo (Ultra) -- tiered by usage. **Aider**: Free tool, pay API tokens only (~$30-60/mo).

### Card 14
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the recommended multi-tool workflow for maximizing productivity in 2026?
A: **Cursor** as your daily driver for fast autocomplete, inline edits, and visual diffs. **Claude Code** for complex tasks requiring deep reasoning -- refactoring, debugging hard issues, architectural decisions. **Copilot Coding Agent** for routine tasks -- assign GitHub issues and get PRs automatically. Typical cost: Cursor Pro ($20) + Claude Pro ($17) = **$37/month** for comprehensive coverage.

### Card 15
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What does Cursor's Supermaven autocomplete achieve, and why is its acceptance rate significant?
A: Supermaven achieves a **72% acceptance rate**, the highest in the industry. This is significant because acceptance rate directly measures how often the AI's suggestions match developer intent. A higher rate means fewer rejections, less mental overhead evaluating bad suggestions, and faster coding flow. Traditional Copilot-style completions have notably lower acceptance rates, requiring more manual filtering.

### Card 16
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is the key prompt strategy difference between using Cursor and using Claude Code effectively?
A: **Cursor**: Be explicit with context using **@-mentions** (@file.ts, @utils/, @docs.md). Use Composer for multi-file, Cmd+K for single-file. Set `.cursorrules` for project conventions. **Claude Code**: Write a thorough **CLAUDE.md** upfront. Describe the **end state**, not individual steps. Use `/compact` to reset bloated context. The fundamental difference: Cursor needs you to point it at specific files; Claude Code ingests everything and needs you to describe the destination.

### Card 17
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What is SWE-bench, and what does the current leaderboard tell us about tool quality?
A: **SWE-bench** is a standardized benchmark that tests AI's ability to resolve real GitHub issues from popular open-source Python repositories. As of early 2026, **Claude Opus 4.6 leads at 74.4%**, significantly ahead of models used by Copilot. However, SWE-bench measures raw model capability, not total tool UX -- Cursor's faster workflow may still yield higher real-world productivity for simple tasks despite using the same or weaker models.

### Card 18
- ease: 2.5
- interval: 1
- next_review: "2026-04-10"
- repetitions: 0
- last_quality: null

Q: What are the main risks of relying on a single AI coding assistant versus using multiple tools?
A: **Single-tool risks**: vendor lock-in (Cursor is closed-source), pricing changes (Windsurf switched from credits to quotas in March 2026), capability gaps (no tool excels at everything), and model degradation (models can regress across versions). **Multi-tool benefits**: optimized cost-performance (use cheap tool for simple tasks, powerful tool for complex ones), resilience against any single tool's outage or degradation, and access to each paradigm's strengths (visual editing + terminal autonomy).

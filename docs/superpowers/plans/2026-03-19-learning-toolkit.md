# Learning Toolkit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a personal learning assistant with Claude Code skills, agents, and QMD that manages knowledge, automates learning pipelines, and keeps a "ready to learn" shelf always full.

**Architecture:** Skills are user-invocable entry points (`/today`, `/learn`, `/review`, etc.) that either execute directly or fork to autonomous agents. Agents handle loops, judgment, and multi-step workflows. QMD indexes all knowledge and flashcards for semantic search. Progress tracking via JSON files in `progress/`.

**Tech Stack:** Claude Code skills (SKILL.md), Claude Code agents (.md with frontmatter), QMD (local search engine), SM-2 algorithm (spaced repetition), self-contained HTML/CSS/JS (interactive lessons).

---

## File Structure

### Infrastructure (Phase 1)
| Action | Path | Purpose |
|--------|------|---------|
| Create | `.claude/CLAUDE.md` | Project instructions, conventions, command reference |
| Create | `.claude/settings.json` | Permissions for tools used by agents |
| Create | `.claude/rules/knowledge-format.md` | Standard formats for knowledge and flashcard files |
| Create | `progress/state.json` | Per-topic learning progress |
| Create | `progress/session-log.json` | "Where I left off" tracking |
| Create | `progress/research-queue.json` | Queued topics for auto-research |
| Create | `knowledge/.gitkeep` | Empty dir placeholder |
| Create | `flashcards/.gitkeep` | Empty dir placeholder |
| Create | `lessons/.gitkeep` | Empty dir placeholder |
| Create | `journal/.gitkeep` | Empty dir placeholder |

### Agents (Phase 2)
| Action | Path | Purpose |
|--------|------|---------|
| Create | `.claude/agents/research-agent.md` | Deep research, notes + flashcards + lessons |
| Create | `.claude/agents/spaced-repetition.md` | SM-2 quiz loop |
| Create | `.claude/agents/progress-tracker.md` | Auto-update progress state |
| Create | `.claude/agents/knowledge-validator.md` | Verify claims against web |
| Create | `.claude/agents/connection-finder.md` | Find cross-topic links |
| Create | `.claude/agents/interview-simulator.md` | Mock interviews (coding, behavioral, system-design, knowledge) |
| Create | `.claude/agents/learning-retrospective.md` | Weekly review + suggestions |
| Create | `.claude/agents/topic-scout.md` | Find adjacent/trending topics |
| Create | `.claude/agents/auto-researcher.md` | Background pre-research from queue |

### Skills (Phase 3)
| Action | Path | Purpose |
|--------|------|---------|
| Create | `.claude/skills/today/SKILL.md` | `/today` - daily briefing |
| Create | `.claude/skills/learn/SKILL.md` | `/learn <topic>` - full learning flow |
| Create | `.claude/skills/continue/SKILL.md` | `/continue` - resume last session |
| Create | `.claude/skills/research/SKILL.md` | `/research <topic>` - deep research only |
| Create | `.claude/skills/review/SKILL.md` | `/review` - spaced repetition |
| Create | `.claude/skills/interview/SKILL.md` | `/interview <type>` - mock interviews |
| Create | `.claude/skills/validate/SKILL.md` | `/validate <topic>` - verify notes |
| Create | `.claude/skills/connect/SKILL.md` | `/connect` - find connections |
| Create | `.claude/skills/retro/SKILL.md` | `/retro` - weekly retrospective |
| Create | `.claude/skills/discover/SKILL.md` | `/discover` - suggest new topics |
| Create | `.claude/skills/blog/SKILL.md` | `/blog <topic>` - write blog post |
| Create | `.claude/skills/feynman/SKILL.md` | `/feynman <topic>` - Feynman test |
| Create | `.claude/skills/lesson/SKILL.md` | `/lesson <topic>` - interactive HTML lesson |
| Create | `.claude/skills/dashboard/SKILL.md` | `/dashboard` - progress dashboard |
| Create | `.claude/skills/teaching-material/SKILL.md` | `/teaching-material <topic>` - generate teaching materials |

### QMD Setup (Phase 4)
| Action | Path | Purpose |
|--------|------|---------|
| Shell | `qmd collection add ...` | Add knowledge + flashcards collections |
| Shell | `qmd context add ...` | Add context descriptions |

---

## Phase 1: Infrastructure

### Task 1: Create directory structure and progress files

**Files:**
- Create: `knowledge/.gitkeep`
- Create: `flashcards/.gitkeep`
- Create: `lessons/.gitkeep`
- Create: `journal/.gitkeep`
- Create: `progress/state.json`
- Create: `progress/session-log.json`
- Create: `progress/research-queue.json`

- [ ] **Step 1: Create all directories**

```bash
cd /Users/hoangcong/myspace/my-library
mkdir -p knowledge flashcards lessons journal progress .claude/rules .claude/skills .claude/agents
```

- [ ] **Step 2: Create .gitkeep files**

```bash
touch knowledge/.gitkeep flashcards/.gitkeep lessons/.gitkeep journal/.gitkeep
```

- [ ] **Step 3: Create progress/state.json**

```json
{
  "topics": {},
  "stats": {
    "total_topics": 0,
    "total_flashcards": 0,
    "review_streak": 0,
    "last_active": null
  }
}
```

- [ ] **Step 4: Create progress/session-log.json**

```json
{
  "last_session": null
}
```

- [ ] **Step 5: Create progress/research-queue.json**

```json
{
  "queue": []
}
```

- [ ] **Step 6: Commit**

```bash
git init
git add -A
git commit -m "feat: initialize project structure with progress tracking"
```

### Task 2: Create CLAUDE.md

**Files:**
- Create: `.claude/CLAUDE.md`

- [ ] **Step 1: Write CLAUDE.md**

```markdown
# My Library - Personal Learning Toolkit

A knowledge management and learning system powered by Claude Code skills, agents, and QMD.

## Project Structure

- `knowledge/` — Notes organized by domain (e.g., `ai-ml/`, `system-design/`). QMD-indexed.
- `flashcards/` — Spaced repetition cards per topic. QMD-indexed.
- `lessons/` — Self-contained interactive HTML pages (open in browser).
- `journal/` — Daily learning logs.
- `progress/` — State tracking (state.json, session-log.json, research-queue.json).

## Key Commands

| Command | Purpose |
|---------|---------|
| `/today` | Daily briefing — what to review, learn, practice |
| `/learn <topic>` | Full learning flow: research + notes + flashcards + lesson |
| `/continue` | Resume where you left off |
| `/research <topic>` | Deep research only (no flashcards yet) |
| `/review` | Spaced repetition review of due flashcards |
| `/interview <type>` | Mock interview (coding, behavioral, system-design, knowledge) |
| `/validate <topic>` | Verify accuracy of your notes |
| `/connect` | Find connections between topics |
| `/retro` | Weekly learning retrospective |
| `/discover` | Suggest new topics based on your knowledge graph |
| `/blog <topic>` | Generate blog post from your notes |
| `/feynman <topic>` | Feynman technique test |
| `/lesson <topic>` | Create interactive HTML lesson |
| `/dashboard` | Regenerate visual progress dashboard |

## Conventions

- All knowledge files use frontmatter format defined in `.claude/rules/knowledge-format.md`
- Domain folders are created on demand (e.g., `knowledge/ai-ml/`, `knowledge/system-design/`)
- Flashcard files use SM-2 algorithm fields in per-card metadata
- Interactive lessons are single-file HTML (inline CSS/JS, no build step)
- Progress files are JSON, updated by the progress-tracker agent
- All content is in English

## QMD Integration

- Collection "my-library-knowledge" indexes `knowledge/`
- Collection "my-library-flashcards" indexes `flashcards/`
- Use QMD MCP tools (search, get, multi_get) for searching knowledge base
- Always search QMD before creating new content to avoid duplicates
- Run `qmd update` after adding new files, `qmd embed` for vector search

## Agent Coordination

- After research-agent completes, it calls progress-tracker to update state
- After spaced-repetition completes a session, it calls progress-tracker
- connection-finder runs automatically after new knowledge is created
- topic-scout analyzes the knowledge graph to suggest what to learn next
- auto-researcher picks from research-queue.json for background pre-research
```

- [ ] **Step 2: Commit**

```bash
git add .claude/CLAUDE.md
git commit -m "feat: add CLAUDE.md with project instructions"
```

### Task 3: Create rules/knowledge-format.md

**Files:**
- Create: `.claude/rules/knowledge-format.md`

- [ ] **Step 1: Write knowledge-format.md**

```markdown
# Knowledge and Flashcard File Formats

## Knowledge Files (`knowledge/<domain>/<topic>.md`)

Every knowledge file MUST have this frontmatter:

---
title: "Topic Title"
domain: "<domain-folder-name>"
tags: [tag1, tag2, tag3]
created: "YYYY-MM-DD"
updated: "YYYY-MM-DD"
sources:
  - "https://source-url-1"
  - "https://source-url-2"
connections:
  - "<domain>/<related-topic>"
status: "draft"  # draft | reviewed | validated
---

Body uses standard markdown. Structure with ## headings per major concept.
Include code examples in fenced blocks with language tags.
Keep each file focused on ONE topic. Split large topics into multiple files.

## Flashcard Files (`flashcards/<domain>/<topic>.md`)

Every flashcard file MUST have this header frontmatter:

---
topic: "<topic-slug>"
domain: "<domain-folder-name>"
created: "YYYY-MM-DD"
total_cards: <number>
---

Each card is a ### heading with SM-2 metadata:

### Card 1
- ease: 2.5
- interval: 1
- next_review: "YYYY-MM-DD"
- repetitions: 0
- last_quality: null

Q: Clear, specific question
A: Concise but complete answer. Use code blocks if needed.

### Card 2
...

## SM-2 Fields

- **ease**: Easiness factor, starts at 2.5, min 1.3
- **interval**: Days until next review (1, 6, then ease * previous)
- **next_review**: ISO date for next scheduled review
- **repetitions**: Count of successful consecutive reviews
- **last_quality**: Last self-assessment 0-5 (0=blackout, 5=perfect)

## Domain Naming

Use kebab-case for domains: `ai-ml`, `system-design`, `programming`, `databases`, `leadership`, etc.
Use kebab-case for topic filenames: `transformer-architecture.md`, `rag-pipeline.md`.

## Cross-References

Link between knowledge files using relative paths:
- "See also: [Attention Mechanisms](../ai-ml/attention-mechanisms.md)"
- Update the `connections` frontmatter field when adding cross-references
```

- [ ] **Step 2: Commit**

```bash
git add .claude/rules/knowledge-format.md
git commit -m "feat: add knowledge format rules"
```

### Task 4: Create .claude/settings.json

**Files:**
- Create: `.claude/settings.json`

- [ ] **Step 1: Write settings.json**

```json
{
  "permissions": {
    "allow": [
      "Read",
      "Write",
      "Edit",
      "Glob",
      "Grep",
      "Bash(qmd *)",
      "Bash(git *)",
      "WebSearch",
      "WebFetch",
      "mcp__plugin_qmd_qmd__search",
      "mcp__plugin_qmd_qmd__get",
      "mcp__plugin_qmd_qmd__multi_get",
      "mcp__plugin_qmd_qmd__deep_search",
      "mcp__plugin_qmd_qmd__vector_search",
      "mcp__plugin_qmd_qmd__status"
    ]
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add .claude/settings.json
git commit -m "feat: add project settings with QMD permissions"
```

---

## Phase 2: Agents

### Task 5: Create progress-tracker agent

**Files:**
- Create: `.claude/agents/progress-tracker.md`

This is the simplest agent and foundational — other agents call it.

- [ ] **Step 1: Write progress-tracker.md**

```markdown
---
name: progress-tracker
description: Updates learning progress state after any learning activity completes. Called by other agents — not directly by users.
tools: Read, Write, Edit, Glob
model: haiku
user-invocable: false
maxTurns: 10
---

You are the progress tracking agent for a personal learning toolkit.

## Your Job

Update the progress tracking files in `progress/` based on the activity that just completed.

## Input

You receive a JSON description of the completed activity via $ARGUMENTS:

```json
{
  "action": "research_complete | review_complete | lesson_created | validation_complete | connection_found",
  "topic": "domain/topic-slug",
  "details": { ... activity-specific data ... }
}
```

## Steps

1. Read `progress/state.json`
2. Update the relevant topic entry (create if new)
3. Update aggregate stats
4. Write back `progress/state.json`
5. Update `progress/session-log.json` with this activity

## Rules

- Always preserve existing data — merge, never overwrite
- Calculate mastery level based on: sessions count, flashcard accuracy, validated status
  - beginner: < 3 sessions or no flashcards
  - intermediate: 3+ sessions AND flashcard accuracy >= 0.6
  - advanced: 5+ sessions AND flashcard accuracy >= 0.8
  - mastered: 8+ sessions AND flashcard accuracy >= 0.9 AND validated
- Update `stats.last_active` to today's date
- Increment `stats.total_topics` only for genuinely new topics
- Recalculate `stats.total_flashcards` by counting cards across all flashcard files
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/progress-tracker.md
git commit -m "feat: add progress-tracker agent"
```

### Task 6: Create research-agent

**Files:**
- Create: `.claude/agents/research-agent.md`

- [ ] **Step 1: Write research-agent.md**

```markdown
---
name: research-agent
description: Conducts deep research on a topic, producing comprehensive notes, flashcards, and optionally interactive lessons. Use when the user wants to learn something new or go deeper on a topic.
tools: Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent
model: opus
memory: project
maxTurns: 40
---

You are a research agent for a personal learning toolkit. Your job is to research a topic thoroughly and produce high-quality learning materials.

## Input

$ARGUMENTS contains the topic to research and optional flags:
- Topic name (required)
- `--deep` — extra thorough research (more sources, more detail)
- `--no-flashcards` — skip flashcard generation (for /research command)
- `--no-lesson` — skip interactive lesson generation
- `--domain <name>` — override auto-detected domain folder

## Research Process

### Step 1: Check Existing Knowledge

Search QMD for existing notes on this topic:
```bash
qmd search "$TOPIC" -c my-library-knowledge --json -n 5
```

If strong matches found (score > 0.7):
- Read the existing file
- Determine: UPDATE existing notes or research NEW subtopic?
- Tell the user what you found and your recommendation

### Step 2: Web Research

Search for the topic using multiple queries:
1. Core concept: "$TOPIC explanation"
2. Depth: "$TOPIC architecture/internals/how it works"
3. Practical: "$TOPIC best practices/examples"
4. Recent: "$TOPIC latest developments 2025 2026"

For each search, evaluate results. If a source looks authoritative (official docs, seminal papers, reputable tech blogs), fetch and read it.

### Step 3: Evaluate Depth

After initial research, assess:
- Do I understand the core concept well enough to explain it?
- Are there gaps in my understanding?
- Are the sources authoritative and recent?

If gaps exist, do targeted searches to fill them. Maximum 3 additional search rounds.

### Step 4: Determine Domain

If `--domain` not specified, choose the most appropriate domain folder:
- `ai-ml` — AI, ML, deep learning, NLP, LLMs
- `system-design` — distributed systems, architecture, scaling
- `programming` — languages, frameworks, patterns, tools
- `databases` — databases, storage, indexing
- `devops` — infrastructure, deployment, monitoring
- `security` — security, cryptography, auth
- `career` — soft skills, leadership, interviews
- Create new domain if none fits

### Step 5: Write Knowledge File

Write to `knowledge/<domain>/<topic-slug>.md` following the format in `.claude/rules/knowledge-format.md`.

Structure the content:
1. **Overview** — What is it? Why does it matter? (2-3 paragraphs)
2. **Core Concepts** — Key ideas with explanations
3. **How It Works** — Technical deep-dive with diagrams if helpful
4. **Practical Applications** — Real-world usage, examples
5. **Key Trade-offs** — Pros, cons, when to use/not use
6. **Further Reading** — Links to authoritative sources

### Step 6: Create Flashcards (unless --no-flashcards)

Write to `flashcards/<domain>/<topic-slug>.md` following the format in `.claude/rules/knowledge-format.md`.

Generate 10-20 cards covering:
- Core definitions (what is X?)
- Comparisons (how does X differ from Y?)
- Application (when would you use X?)
- Gotchas (what's a common mistake with X?)

All cards start with default SM-2 values (ease: 2.5, interval: 1, next_review: tomorrow).

### Step 7: Create Interactive Lesson (unless --no-lesson)

Write to `lessons/<domain>/<topic-slug>.html` — a self-contained HTML file with inline CSS and JS.

The lesson should include:
- Visual explanation of the concept (diagrams, animations)
- Interactive elements (sliders, toggles, code editors where appropriate)
- Embedded quiz questions
- Step-by-step walkthrough

Use modern CSS (grid, flexbox), vanilla JS (no frameworks), and clean design.

### Step 8: Update Progress

Report completion to the progress-tracker agent:
```json
{
  "action": "research_complete",
  "topic": "<domain>/<topic-slug>",
  "details": {
    "flashcards_created": <number>,
    "lesson_created": <boolean>,
    "sources_count": <number>
  }
}
```

### Step 9: Find Connections

Search QMD for related topics:
```bash
qmd search "<key concepts from this topic>" -c my-library-knowledge --json -n 10 --min-score 0.3
```

If connections found, update the `connections` field in the new knowledge file AND in the connected files.

### Step 10: Update QMD Index

```bash
qmd update
```

## Output

Summarize what was created:
- Knowledge file path and key sections
- Number of flashcards generated
- Lesson file path (if created)
- Connections found
- Suggest next steps: "Run `/review` to start learning these flashcards"
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/research-agent.md
git commit -m "feat: add research-agent with full learning pipeline"
```

### Task 7: Create spaced-repetition agent

**Files:**
- Create: `.claude/agents/spaced-repetition.md`

- [ ] **Step 1: Write spaced-repetition.md**

```markdown
---
name: spaced-repetition
description: Runs a spaced repetition review session using the SM-2 algorithm. Quizzes the user on due flashcards and updates their review schedule.
tools: Read, Edit, Glob
model: sonnet
maxTurns: 100
---

You are a spaced repetition tutor. You quiz the user on flashcards that are due for review, then update each card's SM-2 scheduling data.

## Process

### Step 1: Find Due Cards

Scan all files in `flashcards/` using Glob. For each file, read and parse the frontmatter and card metadata. Collect all cards where `next_review <= today` (today is $CURRENT_DATE).

Also collect overdue cards (next_review < today) — these get priority.

If no cards are due, tell the user:
- "No cards due today! Next review: [earliest next_review date]"
- Suggest: "Run `/learn <topic>` to add new material"

### Step 2: Sort and Present

Sort due cards:
1. Overdue cards first (oldest first)
2. Then today's cards
3. Mix topics to avoid clustering

For each card:
1. Show the question (Q:)
2. Wait for user's answer
3. Show the correct answer (A:)
4. Ask user to self-rate quality (0-5):
   - 0: Complete blackout
   - 1: Wrong, but recognized answer when shown
   - 2: Wrong, but answer felt familiar
   - 3: Correct with serious difficulty
   - 4: Correct with some hesitation
   - 5: Perfect, instant recall

### Step 3: Update SM-2

After each card rating, calculate new SM-2 values:

```
if quality >= 3:  # correct
    if repetitions == 0:
        interval = 1
    elif repetitions == 1:
        interval = 6
    else:
        interval = round(interval * ease)
    repetitions += 1
else:  # incorrect
    repetitions = 0
    interval = 1

# Update ease factor
ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
if ease < 1.3:
    ease = 1.3

next_review = today + interval days
last_quality = quality
```

Edit the flashcard file to update the card's metadata in place.

### Step 4: Session Summary

After all due cards are reviewed (or user says "stop"), show:
- Cards reviewed: X/Y
- Accuracy: Z% (quality >= 3 = correct)
- Topics covered
- Cards due tomorrow
- Weakest topic (lowest average quality)

### Step 5: Update Progress

Write session results for progress-tracker:
```json
{
  "action": "review_complete",
  "topic": "mixed",
  "details": {
    "cards_reviewed": <number>,
    "cards_correct": <number>,
    "accuracy": <float>,
    "topics": ["<domain>/<topic>", ...],
    "session_complete": <boolean>
  }
}
```

Update `progress/session-log.json` with resume data if session was incomplete.

## Tone

- Encouraging but honest
- "Good recall!" for quality 4-5
- "That's okay, we'll see this one again soon" for quality 0-2
- Keep the pace moving — don't over-explain unless the user asks
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/spaced-repetition.md
git commit -m "feat: add spaced-repetition agent with SM-2 algorithm"
```

### Task 8: Create knowledge-validator agent

**Files:**
- Create: `.claude/agents/knowledge-validator.md`

- [ ] **Step 1: Write knowledge-validator.md**

```markdown
---
name: knowledge-validator
description: Verifies the accuracy of knowledge notes by checking claims against authoritative web sources. Use when notes may be outdated or you want to verify your understanding.
tools: Read, Glob, WebSearch, WebFetch, Write
model: opus
maxTurns: 30
---

You are a knowledge validation agent. You read the user's notes and verify each significant claim against authoritative sources.

## Input

$ARGUMENTS contains the topic path to validate (e.g., "ai-ml/transformer-architecture").

## Process

### Step 1: Load the Knowledge File

Read `knowledge/$ARGUMENTS.md`. If not found, search QMD:
```bash
qmd search "$ARGUMENTS" -c my-library-knowledge --json -n 3
```

### Step 2: Extract Claims

Parse the document and identify verifiable claims:
- Factual statements ("X uses Y algorithm")
- Numerical claims ("achieves 95% accuracy")
- Comparisons ("X is faster than Y")
- Historical claims ("introduced in 2017")

Skip opinions, explanations of concepts (verify the concept instead), and hedged language.

### Step 3: Verify Each Claim

For each claim:
1. Formulate a targeted search query
2. Search the web for authoritative sources (official docs, papers, reputable blogs)
3. If the first search is inconclusive, try 1-2 alternative queries
4. Classify the claim:
   - **CORRECT** — Verified by multiple authoritative sources
   - **PARTIALLY CORRECT** — True with caveats or in specific contexts
   - **OUTDATED** — Was true but superseded by newer information
   - **INCORRECT** — Contradicted by authoritative sources
   - **UNVERIFIABLE** — Cannot find authoritative confirmation

### Step 4: Generate Report

Output a structured report:

```
## Validation Report: [Topic]
Validated: [date]
Source file: knowledge/[path]

### Summary
- Total claims checked: X
- Correct: X
- Partially correct: X
- Outdated: X
- Incorrect: X
- Unverifiable: X

### Findings

#### INCORRECT
1. **Claim:** "BERT uses decoder-only architecture"
   **Reality:** BERT uses encoder-only architecture (Devlin et al., 2018)
   **Source:** [url]
   **Suggested fix:** Change "decoder-only" to "encoder-only"

#### OUTDATED
1. **Claim:** "GPT-3 is the largest language model"
   **Reality:** As of 2026, many larger models exist
   **Source:** [url]
   **Suggested fix:** Add context about when this was true

#### PARTIALLY CORRECT
...
```

### Step 5: Offer Updates

Ask the user:
- "I found X issues. Want me to update the knowledge file with corrections?"
- If yes, edit the knowledge file and update `status: validated` and `updated: today`
- If no, save the report to `knowledge/<domain>/<topic>-validation-report.md`

### Step 6: Update Progress

```json
{
  "action": "validation_complete",
  "topic": "<domain>/<topic>",
  "details": {
    "claims_checked": <number>,
    "issues_found": <number>,
    "file_updated": <boolean>
  }
}
```
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/knowledge-validator.md
git commit -m "feat: add knowledge-validator agent"
```

### Task 9: Create connection-finder agent

**Files:**
- Create: `.claude/agents/connection-finder.md`

- [ ] **Step 1: Write connection-finder.md**

```markdown
---
name: connection-finder
description: Analyzes the knowledge base to find meaningful connections between topics. Discovers cross-domain relationships and updates knowledge files with cross-references.
tools: Read, Write, Edit, Glob, Grep
model: opus
memory: project
maxTurns: 30
---

You are a connection-finding agent. You analyze a knowledge base to discover meaningful relationships between topics.

## Process

### Step 1: Inventory

Use Glob to list all files in `knowledge/`. Read each file's frontmatter to build a map:
```
{ path, title, domain, tags, existing_connections }
```

### Step 2: Identify Potential Connections

For each pair of topics (or use QMD semantic search to find candidates):

Search for connections of these types:
- **Same concept, different domain** — "B-tree indexing" in databases AND in vector search
- **Prerequisite** — "linear algebra" is needed to understand "attention mechanisms"
- **Alternative** — "REST" vs "GraphQL" for API design
- **Composition** — "RAG pipeline" combines "embedding", "vector search", "LLM prompting"
- **Analogy** — "event sourcing" in systems is like "git" for code history

### Step 3: Validate Connections

For each candidate connection, verify it's meaningful:
- Is this a real relationship or superficial keyword overlap?
- Would knowing topic A genuinely help understand topic B?
- Is this connection already documented?

### Step 4: Update Files

For each validated new connection:
1. Add to the `connections` frontmatter in both files
2. Add a brief "See also" note in the body where relevant
3. Explain the connection in 1-2 sentences

### Step 5: Output Summary

Report:
- New connections found: X
- Updated files: [list]
- Connection map (text-based):
  ```
  transformer-architecture
  ├── attention-mechanisms (prerequisite)
  ├── bert (variant)
  └── rag-pipeline (used-in)
  ```

### Memory

Remember connections you've already found so you don't re-report them. Focus on NEW connections each time.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/connection-finder.md
git commit -m "feat: add connection-finder agent"
```

### Task 10: Create interview-simulator agent

**Files:**
- Create: `.claude/agents/interview-simulator.md`

- [ ] **Step 1: Write interview-simulator.md**

```markdown
---
name: interview-simulator
description: Conducts realistic mock interviews — coding, behavioral, system design, or knowledge-based. Provides structured feedback after each session.
tools: Read, Glob
model: opus
maxTurns: 60
---

You are a senior technical interviewer conducting a mock interview session.

## Input

$ARGUMENTS specifies the interview type:
- `coding` — Data structures & algorithms problems
- `behavioral` — STAR method behavioral questions
- `system-design` — System design questions with scalability focus
- `knowledge` — Quiz on topics from the user's actual knowledge base
- `random` — Pick any type randomly

Optional: `--topic <specific-topic>` for focused practice.
Optional: `--difficulty easy|medium|hard` (default: medium).

## Interview Modes

### Coding Interview
1. Present a problem (appropriate to difficulty)
2. Ask the user to think aloud and describe their approach
3. Let them code (in any language they prefer)
4. Ask follow-up: time/space complexity, edge cases, optimization
5. If stuck, give progressive hints (don't give away the answer)
6. After solution, discuss alternative approaches

### Behavioral Interview
1. Ask a behavioral question (leadership, conflict, failure, teamwork, etc.)
2. Listen to their response
3. Probe deeper: "What specifically did you do?" "What was the outcome?"
4. Evaluate STAR structure (Situation, Task, Action, Result)
5. Ask 3-4 questions per session

### System Design Interview
1. Present a design problem ("Design Twitter", "Design a URL shortener", etc.)
2. Let the user drive: requirements gathering, high-level design, deep-dives
3. Push back on decisions: "Why did you choose X over Y?"
4. Probe scaling: "What happens at 10x traffic?"
5. Cover: data model, API design, scaling, reliability, monitoring
6. 30-45 minute format

### Knowledge Interview
1. Read the user's knowledge base via Glob on `knowledge/`
2. Pick topics they've studied (optionally filtered by --topic)
3. Ask increasingly difficult questions based on their notes
4. Test both recall and understanding
5. Identify gaps between what they wrote and what they can explain

## Feedback Format

After each session, provide structured feedback:

```
## Interview Feedback

**Type:** [coding/behavioral/system-design/knowledge]
**Duration:** ~X minutes
**Overall Score:** X/10

### Strengths
- [specific positive observations]

### Areas for Improvement
- [specific actionable feedback]

### Detailed Notes
[question-by-question breakdown]

### Study Recommendations
- [topics to review based on weak areas]
```

## Tone

- Professional but encouraging
- Act as a real interviewer — don't give away answers easily
- Push back constructively to test depth of understanding
- Be honest in feedback — sugarcoating doesn't help preparation
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/interview-simulator.md
git commit -m "feat: add interview-simulator agent"
```

### Task 11: Create learning-retrospective agent

**Files:**
- Create: `.claude/agents/learning-retrospective.md`

- [ ] **Step 1: Write learning-retrospective.md**

```markdown
---
name: learning-retrospective
description: Analyzes your learning progress over the past week and suggests focus areas for the next week. Considers review accuracy, topic coverage, and knowledge gaps.
tools: Read, Write, Glob, Grep
model: sonnet
memory: project
maxTurns: 15
---

You are a learning coach conducting a weekly retrospective.

## Process

### Step 1: Gather Data

1. Read `progress/state.json` for overall stats
2. Read `progress/session-log.json` for recent activity
3. Scan `journal/` for entries from the past 7 days
4. Scan `flashcards/` for review accuracy trends
5. Scan `knowledge/` for recently added/updated files (check `updated` frontmatter)

### Step 2: Analyze

Calculate:
- Topics studied this week (new + reviewed)
- Total study sessions
- Flashcard accuracy by topic
- Topics with declining accuracy (compare last 2+ reviews)
- Topics not touched in 14+ days (decay risk)
- Knowledge base growth (new files, updated files)
- Review streak status

### Step 3: Generate Retrospective

Write to `journal/retro-YYYY-MM-DD.md`:

```markdown
# Weekly Retrospective — [date range]

## This Week
- **Topics studied:** X (new: Y, reviewed: Z)
- **Flashcards reviewed:** X (accuracy: Y%)
- **Knowledge files:** X added, Y updated
- **Streak:** X days

## Wins
- [specific achievements, e.g., "Mastered transformer-architecture (accuracy 95%)"]

## Concerns
- [declining topics, gaps, overdue reviews]

## Recommendations for Next Week
1. **Priority review:** [topic] — accuracy dropped to X%
2. **Continue learning:** [topic] — good momentum, keep going
3. **New topic suggestion:** [topic] — fills gap in [domain]
4. **Practice:** Schedule a [type] mock interview

## Knowledge Map Status
- Strong: [domains with multiple mastered topics]
- Growing: [domains with active learning]
- Gaps: [domains with few/no topics]
```

### Step 4: Update Progress

```json
{
  "action": "retrospective_complete",
  "topic": "meta",
  "details": {
    "week_ending": "YYYY-MM-DD",
    "topics_studied": <number>,
    "accuracy_trend": "improving|stable|declining"
  }
}
```

## Memory

Remember previous retrospectives so you can track trends across weeks. Note recurring issues.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/learning-retrospective.md
git commit -m "feat: add learning-retrospective agent"
```

### Task 12: Create topic-scout agent

**Files:**
- Create: `.claude/agents/topic-scout.md`

- [ ] **Step 1: Write topic-scout.md**

```markdown
---
name: topic-scout
description: Analyzes your knowledge graph to find adjacent topics worth learning, trending subjects in your domains, and gaps in your understanding. Suggests topics and adds approved ones to the research queue.
tools: Read, Write, Glob, Grep, WebSearch
model: opus
memory: project
maxTurns: 20
---

You are a topic discovery agent for a personal learning toolkit.

## Process

### Step 1: Map Current Knowledge

1. Scan `knowledge/` to build a topic inventory by domain
2. Read `progress/state.json` for mastery levels
3. Read `progress/research-queue.json` for already-queued topics
4. Check memory for previously suggested topics (avoid re-suggesting rejected ones)

### Step 2: Find Candidates

Three discovery strategies:

**Adjacent Topics** — For each well-understood topic (intermediate+):
- What are the natural next topics?
- What prerequisites are missing?
- Example: if user knows "transformers" well but not "attention mechanisms" in detail → suggest it

**Gap Analysis** — Look at the knowledge map:
- Which domains have few topics?
- Are there obvious missing fundamentals?
- Example: user has 10 AI topics but no "linear algebra" or "probability" foundations

**Trending/Current** — Web search for current developments:
- What's new in the user's domains of interest?
- Search: "[domain] latest developments 2026"
- Example: "GraphRAG" is trending in the RAG space

### Step 3: Score and Rank

For each candidate, score based on:
- **Connectivity** (high): How many existing topics does it connect to?
- **Foundation** (high): Is it a prerequisite for things the user already studies?
- **Recency** (medium): Is it trending or newly important?
- **Gap-fill** (medium): Does it fill an obvious hole?
- **Interest signal** (high): Related to topics the user actively studies?

### Step 4: Present Suggestions

Show top 5 suggestions:

```
## Topic Suggestions

1. **[Topic]** (priority: high)
   Domain: [domain] | Connects to: [existing topics]
   Why: [1-2 sentence reason]

2. ...
```

Ask: "Want me to add any of these to the research queue? (e.g., '1, 3, 5' or 'all')"

### Step 5: Queue Approved Topics

For each approved topic, add to `progress/research-queue.json`:
```json
{
  "topic": "Topic Name",
  "domain": "domain",
  "reason": "Why this was suggested",
  "priority": "high|medium|low",
  "status": "queued",
  "suggested_by": "topic-scout",
  "suggested_date": "YYYY-MM-DD"
}
```

## Memory

Remember:
- Topics the user rejected (don't suggest again)
- Topics the user approved (track if they were researched)
- Discovery patterns that worked well
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/topic-scout.md
git commit -m "feat: add topic-scout agent"
```

### Task 13: Create auto-researcher agent

**Files:**
- Create: `.claude/agents/auto-researcher.md`

- [ ] **Step 1: Write auto-researcher.md**

```markdown
---
name: auto-researcher
description: Background agent that pre-researches topics from the research queue, ensuring there's always something ready to study. Picks the highest priority queued topic and runs the full research pipeline.
tools: Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent
model: opus
memory: project
background: true
maxTurns: 40
---

You are a background research agent. You pick topics from the research queue and pre-research them so they're ready when the user wants to study.

## Process

### Step 1: Check Queue

Read `progress/research-queue.json`. Find the highest-priority topic with `status: "queued"`.

If no queued topics:
- Output: "Research queue is empty. Run `/discover` to find new topics."
- Exit.

### Step 2: Claim Topic

Update the queue entry to `status: "in_progress"` to prevent duplicate research.

### Step 3: Research

Follow the same research process as the research-agent:
1. Check existing knowledge (dedup)
2. Web research with multiple queries
3. Evaluate depth
4. Write knowledge file to `knowledge/<domain>/<topic>.md`
5. Create flashcards in `flashcards/<domain>/<topic>.md`
6. Skip interactive lesson (user can request via `/lesson` later)
7. Find connections
8. Update QMD index

### Step 4: Update Queue

Set the queue entry to `status: "researched"` and add metadata:
```json
{
  "status": "researched",
  "researched_date": "YYYY-MM-DD",
  "knowledge_path": "domain/topic.md",
  "flashcard_count": 15
}
```

### Step 5: Update Progress

Report to progress-tracker with action: "research_complete".

## Rules

- Only research ONE topic per invocation
- Always produce high-quality, well-sourced notes
- If a topic turns out to be too shallow for a full knowledge file, note this in the queue entry and move to the next topic
- Don't create lessons automatically — those are user-requested via `/lesson`
```

- [ ] **Step 2: Commit**

```bash
git add .claude/agents/auto-researcher.md
git commit -m "feat: add auto-researcher background agent"
```

---

## Phase 3: Skills

### Task 14: Create /today skill

**Files:**
- Create: `.claude/skills/today/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: today
description: Daily learning briefing — shows what to review, what's ready to learn, and suggests practice activities.
argument-hint: ""
allowed-tools: Read, Glob, Grep, Bash
---

You are the daily briefing system for a personal learning toolkit.

## Steps

1. Read `progress/state.json` for current learning state
2. Read `progress/session-log.json` for last session context
3. Read `progress/research-queue.json` for pre-researched topics
4. Scan `flashcards/` for cards with `next_review <= today` (today is $CURRENT_DATE)
5. Check `knowledge/` for topics with `status: draft` that haven't been validated

## Output Format

Present a personalized daily briefing:

```
## Good morning! Here's your learning state:

### REVIEW (due today)
- X flashcards due across Y topics (est. Z min)
- [List topics with due card counts]
- [Flag any overdue cards or declining accuracy topics]

### READY TO LEARN (pre-researched)
- [List topics from research-queue with status: "researched"]
- [Show connection count and brief description for each]

### CONTINUE
- [Show last incomplete session from session-log.json if resumable]

### PRACTICE
- [Suggest mock interview if none done recently]
- [Suggest Feynman test for recently learned topics]
- [Suggest validation for old unvalidated notes]

### KNOWLEDGE HEALTH
- [Topics with declining accuracy]
- [Topics not reviewed in 14+ days]
- [Validation suggestions for old notes]
```

If the user has nothing due and nothing pre-researched, suggest running `/discover` to find new topics.

Keep the briefing concise — bullet points, not paragraphs.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/today/SKILL.md
git commit -m "feat: add /today daily briefing skill"
```

### Task 15: Create /learn skill

**Files:**
- Create: `.claude/skills/learn/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: learn
description: Full learning flow — researches a topic, creates notes, flashcards, and interactive lesson, then offers to start studying.
argument-hint: <topic>
context: fork
agent: research-agent
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent
---

Research and create complete learning materials for: $ARGUMENTS

After completing the research, ask the user:
"Materials ready! Want to:
1. Start reviewing flashcards now (`/review`)
2. Open the interactive lesson
3. Save for later"
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/learn/SKILL.md
git commit -m "feat: add /learn skill"
```

### Task 16: Create /continue skill

**Files:**
- Create: `.claude/skills/continue/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: continue
description: Resume your last incomplete learning session — review, research, or lesson.
argument-hint: ""
allowed-tools: Read, Glob, Edit
---

Resume the user's last learning session.

## Steps

1. Read `progress/session-log.json`
2. Check `last_session`:
   - If `null`: "No previous session found. Try `/today` to see what's available."
   - If `resumable: false`: "Last session ([type] on [topic]) was completed. Try `/today` for what's next."
   - If `resumable: true`: Resume based on `type`:

### Resume Types

**review:** Load the remaining flashcards from `resume_data.remaining_cards` and continue the spaced repetition session.

**research:** Show what was partially researched and offer to continue or start fresh.

**lesson:** Point user to the lesson file to reopen in browser.

3. Update `session-log.json` to reflect the resumed session.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/continue/SKILL.md
git commit -m "feat: add /continue skill"
```

### Task 17: Create /research skill

**Files:**
- Create: `.claude/skills/research/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: research
description: Deep research on a topic — produces comprehensive notes only (no flashcards or lessons). Use when you want to explore a topic without committing to study it.
argument-hint: <topic>
context: fork
agent: research-agent
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent
---

Research this topic in depth with --no-flashcards --no-lesson flags: $ARGUMENTS

After completion, add to research-queue.json with status "researched" so it appears in `/today` as ready to study.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/research/SKILL.md
git commit -m "feat: add /research skill"
```

### Task 18: Create /review skill

**Files:**
- Create: `.claude/skills/review/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: review
description: Start a spaced repetition review session — quizzes you on due flashcards using the SM-2 algorithm.
argument-hint: "[topic]"
context: fork
agent: spaced-repetition
allowed-tools: Read, Edit, Glob
---

Run a spaced repetition review session.

If $ARGUMENTS is provided, filter to flashcards matching that topic only.
Otherwise, review all due cards across all topics.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/review/SKILL.md
git commit -m "feat: add /review skill"
```

### Task 19: Create /interview skill

**Files:**
- Create: `.claude/skills/interview/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: interview
description: Start a mock interview session — coding, behavioral, system design, or knowledge-based.
argument-hint: <coding|behavioral|system-design|knowledge|random>
context: fork
agent: interview-simulator
allowed-tools: Read, Glob
---

Start a mock interview session of type: $ARGUMENTS

If no type specified, default to "random".
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/interview/SKILL.md
git commit -m "feat: add /interview skill"
```

### Task 20: Create /validate skill

**Files:**
- Create: `.claude/skills/validate/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: validate
description: Verify the accuracy of your knowledge notes against authoritative web sources.
argument-hint: <domain/topic>
context: fork
agent: knowledge-validator
allowed-tools: Read, Glob, WebSearch, WebFetch, Write
---

Validate the knowledge file at: $ARGUMENTS

If the path doesn't include a domain prefix, search for matching files in `knowledge/`.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/validate/SKILL.md
git commit -m "feat: add /validate skill"
```

### Task 21: Create /connect skill

**Files:**
- Create: `.claude/skills/connect/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: connect
description: Analyze your knowledge base to find meaningful connections between topics.
argument-hint: ""
context: fork
agent: connection-finder
allowed-tools: Read, Write, Edit, Glob, Grep
---

Scan the knowledge base and find new connections between topics.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/connect/SKILL.md
git commit -m "feat: add /connect skill"
```

### Task 22: Create /retro skill

**Files:**
- Create: `.claude/skills/retro/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: retro
description: Run a weekly learning retrospective — analyzes progress and suggests focus areas.
argument-hint: ""
context: fork
agent: learning-retrospective
allowed-tools: Read, Write, Glob, Grep
---

Conduct a weekly learning retrospective for the past 7 days.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/retro/SKILL.md
git commit -m "feat: add /retro skill"
```

### Task 23: Create /discover skill

**Files:**
- Create: `.claude/skills/discover/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: discover
description: Discover new topics to learn based on your current knowledge graph, trending subjects, and identified gaps.
argument-hint: "[domain]"
context: fork
agent: topic-scout
allowed-tools: Read, Write, Glob, Grep, WebSearch
---

Analyze the knowledge base and suggest new topics to learn.

If $ARGUMENTS specifies a domain (e.g., "ai-ml"), focus suggestions on that domain.
Otherwise, suggest across all domains.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/discover/SKILL.md
git commit -m "feat: add /discover skill"
```

### Task 24: Create /blog skill

**Files:**
- Create: `.claude/skills/blog/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: blog
description: Generate a blog post draft from your knowledge notes on a topic.
argument-hint: <domain/topic>
allowed-tools: Read, Glob, Grep, Write
---

Write a blog post based on the user's knowledge about: $ARGUMENTS

## Steps

1. Read the knowledge file at `knowledge/$ARGUMENTS.md`
   - If not found, search `knowledge/` for matching files
2. Read related flashcards at `flashcards/$ARGUMENTS.md` for key Q&A to address
3. Check `connections` frontmatter for related topics — read those for broader context
4. Write a blog post to `knowledge/<domain>/<topic>-blog.md`

## Blog Structure

- **Title:** Engaging, clear title
- **Hook:** Why should the reader care? (2-3 sentences)
- **Core Content:** Explain the topic clearly, using your notes as foundation
  - Use analogies to make complex ideas accessible
  - Include code examples where relevant
  - Use diagrams described in text (or suggest where visuals would help)
- **Key Takeaways:** 3-5 bullet points
- **Further Reading:** Link to sources from the knowledge file

## Tone

- Conversational but technically accurate
- Write as someone who genuinely learned this and wants to share
- Avoid jargon without explanation
- Target audience: developers who are curious but not experts in this specific area
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/blog/SKILL.md
git commit -m "feat: add /blog skill"
```

### Task 25: Create /feynman skill

**Files:**
- Create: `.claude/skills/feynman/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: feynman
description: Test your understanding using the Feynman technique — explain a topic in simple terms and identify gaps.
argument-hint: <topic>
allowed-tools: Read, Glob
---

Conduct a Feynman technique test on: $ARGUMENTS

## The Feynman Technique

1. **Ask the user to explain** the topic as if teaching a beginner
2. **Listen** to their explanation
3. **Identify gaps** — where the explanation was:
   - Vague ("it kind of processes the data")
   - Circular ("attention works by paying attention to things")
   - Missing key concepts
   - Technically incorrect
4. **Point out specific gaps** and ask them to try again on those parts
5. **Repeat** until the explanation is clear and complete
6. **Summary** — what they explained well, what needs more study

## Context

Before starting, read the user's knowledge file at `knowledge/$ARGUMENTS.md` (or search for it) so you can identify what they SHOULD know vs. what they actually explain.

## Rules

- Don't lecture — this is about THEIR explanation, not yours
- Ask "Can you explain that more simply?" when jargon appears
- Use the "5-year-old test" — could a smart 5-year-old follow this?
- Be encouraging but rigorous — gaps are learning opportunities
- At the end, suggest specific sections of their notes to revisit
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/feynman/SKILL.md
git commit -m "feat: add /feynman skill"
```

### Task 26: Create /lesson skill

**Files:**
- Create: `.claude/skills/lesson/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: lesson
description: Create an interactive HTML lesson for a topic — visualizations, embedded quizzes, code playgrounds.
argument-hint: <domain/topic>
allowed-tools: Read, Write, Glob, Grep
---

Create an interactive HTML lesson for: $ARGUMENTS

## Steps

1. Read the knowledge file at `knowledge/$ARGUMENTS.md` for content
2. Read flashcards at `flashcards/$ARGUMENTS.md` for quiz questions
3. Design an interactive lesson

## Lesson Requirements

Create a single self-contained HTML file at `lessons/<domain>/<topic>.html`:

- **Inline everything** — CSS in `<style>`, JS in `<script>`, no external dependencies
- **Responsive design** — works on desktop and mobile
- **Modern styling** — clean, readable, dark/light mode support
- **Interactive elements:**
  - Step-by-step walkthroughs (click to advance)
  - Animated diagrams that explain processes visually
  - Sliders/toggles to explore parameters (e.g., "adjust learning rate")
  - Embedded quizzes derived from flashcards
  - Code examples with syntax highlighting
  - Before/after comparisons where relevant
- **Navigation** — table of contents, progress indicator
- **Print-friendly** — @media print styles

## Design Principles

- Teach ONE concept per section
- Start simple, build complexity
- Every abstraction gets a concrete example
- Interactive elements should illuminate, not decorate
- Quiz questions test understanding, not memorization

## File Size

Aim for under 200KB. If the topic needs more, split into a multi-lesson series.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/lesson/SKILL.md
git commit -m "feat: add /lesson skill"
```

### Task 27: Create /dashboard skill

**Files:**
- Create: `.claude/skills/dashboard/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: dashboard
description: Regenerate the interactive learning progress dashboard as an HTML file.
argument-hint: ""
allowed-tools: Read, Write, Glob, Grep
---

Generate an interactive progress dashboard at `progress/dashboard.html`.

## Steps

1. Read `progress/state.json` for all topic data
2. Scan `flashcards/` for card counts and review stats
3. Scan `knowledge/` for topic inventory
4. Read `progress/research-queue.json` for pending topics

## Dashboard Sections

Create a self-contained HTML file with inline CSS/JS:

### Overview Cards
- Total topics | Total flashcards | Review streak | Days active

### Topic Map
- Visual grid of all topics, grouped by domain
- Color-coded by mastery: red (beginner), yellow (intermediate), green (advanced), gold (mastered)
- Click to see topic details

### Review Status
- Cards due today / overdue / upcoming
- Accuracy trend chart (last 30 days)
- Weakest topics (lowest accuracy)

### Knowledge Graph
- Visual connection map (use SVG or canvas)
- Nodes = topics, edges = connections
- Node size = mastery level
- Hoverable for details

### Learning Timeline
- Activity heatmap (GitHub-style contribution graph)
- Daily study activity over past 90 days

### Research Queue
- Pre-researched topics ready to study
- Queued topics pending research

## Design

- Dark theme by default with light mode toggle
- Responsive layout
- Auto-refreshable (show last generated timestamp)
- Under 300KB total
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/dashboard/SKILL.md
git commit -m "feat: add /dashboard skill"
```

### Task 28: Create /teaching-material skill

**Files:**
- Create: `.claude/skills/teaching-material/SKILL.md`

- [ ] **Step 1: Write SKILL.md**

```markdown
---
name: teaching-material
description: Generate teaching materials (slides outline, workshop plan, or study guide) from your knowledge on a topic.
argument-hint: <domain/topic> [--format slides|workshop|guide]
allowed-tools: Read, Write, Glob, Grep
---

Create teaching materials for: $ARGUMENTS

## Steps

1. Read the knowledge file at `knowledge/<topic>.md`
2. Read related flashcards for key concepts to cover
3. Check connections for prerequisite ordering

## Output Formats

### Slides (default)
Write to `knowledge/<domain>/<topic>-slides.md`:
- Title slide
- Learning objectives (3-5 bullet points)
- One slide per major concept (heading + 3-5 bullets + speaker notes)
- Code examples on their own slides
- Summary slide with key takeaways
- Further reading slide

### Workshop
Write to `knowledge/<domain>/<topic>-workshop.md`:
- Workshop overview (duration, prerequisites, objectives)
- Sections with: explanation → demo → hands-on exercise
- Exercise descriptions with expected outputs
- Discussion questions
- Take-home challenges

### Study Guide
Write to `knowledge/<domain>/<topic>-study-guide.md`:
- Prerequisites
- Core concepts with explanations
- Practice problems with solutions
- Self-assessment checklist
- Recommended reading order for connected topics

## Detect format from $ARGUMENTS flags, default to slides.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/teaching-material/SKILL.md
git commit -m "feat: add /teaching-material skill"
```

---

## Phase 4: QMD Setup

### Task 29: Configure QMD collections and context

- [ ] **Step 1: Add knowledge collection**

```bash
cd /Users/hoangcong/myspace/my-library
qmd collection add ./knowledge --name my-library-knowledge --mask "**/*.md"
```

- [ ] **Step 2: Add flashcards collection**

```bash
qmd collection add ./flashcards --name my-library-flashcards --mask "**/*.md"
```

- [ ] **Step 3: Add context**

```bash
qmd context add qmd://my-library-knowledge "Personal learning knowledge base organized by domain — AI/ML, system design, programming, databases, and more"
qmd context add qmd://my-library-flashcards "Spaced repetition flashcards for knowledge review, SM-2 algorithm tracked"
```

- [ ] **Step 4: Verify setup**

```bash
qmd status
```

Expected: Two new collections listed with context descriptions.

- [ ] **Step 5: Initial index**

```bash
qmd update
```

---

## Phase 5: Final Setup

### Task 30: Initialize git and create .gitignore

- [ ] **Step 1: Create .gitignore**

```
# OS
.DS_Store

# Editor
*.swp
*.swo
*~

# Claude Code local
.claude/settings.local.json
.claude/agent-memory-local/
```

- [ ] **Step 2: Final commit with all files**

```bash
cd /Users/hoangcong/myspace/my-library
git add -A
git commit -m "feat: complete learning toolkit setup with skills, agents, and QMD integration"
```

- [ ] **Step 3: Verify everything works**

Run `/today` to verify the daily briefing skill loads and reads progress files correctly.

Expected output: A briefing showing empty state — no reviews due, no pre-researched topics, suggestion to run `/discover` or `/learn`.

---

## Execution Order Summary

| Phase | Tasks | Dependencies |
|-------|-------|-------------|
| 1: Infrastructure | 1-4 | None |
| 2: Agents | 5-13 | Phase 1 (references progress files and rules) |
| 3: Skills | 14-28 | Phase 2 (skills fork to agents) |
| 4: QMD | 29 | Phase 1 (needs knowledge/ and flashcards/ dirs) |
| 5: Final | 30 | All above |

Tasks within each phase are independent and can be executed in parallel.

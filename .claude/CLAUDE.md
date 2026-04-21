# My Library - Personal Learning Toolkit

A knowledge management and learning system powered by Claude Code skills, agents, and QMD.

## Project Structure

- `kb/topics/<topic-slug>/` — Each topic is a self-contained folder:
  - `article.mdx` — Knowledge content with interactive MDX components (EN). Ends with `## Cheatsheet`.
  - `article.vi.mdx` — Vietnamese version (optional).
  - `lesson.mdx` — Interactive exercises using MDX components (Quiz, Scenario, CodePlayground, TeachBack).
  - `flashcards.md` — Spaced repetition cards with SM-2 metadata.
  - `mindmap.json` — Node/edge data for ConceptMap component.
  - `story.mdx` / `story.vi.mdx` — Narrative learning with concept annotations (optional).
- Web app at root (`src/`, `astro.config.mjs`) — Astro 6 + React + shadcn/ui renders all content.
- `kb/journal/` — Daily learning logs and retrospectives.
- `kb/progress/` — State tracking (state.json, session-log.json, research-queue.json).
- `kb/evolution/` — Self-evolution system (observations.md, changelog.md).

## Learning Flow

```
Article → Mindmap → Lesson → Flashcards (daily review)
Acquire → Encode → Apply → Retain
```

## Key Commands

| Command | Purpose |
|---------|---------|
| `/today` | Daily briefing — what to review, learn, practice |
| `/learn <topic>` | Brainstorm first, then: research + notes + mindmap + lesson + flashcards |
| `/continue` | Resume where you left off |
| `/research <topic>` | Deep research only (produces article.mdx, no other materials) |
| `/review` | Spaced repetition review of due flashcards |
| `/interview <type>` | Mock interview (coding, behavioral, system-design, knowledge) |
| `/validate <topic>` | Verify accuracy of your notes |
| `/connect` | Find connections between topics, update connections.html |
| `/retro` | Weekly learning retrospective + evolution review |
| `/discover` | Suggest new topics based on your knowledge graph |
| `/blog <topic>` | Generate blog post from your notes |
| `/feynman <topic>` | Feynman technique test |
| `/lesson <topic>` | Create interactive MDX lesson |
| `/dashboard` | Regenerate visual progress dashboard |
| `/teaching-material <topic>` | Generate teaching materials |

## Available Agents

These agents are defined in `.claude/agents/` and MUST be used when their skills fork to them:

- **research-agent** — Deep research with notes, mindmaps, flashcards, and lessons
- **spaced-repetition** — SM-2 flashcard quiz sessions
- **knowledge-validator** — Fact-checks notes against web sources
- **connection-finder** — Discovers cross-topic relationships, updates connections.html
- **interview-simulator** — Mock coding, behavioral, system design interviews
- **learning-retrospective** — Weekly progress analysis + evolution review
- **topic-scout** — Suggests new topics to learn
- **auto-researcher** — Background pre-research from queue
- **progress-tracker** — Updates progress state (called by parent after agent work)

## Conventions

- All files use frontmatter format defined in `.claude/rules/knowledge-format.md`
- Topic folders use kebab-case slugs: `product-owner-mindset/`, `transformer-architecture/`
- Domain is a frontmatter field, not a folder: `domain: "product-management"`
- Article and lesson files are MDX with interactive components; mindmap data is JSON consumed by ConceptMap
- MDX components registered globally (Quiz, WhyPrompt, Diagram, CodePlayground, CompareTable, Scenario, TeachBack, Story, FlashcardDeck, ConceptMap)
- Progress files are JSON — agents update them directly after completing work
- All content is in English
- Subagents cannot nest — agents update kb/progress/state.json directly instead of dispatching progress-tracker

## Brainstorm Gate

Before creating any learning materials, the system MUST understand the user's context:
1. What role/context are you learning this for?
2. What do you already know about this topic?
3. What's your specific goal?
4. Desired depth/breadth?

Only after understanding context does research and content creation begin. This applies to `/learn` and `/research`.

## Self-Evolution Rules

- When receiving clear feedback → modify the relevant skill/rule/agent file immediately + log to `kb/evolution/changelog.md`
- When noticing an unclear pattern → log to `kb/evolution/observations.md`, wait for more data
- During `/retro` → review observations, batch-apply improvements if patterns are clear
- Never self-modify if the change could break a working workflow — ask user first
- Always log the reason for changes in changelog

## QMD Integration

- Collection "my-library-topics" indexes `kb/topics/` with pattern `**/*.{md,mdx}`
- Use QMD MCP tools or `qmd` CLI for searching knowledge base
- Always search QMD before creating new content to avoid duplicates
- Run `qmd update` after adding new files, `qmd embed` for vector search

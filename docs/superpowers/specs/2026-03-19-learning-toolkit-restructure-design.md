# Learning Toolkit Restructure — Design Spec

**Date**: 2026-03-19
**Status**: Approved (via conversation)

## Problem

The current type-based folder structure (`knowledge/`, `flashcards/`, `lessons/`) scatters a single topic across 3 directories. This makes it hard to see all materials for a topic, move/delete topics, and mentally connect materials. Additionally, the `/learn` skill runs research immediately without understanding user context, producing broad, shallow content.

## Design

### 1. Topic-Based Folder Structure

**Before:**
```
knowledge/career/product-owner-mindset.md
flashcards/career/product-owner-mindset.md
lessons/career/product-owner-mindset.html
```

**After:**
```
topics/<topic-slug>/
  note.md           — knowledge content (read to learn)
  mindmap.html      — interactive network graph (visualize structure)
  lesson.html       — interactive exercises, quizzes, animations
  flashcards.md     — spaced repetition cards (SM-2 metadata)
```

- Flat topic folders under `topics/` (no domain nesting)
- Domain is captured in `note.md` frontmatter `domain:` field (for QMD filtering)
- Each topic folder = self-contained learning unit
- `note.md` includes a `## Cheatsheet` section at the end for quick reference

### 2. Learning Flow

```
Note → Mindmap → Lesson → Flashcards (daily)
Acquire → Encode → Apply → Retain
```

### 3. Brainstorm Gate on /learn

Before research, the system MUST ask the user:
1. What's your role/context for learning this?
2. What do you already know?
3. What's your specific goal?
4. Desired depth?

Only after understanding context does research begin.

### 4. Self-Evolution System

```
evolution/
  observations.md   — append-only log of patterns noticed
  changelog.md      — record of self-modifications made
```

Rules added to CLAUDE.md:
- Clear feedback → modify relevant file immediately + log to changelog
- Unclear pattern → log to observations, wait for more data
- Never self-modify if change could break working workflows without user approval

### 5. Global Connections

- `topics/connections.html` — network graph showing cross-topic relationships
- Updated by `/connect` skill
- Nodes = topics, edges = connections from note frontmatter

### 6. QMD Collections

- Single collection `my-library-topics` pointing to `topics/` with `**/*.md`
- Replaces both `my-library-knowledge` and `my-library-flashcards`
- Context: "Personal learning topics — notes, flashcards, mind maps organized by topic"

### 7. Files to Update

| File | Change |
|------|--------|
| `.claude/CLAUDE.md` | Project structure, conventions, flow, evolution rules |
| `.claude/rules/knowledge-format.md` | New paths, naming, mindmap section, cheatsheet |
| `.claude/skills/learn/SKILL.md` | Add brainstorm gate before forking to agent |
| `.claude/skills/research/SKILL.md` | Update output paths |
| `.claude/skills/today/SKILL.md` | Update scan paths |
| `.claude/skills/review/SKILL.md` | Update flashcard paths |
| `.claude/skills/lesson/SKILL.md` | Update output paths |
| `.claude/skills/connect/SKILL.md` | Update paths, add connections.html |
| `.claude/skills/validate/SKILL.md` | Update paths |
| `.claude/skills/feynman/SKILL.md` | Update paths |
| `.claude/skills/continue/SKILL.md` | Update paths |
| `.claude/skills/discover/SKILL.md` | Update paths |
| `.claude/skills/blog/SKILL.md` | Update paths |
| `.claude/skills/dashboard/SKILL.md` | Update paths |
| `.claude/skills/teaching-material/SKILL.md` | Update paths |
| `.claude/skills/interview/SKILL.md` | Update paths |
| `.claude/skills/retro/SKILL.md` | Update paths, add evolution review |
| `.claude/agents/research-agent.md` | New output paths, add mindmap generation, brainstorm-aware |
| `.claude/agents/spaced-repetition.md` | New flashcard paths |
| `.claude/agents/knowledge-validator.md` | New note paths |
| `.claude/agents/connection-finder.md` | New paths, connections.html |
| `.claude/agents/interview-simulator.md` | New paths |
| `.claude/agents/learning-retrospective.md` | New paths, evolution review |
| `.claude/agents/topic-scout.md` | New paths |
| `.claude/agents/auto-researcher.md` | New paths |
| `.claude/agents/progress-tracker.md` | New paths |

### 8. Migration

- Move `knowledge/career/product-owner-mindset.md` → `topics/product-owner-mindset/note.md`
- Move `flashcards/career/product-owner-mindset.md` → `topics/product-owner-mindset/flashcards.md`
- Move `lessons/career/product-owner-mindset.html` → `topics/product-owner-mindset/lesson.html`
- Remove empty `knowledge/`, `flashcards/`, `lessons/` directories
- Generate `mindmap.html` for existing topic
- Reconfigure QMD collections

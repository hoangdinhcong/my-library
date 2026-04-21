# Evolution Changelog

Record of self-modifications made to skills, agents, rules, and configuration.

---

## 2026-03-19 — Major Restructure

**Trigger**: First learning session feedback from user

**Changes**:
- Restructured from type-based folders (`knowledge/`, `flashcards/`, `lessons/`) to topic-based folders (`topics/<slug>/`)
- Each topic now has 4 files: `note.md`, `mindmap.html`, `lesson.html`, `flashcards.md`
- Added brainstorm gate to `/learn` — must ask context questions before research
- Added self-evolution system (`evolution/`)
- Updated learning flow: Note → Mindmap → Lesson → Flashcards
- Updated all skills and agents to use new paths
- Added `## Cheatsheet` section requirement to notes
- Added scenario-based card types to flashcard format rules
- Added mindmap.html generation to research-agent

**Reason**: User found that immediate research without context produced broad, shallow, textbook-style content. Topic-based folders are more intuitive for managing learning materials.

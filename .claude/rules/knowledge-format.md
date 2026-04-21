# Topic File Formats

## Folder Structure

Each topic lives in `kb/topics/<topic-slug>/` with these files:

```
kb/topics/<topic-slug>/
  article.mdx        — knowledge content with interactive MDX components (EN)
  article.vi.mdx     — Vietnamese version (optional)
  lesson.mdx         — interactive exercises (Quiz, Scenario, CodePlayground, TeachBack)
  flashcards.md      — spaced repetition cards (SM-2 metadata)
  mindmap.json       — node/edge data for ConceptMap component
  story.mdx          — narrative learning with concept annotations (optional)
  story.vi.mdx       — Vietnamese story (optional)
```

## Article Files (`kb/topics/<slug>/article.mdx`)

Every note MUST have this frontmatter:

```yaml
---
title: "Topic Title"
domain: "<domain-name>"
tags: [tag1, tag2, tag3]
created: "YYYY-MM-DD"
updated: "YYYY-MM-DD"
sources:
  - "https://source-url-1"
  - "https://source-url-2"
connections:
  - "<related-topic-slug>"
status: "draft"  # draft | reviewed | validated
---
```

### Body Structure

1. `## Overview` — What is it? Why does it matter? (2-3 paragraphs)
2. `## Core Concepts` — Key ideas with explanations
3. `## How It Works` — Technical deep-dive, diagrams if helpful
4. `## Practical Applications` — Real-world usage, examples
5. `## Key Trade-offs` — Pros, cons, when to use/not use
6. `## Further Reading` — Links to authoritative sources
7. `## Cheatsheet` — Quick reference summary (bullet points, key formulas, commands)

Use `##` headings per major concept. Include code examples in fenced blocks with language tags.
Keep each file focused on ONE topic. If a topic is too broad, split into multiple topic folders.

## Mindmap Files (`kb/topics/<slug>/mindmap.json`)

JSON file with node/edge data consumed by the ConceptMap component:

```json
{
  "nodes": [
    { "id": "kebab-case-id", "label": "Concept Name", "group": "category" }
  ],
  "edges": [
    { "source": "node-id-1", "target": "node-id-2" }
  ]
}
```

- Node IDs are kebab-case slugs of the label
- Groups inferred from concept categories (core, input, output, etc.)
- Rendered by ConceptMap component in the Mindmap tab

## Lesson Files (`kb/topics/<slug>/lesson.mdx`)

MDX file with interactive exercises using these components (no import needed):

- `<Quiz>` with `<Option>` children — single-select comprehension tests
- `<Scenario>` with `<Decision>` and `<Outcome>` — branching decisions
- `<TeachBack concept="..." referenceAnswer="...">` — Feynman technique

Do NOT use `<CodePlayground>` in lessons — it renders as a static code block with no way to validate answers. Stick to Quiz (single-select) and Scenario (branching decisions) for interactive exercises.

Frontmatter: `title`, `topic` (slug), `domain`. Include 4-6 exercises per lesson, mixing Quiz and Scenario types.

### Quiz Component — How It Works in Astro MDX

Astro's MDX pipeline wraps component children into internal slot objects, so Quiz cannot parse `<Option>` as React elements. Instead:
- `<Option>` renders a hidden `<span data-quiz-option>` in the HTML
- Quiz renders children in a hidden container
- A self-hydrating inline script reads the option spans and builds interactive buttons

**Important:** Quiz only supports `type="multiple-choice"` (single-select, default). Do NOT use `type="free-recall"` — there is no way to validate free-text answers.

**Example:**
```mdx
<Quiz question="What happens when a container exceeds its memory limit?">
  <Option>Docker throttles it to use only the limit</Option>
  <Option>The allocation silently fails</Option>
  <Option correct>The kernel OOM killer terminates the container</Option>
  <Option>Docker swaps the excess to disk</Option>
</Quiz>
```

Rules:
- Always provide 3-5 options per quiz
- Exactly ONE option must have the `correct` flag
- Option text must be a simple string (no nested components or markdown)
- Escape bare `{` `}` and `<` in option text (MDX parser requirement)

## Available MDX Components

These components are registered globally (no import needed in MDX files):

| Component | Props | Purpose |
|-----------|-------|---------|
| `Quiz` | `question` + `<Option>` children (one with `correct` flag). Single-select only. | Active recall |
| `WhyPrompt` | `question`, `answer` | Collapsible "think about it" prompt (no text input) |
| `Diagram` | `steps`, `title?` | Flow visualization |
| `CodePlayground` | `lang`, `expectedOutput?`, `editable?` | Static code display (not for exercises) |
| `CompareTable` | `items[]`, `dimensions[]`, `data[][]` | Side-by-side comparison |
| `Scenario` | `title`, `context` + `Decision`/`Outcome` children | Branching decisions |
| `TeachBack` | `concept`, `referenceAnswer` | Feynman technique |
| `Story` | `title?`, `annotations?[]` | Narrative learning |
| `FlashcardDeck` | `topicSlug`, `cards?[]` | Spaced repetition |
| `FlashcardRecall` | `question`, `answer` | Anki-style flip card |
| `FlashcardMC` | `question`, `answer`, `options[]`, `correct` (1-based) | Multiple choice |
| `FlashcardTF` | `question`, `answer`, `correct` (boolean) | True/False |
| `FlashcardFillBlank` | `question`, `answer`, `blanks[]` | Fill in blanks |
| `FlashcardMatching` | `question`, `answer`, `pairs[]` ([term, def]) | Click-to-pair matching |
| `ConceptMap` | `nodes[]`, `edges[]`, `mode?` | Concept graph |

MDX note: escape bare `<` in prose as `&lt;` (MDX parser requirement).

## Flashcard Files (`kb/topics/<slug>/flashcards.md`)

Every flashcard file MUST have this header frontmatter:

```yaml
---
topic: "<topic-slug>"
domain: "<domain-name>"
created: "YYYY-MM-DD"
total_cards: <number>
---
```

Each card is a `### Card N` heading with SM-2 metadata:

```markdown
### Card 1
- ease: 2.5
- interval: 1
- next_review: "YYYY-MM-DD"
- repetitions: 0
- last_quality: null

Q: Clear, specific question
A: Concise but complete answer. Use code blocks if needed.
```

### Card Types

Cards can have a `Type:` field after SM-2 metadata. Default is `recall` (backward compatible).

**recall** (default) — Anki-style flip card:
```markdown
Q: What is X?
A: X is...
```

**multiple-choice** — Select from options:
```markdown
Type: multiple-choice
Q: Which of these is X?
A: Explanation of why B is correct.
Options:
- Option A
- Option B (correct)
- Option C
Correct: 2
```

**true-false** — Statement evaluation:
```markdown
Type: true-false
Q: Statement to evaluate.
A: Explanation of why true/false.
Correct: true
```

**fill-blank** — Complete the sentence:
```markdown
Type: fill-blank
Q: Docker uses ___ for filesystem layering.
A: Docker uses UnionFS (OverlayFS) for filesystem layering.
Blanks:
- UnionFS
```

**matching** — Pair terms with definitions:
```markdown
Type: matching
Q: Match components to purposes:
A: Full explanation of all pairs.
Pairs:
- Term A -> Definition A
- Term B -> Definition B
```

### Content Card Types (for variety in learning)

Mix these content patterns for effective learning:
- **Definition** — What is X? (basic recall)
- **Comparison** — How does X differ from Y? (discrimination)
- **Application** — When would you use X? Given scenario S, what do you do? (transfer)
- **Scenario** — Stakeholder wants X, data says Y, what's your decision? (judgment)
- **Gotcha** — What's a common mistake with X? (error prevention)

### SM-2 Fields

- **ease**: Easiness factor, starts at 2.5, min 1.3
- **interval**: Days until next review (1, 6, then ease * previous)
- **next_review**: ISO date for next scheduled review
- **repetitions**: Count of successful consecutive reviews
- **last_quality**: Last self-assessment 0-5 (0=blackout, 5=perfect)

## Naming Conventions

- Topic slugs use kebab-case: `product-owner-mindset`, `transformer-architecture`
- Domain names use kebab-case: `product-management`, `ai-ml`, `system-design`, `programming`, `databases`
- Domain is a metadata field in frontmatter, NOT a folder

## Cross-References

Link between topics using relative paths:
- "See also: [Attention Mechanisms](../transformer-architecture/article.mdx)"
- Update the `connections` frontmatter field when adding cross-references
- Connections are also visualized in `kb/topics/connections.html`

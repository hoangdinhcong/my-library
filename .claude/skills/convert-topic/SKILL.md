---
name: convert-topic
description: Use when converting a topic from old format (plain markdown, standalone HTML) to MDX with interactive learning components
argument-hint: <topic-slug>
---

# Convert Topic to MDX

Convert a single topic from the old format (article.mdx + lesson.mdx + mindmap.json) to MDX with interactive learning components.

## Input

The argument is a topic slug (folder name in `kb/topics/`).

## Pre-check

1. Check if `kb/topics/<slug>/article.mdx` already has MDX components (WhyPrompt, Quiz, Diagram, etc.):
   ```bash
   grep -l "WhyPrompt\|Quiz\|Diagram\|CodePlayground\|CompareTable\|Scenario\|TeachBack" kb/topics/<slug>/article.mdx
   ```
   If components found, report "Already converted" and stop.

2. Check what source files exist in the topic folder.

## Conversion Steps

### 1. article.mdx -- Enhance with interactive components

Read `kb/topics/<slug>/article.mdx`. Rewrite with components inserted:

- **WhyPrompt** after concept explanations in "Core Concepts" / "How It Works":
  ```mdx
  <WhyPrompt question="Why/How...?" answer="2-3 sentence explanation" />
  ```

- **Diagram** where sequential processes exist:
  ```mdx
  <Diagram steps="A -> B -> C" title="Process Name" />
  ```

- **Quiz** at end of major sections (4 options, 1 correct):
  ```mdx
  <Quiz question="...">
    <Option>wrong</Option>
    <Option correct>right</Option>
    <Option>wrong</Option>
    <Option>wrong</Option>
  </Quiz>
  ```

- **CodePlayground** for runnable code (JS/Python/Bash):
  ```mdx
  <CodePlayground lang="bash">commands</CodePlayground>
  ```

- **CompareTable** where comparisons exist:
  ```mdx
  <CompareTable items={["A","B"]} dimensions={["Feature 1"]} data={[["val1","val2"]]} />
  ```

Rules:
- Keep ALL existing markdown content unchanged
- Insert 3-6 components total (quality over quantity)
- Escape bare `<` in prose as `&lt;`
- No import statements (components registered globally)
- Frontmatter unchanged

### 2. article.vi.mdx -- Vietnamese version (if note.vi.md exists)

If `note.vi.md` exists, create `article.vi.mdx`:
- Same structure as EN article, same component positions
- Vietnamese text in component props (question, answer)
- Then remove `note.vi.md`

### 3. lesson.mdx -- Extract exercises from lesson.mdx

Read `lesson.mdx`, extract or generate 4-6 exercises:
- Mix: Quiz, Scenario, CodePlayground, TeachBack
- Frontmatter: `title: "<Topic> - Exercises"`, `topic: "<slug>"`, `domain: "<domain>"`
- Discard HTML/CSS/JS boilerplate
- If HTML too tangled, generate fresh exercises from article content

### 4. mindmap.json -- Extract graph from mindmap.json

Parse node/edge data from the vis.js/D3 JavaScript in mindmap.json. Output:
```json
{
  "nodes": [{ "id": "kebab-case", "label": "Name", "group": "category" }],
  "edges": [{ "source": "id1", "target": "id2" }]
}
```
If parsing fails, generate nodes/edges from article concepts.

### 5. story.vi.mdxx -- Wrap story (if story.vi.mdx exists)

Wrap in Story component with 3-5 concept annotations:
```mdx
---
title: "Story Title"
topic: "<slug>"
language: "vi"
---

<Story title="..." annotations={[
  { "term": "character", "concept": "Real Concept", "explanation": "How it maps" }
]}>

...unchanged story text...

</Story>
```

### 6. Verify build

```bash
bun run build
```

Fix any MDX parse errors (common: bare `<` needs `&lt;`, unclosed tags).

### 7. Remove old files

```bash
rm -f kb/topics/<slug>/article.mdx
rm -f kb/topics/<slug>/note.vi.md
rm -f kb/topics/<slug>/lesson.mdx
rm -f kb/topics/<slug>/mindmap.json
rm -f kb/topics/<slug>/story.vi.mdx
```

### 8. Commit

```bash
git add kb/topics/<slug>/
git commit -m "convert: <slug> to MDX format"
```

## Component Reference

Available MDX components (no import needed):

| Component | Props | Purpose |
|-----------|-------|---------|
| `Quiz` | `question`, `type?` + `Option` children (`correct` flag) | Comprehension test |
| `WhyPrompt` | `question`, `answer` | Elaborative interrogation |
| `Diagram` | `steps`, `title?` | Flow visualization |
| `CodePlayground` | `lang`, `expectedOutput?`, `editable?` | Runnable code |
| `CompareTable` | `items[]`, `dimensions[]`, `data[][]` | Side-by-side comparison |
| `Scenario` | `title`, `context` + `Decision`/`Outcome` children | Branching decisions |
| `TeachBack` | `concept`, `referenceAnswer` | Feynman technique |
| `Story` | `title?`, `annotations?[]` | Narrative learning |

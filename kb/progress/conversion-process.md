# Topic Conversion Process

## Overview

Converting old-format topics to MDX with interactive learning components.

## Queue File

`kb/progress/conversion-queue.json` tracks:
- `current_index`: Next topic to convert (0-indexed into queue array)
- `completed`: Array of successfully converted topic slugs
- `skipped`: Topics that failed or were intentionally skipped
- `queue`: Full ordered list of all topics

## Conversion Steps (per topic)

### 1. Pre-check
- If `article.mdx` already has MDX components (WhyPrompt, Quiz, Diagram, etc.), mark as completed and skip

### 2. article.mdx — Enhance with interactive components
Insert 3-6 components:
- `<WhyPrompt question="..." answer="..." />` — after concept explanations
- `<Diagram steps="A -> B -> C" title="..." />` — for sequential processes
- `<Quiz question="..."><Option>...</Option><Option correct>...</Option></Quiz>` — end of sections
- `<CodePlayground lang="...">code</CodePlayground>` — for runnable code
- `<CompareTable items={[...]} dimensions={[...]} data={[[...]]} />` — for comparisons

Rules:
- Keep ALL existing markdown content
- Escape bare `<` as `&lt;`
- No import statements needed

### 3. article.vi.mdx (if note.vi.md exists)
- Same structure, Vietnamese text in props
- Remove note.vi.md after

### 4. lesson.mdx — Convert exercises
- Extract/generate 4-6 exercises using Quiz, Scenario, TeachBack
- Discard HTML/CSS/JS boilerplate
- If too tangled, generate fresh from article content

### 5. mindmap.json — Extract graph data
Output format:
```json
{
  "nodes": [{ "id": "kebab-case", "label": "Name", "group": "category" }],
  "edges": [{ "source": "id1", "target": "id2" }]
}
```

### 6. story.vi.mdx (if exists)
Wrap in Story component with annotations

### 7. Vietnamese files (if exist)

**note.vi.md → article.vi.mdx:**
- Same structure as EN article, same component positions
- Vietnamese text in component props (question, answer)
- Remove note.vi.md after

**story.vi.md → story.vi.mdx:**
- Wrap in Story component with 3-5 concept annotations
- Annotations map story elements to real concepts
- Remove story.vi.md after

### 8. Update queue
- Add slug to `completed` array
- Increment `current_index`

## Batching

- **Build verification**: SKIPPED (for speed)
- **Commits**: Every 10 topics
- **Skipped topics**: Leave in skipped array, don't retry

## Running the Loop

```
/loop 1h use /convert-topic to convert old topic to new topic style and structure
```

This converts ~1 topic per hour, batching commits every 10.

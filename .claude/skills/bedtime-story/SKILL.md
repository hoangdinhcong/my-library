---
name: bedtime-story
description: Use when the user wants to create bedtime stories from learning topics — generates Vietnamese stories with AI concept explanations, suitable for reading to children while learning.
argument-hint: "[topic-slug | number-of-topics]"
allowed-tools: Read, Write, Glob, Grep, Agent
---

Create bedtime stories from learning topics. Each story embeds AI/tech concepts as metaphors, with an explanation section at the end for the reader's own learning.

## Parse Arguments

Interpret `$ARGUMENTS` as one of:

1. **A topic slug** (e.g., `transformer-architecture-attention-mechanisms`) — create story for that specific topic
2. **A number** (e.g., `3`) — suggest that many topics that don't have stories yet, let user choose
3. **Empty** — scan all topics without `story.vi.mdx`, list them, let user pick

## Defaults (fixed, do not ask)

- Language: Vietnamese
- Target audience: children 10+
- Story length: ~800-1200 words (~7-10 minutes reading)
- Style: auto-pick the best fit per topic (fantasy, sci-fi, everyday warmth, fable, adventure...)
- Explanation section: always included at end
- Tone: warm, gentle, slow-paced — suitable for bedtime reading

## Step 1: Identify Topics

If argument is a **topic slug**:
- Verify `kb/topics/<slug>/article.mdx` exists
- If not found, search `kb/topics/*/article.mdx` for fuzzy matches and suggest

If argument is a **number** or **empty**:
- Scan for topics that have `article.mdx` but NO `story.vi.mdx`
- List them with domain tags for user to pick
- Wait for user selection before proceeding

## Step 2: Read Source Material

For each selected topic, read `kb/topics/<slug>/article.mdx` to understand:
- Core concepts (what must be embedded in the story)
- Domain and connections
- Key terminology

Extract 3-5 core concepts that MUST appear as metaphors in the story.

## Step 3: Write Stories

For **1 topic**: write the story directly.

For **multiple topics**: launch parallel Agent workers (one per topic, model: sonnet) with the prompt template below.

### Story Prompt Template

For each topic, the Agent prompt must include:

```
Write a Vietnamese bedtime story file at `kb/topics/<slug>/story.vi.mdx`.

Requirements:
- ~800-1200 words, Vietnamese, for a child 10+
- Style: [auto-selected style and metaphor]
- Must embed these AI concepts naturally into the story:
  1. [concept 1 from article.mdx]
  2. [concept 2 from article.mdx]
  3. [concept 3 from article.mdx]
  4. [concept 4 from article.mdx]
  5. [concept 5 from article.mdx]
- Tone: warm, gentle, slow-paced — suitable for bedtime reading
- Structure: engaging opening → adventure/problem → resolution (embedding concepts) → gentle ending
- NO frontmatter, just a title with `#` and the story text
- End with a `---` separator, then a `## Giải mã câu chuyện — [Topic Name]` section containing:
  - A markdown table mapping each story metaphor to the real AI/tech concept with clear Vietnamese explanation
  - A bold **Tại sao quan trọng?** paragraph (2-3 sentences) explaining practical significance
- Title should be creative, not technical
```

## Step 4: Confirm Completion

After all stories are written, summarize:
- List of stories created with file paths
- Grouped by domain if multiple

Suggest: "Mở file để đọc thử, hoặc gọi `/bedtime-story` lại để tạo thêm."

## Story Quality Guidelines

- Each concept must be a **natural metaphor**, not a lecture — the child should enjoy the story without knowing it's about AI
- The explanation section is for the **parent/reader** to understand the mapping
- Avoid technical jargon in the story portion
- Use Vietnamese naturally — no forced English terms in the story
- Each story should have **distinct characters and setting** — avoid reusing the same character across stories
- The ending should be gentle and calming — this is a bedtime story

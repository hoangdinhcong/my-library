---
name: learn
description: Use when the user wants to learn a new topic end-to-end — brainstorms context first, then triggers research, note creation, mindmap, flashcards, and interactive lesson generation.
argument-hint: <topic>
allowed-tools: Read, Glob, Grep
---

## Brainstorm Gate

Before forking to the research agent, you MUST understand the user's context. Ask these questions one at a time:

1. **Role/context**: "What's your role or context for learning this? (e.g., career switch, deepening current skills, curiosity)"
2. **Existing knowledge**: "What do you already know about [topic]? (so I don't repeat what you know)"
3. **Goal**: "What's your specific goal? (e.g., apply at work, pass interview, understand fundamentals)"
4. **Depth**: "How deep do you want to go? (overview, working knowledge, or deep mastery)"

Collect answers, then summarize back: "Got it — I'll create materials focused on [summary]. Sound right?"

Wait for confirmation before proceeding.

## Research Phase

Once confirmed, fork to the research-agent with context:

```
context: fork
agent: research-agent
```

Pass to agent: `$ARGUMENTS` plus the user's context summary from brainstorming.

## After Completion

Ask the user:
"Materials ready! Your learning flow:
1. Read the note (`kb/topics/<slug>/article.mdx`)
2. Explore the mindmap (`open kb/topics/<slug>/mindmap.json`)
3. Do the interactive lesson (`open kb/topics/<slug>/lesson.mdx`)
4. Start daily flashcard review tomorrow (`/review`)"

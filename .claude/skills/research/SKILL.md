---
name: research
description: Use when the user wants to explore a topic in depth without committing to study it yet — produces comprehensive notes only, no flashcards or lessons.
argument-hint: <topic>
allowed-tools: Read, Glob, Grep
---

## Brainstorm Gate

Before forking to the research agent, ask the user:

1. **Context**: "What's your context for researching this?"
2. **Existing knowledge**: "What do you already know?"
3. **Focus**: "Any specific aspects you want to focus on?"

Collect answers, then fork.

## Research Phase

```
context: fork
agent: research-agent
```

Pass to agent: `$ARGUMENTS --no-flashcards --no-lesson --no-mindmap` plus the user's context summary.

## After Completion

Add to `kb/progress/research-queue.json` with status "researched".

Tell the user: "Research saved to `kb/topics/<slug>/article.mdx`. When you're ready to study, run `/learn <topic>` to generate mindmap, flashcards, and an interactive lesson."

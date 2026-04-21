---
name: discover
description: Use when the user asks "what should I learn next" or wants to find new topics — analyzes knowledge graph for gaps, adjacent subjects, and trending developments.
argument-hint: "[domain]"
context: fork
agent: topic-scout
---

Analyze the knowledge base in `kb/topics/` and suggest new topics to learn.

If a domain is specified, focus suggestions on that domain: $ARGUMENTS
Otherwise, suggest across all domains.

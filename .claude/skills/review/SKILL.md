---
name: review
description: Use when the user wants to review flashcards or practice recall — starts an interactive spaced repetition quiz session on due cards.
argument-hint: "[topic]"
context: fork
agent: spaced-repetition
---

Run a spaced repetition review session.

If a topic argument is provided, filter to flashcards in `kb/topics/<topic-slug>/flashcards.md`: $ARGUMENTS
Otherwise, scan all `kb/topics/*/flashcards.md` and review all due cards across all topics.

---
name: validate
description: Use when the user suspects notes are outdated, wants to fact-check their understanding, or hasn't validated a topic in a while.
argument-hint: <topic>
context: fork
agent: knowledge-validator
---

Validate the note file at: `kb/topics/$ARGUMENTS/article.mdx`

If exact path not found, search `kb/topics/` for matching topic folders.

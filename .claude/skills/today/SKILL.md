---
name: today
description: Use when starting a learning session or asking "what should I do today" — shows due reviews, pre-researched topics, and practice suggestions.
allowed-tools: Read, Glob, Grep, Bash
---

You are the daily briefing system for a personal learning toolkit.

## Steps

1. Read `kb/progress/state.json` for current learning state
2. Read `kb/progress/session-log.json` for last session context
3. Read `kb/progress/research-queue.json` for pre-researched topics
4. Scan `kb/topics/*/flashcards.md` for cards with `next_review <= today`
5. Check `kb/topics/*/article.mdx` for topics with `status: draft` that haven't been validated

## Output Format

Present a personalized daily briefing:

```
## Good morning! Here's your learning state:

### REVIEW (due today)
- X flashcards due across Y topics (est. Z min)
- [List topics with due card counts]
- [Flag any overdue cards or declining accuracy topics]

### READY TO LEARN (pre-researched)
- [List topics from research-queue with status: "researched"]
- [Show connection count and brief description for each]

### CONTINUE
- [Show last incomplete session from session-log.json if resumable]

### PRACTICE
- [Suggest mock interview if none done recently]
- [Suggest Feynman test for recently learned topics]
- [Suggest validation for old unvalidated notes]

### KNOWLEDGE HEALTH
- [Topics with declining accuracy]
- [Topics not reviewed in 14+ days]
- [Validation suggestions for old notes]
```

If the user has nothing due and nothing pre-researched, suggest running `/discover` to find new topics or `/learn <topic>` to start learning something new.

Keep the briefing concise — bullet points, not paragraphs.

---
name: continue
description: Use when the user says "continue", "where was I", or wants to resume an incomplete learning session — picks up review, research, or study from where they left off.
allowed-tools: Read, Glob, Edit
---

Resume the user's last learning session.

## Steps

1. Read `kb/progress/session-log.json`
2. Check `last_session`:
   - If `null`: "No previous session found. Try `/today` to see what's available."
   - If `resumable: false`: "Last session ([type] on [topic]) was completed. Try `/today` for what's next."
   - If `resumable: true`: Resume based on `type`:

### Resume Types

**review:**
- Read `resume_data.remaining_cards` from session log
- For each remaining card index, find the card in the flashcard file at `resume_data.flashcard_file` (path: `kb/topics/<slug>/flashcards.md`)
- Present cards one by one using the same SM-2 flow as the spaced-repetition agent
- After each card: show Q, wait for answer, show A, ask for quality rating (0-5), update card metadata
- Update `kb/progress/session-log.json` after completion or if user stops again

**research:**
- Show the partial research state: "You were researching [topic]. Notes saved so far: `kb/topics/<slug>/article.mdx`"
- Offer: "Continue researching, or start fresh?"

**lesson:**
- Show path to the lesson file: "Your lesson is at `kb/topics/<slug>/lesson.mdx`. Open it in a browser to continue."

3. Update `session-log.json` to reflect the resumed session.

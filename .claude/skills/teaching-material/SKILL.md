---
name: teaching-material
description: Use when the user wants to teach others or create structured learning content — generates slides, workshop plans, or study guides from existing knowledge notes.
argument-hint: <topic> [--format slides|workshop|guide]
allowed-tools: Read, Write, Glob, Grep
---

Create teaching materials for: $ARGUMENTS

## Steps

1. Read the note at `kb/topics/<slug>/article.mdx`
2. Read flashcards at `kb/topics/<slug>/flashcards.md` for key concepts to cover
3. Check connections for prerequisite ordering

## Output Formats

### Slides (default)
Write to `kb/topics/<slug>/<slug>-slides.md`:
- Title slide
- Learning objectives (3-5 bullet points)
- One slide per major concept (heading + 3-5 bullets + speaker notes)
- Code examples on their own slides
- Summary slide with key takeaways
- Further reading slide

### Workshop
Write to `kb/topics/<slug>/<slug>-workshop.md`:
- Workshop overview (duration, prerequisites, objectives)
- Sections with: explanation, demo, hands-on exercise
- Exercise descriptions with expected outputs
- Discussion questions
- Take-home challenges

### Study Guide
Write to `kb/topics/<slug>/<slug>-study-guide.md`:
- Prerequisites
- Core concepts with explanations
- Practice problems with solutions
- Self-assessment checklist
- Recommended reading order for connected topics

Detect format from flags in arguments, default to slides.

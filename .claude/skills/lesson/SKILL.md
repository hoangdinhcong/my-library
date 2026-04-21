---
name: lesson
description: Use when the user wants a visual, interactive explanation of a topic — creates a self-contained HTML page with animations, quizzes, and code playgrounds.
argument-hint: <topic>
allowed-tools: Read, Write, Glob, Grep
---

Create an interactive HTML lesson for: $ARGUMENTS

## Steps

1. Read the note at `kb/topics/$ARGUMENTS/article.mdx` for content
2. Read flashcards at `kb/topics/$ARGUMENTS/flashcards.md` for quiz questions
3. Design an interactive lesson

## Lesson Requirements

Create a single self-contained HTML file at `kb/topics/<slug>/lesson.mdx`:

- **Inline everything** — CSS in `<style>`, JS in `<script>`, no external dependencies
- **Responsive design** — works on desktop and mobile
- **Modern styling** — clean, readable, dark/light mode support
- **Interactive elements:**
  - Step-by-step walkthroughs (click to advance)
  - Animated diagrams that explain processes visually
  - Sliders/toggles to explore parameters
  - Embedded quizzes derived from flashcards
  - Code examples with syntax highlighting
  - Before/after comparisons where relevant
- **Navigation** — table of contents, progress indicator
- **Print-friendly** — @media print styles

## Design Principles

- Teach ONE concept per section
- Start simple, build complexity
- Every abstraction gets a concrete example
- Interactive elements should illuminate, not decorate
- Quiz questions test understanding, not memorization

## File Size

Aim for under 200KB. If the topic needs more, split into a multi-lesson series.

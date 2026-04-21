---
name: dashboard
description: Use when the user wants to visualize their learning progress — generates an interactive HTML dashboard with topic map, accuracy charts, connection graph, and activity heatmap.
disable-model-invocation: true
allowed-tools: Read, Write, Glob, Grep
---

Generate an interactive progress dashboard at `kb/progress/dashboard.html`.

## Steps

1. Read `kb/progress/state.json` for all topic data
2. Scan `kb/topics/*/flashcards.md` for card counts and review stats
3. Scan `kb/topics/*/article.mdx` for topic inventory
4. Read `kb/progress/research-queue.json` for pending topics

## Dashboard Sections

Create a self-contained HTML file with inline CSS/JS:

### Overview Cards
- Total topics | Total flashcards | Review streak | Days active

### Topic Map
- Visual grid of all topics, grouped by domain
- Color-coded by mastery: red (beginner), yellow (intermediate), green (advanced), gold (mastered)
- Click to see topic details

### Review Status
- Cards due today / overdue / upcoming
- Accuracy trend chart (last 30 days)
- Weakest topics (lowest accuracy)

### Knowledge Graph
- Visual connection map (use SVG or canvas)
- Nodes = topics, edges = connections
- Node size = mastery level
- Hoverable for details

### Learning Timeline
- Activity heatmap (GitHub-style contribution graph)
- Daily study activity over past 90 days

### Research Queue
- Pre-researched topics ready to study
- Queued topics pending research

## Design

- Dark theme by default with light mode toggle
- Responsive layout
- Auto-refreshable (show last generated timestamp)
- Under 300KB total

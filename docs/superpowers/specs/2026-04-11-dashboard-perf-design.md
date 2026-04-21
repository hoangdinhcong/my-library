# Dashboard Performance: Parallel Queries + Skeleton UI

**Date:** 2026-04-11
**Problem:** 1-2s delay navigating from settings to home due to 5 sequential DB queries blocking SSR
**Solution:** Move DB queries to a parallel API endpoint, render home shell instantly with skeleton states

## Architecture

```
Before:  Settings -> click Home -> SSR blocks on 5 serial DB queries -> render page
After:   Settings -> click Home -> SSR renders shell instantly -> client fetches /api/dashboard -> skeleton -> data
```

## Changes

### 1. New file: `src/pages/api/dashboard.ts`

Single GET endpoint that runs all 5 queries in parallel via `Promise.all()`:

```ts
// Queries (all run concurrently):
// 1. Due cards count
// 2. Total cards count  
// 3. Streak calculation (consecutive review days)
// 4. Recent topics with mastery + due cards (LIMIT 5)
// 5. Heatmap data (84 days of study minutes)
```

Response shape:

```ts
interface DashboardData {
  dueCount: number;
  totalCards: number;
  streak: number;
  recentTopics: { slug: string; title: string; domain: string; mastery: number; dueCards: number }[];
  heatmapData: { date: string; minutes: number }[];
}
```

Topic title/domain enrichment: the endpoint calls `getCollection('topics')` server-side to map slugs to titles/domains (same logic currently in index.astro lines 18-23).

Error handling: if DB fails, return `{ dueCount: 0, totalCards: 0, streak: 0, recentTopics: [], heatmapData: [] }` with 200 status (graceful degradation, same as current try/catch behavior).

### 2. Modify: `src/pages/index.astro`

Remove all DB queries from frontmatter (lines 39-113). Keep only:
- `getCollection('topics')` for `allTopics.length` (used in greeting text)
- Greeting/date logic

The greeting text changes from:
- `"You have ${totalDue} flashcards due and ${allTopics.length} topics to explore"`
to:
- `"You have ${allTopics.length} topics to explore. Let's build some knowledge."`

Due count moves entirely into StatsRow (shown after data loads).

Replace direct component rendering with a new `DashboardContent` client component that:
- Fetches `/api/dashboard` on mount
- Passes data (or undefined) to child components

### 3. New file: `src/components/dashboard/DashboardContent.tsx`

Client component that orchestrates data fetching:

```tsx
// On mount: fetch /api/dashboard
// While loading: render children with undefined data (triggers skeletons)
// On success: render children with real data
```

This component wraps: `StatsRow`, `RecentTopics`, `StudyHeatmap`.

`RecentActivity` and `DomainMastery` are currently mock data — they stay as-is, no change.

### 4. Modify: `src/components/dashboard/StatsRow.tsx`

Make all numeric props optional (`number | undefined`). When undefined, render skeleton placeholders:
- Animated pulse bars in place of numbers
- Same card layout, just placeholder content

### 5. Modify: `src/components/dashboard/RecentTopics.tsx`

Make `topics` prop optional (`RecentTopic[] | undefined`). When undefined, render 3 skeleton topic rows (pulse animated bars matching the card layout).

### 6. Modify: `src/components/dashboard/StudyHeatmap.tsx`

Already handles `data = []` gracefully. When `data` is undefined (loading), render the grid with all cells in neutral color + pulse animation.

## Skeleton Style

Use inline CSS with the existing `pulse` keyframe pattern. All skeletons use:
- `background: var(--bg-active)` as base
- CSS `animation: pulse 1.5s ease-in-out infinite` 
- Same dimensions as real content to prevent layout shift

Add the pulse keyframe to `global.css` if not already present:
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
```

## Files Summary

| File | Action |
|------|--------|
| `src/pages/api/dashboard.ts` | Create — parallel queries endpoint |
| `src/components/dashboard/DashboardContent.tsx` | Create — client-side data fetcher |
| `src/pages/index.astro` | Modify — remove DB queries, use DashboardContent |
| `src/components/dashboard/StatsRow.tsx` | Modify — add skeleton state |
| `src/components/dashboard/RecentTopics.tsx` | Modify — add skeleton state |
| `src/components/dashboard/StudyHeatmap.tsx` | Modify — add skeleton state |
| `src/styles/global.css` | Modify — add pulse keyframe if missing |

## What This Does NOT Change

- `RecentActivity` and `DomainMastery` — currently mock data, no DB dependency
- `AppShell`, `Sidebar`, `BaseLayout` — untouched
- Other pages/API routes — untouched
- DB schema or connection logic (`src/lib/db.ts`) — untouched

## Expected Result

- Navigation from any page to home: shell renders instantly (0ms perceived delay)
- Dashboard data appears after 200-500ms with smooth skeleton-to-content transition
- Neon cold start still takes ~500ms-1s on first hit, but user sees the page immediately with skeletons instead of a blank screen

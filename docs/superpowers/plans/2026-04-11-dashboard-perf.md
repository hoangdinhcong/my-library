# Dashboard Performance: Parallel Queries + Skeleton UI

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate 1-2s delay on home page navigation by parallelizing DB queries and rendering skeleton UI instantly.

**Architecture:** Move 5 sequential DB queries from index.astro SSR frontmatter into a single `/api/dashboard` endpoint that runs them in parallel via `Promise.all()`. Home page renders shell immediately with skeleton placeholders, then a client component fetches data and swaps skeletons for real content.

**Tech Stack:** Astro 6 SSR, React, Neon serverless PostgreSQL, `@neondatabase/serverless`

---

### Task 1: Add pulse keyframe to global.css

**Files:**
- Modify: `src/styles/global.css`

- [ ] **Step 1: Add pulse keyframe**

At the end of `src/styles/global.css`, add:

```css
/* Skeleton loading animation */
@keyframes skeleton-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
```

- [ ] **Step 2: Verify dev server renders correctly**

Run: `npm run dev` and open the home page. Nothing should visually change — this just adds the keyframe for later use.

- [ ] **Step 3: Commit**

```bash
git add src/styles/global.css
git commit -m "style: add skeleton-pulse keyframe animation"
```

---

### Task 2: Create `/api/dashboard` endpoint

**Files:**
- Create: `src/pages/api/dashboard.ts`

This endpoint runs all 5 home page queries in parallel. Follow the same pattern as existing API routes (e.g., `src/pages/api/flashcard/stats.ts`).

- [ ] **Step 1: Create the endpoint**

Create `src/pages/api/dashboard.ts`:

```ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '@/lib/db';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  try {
    const sql = getDb();

    // Run all queries in parallel
    const [dueResult, totalResult, streakRows, recentTopics, heatmapRows, allTopics] =
      await Promise.all([
        sql`SELECT count(*)::int AS count FROM flashcard_progress WHERE next_review <= CURRENT_DATE`,
        sql`SELECT count(*)::int AS count FROM flashcard_progress`,
        sql`
          SELECT DISTINCT created_at::date AS day
          FROM study_sessions
          WHERE session_type = 'review'
          ORDER BY day DESC
        `,
        sql`
          SELECT
            fp.topic_slug,
            count(*) FILTER (WHERE fp.next_review <= CURRENT_DATE)::int AS due_cards,
            count(*)::int AS total_cards,
            round(avg(fp.ease)::numeric, 2) AS avg_ease,
            round(100.0 * count(*) FILTER (WHERE fp.repetitions >= 3) / count(*))::int AS mastery
          FROM flashcard_progress fp
          GROUP BY fp.topic_slug
          ORDER BY due_cards DESC
          LIMIT 5
        `,
        sql`
          SELECT
            created_at::date AS date,
            (sum(duration_sec) / 60)::int AS minutes
          FROM study_sessions
          WHERE created_at >= CURRENT_DATE - 84
          GROUP BY created_at::date
        `,
        getCollection('topics'),
      ]);

    // Build topic slug -> title/domain map
    const topicMap = new Map(
      allTopics.map(t => {
        const slug = t.id.replace(/\/(article|note)$/, '');
        return [slug, { title: t.data.title, domain: t.data.domain }];
      })
    );

    // Calculate streak
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (const row of streakRows) {
      const day = new Date(row.day);
      day.setHours(0, 0, 0, 0);
      const dayDiff = Math.round((today.getTime() - day.getTime()) / 86400000);
      if (dayDiff === streak) streak++;
      else break;
    }

    // Enrich recent topics with title/domain
    const recentWithMeta = recentTopics.map(r => ({
      slug: r.topic_slug as string,
      title: topicMap.get(r.topic_slug as string)?.title ?? (r.topic_slug as string),
      domain: topicMap.get(r.topic_slug as string)?.domain ?? 'unknown',
      mastery: Number(r.mastery) || 0,
      dueCards: Number(r.due_cards) || 0,
    }));

    const heatmapData = heatmapRows.map(r => ({
      date: String(r.date),
      minutes: Number(r.minutes) || 0,
    }));

    return new Response(
      JSON.stringify({
        dueCount: dueResult[0]?.count ?? 0,
        totalCards: totalResult[0]?.count ?? 0,
        streak,
        recentTopics: recentWithMeta,
        heatmapData,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[GET /api/dashboard]', err);
    // Graceful degradation — return zeros so the UI renders with empty state
    return new Response(
      JSON.stringify({
        dueCount: 0,
        totalCards: 0,
        streak: 0,
        recentTopics: [],
        heatmapData: [],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
```

- [ ] **Step 2: Test the endpoint**

Run: `npm run dev`, then:
```bash
curl http://localhost:4321/api/dashboard | jq .
```

Expected: JSON response with `dueCount`, `totalCards`, `streak`, `recentTopics`, `heatmapData` fields.

- [ ] **Step 3: Commit**

```bash
git add src/pages/api/dashboard.ts
git commit -m "feat: add /api/dashboard endpoint with parallel queries"
```

---

### Task 3: Add skeleton states to StatsRow

**Files:**
- Modify: `src/components/dashboard/StatsRow.tsx`

Make all numeric props optional. When undefined, render skeleton placeholders.

- [ ] **Step 1: Update StatsRow to support loading state**

Replace the entire content of `src/components/dashboard/StatsRow.tsx` with:

```tsx
import { BookOpen, Clock, Flame, Link2 } from 'lucide-react';

interface StatsRowProps {
  topicCount: number;
  dueCount?: number;
  streak?: number;
  connectionsCount?: number;
}

const skeletonStyle: React.CSSProperties = {
  background: 'var(--bg-active)',
  borderRadius: '4px',
  animation: 'skeleton-pulse 1.5s ease-in-out infinite',
};

function SkeletonBlock({ width, height }: { width: string; height: string }) {
  return <div style={{ ...skeletonStyle, width, height }} />;
}

export function StatsRow({ topicCount, dueCount, streak, connectionsCount }: StatsRowProps) {
  const loading = dueCount === undefined;

  const stats = [
    {
      label: 'Topics Studied',
      value: topicCount,
      icon: BookOpen,
      color: 'var(--color-domain-ai)',
      trend: `+${Math.max(1, Math.floor(topicCount * 0.1))} this week`,
      alwaysLoaded: true,
    },
    {
      label: 'Cards Due',
      value: dueCount,
      icon: Clock,
      color: '#e89090',
      trend: dueCount !== undefined ? (dueCount > 0 ? 'Review now' : 'All caught up') : undefined,
      trendDown: (dueCount ?? 0) > 5,
      alwaysLoaded: false,
    },
    {
      label: 'Day Streak',
      value: streak !== undefined ? `${streak}d` : undefined,
      icon: Flame,
      color: 'var(--color-mastery-proficient)',
      trend: 'Keep it up!',
      alwaysLoaded: false,
    },
    {
      label: 'Connections',
      value: connectionsCount,
      icon: Link2,
      color: 'var(--text-accent)',
      trend: 'Knowledge graph',
      alwaysLoaded: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color, trend, trendDown, alwaysLoaded }) => (
        <div
          key={label}
          className="relative overflow-hidden rounded-2xl p-5"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            transition: '0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.borderColor = 'var(--border-warm)';
            el.style.boxShadow = 'var(--shadow-glow)';
            el.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.borderColor = 'var(--border)';
            el.style.boxShadow = 'none';
            el.style.transform = 'translateY(0)';
          }}
        >
          <span
            className="pointer-events-none absolute"
            style={{
              top: '-30px',
              right: '-30px',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--glow-warm)',
            }}
          />
          <span className="mb-3 block" style={{ fontSize: '20px' }}>
            <Icon size={20} style={{ color }} />
          </span>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: 500,
              color: 'var(--text-primary)',
              lineHeight: 1,
            }}
          >
            {loading && !alwaysLoaded ? (
              <SkeletonBlock width="48px" height="32px" />
            ) : (
              value
            )}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {label}
          </div>
          {loading && !alwaysLoaded ? (
            <div style={{ marginTop: '8px' }}>
              <SkeletonBlock width="64px" height="12px" />
            </div>
          ) : (
            trend && (
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  color: trendDown ? '#e89090' : 'var(--color-mastery-proficient)',
                  marginTop: '8px',
                }}
              >
                {trend}
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify skeleton renders**

Run dev server. The component should still render normally when all props are passed. We'll verify skeleton state after wiring up DashboardContent in Task 6.

- [ ] **Step 3: Commit**

```bash
git add src/components/dashboard/StatsRow.tsx
git commit -m "feat: add skeleton loading state to StatsRow"
```

---

### Task 4: Add skeleton state to RecentTopics

**Files:**
- Modify: `src/components/dashboard/RecentTopics.tsx`

Make `topics` prop optional. When undefined, render 3 skeleton rows.

- [ ] **Step 1: Update RecentTopics**

Replace the entire content of `src/components/dashboard/RecentTopics.tsx` with:

```tsx
import { getDomainColor, getDomainLabel } from '@/lib/domains';

interface RecentTopic {
  slug: string;
  title: string;
  domain: string;
  mastery: number;
  dueCards: number;
}

interface RecentTopicsProps {
  topics?: RecentTopic[];
}

const skeletonStyle: React.CSSProperties = {
  background: 'var(--bg-active)',
  borderRadius: '4px',
  animation: 'skeleton-pulse 1.5s ease-in-out infinite',
};

function SkeletonRow() {
  return (
    <div
      className="flex items-center gap-4"
      style={{
        padding: '12px 16px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
      }}
    >
      <span
        style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          flexShrink: 0,
          ...skeletonStyle,
        }}
      />
      <div className="flex-1 min-w-0">
        <div style={{ ...skeletonStyle, width: '60%', height: '14px', marginBottom: '6px' }} />
        <div style={{ ...skeletonStyle, width: '40%', height: '12px' }} />
      </div>
    </div>
  );
}

export function RecentTopics({ topics }: RecentTopicsProps) {
  if (topics === undefined) {
    return (
      <div className="flex flex-col gap-[10px]">
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[10px]">
      {topics.map(topic => {
        const domainColor = getDomainColor(topic.domain);
        const domainLabel = getDomainLabel(topic.domain);
        return (
          <a
            key={topic.slug}
            href={`/topics/${topic.slug}`}
            className="flex items-center gap-4"
            style={{
              padding: '12px 16px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              transition: 'var(--transition)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = 'var(--border-warm)';
              el.style.background = 'var(--bg-elevated)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = 'var(--border)';
              el.style.background = 'var(--bg-card)';
            }}
          >
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                flexShrink: 0,
                background: domainColor,
                color: domainColor,
                boxShadow: `0 0 8px ${domainColor}`,
              }}
            />
            <div className="flex-1 min-w-0">
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  marginBottom: '2px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {topic.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                {domainLabel} · Last reviewed 4 days ago
              </div>
            </div>
            {topic.dueCards > 0 && (
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--text-accent)',
                  background: 'var(--glow-warm)',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  whiteSpace: 'nowrap',
                }}
              >
                {topic.dueCards} cards
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/dashboard/RecentTopics.tsx
git commit -m "feat: add skeleton loading state to RecentTopics"
```

---

### Task 5: Add skeleton state to StudyHeatmap

**Files:**
- Modify: `src/components/dashboard/StudyHeatmap.tsx`

When `data` is `undefined` (as opposed to empty `[]`), render skeleton cells.

- [ ] **Step 1: Update StudyHeatmap**

Replace the entire content of `src/components/dashboard/StudyHeatmap.tsx` with:

```tsx
interface StudyHeatmapProps {
  data?: { date: string; minutes: number }[];
}

export function StudyHeatmap({ data }: StudyHeatmapProps) {
  const loading = data === undefined;
  const today = new Date();
  const cells: { date: string; level: 'none' | 'partial' | 'active' }[] = [];

  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];

    if (loading) {
      cells.push({ date: dateStr, level: 'none' });
    } else {
      const entry = data.find(e => e.date === dateStr);
      const minutes = entry?.minutes ?? 0;
      const level: 'none' | 'partial' | 'active' =
        minutes === 0 ? 'none' : minutes < 20 ? 'partial' : 'active';
      cells.push({ date: dateStr, level });
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        marginBottom: '16px',
      }}
    >
      <div className="flex flex-wrap gap-[3px]">
        {cells.map(cell => (
          <div
            key={cell.date}
            title={cell.date}
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '3px',
              background: loading
                ? 'var(--bg-active)'
                : cell.level === 'active'
                ? 'var(--text-accent)'
                : cell.level === 'partial'
                ? 'rgba(232, 196, 104, 0.35)'
                : 'var(--bg-active)',
              boxShadow: !loading && cell.level === 'active' ? '0 0 6px var(--glow-amber)' : 'none',
              transition: '0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'default',
              ...(loading ? { animation: 'skeleton-pulse 1.5s ease-in-out infinite' } : {}),
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.4)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
            }}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/dashboard/StudyHeatmap.tsx
git commit -m "feat: add skeleton loading state to StudyHeatmap"
```

---

### Task 6: Create DashboardContent client component

**Files:**
- Create: `src/components/dashboard/DashboardContent.tsx`

This component fetches `/api/dashboard` on mount and passes data to children.

- [ ] **Step 1: Create DashboardContent**

Create `src/components/dashboard/DashboardContent.tsx`:

```tsx
import { useEffect, useState } from 'react';
import { StatsRow } from './StatsRow';
import { RecentTopics } from './RecentTopics';
import { StudyHeatmap } from './StudyHeatmap';
import { RecentActivity } from './RecentActivity';
import { DomainMastery } from './DomainMastery';

interface DashboardData {
  dueCount: number;
  totalCards: number;
  streak: number;
  recentTopics: { slug: string; title: string; domain: string; mastery: number; dueCards: number }[];
  heatmapData: { date: string; minutes: number }[];
}

interface DashboardContentProps {
  topicCount: number;
  greeting: string;
  dateLabel: string;
}

export function DashboardContent({ topicCount, greeting, dateLabel }: DashboardContentProps) {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(setData)
      .catch(() => {
        // Graceful fallback — show zeros
        setData({ dueCount: 0, totalCards: 0, streak: 0, recentTopics: [], heatmapData: [] });
      });
  }, []);

  const dueCount = data?.dueCount;
  const subtitleText =
    dueCount !== undefined && dueCount > 0
      ? `You have ${dueCount} flashcards due and ${topicCount} topics to explore. Let's build some knowledge.`
      : `You have ${topicCount} topics to explore. Let's build some knowledge.`;

  return (
    <div className="mx-auto animate-screen-in" style={{ maxWidth: '1200px', padding: '32px 40px' }}>
      {/* Greeting header */}
      <div style={{ marginBottom: '32px' }}>
        <p
          style={{
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            marginBottom: '6px',
          }}
        >
          {dateLabel}
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '36px',
            fontWeight: 400,
            color: 'var(--text-primary)',
            lineHeight: 1.2,
          }}
        >
          {greeting},{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--text-accent)' }}>Cong</em>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '8px' }}>
          {data ? subtitleText : `You have ${topicCount} topics to explore. Let's build some knowledge.`}
        </p>
      </div>

      {/* Stats row */}
      <div className="stagger-in" style={{ marginBottom: '32px' }}>
        <StatsRow
          topicCount={topicCount}
          dueCount={data?.dueCount}
          streak={data?.streak}
          connectionsCount={data?.totalCards}
        />
      </div>

      {/* Due for Review section */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', marginTop: '28px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 500, color: 'var(--text-primary)' }}>
          Due for Review
        </h2>
        <a
          href="/review"
          style={{
            fontSize: '13px',
            color: 'var(--text-accent)',
            fontWeight: 500,
            padding: '6px 12px',
            borderRadius: '999px',
            border: '1px solid var(--border-warm)',
            transition: 'var(--transition)',
          }}
          onMouseOver={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--glow-warm)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
        >
          Start Session →
        </a>
      </div>
      <div className="stagger-in">
        <RecentTopics topics={data?.recentTopics.slice(0, 3)} />
      </div>

      {/* Bottom grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px', marginTop: '24px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Study Activity
            </h2>
          </div>
          <StudyHeatmap data={data?.heatmapData} />
          <RecentActivity />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', marginTop: 0 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Domain Mastery
            </h2>
          </div>
          <DomainMastery />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/dashboard/DashboardContent.tsx
git commit -m "feat: add DashboardContent client component with data fetching"
```

---

### Task 7: Rewire index.astro to use DashboardContent

**Files:**
- Modify: `src/pages/index.astro`

Remove all DB queries. Use DashboardContent as the single client component.

- [ ] **Step 1: Replace index.astro content**

Replace the entire content of `src/pages/index.astro` with:

```astro
---
export const prerender = false;

import BaseLayout from '@/layouts/BaseLayout.astro';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardContent } from '@/components/dashboard/DashboardContent';
import { getCollection } from 'astro:content';

const allTopics = await getCollection('topics');

const now = new Date();
const greeting = (() => {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
})();

const dateLabel = now.toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
});
---
<BaseLayout title="Home">
  <AppShell currentPath="/" client:load>
    <DashboardContent
      topicCount={allTopics.length}
      greeting={greeting}
      dateLabel={dateLabel}
      client:load
    />
  </AppShell>
</BaseLayout>
```

- [ ] **Step 2: Test the full flow**

Run: `npm run dev`

1. Open home page — should show skeleton placeholders that fill in after ~200-500ms
2. Navigate to settings, then back to home — should feel instant (shell renders immediately, data loads async)
3. Check browser dev tools Network tab — should see a single `/api/dashboard` fetch
4. Check no console errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: rewire home page to use client-side data fetching with skeleton UI"
```

---

### Task 8: Final verification

- [ ] **Step 1: Full navigation test**

Run dev server and test these flows:
1. Cold load of `/` — skeletons appear, data fills in
2. `/settings` -> click Home — instant shell, skeletons, data fills in
3. `/review` -> click Home — same behavior
4. `/topics/...` -> click Home — same behavior

- [ ] **Step 2: Check error handling**

Temporarily set an invalid `DATABASE_URL` in `.env`. The home page should still render with all zeros/empty states (no crash, no error screen).

- [ ] **Step 3: Type check**

Run: `npx astro check` (or `npm run build` if available)

Expected: No type errors.

- [ ] **Step 4: Commit any remaining fixes**

If any fixes were needed, commit them.

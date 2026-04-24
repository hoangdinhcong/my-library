import { useEffect, useState } from 'react';
import { HeroReviewCard } from './HeroReviewCard';
import { RecentTopics } from './RecentTopics';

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
      .catch(() => setData({ dueCount: 0, totalCards: 0, streak: 0, recentTopics: [], heatmapData: [] }));
  }, []);

  const recent = data?.recentTopics.slice(0, 5);

  return (
    <div className="mx-auto animate-screen-in" style={{ maxWidth: 720, padding: '40px 40px' }}>
      <p
        style={{
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--text-tertiary)',
          marginBottom: 6,
        }}
      >
        {dateLabel}
      </p>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 36,
          fontWeight: 400,
          color: 'var(--text-primary)',
          lineHeight: 1.2,
        }}
      >
        {greeting}, <em style={{ fontStyle: 'italic', color: 'var(--text-accent)' }}>Cong</em>
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 8 }}>
        {topicCount} topics in your library.
      </p>

      <div style={{ marginTop: 24 }}>
        <HeroReviewCard dueCount={data?.dueCount} streak={data?.streak} />
      </div>

      <div style={{ marginTop: 32 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            marginBottom: 10,
          }}
        >
          Recent
        </div>
        <RecentTopics topics={recent} />
      </div>

      <div style={{ marginTop: 28 }}>
        <a
          href="/stats"
          style={{
            fontSize: 13,
            color: 'var(--text-secondary)',
            textDecoration: 'underline',
            textUnderlineOffset: 3,
          }}
        >
          View stats & activity →
        </a>
      </div>
    </div>
  );
}

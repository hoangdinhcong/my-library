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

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

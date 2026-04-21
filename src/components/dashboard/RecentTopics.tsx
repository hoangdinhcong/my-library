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

import { Flame } from 'lucide-react';

interface HeroReviewCardProps {
  dueCount?: number;
  streak?: number;
  estimatedMinutes?: number;
}

export function HeroReviewCard({ dueCount, streak, estimatedMinutes }: HeroReviewCardProps) {
  if (dueCount === undefined) {
    return (
      <div
        style={{
          padding: 20,
          border: '1px solid var(--border)',
          borderRadius: 12,
          color: 'var(--text-tertiary)',
        }}
      >
        Loading...
      </div>
    );
  }

  if (dueCount === 0) {
    return (
      <div
        style={{
          padding: 20,
          border: '1px solid var(--border)',
          borderRadius: 12,
          background: 'var(--bg-card)',
        }}
      >
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          No cards due
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--text-primary)', marginTop: 4 }}>
          All caught up
        </div>
        <a
          href="/topics"
          style={{
            display: 'inline-block',
            marginTop: 12,
            fontSize: 13,
            color: 'var(--text-secondary)',
            textDecoration: 'underline',
            textUnderlineOffset: 3,
          }}
        >
          Browse topics →
        </a>
      </div>
    );
  }

  const minutes = estimatedMinutes ?? Math.max(5, Math.round(dueCount * 0.35));
  return (
    <a
      href="/review"
      aria-label={`Review ${dueCount} due cards`}
      style={{
        display: 'block',
        padding: 20,
        border: '1px solid var(--border-warm)',
        borderRadius: 12,
        background: 'var(--glow-warm)',
        textDecoration: 'none',
        transition: 'var(--transition)',
      }}
    >
      <div
        style={{
          fontSize: 12,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--text-accent)',
        }}
      >
        Ready when you are
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22,
          color: 'var(--text-primary)',
          marginTop: 4,
        }}
      >
        Review {dueCount} due cards
      </div>
      <div
        style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          marginTop: 6,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>~{minutes} min</span>
        {streak !== undefined && streak > 0 && (
          <>
            <span>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Flame size={12} /> {streak}-day streak
            </span>
          </>
        )}
      </div>
    </a>
  );
}

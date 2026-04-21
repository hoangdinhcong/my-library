import type { ReactNode } from 'react';

export type OutcomeQuality = 'optimal' | 'suboptimal' | 'poor';

export interface OutcomeProps {
  quality?: OutcomeQuality;
  children?: ReactNode;
}

const QUALITY_STYLES: Record<OutcomeQuality, { bg: string; border: string; color: string; label: string }> = {
  optimal: {
    bg: 'rgba(34,197,94,0.08)',
    border: 'var(--color-rating-good)',
    color: 'var(--color-rating-good)',
    label: 'Optimal',
  },
  suboptimal: {
    bg: 'rgba(245,158,11,0.08)',
    border: 'var(--color-rating-hard)',
    color: 'var(--color-rating-hard)',
    label: 'Suboptimal',
  },
  poor: {
    bg: 'rgba(239,68,68,0.08)',
    border: 'var(--color-rating-again)',
    color: 'var(--color-rating-again)',
    label: 'Poor',
  },
};

export function Outcome({ quality = 'suboptimal', children }: OutcomeProps) {
  const s = QUALITY_STYLES[quality];
  return (
    <div
      data-outcome=""
      style={{
        display: 'none',
        marginTop: '0.75rem',
        padding: '0.875rem 1rem',
        borderRadius: '8px',
        background: s.bg,
        border: `1px solid ${s.border}`,
      }}
    >
      <span
        style={{
          display: 'inline-block',
          fontSize: '11px',
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: s.color,
          marginBottom: '0.5rem',
        }}
      >
        {s.label}
      </span>
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.875rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
        }}
      >
        {children}
      </div>
    </div>
  );
}

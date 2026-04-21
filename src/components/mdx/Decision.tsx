import type { ReactNode } from 'react';

export interface DecisionProps {
  label: string;
  children?: ReactNode;
}

export function Decision({ label, children }: DecisionProps) {
  return (
    <div
      data-decision=""
      style={{
        borderRadius: '8px',
        border: '1px solid var(--border)',
        background: 'var(--bg-elevated)',
        overflow: 'hidden',
        transition: 'opacity 0.2s',
      }}
    >
      <button
        data-decision-btn=""
        style={{
          display: 'block',
          width: '100%',
          padding: '0.75rem 1rem',
          textAlign: 'left',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          fontWeight: 500,
          color: 'var(--text-primary)',
          transition: 'color 0.15s',
        }}
      >
        {label}
      </button>
      <div style={{ padding: '0 1rem 0' }}>
        {children}
      </div>
    </div>
  );
}

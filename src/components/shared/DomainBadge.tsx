import { getDomainColor, getDomainLabel } from '@/lib/domains';

interface DomainBadgeProps {
  domain: string;
  size?: 'sm' | 'md';
}

export function DomainBadge({ domain, size = 'sm' }: DomainBadgeProps) {
  const color = getDomainColor(domain);
  const label = getDomainLabel(domain);

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: 'var(--font-body)',
        fontSize: size === 'sm' ? '10px' : '11px',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: color,
        backgroundColor: `${color}18`,
        border: `1px solid ${color}35`,
        padding: size === 'sm' ? '3px 8px' : '4px 12px',
        borderRadius: '6px',
        lineHeight: 1.4,
      }}
    >
      {label}
    </span>
  );
}

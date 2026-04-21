import { ALL_DOMAINS } from '@/lib/domains';

interface DomainFilterProps {
  selected: string | null;
  onSelect: (domain: string | null) => void;
  topicCounts: Record<string, number>;
}

export function DomainFilter({ selected, onSelect, topicCounts }: DomainFilterProps) {
  const chipStyle = (isActive: boolean) => ({
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 500,
    letterSpacing: '0.02em',
    border: '1px solid var(--border)',
    color: isActive ? 'var(--text-accent)' : 'var(--text-secondary)',
    background: isActive ? 'var(--glow-warm)' : 'transparent',
    borderColor: isActive ? 'var(--border-glow)' : 'var(--border)',
    whiteSpace: 'nowrap' as const,
    transition: 'var(--transition)',
    cursor: 'pointer',
  });

  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '24px',
        overflowX: 'auto',
        paddingBottom: '4px',
        scrollbarWidth: 'none' as const,
      }}
    >
      <button
        onClick={() => onSelect(null)}
        style={chipStyle(selected === null)}
        onMouseEnter={e => {
          if (selected !== null) {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-warm)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
          }
        }}
        onMouseLeave={e => {
          if (selected !== null) {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
          }
        }}
      >
        All
      </button>
      {ALL_DOMAINS.filter(d => (topicCounts[d.slug] ?? 0) > 0).map(domain => {
        const isActive = selected === domain.slug;
        return (
          <button
            key={domain.slug}
            onClick={() => onSelect(domain.slug)}
            style={chipStyle(isActive)}
            onMouseEnter={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-warm)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
              }
            }}
          >
            {domain.label} ({topicCounts[domain.slug]})
          </button>
        );
      })}
    </div>
  );
}

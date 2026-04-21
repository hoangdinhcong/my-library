import { ALL_DOMAINS } from '@/lib/domains';

// Mock mastery data per domain — replaced by real data in Plan 3
const MOCK_MASTERY: Record<string, number> = {
  'ai-ml': 72,
  'devops': 45,
  'finance': 60,
  'lifestyle': 30,
  'system-design': 55,
  'product-management': 80,
  'programming': 65,
  'career': 40,
};

export function DomainMastery() {
  const domains = ALL_DOMAINS.filter(d => MOCK_MASTERY[d.slug] !== undefined);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <div className="flex flex-col gap-4">
        {domains.map(domain => {
          const pct = MOCK_MASTERY[domain.slug] ?? 0;
          return (
            <div key={domain.slug}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: domain.color,
                      flexShrink: 0,
                    }}
                  />
                  {domain.label}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--text-tertiary)',
                    minWidth: '32px',
                    textAlign: 'right',
                  }}
                >
                  {pct}%
                </span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'var(--bg-active)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: domain.color,
                    borderRadius: '2px',
                    transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

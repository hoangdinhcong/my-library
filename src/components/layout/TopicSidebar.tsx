import { ALL_DOMAINS } from '@/lib/domains';
import type { TopicMeta } from '@/lib/types';

interface TopicSidebarProps {
  topics: TopicMeta[];
  currentSlug?: string;
}

export function TopicSidebar({ topics, currentSlug }: TopicSidebarProps) {
  const byDomain = new Map<string, TopicMeta[]>();
  for (const topic of topics) {
    const list = byDomain.get(topic.domain) ?? [];
    list.push(topic);
    byDomain.set(topic.domain, list);
  }

  return (
    <aside
      className="hidden w-60 shrink-0 overflow-y-auto lg:block"
      style={{
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)',
        padding: '24px 16px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {ALL_DOMAINS.filter(d => byDomain.has(d.slug)).map(domain => (
        <div key={domain.slug} className="mb-5">
          {/* Section label */}
          <h3
            style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-tertiary)',
              padding: '0 12px 6px',
            }}
          >
            {domain.label}
          </h3>
          {byDomain.get(domain.slug)!.map(topic => {
            const active = currentSlug === topic.slug;
            return (
              <a
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="relative block rounded-md"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  fontSize: '14px',
                  fontWeight: active ? 500 : 400,
                  color: active ? 'var(--text-accent)' : 'var(--text-secondary)',
                  background: active ? 'var(--glow-warm)' : 'transparent',
                  borderRadius: '6px',
                  transition: '0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-hover)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)';
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)';
                  }
                }}
              >
                {active && (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '3px',
                      height: '20px',
                      background: domain.color,
                      borderRadius: '0 2px 2px 0',
                    }}
                  />
                )}
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: domain.color,
                    flexShrink: 0,
                    boxShadow: active ? `0 0 6px ${domain.color}` : 'none',
                  }}
                />
                <span style={{ flex: 1, lineHeight: 1.4 }}>{topic.title}</span>
              </a>
            );
          })}
        </div>
      ))}
    </aside>
  );
}

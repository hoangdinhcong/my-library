import { getDomainColor } from '@/lib/domains';

interface TOCItem {
  depth: number;
  slug: string;
  text: string;
}

interface TopicMeta {
  slug: string;
  domain: string;
}

interface TOCSidebarProps {
  headings: TOCItem[];
  connections: string[];
  sources?: string[];
  topicMetas?: TopicMeta[];
}

export function TOCSidebar({ headings, connections, sources = [], topicMetas = [] }: TOCSidebarProps) {
  const domainBySlug = new Map(topicMetas.map(t => [t.slug, t.domain]));
  const filteredHeadings = headings.filter(h => h.depth <= 3);

  return (
    <aside
      className="hidden shrink-0 xl:block"
      style={{
        width: '260px',
        padding: '32px 0',
        position: 'sticky',
        top: '0',
        maxHeight: '100vh',
        overflowY: 'auto',
      }}
    >
      <div className="flex flex-col gap-5">

        {/* On this page — always first */}
        {filteredHeadings.length > 0 && (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '16px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              On this page
            </h3>
            <nav className="space-y-1">
              {filteredHeadings.map(h => (
                <a
                  key={h.slug}
                  href={`#${h.slug}`}
                  style={{
                    display: 'block',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    paddingLeft: `${(h.depth - 2) * 12}px`,
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-accent)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)';
                  }}
                >
                  {h.text}
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* Connected Topics */}
        {connections.length > 0 && (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '16px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              Connected Topics
            </h3>
            <nav>
              {connections.map(slug => {
                const domain = domainBySlug.get(slug);
                const dotColor = domain ? getDomainColor(domain) : 'var(--text-accent)';
                return (
                  <a
                    key={slug}
                    href={`/topics/${slug}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px',
                      margin: '0 -8px',
                      borderRadius: '6px',
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      transition: 'var(--transition)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-hover)';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)';
                      const dot = e.currentTarget.querySelector('.connection-dot') as HTMLSpanElement | null;
                      if (dot) dot.style.boxShadow = `0 0 6px ${dotColor}`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                      (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)';
                      const dot = e.currentTarget.querySelector('.connection-dot') as HTMLSpanElement | null;
                      if (dot) dot.style.boxShadow = 'none';
                    }}
                  >
                    <span
                      className="connection-dot"
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: dotColor,
                        flexShrink: 0,
                        transition: 'box-shadow var(--transition)',
                      }}
                    />
                    {slug.replace(/-/g, ' ')}
                  </a>
                );
              })}
            </nav>
          </div>
        )}

        {/* Sources */}
        {sources.length > 0 && (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '16px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              Sources
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {sources.map((url, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-accent)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {url.replace(/^https?:\/\//, '')}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

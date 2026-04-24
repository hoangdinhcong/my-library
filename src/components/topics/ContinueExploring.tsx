import type { TopicMeta } from '@/lib/types';
import { getDomainColor, getDomainLabel } from '@/lib/domains';

interface ContinueExploringProps {
  connections?: string[];
  sources?: string[];
  created?: string;
  updated?: string;
  storyHref?: string;
  topicMetas?: TopicMeta[];
}

export function ContinueExploring({
  connections = [],
  sources = [],
  created,
  updated,
  storyHref,
  topicMetas = [],
}: ContinueExploringProps) {
  const hasConnections = connections.length > 0;
  const hasSources = sources.length > 0;

  if (!hasConnections && !hasSources && !storyHref) {
    return null;
  }

  const byslug = new Map(topicMetas.map(t => [t.slug, t]));

  return (
    <section
      style={{
        marginTop: 40,
        paddingTop: 24,
        borderTop: '1px solid var(--border)',
      }}
    >
      {hasConnections && (
        <>
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-tertiary)',
              marginBottom: 10,
            }}
          >
            Continue exploring
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 10,
              marginBottom: 16,
            }}
            className="sm:grid-cols-3"
          >
            {connections.map(slug => {
              const meta = byslug.get(slug);
              const title = meta?.title ?? slug.replace(/-/g, ' ');
              const domain = meta?.domain ?? 'general';
              return (
                <a
                  key={slug}
                  href={`/topics/${slug}`}
                  style={{
                    display: 'block',
                    padding: 12,
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    textDecoration: 'none',
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-hover)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: getDomainColor(domain),
                    }}
                  >
                    {getDomainLabel(domain)}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 14,
                      color: 'var(--text-primary)',
                      marginTop: 2,
                    }}
                  >
                    {title}
                  </div>
                </a>
              );
            })}
          </div>
        </>
      )}

      {storyHref && (
        <div style={{ marginBottom: 16 }}>
          <a
            href={storyHref}
            style={{
              fontSize: 13,
              color: 'var(--text-secondary)',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
            }}
          >
            Read as story →
          </a>
        </div>
      )}

      {hasSources && (
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.8 }}>
          <span style={{ letterSpacing: '0.1em' }}>SOURCES ·</span>{' '}
          {sources.map((url, i) => (
            <span key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)' }}
              >
                {url.replace(/^https?:\/\//, '')}
              </a>
              {i < sources.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
      )}

      {(created || updated) && (
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 8 }}>
          {created && <span>Created {created}</span>}
          {created && updated && <span> · </span>}
          {updated && <span>Updated {updated}</span>}
        </div>
      )}
    </section>
  );
}

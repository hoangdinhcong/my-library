import { useState, useMemo, useEffect } from 'react';
import { TopicCard } from './TopicCard';
import { DomainFilter } from './DomainFilter';
import { SearchBar } from './SearchBar';

interface TopicData {
  slug: string;
  title: string;
  domain: string;
  tags: string[];
  status: string;
  excerpt?: string;
  hasVi?: boolean;
}

interface TopicGridProps {
  topics: TopicData[];
  totalCount?: number;
  domainCount?: number;
}

function getInitialParams() {
  if (typeof window === 'undefined') return { search: '', domain: null as string | null };
  const params = new URLSearchParams(window.location.search);
  return {
    search: params.get('q') ?? '',
    domain: params.get('domain') ?? null,
  };
}

export function TopicGrid({ topics, totalCount, domainCount }: TopicGridProps) {
  const [search, setSearch] = useState(() => getInitialParams().search);
  const [domain, setDomain] = useState<string | null>(() => getInitialParams().domain);

  // Sync filter state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (domain) params.set('domain', domain);
    const qs = params.toString();
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    history.replaceState(null, '', url);
  }, [search, domain]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of topics) counts[t.domain] = (counts[t.domain] ?? 0) + 1;
    return counts;
  }, [topics]);

  const filtered = useMemo(() => {
    return topics.filter(t => {
      if (domain && t.domain !== domain) return false;
      if (search) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.tags.some(tag => tag.toLowerCase().includes(q));
      }
      return true;
    });
  }, [topics, search, domain]);

  return (
    <div>
      {/* Header row: title left, search right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '28px',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '32px',
              fontWeight: 400,
              color: 'var(--text-primary)',
            }}
          >
            The Catalogue
          </h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '14px', marginTop: '4px' }}>
            {totalCount ?? topics.length} topics across {domainCount ?? 0} domains
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Domain filters */}
      <DomainFilter selected={domain} onSelect={setDomain} topicCounts={topicCounts} />

      {/* Topic grid — fluid auto-fill */}
      <div
        className="stagger-in"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map(t => {
          // Deterministic mock values per slug so SSR and client match
          let h = 2166136261;
          for (let i = 0; i < t.slug.length; i++) {
            h = (h ^ t.slug.charCodeAt(i)) >>> 0;
            h = (h * 16777619) >>> 0;
          }
          return (
            <TopicCard
              key={t.slug}
              slug={t.slug}
              title={t.title}
              domain={t.domain}
              tags={t.tags}
              status={t.status}
              excerpt={t.excerpt}
              hasVi={t.hasVi}
              mastery={h % 100}
              dueCards={h % 8}
            />
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="py-12 text-center" style={{ color: 'var(--text-tertiary)' }}>
          No topics found. Try a different search.
        </div>
      )}
    </div>
  );
}

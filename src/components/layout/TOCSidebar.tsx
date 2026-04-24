import { useEffect, useState } from 'react';

interface TOCItem {
  depth: number;
  slug: string;
  text: string;
}

interface TOCSidebarProps {
  headings: TOCItem[];
  headingsVi?: TOCItem[];
  // Kept for backward compatibility — ignored.
  connections?: string[];
  sources?: string[];
  topicMetas?: unknown;
}

export function TOCSidebar({ headings, headingsVi }: TOCSidebarProps) {
  const [language, setLanguage] = useState<'en' | 'vi'>('en');

  useEffect(() => {
    const saved = (typeof window !== 'undefined' && window.localStorage.getItem('language')) || 'en';
    setLanguage(saved === 'vi' ? 'vi' : 'en');

    function onStorage(e: StorageEvent) {
      if (e.key === 'language' && e.newValue) {
        setLanguage(e.newValue === 'vi' ? 'vi' : 'en');
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const useVi = language === 'vi' && headingsVi && headingsVi.length > 0;
  const source = useVi ? headingsVi! : headings;
  const filtered = source.filter(h => h.depth <= 3);
  if (filtered.length === 0) return null;

  return (
    <aside
      className="hidden shrink-0 xl:block"
      style={{
        width: '200px',
        padding: '32px 0 32px 16px',
        position: 'sticky',
        top: 0,
        maxHeight: '100vh',
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          fontSize: 10,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--text-tertiary)',
          marginBottom: 10,
        }}
      >
        On this page
      </div>
      <nav>
        {filtered.map(h => (
          <a
            key={h.slug}
            href={`#${h.slug}`}
            style={{
              display: 'block',
              fontSize: 13,
              color: 'var(--text-secondary)',
              paddingLeft: `${(h.depth - 2) * 10}px`,
              lineHeight: 1.7,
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
    </aside>
  );
}

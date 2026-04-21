interface TabDef {
  key: string;
  label: string;
  href: string;
  available: boolean;
}

interface TabBarProps {
  slug: string;
  currentTab: string;
  availableTabs: Record<string, boolean>;
}

export function TabBar({ slug, currentTab, availableTabs = {} }: TabBarProps) {
  const tabs: TabDef[] = [
    { key: 'article', label: 'Article', href: `/topics/${slug}`, available: true },
    { key: 'lesson', label: 'Lesson', href: `/topics/${slug}/lesson`, available: !!availableTabs.lesson },
    { key: 'flashcards', label: 'Flashcards', href: `/topics/${slug}/flashcards`, available: !!availableTabs.flashcards },
    { key: 'mindmap', label: 'Mindmap', href: `/topics/${slug}/mindmap`, available: !!availableTabs.mindmap },
    { key: 'story', label: 'Story', href: `/topics/${slug}/story`, available: !!availableTabs.story },
  ];

  return (
    <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: '28px' }}>
      {tabs.map(tab => {
        const active = tab.key === currentTab;
        if (!tab.available) {
          return (
            <span
              key={tab.key}
              style={{
                padding: '12px 20px',
                fontSize: '14px',
                color: 'var(--text-tertiary)',
                opacity: 0.5,
                cursor: 'default',
              }}
            >
              {tab.label}
            </span>
          );
        }
        return (
          <a
            key={tab.key}
            href={tab.href}
            style={{
              padding: '12px 20px',
              fontSize: '14px',
              fontWeight: active ? 500 : 400,
              color: active ? 'var(--text-accent)' : 'var(--text-secondary)',
              position: 'relative',
              textDecoration: 'none',
              transition: 'var(--transition)',
            }}
          >
            {tab.label}
            {active && (
              <span style={{
                position: 'absolute',
                bottom: '-1px',
                left: 0,
                right: 0,
                height: '2px',
                background: 'var(--text-accent)',
                borderRadius: '1px 1px 0 0',
              }} />
            )}
          </a>
        );
      })}
    </div>
  );
}

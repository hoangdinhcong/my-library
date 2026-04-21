import { Home, BookOpen, Brain, Network } from 'lucide-react';

interface BottomNavProps {
  currentPath: string;
}

const TABS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/topics', icon: BookOpen, label: 'Topics' },
  { href: '/review', icon: Brain, label: 'Review' },
  { href: '/graph', icon: Network, label: 'Graph' },
];

export function BottomNav({ currentPath }: BottomNavProps) {
  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-20 flex lg:hidden"
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {TABS.map(({ href, icon: Icon, label }) => {
        const active = isActive(href);
        return (
          <a
            key={href}
            href={href}
            className="relative flex flex-1 flex-col items-center gap-0.5 py-3"
            style={{
              color: active ? 'var(--text-accent)' : 'var(--text-tertiary)',
              fontSize: '10px',
              fontWeight: active ? 500 : 400,
              letterSpacing: '0.04em',
              transition: '0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {active && (
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b"
                style={{ width: '24px', height: '2px', background: 'var(--text-accent)' }}
              />
            )}
            <Icon size={20} />
            {label}
          </a>
        );
      })}
    </nav>
  );
}

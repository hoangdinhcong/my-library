import { Home, BookOpen, Brain, Network } from 'lucide-react';
import { ProfileMenu } from './ProfileMenu';

interface SidebarProps {
  currentPath: string;
  dueCount?: number;
}

const NAV_ITEMS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/topics', icon: BookOpen, label: 'Topics' },
  { href: '/review', icon: Brain, label: 'Review' },
  { href: '/graph', icon: Network, label: 'Graph' },
] as const;

export function Sidebar({ currentPath, dueCount = 0 }: SidebarProps) {
  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  return (
    <nav
      className="fixed left-0 top-0 z-20 hidden h-full flex-col lg:flex"
      style={{
        width: '260px',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border)',
        padding: '24px 16px',
        overflowY: 'auto',
      }}
    >
      {/* Logo */}
      <a
        href="/"
        className="mb-7 flex items-center gap-3"
        style={{ padding: '4px 8px' }}
      >
        <span
          className="flex items-center justify-center rounded-md shrink-0"
          style={{
            width: '36px',
            height: '36px',
            background: 'linear-gradient(135deg, #e8c468 0%, #c4a0f5 100%)',
            color: '#0c0e14',
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            borderRadius: '6px',
          }}
        >
          A
        </span>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          Athenaeum
        </div>
      </a>

      {/* Nav items (no section labels, no badges, no Settings) */}
      <div className="flex flex-col gap-0.5 flex-1">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = isActive(href);
          const showDueDot = href === '/review' && dueCount > 0;
          return (
            <a
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className="relative flex items-center gap-[10px] rounded-md"
              style={{
                padding: '10px 12px',
                fontSize: '14px',
                fontWeight: active ? 500 : 400,
                color: active ? 'var(--text-accent)' : 'var(--text-secondary)',
                background: active ? 'var(--glow-warm)' : 'transparent',
                transition: 'var(--transition)',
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
                  className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r"
                  style={{ width: '3px', height: '20px', background: 'var(--text-accent)' }}
                />
              )}
              <span
                style={{
                  width: '20px',
                  textAlign: 'center',
                  opacity: active ? 1 : 0.7,
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <Icon size={16} />
                {showDueDot && (
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      top: '-2px',
                      right: '-2px',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--text-accent)',
                    }}
                  />
                )}
              </span>
              <span style={{ flex: 1 }}>{label}</span>
            </a>
          );
        })}
      </div>

      {/* User footer — ProfileMenu trigger */}
      <div
        style={{
          marginTop: 'auto',
          paddingTop: '16px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '16px 8px 0',
        }}
      >
        <ProfileMenu initials="CH" name="Cong Hoang" />
        <div style={{ flex: 1, fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
          Cong Hoang
        </div>
      </div>
    </nav>
  );
}

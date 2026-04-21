import { Home, BookOpen, Brain, Network, Settings, Flame } from 'lucide-react';

interface SidebarProps {
  currentPath: string;
}

const NAV_MAIN = [
  { href: '/', icon: Home, label: 'Home', badge: null },
  { href: '/topics', icon: BookOpen, label: 'Topics', badge: '68' },
  { href: '/review', icon: Brain, label: 'Review', badge: '42' },
  { href: '/graph', icon: Network, label: 'Graph', badge: null },
];

const NAV_SYSTEM = [
  { href: '/settings', icon: Settings, label: 'Settings', badge: null },
];

export function Sidebar({ currentPath }: SidebarProps) {
  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  const renderNavItem = (href: string, Icon: typeof Home, label: string, badge: string | null) => {
    const active = isActive(href);
    return (
      <a
        key={href}
        href={href}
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
          }}
        >
          <Icon size={16} />
        </span>
        <span style={{ flex: 1 }}>{label}</span>
        {badge && (
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              background: 'var(--bg-active)',
              color: 'var(--text-accent)',
              padding: '2px 7px',
              borderRadius: '999px',
              minWidth: '22px',
              textAlign: 'center',
            }}
          >
            {badge}
          </span>
        )}
      </a>
    );
  };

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
            boxShadow: '0 0 20px rgba(232, 196, 104, 0.2)',
            borderRadius: '6px',
          }}
        >
          A
        </span>
        <div>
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
          <div
            style={{
              fontSize: '11px',
              color: 'var(--text-tertiary)',
              fontWeight: 400,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: '-2px',
            }}
          >
            Knowledge Portal
          </div>
        </div>
      </a>

      {/* Navigate section */}
      <div className="flex flex-col gap-0.5 flex-1">
        <span
          style={{
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            padding: '16px 12px 6px',
          }}
        >
          Navigate
        </span>
        {NAV_MAIN.map(n => renderNavItem(n.href, n.icon, n.label, n.badge))}

        <span
          style={{
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            padding: '16px 12px 6px',
          }}
        >
          System
        </span>
        {NAV_SYSTEM.map(n => renderNavItem(n.href, n.icon, n.label, n.badge))}
      </div>

      {/* User footer */}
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
        <span
          className="flex items-center justify-center rounded-full shrink-0"
          style={{
            width: '32px',
            height: '32px',
            background: 'linear-gradient(135deg, #6ecfb0, #c4a0f5)',
            fontSize: '13px',
            fontWeight: 600,
            color: '#0c0e14',
          }}
        >
          CH
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
            Cong Hoang
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Flame size={14} /> 12-day streak</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

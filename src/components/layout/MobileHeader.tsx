import { Menu, Home, BookOpen, Brain, Network } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet';
import { ProfileMenu } from './ProfileMenu';

const NAV_ITEMS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/topics', icon: BookOpen, label: 'Topics' },
  { href: '/review', icon: Brain, label: 'Review' },
  { href: '/graph', icon: Network, label: 'Graph' },
];

interface MobileHeaderProps {
  currentPath?: string;
}

export function MobileHeader({ currentPath = '/' }: MobileHeaderProps) {
  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between lg:hidden"
      style={{
        padding: '12px 16px',
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <Sheet>
        <SheetTrigger asChild>
          <button
            style={{ padding: '8px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </SheetTrigger>
        <SheetContent
          side="left"
          style={{
            width: '260px',
            background: 'var(--bg-surface)',
            borderRight: '1px solid var(--border)',
            padding: '24px 16px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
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

          <div className="flex flex-col gap-0.5 flex-1">
            {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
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
                </a>
              );
            })}
          </div>

          {/* User footer — clickable, opens ProfileMenu upward */}
          <div
            style={{
              marginTop: 'auto',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 8px 0',
            }}
          >
            <ProfileMenu initials="CH" name="Cong Hoang" side="top" />
            <div style={{ flex: 1, fontSize: '13px', color: 'var(--text-primary)' }}>Cong Hoang</div>
          </div>
        </SheetContent>
      </Sheet>

      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '20px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
        }}
      >
        Athenaeum
      </span>
      <span style={{ width: '36px' }} />
    </header>
  );
}

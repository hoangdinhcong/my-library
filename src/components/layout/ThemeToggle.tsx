import { useState, useEffect } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

type Theme = 'dark' | 'light' | 'system';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as Theme) ?? 'dark';
    setTheme(saved);
  }, []);

  function applyTheme(t: Theme) {
    setTheme(t);
    localStorage.setItem('theme', t);
    if (t === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      document.documentElement.setAttribute('data-theme', t);
    }
  }

  const options: { value: Theme; icon: typeof Moon; label: string }[] = [
    { value: 'dark', icon: Moon, label: 'Dark' },
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'system', icon: Monitor, label: 'System' },
  ];

  return (
    <div className="flex gap-1 rounded-md p-1" style={{ background: 'var(--bg-surface)' }}>
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => applyTheme(value)}
          className="rounded-sm p-1.5 transition-colors"
          style={{
            background: theme === value ? 'var(--bg-elevated)' : 'transparent',
            color: theme === value ? 'var(--accent-primary)' : 'var(--text-tertiary)',
          }}
          title={label}
        >
          <Icon size={14} />
        </button>
      ))}
    </div>
  );
}

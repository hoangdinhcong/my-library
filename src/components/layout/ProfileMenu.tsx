import { useState, useEffect } from 'react';
import { Flame, Settings, Sun, Globe, LogOut, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ProfileMenuProps {
  initials: string;
  name: string;
  streak?: number;
  side?: 'right' | 'top';
}

type Theme = 'light' | 'dark' | 'system';
type Language = 'en' | 'vi';

const THEMES: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'vi', label: 'Vietnamese' },
];

function readStorage<T extends string>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  return (window.localStorage.getItem(key) as T | null) ?? fallback;
}

function writeStorage(key: string, value: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, value);
  window.dispatchEvent(new StorageEvent('storage', { key, newValue: value }));
}

export function ProfileMenu({ initials, name, streak, side = 'right' }: ProfileMenuProps) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    setTheme(readStorage<Theme>('theme', 'dark'));
    setLanguage(readStorage<Language>('language', 'en'));
  }, []);

  const handleTheme = (value: Theme) => {
    setTheme(value);
    writeStorage('theme', value);
  };

  const handleLanguage = (value: Language) => {
    setLanguage(value);
    writeStorage('language', value);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Profile"
          className="flex items-center justify-center rounded-full"
          style={{
            width: '32px',
            height: '32px',
            background: 'linear-gradient(135deg, #6ecfb0, #c4a0f5)',
            fontSize: '13px',
            fontWeight: 600,
            color: '#0c0e14',
            cursor: 'pointer',
            border: 'none',
          }}
        >
          {initials}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align="end" sideOffset={8} style={{ minWidth: '200px' }}>
        <DropdownMenuLabel>{name}</DropdownMenuLabel>
        <DropdownMenuItem disabled>
          <Flame size={14} style={{ marginRight: 8 }} />
          {streak && streak > 0 ? `${streak}-day streak` : 'No streak yet'}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href="/settings">
            <Settings size={14} style={{ marginRight: 8 }} />
            Settings
          </a>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Sun size={14} style={{ marginRight: 8 }} />
            Theme
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {THEMES.map(t => (
              <DropdownMenuItem key={t.value} onSelect={() => handleTheme(t.value)}>
                {theme === t.value && <Check size={14} style={{ marginRight: 6 }} />}
                {theme !== t.value && <span style={{ width: 20 }} />}
                {t.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Globe size={14} style={{ marginRight: 8 }} />
            Language
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {LANGUAGES.map(l => (
              <DropdownMenuItem key={l.value} onSelect={() => handleLanguage(l.value)}>
                {language === l.value && <Check size={14} style={{ marginRight: 6 }} />}
                {language !== l.value && <span style={{ width: 20 }} />}
                {l.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <LogOut size={14} style={{ marginRight: 8 }} />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

import { useEffect, useState } from 'react';

type Language = 'en' | 'vi';

function read(): Language {
  if (typeof window === 'undefined') return 'en';
  return window.localStorage.getItem('language') === 'vi' ? 'vi' : 'en';
}

function write(value: Language) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('language', value);
  window.dispatchEvent(new StorageEvent('storage', { key: 'language', newValue: value }));
}

export function LanguageChips() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    setLanguage(read());
    function onStorage(e: StorageEvent) {
      if (e.key === 'language' && e.newValue) {
        setLanguage(e.newValue === 'vi' ? 'vi' : 'en');
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const chip = (value: Language, label: string) => {
    const active = language === value;
    return (
      <button
        type="button"
        onClick={() => {
          if (!active) {
            setLanguage(value);
            write(value);
          }
        }}
        aria-pressed={active}
        style={{
          padding: '2px 8px',
          fontSize: 11,
          fontWeight: active ? 600 : 500,
          color: active ? 'var(--text-accent)' : 'var(--text-tertiary)',
          background: active ? 'var(--glow-warm)' : 'transparent',
          border: '1px solid',
          borderColor: active ? 'var(--border-warm)' : 'var(--border)',
          borderRadius: 4,
          cursor: active ? 'default' : 'pointer',
          transition: 'var(--transition)',
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      {chip('en', 'EN')}
      {chip('vi', 'VI')}
    </span>
  );
}

import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '999px',
        padding: '8px 16px',
        width: '320px',
        transition: 'var(--transition)',
      }}
      onFocus={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-glow)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 20px var(--glow-warm)';
      }}
      onBlur={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      <Search size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search topics..."
        style={{
          background: 'none',
          border: 'none',
          outline: 'none',
          color: 'var(--text-primary)',
          fontSize: '14px',
          flex: 1,
          minWidth: 0,
        }}
      />
    </div>
  );
}

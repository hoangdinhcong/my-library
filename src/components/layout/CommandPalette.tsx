import { useState, useEffect, useRef, useCallback } from 'react';
import { Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { getDomainLabel } from '@/lib/domains';

interface SearchResult {
  id: string;
  title: string;
  domain: string;
  tags: string[];
  score: number;
}

type Status = 'idle' | 'loading' | 'ok' | 'empty' | 'error';

function slugFromId(id: string): string {
  return id.replace(/\/(article|note)$/, '');
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Global keyboard shortcut — registered once; state update uses functional form
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Escape closes the dialog — bound to window so it works alongside jsdom tests
  // (Radix handles Escape on the dialog element in browsers; this covers window-level dispatch)
  useEffect(() => {
    if (!open) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open]);

  // Reset state when closed
  useEffect(() => {
    if (!open) {
      setQuery('');
      setResults([]);
      setStatus('idle');
      setSelected(0);
    }
  }, [open]);

  // Focus input when dialog opens
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 0);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  // Debounced fetch
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setStatus('idle');
      return;
    }
    setStatus('loading');
    const ctrl = new AbortController();
    const handle = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=8`, {
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as SearchResult[];
        if (data.length === 0) {
          setResults([]);
          setStatus('empty');
        } else {
          setResults(data);
          setStatus('ok');
          setSelected(0);
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setResults([]);
        setStatus('error');
      }
    }, 150);
    return () => {
      window.clearTimeout(handle);
      ctrl.abort();
    };
  }, [query]);

  const onListKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (status !== 'ok') return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected(s => Math.min(s + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected(s => Math.max(s - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = results[selected];
        if (target) {
          window.location.href = `/topics/${slugFromId(target.id)}`;
        }
      }
    },
    [status, results, selected],
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="fixed left-1/2 top-[20vh] -translate-x-1/2"
        style={{
          width: 'min(560px, 92vw)',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: 0,
          overflow: 'hidden',
        }}
      >
        <DialogTitle className="sr-only">Search topics</DialogTitle>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 16px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <Search size={16} style={{ color: 'var(--text-tertiary)' }} />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={open}
            aria-controls="command-palette-results"
            type="text"
            placeholder="Search topics..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onListKeyDown}
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '15px',
              flex: 1,
              minWidth: 0,
            }}
          />
          <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
            {typeof navigator !== 'undefined' && navigator.platform?.toLowerCase().includes('mac') ? '⌘K' : 'Ctrl+K'}
          </span>
        </div>

        <div id="command-palette-results" role="listbox" style={{ maxHeight: '50vh', overflowY: 'auto', padding: '6px' }}>
          {status === 'idle' && (
            <div style={{ padding: '24px 16px', color: 'var(--text-tertiary)', fontSize: 13 }}>
              Type to search topics
            </div>
          )}
          {status === 'loading' && (
            <div style={{ padding: '24px 16px', color: 'var(--text-tertiary)', fontSize: 13 }}>
              Searching...
            </div>
          )}
          {status === 'empty' && (
            <div style={{ padding: '24px 16px', color: 'var(--text-tertiary)', fontSize: 13 }}>
              No topics match "{query}"
            </div>
          )}
          {status === 'error' && (
            <div style={{ padding: '24px 16px', color: 'var(--text-tertiary)', fontSize: 13 }}>
              Search unavailable
            </div>
          )}
          {status === 'ok' && results.map((r, i) => {
            const active = i === selected;
            return (
              <a
                key={r.id}
                href={`/topics/${slugFromId(r.id)}`}
                onMouseEnter={() => setSelected(i)}
                role="option"
                aria-selected={active}
                style={{
                  display: 'block',
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: active ? 'var(--bg-hover)' : 'transparent',
                  textDecoration: 'none',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                  {r.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                  {getDomainLabel(r.domain)}
                </div>
              </a>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

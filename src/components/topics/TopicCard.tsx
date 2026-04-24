import { FileText, GraduationCap, Layers, Map as MapIcon } from 'lucide-react';
import { DomainBadge } from '@/components/shared/DomainBadge';
import { getMasteryColor } from '@/lib/mastery';

interface TopicCardProps {
  slug: string;
  title: string;
  domain: string;
  tags: string[];
  status: string;
  mastery: number;
  dueCards: number;
  excerpt?: string;
  hasVi?: boolean;
}

// Material availability — mock data, real data comes from file existence checks
const MATERIAL_ICONS = [
  { key: 'note', icon: <FileText size={14} />, label: 'Note' },
  { key: 'lesson', icon: <GraduationCap size={14} />, label: 'Lesson' },
  { key: 'flashcards', icon: <Layers size={14} />, label: 'Flashcards' },
  { key: 'mindmap', icon: <MapIcon size={14} />, label: 'Mindmap' },
];

function slugHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h = (h ^ s.charCodeAt(i)) >>> 0;
    h = (h * 16777619) >>> 0;
  }
  return h;
}

export function TopicCard({ slug, title, domain, tags, status, mastery, dueCards, excerpt, hasVi }: TopicCardProps) {
  const masteryColor = getMasteryColor(mastery);
  // Deterministic mock availability — avoids SSR/client hydration mismatch
  const h = slugHash(slug);
  const availability: Record<string, boolean> = {
    note: true,
    lesson: ((h >> 4) & 1) === 1,
    flashcards: ((h >> 6) & 3) !== 0,
    mindmap: ((h >> 8) & 3) === 0,
  };

  return (
    <a
      href={`/topics/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        padding: '24px',
        transition: 'var(--transition)',
        position: 'relative',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = 'var(--border-warm)';
        el.style.transform = 'translateY(-3px)';
        el.style.boxShadow = 'var(--shadow-md), var(--shadow-glow)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = 'var(--border)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = 'none';
      }}
    >
      {/* Domain tag row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
        }}
      >
        <DomainBadge domain={domain} />
        <span
          style={{
            marginLeft: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '3px',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            color: 'var(--text-tertiary)',
          }}
        >
          <span
            style={{
              padding: '2px 6px',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              background: 'var(--bg-active)',
            }}
          >
            EN
          </span>
          {hasVi && (
            <span
              style={{
                padding: '2px 6px',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                background: 'var(--bg-active)',
              }}
            >
              VI
            </span>
          )}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '19px',
          fontWeight: 500,
          color: 'var(--text-primary)',
          lineHeight: 1.3,
          marginBottom: '8px',
        }}
      >
        {title}
      </h3>

      {/* Excerpt — 2-line clamped */}
      <p
        style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: '16px',
          flex: 1,
        }}
      >
        {excerpt || `Learn the key concepts, practical applications, and trade-offs of ${title}.`}
      </p>

      {/* Material availability badges */}
      <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
        {MATERIAL_ICONS.map(m => (
          <span
            key={m.key}
            title={m.label}
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              background: availability[m.key] ? 'var(--glow-warm)' : 'var(--bg-active)',
              color: availability[m.key] ? 'var(--text-accent)' : 'var(--text-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '11px',
              transition: 'var(--transition)',
            }}
          >
            {m.icon}
          </span>
        ))}
        {dueCards > 0 && (
          <span
            style={{
              marginLeft: 'auto',
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--text-accent)',
              background: 'var(--glow-warm)',
              padding: '3px 8px',
              borderRadius: '999px',
              alignSelf: 'center',
            }}
          >
            {dueCards} due
          </span>
        )}
      </div>

      {/* Mastery bar — thin bar at very bottom */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '10px',
        }}
      >
        <div
          style={{
            flex: 1,
            height: '3px',
            background: 'var(--bg-active)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${mastery}%`,
              background: masteryColor,
              borderRadius: '2px',
              transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            minWidth: '28px',
            textAlign: 'right',
          }}
        >
          {mastery}%
        </span>
      </div>
    </a>
  );
}

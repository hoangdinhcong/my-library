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
}

// Material availability — mock data, real data comes from file existence checks
const MATERIAL_ICONS = [
  { key: 'note', icon: <FileText size={14} />, label: 'Note' },
  { key: 'lesson', icon: <GraduationCap size={14} />, label: 'Lesson' },
  { key: 'flashcards', icon: <Layers size={14} />, label: 'Flashcards' },
  { key: 'mindmap', icon: <MapIcon size={14} />, label: 'Mindmap' },
];

export function TopicCard({ slug, title, domain, tags, status, mastery, dueCards, excerpt }: TopicCardProps) {
  const masteryColor = getMasteryColor(mastery);
  // Mock availability — Note is always available, others vary
  const availability: Record<string, boolean> = {
    note: true,
    lesson: Math.random() > 0.5,
    flashcards: Math.random() > 0.3,
    mindmap: Math.random() > 0.6,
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
      {/* Domain tag row — no mastery ring */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
        }}
      >
        <DomainBadge domain={domain} />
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

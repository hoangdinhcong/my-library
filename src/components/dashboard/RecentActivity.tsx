import { BookOpen, Target, Flame, Lightbulb } from 'lucide-react';

// Mock activity data — replaced by real data in Plan 3
const MOCK_ACTIVITY = [
  { icon: <BookOpen size={16} />, text: 'Completed', detail: 'RAG & Retrieval Augmented Generation', time: '2 hours ago' },
  { icon: <Target size={16} />, text: 'Reviewed', detail: '14 flashcards in AI Agents', time: 'Yesterday' },
  { icon: <Flame size={16} />, text: 'Started', detail: 'Kubernetes Essentials', time: '2 days ago' },
  { icon: <Lightbulb size={16} />, text: 'Connected', detail: 'MCP → AI Agents', time: '3 days ago' },
];

export function RecentActivity() {
  return (
    <div style={{ marginTop: '16px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {MOCK_ACTIVITY.map((item, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
              padding: '14px 0',
              borderBottom: i < MOCK_ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none',
              fontSize: '14px',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--bg-elevated)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                flexShrink: 0,
                marginTop: '2px',
              }}
            >
              {item.icon}
            </span>
            <div style={{ flex: 1 }}>
              <div>
                <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.text}</strong>{' '}
                {item.detail}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

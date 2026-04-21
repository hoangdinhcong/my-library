import type { ReactNode } from 'react';

export interface StoryProps {
  title?: string;
  children?: ReactNode;
}

export function Story({ title, children }: StoryProps) {
  return (
    <div
      style={{
        maxWidth: '700px',
        margin: '2rem auto',
        padding: '2.5rem 2rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {title && (
        <h2
          style={{
            fontFamily: 'var(--font-story, "Cormorant Garamond", Georgia, serif)',
            fontSize: '1.75rem',
            fontWeight: 600,
            fontStyle: 'italic',
            textAlign: 'center',
            color: 'var(--text-primary)',
            marginBottom: '1.75rem',
            marginTop: 0,
            lineHeight: 1.3,
          }}
        >
          {title}
        </h2>
      )}
      <div
        className="story-body"
        style={{
          fontFamily: 'var(--font-story, "Cormorant Garamond", Georgia, serif)',
          fontSize: '18px',
          lineHeight: 1.8,
          color: 'var(--text-primary)',
        }}
      >
        {children}
      </div>
      <style>{`
        .story-body > p:first-of-type::first-letter {
          font-size: 3.5em;
          font-weight: 700;
          color: var(--accent-gold, #c9a84c);
          float: left;
          line-height: 0.8;
          margin: 0.05em 0.1em 0 0;
          font-family: var(--font-story, "Cormorant Garamond", Georgia, serif);
        }
        .story-body > p {
          margin-top: 0;
          margin-bottom: 1.2em;
        }
      `}</style>
    </div>
  );
}

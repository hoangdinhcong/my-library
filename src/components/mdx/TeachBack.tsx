/**
 * TeachBack — MDX component for the Athenaeum.
 *
 * Feynman technique: explain a concept in your own words.
 * Uses the self-hydrating script pattern (same as Quiz.tsx).
 * AI evaluation is planned for Plan 4.
 */
import { GraduationCap } from 'lucide-react';

export interface TeachBackProps {
  concept: string;
  referenceAnswer: string;
}

// ─── Self-hydrating activator script ─────────────────────────────────────────

const TEACHBACK_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';
  var ta=root.querySelector('textarea'),
      btn=root.querySelector('[data-submit]'),
      charCount=root.querySelector('[data-char-count]'),
      inputArea=root.querySelector('[data-input-area]'),
      refSection=root.querySelector('[data-ref-section]');
  var MIN_CHARS=20;
  function update(){
    var len=ta.value.length;
    charCount.textContent=len+' characters';
    var ready=len>=MIN_CHARS;
    btn.disabled=!ready;
    btn.style.background=ready?'var(--accent-primary)':'var(--bg-elevated)';
    btn.style.color=ready?'var(--bg-root)':'var(--text-tertiary)';
    btn.style.cursor=ready?'pointer':'default';
    btn.style.opacity=ready?'1':'0.6';
  }
  ta.addEventListener('input',update);
  btn.addEventListener('click',function(){
    if(ta.value.length<MIN_CHARS)return;
    inputArea.style.display='none';
    btn.style.display='none';
    refSection.style.display='block';
  });
  update();
})();`;

// ─── Shared styles ────────────────────────────────────────────────────────────

const S = {
  container: {
    background: 'var(--bg-card)',
    borderLeft: '3px solid var(--text-accent)',
    borderRadius: '0 12px 12px 0',
    border: '1px solid var(--border)',
    borderLeftWidth: '3px',
    borderLeftColor: 'var(--text-accent)',
    padding: '1.5rem',
    margin: '1.5rem 0',
    boxShadow: 'var(--shadow-card)',
  } as React.CSSProperties,
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  } as React.CSSProperties,
  badge: {
    fontSize: '11px',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase' as const,
    color: 'var(--accent-primary)',
    background: 'var(--accent-glow)',
    borderRadius: '4px',
    padding: '2px 8px',
  } as React.CSSProperties,
  prompt: {
    fontFamily: 'var(--font-display)',
    fontSize: '1rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    marginBottom: '1rem',
    marginTop: '0.75rem',
    lineHeight: 1.5,
  } as React.CSSProperties,
  textarea: {
    width: '100%',
    minHeight: '200px',
    background: 'var(--bg-input, var(--bg-elevated))',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '0.75rem',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    resize: 'vertical' as const,
    outline: 'none',
    boxSizing: 'border-box' as const,
  } as React.CSSProperties,
  charCount: {
    fontSize: '0.75rem',
    color: 'var(--text-tertiary)',
    fontFamily: 'var(--font-body)',
    marginTop: '0.375rem',
    marginBottom: '0.75rem',
  } as React.CSSProperties,
  refBox: {
    background: 'var(--bg-elevated)',
    borderRadius: '8px',
    padding: '1rem 1.25rem',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  } as React.CSSProperties,
  refNote: {
    fontSize: '0.75rem',
    color: 'var(--text-tertiary)',
    fontFamily: 'var(--font-body)',
    marginTop: '0.75rem',
    fontStyle: 'italic',
  } as React.CSSProperties,
};

// ─── Main export ──────────────────────────────────────────────────────────────

export function TeachBack({ concept, referenceAnswer }: TeachBackProps) {
  return (
    <>
      <div style={S.container}>
        {/* Header */}
        <div style={S.header}>
          <GraduationCap size={16} />
          <span style={S.badge}>Feynman Technique</span>
        </div>

        {/* Prompt */}
        <p style={S.prompt}>
          Explain <strong>{concept}</strong> in your own words, as if teaching someone new.
        </p>

        {/* Input area */}
        <div data-input-area="" style={{ display: 'block' }}>
          <textarea
            placeholder="Write your explanation here..."
            style={S.textarea}
          />
          <div data-char-count="" style={S.charCount}>
            0 characters
          </div>
        </div>

        {/* Submit button — disabled initial state; inline script enables when ready */}
        <button
          data-submit=""
          disabled
          style={{
            display: 'inline-block',
            padding: '0.5rem 1.25rem',
            borderRadius: '8px',
            border: 'none',
            background: 'var(--bg-elevated)',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'default',
            opacity: 0.6,
            transition: 'background 0.15s, opacity 0.15s',
          }}
        >
          Submit for Review
        </button>

        {/* Reference answer — hidden until submit */}
        <div data-ref-section="" style={{ display: 'none' }}>
          <div style={{ marginBottom: '0.5rem', fontSize: '0.8rem', fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' as const, letterSpacing: '0.06em' }}>
            Reference Answer
          </div>
          <div style={S.refBox}>
            {referenceAnswer}
          </div>
          <p style={S.refNote}>
            AI-powered evaluation coming soon. Compare your explanation with the reference above.
          </p>
        </div>
      </div>
      <script
        type="text/javascript"
        suppressHydrationWarning
        // Content is a hardcoded constant (TEACHBACK_ACTIVATOR), not user input — XSS-safe.
        dangerouslySetInnerHTML={{ __html: TEACHBACK_ACTIVATOR }}
      />
    </>
  );
}

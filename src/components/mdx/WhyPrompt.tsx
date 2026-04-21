/**
 * WhyPrompt — MDX component for the Athenaeum.
 *
 * Elaborative interrogation component: shows a question, textarea for the
 * user's explanation, and a "Reveal Answer" button.
 *
 * HYDRATION NOTE: Same self-hydrating script pattern as Quiz.tsx.
 * MDX components rendered via Astro content collections do NOT get React
 * hydration islands. Interactivity is wired via an inline <script> IIFE
 * that uses document.currentScript.previousElementSibling to find the root.
 */
import { Lightbulb } from 'lucide-react';

export interface WhyPromptProps {
  question: string;
  answer: string;
}

// ─── Self-hydrating script ────────────────────────────────────────────────

const WP_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';
  var btn=root.querySelector('[data-reveal]'),
      ans=root.querySelector('[data-answer]');
  if(!btn||!ans)return;
  btn.addEventListener('click',function(){
    if(ans.style.display==='none'||ans.style.display===''){
      ans.style.display='block';
      btn.textContent='Answer Revealed';
      btn.style.opacity='0.6';
      btn.style.cursor='default';
    }
  });
})();`;

// ─── Styles ────────────────────────────────────────────────────────────────

const S = {
  container: {
    borderLeft: '3px solid var(--text-accent)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderLeftWidth: '3px',
    borderLeftColor: 'var(--text-accent)',
    borderRadius: '0 12px 12px 0',
    padding: '1.5rem',
    margin: '1.5rem 0',
    boxShadow: 'var(--shadow-card)',
  } as React.CSSProperties,
  question: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    marginTop: '0.75rem',
    marginBottom: '1rem',
    lineHeight: 1.5,
  } as React.CSSProperties,
  revealBtn: {
    marginTop: '0.75rem',
    padding: '0.5rem 1.25rem',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: '0.875rem',
    transition: 'opacity 0.15s',
  } as React.CSSProperties,
  answerBox: {
    marginTop: '1rem',
    background: 'rgba(34,197,94,0.07)',
    border: '1px solid rgba(34,197,94,0.25)',
    borderRadius: '8px',
    padding: '0.875rem 1rem',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
    lineHeight: 1.6,
  } as React.CSSProperties,
  answerLabel: {
    display: 'block',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.07em',
    textTransform: 'uppercase' as const,
    color: 'var(--color-rating-good, #22c55e)',
    marginBottom: '0.4rem',
  } as React.CSSProperties,
};

// ─── Component ────────────────────────────────────────────────────────────

export function WhyPrompt({ question, answer }: WhyPromptProps) {
  return (
    <>
      <div style={S.container}>
        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{
            fontSize: '11px',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase' as const,
            color: 'var(--text-accent)',
            background: 'var(--accent-glow)',
            borderRadius: '4px',
            padding: '2px 8px',
          }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Lightbulb size={16} /> Elaborative Interrogation</span>
          </span>
        </div>
        <p style={S.question}>{question}</p>

        <button
          data-reveal=""
          style={{ ...S.revealBtn, cursor: 'pointer' }}
        >
          Reveal Answer
        </button>

        <div
          data-answer=""
          style={{ ...S.answerBox, display: 'none' }}
        >
          <span style={S.answerLabel}>Answer</span>
          {answer}
        </div>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input */}
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: WP_ACTIVATOR }}
      />
    </>
  );
}

/**
 * Scenario — Branching decision scenarios with outcome quality rating.
 *
 * HYDRATION NOTE: Uses the self-hydrating script pattern (see Quiz.tsx).
 * Renders semantic HTML with data attributes. An inline <script> IIFE
 * wires up click handlers for DOM-only environments (MDX content collections).
 */
import type { ReactNode } from 'react';

export interface ScenarioProps {
  title: string;
  context: string;
  children?: ReactNode;
}

const SCENARIO_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';
  var decisions=root.querySelectorAll('[data-decision]');
  decisions.forEach(function(dec){
    var btn=dec.querySelector('[data-decision-btn]');
    var outcome=dec.querySelector('[data-outcome]');
    if(!btn)return;
    btn.addEventListener('click',function(){
      var alreadySelected=dec.dataset.selected==='1';
      decisions.forEach(function(d){
        d.dataset.selected='';
        d.style.opacity='1';
        d.style.border='1px solid var(--border)';
        d.style.background='var(--bg-elevated)';
        var b=d.querySelector('[data-decision-btn]');
        if(b){b.style.color='var(--text-primary)';}
        var o=d.querySelector('[data-outcome]');
        if(o){o.style.display='none';}
      });
      if(alreadySelected)return;
      dec.dataset.selected='1';
      dec.style.border='1px solid var(--accent-primary)';
      dec.style.background='var(--bg-surface)';
      btn.style.color='var(--accent-primary)';
      if(outcome){outcome.style.display='block';}
      decisions.forEach(function(d){
        if(d!==dec){d.style.opacity='0.45';}
      });
    });
  });
})();`;

export function Scenario({ title, context, children }: ScenarioProps) {
  return (
    <>
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          margin: '1.5rem 0',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={{ marginBottom: '0.5rem' }}>
          <span
            style={{
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              color: 'var(--accent-primary)',
              background: 'var(--accent-glow)',
              borderRadius: '4px',
              padding: '2px 8px',
            }}
          >
            Scenario
          </span>
        </div>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '0.5rem',
            marginTop: '0.75rem',
            lineHeight: 1.4,
          }}
        >
          {title}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
            marginBottom: '1.25rem',
            lineHeight: 1.6,
          }}
        >
          {context}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {children}
        </div>
      </div>
      <script
        type="text/javascript"
        suppressHydrationWarning
        // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input
        dangerouslySetInnerHTML={{ __html: SCENARIO_ACTIVATOR }}
      />
    </>
  );
}

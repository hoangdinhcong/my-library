/**
 * Quiz — MDX component for the Athenaeum.
 *
 * Astro's MDX pipeline wraps component children into internal slot objects,
 * so we can't parse <Option> children as React elements. Instead:
 * - Option renders hidden <span data-quiz-option> elements
 * - Quiz renders children in a hidden container
 * - The self-hydrating script reads the option spans and builds buttons
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 */
import { useState } from 'react';
import type { ReactNode } from 'react';

export interface OptionProps {
  children: ReactNode;
  correct?: boolean;
}

export interface QuizProps {
  question: string;
  type?: 'multiple-choice' | 'free-recall' | 'fill-blank';
  children?: ReactNode;
}

// ─── Inline activation script ────────────────────────────────────────────
// Reads <span data-quiz-option> elements from a hidden container,
// builds interactive buttons, and wires up click handlers.
// Content is trusted MDX author data — no user input is injected.

const MC_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  // Read options from hidden container
  var optionEls=root.querySelectorAll('[data-quiz-option]');
  if(!optionEls.length)return;

  var options=[];
  optionEls.forEach(function(el){
    options.push({text:el.textContent||'',correct:el.dataset.correct==='true'});
  });

  // Hide the raw options container
  var rawContainer=root.querySelector('[data-options-raw]');
  if(rawContainer) rawContainer.style.display='none';

  // Build button container
  var letters=['A','B','C','D','E','F'];
  var btnContainer=root.querySelector('[data-btn-container]');
  var done=false;
  var btns=[];

  options.forEach(function(opt,i){
    var btn=document.createElement('button');
    btn.dataset.idx=String(i);
    btn.dataset.correct=String(opt.correct);
    btn.style.cssText='display:flex;align-items:center;gap:0.75rem;padding:0.625rem 1rem;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text-primary);font-family:var(--font-body);font-size:0.9rem;text-align:left;cursor:pointer;transition:var(--transition);width:100%';

    var ltr=document.createElement('span');
    ltr.dataset.ltr='';
    ltr.style.cssText='min-width:1.5rem;height:1.5rem;border-radius:50%;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;background:transparent;color:var(--text-primary);transition:background 0.15s';
    ltr.textContent=letters[i]||String(i+1);

    var txt=document.createElement('span');
    txt.style.flex='1';
    txt.textContent=opt.text;

    btn.appendChild(ltr);
    btn.appendChild(txt);
    btnContainer.appendChild(btn);
    btns.push(btn);
  });

  var feedback=root.querySelector('[data-fb]');
  var msg=root.querySelector('[data-msg]');
  var reset=root.querySelector('[data-reset]');

  function answer(btn){
    if(done)return;done=true;
    var isCorrect=btn.dataset.correct==='true';
    btns.forEach(function(b){
      b.disabled=true;b.style.cursor='default';
      var ltr=b.querySelector('[data-ltr]');
      var c=b.dataset.correct==='true';
      var sel=b===btn;
      if(c){
        b.style.border='1px solid var(--color-rating-good)';
        b.style.background='rgba(34,197,94,0.08)';
        b.style.color='var(--color-rating-good)';
        ltr.style.background='var(--color-rating-good)';
        ltr.style.color='var(--bg-surface)';
        ltr.style.borderColor='var(--color-rating-good)';
        ltr.textContent='\\u2713';
      } else if(sel){
        b.style.border='1px solid var(--color-rating-again)';
        b.style.background='rgba(239,68,68,0.08)';
        b.style.color='var(--color-rating-again)';
        ltr.style.background='var(--color-rating-again)';
        ltr.style.color='var(--bg-surface)';
        ltr.style.borderColor='var(--color-rating-again)';
        ltr.textContent='\\u2717';
      }
    });
    feedback.style.display='flex';
    msg.style.color=isCorrect?'var(--color-rating-good)':'var(--color-rating-again)';
    msg.textContent=isCorrect?'Correct!':'Not quite \\u2014 see the highlighted answer above.';
  }

  btns.forEach(function(b){b.addEventListener('click',function(){answer(b);});});
  if(reset)reset.addEventListener('click',function(){
    done=false;feedback.style.display='none';
    btns.forEach(function(b,i){
      b.disabled=false;b.style.cursor='pointer';
      b.style.border='1px solid var(--border)';
      b.style.background='var(--bg-elevated)';
      b.style.color='var(--text-primary)';
      var ltr=b.querySelector('[data-ltr]');
      ltr.style.background='transparent';ltr.style.color='var(--text-primary)';
      ltr.style.borderColor='var(--border)';ltr.textContent=letters[i];
    });
  });
})();`;

const RECALL_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';
  var ta=root.querySelector('textarea'),
      btn=root.querySelector('[data-check]'),
      inputArea=root.querySelector('[data-ia]'),
      reveal=root.querySelector('[data-rv]'),
      userAns=root.querySelector('[data-ua]'),
      reset=root.querySelector('[data-reset]');
  function updateBtn(){
    var v=ta.value.trim();
    btn.style.background=v?'var(--accent-primary)':'var(--bg-elevated)';
    btn.style.color=v?'var(--bg-root)':'var(--text-tertiary)';
    btn.style.cursor=v?'pointer':'default';
  }
  ta.addEventListener('input',updateBtn);
  btn.addEventListener('click',function(){
    if(!ta.value.trim())return;
    userAns.textContent=ta.value;
    inputArea.style.display='none';
    reveal.style.display='block';
  });
  if(reset)reset.addEventListener('click',function(){
    ta.value='';
    inputArea.style.display='block';
    reveal.style.display='none';
    updateBtn();
  });
})();`;

// ─── Shared style objects ─────────────────────────────────────────────────

const S = {
  container: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '1.5rem',
    margin: '1.5rem 0',
    boxShadow: 'var(--shadow-card)',
  } as React.CSSProperties,
  badge: (label: string) => (
    <span style={{ fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--accent-primary)', background: 'var(--accent-glow)', borderRadius: '4px', padding: '2px 8px' }}>
      {label}
    </span>
  ),
  question: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.2rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: '1.25rem',
    marginTop: '0.75rem',
    lineHeight: 1.4,
  } as React.CSSProperties,
  tryAgain: {
    fontSize: '0.8rem',
    fontFamily: 'var(--font-body)',
    color: 'var(--text-secondary)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
    padding: 0,
  } as React.CSSProperties,
};

// ─── Multiple Choice ──────────────────────────────────────────────────────

function MultipleChoice({ question, children }: { question: string; children: ReactNode }) {
  return (
    <>
      <div style={S.container}>
        <div style={{ marginBottom: '0.5rem' }}>{S.badge('Quiz')}</div>
        <p style={S.question}>{question}</p>

        {/* Hidden container with Option spans — script reads these to build buttons */}
        <div data-options-raw="" style={{ display: 'none' }}>
          {children}
        </div>

        {/* Buttons built dynamically by the activation script */}
        <div data-btn-container="" style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }} />

        <div
          data-fb=""
          style={{ marginTop: '1rem', display: 'none', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <span data-msg="" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-body)' }} />
          <button data-reset="" style={S.tryAgain}>Try again</button>
        </div>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input */}
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: MC_ACTIVATOR }}
      />
    </>
  );
}

// ─── Free Recall ──────────────────────────────────────────────────────────

function FreeRecall({ question }: { question: string }) {
  return (
    <>
      <div style={S.container}>
        <div style={{ marginBottom: '0.5rem' }}>{S.badge('Free Recall')}</div>
        <p style={S.question}>{question}</p>

        <div data-ia="">
          <textarea
            placeholder="Write your answer here before checking..."
            rows={4}
            defaultValue=""
            style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
          />
          <button
            data-check=""
            style={{ marginTop: '0.75rem', padding: '0.5rem 1.25rem', borderRadius: '8px', border: 'none', background: 'var(--bg-elevated)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'default', transition: 'background 0.15s' }}
          >
            Check Answer
          </button>
        </div>

        <div data-rv="" style={{ display: 'none' }}>
          <div style={{ background: 'var(--bg-elevated)', borderRadius: '8px', padding: '0.75rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem', fontFamily: 'var(--font-body)' }}>Your answer:</strong>
            <span data-ua="" />
          </div>
          <p style={{ fontSize: '0.875rem', fontFamily: 'var(--font-body)', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Compare with reference material and rate your recall.
          </p>
          <button data-reset="" style={S.tryAgain}>Try again</button>
        </div>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input */}
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: RECALL_ACTIVATOR }}
      />
    </>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────

export function Quiz({ question, type = 'multiple-choice', children }: QuizProps) {
  if (type === 'free-recall' || type === 'fill-blank') {
    return <FreeRecall question={question} />;
  }
  return <MultipleChoice question={question}>{children}</MultipleChoice>;
}

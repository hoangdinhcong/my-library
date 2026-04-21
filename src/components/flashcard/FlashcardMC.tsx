/**
 * FlashcardMC — Multiple choice flashcard for MDX.
 *
 * Self-hydrating script pattern (same as Quiz.tsx):
 * - React renders static HTML with data attributes
 * - Inline <script> activates the component
 * - Uses document.currentScript.previousElementSibling to find root
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 */

export interface FlashcardMCProps {
  question: string;
  answer: string;
  options: string[];
  correct: number; // 1-based index
}

const MC_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var correctIdx=parseInt(root.dataset.correct||'1',10)-1;
  var optionsRaw=root.querySelectorAll('[data-mc-option]');
  var btnContainer=root.querySelector('[data-btn-container]');
  var explanationEl=root.querySelector('[data-explanation]');
  var letters=['A','B','C','D','E','F'];
  var done=false;
  var btns=[];

  optionsRaw.forEach(function(el,i){
    var btn=document.createElement('button');
    btn.dataset.idx=String(i);
    btn.style.cssText='display:flex;align-items:center;gap:0.75rem;padding:0.625rem 1rem;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text-primary);font-family:var(--font-body);font-size:0.9rem;text-align:left;cursor:pointer;transition:var(--transition);width:100%';

    var ltr=document.createElement('span');
    ltr.dataset.ltr='';
    ltr.style.cssText='min-width:1.5rem;height:1.5rem;border-radius:50%;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;background:transparent;color:var(--text-primary);transition:background 0.15s';
    ltr.textContent=letters[i]||String(i+1);

    var txt=document.createElement('span');
    txt.style.flex='1';
    txt.textContent=el.textContent||'';

    btn.appendChild(ltr);btn.appendChild(txt);
    btnContainer.appendChild(btn);
    btns.push(btn);
  });

  var optionsRawContainer=root.querySelector('[data-options-raw]');
  if(optionsRawContainer)optionsRawContainer.style.display='none';

  function answer(btn){
    if(done)return;done=true;
    var selectedIdx=parseInt(btn.dataset.idx,10);
    var isCorrect=(selectedIdx===correctIdx);

    btns.forEach(function(b,i){
      b.disabled=true;b.style.cursor='default';
      var ltr=b.querySelector('[data-ltr]');
      if(i===correctIdx){
        b.style.border='1px solid var(--color-rating-good)';
        b.style.background='rgba(34,197,94,0.08)';
        b.style.color='var(--color-rating-good)';
        ltr.style.background='var(--color-rating-good)';
        ltr.style.color='var(--bg-surface)';
        ltr.style.borderColor='var(--color-rating-good)';
        ltr.textContent='\u2713';
      } else if(b===btn){
        b.style.border='1px solid var(--color-rating-again)';
        b.style.background='rgba(239,68,68,0.08)';
        b.style.color='var(--color-rating-again)';
        ltr.style.background='var(--color-rating-again)';
        ltr.style.color='var(--bg-surface)';
        ltr.style.borderColor='var(--color-rating-again)';
        ltr.textContent='\u2717';
      }
    });

    if(explanationEl)explanationEl.style.display='block';
    root.dispatchEvent(new CustomEvent('flashcard-rate',{bubbles:true,detail:{rating:isCorrect?'good':'again'}}));
  }

  btns.forEach(function(b){b.addEventListener('click',function(){answer(b);});});

  document.addEventListener('keydown',function handler(e){
    if(!document.contains(root)){document.removeEventListener('keydown',handler);return;}
    if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
    var n=parseInt(e.key,10);
    if(n>=1&&n<=btns.length){var b=btns[n-1];if(b)b.click();}
  });
})();`;

export function FlashcardMC({ question, answer, options, correct }: FlashcardMCProps) {
  return (
    <>
      <div
        data-correct={correct}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '1.5rem',
          margin: '1.5rem 0',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Badge */}
        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--accent-primary)', background: 'var(--accent-glow)', borderRadius: '4px', padding: '2px 8px' }}>
            Multiple Choice
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.25rem', marginTop: '0.75rem', lineHeight: 1.4 }}>
          {question}
        </p>

        {/* Hidden raw options — script reads these to build buttons */}
        <div data-options-raw="" style={{ display: 'none' }}>
          {options.map((opt, i) => (
            <span key={i} data-mc-option="">{opt}</span>
          ))}
        </div>

        {/* Buttons built by activation script */}
        <div data-btn-container="" style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }} />

        {/* Explanation shown after answer */}
        <div
          data-explanation=""
          style={{ display: 'none', marginTop: '1rem', background: 'var(--bg-elevated)', borderRadius: '8px', padding: '0.75rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}
        >
          <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>Explanation:</strong>
          {answer}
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

/**
 * FlashcardFillBlank — Fill-in-the-blank flashcard for MDX.
 *
 * Self-hydrating script pattern (same as Quiz.tsx):
 * - React renders static HTML with data attributes
 * - Inline <script> activates the component
 * - Uses document.currentScript.previousElementSibling to find root
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 * Question uses ___ as placeholder for blanks.
 */

export interface FlashcardFillBlankProps {
  question: string;
  answer: string;
  blanks: string[];
}

const FILL_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var blanks=JSON.parse(root.dataset.blanks||'[]');
  var questionRaw=root.dataset.question||'';
  var parts=questionRaw.split('___');
  var questionContainer=root.querySelector('[data-question-container]');
  var checkBtn=root.querySelector('[data-check-btn]');
  var explanationEl=root.querySelector('[data-explanation]');
  var inputs=[];
  var done=false;

  // Build question with inputs interleaved
  parts.forEach(function(part,i){
    var span=document.createElement('span');
    span.textContent=part;
    span.style.fontFamily='var(--font-display)';
    span.style.fontSize='1.1rem';
    span.style.color='var(--text-primary)';
    questionContainer.appendChild(span);

    if(i<parts.length-1){
      var input=document.createElement('input');
      input.type='text';
      input.placeholder='...';
      input.dataset.blankIdx=String(i);
      input.style.cssText='display:inline-block;margin:0 4px;padding:2px 8px;border-radius:4px;border:1px solid var(--border);background:var(--bg-input);color:var(--text-primary);font-family:var(--font-mono);font-size:1rem;width:8em;outline:none;transition:border-color 0.15s';
      input.addEventListener('keydown',function(e){
        if(e.key==='Enter'){e.preventDefault();if(!done)doCheck();}
      });
      questionContainer.appendChild(input);
      inputs.push(input);
    }
  });

  function doCheck(){
    if(done)return;done=true;
    var allCorrect=true;
    inputs.forEach(function(inp,i){
      var expected=(blanks[i]||'').trim().toLowerCase();
      var actual=inp.value.trim().toLowerCase();
      var isCorrect=(actual===expected);
      if(!isCorrect){
        allCorrect=false;
        inp.style.borderColor='var(--color-rating-again)';
        inp.style.color='var(--color-rating-again)';
        // Show expected below
        var hint=document.createElement('span');
        hint.style.cssText='display:inline-block;margin-left:4px;font-size:0.75rem;color:var(--color-rating-again);font-family:var(--font-mono)';
        hint.textContent='('+blanks[i]+')';
        inp.parentNode.insertBefore(hint,inp.nextSibling);
      } else {
        inp.style.borderColor='var(--color-rating-good)';
        inp.style.color='var(--color-rating-good)';
      }
      inp.disabled=true;
    });

    if(explanationEl)explanationEl.style.display='block';
    root.dispatchEvent(new CustomEvent('flashcard-rate',{bubbles:true,detail:{rating:allCorrect?'good':'again'}}));
  }

  if(checkBtn)checkBtn.addEventListener('click',doCheck);
})();`;

export function FlashcardFillBlank({ question, answer, blanks }: FlashcardFillBlankProps) {
  return (
    <>
      <div
        data-question={question}
        data-blanks={JSON.stringify(blanks)}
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
            Fill in the Blank
          </span>
        </div>

        {/* Question container — script builds this with interleaved inputs */}
        <div
          data-question-container=""
          style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', lineHeight: 1.8, marginTop: '0.75rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}
        />

        <button
          data-check-btn=""
          style={{ padding: '0.5rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--accent-primary)', color: 'var(--bg-surface)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'var(--transition)' }}
        >
          Check [Enter]
        </button>

        {/* Full answer shown after check */}
        <div
          data-explanation=""
          style={{ display: 'none', marginTop: '1rem', background: 'var(--bg-elevated)', borderRadius: '8px', padding: '0.75rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}
        >
          <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>Full answer:</strong>
          {answer}
        </div>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input */}
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: FILL_ACTIVATOR }}
      />
    </>
  );
}

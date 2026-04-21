/**
 * FlashcardTF — True/False flashcard for MDX.
 *
 * Self-hydrating script pattern (same as Quiz.tsx):
 * - React renders static HTML with data attributes
 * - Inline <script> activates the component
 * - Uses document.currentScript.previousElementSibling to find root
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 */

export interface FlashcardTFProps {
  question: string;
  answer: string;
  correct: boolean;
}

const TF_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var correctVal=(root.dataset.correct==='true');
  var trueBtn=root.querySelector('[data-tf="true"]');
  var falseBtn=root.querySelector('[data-tf="false"]');
  var explanationEl=root.querySelector('[data-explanation]');
  var done=false;

  var TRUE_COLOR='rgba(110,207,176,0.15)';
  var FALSE_COLOR='rgba(232,144,144,0.15)';
  var TRUE_BORDER='#6ecfb0';
  var FALSE_BORDER='#e89090';

  function answer(selected){
    if(done)return;done=true;
    var isCorrect=(selected===correctVal);
    var correctBtn=correctVal?trueBtn:falseBtn;
    var wrongBtn=correctVal?falseBtn:trueBtn;

    correctBtn.style.border='1px solid var(--color-rating-good)';
    correctBtn.style.background='rgba(34,197,94,0.12)';
    correctBtn.style.color='var(--color-rating-good)';
    if(!isCorrect){
      wrongBtn.style.border='1px solid var(--color-rating-again)';
      wrongBtn.style.background='rgba(239,68,68,0.12)';
      wrongBtn.style.color='var(--color-rating-again)';
    }
    trueBtn.disabled=true;falseBtn.disabled=true;
    trueBtn.style.cursor='default';falseBtn.style.cursor='default';

    if(explanationEl)explanationEl.style.display='block';
    root.dispatchEvent(new CustomEvent('flashcard-rate',{bubbles:true,detail:{rating:isCorrect?'good':'again'}}));
  }

  trueBtn.addEventListener('click',function(){answer(true);});
  falseBtn.addEventListener('click',function(){answer(false);});

  document.addEventListener('keydown',function handler(e){
    if(!document.contains(root)){document.removeEventListener('keydown',handler);return;}
    if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
    if(e.key==='1')trueBtn.click();
    if(e.key==='2')falseBtn.click();
  });
})();`;

export function FlashcardTF({ question, answer, correct }: FlashcardTFProps) {
  return (
    <>
      <div
        data-correct={String(correct)}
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
            True / False
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.25rem', marginTop: '0.75rem', lineHeight: 1.4 }}>
          {question}
        </p>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            data-tf="true"
            style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #6ecfb0', background: 'rgba(110,207,176,0.08)', color: '#6ecfb0', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', transition: 'var(--transition)' }}
          >
            True [1]
          </button>
          <button
            data-tf="false"
            style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e89090', background: 'rgba(232,144,144,0.08)', color: '#e89090', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', transition: 'var(--transition)' }}
          >
            False [2]
          </button>
        </div>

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
        dangerouslySetInnerHTML={{ __html: TF_ACTIVATOR }}
      />
    </>
  );
}

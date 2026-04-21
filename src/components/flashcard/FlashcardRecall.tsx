/**
 * FlashcardRecall — Anki-style flip card for MDX.
 *
 * Self-hydrating script pattern (same as Quiz.tsx):
 * - React renders static HTML with data attributes
 * - Inline <script> activates the component
 * - Uses document.currentScript.previousElementSibling to find root
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 */

export interface FlashcardRecallProps {
  question: string;
  answer: string;
}

const RECALL_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var questionSide=root.querySelector('[data-question-side]');
  var answerSide=root.querySelector('[data-answer-side]');
  var showBtn=root.querySelector('[data-show-btn]');
  var dontKnowLink=root.querySelector('[data-dont-know]');
  var ratingBtns=root.querySelectorAll('[data-rating]');
  var revealed=false;

  function reveal(){
    if(revealed)return;
    revealed=true;
    questionSide.style.display='none';
    answerSide.style.display='block';
  }

  if(showBtn)showBtn.addEventListener('click',reveal);
  if(dontKnowLink)dontKnowLink.addEventListener('click',function(e){
    e.preventDefault();reveal();
  });

  ratingBtns.forEach(function(btn){
    btn.addEventListener('click',function(){
      var rating=btn.dataset.rating;
      root.dispatchEvent(new CustomEvent('flashcard-rate',{bubbles:true,detail:{rating:rating}}));
    });
  });

  document.addEventListener('keydown',function handler(e){
    if(!document.contains(root)){document.removeEventListener('keydown',handler);return;}
    if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
    if(e.key===' '||e.code==='Space'){e.preventDefault();reveal();}
    if(e.key==='1'){var b=root.querySelector('[data-rating="again"]');if(b)b.click();}
    if(e.key==='2'){var b=root.querySelector('[data-rating="hard"]');if(b)b.click();}
    if(e.key==='3'){var b=root.querySelector('[data-rating="good"]');if(b)b.click();}
    if(e.key==='4'){var b=root.querySelector('[data-rating="easy"]');if(b)b.click();}
  });
})();`;

export function FlashcardRecall({ question, answer }: FlashcardRecallProps) {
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
        {/* Badge */}
        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--accent-primary)', background: 'var(--accent-glow)', borderRadius: '4px', padding: '2px 8px' }}>
            Recall
          </span>
        </div>

        {/* Question side */}
        <div data-question-side="">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', marginTop: '0.75rem', lineHeight: 1.4 }}>
            {question}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' as const }}>
            <button
              data-show-btn=""
              style={{ padding: '0.625rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--accent-primary)', color: 'var(--bg-surface)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'var(--transition)' }}
            >
              Show Answer [Space]
            </button>
            <a
              href="#"
              data-dont-know=""
              style={{ fontSize: '0.8rem', fontFamily: 'var(--font-body)', color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer' }}
            >
              I don&apos;t know
            </a>
          </div>
        </div>

        {/* Answer side (hidden until revealed) */}
        <div data-answer-side="" style={{ display: 'none' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem', marginTop: '0.75rem', lineHeight: 1.4 }}>
            {question}
          </p>
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginBottom: '1.25rem' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
              {answer}
            </p>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '0.75rem' }}>
            How well did you know this?
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' as const }}>
            {([
              { rating: 'again', label: 'Again [1]', color: '#e89090' },
              { rating: 'hard', label: 'Hard [2]', color: '#e8a86e' },
              { rating: 'good', label: 'Good [3]', color: '#e8c468' },
              { rating: 'easy', label: 'Easy [4]', color: '#6ecfb0' },
            ] as const).map(({ rating, label, color }) => (
              <button
                key={rating}
                data-rating={rating}
                style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: `1px solid ${color}`, background: 'transparent', color, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition)' }}
              >
                {label}
              </button>
            ))}
          </div>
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

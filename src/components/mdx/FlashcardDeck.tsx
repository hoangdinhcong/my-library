/**
 * FlashcardDeck — Card review UI for MDX content.
 *
 * HYDRATION NOTE: Uses the self-hydrating script pattern (see Quiz.tsx).
 * Props are serialized into data attributes so the inline script can drive
 * all interaction without React hydration.
 */
import type { ReactNode } from 'react';

export interface FlashcardDeckProps {
  cards?: { question: string; answer: string }[];
}

const DECK_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var rawCards=root.dataset.cards;
  var cards;
  try{cards=JSON.parse(rawCards||'[]');}catch(e){cards=[];}
  if(!cards.length)return;

  var idx=0;
  var questionEl=root.querySelector('[data-question]');
  var answerBox=root.querySelector('[data-answer-box]');
  var answerText=root.querySelector('[data-answer-text]');
  var showBtn=root.querySelector('[data-show-btn]');
  var ratingRow=root.querySelector('[data-rating-row]');
  var progressEl=root.querySelector('[data-progress]');
  var textarea=root.querySelector('textarea');

  function renderCard(){
    var card=cards[idx];
    questionEl.textContent=card.question;
    answerBox.style.display='none';
    ratingRow.style.display='none';
    showBtn.style.display='block';
    textarea.value='';
    progressEl.textContent='Card '+(idx+1)+' of '+cards.length;
  }

  showBtn.addEventListener('click',function(){
    var card=cards[idx];
    answerText.textContent=card.answer;
    answerBox.style.display='block';
    ratingRow.style.display='flex';
    showBtn.style.display='none';
  });

  root.querySelectorAll('[data-rating]').forEach(function(btn){
    btn.addEventListener('click',function(){
      idx=(idx+1)%cards.length;
      renderCard();
    });
  });

  renderCard();
})();`;

export function FlashcardDeck({ cards = [] }: FlashcardDeckProps) {
  if (!cards.length) {
    return (
      <div
        style={{
          maxWidth: '500px',
          margin: '1.5rem auto',
          padding: '2rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          textAlign: 'center',
          color: 'var(--text-tertiary)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        No flashcards available.
      </div>
    );
  }

  const firstCard = cards[0];

  return (
    <>
      <div
        data-cards={JSON.stringify(cards)}
        style={{
          maxWidth: '500px',
          margin: '1.5rem auto',
          padding: '1.75rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Progress */}
        <div
          data-progress=""
          style={{
            fontSize: '12px',
            fontFamily: 'var(--font-body)',
            color: 'var(--text-tertiary)',
            textAlign: 'right',
            marginBottom: '1rem',
            letterSpacing: '0.04em',
          }}
        >
          Card 1 of {cards.length}
        </div>

        {/* Question */}
        <p
          data-question=""
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.5,
            marginBottom: '1.25rem',
            minHeight: '3em',
          }}
        >
          {firstCard.question}
        </p>

        {/* Free-recall textarea */}
        <textarea
          placeholder="Type your answer from memory..."
          rows={3}
          defaultValue=""
          style={{
            width: '100%',
            background: 'var(--bg-input)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '0.75rem',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            resize: 'vertical',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />

        {/* Show Answer button */}
        <button
          data-show-btn=""
          style={{
            display: 'block',
            width: '100%',
            marginTop: '0.875rem',
            padding: '0.625rem 1.25rem',
            borderRadius: '8px',
            border: 'none',
            background: 'var(--accent-primary)',
            color: 'var(--bg-root)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
        >
          Show Answer
        </button>

        {/* Answer reveal */}
        <div
          data-answer-box=""
          style={{
            display: 'none',
            marginTop: '1rem',
            padding: '0.875rem 1rem',
            background: 'var(--bg-elevated)',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-tertiary)',
              marginBottom: '0.5rem',
            }}
          >
            Answer
          </div>
          <p
            data-answer-text=""
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--text-primary)',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {firstCard.answer}
          </p>
        </div>

        {/* Rating buttons */}
        <div
          data-rating-row=""
          style={{
            display: 'none',
            gap: '0.5rem',
            marginTop: '1rem',
          }}
        >
          {[
            { label: 'Again', color: 'var(--color-rating-again)', bg: 'rgba(239,68,68,0.1)', rating: 0 },
            { label: 'Hard', color: 'var(--color-rating-hard)', bg: 'rgba(245,158,11,0.1)', rating: 2 },
            { label: 'Good', color: 'var(--color-rating-good)', bg: 'rgba(34,197,94,0.1)', rating: 4 },
            { label: 'Easy', color: 'var(--color-rating-easy)', bg: 'rgba(59,130,246,0.1)', rating: 5 },
          ].map(({ label, color, bg, rating }) => (
            <button
              key={label}
              data-rating={String(rating)}
              style={{
                flex: 1,
                padding: '0.5rem 0',
                borderRadius: '8px',
                border: `1px solid ${color}`,
                background: bg,
                color,
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <script
        type="text/javascript"
        suppressHydrationWarning
        // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input
        dangerouslySetInnerHTML={{ __html: DECK_ACTIVATOR }}
      />
    </>
  );
}

/**
 * FlashcardMatching — Click-to-pair matching flashcard for MDX.
 *
 * Self-hydrating script pattern (same as Quiz.tsx):
 * - React renders static HTML with data attributes
 * - Inline <script> activates the component
 * - Uses document.currentScript.previousElementSibling to find root
 *
 * Content is trusted MDX author data — no user-supplied HTML is injected.
 * Pairs stored as JSON in data-pairs attribute.
 * Right column shuffled deterministically using question length seed.
 */

export interface FlashcardMatchingProps {
  question: string;
  answer: string;
  pairs: [string, string][];
}

const MATCHING_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var pairs=JSON.parse(root.dataset.pairs||'[]');
  var n=pairs.length;
  var leftContainer=root.querySelector('[data-left-col]');
  var rightContainer=root.querySelector('[data-right-col]');
  var matchTagsContainer=root.querySelector('[data-match-tags]');
  var checkBtn=root.querySelector('[data-check-btn]');
  var resultEl=root.querySelector('[data-result]');
  var explanationEl=root.querySelector('[data-explanation]');

  var qlen=parseInt(root.dataset.qlen||'0',10);
  var rightOrder=[];
  for(var i=0;i<n;i++)rightOrder.push(i);
  for(var i=n-1;i>0;i--){
    var j=Math.floor((qlen*(i+1)*7)%(i+1));
    var tmp=rightOrder[i];rightOrder[i]=rightOrder[j];rightOrder[j]=tmp;
  }

  var matched={};
  var selectedLeft=null;
  var leftBtns=[];
  var rightBtns=[];
  var done=false;

  for(var i=0;i<n;i++){
    (function(idx){
      var btn=document.createElement('button');
      btn.dataset.leftIdx=String(idx);
      btn.textContent=pairs[idx][0];
      btn.style.cssText='display:block;width:100%;padding:0.5rem 0.875rem;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text-primary);font-family:var(--font-body);font-size:0.875rem;text-align:left;cursor:pointer;transition:var(--transition);margin-bottom:0.5rem';
      btn.addEventListener('click',function(){onLeftClick(idx);});
      leftContainer.appendChild(btn);
      leftBtns[idx]=btn;
    })(i);
  }

  for(var i=0;i<n;i++){
    (function(pos){
      var origIdx=rightOrder[pos];
      var btn=document.createElement('button');
      btn.dataset.rightPos=String(pos);
      btn.dataset.origIdx=String(origIdx);
      btn.textContent=pairs[origIdx][1];
      btn.style.cssText='display:block;width:100%;padding:0.5rem 0.875rem;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text-primary);font-family:var(--font-body);font-size:0.875rem;text-align:left;cursor:pointer;transition:var(--transition);margin-bottom:0.5rem';
      btn.addEventListener('click',function(){onRightClick(origIdx,btn);});
      rightContainer.appendChild(btn);
      rightBtns[origIdx]=btn;
    })(i);
  }

  function onLeftClick(idx){
    if(done)return;
    if(leftBtns[idx].disabled)return;
    if(selectedLeft!==null){
      leftBtns[selectedLeft].style.border='1px solid var(--border)';
      leftBtns[selectedLeft].style.background='var(--bg-elevated)';
    }
    if(selectedLeft===idx){selectedLeft=null;return;}
    selectedLeft=idx;
    leftBtns[idx].style.border='1px solid var(--accent-primary)';
    leftBtns[idx].style.background='var(--accent-glow)';
  }

  function onRightClick(origIdx,btn){
    if(done)return;
    if(btn.disabled)return;
    if(selectedLeft===null)return;
    var leftIdx=selectedLeft;
    selectedLeft=null;
    leftBtns[leftIdx].style.border='1px solid #e8c468';
    leftBtns[leftIdx].style.background='rgba(232,196,104,0.12)';
    leftBtns[leftIdx].style.color='#e8c468';
    leftBtns[leftIdx].disabled=true;
    btn.style.border='1px solid #e8c468';
    btn.style.background='rgba(232,196,104,0.12)';
    btn.style.color='#e8c468';
    btn.disabled=true;
    matched[leftIdx]=origIdx;
    var tag=document.createElement('span');
    tag.dataset.matchTag=String(leftIdx);
    tag.style.cssText='display:inline-flex;align-items:center;gap:0.5rem;padding:0.25rem 0.625rem;border-radius:20px;border:1px solid #e8c468;background:rgba(232,196,104,0.1);color:#e8c468;font-family:var(--font-body);font-size:0.8rem;cursor:pointer;transition:var(--transition)';
    tag.textContent=pairs[leftIdx][0]+' \u2192 '+pairs[origIdx][1]+'  \u00d7';
    tag.addEventListener('click',function(){undoPair(leftIdx,origIdx,btn);});
    matchTagsContainer.appendChild(tag);
    updateCheckBtn();
  }

  function undoPair(leftIdx,origIdx,rightBtn){
    if(done)return;
    delete matched[leftIdx];
    leftBtns[leftIdx].style.border='1px solid var(--border)';
    leftBtns[leftIdx].style.background='var(--bg-elevated)';
    leftBtns[leftIdx].style.color='var(--text-primary)';
    leftBtns[leftIdx].disabled=false;
    rightBtn.style.border='1px solid var(--border)';
    rightBtn.style.background='var(--bg-elevated)';
    rightBtn.style.color='var(--text-primary)';
    rightBtn.disabled=false;
    var tag=matchTagsContainer.querySelector('[data-match-tag="'+leftIdx+'"]');
    if(tag)matchTagsContainer.removeChild(tag);
    updateCheckBtn();
  }

  function updateCheckBtn(){
    var count=Object.keys(matched).length;
    checkBtn.disabled=(count<n);
    checkBtn.style.opacity=count<n?'0.5':'1';
    checkBtn.style.cursor=count<n?'not-allowed':'pointer';
  }
  updateCheckBtn();

  checkBtn.addEventListener('click',function(){
    if(done)return;done=true;
    var allCorrect=true;
    for(var i=0;i<pairs.length;i++){
      var isCorrect=(matched[i]===i);
      if(!isCorrect)allCorrect=false;
      var lb=leftBtns[i];
      var rb=rightBtns[matched[i]];
      if(isCorrect){
        lb.style.border='1px solid var(--color-rating-good)';
        lb.style.background='rgba(34,197,94,0.08)';
        lb.style.color='var(--color-rating-good)';
        if(rb){rb.style.border='1px solid var(--color-rating-good)';rb.style.background='rgba(34,197,94,0.08)';rb.style.color='var(--color-rating-good)';}
      } else {
        lb.style.border='1px solid var(--color-rating-again)';
        lb.style.background='rgba(239,68,68,0.08)';
        lb.style.color='var(--color-rating-again)';
        if(rb){rb.style.border='1px solid var(--color-rating-again)';rb.style.background='rgba(239,68,68,0.08)';rb.style.color='var(--color-rating-again)';}
      }
    }
    var tags=matchTagsContainer.querySelectorAll('[data-match-tag]');
    tags.forEach(function(tag){
      tag.style.cursor='default';
      var lidx=parseInt(tag.dataset.matchTag,10);
      var isOk=(matched[lidx]===lidx);
      tag.style.borderColor=isOk?'var(--color-rating-good)':'var(--color-rating-again)';
      tag.style.background=isOk?'rgba(34,197,94,0.08)':'rgba(239,68,68,0.08)';
      tag.style.color=isOk?'var(--color-rating-good)':'var(--color-rating-again)';
    });
    if(resultEl){
      resultEl.style.display='block';
      var heading=resultEl.querySelector('[data-result-heading]');
      var list=resultEl.querySelector('[data-result-list]');
      if(heading){heading.textContent=allCorrect?'All correct!':'Correct pairs:';heading.style.color=allCorrect?'var(--color-rating-good)':'var(--color-rating-again)';}
      if(list){
        list.innerHTML='';
        for(var i=0;i<pairs.length;i++){
          var li=document.createElement('li');
          li.style.cssText='font-family:var(--font-body);font-size:0.875rem;color:var(--text-secondary);margin-bottom:0.25rem';
          li.textContent=pairs[i][0]+' \u2192 '+pairs[i][1];
          list.appendChild(li);
        }
      }
    }
    if(explanationEl)explanationEl.style.display='block';
    root.dispatchEvent(new CustomEvent('flashcard-rate',{bubbles:true,detail:{rating:allCorrect?'good':'again'}}));
  });
})();`;

export function FlashcardMatching({ question, answer, pairs }: FlashcardMatchingProps) {
  return (
    <>
      <div
        data-pairs={JSON.stringify(pairs)}
        data-qlen={String(question.length)}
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
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--accent-primary)', background: 'var(--accent-glow)', borderRadius: '4px', padding: '2px 8px' }}>
            Matching
          </span>
        </div>

        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.25rem', marginTop: '0.75rem', lineHeight: 1.4 }}>
          {question}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              Terms
            </p>
            <div data-left-col="" />
          </div>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              Definitions
            </p>
            <div data-right-col="" />
          </div>
        </div>

        <div
          data-match-tags=""
          style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.5rem', marginBottom: '1rem', minHeight: '2rem' }}
        />

        <button
          data-check-btn=""
          disabled
          style={{ padding: '0.5rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--accent-primary)', color: 'var(--bg-surface)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', cursor: 'not-allowed', transition: 'var(--transition)', opacity: 0.5 }}
        >
          Check Matches
        </button>

        <div
          data-result=""
          style={{ display: 'none', marginTop: '1rem', background: 'var(--bg-elevated)', borderRadius: '8px', padding: '0.75rem 1rem' }}
        >
          <strong data-result-heading="" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.875rem', marginBottom: '0.5rem' }} />
          <ul data-result-list="" style={{ margin: 0, paddingLeft: '1.25rem' }} />
        </div>

        <div
          data-explanation=""
          style={{ display: 'none', marginTop: '1rem', background: 'var(--bg-elevated)', borderRadius: '8px', padding: '0.75rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}
        >
          <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.25rem' }}>Answer:</strong>
          {answer}
        </div>
      </div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: trusted MDX author content, no user input */}
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: MATCHING_ACTIVATOR }}
      />
    </>
  );
}

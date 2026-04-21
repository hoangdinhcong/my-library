/**
 * ConceptMap — MDX component for the Athenaeum.
 *
 * Interactive concept graph using SVG with a simple force-directed layout.
 * Nodes are draggable, colored by group, edges shown as gray lines.
 * Uses the self-hydrating script pattern (same as Quiz.tsx).
 *
 * Build mode shows a placeholder (full feature planned for later).
 */

export interface ConceptMapNode {
  id: string;
  label: string;
  group?: string;
}

export interface ConceptMapEdge {
  source: string;
  target: string;
  label?: string;
}

export interface ConceptMapProps {
  nodes: ConceptMapNode[];
  edges: ConceptMapEdge[];
  mode?: 'explore' | 'build';
}

// ─── Self-hydrating activator script ─────────────────────────────────────────
// Implements a basic force-directed layout in plain JS with SVG.
// Reads node/edge data from data attributes on the container.

const CONCEPTMAP_ACTIVATOR = `(function(){
  var root=document.currentScript.previousElementSibling;
  if(!root||root.dataset.activated)return;
  root.dataset.activated='1';

  var nodesData, edgesData;
  try {
    nodesData=JSON.parse(root.dataset.nodes||'[]');
    edgesData=JSON.parse(root.dataset.edges||'[]');
  } catch(e){ return; }

  if(!nodesData.length) return;

  var W=root.clientWidth||600, H=400;
  var NODE_R=28;
  var COLORS=['#6366f1','#22c55e','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#ec4899','#14b8a6'];
  var groups={};
  var groupIdx=0;

  function groupColor(g){
    var key=g||'__default__';
    if(!(key in groups)){groups[key]=COLORS[groupIdx%COLORS.length];groupIdx++;}
    return groups[key];
  }

  // Place nodes in a circle initially
  var n=nodesData.length;
  var cx=W/2, cy=H/2, radius=Math.min(W,H)*0.35;
  var pos=nodesData.map(function(nd,i){
    var angle=(2*Math.PI*i/n)-Math.PI/2;
    return {
      id:nd.id, label:nd.label, group:nd.group,
      x:cx+radius*Math.cos(angle),
      y:cy+radius*Math.sin(angle),
      vx:0, vy:0,
      fixed:false
    };
  });

  var idxMap={};
  pos.forEach(function(p,i){idxMap[p.id]=i;});

  // Build SVG
  var svgNS='http://www.w3.org/2000/svg';
  var svg=document.createElementNS(svgNS,'svg');
  svg.setAttribute('width','100%');
  svg.setAttribute('height',H);
  svg.style.display='block';

  // Defs for arrowhead
  var defs=document.createElementNS(svgNS,'defs');
  var marker=document.createElementNS(svgNS,'marker');
  var arrId='arr-'+Math.random().toString(36).slice(2);
  marker.setAttribute('id',arrId);
  marker.setAttribute('markerWidth','8');
  marker.setAttribute('markerHeight','8');
  marker.setAttribute('refX','6');
  marker.setAttribute('refY','3');
  marker.setAttribute('orient','auto');
  var arrPath=document.createElementNS(svgNS,'path');
  arrPath.setAttribute('d','M0,0 L0,6 L8,3 z');
  arrPath.setAttribute('fill','#6b7280');
  marker.appendChild(arrPath);
  defs.appendChild(marker);
  svg.appendChild(defs);

  // Edge lines (appended first so nodes render on top)
  var edgeEls=edgesData.map(function(e){
    var line=document.createElementNS(svgNS,'line');
    line.setAttribute('stroke','#6b7280');
    line.setAttribute('stroke-width','1.5');
    line.setAttribute('stroke-opacity','0.5');
    line.setAttribute('marker-end','url(#'+arrId+')');
    svg.appendChild(line);

    var labelEl=null;
    if(e.label){
      labelEl=document.createElementNS(svgNS,'text');
      labelEl.setAttribute('font-size','10');
      labelEl.setAttribute('fill','#9ca3af');
      labelEl.setAttribute('text-anchor','middle');
      labelEl.setAttribute('dominant-baseline','middle');
      labelEl.setAttribute('pointer-events','none');
      labelEl.textContent=e.label;
      svg.appendChild(labelEl);
    }
    return {src:e.source,tgt:e.target,line:line,labelEl:labelEl};
  });

  // Physics constants
  var REPULSION=3000, SPRING_STIFFNESS=0.06, REST_LEN=120, GRAVITY=0.003, DAMPING=0.85;
  // Alpha cooling
  var alpha=1.0;
  var dragIdx=-1;
  var rafId=null;

  // Convert client coords to SVG coords
  function clientToSVG(clientX, clientY){
    var pt=svg.createSVGPoint();
    pt.x=clientX; pt.y=clientY;
    var ctm=svg.getScreenCTM();
    if(!ctm) return {x:clientX, y:clientY};
    return pt.matrixTransform(ctm.inverse());
  }

  function restartAlpha(val){
    alpha=val||1.0;
    if(!rafId) rafId=requestAnimationFrame(loop);
  }

  // Node groups (circle + text)
  var nodeEls=pos.map(function(p,i){
    var g=document.createElementNS(svgNS,'g');
    g.style.cursor='grab';

    var circle=document.createElementNS(svgNS,'circle');
    circle.setAttribute('r',NODE_R);
    circle.setAttribute('fill',groupColor(p.group));
    circle.setAttribute('fill-opacity','0.15');
    circle.setAttribute('stroke',groupColor(p.group));
    circle.setAttribute('stroke-width','2');

    var text=document.createElementNS(svgNS,'text');
    text.setAttribute('text-anchor','middle');
    text.setAttribute('dominant-baseline','middle');
    text.setAttribute('font-size','11');
    text.setAttribute('font-weight','600');
    text.setAttribute('fill',groupColor(p.group));
    text.setAttribute('pointer-events','none');
    // Wrap label if long
    var words=p.label.split(' ');
    if(words.length<=2){
      text.textContent=p.label;
    } else {
      var t1=document.createElementNS(svgNS,'tspan');
      t1.setAttribute('x','0');t1.setAttribute('dy','-0.6em');
      t1.textContent=words.slice(0,Math.ceil(words.length/2)).join(' ');
      var t2=document.createElementNS(svgNS,'tspan');
      t2.setAttribute('x','0');t2.setAttribute('dy','1.2em');
      t2.textContent=words.slice(Math.ceil(words.length/2)).join(' ');
      text.appendChild(t1);text.appendChild(t2);
    }

    g.appendChild(circle);
    g.appendChild(text);
    svg.appendChild(g);

    // Mouse drag
    g.addEventListener('mousedown',function(ev){
      dragIdx=i;
      p.fixed=true;
      p.vx=0; p.vy=0;
      g.style.cursor='grabbing';
      ev.preventDefault();
    });

    // Touch drag
    g.addEventListener('touchstart',function(ev){
      dragIdx=i;
      p.fixed=true;
      p.vx=0; p.vy=0;
      ev.preventDefault();
    },{passive:false});

    return {g:g,circle:circle,text:text,p:p};
  });

  root.appendChild(svg);

  // SVG-scoped mouse/touch move + up handlers (no global document listeners — avoids memory leaks)
  svg.addEventListener('mousemove',function(ev){
    if(dragIdx<0) return;
    var svgP=clientToSVG(ev.clientX, ev.clientY);
    var p=pos[dragIdx];
    p.x=Math.max(NODE_R+4,Math.min(W-NODE_R-4,svgP.x));
    p.y=Math.max(NODE_R+4,Math.min(H-NODE_R-4,svgP.y));
    p.vx=0; p.vy=0;
    restartAlpha(Math.max(alpha,0.3));
    render();
  });

  svg.addEventListener('mouseup',function(){
    if(dragIdx<0) return;
    pos[dragIdx].fixed=false;
    nodeEls[dragIdx].g.style.cursor='grab';
    dragIdx=-1;
    restartAlpha(0.3);
  });

  svg.addEventListener('mouseleave',function(){
    if(dragIdx<0) return;
    pos[dragIdx].fixed=false;
    dragIdx=-1;
    restartAlpha(0.3);
  });

  svg.addEventListener('touchmove',function(ev){
    if(dragIdx<0) return;
    var t=ev.touches[0];
    var svgP=clientToSVG(t.clientX, t.clientY);
    var p=pos[dragIdx];
    p.x=Math.max(NODE_R+4,Math.min(W-NODE_R-4,svgP.x));
    p.y=Math.max(NODE_R+4,Math.min(H-NODE_R-4,svgP.y));
    p.vx=0; p.vy=0;
    restartAlpha(Math.max(alpha,0.3));
    render();
    ev.preventDefault();
  },{passive:false});

  svg.addEventListener('touchend',function(){
    if(dragIdx<0) return;
    pos[dragIdx].fixed=false;
    dragIdx=-1;
    restartAlpha(0.3);
  });

  function tick(){
    // Charge repulsion between all pairs
    for(var i=0;i<pos.length;i++){
      for(var j=i+1;j<pos.length;j++){
        var dx=pos[j].x-pos[i].x, dy=pos[j].y-pos[i].y;
        var dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<1) dist=1;
        var minDist=NODE_R*2;
        if(dist<minDist) dist=minDist;
        var force=REPULSION/(dist*dist);
        var fx=force*(dx/dist), fy=force*(dy/dist);
        if(!pos[i].fixed){pos[i].vx-=fx;pos[i].vy-=fy;}
        if(!pos[j].fixed){pos[j].vx+=fx;pos[j].vy+=fy;}
      }
    }
    // Spring attraction along edges
    edgesData.forEach(function(e){
      var si=idxMap[e.source],ti=idxMap[e.target];
      if(si===undefined||ti===undefined)return;
      var dx=pos[ti].x-pos[si].x,dy=pos[ti].y-pos[si].y;
      var dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<1) dist=1;
      var force=SPRING_STIFFNESS*(dist-REST_LEN);
      var fx=force*(dx/dist),fy=force*(dy/dist);
      if(!pos[si].fixed){pos[si].vx+=fx;pos[si].vy+=fy;}
      if(!pos[ti].fixed){pos[ti].vx-=fx;pos[ti].vy-=fy;}
    });
    // Center gravity
    pos.forEach(function(p){
      if(p.fixed) return;
      p.vx+=(cx-p.x)*GRAVITY;
      p.vy+=(cy-p.y)*GRAVITY;
    });
    // Integrate velocity + damping + bounds
    pos.forEach(function(p){
      if(p.fixed) return;
      p.vx*=DAMPING; p.vy*=DAMPING;
      p.x+=p.vx; p.y+=p.vy;
      p.x=Math.max(NODE_R+4,Math.min(W-NODE_R-4,p.x));
      p.y=Math.max(NODE_R+4,Math.min(H-NODE_R-4,p.y));
    });
    alpha*=0.99;
  }

  function render(){
    nodeEls.forEach(function(ne){
      ne.g.setAttribute('transform','translate('+ne.p.x+','+ne.p.y+')');
    });
    edgeEls.forEach(function(ee){
      var si=idxMap[ee.src],ti=idxMap[ee.tgt];
      if(si===undefined||ti===undefined)return;
      var sp=pos[si],tp=pos[ti];
      var dx=tp.x-sp.x,dy=tp.y-sp.y;
      var dist=Math.sqrt(dx*dx+dy*dy)||1;
      var ex=sp.x+dx/dist*NODE_R,ey=sp.y+dy/dist*NODE_R;
      var tx=tp.x-dx/dist*(NODE_R+8),ty=tp.y-dy/dist*(NODE_R+8);
      ee.line.setAttribute('x1',ex);ee.line.setAttribute('y1',ey);
      ee.line.setAttribute('x2',tx);ee.line.setAttribute('y2',ty);
      if(ee.labelEl){
        ee.labelEl.setAttribute('x',(ex+tx)/2);
        ee.labelEl.setAttribute('y',(ey+ty)/2-8);
      }
    });
  }

  function loop(){
    if(alpha<0.001 && dragIdx<0){
      // Settled — stop the loop
      rafId=null;
      render();
      return;
    }
    if(dragIdx<0){
      // Only run physics when not dragging (drag updates position directly)
      tick();
    }
    render();
    rafId=requestAnimationFrame(loop);
  }

  // Initial render then start simulation
  render();
  rafId=requestAnimationFrame(loop);
})();`;

// ─── Main export ──────────────────────────────────────────────────────────────

export function ConceptMap({ nodes, edges, mode = 'explore' }: ConceptMapProps) {
  if (mode === 'build') {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '2rem',
        margin: '1.5rem 0',
        minHeight: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-tertiary)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.9rem',
        boxShadow: 'var(--shadow-card)',
      }}>
        Build mode: construct from memory (coming soon)
      </div>
    );
  }

  const nodesJson = JSON.stringify(nodes);
  const edgesJson = JSON.stringify(edges);

  // The inline script reads data attributes and builds a force-directed SVG graph.
  // Content is trusted MDX author data — no user-supplied HTML is injected.
  const activatorScript = { __html: CONCEPTMAP_ACTIVATOR };

  return (
    <>
      <div
        data-nodes={nodesJson}
        data-edges={edgesJson}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          margin: '1.5rem 0',
          minHeight: '400px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-card)',
          position: 'relative',
        }}
      >
        {/* Static fallback: node list for non-JS / SSR context */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '0.75rem', fontSize: '11px', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)', background: 'var(--accent-glow)', display: 'inline-block', borderRadius: '4px', padding: '2px 8px' }}>
            Concept Map
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem' }}>
            {nodes.map(node => (
              <span
                key={node.id}
                style={{
                  padding: '0.375rem 0.75rem',
                  borderRadius: '20px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                }}
              >
                {node.label}
              </span>
            ))}
          </div>
          <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-body)' }}>
            Interactive graph loads with JavaScript.
          </p>
        </div>
      </div>
      <script
        type="text/javascript"
        suppressHydrationWarning
        dangerouslySetInnerHTML={activatorScript}
      />
    </>
  );
}

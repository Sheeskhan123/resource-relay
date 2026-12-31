/* Original offline-capable animation layer. Rendering only; never fabricates agent calls. */
(() => {
const doc=document, el=id=>doc.getElementById(id);
const root=doc.documentElement, motionPref=matchMedia('(prefers-reduced-motion: reduce)');
// Always follow the device preference; ignore the obsolete local toggle preference.
let enabled=!motionPref.matches;
const hero=doc.querySelector('.hero-visual'), canvas=el('network-canvas'), ctx=canvas?.getContext('2d');
const nodes=hero?[...hero.querySelectorAll('.node')]:[], core=hero?.querySelector('.core');
let visible=true,timestamp=0,frame=0,raf=0,w=0,h=0,ratio=1,pointer={x:0,y:0},ease={x:0,y:0},drag=false,spinOffset=0,dragX=0,active='',previous=0;
const colors={gear:'#a5ffca',spaces:'#81dcff',learn:'#d3bcff',check:'#fbd58f'};
const positions=[{x:.22,y:.25,phase:.15},{x:.77,y:.28,phase:1.6},{x:.75,y:.74,phase:2.8},{x:.24,y:.76,phase:4.2}];
const stars=Array.from({length:68},(_,i)=>{const random=n=>{let v=Math.sin(n*731.77+13.2)*43758.5453;return v-Math.floor(v)};return {x:random(i*4),y:random(i*4+1),r:.5+random(i*4+2)*1.5,p:random(i*4+3)*Math.PI*2}});
const points=Array.from({length:190},(_,i)=>{let y=1-2*(i+.5)/190, r=Math.sqrt(1-y*y),a=i*2.39996323;return {x:r*Math.cos(a),y,z:r*Math.sin(a)}});
const tau=Math.PI*2;
function paint(){
 if(!ctx||!w||!h)return;
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
 const cx=w*.5,cy=h*.50,clock=enabled?timestamp:1.7,angle=clock*.30+spinOffset+ease.x*.35,tilt=.35+ease.y*.45;
 // Soft luminous atmosphere behind an actual perspective-projected spherical wire mesh.
 const g=ctx.createRadialGradient(cx,cy,8,cx,cy,Math.min(w,h)*.52);g.addColorStop(0,'rgba(84,255,195,.25)');g.addColorStop(.36,'rgba(51,208,183,.11)');g.addColorStop(1,'rgba(13,40,44,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(const s of stars){ctx.beginPath();ctx.fillStyle='rgba(166,248,228,'+(.16+.52*(.5+.5*Math.sin(clock*2+s.p)))+')';ctx.arc(s.x*w+Math.sin(clock*.25+s.p)*7,s.y*h,s.r,0,tau);ctx.fill()}
 const radius=Math.min(w,h)*.318;
 // Luminous sweep is purely an illustration of the network topology.
 ctx.save();ctx.translate(cx,cy);
 for(let k=0;k<3;k++){
   const rad=radius*(1.16+k*.21),a=clock*(k%2?-.48:.38)+k*2.3;
   ctx.beginPath();ctx.arc(0,0,rad,a,a+Math.PI*.62);ctx.strokeStyle=['rgba(93,246,198,.60)','rgba(90,181,255,.39)','rgba(192,174,255,.28)'][k];ctx.lineWidth=k===0?2:1;ctx.stroke();
   ctx.beginPath();ctx.arc(rad*Math.cos(a+Math.PI*.62),rad*Math.sin(a+Math.PI*.62),k===0?3.8:2.5,0,tau);ctx.fillStyle=['#c2ffe2','#91d6ff','#d3baff'][k];ctx.fill();
 }ctx.restore();
 const project=(p)=>{const ax=p.x*Math.cos(angle)+p.z*Math.sin(angle),az=-p.x*Math.sin(angle)+p.z*Math.cos(angle),ay=p.y*Math.cos(tilt)-az*Math.sin(tilt),z=p.y*Math.sin(tilt)+az*Math.cos(tilt),scale=2.9/(2.9-z);return {x:cx+ax*radius*scale,y:cy+ay*radius*scale,z,scale}};
 // Revolving latitude and meridian paths.
 const lines=[];
 for(let k=0;k<5;k++){let lat=-1.22+k*.61;let row=[];for(let i=0;i<=44;i++){let a=i/44*tau;row.push(project({x:Math.cos(lat)*Math.cos(a),y:Math.sin(lat),z:Math.cos(lat)*Math.sin(a)}))}lines.push(row)}
 for(let k=0;k<8;k++){let lon=k*Math.PI/8;let row=[];for(let i=0;i<=44;i++){let a=i/44*tau;row.push(project({x:Math.cos(a)*Math.cos(lon),y:Math.sin(a),z:Math.cos(a)*Math.sin(lon)}))}lines.push(row)}
 ctx.lineWidth=.85;
 // Batch all front and back wire segments, then points into 3 opacity buckets.
 for(const front of [false,true]){ctx.beginPath();for(const line of lines)for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i];if((a.z>0)!==front)continue;ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)}ctx.strokeStyle=front?'rgba(127,250,222,.32)':'rgba(127,250,222,.12)';ctx.stroke()}
 const projected=points.map(project);for(let k=0;k<3;k++){ctx.beginPath();for(const p of projected){if(Math.min(2,Math.floor((p.z+1)*1.5))!==k)continue;const r=Math.max(.5,p.scale*1.55);ctx.moveTo(p.x+r,p.y);ctx.arc(p.x,p.y,r,0,tau)}ctx.fillStyle='rgba(191,255,228,'+(.22+k*.21)+')';ctx.fill()}
 // Rotating horizontal data rings and vivid satellites.
 for(let i=0;i<3;i++){
  const a=angle*(i%2?-1:1)+i*1.04,rx=radius*(1.34+i*.14),ry=radius*(.38+i*.12);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(.43+Math.sin(clock*.4+i)*.12+i*.38);ctx.lineWidth=i===1?1.4:.9;ctx.strokeStyle=i===1?'rgba(136,241,255,.38)':'rgba(156,255,214,.32)';ctx.setLineDash(i===1?[10,8]:[3,7]);ctx.lineDashOffset=-clock*19;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,tau);ctx.stroke();ctx.setLineDash([]);for(let j=0;j<2;j++){const v=a+j*Math.PI;ctx.shadowBlur=0;ctx.fillStyle=j?'#b4fff5':'#9afcc4';ctx.beginPath();ctx.arc(Math.cos(v)*rx,Math.sin(v)*ry,3.7,0,tau);ctx.fill()}ctx.restore();
 }
 // Animated data pulses connecting real clickable resource-provider cards.
 const mobile=w<420, amp=mobile?15:24;
 nodes.forEach((node,i)=>{
  const base=positions[i],px=w*base.x+Math.sin(clock*1.55+base.phase)*amp+ease.x*(10+i*2),py=h*base.y+Math.cos(clock*1.35+base.phase)*amp*.72+ease.y*(14+i*2);
  const margin=mobile?57:72, nX=Math.min(w-margin,Math.max(margin,px)), nY=Math.min(h-62,Math.max(64,py));
  const baseX=Math.min(w-margin,Math.max(margin,w*base.x)),baseY=Math.min(h-62,Math.max(64,h*base.y));const inner=node.querySelector('.node-body');node.style.left=baseX+'px';node.style.top=baseY+'px';inner.style.transform='translate3d('+(nX-baseX)+'px,'+(nY-baseY)+'px,0)';
  const color=colors[node.dataset.graph],isActive=active===node.dataset.graph;
  ctx.save();const mx=cx+(nX-cx)*.45+(i%2?-1:1)*35,my=cy+(nY-cy)*.50+Math.sin(clock+i)*20;
  ctx.strokeStyle=color+(isActive?'db':'68');ctx.lineWidth=isActive?2.5:1.35;ctx.shadowBlur=0;ctx.setLineDash([5,7]);ctx.lineDashOffset=-clock*20;
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.quadraticCurveTo(mx,my,nX,nY);ctx.stroke();ctx.setLineDash([]);
  for(let j=0;j<3;j++){const u=(clock*.42+i*.21+j/3)%1,rev=(j===1?1-u:u),v=1-rev,x=v*v*cx+2*v*rev*mx+rev*rev*nX,y=v*v*cy+2*v*rev*my+rev*rev*nY;ctx.fillStyle=color;ctx.shadowBlur=0;ctx.beginPath();ctx.arc(x,y,isActive?4.7:3.5,0,tau);ctx.fill()}
  ctx.restore()
 });
 
 frame++;
}
function loop(now){raf=0;if(!visible||!enabled||doc.hidden)return;if(!previous)previous=now;timestamp+=Math.min(.25,(now-previous)/1000);previous=now;ease.x+=(pointer.x-ease.x)*.055;ease.y+=(pointer.y-ease.y)*.055;paint();raf=requestAnimationFrame(loop)}
function start(){if(!raf&&enabled&&visible&&!doc.hidden){previous=0;raf=requestAnimationFrame(loop)}else if(!enabled)paint()}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0}
function resize(){if(!hero||!canvas)return;const rect=hero.getBoundingClientRect();if(rect.width<1||rect.height<1)return;w=rect.width;h=rect.height;ratio=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);paint()}
if(hero&&canvas){new ResizeObserver(resize).observe(hero);new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){resize();start()}else stop()},{threshold:.04}).observe(hero);
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();pointer.x=(e.clientX-r.left-r.width/2)/(r.width/2);pointer.y=(e.clientY-r.top-r.height/2)/(r.height/2);if(drag){spinOffset+=(e.clientX-dragX)*.012;dragX=e.clientX}if(!enabled)paint()});
 hero.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;dragX=e.clientX;hero.setPointerCapture?.(e.pointerId)});
 hero.addEventListener('pointerup',()=>drag=false);hero.addEventListener('pointercancel',()=>drag=false);hero.addEventListener('pointerleave',()=>{pointer={x:0,y:0};drag=false});
 nodes.forEach(n=>{n.addEventListener('pointerenter',()=>active=n.dataset.graph);n.addEventListener('pointerleave',()=>active='');n.addEventListener('focus',()=>active=n.dataset.graph);n.addEventListener('blur',()=>active='');if(n.dataset.provider)n.addEventListener('click',()=>{el('category').value=n.dataset.provider;doc.querySelector('[data-view="directory"]').click()})});
 resize();start();
}
function syncMotion(){root.dataset.motion=enabled?'on':'off';if(enabled){start();scanReveal()}else {stop();doc.querySelectorAll('.motion-await').forEach(n=>n.classList.remove('motion-await'));paint()}}
motionPref.addEventListener('change',e=>{enabled=!e.matches;syncMotion()});
doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();else start()});
const revealObs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('motion-await');if(enabled)entry.target.classList.add('motion-enter');revealObs.unobserve(entry.target)}}},{threshold:.05,rootMargin:'0px 0px 18px 0px'});
function scanReveal(){for(const n of doc.querySelectorAll('.view:not([hidden]) .motion-stagger > *, .view:not([hidden]) .section-heading, .view:not([hidden]) .network-mode, .view:not([hidden]) .setup-banner, .view:not([hidden]) .panel, .view:not([hidden]) .page-heading, .view:not([hidden]) .journey-hub, .view:not([hidden]) .atlas-hero, .view:not([hidden]) .resource, .view:not([hidden]) .journey-step, .view:not([hidden]) .tool-entry, .view:not([hidden]) .path-block')){if(n.classList.contains('motion-reveal'))continue;n.classList.add('motion-reveal');n.style.setProperty('--rr-delay',Math.min(4,[...n.parentElement.children].indexOf(n))*75+'ms');if(enabled&&n.getBoundingClientRect().top>innerHeight){n.classList.add('motion-await');revealObs.observe(n)}else if(enabled)n.classList.add('motion-enter')}}
function count(elm){if(!enabled||!elm)return;const num=Number(elm.textContent.trim());if(!Number.isFinite(num)||num===0)return;let s=performance.now(), token=(elm._counterToken||0)+1;elm._counterToken=token;const tick=now=>{if(elm._counterToken!==token)return;if(!enabled){elm.textContent=num;return}let p=Math.min(1,(now-s)/650);elm.textContent=Math.round(num*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);else{elm.textContent=num;elm.classList.add('count-pulse');setTimeout(()=>elm.classList.remove('count-pulse'),450)}};requestAnimationFrame(tick)}
let solveTimer;
function animateResults(){const execution=doc.querySelector('.execution');if(enabled)execution?.classList.add('solving');clearTimeout(solveTimer);solveTimer=setTimeout(()=>execution?.classList.remove('solving'),1600);
 doc.querySelectorAll('#execution-log .log-row').forEach((n,i)=>n.style.setProperty('--rr-delay',enabled?i*120+'ms':'0ms'));
 doc.querySelectorAll('#plans .plan').forEach((n,i)=>n.style.setProperty('--rr-delay',enabled?i*85+'ms':'0ms'));
 doc.querySelectorAll('.timeline-item').forEach((n,i)=>n.style.setProperty('--rr-delay',enabled?i*120+'ms':'0ms'));
}
window.addEventListener('rr-plan',animateResults);window.addEventListener('rr-selection',()=>{doc.querySelectorAll('.timeline-item').forEach((n,i)=>n.style.setProperty('--rr-delay',i*90+'ms'))});
window.addEventListener('rr-view',()=>{scanReveal();if(!el('overview').hidden){resize();start()}});
window.addEventListener('rr-saved',()=>{const n=el('overview-saved');if(n&&!el('overview').hidden)count(n)});
let tiltBound=new WeakSet();
function bindCards(){if(!matchMedia('(pointer:fine)').matches)return;doc.querySelectorAll('.provider,.stat,.resource,.plan').forEach(n=>{if(tiltBound.has(n))return;tiltBound.add(n);n.addEventListener('pointermove',e=>{if(!enabled)return;let r=n.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;n.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+(-y*9)+'deg) translateY(-3px)'});n.addEventListener('pointerleave',()=>n.style.transform='')})}
let queued=false;new MutationObserver(m=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;bindCards();scanReveal()})}}).observe(doc.querySelector('main'),{childList:true,subtree:true});
window.addEventListener('scroll',()=>{const total=doc.documentElement.scrollHeight-innerHeight;root.style.setProperty('--scroll-progress',(total>0?Math.min(100,100*scrollY/total):0)+'%')},{passive:true});
syncMotion();bindCards();scanReveal();if(enabled){[...doc.querySelectorAll('[data-stat]'),el('catalog-count')].forEach(count)}
// Counts actual completed runtime spans, including unsuccessful attempts. No model result is inferred.
let traceCounts={llm:0,peer:0,tool:0,issue:0},traceTimers=new Map();
function onTrace({detail:t}){
 if(!t||!['llm','remote_call','remote_fetch','tool','action','run','agent'].includes(t.kind)||t.phase!=='end')return;
 const affected=[];
 if(t.kind==='llm')affected.push('llm');
 if(['remote_call','remote_fetch'].includes(t.kind))affected.push('peer');
 if(['tool','action'].includes(t.kind))affected.push('tool');
 if(t.status!=='ok')affected.push('issue');
 for(const k of affected){
  traceCounts[k]++;if(el('trace-'+k))el('trace-'+k).textContent=String(traceCounts[k]);
  const card=doc.querySelector('[data-trace-kind="'+k+'"]');if(card&&enabled){clearTimeout(traceTimers.get(k));card.classList.remove('trace-hit');requestAnimationFrame(()=>card.classList.add('trace-hit'));traceTimers.set(k,setTimeout(()=>card.classList.remove('trace-hit'),800))}
 }
 const status=el('trace-state');if(status){const good=t.status==='ok';status.textContent=good?'Runtime span completed':'Runtime span not OK';status.classList.toggle('trace-warning',!good)}
}
window.addEventListener('relay-ready',e=>e.detail?.trace?.addEventListener('event',onTrace));
// Read-only test state for verifying real motion rather than a screenshot.
// Animation on true rendered state changes only; never adds data or simulates model activity.
const resultRows=['plans','timeline','execution-log','lab-ranked','comparison','lab-distribution','recovery-results','atlas-map','atlas-result','evidence-result','ledger-events','session-checklist','pathway-blocks','directory-list','network-nodes','artifact-cards','saved-list','live-log'];
const resultValues=['total-cost','total-time','coverage','capacity-label','lab-feasible','lab-evaluated','lab-eligible','atlas-count','atlas-base-count','atlas-max','session-percent','session-done','session-time','session-cost','path-total','path-free','path-count','request-selected','request-status','favorite-count','trace-state','trace-llm','trace-peer','trace-tool','trace-issue','ledger-remote','ledger-tools','ledger-errors'];
function restartEffect(n,cls,delay=0){
 if(!n||!enabled||!n.closest('.view:not([hidden])')||!n.isConnected)return;
 n.classList.remove(cls);n.style.setProperty('--result-delay',delay+'ms');
 // Read the element's box after changing its animation class so repeated results replay.
 void n.offsetWidth;n.classList.add(cls);
}
for(const id of resultRows){
 const box=el(id);if(!box)continue;
 new MutationObserver((changes)=>{
   if(!enabled||!box.closest('.view:not([hidden])'))return;
   const items=[...box.children].filter(n=>n.nodeType===1);
   // Actual cards/rows are staggered; existing elements keep their state.
   const added=new Set(changes.flatMap(m=>[...m.addedNodes]).filter(n=>n.nodeType===1));
   if(!added.size&&id!=='evidence-result')return;
   if(items.length)items.slice(0,28).forEach((n,i)=>{if(added.has(n)||n.querySelector&&[...added].some(a=>n.contains(a)))restartEffect(n,'result-arrive',Math.min(i,7)*68)});
   restartEffect(box,'result-update');
 }).observe(box,{childList:true,subtree:true});
}
for(const id of resultValues){
 const n=el(id);if(!n)continue;let old=n.textContent;
 new MutationObserver(()=>{const now=n.textContent;if(now===old)return;old=now;restartEffect(n,'result-value');if(id==='request-status')restartEffect(el('request-draft'),'result-update')}).observe(n,{childList:true,characterData:true,subtree:true});
}
doc.addEventListener('click',e=>{const b=e.target.closest('.view button');if(!b||b.disabled||!enabled)return;restartEffect(b,'feature-interact')});
doc.addEventListener('animationend',e=>{for(const cls of ['result-arrive','result-update','result-value','feature-interact'])if(e.target.classList?.contains(cls))e.target.classList.remove(cls)});
window.ResourceRelayMotion={get enabled(){return enabled},get frame(){return frame},get time(){return timestamp},get nodePositions(){return nodes.map(n=>n.querySelector('.node-body').style.transform)}};
})();

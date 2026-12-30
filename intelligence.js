import {catalog} from './planner.js';
import {feasibilityGrid,inspectCandidate,summarizeTrace} from './intelligence-core.js';
(() => {
const el=id=>document.getElementById(id);
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'PKR '+n.toLocaleString('en-PK');
const formBrief=f=>({topic:f.elements.topic.value,budget:Number(f.elements.budget.value),minutes:Number(f.elements.minutes.value),accessible:f.elements.accessible.checked});
const setBrief=(f,b)=>{for(const k of ['topic','budget','minutes'])f.elements[k].value=b[k];f.elements.accessible.checked=b.accessible};
const download=(filename,obj)=>{const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
let grid=null,chosen=null,verification=null;
const atlas=el('atlas-form'),evidence=el('evidence-form');
const level=n=>n===0?0:n<5?1:n<20?2:n<50?3:4;
function updateAtlas(){
 grid=feasibilityGrid(formBrief(atlas),{budgetStep:Number(atlas.elements.budgetStep.value),timeStep:Number(atlas.elements.timeStep.value),minimum:Number(atlas.elements.minimum.value)});
 if(!grid.ok){el('atlas-result').textContent=grid.reason;el('atlas-export').disabled=true;return}
 const base=grid.cells.find(c=>c.brief.budget===grid.brief.budget&&c.brief.minutes===grid.brief.minutes);
 el('atlas-count').textContent=grid.feasibleCells+'/'+grid.cells.length;el('atlas-base-count').textContent=base.total;el('atlas-max').textContent=Math.max(...grid.cells.map(x=>x.maxCoverage))+'/3';
 const cols=grid.budgets.length+1;
 let html='<div class="atlas-table" style="--cols:'+cols+'"><div class="axis-cell">MIN / PKR</div>'+grid.budgets.map(b=>'<div class="axis-cell">'+b+'</div>').join('');
 for(const t of [...grid.times].reverse()){
  html+='<div class="axis-cell">'+t+'m</div>';
  for(const b of grid.budgets){const i=grid.cells.findIndex(c=>c.brief.budget===b&&c.brief.minutes===t),c=grid.cells[i];html+='<button type="button" class="atlas-cell level-'+level(c.total)+(c===base?' baseline':'')+'" style="--i:'+i+'" data-cell="'+i+'" aria-pressed="false" aria-label="'+b+' PKR, '+t+' minutes, '+c.total+' feasible combinations"><strong>'+c.total+'</strong><small>'+c.maxCoverage+'/3</small></button>'}
 }
 el('atlas-map').innerHTML=html+'</div>';
 el('atlas-map').querySelectorAll('[data-cell]').forEach(btn=>btn.onclick=()=>chooseCell(Number(btn.dataset.cell)));el('atlas-export').disabled=false;chooseCell(grid.cells.indexOf(base));
}
function chooseCell(index){
 chosen=grid.cells[index];const {brief,total,example,maxCoverage}=chosen;
 el('atlas-map').querySelectorAll('[data-cell]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.cell)===index)));
 const bDelta=brief.budget-grid.brief.budget,tDelta=brief.minutes-grid.brief.minutes;
 const dx=n=>n>0?'+'+n:String(n);
 const text=example?'<div class="atlas-resource-list">'+example.ids.map(id=>{const x=catalog.find(i=>i.id===id);return '<div><span>'+E(x.category)+'</span><strong>'+E(x.name)+'</strong><small>'+money(x.cost)+' · '+x.minutes+' min · '+E(x.source)+'</small></div>'}).join('')+'</div><p class="atlas-detail-meta">Verified total: <b>'+money(example.cost)+'</b> · <b>'+example.minutes+' minutes</b></p><button class="primary" id="atlas-verify">Verify selected recommendation ↗</button>':'<p class="atlas-empty">No plan reaches the target here. Highest achievable category coverage: '+maxCoverage+'/3. Choose a feasible tile or lower the target.</p>';
 el('atlas-result').innerHTML='<div class="atlas-choice"><div><span class="mini-tag">SCENARIO · '+money(brief.budget)+' / '+brief.minutes+' MIN</span><h3>'+total+' qualifying combinations</h3><p class="muted">'+dx(bDelta)+' PKR and '+dx(tDelta)+' minutes from the current brief.</p></div><span class="atlas-delta">'+maxCoverage+'/3<br><small>Max coverage</small></span></div>'+text;
 if(example)el('atlas-verify').onclick=()=>{setEvidence(brief,example.ids);window.relayWorkspace.go('evidence')};
}
atlas.onsubmit=e=>{e.preventDefault();updateAtlas()};el('atlas-load').onclick=()=>{setBrief(atlas,window.relayWorkspace.openBrief());updateAtlas()};el('atlas-export').onclick=()=>{if(grid?.ok)download('resource-relay-opportunity-matrix.json',{mode:'Exact local hypothetical scenario analysis; no live bookings or availability.',...grid})};
let options='<option value="">No resource chosen</option>'+catalog.map(i=>'<option value="'+E(i.id)+'">'+E(i.id)+' · '+E(i.name)+' ('+E(i.category)+')'+'</option>').join('');
el('evidence-select').innerHTML=[1,2,3].map(i=>'<label>Resource '+i+'<select name="resource'+i+'">'+options+'</select></label>').join('');
function setEvidence(b,ids){setBrief(evidence,b);for(let i=1;i<=3;i++)evidence.elements['resource'+i].value=ids[i-1]||'';verify()}
function verify(){
 const b=formBrief(evidence),ids=[1,2,3].map(i=>evidence.elements['resource'+i].value).filter(Boolean);
 verification=inspectCandidate(b,ids);const done=verification.checks.filter(x=>x.pass).length;const count=verification.checks.length;
 const receipt=count?'<div class="receipt-ring" style="--pct:'+Math.round(done/count*100)+'%;--ring-color:'+(verification.ok?'#5bce9b':'#e7b060')+'"><div><strong>'+done+'/'+count+'</strong><small>RULES PASSED</small></div></div>':'';
 el('evidence-result').innerHTML='<div class="receipt-top">'+receipt+'<div><span class="receipt-status '+(verification.ok?'pass':'fail')+'">'+(verification.ok?'✓ VERIFIED':'! NEEDS REVIEW')+'</span><h3>'+E(verification.reason)+'</h3><p class="muted">'+(count?money(verification.cost)+' · '+verification.minutes+' min combined':'Choose resources to start.')+'</p></div></div><div class="receipt-checks">'+verification.checks.map((x,i)=>'<div class="receipt-check" style="--i:'+i+'"><span class="receipt-icon '+(x.pass?'pass':'fail')+'">'+(x.pass?'✓':'!')+'</span><strong>'+E(x.label)+'</strong><small>'+((typeof x.actual==='number')?(x.key==='budget'?money(x.actual)+' / '+money(x.limit):x.actual+' / '+x.limit+' min'):(x.pass?'Pass':'Fail'))+'</small></div>').join('')+'</div>';
 el('evidence-export').disabled=count===0;
}
evidence.onsubmit=e=>{e.preventDefault();verify()};const exampleBrief={topic:'coding',budget:200,minutes:180,accessible:true};el('evidence-valid').onclick=()=>setEvidence(exampleBrief,['G02','S03','L03']);el('evidence-invalid').onclick=()=>setEvidence({...exampleBrief,budget:0,minutes:30},['G02','G06','S04']);el('evidence-export').onclick=()=>{if(verification?.checks.length)download('resource-relay-verification.json',{mode:'Deterministic validation of illustrative and open-learning catalog data; no availability guarantee.',...verification})};
let ledger=[];function renderLedger(){
 el('ledger-remote').textContent=ledger.filter(e=>e.kind==='remote_call').length;el('ledger-tools').textContent=ledger.filter(e=>['tool','action'].includes(e.kind)).length;el('ledger-errors').textContent=ledger.filter(e=>e.status!=='ok').length;el('ledger-export').disabled=!ledger.length;
 el('ledger-events').innerHTML=ledger.length?[...ledger].reverse().slice(0,30).map((e,i)=>'<div class="ledger-row" style="--i:'+i+'"><span class="receipt-icon '+(e.status==='ok'?'pass':'fail')+'">'+(e.status==='ok'?'✓':'!')+'</span><strong>'+E(e.kind.replaceAll('_',' '))+'</strong><small>'+E(e.status)+' · '+(e.durationMs===null?'unknown duration':e.durationMs+' ms')+'</small></div>').join(''):'<p class="muted">No completed runtime spans yet. Live model access requires the hosted source and your own provider settings.</p>';
}
window.addEventListener('relay-ready',({detail})=>{detail.trace.addEventListener('event',({detail:event})=>{const safe=summarizeTrace(event);if(!safe)return;ledger.push(safe);if(ledger.length>500)ledger.shift();if(!el('evidence').hidden)renderLedger()})});
el('ledger-clear').onclick=()=>{ledger=[];renderLedger()};el('ledger-export').onclick=()=>download('resource-relay-sanitized-runtime-ledger.json',{mode:'Browser session metadata only; no model-provider or answer correctness attestation.',events:ledger});
window.addEventListener('rr-view',({detail})=>{if(detail.id==='sensitivity'&&!grid)updateAtlas();if(detail.id==='evidence'){if(!verification)setEvidence(exampleBrief,['G02','S03','L03']);renderLedger()}});
})();

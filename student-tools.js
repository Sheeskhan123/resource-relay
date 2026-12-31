import {catalog} from './planner.js';
import {learningPath,buildResourceRequest} from './student-tools-core.js';
(() => {
const el=id=>document.getElementById(id);
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
function download(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=node('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
let result=null;
function renderPath(){
 const f=el('learning-path-form');result=learningPath(f.elements.topic.value,Number(f.elements.minutes.value),f.elements.priority.value,Number(f.elements.maxBlocks.value));
 const list=el('pathway-blocks');list.replaceChildren();el('path-export').disabled=!result.ok;
 el('path-total').textContent=result.ok?result.planned+' min':'—';
 el('path-free').textContent=result.ok?result.remaining+' min':'—';
 el('path-count').textContent=result.ok?String(result.blocks.length):'0';
 el('path-status').textContent=result.ok?result.eligibleCount+' matching catalog learning resources. This sequence is a study-time suggestion, not a prerequisite or course-completion guarantee.':result.reason;
 if(!result.ok)return;
 for(const [i,b] of result.blocks.entries()){
  const row=node('article',undefined,'path-block');row.style.setProperty('--i',String(i));
  const badge=node('span',String(i+1).padStart(2,'0'),'path-index'),detail=node('div'),title=node('h3',b.name),time=node('small',b.start+'–'+b.end+' min · Suggested block · '+b.id),desc=node('p',b.description);
  const link=node('a','Open learning resource ↗','secondary dark-text');link.href=b.url;link.target='_blank';link.rel='noopener noreferrer';detail.append(time,title,desc,link);row.append(badge,detail);list.append(row);
 }
}
el('learning-path-form').addEventListener('submit',e=>{e.preventDefault();renderPath()});
el('path-export').onclick=()=>{if(!result?.ok)return;download('resource-relay-learning-path.md',['# ResourceRelay learning path','Suggested study blocks, not proof of course completion.','Topic: '+result.topic,'Total planned: '+result.planned+' minutes; spare: '+result.remaining+' minutes.','',...result.blocks.map(b=>'- '+b.start+'–'+b.end+' min | '+b.name+' | '+b.url)].join('\n'))};
const select=el('request-items');
for(const x of catalog.filter(x=>x.category!=='Learning')){
 const label=node('label',undefined,'request-choice'),box=node('input');box.type='checkbox';box.value=x.id;const text=node('div');text.append(node('strong',x.name),node('small',x.id+' · '+x.category+' · '+x.minutes+' min · PKR '+x.cost+' (illustrative)'+(x.access?' · step-free example':' · non-step-free example')));label.append(box,text);select.append(label);
}
function selected(){return [...select.querySelectorAll('input:checked')].map(x=>x.value)}
let draft=null;
function renderRequest(){
 const f=el('request-pack-form');draft=buildResourceRequest(selected(),{date:f.elements.date.value,stepFree:f.elements.stepFree.checked,maxBudget:Number(f.elements.maxBudget.value)});
 const out=el('request-draft');out.value=draft.ok?draft.draft:'';el('request-export').disabled=!draft.ok;el('request-copy').disabled=!draft.ok;
 el('request-status').textContent=draft.ok?'Illustrative catalog total: PKR '+draft.cost+' · '+draft.minutes+' min.'+(draft.notes.length?' '+draft.notes.join(' '):' Confirm actual terms with your institution.') : draft.reason;
}
select.addEventListener('change',()=>{el('request-selected').textContent=selected().length+' selected (1–3)';renderRequest()});el('request-pack-form').addEventListener('submit',e=>{e.preventDefault();renderRequest()});
el('request-pack-form').addEventListener('input',e=>{if(!select.contains(e.target))renderRequest()});
el('request-current').onclick=()=>{
 const p=window.relayWorkspace.selected;
 if(!p){el('request-status').textContent='Choose a plan in Resource Planner first, or select example resources manually.';return}
 const campus=p.ids.filter(id=>catalog.some(x=>x.id===id&&x.category!=='Learning'));
 if(!campus.length){el('request-status').textContent='The selected plan contains only open-learning links. Choose campus resources manually.';return}
 for(const box of select.querySelectorAll('input'))box.checked=campus.includes(box.value);
 const f=el('request-pack-form');f.elements.stepFree.checked=p.brief.accessible;f.elements.maxBudget.value=p.brief.budget;el('request-selected').textContent=selected().length+' selected (1–3)';renderRequest()
};
el('request-copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('request-draft').value);window.relayWorkspace.toast('Draft copied; nothing was sent.')}catch{el('request-draft').select();window.relayWorkspace.toast('Select and copy the draft manually, or download it.')}};
el('request-export').onclick=()=>{if(draft?.ok)download('resource-relay-campus-request.txt',el('request-draft').value)};
window.addEventListener('rr-view',({detail})=>{if(detail.id==='learning-path'&&!result)renderPath()});
})();

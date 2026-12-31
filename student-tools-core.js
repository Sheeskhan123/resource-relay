import {catalog,topics} from './planner.js';

// Deliberately separate from the one-per-category general resource planner.
// This is an exactly bounded online learning schedule, not a curriculum or availability promise.
export function learningPath(topic,minutes,priority='breadth',maxBlocks=4){
 if(!topics.includes(topic)||!Number.isInteger(minutes)||minutes<15||minutes>720||!['breadth','focus'].includes(priority)||!Number.isInteger(maxBlocks)||maxBlocks<1||maxBlocks>4)return {ok:false,reason:'Invalid study preferences.'};
 const eligible=catalog.filter(x=>x.category==='Learning'&&x.topics.includes(topic)&&x.cost===0&&x.access&&x.url&&x.minutes<=minutes).sort((a,b)=>a.id.localeCompare(b.id));
 if(!eligible.length)return {ok:false,reason:'No suggested learning block fits this time limit. Increase study time or choose another topic.'};
 let best=[],bestTime=0;
 const better=(items,total)=>{
  if(!best.length)return true;
  if(priority==='breadth')return items.length>best.length||(items.length===best.length&&total>bestTime);
  return total>bestTime||(total===bestTime&&items.length<best.length);
 };
 function search(index,items,total){
  if(items.length&&better(items,total)){best=[...items];bestTime=total}
  if(items.length>=maxBlocks)return;
  for(let i=index;i<eligible.length;i++){const item=eligible[i];if(total+item.minutes<=minutes)search(i+1,[...items,item],total+item.minutes)}
 }
 search(0,[],0);
 // Catalog ID order is stable and does not imply prerequisite order.
 let elapsed=0;const blocks=best.map(item=>{const start=elapsed;elapsed+=item.minutes;return {id:item.id,name:item.name,url:item.url,description:item.description,start,end:elapsed,minutes:item.minutes}});
 return {ok:true,topic,minutes,priority,maxBlocks,planned:elapsed,remaining:minutes-elapsed,blocks,eligibleCount:eligible.length};
}
export function buildResourceRequest(ids,preferences={}){
 if(!Array.isArray(ids)||ids.length<1||ids.length>3||new Set(ids).size!==ids.length||!ids.every(x=>typeof x==='string'))return {ok:false,reason:'Choose one to three unique campus resources.'};
 const items=ids.map(id=>catalog.find(x=>x.id===id&&x.category!=='Learning'));
 if(items.some(x=>!x))return {ok:false,reason:'Choose known equipment or study-space catalog items only.'};
 const {date='',stepFree=true,maxBudget=200}=preferences;
 const validDate=!date||(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date+'T00:00:00Z'))&&new Date(date+'T00:00:00Z').toISOString().slice(0,10)===date);
 if(!validDate||typeof stepFree!=='boolean'||!Number.isInteger(maxBudget)||maxBudget<0||maxBudget>10000)return {ok:false,reason:'Check date and maximum budget.'};
 const cost=items.reduce((t,x)=>t+x.cost,0),minutes=items.reduce((t,x)=>t+x.minutes,0);
 const notes=[];if(cost>maxBudget)notes.push('Illustrative total exceeds the requested budget. Ask for a lower-cost alternative.');if(stepFree&&items.some(x=>!x.access))notes.push('At least one selected catalog resource is marked non-step-free. Ask for an accessible alternative.');
 const lines=['Subject: Inquiry about student study resources','','Hello,','I am planning a study session and would like to ask about availability of the following resources or suitable alternatives:','',...items.map(x=>'- '+x.name+' ('+x.category+', example catalog ID '+x.id+'); suggested use: '+x.minutes+' minutes.'),'',date?'Preferred date: '+date+'.':'Preferred date: flexible.','Maximum total budget: PKR '+maxBudget+'.',stepFree?'Step-free access is required. Please confirm accessibility.':'Please advise access requirements.','The examples come from an illustrative student-resource catalog; I understand that actual prices, hours, availability and lending rules may differ. Please confirm the real options and any required steps before I plan a visit.','',...notes,'','Thank you!'];
 return {ok:true,items,cost,minutes,notes,draft:lines.join('\n')};
}

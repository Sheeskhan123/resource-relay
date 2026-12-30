import {catalog,validBrief,checkPlan} from './planner.js';
import {allCombinations} from './lab-core.js';

// Every cell is an exact deterministic solver result; no inferred availability or synthetic traffic.
export function feasibilityGrid(brief,range={}){
 if(!validBrief(brief))return {ok:false,reason:'Invalid brief'};
 const stepB=range.budgetStep??50,stepT=range.timeStep??30,minimum=range.minimum??3;
 if(![25,50,100,200].includes(stepB)||![15,30,60,90].includes(stepT)||![1,2,3].includes(minimum))return {ok:false,reason:'Invalid grid settings'};
 const unique=a=>[...new Set(a)].sort((a,b)=>a-b);
 const budgets=unique([-2,-1,0,1,2].map(n=>Math.min(10000,Math.max(0,brief.budget+n*stepB))));
 const times=unique([-2,-1,0,1,2].map(n=>Math.min(720,Math.max(15,brief.minutes+n*stepT))));
 let cells=[];
 for(const budget of budgets)for(const minutes of times){const candidate={...brief,budget,minutes};const exact=allCombinations(candidate,{minimum:1});const feasible=exact.plans.filter(x=>x.items.length>=minimum);cells.push({brief:candidate,total:feasible.length,maxCoverage:exact.plans[0]?.items.length||0,example:feasible[0]?{ids:feasible[0].items.map(x=>x.id),cost:feasible[0].cost,minutes:feasible[0].minutes}:null});}
 return {ok:true,brief:{...brief},budgets,times,minimum,cells,feasibleCells:cells.filter(c=>c.total>0).length};
}
export function inspectCandidate(brief,ids){
 if(!validBrief(brief)||!Array.isArray(ids)||!ids.length||ids.some(x=>typeof x!=='string')||ids.length>8)return {ok:false,reason:'Choose at least one resource and a valid study brief.',checks:[],rows:[]};
 const rows=ids.map(id=>{const item=catalog.find(x=>x.id===id);return {id,item:item?{...item}:null,topic:!!item&&item.topics.includes(brief.topic),access:!!item&&(!brief.accessible||item.access),known:!!item}});
 const known=rows.every(r=>r.known),items=rows.filter(r=>r.known).map(r=>r.item),cost=items.reduce((n,x)=>n+x.cost,0),minutes=items.reduce((n,x)=>n+x.minutes,0);
 const checks=[{key:'known',label:'Known catalog IDs',pass:known},{key:'unique',label:'Unique resource IDs (1–3)',pass:ids.length<=3&&new Set(ids).size===ids.length},{key:'category',label:'One per category',pass:known&&new Set(items.map(x=>x.category)).size===items.length},{key:'topic',label:'Study topic compatibility',pass:rows.every(r=>r.topic)},{key:'access',label:'Accessibility requirement',pass:rows.every(r=>r.access)},{key:'budget',label:'Combined budget',pass:known&&cost<=brief.budget,actual:cost,limit:brief.budget},{key:'time',label:'Combined duration',pass:known&&minutes<=brief.minutes,actual:minutes,limit:brief.minutes}];
 const verified=checkPlan(brief,ids);
 const ok=checks.every(x=>x.pass)&&verified.ok;
 return {ok,reason:ok?'All deterministic checks passed.':verified.reason||'One or more checks failed.',brief:{...brief},ids:[...ids],cost,minutes,checks,rows,verified};
}
const ALLOWED_KINDS=new Set(['run','remote_call','remote_fetch','agent','tool','action','llm']);
// Deliberately omit URLs, raw errors, messages, API credentials, prompts, request/response data, identity and custom context.
export function summarizeTrace(event){
 if(!event||!ALLOWED_KINDS.has(event.kind)||event.phase!=='end')return null;
 const status=['ok','error','running','cancelled','denied','skipped'].includes(event.status)?event.status:'other';
 return {kind:event.kind,status,durationMs:Number.isFinite(event.durationMs)?Math.min(3600000,Math.max(0,Math.round(event.durationMs))):null};
}

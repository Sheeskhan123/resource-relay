import {catalog,validBrief,match,checkPlan} from './planner.js';
import {providers} from './catalog-data.js';
export const priorityModes=['coverage','budget','speed','favorites'];
const known=new Set(catalog.map(x=>x.id));
const validIds=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'&&known.has(x))&&new Set(a).size===a.length;
const idsOf=p=>p.items.map(i=>i.id);
const tie=(a,b)=>idsOf(a).join(',').localeCompare(idsOf(b).join(','));
export function allCombinations(brief,opts={}){
 if(!validBrief(brief))return {ok:false,reason:'Invalid study brief',plans:[]};
 const {blocked=[],required=[],candidates=null,minimum=1,priority='coverage',favorites=[]}=opts;
 if(!validIds(blocked)||!validIds(required)||!validIds(favorites)||(candidates!==null&&!validIds(candidates))||!Number.isInteger(minimum)||minimum<1||minimum>3||!priorityModes.includes(priority))return {ok:false,reason:'Invalid plan constraints',plans:[]};
 const blockedSet=new Set(blocked);if(required.some(x=>blockedSet.has(x)))return {ok:false,reason:'A required resource is also blocked',plans:[]};
 const allowed=match(brief).filter(x=>!blockedSet.has(x.id)&&(candidates===null||candidates.includes(x.id)));
 const groups=providers.map(p=>allowed.filter(x=>x.category===p.category));
 let plans=[], evaluated=0;
 for(const a of [null,...groups[0]])for(const b of [null,...groups[1]])for(const c of [null,...groups[2]]){
  const ids=[a,b,c].filter(Boolean).map(x=>x.id);if(!ids.length)continue;evaluated++;
  if(ids.length<minimum||!required.every(id=>ids.includes(id)))continue;
  const p=checkPlan(brief,ids);if(p.ok)plans.push({...p,favorites:ids.filter(id=>favorites.includes(id)).length,accessibleCount:p.items.filter(x=>x.access).length})
 }
 const cover=(a,b)=>b.items.length-a.items.length,cost=(a,b)=>a.cost-b.cost,speed=(a,b)=>a.minutes-b.minutes;
 const sort=priority==='budget'?(a,b)=>cost(a,b)||cover(a,b)||speed(a,b)||tie(a,b):priority==='speed'?(a,b)=>speed(a,b)||cover(a,b)||cost(a,b)||tie(a,b):priority==='favorites'?(a,b)=>b.favorites-a.favorites||cover(a,b)||cost(a,b)||speed(a,b)||tie(a,b):(a,b)=>cover(a,b)||cost(a,b)||b.minutes-a.minutes||tie(a,b);
 plans.sort(sort);
 return {ok:true,plans,evaluated,eligible:allowed.length,priority,minimum,source:'Exact local catalog combinations, no live availability or booking.'}
}
export function comparePair(brief,leftIds,rightIds){
 const a=checkPlan(brief,leftIds),b=checkPlan(brief,rightIds);
 if(!a.ok||!b.ok)return {ok:false,reason:'One or both plans violate the study brief'};
 return {ok:true,a,b,costDifference:b.cost-a.cost,minutesDifference:b.minutes-a.minutes,coverageDifference:b.items.length-a.items.length,added:b.items.filter(x=>!leftIds.includes(x.id)),removed:a.items.filter(x=>!rightIds.includes(x.id))};
}
export function recoverPlan(originalBrief,originalIds,completed,blocked,newBrief){
 const original=checkPlan(originalBrief,originalIds);
 if(!original.ok||!validBrief(newBrief)||newBrief.topic!==originalBrief.topic||!validIds(completed)||!validIds(blocked)||!completed.every(id=>originalIds.includes(id)))return {ok:false,reason:'Invalid original plan or changed constraints'};
 if(completed.some(id=>blocked.includes(id)))return {ok:false,reason:'A completed resource cannot be removed. Choose a remaining resource.'};
 const spent=original.items.filter(x=>completed.includes(x.id)).reduce((n,x)=>n+x.cost,0),spentTime=original.items.filter(x=>completed.includes(x.id)).reduce((n,x)=>n+x.minutes,0);
 if(spent>newBrief.budget||spentTime>newBrief.minutes)return {ok:false,reason:'Completed resources already exceed the revised total budget or time.',spent,spentTime};
 const options=allCombinations(newBrief,{blocked,required:completed,minimum:Math.max(1,completed.length),priority:'coverage'});
 if(!options.ok)return options;
 if(!options.plans.length)return {ok:false,reason:'No feasible remaining combination under these constraints.',spent,spentTime,evaluated:options.evaluated};
 const preserved=p=>idsOf(p).filter(id=>originalIds.includes(id)).length;
 options.plans.sort((a,b)=>b.items.length-a.items.length||preserved(b)-preserved(a)||a.cost-b.cost||b.minutes-a.minutes||tie(a,b));
 const plan=options.plans[0],newIds=idsOf(plan);
 return {ok:true,plan,original,completed:[...completed],blocked:[...blocked],spent,spentTime,unchanged:newIds.filter(id=>originalIds.includes(id)),added:newIds.filter(id=>!originalIds.includes(id)),removed:originalIds.filter(id=>!newIds.includes(id)),partial:plan.items.length<original.items.length,evaluated:options.evaluated};
}
export function sessionSummary(brief,ids,completed){
 const p=checkPlan(brief,ids);
 if(!p.ok||!validIds(completed)||!completed.every(id=>ids.includes(id)))return {ok:false,reason:'Invalid session'};
 const done=p.items.filter(x=>completed.includes(x.id)),cost=done.reduce((n,x)=>n+x.cost,0),minutes=done.reduce((n,x)=>n+x.minutes,0);
 return {ok:true,plan:p,done:done.length,total:p.items.length,percent:Math.round(done.length/p.items.length*100),cost,minutes,remainingCost:p.cost-cost,remainingMinutes:p.minutes-minutes};
}

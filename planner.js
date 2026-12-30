import {providers} from './catalog-data.js';
export const topics=['coding','research','design','math','electronics'];
export const catalog=providers.flatMap(p=>p.items.map(i=>({...i,category:p.category,provider:p.brand,source:p.source})));
export function validBrief(b){return b&&topics.includes(b.topic)&&Number.isInteger(b.budget)&&b.budget>=0&&b.budget<=10000&&Number.isInteger(b.minutes)&&b.minutes>=15&&b.minutes<=720&&typeof b.accessible==='boolean'}
export function match(b,category='all'){
 if(!validBrief(b))return [];
 return catalog.filter(i=>i.topics.includes(b.topic)&&i.cost<=b.budget&&i.minutes<=b.minutes&&(!b.accessible||i.access)&&(category==='all'||i.category===category));
}
export function checkPlan(b,ids){
 if(!validBrief(b))return {ok:false,reason:'Invalid brief'};
 if(!Array.isArray(ids)||!ids.length||ids.length>3||new Set(ids).size!==ids.length)return {ok:false,reason:'Choose one to three unique resource IDs'};
 const allowed=match(b),items=ids.map(id=>allowed.find(i=>i.id===id));
 if(items.some(i=>!i))return {ok:false,reason:'Unknown resource or incompatible with your brief'};
 if(new Set(items.map(i=>i.category)).size!==items.length)return {ok:false,reason:'Only one resource per category in a plan'};
 const cost=items.reduce((n,i)=>n+i.cost,0), minutes=items.reduce((n,i)=>n+i.minutes,0);
 if(cost>b.budget||minutes>b.minutes)return {ok:false,reason:'Combined plan exceeds budget or time',cost,minutes};
 return {ok:true,items,cost,minutes,remainingBudget:b.budget-cost,remainingMinutes:b.minutes-minutes,mode:'catalog constraint check; not a booking'};
}
export function makePlans(b){
 const matches=match(b),groups=providers.map(p=>matches.filter(i=>i.category===p.category));let results=[];
 for(const a of [null,...groups[0]])for(const c of [null,...groups[1]])for(const d of [null,...groups[2]]){const ids=[a,c,d].filter(Boolean).map(i=>i.id);const plan=checkPlan(b,ids);if(plan.ok)results.push(plan)}
 return results.sort((a,b)=>b.items.length-a.items.length||a.cost-b.cost||b.minutes-a.minutes||a.items.map(i=>i.id).join().localeCompare(b.items.map(i=>i.id).join())).slice(0,6)
}

// Opt-in single-request utilities, not a replacement for the agent runtime.
import {LlmClient} from "./runtime/llm.js?v=4701";
import {checkPlan} from "./planner.js";
const byId=id=>document.getElementById(id);
const connectBtn=byId("quick-connect"), explainBtn=byId("quick-explain");
const connectStatus=byId("quick-connect-status"), explainStatus=byId("quick-explain-status");
const explanation=byId("quick-explain-result");
let engine=null, busy=false;
const selected=()=>window.relayWorkspace?.selected||null;
function savedGroq(){
  const llm=engine?.top?.llm;
  if(!llm||engine.mockLLM||engine.publisherFundedLLM||!llm.apiKey||llm.apiKey==="demo"||!engine.modelOverride)return null;
  try{if(new URL(llm.baseUrl).hostname!=="api.groq.com")return null;}catch{return null}
  return {router:llm.baseUrl,key:llm.apiKey,model:engine.modelOverride};
}
function refresh(){
  const cfg=savedGroq();
  connectBtn.disabled=busy||!cfg;
  explainBtn.disabled=busy||!cfg||!selected();
  if(!cfg){connectStatus.textContent="Save your Groq key and model in AI model settings first.";explainStatus.textContent="Save a Groq model in Live AI Studio first."}
  else if(!busy){connectStatus.textContent="Saved model: "+cfg.model+". Press once after quota reset.";explainStatus.textContent="Uses your saved model and selected verified plan. One request only."}
}
window.addEventListener("relay-ready",ev=>{engine=ev.detail.engine;refresh()});
for(const ev of ["rr-plan","rr-selection"]){window.addEventListener(ev,()=>{explanation.hidden=true;explanation.textContent="";refresh()})}
function guardedPlan(){
 const draft=selected();if(!draft)return null;
 const p=checkPlan(draft.brief,draft.ids);if(!p.ok)return null;
 const brief=draft.brief;
 const items=p.items.map(i=>[i.id,i.category,i.name,i.cost,i.minutes,i.access?"step-free/online":"stairs"]);
 return {topic:brief.topic,budgetPKR:brief.budget,timeMinutes:brief.minutes,stepFreeRequired:brief.accessible,items,costPKR:p.cost,minutes:p.minutes,remainingPKR:p.remainingBudget,remainingMinutes:p.remainingMinutes};
}
async function run(mode){
 if(busy)return;
 const status=mode==="connection"?connectStatus:explainStatus;
 const cfg=savedGroq();if(!cfg){refresh();return}
 if(document.querySelector('[data-turn-active="true"]')||byId("ns-send")?.disabled){status.textContent="Wait for the current agent request to finish.";return}
 let plan=null;
 if(mode==="explain"){plan=guardedPlan();if(!plan){status.textContent="Generate a valid local plan first.";return}explanation.hidden=true;explanation.textContent=""}
 const fingerprint=JSON.stringify(plan);
 const prompt=mode==="connection" ? "Reply with only the word READY." :
 "Explain this verified local study plan in 3 concise sentences. Keep all costs and durations exact. Do not invent resources, bookings or real availability. Equipment/space entries are illustrative; learning durations are suggested. Each item: ID, category, name, PKR, minutes, access. Plan: "+fingerprint;
 busy=true;refresh();
 status.textContent="Sending one live Groq request…";
 const controls=["ns-input","ns-send","ns-newchat","ns-apply"].map(byId).filter(Boolean).map(el=>[el,el.disabled]);
 controls.forEach(([el])=>el.disabled=true);
 const ctrl=new AbortController();
 const timer=setTimeout(()=>ctrl.abort(new DOMException("Connection check timed out. No live response was received.","TimeoutError")),20000);
 try{
   const llm=new LlmClient({baseUrl:cfg.router,apiKey:cfg.key});
   const r=await llm.chat({model:cfg.model,messages:[{role:"user",content:prompt}],tools:[],quickMode:mode,signal:ctrl.signal});
   if(!r.content.trim()||r.toolCalls.length)throw new Error("No complete plain-text live answer was received.");
   const text=r.content.split(cfg.key).join("[key removed]");
   if(mode==="connection"){status.textContent="Live response received: "+text.slice(0,160)+" (connection only, not an agent run)."}
   else if(fingerprint===JSON.stringify(guardedPlan())){explanation.textContent=text;explanation.hidden=false;status.textContent="Live AI explanation received. Review it against the verified plan above."}
   else{status.textContent="Plan changed before the AI responded. Select the current plan and request an explanation after quota reset."}
 }catch(err){status.textContent="No live answer received. "+String(err.message||err).split(cfg.key).join("[key removed]");}
 finally{clearTimeout(timer);busy=false;controls.forEach(([el,was])=>el.disabled=was);connectBtn.disabled=!savedGroq();explainBtn.disabled=!savedGroq()||!selected()}
}
connectBtn.addEventListener("click",()=>run("connection"));
explainBtn.addEventListener("click",()=>run("explain"));

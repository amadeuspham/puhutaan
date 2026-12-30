'use strict';
// This profile stays out of progress exports. Weekly hours belong to the course.
const planKey='puhutaan-plan-v1';
const studyGoals={yki:'Intermediate YKI · B1',daily:'Everyday Finnish',citizenship:'Finnish for citizenship'};
function readPlan(){
 const base={name:'',goal:'yki',partner:'together',year:'',ready:false};
 try{
  const p=JSON.parse(localStorage.getItem(planKey));
  if(!p||!Object.hasOwn(studyGoals,p.goal)||typeof p.name!=='string')return base;
  return {name:p.name.slice(0,40),goal:p.goal,partner:p.partner==='solo'?'solo':'together',
   year:/^[12]\d{3}$/.test(p.year)?String(p.year):'',ready:true}
 }catch{return base}
}
let localPlan=readPlan();
function goalLabel(){return studyGoals[localPlan.goal]+(localPlan.year?' · '+localPlan.year:'')}
function greeting(){return localPlan.name?'Moi, '+E(localPlan.name)+'!':'Moi!'}
function welcomeLine(){
 const next={daily:'Practise a conversation you might have today.',yki:'Find out which skills to practise first.',citizenship:'Try all four skills before choosing which two to focus on.'};
 return next[localPlan.goal]+' The level check takes about 25 minutes. '+(localPlan.partner==='solo'?'You can use the audio and answer aloud.':'Your partner can read the listening prompts.')
}
function soloHint(){return '<p class="note notice">Studying alone? Read the other person’s line, look away and answer aloud. Record yourself if you like. Then change one detail and try again.</p>'}
function editPlan(){
 const dialog=$('plan');
 const options=(pairs,current)=>Object.entries(pairs).map(([v,label])=>'<option value="'+v+'" '+(String(current)===v?'selected':'')+'>'+label+'</option>').join('');
 dialog.innerHTML=`<form onsubmit="event.preventDefault();savePlan()">
 <span class="eyebrow">Puhutaan · Your study plan</span>
 <h2 id="planTitle">How do you want to practise?</h2>
 <p>These choices stay in this browser. You can change them in Data.</p>
 <label>First name or nickname (optional)<input id="planName" autocomplete="off" maxlength="40" value="${E(localPlan.name)}" placeholder="Leave blank for a simple Moi!"></label>
 <label>What’s your goal?<select id="planGoal">${options(studyGoals,localPlan.goal)}</select></label>
 <div class="planGrid"><label>Hours per week<select id="planHours">${options({5:'5 hours',6:'6 hours',7:'7 hours'},s.h)}</select></label>
 <label>Target year (optional)<input type="number" id="planYear" inputmode="numeric" min="2000" max="2999" placeholder="No deadline" value="${localPlan.year}"></label></div>
 <label>How will you usually study?<select id="planPartner">${options({together:'With a practice partner',solo:'On my own'},localPlan.partner)}</select></label>
 <div class="row"><button type="submit">${localPlan.ready?'Save changes':'Start learning'}</button>
 <button type="button" class="line" onclick="closePlan()">${localPlan.ready?'Cancel':'Use defaults'}</button></div></form>`;
 dialog.oncancel=e=>{e.preventDefault();closePlan()};dialog.showModal();dialog.scrollTop=0;showUpgrade()
}
function savePlan(){
 localPlan={name:$('planName').value.trim(),goal:$('planGoal').value,year:$('planYear').value?String(Number($('planYear').value)):'',partner:$('planPartner').value,ready:true};
 s.h=Number($('planHours').value);closePlan()
}
function closePlan(){
 localPlan.ready=true;
 try{localStorage.setItem(planKey,JSON.stringify(localPlan))}catch{toast('Your plan will last for this visit only.')}
 $('plan').close();render()
}

// A waiting worker can take over only after a deliberate choice on Today.
// Don't reload any other tab or interrupt an exercise, recording or timed paper.
let lessonRegistration,applying=false;
function safeToRefresh(){
 return page===0&&task===-1&&!currentRec&&!$('tips').open&&!$('plan').open&&
  !s.papers.some(p=>!p.archived&&p.end>Date.now())
}
function showUpgrade(){
 const panel=$('upgrade');
 if(!panel||!lessonRegistration?.waiting||applying){if(panel)panel.hidden=true;return}
 panel.hidden=false;
 panel.innerHTML=safeToRefresh()?
  '<span>New lessons or fixes are ready.</span><button onclick="applyUpgrade()">Update now</button>':
  'Update available. Finish your activity and return to Today when you’re ready.'
}
function applyUpgrade(){
 if(!lessonRegistration?.waiting||!safeToRefresh()||!save())return;
 applying=true;
 $('upgrade').textContent='Updating…';
 const worker=lessonRegistration.waiting;
 const channel=new MessageChannel();
 channel.port1.onmessage=()=>{
  applying=false;showUpgrade();toast('Close the other Puhutaan tabs, then try again.')
 };
 worker.postMessage('APPLY',[channel.port2])
}
async function registerLessons(){
 try{
  const service=navigator.serviceWorker;
  service.addEventListener('controllerchange',()=>{if(applying&&safeToRefresh())location.reload();else{applying=false;showUpgrade()}});
  const reg=lessonRegistration=await service.register(new URL('sw.js',webRoot).href,{scope:webRoot.href,updateViaCache:'none'});
  function watch(w){
   if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')showUpgrade()});
   showUpgrade()
  }
  reg.addEventListener('updatefound',()=>watch(reg.installing));watch(reg.installing);
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden){showUpgrade();reg.update().catch(()=>{})}
  });
  setInterval(()=>{if(!document.hidden){showUpgrade();reg.update().catch(()=>{})}},3600000);
  await service.ready;cacheLabel('Lesson cache ready · Try a lesson offline before travelling.')
 }catch{cacheLabel('Offline caching unavailable here. Keep a standalone copy.')}
}

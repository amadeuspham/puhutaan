'use strict';
const key='puhutaanFI-v2',oldKey='puhutaanFI-v1',snapKey=key+'-undo';
const empty=()=>({focusVersion:1,unit:route[0],h:5,done:{},fields:{},deck:{},mine:[],logs:[],path:0,events:[],papers:[],archive:{},backed:0});
const beforeRoute=key+'-before-placement';
let restoreWarning='';
function keepOriginal(raw){
 if(!raw||localStorage.getItem(beforeRoute)!==null)return;
 localStorage.setItem(beforeRoute,raw)
}
function exportOriginal(){
 const raw=localStorage.getItem(beforeRoute);
 if(raw)download('Puhutaan-before-placement.json',JSON.stringify({format:key,state:JSON.parse(raw)}))
}
function recoveryButton(){
 try{return localStorage.getItem(beforeRoute)?'<p>Need your earlier progress? This copy was saved before placement changed.</p>'+b('Download earlier backup','exportOriginal()','line'):''}catch{return ''}
}
let s=empty(),page=0,task=-1,tick,queue=[],cardShown=false,toastTimer,loadFailed=false;
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11);
const stamp=n=>new Date(n).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const head=(k,t,desc='')=>`<div class="intro"><span class="eyebrow">${k}</span><h1>${t}</h1>${desc?'<p>'+desc+'</p>':''}</div>`;
const percent=(n,d)=>d?Math.round(100*n/d)+'%':'—';
const meter=(n,d)=>`<div class="meter"><div style="width:${d?Math.min(100,n*100/d):0}%"></div></div>`;
const tile=(n,l)=>`<div class="card"><span class="big">${n}</span><small>${l}</small></div>`;
const unitPicker=()=>`<select aria-label="Practice unit" onchange="s.openedUnit=true;s.unit=Number(this.value);go(5)">${route.map(i=>`<option value="${i}" ${s.unit===i?'selected':''}>${no(i)} · ${units[i].title}</option>`).join('')}</select>`;
function toast(x){let el=$('toast');el.hidden=false;el.textContent=x;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4100)}
function save(){
 try{if(loadFailed){$('storage').textContent=restoreWarning||'This session cannot save. Keep your existing browser data.';return false}localStorage.setItem(key,JSON.stringify(s));$('storage').textContent='Saved on this device · Transfer a backup in Data to study elsewhere.';return true}
 catch{$('storage').textContent='Session only. Export your progress before closing.';toast('Storage unavailable or full. Export your work in Data.');return false}
}
function record(kind,code,ok,extra={}){s.events.push({id:uid(),ts:Date.now(),day:today(),unit:s.unit,kind,code,ok,...extra});save()}
const nav=[[0,'Today'],[1,'Learn'],[5,'Practice'],[2,'Review'],[6,'Exams'],[3,'Progress'],[13,'Resources'],[4,'Civics'],[7,'Data']];
// Keep navigation independent of any active exercise. A Pages build contains
// real directories, while the portable HTML uses fragment links.
const webRoot=document.currentScript?.src?new URL('.',document.currentScript.src):null;
const usePaths=webRoot&&document.querySelector('meta[name="puhutaan-build"]');
// Keep head resources relative to the original document after pushState.
if(usePaths)for(const link of document.querySelectorAll('link[href]'))link.href=link.href;
const tabFor=p=>p===13?13:p===8||p===12?3:p===9?4:p>=10?5:p;
function tabHref(id){
 const slug=nav.find(([p])=>p===id)[1].toLowerCase();
 return usePaths?new URL(slug+'/',webRoot).pathname:'#'+slug
}
function tabFromLocation(){
 const path=usePaths?location.pathname.replace(/\/index[.]html$/, '/'):location.hash;
 return nav.find(([p])=>tabHref(p)===path)?.[0]??0
}
function syncTabs(id){
 const el=$('nav');
 if(!el.querySelectorAll)return;
 if(!el.children.length){
  for(const [p,label] of nav){
   const link=document.createElement('a');
   link.href=tabHref(p);link.dataset.tab=p;link.textContent=label;
   link.addEventListener('click',event=>{
    if(event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();go(p)
   });
   el.appendChild(link)
  }
 }
 for(const a of el.children){
  const current=Number(a.dataset.tab)===id;
  a.classList.toggle('on',current);
  if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 document.title=nav.find(([p])=>p===id)[1]+' · Puhutaan';
 const dest=tabHref(id),current=usePaths?location.pathname.replace(/\/index[.]html$/, '/'):location.hash;
 if(current!==dest){
  try{history[current&&(!usePaths||current!==webRoot.pathname&&current!==webRoot.pathname+'index.html')?'pushState':'replaceState'](null,'',dest)}
  catch{if(!usePaths)location.hash=dest}
 }
}
function go(p,t=-1){
 if(currentRec&&!confirm('Stop and save this recording locally before leaving?')){syncTabs(tabFor(page));return}
 stopRec();if(p===13&&page!==13)browseUnit=null;page=p;task=t;
 if(p===2)resetQueue();
 if(p===5||p===0){run=null;partnerStage=0}
 if(p===6)examView='home';
 render();window.scrollTo(0,0)
}
window.addEventListener('popstate',()=>go(tabFromLocation()));
window.addEventListener('pageshow',e=>{if(e.persisted&&tabFromLocation()!==tabFor(page))go(tabFromLocation())});
function choose(i){track="";s.openedUnit=true;s.unit=i;go(0)}
function render(){
 clearInterval(tick);clearInterval(examTick);stopVoice();if(currentRec)stopRec();
 const views=[study,course,recall,progress,civics,practice,examPage,dataPage,check,guide,talkPage,soundPage,placementPage,resourcePage];
 // Render first so an old view can never be left under the new tab.
 let body;
 try{body=views[page]()}
 catch(error){
  console.error('Unable to render the selected view',error);
  body='<section class="card"><h1>'+nav.find(([p])=>p===tabFor(page))[1]+'</h1><p>This view couldn’t load. Try reopening it or export your progress in Data.</p>'+b('Try again','go('+tabFor(page)+')')+' '+b('Open Data','go(7)','line')+'</section>'
 }
 $('app').innerHTML=body;
 syncTabs(tabFor(page));
 if(loadFailed)$('app').innerHTML='<div class="note bad">'+E(restoreWarning)+' Changes here won’t be saved.</div>'+$('app').innerHTML;
 attachAudio();if(page===6)armExam();save();showUpgrade()
}
function download(file,data,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function backup(){if(loadFailed){const raw=localStorage.getItem(key);if(raw)download('Puhutaan-recovery.json', '{"format":"'+key+'","state":'+raw+'}');return} s.backed=Date.now();save();download('Puhutaan-'+new Date().toISOString().slice(0,10)+'-'+s.backed+'.json',JSON.stringify({format:key,state:s}));render()}
const safeId=x=>typeof x==='string'&&/^[a-zA-Z0-9._-]{1,120}$/.test(x)&&!['constructor','prototype','__proto__'].includes(x);
const objectMap=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).every(safeId);
const validInt=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
// Old check-ins counted the suggestion as a fourth pair. Only the latest
// check-in has a saved menu choice. Keep ambiguous older valid pairs intact.
function repairFocus(t){
 if(!t||t.focusVersion!=null||!Array.isArray(t.logs))return;
 const last=t.logs[0],pick=Number(t.fields?.pref);
 if(last&&t.path===last.path&&last.path===pick-1&&validInt(last.path,3)){
  const chosen=pick===1?last.suggested:pick-2;
  if(validInt(chosen,3))last.path=t.path=chosen
 }
 for(const log of t.logs)if(log?.path===3)log.path=2;
 if(t.path===3)t.path=2;
 t.focusVersion=1
}
function parseData(raw){
 let d=JSON.parse(raw.replace(/^\uFEFF/,''),(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error();return v});
 if(![key,oldKey].includes(d?.format))throw Error();
 let t=d.state;repairFocus(t);if(!t||!validInt(t.unit,units.length)||![5,6,7].includes(t.h)||!validInt(t.path,3)||![t.fields,t.done,t.deck].every(objectMap)||!Object.values(t.fields).every(v=>['string','number'].includes(typeof v))||!Object.values(t.done).every(v=>typeof v==='boolean')||!Object.values(t.deck).every(c=>c&&Number.isInteger(c.day)&&Number.isInteger(c.i)&&[c.ease,c.seen,c.misses,c.gap,c.time].every(v=>v==null||Number.isFinite(v)))||!Array.isArray(t.mine)||!t.mine.every(row=>Array.isArray(row)&&row.length===2&&row.every(v=>typeof v==='string'))||!Array.isArray(t.logs)||!t.logs.every(l=>l&&validInt(l.unit,units.length)&&validInt(l.path,3)&&[1,2,3].includes(l.kind)&&Array.isArray(l.a)&&l.a.length===4&&l.a.every(y=>validInt(y,4))))throw Error();
 if(d.format===oldKey)t={...empty(),...t,events:[],papers:[],archive:{},backed:0};
 // Older starter and civics questions had no unit. Only repair those known events.
 if(Array.isArray(t.events))for(const e of t.events){
  if(e&&e.unit===undefined&&(
    (['Starter Read','Starter Listen'].includes(e.kind)&&/^base[0-3][01]$/.test(e.code))||
    (e.kind==='Civics'&&/^civil[0-9]+-[0-3]$/.test(e.code)))) e.unit=t.unit;
 }
 if(!objectMap(t.archive)||!Object.values(t.archive).every(v=>Array.isArray(v)&&v.every(x=>typeof x==='string'))||!Array.isArray(t.events)||!t.events.every(x=>x&&safeId(x.id)&&typeof x.kind==='string'&&typeof x.code==='string'&&Number.isFinite(x.ts)&&Number.isInteger(x.day)&&validInt(x.unit,units.length)&&typeof x.ok==='boolean')||!Array.isArray(t.papers)||!t.papers.every(validPaper))throw Error();
 return t
}
const ident=x=>x.id||JSON.stringify(x);
function merge(a,b){
 let t=JSON.parse(JSON.stringify(a)), unique=(x,y)=>Array.from(new Map([...y,...x].map(v=>[ident(v),v])).values());
 t.events=unique(a.events,b.events).sort((x,y)=>x.ts-y.ts);t.logs=unique(a.logs,b.logs).sort((x,y)=>(y.ts||0)-(x.ts||0));
 for(const [k,v] of Object.entries(b.done))t.done[k]=!!(v||a.done[k]);
 for(const [k,v] of Object.entries(b.archive))t.archive[k]=Array.from(new Set([...(t.archive[k]||[]),...v]));
 for(const [k,v] of Object.entries(b.fields)){
 if(t.fields[k]&&v&&v!==t.fields[k]) t.archive[k]=Array.from(new Set([...(t.archive[k]||[]),String(v)]));else if(!t.fields[k])t.fields[k]=v
 }
 const remap={};b.mine.forEach((v,i)=>{let ix=t.mine.findIndex(x=>x[0]===v[0]&&x[1]===v[1]);if(ix<0)ix=t.mine.push(v)-1;remap['p'+i]='p'+ix});
 for(let [k,v] of Object.entries(b.deck)){k=remap[k]||k;const own=t.deck[k];if(!own||(v.time||0)>(own.time||0)||(!v.time&&!own.time&&v.day<own.day))t.deck[k]=v}
 for(let p of b.papers){
 let old=t.papers.find(x=>x.id===p.id);
 if(!old)t.papers.push({...p});else if(JSON.stringify({...old,assisted:true})===JSON.stringify({...p,assisted:true})){
 old.assisted=!!(old.assisted||p.assisted)
 }else{
 let keep=(p.changed||0)>(old.changed||0)?p:old, other=keep===p?old:p;
 if(!t.papers.some(x=>x.copyOf===other.id&&x.changed===other.changed))t.papers.push({...other,id:uid(),copyOf:other.id,assisted:true,archived:true});
 t.papers[t.papers.indexOf(old)]={...keep,assisted:!!(old.assisted||p.assisted)}
 }}
 t.papers.sort((x,y)=>y.ts-x.ts);
 // Two devices can both start the same unopened paper before exchanging a backup.
 // Only the earliest attempt can supply fresh evidence.
 const opened=new Set();
 for(const paper of [...t.papers].reverse()){
  if(paper.archived)continue;
  if(opened.has(paper.index))paper.assisted=true;
  opened.add(paper.index)
 }
 t.checked=!!(a.checked||b.checked);
 if(!t.routeDraft&&b.routeDraft)t.routeDraft=b.routeDraft;
 if(t.routeDraft&&t.events.some(e=>e.kind==='Route check'&&e.group===t.routeDraft.group&&e.band===t.routeDraft.band))delete t.routeDraft;
 return t
}
async function restore(f){if(!f)return;
 let stage='read';
 try{
 const raw=await f.text();
 stage='format';
 const t=parseData(raw),n=Number(!!s.routeDraft||!!s.openedUnit)+s.events.length+s.logs.length+s.papers.length+s.mine.length+Object.keys(s.fields).length+Object.keys(s.done).length+Object.keys(s.deck).length;
 if(loadFailed){toast('Keep this browser intact. Import into another browser first.');return}
 if(!confirm('Import '+t.events.length+' activity records, '+t.logs.length+' check-ins and '+t.papers.length+' exams? '+(n?'Local settings and existing text take priority. Other drafts are kept in Data.':'Your saved unit and settings will be restored.')))return;
 stage='merge';
 const next=n?merge(s,t):t;
 const encoded=JSON.stringify(next);
 parseData(JSON.stringify({format:key,state:next}));
 if(encoded===JSON.stringify(s)){toast('This progress is already here.');return}
 stage='storage';
 localStorage.setItem(snapKey,JSON.stringify(s));localStorage.setItem(key,encoded);
 stage='display';
 s=next;loadFailed=false;applyStarter();go(7);toast('Progress imported. Your previous state is recoverable.')
 }catch(error){
 const message={
  read:'Couldn’t open the file. Download it to this device and choose it again.',
  format:error instanceof SyntaxError?'The JSON looks incomplete. Try a fresh copy of the file.':'This file doesn’t match a Puhutaan progress backup. Choose the JSON from Export progress.',
  merge:'Couldn’t combine these records. Keep both backups and try importing in a separate browser.',
  storage:error.name==='QuotaExceededError'?'There isn’t enough room to save both copies. Keep your backup and try another browser.':'This browser blocked saving. Try a regular browser window with site storage enabled.',
  display:'Your progress was imported. Reopen the app to see it.'
 }[stage];
 const note=message+(stage==='display'?'':' Your current progress was kept.');
 if($('importerr'))$('importerr').textContent=note;else toast(note)
 }finally{if($('importFile'))$('importFile').value=''}}
function rollback(){if(loadFailed)return;if(confirm('Restore the state from before the last import? Export any newer work first.')){try{let previous=parseData(JSON.stringify({format:key,state:JSON.parse(localStorage.getItem(snapKey))}));localStorage.setItem(key,JSON.stringify(previous));s=previous;localStorage.removeItem(snapKey);go(7)}catch{toast('No usable recovery copy was found.')}}}
function dataPage(){
 let undo=false;try{undo=!!localStorage.getItem(snapKey)}catch{}
 return head('Puhutaan 2.7.0','Your data','Keep a backup before clearing site data, installing the app or changing accounts.')+`<div class="grid"><article><section class="card"><h2>Move between devices</h2><p>Export from your last device, transfer the JSON through AirDrop or Files and import here. Repeat when switching back. There is no automatic cloud sync.</p><p>${s.events.length} activity records · ${s.logs.length} check-ins · ${s.papers.length} exams</p>${b('Export progress','backup()')}<p class="muted">Last export requested · ${s.backed?stamp(s.backed):'None yet'}</p>${recoveryButton()}<hr><label>Import progress (.json)<input id="importFile" type="file" accept="application/json,.json" onchange="restore(this.files[0])"></label><p role="status" id="importerr"></p><p>If you’ve already studied here, you’ll keep your current unit and settings. The app combines completed tasks and uses the latest card reviews.</p>${undo?b('Undo last import','rollback()','line'):''}</section>
 ${Object.keys(s.archive).length?more('Other versions of your answers',Object.entries(s.archive).map(([k,a])=>'<p><b>'+E(k)+'</b></p>'+a.map(x=>'<p class="wrap">'+E(x)+'</p>').join('')).join('')):''}
 <section class="card"><h2>Recordings</h2><p>Your backup includes written answers and ratings. Download any recordings you want to keep separately.</p><div id="audioList"></div></section></article>
 <aside><div class="card mint"><h2>Your study plan</h2><p>${goalLabel()} · ${s.h} h/week · ${localPlan.partner==='solo'?'Solo':'With a partner'}</p>${b('Edit study plan','editPlan()','soft')}<h3>Use the app offline</h3><p>No account needed. On iPhone, open the site in Safari and choose Share, then Add to Home Screen. On Mac, use Safari’s Add to Dock or open the standalone HTML.</p><p>Open the installed app online once. Export your progress before switching devices. Your name, goal and partner preference stay in this browser.</p><p id="cacheNote">${E(cacheStatus)}</p></div><div class="card"><h2>Audio check</h2>${voiceButton('Hei! Kuuluuko hyvin?')}<p class="muted">Uses an installed Finnish voice. If none is available, use the partner scripts. Microphone access requires permission. Headphones help keep prompts out of your answers.</p>${recorder('test')}</div>${b('Study guide & resources','go(9)','line')}</aside></div>`
}
let cacheStatus='Connect once to cache the built-in lessons. External resources always need internet.';
function cacheLabel(x){cacheStatus=x;for(let k of ['offline','cacheNote'])if($(k))$(k).textContent=x}
function init(){
 try{const raw=localStorage.getItem(key),old=localStorage.getItem(oldKey);if(raw||old)s=parseData(JSON.stringify({format:raw?key:oldKey,state:JSON.parse(raw||old)}));
 if(raw&&(!s.routeVersion||!JSON.parse(raw).focusVersion)){
   try{keepOriginal(raw)}catch{loadFailed=true;restoreWarning='Could not save an earlier copy. Free some space and reopen this page.'}
  }
  if(!loadFailed){s.routeVersion=1;applyStarter()}
 if(s.unit===0&&!s.checked&&!s.events.length&&!s.logs.length&&!s.papers.length&&!s.mine.length&&!Object.keys(s.done).length&&!Object.keys(s.fields).length&&!Object.keys(s.deck).length&&!s.openedUnit)s.unit=route[0]}catch{loadFailed=true;restoreWarning='Your original save is still here. Open Data to download it before continuing.'}
 page=tabFromLocation();if(page===2)resetQueue();
 render();if(location.protocol==='file:')cacheLabel('Standalone edition · Built-in content is offline. External links need internet.');
 else if(location.protocol==='http:'&&!['localhost','127.0.0.1'].includes(location.hostname))cacheLabel('Home Wi-Fi · Keep the Mac helper running to reload. Use a partner or Voice Memos for speaking.');
 else if('serviceWorker' in navigator)registerLessons()
 else cacheLabel('This browser does not support offline caching.')
 if(!loadFailed&&!localPlan.ready && typeof $('plan').showModal==='function')editPlan()
}
init();

'use strict';
// Block positions are display order. Saved units always use stable course IDs.
const blockOf=i=>blocks.findIndex(x=>x[2].includes(i));
const firstIn=k=>blocks[k][2][0];
const routeSkills=['Reading','Listening','Grammar','Vocabulary','Speaking','Writing'];
const skillSteps=[3,1,0,0,2,3];
const bandName=k=>blocks[k][0]+' · '+blocks[k][1];
function starterEvidence(){
 const quiz=earliest(s.events.filter(e=>/^Starter (Read|Listen)$/.test(e.kind)&&/^base[0-3][01]$/.test(e.code)));
 const results=['Read','Listen'].map(kind=>{
  let rows=quiz.filter(e=>e.kind==='Starter '+kind);
  return {n:rows.length,right:rows.filter(e=>e.ok&&!e.assisted).length}
 });
 const log=s.logs.find(l=>l.kind===1)||s.logs.at(-1);
 const a=log?.a;
 // The starter tasks are brief. Require stronger evidence before recommending A2 or B1.
 let k=0;
 if(a){
  const mean=a.reduce((t,v)=>t+v,0)/4;
  if(mean>=1.25&&Math.min(...a)>=1)k=1;
  if(mean>=2&&Math.min(...a)>=1&&quiz.length===8&&results.every(r=>r.right>=3))k=2;
  if(results.some(r=>r.n===4&&r.right<2))k=0;
 }
 const summary=results.map((r,j)=>routeSkills[j]+' '+r.right+'/'+r.n).join(' · ')+' on your own';
 return {count:quiz.length,k,log,results,summary}
}
function applyStarter(){
 const {log,k}=starterEvidence();
 if(!log||s.starterPlaced||loadFailed||latestRoute()||s.routeDraft)return;
 s.starterPlaced=true;s.checked=true;
 // Choose once, only when nothing is in progress. Never mark skipped tasks done.
 if(s.unit!==route[0]||s.openedUnit||s.logs.length!==1||log.kind!==1||
    Object.values(s.done).some(Boolean)||s.papers.length||s.mine.length||Object.keys(s.deck).length||
    Object.keys(s.fields).some(x=>!/^first|^pref$/.test(x))||
    s.events.some(e=>!resourceEvent(e)&&!e.kind.startsWith('Starter ')))return;
 s.unit=firstIn(k)
}
function routeResults(){
 return s.events.filter(e=>e.kind==='Route check'&&validInt(e.band,blocks.length)&&
  validInt(e.variant,1000000)&&Array.isArray(e.marks)&&e.marks.length===6&&
  e.marks.every((n,i)=>validInt(n,i<4?2:4)))
}
function latestRoute(){return routeResults().filter(e=>validInt(e.target,blocks.length)).at(-1)}
function passedSkill(n,j){return n>=(j<4?1:2)}
function routePass(a){return a.filter(passedSkill).length>=5&&a[0]&&a[1]&&a[4]>=2&&a[5]>=2}
function planSkills(base){
 const evidence=routeResults(),ratings=base.log?.a;
 return routeSkills.map((name,j)=>{
  let recent=evidence.at(-1);
  // A higher skill can show up in an earlier, harder round of this check.
  if(recent){
   const series=evidence.filter(e=>e.group===recent.group);
   const best=Math.max(-1,...series.filter(e=>passedSkill(e.marks[j],j)).map(e=>e.band));
   const band=best>=0?best:Math.max(0,Math.min(...series.map(e=>e.band))-1);
   return [name,(best<0?blocks[band][0]+' · try next':blocks[best][0]+' · managed')+(j>=4?' (self-rated)':''),best<0]
  }
  const v=ratings?.[[1,3,-1,-1,0,2][j]],r=base.results[j];
  if(v==null&&(!r||!r.n))return [name,'Not checked',false];
  const weak=v<2||(r&&r.n===4&&r.right<3);
  return [name,(weak?'A1 · review':v===3&&(!r||r.right===4)?'Try A2':'A1 · practise')+(v==null?'':' ('+v+'/3)'),!!weak]
 })
}
function planDue(base,last){
 const ts=last?.ts||base.log?.ts;
 if(!ts)return false;
 return Date.now()-ts>=14*86400000||new Set(s.logs.filter(l=>l.ts>ts&&l.kind>1).map(l=>l.unit)).size>=3
}
function placementCard(full){
 const base=starterEvidence(),last=latestRoute(),resume=activeCheck();
 const latest=routeResults().at(-1);
 if(!last&&!base.log&&!resume&&!latest){
  if(base.count===8)return '<section class="card mint"><h2>One more step</h2><p>Your eight answers are saved. Rate speaking, reading, writing and listening to choose a starting unit.</p>'+b('Finish all four skills','go(8)')+'</section>';
  return full?'<section class="card mint"><h2>Choose a starting unit</h2>'+b('Start level check','go(8)')+'</section>':''
 }
 const band=last?.target??(base.log?base.k:blockOf(s.unit)),unit=firstIn(band);
 const here=blockOf(s.unit),dueNow=planDue(base,last);
 if(!full&&!resume&&!dueNow&&here>band)return '';
 const title=dueNow?'Time for a fresh check':resume?'Pick up where you left off':last?'Your last level check':'Your starting point';
 const use=here!==band&&(full||here<band);
 const needed=routeResults().filter(e=>e.group===latest?.group&&!e.ok).at(-1);
 const reasons=base.log?(base.count?base.summary+'. ':'')+'Your ratings were '+skills.map((n,j)=>n.toLowerCase()+' '+base.log.a[j]+'/3').join(', ')+'.':'';
 let profile=planSkills(base).map(([skill,value,weak])=>`<div class="row apart listrow"><b>${skill}</b><span>${value}</span></div>`).join('');
 const details=`<p>${reasons}</p>${profile}<p class="muted">You rate your own speaking and writing. The starter check suggests Unit 1, 5 or 9. To try harder tasks, choose Check my level.</p>`;
 const past=routeResults();
 const history=past.slice(-12).reverse().map(e=>{
  const reply=s.fields['placement-'+e.group+'-'+e.band];
  return '<div class="listrow"><b>'+stamp(e.ts)+' · '+bandName(e.band)+'</b><p>'+e.marks.map((n,j)=>routeSkills[j]+' '+(j<4?(n?'✓':'–'):n+'/3')).join(' · ')+'</p>'+(reply?'<p lang="fi">'+E(reply)+'</p>':'')+'</div>'
 }).join('');
 const review=blocks.map(([level,title,ids],k)=>{
  if(k>=here)return '';
  const row=past.filter(e=>e.band===k).at(-1);
  const completed=ids.every(i=>s.done[i+'-5']);
  return `<div class="listrow row apart"><span>${blockRange(ids)} · ${title}<br><small>${completed?'Checkpoints done':row?row.ok?'Check passed':'Worth another try':'Not checked yet'}</small></span>${b('Review '+blockRange(ids),'startPlacement('+k+')','line mini')}</div>`
 }).join('');
 const text=latest?.mode==='review'?'You reviewed '+blocks[latest.band][1]+'. Your current unit hasn’t changed.':last?'Your check suggests '+bandName(band)+'.':base.log?'Based on your saved answers and ratings, try '+bandName(band)+'.':'Continue the short tasks below.';
 return `<section class="card placement"><div class="row apart"><span class="eyebrow">${title}</span><small>Current unit · ${no(s.unit)}</small></div>
 <h2>Unit ${no(unit)} · ${units[unit].title}</h2><p>${text} ${dueNow?'Try new tasks to see if you can move ahead.':use?'You can switch units without losing your work.':''}</p>
 ${needed?repairLine(needed):''}
 <div class="row">${use?b('Go to unit '+no(unit),'choose('+unit+')'):''}
 ${b(resume?'Continue check':dueNow?'Recheck my level':'Check my level',resume?'go(12)':'startPlacement()',use?'soft':'')}
 ${page!==1?b('Choose a unit','go(1)','line'):''}</div>
 <p class="muted">${resume?'Answers so far are saved.':'Allow 5–15 minutes. You’ll get harder or easier tasks as you go.'}</p>
 ${full?more('How did I do in each skill?',details):more('Why this unit?',details)}
 ${review?more('Quick review of earlier units',review):''}
 ${full&&history?more('Recent checks and writing',history):''}
 </section>`
}
function repairLine(row){
 const j=row.marks.findIndex((v,i)=>!passedSkill(v,i));
 if(j<0)return '';
 const i=probeUnit(row,j);
 return `<div class="note notice"><b>${routeSkills[j]} · Unit ${no(i)}</b><p>${['Find the line that gives the answer.','Listen once and repeat the key detail.','Try the ending again in a new sentence.','Say the Finnish word before looking at the choices.','Say your reply again with a different reason.','Write the same request to someone else.'][j]}</p>${b('Practise '+routeSkills[j].toLowerCase(),'repairSkill('+i+','+j+')','soft mini')}</div>`
}
function repairSkill(i,j){
 if(j===4||j===5){s.unit=i;s.openedUnit=true;go(0,skillSteps[j]);return}
 page=5;startRound(mix(items(i,[5,4,0,7][j])).slice(0,5),routeSkills[j]+' · Unit '+no(i))
}
function activeCheck(){
 const d=s.routeDraft;
 return d&&validInt(d.band,blocks.length)&&validInt(d.lo,blocks.length)&&validInt(d.hi,blocks.length)&&d.lo<=d.hi&&
  ['review','find','fast'].includes(d.mode)&&safeId(d.group)&&validInt(d.variant,1000000)&&Array.isArray(d.marks)&&d.marks.length<=6&&
  d.marks.every((n,i)=>validInt(n,i<4?2:4))&&typeof d.draft==='string'?d:null
}
function startPlacement(k=-1){
 if(activeCheck()){go(12);return}
 const current=blockOf(s.unit);
 const band=k<0?Math.min(7,latestRoute()?current:Math.max(current,starterEvidence().k)):k;
 const mode=k<0?'find':k<current?'review':'fast';
 s.routeDraft={mode,band,lo:0,hi:8,marks:[],draft:'',group:uid(),variant:routeResults().length%1000000};
 go(12)
}
function probeUnit(d,j){
 const ids=blocks[d.band][2];
 return ids[(d.variant+j)%ids.length]
}
function probeItem(d,j){
 const list=items(probeUnit(d,j),[5,4,0,7][j]);
 return list[Math.floor(d.variant/blocks[d.band][2].length)%list.length]
}
let shownProbe;
function placementPage(){
 const d=activeCheck();if(!d)return placementCard(true);
 const j=d.marks.length,unit=probeUnit(d,j),m=units[unit];
 let content='';
 if(j===6){
  const passed=routePass(d.marks);
  content=`<h2>${passed?'You handled this set':'Let’s go over this set'}</h2>
  ${d.marks.map((n,k)=>'<p><b>'+routeSkills[k]+' · '+(k<4?(n?'Correct':'Review'):n+'/3')+'</b>'+(k<4&&!n?'<br>'+E(probeItem(d,k).correct[0])+' · '+E(probeItem(d,k).why):'')+'</p>').join('')}
  ${b('See what’s next','finishProbe()')}`
 }else if(j<4){
  const q=shownProbe=probeItem(d,j);
  const task=q.audio?voiceButton(q.audio)+'<details ontoggle="if(this.open&&activeCheck()){s.routeDraft.script=true;save()}"><summary>Read the script instead (counts as help)</summary><p lang="fi">'+E(q.audio)+'</p></details>':q.text?'<p class="message" lang="fi">'+E(q.text)+'</p>':'';
  const controls=q.choices?q.choices.map((v,k)=>b(E(v),'probeAnswer(shownProbe.choices['+k+'])','answer choice')).join(''):`<form onsubmit="event.preventDefault();probeAnswer($('probeText').value)"><input id="probeText" aria-label="Fill the gap in Finnish" lang="fi" autocomplete="off" autocorrect="off" required><button>Check answer</button></form>`;
  content=`<h2>${routeSkills[j]}</h2>${task}<p class="fi">${E(q.prompt)}</p>${controls}${b('I’m not sure','probeMark(0)','plain')}`
 }else{
  const speaking=j===4;
  content=`<h2>${speaking?'Say it in Finnish':'Write a short message'}</h2><p>${E(speaking?m.speak:m.write)}</p>${!speaking&&[19,27,34].includes(route.indexOf(unit)+1)?'<p class="message" lang="fi">'+E(m.read)+'</p>':''}
  ${speaking?'<p>Say it aloud. Then change one detail and try again.</p>':'<label>Your reply in Finnish<textarea lang="fi" oninput="s.routeDraft.draft=this.value;save()">'+E(d.draft)+'</textarea></label>'}
  <p>How much could someone understand without guessing?</p>
  ${rubric.map((r,n)=>b(E(r),'probeMark('+n+')','answer choice')).join('')}`
 }
 return `<section class="quizbox"><div class="row apart">${b('Save and leave','go(0)','plain')}<small>${d.mode==='find'?'Level check':'Quick review'} · ${Math.min(6,j+1)} / 6</small></div><div class="card"><span class="eyebrow">${bandName(d.band)}</span>${meter(j,6)}${content}</div><p class="muted">Give your first answer. Opening the listening script counts as help. If you needed a hint, choose “I’m not sure”.</p>${b('End this check','endPlacement()','line mini')}</section>`
}
function probeAnswer(value){probeMark(+shownProbe.correct.some(v=>norm(value)===norm(v)))}
function probeMark(n){
 const d=activeCheck();if(!d||d.marks.length>=6)return;
 if(d.marks.length===5&&n>0&&!d.draft.trim())return toast('Write a reply first or choose 0.');
 if(d.marks.length===1&&d.script)n=0;
 d.marks.push(n);render();scrollTo(0,0)
}
function endPlacement(){
 if(!confirm('End this check? You’ll keep your earlier results and lessons.'))return;
 delete s.routeDraft;go(0)
}
function finishProbe(){
 const d=activeCheck();if(!d||d.marks.length!==6)return;
 const ok=!!routePass(d.marks);
 // A successful set rules out lower bands. A missed one narrows the upper bound.
 if(ok)d.lo=Math.min(8,d.band+1);else d.hi=d.band;
 const done=d.mode!=='find'||d.lo>=d.hi;
 const target=d.mode==='fast'?(ok?Math.min(8,d.band+1):d.band):d.lo;
 const entry={...d,unit:firstIn(d.band),...(done&&d.mode!=='review'?{target}:{})};
 delete entry.draft;
 if(d.draft.trim())s.fields['placement-'+d.group+'-'+d.band]=d.draft;
 if(done)delete s.routeDraft;
 else s.routeDraft={...d,band:Math.floor((d.lo+d.hi)/2),marks:[],draft:'',script:false};
 record('Route check','route-'+d.group+'-'+d.band,ok,entry);
 if(!done){go(12);return}
 go(3);toast(d.mode==='review'?(ok?'Review passed. Your current unit is unchanged.':'See the suggested practice below.'):'Check complete. Choose whether to switch units.')
}

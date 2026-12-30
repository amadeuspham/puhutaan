'use strict';
let examView='home',paperId='',examTick,readerOpen=false;
const sections=['read','listen','write','speak'],titles=['Reading','Listening','Writing','Speaking'],minutesPer=[55,40,55,25];
const examNames=['A · Arki','B · Kohtaamiset','C · Muutoksia'];
const examRubric=['All tasks addressed with relevant details','Understandable without prompting or routine guessing','Ideas linked with reasons or an example where appropriate','Language suits the situation and occasional errors do not obscure meaning'];
function validPaper(p){
 return p&&safeId(p.id)&&validInt(p.index,MOCKS.length)&&Number.isFinite(p.ts)&&Number.isFinite(p.changed)&&Number.isInteger(p.day)&&validInt(p.step,5)&&validInt(p.at,100)&&validInt(p.turn,60)&&['prep','prompt','answer',''].includes(p.phase)&&Number.isFinite(p.end)&&Number.isFinite(p.until)&&Array.isArray(p.sections)&&p.sections.length===4&&p.sections.every(x=>typeof x==='boolean')&&[p.ans,p.plays,p.eval].every(objectMap)&&Object.values(p.ans).every(x=>typeof x==='string'||validInt(x,3))&&Object.values(p.plays).every(x=>validInt(x,3))&&Object.values(p.eval).every(x=>x&&validInt(x.who,4)&&Array.isArray(x.marks)&&x.marks.length===4&&x.marks.every(v=>typeof v==='boolean')&&typeof x.note==='string')&&(!p.end||p.step<4&&p.at<MOCKS[p.index][sections[p.step]].length&&(p.step!==3||p.turn<MOCKS[p.index].speak[p.at].turns.length))
}
function newPaper(index){return {id:uid(),ts:Date.now(),changed:Date.now(),day:today(),index,step:0,at:0,turn:0,phase:'',end:0,until:0,ans:{},plays:{},eval:{},sections:[false,false,false,false],assisted:s.papers.some(p=>p.index===index),natural:false}}
const currentPaper=()=>s.papers.find(x=>x.id===paperId);
function storePaper(p){p.changed=Date.now();save()}
function openPaper(id){paperId=id;readerOpen=false;examView='paper';render();scrollTo(0,0)}
function createPaper(i){
 if(!confirm('Open set '+String.fromCharCode(65+i)+'? Reserve it for a serious attempt. Timers begin separately for each section.'))return;
 let p=newPaper(i);s.papers.unshift(p);storePaper(p);openPaper(p.id)
}
function paperBack(){go(6)}
function sectionStart(){
 let p=currentPaper();if(p.end||p.step>3)return;p.at=0;p.turn=0;
 if(p.step===1)p.natural=$('natural').checked;
 if(p.step===0){p.assisted=p.assisted||$('aids').checked;p.day=today()}
 p.end=Date.now()+minutesPer[p.step]*60000;
 if(p.step===3)prepareTurn(p);
 storePaper(p);readerOpen=false;render();scrollTo(0,0)
}
function prepareTurn(p){p.phase='prep';p.until=Date.now()+MOCKS[p.index].speak[p.at].prep*1000}
function changeItem(j){
 let p=currentPaper();if(p.end<=Date.now())return finishSection(true);
 stopVoice();readerOpen=false;p.at=j;storePaper(p);render();scrollTo(0,0)
}
function answerPaper(k,v){let p=currentPaper();if(p.end<=Date.now())return finishSection(true);p.ans[k]=v;storePaper(p)}
function finishSection(expired=false){
 let p=currentPaper();if(!p||!p.end||p.step>=4)return;
 if(!expired&&!confirm('Submit this section? Blank questions count as incorrect. You cannot edit it afterwards.'))return;
 stopRec();stopVoice();p.sections[p.step]=true;p.step++;p.end=0;p.at=p.turn=p.until=0;p.phase='';storePaper(p);render();scrollTo(0,0)
}
function resultsFor(p,j){
 let a=MOCKS[p.index][sections[j]].flatMap((t,i)=>t.qs.map((q,k)=>({q,choice:p.ans[j+'_'+i+'_'+k]})));
 return {a,score:a.filter(x=>x.choice===0).length,n:a.length}
}
function assessed(p,k){let e=p.eval[k];return !!(e&&e.who>=2&&e.marks.every(Boolean)&&e.note.trim()&&(k==='speak'||MOCKS[p.index].write.every((_,j)=>String(p.ans['w'+j]||'').trim())))}
function passes(p,skill){
 if(p.step!==4||p.assisted||p.archived)return false;
 if(skill===0||skill===2)return assessed(p,skill===0?'speak':'write');
 if(skill===3&&!p.natural)return false;
 let {score,n}=resultsFor(p,skill===1?0:1);return n>=10&&score/n>=.8
}
function evidence(path){
 let seen=new Set(),ds=new Set(),matches=[];
 for(let p of s.papers.filter(p=>!p.archived&&!p.assisted&&p.step===4).sort((a,b)=>b.ts-a.ts)){
 if(seen.has(p.index))continue;seen.add(p.index);
 if(!pairs[path].every(k=>passes(p,k)))break;
 if(ds.has(p.day))continue;ds.add(p.day);matches.push(p);if(matches.length===3)break
 }
 const human=matches.some(p=>pairs[path].some(k=>(k===0||k===2)&&p.eval[k===0?'speak':'write']?.who===3));
 return {n:matches.length,human,ready:matches.length>=3&&human}
}
function signals(){
 return `<section class="card"><h2>How close am I?</h2>${paths.map((name,i)=>{let r=evidence(i);return `<div class="listrow"><div class="row apart"><b>${name}</b><span>${r.n} / 3</span></div>${meter(r.n,3)}<small>${r.ready?'You’ve met the practice goal':r.n===3?'Ask someone outside your household to review your work':r.n===2?'One more good result to go':r.n===1?'Two more good results to go':'No recent results that count yet'}</small></div>`}).join('')}
 ${more('What counts toward readiness?',`<p>Try three different papers on three separate days. Use the timer and work without help. Aim to meet the goal three times in a row for the same two skills.</p><ul><li>Reading or listening? Aim for at least 80% correct. For listening, ask someone to read each passage aloud without giving hints.</li><li>Speaking or writing? Ask someone to check all four points on the review form.</li><li>At least once, ask someone less familiar with your Finnish to review you.</li></ul><p>Only first attempts count. If you miss the goal, the count for that pair starts again.</p><p>This is a practice goal. It can’t predict your YKI grade. Before booking, try an official sample and ask for feedback.</p>`)}</section>`
}
function examPage(){
 if(examView==='paper'&&currentPaper())return showPaper(currentPaper());
 return head('Keskitaso · B1–B2','Exam practice','Start with a short quiz. Save the full exams until you can tackle a new B1 task on your own.')+`<div class="grid"><article><div class="card mint"><h2>Quick checks</h2><div class="row">${b('Placement','go(8)')}${b('Weekly · 20 min','launch(10)','line')}${b('Monthly · 45 min','launch(11)','line')}</div><p class="muted">The weekly quiz covers this unit. The monthly quiz goes back up to four units. Some questions will be familiar.</p><p class="muted">Want to practise with background noise? Once you’re comfortable in a quiet room, try a short reply while your partner talks across the room. Keep this separate from your mock exams.</p></div>
 <h2>${MOCKS.filter((_,i)=>!s.papers.some(p=>p.index===i)).length} of ${MOCKS.length} papers unseen</h2><p>Allow 2 hours 55 minutes plus breaks. Save three papers for the weeks before your test.</p><p>Once you open a paper, the app marks it as used. Finish it on the same device. The timer keeps going if you leave.</p>${MOCKS.map((m,i)=>{
 let prev=s.papers.filter(p=>p.index===i),open=prev.find(p=>p.step!==4&&!p.archived);
 return `<section class="card"><span class="eyebrow">${!prev.length?'Unseen':open?'In progress':'Used'}</span><h2>${examNames[i]}</h2><p>${m.read.flatMap(t=>t.qs).length} reading and ${m.listen.flatMap(t=>t.qs).length} listening items · ${m.write.length} written tasks · ${m.speak.length} speaking tasks</p>${open?b('Resume '+titles[open.step],`openPaper('${open.id}')`):b(prev.length?'Retry for practice':'Open paper','createPaper('+i+')',prev.length?'line':'')}
 ${prev.map(p=>p.step===4||p.archived?`<div class="listrow row apart"><small>${stamp(p.ts)} · ${p.archived?'Other saved copy':p.assisted?'Practice':'First attempt'}</small>${b('View results',`openPaper('${p.id}')`,'soft mini')}</div>`:'').join('')}</section>`}).join('')}</article>
 <aside>${signals()}<section class="card gold"><h3>About these exams</h3><p>These practice exams are unofficial. Timing and question types may differ on test day. The app marks the multiple-choice questions. Ask a Finnish speaker to review your speaking and writing.</p><p>${link(demo,'OPH digital demos')} · ${link('https://ykitesti.solki.jyu.fi/en/node/3','Finnish test guide')+b('Practise one skill','go(13)','line mini')}</p>${b('Exam & booking guide','go(9)','line')}</section></aside></div>`
}
function showPaper(p){
 let m=MOCKS[p.index],j=p.step;
 if(p.archived&&j!==4)return b('All papers','paperBack()','plain')+head('Two saved versions','Alternate draft')+`<pre class="wrap">${E(JSON.stringify(p.ans,null,2))}</pre>`;
 if(j===4)return paperResults(p);
 if(!p.end)return `<div class="quizbox">${b('All papers','paperBack()','plain crumb')}${head(examNames[p.index]+' · '+(j+1)+' / 4',titles[j],minutesPer[j]+' minutes · practice time limit')}<section class="card">
 ${['Read each text and answer the questions. You can go back until you submit this section. Write two short summaries as you go. Check them against the texts afterwards. They won’t affect your score.','Read the questions before you listen. Play each clip up to twice, or ask your partner to read it aloud. Check your answers before moving on.','Write all three messages in Finnish. Check who you’re writing to and what they need to know. Turn off spellcheck and work without a translator.','Read the task while the prep timer runs. When it’s your turn, tap Record answer and speak. Tap it again for each new answer. You can also ask your partner to listen as you go.'][j]}
 ${j===0?'<label class="row listrow"><input type="checkbox" id="aids">I have seen the content or will use aids</label>':''}
 ${j===1?'<label class="row listrow"><input type="checkbox" id="natural">A partner will read every passage aloud without giving hints.</label><p>Device speech is fine for practice. Use the partner option for listening readiness evidence.</p>':''}
 ${j===1||j===3?voiceButton('Kuuluuko ääni?'):''}${j===3?recorder('test'):''}
 <hr>${b('Start '+titles[j].toLowerCase(),'sectionStart()')}<p class="muted">Take breaks between sections. Complete the whole paper on this device. ${p.assisted?'This is practice only.':''}</p></section></div>`;
 const t=m[sections[j]][p.at];
 let panel=`<div class="sticky row apart"><b>${titles[j]} · <span id="examTime">${fmt(Math.max(0,Math.ceil((p.end-Date.now())/1000)))}</span></b>${b('Leave · timer runs','paperBack()','line mini')}</div>`;
 if(j<2){
 const n=m[sections[j]].length;
 panel+=`<section class="card"><span class="eyebrow">${j?'Audio':'Text'} ${p.at+1} / ${n}</span>${j?listenPanel(p,t):`<div class="message" lang="fi">${E(t.text)}</div>`}
 ${t.qs.map(([q,...a],k)=>{let id=j+'_'+p.at+'_'+k;
 if(k===1&&[1,3,5].includes(p.at)){
 const idx=order(id,p.id)[0]===0?0:((p.index+p.at+j)%4===0?0:1);
 return `<div class="listrow" lang="fi"><h3>${E(q)}</h3><p>Ehdotettu vastaus · ${E(a[idx])}</p><p>Onko vastaus oikein vai väärin?</p>${['Oikein','Väärin'].map((l,h)=>{let ix=(h===idx)?0:(idx||1);return `<label class="choice line"><input type="radio" name="${id}" ${p.ans[id]===ix?'checked':''} onchange="answerPaper('${id}',${ix})"><span>${l}</span></label>`}).join('')}</div>`
 }
 return `<div class="listrow" lang="fi"><h3>${E(q)}</h3>${order(id,p.id).map(index=>`<label class="choice line"><input type="radio" name="${id}" ${p.ans[id]===index?'checked':''} onchange="answerPaper('${id}',${index})"><span>${E(a[index])}</span></label>`).join('')}</div>`}).join('')}
 ${!j&&[2,5].includes(p.at)?`<label lang="fi">Tiivistä tekstin pääasia omin sanoin. Mikä on tärkein yksityiskohta?<textarea spellcheck="false" autocorrect="off" oninput="answerPaper('summary${p.at}',this.value)">${E(p.ans['summary'+p.at])}</textarea></label><p class="muted">Short answer · reviewed separately after the paper.</p>`:''}
 <div class="row apart">${!j&&p.at?b('Previous','changeItem('+(p.at-1)+')','line'):''}${p.at<n-1?b('Next '+(j?'audio':'text'),'changeItem('+(p.at+1)+')'):b('Submit section','finishSection()')}</div></section>`
 }else if(j===2){
 panel+=m.write.map((q,i)=>`<section class="card"><span class="eyebrow">Writing ${i+1} / 3</span><label for="w${i}" lang="fi">${E(q)}</label><textarea id="w${i}" rows="8" spellcheck="false" autocorrect="off" autocomplete="off" oninput="answerPaper('w${i}',this.value)">${E(p.ans['w'+i])}</textarea></section>`).join('')+b('Submit writing','finishSection()')
 }else panel+=speakingPanel(p,t);
 return `<div class="quizbox">${panel}</div>`
}
function order(key,id){let x=Array.from(key+id).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);return [[0,2,1],[0,1,2],[1,0,2],[2,0,1],[1,2,0],[2,1,0]][x%6]}
function listenPanel(p,t){let n=p.plays['l'+p.at]||0;return `<div class="note notice">${p.natural&&readerOpen?`<p lang="fi" class="wrap">${E(t.text)}</p>${b('Hide script','readerOpen=false;render()')}`:`${n<2?b(p.natural?'Partner only · read aloud':'Play passage','listenItem()'):'No replays left'} <small id="playCount">${n} of 2 plays</small>`}
 ${!p.natural?b('Use partner fallback','currentPaper().natural=true;currentPaper().assisted=true;render()','plain mini'):''}</div>`}
function listenItem(){
 let p=currentPaper(),k='l'+p.at,txt=MOCKS[p.index].listen[p.at].text,n=p.plays[k]||0;
 if(n>=2)return toast('Both plays have been used.');if(voiceTask)return toast('Wait until playback finishes.');
 const debit=()=>{p.plays[k]=n+1;storePaper(p);if($('playCount'))$('playCount').textContent=(n+1)+' of 2 plays'};
 if(p.natural){debit();readerOpen=true;render()}else if(say(txt,1,()=>{},()=>{p.plays[k]=n;storePaper(p);if($('playCount'))$('playCount').textContent=n+' of 2 plays'},p.at)){debit()}
}
function speakingPanel(p,t){
 let [stim,sec]=t.turns[p.turn],phase=p.phase;
 return `<section class="card"><span class="eyebrow">Task ${p.at+1} / ${MOCKS[p.index].speak.length} · Turn ${p.turn+1} / ${t.turns.length}</span><p class="fi" lang="fi">${E(t.prompt)}</p>
 <div class="note notice"><b>${phase==='prep'?'Prepare':phase==='prompt'?'Your cue':'Speak now'} · <span id="turnTime">${fmt(Math.max(0,Math.ceil((p.until-Date.now())/1000)))}</span></b>
 ${phase!=='prep'&&stim?`<div lang="fi" class="message">${E(stim)}</div>`:''}</div>
 ${phase==='answer'?recorder(p.id+'-'+p.at+'-'+p.turn):''}
 ${b(phase==='prep'?'Ready now':phase==='prompt'?'Start reply':'Finish turn','turnStep()')}<p class="muted">Reply time · ${sec} seconds. The next step starts when time runs out.</p></section>`
}
function turnStep(){
 let p=currentPaper();if(!p||!p.end||p.step!==3)return;
 stopRec();let m=MOCKS[p.index],t=m.speak[p.at],turn=t.turns[p.turn];
 if(p.phase==='answer'){p.turn++;if(p.turn>=t.turns.length){p.at++;p.turn=0;if(p.at>=m.speak.length){finishSection(true);return}prepareTurn(p)}else{p.phase='prep';p.until=Date.now()+1500}}
 else if(p.phase==='prep'&&turn[0]){p.phase='prompt';p.until=Date.now()+Math.max(5000,turn[0].length*88)}
 else{p.phase='answer';p.until=Date.now()+turn[1]*1000}
 storePaper(p);render();if(p.phase==='prompt'&&localVoices().length)say(turn[0]);scrollTo(0,0)
}
function armExam(){
 let p=currentPaper();if(examView!=='paper'||!p?.end||p.archived)return;
 examTick=setInterval(()=>{let n=Math.ceil((p.end-Date.now())/1000);if(n<=0)return finishSection(true);if($('examTime'))$('examTime').textContent=fmt(n);
 if(p.step===3){let t=Math.ceil((p.until-Date.now())/1000);if(t<=0)return turnStep();if($('turnTime'))$('turnTime').textContent=fmt(t)}
 },300)
}


function markPaper(k){let p=currentPaper(),who=+$('judge'+k).value,marks=examRubric.map((_,j)=>$('rub'+k+j).checked),note=$('feedback'+k).value.trim();
 if(!who||!note)return toast('Select a reviewer and add an example.');p.eval[k]={who,marks,note};storePaper(p);render();toast('Feedback saved')}
function reviewPanel(p,k){
 let v=p.eval[k]||{},m=MOCKS[p.index],oral=k==='speak';
 return `<section class="card"><h2>${oral?'Speaking':'Writing'} review</h2><p>${assessed(p,k)?'Human review complete · all criteria met':v.who?'No recent results that count yet':'Awaiting feedback'}</p>
 ${m[k].map((x,i)=>more('Task '+(i+1),oral?E(x.prompt)+x.turns.map(([q],j)=>`<p lang="fi">${E(q)}</p><div data-take="${p.id}-${i}-${j}"><small>Audio is only available on the recording device.</small></div>`).join(''):E(x)+`<div class="message">${E(p.ans['w'+i]||'No response')}</div>`)).join('')}
 <label>Who reviewed every response?<br><select id="judge${k}">${['Choose…','Myself','My partner','Independent reviewer'].map((l,i)=>`<option value="${i}" ${i===v.who?'selected':''}>${l}</option>`).join('')}</select></label>
 <p class="muted">Tick a box only if it was true for the whole section. Leave the first box empty if the learner skipped a task.</p>${examRubric.map((l,i)=>`<label class="row listrow"><input type="checkbox" id="rub${k}${i}" ${v.marks?.[i]?'checked':''}><span style="flex:1">${l}</span></label>`).join('')}
 <label>Example and one improvement<textarea id="feedback${k}" onchange="draftMark('${k}')">${E(p['draft'+k]??v.note)}</textarea></label>${b('Save review',`markPaper('${k}')`)}</section>`
}
function draftMark(k){let p=currentPaper();p['draft'+k]=$('feedback'+k).value;storePaper(p)}
function paperResults(p){
 return b('All papers','paperBack()','plain crumb')+head('Results · '+stamp(p.ts),examNames[p.index],(p.assisted?'Repeat or assisted practice':'First attempt')+' · '+(p.natural?'Human reader':'Listening without confirmed natural speech'))+`<div class="grid"><article>${[0,1].map(j=>{
 let r=resultsFor(p,j);return `<section class="card"><span class="eyebrow">${titles[j]}</span><h2>${r.score} / ${r.n} · ${percent(r.score,r.n)}</h2>${meter(r.score,r.n)}${more('Review answers',r.a.map(({q,choice},n)=>`<div class="listrow"><b>${n+1}. ${E(q[0])}</b><p>${choice===0?'Correct':choice==null?'Blank':'Your answer · '+E(q[choice+1])}</p><p><b>${E(q[1])}</b><br>${E(q[4])}</p></div>`).join(''))}
 ${more('Source texts',MOCKS[p.index][sections[j]].map((t,i)=>'<p class="wrap">'+E(t.text)+'</p>'+(!j&&[2,5].includes(i)?'<p class="message">Your summary · '+E(p.ans['summary'+i]||'—')+'</p>':'')).join(''))}</section>`}).join('')}${reviewPanel(p,'write')}${reviewPanel(p,'speak')}</article><aside>${signals()}<section class="card mint"><h3>Next practice</h3><p>${fix[([0,1,2,3].find(i=>!passes(p,i))??0)]}</p>${b('Open practice','go(5)')}</section></aside></div>`
}


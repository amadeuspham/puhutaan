// Run from the extracted bundle with Node 22 or later. No third-party modules.
const fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'dist');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const parts=[...read('index.html').matchAll(/<script src="\.\/(.+?)"><\/script>/g)].map(m=>m[1]);
const pre=`
const assert=require('node:assert/strict');
const flags={},memory={},window={addEventListener(){},scrollTo(){}},navigator={},location={protocol:'file:'},scrollTo=()=>{},confirm=()=>true;
const document={getElementById(k){return flags[k]??={innerHTML:'',value:'',checked:false,scrollIntoView(){}}},querySelectorAll(){return[]}};
const localStorage={getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v,removeItem:k=>delete memory[k]};
const setInterval=()=>0,clearInterval=()=>{},setTimeout=()=>0,clearTimeout=()=>{};
`;
const test=`
function clean(html){
 assert.ok(html.length>50&&!html.includes('undefined')&&!html.includes('NaN'),html.slice(0,200));
 for(let [,code] of html.matchAll(/on(?:click|input|change|submit|toggle)="([^"]+)"/g)) new Function(code)
}
assert.equal(units.length,40);assert.equal(DRILLS.length,40);assert.equal(WORDS.length,40);
assert.equal(new Set(WORDS.flat().map(x=>norm(x[0]))).size,1312);assert.equal(V(),1312);
assert.equal(allCards().length,1474);assert.equal(new Set(allCards().map(c=>c[0])).size,1474);
assert.equal(new Set(route).size,40);assert.equal(route.length,40);
assert.ok(study().includes('Start here'));clean(tipsContent());assert.ok(tipsContent().includes('Partner mode'));
assert.equal(examNames.length,7);assert.equal(s.unit,route[0]);
for(let t of ['A1','A2','B1','All']){track=t;clean(course())}
// No exposure to mock prompts. Pass the phone and check scripted, silent and delayed branches.
assert.deepEqual(exchangeOrder,route);assert.equal(EXCHANGES.length,40);
const material=new Set([...spoken.map(v=>v[0]),...MOCKS.flatMap(m=>m.listen.map(t=>t.text))]);
for(const i of route){
 s=empty();s.unit=i;
 const row=exchangeFor(i);assert.equal(row.length,7);assert.ok(row.every(v=>typeof v==='string'&&v.trim()));
 assert.ok(!material.has(row[1]));material.add(row[1]);
 go(0,1);startExchange();assert.equal(page,10);clean(talkPage());assert.ok(!talkPage().includes(row[1]));listenNext();assert.equal(exchange.step,0);
 readerLine();assert.ok(talkPage().includes(row[1]));clean(talkPage());closeReader();assert.ok(!talkPage().includes(row[1]));
 listenNext();clean(talkPage());assert.ok(!talkPage().includes(row[1]));
 listenNext();clean(talkPage());assert.ok(talkPage().includes(row[2]));
 heardRating(1);clean(talkPage());assert.ok(!talkPage().includes(row[4]));
 stepTalk(4);clean(talkPage());assert.ok(talkPage().includes(row[4]));
 saveReply(true);clean(talkPage());assert.equal(replyDue().length,0);assert.equal(laterReplies().length,1);exitExchange();assert.equal(task,1);
 s.events[0].day-=1;assert.equal(replyDue().length,1);
 s.unit=route[(route.indexOf(i)+1)%40];go(0);assert.ok(study().includes('Try a new reply'));startExchange(i,true);
 assert.ok(talkPage().includes(row[5])&&!talkPage().includes(row[6]));stepTalk(4);assert.ok(talkPage().includes(row[6]));saveReply(false);
 assert.equal(replyDue().length,0);assert.equal(laterReplies().length,1);
 for(let e of s.events)e.day--;startExchange(i,true);stepTalk(4);saveReply(true);assert.equal(laterReplies().length,0);clean(talkProgress());
 assert.equal(s.events.at(-1).unit,i);assert.notEqual(s.unit,i);
 assert.deepEqual(parseData(JSON.stringify({format:key,state:s})),s);
 assert.ok(!evidence(0).ready);
}
s=empty();go(5);startExchange();exchange.way='text';stepTalk(2);clean(talkPage());heardRating(-1);stepTalk(4);saveReply(true);assert.ok(s.events.at(-1).assisted);assert.ok(!talkProgress().includes('first audio rounds'));
go(5);startSounds();assert.equal(page,11);answerSound(0);assert.equal(sound.pick,null);
for(let j=0;j<6;j++){
 clean(soundPage());soundReader(true);clean(soundPage());soundReader(false);answerSound(j===0?1-sound.answers[j]:sound.answers[j]);clean(soundPage());nextSound()
}
clean(soundPage());assert.equal(sound.correct,5);assert.equal(s.events.filter(e=>e.kind==='Sound length').length,6);
go(5);for(let n=0;n<4;n++){startObjects();assert.equal(run.a.length,6);
 for(let q of run.a){clean(roundPage());answer(q.correct[0]);assert.ok(run.ok);nextItem()}}
assert.equal(new Set(s.events.filter(x=>x.kind==='Object endings').map(x=>x.code)).size,24);
s=empty();let assistedItem=items(s.unit,4)[0];record(assistedItem.kind,assistedItem.code,true,{assisted:true});record(assistedItem.kind,assistedItem.code,true);assert.equal(unitStatus().quiz.length,0);
s=empty();go(0);
console.log('PASS · 40 exchanges, delayed follow-ups, no-audio path, sound choices, object contrasts and unassisted first-attempt logic.');

for(let [n,i] of route.entries()){
 assert.equal(+no(i),n+1);s.unit=i;assert.deepEqual(recentUnits(),route.slice(Math.max(0,n-3),n+1).reverse());
 if(n<39){suggestMove();assert.equal(s.unit,route[n+1])}
 let d=DRILLS[i];assert.equal(d.gram.length,6);assert.equal(d.casual.length,3);
 assert.ok(d.dialog&&d.reply&&units[i].model&&spoken[i][0]&&spare[i]);
 for(let a of [d.hear,d.read]){assert.equal(a.length,2);for(let q of a)assert.ok(q.length===5&&q.every(Boolean))}
 assert.ok(WORDS[i].every(x=>x.length===2&&x.every(Boolean)));

 s.unit=i;
 assert.ok(spokenModel[i]&&followUp[i]&&spokenModel[i].length>20);
 assert.ok(lesson(u(),0).includes(spokenModel[i]));
 assert.ok(lesson(u(),5).includes(followUp[i])&&lesson(u(),5).includes(spare[i]));
 assert.ok(lesson(u(),3).includes(u().write)&&lesson(u(),3).includes(u().model));
 assert.equal(new Set(followUp).size,40);
 assert.equal(new Set(spokenModel).size,40);
 for(let j=0;j<8;j++){
 const html=lesson(u(),j);clean(html);
 const durations=Array.from(html.matchAll(/<small>([0-9]+) min<[/]small>/g),m=>Number(m[1]));
 assert.equal(durations.reduce((a,b)=>a+b,0),minutes[j]);
}
 for(let m=0;m<10;m++){
 let a=items(i,m);assert.ok(a.length);
 for(let q of a){assert.ok(q.prompt&&q.correct[0]&&q.why);if(q.choices){assert.ok(q.choices.includes(q.correct[0]));assert.equal(new Set(q.choices).size,q.choices.length)}}
 startRound(a,'Practice');clean(roundPage());answer(a[0].correct[0]);assert.equal(run.ok,true);clean(roundPage());nextItem()
 }
 for(let p=1;p<=3;p++){partnerStage=p;s.fields['talk'+s.unit]=4;clean(partnerPage())}
}
for(let h=5;h<=7;h++){s.h=h;tasks().forEach((_,i)=>s.done[s.unit+'-'+i]=true);assert.equal(total(),h*60)}
for(let p=0;p<10;p++){go(p);clean($('app').innerHTML)}
for(let i of [10,11]){page=5;begin(i);clean(roundPage());run.end=Date.now()-1;clean(roundPage());assert.ok(run.expired)}
go(5);diagnostic();assert.equal(run.a.length,8);answer('');assert.equal(run.ok,false);
for(let i=0;i<4;i++){civicQuiz(i);assert.equal(run.a.length,4);clean(roundPage())}
s=empty();go(2);let card=queue[0];cardShown=true;rate(0);assert.equal(queue[3],card);cardShown=true;rate(2);assert.equal(due().length,11);
let legacy={format:oldKey,state:{unit:1,h:6,path:0,done:{'1-1':true},fields:{draft:'Moi'},mine:[['Hi','Hei']],deck:{p0:{i:0,day:today()}},logs:[]}};
let imported=parseData(JSON.stringify(legacy));assert.equal(imported.mine[0][1],'Hei');
s.mine=[['Bye','Heippa']];s.fields.draft='Terve';let combined=merge(s,imported);assert.equal(combined.deck.p1.i,0);assert.equal(combined.fields.draft,'Terve');assert.equal(combined.archive.draft[0],'Moi');
assert.deepEqual(merge(combined,imported),combined);assert.throws(()=>parseData('{}'));assert.throws(()=>parseData(JSON.stringify({format:key,state:{...combined,unit:-1}})));
assert.deepEqual(parseData(JSON.stringify({format:key,state:combined})),combined);
s=empty();page=6;
let stems=new Set(units.flatMap((m,i)=>[m.read,spoken[i][0]]));assert.equal(MOCKS.length,7);
for(let [n,m] of MOCKS.entries()){
 assert.equal(m.write.length,3);assert.ok(m.speak.length>=5);assert.ok(m.speak.every(x=>x.prep>0&&x.turns.every(t=>t[1]>0)));
 for(let type of ['read','listen']){
 assert.equal(m[type].flatMap(x=>x.qs).length,21);
 for(let t of m[type]){
 assert.ok(!stems.has(t.text));stems.add(t.text);
 for(let q of t.qs)assert.ok(q.length===5&&q.every(x=>typeof x==='string'&&x.length)&&new Set(q.slice(1,4)).size===3)
 }}
 createPaper(n);let p=currentPaper();assert.ok(validPaper(p));
 for(let j=0;j<4;j++){
 $('natural').checked=true;sectionStart();clean(showPaper(p));
 if(j<2){
 m[sections[j]].forEach((t,i)=>{changeItem(i);clean(showPaper(p));if(j===1){listenItem();listenItem();listenItem();assert.equal(p.plays['l'+i],2)}t.qs.forEach((q,k)=>answerPaper(j+'_'+i+'_'+k,0))});
 assert.equal(resultsFor(p,j).score,resultsFor(p,j).n)
 }else if(j===2){m.write.forEach((t,i)=>answerPaper('w'+i,'Esimerkki'))}
 else {let guard=0;while(p.step===3){assert.ok(guard++<120);assert.ok(validPaper(p));turnStep()}}
 if(j<3)finishSection();assert.equal(p.step,j+1);assert.ok(validPaper(p))
 }
 p.day=today()+n;p.ts=Date.now()+10000*n;clean(paperResults(p));assert.ok(!passes(p,0));
 for(let k of ['write','speak'])p.eval[k]={marks:[true,true,true,true],who:n%3?2:3,note:'Test review'};
 assert.ok(passes(p,0));assert.ok(passes(p,3));assert.deepEqual(parseData(JSON.stringify({format:key,state:s})),s)
 console.log('Paper',n+1,'read/listen/write/spoken turns',resultsFor(p,0).n,resultsFor(p,1).n,m.write.length,m.speak.flatMap(x=>x.turns).length)
}
assert.ok(evidence(0).ready);assert.ok(evidence(1).ready);assert.ok(evidence(2).ready);
assert.equal(evidence(0).n,3);
let extra={...s.papers[0],id:"secondDevice",ts:s.papers[0].ts+10};
let pair=merge(s,{...empty(),papers:[extra]});
assert.ok(pair.papers[0].assisted);assert.equal(pair.papers.length,8);
assert.deepEqual(merge(pair,{...empty(),papers:[extra]}),pair);
assert.ok(!extra.assisted);
let twice={...empty(),unit:0,papers:s.papers.filter(p=>p.index<3),events:[{unit:0,kind:"Reading",code:"Reading-0-0",id:"a",ts:1,day:1,ok:true}],done:{"0-1":true}};
let prior=parseData(JSON.stringify({format:key,state:twice}));
assert.equal(no(prior.unit),"09");assert.equal(prior.papers.length,3);assert.ok(prior.done["0-1"]);
assert.deepEqual(parseData(JSON.stringify({format:key,state:{...s,unit:39}})).unit,39);
assert.equal(new Set(MOCKS.flatMap(m=>m.write)).size,21);
assert.equal(new Set(MOCKS.flatMap(m=>m.speak.map(t=>t.prompt))).size,56);
assert.equal(new Set(MOCKS.flatMap(m=>[...m.read,...m.listen].flatMap(t=>t.qs.map(q=>q[0])))).size,294);

s.papers[0].eval.speak.marks[0]=false;assert.ok(!evidence(0).ready);s.papers[0].eval.speak.marks[0]=true;
s.papers[0].assisted=true;assert.ok(evidence(0).ready);s.papers[0].assisted=false;
s.papers=s.papers.slice(0,3);s.papers[0].assisted=true;assert.ok(!evidence(0).ready);
s.papers[0].assisted=false;s.papers[0].natural=false;assert.ok(!evidence(1).ready);
assert.ok(newPaper(6).assisted);s.papers[0].day=s.papers[1].day;assert.ok(!evidence(0).ready);
console.log('PASS · 320 sessions, 1312 words + 162 phrases, drills, review, checks, timed mocks, grading, evidence, validation and backup merge.');
`;
new Function('require',pre+'\n'+parts.map(read).join('\n')+'\n'+test)(require);


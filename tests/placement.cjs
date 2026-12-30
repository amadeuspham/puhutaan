// Recreate a 2.4 save including the missing unit keys. No real user data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const key='puhutaanFI-v2',before=key+'-before-placement';
const html=fs.readFileSync('Puhutaan-v'+fs.readFileSync('VERSION','utf8').trim()+'.html','utf8');
const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
function boot(memory={},full=false){
 const nodes={},context=vm.createContext({
  window:{addEventListener(){},scrollTo(){}},location:{protocol:'file:'},scrollTo(){},confirm:()=>true,
  document:{querySelectorAll:()=>[],getElementById(k){return nodes[k]??={innerHTML:'',value:'',scrollIntoView(){}}}},
  setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},
  localStorage:{getItem:k=>memory[k]??null,setItem(k,v){if(full)throw Error('quota');memory[k]=v},removeItem(k){delete memory[k]}},
  URL,console,assert
 });
 const run=x=>vm.runInContext(x,context);
 run(code);
 return run
}
const source=boot();
source(`diagnostic(); for(let n=0;n<8;n++){answer(run.a[n].correct[0]);nextItem()}
assert.ok(s.events.every(e=>Number.isInteger(e.unit)));
s.fields={firstWrite:'Test message',level:1,skill0:3,skill1:4,skill2:3,skill3:4};score();
assert.equal(no(s.unit),'09');assert.equal(s.logs.length,1);`);
const original=JSON.parse(source('JSON.stringify(s)'));
delete original.routeVersion;delete original.starterPlaced;original.unit=16;
for(const event of original.events)delete event.unit;
const raw=JSON.stringify(original);
const mem={[key]:raw};let run=boot(mem);
assert.equal(mem[before],raw);
assert.equal(run('no(s.unit)'),'09');
assert.equal(run('s.logs.length'),1);
assert.deepEqual(JSON.parse(run('JSON.stringify(s.logs)')),original.logs);
run("assert.ok(!loadFailed);assert.ok(s.events.every(e=>e.unit===16));assert.equal(s.fields.firstWrite,'Test message');choose(route[6])");
run=boot(mem);
assert.equal(run('no(s.unit)'),'07');assert.equal(mem[before],raw);
for(const [ratings,expected] of [[[0,1,1,1],'01'],[[1,2,1,1],'05'],[[3,3,3,3],'09']]){
 const old=structuredClone(original);old.logs[0].a=ratings;
 const test=boot({[key]:JSON.stringify(old)});assert.equal(test('no(s.unit)'),expected)
}
const inUse={...original,unit:routeId(13),done:{'16-1':true},mine:[['A','B']],deck:{p0:{i:1,day:44}},archive:{a:['draft']},papers:[JSON.parse(source('JSON.stringify(newPaper(0))'))]};
function routeId(n){return source('route['+(n-1)+']')}
const loaded=boot({[key]:JSON.stringify(inUse)});
for(const k of ['unit','done','fields','logs','mine','deck','archive','papers'])assert.deepEqual(JSON.parse(loaded('JSON.stringify(s.'+k+')')),inUse[k]);
assert.equal(boot({[key]:raw},true)('loadFailed'),true);
const malformed={[key]:'bad save'};assert.equal(boot(malformed)('loadFailed'),true);assert.equal(malformed[key],'bad save');
const partial=boot({[key]:JSON.stringify({...original,checked:false,logs:[]})});
assert.match(partial('study()'),/Finish all four skills/);
const short=boot();
short(`civicQuiz(0);answer('');assert.equal(parseData(JSON.stringify({format:key,state:s})).events.length,1)`);
console.log('PASS · starter recovery, snapshot, active unit, older answers, decks, exams and malformed saves');
const routes=boot();
routes(`
function validateUI(){
 const ui=$('app').innerHTML;
 assert.ok(!ui.includes('undefined')&&!ui.includes('NaN'));
 for(const [,handler] of ui.matchAll(/on(?:click|input|change|submit|toggle)="([^"]+)"/g))new Function(handler);
}
for(let target=0;target<9;target++){
 s=empty();go(0);startPlacement();let rounds=0;
 while(activeCheck()){
  assert.ok(++rounds<=4);
  const pass=s.routeDraft.band<target;
  for(let j=0;j<4;j++){validateUI();probeAnswer(pass?shownProbe.correct[0]:'')}
  probeMark(pass?2:1);s.routeDraft.draft='Test';probeMark(pass?2:1);validateUI();finishProbe();
 }
 assert.equal(latestRoute().target,target);assert.equal(s.unit,route[0]);assert.equal(s.papers.length,0);
 assert.equal(Object.keys(s.done).length,0);validateUI();
 assert.equal(planDue(starterEvidence(),{ts:Date.now()-15*86400000}),true)
}
s=empty();startPlacement(0);probeMark(1);s.routeDraft.script=true;probeAnswer(shownProbe.correct[0]);assert.equal(s.routeDraft.marks[1],0);
s.routeDraft.marks=[1,1,1,1,3,3];finishProbe();assert.equal(latestRoute().target,1);
choose(route[7]);startPlacement(0);s.routeDraft.marks=[0,0,0,0,1,1];finishProbe();assert.equal(no(s.unit),'08');assert.equal(latestRoute().target,1);
assert.equal(!!routePass([1,1,1,1,1,3]),false);
assert.equal(!!routePass([1,1,1,0,2,2]),true);
`);
const memory={};
boot(memory)("startPlacement();probeMark(1);probeMark(1);probeMark(1);probeMark(1);probeMark(2);s.routeDraft.draft='Kyllä';save()");
const resumed=boot(memory);
assert.equal(resumed('activeCheck().draft'),'Kyllä');
resumed("go(12);probeMark(3);finishProbe();assert.equal(s.events.at(-1).ok,true)");
console.log('PASS · nine adaptive destinations, assisted listening, quick checks, pause/resume and scheduled review');

for(const view of [run,loaded,source,resumed]){
 for(const id of [1,5,2,6,3,4,7]){
  view('go('+id+')');
  assert.doesNotMatch(view("$('app').innerHTML"),/couldn’t load/);
  view('go(0)');
  assert.match(view("$('app').innerHTML"),/class="hero"/);
 }
}
const quizProfile=boot({[key]:JSON.stringify({...original,logs:[],checked:false})});
assert.match(quizProfile("$('app').innerHTML"),/Your eight answers are saved/);
console.log('PASS · return to Today across saved profiles and quiz-only resume');

// Exercise the actual menu values, download payload and import handler.
(async()=>{
 for(const [pref,want] of [2,2,0,1,2].entries()){
  const x=boot();
  x("s.fields={pref:'"+pref+"',level:'1',skill0:'4',skill1:'1',skill2:'4',skill3:'1'};score();download=(name,text)=>{window.file=text};backup()");
  assert.equal(x('s.path'),want);
  const memory={},y=boot(memory);
  const restoreText=text=>y('restore({text:async()=>'+JSON.stringify(text)+'})');
  await restoreText(x('window.file'));await restoreText(x('window.file'));
  const z=boot(memory);assert.equal(z('s.logs.length'),1);assert.equal(z('s.logs[0].path'),want);assert.equal(z('s.path'),want);
  const legacy=JSON.parse(x('window.file'));delete legacy.state.focusVersion;
  legacy.state.path=legacy.state.logs[0].path=pref?pref-1:2;
  const old=boot({[key]:JSON.stringify(legacy.state)});
  assert.equal(old('loadFailed'),false);assert.equal(old('s.path'),want);
  assert.equal(old('s.logs[0].path'),want);
  const other=boot();
  await other('restore({text:async()=>'+JSON.stringify('\uFEFF'+JSON.stringify(legacy))+'})');
  assert.equal(other('s.path'),want);assert.equal(other('s.logs[0].path'),want);
 }
 const fail=boot();
 await fail("restore({text:async()=>'{bad'})");
 assert.match(fail("$('importerr').textContent"),/incomplete/);
 await fail("restore({text:async()=>{throw Error()}})");
 assert.match(fail("$('importerr').textContent"),/open the file/);
 await fail("localStorage.setItem=()=>{throw {name:'QuotaExceededError'}};restore({text:async()=>JSON.stringify({format:key,state:{...empty(),h:7}})})");
 assert.match(fail("$('importerr').textContent"),/enough room/);assert.equal(fail('s.h'),5);
 console.log('PASS · all focus options, legacy recovery, duplicate import, file errors and storage limits')
})().catch(err=>{console.error(err);process.exitCode=1});

// Resource discovery must not change placement or count as a mock or a lesson.
const activities={},linksRun=boot(activities);
linksRun(`
assert.equal(unitLinks.size,40);
const listed=new Set();
for(const i of route){
 browseUnit=i;
 const screen=resourcePage();
 assert.ok(screen.includes(unitLinks.get(i)[2][0]));
 for(let t=0;t<9+extraLinks.length;t++){
  const [site,title,url,action,skill]=resourceTask(i,t);
  assert.ok(site&&title&&action&&validInt(skill,4));
  assert.equal(new URL(url).protocol,'https:');
  assert.ok(screen.includes(E(url)),url);
  listed.add(url)
 }
 assert.equal(s.unit,route[0])
}
assert.ok(listed.size>90);
const cafe=route[4];
logOpen(cafe,0);
assert.ok(resourceHistory().includes('Recently opened'));
assert.equal(s.done[cafe+'-0'],undefined);
assert.equal(s.papers.length,0);
s.fields={pref:'4',level:'1',skill0:'2',skill1:'3',skill2:'2',skill3:'3'};
score();
assert.equal(s.unit,cafe);assert.equal(resourceFocus(cafe).t,0);
assert.ok(study().includes('suomitaskussa.eu/kahvila/'));
logResult(cafe,0,2);assert.equal(resourceFocus(cafe).t,2);
logResult(cafe,2,0);assert.equal(resourceFocus(cafe).t,2);
const prev=s.events.length;
logResult(cafe,4,0,{elements:{right:{value:'4'},total:{value:'3'}}});assert.equal(s.events.length,prev);
logResult(cafe,4,0,{elements:{right:{value:'4'},total:{value:'5'}}});
checkResource(cafe,1);checkResource(cafe,0);
assert.equal(s.events.at(-1).ok,true);
assert.equal(s.events.at(-2).ok,false);
assert.ok(resourceHistory().includes('4 / 5'));
assert.equal(s.papers.length,0);
assert.equal(Object.keys(s.done).length,0);
assert.equal(routeResults().length,0);
const restored=parseData(JSON.stringify({format:key,state:s}));
assert.equal(merge(restored,restored).events.length,s.events.length);
assert.equal(merge(restored,restored).logs.length,1)
`);
const linked=boot(activities);
assert.equal(linked('loadFailed'),false);
assert.equal(linked('no(s.unit)'),'05');
assert.match(linked('resourceHistory()'),/4 \/ 5/);
console.log('PASS · 40 resource sets, recommendations, score limits, quick checks, placement, reload and merge');

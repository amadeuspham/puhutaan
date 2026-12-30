// Simulated storage and service-worker checks. Does not launch a browser or request network access.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const load=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const env={},mem={},nodes={};
const doc={getElementById(k){return nodes[k]??={innerHTML:'',value:'',checked:false,scrollIntoView(){}}},querySelectorAll(){return[]}};
const box=vm.createContext({document:doc,window:{addEventListener(){},scrollTo(){}},location:{protocol:'file:'},scrollTo(){},confirm:()=>true,localStorage:{getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},URL,console});
const evaluate=x=>vm.runInContext(x,box);
(async()=>{
 const portable=load('Puhutaan-v2.7.0.html');
 for(const m of portable.matchAll(/<script>([\s\S]*?)<\/script>/g))evaluate(m[1]);
 assert.ok(nodes.app.innerHTML.includes('Start level check'));
 const old={format:'puhutaanFI-v1',state:{unit:4,h:7,path:1,done:{'1-1':true},fields:{foo:'Hei'},mine:[['Hello','Terve']],deck:{p0:{i:0,day:20500}},logs:[]}};
 box.incoming={text:async()=>JSON.stringify(old)};
 await evaluate('restore(incoming)');assert.equal(evaluate('s.unit'),4);assert.equal(evaluate('s.mine[0][1]'),'Terve');
 evaluate("s.fields.foo='Local';record('Reading','q',true);save()");
 await evaluate('restore(incoming)');assert.equal(evaluate('s.archive.foo[0]'),'Hei');assert.equal(evaluate('s.fields.foo'),'Local');
 await evaluate('restore(incoming)');assert.equal(evaluate('s.archive.foo.length'),1);assert.equal(evaluate('s.mine.length'),1);
 evaluate("s.h=5;save();rollback()");assert.equal(evaluate('s.h'),7);
 let raw=mem['puhutaanFI-v2'];box.bad={text:async()=>'{broken'};
 await evaluate('restore(bad)');assert.equal(mem['puhutaanFI-v2'],raw);
 evaluate("go(5);begin(0);answer('bad');nextItem();go(3)");assert.ok(nodes.app.innerHTML.includes('Questions to try again'));
 evaluate("say('Hei')");assert.ok(nodes.toast.textContent.includes('Finnish voice'));
 box.navigator={mediaDevices:{getUserMedia:()=>Promise.reject(Error())}};box.window.MediaRecorder=function(){};doc.querySelector=()=>null;
 await evaluate("startRec('denied')");assert.ok(nodes.toast.textContent.includes('Microphone unavailable'));
 const built=process.argv.includes('--pages'),dir=built?'_site/':'dist/';
 const scope='https://example.invalid/course/',cache=new Map(),events={};let waiting;
 class Request{constructor(p){this.url=new URL(p,scope).href}}
 let store={addAll:async reqs=>{for(let r of reqs)cache.set(r.url,load(dir+r.url.slice(scope.length)+(r.url.endsWith('/')?'index.html':'')))},match:r=>cache.get(r.url)};
 const worker={self:{registration:{scope},addEventListener:(k,fn)=>events[k]=fn,skipWaiting:async()=>{},clients:{claim(){}}},caches:{open:async()=>store,keys:async()=>[]},URL,Request,fetch:()=>Promise.reject(Error('offline'))};
 vm.runInNewContext(load(dir+'sw.js'),worker);
 for(let k of ['install','activate']){events[k]({waitUntil:p=>waiting=p});await waiting}
 assert.equal(cache.size,built?35:26);
 if(built)for(const tab of ['today','learn','practice','review','exams','progress','resources','civics','data']){
  const url=scope+tab+'/';
  assert.match(cache.get(url),/src="\.\.\/app.js"/);
  waiting=null;
  events.fetch({request:{mode:'navigate',method:'GET',url:url+'index.html?from=link'},respondWith:p=>waiting=p});
  assert.equal(await waiting,cache.get(url));
 }
 for(let url of cache.keys()){events.fetch({request:{method:'GET',url},respondWith:p=>waiting=p});assert.ok((await waiting).length)}
 // Waiting updates must not interrupt practice or a timed section.
 evaluate("page=0;task=-1;s.papers=[];lessonRegistration={waiting:{}};showUpgrade()");
 assert.match(nodes.upgrade.innerHTML,/Update now/);
 for(const code of ["task=0","task=-1;page=5","page=0;s.papers=[{end:Date.now()+90000}]"]){
  evaluate(code+';showUpgrade()');assert.doesNotMatch(nodes.upgrade.innerHTML,/Update now/)
 }
 let activated=0,busy=false;
 worker.self.skipWaiting=async()=>{activated++};
 worker.self.clients.matchAll=async()=>[{url:scope},{url:scope+'index.html'}];
 const apply=async()=>{events.message({data:'APPLY',ports:[{postMessage:()=>busy=true}],waitUntil:p=>waiting=p});await waiting};
 await apply();assert.ok(busy);assert.equal(activated,0);
 worker.self.clients.matchAll=async()=>[{url:scope}];
 await apply();assert.equal(activated,1);
 console.log('PASS · update guard for lessons, practice, active exams and other tabs.');
 console.log('PASS · standalone startup, v1 import, conflicts, re-import, undo, invalid data, missing voices, denied mic and',cache.size,'offline routes in simulation.');
})().catch(err=>{console.error(err);process.exitCode=1});


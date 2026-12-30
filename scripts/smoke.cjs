// Confirm publication, allowing time for the Pages CDN to update.
const assert=require('node:assert/strict');
const [url,sha]=process.argv.slice(2);
assert(url&&sha&&/^[a-f0-9]{40}$/.test(sha));
const base=new URL(url.endsWith('/')?url:url+'/');
assert(base.protocol==='https:'||base.hostname==='127.0.0.1');
async function get(path){
 const u=new URL(path,base);
 u.searchParams.set('check',sha.slice(0,12));
 const r=await fetch(u,{signal:AbortSignal.timeout(10000)});
 assert(r.ok,path+' returned '+r.status);
 return r.text()
}
(async()=>{
 for(let i=0;i<24;i++){
  try{
   const [html,stamp,sw,app,manifest]=await Promise.all(['./','build.txt','sw.js','app.js','app.webmanifest'].map(get));
   const id=stamp.trim();
   assert(id.includes('-'+sha.slice(0,12)+'-')&&html.includes(id)&&sw.includes(id),'Waiting for the deployed commit');
   assert(app.includes('function init()')&&JSON.parse(manifest).start_url==='./');
   await Promise.all(['today','learn','practice','review','exams','progress','resources','civics','data'].map(async tab=>{
    const route=await get(tab+'/');
    assert(route.includes(id)&&route.includes('src="../app.js"'),tab+' is out of date')
   }));
   console.log('Verified',id,base.href);return
  }catch(e){if(i===23)throw e;console.log(e.message);await new Promise(r=>setTimeout(r,10000))}
 }
})().catch(err=>{console.error(err);process.exitCode=1});

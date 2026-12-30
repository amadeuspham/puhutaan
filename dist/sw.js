// The deployment builder fingerprints the complete web root for each build.
const prefix='puhutaan:'+self.registration.scope+':';
const release=prefix+'2.4.0-local';
const pages=['./','./index.html','./style.css','./app.webmanifest','./icon-192.png','./icon-512.png','./icon.svg',...['app','audio','trainer','progress','exams','course','drills','vocabulary','mocks','expansion','workbook','extraDE','extraFG','route','dialogue','conversation','settings'].map(x=>'./'+x+'.js')];
const known=new Set(pages.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(release);
 await c.addAll(pages.map(p=>new Request(p,{cache:'reload',credentials:'same-origin'})))
})()));
self.addEventListener('message',e=>{
 if(e.data==='APPLY')e.waitUntil((async()=>{
  const tabs=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(self.registration.scope));
  if(tabs.length>1){e.ports[0]?.postMessage('busy');return}
  await self.skipWaiting()
 })())
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==release)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!known.has(e.request.url))return;
 e.respondWith((async()=>{
  const cached=await (await caches.open(release)).match(e.request,{ignoreVary:true});
  return cached||fetch(e.request)
 })())
});

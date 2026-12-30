// The deployment builder fingerprints the complete web root for each build.
const prefix='puhutaan:'+self.registration.scope+':';
const release=prefix+'2.7.0-local';
const pages=['./','./index.html','./style.css','./app.webmanifest','./icon-192.png','./icon-512.png','./icon.svg',...['app','audio','trainer','progress','exams','course','drills','vocabulary','mocks','expansion','workbook','extraDE','extraFG','route','dialogue','conversation','settings','placement','resources'].map(x=>'./'+x+'.js')];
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
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(e.request.mode==='navigate'){
  url.search='';url.hash='';
  if(!url.pathname.endsWith('/')&&known.has(url.href+'/')){
   e.respondWith(Response.redirect(url.href+'/',302));return
  }
  if(url.pathname.endsWith('/index.html'))url.pathname=url.pathname.slice(0,-10)
 }
 if(!known.has(url.href))return;
 e.respondWith((async()=>{
  const cached=await (await caches.open(release)).match(url.href===e.request.url?e.request:new Request(url.href),{ignoreVary:true});
  return cached||fetch(e.request)
 })())
});

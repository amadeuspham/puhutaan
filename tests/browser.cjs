// Run against a temporary project subpath, as on GitHub Pages.
const {chromium,webkit}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../_site');
let revision=0;
const server=http.createServer((req,res)=>{
 if(!/^\/Finnish-demo\/(?:[a-z]+\/)?[\w.-]*$/.test(req.url)){res.writeHead(404).end();return}
 const file=req.url.slice('/Finnish-demo/'.length)+(req.url.endsWith('/')?'index.html':'');
 if(!fs.existsSync(path.join(root,file))||!fs.statSync(path.join(root,file)).isFile()){res.writeHead(404).end();return}
 let data=fs.readFileSync(path.join(root,file));
 if(revision&&file==='sw.js')data=String(data).replace('const release=prefix+', "const release=prefix+'update"+revision+"-'+");
 if(revision&&file.endsWith('index.html'))data=String(data).replace('<title>','<title>Updated '+revision+' ');
 const types={html:'text/html',css:'text/css',js:'application/javascript',webmanifest:'application/manifest+json',png:'image/png',svg:'image/svg+xml'};
 res.writeHead(200,{'Content-Type':types[file.split('.').pop()]||'text/plain','Cache-Control':'no-store'});res.end(data)
});
async function check(browser,width,update){
 revision=0;
 const ctx=await browser.newContext({viewport:{width,height:width<500?844:900},hasTouch:width<500});
 const p=await ctx.newPage(),errors=[];
 p.setDefaultTimeout(10000);
 p.on('pageerror',e=>errors.push(String(e)));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const tabs=['Today','Learn','Practice','Review','Exams','Progress','Resources','Civics','Data'];
 const click=name=>p.getByRole(tabs.includes(name)?'link':'button',{name,exact:true}).first().click();
 const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width);
 await p.goto('http://127.0.0.1:'+server.address().port+'/Finnish-demo/');
 await p.locator('#planName').fill('Test <learner>');
 await p.locator('#planGoal').selectOption('daily');
 await p.locator('#planHours').selectOption('6');
 await p.locator('#planPartner').selectOption('solo');
 await p.locator('#planYear').fill('2031');
 await click('Start learning');await fit();
 assert.equal(await p.locator('h1').innerText(),'Moi, Test <learner>!');
 assert.equal(await p.getByLabel('Weekly time').inputValue(),'6');
 assert((await p.locator('main').innerText()).includes('2031'));
 await p.getByText('On your own',{exact:false}).first().waitFor();
 if(update)await p.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await p.reload();await p.locator('#plan').waitFor({state:'hidden'});
 for(const tab of ['Learn','Practice','Review','Exams','Progress','Resources','Civics','Data']){
  await click(tab);await fit();
  assert.equal(new URL(p.url()).pathname,'/Finnish-demo/'+tab.toLowerCase()+'/');
  await p.reload();await p.locator('nav [aria-current=page]').waitFor();
  assert.equal(await p.locator('nav [aria-current=page]').innerText(),tab);
  await click('Today');await p.locator('main .hero').waitFor();
  assert.equal(new URL(p.url()).pathname,'/Finnish-demo/today/')
 }
 await click('Resources');
 const chooser=p.getByRole('combobox',{name:/Practice for/});
 const current=await chooser.inputValue();
 await chooser.selectOption({label:'05 · Order at a café'});await fit();
 assert.equal(await p.locator('.resourceLink').first().getAttribute('href'),'https://suomitaskussa.eu/kahvila/');
 await p.locator('.resourceBox summary').first().click();
 await p.getByRole('button',{name:'On my own',exact:true}).first().click();
 await p.locator('[id^=meaning] button.answer').first().click();
 await click('Progress');await p.getByText(/1 quick checks correct/).waitFor();
 await click('Resources');assert.equal(await chooser.inputValue(),current);
 await click('Today');
 await click('Learn');await click('Practice');await p.goBack();await p.locator('main .unit').first().waitFor();
 await p.goForward();await p.getByRole('button',{name:/^Partner mode/}).waitFor();await click('Data');
 await click('Edit study plan');await p.locator('#planPartner').selectOption('together');await click('Save changes');
 await click('Practice');await p.getByRole('button',{name:/^Partner mode/}).click();await click('Show partner instructions');
 await p.getByText('Sinun roolisi').waitFor();
 await click('Today');
 await p.locator('.task button').first().click();
 if(update){
  async function upgrade(n){
   revision=n;
   await p.evaluate(async()=>{const r=await navigator.serviceWorker.ready;await r.update()});
   await p.locator('#upgrade').waitFor({state:'visible'});
   assert.equal(await p.getByText('Update now').count(),0)
  }
  await upgrade(1);await click('Today');
  await Promise.all([p.waitForEvent('load'),click('Update now')]);
  assert.match(await p.title(),/^Today/);assert.match(await p.evaluate(async()=> (await navigator.serviceWorker.ready).active.state),/activated/);
  assert.equal(await p.getByLabel('Weekly time').inputValue(),'6');
  assert.equal(await p.locator('h1').innerText(),'Moi, Test <learner>!');
  await click('Exams');p.once('dialog',d=>d.accept());await click('Open paper');await click('Start reading');
  await upgrade(2);await click('Today');assert.equal(await p.getByText('Update now').count(),0);
 }
 if(update)await ctx.setOffline(true);
 await p.reload();await p.locator('main .hero').waitFor();await click('Learn');await p.getByText('Finnish for daily life').first().waitFor();
 assert.deepEqual(errors,[]);
 await ctx.close();
 console.log('PASS',browser.browserType().name(),width,'plan, navigation, partner'+(update?', offline, upgrade, active exam guard':''))
}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 for(const engine of (process.argv.includes('--webkit')?[chromium,webkit]:[chromium])){
  const browser=await engine.launch(engine===chromium&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  try{for(const width of [1280,390])await check(browser,width,engine===chromium)}finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1}).finally(()=>server.close());

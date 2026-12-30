'use strict';
const byResult=arr=>arr.filter(e=>e.ok).length;
function earliest(events){const seen=new Set();return events.filter(e=>{if(seen.has(e.code))return false;seen.add(e.code);return true})}
function recommend(){
 let failed=[...misses(),...repeatDue()],latest=s.logs[0],revs=due().filter(([k])=>s.deck[k]);
 let title='Listen and reply',desc='Listen to a short message and try to answer before you read it. Tomorrow you’ll get a different question.',action='startExchange()',label='Start listening';
 if(failed.length){title='Try '+failed[0].kind.toLowerCase()+' again';desc=failed.length+' review '+(failed.length===1?'item.':'items.')+' Try again without hints.';action='mistakes()';label='Try again'}
 else if(s.logs.length&&unitStatus().met&&blockOf(s.unit)<8&&!activeCheck()){title='Ready for a shortcut?';desc='Try six tasks from this group. If they go well, move straight to the next group.';action='startPlacement('+blockOf(s.unit)+')';label='Try six tasks'}
 else if(revs.length){title='Review your cards';desc=revs.length+' cards are ready. See how many you remember.';action='go(2)';label='Review due cards'}
 else if(latest){let i=latest.a.indexOf(Math.min(...latest.a));title='Focus on '+skills[i].toLowerCase();desc=fix[i];action=['launch(12)','launch(5)','go(0,3)','startExchange()'][i];label='Practise now'}
 return `<section class="focusPanel"><span class="eyebrow">Suggested next · 10 min</span><h3>${title}</h3><p>${desc}</p>${b(label,action,'mini')}</section>`
}
function diagnosticPanel(){
 const saved=starterEvidence();
 if(saved.count===8)return '<section class="card mint"><h2>Starter quiz saved</h2><p>'+saved.summary+'. '+(s.logs.length?'Your first answers still count.':'Next, try the four tasks and save your ratings.')+'</p>'+more('Quiz options',b('Practise again','diagnostic()','line')+'<p>Repeating these questions won’t raise your placement.</p>')+'</section>';
 return `<div class="card mint"><h2>Start with eight questions</h2><p>Read or listen, then pick an answer. At the end, tap <b>Finish all four skills</b> to come back here.</p>${['Read','Listen'].map(x=>{let a=earliest(s.events.filter(e=>e.kind==='Starter '+x));return a.length?`<p>${x} · ${byResult(a)}/${a.length} first tries · ${a.filter(e=>e.assisted).length} assisted</p>`:''}).join('')}${b('Start quiz','diagnostic()')}</div>`
}
function progress(){
 let a=s.events.filter(e=>drillModes.includes(e.kind)),first=earliest(a).filter(e=>!e.assisted),delayed=s.events.filter(e=>e.kind==='Recall'&&e.delayed),last=s.logs[0];
 let days=Array.from({length:7},(_,i)=>today()-6+i),n=days.map(d=>s.events.filter(e=>e.day===d&&!resourceEvent(e)).length);
 let weak=misses();
 return head('Progress','How your Finnish is changing','See what you got right the first time and what you still remember a few days later.')+`<div class="row">${b('Log a check-in','go(8);jump()')}${b('Placement tasks','go(8)','line')}${b('Data & backup','go(7)','line')}</div>
 ${placementCard(true)}<div class="tiles">${tile(percent(byResult(first),first.length),first.length+' first tries without help')}${tile(percent(byResult(delayed),delayed.length),delayed.length+' cards reviewed on a later day')}${tile(weak.length,'Questions to try again')}</div>
 <div class="grid"><article><section class="card"><h2>Last seven days</h2><p>Number of answers, reviews and partner assessments</p><div class="dash">${days.map((d,i)=>`<div style="height:${Math.max(3,90*n[i]/Math.max(...n,1))}px"><small style="bottom:100%">${n[i]}</small><small>${new Date(d*86400000).toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'})}</small></div>`).join('')}</div></section>
 <section class="card"><h2>First attempts</h2>${drillModes.slice(0,10).map((k,i)=>{let a=first.filter(e=>e.kind===k);return `<div class="listrow"><div class="row apart"><span>${k}</span><small>${byResult(a)}/${a.length} · ${percent(byResult(a),a.length)}</small>${b('Practise','launch('+i+')','soft mini')}</div>${meter(byResult(a),a.length)}</div>`}).join('')}
 <p class="muted">Some questions only accept one wording. If yours seems right, ask your partner. Your mock results are under Exams.</p></section>
 <section class="card"><h2>Check-in trend</h2><p>Your ratings out of 3, starting with the most recent.</p>${last?skills.map((n,i)=>`<div class="listrow"><b>${n}</b><p>${s.logs.slice(0,8).map(l=>l.a[i]).join(' · ')}</p>${meter(last.a[i],3)}</div>`).join(''):'<p>Save a check-in to start your history.</p>'}${b('See full history','go(8);jump()','line')}</section>
 ${more('Partner feedback',s.events.filter(e=>e.kind==='Conversation').slice(-20).reverse().map(e=>`<p>${stamp(e.ts)} · ${E(units[e.unit].fi)} · ${E(e.rating)}/3<br>${E(e.note)}</p>`).join('')||'Try a role-play in Practice.')}
 ${more('Timed quiz history',s.events.filter(e=>e.kind==='Quiz total').slice(-20).reverse().map(e=>`<p>${stamp(e.ts)} · ${E(e.batch)} · ${E(e.grade)}</p>`).join('')||'Finish a weekly or monthly quiz to begin.')}</article>
 <aside>${resourceHistory()}${talkProgress()}${recommend()}${signals()}${b('Review papers','go(6)','line')}<div style="margin-top:16px">${roadmap()}</div><section class="card"><h3>Weekly targets</h3>${route.map(i=>{let u=units[i],n=sessions.slice(0,6).filter((_,j)=>s.done[i+'-'+j]).length;return `<div class="listrow"><small>${no(i)} · ${u.fi} · ${n}/6</small>${meter(n,6)}</div>`}).join('')}</section></aside></div>`
}
const civSources=[
 ['Suomi.fi · State bodies','https://www.suomi.fi/citizen/rights-and-participation-in-society/legal-and-consumer-protection/guide/how-finlands-public-administration-works/highest-state-bodies'],
 ['InfoFinland · Vaalit ja äänestäminen','https://infofinland.fi/fi/information-about-finland/elections-and-voting-in-finland'],
 ['InfoFinland · Rights','https://infofinland.fi/en/information-about-finland/legislation-and-rights'],
 ['InfoFinland · History','https://infofinland.fi/en/information-about-finland/finnish-history']];
const civicLessons=[
 ['Valtio','How decisions are made','Eduskunta säätää lait ja hyväksyy valtion talousarvion. Hallitus tarvitsee eduskunnan luottamuksen. Presidentin toimikausi kestää kuusi vuotta.','Parliament passes laws and approves the budget. The government needs Parliament’s confidence. The presidential term is six years.',[
 ['Kuka säätää lait?','Eduskunta','Kunnanvaltuusto','Poliisi','Säätää laki means to enact a law.'],
 ['Mikä elin tarvitsee eduskunnan luottamuksen?','Hallitus','Käräjäoikeus','Kunnanvaltuusto','Luottamus means confidence.'],
 ['Kuinka pitkä on presidentin toimikausi?','Kuusi vuotta','Neljä vuotta','Viisi vuotta','Toimikausi means term of office.'],
 ['Kuka hyväksyy valtion talousarvion?','Eduskunta','Ministeriö yksin','Kaupunginjohtaja','The government prepares it for Parliament to approve.']]],
 ['Vaalit','Voting and representation','Eduskuntaan valitaan 200 kansanedustajaa neljän vuoden välein. Kuntavaaleissa valitaan kunnanvaltuusto. Aluevaaleissa valitaan aluevaltuusto.','Parliament has 200 MPs. Parliamentary elections are held every four years. Municipal and county elections choose different councils.',[
 ['Kuinka monta kansanedustajaa valitaan?','200','100','300','Kansanedustaja means member of Parliament.'],
 ['Kuinka usein eduskuntavaalit yleensä järjestetään?','Neljän vuoden välein','Joka vuosi','Kuuden vuoden välein','Välein describes the interval.'],
 ['Missä vaaleissa valitaan kunnanvaltuusto?','Kuntavaaleissa','Eduskuntavaaleissa','Aluevaaleissa','Kunta means municipality.'],
 ['Ketkä valitaan aluevaaleissa?','Aluevaltuutetut','Kansanedustajat','Ministerit','These councillors represent the wellbeing services county.']]],
 ['Perusoikeudet','Rights and equality','Yhdenvertaisuus, sananvapaus ja uskonnonvapaus kuuluvat kaikille. Suomessa asuvien pitää noudattaa Suomen lakeja. Rikoksen voi ilmoittaa poliisille.','Equality, freedom of expression and freedom of religion apply to everyone. Residents must follow the law. Crimes can be reported to the police.',[
 ['Kenelle sananvapaus kuuluu?','Kaikille','Vain äänestäjille','Vain kansalaisille','Kaikille means to everyone.'],
 ['Mitä yhdenvertaisuus tarkoittaa?','Ihmisiä kohdellaan yhdenvertaisesti','Kaikilla on sama ammatti','Kaikilla on sama uskonto','Equal treatment does not require identical beliefs.'],
 ['Kenelle voi tehdä rikosilmoituksen?','Poliisille','Kirjastolle','Eduskunnalle','Rikosilmoitus is a crime report.'],
 ['Mikä on velvollisuus Suomessa asuville?','Lakien noudattaminen','Äänestäminen','Uskontokuntaan liittyminen','Velvollisuus means duty.']]],
 ['Historia','Milestones in Finnish history','Vuonna 1906 Suomessa otettiin käyttöön yleinen ja yhtäläinen äänioikeus. Ensimmäiset eduskuntavaalit pidettiin vuonna 1907. Suomi julistautui itsenäiseksi 6. joulukuuta 1917 ja liittyi EU:hun vuonna 1995.','The voting reform came in 1906, followed by parliamentary elections in 1907. Independence was declared in 1917. Finland joined the EU in 1995.',[
 ['Milloin Suomi julistautui itsenäiseksi?','6.12.1917','6.12.1906','1.1.1995','Joulukuu is December.'],
 ['Mitä tapahtui vuonna 1995?','Suomi liittyi EU:hun','Suomi itsenäistyi','Eduskunta perustettiin','Liittyä means to join.'],
 ['Milloin ensimmäiset eduskuntavaalit pidettiin?','1907','1917','1995','The first election followed the reform.'],
 ['Mitä vuonna 1906 muutettiin?','Äänioikeutta','EU-jäsenyyttä','Itsenäisyyspäivää','The reform extended equal voting rights to women too.']]]
];
function civicQuiz(i){page=5;startRound(mix(civicLessons[i][4].map(([prompt,v,x,y,why],j)=>({kind:'Civics',code:'civil'+i+'-'+j,prompt,choices:mix([v,x,y]),correct:[v],why}))),civicLessons[i][0])}
function civics(){
 return head('Separate from YKI','Finnish society','Learn the vocabulary of public life in Finnish. Replace 15 minutes of weekly reading with one passage.')+`<div class="grid"><article>${civicLessons.map(([fi,en,text,gloss],i)=>{
 let tests=earliest(s.events.filter(x=>x.kind==='Civics'&&x.code.startsWith('civil'+i+'-')));return `<section class="card"><span class="eyebrow">${en}</span><h2>${fi}</h2><p lang="fi">${text}</p>${voiceButton(text)}${more('Check the meaning',gloss)}<div class="row apart">${b('Take quiz','civicQuiz('+i+')')}${link(civSources[i][1],civSources[i][0])}</div><small>${tests.length?'First tries · '+byResult(tests)+' correct from '+tests.length:'4 new questions'}</small></section>`}).join('')}</article><aside>
 <section class="card gold"><h2>Official requirements</h2><p>Finland generally requires civic knowledge for citizenship applicants aged 18–64 applying from 1 March 2027. Some Finnish- or Swedish-language qualifications can meet this requirement. Language proof is separate.</p><p>These are introductory exercises. The official syllabus was still pending at the 29 December 2026 check. Use Migri’s published learning materials as the source for exam preparation when available.</p>${link(migri,'Check the current Migri guidance')}</section>
 <div class="card">${area('civics','Civics reading log','Official section, new words, question for my partner')}${b('YKI strategy & resources','go(9)','line')}</div></aside></div>`}


function unitStatus(){
 let i=s.unit,quiz=earliest(s.events.filter(e=>e.unit===i&&drillModes.slice(0,10).includes(e.kind))).filter(e=>!e.assisted),latest=s.logs.find(l=>l.unit===i&&l.kind>1),scores=quiz.length>=8&&byResult(quiz)>=quiz.length*.8,good=latest&&pairs[s.path].every(k=>latest.a[k]>=2),fixups=misses().filter(q=>q.i===i);
 return {quiz,good,scores,fixups,met:!!(good&&(scores||latest?.kind===3)&&!fixups.length)}
}
function unitPanel(){
 const {quiz,good,fixups,scores,met}=unitStatus();
 const k=blockOf(s.unit),next=route[route.indexOf(s.unit)+1];
 const recent=s.events.filter(e=>e.unit===s.unit&&drillModes.slice(0,10).includes(e.kind)&&!e.assisted).slice(-12);
 const ready=!!(good&&(met||recent.length>=8&&byResult(recent)/recent.length>=.85)&&!fixups.length);
 const speed=ready&&next!==undefined?'<p>You handled the main task on your own. Try the next unit'+(k<8?' or check whether you can skip the rest of this group.':'.')+'</p>'+b('Continue to '+no(next),'choose('+next+')')+(k<8?' '+b('Test out of units '+blockRange(blocks[k][2]),'startPlacement('+k+')','soft'):''):'';
 return `<section class="card"><span class="eyebrow">Unit checkpoint</span><h3>${ready?'Ready to move ahead':'Before you move on'}</h3>${speed}
 <p>${quiz.length?byResult(quiz)+' / '+quiz.length+' on first tries.':'Answer at least eight different questions in Practice.'} ${scores?'Practice target met.':'Aim for 8 out of 10. You can also try a new B1 task.'}</p>
 <p>${good?'You managed both skills on your last check.':'Try session 6 without help, then rate both skills.'}</p>${fixups.length?b('Revisit '+fixups.length+' mistakes',"page=5;startRound(unitStatus().fixups,'Unit review')",'soft mini'):b('Weekly quiz','launch(10)','soft mini')} ${b('Check-in','go(8);jump()','line mini')}</section>`
}
function suggestMove(){if(unitStatus().met||confirm('You still have a few things to practise. Start the next unit anyway? You can come back here later.'))choose(route[route.indexOf(s.unit)+1]??s.unit)}


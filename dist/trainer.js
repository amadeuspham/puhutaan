'use strict';
const mix=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=x=>String(x).normalize('NFC').trim().toLowerCase().replace(/[.,!?…”“"–—:;()]/g,'').replace(/\s+/g,' ');
const V=()=>WORDS.reduce((n,a)=>n+a.length,0);
function listCards(i){return [...units[i].cards.map(([en,fi],j)=>[i+'_'+j,en,fi]),...WORDS[i].map(([fi,en],j)=>['w'+i+'_'+j,en,fi])]}
function allCards(){return [...s.mine.map(([en,fi],i)=>['p'+i,en,fi]),...units.flatMap((_,i)=>listCards(i))]}
function due(){
 let now=today(),a=allCards(),byId=new Map(a.map(c=>[c[0],c]));
 let existing=a.filter(([k])=>s.deck[k]?.day<=now).sort(([a],[b])=>s.deck[a].day-s.deck[b].day||s.deck[b].misses-s.deck[a].misses);
 let introduced=Object.values(s.deck).filter(c=>c.added===now).length;
 let fresh=[...a.filter(([k])=>k.startsWith('p')),...listCards(s.unit),...route.slice(0,route.indexOf(s.unit)).reverse().flatMap(listCards)].filter(([k])=>!s.deck[k]);
 return [...existing,...fresh.slice(0,Math.max(0,(existing.length>12?3:12)-introduced))]
}
let flippedAt,roundCount=0;
function resetQueue(){queue=due().slice(0,12);cardShown=false;roundCount=0;flippedAt=Date.now()}
function rate(n){
 if(!cardShown||!queue.length)return;let card=queue.shift(),k=card[0],prev=s.deck[k],now=today();
 let gap=prev?.gap||[1,3,7,14,30][prev?.i]||1,misses=(prev?.misses||0)+(n===0?1:0),elapsed=Math.max(0,now-(prev?.seen??now));
 let ease=Math.max(1.35,Math.min(3.1,(prev?.ease||2.25)+[-.26,-.12,0,.16][n]));
 let interval=n===0?0:!prev||prev.i<0?[0,1,1,3][n]:Math.min(90,Math.max(1,Math.round((gap+Math.max(0,elapsed-gap)*.25)*[0,1.15,ease,ease+0.6][n]/(1+Math.min(5,misses)*.06))));
 s.deck[k]={time:Date.now(),i:n===0?-1:Math.min(4,(prev?.i??-1)+1),seen:now,added:prev?prev.added??now-1:now,gap:interval,day:now+interval,ease,misses};
 record('Recall',k,n>=2,{delayed:!!prev&&elapsed>0,grade:n});
 if(n===0)queue.splice(Math.min(3,queue.length),0,card);else roundCount++;
 cardShown=false;render();toast(n?'Next review in '+interval+(interval===1?' day':' days'):'Returning in this round')
}
function add(){let a=$('cue').value.trim(),v=$('answer').value.trim();if(a&&v){if(s.mine.some(([en,fi])=>fi===v&&en===a))return toast('Already saved');s.mine.push([a,v]);resetQueue();queue=[['p'+(s.mine.length-1),a,v],...queue.filter(c=>c[0]!=='p'+(s.mine.length-1))];render();toast('Phrase added')}else toast('Enter both sides first.')}
function recall(){
 let c=queue[0],started=Object.keys(s.deck).length,active=Object.values(s.deck).filter(c=>c.day<=today()).length;
 return head('Review · '+u().fi,'Recall before you look','Say it in Finnish before you tap Reveal. You’ll get up to 12 new cards a day.')+`<div class="grid"><article><div class="card center"><span class="eyebrow">${queue.length} left · ${roundCount} reviewed this round</span>${c?`<h2>${E(c[1])}</h2>${cardShown?`<div class="fi" lang="fi">${E(c[2])}</div>${voiceButton(c[2])}<div class="row">${['Again','Hard','Good','Easy'].map((l,i)=>b(l,'rate('+i+')',i===2?'':'line')).join('')}</div><p class="muted">Use “Again” for a miss and “Hard” if you needed a hint.</p>`:b('Reveal Finnish','cardShown=true;render()')}`:`<h2>Hyvin tehty!</h2>${due().length?b('Next round','go(2)'):b('Practise this unit','go(5)')}`}</div>
 <div class="card"><h2>Phrasebook</h2><p>${V()} vocabulary entries · ${units.flatMap(m=>m.cards).length} core phrases · ${s.mine.length} personal</p><input aria-label="Search Finnish or English" placeholder="Search all units in Finnish or English" oninput="browse(this.value)"><div id="browse">${cardRows(listCards(s.unit).slice(0,8))}</div>${b('Show whole unit','browse(null)','soft mini')} ${b('Personal phrases','browse(false)','line mini')}</div></article>
 <aside><div class="card puhutaanNight"><span class="eyebrow">Your deck</span><h2>${active} due</h2><p>${started} cards tried so far. The harder ones come back sooner.</p>${b('Train weak spots','mistakes()')}</div><div class="card"><h3>Add a phrase</h3><label>English cue<input id="cue"></label><label>Finnish answer<input id="answer"></label>${b('Add & practise','add()')}</div></aside></div>`
}
function cardRows(a){return a.map(([k,en,fi])=>`<div class="listrow row apart"><span><b lang="fi">${E(fi)}</b><br><small>${E(en)}</small></span><button class="line mini" data-fi="${E(fi)}" onclick="say(this.dataset.fi)">Play</button></div>`).join('')||'<p>No matching phrases yet.</p>'}
function browse(term){$('browse').innerHTML=cardRows(term===null?listCards(s.unit):term===false?allCards().filter(([k])=>k.startsWith('p')):term?allCards().filter(row=>norm(row.slice(1).join(' ')).includes(norm(term))).slice(0,80):listCards(s.unit).slice(0,8))}
const drillModes=['Grammar','Conjugation','Build a sentence','Dictation','Listening','Reading','Spoken Finnish','English to Finnish','Finnish to English','Translate a phrase','Weekly quiz','Monthly quiz','Partner mode'];
const captions=['Fill in missing words and repair endings','Practise verb forms across recent units','Tap words in the right order','Type what you hear','Catch key details without text','Understand a Finnish notice','Recognise everyday forms','Choose the Finnish expression','Check the meaning in English','Write from memory and compare','Mixed questions from this unit','A timed quiz on up to four units','Take turns with your partner'];
let run=null,partnerStage=0;
function launch(i){go(5);begin(i)}
function lessonTools(i){let modes=[[7,0,2],[4,3,6],[12,1],[5,9],[12,8],[10,11],[0,9],[11]][i];return `<div class="note notice"><b>Extra practice if you have time</b><div class="row" style="margin-top:10px">${modes.map(k=>b(drillModes[k],'launch('+k+')','line mini')).join('')}</div></div>`}
function practice(){
 if(run)return roundPage();
 if(partnerStage)return partnerPage();
 return head('Practice · '+no(s.unit),'Try it in Finnish','Choose what you’d like to practise. Tap Review mistakes to try a question you missed.')+`<div class="row apart">${unitPicker()}${b('Review mistakes','mistakes()','line')}</div>${talkTools()}<div class="tiles">${drillModes.map((m,i)=>`<button class="unit ${i===12?'active':''}" onclick="begin(${i})"><b>${m}</b><small>${captions[i]}</small></button>`).join('')}</div><section class="card"><h2>Pronunciation studio</h2><p>Listen to each line and record the contrast. Match vowel length and stress. Ask your partner which version they heard.</p>${['Tuli. Tuuli. Tulli.','Tapaan sinut torilla. Tapan aikaa torilla.',u().cards[0][1]].map(x=>'<p lang="fi">'+E(x)+'</p>'+voiceButton(x)).join('')}${recorder('pron'+s.unit)}</section>`
}
function items(i,mode){
 let d=DRILLS[i],m=units[i],make=(kind,id,fields)=>({i,kind,code:kind.replaceAll(' ','')+'-'+i+'-'+id,...fields});
 let multi=(kind,a,extra={})=>a.map(([prompt,right,x,y,why],j)=>make(kind,j,{prompt,choices:mix([right,x,y]),correct:[right],why,...extra}));
 if(mode<2)return d.gram.map(([prompt,correct,why],j)=>make(j<2?'Conjugation':'Grammar',j,{prompt,correct,why})).slice(mode?0:2,mode?2:undefined);
 if(mode===4)return multi('Listening',d.hear,{audio:spoken[i][0]});
 if(mode===5)return multi('Reading',d.read,{text:m.read});
 if(mode===6){let [a,b,why]=d.casual;return [make('Spoken Finnish',0,{prompt:'Which standard Finnish line has the same meaning?',audio:a,choices:mix([b,...mix(DRILLS.filter((_,k)=>k!==i)).slice(0,2).map(x=>x.casual[1])]),correct:[b],why})]}
 if(mode===7||mode===8)return WORDS[i].map((row,j)=>{
 const side=mode===7?0:1,correct=row[side];let alt=mix([...new Set(WORDS[i].map(x=>x[side]).filter(x=>x!==correct))]).slice(0,3);
 return make(drillModes[mode],j,{prompt:row[1-side],choices:mix([correct,...alt]),correct:[correct],why:row[0]+' · '+row[1]})});
 return m.cards.map(([en,fi],j)=>make(drillModes[mode],j,{prompt:mode===3?'Listen and type in Finnish.':en,correct:[fi],why:en+' · '+(i===0&&j>=4?'Use uuden elokuvan for a whole film you finished, and uutta elokuvaa when the action was still in progress. Both the adjective and noun change.':m.tip),...(mode===2?{tiles:mix(fi.split(' '))}:mode===3?{audio:fi}:{})}))
}
function recentUnits(){return route.slice(0,route.indexOf(s.unit)+1).slice(-4).reverse()}
function begin(mode){
 if(mode===12){partnerStage=1;render();scrollTo(0,0);return}
 let batch=[];
 if(mode===10||mode===11){
 let un=mode===10?[s.unit]:recentUnits();
 batch=un.flatMap(i=>[0,1,2,3,4,5,6,7,8,9].flatMap(k=>mix(items(i,k)).slice(0,mode===10&&k<6?2:1)));
 }else batch=([1,6].includes(mode)?recentUnits():[s.unit]).flatMap(i=>items(i,mode));
 startRound(mix(batch).slice(0,mode>=10?40:10),drillModes[mode],mode===10?1200:mode===11?2700:0)
}
function misses(){
 let last=new Map();for(let e of s.events)if(drillModes.includes(e.kind))last.set(e.code,e);
 return [...last.values()].filter(e=>!e.ok).reverse().map(e=>{let m=drillModes.indexOf(e.kind);return m<10?items(e.unit,m).find(q=>q.code===e.code):null}).filter(Boolean)
}
function mistakes(){let a=[...misses(),...repeatDue()].slice(0,12);if(!a.length)return toast('No unresolved quiz errors yet. Try a practice round.');page=5;startRound(a,'Fix recent mistakes')}
function startRound(a,label,sec=0){
 run={a,label,n:0,correct:0,picked:[],results:[],end:sec?Date.now()+sec*1000:0};render();scrollTo(0,0)
}
function pickWord(j){let ar=run.picked;ar.includes(j)?ar.splice(ar.indexOf(j),1):ar.push(j);render()}
function answer(x){
 if(!run||run.given!=null)return;
 let q=run.a[run.n];if(!q)return;
 if(run.end&&Date.now()>=run.end){run.expired=true;render();return}
 let ok=q.correct.some(v=>norm(x)===norm(v));run.given=x;run.ok=ok;
 run.results.push({q,ok,x});if(ok)run.correct++;
 record(q.kind,q.code,ok,{unit:q.i??s.unit,batch:run.label,assisted:!!run.help});render()
}
function nextItem(){run.n++;run.given=null;run.picked=[];run.help=false;render();scrollTo(0,0)}
function roundPage(){
 let r=run,q=r.a[r.n];if(r.end&&r.end<=Date.now())r.expired=true;
 if(!q||r.expired){if(r.end&&!r.logged){r.logged=true;record('Quiz total',uid(),r.correct>=.8*r.a.length,{batch:r.label,grade:r.correct+'/'+r.a.length})}let errors=r.results.filter(x=>!x.ok).map(x=>x.q);
 return `<div class="quizbox">${head(r.label,r.correct+' / '+r.a.length,r.expired?'Time is up. Unanswered questions count as missed.':'That’s the end of the round. You can practise any words you missed later.')}<div class="card">${meter(r.correct,r.a.length)}<p>${r.results.length} answered · ${errors.length} to revisit</p><div class="row">${errors.length?b('Try missed items',"startRound(run.results.filter(x=>!x.ok).map(x=>x.q),'Second try')"):''}${b('More practice','go(5)','line')}${r.label==='Starter quiz'?b('Finish all four skills','go(8)'):b('Return to week','go(0)','soft')}</div>${r.results.filter(x=>!x.ok).map(x=>more(E(x.q.prompt),E(x.q.correct.join(' / '))+' · '+E(x.q.why))).join('')}</div></div>`}
 if(r.end)tick=setInterval(()=>{let n=Math.ceil((r.end-Date.now())/1000);if(n<=0){clearInterval(tick);r.expired=true;render()}else if($('roundTime'))$('roundTime').textContent=fmt(n)},500);
 let given=r.given!=null;
 let input=q.choices?q.choices.map((x,j)=>b(E(x),'answer(run.a[run.n].choices['+j+'])','choice answer')).join(''):q.tiles?`<div class="row words">${r.picked.map(j=>b(E(q.tiles[j]),'pickWord('+j+')','soft mini')).join('')}</div><div class="row">${q.tiles.map((x,j)=>r.picked.includes(j)?'':b(E(x),'pickWord('+j+')','line mini')).join('')}</div><hr>${b('Check sentence',"answer(run.picked.map(j=>run.a[run.n].tiles[j]).join(' '))")}`:`<form onsubmit="answer($('typed').value);return false"><input aria-label="Your Finnish answer" lang="fi" id="typed" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="Type in Finnish"><button type="submit">Check answer</button></form>`;
 return `<div class="quizbox"><div class="row apart">${b('Leave round','go(5)','plain crumb')}<span id="roundTime">${r.end?fmt(Math.ceil((r.end-Date.now())/1000)):E(r.label)}</span></div><div class="card"><div class="row apart"><span class="eyebrow">${E(q.kind)} · ${r.n+1} / ${r.a.length}</span><small>${r.correct} correct</small></div>${meter(r.n+(given?1:0),r.a.length)}${q.kind==='Object endings'?'<p class="muted">Fill in the gap with two Finnish words. For example, “the red car” could be punaisen auton or punaista autoa.</p>':''}${q.text?'<div class="message" lang="fi">'+E(q.text)+'</div>':''}<p class="fi" style="margin:22px 0">${E(q.prompt)}</p>${q.audio?voiceButton(q.audio)+(given?'<p>'+E(q.audio)+'</p>':`<details ontoggle="if(this.open&&run)run.help=true"><summary>Reader script · counts as assisted</summary>${E(q.audio)}</details>`):''}
 ${given?`<div class="note ${r.ok?'good':'bad'}"><b>${r.ok?'Oikein!':q.tiles||q.kind==='Translate a phrase'?'Compare with the model':'Review this one'}</b><p>${r.ok?'':'You entered '+E(r.given||'—')+'</p><p>'}<b>${E(q.correct.join(' / '))}</b></p>${E(q.why)}${!r.ok&&(q.tiles||q.kind==='Translate a phrase')?'<p>Your answer may also work. Ask your partner if it sounds natural.</p>':''}</div>${b(r.n+1===r.a.length?'See result':'Next question','nextItem()')}`:input+b('Show answer',"answer('')",'plain mini')}</div></div>`
}


function partnerPage(){
 const m=u(),d=DRILLS[s.unit],e='talk'+s.unit;
 return `<div class="quizbox">${b('Leave partner mode','go(5)','plain crumb')}${head('Partner mode · 10 minutes',m.fi)}
 ${partnerStage===1?`<section class="card"><h2>Your task</h2><p>${m.speak}</p><p>Say your first line in Finnish. Then hand your partner the phone. They’ll see what to ask you next.</p>${b('Show partner instructions','passPhone()')}</section>${partnerBox}`:
 partnerStage===2?`<section class="card"><span class="eyebrow">Vain kumppanille</span><h2>Sinun roolisi</h2><p lang="fi">${d.dialog}</p><p class="message" lang="fi">${m.partner}</p><p>Aloita rauhallisesti. Kysy vielä yksi kysymys omin sanoin. Kerro, mitä ymmärsit. Anna ensin vihje ja odota, että hän yrittää itse. Anna vasta sitten yksi korjaus. Älä näytä mallivastausta vielä.</p>${clock(240)}<hr>${sel(e,'Miten keskustelu sujui?',['Tarvittiin englannin apua','Pääasia selvisi tuella','Pääasia selvisi itsenäisesti','Myös yksityiskohdat selvisivät'])}${area(e+'fix','Kirjoita yksi luonteva ilmaus')}${b('Näytä palaute','partnerDone()')}</section>`:
 `<section class="card"><h2>Try that again</h2><p>${rubric[+s.fields[e]-1]}</p><p class="fi">${E(s.fields[e+'fix'])}</p>${more('See an example',d.reply+voiceButton(d.reply))}<p>Try again without looking. Change one detail this time.</p>${recorder(e)}<hr>${b('Practise again','begin(12)','line')} ${b('Save correction as a card','partnerCard()')}</section>`}</div>`
}
function partnerDone(){let k='talk'+s.unit,v=+s.fields[k];if(!v)return toast('Valitse ensin arvio.');record('Conversation',k,v>=3,{rating:v-1,note:s.fields[k+'fix']||''});partnerStage=3;render();scrollTo(0,0)}
function partnerCard(){let fi=s.fields['talk'+s.unit+'fix'];if(!fi)return toast('There is no written correction to add.');go(2);$('answer').value=fi;$('cue').value=u().title+' · partner correction';$('cue').focus()}
const baseline=[
 ['Read','Kauppa on poikkeuksellisesti kiinni perjantaina. Lauantaina avaamme vasta kymmeneltä. Verkkokauppa palvelee joka päivä.',[['When is the shop closed?','Friday','Saturday','Sunday','Kiinni means closed.'],['What remains available?','The online shop','The returns counter','Phone support','Verkkokauppa means online shop.']]],
 ['Listen','Moi, mä tuun junalla enkä bussilla. Nähdäänkö aseman edessä varttia yli viisi? Jos sataa, oota sisällä.',[['Which transport is the speaker using?','Train','Bus','Car','Junalla means by train, enkä rules out the bus.'],['When should you meet?','Quarter past five','Quarter to five','Half past five','Varttia yli is a quarter past.']]],
 ['Read','Taloyhtiön saunaa voi käyttää remontin aikana vain lauantaisin. Vaikka sinulla olisi vakituinen vuoro, varaa aika erikseen verkkopalvelussa. Maksua ei peritä remontin ajalta.',[['Who needs a separate booking?','Everyone, including regular users','Only new residents','Nobody','Vaikka means even if.'],['How much does a session cost during repairs?','Nothing','The usual fee','Half the usual fee','Maksua ei peritä means no fee is charged.']]],
 ['Listen','Täällä on Leena kirjastosta. Sun varaama kirja tuli jo tänään. Ei oo mitään kiirettä, saat sen vielä ensi tiistaina. Sen jälkeen me annetaan se seuraavalle jonossa.',[['What is the call about?','A reserved item is ready','An overdue loan','A cancelled event','Varaama kirja is the book you reserved.'],['What happens after Tuesday?','The next reader gets the book','You must pay a fine','The library closes','Seuraavalle jonossa means to the next in line.']]]
];
function diagnostic(){page=5;startRound(baseline.flatMap(([type,material,qs],i)=>qs.map(([prompt,v,x,y,why],j)=>({kind:'Starter '+type,code:'base'+i+j,prompt,correct:[v],choices:mix([x,y,v]),why,...(type==='Listen'?{audio:material}:{text:material})}))), 'Starter quiz')}


const patterns=[
 ['Availability and time','Start with where you can get to. In a negative statement, en carries the person and pääsen loses its ending. Add koska for a reason.','Pääsen kuudelta. / En pääse kuudelta, koska olen töissä.','I can make it at six. / I can’t make it at six because I’m working.','Sopiiko puoli kahdeksalta?','Would 7.30 work? Try moving this to 8.00, then 8.30.'],
 ['A finished event or an activity?','Use the past to tell the story. With katsoa, the whole completed item often takes -n. If the action was in progress or negative, use the partitive. The adjective changes too.','Katsoin uuden elokuvan. / Katsoin uutta elokuvaa, kun soitit.','I watched the whole new film. / I was watching a new film when you called.','En katsonut uutta elokuvaa.','I didn’t watch a new film. Change elokuva to sarja.'],
 ['Buying an amount','Use a partitive noun for an unspecified quantity. After a number greater than one in a basic counting phrase, use singular partitive.','Haluaisin maitoa. / Otan kaksi pakettia kahvia.','I’d like some milk. / I’ll take two packets of coffee.','Paljonko nämä maksavat yhteensä?','How much are these in total? Repeat the exchange with apples.'],
 ['Location, origin and destination','For many outside locations and transport stops use -lla, -lta and -lle. Inside a building, compare -ssa, -sta and a form such as kauppaan.','Olen asemalla. Lähden asemalta. Palaan asemalle.','I’m at the station. I leave the station. I return to the station.','Kävin kaupassa ja tulin kaupasta kotiin.','I went to the shop and came home from there. Describe your own route.'],
 ['A problem still happening','Use olla plus a participle for an event that still matters. For an ongoing fault, add a starting point with -sta and asti.','Hana alkoi vuotaa eilen. / Hana on vuotanut eilisestä asti.','The tap began leaking yesterday. / The tap has been leaking since yesterday.','Sähköt eivät ole toimineet aamusta asti.','The power has been out since morning. Give another starting time.'],
 ['Polite requests','Start with voin. Insert -isi- to make voisin. Add -ko to ask a yes or no question. Use voisitteko when addressing staff politely.','Voinko tulla? / Voisinko tulla myöhemmin?','Can I come? / Could I come later?','Voisitteko vahvistaa ajan?','Could you confirm the appointment? Request two changes politely.'],
 ['Show what you already tried','Describe a completed attempt in the past. Use jo to stress that a suggested fix is already done. Vaikka introduces an unexpected outcome.','Olen jo kokeillut sitä. / Laite ei toimi, vaikka vaihdoin akun.','I’ve already tried that. / It doesn’t work even though I changed the battery.','Haluaisin vaihtaa tämän uuteen.','I’d like to exchange this for a new one. Give a reason and a fallback.'],
 ['Cause and effect','Koska gives the reason. Joten gives the result. Kun links your next action to a time or event.','Työ viivästyy, koska palvelu ei toimi. / Palvelu ei toimi, joten työ viivästyy.','The work is delayed because the service is down. / The service is down, so the work is delayed.','Kerron lisää, kun tiedän enemmän.','I’ll tell you more when I know more. Reverse the cause and effect in another example.'],
 ['Compare two options','Use a comparative followed by kuin. The form may also take an ending, as in halvempaa for comparing activities.','Tämä kurssi on halvempi kuin tuo. / Uinti on halvempaa kuin kiipeily.','This course is cheaper than that one. / Swimming is cheaper than climbing.','Kumpi sopii sinulle paremmin?','Which suits you better? Compare two hobbies and explain your choice.'],
 ['Obligation or permission','Distinguish a prohibition from a lack of obligation. With pitää, the person taking responsibility often has -n.','Tänne ei saa pysäköidä. / Tästä ei tarvitse maksaa.','Parking here is forbidden. / You do not need to pay for this.','Minun pitää viedä pahvit keräykseen.','I must take the cardboard for recycling. Explain a real sign.'],
 ['Deadlines and exceptions','Look for the limit before translating unfamiliar words. Viimeistään means no later than, aikaisintaan means no earlier than and ellei means unless.','Tule viimeistään viideltä. / Tule aikaisintaan viideltä.','Come by five. / Come at five at the earliest.','Varaus peruuntuu, ellet vahvista sitä.','The booking is cancelled unless you confirm it. Explain what you must do.'],
 ['Acknowledge, explain, suggest','Use että after a verb of thinking or understanding. Use mutta for contrast and jos for a condition.','Ymmärrän, että sinulla on kiire, mutta tarvitsen apua.','I understand you’re busy, but I need help.','Sopisiko, jos tulisin myöhemmin?','Would it work if I came later? Negotiate a compromise.'],
 ['A connected opinion','Make a claim, give an example and acknowledge the other side. Finish with a practical decision.','Minusta etätyö toimii hyvin. Esimerkiksi aamulla saan paljon aikaan.','I think remote work works well. For example, I get a lot done in the morning.','Toisaalta kaipaan seuraa. Siksi käyn myös toimistolla.','On the other hand, I miss company. That’s why I go to the office too. Argue the opposite.'],
 ['Recognise passive notices','Look for what happens even when the actor is missing. Compare perutaan in the present with peruttiin in the past.','Vuoro perutaan. / Vuoro peruttiin.','The service will be cancelled. / The service was cancelled.','Rahat palautetaan viikon kuluessa.','The money will be refunded within a week. Retell the notice from your perspective.'],
 ['A proposal or a decision?','Harkita signals consideration. Päättää reports a decision. A conditional form such as voisi suggests a possible solution.','Kaupunki harkitsee muutosta. / Kaupunki päätti muuttaa sääntöjä.','The city is considering a change. / The city decided to change the rules.','Tilaa voisi käyttää toisin.','The space could be used differently. Propose a use and explain who benefits.'],
 ['Adjust to your reader','Keep the facts fixed and change the greeting, request and closing for the audience. A friendly spoken form is useful with a friend. Use neutral written Finnish for a formal request.','Moi, voiks sä auttaa? / Hei, voisitteko auttaa minua?','Hi, can you help? / Hello, could you help me?','Kiitos avustanne. Ystävällisin terveisin, Aino','Thank you for your assistance. Kind regards, Aino. Send the same update to a friend.']
];
function explain(i){
 let [name,why,fi,en,second,tryIt]=patterns[i],v=DRILLS[i].casual;
 return `<section class="card"><span class="eyebrow">Mini lesson · ${no(i)}</span><h2>${name}</h2><p>${why}</p><p class="fi" lang="fi">${fi}</p>${voiceButton(fi.replaceAll('/','. '))}<p>${en}</p><p class="message" lang="fi">${second}</p><p>${tryIt}</p>
 ${more('How it sounds in conversation',`<p lang="fi" class="fi">${v[0]}</p>${voiceButton(v[0])}<p lang="fi">${v[1]}</p><p>${v[2]}</p>`)}${b('Try the grammar','launch(0)','soft')}</section>`
}
function repeatDue(){
 let grouped=new Map();
 for(let e of s.events){if(!drillModes.slice(0,10).includes(e.kind))continue;
 let a=grouped.get(e.code)||{miss:false,stage:0};
 if(!e.ok){a.miss=true;a.stage=0;a.next=e.day+1}
 else if(a.miss&&e.day>=a.next&&!e.assisted){a.stage++;a.next=e.day+([1,3,7,14][a.stage]||30)}
 grouped.set(e.code,{...a,e})}
 return [...grouped.values()].filter(a=>a.miss&&a.e.ok&&a.stage<4&&a.next<=today()).map(({e})=>items(e.unit,drillModes.indexOf(e.kind)).find(q=>q.code===e.code)).filter(Boolean)
}


function passPhone(){partnerStage=2;render();let sel=document.querySelector('main select');sel.value='0';sel.onchange();let area=document.querySelector('main textarea');area.value='';area.oninput();window.scrollTo(0,0)}

'use strict';
// A lesson round can be resumed by starting it again. Only completed attempts enter the history.
// IDs are the stored unit IDs. EXCHANGES is authored in the order printed in the learner guide.
const exchangeOrder=[16,17,18,19,20,21,22,23,0,1,2,3,24,25,26,27,28,29,30,31,4,5,6,7,8,9,32,33,34,35,36,37,38,39,10,11,12,13,14,15];
const exchangeFor=i=>EXCHANGES[exchangeOrder.indexOf(i)];
const naturalLink='https://www.kielibuusti.fi/en/learn-finnish/self-study/puhutsa-suomee';
const fixes=[
 ['If someone switches to English','Harjoittelen suomea. Voidaanko jatkaa suomeksi?','I’m practising Finnish. Can we continue in Finnish?'],
 ['If you miss the end','Voisitko toistaa vain viimeisen kohdan?','Could you repeat just the last part?'],
 ['If the words run together','Voisitko sanoa sen vähän hitaammin?','Could you say that a little more slowly?'],
 ['If one word is unfamiliar','Mitä se tarkoittaa? Voitko sanoa sen toisin?','What does that mean? Can you put it another way?'],
 ['If you need to check a detail','Ymmärsinkö oikein, että nähdään puoli kuudelta?','Did I understand correctly that we meet at 5.30?'],
 ['If you need time','Hetkinen, mietin miten sanoisin sen.','One moment, I’m thinking how to put it.']
];
function repairKit(){
 return more('Keep the conversation going',`<p>Choose one phrase to try next time you’re chatting. If someone’s in a hurry, it’s fine to switch to English.</p>${fixes.map(([title,fi,en])=>`<div class="listrow"><small>${title}</small><p lang="fi"><b>${fi}</b></p>${en}${voiceButton(fi)}</div>`).join('')}`)
}
let exchange=null;
function laterReplies(){
 const state=new Map();
 for(const event of s.events){
  if(!['Listen & reply','New situation'].includes(event.kind)||!exchangeFor(event.unit))continue;
  const prev=state.get(event.unit);
  if(event.kind==='Listen & reply'){
   if(!prev)state.set(event.unit,{unit:event.unit,day:event.day+1});
  }else if(prev&&prev.day<=event.day&&!prev.done){
   prev.done=event.ok&&!event.assisted;prev.day=event.day+1
  }
 }
 return [...state.values()].filter(x=>!x.done).sort((a,b)=>a.day-b.day)
}
function replyDue(){return laterReplies().filter(x=>x.day<=today())}
function replyCard(){
 const dueNow=replyDue();
 if(!dueNow.length)return '';
 let i=dueNow[0].unit;
 return `<section class="card mint"><span class="eyebrow">From memory · 2 min</span><h3>${units[i].fi}</h3><p>Can you answer a slightly different question without looking back?</p>${b('Try a new reply','startExchange('+i+',true)')}</section>`
}
function talkTools(){
 return `${replyCard()}<section class="card mint talkblock"><span class="eyebrow">Spoken Finnish · Unit ${no(s.unit)}</span><h2>Listen and reply</h2><p>Listen to a short message. Answer out loud, then check what you heard. Allow about 10 minutes.</p><div class="row">${b('Start listening','startExchange()')} ${b('Sound length · 3 min','startSounds()','line')} ${b('Object endings · 3 min','startObjects()','line')}</div></section>${repairKit()}`
}
function startExchange(i=s.unit,later=false){
 if(later&&!replyDue().some(t=>t.unit===i))return;
 const back=page===0?[0,task]:page===3?[3,-1]:[5,-1];
 exchange={i,later,step:later?3:0,back,heard:null,way:'',grade:-1,opened:false};
 go(10)
}
function redrawTalk(){render();scrollTo(0,0)}
function exitExchange(){go(...exchange.back)}
function stepTalk(step){exchange.step=step;redrawTalk()}
function playLine(rate){
 const x=exchange;
 say(exchangeFor(x.i)[1],rate,()=>{if(exchange===x&&!x.way)x.way='device'})
}
function readerLine(){
 stopVoice();exchange.opened=true;redrawTalk()
}
function closeReader(){
 exchange.way='partner';exchange.opened=false;redrawTalk()
}
function listenNext(){
 if(!exchange.way)return toast('Listen to the whole line first, ask a partner, or use text support.');
 stepTalk(exchange.step+1)
}
function heardRating(n){
 exchange.heard=n;
 stepTalk(3)
}
function spokenSource(x,spoken,second){
 if(x.opened)return `<section class="card gold"><span class="eyebrow">Vain kumppanille</span><p>Lue viesti luontevasti ääneen. Älä käännä sitä. Sulje teksti ennen kuin palautat puhelimen.</p><p class="fi" lang="fi">${spoken}</p>${b('Piilota teksti · Hide','closeReader()')}</section>`;
 return `<div class="row">${b(second?'Listen again':'Play Finnish','playLine(1)')}${second?b('Slower','playLine(.8)','line'):''}${b('Partner reads','readerLine()','line')}</div><small>With a partner? Hand them the phone first. They can tap “Partner reads” to see the line.</small>
 ${x.way==='partner'?'<p class="kicker">Your partner can read it again if you like.</p>':''}
 ${!second?`<div style="margin-top:10px">${b('No audio? Show the text','exchange.way=\'text\';stepTalk(2)','plain mini')}</div>`:''}`
}
function talkPage(){
 const x=exchange,[setup,spoken,standard,keyLine,response,transfer,model]=exchangeFor(x.i);
 let title=x.later?'Try it a different way':'Listen and reply',back=b('Back','exitExchange()','plain crumb');
 const top=`<div class="quizbox">${back}${head('Unit '+no(x.i)+' · '+units[x.i].fi,title)}`;
 if(x.opened)return top+spokenSource(x,spoken,false)+'</div>';
 const start=`<section class="card"><span class="eyebrow">${x.later?'Recall · 2 minutes':'Practice · 10 minutes'}</span>`;
 let content='';
 if(x.step<2){
  const second=x.step===1;
  content=`<h2>${second?'What did you miss?':'Listen once'}</h2><p>${setup}</p><p>${second?'Replay the message if you need to. Then answer in Finnish. Stuck? Ask them to repeat the part you missed.':'What word do you expect to hear? Tap Play Finnish. Then say what you understood, in English if you like.'}</p>${spokenSource(x,spoken,second)}<hr>${b(second?'Show the Finnish':'Next','listenNext()')}${second?'<p class="muted">Already understood it? You can skip the replay.</p>':''}`
 }else if(x.step===2){
  content=`<h2>What did you catch?</h2><span class="kicker">Everyday Finnish</span><div class="message" lang="fi">${spoken}</div><span class="kicker">Standard Finnish</span><p lang="fi">${standard}</p><p>${keyLine}</p>${voiceButton(spoken)}<p>Which words sound different? Ask your partner how they’d say it.</p><hr>${x.way==='text'?'<p>This time you read the message, so it won’t count as listening practice.</p>'+b('Practise the reply','heardRating(-1)'):`<p>How much did you understand before you saw the words?</p><div class="row">${['Needed help','Main point','Main point and details'].map((l,i)=>b(l,'heardRating('+i+')',i===2?'':'line')).join('')}</div>`}`
 }else if(x.step===3){
  content=`<h2>${x.later?'A new situation':'Reply without the text'}</h2><p>${x.later?transfer:setup}</p>${x.later?'':b('Hear the line again','playLine(1)','soft')}<p>Answer out loud. Use the timer or record yourself if you like.</p>${clock(levelOf(x.i)==='A1'?20:levelOf(x.i)==='A2'?35:45)}${recorder('reply-'+x.i+(x.later?'-later':''))}
  <p>Ask your partner for a hint. Try again before they give you the answer.</p>
  ${b('Show an example','stepTalk(4)')}`
 }else if(x.step===4){
  const answer=x.later?model:response;
  content=`<h2>One way to say it</h2><p lang="fi" class="fi">${answer}</p>${voiceButton(answer)}
  <p>Your words can be different. Did your partner understand you without having to guess?</p>
  <div class="row">${b('Needed help','saveReply(false)','line')}${b('I managed it','saveReply(true)')}</div>`
 }else{
  const next=laterReplies().find(q=>q.unit===x.i);
  content=`<h2>${x.grade?'Hyvä!':'Keep one useful phrase'}</h2><p>${next?next.day>today()?'Tomorrow, open Today and try the next question before you review.':'Open Today for another question.':'Try the same conversation with someone else this week.'}</p>
  <p>${x.heard===0?'Play the tricky part again. Ask your partner to say it another way.':x.grade?'Use one expression in a real conversation this week.':'Say the model once, put the screen away and try it with your own details.'}</p>
  ${b('Continue studying','exitExchange()')}<hr><p><b>Hear another voice</b></p><p>Try ${link(unitLinks.get(x.i)[0][2],unitLinks.get(x.i)[0][1])} or ${link(naturalLink,'Puhutsä suomee? · A2–B1')}. Listen once with the subtitles off. Turn them on to check what you heard.</p>`
 }
 return top+start+content+'</section></div>'
}
function saveReply(ok){
 const x=exchange;if(x.step!==4)return;x.grade=ok;
 record(x.later?'New situation':'Listen & reply','reply-'+x.i,ok,{unit:x.i,heard:x.heard,source:x.way,assisted:x.way==='text'||!ok});
 stepTalk(5)
}
function talkProgress(){
 const all=s.events.filter(v=>v.kind==='Listen & reply'),sounds=s.events.filter(v=>v.kind==='Sound length'),later=s.events.filter(v=>v.kind==='New situation');
 const audio=earliest(all).filter(v=>['device','partner'].includes(v.source)&&v.heard>=0);
 const solved=earliest(later.filter(v=>v.ok&&!v.assisted));
 return `${replyCard()}<section class="card"><h2>Everyday Finnish</h2><p>${new Set(all.map(v=>v.unit)).size} / 40 exchanges tried · ${solved.length} follow-ups handled independently</p>${audio.length?`<p>You reported catching the main point in ${audio.filter(v=>v.heard>=1).length} of ${audio.length} first audio rounds. ${audio.filter(v=>v.source==='partner').length} used a live reader.</p>`:''}
 ${sounds.length?`<p>Sound length · ${byResult(sounds.slice(-20))} / ${sounds.slice(-20).length} words right on your latest tries.</p>`:''}
 <p class="muted">You rate your own replies. The word game checks what you hear. Neither affects your mock exam results.</p>${b('Listen and reply','startExchange()','soft')}</section>`
}

// Controlled contrasts. Keep the two forms in the same grammatical context.
const objectExamples=[
 ['the new film','Katsoin','En katsonut','uuden elokuvan','uutta elokuvaa'],
 ['the long message','Luin','En lukenut','pitkän viestin','pitkää viestiä'],
 ['the large apple','Söin','En syönyt','ison omenan','isoa omenaa'],
 ['the old bicycle','Korjasin','En korjannut','vanhan pyörän','vanhaa pyörää'],
 ['the short email','Kirjoitin','En kirjoittanut','lyhyen sähköpostin','lyhyttä sähköpostia'],
 ['the dirty window','Pesin','En pessyt','likaisen ikkunan','likaista ikkunaa'],
 ['the small kitchen','Siivosin','En siivonnut','pienen keittiön','pientä keittiötä'],
 ['the interesting book','Luin','En lukenut','kiinnostavan kirjan','kiinnostavaa kirjaa']
];
function objectItems(i){
 let [name,verb,neg,total,part]=objectExamples[i];
 return ['You finished it','You were halfway through when I called','You did not do it'].map((cue,k)=>{
  const tail=k===1?', kun soitit.':'.',start=k===2?neg:verb;
  const why=['You finished it, so both words end in -n here.','You were still doing it when the phone rang. Use the partitive here.','After “En katsonut” or another negative verb, the object takes the partitive.'][k];
  return {i:s.unit,kind:'Object endings',code:'obj-'+i+'-'+k,prompt:cue+' · '+name+' → '+start+' ___'+tail,correct:[k?part:total],why:start+' '+(k?part:total)+tail+' '+why+' Check the ending on both words.'}
 })
}
function startObjects(){
 let used=new Set(s.events.filter(e=>e.kind==='Object endings').map(e=>e.code));
 let first=objectExamples.findIndex((_,i)=>objectItems(i).some(q=>!used.has(q.code)));
 if(first<0)first=Math.floor(Math.random()*objectExamples.length);
 startRound([...mix(objectItems(first)),...mix(objectItems((first+1)%objectExamples.length))],'Object endings')
}
const soundPairs=[
 ['tuli','fire','tuuli','wind'],['muta','mud','muuta','something else'],
 ['sata','a hundred','sataa','it rains'],['sika','pig','siika','whitefish'],
 ['tili','account','tiili','brick'],['kuka','who','kukka','flower'],
 ['mato','worm','matto','rug'],['palo','fire','pallo','ball'],
 ['kisa','competition','kissa','cat'],['tuli','fire','tulli','customs'],
 ['laki','law','lakki','cap'],['kylä','village','kyllä','yes']
];
let sound;
function startSounds(){
 // Always include both vowel and consonant length.
 const order=mix([...mix([0,1,2,3,4]).slice(0,3),...mix([5,6,7,8,9,10,11]).slice(0,3)]);
 sound={order,answers:order.map(()=>Math.random()<.5?0:1),pos:0,correct:0,pick:null,reader:false,source:''};
 go(11)
}
function readSound(){
 let st=sound,at=st.pos,word=soundPairs[st.order[at]][st.answers[at]*2];
 if(say(word,1,()=>{if(st===sound&&st.pos===at&&!st.source)st.source='device'},()=>{},at))toast('Listen, then choose the word.');
}
function soundReader(show){
 sound.reader=show;if(!show)sound.source='partner';redrawTalk()
}
function answerSound(j){
 const x=sound;if(x.pick!==null||x.reader||x.pos>=x.order.length)return;
 if(!x.source)return toast('Listen to the whole word first or use a partner.');
 x.pick=j;const ok=j===x.answers[x.pos];
 if(ok)x.correct++;
 record('Sound length','length-'+x.order[x.pos]+'-'+x.answers[x.pos],ok,{source:x.source});
 redrawTalk()
}
function nextSound(){
 if(sound.pick===null)return;
 sound.pos++;sound.pick=null;sound.source='';redrawTalk()
}
function soundPage(){
 const x=sound,at=x.pos,end=at===x.order.length;
 const top=`<div class="quizbox">${b('Back to practice','go(5)','plain crumb')}${head('Pronunciation · 3 minutes','Short or long?')}<section class="card">`;
 if(end)return top+`<h2>${x.correct} / ${at} heard correctly</h2><p>Now swap roles. Pick a word below and say it without showing the screen. Ask your partner which word they heard.</p>
 ${x.order.map(i=>`<p lang="fi"><b>${soundPairs[i][0]} · ${soundPairs[i][2]}</b></p>`).join('')}${recorder('length-try')}<p>The phone’s voice can sound odd. Ask your partner if you’re unsure.</p>${b('Another six','startSounds()','soft')} ${b('Done','go(5)')}</section></div>`;
 const pair=soundPairs[x.order[at]],correct=pair[2*x.answers[at]],done=x.pick!==null;
 if(x.reader)return top+`<p lang="fi">Lue vain tämä sana kerran luonnollisella nopeudella. Piilota se ennen kuin palautat puhelimen.</p><h2 lang="fi">${correct}</h2>${b('Piilota sana · Hide','soundReader(false)')}</section></div>`;
 return top+`<div class="row apart"><b>Word ${at+1} of 6</b><small>${x.correct} correct</small></div>${meter(at+(done?1:0),6)}
 ${done?`<h2>${x.pick===x.answers[at]?'Oikein!':'Listen again'}</h2><p>You heard <b lang="fi">${correct}</b>. Listen to both, then say each once. Keep the stress on the first syllable. Hold the doubled sound longer.</p>${[0,2].map(j=>`<p><b lang="fi">${pair[j]}</b> · ${pair[j+1]}</p>${voiceButton(pair[j])}`).join('')}${b(at===5?'Try saying them':'Next word','nextSound()')}`:
 `<h2>Which word did you hear?</h2><p>Tap Play word, or hand your partner the phone and ask them to tap Partner reads. Then choose the word you heard.</p>
 <div class="row">${b('Play word','readSound()')}${b('Partner reads','soundReader(true)','line')}</div>
 ${x.source==='partner'?'<p>Your partner can read it again if you like..</p>':''}<hr><div class="row">${[0,1].map(j=>b(pair[2*j]+' · '+pair[2*j+1],'answerSound('+j+')','line')).join('')}</div>
 <p class="muted">No Finnish voice or partner? Say both words aloud and compare them with ${link('https://www.kielibuusti.fi/en/learn-finnish/finnish-language-learning-materials-produced-by-kielibuusti/boost-your-finnish/consonants','Kielibuusti’s pronunciation videos')}.</p>`}
 </section></div>`
}

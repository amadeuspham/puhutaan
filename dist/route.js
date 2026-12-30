'use strict';
// Storage IDs are append-only. Only this list controls display order.

const blocks=[
 ['A1','First conversations',[16,17,18,19],'Introduce yourself, check a number and ask one question without reading.'],
 ['A1','Around town',[20,21,22,23],'Order something, follow directions and clarify a price, quantity or size.'],
 ['A1','Changing plans',[0,1,2,3],'Agree on a new time, describe yesterday and cope with a missed connection.'],
 ['A2','Home and work',[24,25,26,27],'Explain a problem, identify a deadline and ask for a specific next step.'],
 ['A2','Making arrangements',[28,29,30,31],'Invite a friend, change plans and tell someone what happened.'],
 ['A2','Solving problems',[4,5,6,7,8,9],'Make a complaint and compare two solutions. Explain a rule to a visitor.'],
 ['B1','Ideas and experience',[32,33,34,35],'Give an example to support your view. What would you say to someone who disagrees?'],
 ['B1','Community decisions',[36,37,38,39],'Suggest a change, explain a downside and agree on a fair solution.'],
 ['B1','Under time pressure',[10,11,12,13,14,15],'Read a notice. Explain how it affects you in a timed call, then write back with a solution.']
];
const route=blocks.flatMap(x=>x[2]),levelOf=id=>blocks.find(x=>x[2].includes(id))[0];
units.push(...EXPANSION);
for(const [j,m] of EXPANSION.entries()){
 spoken.push(m.spoken);spare.push(m.surprise);
 const d=WORKBOOK[j];WORDS.push(d.words);DRILLS.push(d);
 patterns.push([d.heading,m.tip,m.cards[0][1],m.cards[0][0],m.cards[1][1],m.cards[1][0]+' · Replace one detail and say it again from memory.'])
}
MOCKS.push(...EXTRA_DE,...EXTRA_FG);
examNames.push('D · Yhteistyö','E · Valintoja','F · Asiointi','G · Näkökulmia');
const blockRange=ids=>no(ids[0])+'–'+no(ids.at(-1));
function roadmap(){
 return more('Your path from A1 to B1',blocks.map(([level,title,ids,goal])=>`<div class="listrow"><h3>${level} · ${title}</h3><p>Units ${blockRange(ids)} · ${goal}</p>${b('Start block','choose('+ids[0]+')','soft mini')}</div>`).join('')+b('Exam practice','go(6)','soft'))
}
let track='';
function course(){
 const active=track||levelOf(s.unit);
 return head('Your course · 5–7 hours a week','Finnish for daily life','Pick a situation you’d like to handle in Finnish. Each unit takes about a week at 5–7 hours.')+b('Browse free resources','go(13)','soft mini')+
 `<div class="row" style="margin-bottom:18px">${['A1','A2','B1','All'].map(l=>b(l==='All'?'All units':l+' · '+route.filter(i=>levelOf(i)===l).length,"track='"+l+"';render()",l===active?'':'line')).join('')}</div>
 ${placementCard(true)||'<section class="card mint"><h3>Where should I start?</h3>Use the level check in Today or choose any unit below.</section>'}
 ${blocks.filter(([l])=>l===active||active==='All').map(([l,title,ids,goal])=>`<section class="card"><span class="eyebrow">${l} · Units ${blockRange(ids)}</span><h2>${title}</h2><p>${goal}</p><div class="tabs">${ids.map(i=>{let m=units[i];return `<button class="unit ${s.unit===i?'active':''}" onclick="choose(${i})"><span class="eyebrow">${no(i)} · ${m.fi}</span><b>${m.title}</b><small>${m.speak}</small><small>${sessions.slice(0,6).filter((_,a)=>s.done[i+'-'+a]).length} / 6 core sessions</small></button>`}).join('')}</div></section>`).join('')}
 <section class="card"><h2>From practice to exam day</h2><p>Once you can handle new B1 tasks, use one unopened mock instead of regular sessions that week. Spend the remaining time on feedback and one new version of your weakest task. Keep three papers for final checks on different days, with an independent reviewer.</p>${b('See exam practice','go(6)','soft')}</section>`
}

function firstVisit(){
 return `<section class="card starter"><div class="row apart"><h2>Start here</h2>${b('Tips & shortcuts','openGuide()','soft mini')}</div><div class="steps">
 <div><span class="eyebrow">01 · Today</span><h3>Try the level check</h3>Start with eight questions. Then read, listen, speak and write a little Finnish. It’s fine to guess.</div>
 <div><span class="eyebrow">02 · This week</span><h3>Pick a session</h3>Tap a title below. The first five sessions take 45 minutes each. You can split them up.</div>
 <div>${localPlan.partner==='solo'?'<span class="eyebrow">03 · On your own</span><h3>Listen and reply</h3>In Practice, choose Start listening. Say your reply before you read the script. Try again with one detail changed.':'<span class="eyebrow">03 · With your partner</span><h3>Talk for ten minutes</h3>Go to Practice and tap Partner mode. Say your first line, then pass the phone to your partner.'}</div></div></section>`
}
function tipsContent(){
 return `<div class="row apart tipsTitle"><span class="eyebrow">Puhutaan · Quick guide</span>${b('Close','document.getElementById(\'tips\').close()','line mini')}</div>
 <h2 id="tipsName">How to use Puhutaan</h2>
 ${page===6&&currentPaper()?.end&&examView==='paper'?'<p class="callout">Your exam timer is still running.</p>':''}
 <p>Already did the level check? Open <b>Progress</b> to see your suggested unit. Use <b>Check my level</b> for a closer look. You can pick any unit in <b>Learn</b>.</p><p>Start in <b>Today</b>. Give your first answer aloud before reading any examples. A rough sentence is enough.</p>
 <div class="message"><b>Two-minute warm-up</b><p lang="fi">Nähdäänkö huomenna kuudelta?</p>
 You’re working at six. Tell your friend why you can’t make it and suggest another time and place. What if that doesn’t work either?
 ${more('See one way to say it','<p lang="fi">Olen kuudelta vielä töissä. Tavataanko seitsemältä kirjastolla? Sopiiko se sinulle?</p>Try again with a different time and reason.')}</div>
 ${more('What do I do first?', '<p>Set aside about 25 minutes. Choose <b>Today → Start level check → Start quiz</b>. At the end, choose <b>Finish all four skills</b>. Do the four short tasks and select <b>Starter tasks</b> under Material. Rate yourself, then choose <b>Save ratings</b>.</p><p>If you already started a unit, find the same check in <b>Exams → Placement</b>. The app suggests two skills to spend extra time on. Keep practising the others too.</p>')}
 ${more('How do I fit this into my week?', '<p>At 5 hours, use five 45-minute sessions and a 75-minute check. Spend your first five minutes on <b>Review</b> and include partner time inside the session. Pick 6 or 7 hours in Today for extra work.</p><p>Only ten minutes today? Review five cards, listen to one short passage and send your partner a spoken reply. Resume the session later.</p>')}
 ${more('How do I catch fast spoken Finnish?', '<p>Use <b>Practice → Start listening</b>. Listen once. What did they ask you? Answer out loud before you read the Finnish. Compare the everyday form with the standard one. Say it again with the screen hidden. Tomorrow, look in Today for a new situation. Use this within your session.</p><p>Try <b>Sound length</b>. Can you hear the difference between tuli and tuuli? Take turns with your partner. Have them repeat the word they actually heard. For real speech, spend part of a listening session on a new speaker each week.</p>')}
 ${more('How do I fix a recurring grammar mistake?', '<p>Choose <b>Practice → Object endings</b>. Think of a film. Did you finish the film, were you watching it at the time, or did you skip it? Try each without notes. Then tell your partner the same story about a book.</p>')}
 ${more('What if a unit feels too easy?', '<p>Open <b>Learn</b> and choose a level and situation. Try the task without notes. If it feels familiar, jump to <b>Try a new situation</b> in Today. Ask your partner for an unexpected change. Move on if you can still make yourself understood.</p><p>Too hard? Repeat one useful sentence slowly, change a word and try it at normal speed. Use the same structure tomorrow.</p>')}
 ${more('How should we use Partner mode?', '<p>In <b>Practice → Partner mode</b>, say the first line before handing over the phone. Ask your partner to stick to Finnish for ten minutes, change one detail and give you a hint about one thing to fix. Try again before they tell you how they’d say it.</p><p>Ask <i>Voitko sanoa sen uudestaan?</i> to hear it again. Save the correction as a card. Practise it in another situation the next day.</p>')}
 ${more('How do I remember what I learn?', '<p>In <b>Review</b>, try the Finnish before revealing it. Tap Again if you forgot, Hard if you needed a hint, Good if you remembered, or Easy if the answer came straight away. In <b>Practice</b>, revisit mistakes before starting a new round.</p><p>In <b>Progress</b>, compare your first attempts on similar tasks. The app sometimes marks a correct answer wrong if you use different words. Check it with your partner.</p>')}
 ${more('How do I use Resources?', '<p>Choose your unit. Open a free activity, then return to <b>Save my result</b>. The quick check saves itself. Find your results in <b>Progress</b>.</p>')}
 ${more('When should I open an exam?', '<p>Use quick checks freely. Save full papers until you can manage unfamiliar B1 tasks. Reserve three unopened sets for different days and ask someone less familiar with your Finnish to review you. Allow 175 minutes plus breaks per paper.</p><p>Only open a set when ready. Timers keep running outside the app. A retry is for practice. The scores are unofficial.</p>')}
 ${more('Where are audio, backups and sign-in?', '<p><b>Data</b> has audio checks, setup instructions and progress export. If playback fails, ask your partner to read the hidden script. If recording is unavailable, use Voice Memos or speak live.</p><p>Export progress after each week and before changing devices. Import it on the next device before you study. Save recordings separately. No account is needed. Set your preferences in Data on each device.</p>')}
 <p class="muted">Close this guide to continue where you left off. Open Tips anytime from the header.</p>`
}
function openGuide(){
 const d=$('tips');d.innerHTML=tipsContent();d.showModal();d.scrollTop=0
}

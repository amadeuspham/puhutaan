'use strict';
// Each row begins with a stable unit ID, independent of display order.
// [source,title,url,task], [title,url,task], [original Finnish cue,meaning,distractor].
const unitLinks=new Map([
 [16, [["Suomi Taskussa", "The alphabet", "https://suomitaskussa.eu/aakkoset/", "Listen for the letters in your first name. Spell it back slowly."], ["Classroom words", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/classroom-vocabulary-luokkasanasto-opiskelusanasto", "Pick two words you’d use when meeting a new classmate."], ["Miten se kirjoitetaan?", "How do you spell it?", "How do you say it?"]]],
 [17, [["Suomi Taskussa", "Numbers", "https://suomitaskussa.eu/numerot/", "Pause after three digits. Repeat them in order, then give a made-up number."], ["Phone calls", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/talking-on-the-phone-finnish-phrases-puhelimessa", "Find a way to introduce yourself on the phone."], ["Laitatko mulle viestin?", "Could you text me?", "Could you call back?"]]],
 [18, [["Suomi Taskussa", "Family", "https://suomitaskussa.eu/perhe/", "Listen for two relatives. Say who lives with you."], ["Family members", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/family-members-perhe-ja-sukulaiset", "Choose two people and describe how they’re related."], ["Meillä ei ole koiraa.", "We don’t have a dog.", "Our dog is missing."]]],
 [19, [["Suomi Taskussa", "Weekdays", "https://suomitaskussa.eu/viikonpaivat/", "Repeat the days. Tell a friend when you usually work."], ["Daily routines", "https://uusikielemme.fi/finnish-vocabulary/conversation-questions/daily-routine-questions-finnish-conversation-prompts", "Pick a question about your day and answer it aloud."], ["Olen vapaa vasta perjantaina.", "I’m not free until Friday.", "I’m free until Friday."]]],
 [20, [["Suomi Taskussa", "At the café", "https://suomitaskussa.eu/kahvila/", "Listen for how the customer orders. Pause and order your own drink and snack."], ["Drinks", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/beverages-drinks-juomat-finnish-vocabulary", "Choose two drinks. Ask for one and give the other as a backup."], ["Tuleeko mukaan?", "Is that to go?", "Will you pay by card?"]]],
 [21, [["Suomi Taskussa", "Asking the way", "https://suomitaskussa.eu/suunnat/", "Listen for a direction in the shop. Use it to guide a friend to the library."], ["Giving directions", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/asking-for-directions-in-finnish-tien-neuvominen", "Find a phrase for turning left and one for going straight."], ["Käänny vasta sillan jälkeen.", "Turn after the bridge.", "Turn just before the bridge."]]],
 [22, [["Suomi Taskussa", "Vegetables", "https://suomitaskussa.eu/vihannekset-2/", "Name two vegetables as you hear them. Order one by weight."], ["Vegetables", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/vegetables-vihannekset-tai-kasvikset", "Find two things you need. Add a quantity to each."], ["Puoli kiloa riittää.", "Half a kilo is enough.", "I need half a kilo more."]]],
 [23, [["Suomi Taskussa", "Slippery streets", "https://suomitaskussa.eu/liukkaus/", "Listen for a winter hazard. Tell a friend what shoes to wear."], ["Weather questions", "https://uusikielemme.fi/finnish-vocabulary/conversation-questions/weather-saa-conversation-questions-keskustelukysymyksia", "Answer one question about today’s weather and give a reason for your choice of clothes."], ["Illalla voi sataa räntää.", "It might sleet this evening.", "It will be sunny tonight."]]],
 [0, [["Suomi Taskussa", "Telling the time", "https://suomitaskussa.eu/kello/", "Repeat a time, then suggest meeting an hour later."], ["Clock times", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/telling-the-time-in-finnish-mita-kello-on", "Find a half-hour example. Use it to change a plan."], ["Nähdäänkö puoli kuudelta?", "Meet at 5.30?", "Meet at 6.30?"]]],
 [1, [["Työelämän suomea", "Weekend chat at work", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-4-tervetuloa-t%C3%B6ihin/4b-tutustun-ty%C3%B6kavereihin", "Watch the weekend conversation in 4B. Tell a colleague one thing you did."], ["Have you ever…?", "https://uusikielemme.fi/finnish-vocabulary/conversation-questions/conversation-prompts-oletko-koskaan-uinut", "Pick a question. Tell a short story about the last time you did it."], ["Olin jo lähtenyt, kun soitit.", "I’d already left when you called.", "I left because you called."]]],
 [2, [["Suomi Taskussa", "At the checkout", "https://suomitaskussa.eu/kassa/", "Listen for a question from the cashier. Practise a short reply."], ["In a shop", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/at-the-store-kaupassa", "Find a way to ask for help. Change the product to coffee."], ["Tarjous koskee vain tätä kokoa.", "Only this size is on sale.", "Every size is on sale."]]],
 [3, [["Suomi Taskussa", "Bus timetables", "https://suomitaskussa.eu/aikataulut/", "Listen for a time. Tell a friend which bus you could catch instead."], ["Bus travel", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/finnish-bus-traffic-phrases-bussipysakilla", "Find how to check the destination. Ask about the next bus."], ["Joudun vaihtamaan bussia.", "I have to change buses.", "My bus has been cancelled."]]],
 [24, [["Suomi Taskussa", "A sick note", "https://suomitaskussa.eu/sairaslomatodistus/", "Listen for a word you’d use when asking for a doctor’s note. Practise calling your supervisor."], ["Being ill", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/sick-sairas-illnesses-sairaudet", "Choose one symptom. Write a brief absence message without extra medical details."], ["En pääse tänään töihin.", "I can’t come to work today.", "I’m leaving work early today."]]],
 [25, [["Suomi Taskussa", "A flat viewing", "https://suomitaskussa.eu/nayton-sopiminen/", "Listen for how a viewing is arranged. Ask for an evening appointment."], ["Rental ads", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/asuntoilmoitus-housing-advertisements-finnish-vocabulary", "Decode two abbreviations. Ask what’s included in the rent."], ["Vesi maksetaan erikseen.", "Water costs extra.", "Water is included."]]],
 [26, [["Suomi Taskussa", "Electricity contracts", "https://suomitaskussa.eu/sahkosopimus/", "Pick out a word about electricity. Use it to ask about a bill."], ["Money", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/word-related-to-money-raha", "Find two words for a payment. Ask when the bill is due."], ["Voiko eräpäivää siirtää?", "Can the due date change?", "Can I split the bill?"]]],
 [27, [["Suomi Taskussa", "House keys", "https://suomitaskussa.eu/kotiavaimet/", "Listen for the word for a key. Tell lost property where yours went missing."], ["Describing colours", "https://uusikielemme.fi/finnish-vocabulary/conversation-questions/colors-conversation-questions", "Choose two colours. Describe a lost bag so someone can spot it."], ["Repussa on punainen vetoketju.", "The backpack has a red zip.", "The backpack has a red strap."]]],
 [28, [["Suomi Taskussa", "Going hiking", "https://suomitaskussa.eu/retkeily/", "Listen for an activity outdoors. Invite a friend and suggest what to pack."], ["By the water", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/finnish-beach-vocabulary-rannalla-sanasto", "Find words for a lakeside picnic. Tell your group where to meet."], ["Siirretään retki sunnuntaille.", "Let’s move the trip to Sunday.", "Let’s cancel Sunday’s trip."]]],
 [29, [["Suomi Taskussa", "Joining a course", "https://suomitaskussa.eu/kurssit/", "Listen for a course detail. Ask the organiser a question about the class."], ["Talking about studies", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/talking-about-your-education-in-finnish-koulutus", "Find a way to describe what you’ve studied. Add what you want to learn next."], ["Pääsenkö varasijalle?", "Can I join the waiting list?", "Can I get a refund?"]]],
 [30, [["Suomi Taskussa", "Setting the table", "https://suomitaskussa.eu/astiat/", "Name two things you hear. Ask your host what you can bring to dinner."], ["Celebrations", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/events-celebrations-always-plural-finnish-words-plurale-tantum", "Choose one event. Write a two-line invitation and a reply."], ["Saanko tuoda puolisoni?", "Can I bring my partner?", "Can my partner pick me up?"]]],
 [31, [["Suomi Taskussa", "On the bus", "https://suomitaskussa.eu/matkustaminen/", "Listen for one bus phrase. Use it in a story about getting on the wrong bus."], ["Getting around", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/means-of-transportation", "Choose two kinds of transport. Explain how you finally got home."], ["Jäin pois liian aikaisin.", "I got off too early.", "I boarded too late."]]],
 [4, [["Suomi Taskussa", "Building maintenance", "https://suomitaskussa.eu/huolto/", "Listen for how to report a problem. Say when a repair person can come."], ["Problems at home", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/household-problems-finnish-vocabulary", "Find a fault you could report. Add a time and a room."], ["Hana on vuotanut maanantaista asti.", "The tap has leaked since Monday.", "The tap was fixed on Monday."]]],
 [5, [["Suomi Taskussa", "Cancelling an appointment", "https://suomitaskussa.eu/ajan-peruminen/", "Listen for the cancellation request. Change it to a request for a new time."], ["At the dentist", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/hammaslaakarilla-at-the-dentists", "Find one phrase for a dental visit. Ask to reschedule it."], ["Saisinko ajan ensi viikolle?", "Could I have an appointment next week?", "Could you cancel next week’s appointment?"]]],
 [6, [["Suomi Taskussa", "Electronics", "https://suomitaskussa.eu/elektroniikka/", "Name two devices from the clip. Explain what you tried when one stopped working."], ["Returns and exchanges", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/palautusoikeus-finnish-money-back-guarantee", "Pick one word about returning an item. Ask to exchange your headphones."], ["Onko kuitti tallessa?", "Do you still have the receipt?", "Do you need a new receipt?"]]],
 [7, [["Suomi Taskussa", "Resolving a disagreement", "https://suomitaskussa.eu/ristiriidat/", "Listen for how someone explains a problem. Use the same opening with a colleague."], ["Computer problems", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/computer-problems-in-finnish-tietokoneessa-on-vika", "Find a way to say what stopped working. Write a two-line status update."], ["Selain toimii edelleen.", "The browser still works.", "The browser has stopped working."]]],
 [8, [["Suomi Taskussa", "At the gym", "https://suomitaskussa.eu/kuntosali/", "Listen for an activity you’d try. Ask a friend to join you."], ["Hobbies", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/list-of-hobbies-in-finnish-harrastukset", "Pick two hobbies. Compare how often you could do each."], ["Ensimmäinen kerta on maksuton.", "The first visit is free.", "The first month is free."]]],
 [9, [["Suomi Taskussa", "Sorting waste", "https://suomitaskussa.eu/lajittelu/", "Listen for two items. Tell a neighbour where one belongs."], ["Apartment buildings", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/asuminen-kerrostalossa-living-in-finland-finnish-vocabulary", "Find a word for a shared space. Write a polite reminder for neighbours."], ["Tänne ei saa jättää huonekaluja.", "No furniture may be left here.", "Only furniture may be left here."]]],
 [32, [["Suomi Taskussa", "How to study", "https://suomitaskussa.eu/oppiminen/", "Watch the study clip. Tell a friend one thing it actually shows and one claim it doesn’t support."], ["Spotting clickbait", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/156-reasons-to-learn-finnish", "Pick a headline trick. Rewrite a rumour as a neutral question."], ["Tiedote on viime keväältä.", "The notice is from last spring.", "The notice applies next spring."]]],
 [33, [["Työelämän suomea", "Meeting the team", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-4-tervetuloa-t%C3%B6ihin/4b-tutustun-ty%C3%B6kavereihin", "Watch the first video in 4B. Pick a phrase you could try with a new colleague."], ["Talking to colleagues", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/talking-to-coworkers-finnish-workplace-conversation-phrases", "Choose a work phrase. Suggest a time to practise Finnish as a team."], ["Harjoitellaan pareittain.", "Let’s practise in pairs.", "Let’s practise twice a week."]]],
 [34, [["Työelämän suomea", "Job interview", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-3-haen-ty%C3%B6t%C3%A4/3c-ty%C3%B6paikkahaastattelut", "In 3C, watch the interview with Liu. Listen to the start of an answer and try your own."], ["Work experience", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/talking-about-work-experience-in-finnish-tyokokemus", "Find a way to describe a former job. Add a problem you solved."], ["Kokemus katsotaan eduksi.", "Experience is a plus.", "Experience is mandatory."]]],
 [35, [["Suomi Taskussa", "At the food counter", "https://suomitaskussa.eu/valmisruoka/", "Listen for how food is ordered. Explain what you’d choose for lunch and why."], ["Cooking verbs", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/cooking-verbs-kokkaaminen-ruoanlaitto", "Choose three verbs to explain how you’d make a packed lunch."], ["Otan omat eväät mukaan.", "I’ll bring my own lunch.", "I’ll buy lunch for everyone."]]],
 [36, [["Suomi Taskussa", "Getting there on foot", "https://suomitaskussa.eu/jalankulku/", "Listen for a route detail. Explain how someone could reach a building without using stairs."], ["Places in town", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/places-in-the-city-finnish-vocabulary", "Pick a landmark and describe a step-free route from there to the entrance."], ["Esteetön sisäänkäynti on sisäpihalla.", "The accessible entrance is in the courtyard.", "The accessible entrance is on the street."]]],
 [37, [["Suomi Taskussa", "Saving electricity", "https://suomitaskussa.eu/energiansaastovinkit/", "Catch one energy-saving tip. Explain how it might affect a shared bill."], ["Banking", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/at-the-bank-pankissa-finnish-bank-vocabulary", "Find a payment term. Tell a flatmate how to send their share."], ["Jaetaanko kulut tasan?", "Shall we split the costs equally?", "Shall we pay the costs later?"]]],
 [38, [["Suomi Taskussa", "Asking questions", "https://suomitaskussa.eu/kysymyssanat/", "Pick two question words. Use them to check who’s covering a shift and when."], ["Dates", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/telling-the-date-monesko", "Pick a date. Write a message offering to swap shifts that day."], ["Vaihto pitää vielä vahvistaa.", "The swap still needs confirmation.", "The swap is already confirmed."]]],
 [39, [["Suomi Taskussa", "Bus travel with children", "https://suomitaskussa.eu/lapset-bussissa/", "Note a detail that matters to a family on the bus. Explain how a route change could affect them."], ["City traffic", "https://uusikielemme.fi/finnish-vocabulary/conversation-questions/city-traffic-finnish-conversation-prompts", "Choose one traffic question and give a reason for your answer."], ["Viimeinen sunnuntaivuoro jäisi pois.", "The last Sunday service would be dropped.", "A late Sunday service would be added."]]],
 [10, [["Puhutsä suomee?", "A visit to Oodi", "https://sites.google.com/view/puhekielikurssi/moduuli-4-ratikalla-reissussa/oots%C3%A4-k%C3%A4yny-oodissa", "Watch Ootsä käyny Oodissa? Listen for how someone asks about a visit. Ask about booking a room."], ["Library services", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/at-the-library-kirjastossa", "Find two library phrases. Ask to reserve a quiet room."], ["Varaus raukeaa vartin kuluttua.", "The booking expires in 15 minutes.", "The booking starts in 15 minutes."]]],
 [11, [["Suomi Taskussa", "Quiet hours", "https://suomitaskussa.eu/hiljaisuusaika/", "Listen for when noise is a problem. Ask a neighbour to pause drilling during a call."], ["Renovations", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/remontti-finnish-vocabulary-related-to-renovating", "Pick two noisy jobs. Write a note asking when the work will finish."], ["Voisitteko jatkaa vasta kolmelta?", "Could you wait until three to continue?", "Could you finish by three?"]]],
 [12, [["Työelämän suomea", "Talking with colleagues", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-4-tervetuloa-t%C3%B6ihin/4b-tutustun-ty%C3%B6kavereihin", "Watch the first video in 4B. Explain which part of starting a job would be harder remotely."], ["Giving opinions", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/expressing-your-opinion-mielipiteen-ilmaisu", "Choose a way to disagree politely. Respond to a plan for compulsory office days."], ["Etätyöstä sovitaan erikseen.", "Remote work is agreed separately.", "Remote work is compulsory."]]],
 [13, [["Puhutsä suomee?", "Public transport", "https://sites.google.com/view/puhekielikurssi/moduuli-4-ratikalla-reissussa/meneeks-t%C3%A4%C3%A4-t%C3%B6%C3%B6l%C3%B6%C3%B6n", "Play Meneeks tää Töölöön? Ask whether another route will get you there in time."], ["Travel phrases", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/travel-and-transportation-matkustaminen-ja-liikennemuodot", "Find two transport options. Ask what happens if your train is cancelled."], ["Lippu käy myös seuraavassa junassa.", "The ticket is valid on the next train too.", "You need a new ticket for the next train."]]],
 [14, [["Suomi Taskussa", "City living", "https://suomitaskussa.eu/kaupunkiasuminen/", "Listen for one feature of city life. Explain who would miss a local park most."], ["Defending a view", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-lists/expressing-your-opinion-mielipiteen-ilmaisu", "Choose a phrase for giving an opinion. Propose another place for parking."], ["Päätöstä ei ole vielä tehty.", "No decision has been made yet.", "The decision is final."]]],
 [15, [["Suomi Taskussa", "Course options", "https://suomitaskussa.eu/kurssit/", "Listen for one detail about studying. Explain what would change if the class moved online."], ["Education", "https://uusikielemme.fi/finnish-vocabulary/vocabulary-phrases/talking-about-your-education-in-finnish-koulutus", "Pick one phrase about your studies. Ask to move to an in-person group."], ["Lähiopetus jatkuu ensi kuussa.", "In-person teaching resumes next month.", "Online teaching ends today."]]]] );
const extraLinks=[["Työelämän suomea", "Work email · 7B", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-7-s%C3%A4hk%C3%B6postiviestint%C3%A4/7b-erilaisia-ty%C3%B6s%C3%A4hk%C3%B6posteja", "Find the email from Raisa. Reply with a time you can help.", 2],
 ["Työelämän suomea", "Voicemail · 5D", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-5-puhelinviestint%C3%A4/5d-vastaajaviestit", "Use the last scenario. Leave your reply aloud without uploading a recording.", 0],
 ["Työelämän suomea", "Job interview · 3C", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-3-haen-ty%C3%B6t%C3%A4/3c-ty%C3%B6paikkahaastattelut", "Watch the interview with Liu. Try your own opening answer.", 3],
 ["Työelämän suomea", "Opinions in meetings · 8B", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-8-palaverit-ja-neuvottelut/8b-mielipiteen-ilmaiseminen-ja-perusteleminen", "Pick a point of view. Defend it with an example from work.", 0],
 ["Työelämän suomea", "Email greetings · 7A", "https://sites.google.com/view/tyoelamansuomea/moduulit/moduuli-7-s%C3%A4hk%C3%B6postiviestint%C3%A4/7a-s%C3%A4hk%C3%B6postik%C3%A4yt%C3%A4nteit%C3%A4-ja-fraaseja", "Compare greetings in task 3. Choose one for your supervisor.", 1],
 ["Puhutsä suomee?", "Booking an appointment", "https://sites.google.com/view/puhekielikurssi/moduuli-5-sairaana/onks-vapaita-aikoja", "Play Puhelimessa 1. Repeat a question and suggest a different time.", 3],
 ["Puhutsä suomee?", "Finding the right tram", "https://sites.google.com/view/puhekielikurssi/moduuli-4-ratikalla-reissussa/meneeks-t%C3%A4%C3%A4-t%C3%B6%C3%B6l%C3%B6%C3%B6n", "Watch Meneeks tää Töölöön? Ask if the tram stops near your home.", 3],
 ["Puhutsä suomee?", "Introducing yourself", "https://sites.google.com/view/puhekielikurssi/moduuli-1-m%C3%A4-ja-s%C3%A4/hei-kerro-v%C3%A4h%C3%A4n-ittest%C3%A4s", "Watch the first clip. Give your own two-sentence introduction.", 0],
 ["Puhutsä suomee?", "Visiting Oodi", "https://sites.google.com/view/puhekielikurssi/moduuli-4-ratikalla-reissussa/oots%C3%A4-k%C3%A4yny-oodissa", "Watch the first video. Tell a friend about somewhere you’ve been.", 0],
 ["Kielibuusti", "Long and short sounds", "https://www.kielibuusti.fi/en/learn-finnish/finnish-language-learning-materials-produced-by-kielibuusti/boost-your-finnish/consonants", "Choose one pair. Repeat both words and ask your partner which they heard.", 0]];
const testLinks=["https://yki-uat.inspera.com/player/?assessmentRunId=562180811&context=exam#/section/7942915429684/question/565890983", "https://yki-uat.inspera.com/player/?assessmentRunId=556943021&context=exam", "https://yki-uat.inspera.com/player/?assessmentRunId=561868854&context=exam", "https://yki-uat.inspera.com/player/?assessmentRunId=562180026&context=exam"];
const testInfo=["https://ykitesti.solki.jyu.fi/en/node/22", "https://ykitesti.solki.jyu.fi/en/node/14", "https://ykitesti.solki.jyu.fi/en/node/21", "https://ykitesti.solki.jyu.fi/en/node/20"];

// No requests are made on load. The learner opens a plain link in another tab.
// Result IDs share the existing event log and its backup/merge semantics.
let browseUnit=null;
const resourceKinds=['Resource opened','Resource result','Resource check'];
const resourceEvent=e=>resourceKinds.includes(e.kind);
const resultLabels=['Try again','With help','On my own'];
const resourceCode=(i,t)=>'resource-'+i+'-'+t;
function resourceTask(i,t){
 const [video,words]=unitLinks.get(i),m=units[i];
 if(t===0||t===3)return [...video.slice(0,3),t===0?video[3]:'Listen once without reading. What did you catch? Play it again and check one word. '+video[3],t];
 if(t===1||t===2)return ['Uusi kielemme',words[0],words[1],t===1?words[2]:'Pick one useful phrase. Close the page and use it in your reply. '+m.write,t];
 if(t===4)return ['Yle · B1',topics[m.topic],topicURL(m.topic),'Try one reading and one listening question. If it’s too fast, start with the unit video.',3];
 if(t>=5&&t<=8)return ['Official YKI demo',skills[t-5],testLinks[t-5],'On a computer, try one Finnish task. Follow the timer on screen. The demo gives no grade.',t-5];
 return extraLinks[t-9]
}
const validResource=e=>validInt(e.resource,9+extraLinks.length)&&e.code===resourceCode(e.unit,e.resource);
function recentResource(i,t){
 return s.events.findLast(e=>e.unit===i&&e.resource===t&&validResource(e)&&['Resource result','Resource opened'].includes(e.kind))
}
function logOpen(i,t){
 record('Resource opened',resourceCode(i,t),false,{unit:i,resource:t});
 const el=$('resourceStatus-'+i+'-'+t);
 if(el)el.textContent='Opened · Come back here to save how it went.'
}
function logResult(i,t,grade,form){
 let score={};
 if(form){
  const n=Number(form.elements.right.value),total=Number(form.elements.total.value);
  if(!Number.isInteger(total)||total<1||total>1000||!validInt(n,total+1)||!form.elements.right.value){
   toast('Enter the number right and the total. Check that the first number isn’t higher.');return
  }
  score={right:n,total};grade=n/total>=.8?2:n/total>=.5?1:0
 }
 record('Resource result',resourceCode(i,t),grade===2,{unit:i,resource:t,grade,...score});
 render();toast('Saved in Progress')
}
function resultText(e){
 if(!e)return '';
 if(e.kind==='Resource opened')return 'Opened · Save how it went when you return.';
 if(e.kind==='Resource check')return e.ok?'Correct':'Review';
 return validInt(e.total,1001)&&e.total>0&&validInt(e.right,e.total+1)?e.right+' / '+e.total+' · entered by you':resultLabels[e.grade]||'Saved'
}
function resourceCard(i,t){
 const [source,title,url,taskText,skill]=resourceTask(i,t),last=recentResource(i,t);
 const status=last?resultText(last):'';
 return `<section class="resourceBox"><span class="eyebrow">${t===4?"Reading & listening":skills[skill]} · ${source}</span>
 <h3>${E(title)}</h3><p>${E(taskText)}</p>
 <a class="resourceLink" href="${E(url)}" target="_blank" rel="noopener noreferrer" onclick="logOpen(${i},${t})">Open ${E(title)} ↗</a>
 <p class="muted" role="status" id="resourceStatus-${i}-${t}">${E(status)}</p>
 ${more('Save my result',`<p>How did it go? Other sites can’t send us your score.</p><div class="row">${resultLabels.map((label,j)=>b(label,'logResult('+i+','+t+','+j+')','soft mini')).join('')}</div>
 ${t<5||t>=9?'<form class="row resultForm" onsubmit="event.preventDefault();logResult('+i+','+t+',0,this)"><label>Correct<input name="right" type="number" inputmode="numeric" min="0" max="1000" required></label><label>Out of<input name="total" type="number" inputmode="numeric" min="1" max="1000" required></label><button class="mini">Save score</button></form>':''}`)}
 </section>`
}
function resourceFocus(i){
 const log=s.logs[0],check=routeResults().at(-1);
 let values=log?[...log.a]:[2,2,2,2],why=log?'Your latest check-in':'A good place to start';
 if(check&&check.ts>(log?.ts||0)){
  values=[check.marks[4],check.marks[0]*2,check.marks[5],check.marks[1]*2];why='Your latest level check'
 }
 const last=s.events.filter(e=>e.kind==='Resource result'&&validResource(e)&&validInt(e.grade,3)&&e.unit===i);
 for(const e of last){
  if(e.ts<Math.max(log?.ts||0,check?.ts||0)||e.resource===4)continue;
  const k=resourceTask(i,e.resource)[4];
  values[k]=e.grade===2?4:e.grade===0?-1:0;why='Your practice in this unit'
 }
 const recent=s.events.filter(e=>e.unit===i&&e.ts>=Math.max(log?.ts||0,check?.ts||0)&&!e.assisted);
 for(const [k,kind] of [[1,'Reading'],[3,'Listening']]){
  const sample=earliest(recent.filter(e=>e.kind===kind)).slice(-6);
  if(sample.length>=2&&byResult(sample)*2<=sample.length&&!last.some(e=>resourceTask(i,e.resource)[4]===k&&e.ts>=sample.at(-1).ts)){
   values[k]=Math.min(values[k],0);why='Your recent reading and listening practice'
  }
 }
 const order=[...new Set([...pairs[s.path],3,0,1,2])];
 const t=order.find(k=>values[k]===Math.min(...values));
 if(log&&why==='Your latest check-in')why+=' · '+skills[t].toLowerCase()+' '+log.a[t]+'/3';
 return {t,why}
}
function resourceHome(){
 const {t,why}=resourceFocus(s.unit);
 return `<section class="card mint"><span class="eyebrow">Free practice · Unit ${no(s.unit)}</span><h3>Try ${skills[t].toLowerCase()}</h3><p class="muted">${why}</p>
 ${resourceCard(s.unit,t)}${b('All resources','go(13)','line mini')}</section>`
}
function checkResource(i,choice){
 const ok=choice===0;
 record('Resource check','meaning-'+i,ok,{unit:i});
 const box=$('meaning'+i);
 if(box)box.innerHTML=meaningBody(i);
 toast(ok?'Correct. Saved in Progress.':'Try the phrase aloud. Your answer is saved.')
}
function meaningBody(i){
 const [fi,en]=unitLinks.get(i)[2],last=s.events.findLast(e=>e.kind==='Resource check'&&e.unit===i);
 const order=(i*17+today())%2?[1,0]:[0,1];
 return `<p class="fi" lang="fi">${fi}</p>${voiceButton(fi)}
 ${last?`<p class="note ${last.ok?'good':'bad'}">${last.ok?'Correct.':'The phrase means'} ${en}</p>${b('Try again','retryMeaning('+i+')','line mini')}`:meaningChoices(i,order)}`
}
function meaningChoices(i,order){
 return '<p>What does that mean?</p>'+order.map(j=>b(E(unitLinks.get(i)[2][j+1]),'checkResource('+i+','+j+')','answer choice')).join('')
}
function retryMeaning(i){
 $('meaning'+i).innerHTML='<p class="fi" lang="fi">'+unitLinks.get(i)[2][0]+'</p>'+voiceButton(unitLinks.get(i)[2][0])+meaningChoices(i,mix([0,1]))
}
function meaningCheck(i){
 return '<section class="resourceBox"><h3>Quick check</h3><p class="muted">Try this here, even offline. Your answer saves automatically.</p><div id="meaning'+i+'">'+meaningBody(i)+'</div></section>'
}
function resourceHistory(){
 const activity=new Map();
 for(const e of s.events)if(validResource(e)&&resourceEvent(e))activity.set(e.code,e);
 const pending=[...activity.values()].filter(e=>e.kind==='Resource opened').sort((a,b)=>a.ts-b.ts).slice(-3);
 const rows=s.events.filter(e=>e.kind==='Resource check'||(e.kind==='Resource result'&&validResource(e)));
 const tries=rows.filter(e=>e.kind==='Resource check'),right=tries.filter(e=>e.ok).length;
 return `<section class="card"><h2>Resource practice</h2><p>${tries.length?right+' / '+tries.length+' quick checks correct':'No quick checks yet'} · ${rows.length-tries.length} results you logged</p>
 ${rows.length?more('Recent results',rows.slice(-20).reverse().map(e=>'<div class="listrow"><small>'+stamp(e.ts)+' · Unit '+no(e.unit)+(e.kind==='Resource result'?' · '+skills[resourceTask(e.unit,e.resource)[4]]:'')+'</small><p>'+E(e.kind==='Resource check'?'Quick check':resourceTask(e.unit,e.resource)[1])+' · '+E(resultText(e))+'</p></div>').join('')):''}
 ${pending.length?more('Recently opened · no result yet',pending.reverse().map(e=>'<p>Unit '+no(e.unit)+' · '+E(resourceTask(e.unit,e.resource)[1])+'</p>'+b('Log result or reopen','resumeResource('+e.unit+','+e.resource+')','line mini')).join('')):''}
 ${page===13?'':b('Browse resources','go(13)','line mini')}</section>`
}
function resumeResource(i,t){
 go(13);
 if(page!==13)return;
 browseUnit=i;render();
 const el=$('resourceStatus-'+i+'-'+t);
 if(!el)return;
 const box=el.closest('section'),outer=box.closest('details');
 if(outer)outer.open=true;
 box.querySelector('details').open=true;box.scrollIntoView({block:'center'})
}
function resourcePage(){
 const i=browseUnit??s.unit,{t,why}=resourceFocus(i);
 return head('Free practice','Resources','Pick a unit to explore. Your place in the course stays the same.')+
 `<section class="card"><label>Practice for<select onchange="browseUnit=Number(this.value);render()">${route.map(idx=>'<option value="'+idx+'" '+(i===idx?'selected':'')+'>'+no(idx)+' · '+E(units[idx].title)+'</option>').join('')}</select></label>
 <p class="muted">Links open in a new tab. Come back to save your result. Quick checks save automatically.</p></section>
 <div class="grid"><article><section class="card mint"><h2>Start with ${skills[t].toLowerCase()}</h2><p>${why}</p>${resourceCard(i,t)}${meaningCheck(i)}</section>
 <section class="card"><h2>More for this unit</h2>${[0,1,2,3,4].filter(k=>k!==t).map(k=>more(k===4?'Yle B1 · '+topics[units[i].topic]:skills[k]+' · '+resourceTask(i,k)[1],resourceCard(i,k))).join('')}</section>
 <section class="card"><h2>Finnish at work</h2><p>Try one task. Skip class submissions and keep your answers on this device.</p>${extraLinks.slice(0,5).map((v,n)=>more(v[1],resourceCard(i,n+9))).join('')}</section>
 <section class="card"><h2>Everyday speech</h2>${extraLinks.slice(5).map((v,n)=>more(v[1],resourceCard(i,n+14))).join('')}</section></article>
 <aside>${resourceHistory()}<section class="card"><h2>Official YKI practice</h2><p>Use a computer for the digital demo. These tasks don’t use up your mock exams.</p>
 ${skills.map((name,n)=>more(name,resourceCard(i,n+5)+link(testInfo[n],'About this test · University of Jyväskylä'))).join('')}
 <p>${link(demo,'All official demos')} · ${link('https://yle.fi/a/20-146803','Yle YKItreenit')}</p></section>
 <section class="card"><h2>If a link won’t open</h2><p>Try the quick check or ask someone to read the Finnish line. For a different voice, try one of these collections.</p><p>${link(beginner,"Yle beginner videos")} · ${link(news,"News in easy Finnish")}</p>
 ${i===s.unit?b('Start listening','startExchange()','soft'):''} ${b('Study guide & resources','go(9)','line')}</section></aside></div>`
}

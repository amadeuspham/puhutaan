// Unit order matches lessons and spoken. The first two grammar prompts in each unit target verb conjugation.
const DRILLS = [
  { // Unit 1
    gram: [
      ["En ___ töistä ennen kuutta. (can’t get away · päästä)",["pääse"],"After en use the negative present stem without the personal ending. Pääsen kotiin kuudelta. = I’ll get home at six."],
      ["Mihin aikaan sinä ___? (arrive · tulla)",["tulet"],"Tulla has the present stem tule-. Add -t for you. Tuletko yksin? = Are you coming alone?"],
      ["Nähdään ___ edessä. (the library · kirjasto)",["kirjaston"],"Use the genitive before edessä. Odotan oven edessä. = I’ll wait in front of the door."],
      ["Tavataan puoli ___. (at 7.30 · kahdeksan)",["kahdeksalta"],"Half past seven points ahead to eight in Finnish. Puoli yhdeksältä lähden kotiin. = I’m leaving for home at 8.30."],
      ["___ sinulle perjantai? (Would Friday work · sopia)",["Sopisiko"],"Add -isi- and the question ending -ko to soften the offer. Sopisiko huominen? = Would tomorrow work?"],
      ["Olen ___ jo viideltä. (at the station · asema)",["asemalla"],"Use -lla for being at the station. Tulen asemalle viideltä. = I’ll come to the station at five."]
    ],
    dialog: "Olet ystävä, joka ei pääsekään torille illalla. Ehdota aamutapaamista ja kerro vasta sitten, että junasi lähtee jo yhdeksältä. Tarkista, sopiko puhuja kanssasi sekä ajan että paikan ja varmistiko hän, että ehdit junaan.",
    reply: "Minulle sopii huomisaamu. Nähdäänkö aseman kahvilassa puoli kahdeksalta? Ehditkö silloin varmasti junaan?",
    hear: [
      ["How early can the speaker make it?","Half past seven","Half past eight","A quarter to eight","Vasta puoli kasilta means only at half past seven. Kasi is a spoken word for eight."],
      ["What is the proposed change of place?","From the market square to the front of the station","From the station to the market square","From the station entrance to the platform","Torin sijaan means instead of the market square. Aseman edessä means in front of the station."]
    ],
    read: [
      ["Why is meeting at the café at 17.30 a problem?","It closes at 17.00 that day","The library closes at 17.00","It opens only at 18.00","Kahvila suljetaan jo viideltä means the café closes as early as five."],
      ["If it rains, where should you look for the sender at 17.30?","Inside the library","Outside the library","Inside the café","Jos sataa means if it rains. The last sentence changes the meeting point from outside to inside."]
    ],
    casual: ["Mihin aikaan sä tuut?","Mihin aikaan sinä tulet?","Sä is a common short form of sinä. Tuut is spoken Finnish for tulet, meaning you come."]
  },
  { // Unit 2
    gram: [
      ["Eilen minä ___ torilla. (visited · käydä)",["kävin"],"Use kävi- before the first-person ending -n in the past. Kävitkö ulkona? = Did you go out?"],
      ["Mitä sinä ___ eilen? (did · tehdä)",["teit"],"The past forms of tehdä include tein and teit. Tein ruokaa. = I cooked."],
      ["Katsoin ___ loppuun. (the new film · uusi elokuva)",["uuden elokuvan"],"For this completed action the adjective and noun both take the genitive form. Luin uuden kirjan. = I read the new book."],
      ["Katsoin ___, kun soitit. (a new film in progress · uusi elokuva)",["uutta elokuvaa"],"The partitive describes an action in progress. Luin kirjaa, kun tulit. = I was reading a book when you arrived."],
      ["En ___ viikonloppuna ulos. (didn’t go · mennä, negative past)",["mennyt"],"En takes the past participle here. En lähtenyt töihin. = I didn’t leave for work."],
      ["Jäin illaksi ___. (home · koti)",["kotiin"],"Jäädä can take a destination form even if you stay put. Olin kotona koko illan. = I was at home all evening."]
    ],
    dialog: "Pyydä puhujaa kertomaan eilisestä. Keskeytä kysymällä, miksi suunnitelma muuttui. Kerro, että huomenna sataa koko päivän. Tarkista, erotatko kertomuksesta alkuperäisen suunnitelman, tapahtuneen muutoksen ja uuden ehdotuksen.",
    reply: "Aioin lähteä eilen lenkille, mutta kaveri tuli kylään. Jos huomenna sataa, voisimme käydä uimahallissa. Mitä mieltä olet?",
    hear: [
      ["What had the speaker planned to do?","Go to the gym","Visit a friend at their place","Stay in all evening","Mun piti mennä salille describes the original plan. Salille means to the gym here."],
      ["Why did the speaker stay home instead?","A friend came over","Their friend cancelled","The gym was closed","Kaveri tuli käymään means a friend came for a visit."]
    ],
    read: [
      ["What must the sender do before six?","Pick up a parcel","Leave the parcel at work","Go grocery shopping","Hakea paketti means collect a parcel. Ennen kuutta means before six."],
      ["What does the sender ask you to do?","Visit the shop on your way home","Collect their parcel","Finish work early","Voisitko sinä introduces the request to you. Kotimatkalla means on the way home."]
    ],
    casual: ["Mä en menny eilen salille.","Minä en mennyt eilen salille.","Mä means I. In everyday speech the final t in mennyt often disappears. The negative past still has en."]
  },
  { // Unit 3
    gram: [
      ["Minä ___ nämä kaksi. (take · ottaa)",["otan"],"Ottaa changes tt to t in otan. Otan myös pussin. = I’ll take a bag too."],
      ["Paljonko nämä kengät ___? (cost · maksaa)",["maksavat"],"A plural subject such as nämä kengät takes -vat in standard Finnish. Paljonko tämä maksaa? = How much does this cost?"],
      ["Haluaisin vähän ___. (coffee · kahvi)",["kahvia"],"Vähän takes the partitive. Tarvitsen vähän maitoa. = I need a little milk."],
      ["Ostan kaksi ___. (packets · paketti)",["pakettia"],"After the number kaksi, use the singular partitive here. Otan kolme omenaa. = I’ll take three apples."],
      ["Saanko ___? (the receipt · kuitti)",["kuitin"],"For the complete receipt, use kuitin. Notice tt becoming t. Otan kuitin mukaan. = I’ll take the receipt with me."],
      ["Tämä on ___ kuin tuo. (cheaper · halpa)",["halvempi"],"The comparative of halpa is halvempi. Tämä on kalliimpi kuin tuo. = This costs more than that."]
    ],
    dialog: "Olet myyjä. Kerro, että asiakkaan etsimä kahvi on loppu. Tarjoa pienempää pakettia ja sano, että tarjous edellyttää etukorttia. Tarkista, kysyikö asiakas hinnan ja valitsiko hän sopivan vaihtoehdon.",
    reply: "Paljonko pienempi paketti maksaa ilman etukorttia? Jos se maksaa yli viisi euroa, otan mieluummin toista merkkiä. Mitä suosittelet?",
    hear: [
      ["Where are some of the items still available?","At the city-centre branch","In the current shop","Only at the warehouse","Keskustan liikkeessä means in the city-centre shop. Täällä refers to the current shop."],
      ["What does the speaker offer to do?","Phone the other shop","Bring the items over","Issue a refund","Mä soitan sinne means I’ll call there. The offer does not promise a transfer."]
    ],
    read: [
      ["Who can get the advertised price?","Customers with a loyalty card","Only customers paying cash","Only customers buying two packets","Vain etukortilla limits the price to cardholders."],
      ["Which statement matches the quantity limit?","One customer can get at most two packets at the offer price","Two customers must share one packet","A customer must buy at least two packets","Enintään sets a maximum. One packet is also within the limit."]
    ],
    casual: ["Onks teillä tätä vielä?","Onko teillä tätä vielä?","Onks is a common compressed form of onko. Teillä asks what the shop has in stock."]
  },
  { // Unit 4
    gram: [
      ["Minä ___ eilen bussista. (missed · myöhästyä)",["myöhästyin"],"In the past, add -i- before -n to myöhästy-. Myöhästyitkö junasta? = Did you miss the train?"],
      ["Me ___ Pasilassa. (change · vaihtaa, present)",["vaihdamme"],"In the standard first-person plural, ht changes to hd and the ending is -mme. Vaihdan bussia. = I’m changing buses."],
      ["Menen keskustaan ___. (by tram · raitiovaunu)",["raitiovaunulla"],"Use -lla or -llä to say which vehicle you use. Tulen junalla. = I’m coming by train."],
      ["Hyppään ___ ennen lähtöä. (onto the train · juna)",["junaan"],"The destination form junaan answers mihin. Istun junassa. = I’m sitting on the train."],
      ["Jään pois seuraavalla ___. (stop · pysäkki)",["pysäkillä"],"Match seuraavalla with a location ending on pysäkki. Odotan pysäkillä. = I’ll wait at the stop."],
      ["Matka kestää kaksikymmentä ___. (minutes · minuutti)",["minuuttia"],"Use the singular partitive for the time unit after twenty. Kävelen viisi minuuttia. = I walk for five minutes."]
    ],
    dialog: "Odotat ystävääsi keskustassa. Kerro, että joudut lähtemään sieltä kymmenen minuutin kuluttua. Kysy, missä tapaatte, jos hän ei ehdi ajoissa. Tarkista, saitko kuulla syyn, arvioidun saapumisajan ja varasuunnitelman.",
    reply: "Myöhästyin bussista, joten pääsen keskustaan vasta puoli kuudelta. Voisin tulla suoraan teille. Oletko silloin jo kotona?",
    hear: [
      ["Why does the listener need to change?","This service does not go all the way","They bought an invalid ticket","The tram is cancelled","Ei mee ihan perille asti means it does not go right to the destination."],
      ["What should the listener do next?","Get off at the next stop and take a tram","Stay aboard until the last stop","Get off now and walk","Seuraavalla points to the next stop. Ratikkaan means onto the tram."]
    ],
    read: [
      ["What will change on Sunday?","The train will skip the city-centre stop","There will be no trains anywhere","Bus six will stop running","Ei pysähdy keskustassa means the train will not stop in the city centre."],
      ["Which option gets you to the centre without another ticket?","Change at Pasila to bus six","Walk from the city centre to Pasila","Buy a separate tram ticket in Pasila","Pasilassa tells you where to change. Junalippu käy bussissa confirms that the train ticket is accepted."]
    ],
    casual: ["Mä jään täs pois.","Minä jään tässä pois.","Täs shortens tässä, meaning here. Jään pois is the ordinary way to say I’m getting off."]
  },
  { // Unit 5
    gram: [
      ["Hana ___ eilen koko ajan. (leaked · vuotaa)",["vuoti"],"The past of vuotaa changes the final vowel to i here. Katto vuoti viime yönä. = The roof leaked last night."],
      ["Milloin te ___ tulla? (could · voida, polite plural)",["voisitte"],"Voisitte combines the conditional with the polite plural ending. Voisitteko auttaa? = Could you help?"],
      ["Kone ei ole ___ eilisestä asti. (worked · toimia)",["toiminut"],"Ei ole plus a participle describes a problem that still continues. Valo ei ole toiminut viikkoon. = The light hasn’t worked for a week."],
      ["Vika on ___. (in the bathroom · kylpyhuone)",["kylpyhuoneessa"],"Huone becomes huoneessa when you say inside a room. Odotan olohuoneessa. = I’ll wait in the living room."],
      ["Saako asuntoon tulla ___? (with a master key · yleisavain)",["yleisavaimella"],"The tool gets -lla or -llä. Avain changes to the stem avaime-. Avasin oven avaimella. = I opened the door with a key."],
      ["Pääsen kotiin neljän ___. (after)",["jälkeen"],"Put the time in the genitive before jälkeen. Soitan viiden jälkeen. = I’ll call after five."]
    ],
    dialog: "Olet huoltoyhtiön työntekijä. Tarjoa käyntiä huomiseksi kello kahdeksan. Kerro, ettei sinulla ole yleisavainta. Tarkista, kuvailiko asukas vian, kertoiko hän milloin se alkoi ja sopiko hän kanssasi sisäänpääsystä.",
    reply: "Pesukone ei ole toiminut eilisestä asti. Olen jo kahdeksalta töissä, mutta naapurilla on vara-avain. Voisitteko soittaa hänelle ennen kuin tulette?",
    hear: [
      ["When could the visitor arrive?","As early as eight tomorrow","After eight tonight","At seven tomorrow","Huomenna means tomorrow. Jo kasilta means as early as eight."],
      ["What is the visitor unsure about?","Getting inside if the resident has left for work","Finding a parking space","Whether the resident can leave work early","Pääsenks mä sisään asks whether the speaker can get in."]
    ],
    read: [
      ["What exactly is interrupted on Tuesday?","The water supply in stairwell B","The lift in stairwell B","Water throughout the building","Vesi katkaistaan means the water will be shut off. Vain B-rapussa limits the outage to one stairwell."],
      ["When does the notice tell you to contact maintenance?","At 14.00 if there is still no water","At 09.00 as soon as the water goes off","At 13.00 even if service has resumed","Jos vettä ei tule vielä kahdelta sets a condition at two in the afternoon."]
    ],
    casual: ["Pääsenks mä sisään?","Pääsenkö minä sisään?","The question ending -kö can sound like -ks in casual speech. Sisään means in or inside."]
  },
  { // Unit 6
    gram: [
      ["Minä ___ siirtää aikaani. (would like · haluta)",["haluaisin"],"The conditional softens the request. Haluaisin varata ajan. = I’d like to book an appointment."],
      ["___ oikein, että aika on torstaina? (Did I understand · ymmärtää)",["Ymmärsinkö"],"Form the past ymmärsin and add -kö. Kuulinko oikein? = Did I hear correctly?"],
      ["Minulla on aika ___. (on Monday · maanantai)",["maanantaina"],"A single named weekday takes -na. Nähdään perjantaina. = See you on Friday."],
      ["Onko teillä ___? (an earlier appointment · aikaisempi aika)",["aikaisempaa aikaa","aiempaa aikaa"],"The open request uses a partitive phrase. Onko vapaata aikaa? = Is there a free slot?"],
      ["En pääse paikalle töiden ___. (because of)",["takia","vuoksi"],"Takia follows a genitive noun. Myöhästyin ruuhkan takia. = I was late because of traffic."],
      ["Soita ennen ___. (before three · kolme)",["kolmea"],"Ennen takes the partitive. Tule ennen neljää. = Come before four."]
    ],
    dialog: "Olet ajanvaraaja. Asiakas haluaa siirtää maanantaiaikansa. Kerro, että iltapäiväajat ovat täynnä ja tarjoa perjantaiaamua. Tarkista, kertoiko asiakas esteestä ja vahvistiko hän uuden päivän ja kellonajan.",
    reply: "En pääse maanantaina, koska olen työmatkalla. Perjantaiaamu käy hyvin. Sanoitteko, että aika on kello yhdeksän?",
    hear: [
      ["Why is an afternoon slot being offered?","The morning slots are all taken","Morning visits cost more","The clinic is closed until next week","Aamun ajat on jo menny means that the morning appointments are already gone."],
      ["What time has just opened up?","14.45","15.15","15.45","Varttia vaille kolme is a quarter to three. Iltapäivälle places it in the afternoon."]
    ],
    read: [
      ["What is the stated deadline to cancel a Monday appointment?","Friday by 15.00","Sunday by 15.00","Monday before 09.00","Edellisenä arkipäivänä means on the previous working day. The notice explicitly gives Friday for Monday."],
      ["Which method is ruled out?","Replying to the text message","Contacting the clinic ahead of time","Cancelling earlier than the deadline","Tekstiviestiin ei voi vastata says you cannot reply to the SMS."]
    ],
    casual: ["Oisko aamulla tilaa?","Olisiko aamulla tilaa?","Oisko shortens olisiko. Tilaa literally means space and can mean an available appointment here."]
  },
  { // Unit 7
    gram: [
      ["Minä ___ kuulokkeet viime viikolla. (bought · ostaa)",["ostin"],"Ostan becomes ostin in the past. Ostin myös laturin. = I also bought a charger."],
      ["Laite ___ toimimasta eilen. (stopped · lakata)",["lakkasi"],"The past third-person singular of lakata is lakkasi. Kello lakkasi käymästä. = The clock stopped running."],
      ["Olen jo ___ toista puhelinta. (tried · kokeilla)",["kokeillut"],"Olen plus the participle connects a past attempt to the current problem. Olen kokeillut tätä ennenkin. = I’ve tried this before too."],
      ["Voitteko vaihtaa nämä ___? (for new ones · uusi, plural)",["uusiin"],"Vaihtaa takes a destination form for the replacement. Vaihdan paidan isompaan. = I’ll exchange the shirt for a larger one."],
      ["En löydä ___. (the receipt · kuitti)",["kuittia"],"A negative verb usually takes a partitive object. En löydä laturia. = I can’t find the charger."],
      ["Lähetin kuulokkeet ___. (for servicing · huolto)",["huoltoon"],"Use huoltoon for movement toward repair service. Puhelin on huollossa. = The phone is being serviced."]
    ],
    dialog: "Olet myyjä. Asiakas kertoo rikkinäisistä kuulokkeista. Kysy, onko hän kokeillut toista laitetta. Kerro, että korjaus kestää kuukauden. Tarkista, selvisivätkö vika, aiemmat kokeilut ja asiakkaan toivoma ratkaisu.",
    reply: "Oikealta ei kuulu mitään, vaikka kokeilin kahta puhelinta. Tarvitsen kuulokkeita töissä joka päivä. Voisinko saada rahat takaisin tai toisen mallin tilalle?",
    hear: [
      ["Which service is unavailable at this location?","Exchanging the item","Sending it away for repair","Looking at the receipt","Me ei voida vaihtaa tätä täällä means we cannot exchange this here."],
      ["What do you need for the proposed solution?","A receipt","The original packaging","A second device","Jos sulla on kuitti means if you have the receipt. The solution offered is repair."]
    ],
    read: [
      ["What should you do first if the product is faulty?","Contact customer service","Mail it back straight away","Throw out the order confirmation","Ota ensin yhteyttä means contact first. The special condition is a defective product."],
      ["What should you bring for an in-store return of an online order?","The order confirmation","A handwritten complaint","A parcel tracking label","Ota mukaan tilausvahvistus asks you to bring your order confirmation."]
    ],
    casual: ["Mulla on kuitti mukana.","Minulla on kuitti mukana.","Mulla shortens minulla in this possession phrase. Mukana means along with you."]
  },
  { // Unit 8
    gram: [
      ["Minä ___ asian tänään. (will investigate · selvittää)",["selvitän"],"Selvittää gives selvitän with one t before the final vowel. Selvitän syyn. = I’ll find out the cause."],
      ["Me ___ uuden aikataulun huomenna. (will decide · päättää)",["päätämme"],"For we, use the weak stem and -mme. Päätämme asiasta myöhemmin. = We’ll decide on the matter later."],
      ["Ongelma on ___. (in the app · sovellus)",["sovelluksessa"],"The stem is sovellukse- before -ssa. Sovelluksessa on virhe. = There’s an error in the app."],
      ["Vika on jo ___. (fixed · korjata, passive)",["korjattu"],"On korjattu reports that someone has fixed it. Kokous on peruttu. = The meeting has been cancelled."],
      ["Käytä sillä välin ___. (the website · verkkosivu)",["verkkosivua"],"Käyttää normally takes a partitive object for an ongoing use. Käytän tietokonetta. = I use a computer."],
      ["Päivitys epäonnistui, ___ työ viivästyy. (so, one word)",["joten"],"Joten introduces a result. Sataa, joten jään kotiin. = It’s raining, so I’ll stay home."]
    ],
    dialog: "Olet työkaveri. Kerro, että asiakkaalla on vain puhelin eikä hän pääse tietokoneelle. Kysy, miten asiakas voi toimia heti ja milloin hän saa lisätietoa. Tarkista, ymmärsitkö vastauksen ilman teknistä sanastoa.",
    reply: "Sovellus ei nyt aukea, mutta verkkosivua voi käyttää myös puhelimen selaimella. Selvitän vian syyn ja soitan asiakkaalle ennen lounasta.",
    hear: [
      ["What can the speaker not attend?","The morning meeting","The afternoon training","A customer visit","Aamun palaveriin refers to the morning meeting. En pääse means I cannot make it."],
      ["What update should colleagues receive?","The fault has already been fixed","The fault has just been discovered","The meeting has been cancelled","On jo korjattu indicates a completed repair. Jo means already."]
    ],
    read: [
      ["Who needs to send a status report?","Only people who miss the meeting","Only people who join remotely","All team members","Vain, jos et osallistu means only if you do not participate."],
      ["When will the new schedule be decided?","In the afternoon","During the morning meeting","The following morning","Vasta iltapäivällä means not until the afternoon."]
    ],
    casual: ["Me hoidetaan tää tänään.","Me hoidamme tämän tänään.","Spoken me often goes with a passive form like hoidetaan. Tää stands for the object tämän here."]
  },
  { // Unit 9
    gram: [
      ["___ yhdessä uutta lajia? (Shall we try · kokeilla, passive question)",["Kokeillaanko"],"A passive question can propose joint action. Lähdetäänkö lenkille? = Shall we go for a walk?"],
      ["Minä ___ tulla lauantaina. (could · voida)",["voisin"],"Voisin is the first-person conditional. Voisin ottaa kaverin mukaan. = I could bring a friend along."],
      ["Uinti on ___ kuin kiipeily. (cheaper · halpa)",["halvempaa"],"When comparing activities in general, the adjective often takes the partitive. Kävely on helpompaa kuin juoksu. = Walking is easier than running."],
      ["Pääsen mukaan joka ___ viikko. (every other)",["toinen"],"Joka toinen means every other. Uin joka toinen päivä. = I swim every other day."],
      ["Sinun ei ___ tulla joka kerta. (need to · tarvita)",["tarvitse"],"Ei tarvitse means there is no obligation. Sinun ei tarvitse maksaa. = You don’t have to pay."],
      ["Olen kiinnostunut ___. (climbing · kiipeily)",["kiipeilystä"],"Kiinnostunut takes -sta or -stä for the activity. Olen kiinnostunut musiikista. = I’m interested in music."]
    ],
    dialog: "Olet ystävä, jota kallis kurssi epäilyttää. Kerro, että pääset mukaan vain joka toinen viikko. Pyydä vertaamaan kahta lajia. Tarkista, ottiko puhuja huomioon sekä hinnan että aikataulusi ja ehdottiko hän kokeilua.",
    reply: "Uinti on halvempaa kuin kiipeily, ja uimahalliin voi mennä silloin kun ehtii. Kokeillaanko uintia ensi lauantaina? Voin tarkistaa hinnan etukäteen.",
    hear: [
      ["How regularly could this person attend?","Every other week","Twice a week","Only once a month","Joka toinen viikko means every second week. Vaan means only here."],
      ["What is the speaker asking you to clarify?","Whether limited attendance is a problem","Whether the course is expensive","Whether they may bring a friend","Haittaaks se means does that matter. Se refers to the limited attendance."]
    ],
    read: [
      ["When is a free visit possible?","Once, if there is room","Every week before enrolment","Only after paying for a season","Kerran maksutta means once for free. Jos ryhmässä on tilaa adds a condition."],
      ["Who gets priority if places run short?","People enrolled for the full season","People who came to a trial","People who pay per visit","Etusija means priority. Koko kaudeksi means for the entire season."]
    ],
    casual: ["Mua kiinnostais kokeilla tätä.","Minua kiinnostaisi kokeilla tätä.","Mua is a shorter form of minua. Kiinnostais drops the final i of kiinnostaisi and keeps the conditional meaning."]
  },
  { // Unit 10
    gram: [
      ["Minä ___ pahvin ennen keräykseen viemistä. (flatten · litistää)",["litistän"],"Litistää becomes litistän for I in the present. Litistän laatikon. = I flatten the box."],
      ["Te ___ viedä tuolin itse. (can · voida)",["voitte"],"Add the standard plural ending -tte to voi-. Voitte auttaa huomenna. = You can help tomorrow."],
      ["Älä jätä ___ tähän. (the chair · tuoli)",["tuolia"],"A negative command takes a partitive object. Älä jätä pyörää tähän. = Don’t leave the bike here."],
      ["Sähkölaitteet on ___ erilliseen keräykseen. (must be taken · viedä)",["vietävä"],"On plus a passive present participle expresses necessity. Jätteet on lajiteltava. = Waste must be sorted."],
      ["Tänne ei ___ jättää huonekaluja. (be allowed to · saada)",["saa"],"Ei saa expresses a ban. Täällä ei saa tupakoida. = Smoking isn’t allowed here."],
      ["Taloyhtiö tilaa lavan ___. (in May · toukokuu)",["toukokuussa"],"A month used as a time expression usually takes -ssa or -ssä. Muutan kesäkuussa. = I’m moving in June."]
    ],
    dialog: "Olet muuttamassa ja haluat jättää tuolin sekä vanhan television jätehuoneeseen. Kerro, ettei sinulla ole autoa. Tarkista, selittikö puhuja eri säännöt ja tarjosiko hän toimivan ratkaisun.",
    reply: "Tuolia ei saa jättää jätehuoneeseen. Toukokuussa pihalle tulee lava, mutta televisio pitää viedä erilliseen keräykseen. Voin auttaa kuljetuksessa lauantaina.",
    hear: [
      ["What should happen first?","Flatten the cardboard","Carry the television out","Fold the paper bags","Toi pahvi is that cardboard. Litistää means to flatten."],
      ["What happens if the instruction is ignored?","There will be no room left","The collection will be cancelled","The bin will be taken away","Muuten means otherwise. Ei mahdu enää mitään means nothing else will fit."]
    ],
    read: [
      ["Can a resident leave a chair in the waste room while moving?","No, even during a move","Yes, until May","Yes, if the chair folds","Edes muuton aikana stresses that the ban applies even during a move."],
      ["Which item must go to a separate collection point instead of the May skip?","A television","A wooden chair","A plain wooden table","Sähkölaitteet means electrical appliances. Kuitenkin marks the exception."]
    ],
    casual: ["Toi pitäis viedä muualle.","Tuo pitäisi viedä muualle.","Toi stands for tuo. Pitäis shortens pitäisi, giving a suggestion about what should happen."]
  },
  { // Unit 11
    gram: [
      ["Miten minä ___ huoneen? (book · varata)",["varaan"],"Varata has two a sounds in varaan. Varaan ajan netissä. = I’ll book an appointment online."],
      ["___ tämä ryhmä aloittelijoille? (Is this suitable · sopia)",["Sopiiko"],"The third-person form sopii takes -ko for a question. Sopiiko torstai? = Does Thursday work?"],
      ["Voinko tehdä ___ verkossa? (a reservation · varaus)",["varauksen"],"The completed reservation is a total object. Peruin varauksen. = I cancelled the booking."],
      ["Ryhmä sopii ___. (beginners · aloittelija, plural)",["aloittelijoille"],"Use -lle to name who something suits. Kurssi sopii lapsille. = The course suits children."],
      ["Pitääkö ___ ilmoittautua? (I · minä)",["minun","mun"],"With pitää meaning must, the person takes the genitive. Minun pitää lähteä. = I have to leave."],
      ["Tule paikalle vartin ___. (within)",["kuluessa","sisällä"],"Vartin kuluessa means within fifteen minutes. Vastaan tunnin kuluessa. = I’ll respond within an hour."]
    ],
    dialog: "Olet kirjaston työntekijä. Kerro, että toivottu huone on varattu ja vapaa tila on pienempi. Kysy ryhmän kokoa ja kerro, että varaus pitää vahvistaa verkossa. Tarkista, kysyikö puhuja myös perumisesta.",
    reply: "Meitä on vain kolme, joten pienempi huone käy. Miten vahvistan varauksen verkossa? Voinko myös perua sen siellä, jos joku sairastuu?",
    hear: [
      ["What is the current situation with the group?","It is full","The class is cancelled","There are two confirmed vacancies","Ryhmä on täynnä means the group is full."],
      ["Why might it still be worth going?","Someone might not show up","A second group will definitely start","Everyone can attend the first week","Jos vaikka joku jäis pois expresses a possibility that someone may be absent."]
    ],
    read: [
      ["When does the booking window open?","One week before use","One day before use","Two weeks before use","Aikaisintaan sets the earliest possible time. Viikkoa ennen means a week before."],
      ["What happens if a room booked for noon is still unused at 12.20?","The booking has lapsed","It is held for an hour","Staff extend the time automatically","Vartin kuluessa means within fifteen minutes. Raukeaa means lapses."]
    ],
    casual: ["Pitääks mun ilmottautua?","Pitääkö minun ilmoittautua?","Pitääks shortens pitääkö, mun replaces minun and ilmottautua loses the i in ilmoittautua."]
  },
  { // Unit 12
    gram: [
      ["Minä ___ teidän tilanteenne. (understand · ymmärtää)",["ymmärrän"],"Ymmärtää changes rt to rr in ymmärrän. Ymmärrän huolesi. = I understand your concern."],
      ["___ siirtää poraamisen iltapäivään? (Could we · voida, standard we form)",["Voisimmeko"],"Voisimme becomes voisimmeko in a question. Voisimmeko sopia ajan? = Could we agree on a time?"],
      ["Melu häiritsee ___. (me · minä)",["minua","mua"],"Häiritä usually takes a partitive object. Musiikki häiritsee naapuria. = The music bothers the neighbour."],
      ["Poraus loppuu kuuteen ___. (by, no later than)",["mennessä"],"Mennessä sets a deadline. Tulen kahteen mennessä. = I’ll arrive by two."],
      ["Ilmoita ___ etukäteen. (about the renovation · remontti)",["remontista"],"Use -sta or -stä for what you inform people about. Ilmoitan muutoksesta. = I’ll let you know about the change."],
      ["___ remontti on sallittu, melusta pitää ilmoittaa. (although, one word)",["Vaikka","Joskin"],"Vaikka introduces a contrasting fact. Tulen, vaikka sataa. = I’ll come even though it’s raining."]
    ],
    dialog: "Olet naapuri, joka tekee remonttia. Kerro, että työn on valmistuttava tänään, mutta voit pitää yhden tauon. Pyydä tarkkaa kellonaikaa. Tarkista, esittikö puhuja kohteliaan pyynnön ja löysittekö yhteisen ratkaisun.",
    reply: "Ymmärrän, että remontilla on kiire. Minulla on tärkeä kokous kahdesta kolmeen. Voisitko pitää silloin tauon ja jatkaa poraamista vasta kolmelta?",
    hear: [
      ["What is promised about the drilling?","It will finish by six","It will begin at six","It will last six hours","Kuuteen mennessä sets a deadline. Lopetetaan means they will stop."],
      ["What does the speaker ask about?","Whether to notify other people too","Whether to borrow another drill","Whether to postpone the whole renovation","Ilmottaa tästä muillekin means to tell others about this as well."]
    ],
    read: [
      ["When must Saturday work end?","By 16.00","By 19.00","By 18.00","Lauantaisin identifies Saturdays. Jo neljältä means as early as four."],
      ["Which noisy work needs advance notice?","Even work done within the permitted hours","Only work on weekdays","Only work outside the permitted hours","Vaikka ne tehtäisiin sallittuna aikana includes work carried out at permitted times."]
    ],
    casual: ["Pitääks tästä ilmottaa muilleki?","Pitääkö tästä ilmoittaa muillekin?","The short question ending -ks replaces -kö. Ilmottaa loses an i and muilleki loses the final n."]
  },
  { // Unit 13
    gram: [
      ["Minä ___ yhtä yhteistä työpäivää. (support · kannattaa)",["kannatan"],"Kannattaa means support here. The double t becomes single in kannatan. Kannatan ehdotusta. = I support the proposal."],
      ["Me ___ tavata toimistolla kerran viikossa. (could · voida)",["voisimme"],"The conditional marker -isi- combines with -mme. Voisimme kokeilla tätä. = We could try this."],
      ["Se riippuu ___. (the situation · tilanne)",["tilanteesta"],"Riippua takes -sta or -stä for the deciding factor. Se riippuu säästä. = It depends on the weather."],
      ["Uusi työntekijä tarvitsee ___. (support · tuki)",["tukea"],"Here support is an uncountable amount, so use the partitive. Tarvitsen apua. = I need help."],
      ["Yksi päivä riittää, ___ kaikki ovat paikalla. (as long as, one word)",["kunhan"],"Kunhan sets a condition. Etätyö sopii, kunhan tavoitan sinut. = Remote work is fine as long as I can reach you."],
      ["Johto ei tee päivistä ___. (mandatory · pakollinen, plural)",["pakollisia"],"The pattern tehdä jostakin jotakin describes a resulting quality. The plural here is partitive. Työstä tehdään joustavampaa. = Work is being made more flexible."]
    ],
    dialog: "Kannatat toimistotyötä ja vastustat täysin vapaata etätyötä. Kerro, että uusi työntekijä jäi viime viikolla ilman apua. Tarkista, perusteliko puhuja kantansa kahdella syyllä, antoiko hän esimerkin ja vastasiko hän huoleesi.",
    reply: "Minusta työntekijän pitäisi saada valita, koska työmatkaan kuluu aikaa ja kotona voi keskittyä paremmin. Esimerkiksi raportin kirjoitan mieluiten kotona. Uudelle työntekijälle voisi kuitenkin nimetä oman tukihenkilön.",
    hear: [
      ["How many shared days does the speaker think would be enough?","One","Two","Three","Yks yhteinen päivä means one shared day. Riittäis means would be enough."],
      ["What condition does the speaker add?","Everyone should be present that day","The day must be a Friday","Only new employees should attend","Kunhan kaikki olis sillon paikalla means provided everyone is there then."]
    ],
    read: [
      ["What did the majority favour?","Two shared office days","One mandatory training day","Fully remote work","Enemmistö means the majority. Kahta yhteistä toimistopäivää specifies two shared days."],
      ["Who decides how to train new employees?","Each team","Senior management alone","The survey respondents","Jokainen tiimi sopii itse assigns the choice to each team. The survey is advisory."]
    ],
    casual: ["Mun mielestä yks päivä riittäis.","Minun mielestäni yksi päivä riittäisi.","Mun mielestä often drops the possessive ending of mielestäni. Yks and riittäis lose their final i."]
  },
  { // Unit 14
    gram: [
      ["He ___ junavuoron eilen. (cancelled · perua)",["peruivat"],"Peruivat combines the past marker -i- with -vat for they. Peruin matkan. = I cancelled the trip."],
      ["Minä ___ vaihtaa lipun aamuvuoroon. (would like · haluta)",["haluaisin"],"Haluaisin is the conditional of haluta. Haluaisin lähteä heti. = I would like to leave right away."],
      ["Voinko vaihtaa lipun seuraavaan ___? (train · juna)",["junaan"],"The adjective and noun share the destination case. Vaihdan lippuni iltajunaan. = I’ll change my ticket to the evening train."],
      ["Jouduin luopumaan ___. (the trip · matka)",["matkasta"],"Luopua takes -sta or -stä for what you give up. Luovuin suunnitelmasta. = I gave up the plan."],
      ["Rahat ___ hakemuksesta. (are refunded · palauttaa, passive)",["palautetaan"],"Use the present passive when the person doing the action is unspecified. Liput tarkastetaan junassa. = Tickets are checked on the train."],
      ["Lipun voi vaihtaa ___. (free of charge · maksu, use -tta)",["maksutta"],"Maksutta literally means without a payment. Lapset matkustavat maksutta. = Children travel for free."]
    ],
    dialog: "Olet asiakaspalvelija. Kerro matkustajalle, että tänään on tarjolla vain kalliimpi paikka, mutta huomenna matka onnistuu ilman lisämaksua. Tarkista, kysyikö hän hintaa, selittikö hän myöhästymisen seurauksen ja tekikö hän valinnan.",
    reply: "Paljonko tämän päivän paikasta pitää maksaa lisää? Jos lähden vasta huomenna, en ehdi siskoni häihin. Otan mieluummin tämän päivän paikan.",
    hear: [
      ["Why would the replacement cost more?","Only first class has room on the next train","The ticket has expired","There is a station service fee","Vaan ykkösluokassa means only in first class. The speaker links the extra cost to that seat."],
      ["What is the speaker willing to let the passenger do?","Exchange the ticket","Travel free in first class","Reserve a seat without a ticket","Voit kyl vaihtaa lipun confirms the exchange is possible. It does not waive the extra cost."]
    ],
    read: [
      ["What is offered after a service cancellation?","A free exchange for the next available service","A guaranteed seat on any departure","An automatic cash payment","Maksutta means at no charge. Seuraavaan vapaaseen vuoroon means the next departure with availability."],
      ["Which situation qualifies for a refund under this notice?","You abandon the trip after cancellation and apply","Your service is simply late","You travel on the replacement and request the original fare back","Luopua matkasta kokonaan means to abandon the trip entirely. Hakemuksesta means upon application."]
    ],
    casual: ["Tuleeks siitä lisämaksu?","Tuleeko siitä lisämaksu?","Tuleeks is an everyday question form of tuleeko. Lisämaksu means an additional fee."]
  },
  { // Unit 15
    gram: [
      ["Minä ___ lisää iltavuoroja. (propose · ehdottaa)",["ehdotan"],"Ehdottaa loses one t in ehdotan. Ehdotan uutta reittiä. = I propose a new route."],
      ["Me ___, että puisto säilytetään. (hope · toivoa)",["toivomme"],"The ending -mme identifies we. Toivomme nopeaa päätöstä. = We hope for a quick decision."],
      ["Monet perheet hyötyisivät ___ bussivuoroista. (more frequent · tiheämpi, plural)",["tiheämmistä"],"The adjective matches the plural elative bussivuoroista after hyötyä. Kaikki hyötyvät paremmista palveluista. = Everyone benefits from better services."],
      ["Kaupunki harkitsee puiston muuttamista ___. (into a car park · pysäköintialue)",["pysäköintialueeksi"],"The ending -ksi marks the result of a change. Tila muutettiin kahvilaksi. = The space was turned into a café."],
      ["Töitä ei aloiteta ennen ensi ___. (autumn · syksy)",["syksyä"],"Ennen takes the partitive. Ennen ensi kesää ehdimme vielä vaikuttaa. = We still have time to influence things before next summer."],
      ["Asukkaiden mielipiteitä ___ verkossa. (are collected · kerätä, passive)",["kerätään"],"Kerätään is present passive. Palautetta kerätään toukokuussa. = Feedback is collected in May."]
    ],
    dialog: "Olet asukas, joka tarvitsee autoa vuorotöiden vuoksi. Kerro, etteivät bussit kulje yövuoron jälkeen. Pyydä puhujaa valitsemaan puiston ja uusien bussivuorojen välillä. Tarkista, huomioiko hän myös oman ryhmänsä ulkopuoliset asukkaat.",
    reply: "Käyttäisin rahat uusiin bussivuoroihin, koska ne auttaisivat sekä opiskelijoita että yötyötä tekeviä ihmisiä. Säilyttäisin silti nykyisen puiston. Voisiko viimeinen bussi lähteä vasta yövuoron päätyttyä?",
    hear: [
      ["Has the removal of the park been approved?","No decision has been made yet","Approval is final","The proposal was permanently rejected","Ei oo vielä päätetty means it has not yet been decided. It leaves both possibilities open."],
      ["How long is feedback still accepted?","Until the end of this week","Until the end of next month","Only until this evening","Tän viikon loppuun asti means through the end of this week."]
    ],
    read: [
      ["What change is under consideration?","Replacing a park with a parking area","Replacing a parking area with a park","Building an underground station","Puiston muuttamista pysäköintialueeksi names the park first and the proposed result second."],
      ["If the plan is approved in spring, when could work start at the earliest?","Next autumn","This spring","Before the end of the current month","Ei aloiteta ennen ensi syksyä rules out starting before next autumn. The month-end deadline concerns feedback."]
    ],
    casual: ["Siitä ei oo vielä päätetty.","Siitä ei ole vielä päätetty.","Oo is the spoken form of ole after ei. Vielä after a negative verb signals not yet."]
  },
  { // Unit 16
    gram: [
      ["Minä ___ kurssille viime kuussa. (signed up · ilmoittautua)",["ilmoittauduin"],"The first-person past has -duin here. Ilmoittauduin ryhmään. = I joined the group."],
      ["Te ___ tunnit verkossa viime viikolla. (organised · järjestää)",["järjestitte"],"Järjestitte marks past time and the plural you. Järjestimme tapaamisen. = We organised a meeting."],
      ["Haluaisin siirtyä ___ ryhmään. (another · toinen)",["toiseen"],"Match the destination ending of ryhmään. Vaihdoin toiseen ryhmään. = I switched to another group."],
      ["Sali on suljettu ___ vuoksi. (renovation · remontti)",["remontin"],"Vuoksi follows the genitive to explain a cause. Tunti peruttiin sairauden vuoksi. = Class was cancelled due to illness."],
      ["Korvaavaa opetusta ei ole ___. (been offered · tarjota)",["tarjottu"],"Ei ole tarjottu is a negative passive perfect. Asiasta ei ole ilmoitettu. = No announcement has been made about it."],
      ["Ryhmämme jatkaa verkossa kesään ___. (until)",["asti","saakka"],"Kesään asti marks the end of a period. Odotan viiteen saakka. = I’ll wait until five."]
    ],
    dialog: "Olet kurssin järjestäjä. Kerro, ettei maksua voi palauttaa verkkotunneista ja että toinen ryhmä on täynnä. Pyydä ehdottamaan kolmatta ratkaisua. Arvioi, selittikö osallistuja ongelman kohteliaasti ja saitteko sovittua jatkosta.",
    reply: "Ilmoittauduin kurssille, koska halusin harjoitella keskustelua kasvotusten. Ymmärrän, ettei maksua voi palauttaa. Voisitteko lisätä minut jonoon ja ilmoittaa, jos paikka vapautuu?",
    hear: [
      ["What happens when the hall reopens next month?","This group continues online until summer","Every group moves back immediately","The course ends the same day","Vaikka signals a contrast. The reopening does not change this group’s plan to continue online."],
      ["What alternative is offered?","Apply to a different group","Switch automatically without applying","Claim a full refund immediately","Toiseen ryhmään voi kyllä hakea means you can apply for another group. Acceptance is not promised."]
    ],
    read: [
      ["Which sessions can qualify for a refund?","Only sessions without replacement teaching","All classes held online","Every session during the renovation","Vain niiltä kerroilta limits refunds to sessions for which no substitute teaching was offered."],
      ["What does the Friday deadline require?","The application must have arrived by Friday","The application must be posted on Friday","The refund must be paid by Friday","Oltava perillä requires arrival. Sending the application on Friday may be too late."]
    ],
    casual: ["Sali aukee ens kuussa.","Sali aukeaa ensi kuussa.","Aukee is a spoken version of aukeaa. Ens shortens ensi, so ens kuussa means next month."]
  }
];


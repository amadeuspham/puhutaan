// Puhutaan • Original unofficial Finnish intermediate-level practice. Each question stores the key before the distractors.
const MOCKS = [
 {
  "read": [
   {
    "text": "Tiedote Rantapolun asukkaille\n\nKevään pihatalkoot pidetään lauantaina säästä riippumatta. Aloitamme yhdeksältä, mutta mukaan saa tulla myöhemminkin. Haravia on runsaasti. Lainaisiko joku sen sijaan kottikärryjä mullan kuljetukseen? Ilmoita siitä minulle viimeistään perjantaina.\n\nTaloyhtiö tarjoaa keittolounaan puolenpäivän aikaan. Keittoa riittää myös niille, jotka eivät jaksa osallistua pihatöihin. Tuothan oman kulhon ja lusikan. Jos et pääse pihalle asti, voimme tuoda annoksen kotiin. Jätä silloin nimesi ja asunnon numerosi kerhohuoneen ovessa olevaan listaan torstaihin mennessä. Terveisin Anja, asukastoimikunta",
    "qs": [
     [
      "Mikä vaikuttaa talkoiden alkamisaikaan?",
      "Aika on sama myös sateella.",
      "Työt alkavat vasta, kun kaikki ovat paikalla.",
      "Aika riippuu lainavälineiden saamisesta.",
      "Säästä riippumatta means whatever the weather. Late arrivals are allowed."
     ],
     [
      "Mistä järjestäjällä on pulaa?",
      "Välineestä, jolla voi siirtää maata",
      "Työkaluista lehtien keräämiseen",
      "Ihmisistä, jotka vievät ruokaa asuntoihin",
      "Kottikärryt are wheelbarrows for moving soil. There are plenty of rakes."
     ],
     [
      "Kenen pitää kirjoittaa nimensä listaan?",
      "Sen, joka haluaa ruoan asuntoonsa",
      "Jokaisen, joka jää lounaalle",
      "Sen, joka tulee paikalle yhdeksän jälkeen",
      "The list follows the offer to bring a portion home. It is not a general sign-up sheet."
     ]
    ]
   },
   {
    "text": "Kuvapaja • Tilauksesi on valmis\n\nHei Mirja! Lähettämäsi kuvat onnistuivat hyvin yhtä lukuun ottamatta. Siitä talvikuvasta, josta toivoit julistetta, tuli isossa koossa epätarkka. Painoimme siitä siksi vain pienen mallikuvan veloituksetta. Jos löydät alkuperäisen kuvan puhelimestasi, lähetä se meille suoraan sähköpostilla. Viestisovelluksen kautta lähetetty kuva on usein liian pieni julisteeseen.\n\nMuut kuvat saat myymälästämme jo tänään. Voit myös odottaa, kunnes juliste valmistuu. Kuvat säilyvät meillä kuukauden. Tilauksen voi noutaa puolestasi toinenkin henkilö, kunhan hän tietää tilausnumeron.",
    "qs": [
     [
      "Mitä talvikuvasta on nyt saatavilla?",
      "Pieni ilmainen vedos",
      "Juliste alennettuun hintaan",
      "Vain sähköinen tiedosto",
      "Pienen mallikuvan veloituksetta describes a small sample at no charge."
     ],
     [
      "Miksi Mirjan kannattaa lähettää kuva uudestaan?",
      "Jotta sen yksityiskohdat näkyisivät suurennoksessa",
      "Koska tilauksesta puuttui talvikuva",
      "Koska aiempi kuva poistetaan tänään",
      "Isossa koossa epätarkka means blurry when enlarged. The original file may improve quality."
     ],
     [
      "Millä ehdolla ystävä voi hakea muut kuvat?",
      "Hänellä on tilauksen tunnus.",
      "Hän tuo mukanaan Mirjan puhelimen.",
      "Hän hakee julisteen samalla kertaa.",
      "Kunhan hän tietää tilausnumeron gives the condition for someone else to collect."
     ]
    ]
   },
   {
    "text": "Kun kyläkauppa vaihtoi paikkaa\n\nVanha kauppa jäi tyhjilleen, kun sen omistaja jäi eläkkeelle. Osa kyläläisistä toivoi, että joku jatkaisi samassa talossa. Uuden yrittäjän Veera Männyn mukaan rakennus olisi kuitenkin pitänyt korjata kokonaan. Hän päätti avata kaupan entisessä koulussa, jonne pääsee pyörätuolillakin helposti.\n\nMuutto herätti ensin vastustusta. Etenkin kylän pohjoispäästä on nyt pitkä matka ostoksille. Mänty ratkaisi ongelman osittain ottamalla käyttöön kauppakassin. Asiakas kertoo ostoslistansa puhelimessa, ja koululaisia kuljettava taksi tuo ostokset iltapäivällä kotitien päähän. Lauantaisin, kun koulu on kiinni, kasseja ei kuljeteta.\n\nYllätys oli, että koulun ruokasaliin avattu kahvila alkoi pian tuottaa enemmän kuin itse kauppa. Sinne poikkeavat myös naapurikunnan asukkaat. Nyt Mänty pohtii, pitäisikö kahvilaan palkata toinen työntekijä.",
    "qs": [
     [
      "Miksi Mänty valitsi koulun vanhan kaupan sijasta?",
      "Vanha kaupparakennus vaati paljon remonttia.",
      "Koulun omistaja tarjosi ilmaista tilaa.",
      "Asukkaat vastustivat vanhan kaupan avaamista.",
      "Olisi pitänyt korjata kokonaan says the old shop would have required a complete renovation."
     ],
     [
      "Mikä kauppakassin käyttöä rajoittaa?",
      "Kuljetus liittyy koululaisten matkoihin.",
      "Ostokset on tilattava verkkokaupasta.",
      "Palvelu on tarkoitettu vain lapsiperheille.",
      "The same taxi carries pupils and groceries, so the bag service stops on Saturday."
     ],
     [
      "Mikä yllätti Männyn?",
      "Kahvilasta tuli kauppaa kannattavampi.",
      "Uutta kauppaa vastustivat naapurikunnan asukkaat.",
      "Koulun tiloihin mahtui vain yksi työntekijä.",
      "Tuottaa enemmän kuin itse kauppa compares the café’s earnings with the shop’s."
     ]
    ]
   },
   {
    "text": "Henkilöstölle • Uusi käytäntö työvuorojen vaihdossa\n\nEnsi maanantaista alkaen työvuoron vaihtamisesta sovitaan edelleen ensin työkaverin kanssa. Tämän jälkeen vaihdon aloittanut työntekijä tekee pyynnön työvuorojärjestelmässä. Molemmille tulee viesti, kun esihenkilö on hyväksynyt muutoksen. Siihen asti noudatetaan alkuperäistä listaa.\n\nJos vuoron alkuun on alle vuorokausi, pyyntö pitää lisäksi ilmoittaa puhelimitse päivystävälle esihenkilölle. Sairastumisesta ilmoitetaan entiseen tapaan suoraan esihenkilölle. Sairastuneen ei tarvitse itse etsiä sijaista.",
    "qs": [
     [
      "Mikä säilyy ennallaan tavallisessa vuoronvaihdossa?",
      "Työntekijät keskustelevat ensin keskenään.",
      "Kumpikin tekee oman pyynnön verkossa.",
      "Esihenkilö valitsee aina vaihtokaverin.",
      "Edelleen ensin työkaverin kanssa identifies the step that stays the same."
     ],
     [
      "Milloin vaihto tulee voimaan?",
      "Kun esihenkilö on antanut luvan",
      "Kun toinen työntekijä suostuu vaihtoon",
      "Kun pyyntö on lähetetty",
      "The original schedule applies until hyväksynyt muutoksen, approval of the change."
     ],
     [
      "Mitä tehdään, jos vaihtoa pyydetään kymmenen tuntia ennen vuoroa?",
      "Pyyntö tehdään järjestelmässä ja siitä soitetaan.",
      "Asiasta riittää ilmoitus vain työkaverille.",
      "Vaihto on silloin kokonaan kielletty.",
      "Alle vuorokausi is less than 24 hours. Lisäksi means a call is required as well."
     ]
    ]
   },
   {
    "text": "Lukijalta • Saako täällä vielä istua?\n\nKun rautatieaseman odotussali uusittiin, katon vuoto saatiin vihdoin korjattua ja valaistuskin parani. Olen silti alkanut odottaa junaani ulkona, satoi tai paistoi. Vanhat penkit nimittäin katosivat. Niiden paikalla on nyt kahvilan pöytiä, joissa saa istua vain, jos ostaa jotakin. Olen kyllä kahvin ystävä, mutta joka aamu en halua siitä maksaa.\n\nYmmärrän yrittäjää, joka maksaa tilasta vuokraa. Hänen tehtävänsä ei ole tarjota kaikille istumapaikkoja. Aseman omistaja voisi kuitenkin siirtää muutaman mainostaulun ja tuoda seinän viereen edes yhden pitkän penkin. Viiden minuutin seisominen ei minua rasita. Kun juna jää talvipakkasella tunniksi matkalle, tilanne on jo toinen. Entä matkustajat, joiden on vaikea pysyä jaloillaan?\n\nPäivittäin junalla",
    "qs": [
     [
      "Mitä kirjoittaja arvostaa remontissa?",
      "Sisällä näkee nyt paremmin.",
      "Istumapaikkoja on entistä enemmän.",
      "Kahvia saa aiempaa halvemmalla.",
      "Valaistuskin parani refers to improved lighting."
     ],
     [
      "Minkä muutoksen kirjoittaja haluaa?",
      "Asemalle tarvitaan maksuttomia istumapaikkoja.",
      "Kahvilan pitäisi lopettaa toimintansa.",
      "Omistajan pitäisi alentaa kahvilan vuokraa.",
      "The proposal is a bench by the wall without needing to buy something."
     ],
     [
      "Miksi kirjoittaja mainitsee pitkän junan myöhästymisen?",
      "Se osoittaa, milloin nykyinen järjestely aiheuttaa ongelmia.",
      "Hän vaatii korvausta omasta matkastaan.",
      "Hän pitää remonttia syynä junien viivästyksiin.",
      "The contrast between five minutes and an hour illustrates the practical problem."
     ]
    ]
   },
   {
    "text": "Poimintoja kesäkurssin palautteesta\n\nLiisa • Uskalsin ilmoittautua melontaan vasta, kun luin, ettei aiempaa kokemusta tarvita. Rannalla käytimme turhan kauan aikaa varusteiden nimiin. Vesillä olisin mieluummin harjoitellut vielä toisenkin kerran sitä, miten kaatuneesta kajakista pääsee ulos.\n\nOskari • Oli mukava kerrata perusasiat pitkän tauon jälkeen. Viimeisenä päivänä tuuli niin kovaa, että vietimme iltapäivän sisällä. Ensin harmitti, mutta kartanlukuharjoituksesta olikin minulle enemmän hyötyä kuin samasta lenkistä kolmatta kertaa.\n\nAila • Ohjaaja jaksoi neuvoa, vaikka kysyin monta kertaa samaa asiaa. Sen sijaan olisin toivonut tietoa päivän pituudesta jo ennen maksamista. Viimeinen bussi lähti juuri, kun saimme kajakit kannettua varastoon.",
    "qs": [
     [
      "Mitä Liisa olisi muuttanut?",
      "Hän olisi käyttänyt enemmän aikaa turvallisuusharjoitukseen vesillä.",
      "Hän olisi opetellut tarkemmin välineiden nimet.",
      "Hän olisi vaatinut osallistujilta aiempaa kokemusta.",
      "Liisa wants to repeat getting out of an overturned kayak."
     ],
     [
      "Miten Oskarin mielipide muuttui?",
      "Hän piti lopulta korvaavaa ohjelmaa hyvänä.",
      "Hän alkoi epäillä ohjaajan taitoja.",
      "Hän olisi lopulta halunnut keskeyttää kurssin.",
      "Ensin harmitti, mutta signals a change from disappointment to appreciation."
     ],
     [
      "Mikä tieto olisi auttanut Ailaa?",
      "Moneltako opetuspäivä päättyy",
      "Miten kajakkia kannetaan",
      "Kuka toimii kurssin ohjaajana",
      "Päivän pituudesta and the missed bus point to the finishing time."
     ]
    ]
   },
   {
    "text": "Naapuruston työkalulainaamo • Kokeilu jatkuu syksyllä\n\nKeväällä asukkaat saivat lainata porakoneita ja muita välineitä yhteisestä varastosta. Lainoja kertyi kolmesataa, vaikka lainaajia oli vain kahdeksankymmentä. Yksi asukas saattoi siis käydä varastolla useita kertoja. Kyselyyn vastanneista lähes kaikki halusivat jatkaa palvelua. Moni kuitenkin kertoi, ettei arkisin ehtinyt palauttaa tavaroita ennen sulkemisaikaa.\n\nSyyskuussa tiistain aukioloa siirretään kaksi tuntia myöhemmäksi. Päivän aukioloaika ei siis pitene. Muina päivinä noudatetaan vanhaa aikataulua. Varastoon harkittiin myös ovikoodia, jotta tavarat voisi palauttaa itse. Ajatuksesta luovuttiin, sillä välineiden kunto halutaan tarkistaa yhdessä lainaajan kanssa.\n\nTavaroiden lainaaminen säilyy maksuttomana. Myöhästyneestä palautuksesta peritään kuitenkin viisi euroa päivältä, ellei lainaaja ole sopinut lisäajasta etukäteen. Laina-aikaa voidaan jatkaa, jos kukaan muu ei ole varannut välinettä.",
    "qs": [
     [
      "Mitä keväällä tapahtui?",
      "Osa ihmisistä lainasi välineitä toistuvasti.",
      "Kolmesataa eri asukasta vastasi kyselyyn.",
      "Jokainen sai lainata vain yhden kerran.",
      "The notice separates 300 loan transactions from 80 borrowers."
     ],
     [
      "Miten tiistain palvelu muuttuu?",
      "Se alkaa ja päättyy myöhemmin.",
      "Se on auki kaksi tuntia pidempään.",
      "Se muuttuu kokonaan itsepalveluksi.",
      "Siirretään and ei siis pitene describe a shift with no increase in hours."
     ],
     [
      "Miten myöhästymismaksun voi välttää, jos tarvitsee työkalua pidempään?",
      "Sopimalla etukäteen jatkosta, jos väline on vapaa",
      "Maksamalla työkaluun liittyvän varausmaksun",
      "Palauttamalla työkalun ilman tarkastusta",
      "Etukäteen means in advance. A later reservation prevents an extension."
     ]
    ]
   }
  ],
  "listen": [
   {
    "text": "Hei, Kaisa tässä. Mä oon jo tuolla urheilukentän laidalla, mut täällä on junnujen peli vielä kesken. Meidän vuoro alkaa vasta puolen tunnin päästä, eli varttia yli seitsemän. Turha sun on siis juosta bussilta. Hei, ja mä huomasin, että sun juomapullo jäi eilen mun autoon. Mulla on se mukana. Voisitko sä napata kotoa sen meidän uuden pallon? Tossa vanhassa ei pysy ilma.",
    "qs": [
     [
      "Miksi Kaisa soittaa?",
      "Kenttää täytyy odottaa.",
      "Hän ei löydä kenttää.",
      "Hän on myöhästynyt bussista.",
      "Peli vielä kesken means the earlier game is still in progress."
     ],
     [
      "Milloin oma harjoitus alkaa?",
      "Kello 19.15",
      "Kello 18.45",
      "Kello 19.45",
      "Varttia yli seitsemän means a quarter past seven."
     ],
     [
      "Mitä kuulijan pitää tuoda?",
      "Uusi pallo",
      "Oma juomapullo",
      "Vanha pumppu",
      "Kaisa has the bottle already. Napata means to grab the new ball."
     ]
    ]
   },
   {
    "text": "Hyvät matkustajat, pieni muutos tämän illan laivamatkaan. Kovan tuulen vuoksi emme voi käyttää Saarenpään satamaa. Saavumme sen sijaan Kotilahteen noin kymmenen minuuttia aikataulusta jäljessä. Laiturin vierestä lähtee bussi Saarenpäähän heti, kun viimeinenkin matkustaja on poistunut laivasta. Kuljetuksesta ei tarvitse maksaa erikseen. Jos oma autonne jäi aamulla Saarenpään sataman pysäköintialueelle, muistakaa jäädä pois jo ensimmäisellä pysäkillä. Bussi jatkaa sen jälkeen keskustaan.",
    "qs": [
     [
      "Mikä muuttuu tuulen vuoksi?",
      "Paikka, johon laiva saapuu",
      "Paikka, josta laiva lähtee",
      "Matkalipun hinta",
      "Emme voi käyttää Saarenpään satamaa explains the change of destination."
     ],
     [
      "Milloin jatkokuljetus lähtee?",
      "Kun kaikki ovat päässeet maihin",
      "Kymmenen minuuttia ennen saapumista",
      "Kun seuraava laiva saapuu",
      "Viimeinenkin matkustaja means even the last passenger has left."
     ],
     [
      "Missä autonsa satamaan jättäneiden kannattaa poistua bussista?",
      "Ensimmäisellä pysäkillä",
      "Keskustan päätepysäkillä",
      "Kotilahden laiturilla",
      "The announcement explicitly says jo ensimmäisellä pysäkillä."
     ]
    ]
   },
   {
    "text": "– Täällä on Pekka. Mä näin teidän ilmoituksen siitä käytetystä ruokapöydästä. Vieläkö se on myynnissä?\n\n– Periaatteessa joo. Yksi ihminen lupasi tulla katsomaan jo eilen, mut sitä ei sitten näkynyt. Eli jos pääset tänään, niin saat viedä saman tien.\n\n– Joo, mä vaan mietin, mahtuuks se mun autoon. Saako siitä jalat irti?\n\n– Saa, ja mulla on tässä sopivat työkalut. Levy on silti melkein kaksi metriä pitkä.\n\n– No sitten mä kysyn naapurilta pakua lainaksi. Onks ne tuolit siinä kuvassa muuten mukana hinnassa?\n\n– Ei kun mä pidän ne itse. Mutta siitä pöydästä saat kympin alennusta, jos haet sen ennen kuutta.",
    "qs": [
     [
      "Mitä eilen tapahtui?",
      "Sovittu kävijä jäi tulematta.",
      "Pöytä vietiin toiseen osoitteeseen.",
      "Pekka kävi katsomassa pöytää.",
      "Sitä ei sitten näkynyt means the expected visitor never appeared."
     ],
     [
      "Miksi Pekka harkitsee naapurin auton lainaamista?",
      "Pöydän kansi vie paljon tilaa.",
      "Hänen autonsa on korjattavana.",
      "Tuoleja on odotettua enemmän.",
      "Levy is the long tabletop. Removing the legs does not shorten it."
     ],
     [
      "Mitä myyjä tarjoaa Pekalle?",
      "Ajoissa noutava maksaa vähemmän.",
      "Tuolit saa pöydän mukana.",
      "Myyjä kuljettaa pöydän kotiin.",
      "Kympin alennusta means a ten-euro discount for collecting before six."
     ]
    ]
   },
   {
    "text": "Täällä puhuu Leena hammasasemalta, hei. Jätän viestin, kun en tavoittanut sinua. Otit aamulla yhteyttä ja kysyit, voisiko perjantain tarkastusta aikaistaa. Nyt meille tuli huomiseksi peruutus puoli kymmeneksi. Pidän ajan sinulle varattuna tänään kahteen asti. Jos sinusta ei siihen mennessä kuulu, annan sen seuraavalle jonossa. Siinä tapauksessa tulet vain perjantaina alkuperäiseen aikaan. Huomaatko vielä, että jos pääset huomenna, vastaanotto onkin toisessa kerroksessa, heti kun nouset portaat, siinä vasemmalla. Perjantaina olemme taas alakerrassa.",
    "qs": [
     [
      "Miksi Leena ottaa yhteyttä?",
      "Toinen asiakas luopui ajastaan.",
      "Perjantain vastaanotto on suljettu.",
      "Asiakas unohti aamun tarkastuksen.",
      "Peruutus means a cancellation created an earlier opening."
     ],
     [
      "Mitä tapahtuu, jos asiakas ei vastaa?",
      "Hänellä on yhä aika perjantaina.",
      "Hän saa ajan huomiseksi.",
      "Molemmat ajat perutaan.",
      "Tulet vain perjantaina alkuperäiseen aikaan keeps the original appointment."
     ],
     [
      "Missä huominen tarkastus tehtäisiin?",
      "Yläkerrassa portaiden vasemmalla puolella",
      "Alakerrassa tavallisessa huoneessa",
      "Alakerrassa portaiden oikealla puolella",
      "Toisessa kerroksessa and vasemmalla refer specifically to tomorrow."
     ]
    ]
   },
   {
    "text": "– Meidän tämän päivän vieraamme on Sanna, joka vaihtoi ravintolatyön puutarha-alaan. Oliko syynä kyllästyminen iltatöihin?\n\n– No, niinhän moni luulee. Itse asiassa tykkäsin iltavuoroista. Mutta kun olin vapaaehtoisena hoitamassa meidän korttelin yhteistä pihaa, aloin odottaa niitä pihapäiviä enemmän kuin mitään muuta. Lopulta laitoin hakemuksen kouluun.\n\n– Kaduttiko päätös koskaan?\n\n– Siinä vaiheessa vähän, kun ensimmäinen kesätyö loppui jo elokuussa eikä syksystä ollut mitään tietoa. Sain sitten talveksi töitä kukkakaupasta. Siellä huomasin, että vanhasta ammatista oli yllättävän paljon apua. Osasin kuunnella ihmistä, joka ei oikein itsekään tiennyt, mitä hän oli tullut ostamaan.",
    "qs": [
     [
      "Mistä Sanna sai ajatuksen vaihtaa ammattia?",
      "Hän innostui oman asuinalueen pihatöistä.",
      "Hän joutui luopumaan iltavuoroista.",
      "Hän sai ravintolan asiakkaalta työtarjouksen.",
      "Aloin odottaa niitä pihapäiviä shows what drew her to gardening."
     ],
     [
      "Mikä sai hänet hetkeksi epäilemään valintaansa?",
      "Jatkotyöstä ei ollut varmuutta.",
      "Opiskelu vei liian monta vuotta.",
      "Kukkakauppa oli liian kaukana.",
      "Syksystä ei ollut mitään tietoa conveys uncertainty after the summer job."
     ],
     [
      "Mistä vanhasta taidosta oli hyötyä kukkakaupassa?",
      "Asiakkaan toiveiden selvittämisestä",
      "Ruoan valmistamisesta juhliin",
      "Työvuorojen suunnittelusta",
      "Osasin kuunnella explains how previous customer service experience helped."
     ]
    ]
   },
   {
    "text": "Tässä paikallisuutiset. Kumpulan pieni uimahalli avataan remontin jälkeen ensi maanantaina, viikkoa aiemmin kuin arvioitiin. Pukuhuoneet ja suihkut on uusittu, mutta suurin muutos jää kävijältä helposti huomaamatta. Altaasta poistuva lämmin vesi lämmittää nyt putkissa kulkevaa kylmää vettä. Kaupunki arvioi, että järjestelmän ansiosta energiaan kuluu jatkossa selvästi vähemmän rahaa. Pääsymaksut säilyvät ainakin tämän vuoden ennallaan. Avajaispäivänä uimaan pääsee maksutta, mutta ruuhkan välttämiseksi jokaisen on varattava tunnin vuoro etukäteen. Aikoja on tarjolla verkossa huomisesta lähtien.",
    "qs": [
     [
      "Mitä uutisessa kerrotaan avajaisista?",
      "Ne ovat odotettua aikaisemmin.",
      "Ne siirtyvät viikolla eteenpäin.",
      "Ne pidetään jo huomenna.",
      "Viikkoa aiemmin kuin arvioitiin means one week earlier than expected."
     ],
     [
      "Mitä uudella järjestelmällä tavoitellaan?",
      "Pienempiä lämmityskuluja",
      "Lyhyempiä suihkujonoja",
      "Suurempaa uima-allasta",
      "The outflow heats incoming water, so less money goes to energy."
     ],
     [
      "Mitä avajaispäivän kävijältä vaaditaan?",
      "Hänen on valittava aika etukäteen.",
      "Hänen pitää ostaa vuosikortti.",
      "Hänen täytyy maksaa tavallinen pääsymaksu.",
      "Maksutta makes the visit free, but varattava requires booking."
     ]
    ]
   },
   {
    "text": "– Hei, onks sulla hetki? Me puhuttiin viimeksi siitä, että muutettais kirjapiirin tapaamiset kokonaan verkkoon. Mä kokeilin sitä ohjelmaa eilen, ja kyllä se toimii. Mut mä en oikein innostu siitä, et istun vielä illallakin koneella.\n\n– Mä taas pääsisin mukaan useammin, jos ei tarvis ajaa keskustaan. Viimeksikin meni puoli tuntia pelkkään parkkipaikan etsimiseen.\n\n– Mitä jos nähtäis joka toinen kerta kasvotusten ja joka toinen kerta etänä? Ja voitais välillä tavata täällä meidän lähiössä. Täällä on kirjastossa se hiljainen huone.\n\n– Se vois sopia. Kysynkö mä muilta, mitä ne ajattelee?\n\n– Kysy vaan. Mä voin sillä aikaa selvittää, pitääkö siitä huoneesta maksaa jotain.",
    "qs": [
     [
      "Miksi ensimmäinen puhuja epäröi?",
      "Hän kaipaa illalla taukoa ruudusta.",
      "Hän ei osaa käyttää ohjelmaa.",
      "Hän ei pidä valituista kirjoista.",
      "Vielä illallakin koneella points to screen fatigue. The program worked."
     ],
     [
      "Mitä ratkaisua keskustelussa ehdotetaan?",
      "Tapaamistapaa vaihdellaan.",
      "Kaikki tapaamiset pidetään keskustassa.",
      "Kirjapiiri kokoontuu puolet harvemmin.",
      "Joka toinen kerta describes alternating formats, not fewer meetings."
     ],
     [
      "Mitä puhujat tekevät seuraavaksi?",
      "He kysyvät ryhmän mielipidettä ja selvittävät tilan hinnan.",
      "He maksavat huoneen ja varaavat sen.",
      "He ilmoittavat muille lopullisen päätöksen.",
      "Kysynkö mä muilta and selvittää refer to two separate follow-up tasks."
     ]
    ]
   }
  ],
  "write": [
   "Lupasit auttaa ystävääsi muutossa lauantaina. Pääset paikalle vasta iltapäivällä. Lähetä hänelle viesti. Selitä, miksi suunnitelmasi muuttui, kerro, miten voit silti auttaa, ja kysy, mitä kannattaa ottaa mukaan.",
   "Kävit ensimmäistä kertaa uuden urheilukeskuksen ohjatulla tunnilla. Verkkosivujen kuvaus ja oma kokemuksesi erosivat toisistaan. Kirjoita palaute keskuksen johtajalle. Kerro, millä tunnilla olit, mikä toimi hyvin ja mikä tuotti vaikeuksia. Ehdota konkreettista muutosta ja pyydä vastausta.",
   "Kirjoita mielipidekirjoitus paikallislehteen. Pitäisikö kaupungin järjestää nuorille enemmän maksuttomia harrastuksia, vaikka muiden palvelujen rahat vähenisivät? Anna tekstille otsikko. Kerro kantasi, perustele se eri näkökulmista ja käytä esimerkkiä. Pohdi myös, kuka hyötyisi ehdotuksestasi ja kuka voisi vastustaa sitä."
  ],
  "speak": [
   {
    "prompt": "Kerro paikasta, jossa vietät mielelläsi vapaa-aikaa. Kuvaile ympäristöä ja kerro, miten löysit paikan. Mitä siellä tavallisesti teet? Miten paikka on muuttunut?",
    "prep": 60,
    "turns": [
     [
      "",
      90
     ]
    ]
   },
   {
    "prompt": "Soitat pyöräkorjaamoon, koska pyöräsi tarvitsee huoltoa. Kerro viasta ja sovi korjauksesta.",
    "prep": 40,
    "turns": [
     [
      "Kallion pyörähuolto, Eero puhelimessa. Miten voin auttaa?",
      15
     ],
     [
      "Milloin sä huomasit tän vian? Miten se vaikuttaa ajamiseen?",
      20
     ],
     [
      "Meillä on seuraava vapaa aika viikon päästä. Käykö se sulle?",
      20
     ],
     [
      "Saat meiltä pyörän lainaan, jos tarvitset. Mitä haluaisit tietää siitä?",
      15
     ],
     [
      "Se maksaa viisi euroa päivältä. Miten tehdään?",
      10
     ]
    ]
   },
   {
    "prompt": "Kahvilassa saat väärän annoksen, ja sinulla on kiire. Selvitä tilanne tarjoilijalle ja ehdota ratkaisua.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Olet löytänyt avaimet talonne pihalta. Jätä naapurin vastaajaan viesti. Kuvaile avaimia ja kerro, mistä ne saa.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Työkaveri on saanut uuden työpaikan. Onnittele häntä, kerro, mitä jäät kaipaamaan, ja ehdota yhteistä tekemistä.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Ystäväsi pyytää sinua lainaamaan rahaa. Et voi lainata. Kieltäydy kohteliaasti, perustele ja tarjoa muuta apua.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Suunnittelet ystävän kanssa retkeä. Vastaa ehdotuksiin ja sovi yksityiskohdista.",
    "prep": 45,
    "turns": [
     [
      "Moi! Mä ajattelin, että lähdettäis viikonloppuna jonnekin ulos. Minne sä haluaisit mennä?",
      15
     ],
     [
      "Mä en oo ennen käyny siellä. Mikä siitä tekee hyvän retkipaikan?",
      20
     ],
     [
      "Huomiseks on luvattu sadetta. Miten siihen kannattais varautua?",
      20
     ],
     [
      "Mä voin tuoda syötävää. Mitä sä otat mukaan?",
      15
     ],
     [
      "Sovitaanko vielä, missä ja monelta nähdään?",
      15
     ]
    ]
   },
   {
    "prompt": "Valitse yksi aihe. A. Pitäisikö kaikkien työpaikkojen tarjota työntekijöille mahdollisuus opiskella työajalla? B. Onko parempi asua kaupungin keskustassa vai sen ulkopuolella? Kerro mielipiteesi, esitä useita perusteluja ja anna esimerkki. Mitä eri mieltä oleva voisi sanoa?",
    "prep": 75,
    "turns": [
     [
      "",
      120
     ]
    ]
   }
  ]
 },
 {
  "read": [
   {
    "text": "Hei kuorolaiset!\n\nTorstain harjoitukset siirtyvät juhlasalista musiikkiluokkaan. Sisään pääsee vain pihan kautta, koska koulun pääovet suljetaan jo kuudelta. Tulethan ajoissa, sillä harjoitusten alettua en kuule ovikelloa pianon äärestä. Jos myöhästyt, lähetä minulle tekstiviesti, niin tulen avaamaan seuraavalla tauolla.\n\nOttakaa mukaan syksyllä saamamme siniset kansiot. Uusia nuotteja ei tällä kertaa tarvitse tulostaa, sillä tilasin ne kaikille valmiiksi. Ensi viikon konsertti alkaa sovitusti kello seitsemän. Meitä tarvitaan paikalla jo puolitoista tuntia aiemmin, jotta ehdimme kokeilla mikrofoneja.\n\nTerveisin kuoronjohtaja Eeva",
    "qs": [
     [
      "Miten harjoituksiin pääsee niiden jo alettua?",
      "Viestillä voi pyytää pääsyä sisään tauolla.",
      "Soittamalla ovikelloa pääsee heti sisään.",
      "Juhlasalin kautta voi tulla milloin vain.",
      "The leader offers to open the door seuraavalla tauolla after receiving a text."
     ],
     [
      "Mitä kuorolaisen on itse huolehdittava mukaan?",
      "Aiemmin saatu kansio",
      "Itse tulostetut uudet nuotit",
      "Oma mikrofoni",
      "Siniset kansiot refers to folders handed out in autumn."
     ],
     [
      "Moneltako kuorolaisten tulee saapua konserttipaikalle?",
      "Kello 17.30",
      "Kello 18.30",
      "Kello 19.00",
      "Puolitoista tuntia aiemmin means 90 minutes before 19.00."
     ]
    ]
   },
   {
    "text": "Kadonneet lähetykset • Vastaus yhteydenottoosi\n\nKiitos viestistäsi. Tarkistin lähetyksen tiedot. Paketti saapui maanantaina oikeaan kaupunkiin, mutta se vietiin vahingossa toiselle puolelle kaupunkia. Järjestelmä lähetti sinulle automaattisesti noutokoodin tähän ensimmäiseen paikkaan. Koodi ei enää toimi, sillä paketti on jo matkalla valitsemaasi toimipisteeseen.\n\nSaat uuden viestin, kun paketti on perillä. Säilytysaika lasketaan vasta uuden viestin saapumisesta. Jos olet silloin jo lähtenyt lomalle, voit pidentää säilytysaikaa kerran maksutta sovelluksen kautta. Toimipisteen työntekijät eivät voi tehdä muutosta puolestasi. Pahoittelen ylimääräistä vaivaa.\n\nYstävällisin terveisin Elina, asiakasneuvoja",
    "qs": [
     [
      "Mikä meni aluksi vikaan?",
      "Lähetys päätyi väärään noutopaikkaan.",
      "Asiakas valitsi väärän kaupungin.",
      "Noutoviesti lähti toiselle asiakkaalle.",
      "Vahingossa toiselle puolelle kaupunkia means the carrier took it across town in error."
     ],
     [
      "Mistä päivästä lähtien paketin noutoaika lasketaan?",
      "Korjatusta ilmoituksesta",
      "Ensimmäisestä noutokoodista",
      "Paketin lähetyspäivästä",
      "Vasta uuden viestin saapumisesta excludes the first code."
     ],
     [
      "Miten asiakas voi saada lisäaikaa?",
      "Hän tekee muutoksen itse sovelluksessa.",
      "Hän pyytää tiskillä työntekijää hoitamaan sen.",
      "Hän jättää vanhan koodin käyttämättä.",
      "Sovelluksen kautta specifies the app. Counter staff cannot make the change."
     ]
    ]
   },
   {
    "text": "Yöbussin matkustajia oli enemmän kuin tilasto kertoi\n\nKun kaupunki harkitsi viimeisen lauantaiyön bussin poistamista, perusteluna oli matkustajien vähäinen määrä. Kuljettaja Pentti Laiho hämmästyi luvuista. Hänen vuoroillaan bussissa oli usein niin täyttä, että osa matkustajista seisoi. Hän pyysi liikennepäällikköä lähtemään mukaan kierrokselle.\n\nKävi ilmi, että lippulaite oli kirjannut puolenyön jälkeen tehdyt matkat sunnuntain ensimmäiselle vuorolle. Virhe ei vaikuttanut asiakkaiden maksuihin. Sen sijaan päättäjille oli syntynyt kuva, että sunnuntaiaamuna töihin kulki valtava joukko ihmisiä ja lauantai-iltana kaikki menivät aikaisin nukkumaan.\n\nUusien laskelmien perusteella yövuoro säilyy ainakin kesän yli. Sunnuntaiaamun vuoroa ei sekään lopeteta, mutta se lähtee jatkossa kaksikymmentä minuuttia aikaisemmin. Näin samalla bussilla ehtivät töihin myös sairaalan aamuvuorolaiset. Ensi syksynä matkustajia lasketaan viikon ajan sekä laitteella että käsin.",
    "qs": [
     [
      "Mikä sai kuljettajan epäilemään tilastoa?",
      "Hänen oma kokemuksensa poikkesi ilmoitetuista määristä.",
      "Osa asiakkaista valitti liian korkeista hinnoista.",
      "Kukaan ei halunnut matkustaa sunnuntaina.",
      "Laiho frequently saw passengers standing, which conflicted with the reported low usage."
     ],
     [
      "Miten laitteen virhe näkyi tiedoissa?",
      "Yhden vuoron matkustajat lisäsivät toisen vuoron lukua.",
      "Matkustajat maksoivat samasta lipusta kahdesti.",
      "Kaikki viikonlopun matkat puuttuivat tilastosta.",
      "Kirjannut ... sunnuntain ensimmäiselle vuorolle means the device assigned trips to a different departure."
     ],
     [
      "Mikä muuttuu jo ennen syksyä?",
      "Aamubussilla pääsee perille entistä aikaisemmin.",
      "Yöbussin tilalle tulee taksi.",
      "Sairaalan työntekijöiden on vaihdettava bussia.",
      "The Sunday morning departure moves 20 minutes earlier."
     ]
    ]
   },
   {
    "text": "Vuokrattavana valoisa kaksio sisäpihan puolella\n\nAsunto vapautuu syyskuun alussa. Vuokra 790 euroa kuukaudessa sisältää lämmityksen ja talon perusnetin. Vesi laskutetaan erikseen mittarin mukaan. Talon pesutuvan käyttö kuuluu vuokraan, mutta saunavuorosta maksetaan pieni kuukausimaksu. Talossa ei ole hissiä. Asunto on kolmannessa kerroksessa.\n\nNykyinen vuokralainen haluaisi jättää keittiön pöydän ja neljä tuolia seuraavalle asukkaalle ilmaiseksi. Jos et tarvitse niitä, hän vie ne pois ennen muuttoa. Pihalla on katettu tila polkupyörille. Autopaikkaa voi hakea taloyhtiöltä, mutta jonossa on tällä hetkellä kuusi asukasta.\n\nYhteisnäyttöä ei järjestetä. Kerro ensimmäisessä viestissäsi lyhyesti itsestäsi ja ehdota kahta sinulle sopivaa aikaa. Pelkkiin kyselyihin asunnon vapaudesta en ehdi vastata.",
    "qs": [
     [
      "Mistä maksetaan käytön mukaan?",
      "Vedestä maksettava summa",
      "Talon perusnetin hinta",
      "Pesutuvan kuukausimaksu",
      "Mittarin mukaan means according to the meter reading."
     ],
     [
      "Mitä kalusteista kerrotaan?",
      "Uusi asukas saa päättää, jäävätkö ne asuntoon.",
      "Pöytä ja tuolit on pakko ostaa vuokralaiselta.",
      "Kalusteet ovat yhteisessä pesutuvassa.",
      "If the new tenant does not need the furniture, the current tenant removes it."
     ],
     [
      "Miten kiinnostuneen kannattaa toimia?",
      "Esitellä itsensä ja ehdottaa näyttöaikoja",
      "Mennä paikalle muiden hakijoiden kanssa",
      "Ilmoittautua ensin autopaikkajonoon",
      "The last paragraph asks for a brief introduction and two possible viewing times."
     ]
    ]
   },
   {
    "text": "Keskustelu • Pitäisikö eväät sallia museossa?\n\nAri • Lähdimme sunnuntaina lasten kanssa näyttelyyn. Olimme ajatelleet viettää museossa koko päivän, mutta kahvilassa ei ollut nuorimmalle mitään sopivaa hänen allergiansa vuoksi. Omia eväitä ei saanut syödä missään sisällä. Ulos sai mennä, mutta takaisin olisi päässyt vain uudella lipulla. Kotimatka alkoi siis jo ennen lounasta.\n\nMeri • Työskentelin aikanaan saman museon siivoojana. Tiedän, miten vaikea murusia on saada pois matoista. Siksi en veisi ruokaa näyttelytilaan. Aulassa sen sijaan on tyhjä nurkka, johon mahtuisi pari pöytää. Niiden alle voisi panna helposti pestävän lattian.\n\nRisto • Merin idea on hyvä. Jos tila ei kuitenkaan riitä, aulasta voisi antaa leiman käteen. Sellaisen sain viime kesänä tiedekeskuksesta. Kävin välissä syömässä puistossa ja palasin samalla lipulla. Kylmällä säällä tästä ei tietysti ole kaikille apua.",
    "qs": [
     [
      "Miksi Arin perhe lähti aikaisin kotiin?",
      "Lapselle ei löytynyt sopivaa ruokailuratkaisua.",
      "Näyttely suljettiin ennen lounasta.",
      "Perheellä ei ollut lupaa poistua museosta.",
      "An allergy, no indoor picnic space and the re-entry fee together cut the visit short."
     ],
     [
      "Mitä Meri ehdottaa?",
      "Erillistä ruokailupaikkaa sisäänkäynnin lähelle",
      "Eväiden sallimista kaikissa näyttelysaleissa",
      "Museon kahvilan mattojen vaihtamista",
      "Aulassa means the entrance hall. Meri rules out eating in the exhibition space."
     ],
     [
      "Mitä ongelmaa Riston vaihtoehto ratkaisisi?",
      "Uudesta sisäänpääsystä ei tarvitsisi maksaa.",
      "Ulkona voisi syödä lämpimässä talvellakin.",
      "Kahvilassa osattaisiin huomioida kaikki allergiat.",
      "A hand stamp allowed him to return samalla lipulla, with the same ticket."
     ]
    ]
   },
   {
    "text": "Työhön tutustumisen päivä pienyrityksissä\n\nHarkitsetko uutta alaa, mutta et ole varma, millaista työ käytännössä on? Aikuiskoulutuskeskus etsii osallistujia kokeiluun, jossa pääset seuraamaan yhden työntekijän päivää. Sinun ei tarvitse olla koulumme opiskelija. Mukaan voi hakea, jos olet täyttänyt kahdeksantoista vuotta etkä ole aiemmin työskennellyt valitsemallasi alalla.\n\nHakemuksessa voi nimetä kaksi kiinnostavaa yritystä. Jos molemmissa on tilaa, sinulle tarjotaan paikkaa ensin mainitusta yrityksestä. Paikkoja ei jaeta nopeuden perusteella. Jos hakijoita on liikaa, valinta tehdään arpomalla hakuajan päätyttyä.\n\nTutustumispäivästä ei saa palkkaa. Yritys tarjoaa lounaan, ja keskus korvaa julkisen liikenteen matkaliput kuittia vastaan. Oman auton käytöstä aiheutuvia kuluja ei korvata.",
    "qs": [
     [
      "Kuka sopii kokeiluun?",
      "Aikuinen, joka haluaa tutustua itselleen uuteen alaan",
      "Alaikäinen, joka on jo töissä samassa yrityksessä",
      "Vain keskuksessa parhaillaan opiskeleva henkilö",
      "The applicant must be 18 or older and new to the selected field. Enrolment is optional."
     ],
     [
      "Miten hakija voi vaikuttaa siihen, mihin hän ensisijaisesti pääsee?",
      "Kirjoittamalla mieluisimman yrityksen ensimmäiseksi",
      "Jättämällä hakemuksen ensimmäisenä päivänä",
      "Lupaamalla tehdä kaksi työpäivää",
      "Ensin mainitusta yrityksestä refers to the order on the application if both have capacity."
     ],
     [
      "Mikä kulu voidaan maksaa osallistujalle takaisin?",
      "Junamatka, josta on tosite",
      "Auton polttoaine työhön tutustuttaessa",
      "Päivän ajalta menetetty palkka",
      "Julkisen liikenteen matkaliput kuittia vastaan covers train tickets with proof of purchase."
     ]
    ]
   },
   {
    "text": "Saisiko olla eilistä leipää?\n\nJoka ilta leipuri Nora Ahola merkitsee vihkoon, mitä hyllylle jäi. Vielä vuosi sitten hän laski vain, montako leipää jäi myymättä. Sitten hän huomasi, ettei pelkkä määrä kertonut, miten seuraavaan päivään kannattaisi varautua. Nykyään hän kirjoittaa muistiin myös sään, lähikoulun lomat ja torin tapahtumat. Sadepäivinä sämpylöitä jää usein yli. Jos taas torilla järjestetään kirpputori, ne loppuvat jo aamulla.\n\nAiemmin Ahola myi päivän viimeiset tuotteet puoleen hintaan juuri ennen sulkemista. Osa asiakkaista oppi odottamaan alennusta, ja päivän normaalihintainen myynti väheni. Nyt edellisen päivän leipiä voi ostaa aamulla omasta korista. Lähikahvila tekee osasta lämpimiä voileipiä. Kahvilalle kelpaavat kuitenkin vain vaaleat leivät.\n\nAholan seuraava tavoite on löytää käyttöä kuivuneelle ruisleivälle. Hän on testannut siitä tehtyä jäätelöä. Maistajat pitivät mausta, mutta moni jätti viimeiset lusikalliset syömättä, koska annos oli niin suuri. Ensi kerralla Ahola aikoo vaihtaa pienempiin kuppeihin.",
    "qs": [
     [
      "Miksi Ahola kerää nykyään aiempaa enemmän tietoja?",
      "Hän haluaa ennakoida eri tuotteiden kysyntää.",
      "Hän suunnittelee siirtävänsä liikkeen torille.",
      "Hän aikoo pitää leipomon kiinni sateella.",
      "The extra details help her predict how many rolls to prepare in different circumstances."
     ],
     [
      "Miksi ilta-alennuksista luovuttiin?",
      "Asiakkaat siirsivät ostoksiaan myöhemmäksi.",
      "Kahvila vaati yksinoikeutta kaikkiin leipiin.",
      "Koulun lomat muuttivat liikkeen aukioloaikoja.",
      "Oppi odottamaan alennusta means customers began waiting for the discount."
     ],
     [
      "Mitä Ahola aikoo muuttaa jäätelökokeilussa?",
      "Annoskokoa",
      "Leivän väriä",
      "Jäätelön makua",
      "Pienempiin kuppeihin means smaller cups. The tasters liked the flavour."
     ]
    ]
   }
  ],
  "listen": [
   {
    "text": "Hei Antti, mä oon nyt tässä sun asunnolla kastelemassa kukkia. Se keittiön iso kasvi on ihan ok, mut parvekkeella on niin kuuma, että mä toin ne pienemmät ruukut sisään. Yhden alla oli vähän vettä. Pyyhin sen pois ja laitoin lautasen alle. Sä pyysit mua käymään taas sunnuntaina, mutta mä lähdenkin silloin mökille. Käyn jo lauantaina illalla, jos se sopii. Laita viestiä vaan siinä tapauksessa, että haluat mun tekevän jotain toisin.",
    "qs": [
     [
      "Miksi soittaja siirsi osan kasveista?",
      "Parvekkeella oli liian lämmin.",
      "Keittiön ikkuna oli rikki.",
      "Ruukut olivat liian suuria.",
      "Niin kuuma gives the reason for bringing the small pots inside."
     ],
     [
      "Milloin soittaja aikoo palata asuntoon?",
      "Lauantai-iltana",
      "Sunnuntaiaamuna",
      "Sunnuntai-iltana",
      "Käyn jo lauantaina changes the original Sunday visit."
     ],
     [
      "Milloin Antin odotetaan vastaavan?",
      "Jos hän haluaa muuttaa suunnitelmaa",
      "Heti kun hän kuulee viestin",
      "Kun hän itse saapuu mökille",
      "Vaan siinä tapauksessa means only under the stated condition."
     ]
    ]
   },
   {
    "text": "– Päivää. Mä tilasin teiltä viime viikolla silmälasit ja sain viestin, että ne voi hakea. Pitäiskö mun varata aika sitä varten?\n\n– Ei tarvitse. Tule vain myymälään. Me katsotaan samalla, että ne istuu oikein. Siinä saattaa mennä vartti, jos joudutaan säätämään sankoja.\n\n– No mä ehtisin tänään vasta viittä vaille kuusi. Eikös teillä ole kuuteen auki?\n\n– Tavallisesti kyllä, mutta meillä on tänään ostosilta ja ovet on auki kahdeksaan. Muistathan ottaa vanhat lasit mukaan, jos haluat nekin puhdistettaviksi. Se kuuluu hintaan.\n\n– Hyvä kun sanoit. Mä haen ne vielä töistä ja tuun sitten.",
    "qs": [
     [
      "Mitä asiakkaan täytyy tehdä ennen uusien lasien hakemista?",
      "Hänen ei tarvitse sopia aikaa etukäteen.",
      "Hänen täytyy maksaa säätö erikseen.",
      "Hänen pitää varata aika verkossa.",
      "Tule vain myymälään invites the customer to walk in."
     ],
     [
      "Miksi asiakas ehtii hyvin tänään?",
      "Liike sulkeutuu tavallista myöhemmin.",
      "Myyjä tuo lasit asiakkaan työpaikalle.",
      "Lasien sovitus on jo tehty.",
      "Ostosilta extends opening until eight instead of six."
     ],
     [
      "Miksi asiakas palaa vielä työpaikalle?",
      "Hän hakee toiset lasinsa puhdistusta varten.",
      "Hän pyytää vapaata loppupäiväksi.",
      "Hänen noutoviestinsä jäi sinne.",
      "Ne refers to the old glasses, which the shop offers to clean."
     ]
    ]
   },
   {
    "text": "Huomenta, tässä lasten uimakoulun ohjaaja. Muistutan vielä huomisen viimeisestä uintikerrasta. Tähän asti vanhemmat ovat seuranneet harjoituksia katsomosta. Huomenna lapset saavatkin näyttää aikuisille vedessä, mitä ovat oppineet, joten ottakaa itsellennekin uimapuku mukaan. Jos joku aikuinen ei halua altaaseen, hän voi toki seurata sivusta. Lopuksi jaamme todistukset kahvion puolella. Viimeksi puhuin eväistä, mutta yhdistys tarjoaakin kaikille mehua ja hedelmiä. Tavataan pukuhuoneen ovella kuten ennenkin.",
    "qs": [
     [
      "Mitä erilaista huomenna on?",
      "Vanhemmat voivat osallistua altaassa.",
      "Lapset seuraavat opetusta katsomosta.",
      "Harjoitukset pidetään toisessa uimahallissa.",
      "Adults are invited into the water with the children."
     ],
     [
      "Mitä aikuinen voi tehdä, jos hän ei halua uida?",
      "Katsoa harjoitusta altaan ulkopuolelta",
      "Hakea todistuksen etukäteen",
      "Siirtää lapsen tunnin toiseen päivään",
      "Voi toki seurata sivusta makes swimming optional for adults."
     ],
     [
      "Mitä perheiden ei tarvitse itse järjestää?",
      "Pientä syötävää ja juotavaa",
      "Lasten uima-asuja",
      "Matkaa uimahalliin",
      "Yhdistys tarjoaakin means the association will provide refreshments after all."
     ]
    ]
   },
   {
    "text": "– Meidän talon väki on tänä kesänä kokeillut yhteistä kasvimaata. Jari, mitä kaikkea te kasvatitte?\n\n– No perunaa alun perin piti laittaa, mutta maa oli niin kovaa, että päädyttiin rakentamaan laatikot ja ostettiin niihin multaa. Porkkanat onnistui ihan hyvin. Herneistä ei ehditty itse maistaa juuri mitään, kun linnut oli meitä nopeampia.\n\n– Oliko töitä vaikea jakaa?\n\n– Heinäkuu mietitytti. Kaikki tuntui lähtevän lomalle samaan aikaan. Sitten yksi meistä ehdotti, että pyydetään viereisen palvelutalon asukkaita mukaan. He kastelivat kasvit aamuisin, ja me hoidettiin loput illalla.\n\n– Entä ensi vuonna?\n\n– Laatikot on jo valmiina. Nyt pitäis vaan keksiä, miten suojataan ne herneet.",
    "qs": [
     [
      "Miksi viljely aloitettiin laatikoissa?",
      "Alueen omaa maata oli hankala käsitellä.",
      "Naapurit eivät antaneet istuttaa perunaa.",
      "Laatikot estivät lintuja pääsemästä kasveihin.",
      "Maa oli niin kovaa explains why the group bought soil and built boxes."
     ],
     [
      "Mistä Jari oli etukäteen huolissaan?",
      "Löytyykö lomien aikana tarpeeksi hoitajia?",
      "Ehtivätkö porkkanat kauppaan asti?",
      "Saavatko asukkaat käyttää aamulla vettä?",
      "Heinäkuu mietitytti introduces concern over simultaneous holidays."
     ],
     [
      "Mitä halutaan parantaa seuraavana kesänä?",
      "Herneet halutaan saada omaan käyttöön.",
      "Kaikki laatikot aiotaan rakentaa uudelleen.",
      "Kasvimaa siirretään palvelutaloon.",
      "The birds took most peas. Jari wants to protect the next crop."
     ]
    ]
   },
   {
    "text": "Täällä Liikuntatalon asiakaspalvelu. Tällä viikolla saimme useita kysymyksiä uudesta kulkukortista. Jos sinulla on voimassa oleva kymmenen kerran kortti, voit käyttää loput käynnit entiseen tapaan. Kun ostat seuraavan sarjan, vaihdamme vanhan kortin uuteen maksutta. Älä siis heitä sitä roskiin. Jos kortti on jo kadonnut, uudesta kortista veloitetaan neljä euroa. Kadonneelle kortille jääneet käyttökerrat voimme siirtää, jos kortti on hankittu omalla nimelläsi. Aiemmin ilmoitimme, että vaihto onnistuu vain kassalla. Nyt myös uimahallin neuvonta palvelee tässä asiassa.",
    "qs": [
     [
      "Milloin vanha kortti suositellaan vaihtamaan?",
      "Uutta käyntisarjaa ostettaessa",
      "Ennen seuraavaa harjoitusta",
      "Viimeistään kuluvan viikon lopussa",
      "Kun ostat seuraavan sarjan gives the intended time."
     ],
     [
      "Millä ehdolla kadonneen kortin käynnit voidaan pelastaa?",
      "Kortti on ollut henkilökohtainen.",
      "Korttia ei ole käytetty vielä kertaakaan.",
      "Kortin omistaja ostaa vuosijäsenyyden.",
      "Omalla nimelläsi means registered in your own name."
     ],
     [
      "Mikä aiemmin annetussa tiedossa muuttui?",
      "Kortin voi vaihtaa useammassa paikassa.",
      "Kadonneen kortin tilalle saa uuden maksutta.",
      "Vanhan kortin käyttäminen loppuu heti.",
      "Nyt myös uimahallin neuvonta adds a second service point."
     ]
    ]
   },
   {
    "text": "– Moi Noora. Onks sulla vielä se ompelukone, jonka sait mummolta?\n\n– Joo, mutta mä vein sen huoltoon. Se jätti välillä pistoja väliin. Mitä sun piti ommella?\n\n– Verhot uuteen asuntoon. Mä ostin valmiit, mut ne laahaa lattiaa pitkin. Viikonloppuna olis jo vieraita tulossa.\n\n– Mä en usko, että saan konetta siihen mennessä. Mut hei, käythän sä tänään keskustassa? Kangaskaupasta saa sellasta nauhaa, jonka voi silittää kankaan väliin. Sillä saa kätevästi lyhennettyä verhot.\n\n– Pitääkö niitä leikata? Mä haluaisin käyttää niitä vielä seuraavassakin kodissa.\n\n– Ei tarvii. Jos et halua tehdä mitään pysyvää, niin mulla on myös sellasia pieniä klipsejä. Ne on helppo ottaa irti.\n\n– No tuo mieluummin ne. Nähdäänkö illalla?",
    "qs": [
     [
      "Miksi ompelukonetta ei voi heti lainata?",
      "Se on korjattavana.",
      "Noora on antanut sen isoäidilleen.",
      "Sitä tarvitaan viikonloppuna juhlissa.",
      "Vein sen huoltoon means the machine is being serviced."
     ],
     [
      "Mikä verhoissa on vikana?",
      "Ne ovat liian pitkät.",
      "Niihin on tullut reikiä.",
      "Ne ovat väärän väriset.",
      "Laahaa lattiaa pitkin means dragging on the floor."
     ],
     [
      "Miksi soittaja valitsee lopulta klipsit?",
      "Ne saa myöhemmin helposti pois.",
      "Niillä voi leikata kangasta.",
      "Niiden avulla verhoja voi pidentää pysyvästi.",
      "The caller wants to reuse the curtains. Helppo ottaa irti suggests a reversible solution."
     ]
    ]
   },
   {
    "text": "Hyvää iltapäivää. Tänään liikenneohjelmassamme kuultiin kolme erilaista kokemusta koulukadun kokeilusta. Kadun läpi ei siis saa ajaa autolla arkiaamuisin kahdeksan ja yhdeksän välillä. Asukkaat pääsevät omiin pihoihinsa kuten ennenkin. Moni huoltaja kertoi, että lapset uskaltavat nyt pyöräillä kouluun yksin. Lähikaupan omistaja taas on joutunut siirtämään tavarantoimitukset aamuseitsemään, mikä tietää hänelle entistä aikaisempaa herätystä. Eräs kuuntelija huomautti, että ongelma on vain siirtynyt viereiselle kadulle. Siellä vanhemmat pysäyttävät autonsa keskelle tietä ja päästävät lapset ulos. Kaupunki aikoo nyt merkitä urheilukentän viereen alueen, jonne lapsen voi jättää turvallisesti. Kokeilun jatkosta päätetään vasta joulun jälkeen.",
    "qs": [
     [
      "Mikä on asukkaille yhä mahdollista arkiaamuisin?",
      "He voivat ajaa kotipihaansa.",
      "He voivat käyttää katua läpiajoon.",
      "He voivat pysäköidä keskelle tietä.",
      "The restriction is on through traffic. Residents retain access to their yards."
     ],
     [
      "Miten järjestely on vaikuttanut kauppiaaseen?",
      "Hän joutuu aloittamaan päivän aiemmin.",
      "Hän saa nyt tilaukset vasta illalla.",
      "Hän on menettänyt kaikki aamun asiakkaat.",
      "Deliveries now arrive at seven, causing an earlier start."
     ],
     [
      "Mihin kaupunki etsii ratkaisua urheilukentän avulla?",
      "Lasten jättämiseen autosta koulun lähellä",
      "Koulun pyöräpaikkojen puutteeseen",
      "Kaupan jakeluautojen pysäköintiin illalla",
      "Jättää turvallisesti refers to drivers dropping children off safely."
     ]
    ]
   }
  ],
  "write": [
   "Ystäväsi tulee ensimmäistä kertaa käymään kotonasi. Et pääse häntä vastaan asemalle. Kirjoita hänelle viesti. Anna selkeät ohjeet perille, varoita yhdestä mahdollisesta ongelmasta ja kerro, miten sinuun saa yhteyden.",
   "Olet ilmoittautunut iltakurssille. Työaikasi muuttui yllättäen kesken kurssin. Kirjoita sähköposti opiston toimistoon. Kerro, mistä kurssista on kyse ja miten tilanteesi muuttui. Ehdota kahta tapaa jatkaa opiskelua. Kysy vielä, miten muutos vaikuttaa kurssimaksuun.",
   "Kaupungin verkkolehti pyytää lukijoiden mielipiteitä siitä, pitäisikö julkisen liikenteen olla maksutonta kaikille asukkaille. Kirjoita otsikoitu mielipideteksti. Ota kantaa, kuvaile vaikutuksia ihmisten arkeen ja pohdi, miten kustannukset voitaisiin kattaa. Käytä esimerkkejä."
  ],
  "speak": [
   {
    "prompt": "Kerro jostakin taidosta, jonka opit aikuisena. Miksi halusit oppia sen? Miten harjoittelit ja mikä tuntui vaikealta? Missä tilanteissa käytät taitoasi nykyään?",
    "prep": 60,
    "turns": [
     [
      "",
      90
     ]
    ]
   },
   {
    "prompt": "Olet kaupassa palauttamassa lahjaksi saamaasi tuotetta. Kerro, mikä siinä on vikana, ja vastaa myyjän kysymyksiin.",
    "prep": 40,
    "turns": [
     [
      "Hei, miten voin auttaa?",
      15
     ],
     [
      "Milloin tämä ostettiin ja mistä myymälästä?",
      20
     ],
     [
      "Onko teillä kuittia mukana? Jos ei ole, miten voisimme selvittää ostopäivän?",
      20
     ],
     [
      "Samaa tuotetta ei enää ole. Mitä mieltä olisitte lahjakortista?",
      15
     ],
     [
      "Sovitaan näin. Haluatteko vielä kysyä jotain?",
      10
     ]
    ]
   },
   {
    "prompt": "Soita työpaikallesi. Olet jäänyt jumiin hissiin ja myöhästyt tärkeästä kokouksesta. Kerro tilanteesta ja anna toimintaohje.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Naapurisi soittaa musiikkia kovaa keskellä päivää. Sinun pitäisi keskittyä kotona. Pyydä ystävällisesti muutosta ja perustele pyyntösi.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Sinulle tarjotaan tilaisuutta pitää puhe ystäväsi häissä. Ota tarjous vastaan ja kysy kaksi asiaa tilaisuudesta.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Olet kampaajalla. Lopputulos on erilainen kuin sovitte. Kuvaile ongelmaa ja ehdota, mitä asialle voisi tehdä.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Keskustelet työkaverin kanssa yhteisestä lounastauosta. Sovittakaa yhteen erilaiset tarpeenne.",
    "prep": 45,
    "turns": [
     [
      "Mä haluaisin syödä tänään jossain muualla kuin työpaikan ruokalassa. Miltä kuulostaa?",
      15
     ],
     [
      "Mä en oikein tunne näitä ravintoloita. Mitä paikkaa suosittelet ja miksi?",
      20
     ],
     [
      "Mä yritän säästää rahaa. Löytyiskö vähän edullisempi vaihtoehto?",
      20
     ],
     [
      "Entäs muut, kysytäänkö heitäkin mukaan?",
      15
     ],
     [
      "Mulla on palaveri yhdeltä. Milloin lähdetään ja miten mennään?",
      15
     ]
    ]
   },
   {
    "prompt": "Valitse yksi aihe. A. Onko käytetyn tavaran ostaminen parempi valinta kuin uuden? B. Pitäisikö työpäivä voida aloittaa itselle sopivaan aikaan? Kerro mielipiteesi ja perustele se. Kuvaile tilannetta, jossa toinen ratkaisu voisi toimia paremmin.",
    "prep": 75,
    "turns": [
     [
      "",
      120
     ]
    ]
   }
  ]
 },
 {
  "read": [
   {
    "text": "Hei opiskelijat!\n\nLupasin palauttaa viime viikon tehtävät tämän aamun tunnilla, mutta osa niistä jäi minulta lukematta. Saatte kaikki palautteenne perjantaihin mennessä sähköiseen oppimisympäristöön. Järjestelmä lähettää teille automaattisen viestin, kun palaute on luettavissa. Vastatkaa suoraan minulle, jos jokin kommentti jää epäselväksi. Automaattiviestiin lähetetyt vastaukset eivät tule perille.\n\nEnsi tiistaina tapaamme luokan sijasta torin laidalla vanhan pankin portailla. Teemme pareittain haastatteluja lähialueen yrittäjille. Keksikää kumpikin etukäteen kaksi kysymystä. Niiden ei tarvitse liittyä yrittäjän työhön. Tärkeintä on saada toinen kertomaan jotakin omasta arjestaan.\n\nNähdään! Marita",
    "qs": [
     [
      "Miksi tehtäviä ei palautettu aamulla?",
      "Opettaja ei ollut tarkistanut niitä kaikkia.",
      "Oppimisympäristö ei lähettänyt viestejä.",
      "Kaikki opiskelijat eivät olleet paikalla.",
      "Osa niistä jäi minulta lukematta means the teacher had yet to read some assignments."
     ],
     [
      "Mitä opiskelija tekee, jos hän ei ymmärrä palautetta?",
      "Hän lähettää opettajalle oman viestin.",
      "Hän vastaa saamaansa automaattiviestiin.",
      "Hän odottaa seuraavaa palautekierrosta.",
      "Suoraan minulle directs questions to Marita herself."
     ],
     [
      "Mitä parin pitää tehdä ennen tiistaita?",
      "Molemmat valmistelevat omat kysymyksensä.",
      "He sopivat pankin kanssa haastatteluajasta.",
      "He tutustuvat yrittäjän ammattiin kirjallisesti.",
      "Kumpikin ... kaksi kysymystä means each partner prepares two questions."
     ]
    ]
   },
   {
    "text": "Harjukylän vaihtotori • Lastenvaatteiden vaihtopäivä sunnuntaina\n\nLajittele pieneksi jääneet, puhtaat ja ehjät vaatteet valmiiksi koon mukaan. Ota mukaasi korkeintaan yksi kassillinen. Kenkiä emme tällä kertaa ota vastaan, sillä viime vuonna niille varattu hylly kaatui kesken tapahtuman. Sukkia ja pipoja saa tuoda.\n\nOvet avautuvat tuojille kymmeneltä ja muille kävijöille yhdeltätoista. Sisäänpääsy on kaikille vapaa. Jos et tuo mitään vaihdettavaa, saat valita korkeintaan kolme vaatetta. Viimeisen puolen tunnin aikana, kello 13.30 alkaen, rajoitus ei enää koske ketään. Loput vaatteet lahjoitetaan perhekeskukselle, joten älä tuo vaihtoon mitään sellaista, minkä haluat illalla takaisin.",
    "qs": [
     [
      "Mitä tavaroita järjestäjät pyytävät jättämään kotiin?",
      "Lasten jalkineita",
      "Pieniä päähineitä",
      "Koon mukaan lajiteltuja housuja",
      "Kenkiä emme ... ota vastaan excludes shoes. Hats are welcome."
     ],
     [
      "Mitä voi tehdä kello 11.30, vaikka ei ole tuonut mitään?",
      "Ottaa kolme vaatetta maksutta",
      "Valita niin monta vaatetta kuin haluaa",
      "Päästä sisään vain pääsymaksua vastaan",
      "Between eleven and half past one, visitors without contributions may take up to three items for free."
     ],
     [
      "Mitä päivän päättyessä tapahtuu?",
      "Jäljelle jääneet vaatteet annetaan eteenpäin.",
      "Kaikkien täytyy hakea omat tavaransa.",
      "Perhekeskus ostaa loput vaatteet.",
      "Lahjoitetaan means donated, without payment."
     ]
    ]
   },
   {
    "text": "Yhden kuvan takana on monta aamua\n\nValokuvaaja Ella Kivi on tullut tunnetuksi kotikaupunkinsa sumuisista katukuvista. Hänen kuvissaan kadut näyttävät tyhjiltä, vaikka keskustassa kulkee tavallisesti paljon ihmisiä. Kivi ei poista kuviin osuneita jalankulkijoita tietokoneella. Hän lähtee liikkeelle silloin, kun aamuvuoroon menevät ovat jo töissä ja kaupat eivät ole vielä auenneet. Jos joku osuu kohdalle, Kivi saattaa jäädä juttelemaan ja palata paikalle seuraavana päivänä.\n\nKivi alkoi kuvata kotikaupunkiaan muutettuaan ulkomailta takaisin lapsuutensa maisemiin. Hän halusi aluksi tallentaa kaiken, mikä oli muuttunut hänen poissa ollessaan. Vanhoja perhekuvia katsellessaan hän kuitenkin huomasi etsivänsä niistä juuri niitä portteja ja kiviseiniä, jotka olivat yhä paikoillaan. Niistä tuli hänen näyttelynsä pääaihe.\n\nNäyttelyssä jokaisen valokuvan vieressä on tyhjä kehys. Kävijät saavat kirjoittaa sen sisään omia muistojaan kuvassa näkyvästä paikasta. Ensimmäisen viikon jälkeen Kivi joutui jo hankkimaan lisää paperia. Hän aikoo koota tarinoista pienen kirjan, jos kirjoittajat antavat siihen luvan.",
    "qs": [
     [
      "Miten Kivi saa kadut näyttämään autioilta?",
      "Hän valitsee kuvaushetken tarkasti.",
      "Hän pyytää kauppoja sulkemaan ovensa.",
      "Hän muokkaa ihmiset pois kuvista.",
      "The quiet period between the start of early shifts and shops opening is intentional."
     ],
     [
      "Miten näyttelyn aihe vaihtui?",
      "Muutosten sijasta keskeisiksi nousivat säilyneet paikat.",
      "Kotimaan sijasta hän alkoi kuvata ulkomaita.",
      "Tyhjien katujen tilalle tuli perheiden muotokuvia.",
      "Yhä paikoillaan contrasts features still present with the changes she first intended to document."
     ],
     [
      "Mitä kirjan toteutuminen edellyttää?",
      "Tarinoiden kirjoittajien suostumusta",
      "Kaupungin lupaa uusien kuvien ottamiseen",
      "Vanhojen perhekuvien löytämistä",
      "Jos kirjoittajat antavat siihen luvan makes permission a condition."
     ]
    ]
   },
   {
    "text": "Hyvä verkkokaupan asiakas\n\nOlemme saaneet palautetta, että viikon ruokalista vaihtuu verkkokaupassamme liian myöhään. Tähän asti maanantain uutuudet ovat näkyneet vasta sunnuntai-iltana. Ensi viikosta lähtien seuraavan viikon ateriat julkaistaan jo keskiviikkona. Näin samalla kertaa voi tilata ruokia kahdelle viikolle. Toimitus on silti valittava kummallekin viikolle erikseen.\n\nJos jokin raaka-aine loppuu, emme enää vaihda ateriaa automaattisesti toiseen. Saat puhelimeesi ehdotuksen uudesta annoksesta. Vahvista muutos tekstiviestillä kahden tunnin kuluessa. Jos et vastaa ajoissa, puuttuvan aterian hinta vähennetään laskusta. Mahdollinen alennus säilyy, vaikka tilauksen arvo laskisi tämän takia alle alennukseen vaadittavan rajan.",
    "qs": [
     [
      "Mitä keskiviikkona voi jatkossa tehdä?",
      "Valita jo seuraavan viikon aterioita",
      "Saada kahden viikon ostokset yhdellä kuljetuksella",
      "Tilata ainoastaan saman viikon uutuuksia",
      "Seuraavan viikon ateriat julkaistaan jo keskiviikkona moves the menu release earlier."
     ],
     [
      "Mitä tehdään, jos asiakas ei hyväksy ehdotusta määräajassa?",
      "Häneltä ei peritä maksua puuttuvasta annoksesta.",
      "Hänelle toimitetaan ehdotettu annos.",
      "Koko tilaus perutaan.",
      "Hinta vähennetään laskusta means the missing meal is deducted from the bill."
     ],
     [
      "Miten muutos voi vaikuttaa aiemmin saatuun alennukseen?",
      "Asiakas saa pitää alennuksensa.",
      "Alennus siirtyy seuraavalle viikolle.",
      "Alennus poistuu aina summan pienentyessä.",
      "Säilyy, vaikka means the discount stays even if the total falls below the usual limit."
     ]
    ]
   },
   {
    "text": "Kuka vastaa, kun puhelin soi?\n\nPienessä ohjelmistoyrityksessä kokeiltiin kuukauden ajan rauhallisia aamupäiviä. Aamuyhdeksästä yhteentoista työntekijät saivat sulkea viestipalvelun ja keskittyä kesken oleviin tehtäviin. Yksi työntekijä vastasi vuorollaan asiakkaiden puheluihin ja välitti muille vain kiireelliset asiat.\n\nKokeilun jälkeen moni kertoi saaneensa aamulla aiempaa enemmän aikaan. Kahdelle uudelle työntekijälle järjestely oli silti hankala. He joutuivat joskus odottamaan yksinkertaista neuvoa niin kauan, etteivät päässeet työssään eteenpäin. Asiakkaat puolestaan kiittivät sitä, että sama henkilö hoiti heidän asiaansa koko aamun.\n\nSeuraavaksi yritys kokeilee mallia, jossa päivystäjällä on työpari. Toinen keskittyy asiakkaisiin, toinen vastaa työkavereiden kysymyksiin. Henkilöstö toivoi, että tehtävät vaihtuisivat päivittäin. Yrityksen johtaja olisi halunnut jakaa vuorot viikoksi kerrallaan, mutta päätti kuitenkin kokeilla työntekijöiden ehdotusta ensin.",
    "qs": [
     [
      "Mitä työntekijät saattoivat tehdä aamupäivän aikana?",
      "Pitää tauon tavallisten viestien seuraamisesta",
      "Siirtää kaikki asiakaspuhelut iltapäivään",
      "Aloittaa työpäivänsä vasta yhdeltätoista",
      "Saivat sulkea viestipalvelun means they were allowed to turn off messaging."
     ],
     [
      "Keille kokeilu aiheutti ongelmia ja miksi?",
      "Vähän aikaa talossa olleille, koska apua sai odottaa",
      "Asiakkaille, koska puhelimeen vastasi aina eri henkilö",
      "Johtajalle, koska kukaan ei hoitanut kiireellisiä asioita",
      "Kahdelle uudelle työntekijälle identifies two new employees awaiting advice."
     ],
     [
      "Mikä järjestely testataan seuraavaksi?",
      "Kaksi työntekijää päivystää ja vuorot vaihtuvat päivittäin.",
      "Yksi ihminen hoitaa kaikki kysymykset viikon kerrallaan.",
      "Jokainen vastaa asiakkaiden ja työkaverien kysymyksiin yhtä aikaa.",
      "A pair splits customer and colleague questions, and staff get their preferred daily rotation first."
     ]
    ]
   },
   {
    "text": "Saaristopolun reittiohje • Lue ennen lähtöä\n\nKoko kierros on kahdeksan kilometriä pitkä. Jos kuljet lasten kanssa, suosittelemme lähtöä sataman pysäköintialueelta. Sieltä ensimmäiselle näköalapaikalle on leveä ja melko tasainen tie. Näköalapaikan jälkeen polku muuttuu kiviseksi. Vaunujen kanssa kannattaa palata samaa tietä takaisin. Lyhyen vaihtoehdon pituus on yhteensä kolme kilometriä.\n\nViime viikon myrsky rikkoi sillan reitin pohjoisosassa. Sillan korjauksen ajaksi on merkitty keltaisilla nauhoilla kiertotie. Se pidentää täyttä kierrosta noin kilometrillä. Lyhyeen reittiin korjauksella ei ole vaikutusta. Aiemmasta tiedosta poiketen sillan vieressä oleva nuotiopaikka on toistaiseksi suljettu. Sataman kahvila on auki viikonloppuisin myös talvella.",
    "qs": [
     [
      "Mitä lastenvaunujen kanssa liikkuville suositellaan?",
      "Paluuta näköalapaikalta tuloreittiä pitkin",
      "Koko kierroksen aloittamista pohjoisesta",
      "Pysäköintiä sillan viereen",
      "Palata samaa tietä takaisin avoids the rocky continuation."
     ],
     [
      "Kuinka pitkä täysi kierros on nyt suunnilleen?",
      "Yhdeksän kilometriä",
      "Kahdeksan kilometriä",
      "Neljä kilometriä",
      "The detour adds one kilometre to the normal eight. It does not change the short route."
     ],
     [
      "Mikä tieto on korjattu aikaisemmasta ilmoituksesta?",
      "Tulentekopaikkaa ei voi tällä hetkellä käyttää.",
      "Kahvila ei ole talvella lainkaan auki.",
      "Kiertotie on merkitty sinisellä värillä.",
      "Aiemmasta tiedosta poiketen introduces the updated closure of the fire site."
     ]
    ]
   },
   {
    "text": "Pääkirjoitus • Kun palvelu mahtuu taskuun\n\nKunnassa kokeiltiin viime talvena sovellusta, jonka avulla asukas voi ilmoittaa liukkaasta jalkakäytävästä suoraan kunnossapidolle. Kuva ja sijainti lähtevät samalla kertaa. Ennen asukkaan piti osata kertoa puhelimessa, kummalla puolella pitkää katua vaarallinen kohta oli. Sovelluksen avulla hiekoitusauto löysi perille usein entistä nopeammin.\n\nHyvästä alusta innostuneena kunta suunnittelee nyt puhelinpalvelun sulkemista. Päätöstä perustellaan sillä, että vain joka kymmenes ilmoitus tuli viime talvena puhelimitse. Luvusta puuttuu kuitenkin yksi tärkeä tieto. Puhelimeen vastattiin vain arkisin pari tuntia aamulla, kun taas sovellusta saattoi käyttää mihin aikaan tahansa. Näillä ehdoilla eri palvelujen suosiota on hankala verrata.\n\nOn myös syytä kysyä, kuka kärsii eniten liukkaasta kadusta. Vanha ihminen, joka ei käytä älypuhelinta, saattaa huomata ongelman ensimmäisenä. Hänelläkin pitää olla keino ilmoittaa vaarasta. Ennen lopullista päätöstä kunnan olisi kokeiltava puhelinpalvelua pidemmillä aukioloajoilla ja kysyttävä asukkailta, miten he mieluiten ottavat yhteyttä.",
    "qs": [
     [
      "Mitä etua sovelluksesta oli?",
      "Vaarallinen kohta löytyi helpommin.",
      "Kaikki kadut voitiin pitää koko talven kuivina.",
      "Ilmoitusta varten ei tarvittu enää sijaintitietoa.",
      "The location accompanies the photo, helping the gritting truck find the right spot."
     ],
     [
      "Miksi kirjoittaja suhtautuu ilmoitusmääriin varauksella?",
      "Palvelut olivat käytettävissä hyvin eri aikoina.",
      "Puhelimitse tehdyt ilmoitukset laskettiin kahdesti.",
      "Sovellusta kokeiltiin vain yhdellä kadulla.",
      "The author contrasts a short weekday phone window with all-day app access."
     ],
     [
      "Mitä kirjoittaja ensisijaisesti ehdottaa?",
      "Puhelinasiointia pitää kokeilla pidempinä palveluaikoina ennen ratkaisua.",
      "Sovelluksen käytöstä täytyy luopua heti.",
      "Kunta voi päättää asiasta pelkkien nykyisten lukujen perusteella.",
      "Ennen lopullista päätöstä introduces a broader trial and resident feedback."
     ]
    ]
   }
  ],
  "listen": [
   {
    "text": "Tässä Arto yläkerrasta, moi. Mä taidan olla sulle yhden pyykkivuoron velkaa. Mä katoin kalenterista väärää viikkoa ja laitoin jo lakanat koneeseen ennen kuin tajusin, että tää onkin sun vuoro. Kone pysähtyy noin kahdenkymmenen minuutin päästä. Jos sä et ehdi enää tänään pestä omia pyykkejä, niin ota mun huominen aamuvuoro. Mä oon töissä joka tapauksessa. Mä käyn ite siirtämässä lakanat kuivumaan heti, kun kone on valmis. Anteeks vielä!",
    "qs": [
     [
      "Mikä aiheutti sekaannuksen?",
      "Arto luki aikataulua väärästä kohdasta.",
      "Kone pysähtyi kesken ohjelman.",
      "Naapuri oli muuttanut varaustaan.",
      "Väärää viikkoa identifies a calendar error."
     ],
     [
      "Mitä Arto tarjoaa naapurille?",
      "Omaa pesuaikaansa seuraavana aamuna",
      "Apua naapurin lakanoiden ostamiseen",
      "Mahdollisuutta pestä töissä",
      "Ota mun huominen aamuvuoro offers the next morning’s slot."
     ],
     [
      "Mitä Arto aikoo tehdä itse?",
      "Viedä omat lakanansa kuivumaan",
      "Pestä naapurin pyykit illalla",
      "Korjata pesukoneen",
      "Ite is the spoken form of itse. Arto will move the sheets to dry."
     ]
    ]
   },
   {
    "text": "– Hei, mä sain eilen teiltä kutsun työhaastatteluun. Kiitos siitä. Viestissä luki, että haastattelu on keskiviikkona aamupäivällä teidän toimistolla. Mä oon siihen aikaan vielä junassa matkalla takaisin kotiin. Onnistuisiko se saman päivän iltapäivällä?\n\n– Katsotaanpa. Meillä on vapaa aika puoli kolmelta, mutta silloin haastattelija on jo toisella paikkakunnalla. Sopisiko teille videopuhelu?\n\n– Se sopis hyvin. Tarviiko mun toimittaa työtodistukset etukäteen?\n\n– Ei vielä tässä vaiheessa. Mutta laittaisitteko meille linkin siihen työnäytteeseen, josta mainitsitte hakemuksessa? Se olisi hyvä saada jo huomiseksi.\n\n– Selvä, sen mä teen heti. Laitatteko vielä uuden kutsun sähköpostiin?\n\n– Joo, se tulee tänään.",
    "qs": [
     [
      "Miksi hakija haluaa uuden ajan?",
      "Hän on alkuperäiseen aikaan matkalla.",
      "Hänellä on toinen työhaastattelu.",
      "Hänen tietokoneensa on aamulla huollossa.",
      "Vielä junassa indicates the applicant will still be travelling."
     ],
     [
      "Miten haastattelu päätetään järjestää?",
      "Etäyhteydellä kello 14.30",
      "Toimistolla kello 15.30",
      "Junassa ennen puoltapäivää",
      "Puoli kolmelta is 2.30 in the afternoon and the interviewer will be elsewhere."
     ],
     [
      "Mitä hakijalta pyydetään ennen haastattelua?",
      "Osoitetta, josta näkee esimerkin hänen työstään",
      "Kaikkia aiempia työtodistuksia",
      "Uutta hakemusta postitse",
      "Linkin siihen työnäytteeseen is a link to a work sample. Certificates can wait."
     ]
    ]
   },
   {
    "text": "Tervehdys kesäteatterilta! Tämän illan esitys alkaa normaalisti seitsemältä, vaikka nyt iltapäivällä sataakin. Katsomon ylle on saatu uusi katos, joka suojaa takarivejä hyvin. Kahdella ensimmäisellä rivillä saattaa silti kastua. Jos teillä on liput niille paikoille, hakekaa lipunmyynnistä sadetakit lainaksi. Sateenvarjoja ei katsomossa saa avata, koska silloin takana istuvat eivät näe näyttämölle. Väliajalla kahvia saa tällä kertaa ainoastaan päärakennuksesta. Pihan pieni myyntipiste on tuulen takia suljettu. Nopeimmin pääsette kahville, kun tilaatte tarjoilun jo ennen esityksen alkua.",
    "qs": [
     [
      "Mitä sade aiheuttaa eturiveillä?",
      "Katsojat saattavat tarvita suojavaatteita.",
      "Katsojat siirretään kokonaan takariveille.",
      "Esityksen alkua joudutaan siirtämään.",
      "The first two rows could get wet despite the new roof."
     ],
     [
      "Miksi sateenvarjoja ei saa käyttää katsomossa?",
      "Ne haittaisivat muiden katsojien näkyvyyttä.",
      "Ne vahingoittaisivat uutta katosta.",
      "Ne on jätettävä kahvilan työntekijöille.",
      "Takana istuvat eivät näe means those behind would have their view blocked."
     ],
     [
      "Miten kahvin saa väliajalla nopeimmin?",
      "Tekemällä tilauksen etukäteen",
      "Menemällä pihan myyntipisteelle",
      "Pyytämällä tarjoilun omalle istumapaikalle",
      "Ennen esityksen alkua means before the show starts."
     ]
    ]
   },
   {
    "text": "– Kun myitte omakotitalonne, moni odotti teidän muuttavan keskustaan. Miten te päädyitte asumaan näin kauas palveluista?\n\n– Me käytiin kyllä katsomassa useita keskustan asuntoja. Ne oli ihan mukavia, mutta mä halusin nähdä ikkunasta muutakin kuin naapuritalon seinän. Kun me tultiin tähän asuntoon ja nähtiin toi järvi, päätös oli oikeastaan siinä.\n\n– Mitä jäitte kaipaamaan entisestä kodista?\n\n– En ainakaan lumitöitä! Yllättävää kyllä, mulla on eniten ikävä naapureita. Ennen tuli juteltua joka päivä, kun joku käveli aidan ohi. Täällä samassa kerroksessa asuvia ihmisiä näkee harvoin.\n\n– Oletteko löytäneet keinoa tutustua heihin?\n\n– Talossa on yhteinen kerhohuone. Mä laitoin juuri hissiin lapun, että sunnuntaina saa tulla kahville. Saa nähdä, montako kuppia tarvitaan.",
    "qs": [
     [
      "Mikä ratkaisi asunnon valinnan?",
      "Ikkunasta avautuva maisema",
      "Lyhyt matka kauppoihin",
      "Tuttujen asuminen samassa talossa",
      "Nähtiin toi järvi describes the decisive moment."
     ],
     [
      "Mitä puhuja kaipaa vanhasta kodista?",
      "Satunnaisia keskusteluja lähistöllä asuvien kanssa",
      "Pihan hoitamista talvisin",
      "Suurempaa tilaa vieraiden vastaanottamiseen",
      "Juteltua joka päivä means daily chats with neighbours passing the fence."
     ],
     [
      "Mitä puhuja on tehnyt tutustuakseen ihmisiin?",
      "Hän on kutsunut talon väkeä yhteiseen tilaan.",
      "Hän on muuttanut tuttavansa naapuriin.",
      "Hän on jo kiertänyt kaikkien ovilla tarjoamassa kahvia.",
      "A notice in the lift invites residents to coffee on Sunday. The gathering has yet to happen."
     ]
    ]
   },
   {
    "text": "Hyvät kirjaston asiakkaat. Vierailijamme kirjailija Minna Korpi ei valitettavasti pääse tänään paikalle, sillä hänen lentonsa on peruttu. Kirjailijailtaa ei silti tarvitse siirtää. Saimme äsken vahvistuksen siitä, että kirjailija pystyy osallistumaan tilaisuuteen tietokoneen välityksellä. Häntä haastatellaan tuttuun tapaan täällä kirjaston salissa yleisön edessä. Voitte siis esittää hänelle kysymyksiä paikan päällä. Keskustelua ei kuitenkaan voi seurata kotikoneelta. Ne, jotka tulivat hakemaan kirjaan nimikirjoitusta, voivat jättää kirjansa nimellä ja puhelinnumerolla varustettuna neuvontaan. Kirjailija lupasi käydä ensi viikolla allekirjoittamassa kirjat. Ilmoitamme teille, kun kirjan voi hakea.",
    "qs": [
     [
      "Miten tapahtuma muuttuu?",
      "Kirjailija osallistuu toisesta paikasta.",
      "Haastattelu pidetään kokonaan ensi viikolla.",
      "Kirjailijan tilalla esiintyy toinen vieras.",
      "Tietokoneen välityksellä means the invited author joins remotely."
     ],
     [
      "Miten yleisö voi osallistua keskusteluun?",
      "Tulemalla kirjaston saliin",
      "Avaamalla kotona verkkolähetyksen",
      "Soittamalla suoraan kirjailijan puhelimeen",
      "The audience is in the hall. There is no home broadcast."
     ],
     [
      "Miten nimikirjoituksen voi saada?",
      "Jättämällä kirjan ja yhteystiedot kirjastoon",
      "Lähettämällä pelkän kysymyksen haastattelijalle",
      "Noutamalla kirjan heti haastattelun jälkeen",
      "The author will sign next week. Each book needs a name and a phone number."
     ]
    ]
   },
   {
    "text": "– Mitä me tehdään ton meidän vanhan sohvan kanssa? Mä yritin myydä sitä pari viikkoa netissä. Yksi ois ostanu, jos me ois kuljetettu se toiselle puolelle kaupunkia.\n\n– Ootko kysyny siitä kierrätyskeskuksesta? Nehän hakee joskus tavaroita ihan kotoa.\n\n– Kysyin jo. Ne halusi ensin kuvan. Sitten ne sano, ettei ne ota sitä, kun siinä on toi pieni repeämä käsinojassa.\n\n– Entä se teatteriporukka, jossa sun sisko on mukana? Ne etsi just huonekaluja uuteen näytelmään. Ei se reikä näy katsomoon asti.\n\n– Ai niin! Niillähän on peräkärrykin. Mäpä soitan siskolle heti. Jos se ei käy niille, niin kokeillaan antaa se ilmaiseksi sillä ehdolla, että hakija kantaa sen itse ulos.",
    "qs": [
     [
      "Miksi sohvan myynti verkossa ei onnistunut?",
      "Ostaja odotti myyjältä kuljetusta.",
      "Ostaja halusi myydä tilalle toisen sohvan.",
      "Ostaja vaati uutta käsinojaa.",
      "The interested buyer conditioned the purchase on delivery across town."
     ],
     [
      "Miksi kierrätyskeskus ei ottanut sohvaa?",
      "Sohvan kangas oli rikki.",
      "Sohvasta ei saatu kuvaa.",
      "Keskus ei koskaan hae tavaroita kotoa.",
      "Pieni repeämä is a small tear in the armrest."
     ],
     [
      "Mitä puhuja aikoo kokeilla ensimmäiseksi keskustelun jälkeen?",
      "Kysyä, sopisiko sohva näyttämölle",
      "Laittaa sohvan heti ilmaiseksi jakoon",
      "Vuokrata auton kuljetusta varten",
      "Soitan siskolle heti puts the theatre group first. Giving the sofa away comes later."
     ]
    ]
   },
   {
    "text": "Nyt urheilu-uutisia. Ensimmäistä kertaa järjestetty Koivujärven ympärijuoksu keräsi lähes tuhat osallistujaa. Järjestäjät olivat varautuneet puolta pienempään joukkoon. Suuren suosion takia lähtö jaettiin kolmeen ryhmään. Ensimmäisenä matkaan pääsivät aikaa vastaan kilpailevat juoksijat. Viimeisessä ryhmässä kulkivat ne, jotka halusivat kiertää järven kävellen. Moni heistä kertoi nauttineensa erityisesti reitin varrella soittaneista paikallisista muusikoista. Kaikki ei silti sujunut suunnitelmien mukaan. Viimeiselle juomapisteelle viety vesi loppui juuri, kun kävelijät olivat saapumassa. Onneksi läheisen leirintäalueen yrittäjä avasi portit ja kutsui väen täyttämään pullonsa siellä. Ensi vuonna järjestäjät aikovat kysyä jo ilmoittautumisen yhteydessä, aikooko osallistuja juosta vai kävellä. Näin tarvikkeita voidaan jakaa paremmin eri aikoina.",
    "qs": [
     [
      "Miksi kaikki eivät lähteneet matkaan samaan aikaan?",
      "Tulijoita oli selvästi enemmän kuin arvioitiin.",
      "Muusikot eivät ehtineet lähtöpaikalle.",
      "Reitti vaihdettiin viime hetkellä.",
      "Puolta pienempään joukkoon means the organisers expected about half as many."
     ],
     [
      "Miten kävelijöiden ongelma ratkesi?",
      "Lähialueen yrittäjä tarjosi mahdollisuuden saada vettä.",
      "Ensimmäinen ryhmä palasi jakamaan pullonsa.",
      "Viimeinen juomapiste siirrettiin lähtöalueelle.",
      "The campsite owner offered a place to refill bottles after water ran out."
     ],
     [
      "Mitä ensi vuonna halutaan selvittää osallistujilta etukäteen?",
      "Millä tavalla he liikkuvat reitillä",
      "Millaisesta musiikista he pitävät",
      "Missä he aikovat yöpyä",
      "Juosta vai kävellä distinguishes running from walking for supply planning."
     ]
    ]
   }
  ],
  "write": [
   "Olet menossa illalla ystäväsi järjestämiin juhliin. Yksi vieraista tarvitsee apua paikalle pääsemisessä. Lähetä hänelle viesti. Esittele itsesi, kerro, miten voit auttaa, ja sovi tapaamisesta. Pyydä häntä vahvistamaan suunnitelma.",
   "Löysit lähialueellasi paikan, jossa liikkuminen on vaarallista. Kirjoita kunnan asiakaspalveluun. Kuvaile sijainti tarkasti, kerro, mitä siellä tapahtui ja keitä asia koskee. Ehdota ratkaisua ja kysy, milloin tilanteeseen voidaan puuttua.",
   "Kirjoita kaupunginosasi keskustelupalstalle otsikoitu mielipideteksti. Ovatko verkkopalvelut tehneet tavallisesta arjesta helpompaa vai vaikeampaa? Kerro näkemyksesi ja kuvaile kokemustasi kahdesta eri palvelusta. Huomioi myös ihmiset, joiden tilanne poikkeaa omastasi, ja esitä parannusehdotus."
  ],
  "speak": [
   {
    "prompt": "Kerro päivästä, jolloin jouduit muuttamaan suunnitelmiasi yllättäen. Mitä olit aikonut tehdä? Mikä muuttui, miten toimit ja miltä sinusta tuntui? Mitä tekisit nyt samassa tilanteessa?",
    "prep": 60,
    "turns": [
     [
      "",
      90
     ]
    ]
   },
   {
    "prompt": "Soitat majoituspaikkaan, jossa yövyit viikonloppuna. Huomasit laskussa ylimääräisen maksun. Selvitä asia.",
    "prep": 40,
    "turns": [
     [
      "Hotelli Merenranta, hyvää päivää. Kuinka voin auttaa?",
      15
     ],
     [
      "Millä nimellä varaus tehtiin ja milloin lähditte hotellista?",
      20
     ],
     [
      "Täällä näkyy aamiaismaksu kahdelta hengeltä. Miksi se ei mielestänne kuulu laskuun?",
      20
     ],
     [
      "Selvitän tämän huomiseen mennessä. Miten saamme teihin yhteyden?",
      15
     ],
     [
      "Jos kyseessä on virhe, palautamme maksun kortillenne. Mitä vielä haluaisitte kysyä?",
      10
     ]
    ]
   },
   {
    "prompt": "Sinun pitää nousta täydessä bussissa pois seuraavalla pysäkillä. Pyydä muita tekemään tilaa ja kysy, pääseekö pysäkiltä asemalle.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Ystäväsi kertoo ensimmäisen työpäivänsä menneen huonosti. Lohduta häntä ja anna käytännön neuvo.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Olet myynyt tavaran verkossa, mutta et pääse sovittuun tapaamiseen. Jätä ostajalle ääniviesti. Pahoittele ja ehdota kahta uutta vaihtoehtoa.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Kokouksessa ei ole huomattu, että sinäkin haluat puheenvuoron. Keskeytä kohteliaasti ja ehdota, miten seuraavasta tapaamisesta voisi tehdä lyhyemmän.",
    "prep": 15,
    "turns": [
     [
      "",
      30
     ]
    ]
   },
   {
    "prompt": "Suunnittelet läksiäisiä ystävälle, joka muuttaa ulkomaille. Keskustele toisen järjestäjän kanssa.",
    "prep": 45,
    "turns": [
     [
      "Meidän pitäis keksiä jotain kivaa Samille ennen muuttoa. Mitä sä ehdotat?",
      15
     ],
     [
      "Sami ei oikein tykkää yllätyksistä. Miten me kerrottais tästä sille?",
      20
     ],
     [
      "Entäs lahja? Sillä ei taida olla kauheesti tilaa matkalaukussa.",
      20
     ],
     [
      "Mä voin hoitaa kutsut. Mistä muusta täytyy vielä huolehtia?",
      15
     ],
     [
      "Tuleeko mieleen joku, joka vois auttaa? Miten siihen saa yhteyden?",
      15
     ]
    ]
   },
   {
    "prompt": "Valitse yksi aihe. A. Tarvitaanko omalla asuinalueella enemmän yhteisiä tapahtumia? B. Pitäisikö puhelimet laittaa pois yhteisen aterian ajaksi? Perustele oma mielipiteesi, anna käytännön esimerkki ja kerro, milloin tekisit poikkeuksen.",
    "prep": 75,
    "turns": [
     [
      "",
      120
     ]
    ]
   }
  ]
 }
];

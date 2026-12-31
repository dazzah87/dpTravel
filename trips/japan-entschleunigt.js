// Eigener Entwurf: die 12-Tage-Reise durch Japan (trips/japan-12-tage.js) mit drei Unterkünften statt sechs. Kein Angebot eines Veranstalters, alles einzeln zu buchen.
// Aufbau wie trips/bali-entschleunigt.js (own, basis, changes, compare:false). boxes: weitere Kästen unter „Was anders ist“ (h = Überschrift, items = Zeilen, ol:true = nummeriert, src = Quellen).
module.exports={
variant:'C2',compare:false,basis:'japan-12-tage',
slug:'japan-entschleunigt',url:'https://www.familien-reisen.com/privatreisen/japan-for-family-individuell/',stand:'31.12.2026',
title:'Japan entschleunigt Reiseverlauf',h1:'Japan entschleunigt',sub:'Ein eigener Entwurf nach „Japan for family, 12 Tage“: fünf Nächte Tokio, vier Nächte Kyoto, zwei Nächte Osaka. Der Fuji, Nara und die Burg Himeji bleiben, aber als Ausflüge ohne Koffer',
facts:['12 Tage','selbst gebucht','eigener Entwurf, kein Veranstalter','Tokio bis Osaka'],
mapLabel:'Karte von Zentraljapan mit der Reiseroute von Tokio über Kyoto nach Osaka',
search:'Animierte Präsentation eines eigenen, entschleunigten Entwurfs der 12-tägigen Familienreise durch Japan. Eine Karte zeichnet die Route Tag für Tag von Tokio über Kyoto bis Osaka, mit Ausflügen zum Fuji, nach Nara und Himeji; daneben stehen Ort, Programm, Unterkunft und Fahrzeit des Tages. Am Ende zeigt die Karte die ganze Route. Darunter die eigene Rechnung, der Buchungsweg und die Pässe, die sich lohnen.',
proj:{lon0:133.9,lat0:37,kx:145,ky:177},
shapes:[
 {k:'hills',items:[[35.36,138.73,34,26],[35.9,137.7,60,90],[36.3,138.6,70,50],[35.4,136.3,30,50],[34.2,135.9,50,60]]}
],
riverNames:[],finStops:['tokyo','kyoto','osaka'],
labels:[['JAPAN',36.1,137.2],['Fuji',35.5,138.55,1],['Pazifik',33.9,138.2,1],['Japanisches Meer',36.6,135.6,1]],
flight:{out:'Ab Berlin nach Tokio mit einem Umstieg ab rund 16 Std.;',back:'zurück ab Osaka (Kansai) mit Umstieg ab rund 17 Std.'},
tz:['+8 Std.','in der Sommerzeit +7'],
highlights:['Kirschblüte im Ueno-Park und im Shinjuku Gyoen','Sensō-ji in Asakusa','Fuji vom Kawaguchi-See','Fahrt im Shinkansen','Bambushain und Goldener Pavillon','Torii-Tunnel von Fushimi Inari','Hirsche im Nara-Park','Burg Himeji','Aquarium und Dotonbori in Osaka'],
places:{
 hnd:{n:'Flughafen Tokio-Haneda',c:[35.549,139.78],side:1},
 tokyo:{n:'Tokio',c:[35.686,139.727],side:-1},
 asakusa:{n:'Asakusa',c:[35.714,139.797],side:1,minor:1},
 shibuya:{n:'Shibuya',c:[35.659,139.7],side:-1,minor:1},
 odaiba:{n:'Odaiba',c:[35.627,139.776],side:1,minor:1},
 kawaguchi:{n:'Kawaguchi-See',c:[35.5,138.77],side:-1},
 kyoto:{n:'Kyoto',c:[35.007,135.752],side:1},
 arashi:{n:'Arashiyama',c:[35.017,135.672],side:-1,minor:1},
 fushimi:{n:'Fushimi Inari',c:[34.967,135.773],side:1,minor:1},
 nara:{n:'Nara',c:[34.685,135.84],side:1,minor:1},
 himeji:{n:'Himeji',c:[34.827,134.69],side:-1},
 osaka:{n:'Osaka',c:[34.663,135.5],side:1},
 kaiyukan:{n:'Aquarium Kaiyukan',c:[34.655,135.429],side:-1,minor:1},
 kix:{n:'Flughafen Kansai',c:[34.435,135.243],side:-1}
},
days:[
 {kind:'travel',h:0.75,tags:['Ankommen'],hl:'Ankommen ohne Programm',scene:'city',t:'Ankommen in Tokio',w:'Tokio',land:'Japan',at:'hnd',on:['hnd','tokyo'],icon:'🧳',mode:'Ankunft',view:[35.62,139.74,0.75],
  route:['hnd','tokyo'],
  li:['Kein Programm: Mit dem günstigsten Flug landet ihr erst um 22:55, mit dem schnellsten schon um 06:50','Spät abends mit dem Taxi ins Hotel, tagsüber mit der Bahn','Mit dem frühen Flug: Koffer abgeben, im Park Shinjuku Gyoen wach bleiben, früh schlafen'],mv:'Taxi ca. 30 Min. oder Bahn ca. 45 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Tempel', 'Kirschblüte', 'Park'],hl:'Sensō-ji und Kirschblüte im Ueno-Park',scene:'temple',t:'Asakusa und Ueno',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','asakusa'],icon:'🌸',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Asakusa: Donnertor, Ladengasse Nakamise und der Tempel Sensō-ji, am besten vor 9 Uhr','Mit der U-Bahn zum Ueno-Park: Kirschbäume, Zoo oder Naturkundemuseum; Pandas gibt es im Zoo seit Januar 2026 nicht mehr','Nachmittags frei, der Jetlag bestimmt das Tempo','Optional: Aussicht vom Tokyo Skytree'],mv:'U-Bahn, je Strecke 15 bis 25 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Schrein', 'Stadt', 'Garten'],hl:'Die Kreuzung von Shibuya',scene:'city',t:'Meiji-Schrein, Harajuku und Shibuya',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','shibuya'],icon:'🏙️',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Durch den Wald zum Meiji-Schrein','Takeshita-Straße in Harajuku: Crêpes, bunte Läden','Zu Fuß weiter zur großen Kreuzung von Shibuya','Auf dem Rückweg in den Garten Shinjuku Gyoen, zehn Minuten vom Hotel'],mv:'U-Bahn und zu Fuß',meal:'nach eigener Wahl'},
 {kind:'program',h:4,tags:['Fuji', 'See', 'Zug'],hl:'Der Fuji über dem Kawaguchi-See',scene:'bay',t:'Tagesausflug zum Fuji',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','kawaguchi'],icon:'🗻',mode:'Tagesausflug mit dem Zug',view:[35.6,139.25,1.5],
  route:['tokyo','kawaguchi','tokyo'],legs:['rail','rail'],
  li:['Direktzug „Fuji Excursion“ ab Shinjuku um 8:30 oder 9:30, zurück um 15:00 oder 17:00','Seeufer, Seilbahn zum Aussichtspunkt, Ausflugsschiff','Optional: Chureito-Pagode, rund 400 Stufen; die Kirschen dort blühen erst Mitte April','Nur bei klarer Sicht fahren: Der Tag lässt sich mit Tag 5 tauschen, die Plätze sind dann neu zu buchen'],mv:'Zug je Strecke knapp 2 Std.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Museum', 'Manga', 'frei'],hl:'Ein Tag nach Wunsch des Kindes',scene:'city',t:'Odaiba oder Ghibli',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','odaiba'],icon:'🎡',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Digitales Kunstmuseum teamLab und die Uferpromenade von Odaiba','Oder: Ghibli-Museum in Mitaka, Karten nur im Vorverkauf','Akihabara mit Spielhallen für den späten Nachmittag','Puffer für alles, was an den ersten Tagen liegen blieb'],mv:'Bahn, je Strecke 20 bis 40 Min.',meal:'nach eigener Wahl'},
 {kind:'travel',h:2.75,tags:['Shinkansen', 'Gion'],hl:'Im Shinkansen nach Kyoto',scene:'train',t:'Mit dem Shinkansen nach Kyoto',w:'Tokio → Kyoto',land:'Japan',at:'tokyo',on:['tokyo','kyoto'],icon:'🚄',mode:'Shinkansen',view:[35.2,137.7,4.6],
  route:['tokyo','kyoto'],legs:['rail'],
  li:['Shinkansen „Nozomi“ ab Bahnhof Tokio, rund 2 Std. 15 Min., rechts sitzen für den Blick auf den Fuji','Koffer ins Apartment, die Küche für das erste Abendessen nutzen','Am späten Nachmittag durch Gion und die Gasse Hanamikoji'],mv:'U-Bahn und Shinkansen, zusammen ca. 2 Std. 45 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Bambus', 'Tempel', 'Garten'],hl:'Der Bambushain von Arashiyama',scene:'temple',t:'Arashiyama und der Goldene Pavillon',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto','arashi'],icon:'🎋',mode:'auf eigene Faust',view:[35.0,135.74,0.5],
  li:['Früh nach Arashiyama: Bambushain vor 9 Uhr, danach der Garten des Tenryū-ji','Mittags am Fluss, Boot oder Affenpark','Nachmittags mit dem Bus zum Goldenen Pavillon Kinkaku-ji','Optional: Steingarten Ryōan-ji gleich nebenan'],mv:'Bahn 15 Min., Bus 30 bis 40 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Tempel', 'Altstadt', 'frei'],hl:'Die Holzterrasse von Kiyomizu-dera',scene:'temple',t:'Kiyomizu-dera und der Philosophenweg',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto'],icon:'⛩️',mode:'auf eigene Faust',view:[35.0,135.74,0.5],
  li:['Vormittags Kiyomizu-dera und die Gassen Ninen-zaka und Sannen-zaka','Nachmittags Philosophenweg, Ende März mit etwas Glück unter Kirschblüten','Ein halber Tag bleibt frei: Spielplatz, Nishiki-Markt oder Nintendo-Museum in Uji (Karten per Verlosung)'],mv:'Bus und zu Fuß',meal:'nach eigener Wahl'},
 {kind:'program',h:2,tags:['Schrein', 'Hirsche'],hl:'Hirsche im Nara-Park',scene:'temple',t:'Fushimi Inari und Nara',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto','fushimi','nara'],icon:'🦌',mode:'Tagesausflug mit der Bahn',view:[34.84,135.8,0.8],
  route:['kyoto','fushimi','nara','kyoto'],legs:['rail','rail','rail'],
  li:['Morgens die roten Torii von Fushimi Inari, soweit die Beine tragen','Mit derselben Bahnlinie weiter nach Nara','Hirsche füttern im Nara-Park, Großer Buddha im Tōdai-ji','Am Abend die Koffer für Osaka abgeben (Gepäckversand)'],mv:'Bahn, zusammen ca. 2 Std.',meal:'nach eigener Wahl'},
 {kind:'travel',h:2.75,tags:['Burg', 'Zug'],hl:'Die weiße Burg von Himeji',scene:'temple',t:'Über Himeji nach Osaka',w:'Kyoto → Osaka',land:'Japan',at:'kyoto',on:['kyoto','himeji','osaka'],icon:'🏯',mode:'Bahn mit Halt in Himeji',view:[34.85,135.2,1.9],
  route:['kyoto','himeji','osaka'],legs:['rail','rail'],
  li:['Mit dem Schnellzug nach Himeji, nur mit Tagesrucksack','Burg Himeji und der Garten Kōko-en, Ende März oft schon mit Kirschblüte','Am Nachmittag weiter nach Osaka, die Koffer warten im Hotel','Abends Lichter und Straßenküche in Dotonbori, zehn Minuten zu Fuß'],mv:'Bahn 1 Std. 35 Min. und 1 Std., dazu Wege',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Aquarium', 'Riesenrad', 'Hafen'],hl:'Walhaie im Aquarium Kaiyukan',scene:'bay',t:'Aquarium und Hafen',w:'Osaka',land:'Japan',at:'osaka',on:['osaka','kaiyukan'],icon:'🐋',mode:'auf eigene Faust',view:[34.66,135.47,0.5],
  li:['Aquarium Kaiyukan, Karten mit Zeitfenster vorab','Riesenrad am Hafen gleich daneben','Optional: Cup-Noodles-Museum in Ikeda, eigene Nudelsuppe gestalten','Abends Okonomiyaki oder Takoyaki in Namba'],mv:'U-Bahn je Strecke ca. 25 Min.',meal:'nach eigener Wahl'},
 {kind:'travel',h:0.75,tags:['Burg', 'Heimflug'],hl:'Letzter Tag mit Zeit bis zum Abend',scene:'city',t:'Burg Osaka und Heimflug',w:'Osaka',land:'Japan',at:'osaka',on:['osaka','kix'],icon:'✈️',mode:'Bahn zum Flughafen',view:[34.56,135.4,0.75],
  route:['osaka','kix'],legs:['rail'],
  li:['Koffer im Hotel lassen, Burg Osaka mit Park','Mit dem günstigsten Flug (22:15) bleibt Zeit bis zum frühen Abend','Mit dem schnellsten Flug (11:55) geht es gleich nach dem Frühstück zum Flughafen','Der Zug zum Flughafen fährt am Hotel ab'],mv:'Nankai-Bahn ab Namba ca. 45 Min.',meal:'nach eigener Wahl'},
 {fin:1,t:'Von Tokio bis Osaka',w:'Die ganze Reise',land:'Japan',on:[],icon:'',mode:'Ganze Route',view:[35.1,137.3,5.9],
  li:['Tokio: 5 Nächte','Kyoto: 4 Nächte','Osaka: 2 Nächte'],stay:'11 Nächte in 3 Unterkünften',mv:'Shinkansen, Bahn und U-Bahn',meal:'nach eigener Wahl, Küche in Kyoto und Osaka'}
],
stays:[['Tokyu Stay Yotsuya',1,5,'Tokyu Stay Yotsuya'],['MIMARU Kyoto',6,9,'MIMARU Kyoto Nijo Castle'],['Fraser Residence',10,11,'Fraser Residence Nankai Osaka']],
ratingsAsOf:'31.12.2026',starsSrc:'Booking.com',
// s: Hotelkategorie in Sternen laut Booking.com (starsSrc, Stand ratingsAsOf), sOwn: Angabe des Hauses selbst. r, n: Bewertung und Zahl der Bewertungen bei Google Maps, abgelesen am 31.12.2026 (ohne Place-ID, der Link sucht nach dem Namen). Bei Booking.com: Tokyu Stay 8,1, MIMARU 9,1, Fraser 9,2 von 10.
hotels:{
 'Tokyu Stay Yotsuya':{s:3,r:4.4,n:1023},
 'MIMARU Kyoto Nijo Castle':{s:4,sOwn:1,r:4.8,n:784},
 'Fraser Residence Nankai Osaka':{s:4,r:4.5,n:1041}
},
lastNight:'Heimflug ab Osaka',finTonight:'11 Nächte in <b>3 Unterkünften</b>',finOf:'Tage, 3 Unterkünfte',
included:['11 Übernachtungen ohne Frühstück in drei Unterkünften, zwei davon Apartments mit Küche','Shinkansen von Tokio nach Kyoto mit reservierten Plätzen','Direktzug zum Fuji und zurück','Tagespass für die Bahn über Himeji nach Osaka','U-Bahn, Busse und Bahnen in den Städten, Taxi am Ankunftsabend','Gepäckversand von Kyoto nach Osaka','Eintritte für die genannten Ziele','Frühstück aus Bäckerei, Café oder Supermarkt','10 % Aufschlag für Wechselkurs und Unvorhergesehenes'],
// endNotIncluded: was im Endpreis der Seite sicher fehlt, aber keinen festen Betrag hat; steht dort vor der allgemeinen Liste
endNotIncluded:'Übernachtungssteuern der Städte (wenige Euro je Nacht)',
notIncluded:'An- und Abreise, Mittag- und Abendessen, Reiseleitung, Übernachtungssteuern der Städte (wenige Euro je Nacht), Versicherung. Anders als beim Veranstalter gibt es keinen Ansprechpartner vor Ort, keine Führung am ersten Tag und keine Absicherung als Pauschalreise.',
own:{
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.1,dates:'21.03.–01.04.2027',
 sources:{
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  fujiex:['Ekitan, Fuji Excursion: Fahrplan und Preise (Stand 14.03.2026)','https://ekitan.com/en/article/fujikaiyu'],
  fares:['Hidden Japan Gems, Einzelpreise im Shinkansen 2026','https://hiddenjapan-gems.com/jr-pass-vs-individual-tickets-2026/'],
  kansai:['JR West, Kansai Area Pass','https://www.westjr.co.jp/global/en/ticket/pass/kansai/']
 },
 groups:[
  {label:'Unterkünfte, 11 Nächte, ohne Frühstück',src:'booking',items:[
   ['Tokio, 5 Nächte','Tokyu Stay Yotsuya, 3 Sterne, zwischen Shinjuku und Kaiserpalast; die Kette hat üblicherweise Waschmaschine und Kochnische im Zimmer, das bitte bei der Buchung prüfen. Mitsui Garden Hotel Ueno kostet 2.265 €, das Apartmenthotel MIMARU 3.071 €',1352],
   ['Kyoto, 4 Nächte','MIMARU Kyoto Nijo Castle, Apartment mit Küche und Essplatz; das Hotel Keio Prelia aus dem Angebot kostet 1.642 €',1746],
   ['Osaka, 2 Nächte','Fraser Residence Nankai Osaka, Apartment am Bahnhof Namba, von dort fährt der Zug zum Flughafen; Cross Hotel aus dem Angebot kostet 1.181 €',441]]},
  {label:'Bahn mit festem Preis',list:true,items:[
   ['Shinkansen Tokio nach Kyoto','Nozomi, reservierte Plätze, 14.170 Yen je Erwachsenem, Kind die Hälfte',204,null,'fares'],
   ['Fuji Excursion hin und zurück','Shinjuku bis Kawaguchi-See, 4.200 Yen je Strecke und Erwachsenem; Kind mit der Hälfte gerechnet, die Quelle nennt keinen Kinderpreis',121,null,'fujiex'],
   ['Kansai Area Pass, 1 Tag','für Kyoto, Himeji und Osaka an Tag 10; 2.800 Yen je Erwachsenem, 1.400 für das Kind. Einzeln kosten die Fahrten rund 3.800 Yen',40,null,'kansai']]},
  {label:'Nahverkehr und Gepäck',est:true,items:[
   ['Taxi vom Flughafen Haneda','am Ankunftsabend, mit Nachtzuschlag',60],
   ['U-Bahn und Bahn in Tokio','Tokyo Subway Ticket für 72 Stunden (2.000 Yen, Kind 1.000) und Guthaben auf der Suica-Karte',64],
   ['Bahn nach Nara und zurück','Linie JR Nara über Fushimi Inari, 720 Yen je Strecke',21],
   ['Busse und U-Bahn in Kyoto','zwei Tagespässe zu 1.100 Yen, sonst zu Fuß',32],
   ['U-Bahn in Osaka und Bahn zum Flughafen','Nankai ab Namba rund 970 Yen je Erwachsenem',31],
   ['Gepäckversand Kyoto nach Osaka','zwei Koffer, über die Rezeption aufgegeben',29]]},
  {label:'Eintritte und Frühstück',est:true,items:[
   ['Eintritte','teamLab, Seilbahn und Schiff am Kawaguchi-See, Tempel in Kyoto, Burg Himeji (für Gäste aus dem Ausland 2.500 Yen, Kinder frei), Aquarium, Riesenrad, Burg Osaka',260],
   ['Frühstück an 11 Tagen','Bäckerei, Café oder Supermarkt, rund 2.500 Yen am Tag für drei; beim Veranstalter ist Frühstück enthalten',159]]}],
 fx:'Umgerechnet mit 1 € = 173,21 Yen (EZB, 24.12.2026)',
 notes:[
  'Hotelpreise: Angebote für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer, zur Kirschblüte und in den Osterferien. Alle drei sind Raten ohne Frühstück, in der Zimmerliste von Booking.com am 31.12.2026 geprüft; eine Rate mit Frühstück bietet Booking.com für diese Nächte in keinem der drei Häuser an. Die Preise ändern sich täglich. Tokio und Kyoto sind die günstigsten Raten mit besonderen Stornobedingungen, kostenlos stornierbar kosten sie 1.420 € und 1.881 €; Osaka ist bis 26.03. kostenlos stornierbar.',
  'Bahnpreise mit festem Preis stammen aus den genannten Quellen und sind nicht für euren Termin zugesagt. Kinder von 6 bis 11 Jahren zahlen in Japan die Hälfte.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe.',
  'Ferienwohnungen über Airbnb konnte ich nicht mit Preisen abrufen. Seit dem Gesetz von 2018 brauchen sie eine Registrierung, das Angebot ist kleiner als bei eurer Reise 2017. Die Apartmenthotels hier bieten dasselbe (Küche, Waschmaschine, Platz) mit Rezeption und Gepäckaufbewahrung.']},
changes:[
 'Drei Unterkünfte statt sechs: Kawaguchi-See, Himeji und Hiroshima entfallen als Übernachtungsorte. Dafür fünf Nächte in Tokio, vier in Kyoto, zwei in Osaka.',
 'Der Fuji bleibt als Tagesausflug mit dem Direktzug ab Tokio. Die Nacht im Hotel mit Thermalbad am See entfällt, und mit ihr der Fahrer.',
 'Himeji bleibt als Halt auf dem Weg von Kyoto nach Osaka; die Koffer reisen per Gepäckversand voraus.',
 'Hiroshima und Miyajima entfallen. Das spart zwei Hotelwechsel und rund vier Stunden Bahnfahrt. Wer sie nicht missen will: siehe „Varianten“ unten.',
 'Yokohama und das Edo-Tokyo-Museum entfallen, dafür kommen die Ziele aus eurer Reise von 2017 hinein: Ueno-Park, Meiji-Schrein, Shibuya, Bambushain, Fushimi Inari und Nara.',
 'Keine Reiseleitung am ersten Tag und keine Hilfe per WhatsApp. Frühstück und die drei Abendessen des Veranstalters sind nicht dabei; das Frühstück ist in der Rechnung geschätzt.',
 'Der günstigste Flug passt hier: Er landet erst um 22:55, aber am ersten Tag ist nichts geplant. Beim Veranstalter fielen damit Begrüßung und Abendessen weg; dort ist deshalb ein teurerer Flug gerechnet.',
 'Tagesausflüge zählen hier als Fahrzeit mit (Fuji 4 Std., Nara 2 Std.).'],
boxes:[
 {h:'So würde ich buchen',ol:true,items:[
  'Jetzt: Flüge. Hin nach Tokio, zurück ab Osaka auf einem Ticket (Gabelflug), das spart die Rückfahrt nach Tokio.',
  'Gleich danach: die drei Unterkünfte, mit kostenloser Stornierung. Zur Kirschblüte sind gute Familienzimmer früh weg; stornierbar gebucht könnt ihr später noch wechseln.',
  'Vier Wochen vorher: Shinkansen Tokio nach Kyoto in der App „Smart EX“ (Verkauf ab einem Monat vor der Fahrt, Kreditkarte, Ticket als QR-Code). Große Koffer brauchen dort einen Platz mit Gepäckfach, der kostet nichts extra.',
  'Vier Wochen vorher, 10 Uhr japanischer Zeit: Plätze im „Fuji Excursion“ bei JR East („Eki-net“). Der Zug ist oft schnell ausgebucht. Ausweichen: Fernbus ab Shinjuku, etwa gleich lang und billiger.',
  'Am 10. des Vormonats: Karten für das Ghibli-Museum, falls gewünscht. teamLab und das Aquarium Kaiyukan mit Zeitfenster einige Wochen vorher online.',
  'Vor dem Abflug: Suica-Karte in die Wallet des iPhones laden (geht ohne Japan-Konto), für das Kind bei der Ankunft eine „Welcome Suica“ für Kinder am Flughafen holen, damit der halbe Preis abgebucht wird.',
  'Vor Ort: Kansai Area Pass online oder am Bahnhof Kyoto mit Reisepass, Gepäckversand am Vorabend an der Rezeption in Kyoto.']},
 {h:'Pässe und Kombitickets: was sich lohnt',items:[
  'Japan Rail Pass: lohnt nicht. Er kostet seit 1. Oktober 2026 für 7 Tage 53.000 Yen je Erwachsenem; eure Fernstrecke Tokio nach Kyoto kostet einzeln 14.170 Yen.',
  'Kansai Area Pass (nur für Gäste aus dem Ausland): lohnt an Tag 10 knapp, 2.800 statt rund 3.800 Yen. Er gilt nicht im Shinkansen, aber im Schnellzug nach Himeji und im Flughafenzug Haruka. Dabei sind Gutscheine für U-Bahn und Privatbahnen in Kyoto.',
  'Tokyo Subway Ticket (für Gäste von außerhalb der Region Tokio; 24, 48 oder 72 Stunden für 1.000, 1.500 oder 2.000 Yen, Kinder die Hälfte): lohnt ab etwa vier Fahrten am Tag. Es gilt in allen U-Bahnen, nicht in den Zügen von JR. Für Tag 2 bis 4 passt die Karte für 72 Stunden nur, wenn ihr am Fuji-Tag darauf verzichten könnt; sonst 48 Stunden für Tag 2 und 3.',
  'Haruka-Ticket mit Rabatt für Gäste aus dem Ausland: vom Flughafen Kansai nach Kyoto 2.700 Yen. Für euch nur nützlich, wenn ihr die Reise umdreht oder in Kyoto statt Osaka endet.',
  'Osaka Amazing Pass (1 Tag 3.500 Yen, rund 40 Ziele und alle U-Bahnen): lohnt an einem Tag mit Burg, Umeda Sky Building und Riesenrad. Eine Kinderkarte gibt es nicht, und der Verkauf ist bisher nur bis 31. März 2027 angekündigt. Ob das Aquarium dabei ist, konnte ich nicht prüfen; früher war es das nicht.',
  'Smart EX: Wer drei Wochen oder früher bucht, bekommt auf manchen Zügen Frühbucherpreise. Wie hoch der Nachlass für euren Tag ist, zeigt erst die App.'],
  src:[['Japan National Tourism Organization, Preise des Japan Rail Pass ab Oktober 2026','https://www.japan.travel/en/ca/news/price-increases-are-coming-to-the-nationwide-japan-rail-pass-2026/'],['JR West, Kansai Area Pass','https://www.westjr.co.jp/global/en/ticket/pass/kansai/'],['Tokyo Metro, Tokyo Subway Ticket','https://www.tokyometro.jp/en/ticket/value/travel/'],['Japan Guide, Pässe von JR West und Haruka-Ticket','https://www.japan-guide.com/e/e2361_jrwest.html'],['Osaka Amazing Pass','https://osaka-amazing-pass.com/en/info.html'],['Ekitan, Fuji Excursion','https://ekitan.com/en/article/fujikaiyu']]},
 {h:'Varianten',items:[
  'Mit Hiroshima und Miyajima: eine Nacht weniger in Tokio, dafür nach Kyoto zwei Nächte Hiroshima. Dann lohnt der Kansai-Hiroshima Area Pass: 5 Tage für 17.000 Yen je Erwachsenem, 8.500 für das Kind, mit Shinkansen zwischen Osaka und Hiroshima, Fähre nach Miyajima und Flughafenzug. Kyoto nach Hiroshima kostet einzeln schon 11.420 Yen je Strecke.',
  'Hakone statt Kawaguchi-See: mit dem Hakone Freepass ab Shinjuku (2 Tage, 7.100 Yen, Kind 1.600) eine Runde mit Bergbahn, Seilbahn und Schiff. Mehr Abwechslung für das Kind, aber der Fuji ist seltener zu sehen. Mit einer Nacht im Ryokan mit eigenem Thermalbad wäre es das, was ihr 2017 gemacht habt.',
  'Nur zwei Unterkünfte: sechs Nächte Kyoto, Osaka als Tagesausflug (30 Min. mit der Bahn). Noch ein Umzug weniger, dafür am letzten Tag 80 Min. zum Flughafen.',
  'Anderer Termin: Die Golden Week dauert 2027 vom 29. April bis 5. Mai, mit dem Wochenende danach ist bis 9. Mai alles voll. Sicher außerhalb liegt ihr mit einer Reise, die bis 27. April endet oder ab 10. Mai beginnt. Für Mitte Mai habe ich keine Preise gesucht; nach der Kirschblüte dürften Flüge und Hotels günstiger sein. Zum Vergleich: Im Juli kosteten dieselben Flüge 3.174 statt 5.493 €.'],
  src:[['JR West, Kansai-Hiroshima Area Pass','https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/'],['Hakone Navi, Hakone Freepass','https://www.hakonenavi.jp/international/en/discount_passes/free_pass']]}
]
};

// Eigener Entwurf: die Bali-Reise (trips/bali.js) mit weniger Ortswechseln. Kein Angebot eines Veranstalters, alles einzeln zu buchen.
// own: was die Reise selbst gebucht kostet, aufgebaut wie ein Eintrag in diy.js (est:true = geschätzt, list:true = Preisliste eines Anbieters ohne Angebot für den Termin, src = Schlüssel in sources;
// je Posten: Name, Erläuterung, Euro, optional Bewertung, optional abweichende Quelle). Die Reise braucht dann keine prices.
// compare:false: im Vergleich keine eigene Reise, sondern eine Spalte neben der Reise aus basis; basis nennt die Veranstalterreise, von der sie abgeleitet ist.
module.exports={
variant:'B2',compare:false,basis:'bali',
slug:'bali-entschleunigt',url:'https://www.familien-reisen.com/privatreisen/bali-for-family-deluxe/',stand:'31.12.2026',
title:'Bali entschleunigt Reiseverlauf',h1:'Bali entschleunigt',sub:'Ein eigener Entwurf nach „Bali for family Deluxe“: Singapur, fünf Nächte Ubud, fünf Nächte am Strand von Sanur. Die Berge und die Insel Lembongan bleiben, aber als Tagesausflüge ohne Koffer',
facts:['13 Tage','selbst gebucht','eigener Entwurf, kein Veranstalter','Singapur + Bali'],
mapLabel:'Karte von Bali mit Ausschnitt für Singapur und der Reiseroute',
search:'Animierte Präsentation eines eigenen, entschleunigten Entwurfs der 13-tägigen Familienreise nach Singapur und Bali. Eine Karte zeichnet die Route Tag für Tag von Singapur über Ubud bis Sanur, mit Tagesausflügen zu den Reisterrassen von Jatiluwih und nach Nusa Lembongan; daneben stehen Ort, Programm, Unterkunft und Transfer des Tages. Am Ende zeigt die Karte die ganze Route. Abspielen, pausieren oder einzelne Tage anklicken; darunter die Kosten selbst gebucht.',
proj:{lon0:114.2,lat0:-7.5,kx:495,ky:500},
shapes:[
 {k:'hills',items:[[-8.33,115.09,35,22],[-8.25,115.37,30,22],[-8.34,115.5,28,24]]}
],
insetSpecs:[{at:[1.33,103.83],to:[-7.78,114.95],w:0.7,h:0.42,label:'Singapur, rund 1.700 km nordwestlich'}],
riverNames:[],finStops:['dps','ubud','sanur'],
labels:[['BALI',-8.42,114.82],['JAVA',-8.15,114.3],['Balisee',-8.02,115.55,1],['Indischer Ozean',-8.85,114.8,1]],
flight:{out:'Ab Berlin nach Singapur mit einem Umstieg ab rund 15 Std.;',back:'zurück ab Denpasar mit Umstieg ab rund 17 Std.'},
tz:['+7 Std.','in der Sommerzeit +6'],
highlights:['Zwei Tage Singapur','Reisterrassen von Jatiluwih und Tegallalang','Dorfleben bei Ubud','Schnellboot nach Nusa Lembongan','Foodie-Tour in Denpasar','Fünf Nächte am Strand von Sanur'],
places:{
 sin:{n:'Singapur',c:[-7.827,114.98],real:[1.283,103.86],side:1},
 dps:{n:'Flughafen Denpasar',c:[-8.748,115.167],side:-1},
 jatiluwih:{n:'Reisterrassen Jatiluwih',c:[-8.37,115.13],side:-1,minor:1},
 tamanayun:{n:'Taman Ayun',c:[-8.542,115.172],side:-1,minor:1},
 ubud:{n:'Ubud',c:[-8.507,115.263],side:1},
 tegal:{n:'Tegallalang',c:[-8.432,115.279],side:1,minor:1},
 denpasar:{n:'Denpasar',c:[-8.655,115.217],side:-1,minor:1},
 sanur:{n:'Sanur',c:[-8.69,115.262],side:-1},
 lemb:{n:'Nusa Lembongan',c:[-8.669,115.446],side:1},
 bruecke:{n:'Gelbe Brücke',c:[-8.6935,115.4445],side:1,minor:1},
 tear:{n:'Devil\u2019s Tear',c:[-8.6915,115.4305],side:-1,minor:1}
},
days:[
 {kind:'travel',h:0.33,tags:['Ankommen'],hl:'Freier Nachmittag in Singapur',scene:'city',t:'Ankommen in der Gartenstadt',w:'Singapur',land:'Singapur',at:'sin',on:['sin'],icon:'🧳',mode:'Ankunft',view:[-7.78,114.95,0.8],
  li:['Taxi vom Flughafen ins Hotel','Rest des Tages zur freien Verfügung'],mv:'Taxi ca. 20 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Stadt', 'Gärten', 'frei'],hl:'Gardens by the Bay',scene:'city',t:'Ein freier Tag in der Stadt',w:'Singapur',land:'Singapur',at:'sin',on:['sin'],icon:'🏙️',mode:'Freizeit',view:[-7.78,114.95,0.8],
  li:['Gardens by the Bay, Helix Bridge und Marina Bay','Chinatown, Little India und Kampong Glam','Merlion, Clarke Quay oder Bummel über die Orchard Road'],mv:'auf eigene Faust',meal:'Frühstück'},
 {kind:'travel',h:1.5,tags:['Flug'],hl:'Ankunft in Ubud vor dem Abend',scene:'plane',t:'Flug nach Bali und weiter nach Ubud',w:'Singapur → Ubud',land:'Singapur → Bali',at:'sin',on:['dps','ubud'],icon:'✈️',mode:'Flug, dann Fahrt nach Ubud',view:[-8.6,115.2,0.75],
  fly:['sin','dps'],route:['dps','ubud'],
  li:['Taxi zum Flughafen und Flug nach Denpasar','Ein Fahrer bringt euch nach Ubud, halb so weit wie nach Munduk','Ankommen, Pool, früh ins Bett'],mv:'Flug, dann Transfer ca. 1,5 Std.',meal:'Frühstück'},
 {kind:'free',h:0,tags:['Ankommen', 'Pool', 'frei'],hl:'Ein Tag ohne Plan',scene:'jungle',t:'Ankommen in Ubud',w:'Ubud',land:'Bali',at:'ubud',on:['ubud'],icon:'🐒',mode:'Freizeit',view:[-8.507,115.263,0.42],
  li:['Ausschlafen und Pool','Optional: Monkey Forest','Optional: Spaziergang über den Campuhan-Höhenweg am frühen Morgen'],mv:'kein Transfer',meal:'Frühstück'},
 {kind:'program',h:0,tags:['Wandern', 'Basteln', 'Dorfbesuch'],hl:'Opfergaben basteln im Dorf',scene:'rice',t:'Natur und Dorfleben',w:'Ubud',land:'Bali',at:'ubud',on:['ubud','tegal'],icon:'🌾',mode:'Dorfbesuch und Wanderung',view:[-8.47,115.27,0.42],
  route:['ubud','tegal','ubud'],
  li:['Dorfbesuch und Wanderung (ca. 2,5 Std.) mit örtlichem Führer','Canang-Sari-Opfergaben basteln, Mittagessen im Dorf','Reisterrassen von Tegallalang'],mv:'kurze Transfers',meal:'Frühstück, Mittagessen'},
 {kind:'free',h:0,tags:['Pool', 'frei'],hl:'Noch ein freier Tag in Ubud',scene:'jungle',t:'Ein freier Tag',w:'Ubud',land:'Bali',at:'ubud',on:['ubud'],icon:'🏊',mode:'Freizeit',view:[-8.507,115.263,0.42],
  li:['Pool, Markt und Palast von Ubud','Optional: Kochkurs oder Yoga','Optional: Tanzabend am Palast von Ubud'],mv:'kein Transfer',meal:'Frühstück'},
 {kind:'program',h:3,tags:['Reisterrassen', 'Tempel', 'Tagesausflug'],hl:'Spaziergang durch die Reisterrassen von Jatiluwih',scene:'temple',t:'Tagesausflug in die Berge',w:'Ubud, Ausflug nach Jatiluwih',land:'Bali',at:'ubud',on:['jatiluwih','tamanayun','ubud'],icon:'🚐',mode:'Tagesausflug mit Fahrer',view:[-8.44,115.2,0.5],
  route:['ubud','jatiluwih','tamanayun','ubud'],
  li:['Fahrt ins Hochland, ohne Koffer und ohne Hotelwechsel','Spaziergang durch die Reisterrassen von Jatiluwih (UNESCO-Welterbe)','Auf dem Rückweg der Königstempel Taman Ayun'],mv:'Fahrer, zusammen ca. 3 Std. Fahrt (geschätzt)',meal:'Frühstück'},
 {kind:'travel',h:1,tags:['kurze Fahrt', 'Strand'],hl:'Nachmittags schon am Strand',scene:'beach',t:'An den Strand von Sanur',w:'Ubud → Sanur',land:'Bali',at:'ubud',on:['sanur'],icon:'🚐',mode:'Fahrt an die Küste',view:[-8.6,115.26,0.42],
  route:['ubud','sanur'],
  li:['Später Start nach dem Frühstück','Optional: Stopp im Bali Bird Park, er liegt am Weg','Nachmittag am Strand'],mv:'Transfer ca. 1 Std.',meal:'Frühstück'},
 {kind:'free',h:0,tags:['Strand', 'frei'],hl:'Strandtag in Sanur',scene:'beach',t:'Ein Strandtag',w:'Sanur',land:'Bali',at:'sanur',on:['sanur'],icon:'🏖️',mode:'Freizeit',view:[-8.69,115.262,0.42],
  li:['Strand und Pool, das Meer ist hinter dem Riff flach und ruhig','Optional: Radtour auf der Strandpromenade','Optional: Strandmassage'],mv:'kein Transfer',meal:'Frühstück'},
 {kind:'program',h:1.5,tags:['Schnellboot', 'Insel', 'Baden'],hl:'Rund 30 Minuten im Schnellboot',scene:'bay',t:'Tagesausflug nach Nusa Lembongan',w:'Sanur, Ausflug nach Nusa Lembongan',land:'Bali',at:'sanur',on:['lemb','bruecke','tear'],icon:'🚤',mode:'Inselausflug per Schnellboot',view:[-8.68,115.37,0.6],
  route:['sanur',[-8.69,115.36],'lemb',[-8.664,115.461],'lemb','bruecke','tear','lemb',[-8.69,115.36],'sanur'],legs:['boat','boat','road','road','road','road','road','boat','boat'],
  li:['Mit dem Schnellboot hinüber, nur mit Tagesgepäck','Bootsfahrt durch die Mangroven, Gelbe Brücke und die Brandung am Devil\u2019s Tear','Baden und Mittagessen in einer Bucht, am Nachmittag zurück','Optional: stattdessen Tagestour nach Nusa Penida zu den Kelingking-Klippen, deutlich längerer Tag'],mv:'Schnellboot hin und zurück, auf der Insel kurze Fahrten, zusammen ca. 1,5 Std. (geschätzt)',meal:'Frühstück'},
 {kind:'free',h:0,tags:['Strand', 'frei'],hl:'Ein ganzer Tag am Meer',scene:'beach',t:'Ein freier Tag am Meer',w:'Sanur',land:'Bali',at:'sanur',on:['sanur'],icon:'🤿',mode:'Freizeit',view:[-8.69,115.262,0.42],
  li:['Strand und Pool','Optional: Schnorcheln oder Wassersport','Optional: Yoga'],mv:'kein Transfer',meal:'Frühstück'},
 {kind:'program',h:0,tags:['Strand', 'Essen'],hl:'Foodie-Tour durch Denpasar',scene:'city',t:'Strand und Foodie-Tour',w:'Sanur',land:'Bali',at:'sanur',on:['sanur','denpasar'],icon:'🍜',mode:'Foodie-Tour am Nachmittag',view:[-8.67,115.24,0.42],
  route:['sanur','denpasar','sanur'],
  li:['Vormittag am Strand','Nachmittags geführte Foodie-Tour durch Denpasar','Letzter Abend am Meer'],mv:'kurze Transfers',meal:'Frühstück, Foodie-Tour'},
 {kind:'travel',h:0.75,tags:['Heimflug'],hl:'Letztes Frühstück am Meer',scene:'plane',t:'Heimflug',w:'Sanur → Flughafen Denpasar',land:'Bali',at:'sanur',on:['dps'],icon:'🚐',mode:'Transfer zum Flughafen',view:[-8.72,115.21,0.42],
  route:['sanur','dps'],
  li:['Letztes Frühstück am Meer','Zimmer bis zum Mittag, danach Pool und Strand des Hotels','Transfer zum Flughafen Denpasar, Abflug am Abend'],mv:'Transfer ca. 30 Min. bis 1 Std.',meal:'Frühstück'},
 {fin:1,t:'Von Singapur über Ubud an den Strand von Sanur',w:'Die ganze Reise',land:'Singapur + Bali',on:[],icon:'',mode:'Ganze Route',view:[-8.2,115.17,1.94],
  li:['Singapur: 2 Nächte','Ubud: 5 Nächte','Sanur: 5 Nächte'],stay:'12 Hotelnächte',mv:'Flug, Fahrer und Schnellboot',meal:'Frühstück täglich ab Tag 2'}
],
stays:[['Parkroyal',1,2,'Parkroyal Collection Marina Bay'],['Adiwana Unagi',3,7,'Adiwana Unagi Suites'],['Maya Sanur',8,12,'Maya Sanur Resort & Spa']],
ratingsAsOf:'31.12.2026',
// s: Hotelkategorie in Sternen laut Booking.com (Stand ratingsAsOf). r, n: Bewertung bei Google; für die beiden Häuser auf Bali so, wie LetsFG sie am 31.12.2026 nennt,
// deshalb ohne pid (der Link sucht das Haus bei Google Maps über den Namen).
hotels:{
 'Parkroyal Collection Marina Bay':{s:5,pid:'ChIJi3Yo3omn2EcRlEZHa2dwQfQ',r:4.5,n:6978},
 'Adiwana Unagi Suites':{s:5,r:4.9,n:2459},
 'Maya Sanur Resort & Spa':{s:5,r:4.8,n:7384}
},
lastNight:'Heimflug',finTonight:'12 Nächte in <b>3 Hotels</b>',finOf:'Tage, 3 Hotels',
included:['12 Übernachtungen mit Frühstück in drei Hotels','Fahrer mit Auto für alle Strecken auf Bali und für den Tagesausflug nach Jatiluwih','Dorfbesuch bei Ubud mit Führer und Mittagessen','Schnellboot nach Nusa Lembongan und zurück, Inseltour mit Mangrovenboot','Foodie-Tour in Denpasar','Eintritte für Jatiluwih, Taman Ayun und Tegallalang','10 % Aufschlag für Buchungsgebühren, Wechselkurse und Unvorhergesehenes'],
notIncluded:'An- und Abreise, Flug Singapur – Denpasar, optionale Ausflüge, Mahlzeiten außer Frühstück, Einreise- und Visagebühr, Versicherung, Trinkgelder. Anders als beim Veranstalter gibt es keinen Ansprechpartner vor Ort und keine Absicherung als Pauschalreise.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Mahlzeiten außer dem Frühstück','Optionale Ausflüge','Trinkgelder','Versicherung'],
own:{
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.1,dates:'11.07.–23.07.2027',
 sources:{
  letsfg:['LetsFG, Hotelsuche','https://letsfg.co/de'],
  fahrer:['Bali Holiday Secrets, Preise für Fahrer mit Auto 2026','https://www.baliholidaysecrets.com/book-private-car-driver/'],
  fahrerweg:['Bali Holiday Secrets, Festpreise für Fahrten nach Sanur','https://www.baliholidaysecrets.com/how-to-get-to-sanur/'],
  rocky:['The Lembongan Traveller, Preise von Rocky Fast Cruise','https://thelembongantraveller.com/rocky-fast-cruises'],
  dorf:['GoWithGuide, Dorfspaziergang in Penestanan','https://gowithguide.com/indonesia/tour/bali-authentic-balinese-village-walk-canang-sari-family-meal-26604'],
  mangrove:['Adeeva Tours, Mangroventour im traditionellen Boot','https://adeevatours.com/book-lembongan-mangrove-tour-by-traditional-boat'],
  foodie:['A Chef\u2019s Tour, Bali Bites in Denpasar','https://achefstour.com/tour/bali-food-tour'],
  eintritt:['Bali Holiday Secrets, Eintrittspreise auf Bali','https://www.baliholidaysecrets.com/bali-entrance-fees/'],
  changi:['Flughafen Changi, Taxipreise','https://www.changiairport.com/en/airport-guide/transport/leaving-the-airport.html']
 },
 groups:[
  {label:'Unterkünfte, 12 Nächte',src:'letsfg',items:[
   ['Singapur, 2 Nächte','Parkroyal Collection Marina Bay, 5 Sterne, wie beim Veranstalter, Zimmer „Lifestyle Premier“ mit Frühstück, stornierbar',694],
   ['Ubud, 5 Nächte','Adiwana Unagi Suites, 5 Sterne, rund 2 km nördlich des Palasts von Ubud, Zimmer „Suite“ mit Frühstück, nicht stornierbar (stornierbar im Zimmer „Club“ 830 €)',813],
   ['Sanur, 5 Nächte','Maya Sanur Resort & Spa, 5 Sterne, am Strand, mit Kinderclub, Zimmer mit Gartenblick und Frühstück, nicht stornierbar (stornierbar 1.762 €)',1308]]},
  {label:'Fahrer, Boot und Ausflüge',list:true,items:[
   ['Fahrer Ubud nach Sanur','Bali Holiday Secrets, Festpreis je Auto 41,30 US-Dollar',39,null,'fahrerweg'],
   ['Fahrer Sanur zum Flughafen','Bali Holiday Secrets, Festpreis je Auto 34,50 US-Dollar, genannt für die Gegenrichtung',33,null,'fahrerweg'],
   ['Tagesausflug Jatiluwih mit Fahrer','Bali Holiday Secrets, Auto mit Fahrer für 10 Stunden, 83 US-Dollar; angesetzt ist der höhere Tarif für Nord-Bali',78,null,'fahrer'],
   ['Schnellboot Sanur und Nusa Lembongan','Rocky Fast Cruise, hin und zurück mit Abholung am Hotel, Steg zu Steg; 55 australische Dollar je Erwachsenem, 35 für das Kind',89,null,'rocky'],
   ['Dorfspaziergang bei Ubud','Penestanan, privat, 3 Stunden mit Opfergaben-Basteln und Mittagessen; regulär 32 US-Dollar je Person, zurzeit für 16 angeboten',91,null,'dorf'],
   ['Mangrovenboot auf Nusa Lembongan','Adeeva Tours, 187.500 Rupiah je Person, Kind voll gerechnet',29,null,'mangrove'],
   ['Foodie-Tour in Denpasar','A Chef\u2019s Tour, 15:30 bis 19:30 Uhr, 45 US-Dollar je Erwachsenem, Kind die Hälfte',106,null,'foodie'],
   ['Eintritte','Jatiluwih, Taman Ayun, Tegallalang; zusammen 485.000 Rupiah',25,null,'eintritt']]},
  {label:'Noch ohne festen Preis',est:true,items:[
   ['Fahrer Flughafen nach Ubud','der Anbieter nennt den Preis erst im Buchungsformular; angesetzt wie Ubud nach Sanur',40,null,'fahrerweg'],
   ['Singapur','zwei Taxifahrten Flughafen und Hotel nach Taxameter; der Flughafen nennt 25 bis 45 Singapur-Dollar je Fahrt plus Zuschlag',60,null,'changi'],
   ['Fahrzeug mit Fahrer auf Nusa Lembongan','Gelbe Brücke und Devil\u2019s Tear, etwa ein halber Tag',25],
   ['Kurze Fahrten','zum Dorfspaziergang, nach Tegallalang und zur Foodie-Tour',35]]}],
 // fx: nur zum Nachrechnen, wie in diy.js
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar = 19.605 Rupiah = 1,3800 Singapur-Dollar = 1,6370 australische Dollar (EZB, 30.12.2026)',
 notes:[
  'Hotelpreise: Angebote für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer. Sie ändern sich täglich.',
  'Fahrer, Boot und Ausflüge: Preise aus den Preislisten der Anbieter, am 31.12.2026 erneut gelesen und unverändert; die Euro-Beträge folgen dem neuen Kurs. Sie sind nicht für euren Termin zugesagt; im Juli und August können Boote und Touren teurer oder ausgebucht sein.',
  'Ein Kindersitz ist beim Fahrer wählbar, der Aufpreis steht nicht in der Preisliste. Parkgebühren und Trinkgelder sind nicht eingerechnet.',
  'Geschätzt bleibt, wofür kein Anbieter einen Preis nennt.']},
changes:[
 'Drei Hotels statt fünf: Munduk und Nusa Lembongan entfallen als Übernachtungsorte, dafür fünf Nächte am Stück in Ubud und in Sanur.',
 'Die Berge bleiben als Tagesausflug ab Ubud zu den Reisterrassen von Jatiluwih. Der Wassertempel Ulun Danu entfällt, er läge noch einmal rund 45 Minuten weiter nördlich.',
 'Nusa Lembongan bleibt als Tagesausflug mit dem Schnellboot ab Sanur, ohne Koffer am Strand. Nusa Penida mit den Kelingking-Klippen ist nur noch optional: Für ein Kind von 6 Jahren ist das ein langer Tag auf schlechten Straßen.',
 'Der Ankunftstag auf Bali endet nach rund 1,5 Stunden Fahrt in Ubud statt nach 3 Stunden in Munduk. Die Foodie-Tour liegt nicht mehr auf einem Reisetag.',
 'Tagesausflüge zählen hier als Transferzeit mit (Jatiluwih 3 Std., Lembongan 1,5 Std.). Beim Veranstalter stehen die Ausflugstage mit 0 Std. in der Rechnung, auch der Tag auf Nusa Penida.']
};

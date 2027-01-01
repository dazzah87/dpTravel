// Eigener Entwurf für die Herbstferien in Berlin und Brandenburg (11.10.–23.10.2027), abgeleitet von der Veranstalterreise C (japan-12-tage): Programm und Preise für Oktober geprüft. Der frühere Entwurf für Ostern (C2) ist entfernt (Daryl, 31.12.2026).
// Wetter für den Vergleich: eigener Eintrag in wetter.js. Flüge: eigener Eintrag in flights.js (kein same, anderer Termin als die Reise aus basis).
// Aufbau wie trips/bali-entschleunigt.js (own, basis, changes, compare:false). boxes: weitere Kästen unter „Was anders ist“ (h = Überschrift, items = Zeilen, ol:true = nummeriert, src = Quellen).
module.exports={
variant:'C3',compare:false,basis:'japan-12-tage',
slug:'japan-entschleunigt-herbst',url:'https://www.familien-reisen.com/privatreisen/japan-for-family-individuell/',stand:'31.12.2026',
title:'Japan entschleunigt im Herbst Reiseverlauf',h1:'Japan entschleunigt im Herbst',sub:'Der entschleunigte Entwurf für die Herbstferien, 9. bis 22. Oktober 2027: fünf Nächte Tokio, vier Nächte Kyoto, zwei Nächte Osaka. Mild statt kühl, ohne Kirschblüte und noch vor dem Herbstlaub',
facts:['12 Tage, Herbstferien','selbst gebucht','eigener Entwurf, kein Veranstalter','Tokio bis Osaka'],
mapLabel:'Karte von Zentraljapan mit der Reiseroute von Tokio über Kyoto nach Osaka',
search:'Animierte Präsentation eines eigenen, entschleunigten Entwurfs der 12-tägigen Familienreise durch Japan. Eine Karte zeichnet die Route Tag für Tag von Tokio über Kyoto bis Osaka, mit Ausflügen zum Fuji, nach Nara und Himeji; daneben stehen Ort, Programm, Unterkunft und Fahrzeit des Tages. Am Ende zeigt die Karte die ganze Route. Darunter die eigene Rechnung für den Oktober, was für und gegen die Reisezeit spricht, der Buchungsweg und die Pässe, die sich lohnen.',
proj:{lon0:133.9,lat0:37,kx:145,ky:177},
shapes:[
 {k:'hills',items:[[35.36,138.73,34,26],[35.9,137.7,60,90],[36.3,138.6,70,50],[35.4,136.3,30,50],[34.2,135.9,50,60]]}
],
riverNames:[],finStops:['tokyo','kyoto','osaka'],
labels:[['JAPAN',36.1,137.2],['Fuji',35.5,138.55,1],['Pazifik',33.9,138.2,1],['Japanisches Meer',36.6,135.6,1]],
flight:{out:'Ab Berlin nach Tokio mit einem Umstieg ab rund 17 Std.;',back:'zurück ab Osaka (Kansai) mit Umstieg ab rund 17 Std.'},
tz:['+7 Std.','nach der Zeitumstellung am 31.10. wieder +8'],
highlights:['Sensō-ji in Asakusa','Zoo in Ueno oder teamLab','Fuji mit erstem Schnee über roten Kochia-Büschen','Fahrt im Shinkansen','Bambushain und Goldener Pavillon','Torii-Tunnel von Fushimi Inari','Hirsche im Nara-Park','Burg Himeji','Aquarium und Dotonbori in Osaka'],
places:{
 hnd:{n:'Flughafen Tokio-Haneda',c:[35.549,139.78],side:1},
 tokyo:{n:'Tokio',c:[35.686,139.727],side:-1},
 asakusa:{n:'Asakusa',c:[35.714,139.797],side:1,minor:1},
 ueno:{n:'Ueno',c:[35.716,139.773],side:-1,minor:1},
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
  li:['Kein Programm: Mit dem günstigsten Flug landet ihr erst um 23:55 am Sonntag, mit dem schnellsten schon um 07:00','So spät fährt kaum noch eine Bahn: mit dem Taxi ins Hotel, die Rezeption ist rund um die Uhr besetzt','Mit dem frühen Flug: Koffer abgeben, im Park Shinjuku Gyoen wach bleiben, früh schlafen'],mv:'Taxi ca. 30 Min. oder Bahn ca. 45 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Tempel', 'ruhiger Tag'],hl:'Sensō-ji in Asakusa',scene:'temple',t:'Asakusa, sonst nichts',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','asakusa'],icon:'⛩️',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Ausschlafen: Ihr seid erst nach Mitternacht im Hotel, der Tag beginnt gegen Mittag','Nur Asakusa: Donnertor, Ladengasse Nakamise und der Tempel Sensō-ji, zusammen rund 1 km zu Fuß','Pause am Sumida-Fluss, danach zurück ins Hotel und früh schlafen','Der Montag, 11. Oktober, ist in Japan Feiertag (Tag des Sports): In Asakusa wird es voller als sonst','Optional: Aussicht vom Tokyo Skytree, eine Station weiter, mit Aufzug und Aquarium im Haus'],mv:'U-Bahn, je Strecke rund 20 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Schrein', 'Stadt', 'Garten'],hl:'Die Kreuzung von Shibuya',scene:'city',t:'Meiji-Schrein und Shibuya',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','shibuya'],icon:'🏙️',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Durch den Wald zum Meiji-Schrein, hin und zurück rund 1,5 km auf breiten Kieswegen','Pause mit Crêpe in der Takeshita-Straße in Harajuku','Eine Station mit der Bahn nach Shibuya statt 1,5 km zu Fuß: die große Kreuzung von oben ansehen, einmal hinübergehen','Nachmittags frei: Spielplatz im Garten Shinjuku Gyoen, zehn Minuten vom Hotel, oder Ruhe im Zimmer'],mv:'U-Bahn und zu Fuß',meal:'nach eigener Wahl'},
 {kind:'program',h:4,tags:['Fuji', 'See', 'Zug'],hl:'Der Fuji über dem Kawaguchi-See',scene:'bay',t:'Tagesausflug zum Fuji',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','kawaguchi'],icon:'🗻',mode:'Tagesausflug mit dem Zug',view:[35.6,139.25,1.5],
  route:['tokyo','kawaguchi','tokyo'],legs:['rail','rail'],
  li:['Direktzug „Fuji Excursion“ ab Shinjuku um 8:30 oder 9:30, zurück um 15:00; die Zeiten stammen aus dem Fahrplan von 2026','Am See mit dem Rundbus statt zu Fuß: Seilbahn zum Aussichtspunkt, Ausflugsschiff, beides im Sitzen','Oishi-Park am Nordufer: Die Kochia-Büsche sind Mitte bis Ende Oktober rot, dahinter der Fuji; viel Platz zum Rennen','Die Chureito-Pagode mit rund 400 Stufen lasst ihr besser aus','Der längste Tag der Reise: knapp 2 Std. Zug je Strecke. Nur bei klarer Sicht fahren, sonst mit Tag 3 oder 5 tauschen (Plätze neu buchen) oder ganz streichen. Jacke mitnehmen, am See sind es 18 Grad am Tag'],mv:'Zug je Strecke knapp 2 Std.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Zoo', 'Museum', 'frei'],hl:'Ein Tag nach Wunsch des Kindes',scene:'city',t:'Zoo, teamLab oder Ghibli',w:'Tokio',land:'Japan',at:'tokyo',on:['tokyo','ueno','odaiba'],icon:'🎡',mode:'auf eigene Faust',view:[35.68,139.75,0.6],
  li:['Ein Ziel, nicht zwei: der Zoo im Ueno-Park (Pandas gibt es dort seit Januar 2026 nicht mehr) oder das digitale Kunstmuseum teamLab in Odaiba','Oder: Ghibli-Museum in Mitaka, Karten nur im Vorverkauf','Bei Regen: teamLab oder das Naturkundemuseum in Ueno, beides drinnen','Nachmittags frei; wer noch mag, geht in eine Spielhalle in Akihabara'],mv:'Bahn, je Strecke 20 bis 40 Min.',meal:'nach eigener Wahl'},
 {kind:'travel',h:2.75,tags:['Shinkansen', 'Gion'],hl:'Im Shinkansen nach Kyoto',scene:'train',t:'Mit dem Shinkansen nach Kyoto',w:'Tokio → Kyoto',land:'Japan',at:'tokyo',on:['tokyo','kyoto'],icon:'🚄',mode:'Shinkansen',view:[35.2,137.7,4.6],
  route:['tokyo','kyoto'],legs:['rail'],
  li:['Vormittags in Ruhe packen, Shinkansen „Nozomi“ ab Bahnhof Tokio gegen Mittag, rund 2 Std. 15 Min., rechts sitzen für den Blick auf den Fuji','Bento für die Fahrt am Bahnhof kaufen','Koffer ins Apartment, die Küche für das erste Abendessen nutzen','Optional: am frühen Abend mit dem Taxi nach Gion, kurzer Gang durch die Gasse Hanamikoji'],mv:'U-Bahn und Shinkansen, zusammen ca. 2 Std. 45 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Bambus', 'Tempel', 'Garten'],hl:'Der Bambushain von Arashiyama',scene:'temple',t:'Arashiyama',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto','arashi'],icon:'🎋',mode:'auf eigene Faust',view:[35.0,135.74,0.5],
  li:['Früh nach Arashiyama: Bambushain vor 9 Uhr, der Weg ist nur 400 m lang. Es ist Samstag, später wird es sehr voll','Danach der Garten des Tenryū-ji gleich daneben','Mittags am Fluss: Picknick, Ruderboot oder Eis','Optional: Affenpark, 20 Minuten steil bergauf, oder die Bummelbahn Sagano durch die Schlucht (Plätze vorab)','Nachmittags zurück ins Apartment. Der Goldene Pavillon liegt eine halbe Stunde Busfahrt entfernt und steht deshalb an Tag 8'],mv:'Bahn je Strecke 15 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Tempel', 'Altstadt', 'frei'],hl:'Die Holzterrasse von Kiyomizu-dera',scene:'temple',t:'Kiyomizu-dera und ein Ziel nach Wahl',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto'],icon:'⛩️',mode:'auf eigene Faust',view:[35.0,135.74,0.5],
  li:['Vormittags Kiyomizu-dera: mit dem Taxi bis nah an den Tempel, dann die Gassen Sannen-zaka und Ninen-zaka bergab, rund 1 km','Mittagspause im Apartment','Nachmittags ein Ziel nach Wahl: Goldener Pavillon Kinkaku-ji (Rundweg 600 m, mit dem Taxi), das Eisenbahnmuseum oder ein Spielplatz','Der Philosophenweg (2 km) entfällt. Nintendo-Museum in Uji nur mit Karten aus der Verlosung'],mv:'Taxi, je Fahrt 10 bis 20 Min.',meal:'nach eigener Wahl'},
 {kind:'program',h:2,tags:['Schrein', 'Hirsche'],hl:'Hirsche im Nara-Park',scene:'temple',t:'Fushimi Inari und Nara',w:'Kyoto',land:'Japan',at:'kyoto',on:['kyoto','fushimi','nara'],icon:'🦌',mode:'Tagesausflug mit der Bahn',view:[34.84,135.8,0.8],
  route:['kyoto','fushimi','nara','kyoto'],legs:['rail','rail','rail'],
  li:['Morgens Fushimi Inari, nur der untere Teil: durch die ersten Torii-Tunnel und zurück, rund eine Stunde. Der ganze Berg wären 4 km und über zwei Stunden','Mit derselben Bahnlinie weiter nach Nara, vom Bahnhof mit dem Bus zum Park','Hirsche füttern, Großer Buddha im Tōdai-ji; dazwischen rund 1,5 km zu Fuß mit vielen Pausen bei den Hirschen','Zu viel? Dann Fushimi Inari streichen oder auf den Nachmittag von Tag 8 legen','Am Abend die Koffer für Osaka abgeben (Gepäckversand)'],mv:'Bahn, zusammen ca. 2 Std.',meal:'nach eigener Wahl'},
 {kind:'travel',h:2.75,tags:['Burg', 'Zug'],hl:'Die weiße Burg von Himeji',scene:'temple',t:'Über Himeji nach Osaka',w:'Kyoto → Osaka',land:'Japan',at:'kyoto',on:['kyoto','himeji','osaka'],icon:'🏯',mode:'Bahn mit Halt in Himeji',view:[34.85,135.2,1.9],
  route:['kyoto','himeji','osaka'],legs:['rail','rail'],
  li:['Mit dem Schnellzug nach Himeji, nur mit Tagesrucksack','Vom Bahnhof mit Bus oder Taxi zur Burg (sonst 1 km). Im Turm geht es sechs Stockwerke über steile Holztreppen, auf Socken; wer nicht mag, bleibt im Hof','Der Garten Kōko-en nur, wenn noch Kraft da ist','Am Nachmittag weiter nach Osaka, die Koffer warten im Hotel','Abends Lichter und Straßenküche in Dotonbori, zehn Minuten zu Fuß'],mv:'Bahn 1 Std. 35 Min. und 1 Std., dazu Wege',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Aquarium', 'Riesenrad', 'Hafen'],hl:'Walhaie im Aquarium Kaiyukan',scene:'bay',t:'Aquarium und Hafen',w:'Osaka',land:'Japan',at:'osaka',on:['osaka','kaiyukan'],icon:'🐋',mode:'auf eigene Faust',view:[34.66,135.47,0.5],
  li:['Aquarium Kaiyukan, Karten mit Zeitfenster vorab; ein Rundgang abwärts, rund zwei Stunden','Riesenrad am Hafen gleich daneben','Nachmittags frei','Optional: Cup-Noodles-Museum in Ikeda, eigene Nudelsuppe gestalten','Abends Okonomiyaki oder Takoyaki in Namba'],mv:'U-Bahn je Strecke ca. 25 Min.',meal:'nach eigener Wahl'},
 {kind:'travel',h:0.75,tags:['Burg', 'Heimflug'],hl:'Letzter Tag mit Zeit bis zum Abend',scene:'city',t:'Burg Osaka und Heimflug',w:'Osaka',land:'Japan',at:'osaka',on:['osaka','kix'],icon:'✈️',mode:'Bahn zum Flughafen',view:[34.56,135.4,0.75],
  route:['osaka','kix'],legs:['rail'],
  li:['Koffer im Hotel lassen, Burg Osaka von außen und der Park; im Park fährt eine kleine Bahn, der Turm hat einen Aufzug','Mit dem günstigsten Flug (18:55) fahrt ihr gegen 15 Uhr zum Flughafen','Mit dem schnellsten Flug (22:15) bleibt Zeit bis zum frühen Abend','Der Zug zum Flughafen fährt am Hotel ab'],mv:'Nankai-Bahn ab Namba ca. 45 Min.',meal:'nach eigener Wahl'},
 {fin:1,t:'Von Tokio bis Osaka',w:'Die ganze Reise',land:'Japan',on:[],icon:'',mode:'Ganze Route',view:[35.1,137.3,5.9],
  li:['Tokio: 5 Nächte','Kyoto: 4 Nächte','Osaka: 2 Nächte'],stay:'11 Nächte in 3 Unterkünften',mv:'Shinkansen, Bahn und U-Bahn',meal:'nach eigener Wahl, Küche in Kyoto und Osaka'}
],
stays:[['Toshi Center Hotel',1,5,'Toshi Center Hotel'],['MIMARU Kyoto',6,9,'MIMARU Kyoto Nijo Castle'],['Fraser Residence',10,11,'Fraser Residence Nankai Osaka']],
ratingsAsOf:'31.12.2026',starsSrc:'Booking.com',
// s: Hotelkategorie in Sternen laut Booking.com (starsSrc, Stand ratingsAsOf), sOwn: Angabe des Hauses selbst. r, n: Bewertung und Zahl der Bewertungen bei Google Maps, abgelesen am 31.12.2026 (ohne Place-ID, der Link sucht nach dem Namen). Bei Booking.com: Toshi Center 8,6 (6.148 Bewertungen), MIMARU 9,1, Fraser 9,2 von 10.
// Toshi Center Hotel (Daryl, 31.12.2026: Tokio tauschen, um zu sparen): bei Google 4,0 aus 3.098 Bewertungen, am 31.12.2026 in Google Maps abgelesen. Vorher Tokyu Stay Yotsuya für 1.540 € (Google 4,4).
hotels:{
 'Toshi Center Hotel':{s:4,r:4.0,n:3098},
 'MIMARU Kyoto Nijo Castle':{s:4,sOwn:1,r:4.8,n:784},
 'Fraser Residence Nankai Osaka':{s:4,r:4.5,n:1041}
},
lastNight:'Heimflug ab Osaka',finTonight:'11 Nächte in <b>3 Unterkünften</b>',finOf:'Tage, 3 Unterkünfte',
included:['11 Übernachtungen ohne Frühstück in drei Unterkünften, zwei davon Apartments mit Küche','Shinkansen von Tokio nach Kyoto mit reservierten Plätzen','Direktzug zum Fuji und zurück','Tagespass für die Bahn über Himeji nach Osaka','U-Bahn, Busse und Bahnen in den Städten, Taxi am Ankunftsabend','Gepäckversand von Kyoto nach Osaka','Eintritte für die genannten Ziele','10 % Aufschlag für Wechselkurs und Unvorhergesehenes'],
// endNotIncluded: was im Endpreis der Seite sicher fehlt, aber keinen festen Betrag hat; steht dort vor der allgemeinen Liste
endNotIncluded:'Übernachtungssteuern der Städte (wenige Euro je Nacht)',
notIncluded:'An- und Abreise, alles Essen (auch Frühstück), Reiseleitung, Übernachtungssteuern der Städte (wenige Euro je Nacht), Versicherung. Anders als beim Veranstalter gibt es keinen Ansprechpartner vor Ort, keine Führung am ersten Tag und keine Absicherung als Pauschalreise.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Alles Essen, auch das Frühstück','Übernachtungssteuern der Städte, wenige Euro je Nacht','Versicherung'],
own:{
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.1,dates:'10.10.–21.10.2027',
 sources:{
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  fujiex:['Ekitan, Fuji Excursion: Fahrplan und Preise (Stand 14.03.2026)','https://ekitan.com/en/article/fujikaiyu'],
  fares:['Hidden Japan Gems, Einzelpreise im Shinkansen 2026','https://hiddenjapan-gems.com/jr-pass-vs-individual-tickets-2026/'],
  kansai:['JR West, Kansai Area Pass','https://www.westjr.co.jp/global/en/ticket/pass/kansai/']
 },
 groups:[
  {label:'Unterkünfte, 11 Nächte, ohne Frühstück',src:'booking',items:[
   ['Tokio, 5 Nächte','10. bis 15.10., Toshi Center Hotel, 4 Sterne, bei Google 4,0 von 5 aus 3.098 Bewertungen, bei Booking.com 8,6 von 10 aus 6.148, drei Minuten vom U-Bahnhof Nagatacho, zehn Minuten zu Fuß zum Kaiserpalast, Rezeption rund um die Uhr. Zweibettzimmer für Nichtraucher mit 23 m² und drei Einzelbetten, für zwei Erwachsene und ein Kind, Rate ohne Erstattung; kostenlos stornierbar bis 07.10. kostet es 1.142 €. Keine Kochnische und keine Waschmaschine im Zimmer, dafür Waschmaschinen im Haus. Gewählt, um zu sparen: Das Apartmenthotel Tokyu Stay Yotsuya mit Waschmaschine und Kochnische im Zimmer kostet 1.540 € und ist bei Google mit 4,4 besser bewertet, Mitsui Garden Hotel Ueno 2.140 €, das Apartmenthotel MIMARU Tokyo Ueno East 2.487 €',914],
   ['Kyoto, 4 Nächte','15. bis 19.10., MIMARU Kyoto Nijo Castle, Apartment mit Küche und Essplatz. Für das Hotel Keio Prelia aus dem Angebot des Veranstalters lieferte die Suche für diese Nächte kein Ergebnis',998],
   ['Osaka, 2 Nächte','19. bis 21.10., Fraser Residence Nankai Osaka, Apartment am Bahnhof Namba, von dort fährt der Zug zum Flughafen; Cross Hotel aus dem Angebot kostet 494 €',279]]},
  {label:'Bahn mit festem Preis',list:true,items:[
   ['Shinkansen Tokio nach Kyoto','Nozomi, reservierte Plätze, 14.170 Yen je Erwachsenem, Kind die Hälfte',204,null,'fares'],
   ['Fuji Excursion hin und zurück','Shinjuku bis Kawaguchi-See, 4.200 Yen je Strecke und Erwachsenem; Kind mit der Hälfte gerechnet, die Quelle nennt keinen Kinderpreis',121,null,'fujiex'],
   ['Kansai Area Pass, 1 Tag','für Kyoto, Himeji und Osaka an Tag 10; 2.800 Yen je Erwachsenem, 1.400 für das Kind. Einzeln kosten die Fahrten rund 3.800 Yen',40,null,'kansai']]},
  {label:'Nahverkehr und Gepäck',est:true,items:[
   ['Taxi vom Flughafen Haneda','nach der Landung um 23:55, mit Nachtzuschlag',60],
   ['U-Bahn und Bahn in Tokio','Tokyo Subway Ticket für 72 Stunden (2.000 Yen, Kind 1.000) und Guthaben auf der Suica-Karte',64],
   ['Bahn nach Nara und zurück','Linie JR Nara über Fushimi Inari, 720 Yen je Strecke',21],
   ['Busse und U-Bahn in Kyoto','zwei Tagespässe zu 1.100 Yen, sonst zu Fuß',32],
   ['U-Bahn in Osaka und Bahn zum Flughafen','Nankai ab Namba rund 970 Yen je Erwachsenem',31],
   ['Taxi für kurze Wege mit Kind','rund acht kurze Fahrten in Kyoto, Himeji und Nara statt Bus oder Fußweg, je etwa 1.300 Yen',60],
   ['Gepäckversand Kyoto nach Osaka','zwei Koffer, über die Rezeption aufgegeben',29]]},
  {label:'Eintritte',kurz:'Eintritte für die genannten Ziele',est:true,items:[
   ['Eintritte','teamLab, Seilbahn und Schiff am Kawaguchi-See, Tempel in Kyoto, Burg Himeji (für Gäste aus dem Ausland 2.500 Yen, Kinder frei), Aquarium, Riesenrad, Burg Osaka',260]]}],
 fx:'Umgerechnet mit 1 € = 173,21 Yen (EZB, 24.12.2026)',
 notes:[
  'Hotelpreise: Angebote von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer, abgerufen am 31.12.2026, gut neun Monate vor der Reise. Alle drei sind Raten ohne Frühstück, in der Zimmerliste von Booking.com am 31.12.2026 geprüft; in Tokio und Osaka gibt es Frühstück nur gegen Aufpreis, in Kyoto bietet Booking.com keine Rate mit Frühstück an. Die Preise ändern sich täglich. Tokio ist eine Rate ohne Erstattung, Kyoto die günstigste Rate mit besonderen Stornobedingungen; kostenlos stornierbar kosten sie 1.142 € und 1.078 €. Osaka ist bis 15.10. kostenlos stornierbar. Mit dem Apartmenthotel Tokyu Stay Yotsuya in Tokio (Waschmaschine und Kochnische im Zimmer) kosten die drei Unterkünfte 2.817 € statt 2.191 €.',
  'Die Übernachtungssteuern der Städte sind in den Hotelpreisen nicht enthalten und stehen nicht in der Rechnung.',
  'Bahnpreise mit festem Preis stammen aus den genannten Quellen und sind nicht für euren Termin zugesagt; Fahrpläne und Preise für Oktober 2027 stehen noch nicht fest. Kinder von 6 bis 11 Jahren zahlen in Japan die Hälfte.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe.',
  'Ferienwohnungen über Airbnb konnte ich nicht mit Preisen abrufen. Seit dem Gesetz von 2018 brauchen sie eine Registrierung, das Angebot ist kleiner als bei eurer Reise 2017. Die Apartmenthotels hier bieten dasselbe (Küche, Waschmaschine, Platz) mit Rezeption und Gepäckaufbewahrung.']},
changes:[
 'Auf das Tempo eines sechsjährigen Kindes gekürzt: je Tag ein Hauptziel, mittags eine Pause, kurze Wege mit Taxi oder Bus. Ueno und Asakusa sind getrennt, der Goldene Pavillon ist von Arashiyama gelöst, der Philosophenweg und der ganze Berg von Fushimi Inari entfallen. Die Gehstrecken in den Tagen sind eigene Schätzungen nach der Karte.',
 'Eigener Termin: Abflug Samstag, 9. Oktober, Rückkehr Freitag, 22. Oktober 2027, mit Flügen und Hotelpreisen für diese Tage. Der Veranstalter ist für die Osterferien gerechnet; im Oktober gibt es keine Kirschblüte, dafür mildes Wetter und rote Kochia am Fuji.',
 'Der Termin nutzt das Wochenende vor den Ferien (11.10.–23.10.2027) für den Hinflug. Nach der Rückkehr am Freitag bleibt ein Wochenende gegen den Jetlag, die Schule beginnt am Montag, 25. Oktober.',
 'Drei Unterkünfte statt sechs: Kawaguchi-See, Himeji und Hiroshima entfallen als Übernachtungsorte. Dafür fünf Nächte in Tokio, vier in Kyoto, zwei in Osaka.',
 'Der Fuji bleibt als Tagesausflug mit dem Direktzug ab Tokio. Die Nacht im Hotel mit Thermalbad am See entfällt, und mit ihr der Fahrer.',
 'Himeji bleibt als Halt auf dem Weg von Kyoto nach Osaka; die Koffer reisen per Gepäckversand voraus.',
 'Hiroshima und Miyajima entfallen. Das spart zwei Hotelwechsel und rund vier Stunden Bahnfahrt. Wer sie nicht missen will: siehe „Varianten“ unten.',
 'Yokohama und das Edo-Tokyo-Museum entfallen, dafür kommen die Ziele aus eurer Reise von 2017 hinein: Ueno-Park, Meiji-Schrein, Shibuya, Bambushain, Fushimi Inari und Nara.',
 'Keine Reiseleitung am ersten Tag und keine Hilfe per WhatsApp. Essen ist nicht eingerechnet, auch kein Frühstück; beim Veranstalter sind Frühstück und drei Abendessen im Preis.',
 'Der günstigste Flug landet erst um 23:55. Das passt, weil am ersten Tag nichts geplant ist; der zweite Tag beginnt dafür später.',
 'Tagesausflüge zählen hier als Fahrzeit mit (Fuji 4 Std., Nara 2 Std.).'],
boxes:[
 {h:'Ist der Oktober eine gute Zeit?',items:[
  'Ja. Für diese Route mit einem sechsjährigen Kind ist Mitte Oktober eine der angenehmeren Zeiten: tagsüber 22 bis 24 Grad in Tokio, Kyoto und Osaka, nachts 14 bis 16. Ende März sind es 14 und 5 Grad. Die Werte sind Mittel für den ganzen Monat, keine Vorhersage.',
  'Der Preis dafür ist Regen. In Tokio fallen im Oktober im Mittel 235 mm an rund 12 Tagen, doppelt so viel wie im März; in Kyoto 143 mm, in Osaka 136 mm. Der Entwurf hat deshalb in jeder Stadt etwas für drinnen (teamLab, Museen, Aquarium) und einen freien Tag in Tokio zum Tauschen.',
  'Taifune: Die Hauptzeit ist August und September. Im Oktober nähern sich im Mittel der Jahre 1991 bis 2020 noch 1,7 Taifune Japan, 0,9 davon den Hauptinseln, und 0,3 ziehen an Land (September: 3,3, 1,9 und 1,0). Das Risiko ist also klein, aber nicht null. Trifft einer die Route, stehen Züge und Flüge erfahrungsgemäß ein bis zwei Tage still; das ist eigenes Wissen, keine Zahl aus der Statistik. Deshalb Hotels stornierbar buchen und den Fuji-Tag beweglich halten.',
  'Herbstlaub: dafür seid ihr zu früh. Mitte Oktober färben sich die Berge, Tokio und Kyoto sind erst in der zweiten Novemberhälfte so weit. Am Kawaguchi-See sind Mitte bis Ende Oktober die Kochia-Büsche im Oishi-Park rot; das Laubfest dort lag 2026 auf dem 7. bis 29. November.',
  'Feiertage in Japan: Montag, 11. Oktober 2027, ist der Tag des Sports, das Wochenende davor ist ein langes. Das trifft nur euren ersten vollen Tag in Tokio. Danach kommt bis zum 3. November kein Feiertag; die Golden Week (Ende April, Anfang Mai) und die Feiertage im September liegen weit weg.',
  'Feste in Kyoto: Der historische Umzug Jidai Matsuri und das Feuerfest von Kurama sind jedes Jahr am 22. Oktober, einen Tag nach eurem Rückflug. Wer sie sehen will: siehe „Varianten“. Saisonale Schließungen habe ich für die Ziele im Plan nicht gefunden. Es fehlen die Kirschblüte und die Abendbeleuchtungen der Tempel im Laub (2026 ab dem 24. Oktober).',
  'Die Tage sind kürzer als im Sommer: In Tokio geht die Sonne Mitte Oktober gegen 17 Uhr unter (eigenes Wissen). Früh losgehen lohnt sich, auch wegen des Jetlags.',
  'Günstig ist es auch: Die Flüge kosten 3.288 €, die drei Unterkünfte 2.191 €. Beides sind Preise von heute für einen Termin in gut neun Monaten.'],
  src:[['Japan Meteorological Agency, Taifune je Monat, Mittel 1991–2020','https://www.data.jma.go.jp/cpd/longfcst/en/tourist_tc.html'],['Wikipedia, Klimatabelle Tokio (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Tokyo'],['Wikipedia, Klimatabelle Kyoto','https://en.wikipedia.org/wiki/Kyoto'],['Wikipedia, Klimatabelle Osaka','https://en.wikipedia.org/wiki/Osaka'],['Japan Guide, wann sich das Laub färbt','https://www.japan-guide.com/e/e2014_when.html'],['Matcha, Kawaguchi-See im Oktober und November','https://locally.matcha-jp.com/en/12480'],['Office Holidays, Feiertage in Japan 2027','https://www.officeholidays.com/countries/japan/2027'],['Inside Kyoto, Veranstaltungen im Oktober','https://www.insidekyoto.com/kyoto-events-october'],['Kalenderpedia, Herbstferien 2027','https://www.kalenderpedia.de/ferien/herbstferien-2027.html']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Jetzt möglich: Flüge. Hin nach Tokio, zurück ab Osaka auf einem Ticket (Gabelflug), das spart die Rückfahrt nach Tokio. Die Flüge für Oktober 2027 sind schon im Verkauf; ob der Preis bis zum Sommer fällt oder steigt, lässt sich nicht sagen.',
  'Gleich danach: die drei Unterkünfte, mit kostenloser Stornierung. So weit im Voraus ist die Auswahl groß; stornierbar gebucht könnt ihr später wechseln, auch falls ein Taifun den Plan verschiebt.',
  'Vier Wochen vorher: Shinkansen Tokio nach Kyoto in der App „Smart EX“ (Verkauf ab einem Monat vor der Fahrt, Kreditkarte, Ticket als QR-Code). Große Koffer brauchen dort einen Platz mit Gepäckfach, der kostet nichts extra.',
  'Vier Wochen vorher, 10 Uhr japanischer Zeit: Plätze im „Fuji Excursion“ bei JR East („Eki-net“). Der Zug ist oft schnell ausgebucht. Ausweichen: Fernbus ab Shinjuku, etwa gleich lang und billiger.',
  'Am 10. September: Karten für das Ghibli-Museum im Oktober, falls gewünscht. teamLab und das Aquarium Kaiyukan mit Zeitfenster einige Wochen vorher online.',
  'Vor dem Abflug: Suica-Karte in die Wallet des iPhones laden (geht ohne Japan-Konto), für das Kind bei der Ankunft eine „Welcome Suica“ für Kinder am Flughafen holen, damit der halbe Preis abgebucht wird. Bei Ankunft um Mitternacht ist der Schalter womöglich zu; dann am nächsten Tag an einem großen Bahnhof.',
  'In der Woche vor dem Abflug: die Taifunwarnungen des japanischen Wetterdienstes ansehen. Vor Ort: Kansai Area Pass online oder am Bahnhof Kyoto mit Reisepass, Gepäckversand am Vorabend an der Rezeption in Kyoto.']},
 {h:'Pässe und Kombitickets: was sich lohnt',items:[
  'Die Preise sind die von heute. Für Oktober 2027 hat noch kein Anbieter Preise genannt; die Rechnung nimmt an, dass sie bleiben.',
  'Japan Rail Pass: lohnt nicht. Er kostet seit 1. Oktober 2026 für 7 Tage 53.000 Yen je Erwachsenem; eure Fernstrecke Tokio nach Kyoto kostet einzeln 14.170 Yen.',
  'Kansai Area Pass (nur für Gäste aus dem Ausland): lohnt an Tag 10 knapp, 2.800 statt rund 3.800 Yen. Er gilt nicht im Shinkansen, aber im Schnellzug nach Himeji und im Flughafenzug Haruka. Dabei sind Gutscheine für U-Bahn und Privatbahnen in Kyoto.',
  'Tokyo Subway Ticket (für Gäste von außerhalb der Region Tokio; 24, 48 oder 72 Stunden für 1.000, 1.500 oder 2.000 Yen, Kinder die Hälfte): lohnt ab etwa vier Fahrten am Tag. Es gilt in allen U-Bahnen, nicht in den Zügen von JR. Für Tag 2 bis 4 passt die Karte für 72 Stunden nur, wenn ihr am Fuji-Tag darauf verzichten könnt; sonst 48 Stunden für Tag 2 und 3.',
  'Haruka-Ticket mit Rabatt für Gäste aus dem Ausland: vom Flughafen Kansai nach Kyoto 2.700 Yen. Für euch nur nützlich, wenn ihr die Reise umdreht oder in Kyoto statt Osaka endet.',
  'Osaka Amazing Pass (1 Tag 3.500 Yen, rund 40 Ziele und alle U-Bahnen): lohnt an einem Tag mit Burg, Umeda Sky Building und Riesenrad. Eine Kinderkarte gibt es nicht. Der Verkauf ist bisher nur bis 31. März 2027 angekündigt; ob es den Pass im Oktober 2027 gibt, steht noch nicht fest.',
  'Smart EX: Wer drei Wochen oder früher bucht, bekommt auf manchen Zügen Frühbucherpreise. Wie hoch der Nachlass für euren Tag ist, zeigt erst die App.'],
  src:[['Japan National Tourism Organization, Preise des Japan Rail Pass ab Oktober 2026','https://www.japan.travel/en/ca/news/price-increases-are-coming-to-the-nationwide-japan-rail-pass-2026/'],['JR West, Kansai Area Pass','https://www.westjr.co.jp/global/en/ticket/pass/kansai/'],['Tokyo Metro, Tokyo Subway Ticket','https://www.tokyometro.jp/en/ticket/value/travel/'],['Japan Guide, Pässe von JR West und Haruka-Ticket','https://www.japan-guide.com/e/e2361_jrwest.html'],['Osaka Amazing Pass','https://osaka-amazing-pass.com/en/info.html'],['Ekitan, Fuji Excursion','https://ekitan.com/en/article/fujikaiyu']]},
 {h:'Touren und Tickets zum Dazubuchen',items:[
  'Der Plan kommt ohne geführte Touren aus. Diese Angebote passen zu einem sechsjährigen Kind und zu freien Stunden. Abgerufen zwischen dem 28.12.2026 und dem 01.01.2027. Preise bei GetYourGuide standen in US-Dollar da und sind mit 1 € = 1,0597 US-Dollar umgerechnet; sie gelten ab diesem Betrag je Person, wenn nichts anderes dasteht, und nicht für euren Tag zugesagt. Nichts davon steckt im Endpreis. Für Oktober 2027 ist noch nichts davon buchbar; die Preise sind die von heute.',
  'Tokio, Sumo zum Zuschauen und Mitmachen, 60 bis 75 Minuten: in Shinjuku bei GetYourGuide 4,9 von 5 (10.861 Bewertungen), ab rund 29 €; in Asakusa 5,0 (252), ab rund 29 €. Gut für den freien Tag oder bei Regen.',
  'Tokio, Ghibli-Museum mit Ticket und Begleitung, 1,5 Stunden: GetYourGuide 4,3 (973), ab rund 58 €. Tickets sind sonst schwer zu bekommen.',
  'Tokio, Stäbchen selbst schnitzen in Shinjuku: Booking.com ab 5,95 € (4,6 von 5, 258). Kurz, drinnen, mit Andenken.',
  'Fuji als Bustour statt mit dem Zug, 10 Stunden ab Tokio mit Oishi-Park und Kawaguchi-See: GetYourGuide 4,9 (8.254), ab rund 45 €; bei Booking.com 52 bis 57 € (4,6 bis 4,7). Bequemer als selbst fahren, aber ein langer Tag im Bus, und der Entwurf will genau das vermeiden.',
  'Kyoto, Teezeremonie im Kimono, 1,5 Stunden: GetYourGuide 4,9 (1.202), ab rund 41 €; bei Booking.com mit Gartenblick in Kiyomizu 52,32 € (4,9, 237).',
  'Kyoto, Trommelshow DRUM TAO, 50 Minuten: GetYourGuide 4,8 (294), ab rund 50 €. Sushi selbst machen, 1,5 Stunden: 4,7 (166), ab rund 52 €.',
  'Nara und Fushimi Inari als Bustour ab Kyoto, 9 bis 10 Stunden: GetYourGuide 4,8 (4.459), ab rund 47 €. Der Plan fährt dieselbe Strecke mit der Bahn in eurem Tempo für 21 €.',
  'Osaka, Umeda Sky Building mit Aussichtsdeck: Booking.com 11,39 € (4,7, 6.283). Führung durch die Burg mit Eintritt in den Turm: 31,07 € (4,9, 161).'],
  src:[['GetYourGuide: Familienangebote in Tokio','https://www.getyourguide.com/tokyo-prefecture-l255961/family-friendly-activities-tc1094/'],['GetYourGuide: Familienangebote in Kyoto','https://www.getyourguide.com/kyoto-l96826/family-friendly-activities-tc1094/'],['Booking.com: Stäbchenkurs Shinjuku','https://www.booking.com/attractions/jp/prs2zcixmst8-tokyo-shinjuku-chopsticks-making-class.en-gb.html'],['Booking.com: Teezeremonie Kiyomizu','https://www.booking.com/attractions/jp/pr2jvojg6fmf-kyoto-kiyomizi-tea-ceremony-with-scenic-garden-views.en-gb.html'],['Booking.com: Umeda Sky Building','https://www.booking.com/attractions/jp/prel34b8ki8v-umeda-sky-building-and-kuchu-teien-observatory-admission.en-gb.html'],['Booking.com: Burg Osaka mit Führung','https://www.booking.com/attractions/jp/pr1zptbwzamj-osaka-castle-walking-tour-and-castle-tower-admission.en-gb.html']]},
 {h:'Andere Hotels und ein Ryokan zur Wahl',items:[
  'Gerechnet sind Toshi Center Hotel (914 €), MIMARU Kyoto Nijo Castle (998 €) und Fraser Residence Nankai Osaka (279 €). Die Alternativen stammen von Booking.com für eure Nächte und euch drei, mit Steuern, ohne Essen; abgerufen am 31.12.2026. Übernommen ist davon noch nichts.',
  'Ryokan mit privatem Bad am Kawaguchi-See: La Vista Fujikawaguchiko, 4 Sterne, Booking.com 9,1 von 10 (1.833 Bewertungen). Vier Privatbäder, kostenlos und ohne Reservierung, dazu ein Bad im Zimmer; Dreibettzimmer mit Fuji-Blick, 47 m², 660 € für die Nacht vom 13. auf den 14.10., stornierbar bis 05.10. Es ist ein Onsen-Resort, kein klassisches Ryokan mit Futon. Die Nacht ersetzt den langen Tagesausflug zum Fuji; Tokio hätte dann vier Hotelnächte.',
  'Ryokan in Kyoto: Umekoji Kadensho, Booking.com 9,2 (1.002), Tatami-Zimmer, fünf Privatbäder ohne Aufpreis, 242 € für die Nacht vom 18. auf den 19.10. Klassischer mit Abendessen im Zimmer: Togetsutei in Arashiyama, 9,1 (362), 550 €, Familienbad für rund 17 € je 45 Minuten.',
  'Tokio, besser bewertet: Shiba Park Hotel, 4 Sterne, Booking.com 9,1 (3.395), beim Tokyo Tower. Dreibettzimmer 1.840 €, Zweibettzimmer 1.614 € für fünf Nächte, also 700 bis 926 € mehr.',
  'Kyoto, mitten in der Stadt am Kamo-Fluss: Solaria Nishitetsu Premier, 4 Sterne, Booking.com 8,9. Zweibettzimmer 981 € (17 € weniger), Dreibettzimmer mit Flussblick 1.399 €. Das MIMARU ist bei Google mit 4,8 schon sehr gut bewertet; der Tausch lohnt nur für die Lage.',
  'Osaka: nichts Besseres gefunden. Fraser Residence ist mit 9,2 bei Booking.com besser bewertet als alles Vergleichbare.'],
  src:[['Booking.com: La Vista Fujikawaguchiko','https://www.booking.com/hotel/jp/la-vista-fujikawaguchiko.html'],['Booking.com: Kyoto Umekoji Kadensho','https://www.booking.com/hotel/jp/kyoto-umekoij-kadensho.html'],['Booking.com: Togetsutei','https://www.booking.com/hotel/jp/kyoto-arashiyama-onsen-ryokan-togetsutei-syuzakaku.html'],['Booking.com: Shiba Park Hotel','https://www.booking.com/hotel/jp/shiba-park.html'],['Booking.com: Solaria Nishitetsu Hotel Kyoto Premier','https://www.booking.com/hotel/jp/solaria-nishitetsu-hotel-kyoto-premier.html']]},
 {h:'Varianten',items:[
  'Zwei Tage später: Abflug am Montag, 11. Oktober, Rückflug am Samstag, 23. Oktober, Ankunft am Sonntag vor Schulbeginn. Dann fällt der japanische Feiertag weg, und der Umzug Jidai Matsuri in Kyoto am 22. Oktober liegt an eurem freien Tag in Osaka, 30 Minuten mit der Bahn entfernt. Dafür bleibt nach der Rückkehr kein Tag gegen den Jetlag. Preise für diese Tage habe ich nicht gesucht.',
  'Mit Hiroshima und Miyajima: eine Nacht weniger in Tokio, dafür nach Kyoto zwei Nächte Hiroshima. Dann lohnt der Kansai-Hiroshima Area Pass: 5 Tage für 17.000 Yen je Erwachsenem, 8.500 für das Kind, mit Shinkansen zwischen Osaka und Hiroshima, Fähre nach Miyajima und Flughafenzug. Kyoto nach Hiroshima kostet einzeln schon 11.420 Yen je Strecke.',
  'Hakone statt Kawaguchi-See: mit dem Hakone Freepass ab Shinjuku (2 Tage, 7.100 Yen, Kind 1.600) eine Runde mit Bergbahn, Seilbahn und Schiff. Mehr Abwechslung für das Kind, aber der Fuji ist seltener zu sehen. Mit einer Nacht im Ryokan mit eigenem Thermalbad wäre es das, was ihr 2017 gemacht habt.',
  'Nur zwei Unterkünfte: sechs Nächte Kyoto, Osaka als Tagesausflug (30 Min. mit der Bahn). Noch ein Umzug weniger, dafür am letzten Tag 80 Min. zum Flughafen.'],
  src:[['JR West, Kansai-Hiroshima Area Pass','https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/'],['Hakone Navi, Hakone Freepass','https://www.hakonenavi.jp/international/en/discount_passes/free_pass']]}
]

};

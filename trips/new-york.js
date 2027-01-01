// Eigener Entwurf ohne Veranstalter und ohne Reise aus basis: eine eigenständige Reise (D) mit own statt prices.
// Im Vergleich steht sie als eigene Spalte; Flüge in flights.js, Gebühren in nebenkosten.js und Wetter in wetter.js unter ihrem eigenen Slug.
// Vorgaben von Daryl, 31.12.2026: „new york im frühjahr 2027“, „new york 6-7 nächte“, „Direktflug bevorzugt, maximal ein zwischenstopp. kein knappes umsteigen.“
// Daryl, 31.12.2026: „alle hotels ohne frühstück“. Nicht möglich: erste Märzwoche, 23./24.04., Mitte Mai bis Anfang Juni. Schulferien spielen erst ab August 2027 eine Rolle (Einschulung), der Termin liegt deshalb außerhalb der Ferien.
// Zuerst gerechnet und jetzt nur noch Vergleich: Osterferien 20.03.–28.03. (Direktflug United 3.226 € mit Gepäck, Arthouse Hotel 7 Nächte 3.045 €, Endpreis mit ESTA 7.760 €, ohne Essen).
module.exports={
variant:'D',
slug:'new-york',url:'https://www.nyctourism.com/',stand:'31.12.2026',
title:'New York Reiseverlauf',h1:'New York im Frühjahr',sub:'Sechs Nächte New York außerhalb der Ferien, 27. April bis 4. Mai 2027, mit Direktflug: ein Hotel mit Frühstück in Long Island City, eine U-Bahn-Station von Manhattan, jeden Tag ein Ziel und viel Luft. Der Termin ist ein Vorschlag',
facts:['7 Tage, Ende April','selbst gebucht','eigener Entwurf, kein Veranstalter','ein Hotel nahe Manhattan'],
mapLabel:'Karte von New York mit Manhattan, dem Flughafen JFK und den Zielen der Woche',
search:'Animierte Präsentation eines eigenen Entwurfs für eine Woche New York mit Kind Ende April 2027. Eine Karte zeigt Tag für Tag die Ziele: Central Park, Naturkundemuseum, Freiheitsstatue und Ellis Island mit der Fähre, Empire State Building, Brooklyn Bridge und den Flugzeugträger Intrepid; daneben stehen Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Direktflug und ESTA, die eigene Rechnung, der Vergleich mit Ostern, der Buchungsweg und die Pässe, die sich lohnen.',
proj:{lon0:-74.1,lat0:40.83,kx:2600,ky:3430},
shapes:[],
riverNames:[],finStops:['lic'],
labels:[['MANHATTAN',40.8,-73.95,1],['BROOKLYN',40.67,-73.95,1],['QUEENS',40.735,-73.84,1],['NEW JERSEY',40.76,-74.075,1],['Hudson',40.775,-74.0,1],['Upper Bay',40.665,-74.045,1]],
flight:{out:'Ab Berlin ohne Umsteigen nach New York in rund 9 Std.;',back:'zurück ohne Umsteigen in rund 8 Std.'},
tz:['−6 Std.','New York ist sechs Stunden zurück'],
highlights:['Central Park im Frühling','Dinosaurier im Naturkundemuseum','Mit der Fähre zur Freiheitsstatue','Aussicht vom Empire State Building','Zu Fuß über die Brooklyn Bridge','Flugzeugträger Intrepid mit Raumfähre'],
places:{
 jfk:{n:'Flughafen JFK',c:[40.6413,-73.7781],side:-1},
 lic:{n:'Long Island City',c:[40.7497,-73.94],side:-1},
 mid:{n:'Midtown',c:[40.7599,-73.983],side:-1},
 cpark:{n:'Central Park',c:[40.7739,-73.9712],side:1,minor:1},
 amnh:{n:'Naturkundemuseum',c:[40.7813,-73.974],side:-1,minor:1},
 esb:{n:'Empire State Building',c:[40.7484,-73.9857],side:1,minor:1},
 battery:{n:'Battery Park',c:[40.7022,-74.0155],side:1,minor:1},
 liberty:{n:'Freiheitsstatue',c:[40.6898,-74.0437],side:-1,minor:1},
 ellis:{n:'Ellis Island',c:[40.6986,-74.0405],side:-1,minor:1},
 dumbo:{n:'Brooklyn Bridge',c:[40.7033,-73.9903],side:1,minor:1},
 intrepid:{n:'Intrepid',c:[40.7645,-73.9996],side:-1,minor:1}
},
days:[
 {kind:'travel',h:1,tags:['Ankommen'],hl:'Ankommen mit einem halben Tag Zeit',scene:'city',t:'Ankommen in New York',w:'New York',land:'USA',at:'jfk',on:['jfk','lic'],icon:'🧳',mode:'Ankunft',view:[40.715,-73.885,0.3],
  route:['jfk','lic'],
  li:['Dienstag, 27. April: Abflug in Berlin um 09:50, Landung am Flughafen JFK um 12:55 Ortszeit, ohne Umsteigen','Einreise und Koffer, dann mit der Bahn zum Hotel: vom Terminal mit dem AirTrain nach Jamaica, dort in die U-Bahn-Linie E bis Queens Plaza, wenige Minuten zu Fuß. Rechnet mit zweieinhalb bis drei Stunden ab der Landung','Koffer abstellen, dann mit der U-Bahn in rund 15 Minuten nach Midtown (eigene Schätzung): ein Gang zum Rockefeller Center oder an den Rand des Central Park','Für den Körper ist es sechs Stunden später; früh essen, früh schlafen. Das Kind wird am ersten Morgen sehr früh wach sein'],mv:'AirTrain und U-Bahn ca. 1 Std. mit Umstieg, eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Park', 'Museum', 'Dinosaurier'],hl:'Central Park und die Dinosaurier',scene:'city',t:'Central Park und Naturkundemuseum',w:'New York',land:'USA',at:'lic',on:['lic','cpark','amnh'],icon:'🦖',mode:'auf eigene Faust',view:[40.769,-73.968,0.09],
  li:['Früh in den Central Park: Karussell, Spielplätze, Bethesda-Brunnen, Schloss Belvedere. Ende April blühen die Bäume','Am Westrand des Parks liegt das American Museum of Natural History: Dinosauriersäle im vierten Stock, der Blauwal, das Planetarium','Im CityPASS sind der Eintritt und eine Sonderschau enthalten; das Zeitfenster vorab buchen','Optional: Zoo im Central Park, klein und in gut einer Stunde zu schaffen','Bei Regen reicht das Museum für den ganzen Tag'],mv:'U-Bahn je Strecke rund 20 Min., eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'program',h:1,tags:['Fähre', 'Freiheitsstatue'],hl:'Mit der Fähre zur Freiheitsstatue',scene:'bay',t:'Freiheitsstatue und Ellis Island',w:'New York',land:'USA',at:'lic',on:['lic','battery','liberty','ellis'],icon:'🗽',mode:'Ausflug mit der Fähre',view:[40.715,-74.01,0.14],
  route:['battery','liberty','ellis','battery'],legs:['boat','boat','boat'],
  li:['Mit der U-Bahn bis South Ferry, mit einem Umstieg rund 40 Minuten (eigene Schätzung)','Die erste Fähre am Morgen nehmen: Sicherheitskontrolle wie am Flughafen, später am Tag stehen dort lange Schlangen','Liberty Island mit dem Museum, dann Ellis Island mit der Halle der Einwanderer','Nachmittags zu Fuß zum 9/11-Mahnmal und zur Bahnhofshalle Oculus','Optional: 9/11-Museum; für ein Kind von sechs Jahren ist es schwere Kost'],mv:'Fähre, zusammen ca. 1 Std., eigene Schätzung; U-Bahn je Strecke rund 40 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Aussicht', 'Midtown'],hl:'Aussicht vom Empire State Building',scene:'city',t:'Midtown und Empire State Building',w:'New York',land:'USA',at:'lic',on:['lic','mid','esb'],icon:'🏙️',mode:'auf eigene Faust',view:[40.757,-73.972,0.09],
  li:['Empire State Building am Vormittag, mit Zeitfenster; vom Hotel mit der U-Bahn rund 15 Minuten (eigene Schätzung)','Zu Fuß weiter: Bryant Park, die Bibliothek, die Halle der Grand Central Station','Times Square liegt wenige Straßen weiter und reicht für eine halbe Stunde; der Spielzeugladen FAO Schwarz am Rockefeller Center für mehr','Optional: ein Musical am Broadway, zum Beispiel „Der König der Löwen“; die Theater liegen rund um den Times Square (eigenes Wissen, Spielplan bitte prüfen)'],mv:'U-Bahn je Strecke rund 15 Min., eigene Schätzung; dort zu Fuß',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Brücke', 'Brooklyn'],hl:'Zu Fuß über die Brooklyn Bridge',scene:'bay',t:'Brooklyn Bridge und DUMBO',w:'New York',land:'USA',at:'lic',on:['lic','dumbo'],icon:'🌉',mode:'auf eigene Faust',view:[40.73,-73.985,0.14],
  li:['Samstag: mit der U-Bahn nach Brooklyn und zu Fuß über die Brücke zurück Richtung Manhattan, oder andersherum: rund 2 km, gut 40 Minuten mit Kind','Im Viertel DUMBO: Karussell am Wasser, Spielplätze im Brooklyn Bridge Park, Pizza','Optional: mit dem Linienschiff „NYC Ferry“ über den East River zurück, es kostet wenig mehr als die U-Bahn','Am Wochenende ist die Brücke voll; früh gehen'],mv:'U-Bahn je Strecke ca. 25 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Flugzeugträger', 'frei'],hl:'Ein Tag nach Wunsch des Kindes',scene:'city',t:'Intrepid, High Line oder Zoo',w:'New York',land:'USA',at:'lic',on:['lic','intrepid'],icon:'🚀',mode:'auf eigene Faust',view:[40.757,-73.975,0.09],
  li:['Flugzeugträger Intrepid am Hudson mit Raumfähre, Concorde und U-Boot, im CityPASS enthalten; mit U-Bahn und Bus rund 35 Minuten (eigene Schätzung)','Danach über die High Line bis zum Chelsea Market und zur Insel Little Island','Oder: Bronx Zoo, mit der U-Bahn rund 50 Minuten','Puffer für alles, was liegen geblieben ist, und der fünfte Eintritt aus dem CityPASS: Top of the Rock zum Sonnenuntergang'],mv:'U-Bahn und Bus, je Strecke rund 35 Min., eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'travel',h:1,tags:['Park', 'Heimflug'],hl:'Ein letzter Vormittag in der Stadt',scene:'city',t:'Letzter Vormittag und Heimflug',w:'New York',land:'USA',at:'lic',on:['lic','jfk'],icon:'✈️',mode:'Fahrt zum Flughafen',view:[40.715,-73.885,0.3],
  route:['lic','jfk'],
  li:['Montag, 3. Mai: Koffer an der Rezeption lassen, noch einmal in den Central Park oder zum Lieblingsort der Woche','Gegen 13:30 mit der U-Bahn-Linie E ab Queens Plaza nach Jamaica und weiter mit dem AirTrain zum Terminal; der Flug startet um 17:45','Nachtflug ohne Umsteigen, gut acht Stunden: Ihr landet am Dienstag, 4. Mai, um 07:55 in Berlin','Plant den Dienstag frei: Nach einer kurzen Nacht im Flugzeug ist niemand ausgeschlafen'],mv:'U-Bahn und AirTrain ca. 1 Std. mit Umstieg, eigene Schätzung',meal:'nach eigener Wahl'},
 {fin:1,t:'Sechs Nächte New York',w:'Die ganze Reise',land:'USA',on:[],icon:'',mode:'Ganze Route',view:[40.73,-73.916,0.37],
  li:['New York, Long Island City: 6 Nächte'],stay:'6 Nächte in einer Unterkunft',mv:'U-Bahn, zu Fuß, Fähre',meal:'Frühstück im Hotel, sonst nach eigener Wahl'}
],
stays:[['Hyatt Place',1,6,'Hyatt Place Long Island City']],
ratingsAsOf:'31.12.2026',starsSrc:'Booking.com',
// s: Hotelkategorie in Sternen laut Booking.com (starsSrc, Stand ratingsAsOf), sOwn: Angabe des Hauses selbst. b, bn: Bewertung von 10 und Zahl der Bewertungen bei Booking.com;
// die Seiten zeigen sie, solange die Bewertung bei Google (r, n) fehlt (Daryl, 31.12.2026: „für jedes hotel bewertung anzeigen“).
hotels:{
 // Hyatt Place (Daryl, 01.01.2027: „New York tauschen“, um zu sparen): Google war aus der Cloud nicht erreichbar, deshalb nur b und bn. Vorher Radio City Apartments in Midtown für 3.109 € (Google 4,4 laut Birdeye, Booking.com 8,8).
 'Hyatt Place Long Island City':{s:3,b:8.6,bn:920}
},
lastNight:'Nachtflug nach Berlin',finTonight:'6 Nächte in <b>einer Unterkunft</b>',finOf:'Tage, eine Unterkunft',
included:['6 Übernachtungen mit Frühstück im Hotel in Long Island City, mit Steuern','CityPASS für fünf Ziele: Naturkundemuseum, Fähre zur Freiheitsstatue, Empire State Building, Intrepid und ein weiteres','U-Bahn und Busse für die Woche','AirTrain zwischen Flughafen und U-Bahn, hin und zurück','Kleine Eintritte: Zoo im Central Park, Karussells, Linienschiff'],
mapNote:'Die Karte ist vorerst stark vereinfacht: Küsten und Inseln der Stadt sind nur grob getroffen, die Orte selbst liegen richtig.',
endNotIncluded:'Essen und Getränke außer dem Frühstück im Hotel (auf euren Wunsch nicht gerechnet), ein Musical am Broadway',
notIncluded:'An- und Abreise, Essen und Getränke außer dem Frühstück im Hotel (auf euren Wunsch nicht gerechnet), Trinkgelder, Musical, Versicherung. Es gibt keinen Ansprechpartner vor Ort und keine Absicherung als Pauschalreise.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Essen und Getränke außer dem Frühstück','Trinkgelder','Musical am Broadway','Versicherung'],
own:{
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0,dates:'27.04.–03.05.2027',
 sources:{
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  citypass:['CityPASS New York, Preise','https://www.citypass.com/new-york'],
  airtrain:['Flughafen JFK, AirTrain: Fahrpreise','https://www.jfkairport.com/transportation/airtrain'],
  mta:['MTA, Fahrpreise für U-Bahn und Bus','https://www.mta.info/fares-and-tolls/subway-bus-and-staten-island-railway']
 },
 groups:[
  {label:'Unterkunft, 6 Nächte',kurz:'Hotel mit Frühstück in Long Island City, mit Steuern',src:'booking',items:[
   ['New York, 6 Nächte','27.04. bis 03.05., Hyatt Place Long Island City, 3 Sterne, bei Booking.com 8,6 von 10 aus 920 Bewertungen; die Bewertung bei Google ließ sich am 01.01.2027 nicht ablesen. Zimmer mit zwei Queensize-Betten und Schlafsofa in einer hohen Etage, 37 m², mit Kühlschrank, ohne Küche. Frühstück ist in jeder Rate des Hauses enthalten. Gerechnet ist die günstigste Rate für drei, nicht erstattbar; stornierbar bis zum Anreisetag kostet das Zimmer 2.337 €. Welche Stufe der Zimmerliste für drei Personen gilt, habe ich aus der Staffel der Preise gelesen; prüft es bei der Buchung. Im Preis sind 264 € Steuern, 11 € Übernachtungssteuer und 9 € Tourismusabgabe, eine Resortgebühr nennt Booking.com nicht. Queensboro Plaza mit den U-Bahn-Linien 7, N und W liegt wenige Minuten zu Fuß entfernt, von dort sind es rund 15 Minuten bis zum Times Square (eigenes Wissen, nicht nachgemessen)',2071]]},
  {label:'Pässe und Bahn mit festem Preis',list:true,items:[
   ['CityPASS für drei','fünf Ziele nach Wahl aus zehn, neun Tage gültig: 149 US-Dollar je Erwachsenem, 129 für das Kind (6 bis 17 Jahre), dazu 2 US-Dollar Gebühr je Karte',409,null,'citypass'],
   ['U-Bahn und Bus für die Woche','3 US-Dollar je Fahrt, in sieben Tagen höchstens 35 US-Dollar je Karte; mit der eigenen Bankkarte am Drehkreuz bezahlt. Gerechnet ist die Obergrenze für alle drei. Kinder fahren nur unter 44 Zoll (112 cm) frei, das Kind ist deshalb voll gerechnet',99,null,'mta'],
   ['AirTrain vom und zum Flughafen JFK','Gruppenpreis je Fahrt: 8,75 US-Dollar für die erste Person, 4,50 für jede weitere, für euch drei 17,75 US-Dollar; mit der Bankkarte am Drehkreuz bezahlt. Die U-Bahn ab Jamaica steckt in der Obergrenze für die Woche. Mit dem Taxi wären es geschätzt rund 75 US-Dollar je Fahrt (Daryl, 01.01.2027: beide Fahrten mit der Bahn)',34,null,'airtrain']]},
  {label:'Kleine Eintritte',kurz:'Zoo im Central Park, Karussells, Linienschiff',est:true,items:[
   ['Kleine Eintritte','Zoo im Central Park, Karussells im Park und in Brooklyn, Linienschiff über den East River',120]]}],
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',
 notes:[
  'Preis der Unterkunft: Zimmerliste von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre), abgerufen am 01.01.2027. Er ändert sich täglich.',
  'Getauscht, um zu sparen (Daryl, 01.01.2027): Vorher standen hier die Radio City Apartments in Midtown, ein Apartment mit Küche für 3.109 €. Das Hotel kostet 1.038 € weniger und hat Frühstück dabei. Dafür fahrt ihr jeden Tag mit der U-Bahn nach Manhattan, und die Küche entfällt.',
  'Ebenfalls geprüft: Boro Hotel in Long Island City, 4 Sterne, Booking.com 8,6 (877). Zimmer mit zwei Doppelbetten, 33 m², für drei 2.185 € nicht erstattbar oder 2.538 € stornierbar bis 25.04., ohne Frühstück, darin 142 € Resortgebühr. Das Hyatt Place ist größer, günstiger und hat Frühstück.',
  'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026). Der Preis des CityPASS und die Fahrpreise gelten heute; für 2027 sind sie nicht zugesagt.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe. Mittag- und Abendessen stehen nicht in der Rechnung: Rechnet in New York im Restaurant mit 100 bis 150 US-Dollar am Tag für drei; das ist eigenes Wissen und keine recherchierte Zahl. Das Frühstück ist im Hotelpreis enthalten.']},
boxes:[
 {h:'Warum dieser Termin',items:[
  'Eure Vorgaben: Frühjahr 2027, sechs bis sieben Nächte, Direktflug bevorzugt. Nicht möglich sind die erste Märzwoche, der 23. und 24. April und die Zeit von Mitte Mai bis Anfang Juni. Schulferien spielen erst ab August eine Rolle.',
  'Vorschlag: Dienstag, 27. April, bis Dienstag, 4. Mai 2027, sechs Nächte. In den zwei Wochen zwischen dem 25. April und dem 9. Mai hat die Flugsuche diese Tage als die günstigsten für einen Direktflug gefunden. Geprüft wurden nicht alle Tage einzeln.',
  'Gegenüber Ostern sparte das rund 1.100 €, beide Male mit drei Koffern und einem Hotel in Manhattan gerechnet, also noch vor dem Wechsel nach Long Island City: Für den 20. bis 28. März (sieben Nächte, Direktflug mit United, Arthouse Hotel ohne Küche) kam der Endpreis mit ESTA auf rund 7.760 €. Die Flüge kosten mit drei Koffern 2.251 € statt 3.226 €; das Arthouse Hotel kostet je Nacht fast gleich viel, 475 € statt 435 €. Der Unterschied kommt also aus dem Flug und aus der einen Nacht weniger.',
  'Das Wetter ist besser: Ende April sind es im Mittel 17 Grad am Tag, Anfang Mai 22; Ende März nur 10. Im Park blüht es.',
  'Gebucht ist nichts. Sagt, wenn Termin, Dauer oder Unterkunft anders sein sollen; dann rechne ich neu.']},
 {h:'Ist Ende April eine gute Zeit?',items:[
  'Ja. Im April sind es in New York im Mittel 17 Grad am Tag und 8 in der Nacht, im Mai 22 und 13; eure Woche liegt genau am Übergang. Die Werte sind Mittel über viele Jahre, keine Vorhersage. Eine Jacke für morgens und abends gehört in den Koffer.',
  'Regen fällt im April an 11 Tagen, zusammen 104 mm, im Mai ähnlich. Der Entwurf hat für nasse Tage das Naturkundemuseum und die Intrepid.',
  'Feiertage: In der Woche liegt in den USA keiner, die Osterferien der New Yorker Schulen sind dann nach eigenem Wissen vorbei; das habe ich für 2027 nicht geprüft. Der 1. Mai ist in den USA kein Feiertag.',
  'Schlangen gibt es an der Fähre zur Freiheitsstatue und am Empire State Building trotzdem. Zeitfenster vorab buchen und früh am Tag gehen.',
  'Die Zeitverschiebung von sechs Stunden hilft am Morgen: Ihr seid früh wach und vor den Schlangen da. Abends ist das Kind früh müde.',
  'Der Dollar: Die Rechnung nimmt 1 € = 1,0597 US-Dollar an. Fällt der Euro um 5 %, kostet die Woche vor Ort rund 200 € mehr.'],
  src:[['Wikipedia, Klima von New York, Station Central Park (dort: NOAA, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_New_York_City']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst die Reisepässe prüfen: Ohne Visum einreisen kann nur, wer einen eigenen elektronischen Reisepass hat, auch das Kind. Ein Kinderreisepass reicht nicht. Der Pass muss bis zum Tag der Ausreise gültig sein.',
  'Flüge: den Direktflug hin und zurück auf einem Ticket. Der günstigste Tarif ist ohne Aufgabegepäck, und der Aufpreis für Koffer ist hoch (769 € für alle drei). Gerechnet ist mit zwei Koffern, geschätzt rund 513 €; den genauen Preis je Koffer zeigt erst die Buchung. Auf Sitzplätze nebeneinander achten.',
  'Gleich danach das Hotel: das Zimmer mit zwei Queensize-Betten wählen. Gerechnet ist die nicht erstattbare Rate; mit kostenloser Stornierung bis zum Anreisetag kostet es 266 € mehr.',
  'ESTA für alle drei auf der amtlichen Seite esta.cbp.dhs.gov beantragen, spätestens 72 Stunden vor dem Abflug, besser einige Wochen vorher. Die Genehmigung gilt zwei Jahre. Andere Seiten verlangen für denselben Antrag ein Vielfaches.',
  'Zwei bis drei Wochen vorher: CityPASS kaufen und die Zeitfenster buchen, zuerst die Fähre zur Freiheitsstatue (erste Abfahrt am Morgen) und das Empire State Building.',
  'Vor Ort: U-Bahn und Bus mit der eigenen Bank- oder Kreditkarte am Drehkreuz bezahlen, immer mit derselben Karte, je Person eine. Ab der zwölften Fahrt in sieben Tagen kostet die Woche nichts mehr.'],
  src:[['Auswärtiges Amt, USA: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/usa-node/usa-reisehinweise-201382']]},
 {h:'Pässe: was sich lohnt',items:[
  'CityPASS: lohnt für diesen Plan. Fünf Ziele kosten für euch drei 433 US-Dollar; an der Kasse wären es nach Angabe des Anbieters rund 910 US-Dollar. Zur Wahl stehen zehn Ziele, darunter alle aus dem Plan: Naturkundemuseum, Fähre zur Freiheitsstatue und nach Ellis Island, Empire State Building, Intrepid, Top of the Rock, 9/11-Museum.',
  'Wer nur drei Ziele will, nimmt statt des CityPASS das kleinere „C3“-Ticket desselben Anbieters; den Preis habe ich nicht abgerufen.',
  'U-Bahn: keine Wochenkarte kaufen. Die Obergrenze von 35 US-Dollar in sieben Tagen gilt von selbst, wenn ihr immer mit derselben Karte bezahlt. Vom Hotel aus fahrt ihr jeden Tag, die Obergrenze erreicht ihr also sicher.',
  'Die Fähre nach Staten Island ist kostenlos und fährt an der Freiheitsstatue vorbei, ohne anzulegen: ein Ersatz, falls die Fähre zur Statue ausgebucht ist.'],
  src:[['CityPASS New York','https://www.citypass.com/new-york'],['MTA, Fahrpreise','https://www.mta.info/fares-and-tolls/subway-bus-and-staten-island-railway']]},
 {h:'Touren und Tickets zum Dazubuchen',items:[
  'Mit dem CityPASS sind fünf große Ziele schon bezahlt. Diese Angebote kämen obendrauf oder ersetzen ein Ziel aus dem Pass. Abgerufen zwischen dem 28.12.2026 und dem 01.01.2027. Preise bei GetYourGuide standen in US-Dollar da und sind mit 1 € = 1,0597 US-Dollar umgerechnet; sie gelten ab diesem Betrag je Person, wenn nichts anderes dasteht, und nicht für euren Tag zugesagt. Nichts davon steckt im Endpreis.',
  'Freiheitsstatue und Ellis Island mit der offiziellen Fähre (Statue City Cruises): GetYourGuide 4,6 von 5 (21.728 Bewertungen), ab rund 31 €. Dieselbe Fähre ist eines der wählbaren Ziele im CityPASS, also nicht doppelt kaufen.',
  'Nur vorbeifahren, ohne auszusteigen: 50 Minuten ab rund 24 € (GetYourGuide 4,8, 353) oder 90 Minuten mit Circle Line ab rund 32 € (4,6, 4.973); bei Booking.com 33,11 € (4,5, 2.997). Für ein Kind, das nicht lange anstehen mag, die entspanntere Wahl.',
  'Geführt zur Freiheitsstatue, 2 oder 4 Stunden mit Fähre: GetYourGuide 4,6 (288), ab rund 56 €. Ob Sockel und Krone dabei sind, sagt die Seite widersprüchlich; vor dem Buchen prüfen.',
  'Aussicht, falls ihr im Pass etwas anderes wählt: Top of the Rock 36,80 € (Booking.com 4,5, 449), Summit One Vanderbilt 51,52 € (4,7, 4.686), Edge 52,55 € (4,6, 1.402).',
  'Drinnen bei Regen: Naturkundemuseum 50,05 € (Booking.com 4,6, 313; auch im CityPASS), Intrepid mit Flugzeugträger und Raumfähre 35,96 € (4,7, 645).',
  'Bus zum Ein- und Aussteigen (Big Bus, 24 Stunden): Booking.com 58,67 € (4,1, 300). Mit der U-Bahn-Wochenkarte im Plan nicht nötig.'],
  src:[['GetYourGuide: Familienangebote an der Freiheitsstatue','https://www.getyourguide.com/liberty-island-l158431/family-friendly-activities-tc1094/'],['GetYourGuide: geführt zur Freiheitsstatue','https://www.getyourguide.com/ellis-island-national-museum-of-immigration-l158432/nyc-statue-of-liberty-and-ellis-island-tour-with-ferry-t432471/'],['Booking.com: 90-Minuten-Rundfahrt','https://www.booking.com/attractions/us/prrbhbvtdbf5-new-york-city-90-minute-cruise-lady-liberty-bridges-and-skyline.en-gb.html'],['Booking.com: Top of the Rock','https://www.booking.com/attractions/us/prvhxo5sfzyj-top-of-the-rock-flexible-date-ticket.en-gb.html'],['Booking.com: Summit One Vanderbilt','https://www.booking.com/attractions/us/prcmokyuz7um-summit-one-vanderbilt-tickets.en-gb.html'],['Booking.com: Intrepid Museum','https://www.booking.com/attractions/us/pr04vyythp6c-intrepid-sea-air-and-space-museum.en-gb.html']]},
 {h:'Andere Hotels zur Wahl',items:[
  'Gerechnet ist das Hyatt Place Long Island City (3 Sterne, Booking.com 8,6) für 2.071 €, mit Frühstück. Bis zum 01.01.2027 standen hier die Radio City Apartments in Midtown (Booking.com 8,8) für 3.109 €; „das Apartment“ meint unten dieses Haus. Die Alternativen stammen von Booking.com für eure sechs Nächte und euch drei, mit Steuern, ohne Frühstück; abgerufen am 31.12.2026.',
  'Zentraler und eine Klasse höher: Riu Plaza Manhattan Times Square, 4 Sterne, Booking.com 8,9 von 10 (8.468 Bewertungen). Zimmer mit zwei Queensize-Betten, 21 m²: 3.244 € stornierbar bis 24.04. (135 € mehr), 3.092 € mit Sonderbedingungen. Ohne Küche und kleiner als das Apartment.',
  'Mit Dachpool: Margaritaville Resort Times Square, 3.414 €, aber schlechter bewertet (Booking.com 8,3).',
  'Breitere Suche am 01.01.2027 bei Booking.com (Hotels mit 3 bis 4 Sternen, Bewertung ab 8,0, eure Nächte, ihr drei, mit Steuern, ohne Frühstück). Genannt ist jeweils der günstigste Preis der Suche; welches Zimmer und welche Betten dahinterstehen, ist nicht einzeln geprüft. 20 Hotels rund um die Times Square im Umkreis von 2 km.',
  'Am besten bewertet und günstiger als das Apartment: LUMA Hotel Times Square, 4 Sterne, Booking.com 9,1 von 10 (2.800 Bewertungen), 2.780 € für sechs Nächte, also 329 € weniger. Ohne Küche.',
  'Am günstigsten mit guter Bewertung: Romer Hell’s Kitchen, 4 Sterne, 8,6 (5.702), 2.464 €; Courtyard Midtown East, 8,5 (1.309), 2.469 €; Fairfield Inn Times Square South, 8,4 (5.742), 2.451 €.',
  'Das Riu Plaza kostete in dieser Suche 3.031 €, The Pearl Hotel 3.119 € (8,7, 1.957), Warwick New York 2.667 € (8,4, 7.782).'],
  src:[['Booking.com: Hyatt Place Long Island City','https://www.booking.com/hotel/us/hyatt-place-long-island-new-york-city.html'],['Booking.com: Boro Hotel','https://www.booking.com/hotel/us/the-boro-hotel-lic.html'],['Booking.com: Riu Plaza Manhattan Times Square','https://www.booking.com/hotel/us/riu-plaza-manhattan-times-square.html'],['Booking.com: LUMA Hotel Times Square','https://www.booking.com/hotel/us/luma-times-square.html'],['Booking.com: Romer Hell’s Kitchen','https://www.booking.com/hotel/us/romer-hell-39-s-kitchen.html']]},
 {h:'Varianten',items:[
  'Sieben statt sechs Nächte: ein Tag mehr kostet im Hotel rund 345 €. Flugpreise für einen Rückflug am 4. Mai habe ich nicht gesucht; die Suche nannte den 27. April bis 3. Mai als günstigstes Paar.',
  'Über ein Wochenende hin und zurück, etwa Samstag, 1. Mai, bis Samstag, 8. Mai: liegt noch vor eurer Sperrzeit ab Mitte Mai und braucht weniger Urlaubstage. Preise dafür habe ich nicht einzeln gesucht.',
  'Mitten in Manhattan wohnen: Radio City Apartments in Midtown, Apartment mit Küche, 3.109 € statt 2.071 €. Dann geht vieles zu Fuß. An der Upper West Side, drei Straßen vom Central Park: Arthouse Hotel für 2.850 €, Booking.com 7,9, ohne Küche.',
  'Günstigere Alternative, 3. bis 9. April: bringt kaum Ersparnis. Der Direktflug kostet im Grundtarif dasselbe (1.482 € ohne Aufgabegepäck), das Apartment in Midtown 3.091 € statt 3.109 €. Für Tarife mit Aufgabegepäck nennt die Suche dort 412 statt 769 € Aufpreis; ob das für denselben Flug gilt, zeigt sie nicht. Im besten Fall wären es also rund 375 € weniger, bei im Mittel 17 statt gut 20 Grad am Tag; Anfang April ist es eher noch kühler als dieses Monatsmittel.',
  'Zu Ostern, 20. bis 28. März: bei gleicher Unterkunft rund 1.100 € teurer und kälter, siehe oben. In der zweiten Osterwoche (27. März bis 4. April) gab es keinen Direktflug; mit einem Umstieg und gut drei Stunden Aufenthalt kosten die Flüge dort 2.160 € ohne Aufgabegepäck.']}
]

};

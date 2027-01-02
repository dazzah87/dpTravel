// Eigener Entwurf ohne Veranstalter und ohne Reise aus basis: eine eigenständige Reise (D) mit own statt prices.
// Im Vergleich steht sie als eigene Spalte; Flüge in flights.js, Gebühren in nebenkosten.js und Wetter in wetter.js unter ihrem eigenen Slug.
// Vorgaben von Daryl, 31.12.2026: „new york im frühjahr 2027“, „new york 6-7 nächte“, „Direktflug bevorzugt, maximal ein zwischenstopp. kein knappes umsteigen.“
// Daryl, 31.12.2026: „alle hotels ohne frühstück“. Nicht möglich: erste Märzwoche, 23./24.04., Mitte Mai bis Anfang Juni. Schulferien spielen erst ab August 2027 eine Rolle (Einschulung), der Termin liegt deshalb außerhalb der Ferien.
// Daryl, 02.01.2027: „wunschzeitraum eher erste mai woche sofern es die preise für alles nicht zu sehr nach oben bringt“, „du kannst im zeitraum von 01.05.-15.05. schauen“. Seitdem 06.–13.05. statt 27.04.–04.05. (4.797 €).
// Zuerst gerechnet und jetzt nur noch Vergleich: Osterferien 20.03.–28.03. (Direktflug United 3.226 € mit Gepäck, Arthouse Hotel 7 Nächte 3.045 €, Endpreis mit ESTA 7.760 €, ohne Essen).
module.exports={
variant:'D',
slug:'new-york',url:'https://www.nyctourism.com/',stand:'02.01.2027',
title:'New York Reiseverlauf',h1:'New York im Frühjahr',sub:'Sechs Nächte New York außerhalb der Ferien, 6. bis 13. Mai 2027, mit Direktflug: ein Hotel mit Frühstück in Long Island City, eine U-Bahn-Station von Manhattan, jeden Tag ein Ziel und viel Luft. Der Termin ist ein Vorschlag',
facts:['7 Tage, Anfang Mai','selbst gebucht','eigener Entwurf, kein Veranstalter','ein Hotel nahe Manhattan'],
mapLabel:'Karte von New York mit Manhattan, dem Flughafen JFK und den Zielen der Woche',
search:'Animierte Präsentation eines eigenen Entwurfs für eine Woche New York mit Kind im Mai 2027. Eine Karte zeigt Tag für Tag die Ziele: Central Park, Naturkundemuseum, Freiheitsstatue und Ellis Island mit der Fähre, Empire State Building, Brooklyn Bridge und den Flugzeugträger Intrepid; daneben stehen Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Direktflug und ESTA, die eigene Rechnung, der Vergleich der Termine, der Buchungsweg und die Pässe, die sich lohnen.',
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
 esb:{n:'Empire State Building',c:[40.7484,-73.9857],side:1,dy:14,minor:1},
 battery:{n:'Battery Park',c:[40.7022,-74.0155],side:1,dy:16,minor:1},
 liberty:{n:'Freiheitsstatue',c:[40.6898,-74.0437],side:-1,minor:1},
 ellis:{n:'Ellis Island',c:[40.6986,-74.0405],side:-1,minor:1},
 dumbo:{n:'Brooklyn Bridge',c:[40.7033,-73.9903],side:1,minor:1},
 intrepid:{n:'Intrepid',c:[40.7645,-73.9996],side:-1,minor:1}
},
days:[
 {kind:'travel',h:1,tags:['Ankommen'],hl:'Ankommen mit einem halben Tag Zeit',scene:'city',t:'Ankommen in New York',w:'New York',land:'USA',at:'jfk',on:['jfk','lic'],icon:'🧳',mode:'Ankunft',view:[40.715,-73.885,0.3],
  route:['jfk','lic'],
  li:['Donnerstag, 6. Mai (Christi Himmelfahrt): Abflug in Berlin um 09:50, Landung am Flughafen JFK um 12:39 Ortszeit, ohne Umsteigen','Einreise und Koffer, dann mit der Bahn zum Hotel: vom Terminal mit dem AirTrain nach Jamaica, dort in die U-Bahn-Linie E bis Queens Plaza, wenige Minuten zu Fuß. Rechnet mit zweieinhalb bis drei Stunden ab der Landung','Koffer abstellen, dann mit der U-Bahn in rund 15 Minuten nach Midtown (eigene Schätzung): ein Gang zum Rockefeller Center oder an den Rand des Central Park','Für den Körper ist es sechs Stunden später; früh essen, früh schlafen. Das Kind wird am ersten Morgen sehr früh wach sein'],mv:'AirTrain und U-Bahn ca. 1 Std. mit Umstieg, eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Park', 'Museum', 'Dinosaurier'],hl:'Central Park und die Dinosaurier',scene:'city',t:'Central Park und Naturkundemuseum',w:'New York',land:'USA',at:'lic',on:['lic','cpark','amnh'],icon:'🦖',mode:'auf eigene Faust',view:[40.769,-73.968,0.09],
  li:['Früh in den Central Park: Karussell, Spielplätze, Bethesda-Brunnen, Schloss Belvedere. Anfang Mai ist der Park grün','Am Westrand des Parks liegt das American Museum of Natural History: Dinosauriersäle im vierten Stock, der Blauwal, das Planetarium','Im CityPASS sind der Eintritt und eine Sonderschau enthalten; das Zeitfenster vorab buchen','Optional: Zoo im Central Park, klein und in gut einer Stunde zu schaffen','Bei Regen reicht das Museum für den ganzen Tag'],mv:'U-Bahn je Strecke rund 20 Min., eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Brücke', 'Brooklyn'],hl:'Zu Fuß über die Brooklyn Bridge',scene:'bay',t:'Brooklyn Bridge und DUMBO',w:'New York',land:'USA',at:'lic',on:['lic','dumbo'],icon:'🌉',mode:'auf eigene Faust',view:[40.73,-73.985,0.14],
  li:['Samstag, 8. Mai: mit der U-Bahn nach Brooklyn und zu Fuß über die Brücke zurück Richtung Manhattan, oder andersherum: rund 2 km, gut 40 Minuten mit Kind','Im Viertel DUMBO: Karussell am Wasser, Spielplätze im Brooklyn Bridge Park, Pizza','Optional: mit dem Linienschiff „NYC Ferry“ über den East River zurück, es kostet wenig mehr als die U-Bahn','Am Wochenende ist die Brücke voll; früh gehen'],mv:'U-Bahn je Strecke ca. 25 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Aussicht', 'Midtown'],hl:'Aussicht vom Empire State Building',scene:'city',t:'Midtown und Empire State Building',w:'New York',land:'USA',at:'lic',on:['lic','mid','esb'],icon:'🏙️',mode:'auf eigene Faust',view:[40.757,-73.972,0.09],
  li:['Empire State Building am Vormittag, mit Zeitfenster; vom Hotel mit der U-Bahn rund 15 Minuten (eigene Schätzung)','Zu Fuß weiter: Bryant Park, die Bibliothek, die Halle der Grand Central Station','Times Square liegt wenige Straßen weiter und reicht für eine halbe Stunde; der Spielzeugladen FAO Schwarz am Rockefeller Center für mehr','Optional: ein Musical am Broadway, zum Beispiel „Der König der Löwen“; die Theater liegen rund um den Times Square (eigenes Wissen, Spielplan bitte prüfen)'],mv:'U-Bahn je Strecke rund 15 Min., eigene Schätzung; dort zu Fuß',meal:'nach eigener Wahl'},
 {kind:'program',h:1,tags:['Fähre', 'Freiheitsstatue'],hl:'Mit der Fähre zur Freiheitsstatue',scene:'bay',t:'Freiheitsstatue und Ellis Island',w:'New York',land:'USA',at:'lic',on:['lic','battery','liberty','ellis'],icon:'🗽',mode:'Ausflug mit der Fähre',view:[40.715,-74.01,0.14],
  route:['battery','liberty','ellis','battery'],legs:['boat','boat','boat'],
  li:['Montag, 10. Mai, mit Absicht nicht am Wochenende: mit der U-Bahn bis South Ferry, mit einem Umstieg rund 40 Minuten (eigene Schätzung)','Die erste Fähre am Morgen nehmen: Sicherheitskontrolle wie am Flughafen, später am Tag stehen dort lange Schlangen','Liberty Island mit dem Museum, dann Ellis Island mit der Halle der Einwanderer','Nachmittags zu Fuß zum 9/11-Mahnmal und zur Bahnhofshalle Oculus'],mv:'Fähre, zusammen ca. 1 Std., eigene Schätzung; U-Bahn je Strecke rund 40 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Flugzeugträger', 'frei'],hl:'Ein Tag nach Wunsch des Kindes',scene:'city',t:'Intrepid, High Line oder Zoo',w:'New York',land:'USA',at:'lic',on:['lic','intrepid'],icon:'🚀',mode:'auf eigene Faust',view:[40.757,-73.975,0.09],
  li:['Flugzeugträger Intrepid am Hudson mit Raumfähre, Concorde und U-Boot, im CityPASS enthalten; mit U-Bahn und Bus rund 35 Minuten (eigene Schätzung)','Danach über die High Line bis zum Chelsea Market und zur Insel Little Island','Oder: Bronx Zoo, mit der U-Bahn rund 50 Minuten','Puffer für alles, was liegen geblieben ist, und der fünfte Eintritt aus dem CityPASS: Top of the Rock zum Sonnenuntergang'],mv:'U-Bahn und Bus, je Strecke rund 35 Min., eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'travel',h:1,tags:['Park', 'Heimflug'],hl:'Ein letzter Vormittag in der Stadt',scene:'city',t:'Letzter Vormittag und Heimflug',w:'New York',land:'USA',at:'lic',on:['lic','jfk'],icon:'✈️',mode:'Fahrt zum Flughafen',view:[40.715,-73.885,0.3],
  route:['lic','jfk'],
  li:['Mittwoch, 12. Mai: Koffer an der Rezeption lassen, noch einmal in den Central Park oder zum Lieblingsort der Woche','Gegen 13:30 mit der U-Bahn-Linie E ab Queens Plaza nach Jamaica und weiter mit dem AirTrain zum Terminal; der Flug startet um 17:45','Nachtflug ohne Umsteigen, gut acht Stunden: Ihr landet am Donnerstag, 13. Mai, um 07:55 in Berlin','Plant den Donnerstag frei: Nach einer kurzen Nacht im Flugzeug ist niemand ausgeschlafen'],mv:'U-Bahn und AirTrain ca. 1 Std. mit Umstieg, eigene Schätzung',meal:'nach eigener Wahl'},
 {fin:1,t:'Sechs Nächte New York',w:'Die ganze Reise',land:'USA',on:[],icon:'',mode:'Ganze Route',view:[40.73,-73.916,0.37],
  li:['New York, Long Island City: 6 Nächte'],stay:'6 Nächte in einer Unterkunft',mv:'U-Bahn, zu Fuß, Fähre',meal:'Frühstück im Hotel, sonst nach eigener Wahl'}
],
stays:[['Hyatt Place',1,6,'Hyatt Place Long Island City']],
ratingsAsOf:'02.01.2027',starsSrc:'Booking.com',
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
 asOf:'02.01.2027',party:{adults:2,ages:[6]},buffer:0,dates:'06.05.–12.05.2027',
 sources:{
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  citypass:['CityPASS New York, Preise','https://www.citypass.com/new-york'],
  airtrain:['Flughafen JFK, AirTrain: Fahrpreise','https://www.jfkairport.com/transportation/airtrain'],
  mta:['MTA, Fahrpreise für U-Bahn und Bus','https://www.mta.info/fares-and-tolls/subway-bus-and-staten-island-railway']
 },
 groups:[
  {label:'Unterkunft, 6 Nächte',art:'hotel',kurz:'Hyatt Place, 3 Sterne, Familienzimmer mit 30 m² und Frühstück, eine U-Bahn-Station von Manhattan',src:'booking',items:[
   ['New York, 6 Nächte','06.05. bis 12.05., Hyatt Place Long Island City, 3 Sterne, bei Booking.com 8,6 von 10 aus 920 Bewertungen; die Bewertung bei Google ließ sich nicht ablesen. Zimmer mit zwei Queensize-Betten und Schlafsofa, 30 m², mit Kühlschrank, ohne Küche. Frühstück ist in jeder Rate des Hauses enthalten. Gerechnet ist die günstigste Rate für drei, nicht erstattbar; stornierbar bis zum Anreisetag kostet das Zimmer 2.557 €. Dasselbe Zimmer mit 37 m² in einer hohen Etage kostet 2.459 €, damit läge die Reise über 5.000 €. Welche Stufe der Zimmerliste für drei Personen gilt, habe ich aus der Staffel der Preise gelesen; prüft es bei der Buchung. Im Preis sind 282 € Steuern, 11 € Übernachtungssteuer und 9 € Tourismusabgabe, eine Resortgebühr nennt Booking.com nicht. Queensboro Plaza mit den U-Bahn-Linien 7, N und W liegt wenige Minuten zu Fuß entfernt, von dort sind es rund 15 Minuten bis zum Times Square (eigenes Wissen, nicht nachgemessen)',2215]]},
  {label:'CityPASS für fünf Ziele',art:'eintritt',kurz:'Naturkundemuseum, Freiheitsstatue, Empire State Building, Intrepid und ein weiteres',list:true,items:[
   ['CityPASS für drei','fünf Ziele nach Wahl aus zehn, neun Tage gültig: 149 US-Dollar je Erwachsenem, 129 für das Kind (6 bis 17 Jahre), dazu 2 US-Dollar Gebühr je Karte',409,null,'citypass']]},
  {label:'U-Bahn und AirTrain',art:'bahn',kurz:'alle Fahrten der Woche, auch vom und zum Flughafen',list:true,items:[
   ['U-Bahn und Bus für die Woche','3 US-Dollar je Fahrt, in sieben Tagen höchstens 35 US-Dollar je Karte; mit der eigenen Bankkarte am Drehkreuz bezahlt. Gerechnet ist die Obergrenze für alle drei. Kinder fahren nur unter 44 Zoll (112 cm) frei, das Kind ist deshalb voll gerechnet',99,null,'mta'],
   ['AirTrain vom und zum Flughafen JFK','Gruppenpreis je Fahrt: 8,75 US-Dollar für die erste Person, 4,50 für jede weitere, für euch drei 17,75 US-Dollar; mit der Bankkarte am Drehkreuz bezahlt. Die U-Bahn ab Jamaica steckt in der Obergrenze für die Woche. Mit dem Taxi wären es geschätzt rund 75 US-Dollar je Fahrt (Daryl, 01.01.2027: beide Fahrten mit der Bahn)',34,null,'airtrain']]},
  {label:'Kleine Eintritte',art:'eintritt',kurz:'Zoo im Central Park, Karussells, Linienschiff',est:true,items:[
   ['Kleine Eintritte','Zoo im Central Park, Karussells im Park und in Brooklyn, Linienschiff über den East River',120]]}],
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',
 notes:[
  'Preis der Unterkunft: Zimmerliste von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre), abgerufen am 02.01.2027. Er ändert sich täglich.',
  'Getauscht, um zu sparen (Daryl, 01.01.2027): Vorher standen hier die Radio City Apartments in Midtown, ein Apartment mit Küche, für diese Nächte ab 3.142 €. Das Hotel kostet rund 930 € weniger und hat Frühstück dabei. Dafür fahrt ihr jeden Tag mit der U-Bahn nach Manhattan, und die Küche entfällt.',
  'Ebenfalls geprüft: Boro Hotel in Long Island City, 4 Sterne, Booking.com 8,6 (877). Für diese Nächte ab 2.171 € ohne Frühstück, darin 142 € Resortgebühr (Preis aus der Suchliste, Zimmer nicht einzeln geprüft). Das Hyatt Place kostet fast gleich viel und hat Frühstück.',
  'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026). Der Preis des CityPASS und die Fahrpreise gelten heute; für 2027 sind sie nicht zugesagt.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe. Mittag- und Abendessen stehen nicht in der Rechnung: Rechnet in New York im Restaurant mit 100 bis 150 US-Dollar am Tag für drei; das ist eigenes Wissen und keine recherchierte Zahl. Das Frühstück ist im Hotelpreis enthalten.']},
boxes:[
 {h:'Warum dieser Termin',items:[
  'Ihr wolltet am liebsten die erste Maiwoche, wenn es dadurch nicht viel teurer wird, und habt den 1. bis 15. Mai freigegeben. Gerechnet ist überall gleich: sechs Nächte im Hyatt Place, Direktflug, zwei Koffer, alle Eintritte, ESTA. Stand 02.01.2027.',
  'Gewählt: Donnerstag, 6. Mai, bis Donnerstag, 13. Mai, für 4.941 €. Es ist der einzige geprüfte Termin im Mai unter 5.000 €. Der 6. Mai ist Christi Himmelfahrt, ihr braucht also nur fünf Urlaubstage.',
  '1. bis 8. Mai, die eigentliche erste Maiwoche: rund 6.050 €, also gut 1.100 € mehr. Das liegt am Flug: Er kostet für euch drei 2.745 € statt 1.671 €.',
  '4. bis 11. Mai: rund 5.250 €. Der Flug kostet 2.041 €.',
  'Andere Tage, nur der Flug: ab 2. Mai 2.432 €, ab 3. Mai 2.818 €, ab 5. Mai 1.907 €, ab 7. oder 8. Mai 2.279 €.',
  'Vorher stand hier der 27. April bis 4. Mai für 4.797 €. Das sind 144 € weniger, und das Zimmer wäre mit 37 m² etwas größer; dafür braucht ihr sechs Urlaubstage.',
  'Gebucht ist nichts.']},
 {h:'Ist Anfang Mai eine gute Zeit?',items:[
  'Ja. Im Mai sind es in New York im Mittel 22 Grad am Tag und 13 in der Nacht. Die Werte sind Mittel über viele Jahre, keine Vorhersage; in der ersten Monatshälfte ist es eher etwas kühler. Eine Jacke für morgens und abends gehört in den Koffer.',
  'Regen fällt im Mai an 12 Tagen, zusammen 101 mm. Der Entwurf hat für nasse Tage das Naturkundemuseum und die Intrepid.',
  'Feiertage: In der Woche liegt in den USA keiner. Sonntag, der 9. Mai, ist dort Muttertag; zum Mittag sind Restaurants dann oft voll (eigenes Wissen).',
  'Schlangen gibt es an der Fähre zur Freiheitsstatue und am Empire State Building trotzdem. Zeitfenster vorab buchen und früh am Tag gehen.',
  'Die Zeitverschiebung von sechs Stunden hilft am Morgen: Ihr seid früh wach und vor den Schlangen da. Abends ist das Kind früh müde.',
  'Der Dollar: Die Rechnung nimmt 1 € = 1,0597 US-Dollar an. Fällt der Euro um 5 %, kostet die Woche vor Ort rund 200 € mehr.'],
  src:[['Wikipedia, Klima von New York, Station Central Park (dort: NOAA, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_New_York_City']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst die Reisepässe prüfen: Ohne Visum einreisen kann nur, wer einen eigenen elektronischen Reisepass hat, auch das Kind. Ein Kinderreisepass reicht nicht. Der Pass muss bis zum Tag der Ausreise gültig sein.',
  'Flüge: den Direktflug hin und zurück auf einem Ticket. Der günstigste Tarif ist ohne Aufgabegepäck, und Koffer kosten extra. Am 02.01.2027 bei Expedia: 1.671 € für euch drei, dazu rund 279 € für zwei Koffer hin und zurück (geschätzt aus der Gebühr von 147,60 US-Dollar je Koffer). Verkauft wird derselbe Flug auch von Virgin Atlantic, Air France (1.656 €) und KLM (1.722 €); die Koffer sind bei Delta am günstigsten. Der Tarif ist nicht erstattbar. Auf Sitzplätze nebeneinander achten.',
  'Gleich danach das Hotel: das Zimmer mit zwei Queensize-Betten wählen. Gerechnet ist die nicht erstattbare Rate; mit kostenloser Stornierung bis zum Anreisetag kostet es 342 € mehr. Am 02.01.2027 waren laut Booking.com noch vier dieser Zimmer frei.',
  'ESTA für alle drei auf der amtlichen Seite esta.cbp.dhs.gov beantragen, spätestens 72 Stunden vor dem Abflug, besser einige Wochen vorher. Die Genehmigung gilt zwei Jahre. Andere Seiten verlangen für denselben Antrag ein Vielfaches.',
  'Zwei bis drei Wochen vorher: CityPASS kaufen und die Zeitfenster buchen, zuerst die Fähre zur Freiheitsstatue (erste Abfahrt am Morgen) und das Empire State Building.',
  'Vor Ort: U-Bahn und Bus mit der eigenen Bank- oder Kreditkarte am Drehkreuz bezahlen, immer mit derselben Karte, je Person eine. Ab der zwölften Fahrt in sieben Tagen kostet die Woche nichts mehr.'],
  src:[['Auswärtiges Amt, USA: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/usa-node/usa-reisehinweise-201382']]},
 {h:'Pässe: was sich lohnt',items:[
  'CityPASS: lohnt für diesen Plan. Fünf Ziele kosten für euch drei 433 US-Dollar; an der Kasse wären es nach Angabe des Anbieters rund 910 US-Dollar. Zur Wahl stehen zehn Ziele, darunter alle aus dem Plan: Naturkundemuseum, Fähre zur Freiheitsstatue und nach Ellis Island, Empire State Building, Intrepid, Top of the Rock. Das 9/11-Museum wäre auch wählbar, steht aber nicht im Plan (Daryl, 01.01.2027).',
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
  'Gerechnet ist das Hyatt Place Long Island City (3 Sterne, Booking.com 8,6) für 2.215 €, mit Frühstück und 30 m² für drei. Die Preise unten sind die günstigsten aus der Suche vom 02.01.2027 für eure sechs Nächte und euch drei, mit Steuern; die Zimmer habe ich für diese Tage nicht einzeln geprüft.',
  'Am meisten sparen: voco Astoria, 3 Sterne, Booking.com 8,7 (erst 259 Bewertungen), Zimmer mit Queensize-Bett und Etagenbett, 14 bis 19 m², ab 1.623 € ohne Frühstück. Das sind rund 590 € weniger. Ihr wohnt deutlich enger und fahrt ab Astoria mit der Linie N oder W ohne Umsteigen nach Midtown (eigenes Wissen).',
  'Mitten in Manhattan mit Küche und Frühstück: Residence Inn am World Trade Center, 4 Sterne, 8,7, ab 2.649 €.',
  'Junior-Suite: M Social Downtown, 4 Sterne, 8,6, Zimmer ab 2.626 € ohne Frühstück; die Suite mit 39 m² kostet eher mehr. Damit läge die Reise über 5.000 €.',
  'Am besten bewertet am Times Square: LUMA Hotel, 4 Sterne, 9,1 (2.800 Bewertungen), ab 3.019 €.'],
  src:[['Booking.com: Hyatt Place Long Island City','https://www.booking.com/hotel/us/hyatt-place-long-island-new-york-city.html'],['Booking.com: LUMA Hotel Times Square','https://www.booking.com/hotel/us/luma-times-square.html'],['Booking.com','https://www.booking.com/']]},
 {h:'Varianten',items:[
  'Sieben statt sechs Nächte: ein Tag mehr kostet im Hotel 385 €, der Flug kostet gleich viel (5. bis 13. Mai). Der Endpreis läge dann bei rund 5.330 €, also über eurer Grenze.',
  'Mitten in Manhattan wohnen: Radio City Apartments in Midtown, Apartment mit Küche, ab 3.142 € statt 2.215 €. Dann geht vieles zu Fuß. An der Upper West Side, drei Straßen vom Central Park: Arthouse Hotel ab 3.174 €, Booking.com 7,9, ohne Küche.',
  'Anfang April, 3. bis 9. April: brachte bei der Suche am 31.12.2026 kaum Ersparnis und ist kühler, im Mittel unter 17 Grad am Tag.',
  'Zu Ostern, 20. bis 28. März: Direktflug mit drei Koffern 3.226 €, Endpreis damals rund 7.760 € bei sieben Nächten in Manhattan, und es ist kälter. In der zweiten Osterwoche (27. März bis 4. April) gab es keinen Direktflug; mit einem Umstieg und gut drei Stunden Aufenthalt kosten die Flüge dort 2.160 € ohne Aufgabegepäck.']}
]

};

// Eigener Entwurf ohne Veranstalter und ohne Reise aus basis: eine eigenständige Reise (N) mit own statt prices.
// Im Vergleich steht sie als eigene Spalte; Flüge in flights.js, Gebühren in nebenkosten.js und Wetter in wetter.js unter ihrem eigenen Slug.
// Vorgaben von Daryl, 31.12.2026: „new york im frühjahr 2027“, „new york 6-7 nächte“, „Direktflug bevorzugt, maximal ein zwischenstopp. kein knappes umsteigen.“
// Daryl, 31.12.2026: „alle hotels ohne frühstück“. Nicht möglich: erste Märzwoche, 23./24.04., Mitte Mai bis Anfang Juni. Schulferien spielen erst ab August 2027 eine Rolle (Einschulung), der Termin liegt deshalb außerhalb der Ferien.
// Daryl, 02.01.2027: „wunschzeitraum eher erste mai woche sofern es die preise für alles nicht zu sehr nach oben bringt“, „du kannst im zeitraum von 01.05.-15.05. schauen“. Später am selben Tag: Abflug am 05.05. statt 06.05., sieben Nächte, Delta Main Classic („ja und classic“).
// Zuerst gerechnet und jetzt nur noch Vergleich: Osterferien 20.03.–28.03. (Direktflug United 3.226 € mit Gepäck, Arthouse Hotel 7 Nächte 3.045 €, Endpreis mit ESTA 7.760 €, ohne Essen).
// Noch später am 02.01.2027: „sollten halt 5 volle tage in new york sein, hinflug und rückflug extra“, deshalb Abflug 06.05., Rückflug 12.05., sechs Nächte.
// Hotels zur Wahl (Daryl, 02.01.2027: mindestens 3 Sterne, sichere Gegend, nah an der U-Bahn, ein Zimmer für alle drei, keine Etagenbetten, keine verbundenen Zimmer, „kind schläft mit uns im bett. vielleicht mit kingsize bett“). Welches gerechnet ist, steht in HOTEL; Karte, Tage und Rechnung folgen daraus.
// preis: Zimmerliste von Booking.com am 02.01.2027 für 06.–12.05.2027, 2 Erwachsene und 1 Kind (6), mit Steuern; nur Zimmer, die für drei Personen zugelassen sind
const HOTELS={
 hyatt:{kurz:'Hyatt Place',name:'Hyatt Place Long Island City',ort:'Long Island City',c:[40.7482,-73.9413],b:8.6,bn:920,preis:2137,frueh:true,lage:'eine U-Bahn-Station von Manhattan',zimmer:'Zimmer mit King-Size-Bett und 28 m²',
  text:'Zimmer mit King-Size-Bett und Schlafsofa, 28 m², zugelassen für drei. Gerechnet ist die nicht erstattbare Rate; stornierbar bis zum Vortag kostet es 2.465 €',hin:'vom Terminal mit dem AirTrain nach Jamaica, dort in die U-Bahn-Linie E bis Queens Plaza, wenige Minuten zu Fuß',zurueck:'mit der U-Bahn-Linie E ab Queens Plaza nach Jamaica',midtown:15},
 licview:{kurz:'LIC Manhattan View',name:'LIC Manhattan View Hotel',ort:'Long Island City',c:[40.7535,-73.935],b:8.2,bn:2911,preis:1439,frueh:false,lage:'wenige Minuten zur U-Bahn',zimmer:'Zimmer mit Queensize-Bett und 17 m²',
  text:'Zimmer mit einem Queensize-Bett, 17 m², also eng, zugelassen für drei. Stornierbar bis zum 2. Mai. Mit zwei Queensize-Betten und 22 m² kostet es 1.570 €',hin:'vom Terminal mit dem AirTrain nach Jamaica, dort in die U-Bahn-Linie E bis Queens Plaza, rund 10 Minuten zu Fuß (eigene Schätzung)',zurueck:'mit der U-Bahn-Linie E ab Queens Plaza nach Jamaica',midtown:20},
 aloft:{kurz:'Aloft Brooklyn',name:'Aloft by Marriott New York Brooklyn',ort:'Downtown Brooklyn',c:[40.6906,-73.985],b:8.1,bn:1377,preis:1717,frueh:false,lage:'zwei Minuten zur U-Bahn',zimmer:'Zimmer mit zwei Doppelbetten und 29 m²',
  text:'Zimmer mit zwei Doppelbetten, 29 m², stornierbar bis zum 2. Mai. Das Zimmer mit King-Size-Bett (1.561 €) ist nur für zwei Personen zugelassen',hin:'vom Terminal mit dem AirTrain nach Howard Beach, dort in die U-Bahn-Linie A bis Hoyt-Schermerhorn, dann wenige Minuten zu Fuß (eigenes Wissen)',zurueck:'mit der U-Bahn-Linie A ab Hoyt-Schermerhorn nach Howard Beach',midtown:25},
 home2:{kurz:'Home2 Suites',name:'Home2 Suites Long Island City/Manhattan View',ort:'Long Island City',c:[40.7531,-73.9338],b:8.5,bn:1161,preis:2434,frueh:true,lage:'zwei Minuten zur U-Bahn',zimmer:'Studio mit Queensize-Bett, Küche und 30 m²',
  text:'Studio mit Queensize-Bett, Schlafsofa und Küche, 30 m², stornierbar bis zum 1. Mai. Die Suite mit King-Size-Bett und 61 m² kostet ab 2.960 €',hin:'vom Terminal mit dem AirTrain nach Jamaica, dort in die U-Bahn-Linie E bis Queens Plaza, rund 10 Minuten zu Fuß (eigene Schätzung)',zurueck:'mit der U-Bahn-Linie E ab Queens Plaza nach Jamaica',midtown:20}};
const HOTEL='hyatt',H=HOTELS[HOTEL],eur=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' €';
// Posten der Rechnung unten (own.groups) und Endpreis für den Text: dazu Hotel, Flug (flights.js) und ESTA (nebenkosten.js) für drei
const MUSEUM=91,ESB=141,UBAHN=99,AIRTRAIN=34;
const ENDE=H.preis+MUSEUM+ESB+UBAHN+AIRTRAIN+require('../flights.js').trips['new-york'].cheap.price+3*require('../nebenkosten.js').trips['new-york'].visa.eur;
// Verpflegung ab dem ersten Morgen im Hotel
const FRUEH=H.frueh?'Frühstück im Hotel, sonst nach eigener Wahl':'nach eigener Wahl';
module.exports={
variant:'N',
slug:'new-york',url:'https://www.nyctourism.com/',stand:'02.01.2027',
title:'New York Trip',h1:'New York Trip',sub:'Sechs Nächte New York, 6. bis 13. Mai 2027, mit Direktflug: ein Hotel in '+H.ort+', '+H.lage+', jeden Tag ein Ziel und viel Luft',
facts:['7 Tage, Anfang Mai','selbst gebucht','eigener Entwurf, kein Veranstalter','ein Hotel für alle Nächte'],
mapLabel:'Karte von New York mit Manhattan, dem Flughafen JFK und den Zielen der Woche',
search:'Animierte Präsentation eines eigenen Entwurfs für eine Woche New York mit Kind im Mai 2027. Eine Karte zeigt Tag für Tag die Ziele: Central Park, Naturkundemuseum, Brooklyn Bridge, Empire State Building, die kostenlose Fähre nach Staten Island mit Blick auf die Freiheitsstatue, und die High Line; daneben stehen Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Direktflug und ESTA, die eigene Rechnung, der Vergleich der Termine, der Buchungsweg und die Pässe im Vergleich.',
proj:{lon0:-74.1,lat0:40.83,kx:2600,ky:3430},
shapes:[],
riverNames:[],finStops:['lic'],
labels:[['MANHATTAN',40.8,-73.95,1],['BROOKLYN',40.67,-73.95,1],['QUEENS',40.725,-73.81,1],['NEW JERSEY',40.76,-74.075,1],['Hudson',40.775,-74.0,1],['Upper Bay',40.665,-74.045,1]],
flight:{out:'Ab Berlin ohne Umsteigen nach New York in rund 9 Std.;',back:'zurück ohne Umsteigen in rund 8 Std.'},
tz:['−6 Std.','New York ist sechs Stunden zurück'],
highlights:['Central Park im Frühling','Dinosaurier im Naturkundemuseum','Zu Fuß über die Brooklyn Bridge','Aussicht vom Empire State Building','Mit der Gratisfähre an der Freiheitsstatue vorbei','Über die High Line spazieren'],
places:{
 jfk:{n:'Flughafen JFK',c:[40.6413,-73.7781],side:-1},
 lic:{n:H.ort,c:H.c,side:1},
 mid:{n:'Midtown',c:[40.7599,-73.983],side:-1},
 cpark:{n:'Central Park',c:[40.7739,-73.9712],side:1,minor:1},
 amnh:{n:'Naturkundemuseum',c:[40.7813,-73.974],side:-1,minor:1},
 esb:{n:'Empire State Building',c:[40.7484,-73.9857],side:1,dy:14,minor:1},
 battery:{n:'Fähranleger Whitehall',c:[40.7013,-74.013],side:1,dy:16,minor:1},
 liberty:{n:'Freiheitsstatue',c:[40.6892,-74.0445],side:-1,minor:1},
 stgeorge:{n:'Staten Island',c:[40.6437,-74.0737],side:1,minor:1},
 dumbo:{n:'Brooklyn Bridge',c:[40.7033,-73.9903],side:1,minor:1},
 highline:{n:'High Line',c:[40.748,-74.0048],side:-1,minor:1},
 roosevelt:{n:'Roosevelt Island',c:[40.7613,-73.95],side:1,minor:1}
},
days:[
 {kind:'travel',h:1,tags:['Ankommen'],hl:'Ankommen mit einem halben Tag Zeit',scene:'city',t:'Ankommen in New York',w:'New York',land:'USA',at:'jfk',on:['jfk','lic'],icon:'🧳',mode:'Ankunft',sights:{lic:'skyline'},view:[40.69,-73.86,0.36],
  route:['jfk','lic'],legs:['rail'],
  li:['Donnerstag, 6. Mai (Christi Himmelfahrt): Abflug in Berlin um 09:50, Landung am Flughafen JFK um 12:39 Ortszeit, ohne Umsteigen','Einreise und Koffer, dann mit der Bahn zum Hotel: '+H.hin+'. Rechnet mit drei Stunden ab der Landung (eigene Schätzung)','Koffer abstellen und in der Nähe des Hotels etwas essen','Für den Körper ist es sechs Stunden später; früh schlafen. Das Kind wird am ersten Morgen sehr früh wach sein'],mv:'AirTrain und U-Bahn ca. 1 Std. mit Umstieg, eigene Schätzung',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Park', 'Museum', 'Dinosaurier'],hl:'Central Park und die Dinosaurier',scene:'city',t:'Central Park und Naturkundemuseum',w:'New York',land:'USA',at:'lic',on:['lic','cpark','amnh'],icon:'🦖',mode:'auf eigene Faust',sights:{amnh:'dino'},view:[40.765,-73.955,0.11],
  li:['Freitag, 7. Mai: früh in den Central Park mit Spielplätzen, Bethesda-Brunnen und Schloss Belvedere. Anfang Mai ist der Park grün','Am Westrand des Parks liegt das American Museum of Natural History mit den Dinosauriersälen im vierten Stock und dem Blauwal','Die Eintrittskarte mit Zeitfenster vorab auf der Seite des Museums kaufen','Bei Regen reicht das Museum für den ganzen Tag'],mv:'U-Bahn je Strecke rund '+(H.midtown+10)+' Min., eigene Schätzung',meal:FRUEH},
 {kind:'free',h:0,tags:['ruhiger Tag', 'kostenlos'],hl:'Ein Park über den Straßen',scene:'city',t:'High Line und freie Zeit',w:'New York',land:'USA',at:'lic',on:['lic','highline','roosevelt'],icon:'🌿',mode:'auf eigene Faust',sights:{highline:'baum',roosevelt:'seilbahn'},view:[40.752,-73.965,0.12],
  li:['Samstag, 8. Mai: über die High Line, einen Park auf einer alten Bahntrasse; am Wochenende lieber früh','Kurz vor dem Ende liegt die kleine Parkinsel Little Island im Hudson; beides ohne Eintritt','Mittagessen im Chelsea Market direkt daneben','Danach frei zum Ausruhen, oder mit der Seilbahn von Midtown nach Roosevelt Island. Sie kostet so viel wie eine Fahrt mit der U-Bahn, drüben gibt es Spielplätze und den Blick auf Manhattan'],mv:'U-Bahn je Strecke rund '+(H.midtown+15)+' Min., eigene Schätzung',meal:FRUEH},
 {kind:'free',h:0,tags:['Aussicht', 'Midtown'],hl:'Aussicht vom Empire State Building',scene:'city',t:'Midtown und Empire State Building',w:'New York',land:'USA',at:'lic',on:['lic','mid','esb'],icon:'🏙️',mode:'auf eigene Faust',sights:{esb:'empirestate'},view:[40.757,-73.96,0.11],
  li:['Sonntag, 9. Mai: Empire State Building am Vormittag, mit Zeitfenster','Zu Fuß weiter: Bryant Park, die Bibliothek, die Halle der Grand Central Station','Times Square liegt wenige Straßen weiter und reicht für eine halbe Stunde; der Spielzeugladen FAO Schwarz am Rockefeller Center für mehr','Optional: ein Musical am Broadway, zum Beispiel „Der König der Löwen“ (eigenes Wissen, Spielplan bitte prüfen)'],mv:'U-Bahn je Strecke rund '+H.midtown+' Min., eigene Schätzung; dort zu Fuß',meal:FRUEH},
 {kind:'free',h:1,tags:['Fähre', 'Freiheitsstatue', 'kostenlos'],hl:'Die Freiheitsstatue vom Schiff aus',scene:'bay',t:'Gratisfähre nach Staten Island',w:'New York',land:'USA',at:'lic',on:['lic','battery','liberty','stgeorge'],icon:'🗽',mode:'Ausflug mit der Fähre',sights:{liberty:'freiheitsstatue'},view:[40.697,-74.0,0.17],
  route:['battery','stgeorge','battery'],legs:['boat','boat'],
  li:['Montag, 10. Mai: mit der U-Bahn bis South Ferry oder Whitehall Street','Die Fähre nach Staten Island ist kostenlos, ohne Ticket und ohne Anmeldung. Sie fährt an der Freiheitsstatue vorbei; auf der Hinfahrt rechts stehen (eigenes Wissen)','Drüben kurz aussteigen und mit der nächsten Fähre zurück, je Strecke rund 25 Minuten','Danach zu Fuß durch den Battery Park, zum 9/11-Mahnmal (draußen, ohne Eintritt) und in die Bahnhofshalle Oculus'],mv:'Fähre hin und zurück ca. 50 Min.; U-Bahn je Strecke rund 40 Min., eigene Schätzung',meal:FRUEH},
 {kind:'free',h:0,tags:['Brücke', 'Brooklyn'],hl:'Zu Fuß über die Brooklyn Bridge',scene:'bay',t:'Brooklyn Bridge und DUMBO',w:'New York',land:'USA',at:'lic',on:['lic','dumbo'],icon:'🌉',mode:'auf eigene Faust',sights:{dumbo:'bruecke'},view:[40.73,-73.97,0.14],
  li:['Dienstag, 11. Mai: zu Fuß über die Brücke, rund 2 km, gut 40 Minuten mit Kind','Im Viertel DUMBO: Spielplätze am Wasser im Brooklyn Bridge Park, Blick auf die Skyline, Pizza','Am Vormittag gehen: unter der Woche ist es auf der Brücke ruhiger als am Wochenende'],mv:'U-Bahn je Strecke ca. 25 bis 40 Min., eigene Schätzung',meal:FRUEH},
 {kind:'travel',h:1,tags:['Park', 'Heimflug'],hl:'Ein letzter Vormittag in der Stadt',scene:'city',t:'Letzter Vormittag und Heimflug',w:'New York',land:'USA',at:'lic',on:['lic','jfk'],icon:'✈️',mode:'Fahrt zum Flughafen',view:[40.69,-73.86,0.36],
  route:['lic','jfk'],legs:['rail'],
  li:['Mittwoch, 12. Mai: Koffer an der Rezeption lassen, noch einmal zum Lieblingsort der Woche','Gegen 13:00 '+H.zurueck+' und weiter mit dem AirTrain zum Terminal; der Flug startet um 17:45','Nachtflug ohne Umsteigen, gut acht Stunden: Ihr landet am Donnerstag, 13. Mai, um 07:55 in Berlin','Plant den Donnerstag frei: Nach einer kurzen Nacht im Flugzeug ist niemand ausgeschlafen'],mv:'U-Bahn und AirTrain ca. 1 Std. mit Umstieg, eigene Schätzung',meal:FRUEH},
 {fin:1,t:'Sechs Nächte New York',w:'Die ganze Reise',land:'USA',on:[],icon:'',mode:'Ganze Route',sights:{mid:'skyline'},view:[40.73,-73.916,0.37],
  li:['New York, '+H.ort+': 6 Nächte'],stay:'6 Nächte in einer Unterkunft',mv:'U-Bahn, zu Fuß, Gratisfähre',meal:FRUEH}
],
stays:[[H.kurz,1,6,H.name]],
ratingsAsOf:'02.01.2027',starsSrc:'Booking.com',
// s: Hotelkategorie in Sternen laut Booking.com (starsSrc, Stand ratingsAsOf), sOwn: Angabe des Hauses selbst. b, bn: Bewertung von 10 und Zahl der Bewertungen bei Booking.com;
// die Seiten zeigen sie, solange die Bewertung bei Google (r, n) fehlt (Daryl, 31.12.2026: „für jedes hotel bewertung anzeigen“).
hotels:{
 [H.name]:{s:3,b:H.b,bn:H.bn}
},
lastNight:'Nachtflug nach Berlin',finTonight:'6 Nächte in <b>einer Unterkunft</b>',finOf:'Tage, eine Unterkunft',
included:['6 Übernachtungen '+(H.frueh?'mit':'ohne')+' Frühstück im '+H.kurz+', mit Steuern','Naturkundemuseum (American Museum of Natural History)','Empire State Building, Aussicht im 86. Stock','U-Bahn und Busse für die Woche, auch die Seilbahn nach Roosevelt Island','AirTrain zwischen Flughafen und U-Bahn, hin und zurück','Ohne Kosten im Plan: Fähre nach Staten Island an der Freiheitsstatue vorbei, Central Park, Brooklyn Bridge, High Line, Little Island'],
mapNote:'Die Karte ist vorerst stark vereinfacht: Küsten und Inseln der Stadt sind nur grob getroffen, die Orte selbst liegen richtig.',
endNotIncluded:'Essen und Getränke'+(H.frueh?' außer dem Frühstück im Hotel':', auch das Frühstück')+' (auf euren Wunsch nicht gerechnet), ein Musical am Broadway',
notIncluded:'An- und Abreise, Essen und Getränke'+(H.frueh?' außer dem Frühstück im Hotel':', auch das Frühstück')+' (auf euren Wunsch nicht gerechnet), Trinkgelder, Musical, Versicherung. Es gibt keinen Ansprechpartner vor Ort und keine Absicherung als Pauschalreise.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Essen und Getränke'+(H.frueh?' außer dem Frühstück':', auch das Frühstück'),'Trinkgelder','Musical am Broadway','Versicherung'],
own:{
 asOf:'02.01.2027',party:{adults:2,ages:[6]},buffer:0,dates:'06.05.–12.05.2027',
 sources:{
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  amnh:['American Museum of Natural History, Eintritt','https://www.amnh.org/'],
  esb:['Empire State Building, Eintritt','https://www.esbnyc.com/'],
  airtrain:['Flughafen JFK, AirTrain: Fahrpreise','https://www.jfkairport.com/transportation/airtrain'],
  mta:['MTA, Fahrpreise für U-Bahn und Bus','https://www.mta.info/fares-and-tolls/subway-bus-and-staten-island-railway']
 },
 groups:[
  {label:'Unterkunft, 6 Nächte',art:'hotel',kurz:H.kurz+', 3 Sterne, '+H.zimmer+', '+(H.frueh?'mit':'ohne')+' Frühstück, '+H.lage,src:'booking',items:[
   ['New York, 6 Nächte','06.05. bis 12.05., '+H.name+', 3 Sterne, bei Booking.com '+String(H.b).replace('.',',')+' von 10 aus '+String(H.bn).replace(/(\d)(\d{3})$/,'$1.$2')+' Bewertungen; die Bewertung bei Google ließ sich nicht ablesen. '+H.text+'. '+(H.frueh?'Mit':'Ohne')+' Frühstück, alle Steuern sind im Preis',H.preis]]},
  {label:'Naturkundemuseum',art:'eintritt',jahr:'Naturkundemuseum',kurz:'Dinosaurier und Blauwal, allgemeiner Eintritt',list:true,items:[
   ['American Museum of Natural History','allgemeiner Eintritt für Gäste von außerhalb: 37 US-Dollar je Erwachsenem, 22 für das Kind, zusammen 96 US-Dollar. Sonderschauen und Planetarium kosten extra',MUSEUM,null,'amnh']]},
  {label:'Empire State Building',art:'eintritt',jahr:'Empire State Building, 86. Stock',kurz:'Aussicht im 86. Stock',est:true,items:[
   ['Empire State Building','Aussicht im 86. Stock, für euch drei rund 149 US-Dollar. Der Preis hängt von Tag und Uhrzeit ab, deshalb geschätzt',ESB,null,'esb']]},
  {label:'U-Bahn und AirTrain',art:'bahn',kurz:'alle Fahrten der Woche, auch vom und zum Flughafen',list:true,items:[
   ['U-Bahn und Bus für die Woche','3 US-Dollar je Fahrt, in sieben Tagen höchstens 35 US-Dollar je Karte; mit der eigenen Bankkarte am Drehkreuz bezahlt. Gerechnet ist die Obergrenze für alle drei. Ein Touristenpass, der die U-Bahn einschließt, war nicht zu finden. Kinder fahren nur unter 44 Zoll (112 cm) frei, das Kind ist deshalb voll gerechnet',UBAHN,null,'mta'],
   ['AirTrain vom und zum Flughafen JFK','Gruppenpreis je Fahrt: 8,75 US-Dollar für die erste Person, 4,50 für jede weitere, für euch drei 17,75 US-Dollar; mit der Bankkarte am Drehkreuz bezahlt. Die U-Bahn ab Jamaica steckt in der Obergrenze für die Woche.',AIRTRAIN,null,'airtrain']]}],
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',
 notes:[
  'Preis der Unterkunft: Zimmerliste von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre), abgerufen am 02.01.2027. Er ändert sich täglich.',
  'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026). Eintritte und Fahrpreise gelten heute; für Mai 2027 sind sie nicht zugesagt.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe. Mittag- und Abendessen stehen nicht in der Rechnung: Rechnet in New York im Restaurant mit 100 bis 150 US-Dollar am Tag für drei; das ist eigenes Wissen und keine recherchierte Zahl.']},
boxes:[
 {h:'Warum dieser Termin',items:[
  'Gewählt: Donnerstag, 6. Mai, bis Donnerstag, 13. Mai, für rund '+eur(ENDE)+'. Das sind fünf volle Tage in New York, dazu der Hinflugtag und der Rückflugtag.',
  'Ihr braucht fünf Urlaubstage: Der 6. Mai ist Christi Himmelfahrt. Der 13. Mai zählt dabei mit, ihr landet morgens um 07:55.',
  'Der Flug kostet 1.952 € für euch drei, am 02.01.2027 für genau diese Flüge bei Delta gesehen, im Tarif „Main Classic“ mit Sitzplatzwahl und einem Koffer pro Person.',
  'Eine Nacht mehr, 5. bis 12. Mai, kostet im Hyatt Place rund 236 € zusätzlich und einen sechsten Urlaubstag. Der Flug ist dann mit 1.808 € günstiger, das Hotel aber teurer.',
  'Sechs Nächte vom 5. bis 11. Mai waren bei Expedia im Flug 236 € teurer als 6. bis 12. Mai; bei Delta direkt ist das nicht geprüft.',
  'Andere Abflugtage, ebenfalls direkt und ohne Koffer, bei Expedia, Stand 02.01.2027: 1. Mai 2.745 €, 2. Mai 2.432 €, 3. Mai 2.818 €, 4. Mai 2.041 €, 7. oder 8. Mai 2.279 €.',
  'Gebucht ist nichts.']},
 {h:'Ist Anfang Mai eine gute Zeit?',items:[
  'Ja. Im Mai sind es in New York im Mittel 22 Grad am Tag und 13 in der Nacht. Die Werte sind Mittel über viele Jahre, keine Vorhersage; in der ersten Monatshälfte ist es eher etwas kühler. Eine Jacke für morgens und abends gehört in den Koffer.',
  'Regen fällt im Mai an 12 Tagen, zusammen 101 mm. Für nasse Tage ist das Naturkundemuseum da; Chelsea Market, Grand Central und die Bibliothek liegen ebenfalls im Trockenen.',
  'Feiertage: In der Woche liegt in den USA keiner. Sonntag, der 9. Mai, ist dort Muttertag; zum Mittag sind Restaurants dann oft voll (eigenes Wissen).',
  'Schlangen gibt es am Empire State Building trotzdem. Zeitfenster vorab buchen und früh am Tag gehen.',
  'Die Zeitverschiebung von sechs Stunden hilft am Morgen: Ihr seid früh wach und vor den Schlangen da. Abends ist das Kind früh müde.',
  'Der Dollar: Die Rechnung nimmt 1 € = 1,0597 US-Dollar an. Fällt der Euro um 5 %, kostet die Woche vor Ort rund 200 € mehr.'],
  src:[['Wikipedia, Klima von New York, Station Central Park (dort: NOAA, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_New_York_City']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst die Reisepässe prüfen: Ohne Visum einreisen kann nur, wer einen eigenen elektronischen Reisepass hat, auch das Kind. Ein Kinderreisepass reicht nicht. Der Pass muss bis zum Tag der Ausreise gültig sein.',
  'Flüge: direkt bei Delta, hin am 6. Mai um 09:50, zurück am 12. Mai um 17:45, Tarif „Main Classic“. Am 02.01.2027 kostete er 1.952 €. Sitzplatzwahl und ein Koffer pro Person sind dabei, drei Plätze nebeneinander gleich mitwählen. Ändern kostet eine Gebühr, erstattet wird nichts. „Main Basic“ kostet 1.502 €, mit zwei Koffern zu je 140 € rund 1.782 €, aber ohne Sitzplatzwahl; voll erstattbar sind es 2.627 €.',
  'Gleich danach das Hotel: '+H.name+', '+H.text+'.',
  'ESTA für alle drei auf der amtlichen Seite esta.cbp.dhs.gov beantragen, spätestens 72 Stunden vor dem Abflug, besser einige Wochen vorher. Die Genehmigung gilt zwei Jahre. Andere Seiten verlangen für denselben Antrag ein Vielfaches.',
  'Zwei bis drei Wochen vorher: Karten mit Zeitfenster für das Naturkundemuseum und das Empire State Building, jeweils auf der Seite des Hauses. Die Fähre nach Staten Island braucht kein Ticket.',
  'Vor Ort: U-Bahn und Bus mit der eigenen Bank- oder Kreditkarte am Drehkreuz bezahlen, immer mit derselben Karte, je Person eine. Ab der zwölften Fahrt in sieben Tagen fahrt ihr umsonst.'],
  src:[['Auswärtiges Amt, USA: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/usa-node/usa-reisehinweise-201382']]},
 {h:'Pässe: was sich lohnt',items:[
  'Für zwei bezahlte Ziele lohnt kein Pass. Naturkundemuseum und Empire State Building kosten einzeln rund 232 € für euch drei.',
  'Das C3-Ticket von CityPASS mit drei Zielen käme auf rund 295 €, der CityPASS mit fünf Zielen auf 409 €.',
  'U-Bahn und Bus: keine Wochenkarte kaufen. In sieben Tagen zahlt jeder höchstens 35 US-Dollar, wenn ihr immer mit derselben Karte bezahlt. Einen Touristenpass, der die U-Bahn einschließt, habe ich nicht gefunden.',
  'Fähre nach Staten Island: kostenlos. Die Fähre zur Freiheitsstatue selbst kostet Eintritt und steht nicht im Plan, der Blick vom Schiff reicht euch.'],
  src:[['CityPASS New York','https://www.citypass.com/new-york'],['MTA, Fahrpreise','https://www.mta.info/fares-and-tolls/subway-bus-and-staten-island-railway']]},
 {h:'Touren und Tickets zum Dazubuchen',items:[
  'Nichts davon braucht ihr für den Plan. Abgerufen zwischen dem 28.12.2026 und dem 01.01.2027. Preise bei GetYourGuide standen in US-Dollar da und sind mit 1 € = 1,0597 US-Dollar umgerechnet; sie gelten ab diesem Betrag je Person, wenn nichts anderes dasteht, und nicht für euren Tag zugesagt. Nichts davon steckt im Endpreis.',
  'Freiheitsstatue und Ellis Island mit Aussteigen (offizielle Fähre, Statue City Cruises): GetYourGuide 4,6 von 5 (21.728 Bewertungen), ab rund 31 €.',
  'Nur vorbeifahren, ohne auszusteigen: 50 Minuten ab rund 24 € (GetYourGuide 4,8, 353) oder 90 Minuten mit Circle Line ab rund 32 € (4,6, 4.973); bei Booking.com 33,11 € (4,5, 2.997). Die Gratisfähre im Plan zeigt dasselbe aus etwas mehr Abstand.',
  'Andere Aussicht statt des Empire State Building: Top of the Rock 36,80 € (Booking.com 4,5, 449), Summit One Vanderbilt 51,52 € (4,7, 4.686), Edge 52,55 € (4,6, 1.402).',
  'Bus zum Ein- und Aussteigen (Big Bus, 24 Stunden): Booking.com 58,67 € (4,1, 300). Mit der U-Bahn im Plan nicht nötig.'],
  src:[['GetYourGuide: Familienangebote an der Freiheitsstatue','https://www.getyourguide.com/liberty-island-l158431/family-friendly-activities-tc1094/'],['Booking.com: 90-Minuten-Rundfahrt','https://www.booking.com/attractions/us/prrbhbvtdbf5-new-york-city-90-minute-cruise-lady-liberty-bridges-and-skyline.en-gb.html'],['Booking.com: Top of the Rock','https://www.booking.com/attractions/us/prvhxo5sfzyj-top-of-the-rock-flexible-date-ticket.en-gb.html'],['Booking.com: Summit One Vanderbilt','https://www.booking.com/attractions/us/prcmokyuz7um-summit-one-vanderbilt-tickets.en-gb.html']]},
 {h:'Andere Hotels zur Wahl',items:[
  'Gerechnet ist '+H.name+' für '+eur(H.preis)+'. Alle Preise gelten für eure sechs Nächte vom 6. bis 12. Mai und euch drei, mit Steuern, in der Zimmerliste von Booking.com geprüft am 02.01.2027.',
  ...Object.values(HOTELS).filter(x=>x!==H).sort((a,b)=>a.preis-b.preis).map(x=>x.name+', 3 Sterne, '+String(x.b).replace('.',',')+' von 10 ('+String(x.bn).replace(/(\d)(\d{3})$/,'$1.$2')+' Bewertungen): '+eur(x.preis)+' '+(x.frueh?'mit':'ohne')+' Frühstück. '+x.text+'.'),
  'King-Size-Betten gibt es in vielen Häusern, aber fast immer nur für zwei Personen zugelassen; das Kind zählt mit, auch wenn es bei euch im Bett schläft. Hier stehen deshalb nur Zimmer, die für drei erlaubt sind, ohne Etagenbett und ohne Verbindungstür.',
  'Sicherheit: 2026 meldete die Polizei im Revier von Astoria und dem Norden von Long Island City (dort liegen LIC Manhattan View und Home2) 6 % und in Downtown Brooklyn 15 % weniger schwere Straftaten als 2025, im Revier des Hyatt Place 9 % mehr. In der ganzen Stadt waren es 6 % weniger.'],
  src:[['Booking.com','https://www.booking.com/'],['Polizei New York, Revier 114 (Astoria)','https://www.nyc.gov/assets/nypd/downloads/pdf/crime_statistics/cs-en-us-114pct.pdf'],['Revier 108 (Long Island City)','https://www.nyc.gov/assets/nypd/downloads/pdf/crime_statistics/cs-en-us-108pct.pdf'],['Revier 84 (Downtown Brooklyn)','https://www.nyc.gov/assets/nypd/downloads/pdf/crime_statistics/cs-en-us-084pct.pdf'],['Ganze Stadt','https://www.nyc.gov/assets/nypd/downloads/pdf/crime_statistics/cs-en-us-city.pdf']]},
 {h:'Varianten',items:[
  'Anfang April, 3. bis 9. April: brachte bei der Suche am 31.12.2026 kaum Ersparnis und ist kühler, im Mittel unter 17 Grad am Tag.',
  'Zu Ostern, 20. bis 28. März: Direktflug mit drei Koffern 3.226 €, Endpreis damals rund 7.760 € bei sieben Nächten in Manhattan, und es ist kälter. In der zweiten Osterwoche (27. März bis 4. April) gab es keinen Direktflug; mit einem Umstieg und gut drei Stunden Aufenthalt kosten die Flüge dort 2.160 € ohne Aufgabegepäck.']}
]

};

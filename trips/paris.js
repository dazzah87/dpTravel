// Eigene Reise ohne Veranstalter und ohne Vorlage (kein basis): ein verlängertes Wochenende in Paris Mitte März 2027, hin im Nachtzug ab Berlin, zurück im Direktflug (Daryl, 02.01.2027, Entscheidungskarte: „Flug Sonntag, 21.03., 19:20 Uhr“).
// Aufbau wie trips/japan-entschleunigt-herbst.js (own, boxes), aber ohne basis und ohne compare:false: eigene Spalte im Vergleich wie New York. Neu hier: arrival (Kennzahl zur Anreise statt flight) und own.travel
// (die Anreise steckt in der Rechnung, die Summe ist damit der Endpreis). Kein Eintrag in flights.js, deshalb auch kein Abschnitt aus endBox.
// Daryl, 02.01.2027: „Der Zoo im Jardin des Plantes und Jardin du Luxembourg erstmal raus“; die Zeit bleibt frei.
// Beträge der Rechnung unten (own.groups). Der Kasten „Rückreise im Vergleich“ und die Varianten rechnen daraus, damit sie beim Ändern eines Postens nicht veralten.
const ZUG=410,FLUG=234,KOFFER=66,HOTEL=649,EIFFEL=54,LOUVRE=44,METRO=91;
// VORORT: alles außer An- und Rückreise und Koffer. FLUGHAFEN: Flughafenticket für das Kind, steckt in METRO und entfällt bei der Rückreise mit der Bahn. MONTAG: Mehrkosten, wenn ihr erst am Montag zum Flughafen fahrt (37 € für alle statt nur der Karte für das Kind)
const VORORT=HOTEL+EIFFEL+LOUVRE+METRO,FLUGHAFEN=7,MONTAG=30,NACHT=139;
const tsd=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' €',eur=n=>tsd(Math.round(n)),rund=n=>tsd(Math.round(n/10)*10);
module.exports={
variant:'P',
slug:'paris',url:'https://www.europeansleeper.eu/de/night-train-berlin-paris',stand:'02.01.2027',
title:'Paris Trip',h1:'Paris Trip',sub:'Ein verlängertes Wochenende, 17. bis 21. März 2027: Mittwochabend in Berlin in den Nachtzug, vier Tage und drei Nächte in Paris, Sonntagabend im Direktflug zurück',
facts:['4 Tage in Paris','hin im Nachtzug, zurück im Flugzeug','eigener Entwurf, kein Veranstalter','Berlin bis Paris'],
mapLabel:'Karte von Berlin bis Paris mit der Strecke des Nachtzugs über Hamburg und Brüssel und dem Rückflug',
search:'Animierte Präsentation eines eigenen Entwurfs für ein verlängertes Wochenende in Paris mit Kind, hin im Nachtzug ab Berlin, zurück im Direktflug. Eine Karte zeichnet die Reise Tag für Tag, von der Abfahrt in Berlin über Hamburg und Brüssel bis zu den Zielen in Paris; daneben stehen Ort, Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Zug, Flug, Hotel und Eintritten, der Buchungsweg und wie der Termin zustande kommt.',
proj:{lon0:-3.3,lat0:56.4,kx:44,ky:70},
riverNames:[],
// Die Seine in Paris, von Ost nach West entlang der Brücken (Pont National bis Pont du Garigliano); Koordinaten aus eigenem Wissen, auf rund 100 m genau
riverLines:[[[48.8266,2.3862],[48.8322,2.3794],[48.838,2.3747],[48.845,2.3655],[48.8497,2.359],[48.8508,2.3553],[48.8527,2.3469],[48.8575,2.341],[48.8597,2.333],[48.8603,2.3299],[48.8635,2.3194],[48.8639,2.3136],[48.8636,2.3104],[48.8636,2.3016],[48.8625,2.297],[48.8598,2.2924],[48.8556,2.2876],[48.8502,2.2802],[48.8466,2.2756],[48.8388,2.268]]],
riverLinesNote:'Die Seine in Paris ist nach der Lage der Brücken von Hand eingezeichnet, Straßen zeigt die Karte nicht.',finStops:['berlin','paris'],
labels:[['DEUTSCHLAND',51.3,10.3],['FRANKREICH',47.5,3.2],['Nordsee',54.0,5.2,1]],
arrival:{kurz:[['Hin 17.03. im Nachtzug','19:33 bis 10:09 am Folgetag'],['Zurück 21.03. im Direktflug','19:20 bis 21:05']],h:'Hin im Nachtzug, zurück im Flugzeug, beides im Endpreis',text:'Hin direkt und ohne Umstieg mit European Sleeper: ab Berlin Hbf am Mittwoch, 17. März, 19:33, mit Zwischenhalten in Hamburg und Brüssel, an Paris Nord am Donnerstag um 10:09. Zurück im Direktflug mit easyJet (U2 4633): ab Paris Charles de Gaulle am Sonntag, 21. März, 19:20, an Berlin BER um 21:05. Uhrzeiten laut Buchungsseite und Flugsuche am 02.01.2027; sie können sich noch ändern.'},
highlights:['Im Schlafwagen nach Paris','Notre-Dame nach dem Wiederaufbau','Eiffelturm bis zur 2. Etage','Spaziergang an der Seine','Mona Lisa im Louvre','Standseilbahn nach Montmartre'],
places:{
 berlin:{n:'Berlin',c:[52.525,13.369],side:-1},
 hamburg:{n:'Hamburg',c:[53.456,9.991],side:1,minor:1},
 bruessel:{n:'Brüssel',c:[50.836,4.336],side:1,minor:1},
 paris:{n:'Paris',c:[48.881,2.355],side:1},
 hotel:{n:'Hotel',c:[48.837,2.318],side:-1,minor:1},
 notredame:{n:'Notre-Dame',c:[48.853,2.3499],side:1,minor:1},
 eiffel:{n:'Eiffelturm',c:[48.8584,2.2945],side:-1,minor:1},
 louvre:{n:'Louvre',c:[48.8606,2.3376],side:-1,minor:1},
 montmartre:{n:'Montmartre',c:[48.8867,2.3431],side:-1,minor:1}
},
// Termin 17.–22.03.2027, von Daryl am 02.01.2027 auf der Entscheidungskarte gewählt (statt 19.–24.03. für 1.665 €, das in seinem Zeitraum 18.–24.03. lag); vorher 10.–15.03.
// Rückreise seit 02.01.2027 im Flugzeug am Sonntagabend (Daryl); auf der Karte fliegt ihr von Paris nach Berlin, die Flughäfen stehen nur im Text.
// Gezählt werden nur die vier Tage in Paris (Daryl, 01.01.2027: ein Tag zu viel, nur anders zählen): Der Abfahrtsabend gehört zu Tag 1. Die Hinfahrt steht deshalb nicht in stays.
days:[
 {kind:'travel',h:14.75,hRail:14.75,tags:['Nachtzug','Ankommen','Notre-Dame'],hl:'Abends einsteigen, mittags an der Seine',scene:'train',t:'Im Nachtzug hin, Notre-Dame und ausruhen',w:'Berlin → Paris',land:'Frankreich',at:'berlin',on:['berlin','hamburg','bruessel','paris'],icon:'🚆',mode:'Nachtzug',sights:{paris:'notredame'},night:[[0,.7],[.12,1],[.72,1],[.9,0]],view:[51.4,7.6,20],
  route:['berlin','hamburg','bruessel','paris'],legs:['rail','rail','rail'],
  li:['Mittwochabend, 17. März: Abfahrt am Berliner Hauptbahnhof um 19:33, im Schlafwagen ein Abteil mit drei Betten nur für euch; Abendessen und Frühstück mitbringen, der Speisewagen ist nicht in Betrieb','Donnerstag, 18. März: ohne Umstieg über Hamburg und Brüssel, Ankunft am Gare du Nord um 10:09','Mit der Métro 4 ohne Umsteigen nach Montparnasse, Koffer im Hotel abgeben; das Zimmer ist ab 16 Uhr frei','Mit derselben Métro 4 zurück zur Île de la Cité: Notre-Dame, seit Dezember 2024 wieder offen, Eintritt frei','Nachmittags frei: mit der Métro 4 zurück zum Hotel und ausruhen','Früh essen und schlafen, die Nacht im Zug war kurz','Gelegentlich fährt der Zug ab Berlin-Gesundbrunnen statt ab Hauptbahnhof, das steht kurz vorher in der Buchung'],mv:'Nachtzug ab Mittwoch 19:33, rund 14,5 Std., die meisten davon im Schlaf; Métro rund 30 Min. (eigene Schätzung)',meal:'Abendessen und Frühstück selbst mitgebracht, sonst nach eigener Wahl'},
 {kind:'free',h:0,tags:['Louvre','Park'],hl:'Die Mona Lisa im Louvre',scene:'city',t:'Louvre und Tuileries',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','louvre'],icon:'🖼️',mode:'auf eigene Faust',sights:{louvre:'louvre'},view:[48.862,2.342,0.16],
  li:['Freitag, 19. März: früh in den Louvre, Zeitfenster für 9 Uhr buchen; freitags ist bis 21 Uhr offen, falls der Vormittag anders läuft','Höchstens zwei Stunden: Mona Lisa, ägyptische Abteilung mit den Mumien, die Fundamente der alten Burg','Danach in den Jardin des Tuileries, viel Platz zum Laufen; bei Regen stattdessen länger im Louvre bleiben oder in eine der überdachten Passagen in der Nähe','Nachmittags frei: zurück ins Hotel und ausruhen, oder noch ein Spielplatz'],mv:'Métro, je Strecke 20 bis 30 Min. (eigene Schätzung)',meal:'Frühstück im Hotel, sonst nach eigener Wahl'},
 {kind:'free',h:0,tags:['Eiffelturm','Seine'],hl:'Paris von oben',scene:'city',t:'Eiffelturm und die Seine',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','eiffel'],icon:'🗼',mode:'auf eigene Faust',sights:{eiffel:'eiffelturm'},view:[48.86,2.328,0.17],
  li:['Samstag, 20. März: vormittags mit der Métro 6 ohne Umsteigen zum Eiffelturm, mit dem Aufzug bis zur 2. Etage; Karten mit Zeitfenster vorab, oben ist es windig und kälter als unten','Mittagessen in der Nähe, danach auf den Spielplatz am Champ de Mars','Nachmittags zu Fuß an der Seine entlang bis zum Pont Alexandre III, rund 2 km (eigene Schätzung); bei Regen früher zurück ins Warme','Mit der Métro 13 ab Invalides ohne Umsteigen zurück zum Hotel (eigenes Wissen)','Optional: abends noch einmal zum Trocadéro, der Turm funkelt zu jeder vollen Stunde nach Sonnenuntergang; Mitte März ist das schon um 20 Uhr, für ein Kind gut zu schaffen (eigenes Wissen)'],mv:'Métro je Strecke 15 bis 25 Min. (eigene Schätzung)',meal:'Frühstück im Hotel, sonst nach eigener Wahl'},
 {kind:'travel',h:1.25,hRail:1.25,tags:['Montmartre','Heimflug'],hl:'Mit der Standseilbahn nach Montmartre',scene:'city',t:'Montmartre und Heimflug',w:'Paris → Berlin',land:'Frankreich',at:'paris',on:['paris','berlin'],icon:'✈️',mode:'Direktflug',sights:{berlin:'tor'},night:[[0,.5],[1,1]],view:[51.4,7.6,20],
  fly:['paris','berlin'],
  li:['Sonntag, 21. März: in Ruhe frühstücken, Koffer im Hotel lassen','Mit der Métro 12 ab Montparnasse ohne Umsteigen nach Abbesses (eigenes Wissen), dann mit der Standseilbahn hinauf: Sacré-Cœur, Blick über die Stadt','Mittagessen in Montmartre oder am Hotel, danach die Koffer holen. Wer müde ist, lässt Montmartre weg; gebucht ist dafür nichts','Gegen 15:30 mit der Métro nach Denfert-Rochereau und weiter mit der RER B zum Flughafen Charles de Gaulle, rund 75 Minuten (eigene Schätzung); das Terminal steht auf der Bordkarte','Abflug mit easyJet um 19:20, Landung am BER um 21:05. Montag ist frei für Kita und Arbeit, ohne Urlaubstag'],mv:'Métro nach Montmartre je Strecke rund 30 Min., Métro und RER B zum Flughafen rund 75 Min. (eigene Schätzung); Flug 1 Std. 45 Min.',meal:'Frühstück im Hotel, sonst nach eigener Wahl'},
 {fin:1,t:'Von Berlin nach Paris und zurück',w:'Die ganze Reise',land:'Deutschland und Frankreich',on:[],icon:'',mode:'Ganze Route',sights:{berlin:'tor',paris:'eiffelturm'},view:[51.4,7.6,20],
  li:['Paris: 4 Tage, 3 Nächte im Hotel','Hin im Nachtzug am Abend davor, zurück im Direktflug am vierten Abend'],stay:'4 Nächte: 3 im Hotel, 1 im Zug',mv:'Nachtzug, Flugzeug, Métro und zu Fuß',meal:'Frühstück im Hotel, im Zug selbst mitgebracht, sonst nach eigener Wahl'}
],
stays:[['ibis Montparnasse',1,3,'ibis Paris Gare Montparnasse Catalogne']],
ratingsAsOf:'02.01.2027',starsSrc:'Booking.com',
// s, b, bn: Sterne, Bewertung von 10 und Zahl der Bewertungen bei Booking.com, abgelesen am 02.01.2027; Google war aus der Cloud nicht erreichbar.
// ibis seit 02.01.2027 (Daryl: Paris „sollte auch für unter 1500 machbar sein“); vorher Paris France Hotel im Marais für 843 € (Google 4,7), dessen Dreibettzimmer an dem Tag nicht mehr angeboten wurde.
hotels:{
 'ibis Paris Gare Montparnasse Catalogne':{s:3,b:8.6,bn:5349}
},
lastNight:'Ankunft in Berlin um 21:05',finTonight:'4 Nächte, <b>3 im Hotel und 1 im Zug</b>',finOf:'Tage, 1 Hotel',
included:['Nachtzug Berlin–Paris im Schlafwagen, Abteil mit drei Betten nur für euch','Direktflug Paris–Berlin mit easyJet, kleine Tasche je Person und ein Koffer zusammen','3 Übernachtungen mit Frühstück im ibis Paris Gare Montparnasse Catalogne, 3 Sterne, Dreibettzimmer, mit Übernachtungssteuer','Eiffelturm mit dem Aufzug bis zur 2. Etage','Eintritt in den Louvre (das Kind ist frei)','Métro in Paris und RER zum Flughafen'],
notIncluded:'Essen und Trinken außer dem Frühstück im Hotel (auf euren Wunsch nicht gerechnet; der Zug ist ohne Frühstück), der Weg zum Berliner Hauptbahnhof und vom BER nach Hause, Versicherung. Es gibt keinen Veranstalter und damit keine Absicherung als Pauschalreise: Fällt der Zug aus, erstattet die Bahn die Fahrkarte, nicht das Hotel. Deshalb das Hotel stornierbar buchen, wie gerechnet.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Essen und Trinken außer dem Frühstück im Hotel','Weg zum Berliner Hauptbahnhof und vom BER nach Hause','Versicherung'],
own:{
 asOf:'02.01.2027',party:{adults:2,ages:[6]},buffer:0,dates:'17.03.–21.03.2027',travel:'Nachtzug hin und Direktflug zurück',via:'Hin im Schlafwagen, zurück Direktflug, mit Koffer',
 sources:{
  es:['European Sleeper, Buchung für 2 Erwachsene und 1 Kind (4 bis 11 Jahre)','https://booking.europeansleeper.eu/de'],
  flug:['LetsFG, Flugsuche Paris–Berlin für 2 Erwachsene und 1 Kind','https://letsfg.co/'],
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  eiffel:['tarifs.org, Preise des Eiffelturms ab 11. Januar 2027','https://www.tarifs.org/news/tour-eiffel-les-nouveaux-tarifs-du-11-janvier-2027-billet-par-billet/'],
  louvre:['Musée du Louvre, Öffnungszeiten und Preise','https://www.louvre.fr/fr/visiter/horaires-tarifs'],
  ratp:['RATP, Preise für Fahrkarten 2027','https://www.bonjour-ratp.fr/en/actualites/articles/tarifs-forfaits-navigo-tickets-2027/']
 },
 groups:[
  {label:'Nachtzug hin',art:'anreise',kurz:'Berlin–Paris im Schlafwagen, Abteil mit drei Betten nur für euch',src:'es',items:[
   ['Hin am Mittwoch, 17.03.','Schlafwagen „Comfort Standard – Triple“, drei Betten und damit das ganze Abteil für euch drei, 409,97 € im Tarif „Easy Night“ ohne Erstattung, Gepäck inklusive (Stand 02.01.2027)',ZUG]]},
  {label:'Rückflug',art:'anreise',kurz:'direkt mit easyJet, Sonntag 19:20, mit einer kleinen Tasche je Person',src:'flug',items:[
   ['Zurück am Sonntag, 21.03.','easyJet U2 4633, Paris Charles de Gaulle 19:20 bis Berlin BER 21:05, für euch drei zusammen, je Person nur eine kleine Tasche unter dem Sitz (Stand 02.01.2027)',FLUG]]},
  {label:'Ein Koffer im Rückflug',art:'anreise',kurz:'zum Aufgeben, für euch drei zusammen',est:true,items:[
   ['Koffer zum Aufgeben','Ein Koffer für euch drei. Mit einem Koffer je Person kostet der Flug laut Flugsuche rund 199 € mehr, also rund 66 € je Koffer; den Einzelpreis zeigt easyJet erst in der Buchung',KOFFER,null,'flug']]},
  {label:'Hotel, 3 Nächte',art:'hotel',kurz:'ibis Montparnasse, 3 Sterne, Dreibettzimmer mit Frühstück, kostenlos stornierbar bis 17.03.',src:'booking',items:[
   ['ibis Paris Gare Montparnasse Catalogne','18. bis 21.03., 3 Sterne, 11 Rue du Texel. Dreibettzimmer mit Doppelbett und Schlafsofa, 15 m², für euch drei 649,46 € mit Frühstück, kostenlos stornierbar bis 17.03., mit Steuern. Ohne Frühstück kostet es 561,26 €, das Frühstück für drei Tage also rund 88 €. Booking.com 8,6 von 10 (5.349 Bewertungen). Zur Métro-Linie 13 sind es 3 bis 5 Minuten, nach Montparnasse mit den Linien 4, 6 und 12 rund 500 m; die Linie 4 fährt ohne Umsteigen zum Gare du Nord und zu Notre-Dame, die 6 zum Eiffelturm (eigenes Wissen)',HOTEL]]},
  {label:'Eintritte mit festem Preis',art:'eintritt',kurz:'Eiffelturm bis zur 2. Etage, Louvre',list:true,items:[
   ['Eiffelturm, Aufzug bis zur 2. Etage','24,10 € je Erwachsenem, 6,20 € für Kinder von 4 bis 11 Jahren, zusammen 54,40 €. Bis zur Spitze wären es 84,80 €, über die Treppe zur 2. Etage 34,40 €',EIFFEL,null,'eiffel'],
   ['Louvre','22 € je Erwachsenem mit Wohnsitz in Europa, unter 18 Jahren frei',LOUVRE,null,'louvre']]},
  {label:'Métro',art:'bahn',kurz:'alle Fahrten in Paris, auch vom Zug und zum Flughafen',est:true,items:[
   ['Wochenpass und Einzelfahrten','Für euch beide je ein Wochenpass „Navigo Semaine“ auf dem Handy, 33,40 €, gilt Montag bis Sonntag für alle Fahrten, auch zum Flughafen. Für das Kind 11 Einzelfahrten zu 1,30 € (10 im Plan, eine als Reserve), das ermäßigte Flughafenticket für 7,45 € und eine Karte „Navigo Easy“ für 2 € (Preise 2027 laut RATP, Zahl der Fahrten geschätzt)',METRO,null,'ratp']]}],
 notes:[
  'Zugpreise: Angebote von European Sleeper für genau diese Fahrt und 2 Erwachsene mit einem Kind (4 bis 11 Jahre), abgerufen am 02.01.2027. Sie steigen, je voller der Zug wird. Gerechnet ist „Easy Night“ ohne Erstattung; „Good Night“ mit voller Erstattung bis 30 Tage vorher kostet für euch drei rund 60 € mehr, „Flex Night“ bis 48 Stunden vorher rund 80 € mehr. Für Kinder gelten laut Anbieter die Bedingungen von „Flex Night“.',
  'Flugpreis: Angebot von easyJet für euch drei, über die Flugsuche am 02.01.2027 zweimal abgerufen. Er ändert sich täglich.',
  'Der Termin entscheidet über den Preis des Zugs: Im Liegewagen mit eigenem Abteil kosten Hin- und Rückfahrt im Nachtzug über Himmelfahrt (5. bis 10. Mai) 1.689,96 € statt 529,98 € an euren Tagen, über Pfingsten (14. bis 19. Mai) 1.219,96 €, Anfang Juli 839,98 €.',
  'Hotelpreis: Angebot von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer, abgerufen am 02.01.2027, mit der Zimmerliste geprüft. Er ändert sich täglich.',
  'Eintritte mit festem Preis stammen aus den Preislisten für 2027 oder dem Stand von heute und sind nicht für euren Tag zugesagt.',
  'Warum der Wochenpass und kein Touristenpass? „Paris Visite“ kostet für drei Tage und euch drei 164 €, für fünf Tage 200,50 €. Tageskarten für vier Tage kosten 12,60 € je Person und Tag, auch für Kinder, zusammen 151,20 €, und gelten nicht zum Flughafen; mit drei Flughafentickets wären es rund 188 €. Einzelfahrten für alle mit drei Flughafentickets kämen auf rund 115 €. Den Wochenpass müsst ihr bis Donnerstag kaufen. Ob eure Handys ihn laden können, zeigt die App von Île-de-France Mobilités; auf der Karte „Navigo Découverte“ kommen 10 € und zwei Passfotos dazu. Für Kinder gibt es keinen ermäßigten Wochenpass.',
  'Die 1.500 € sind ein Rahmen zur Orientierung, keine Grenze. Wo der Betrag herkommt: Das Frühstück kostet 88 €, der Koffer im Flugzeug 66 €, und der Schlafwagen 130 € mehr als das eigene Abteil im Liegewagen.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe.']},
boxes:[
 {h:'Warum dieser Termin?',items:[
  'Der Nachtzug bestimmt den Termin. Den Nightjet der ÖBB gibt es seit Dezember 2025 nicht mehr; seit März 2026 fährt European Sleeper, aber nur dreimal je Woche: ab Berlin montags, mittwochs und freitags, ab Paris dienstags, donnerstags und sonntags. Ein Wochenende von Freitag bis Sonntag ließe nur eine Nacht in Paris.',
  'Gesucht war eine Reise mit drei Hotelnächten um den 18. bis 24. März. Gewählt habt ihr am 02.01.2027 Mittwochabend, 17. März, hin im Nachtzug und Sonntagabend, 21. März, zurück im Flugzeug: vier Tage Paris von Donnerstag bis Sonntag, zwei Urlaubstage (Donnerstag und Freitag). Der Nachtzug am 19. März hat auf der Hinfahrt keinen Schlafwagen mehr frei, und der Liegewagen kostet dort 489,99 € statt 279,99 €. Die Berliner Osterferien beginnen erst am 22. März.',
  'Eure Sperren sind berücksichtigt: die erste Märzwoche, der 23. und 24. April und die Zeit von Mitte Mai bis Anfang Juni. Paris liegt damit als erste der drei Reisen vor New York (ab 6. Mai) und Japan im Oktober, wie gewünscht.',
  'Verglichen habe ich am 31.12.2026 den Nachtzug in beide Richtungen (Mittwoch bis Montag, eigenes Abteil im Liegewagen) von Februar bis zum 20. April. Das damals gerechnete Hotel kostete an allen geprüften Terminen gleich viel; den Unterschied macht der Zug. 17. bis 22. März: 529,98 €, nur 30 € mehr als in der Woche davor. 14. bis 19. April: 949,98 €, weil die Rückfahrt am Sonntag dann 599,99 € kostet. Im Februar ist der Zug nicht günstiger (Hinfahrt am 17. Februar im geteilten Abteil ab 229,97 €, im März ab 199,97 €), es ist aber vier Grad kälter.',
  'Mitte März bleibt damit das beste Verhältnis: ein günstiger Zug und schon Vorfrühling. Mitte April wäre es vier Grad wärmer, der Liegewagen kostet dann 420 € mehr.',
  'Und wenn Paris erst nach New York käme? Anfang Juli (30. Juni bis 5. Juli) kostet das eigene Abteil im Liegewagen 839,98 € statt 529,98 €, also 310 € mehr; den Schlafwagen habe ich dafür nicht abgefragt. Dafür ist es im Juli 26 statt 13 Grad warm.',
  'Der Wochentag zählt außerhalb des März mehr als die Jahreszeit: Im April kostet das eigene Abteil im Liegewagen mittwochs hin und dienstags zurück je 349,99 €, freitags hin und sonntags zurück je 599,99 €.',
  'Wetter: In Paris sind es im März im Mittel 13 Grad am Tag und 6 in der Nacht, bei 45 mm Regen an rund 10 Tagen und 135 Sonnenstunden im Monat (Station Parc Montsouris, Mittel 1991 bis 2020). Das sind Mittelwerte, keine Vorhersage. Ihr braucht warme Jacken und für jeden Tag einen Plan für drinnen: den Louvre oder eine der überdachten Passagen. Hell ist es von etwa 7 bis 19 Uhr (eigenes Wissen).',
  'Euer Wochenende liegt eine Woche vor Ostern (28. März). Eiffelturm und Louvre sind meist leerer als im Sommer (eigenes Wissen); ein Zeitfenster würde ich trotzdem vorab buchen. Die französischen Schulferien habe ich für diesen Termin nicht geprüft.',
  'Ob eure Familie Paris schon kennt, weiß ich nicht. Der Plan nimmt an, dass für das Kind alles neu ist, und setzt auf wenige große Ziele mit viel freier Zeit dazwischen.'],
  src:[['European Sleeper, Nachtzug Berlin–Paris','https://www.europeansleeper.eu/de/night-train-berlin-paris'],['Wikipedia, Klimatabelle Paris (Parc Montsouris, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Paris']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst den Zug, auf der Buchungsseite unter „Comfort“, dann „Comfort Standard“ und „Triple“, nur die Hinfahrt: Der Preis ist vom 02.01.2027 und steigt, je voller der Zug wird. Einzeln gebucht kostet sie genauso viel wie zusammen mit der Rückfahrt.',
  'Vor dem Bezahlen den Tarif ansehen: Gerechnet ist „Easy Night“ ohne Erstattung. „Good Night“ kostet für euch drei zusammen rund 60 € mehr, dafür bekommt ihr das Geld bis 30 Tage vorher zurück. „Flex Night“ kostet rund 80 € mehr und gilt bis 48 Stunden vorher.',
  'Am selben Tag den Rückflug bei easyJet: Sonntag, 21. März, 19:20 ab Charles de Gaulle nach Berlin (U2 4633), einen Koffer gleich mitbuchen. Schaut vor dem Bezahlen, was der Koffer wirklich kostet.',
  'Gleich danach das Hotel: Dreibettzimmer mit Doppelbett und Schlafsofa, mit kostenloser Stornierung bis 17. März. Die Rezeption ist rund um die Uhr besetzt und nimmt die Koffer schon am Vormittag.',
  'Ab etwa 19. Januar: Eiffelturm mit Zeitfenster für Samstag, 20. März, auf der Seite des Turms. Der Verkauf öffnet rund 60 Tage vorher; einzelne Angaben nennen bis zu 90 Tage, schaut also schon vorher nach. Louvre mit Zeitfenster, auch für das Kind eine kostenlose Karte.',
  'In der Woche davor: in der Buchung nachsehen, ob der Zug zur selben Zeit und ab Hauptbahnhof fährt. Der Anbieter verlegt die Abfahrt bei Bauarbeiten manchmal um eine Stunde oder nach Gesundbrunnen.',
  'Vor Ort: für euch beide den Wochenpass „Navigo Semaine“ spätestens am Donnerstag aufs Handy laden, für das Kind am Gare du Nord eine Karte „Navigo Easy“ mit ermäßigten Fahrten kaufen.']},
 {h:'Der Nachtzug im Einzelnen',items:[
  'Gewählt ist der Schlafwagen „Comfort Standard – Triple“: ein Abteil mit drei Betten mit Matratze, Kissen und Bettdecke. Zu dritt habt ihr es für euch. Die Betten sind laut Anbieter etwas kompakter als in der Stufe Plus.',
  'Eine Stufe höher, „Comfort Plus – Triple“: mehr Platz, eigenes Waschbecken, Frühstück und ein Getränk zur Begrüßung. Für die Hinfahrt rund 440 € statt 410 €.',
  'Günstiger ist der Liegewagen „Classic Privat“: ein Abteil mit fünf Liegen nur für euch, für die Hinfahrt rund 280 €. Im geteilten Liegewagenabteil sind es rund 200 €, dann können zwei Fremde mit im Abteil liegen.',
  'Kein Speisewagen: Abendessen und Getränke bringt ihr mit, Frühstück gäbe es für 14,50 € je Person am Platz; es ist auf euren Wunsch nicht eingerechnet, nehmt für den Morgen etwas mit.',
  'Gepäck ist ohne Gewichtsgrenze im Preis.',
  'Die Zeiten können sich noch ändern, das schreibt der Anbieter bei der Buchung dazu.'],
  src:[['European Sleeper, Buchung','https://booking.europeansleeper.eu/de'],['The Man in Seat 61, European Sleeper Paris–Berlin','https://www.seat61.com/trains-and-routes/european-sleeper-paris-berlin.htm']]},
 {h:'Rückreise im Vergleich',items:[
  'Endpreis der ganzen Reise für euch drei, je nach Rückreise, abgerufen am 02.01.2027. Gewählt habt ihr den Flug am Sonntag um 19:20.',
  'Flug am Sonntag, 21. März, 19:20 ab Charles de Gaulle mit easyJet, 234 €: '+eur(ZUG+VORORT+FLUG+KOFFER)+' mit einem Koffer, '+eur(ZUG+VORORT+FLUG)+' nur mit kleinen Taschen. Ankunft am BER um 21:05, kein Urlaubstag am Montag.',
  'Flug am Sonntag, 21. März, 21:15 ab Charles de Gaulle mit easyJet, 201 €: '+eur(ZUG+VORORT+201+KOFFER)+' mit einem Koffer, '+eur(ZUG+VORORT+201)+' ohne. Ankunft erst um 22:55.',
  'Nachtzug am Sonntag, 21. März, 18:06, Schlafwagen, 320 €: '+eur(ZUG+VORORT-FLUGHAFEN+320)+', Gepäck inklusive. Ankunft am Montag um 10:00, der Montag kostet einen Urlaubstag. Mit zwei oder mehr Koffern ist er günstiger als der Flug.',
  'Flug am Montag, 22. März, 8:45 ab Charles de Gaulle mit easyJet, 183 €, dazu eine vierte Hotelnacht für 139 €: rund '+rund(ZUG+VORORT+183+NACHT+MONTAG)+', mit Koffer rund '+rund(ZUG+VORORT+183+NACHT+MONTAG+KOFFER)+', das vierte Frühstück nicht gerechnet. Der Abendflug um 18:20 ab Orly mit Transavia, 264 €, schenkt euch einen ganzen Tag mehr: rund '+rund(ZUG+VORORT+264+NACHT+MONTAG)+', mit Koffer rund '+rund(ZUG+VORORT+264+NACHT+MONTAG+KOFFER)+'.',
  'ICE am Montag, 22. März, 11:07 ab Gare de l’Est, direkt, an Berlin 18:54: Einen Preis für euren Tag habe ich nicht bekommen. Bei einem unbestätigten Startpreis von 99,99 € je Erwachsenem wären es mit der Hotelnacht mindestens rund '+rund(ZUG+VORORT-FLUGHAFEN+200+NACHT)+', dazu kommt die Fahrkarte für das Kind.',
  'So gerechnet: ein Koffer rund 66 € (aus der Flugsuche abgeleitet, nicht einzeln geprüft). Am Sonntag schließt der Wochenpass den Flughafen ein; am Montag ist er abgelaufen, dann kostet die Fahrt zum Flughafen 37 €. Der Weg vom BER nach Hause ist nicht gerechnet.'],
  src:[['LetsFG, Flugsuche Paris–Berlin','https://letsfg.co/'],['RATP, Flughafenticket 14,90 €, ermäßigt 7,45 €','https://www.bonjour-ratp.fr/en/actualites/articles/tarifs-forfaits-navigo-tickets-2027/'],['Pixidia, Direktzug Berlin–Paris ab 13.12.2026','https://pixidia.com/de/direktzug-berlin-paris-13-dezember-2026/']]},
 {h:'Touren und Tickets zum Dazubuchen',items:[
  'Gebraucht wird keine Tour: Eiffelturm und Louvre sind einzeln gerechnet. Wer etwas dazubuchen will, findet hier das, was zu einem sechsjährigen Kind passt. Abgerufen zwischen dem 28.12.2026 und dem 01.01.2027. Preise bei GetYourGuide standen in US-Dollar da und sind mit 1 € = 1,0597 US-Dollar umgerechnet; sie gelten ab diesem Betrag je Person, wenn nichts anderes dasteht, und nicht für euren Tag zugesagt. Nichts davon steckt im Endpreis.',
  'Schatzsuche im Louvre für Familien, privat mit Führerin, 2 Stunden, Hefte für 3 bis 6 und 7 bis 12 Jahre, Eintritt inklusive: bei GetYourGuide 4,8 von 5 (114 Bewertungen), rund 640 € für bis zu vier Personen. Teuer, aber die einzige Führung hier, die für das Alter gemacht ist.',
  'Private Familienführung im Louvre mit reserviertem Eintritt, 2 Stunden: GetYourGuide 4,6 (591), ab rund 100 € je Person.',
  'Seine-Rundfahrt, 1 Stunde: Bateaux Parisiens ab dem Eiffelturm bei Booking.com 18 € (4,3 von 5, 6.116 Bewertungen), Vedettes du Pont Neuf 17 € (4,4, 1.416); bei GetYourGuide ab dem Eiffelturm mit Crêpe ab rund 20 € (4,4, 13.147).',
  'Bus zum Ein- und Aussteigen (Big Bus, 24 Stunden): Booking.com 47 € (4,4, 2.456), GetYourGuide ab rund 38 €. Spart Wege, wenn die Beine müde sind.',
  'Disneyland Paris, Tageskarte: bei Booking.com ab 66,98 € (4,5, 7.758). Das wäre ein ganzer Tag von vieren und ist im Plan nicht vorgesehen.',
  'Louvre-Tickets über Vermittler kosten mehr als am Museum (Booking.com 45 bis 59,90 € statt 22 €). Das Ticket direkt beim Louvre kaufen.'],
  src:[['GetYourGuide: Schatzsuche im Louvre','https://www.getyourguide.com/louvre-museum-l3224/paris-louvre-treasure-hunt-for-families-and-kids-t300862/'],['GetYourGuide: Familienangebote am Louvre','https://www.getyourguide.com/louvre-museum-l3224/family-friendly-activities-tc1094/'],['Booking.com: Bateaux Parisiens','https://www.booking.com/attractions/fr/pre4ksvwxdrd-seine-river-sightseeing-cruise.en-gb.html'],['Booking.com: Vedettes du Pont Neuf','https://www.booking.com/attractions/fr/prgj41ujddrs-river-seine-cruise-on-vedettes-du-pont-neuf-boat.en-gb.html'],['Booking.com: Big Bus Paris','https://www.booking.com/attractions/fr/prod9c8gseg7-paris-discover.en-gb.html'],['Booking.com: Disneyland Paris','https://www.booking.com/attractions/fr/prjyfitkuhfz-one-day-admission-to-disneylandr-paris.en-gb.html']]},
 {h:'Andere Hotels zur Wahl',items:[
  'Gerechnet ist das ibis Paris Gare Montparnasse Catalogne (3 Sterne, Booking.com 8,6 aus 5.349 Bewertungen) für 649 € mit Frühstück, stornierbar. Alle Preise gelten für den 18. bis 21. März und euch drei, mit Steuern, abgerufen am 02.01.2027 bei Booking.com.',
  'Mit Frühstück verglichen: ibis Styles Paris Batignolles, 3 Sterne (8,3), 25 m², 603 € ohne Erstattung oder 709 € stornierbar. Holiday Inn Express Canal de la Villette, 3 Sterne (8,1 aus 3.994), 688 € ohne Erstattung oder 745 € stornierbar. Stornierbar ist das ibis das günstigste der drei und am besten bewertet.',
  'Ohne Frühstück, günstigster Preis der Suche, Zimmer nicht einzeln geprüft: Novotel Paris 17 (8,1 aus 1.904) 486 €, Le Bellevue im 20. Arrondissement (8,2 aus 2.246) 523 €, Novotel Paris 20 Belleville (8,0 aus 1.886) 561 €, Novotel Paris Centre Bercy (8,6 aus 3.571) 691 €, alle 4 Sterne.',
  'Beste Lage und höchste Bewertung: Hotel Malte Astotel zwischen Louvre und Palais Royal, 4 Sterne (9,2 aus 944), 1.576 € ohne Frühstück.'],
  src:[['Booking.com','https://www.booking.com/'],['Booking.com: Hotel Malte Astotel','https://www.booking.com/hotel/fr/malteopera.html']]},
 {h:'Varianten',items:[
  'Ganz im Zeitraum, 19. bis 24. März: Freitagabend hin, Dienstagabend zurück, beides im Nachtzug, ebenfalls vier Tage und drei Hotelnächte. Auf der Hinfahrt gibt es keinen Schlafwagen mehr; im eigenen Liegewagenabteil kostet der Zug 739,98 € und die ganze Reise rund '+rund(VORORT-FLUGHAFEN+740)+'. Ankunft in Paris erst um 11:45, und dienstags ist der Louvre zu.',
  'Mitte April, 14. bis 19. April: im Mittel 17 Grad, Nachtzug hin und zurück im eigenen Liegewagenabteil 949,98 €, bei gleichem Hotelpreis zusammen rund '+rund(VORORT-FLUGHAFEN+950)+'.',
  'Disneyland Paris statt Louvre und Montmartre: mit der RER A rund 40 Minuten ab Châtelet. Ein voller Tag und teuer; Preise habe ich nicht gesucht.',
  'Versailles als halber Tag: Schloss und vor allem der Park mit Booten und Rädern, mit der RER C rund 40 Minuten. Montags ist das Schloss zu (eigenes Wissen), das trifft euch nicht.',
  'Ein Apartment mit Küche statt Hotel: Das Aparthotel Adagio Montmartre ist bei Google mit 4,4 von 5 bewertet (1.199 Bewertungen) und liegt weiter vom Zentrum; den Preis für März habe ich nicht abgerufen (im Juli 911 €).']}
]
};

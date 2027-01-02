// Eigene Reise ohne Veranstalter und ohne Vorlage (kein basis): ein verlängertes Wochenende in Paris Mitte März 2027, hin und zurück im Nachtzug ab Berlin.
// Aufbau wie trips/japan-entschleunigt-herbst.js (own, boxes), aber ohne basis und ohne compare:false: eigene Spalte im Vergleich wie New York. Neu hier: arrival (Kennzahl zur Anreise statt flight) und own.travel
// (die Anreise steckt in der Rechnung, die Summe ist damit der Endpreis). Kein Eintrag in flights.js, deshalb auch kein Abschnitt aus endBox.
// Im Vergleich erscheint die Reise nicht: Sie steht nicht zur Wahl gegen die Fernreisen, sondern kommt 2027 dazu (Daryl, 31.12.2026: „eigene reise. ziel drei reisen 2027“).
module.exports={
variant:'E',
slug:'paris',url:'https://www.europeansleeper.eu/de/night-train-berlin-paris',stand:'02.01.2027',
title:'Paris im Nachtzug Reiseverlauf',h1:'Paris im Nachtzug',sub:'Ein verlängertes Wochenende, 10. bis 15. März 2027: Mittwochabend in Berlin einsteigen, vier Tage und drei Nächte in Paris, Montagfrüh zurück',
facts:['4 Tage in Paris','2 Nächte im Zug, selbst gebucht','eigener Entwurf, kein Veranstalter','Berlin bis Paris'],
mapLabel:'Karte von Berlin bis Paris mit der Strecke des Nachtzugs über Hamburg und Brüssel',
search:'Animierte Präsentation eines eigenen Entwurfs für ein verlängertes Wochenende in Paris mit Kind, hin und zurück im Nachtzug ab Berlin. Eine Karte zeichnet die Reise Tag für Tag, von der Abfahrt in Berlin über Hamburg und Brüssel bis zu den Zielen in Paris; daneben stehen Ort, Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Zug, Hotel und Eintritten, der Buchungsweg und wie der Termin zustande kommt.',
proj:{lon0:-3.3,lat0:56.4,kx:44,ky:70},
riverNames:[],
// Die Seine in Paris, von Ost nach West entlang der Brücken (Pont National bis Pont du Garigliano); Koordinaten aus eigenem Wissen, auf rund 100 m genau
riverLines:[[[48.8266,2.3862],[48.8322,2.3794],[48.838,2.3747],[48.845,2.3655],[48.8497,2.359],[48.8508,2.3553],[48.8527,2.3469],[48.8575,2.341],[48.8597,2.333],[48.8603,2.3299],[48.8635,2.3194],[48.8639,2.3136],[48.8636,2.3104],[48.8636,2.3016],[48.8625,2.297],[48.8598,2.2924],[48.8556,2.2876],[48.8502,2.2802],[48.8466,2.2756],[48.8388,2.268]]],
riverLinesNote:'Die Seine in Paris ist nach der Lage der Brücken von Hand eingezeichnet, Straßen zeigt die Karte nicht.',finStops:['berlin','paris'],
labels:[['DEUTSCHLAND',51.3,10.3],['FRANKREICH',48.3,4.6],['BELGIEN',50.55,4.9,1],['Nordsee',54.0,5.2,1]],
arrival:{h:'Anreise im Nachtzug, im Endpreis enthalten',text:'Direkt und ohne Umstieg, mit Zwischenhalten in Hamburg und Brüssel. European Sleeper ab Berlin Hbf mittwochs 19:33, an Paris Nord donnerstags 10:09; zurück ab Paris Nord sonntags 18:03, an Berlin Hbf montags 10:00. Der Zug fährt nur an drei Tagen je Woche und Richtung.'},
highlights:['Eine Nacht im eigenen Abteil','Notre-Dame nach dem Wiederaufbau','Segelboote im Jardin du Luxembourg','Eiffelturm bis zur Spitze','Mit dem Boot über die Seine','Mona Lisa im Louvre','Standseilbahn nach Montmartre','Der Zoo im Jardin des Plantes'],
places:{
 berlin:{n:'Berlin',c:[52.525,13.369],side:-1},
 hamburg:{n:'Hamburg',c:[53.456,9.991],side:1,minor:1},
 bruessel:{n:'Brüssel',c:[50.836,4.336],side:1,minor:1},
 paris:{n:'Paris',c:[48.881,2.355],side:1},
 hotel:{n:'Hotel',c:[48.837,2.318],side:-1,minor:1},
 notredame:{n:'Notre-Dame',c:[48.853,2.3499],side:1,minor:1},
 luxembourg:{n:'Jardin du Luxembourg',c:[48.8462,2.3371],side:-1,minor:1},
 eiffel:{n:'Eiffelturm',c:[48.8584,2.2945],side:-1,minor:1},
 louvre:{n:'Louvre',c:[48.8606,2.3376],side:-1,minor:1},
 montmartre:{n:'Montmartre',c:[48.8867,2.3431],side:-1,minor:1},
 plantes:{n:'Jardin des Plantes',c:[48.844,2.3596],side:1,minor:1}
},
// Gezählt werden nur die vier Tage in Paris (Daryl, 01.01.2027: ein Tag zu viel, nur anders zählen): Der Abfahrtsabend gehört zu Tag 1, der Ankunftsmorgen in Berlin zu Tag 4. Die Hinfahrt steht deshalb nicht in stays.
days:[
 {kind:'travel',h:14.75,hRail:14.75,tags:['Nachtzug','Ankommen','Notre-Dame'],hl:'Abends einsteigen, mittags an der Seine',scene:'train',t:'Im Nachtzug hin, Notre-Dame und Jardin du Luxembourg',w:'Berlin → Paris',land:'Frankreich',at:'berlin',on:['berlin','hamburg','bruessel','paris'],icon:'🚆',mode:'Nachtzug',view:[51.4,7.6,20],
  route:['berlin','hamburg','bruessel','paris'],legs:['rail','rail','rail'],
  li:['Mittwochabend, 10. März: Abfahrt am Berliner Hauptbahnhof um 19:33, ein Abteil nur für euch mit fünf Liegen; Abendessen und Frühstück mitbringen, der Speisewagen ist nicht in Betrieb','Donnerstag, 11. März: ohne Umstieg über Hamburg und Brüssel, Ankunft am Gare du Nord um 10:09','Mit der Métro 4 ohne Umsteigen nach Montparnasse, Koffer im Hotel abgeben; das Zimmer ist ab 16 Uhr frei','Mit derselben Métro 4 zurück zur Île de la Cité: Notre-Dame, seit Dezember 2024 wieder offen, Eintritt frei','Nachmittags im Jardin du Luxembourg: großer Spielplatz, Karussell, bei gutem Wetter Segelboote auf dem Bassin (ob der Verleih im März schon offen hat, habe ich nicht geprüft)','Früh essen und schlafen, die Nacht im Zug war kurz','Gelegentlich fährt der Zug ab Berlin-Gesundbrunnen statt ab Hauptbahnhof, das steht kurz vorher in der Buchung'],mv:'Nachtzug ab Mittwoch 19:33, rund 14,5 Std., die meisten davon im Schlaf; Métro rund 30 Min. (eigene Schätzung)',meal:'Abendessen und Frühstück selbst mitgebracht, sonst nach eigener Wahl'},
 {kind:'free',h:0,tags:['Louvre','Montmartre'],hl:'Mona Lisa und die Standseilbahn',scene:'city',t:'Louvre, Tuileries und Montmartre',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','louvre','montmartre'],icon:'🖼️',mode:'auf eigene Faust',view:[48.862,2.342,0.16],
  li:['Freitag, 12. März: früh in den Louvre, Zeitfenster für 9 Uhr buchen; freitags ist bis 21 Uhr offen, falls der Vormittag anders läuft','Höchstens zwei Stunden: Mona Lisa, ägyptische Abteilung mit den Mumien, die Fundamente der alten Burg','Danach in den Jardin des Tuileries: Trampoline und Karussell; bei Regen stattdessen länger im Louvre bleiben oder in eine der überdachten Passagen in der Nähe','Nachmittags mit Métro und Standseilbahn nach Montmartre: Sacré-Cœur, Blick über die Stadt, Karussell am Fuß des Hügels'],mv:'Métro, je Strecke 20 bis 30 Min. (eigene Schätzung)',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Eiffelturm','Boot'],hl:'Paris von ganz oben',scene:'city',t:'Eiffelturm und die Seine',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','eiffel','louvre'],icon:'🗼',mode:'auf eigene Faust',view:[48.86,2.328,0.17],
  li:['Samstag, 13. März: vormittags mit der Métro 6 ohne Umsteigen zum Eiffelturm, mit dem Aufzug bis zur Spitze; Karten mit Zeitfenster vorab, oben ist es windig und kälter als unten','Mittagessen in der Nähe, danach auf den Spielplatz am Champ de Mars','Mit dem Batobus über die Seine: ein Schiff im Linienverkehr mit neun Anlegern, verglast und beheizt (eigenes Wissen), die Karte gilt 24 Stunden; im Winterfahrplan fährt es seltener','Aussteigen an Notre-Dame, von dort mit der Métro 4 ohne Umsteigen zurück nach Montparnasse','Optional: abends noch einmal zum Trocadéro, der Turm funkelt zu jeder vollen Stunde nach Sonnenuntergang; Mitte März ist das schon um 20 Uhr, für ein Kind gut zu schaffen (eigenes Wissen)'],mv:'Métro je Strecke 15 bis 25 Min. (eigene Schätzung), dazu das Boot',meal:'nach eigener Wahl'},
 {kind:'travel',h:16,hRail:16,tags:['Zoo','Nachtzug'],hl:'Ein Vormittag im Zoo, abends in den Zug',scene:'train',t:'Jardin des Plantes, abends in den Nachtzug',w:'Paris → Berlin',land:'Frankreich',at:'paris',on:['paris','bruessel','hamburg','berlin'],icon:'🚆',mode:'Nachtzug',view:[51.4,7.6,20],
  route:['paris','bruessel','hamburg','berlin'],legs:['rail','rail','rail'],
  li:['Sonntag, 14. März: Koffer im Hotel lassen','Vormittags in den Jardin des Plantes: die Ménagerie, ein kleiner Zoo mit roten Pandas und Schneeleoparden, oder bei Regen und Kälte die Galerie der Evolution und die Gewächshäuser nebenan','Mittagessen beim Jardin des Plantes, Proviant für Abend und Morgen im Zug einkaufen; sonntags haben viele Läden nur vormittags offen (eigenes Wissen)','Koffer holen, mit der Métro 4 ohne Umsteigen zum Gare du Nord, Abfahrt um 18:03','Wieder ein Abteil nur für euch, kein Umstieg bis Berlin: Brüssel und Hamburg sind nur Zwischenhalte','Montag, 15. März: Ankunft am Berliner Hauptbahnhof um 10:00, der Rest des Tages bleibt zum Ausschlafen und Auspacken'],mv:'Métro rund 30 Min. (eigene Schätzung); Nachtzug ab 18:03, rund 16 Std. bis Montag 10:00, die meisten davon im Schlaf',meal:'nach eigener Wahl, Abendessen und Frühstück im Zug selbst mitgebracht'},
 {fin:1,t:'Von Berlin nach Paris und zurück',w:'Die ganze Reise',land:'Deutschland und Frankreich',on:[],icon:'',mode:'Ganze Route',view:[51.4,7.6,20],
  li:['Paris: 4 Tage, 3 Nächte im Hotel','Nachtzug: 2 Nächte, hin am Abend davor, zurück bis zum Morgen danach'],stay:'5 Nächte: 3 im Hotel, 2 im Zug',mv:'Nachtzug, Métro und zu Fuß',meal:'nach eigener Wahl, im Zug selbst mitgebracht'}
],
stays:[['ibis Montparnasse',1,3,'ibis Paris Gare Montparnasse Catalogne'],['Nachtzug',4,4,'Nachtzug European Sleeper, eigenes Abteil']],
ratingsAsOf:'02.01.2027',starsSrc:'Booking.com',
// s, b, bn: Sterne, Bewertung von 10 und Zahl der Bewertungen bei Booking.com, abgelesen am 02.01.2027; Google war aus der Cloud nicht erreichbar.
// ibis seit 02.01.2027 (Daryl: Paris „sollte auch für unter 1500 machbar sein“); vorher Paris France Hotel im Marais für 843 € (Google 4,7), dessen Dreibettzimmer an dem Tag nicht mehr angeboten wurde.
hotels:{
 'ibis Paris Gare Montparnasse Catalogne':{s:3,b:8.6,bn:5349}
},
lastNight:'Ankunft in Berlin',finTonight:'5 Nächte, <b>3 im Hotel und 2 im Zug</b>',finOf:'Tage, 1 Hotel',
included:['Nachtzug Berlin–Paris und zurück im eigenen Abteil mit fünf Liegen','3 Übernachtungen im ibis Paris Gare Montparnasse Catalogne, 3 Sterne, Dreibettzimmer, mit Übernachtungssteuer','Eiffelturm mit dem Aufzug bis zur Spitze','Eintritt in den Louvre (das Kind ist frei)','Batobus auf der Seine für 24 Stunden','Métro in Paris','Zoo im Jardin des Plantes, Karussells und Boote'],
notIncluded:'Alles Essen und Trinken, auch das Frühstück (auf euren Wunsch nicht gerechnet; Hotel und Zug sind ohne Frühstück), der Weg zum Berliner Hauptbahnhof, Versicherung. Es gibt keinen Veranstalter und damit keine Absicherung als Pauschalreise: Fällt der Zug aus, erstattet die Bahn die Fahrkarte, nicht das Hotel. Deshalb das Hotel stornierbar buchen, wie gerechnet.',
// kommtDazu: kurze Liste für die Kurzfassung oben, bezogen auf den Endpreis dort (mit Anreise); der Wortlaut steht in notIncluded
kommtDazu:['Essen und Trinken, auch das Frühstück','Weg zum Berliner Hauptbahnhof','Versicherung'],
own:{
 asOf:'02.01.2027',party:{adults:2,ages:[6]},buffer:0,dates:'10.03.–15.03.2027',travel:'Nachtzug hin und zurück',
 sources:{
  es:['European Sleeper, Buchung für 2 Erwachsene und 1 Kind (4 bis 11 Jahre)','https://booking.europeansleeper.eu/de'],
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  eiffel:['tarifs.org, Preise des Eiffelturms ab 11. Januar 2027','https://www.tarifs.org/news/tour-eiffel-les-nouveaux-tarifs-du-11-janvier-2027-billet-par-billet/'],
  louvre:['Musée du Louvre, Öffnungszeiten und Preise','https://www.louvre.fr/fr/visiter/horaires-tarifs'],
  batobus:['Batobus, Karte für 24 Stunden','https://www.batobus.com/en/24-hour-pass'],
  ratp:['RATP, Preise für Fahrkarten 2027','https://www.bonjour-ratp.fr/en/actualites/articles/tarifs-forfaits-navigo-tickets-2027/']
 },
 groups:[
  {label:'Nachtzug hin und zurück',art:'anreise',kurz:'Berlin–Paris und zurück im eigenen Abteil mit fünf Liegen',src:'es',items:[
   ['Hinfahrt, Mittwoch 10.03.','Berlin Hbf 19:33 bis Paris Nord 10:09, Classic-Privatabteil mit fünf Liegen nur für euch, 249,99 €. Im geteilten Abteil mit bis zu zwei Fremden 199,97 €; Schlafwagen mit drei richtigen Betten 289,97 € (Comfort Standard) oder 469,97 € (Comfort Plus, mit Frühstück)',250],
   ['Rückfahrt, Sonntag 14.03.','Paris Nord 18:03 bis Berlin Hbf 10:00, Classic-Privatabteil, 249,99 €. Im geteilten Abteil 199,97 €; Schlafwagen 379,97 € (Comfort Standard) oder 439,97 € (Comfort Plus, mit Frühstück)',250]]},
  {label:'Hotel, 3 Nächte',art:'hotel',kurz:'ibis Montparnasse, 3 Sterne, Dreibettzimmer, kostenlos stornierbar bis 10.03., ohne Frühstück',src:'booking',items:[
   ['ibis Paris Gare Montparnasse Catalogne','11. bis 14.03., 3 Sterne, 11 Rue du Texel. Dreibettzimmer mit Doppelbett und Schlafsofa, 15 m², für euch drei 539,53 €, kostenlos stornierbar bis 10.03., mit Steuern, ohne Frühstück (mit Frühstück 628 €). Booking.com 8,6 von 10 (5.349 Bewertungen). Zur Métro-Linie 13 sind es 3 bis 5 Minuten, nach Montparnasse mit den Linien 4, 6 und 12 rund 500 m; die Linie 4 fährt ohne Umsteigen zum Gare du Nord und zu Notre-Dame, die 6 zum Eiffelturm (eigenes Wissen)',540]]},
  {label:'Eintritte mit festem Preis',art:'eintritt',kurz:'Eiffelturm bis zur Spitze, Louvre, Batobus für 24 Stunden',list:true,items:[
   ['Eiffelturm, Aufzug bis zur Spitze','37,70 € je Erwachsenem, 9,40 € für Kinder von 4 bis 11 Jahren. Nur bis zur zweiten Etage: zusammen 54,40 €',85,null,'eiffel'],
   ['Louvre','22 € je Erwachsenem mit Wohnsitz in Europa, unter 18 Jahren frei',44,null,'louvre'],
   ['Batobus, 24 Stunden','23 € je Erwachsenem, 13 € für Kinder von 4 bis 11 Jahren',59,null,'batobus']]},
  {label:'Métro',art:'bahn',kurz:'alle Fahrten in Paris, auch vom und zum Zug',est:true,items:[
   ['Métro','Einzelfahrt 2,60 €, ermäßigt 1,30 € (Preise 2027 laut RATP); gerechnet mit 16 Fahrten zu dritt und drei Karten „Navigo Easy“ zu 2 €. Dass die Ermäßigung für Kinder von 4 bis 9 Jahren gilt und die Karte 2 € kostet, ist eigenes Wissen',110,null,'ratp']]},
  {label:'Zoo und Karussells',art:'eintritt',kurz:'Zoo im Jardin des Plantes, Karussells, Segelboot, Trampolin',est:true,items:[
   ['Zoo im Jardin des Plantes','Ménagerie; den Preis für 2027 habe ich nicht gefunden',40],
   ['Karussells, Segelboot, Trampolin','Jardin du Luxembourg, Tuileries, Montmartre',25]]}],
 notes:[
  'Zugpreise: Angebote von European Sleeper für genau diese Fahrten und 2 Erwachsene mit einem Kind (4 bis 11 Jahre), abgerufen am 31.12.2026. Sie steigen, je voller der Zug wird. Welcher Tarif dahinter steht, zeigt erst der nächste Buchungsschritt: „Easy Night“ ohne Erstattung, „Good Night“ mit voller Erstattung bis 30 Tage vorher, „Flex Night“ bis 48 Stunden vorher. Für Kinder gelten laut Anbieter die Bedingungen von „Flex Night“.',
  'Der Termin entscheidet über den Preis: Über Himmelfahrt (5. bis 10. Mai) kostet derselbe Zug im eigenen Abteil 1.689,96 € statt 499,98 €, über Pfingsten (14. bis 19. Mai) 1.219,96 €, Anfang Juli 839,98 €.',
  'Hotelpreis: Angebot von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer, abgerufen am 02.01.2027, mit der Zimmerliste geprüft. Er ändert sich täglich.',
  'Eintritte mit festem Preis stammen aus den Preislisten für 2027 oder dem Stand von heute und sind nicht für euren Tag zugesagt.',
  'Ist das günstig für Paris? Ja. Von den Hotels mit 3 bis 4 Sternen und einer Bewertung ab 8,0 nannte Booking.com am 02.01.2027 für eure drei Nächte 15 Häuser zwischen rund 450 und 780 €. Mit dem Zug für 500 € bleiben unter 1.500 € also nur die günstigeren davon übrig.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe.']},
boxes:[
 {h:'Warum dieser Termin?',items:[
  'Der Nachtzug bestimmt den Termin. Den Nightjet der ÖBB gibt es seit Dezember 2025 nicht mehr; seit März 2026 fährt European Sleeper, aber nur dreimal je Woche: ab Berlin montags, mittwochs und freitags, ab Paris dienstags, donnerstags und sonntags. Ein Wochenende von Freitag bis Sonntag ließe nur eine Nacht in Paris.',
  'Deshalb Mittwochabend hin und Sonntagabend zurück: vier Tage Paris von Donnerstag bis Sonntag. Für euch sind es drei Urlaubstage, Donnerstag, Freitag und Montag. Schulferien spielen bis zur Einschulung im August 2027 keine Rolle; die Schließzeit der Kita in den letzten drei Wochen der Sommerferien liegt später.',
  'Eure Sperren sind berücksichtigt: die erste Märzwoche, der 23. und 24. April und die Zeit von Mitte Mai bis Anfang Juni. Paris liegt damit als erste der drei Reisen vor New York (gesucht ab dem 25. April) und Japan im Oktober, wie gewünscht.',
  'Verglichen habe ich am 31.12.2026 dasselbe Muster (Mittwoch bis Montag, eigenes Abteil) von Februar bis zum 20. April. Das damals gerechnete Hotel kostete an allen geprüften Terminen gleich viel; den Unterschied macht der Zug. 10. bis 15. März: 499,98 €. 17. bis 22. März: 529,98 €. 14. bis 19. April: 949,98 €, weil die Rückfahrt am Sonntag dann 599,99 € kostet. Im Februar ist der Zug nicht günstiger (Hinfahrt am 17. Februar im geteilten Abteil ab 229,97 €, im März ab 199,97 €), es ist aber vier Grad kälter.',
  'Mitte März ist damit das beste Verhältnis: der günstigste Zug des ganzen Zeitraums und schon Vorfrühling. Der April wäre vier Grad wärmer, kostet aber rund 470 € mehr.',
  'Und wenn Paris erst nach New York käme? Anfang Juli (30. Juni bis 5. Juli) kostet der Zug 839,98 € statt 499,98 €, also 340 € mehr. Dafür ist es im Juli 26 statt 13 Grad warm.',
  'Der Wochentag zählt außerhalb des März mehr als die Jahreszeit: Im April kostet das eigene Abteil mittwochs hin und dienstags zurück je 349,99 €, freitags hin und sonntags zurück je 599,99 €.',
  'Wetter: In Paris sind es im März im Mittel 13 Grad am Tag und 6 in der Nacht, bei 45 mm Regen an rund 10 Tagen und 135 Sonnenstunden im Monat (Station Parc Montsouris, Mittel 1991 bis 2020). Das sind Mittelwerte, keine Vorhersage. Ihr braucht warme Jacken und für jeden Tag einen Plan für drinnen: Louvre, Galerie der Evolution, das verglaste Boot. Hell ist es von etwa 7 bis 19 Uhr (eigenes Wissen).',
  'Mitte März ist Nebensaison, zwei Wochen vor Ostern (28. März). Eiffelturm und Louvre sind leerer als im Sommer; ein Zeitfenster würde ich trotzdem vorab buchen. Die französischen Schulferien habe ich für diesen Termin nicht geprüft.',
  'Ob eure Familie Paris schon kennt, weiß ich nicht. Der Plan nimmt an, dass für das Kind alles neu ist, und setzt auf wenige große Ziele mit viel Park dazwischen.'],
  src:[['European Sleeper, Nachtzug Berlin–Paris','https://www.europeansleeper.eu/de/night-train-berlin-paris'],['Wikipedia, Klimatabelle Paris (Parc Montsouris, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Paris']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst den Zug: Für beide Fahrten sind heute alle Klassen frei. Hin- und Rückfahrt lassen sich in einer Buchung zusammenfassen.',
  'Vor dem Bezahlen den Tarif ansehen: Mit „Good Night“ oder „Flex Night“ bekommt ihr das Geld zurück, wenn sich der Plan ändert.',
  'Gleich danach das Hotel: Dreibettzimmer mit Doppelbett und Schlafsofa, mit kostenloser Stornierung bis 10. März. Die Rezeption ist rund um die Uhr besetzt und nimmt die Koffer schon am Vormittag.',
  'Rund zwei Monate vorher, also Mitte Januar: Eiffelturm mit Zeitfenster auf der Seite des Turms (wann der Verkauf für März öffnet, steht dort; die Frist ist eigenes Wissen). Louvre mit Zeitfenster, auch für das Kind eine kostenlose Karte.',
  'In der Woche davor: in der Buchung nachsehen, ob der Zug zur selben Zeit und ab Hauptbahnhof fährt. Der Anbieter verlegt die Abfahrt bei Bauarbeiten manchmal um eine Stunde oder nach Gesundbrunnen.',
  'Vor Ort: am Gare du Nord drei Karten „Navigo Easy“ am Automaten laden, für das Kind mit ermäßigten Fahrten.']},
 {h:'Der Nachtzug im Einzelnen',items:[
  'Classic-Privatabteil: ein Liegewagenabteil mit fünf Liegen, das ihr allein habt. Bettwäsche, Kissen und Decke liegen bereit, Waschräume sind am Ende des Wagens.',
  'Bequemer ist der Schlafwagen (Comfort): ein Abteil mit drei Betten mit Matratze und Bettdecke, ebenfalls nur für euch, in der Stufe Plus mit eigenem Waschbecken und Frühstück. Für beide Fahrten zusammen kostet er in der Stufe Standard 669,94 € statt 499,98 €.',
  'Günstiger geht es im geteilten Abteil: zusammen 399,94 €. Dann können zwei Fremde mit im Abteil liegen. Mit einem sechsjährigen Kind würde ich das eigene Abteil nehmen.',
  'Kein Speisewagen: Abendessen und Getränke bringt ihr mit, Frühstück gäbe es für 14,50 € je Person am Platz; es ist auf euren Wunsch nicht eingerechnet, nehmt für beide Morgen etwas mit.',
  'Gepäck ist ohne Gewichtsgrenze im Preis.',
  'Die Zeiten können sich noch ändern, das schreibt der Anbieter bei der Buchung dazu.'],
  src:[['European Sleeper, Buchung','https://booking.europeansleeper.eu/de'],['The Man in Seat 61, European Sleeper Paris–Berlin','https://www.seat61.com/trains-and-routes/european-sleeper-paris-berlin.htm']]},
 {h:'Touren und Tickets zum Dazubuchen',items:[
  'Gebraucht wird keine Tour: Eiffelturm, Louvre und Batobus sind einzeln gerechnet. Wer etwas dazubuchen will, findet hier das, was zu einem sechsjährigen Kind passt. Abgerufen zwischen dem 28.12.2026 und dem 01.01.2027. Preise bei GetYourGuide standen in US-Dollar da und sind mit 1 € = 1,0597 US-Dollar umgerechnet; sie gelten ab diesem Betrag je Person, wenn nichts anderes dasteht, und nicht für euren Tag zugesagt. Nichts davon steckt im Endpreis.',
  'Schatzsuche im Louvre für Familien, privat mit Führerin, 2 Stunden, Hefte für 3 bis 6 und 7 bis 12 Jahre, Eintritt inklusive: bei GetYourGuide 4,8 von 5 (114 Bewertungen), rund 640 € für bis zu vier Personen. Teuer, aber die einzige Führung hier, die für das Alter gemacht ist.',
  'Private Familienführung im Louvre mit reserviertem Eintritt, 2 Stunden: GetYourGuide 4,6 (591), ab rund 100 € je Person.',
  'Seine-Rundfahrt, 1 Stunde, statt oder zusätzlich zum Batobus: Bateaux Parisiens ab dem Eiffelturm bei Booking.com 18 € (4,3 von 5, 6.116 Bewertungen), Vedettes du Pont Neuf 17 € (4,4, 1.416); bei GetYourGuide ab dem Eiffelturm mit Crêpe ab rund 20 € (4,4, 13.147).',
  'Bus zum Ein- und Aussteigen (Big Bus, 24 Stunden): Booking.com 47 € (4,4, 2.456), GetYourGuide ab rund 38 €. Spart Wege, wenn die Beine müde sind; der Batobus leistet dasselbe auf dem Wasser und ist schon gerechnet.',
  'Disneyland Paris, Tageskarte: bei Booking.com ab 66,98 € (4,5, 7.758). Das wäre ein ganzer Tag von vieren und ist im Plan nicht vorgesehen.',
  'Louvre-Tickets über Vermittler kosten mehr als am Museum (Booking.com 45 bis 59,90 € statt 22 €). Das Ticket direkt beim Louvre kaufen.'],
  src:[['GetYourGuide: Schatzsuche im Louvre','https://www.getyourguide.com/louvre-museum-l3224/paris-louvre-treasure-hunt-for-families-and-kids-t300862/'],['GetYourGuide: Familienangebote am Louvre','https://www.getyourguide.com/louvre-museum-l3224/family-friendly-activities-tc1094/'],['Booking.com: Bateaux Parisiens','https://www.booking.com/attractions/fr/pre4ksvwxdrd-seine-river-sightseeing-cruise.en-gb.html'],['Booking.com: Vedettes du Pont Neuf','https://www.booking.com/attractions/fr/prgj41ujddrs-river-seine-cruise-on-vedettes-du-pont-neuf-boat.en-gb.html'],['Booking.com: Big Bus Paris','https://www.booking.com/attractions/fr/prod9c8gseg7-paris-discover.en-gb.html'],['Booking.com: Disneyland Paris','https://www.booking.com/attractions/fr/prjyfitkuhfz-one-day-admission-to-disneylandr-paris.en-gb.html']]},
 {h:'Andere Hotels zur Wahl',items:[
  'Gerechnet ist das ibis Paris Gare Montparnasse Catalogne (3 Sterne, Booking.com 8,6) für 540 €. Alle Preise gelten für eure drei Nächte und euch drei, mit Steuern, ohne Frühstück; abgerufen am 02.01.2027 bei Booking.com. Die erste Zahl in Klammern ist die Bewertung von 10.',
  'Eine Klasse höher mit mehr Platz: Novotel Paris Centre Bercy, 4 Sterne (8,6 aus 3.571), 25 m² mit Schlafsofa, 669 € nicht erstattbar oder 821 € stornierbar bis 10.03. Mit 669 € kostet die ganze Reise 1.532 €; fahrt ihr am Eiffelturm nur bis zur zweiten Etage, sind es 1.501 €.',
  'Ähnlich: Best Western Plus Opéra Batignolles, 4 Sterne (8,6 aus 1.520), Dreibettzimmer mit 23 m², 668 € mit Sonderbedingungen oder 737 € stornierbar bis 08.03.',
  'Günstiger: Novotel Porte d’Orléans, 4 Sterne (8,3 aus 3.962), 454 €, und Holiday Inn Express Canal de la Villette, 477 €. Beide liegen am Stadtrand.',
  'Familiensuite im gewählten ibis: zwei verbundene Zimmer, zusammen 30 m², 866 bis 907 €. Für drei Nächte lohnt das nicht.',
  'Im Marais stand hier bis zum 01.01.2027 das Paris France Hotel (3 Sterne, Google 4,7) für 843 €. Am 02.01.2027 gab es dort nur noch Zimmer für zwei, ab 717 €.',
  'Beste Lage und höchste Bewertung: Hotel Malte Astotel zwischen Louvre und Palais Royal, 4 Sterne (9,2 aus 943), 27 m² für drei, 1.452 € nicht erstattbar (Stand 31.12.2026).'],
  src:[['Booking.com','https://www.booking.com/'],['Booking.com: Hotel Malte Astotel','https://www.booking.com/hotel/fr/malteopera.html']]},
 {h:'Varianten',items:[
  'Eine Woche später, 17. bis 22. März: Zug 529,98 € im eigenen Abteil, bei gleichem Hotelpreis zusammen rund 1.430 € (das Hotel habe ich für diese Tage nicht geprüft). Der 22. März ist der erste Tag der Berliner Osterferien; für die Kita spielt das keine Rolle.','Mitte April, 14. bis 19. April: im Mittel 17 Grad, Zug 949,98 €, bei gleichem Hotelpreis zusammen rund 1.850 €.','Zwei Tage länger: zurück am Dienstag, 16. März, um 17:43, Ankunft am Mittwoch. Der Zug fährt an dem Tag; den Preis habe ich dafür nicht abgerufen. Dienstags ist der Louvre zu.',
  'Zurück am Tag statt in der Nacht: Zwischen Paris und Berlin fährt ein direkter ICE in rund acht Stunden (eigenes Wissen, Preis und Fahrplan für März 2027 nicht geprüft). Dann wäret ihr nicht an die Fahrtage gebunden.',
  'Disneyland Paris statt Louvre und Montmartre: mit der RER A rund 40 Minuten ab Châtelet. Ein voller Tag und teuer; Preise habe ich nicht gesucht.',
  'Versailles als halber Tag: Schloss und vor allem der Park mit Booten und Rädern, mit der RER C rund 40 Minuten. Montags ist das Schloss zu (eigenes Wissen), das trifft euch nicht.',
  'Ein Apartment mit Küche statt Hotel: Das Aparthotel Adagio Montmartre ist bei Google mit 4,4 von 5 bewertet (1.199 Bewertungen) und liegt weiter vom Zentrum; den Preis für März habe ich nicht abgerufen (im Juli 911 €).']}
]
};

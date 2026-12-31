// Eigene Reise ohne Veranstalter und ohne Vorlage (kein basis): ein verlängertes Wochenende in Paris Anfang Juli 2027, hin und zurück im Nachtzug ab Berlin.
// Aufbau wie trips/japan-entschleunigt-herbst.js (own, boxes, compare:false). Neu hier: arrival (Kennzahl zur Anreise statt flight) und own.travel
// (die Anreise steckt in der Rechnung, die Summe ist damit der Endpreis). Kein Eintrag in flights.js, deshalb auch kein Abschnitt aus endBox.
// Im Vergleich erscheint die Reise nicht: Sie steht nicht zur Wahl gegen die Fernreisen, sondern kommt 2027 dazu (Daryl, 31.12.2026: „eigene reise. ziel drei reisen 2027“).
module.exports={
variant:'E',compare:false,
slug:'paris',url:'https://www.europeansleeper.eu/de/night-train-berlin-paris',stand:'31.12.2026',
title:'Paris im Nachtzug Reiseverlauf',h1:'Paris im Nachtzug',sub:'Ein verlängertes Wochenende, 30. Juni bis 5. Juli 2027: Mittwochabend in Berlin einsteigen, vier Tage und drei Nächte in Paris, Montagfrüh zurück',
facts:['6 Tage, davon 4 in Paris','selbst gebucht','eigener Entwurf, kein Veranstalter','Berlin bis Paris'],
mapLabel:'Karte von Berlin bis Paris mit der Strecke des Nachtzugs über Hamburg und Brüssel',
search:'Animierte Präsentation eines eigenen Entwurfs für ein verlängertes Wochenende in Paris mit Kind, hin und zurück im Nachtzug ab Berlin. Eine Karte zeichnet die Reise Tag für Tag, von der Abfahrt in Berlin über Hamburg und Brüssel bis zu den Zielen in Paris; daneben stehen Ort, Programm, Unterkunft und Fahrzeit des Tages. Darunter der Endpreis mit Zug, Hotel und Eintritten, der Buchungsweg und wie der Termin zustande kommt.',
proj:{lon0:0.5,lat0:54.3,kx:70,ky:111},
riverNames:[],
// Die Seine in Paris, von Ost nach West entlang der Brücken (Pont National bis Pont du Garigliano); Koordinaten aus eigenem Wissen, auf rund 100 m genau
riverLines:[[[48.8266,2.3862],[48.8322,2.3794],[48.838,2.3747],[48.845,2.3655],[48.8497,2.359],[48.8508,2.3553],[48.8527,2.3469],[48.8575,2.341],[48.8597,2.333],[48.8603,2.3299],[48.8635,2.3194],[48.8639,2.3136],[48.8636,2.3104],[48.8636,2.3016],[48.8625,2.297],[48.8598,2.2924],[48.8556,2.2876],[48.8502,2.2802],[48.8466,2.2756],[48.8388,2.268]]],
riverLinesNote:'Die Seine in Paris ist nach der Lage der Brücken von Hand eingezeichnet, Straßen zeigt die Karte nicht.',finStops:['berlin','paris'],
labels:[['DEUTSCHLAND',51.3,10.3],['FRANKREICH',48.3,4.6],['BELGIEN',50.55,4.9,1],['Nordsee',54.0,5.2,1]],
arrival:{h:'Anreise im Nachtzug, im Endpreis enthalten',text:'European Sleeper ab Berlin Hbf mittwochs 19:33, an Paris Nord donnerstags 10:09; zurück ab Paris Nord sonntags 18:00, an Berlin Hbf montags 10:00. Der Zug fährt nur an drei Tagen je Woche und Richtung.'},
highlights:['Eine Nacht im eigenen Abteil','Notre-Dame nach dem Wiederaufbau','Segelboote im Jardin du Luxembourg','Eiffelturm bis zur Spitze','Mit dem Boot über die Seine','Mona Lisa im Louvre','Standseilbahn nach Montmartre','Der Zoo im Jardin des Plantes'],
places:{
 berlin:{n:'Berlin',c:[52.525,13.369],side:-1},
 hamburg:{n:'Hamburg',c:[53.456,9.991],side:1},
 bruessel:{n:'Brüssel',c:[50.836,4.336],side:1},
 paris:{n:'Paris',c:[48.881,2.355],side:1},
 hotel:{n:'Hotel',c:[48.8663,2.3606],side:1,minor:1},
 notredame:{n:'Notre-Dame',c:[48.853,2.3499],side:1,minor:1},
 luxembourg:{n:'Jardin du Luxembourg',c:[48.8462,2.3371],side:-1,minor:1},
 eiffel:{n:'Eiffelturm',c:[48.8584,2.2945],side:-1,minor:1},
 louvre:{n:'Louvre',c:[48.8606,2.3376],side:-1,minor:1},
 montmartre:{n:'Montmartre',c:[48.8867,2.3431],side:-1,minor:1},
 plantes:{n:'Jardin des Plantes',c:[48.844,2.3596],side:1,minor:1}
},
days:[
 {kind:'travel',h:4.5,hRail:4.5,tags:['Nachtzug','eigenes Abteil'],hl:'Einsteigen und schlafen gehen',scene:'train',t:'Abends in den Nachtzug',w:'Berlin → Paris',land:'Deutschland',at:'berlin',on:['berlin','hamburg'],icon:'🚆',mode:'Nachtzug',view:[52.6,10.2,7.5],
  route:['berlin','hamburg'],legs:['rail'],
  li:['Mittwoch, 30. Juni: Kita und Arbeit wie gewohnt, Abfahrt am Hauptbahnhof um 19:33','Ein Abteil nur für euch, mit fünf Liegen, Bettwäsche und Decke','Abendessen mitbringen: Der Speisewagen ist nicht in Betrieb','Der Zug hält in Hamburg; gelegentlich fährt er ab Berlin-Gesundbrunnen statt ab Hauptbahnhof, das steht kurz vorher in der Buchung'],mv:'Nachtzug, Abfahrt 19:33, bis Mitternacht rund 4,5 Std.',meal:'selbst mitgebracht'},
 {kind:'travel',h:10.25,hRail:10.25,tags:['Ankommen','Notre-Dame','Park'],hl:'Aufwachen in Belgien, mittags an der Seine',scene:'city',t:'Ankunft, Notre-Dame und Jardin du Luxembourg',w:'Paris',land:'Frankreich',at:'paris',on:['paris','hotel','notredame','luxembourg'],icon:'🚆',mode:'Nachtzug und Métro',view:[50.7,7.0,10.5],
  route:['hamburg','bruessel','paris'],legs:['rail','rail'],
  li:['Frühstück im Zug, über Lüttich und Brüssel nach Paris, Ankunft am Gare du Nord um 10:09','Mit der Métro 5 drei Stationen bis République, Koffer im Hotel abgeben','Zu Fuß durch das Marais zur Île de la Cité: Notre-Dame, seit Dezember 2024 wieder offen, Eintritt frei','Nachmittags im Jardin du Luxembourg: Segelboote auf dem Bassin, großer Spielplatz, Karussell','Donnerstag, 1. Juli: früh essen und schlafen, die Nacht im Zug war kurz'],mv:'Nachtzug seit Mitternacht rund 10 Std., die meisten davon im Schlaf; Métro 10 Min.',meal:'Frühstück im Zug, sonst nach eigener Wahl'},
 {kind:'free',h:0,tags:['Louvre','Montmartre'],hl:'Mona Lisa und die Standseilbahn',scene:'city',t:'Louvre, Tuileries und Montmartre',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','louvre','montmartre'],icon:'🖼️',mode:'auf eigene Faust',view:[48.868,2.345,0.14],
  li:['Freitag, 2. Juli: früh in den Louvre, Zeitfenster für 9 Uhr buchen','Höchstens zwei Stunden: Mona Lisa, ägyptische Abteilung mit den Mumien, die Fundamente der alten Burg','Danach in den Jardin des Tuileries: Trampoline, Karussell, Boote auf dem Bassin; im Sommer steht dort üblicherweise ein Jahrmarkt mit Riesenrad (eigenes Wissen, für 2027 nicht geprüft)','Nachmittags mit Métro und Standseilbahn nach Montmartre: Sacré-Cœur, Blick über die Stadt, Karussell am Fuß des Hügels'],mv:'Métro, je Strecke 15 bis 20 Min.',meal:'nach eigener Wahl'},
 {kind:'free',h:0,tags:['Eiffelturm','Boot'],hl:'Paris von ganz oben',scene:'city',t:'Eiffelturm und die Seine',w:'Paris',land:'Frankreich',at:'paris',on:['hotel','eiffel','louvre'],icon:'🗼',mode:'auf eigene Faust',view:[48.864,2.328,0.17],
  li:['Samstag, 3. Juli: vormittags auf den Eiffelturm, mit dem Aufzug bis zur Spitze; Karten mit Zeitfenster vorab, am Wochenende ist es voll','Picknick auf dem Champ de Mars, Spielplatz gleich daneben','Mit dem Batobus über die Seine: ein Schiff im Linienverkehr mit neun Anlegern, die Karte gilt 24 Stunden','Aussteigen am Louvre oder an Notre-Dame, zu Fuß zurück ins Hotel','Optional: abends noch einmal zum Trocadéro, der Turm funkelt zu jeder vollen Stunde nach Sonnenuntergang; Anfang Juli ist das erst gegen 22 Uhr (eigenes Wissen)'],mv:'Métro je Strecke rund 30 Min., dazu das Boot',meal:'nach eigener Wahl'},
 {kind:'travel',h:6,hRail:6,tags:['Zoo','Nachtzug'],hl:'Ein Vormittag im Zoo, abends in den Zug',scene:'train',t:'Jardin des Plantes und Abfahrt',w:'Paris → Berlin',land:'Frankreich',at:'paris',on:['hotel','plantes','paris','bruessel'],icon:'🚆',mode:'Nachtzug',view:[50.0,3.9,4.2],
  route:['paris','bruessel'],legs:['rail'],
  li:['Sonntag, 4. Juli: Koffer im Hotel lassen','Vormittags in den Jardin des Plantes: die Ménagerie, ein kleiner Zoo mit roten Pandas und Schneeleoparden, oder bei Regen und Hitze die Galerie der Evolution nebenan','Mittagessen im Marais, Proviant für den Zug einkaufen; sonntags haben viele Läden nur vormittags offen (eigenes Wissen)','Koffer holen, mit der Métro 5 zum Gare du Nord, Abfahrt um 18:00','Wieder ein Abteil nur für euch'],mv:'Métro 10 Min.; Nachtzug, Abfahrt 18:00, bis Mitternacht 6 Std.',meal:'nach eigener Wahl, Abendessen selbst mitgebracht'},
 {kind:'travel',h:10,hRail:10,tags:['Ankunft'],hl:'Zum Frühstück wieder in Berlin',scene:'train',t:'Ankunft in Berlin',w:'Berlin',land:'Deutschland',at:'berlin',on:['hamburg','berlin'],icon:'🚆',mode:'Nachtzug',view:[51.9,9.0,10.5],
  route:['bruessel','hamburg','berlin'],legs:['rail','rail'],
  li:['Montag, 5. Juli: Ankunft am Hauptbahnhof um 10:00','Der Rest des Tages bleibt zum Ausschlafen und Auspacken'],mv:'Nachtzug seit Mitternacht rund 10 Std., die meisten davon im Schlaf',meal:'Frühstück im Zug'},
 {fin:1,t:'Von Berlin nach Paris und zurück',w:'Die ganze Reise',land:'Deutschland und Frankreich',on:[],icon:'',mode:'Ganze Route',view:[51.4,7.6,13],
  li:['Nachtzug: 2 Nächte','Paris: 3 Nächte, 4 Tage'],stay:'5 Nächte: 3 im Hotel, 2 im Zug',mv:'Nachtzug, Métro und zu Fuß',meal:'Frühstück im Zug, sonst nach eigener Wahl'}
],
stays:[['Nachtzug',1,1,'Nachtzug European Sleeper, eigenes Abteil'],['Paris France Hotel',2,4,'Paris France Hotel'],['Nachtzug',5,5,'Nachtzug European Sleeper, eigenes Abteil']],
ratingsAsOf:'31.12.2026',
// s: Sterne laut Booking.com (offizielle Kategorie), r und n: Bewertung und Zahl der Bewertungen bei Google, abgelesen am 31.12.2026. Bei Booking.com: 8,6 von 10 (1.386 Bewertungen).
hotels:{
 'Paris France Hotel':{s:3,r:4.7,n:1576}
},
lastNight:'Ankunft in Berlin',finTonight:'5 Nächte, <b>3 im Hotel und 2 im Zug</b>',finOf:'Tage, 1 Hotel',
included:['Nachtzug Berlin–Paris und zurück im eigenen Abteil mit fünf Liegen','3 Übernachtungen im Paris France Hotel, 3 Sterne, im Marais, mit Übernachtungssteuer','Eiffelturm mit dem Aufzug bis zur Spitze','Eintritt in den Louvre (das Kind ist frei)','Batobus auf der Seine für 24 Stunden','Métro in Paris','Zoo im Jardin des Plantes, Karussells und Boote','Frühstück im Zug und aus der Bäckerei','5 % Aufschlag für Unvorhergesehenes'],
notIncluded:'Mittag- und Abendessen, der Weg zum Berliner Hauptbahnhof, Versicherung. Es gibt keinen Veranstalter und damit keine Absicherung als Pauschalreise: Fällt der Zug aus, erstattet die Bahn die Fahrkarte, nicht das Hotel. Deshalb das Hotel stornierbar buchen.',
own:{
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.05,bufferNote:'Unvorhergesehenes, Preise von 2027 für Posten, die heute geschätzt sind',dates:'30.06.–05.07.2027',travel:'Nachtzug hin und zurück',
 sources:{
  es:['European Sleeper, Buchung für 2 Erwachsene und 1 Kind (4 bis 11 Jahre)','https://booking.europeansleeper.eu/de'],
  booking:['Booking.com, Suche für 2 Erwachsene und 1 Kind','https://www.booking.com/'],
  eiffel:['tarifs.org, Preise des Eiffelturms ab 11. Januar 2027','https://www.tarifs.org/news/tour-eiffel-les-nouveaux-tarifs-du-11-janvier-2027-billet-par-billet/'],
  louvre:['Musée du Louvre, Öffnungszeiten und Preise','https://www.louvre.fr/fr/visiter/horaires-tarifs'],
  batobus:['Batobus, Karte für 24 Stunden','https://www.batobus.com/en/24-hour-pass'],
  ratp:['RATP, Preise für Fahrkarten 2027','https://www.bonjour-ratp.fr/en/actualites/articles/tarifs-forfaits-navigo-tickets-2027/']
 },
 groups:[
  {label:'Nachtzug hin und zurück',src:'es',items:[
   ['Hinfahrt, Mittwoch 30.06.','Berlin Hbf 19:33 bis Paris Nord 10:09, Classic-Privatabteil mit fünf Liegen nur für euch. Im geteilten Abteil mit bis zu zwei Fremden 349,97 €; Schlafwagen mit drei richtigen Betten 499,97 € (Comfort Plus, mit Frühstück) oder 529,97 € (Comfort Standard)',420],
   ['Rückfahrt, Sonntag 04.07.','Paris Nord 18:00 bis Berlin Hbf 10:00, Classic-Privatabteil. Im geteilten Abteil 349,97 €; Schlafwagen 469,97 € (Comfort Standard) oder 499,97 € (Comfort Plus, mit Frühstück)',420]]},
  {label:'Hotel, 3 Nächte',src:'booking',items:[
   ['Paris France Hotel','1. bis 4.07., 3 Sterne, Rue de Turbigo im Marais, drei Métro-Stationen vom Gare du Nord, Rezeption rund um die Uhr, Klimaanlage; mit Übernachtungssteuer, ohne Frühstück. Bei Google 4,7 von 5 (1.576 Bewertungen), bei Booking.com 8,6 von 10. Zum Vergleich: Aparthotel Adagio Montmartre mit Küche 911 € (Google 4,4), Best Western Plus Bretagne Montparnasse 895 €',843]]},
  {label:'Eintritte mit festem Preis',list:true,items:[
   ['Eiffelturm, Aufzug bis zur Spitze','37,70 € je Erwachsenem, 9,40 € für Kinder von 4 bis 11 Jahren. Nur bis zur zweiten Etage: zusammen 54,40 €',85,null,'eiffel'],
   ['Louvre','22 € je Erwachsenem mit Wohnsitz in Europa, unter 18 Jahren frei',44,null,'louvre'],
   ['Batobus, 24 Stunden','23 € je Erwachsenem, 13 € für Kinder von 4 bis 11 Jahren',59,null,'batobus']]},
  {label:'Métro, Frühstück und Kleines',est:true,items:[
   ['Métro','Einzelfahrt 2,60 €, ermäßigt 1,30 € (Preise 2027 laut RATP); gerechnet mit 16 Fahrten zu dritt und drei Karten „Navigo Easy“ zu 2 €. Dass die Ermäßigung für Kinder von 4 bis 9 Jahren gilt und die Karte 2 € kostet, ist eigenes Wissen',110,null,'ratp'],
   ['Frühstück im Zug, zweimal','14,50 € je Person laut Anbieter, für das Kind gleich gerechnet; wird im Zug oder bei der Buchung bestellt',87],
   ['Frühstück in Paris, dreimal','Bäckerei oder Café, rund 20 € am Morgen für drei',60],
   ['Zoo im Jardin des Plantes','Ménagerie; den Preis für 2027 habe ich nicht gefunden',40],
   ['Karussells, Segelboot, Trampolin','Jardin du Luxembourg, Tuileries, Montmartre',25]]}],
 notes:[
  'Zugpreise: Angebote von European Sleeper für genau diese Fahrten und 2 Erwachsene mit einem Kind (4 bis 11 Jahre), abgerufen am 31.12.2026. Sie steigen, je voller der Zug wird. Welcher Tarif dahinter steht, zeigt erst der nächste Buchungsschritt: „Easy Night“ ohne Erstattung, „Good Night“ mit voller Erstattung bis 30 Tage vorher, „Flex Night“ bis 48 Stunden vorher. Für Kinder gelten laut Anbieter die Bedingungen von „Flex Night“.',
  'Der Termin entscheidet über den Preis: Über Himmelfahrt (5. bis 10. Mai) kostet derselbe Zug im eigenen Abteil 1.689,96 € statt 839,98 €, über Pfingsten (14. bis 19. Mai) 1.219,96 €.',
  'Hotelpreis: Angebot von Booking.com für genau diese Nächte und 2 Erwachsene mit einem Kind (6 Jahre) in einem Zimmer, abgerufen am 31.12.2026. Er ändert sich täglich; ob er stornierbar ist und welche Betten im Zimmer stehen, zeigt die Suche nicht.',
  'Eintritte mit festem Preis stammen aus den Preislisten für 2027 oder dem Stand von heute und sind nicht für euren Tag zugesagt.',
  'Geschätzt ist alles, wofür ich keinen Preis für euren Termin gefunden habe.']},
boxes:[
 {h:'Warum dieser Termin?',items:[
  'Der Nachtzug bestimmt den Termin. Den Nightjet der ÖBB gibt es seit Dezember 2025 nicht mehr; seit März 2026 fährt European Sleeper, aber nur dreimal je Woche: ab Berlin montags, mittwochs und freitags, ab Paris dienstags, donnerstags und sonntags. Ein Wochenende von Freitag bis Sonntag ließe nur eine Nacht in Paris.',
  'Deshalb Mittwochabend hin und Sonntagabend zurück: vier Tage Paris von Donnerstag bis Sonntag. Für euch sind es drei Urlaubstage, Donnerstag, Freitag und Montag. Schulferien spielen bis zur Einschulung im August 2027 keine Rolle; die Schließzeit der Kita in den letzten drei Wochen der Sommerferien liegt später.',
  'Eure Sperren sind berücksichtigt: die erste Märzwoche, der 23. und 24. April und die Zeit von Mitte Mai bis Anfang Juni. Mit New York im Frühjahr überschneidet sich der Termin nicht.',
  'Verglichen habe ich dasselbe Muster (Mittwoch bis Montag, eigenes Abteil) an anderen Terminen. 16. bis 21. Juni: Zug 789,94 € im Schlafwagen, aber das Hotel dieser Seite ist nicht frei und vergleichbare im Marais kosten ab 905 € mit zwei Sternen. 14. bis 19. April: Zug 879,96 €, im Mittel 17 Grad am Tag; den Hotelpreis habe ich dafür nicht bekommen. Himmelfahrt (5. bis 10. Mai): Zug 1.689,96 €.',
  'Der Wochentag zählt mehr als die Jahreszeit: Mittwochs hin und dienstags zurück ist am günstigsten (im April je 349,99 € im eigenen Abteil), freitags hin und sonntags zurück am teuersten (im April je 599,99 €).',
  'Wetter: In Paris sind es im Juli im Mittel 26 Grad am Tag und 16 in der Nacht, bei 59 mm Regen an rund 7 Tagen im Monat (Station Parc Montsouris, Mittel 1991 bis 2020). Das sind Mittelwerte, keine Vorhersage; Hitzetage über 30 Grad kommen vor (eigenes Wissen). Dafür stehen der Louvre und die Galerie der Evolution im Plan, und das Hotel hat laut Booking.com eine Klimaanlage.',
  'Anfang Juli ist Hauptsaison. Eiffelturm und Louvre sind voll; ohne vorab gebuchtes Zeitfenster würde ich nicht hingehen. Der Nationalfeiertag am 14. Juli mit seinen Sperrungen liegt nach eurer Reise.',
  'Ob eure Familie Paris schon kennt, weiß ich nicht. Der Plan nimmt an, dass für das Kind alles neu ist, und setzt auf wenige große Ziele mit viel Park dazwischen.'],
  src:[['European Sleeper, Nachtzug Berlin–Paris','https://www.europeansleeper.eu/de/night-train-berlin-paris'],['Wikipedia, Klimatabelle Paris (Parc Montsouris, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Paris']]},
 {h:'So würde ich buchen',ol:true,items:[
  'Zuerst den Zug: Für beide Fahrten sind heute alle Klassen frei. Hin- und Rückfahrt lassen sich in einer Buchung zusammenfassen.',
  'Vor dem Bezahlen den Tarif ansehen: Mit „Good Night“ oder „Flex Night“ bekommt ihr das Geld zurück, wenn sich der Plan ändert.',
  'Gleich danach das Hotel, mit kostenloser Stornierung und einem Zimmer mit drei Betten.',
  'Rund zwei Monate vorher: Eiffelturm mit Zeitfenster auf der Seite des Turms (wann der Verkauf für Juli öffnet, steht dort; die Frist ist eigenes Wissen). Louvre mit Zeitfenster, auch für das Kind eine kostenlose Karte.',
  'In der Woche davor: in der Buchung nachsehen, ob der Zug zur selben Zeit und ab Hauptbahnhof fährt. Der Anbieter verlegt die Abfahrt bei Bauarbeiten manchmal um eine Stunde oder nach Gesundbrunnen.',
  'Vor Ort: am Gare du Nord drei Karten „Navigo Easy“ am Automaten laden, für das Kind mit ermäßigten Fahrten.']},
 {h:'Der Nachtzug im Einzelnen',items:[
  'Classic-Privatabteil: ein Liegewagenabteil mit fünf Liegen, das ihr allein habt. Bettwäsche, Kissen und Decke liegen bereit, Waschräume sind am Ende des Wagens.',
  'Bequemer ist der Schlafwagen (Comfort): ein Abteil mit drei Betten mit Matratze und Bettdecke, ebenfalls nur für euch, in der Stufe Plus mit eigenem Waschbecken und Frühstück. Für beide Fahrten zusammen kostet er 969,94 € statt 839,98 €.',
  'Günstiger geht es im geteilten Abteil: zusammen 699,94 €. Dann können zwei Fremde mit im Abteil liegen. Mit einem sechsjährigen Kind würde ich das eigene Abteil nehmen.',
  'Kein Speisewagen: Abendessen und Getränke bringt ihr mit, Frühstück gibt es gegen Aufpreis am Platz.',
  'Gepäck ist ohne Gewichtsgrenze im Preis.',
  'Die Zeiten können sich noch ändern, das schreibt der Anbieter bei der Buchung dazu.'],
  src:[['European Sleeper, Buchung','https://booking.europeansleeper.eu/de'],['The Man in Seat 61, European Sleeper Paris–Berlin','https://www.seat61.com/trains-and-routes/european-sleeper-paris-berlin.htm']]},
 {h:'Varianten',items:[
  'Zwei Tage länger: zurück am Dienstag, 6. Juli, um 17:42, Ankunft am Mittwoch. Der Zug fährt an dem Tag; Preise habe ich dafür nicht abgerufen, dienstags war die Rückfahrt in meinen Stichproben günstiger als sonntags.',
  'Zurück am Tag statt in der Nacht: Zwischen Paris und Berlin fährt ein direkter ICE in rund acht Stunden (eigenes Wissen, Preis und Fahrplan für Juli 2027 nicht geprüft). Dann wäret ihr nicht an die Fahrtage gebunden.',
  'Disneyland Paris statt Louvre und Montmartre: mit der RER A rund 40 Minuten ab Châtelet. Ein voller Tag und teuer; Preise habe ich nicht gesucht.',
  'Versailles als halber Tag: Schloss und vor allem der Park mit Booten und Rädern, mit der RER C rund 40 Minuten. Montags ist das Schloss zu (eigenes Wissen), das trifft euch nicht.',
  'Ein Apartment mit Küche statt Hotel: Aparthotel Adagio Montmartre für 911 € in denselben Nächten, bei Google mit 4,4 von 5 bewertet (1.199 Bewertungen), dafür weiter vom Zentrum.']}
]
};

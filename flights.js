// Flugpreise und Flugzeiten je Reise. Hier ändern, dann `npm run build`.
// party: Reisegruppe, mit der die Seiten starten (ages = Alter der Kinder); im Vergleich und im Preisrechner einstellbar.
// searched: Reisegruppe der Flugsuche. Die Preise gelten für sie zusammen, Economy, Hin- und Rückflug;
// für andere Gruppen rechnen die Seiten den Preis je Sitz hoch und kennzeichnen ihn als geschätzt.
// season: Index der Zeile in prices.rows der Reisedatei, deren Reisepreis zum Flugtermin gilt.
// Je Reise zwei Angebote: cheap (günstigstes, das zum Programm passt) und fast (kürzeste Flugzeit). Beide mit Aufgabegepäck und je Strecke höchstens einem Zwischenstopp
// (Daryl, 31.12.2026: „immer maximal 1 zwischenstopp“); metrics.js meldet Strecken mit mehr Stopps beim Bauen.
// extra: nötiger Flug innerhalb der Reise, der nicht im Reisepreis steckt (Preis für die Gruppe der Flugsuche, mit Aufgabegepäck).
// Er zählt zu beiden Angeboten dazu und steht dort als eigene Zeile.
// Gibt es eine Strecke nicht mit höchstens einem Stopp (Berlin – Luang Prabang), wird sie geteilt: out endet am Umsteigeort, Weiterflug und Hotelnacht stehen in extra.
// src: Schlüssel in sources, von dort stammt der Preis des Angebots. approx:true heißt: Preis aus einer anderen Währung umgerechnet und auf 10 € gerundet
// (Expedia nannte US-Dollar, gerechnet mit dem EZB-Kurs vom 30.12.2026: 1 € = 1,0597 US-Dollar). Die Seiten zeigen nur Euro.
module.exports={
 asOf:'31.12.2026',sources:{letsfg:['LetsFG','https://letsfg.co/de'],expedia:['Expedia','https://www.expedia.de/']},
 from:'Berlin (BER)',party:{adults:2,ages:[6]},searched:{adults:2,children:1},
 // Ferien am Wohnort (Ostern, Sommer, Herbst), für den Abgleich mit den Terminen
 holidays:{label:'Ferien in Berlin',dates:'Osterferien 22.03.–02.04.2027 (Brandenburg bis 03.04.), Sommerferien 01.07.–14.08.2027 (Sommer auch Brandenburg), Herbstferien 11.10.–23.10.2027 (auch Brandenburg)'},
 trips:{
  'laos-vietnam':{season:1,dates:'09.07.–25.07.2027',
   note:'Nach Luang Prabang gibt es ab Berlin keine Verbindung mit höchstens einem Zwischenstopp: Von 110 Angeboten für den 10.07. hatte keines weniger als zwei. Deshalb fliegt ihr einen Tag früher mit einem Stopp bis Bangkok, schlaft dort eine Nacht am Flughafen und nehmt am 11.07. den Direktflug nach Luang Prabang; ihr kommt wie bisher um 12:05 an. Das sind drei einzelne Tickets, die Flugzeit oben zählt nur bis Bangkok, der Weiterflug dauert 2:10 Std. Fahrten zwischen Flughafen und Hotel in Bangkok sind nicht eingerechnet. Kürzer nach Bangkok geht es mit Turkish Airlines und Thai Airways (10:45 bis 05:30, 13:45 Std., rund 1.990 €, also etwa 350 € mehr). Der Rückflug startet am Abend von Tag 14, weil die Reise an dem Tag erst aus der Halong-Bucht nach Hanoi zurückkommt; er ist zugleich der günstigste und der schnellste mit einem Stopp.',
   extra:{label:'Weiterflug Bangkok – Luang Prabang mit Hotelnacht in Bangkok',price:704,src:'letsfg',text:'11.07. BKK → LPQ, Bangkok Airways, 09:55 bis 12:05, nonstop, inkl. Aufgabegepäck, 630 €; dazu die Nacht vom 10. auf den 11.07. im The Park Nine Hotel Suvarnabhumi beim Flughafen (5 Sterne, 4,5 von 5 bei Google), 74 €, ohne Frühstück, nicht stornierbar'},
   cheap:{price:3610,src:'expedia',approx:true,
    out:{date:'09.07.',route:'BER → BKK',airline:'Hainan Airlines',dep:'13:55',arr:'12:20 (+1)',via:['Peking'],dur:'17:25'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Turkish Airlines',dep:'22:35',arr:'09:10 (+1)',via:['Istanbul'],dur:'15:35'}},
   fast:{price:5577,src:'letsfg',
    out:{date:'09.07.',route:'BER → BKK',airline:'Austrian',dep:'21:10',arr:'14:50 (+1)',via:['Wien'],dur:'12:40'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Turkish Airlines',dep:'22:35',arr:'09:10 (+1)',via:['Istanbul'],dur:'15:35'}}},
  'bali':{season:3,dates:'10.07.–24.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets, je Richtung ein Zwischenstopp. Der günstigste Rückflug wartet 9:30 Std. in Doha. Derselbe Preis gilt für einen Abflug um 00:35 in der Nacht auf Tag 13; damit fiele die letzte Hotelnacht in Sanur weg, deshalb ist er nicht gewählt. Singapur – Denpasar gibt es ab 411 € (Scoot, 07:20 oder 14:00), dann aber ohne Koffer; mit Koffer ist Garuda Indonesia das günstigste Angebot.',
   extra:{label:'Flug Singapur – Denpasar',price:621,src:'letsfg',text:'13.07. SIN → DPS, Garuda Indonesia, 09:40 bis 12:35, nonstop, inkl. Aufgabegepäck'},
   cheap:{price:4080,src:'expedia',approx:true,
    out:{date:'10.07.',route:'BER → SIN',airline:'Qatar Airways',dep:'09:40',arr:'08:50 (+1)',via:['Doha'],dur:'17:10'},
    back:{date:'23.07.',route:'DPS → BER',airline:'Qatar Airways',dep:'19:20',arr:'14:00 (+1)',via:['Doha'],dur:'24:40'}},
   fast:{price:6447,src:'letsfg',
    out:{date:'10.07.',route:'BER → SIN',airline:'Lufthansa',dep:'19:50',arr:'16:35 (+1)',via:['München'],dur:'14:45'},
    back:{date:'23.07.',route:'DPS → BER',airline:'Qatar Airways',dep:'09:55',arr:'20:35',via:['Doha'],dur:'16:40'}}},
  // Japan: Hin- und Rückflug auf einem Ticket (Gabelflug), gesucht am 31.12.2026 bei LetsFG mit höchstens einem Zwischenstopp; Expedia lieferte an dem Tag keine Antwort.
  // Günstigster und schnellster Flug sind hier derselbe. Preis: 7.272 € Grundtarif ohne Aufgabegepäck plus 192 €, die LetsFG als Aufpreis für den Tarif mit Aufgabegepäck nennt.
  'japan-12-tage':{season:1,dates:'20.03.–02.04.2027',
   note:'Termin in den Berliner Osterferien (22.03.–02.04.2027), Reisezeit 01.03.–31.05.2027 beim Veranstalter; Flüge und Hotels sind dann deutlich teurer als im Juli. Hin- und Rückflug auf einem Ticket, je ein Umstieg. Unter den Angeboten mit höchstens einem Umstieg passt nur dieser Flug ohne Abstriche zum Programm: Er landet um 06:50 an Tag 1 und ist deshalb zugleich der günstigste und der schnellste. Der Grundtarif kostet 7.272 € ohne Aufgabegepäck; den Tarif mit Aufgabegepäck nennt LetsFG ab 192 € mehr, das ist eingerechnet, der genaue Aufpreis steht erst bei der Buchung fest. Der Rückflug startet um 11:55, vom letzten Tag bleibt nur die Fahrt zum Flughafen. Günstiger, aber nicht gewählt: 5.493 € mit Gepäck (Japan Airlines) landet erst um 22:55 an Tag 1, Begrüßung durch die Reiseleitung, Asakusa und das Abendessen fielen weg. 6.594 € ohne Gepäck (Air France) hat auf dem Rückweg einen Aufenthalt über Nacht in Paris. 5.760 € mit Gepäck (Finnair und Japan Airlines) startet schon am Freitag, 19.03., vor Ferienbeginn und landet am 20.03. um 14:25; dazu käme eine Hotelnacht in Tokio. Der Veranstalter nennt für Ostern saisonale Zuschläge, ohne Betrag; die sind hier nicht eingerechnet.',
   cheap:{price:7464,src:'letsfg',
    out:{date:'20.03.',route:'BER → HND',airline:'Air France',dep:'06:50',arr:'06:50 (+1)',via:['Paris'],dur:'16:00'},
    back:{date:'01.04.',route:'KIX → BER',airline:'KLM',dep:'11:55',arr:'22:15',via:['Amsterdam'],dur:'17:20'}},
   fast:{price:7464,src:'letsfg',
    out:{date:'20.03.',route:'BER → HND',airline:'Air France',dep:'06:50',arr:'06:50 (+1)',via:['Paris'],dur:'16:00'},
    back:{date:'01.04.',route:'KIX → BER',airline:'KLM',dep:'11:55',arr:'22:15',via:['Amsterdam'],dur:'17:20'}}},
  // same: dieselben Flüge wie die genannte Reise (eigener Entwurf zum selben Termin); eigene Angaben daneben (z. B. cheap) gehen vor
  'bali-entschleunigt':{same:'bali',
   note:'Dieselben Flüge wie bei B. Der schnellste Rückflug startet um 09:55; damit entfiele der letzte Vormittag am Strand.'},
  'japan-entschleunigt':{same:'japan-12-tage',
   note:'Der schnellste Flug ist derselbe wie bei C (7.272 € ohne Aufgabegepäck, mit Gepäck laut LetsFG ab 192 € mehr, eingerechnet); sein Rückflug startet um 11:55, damit entfiele der letzte Tag in Osaka. Der günstigste landet erst um 22:55 und passt hier, weil am ersten Tag nichts geplant ist; bei C ist er deshalb nicht gewählt. Aufgabegepäck ist bei ihm im Preis. Beide auf einem Ticket, je ein Umstieg.',
   cheap:{price:5493,src:'letsfg',
    out:{date:'20.03.',route:'BER → HND',airline:'Japan Airlines',dep:'21:40',arr:'22:55 (+1)',via:['Doha'],dur:'17:15'},
    back:{date:'01.04.',route:'KIX → BER',airline:'Japan Airlines',dep:'22:15',arr:'08:05 (+1)',via:['Helsinki'],dur:'16:50'}}},
  // New York: eigenständiger Entwurf ohne Reise aus basis. Gesucht am 31.12.2026 bei LetsFG; Expedia lieferte an dem Tag keine Antwort.
  // Daryl, 31.12.2026: „Direktflug bevorzugt, maximal ein zwischenstopp. kein knappes umsteigen.“ Gesucht: Direktflüge mit 6 bis 7 Nächten zwischen 25.04. und 09.05.; der Preiskalender nannte 27.04.–03.05. als günstigstes Paar.
  // Preis: 1.482 € Grundtarif ohne Aufgabegepäck plus 513 € für zwei Koffer (Daryl, 31.12.2026: „2“ Koffer). Geschätzt: zwei Drittel der 769 €, die LetsFG als kleinsten Aufpreis für Tarife mit Aufgabegepäck für alle drei nennt. Günstigster und schnellster Flug sind hier derselbe.
  // Zuvor für die Osterferien gerechnet: 20.03.–27.03. Direktflug United BER–EWR 2.946 € ohne Gepäck (mit Gepäck ab 280 € mehr); 27.03.–03.04. kein Direktflug, mit einem Umstieg ab 2.121 € ohne Gepäck.
  'new-york':{dates:'27.04.–04.05.2027',
   note:'Der Termin ist ein Vorschlag außerhalb der Ferien: Abflug am Dienstag, 27.04., zurück in Berlin am Dienstag, 04.05., um 07:55. Direktflug in beide Richtungen auf einem Ticket; unter den Direktflügen mit sechs bis sieben Nächten zwischen dem 25.04. und dem 09.05. nannte die Suche diese Tage als die günstigsten, einzeln geprüft sind nicht alle. Verkauft wird der Flug von Air France unter der Flugnummer AF 9086 und von KLM für 51 € mehr; welche Gesellschaft ihn durchführt, zeigt die Suche nicht (die Boeing 767 spricht für den Partner Delta, das ist eigenes Wissen). Der Grundtarif kostet 1.482 € mit Handgepäck für alle, ohne Aufgabegepäck. Gerechnet ist mit zwei Koffern, wie ihr es wollt: Für Tarife mit Aufgabegepäck für alle drei nennt LetsFG 769 bis 818 € mehr; zwei Drittel von 769 € sind rund 513 €. Dieser Anteil ist geschätzt, den genauen Preis je Koffer zeigt erst die Buchung. Mit drei Koffern wären es 2.251 €. Zum Vergleich: In den Osterferien (20.03.–28.03.) kostet der Direktflug mit United 3.226 € mit Gepäck für alle drei.',
   cheap:{price:1995,src:'letsfg',
    out:{date:'27.04.',route:'BER → JFK',airline:'Air France',dep:'09:50',arr:'12:55',via:[],dur:'9:05'},
    back:{date:'03.05.',route:'JFK → BER',airline:'Air France',dep:'17:45',arr:'07:55 (+1)',via:[],dur:'8:10'}},
   fast:{price:1995,src:'letsfg',
    out:{date:'27.04.',route:'BER → JFK',airline:'Air France',dep:'09:50',arr:'12:55',via:[],dur:'9:05'},
    back:{date:'03.05.',route:'JFK → BER',airline:'Air France',dep:'17:45',arr:'07:55 (+1)',via:[],dur:'8:10'}}},
  // Eigener Termin in den Herbstferien, deshalb kein same. Gesucht am 31.12.2026 bei LetsFG als Gabelflug mit höchstens einem Zwischenstopp, 70 Angebote; Expedia kann Gabelflüge über die Schnittstelle nicht suchen.
  // fast: 5.670 € Grundtarif ohne Aufgabegepäck plus 128 €, die LetsFG als Aufpreis für Tarife mit Aufgabegepäck nennt.
  'japan-entschleunigt-herbst':{dates:'09.10.–22.10.2027',
   note:'Termin in den Herbstferien (11.10.–23.10.2027): Abflug am Samstag davor, zurück in Berlin am Freitag, 22.10. Die Flüge für Oktober 2027 sind schon im Verkauf, die Preise sind Angebote von heute. Einen Direktflug von Berlin nach Japan gibt es nicht; die Suche ohne Zwischenstopp fand kein Angebot. Hin- und Rückflug auf einem Ticket, je ein Umstieg in Doha. Die Umsteigezeit nennt die Suche nicht; aus Gesamtdauer und den heutigen Flugzeiten der vier Flüge ergeben sich rund 2 Std. 30 Min. auf dem Hinweg und rund 1 Std. 45 Min. auf dem Rückweg (eigene Rechnung, der Flugplan für Oktober 2027 kann abweichen). Das ist nicht knapp, und verpasst ihr den Anschluss, bucht die Airline euch um. Wer auf dem Rückweg mehr Luft will: derselbe Preis mit Ankunft um 14:00, dann aber gut acht Stunden Aufenthalt in Doha. Der günstigste passende Flug startet am Samstagabend und landet am Sonntag um 23:55; das geht, weil am ersten Tag nichts geplant ist. Aufgabegepäck ist im Preis. Noch 96 € günstiger (3.192 €) ist derselbe Flug mit Abflug um 09:40; dann wartet ihr über 13 Stunden in Doha, deshalb ist er nicht gewählt. Der schnellste Flug landet um 07:00 und kostet 5.670 € ohne Aufgabegepäck; Tarife mit Aufgabegepäck nennt LetsFG ab 128 € mehr, das ist eingerechnet, der genaue Aufpreis steht erst bei der Buchung fest. Zum Vergleich: Zu Ostern kostet der günstigste Flug 5.493 €.',
   cheap:{price:3288,src:'letsfg',
    out:{date:'09.10.',route:'BER → HND',airline:'Qatar Airways',dep:'22:30',arr:'23:55 (+1)',via:['Doha'],dur:'18:25'},
    back:{date:'21.10.',route:'KIX → BER',airline:'Qatar Airways',dep:'18:55',arr:'07:25 (+1)',via:['Doha'],dur:'19:30'}},
   fast:{price:5798,src:'letsfg',
    out:{date:'09.10.',route:'BER → HND',airline:'British Airways',dep:'06:45',arr:'07:00 (+1)',via:['London'],dur:'17:15'},
    back:{date:'21.10.',route:'KIX → BER',airline:'Finnair',dep:'22:15',arr:'08:05 (+1)',via:['Helsinki'],dur:'16:50'}}}
 }
};

// Flugpreise und Flugzeiten je Reise. Hier ändern, dann `npm run build`.
// party: Reisegruppe, mit der die Seiten starten (ages = Alter der Kinder); im Vergleich und im Preisrechner einstellbar.
// searched: Reisegruppe der Flugsuche. Die Preise gelten für sie zusammen, Economy, Hin- und Rückflug;
// für andere Gruppen rechnen die Seiten den Preis je Sitz hoch und kennzeichnen ihn als geschätzt.
// season: Index der Zeile in prices.rows der Reisedatei, deren Reisepreis zum Flugtermin gilt.
// Je Reise zwei Angebote: cheap (günstigstes, das zum Programm passt) und fast (kürzeste Flugzeit). Beide mit Aufgabegepäck und je Strecke höchstens einem Zwischenstopp
// (Daryl, 31.12.2026: „immer maximal 1 zwischenstopp“); metrics.js meldet Strecken mit mehr Stopps beim Bauen.
// extra: nötiger Flug innerhalb der Reise, der nicht im Reisepreis steckt (Preis für die Gruppe der Flugsuche, mit Aufgabegepäck).
// Er zählt zu beiden Angeboten dazu und steht dort als eigene Zeile.
// Gibt es eine Strecke nicht mit höchstens einem Stopp, wird sie geteilt: out endet am Umsteigeort, Weiterflug und Hotelnacht stehen in extra.
// src: Schlüssel in sources, von dort stammt der Preis des Angebots. approx:true heißt: Preis aus einer anderen Währung umgerechnet und auf 10 € gerundet
// (Expedia nannte US-Dollar, gerechnet mit dem EZB-Kurs vom 30.12.2026: 1 € = 1,0597 US-Dollar). Die Seiten zeigen nur Euro.
module.exports={
 asOf:'31.12.2026',sources:{letsfg:['LetsFG','https://letsfg.co/de'],delta:['Delta','https://de.delta.com/']},
 from:'Berlin (BER)',party:{adults:2,ages:[6]},searched:{adults:2,children:1},
 // Ferien am Wohnort (Ostern, Sommer, Herbst), für den Abgleich mit den Terminen
 holidays:{label:'Ferien in Berlin',dates:'Osterferien 22.03.–02.04.2027 (Brandenburg bis 03.04.), Sommerferien 01.07.–14.08.2027 (Sommer auch Brandenburg), Herbstferien 11.10.–23.10.2027 (auch Brandenburg)'},
 trips:{
  // New York: eigenständiger Entwurf ohne Reise aus basis. Gesucht am 31.12.2026 bei LetsFG; Expedia lieferte an dem Tag keine Antwort.
  // Daryl, 31.12.2026: „Direktflug bevorzugt, maximal ein zwischenstopp. kein knappes umsteigen.“ Gesucht: Direktflüge mit 6 bis 7 Nächten zwischen 25.04. und 09.05.; der Preiskalender nannte 27.04.–03.05. als günstigstes Paar.
  // 02.01.2027: Daryl hat den Flug bei Delta gefunden (Bildschirmfoto) und den Tarif gewählt („ja und classic“): Main Classic für alle drei, 05.–12.05. 1.808 €. Später am selben Tag per Bildschirmfoto für den gewählten Termin 06.–12.05.: Main Classic 1.952 €, Main Basic 1.502 € plus 140 € je Koffer, erstattbar 2.627 €.
  // Dieselben Flüge bei Expedia im einfachsten Tarif 1.671 €, bei LetsFG 1.515 € (verkauft von Air France), jeweils ohne Koffer.
  'new-york':{dates:'06.05.–13.05.2027',asOf:'02.01.2027',
   note:'Direktflug mit Delta in beide Richtungen auf einem Ticket, Tarif „Main Classic“ mit Sitzplatzwahl und einem Koffer pro Person. Die 1.952 € gelten für euch drei und genau diese Flüge. „Main Basic“ käme mit zwei Koffern auf rund 1.782 €, aber ohne Sitzplatzwahl. Ändern geht gegen Gebühr, erstattet wird nichts. Zurück in Berlin am Donnerstag, 13.05., um 07:55.',
   cheap:{price:1952,src:'delta',
    out:{date:'06.05.',route:'BER → JFK',airline:'Delta',dep:'09:50',arr:'12:39',via:[],dur:'8:49'},
    back:{date:'12.05.',route:'JFK → BER',airline:'Delta',dep:'17:45',arr:'07:55 (+1)',via:[],dur:'8:10'}},
   fast:{price:1952,src:'delta',
    out:{date:'06.05.',route:'BER → JFK',airline:'Delta',dep:'09:50',arr:'12:39',via:[],dur:'8:49'},
    back:{date:'12.05.',route:'JFK → BER',airline:'Delta',dep:'17:45',arr:'07:55 (+1)',via:[],dur:'8:10'}}},
  // Eigener Termin in den Herbstferien, deshalb kein same. Gesucht am 31.12.2026 bei LetsFG als Gabelflug mit höchstens einem Zwischenstopp, 70 Angebote; Expedia kann Gabelflüge über die Schnittstelle nicht suchen.
  // fast: 5.670 € Grundtarif ohne Aufgabegepäck plus 128 €, die LetsFG als Aufpreis für Tarife mit Aufgabegepäck nennt.
  'japan-entschleunigt-herbst':{dates:'09.10.–22.10.2027',asOf:'02.01.2027',
   note:'Termin in den Herbstferien (11.10.–23.10.2027): Abflug am Samstag davor, zurück in Berlin am Freitag, 22.10. Die Flüge für Oktober 2027 sind schon im Verkauf, die Preise sind Angebote von heute. Einen Direktflug von Berlin nach Japan gibt es nicht; die Suche ohne Zwischenstopp fand kein Angebot. Hin- und Rückflug auf einem Ticket, je ein Umstieg in Doha. Die Umsteigezeit nennt die Suche nicht; aus Gesamtdauer und den heutigen Flugzeiten der Flüge ergeben sich gut neun Stunden auf dem Hinweg und rund 1 Std. 45 Min. auf dem Rückweg (eigene Rechnung, der Flugplan für Oktober 2027 kann abweichen). Knapp ist das nicht, und verpasst ihr den Anschluss, bucht die Airline euch um. Wer auf dem Rückweg mehr Luft will: derselbe Preis mit Ankunft um 14:00, dann aber gut acht Stunden Aufenthalt in Doha. Der gewählte Flug startet am Samstagmorgen und landet am Sonntag um 19:10 in Narita, rechtzeitig für die Bahn in die Stadt. Ein Flug für 3.183 € landet erst um 23:55 in Haneda, dann ist die letzte Bahn kaum zu erreichen. Mit Landung um 12:55 in Narita und nur 20 Std. 15 Min. Reisezeit kostet es 3.711 €. Aufgabegepäck ist im Preis. Der schnellste Flug landet um 07:00 und kostet 5.670 € ohne Aufgabegepäck; Tarife mit Aufgabegepäck nennt LetsFG ab 128 € mehr, das ist eingerechnet, der genaue Aufpreis steht erst bei der Buchung fest. Am 02.01.2027 neu abgefragt: Der Flug nach Narita kostet 3.546 €. Den schnellsten habe ich an dem Tag nicht neu geprüft.',
   cheap:{price:3546,src:'letsfg',
    out:{date:'09.10.',route:'BER → NRT',airline:'Qatar Airways',dep:'09:40',arr:'19:10 (+1)',via:['Doha'],dur:'26:30'},
    back:{date:'21.10.',route:'KIX → BER',airline:'Qatar Airways',dep:'18:55',arr:'07:25 (+1)',via:['Doha'],dur:'19:30'}},
   fast:{price:5798,src:'letsfg',
    out:{date:'09.10.',route:'BER → HND',airline:'British Airways',dep:'06:45',arr:'07:00 (+1)',via:['London'],dur:'17:15'},
    back:{date:'21.10.',route:'KIX → BER',airline:'Finnair',dep:'22:15',arr:'08:05 (+1)',via:['Helsinki'],dur:'16:50'}}}
 }
};

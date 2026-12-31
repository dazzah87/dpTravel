// Flugpreise und Flugzeiten je Reise. Hier ändern, dann `npm run build`.
// party: Reisegruppe, mit der die Seiten starten (ages = Alter der Kinder); im Vergleich und im Preisrechner einstellbar.
// searched: Reisegruppe der Flugsuche. Die Preise gelten für sie zusammen, Economy, Hin- und Rückflug;
// für andere Gruppen rechnen die Seiten den Preis je Sitz hoch und kennzeichnen ihn als geschätzt.
// season: Index der Zeile in prices.rows der Reisedatei, deren Reisepreis zum Flugtermin gilt.
// Je Reise zwei Angebote: cheap (günstigstes, das zum Programm passt) und fast (kürzeste Flugzeit).
// extra: nötiger Flug innerhalb der Reise, der nicht im Reisepreis steckt (Preis für die Gruppe der Flugsuche, mit Aufgabegepäck).
// Er zählt zu beiden Angeboten dazu und steht dort als eigene Zeile.
// src: Schlüssel in sources, von dort stammt der Preis des Angebots. approx:true heißt: Preis aus einer anderen Währung umgerechnet und auf 10 € gerundet
// (Expedia nannte US-Dollar, gerechnet mit dem EZB-Kurs vom 29.12.2026: 1 € = 1,0662 US-Dollar). Die Seiten zeigen nur Euro.
module.exports={
 asOf:'30.12.2026, Japan 31.12.2026',sources:{letsfg:['LetsFG','https://letsfg.co/de'],expedia:['Expedia','https://www.expedia.de/']},
 from:'Berlin (BER)',party:{adults:2,ages:[6]},searched:{adults:2,children:1},
 // Sommerferien am Wohnort, für den Abgleich mit den Terminen
 holidays:{label:'Ferien in Berlin',dates:'Osterferien 22.03.–02.04.2027, Sommerferien 01.07.–14.08.2027 (Sommer auch Brandenburg)'},
 trips:{
  'laos-vietnam':{season:1,dates:'10.07.–25.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets. Der Rückflug startet am Abend von Tag 14, weil die Reise an dem Tag erst aus der Halong-Bucht nach Hanoi zurückkommt. Ein Hinflug für 2.736 € (Qatar Airways) käme erst einen Tag später an und ist deshalb nicht gewählt. Die schnellsten Verbindungen ab Berlin sind sehr teuer.',
   cheap:{price:5040,src:'expedia',approx:true,
    out:{date:'10.07.',route:'BER → LPQ',airline:'Thai Airways',dep:'10:45',arr:'12:05 (+1)',via:['Istanbul','Bangkok'],dur:'20:20'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Thai Airways',dep:'20:45',arr:'08:55 (+1)',via:['Bangkok','Frankfurt'],dur:'17:10'}},
   fast:{price:13527,src:'letsfg',
    out:{date:'10.07.',route:'BER → LPQ',airline:'Lufthansa, Thai Airways',dep:'11:45',arr:'12:05 (+1)',via:['Frankfurt','Bangkok'],dur:'19:20'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Vietnam Airlines, Lufthansa',dep:'23:00',arr:'09:55 (+1)',via:['Frankfurt'],dur:'15:55'}}},
  'bali':{season:3,dates:'10.07.–24.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets. Ein durchgehendes Ticket für 3.420 € (Qatar Airways, British Airways) ist günstiger, startet aber schon um 00:35 in der Nacht auf Tag 13; die letzte Hotelnacht in Sanur fiele weg, deshalb ist es nicht gewählt.',
   extra:{label:'Flug Singapur – Denpasar',price:450,src:'letsfg',text:'13.07. SIN → DPS, TransNusa, 10:55 bis 13:30, nonstop, inkl. Aufgabegepäck'},
   cheap:{price:3980,src:'expedia',approx:true,
    out:{date:'10.07.',route:'BER → SIN',airline:'Qatar Airways',dep:'09:40',arr:'08:50 (+1)',via:['Doha'],dur:'17:10'},
    back:{date:'23.07.',route:'DPS → BER',airline:'Emirates, Lufthansa',dep:'19:45',arr:'12:55 (+1)',via:['Dubai','Frankfurt'],dur:'23:10'}},
   fast:{price:6465,src:'letsfg',
    out:{date:'10.07.',route:'BER → SIN',airline:'Lufthansa',dep:'19:50',arr:'16:35 (+1)',via:['München'],dur:'14:45'},
    back:{date:'23.07.',route:'DPS → BER',airline:'Qatar Airways',dep:'09:55',arr:'20:35',via:['Doha'],dur:'16:40'}}},
  // Japan: Hin- und Rückflug auf einem Ticket (Gabelflug), gesucht am 31.12.2026 bei LetsFG; Expedia lieferte an dem Tag keine Antwort
  'japan-10-tage':{season:0,dates:'10.07.–21.07.2027',
   note:'Hin- und Rückflug auf einem Ticket. Das günstigste Angebot landet erst um 23:55 an Tag 1; ihr wärt gegen 1 Uhr nachts im Hotel, und am nächsten Vormittag beginnt die Stadttour. Mit Ankunft am frühen Nachmittag gibt es nur das schnellste Angebot; dessen Preis enthält kein Aufgabegepäck.',
   cheap:{price:3174,src:'letsfg',
    out:{date:'10.07.',route:'BER → HND',airline:'Qatar Airways',dep:'22:30',arr:'23:55 (+1)',via:['Doha'],dur:'18:25'},
    back:{date:'20.07.',route:'KIX → BER',airline:'Qatar Airways',dep:'18:55',arr:'07:25 (+1)',via:['Doha'],dur:'19:30'}},
   fast:{price:4488,src:'letsfg',
    out:{date:'10.07.',route:'BER → HND',airline:'Finnair',dep:'13:50',arr:'13:50 (+1)',via:['Helsinki'],dur:'17:00'},
    back:{date:'20.07.',route:'KIX → BER',airline:'Finnair',dep:'22:15',arr:'08:05 (+1)',via:['Helsinki'],dur:'16:50'}}},
  'japan-12-tage':{season:1,dates:'20.03.–02.04.2027',
   note:'Termin in den Berliner Osterferien (22.03.–02.04.2027), Reisezeit 01.03.–31.05.2027 beim Veranstalter; Flüge und Hotels sind dann deutlich teurer als im Juli. Hin- und Rückflug auf einem Ticket. Der günstigste Flug landet erst um 22:55 an Tag 1: Begrüßung durch die Reiseleitung, Asakusa und das Abendessen fielen weg, oder ihr fliegt einen Tag früher und bucht eine Nacht dazu. Der schnellste landet um 06:50 und passt zum Programm, hat aber kein Aufgabegepäck im Preis. Der Veranstalter nennt für Ostern saisonale Zuschläge, ohne Betrag; die sind hier nicht eingerechnet.',
   cheap:{price:5493,src:'letsfg',
    out:{date:'20.03.',route:'BER → HND',airline:'Japan Airlines',dep:'21:40',arr:'22:55 (+1)',via:['Doha'],dur:'17:15'},
    back:{date:'01.04.',route:'KIX → BER',airline:'Japan Airlines',dep:'22:15',arr:'08:05 (+1)',via:['Helsinki'],dur:'16:50'}},
   fast:{price:7257,src:'letsfg',
    out:{date:'20.03.',route:'BER → HND',airline:'Air France',dep:'06:50',arr:'06:50 (+1)',via:['Paris'],dur:'16:00'},
    back:{date:'01.04.',route:'KIX → BER',airline:'KLM',dep:'11:55',arr:'22:15',via:['Amsterdam'],dur:'17:20'}}},
  // same: dieselben Flüge wie die genannte Reise (eigener Entwurf zum selben Termin)
  'bali-entschleunigt':{same:'bali',
   note:'Dieselben Flüge wie bei B. Der schnellste Rückflug startet um 09:55; damit entfiele der letzte Vormittag am Strand.'}
 }
};

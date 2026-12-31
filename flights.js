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
 asOf:'30.12.2026',sources:{letsfg:['LetsFG','https://letsfg.co/de'],expedia:['Expedia','https://www.expedia.de/']},
 from:'Berlin (BER)',party:{adults:2,ages:[6]},searched:{adults:2,children:1},
 // Sommerferien am Wohnort, für den Abgleich mit den Terminen
 holidays:{label:'Sommerferien in Berlin und Brandenburg',dates:'01.07.–14.08.2027'},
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
  // same: dieselben Flüge wie die genannte Reise (eigener Entwurf zum selben Termin)
  'bali-entschleunigt':{same:'bali',
   note:'Dieselben Flüge wie bei B. Der schnellste Rückflug startet um 09:55; damit entfiele der letzte Vormittag am Strand.'}
 }
};

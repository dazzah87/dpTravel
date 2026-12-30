// Flugpreise und Flugzeiten je Reise. Hier ändern, dann `npm run build`.
// party: Reisegruppe, mit der die Seiten starten (ages = Alter der Kinder); im Vergleich und im Preisrechner einstellbar.
// searched: Reisegruppe der Flugsuche. Die Preise gelten für sie zusammen, Economy, Hin- und Rückflug;
// für andere Gruppen rechnen die Seiten den Preis je Sitz hoch und kennzeichnen ihn als geschätzt.
// season: Index der Zeile in prices.rows der Reisedatei, deren Reisepreis zum Flugtermin gilt.
// Je Reise zwei Angebote: cheap (günstigstes, das zum Programm passt) und fast (kürzeste Flugzeit).
module.exports={
 asOf:'30.12.2026',source:'LetsFG',sourceUrl:'https://letsfg.co/de',
 from:'Berlin (BER)',party:{adults:2,ages:[6]},searched:{adults:2,children:1},
 // Sommerferien am Wohnort, für den Abgleich mit den Terminen
 holidays:{label:'Sommerferien in Berlin und Brandenburg',dates:'01.07.–14.08.2027'},
 trips:{
  'laos-vietnam':{season:1,dates:'10.07.–25.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets. Der Rückflug startet am Abend von Tag 14, weil die Reise an dem Tag erst aus der Halong-Bucht nach Hanoi zurückkommt. Ein Hinflug für 2.736 € (Qatar Airways) käme erst einen Tag später an und ist deshalb nicht gewählt. Die schnellsten Verbindungen ab Berlin sind sehr teuer.',
   cheap:{price:5388,
    out:{date:'10.07.',route:'BER → LPQ',airline:'Thai Airways',dep:'10:45',arr:'12:05 (+1)',via:['Istanbul','Bangkok'],dur:'20:20'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Thai Airways',dep:'20:45',arr:'08:55 (+1)',via:['Bangkok','Frankfurt'],dur:'17:10'}},
   fast:{price:13527,
    out:{date:'10.07.',route:'BER → LPQ',airline:'Lufthansa, Thai Airways',dep:'11:45',arr:'12:05 (+1)',via:['Frankfurt','Bangkok'],dur:'19:20'},
    back:{date:'24.07.',route:'HAN → BER',airline:'Vietnam Airlines, Lufthansa',dep:'23:00',arr:'09:55 (+1)',via:['Frankfurt'],dur:'15:55'}}},
  'bali':{season:3,dates:'10.07.–24.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets. Ein durchgehendes Ticket für 3.420 € (Qatar Airways, British Airways) ist günstiger, startet aber schon um 00:35 in der Nacht auf Tag 13; die letzte Hotelnacht in Sanur fiele weg, deshalb ist es nicht gewählt.',
   cheap:{price:4032,
    out:{date:'10.07.',route:'BER → SIN',airline:'Qatar Airways',dep:'09:40',arr:'08:50 (+1)',via:['Doha'],dur:'17:10'},
    back:{date:'23.07.',route:'DPS → BER',airline:'EVA Air, Austrian',dep:'16:30',arr:'14:20 (+1)',via:['Taipeh','Wien'],dur:'27:50'}},
   fast:{price:6465,
    out:{date:'10.07.',route:'BER → SIN',airline:'Lufthansa',dep:'19:50',arr:'16:35 (+1)',via:['München'],dur:'14:45'},
    back:{date:'23.07.',route:'DPS → BER',airline:'Qatar Airways',dep:'09:55',arr:'20:35',via:['Doha'],dur:'16:40'}}},
  'vietnam':{season:0,dates:'10.07.–25.07.2027',
   note:'Beide Angebote sind durchgehende Tickets. Der günstigste Rückflug dauert mit zwei Umstiegen über 38 Stunden. In die Sommerferien passen die Termine ab 10.07., 17.07. und 24.07.; der Termin 31.07.–15.08. endet am Sonntag vor Schulbeginn, die Termine ab 07.08. und 14.08. liegen in der Schulzeit. Gesucht wurden die Flüge nur für den ersten Termin.',
   cheap:{price:3762,
    out:{date:'10.07.',route:'BER → HAN',airline:'Qatar Airways',dep:'16:30',arr:'18:10 (+1)',via:['Doha','Hongkong'],dur:'20:40'},
    back:{date:'24.07.',route:'DAD → BER',airline:'Qatar Airways',dep:'11:25',arr:'20:35 (+1)',via:['Kuala Lumpur','Doha'],dur:'38:10'}},
   fast:{price:6870,
    out:{date:'10.07.',route:'BER → HAN',airline:'Lufthansa',dep:'10:50',arr:'05:20 (+1)',via:['München'],dur:'13:30'},
    back:{date:'24.07.',route:'DAD → BER',airline:'Vietnam Airlines',dep:'18:40',arr:'09:55 (+1)',via:['Ho-Chi-Minh-Stadt','Frankfurt'],dur:'20:15'}}}
 }
};

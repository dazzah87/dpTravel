// Flugpreise und Flugzeiten je Reise. Hier ändern, dann `npm run build`.
// party: Reisegruppe, mit der die Seiten starten (ages = Alter der Kinder); im Vergleich und im Preisrechner einstellbar.
// searched: Reisegruppe der Flugsuche. Die Preise gelten für sie zusammen, Economy, Hin- und Rückflug;
// für andere Gruppen rechnen die Seiten den Preis je Sitz hoch und kennzeichnen ihn als geschätzt.
// season: Index der Zeile in prices.rows der Reisedatei, deren Reisepreis zum Flugtermin gilt.
// Je Reise zwei Angebote: cheap (günstigstes, das zum Programm passt) und fast (kürzeste Flugzeit).
module.exports={
 asOf:'30.12.2026',source:'LetsFG',sourceUrl:'https://letsfg.co/de',
 from:'Frankfurt (FRA)',party:{adults:2,ages:[9]},searched:{adults:2,children:1},
 trips:{
  'laos-vietnam':{season:1,dates:'10.07.–25.07.2027',
   note:'Hin- und Rückflug als zwei einzelne Tickets. Der Rückflug startet am Abend von Tag 14, weil die Reise an dem Tag erst aus der Halong-Bucht nach Hanoi zurückkommt.',
   cheap:{price:4176,
    out:{date:'10.07.',route:'FRA → LPQ',airline:'Qatar Airways, Bangkok Airways',dep:'09:35',arr:'12:05 (+1)',via:['Doha','Bangkok'],dur:'21:30'},
    back:{date:'24.07.',route:'HAN → FRA',airline:'Thai Airways',dep:'20:45',arr:'06:15 (+1)',via:['Bangkok'],dur:'14:30'}},
   fast:{price:5040,
    out:{date:'10.07.',route:'FRA → LPQ',airline:'Thai Airways',dep:'14:45',arr:'12:05 (+1)',via:['Bangkok'],dur:'16:20'},
    back:{date:'24.07.',route:'HAN → FRA',airline:'Vietnam Airlines',dep:'23:00',arr:'06:00 (+1)',via:[],dur:'12:00'}}},
  'bali':{season:3,dates:'10.07.–24.07.2027',
   note:'Das günstigste Angebot sind zwei einzelne Tickets, der Rückflug startet früh um 08:40. Das schnellste ist ein durchgehendes Ticket.',
   cheap:{price:2697,
    out:{date:'10.07.',route:'FRA → SIN',airline:'China Southern',dep:'12:25',arr:'12:30 (+1)',via:['Guangzhou'],dur:'18:05'},
    back:{date:'23.07.',route:'DPS → FRA',airline:'China Southern',dep:'08:40',arr:'06:50 (+1)',via:['Guangzhou'],dur:'28:10'}},
   fast:{price:4734,
    out:{date:'10.07.',route:'FRA → SIN',airline:'Singapore Airlines',dep:'12:15',arr:'06:50 (+1)',via:[],dur:'12:35'},
    back:{date:'23.07.',route:'DPS → FRA',airline:'Singapore Airlines',dep:'20:00',arr:'07:05 (+1)',via:['Singapur'],dur:'17:05'}}},
  'vietnam':{season:0,dates:'10.07.–25.07.2027',
   note:'Das günstigste Angebot sind zwei einzelne Tickets. Das schnellste ist ein durchgehendes Ticket.',
   cheap:{price:2976,
    out:{date:'10.07.',route:'FRA → HAN',airline:'China Southern',dep:'12:25',arr:'10:05 (+1)',via:['Guangzhou'],dur:'16:40'},
    back:{date:'24.07.',route:'DAD → FRA',airline:'Batik Air Malaysia, Emirates',dep:'12:50',arr:'13:15 (+1)',via:['Kuala Lumpur','Dubai'],dur:'29:25'}},
   fast:{price:4317,
    out:{date:'10.07.',route:'FRA → HAN',airline:'Vietnam Airlines',dep:'13:55',arr:'06:05 (+1)',via:[],dur:'11:10'},
    back:{date:'24.07.',route:'DAD → FRA',airline:'Vietnam Airlines',dep:'18:40',arr:'06:30 (+1)',via:['Ho-Chi-Minh-Stadt'],dur:'16:50'}}}
 }
};

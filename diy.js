// Selbst gebucht: eigene Recherche, was dieselbe Route kostet, wenn ihr alles einzeln bucht.
// Erscheint im Vergleich als hervorgehobene Spalte und als Kasten mit allen Posten. Hier ändern, dann `npm run seiten`.
// party: die Gruppe, für die recherchiert wurde. Für andere Gruppen zeigt der Vergleich keine Zahl, er rechnet nichts hoch.
// Je Reise Gruppen von Posten. est:true heißt geschätzt (kein festes Angebot), src verweist auf sources.
// buffer: Aufschlag auf die Summe für Buchungsgebühren, Kurse und Unvorhergesehenes.
module.exports={
 asOf:'30.12.2026',party:{adults:2,ages:[6]},buffer:0.1,
 fx:'Umgerechnet mit 1 € = 1,082 US-Dollar = 19.899 Rupiah = 1,402 Singapur-Dollar (Banque de France, 11.12.2026)',
 sources:{
  letsfg:['LetsFG, Hotelsuche und Flugsuche','https://letsfg.co/de'],
  fahrer:['Bali Holiday Secrets, Preise für Fahrer mit Auto 2026','https://www.baliholidaysecrets.com/book-private-car-driver/'],
  boot:['12Go, Schnellboote Sanur nach Nusa Lembongan','https://12go.asia/en/ferry/sanur/nusa-lembongan'],
  penida:['Klook, Tagestour Nusa Penida ab Lembongan','https://www.klook.com/activity/164996-penida-island-day-tour-depart-from-lembongan-island/'],
  orchid:['BestPrice Travel, Orchid Trendy Cruise','https://www.bestpricetravel.com/en-en/halong-bay-cruises/orchid-trendy-cruise.html'],
  zug:['Tourism Laos, Fahrpreise der Laos-China-Bahn ab 1. April 2026','https://www.tourismlaos.org/2026/04/01/laos-china-railway-raises-fares-across-all-routes-starting-1-april/'],
  daytrip:['Daytrip, Privattransfer Mai Chau nach Ninh Binh','https://daytrip.com/en/transfers/mai-chau-vn/ninh-binh-vn']
 },
 trips:{
  'laos-vietnam':{
   groups:[
    {label:'Unterkünfte, 12 Nächte',src:'letsfg',items:[
     ['Luang Prabang, 4 Nächte','Vangsavath Hotel, Dreibettzimmer mit Poolblick',283,4.5],
     ['Vientiane, 1 Nacht','Eastin Hotel Vientiane',52,4.7],
     ['Hanoi, 2 Nächte','Ja Cosmo Premier Hotel, Dreibettzimmer',103,4.7],
     ['Mai Chau, 3 Nächte','Mai Chau Lodge, Zimmer mit Bergblick',198,4.6],
     ['Ninh Binh, 2 Nächte','Athena Premier Resort',178,4.6]]},
    {label:'Schiff in der Halong-Bucht, 1 Nacht',est:true,src:'orchid',items:[
     ['Orchid Trendy, 2 Tage','195 US-Dollar je Erwachsenem, Kind 75 %, mit Mahlzeiten und Kajak; Preis ohne Datum, Kabine nicht genannt',496]]},
    {label:'Zug und Flug in Laos',items:[
     ['Zug Luang Prabang nach Vientiane','2. Klasse, 360.000 Kip je Platz; Kinderpreis nicht genannt, voll gerechnet',45,null,'zug'],
     ['Flug Vientiane nach Hanoi','Vietnam Airlines am 16.07.2027, nonstop, mit Aufgabegepäck',462,null,'letsfg']]},
    {label:'Transfers mit Auto und Fahrer',est:true,src:'daytrip',items:[
     ['Vietnam','Flughafen Hanoi, Hanoi nach Mai Chau, weiter nach Ninh Binh, zur Halong-Bucht und zurück zum Flughafen',360],
     ['Laos','Flughafen, Bahnhöfe und Hotels in Luang Prabang und Vientiane',55]]},
    {label:'Ausflüge, Eintritte und örtliche Führer',est:true,items:[
     ['Luang Prabang und Vientiane','Bootsfahrt zu den Pak-Ou-Höhlen, Kuang Si mit Bärenstation, Buddha-Park und Stadtrundgang',280],
     ['Hanoi','Stadtführung, Elektroauto, Wasserpuppentheater, Street-Food-Tour',170],
     ['Mai Chau und Ninh Binh','Radtour, Bambuswanderung, Tanz, Mittagessen bei einer Familie, Bootsfahrt, Thung Nham, Cuc Phuong',250]]}],
   notes:[
    'Der Veranstalter stellt eine durchgehende deutschsprachige Reiseleitung. Selbst gebucht sind hier englischsprachige Führer an einzelnen Tagen gerechnet; das ist der größte Unterschied in der Leistung.',
    'Die Mai Chau Ecolodge aus dem Programm war zum Termin nicht buchbar, gerechnet ist die Mai Chau Lodge. Auch die anderen Hotels sind vergleichbare, nicht dieselben.',
    'Für Ausflüge und Führer gibt es keine einzelne Quelle: Die Beträge sind meine Schätzung aus üblichen Preisen vor Ort.']},
  'bali':{
   groups:[
    {label:'Unterkünfte, 12 Nächte',src:'letsfg',items:[
     ['Singapur, 2 Nächte','Parkroyal Collection Pickering, Schwesterhotel des Hauses im Programm',875,4.6],
     ['Munduk, 2 Nächte','Munduk Moding Plantation, dasselbe Hotel wie im Programm, nicht stornierbar',966,4.9],
     ['Ubud, 3 Nächte','Element by Marriott Bali Ubud',318,4.6],
     ['Nusa Lembongan, 3 Nächte','The Tamarind Resort, nicht stornierbar',955,4.8],
     ['Sanur, 2 Nächte','Maya Sanur Resort & Spa, nicht stornierbar',567,4.8]]},
    {label:'Transfers',est:true,src:'fahrer',items:[
     ['Bali mit Auto und Fahrer','Flughafen nach Munduk, Munduk nach Ubud mit drei Stopps, ein Tag um Ubud, Ubud zum Hafen, Sanur zum Flughafen; Tagespreise 60 bis 83 US-Dollar',305],
     ['Singapur','Taxi zwischen Flughafen und Hotel, hin und zurück',60],
     ['Schnellboot Sanur und Nusa Lembongan','hin und zurück für drei, rund 5 bis 7 US-Dollar je Fahrt',40,null,'boot']]},
    {label:'Ausflüge und Eintritte',est:true,items:[
     ['Tagestour Nusa Penida','privat ab Lembongan mit Boot, Auto und Mittagessen',120,null,'penida'],
     ['Dorfspaziergang bei Ubud','mit Führer, Canang Sari und Mittagessen',110],
     ['Foodie-Tour in Denpasar','geführt, für drei',120],
     ['Eintritte','Ulun Danu, Jatiluwih, Taman Ayun, Tegallalang, Nusa Penida',45]]}],
   notes:[
    'Der Flug von Singapur nach Bali fehlt hier wie beim Veranstalter: Er ist auch dort nicht im Preis.',
    'Die Hotels sind in der Klasse des Programms gewählt und deshalb teuer. Mit einfacheren, gut bewerteten Häusern (Google 4,5 bis 4,9) kämen die Unterkünfte auf rund 1.450 € statt 3.681 €.',
    'Für Dorfspaziergang, Foodie-Tour und Eintritte gibt es keine einzelne Quelle: Die Beträge sind meine Schätzung aus üblichen Preisen vor Ort.']}
 }
};

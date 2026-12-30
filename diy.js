// Selbst gebucht: eigene Recherche, was dieselbe Route kostet, wenn ihr alles einzeln bucht.
// Erscheint im Vergleich als hervorgehobene Spalte und als Kasten mit allen Posten. Hier ändern, dann `npm run seiten`.
// party: die Gruppe, für die recherchiert wurde. Für andere Gruppen zeigt der Vergleich keine Zahl, er rechnet nichts hoch.
// Hotels: dasselbe Haus wie im Programm, sonst gleiche Sterneklasse und gleiche Lage (Strand bleibt Strand, Stadt bleibt Stadt).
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
     ['Luang Prabang, 4 Nächte','My Dream Boutique Resort, wie im Programm',544,4.6],
     ['Vientiane, 1 Nacht','Mintra Hotel, wie im Programm',117,4.5],
     ['Hanoi, 2 Nächte','Soleil Boutique Hotel, wie im Programm',263,4.8],
     ['Mai Chau, 3 Nächte','Mai Chau Mountain View Resort, 4 Sterne, Ersatz für die Ecolodge',332,4.4],
     ['Ninh Binh, 2 Nächte','Le Clos du Fil, wie im Programm',156,4.6]]},
    {label:'Schiff in der Halong-Bucht, 1 Nacht',est:true,src:'orchid',items:[
     ['Orchid Trendy, 2 Tage','195 US-Dollar je Erwachsenem, Kind 75 %; Preis ohne Datum',496]]},
    {label:'Zug und Flug in Laos',items:[
     ['Zug Luang Prabang nach Vientiane','2. Klasse, Kind voll gerechnet',45,null,'zug'],
     ['Flug Vientiane nach Hanoi','Vietnam Airlines, nonstop, mit Gepäck',462,null,'letsfg']]},
    {label:'Transfers mit Auto und Fahrer',est:true,src:'daytrip',items:[
     ['Vietnam','alle Strecken ab und bis Flughafen Hanoi',360],
     ['Laos','Flughäfen, Bahnhöfe, Hotels',55]]},
    {label:'Ausflüge, Eintritte und örtliche Führer',est:true,items:[
     ['Luang Prabang und Vientiane','Pak-Ou-Höhlen, Kuang Si, Buddha-Park, Stadtrundgang',280],
     ['Hanoi','Stadtführung, Wasserpuppentheater, Street-Food-Tour',170],
     ['Mai Chau und Ninh Binh','Radtour, Wanderung, Bootsfahrt, Thung Nham, Cuc Phuong',250]]}],
   notes:[
    'Ohne die durchgehende deutschsprachige Reiseleitung des Veranstalters; gerechnet sind englischsprachige Führer an einzelnen Tagen.',
    'Die Mai Chau Ecolodge war nicht buchbar. Ihre Sterneklasse nennt das Programm nicht.',
    'Ausflüge und Führer sind meine Schätzung aus üblichen Preisen vor Ort. Einige Hotelpreise sind nicht stornierbar.']},
  'bali':{
   groups:[
    {label:'Unterkünfte, 12 Nächte',src:'letsfg',items:[
     ['Singapur, 2 Nächte','Parkroyal Collection Marina Bay, wie im Programm',669,4.5],
     ['Munduk, 2 Nächte','Munduk Moding Plantation, wie im Programm',966,4.9],
     ['Ubud, 3 Nächte','Alaya Resort Ubud, wie im Programm',596,4.7],
     ['Nusa Lembongan, 3 Nächte','Indiana Kenanga, wie im Programm',810,4.5],
     ['Sanur, 2 Nächte','Maya Sanur Resort & Spa, 5 Sterne am Strand, Ersatz für Tandjung Sari',567,4.8]]},
    {label:'Transfers',est:true,src:'fahrer',items:[
     ['Bali mit Auto und Fahrer','alle Strecken und ein Tag um Ubud',305],
     ['Singapur','Taxi Flughafen und Hotel',60],
     ['Schnellboot Sanur und Nusa Lembongan','hin und zurück',40,null,'boot']]},
    {label:'Ausflüge und Eintritte',est:true,items:[
     ['Tagestour Nusa Penida','privat, mit Boot und Auto',120,null,'penida'],
     ['Dorfspaziergang bei Ubud','mit Führer und Mittagessen',110],
     ['Foodie-Tour in Denpasar','geführt',120],
     ['Eintritte','Tempel, Reisterrassen, Nusa Penida',45]]}],
   notes:[
    'Der Flug von Singapur nach Bali fehlt hier wie beim Veranstalter.',
    'Das Tandjung Sari war nicht buchbar.',
    'Dorfspaziergang, Foodie-Tour und Eintritte sind meine Schätzung aus üblichen Preisen vor Ort. Einige Hotelpreise sind nicht stornierbar.']}
 }
};

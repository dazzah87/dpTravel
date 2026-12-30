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
     ['Luang Prabang, 4 Nächte','My Dream Boutique Resort, dasselbe Haus wie im Programm, Familienbungalow mit Gartenblick',544,4.6],
     ['Vientiane, 1 Nacht','Mintra Hotel, dasselbe Haus wie im Programm, Familienzimmer',117,4.5],
     ['Hanoi, 2 Nächte','Soleil Boutique Hotel, dasselbe Haus wie im Programm, nicht stornierbar',263,4.8],
     ['Mai Chau, 3 Nächte','Mai Chau Mountain View Resort, 4 Sterne, Ersatz für die nicht buchbare Mai Chau Ecolodge',332,4.4],
     ['Ninh Binh, 2 Nächte','Le Clos du Fil, dasselbe Haus wie im Programm, nicht stornierbar',156,4.6]]},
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
    'Vier der fünf Hotels sind dieselben wie im Programm, jeweils mit Frühstück. Nur die Mai Chau Ecolodge war zum Termin nicht buchbar; gerechnet ist ein Resort mit 4 Sternen im selben Tal. Welche Sterneklasse der Veranstalter der Ecolodge gibt, steht im Programm nicht.',
    'Für Ausflüge und Führer gibt es keine einzelne Quelle: Die Beträge sind meine Schätzung aus üblichen Preisen vor Ort.']},
  'bali':{
   groups:[
    {label:'Unterkünfte, 12 Nächte',src:'letsfg',items:[
     ['Singapur, 2 Nächte','Parkroyal Collection Marina Bay, dasselbe Haus wie im Programm, nicht stornierbar',669,4.5],
     ['Munduk, 2 Nächte','Munduk Moding Plantation, dasselbe Hotel wie im Programm, nicht stornierbar',966,4.9],
     ['Ubud, 3 Nächte','Alaya Resort Ubud, dasselbe Haus wie im Programm',596,4.7],
     ['Nusa Lembongan, 3 Nächte','Indiana Kenanga, dasselbe Haus wie im Programm, Villa mit Gartenblick direkt am Strand, nicht stornierbar',810,4.5],
     ['Sanur, 2 Nächte','Maya Sanur Resort & Spa, 5 Sterne direkt am Strand, Ersatz für das nicht buchbare Tandjung Sari, nicht stornierbar',567,4.8]]},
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
    'Vier der fünf Hotels sind dieselben wie im Programm, jeweils mit Frühstück. Nur das Tandjung Sari in Sanur war zum Termin nicht buchbar; gerechnet ist ein Strandhotel mit 5 Sternen am selben Strand.',
    'Für Dorfspaziergang, Foodie-Tour und Eintritte gibt es keine einzelne Quelle: Die Beträge sind meine Schätzung aus üblichen Preisen vor Ort.']}
 }
};

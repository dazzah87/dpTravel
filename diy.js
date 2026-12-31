// Selbst gebucht: eigene Recherche, was dieselbe Route kostet, wenn ihr alles einzeln bucht.
// Erscheint im Vergleich als hervorgehobene Spalte und als Kasten mit allen Posten. Hier ändern, dann `npm run seiten`.
// party: die Gruppe, für die recherchiert wurde. Für andere Gruppen zeigt der Vergleich keine Zahl, er rechnet nichts hoch.
// Hotels: dasselbe Haus wie im Programm, sonst gleiche Sterneklasse und gleiche Lage (Strand bleibt Strand, Stadt bleibt Stadt).
// Je Reise Gruppen von Posten. est:true heißt geschätzt (kein festes Angebot), src verweist auf sources.
// Je Posten gilt der günstigste Preis aus LetsFG, Booking.com und Expedia (Japan: nur Booking.com); ein fünfter Wert im Posten nennt die Quelle, wenn sie von der Gruppe abweicht.
// buffer: Aufschlag auf die Summe für Buchungsgebühren, Kurse und Unvorhergesehenes.
module.exports={
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.1,
 // fx: nur zum Nachrechnen, die Seiten zeigen ausschließlich Euro
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar = 19.605 Rupiah = 1,3800 Singapur-Dollar (EZB, 30.12.2026); Japan: 1 € = 173,21 Yen (EZB, 24.12.2026)',
 sources:{
  letsfg:['LetsFG, Hotelsuche und Flugsuche','https://letsfg.co/de'],
  booking:['Booking.com, Hotelsuche','https://www.booking.com/'],
  expedia:['Expedia, Flugsuche','https://www.expedia.de/'],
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
    {label:'Unterkünfte, 12 Nächte',stay:true,src:'letsfg',items:[
     ['Luang Prabang, 4 Nächte','My Dream Boutique Resort, wie im Programm, Preis von Booking.com',472,4.6,'booking'],
     ['Vientiane, 1 Nacht','Mintra Hotel, wie im Programm',65,4.5],
     ['Hanoi, 2 Nächte','Soleil Boutique Hotel, wie im Programm',265,4.8],
     ['Mai Chau, 3 Nächte','Mai Chau Ecolodge, wie im Programm, Preis von Booking.com',341,4.5,'booking'],
     ['Ninh Binh, 2 Nächte','Le Clos du Fil, wie im Programm',156,4.6]]},
    {label:'Schiff in der Halong-Bucht, 1 Nacht',stay:true,est:true,src:'orchid',items:[
     ['Orchid Trendy, 2 Tage','Kind zu 75 % des Erwachsenenpreises; Preis ohne Datum',506]]},
    {label:'Zug und Flug in Laos',items:[
     ['Zug Luang Prabang nach Vientiane','2. Klasse, Kind voll gerechnet',45,null,'zug'],
     ['Flug Vientiane nach Hanoi','Vietnam Airlines, nonstop, mit Gepäck, Preis von Expedia, gerundet',430,null,'expedia']]},
    {label:'Transfers mit Auto und Fahrer',est:true,src:'daytrip',items:[
     ['Vietnam','alle Strecken ab und bis Flughafen Hanoi',360],
     ['Laos','Flughäfen, Bahnhöfe, Hotels',55]]},
    {label:'Ausflüge, Eintritte und örtliche Führer',est:true,items:[
     ['Luang Prabang und Vientiane','Pak-Ou-Höhlen, Kuang Si, Buddha-Park, Stadtrundgang',280],
     ['Hanoi','Stadtführung, Wasserpuppentheater, Street-Food-Tour',170],
     ['Mai Chau und Ninh Binh','Radtour, Wanderung, Bootsfahrt, Thung Nham, Cuc Phuong',250]]}],
   notes:[
    'Ohne die durchgehende deutschsprachige Reiseleitung des Veranstalters; gerechnet sind englischsprachige Führer an einzelnen Tagen.',
    'Ausflüge und Führer sind aus üblichen Preisen vor Ort geschätzt. Einige Hotelpreise sind nicht stornierbar.',
    'Am 31.12.2026 neu abgefragt: alle Hotels, der Flug Vientiane – Hanoi und der Preis des Schiffs. Die Schätzungen für Transfers und Ausflüge und der Zugpreis sind unverändert vom 30.12.2026.']},
  'bali':{
   // swap: anderes Haus als im Programm (for: Name in stays der Reise), s Sterne laut Booking.com, r Bewertung bei Google
   swap:[{for:'Tandjung Sari',place:'Sanur',name:'Maya Sanur Resort & Spa',s:5,r:4.8}],
   groups:[
    {label:'Unterkünfte, 12 Nächte',stay:true,src:'letsfg',items:[
     ['Singapur, 2 Nächte','Parkroyal Collection Marina Bay, wie im Programm',694,4.5],
     ['Munduk, 2 Nächte','Munduk Moding Plantation, wie im Programm',684,4.9],
     ['Ubud, 3 Nächte','Alaya Resort Ubud, wie im Programm',598,4.7],
     ['Nusa Lembongan, 3 Nächte','Indiana Kenanga, wie im Programm',826,4.5],
     ['Sanur, 2 Nächte','Maya Sanur Resort & Spa, 5 Sterne am Strand, Ersatz für Tandjung Sari',523,4.8]]},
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
    'Das Tandjung Sari gibt es bei Booking.com: Der Bungalow für 658 € ist nur für zwei Personen ausgewiesen, der Familienbungalow kostet 1.288 €. Gerechnet ist deshalb weiter das Maya Sanur.',
    'Dorfspaziergang, Foodie-Tour und Eintritte sind aus üblichen Preisen vor Ort geschätzt. Einige Hotelpreise sind nicht stornierbar.',
    'Am 31.12.2026 neu abgefragt: alle Hotels. Das Munduk Moding Plantation ist für diese Nächte deutlich günstiger zu haben als am Vortag (Luxury Suite mit Frühstück, nicht stornierbar; stornierbar 720 €). Die Schätzungen für Transfers und Ausflüge sind unverändert vom 30.12.2026.']},
  'japan-12-tage':{
   groups:[
    {label:'Unterkünfte, 11 Nächte',stay:true,src:'booking',items:[
     ['Tokio, 3 Nächte','Tokyo Bay Ariake Washington Hotel, wie im Programm; the b asakusa kostet 762 €',957],
     ['Kawaguchi-See, 1 Nacht','Fuji View Hotel, wie im Programm',477],
     ['Kyoto, 3 Nächte','Keio Prelia Hotel Kyoto Karasuma Gojo, wie im Programm',1211],
     ['Himeji, 1 Nacht','Hotel Monterey Himeji, wie im Programm',289],
     ['Hiroshima, 2 Nächte','Mitsui Garden Hotel Hiroshima, wie im Programm',322],
     ['Osaka, 1 Nacht','Cross Hotel Osaka, wie im Programm',603]]},
    {label:'Shinkansen und Fahrer',est:true,items:[
     ['Fünf Fahrten im Shinkansen','Tokio bis Osaka über Kyoto, Himeji und Hiroshima, reservierte Plätze, rund 40.000 Yen je Erwachsenem, Kind die Hälfte',580],
     ['Fahrer am Fuji','Tag 4 ganztägig, Tag 5 zum Bahnhof',580],
     ['Nahverkehr, Flughafenbahn und Fähre nach Miyajima','alle Tage',120]]},
    {label:'Führung, Eintritte und Essen',est:true,items:[
     ['Reiseleitung am ersten Tag','Abholung am Flughafen und Nachmittag in Asakusa',230],
     ['Eintritte laut Programm','Museen, Samurai-Park, Burg Himeji, Gärten, Aquarium, Aussichtsplattform',200],
     ['Drei Abendessen','Tag 1, 4 und 9, wie beim Veranstalter',150],
     ['Frühstück an 11 Tagen','falls es nicht im Zimmerpreis steckt: Bäckerei, Café oder Supermarkt, rund 2.500 Yen am Tag für drei; im Hotel teurer',159]]}],
   notes:[
    'Die Hotelpreise stammen von Booking.com für zwei Erwachsene und ein Kind; ob Frühstück enthalten ist, zeigt die Suche nicht. Beim Veranstalter ist es dabei; hier ist es deshalb als eigener, geschätzter Posten gerechnet. Gesucht für 21.03. bis 01.04.2027, also zur Kirschblüte und in den Osterferien: Dieselben Häuser kosteten im Juli zusammen 1.844 € statt 3.859 €.',
    'Bahn, Fahrer, Führung, Eintritte und Essen sind aus üblichen Preisen geschätzt, kein Posten davon ist ein festes Angebot.']}
 }
};

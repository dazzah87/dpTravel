// Wetter im Reisemonat je Station: langjährige Mittelwerte, keine Vorhersage. Hier ändern, dann `npm run seiten`.
// month: Monat des Flugtermins aus flights.js; eine Reise mit anderem Termin trägt ihr eigenes month. Je Station: hi/lo = mittlere Tageshöchst- und Tiefsttemperatur in °C,
// mm = Regen im Monat, rd = Tage mit Regen im Monat, src = Schlüssel in sources.
// est:true heißt: für den Ort selbst gibt es keine Messreihe, die Werte stammen vom nächsten Ort mit Daten (near).
// Die Quellen zählen Regentage unterschiedlich (ab 0,2 oder ab 1 mm, teils ohne Angabe); die Zahlen sind deshalb nur grob vergleichbar.
module.exports={
 asOf:'31.12.2026',month:'Juli',
 sources:{
  lp:['Wikipedia, Klimatabelle Luang Prabang (dort: WMO, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Luang_Prabang'],
  vte:['Wikipedia, Klimatabelle Vientiane (dort: WMO und DWD, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Vientiane'],
  han:['Wikipedia, Klimatabelle Hanoi, Station Láng (dort: WMO und Vietnam Institute for Building Science and Technology)','https://en.wikipedia.org/wiki/Hanoi'],
  mc:['Wikipedia, Klimatabelle Mai Châu (dort: Vietnam Institute for Building Science and Technology, Zeitraum nicht genannt)','https://en.wikipedia.org/wiki/Mai_Châu_district'],
  nb:['Climates to Travel, Ninh Binh (Zeitraum nicht genannt)','https://climatestotravel.com/climate/vietnam/ninh-binh'],
  hl:['Wikipedia, Klimatabelle Hạ Long, Station Bãi Cháy (dort: Vietnam Institute for Building Science and Technology, Zeitraum nicht genannt)','https://en.wikipedia.org/wiki/Hạ_Long'],
  sin:['Wikipedia, Klima von Singapur (Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_Singapore'],
  cand:['Climate-Data.org, Candikuning (Modelldaten 1991–2021)','https://en.climate-data.org/asia/indonesia/bali/candikuning-608634/'],
  ubud:['Climate-Data.org, Ubud (Modelldaten 1991–2021)','https://en.climate-data.org/asia/indonesia/bali/ubud-977880/'],
  dps:['Wikipedia, Klimatabelle Denpasar, Flughafen Ngurah Rai (Mittel 1991–2020)','https://en.wikipedia.org/wiki/Denpasar'],
  tyo:['Wikipedia, Klimatabelle Tokio, Station Kitanomaru-Park (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Tokyo'],
  kawa:['Wikipedia, Klimatabelle Kawaguchiko (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Fujikawaguchiko'],
  kyo:['Wikipedia, Klimatabelle Kyoto (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Kyoto'],
  osa:['Wikipedia, Klimatabelle Osaka (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Osaka'],
  him:['Wikipedia, Klimatabelle Himeji (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Himeji'],
  hir:['Wikipedia, Klimatabelle Hiroshima (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Hiroshima'],
  par:['Wikipedia, Klimatabelle Paris (Parc Montsouris, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Paris'],
  nyc:['Wikipedia, Klima von New York, Station Central Park (dort: NOAA, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_New_York_City'],
  jmaTc:['Japan Meteorological Agency, Taifune je Monat (Mittel 1991–2020)','https://www.data.jma.go.jp/cpd/longfcst/en/tourist_tc.html'],
  koyo:['Japan Guide, wann sich das Laub färbt','https://www.japan-guide.com/e/e2014_when.html'],
  aaJapan:['Auswärtiges Amt, Japan: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032'],
  aaLaos:['Auswärtiges Amt, Laos: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/laos-node/laossicherheit/201048'],
  aaVietnam:['Auswärtiges Amt, Vietnam: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit/217274'],
  aaIndonesien:['Auswärtiges Amt, Indonesien: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/service/laender/indonesien-node/indonesiensicherheit-212396']
 },
 trips:{
  'laos-vietnam':{
   season:'Regenzeit',
   stations:[
    {n:'Luang Prabang',days:'Tag 1 bis 5',hi:32.2,lo:24.0,mm:283,rd:20,src:'lp'},
    {n:'Vientiane',days:'Tag 5 und 6',hi:31.8,lo:25.3,mm:300,rd:20,src:'vte'},
    {n:'Hanoi',days:'Tag 6 bis 8',hi:33.1,lo:26.3,mm:254,rd:16,src:'han'},
    {n:'Mai Chau',days:'Tag 8 bis 11',hi:31.4,lo:23.0,mm:316,rd:19,src:'mc'},
    {n:'Ninh Binh',days:'Tag 11 bis 13',hi:32.8,lo:26.5,mm:225,rd:13,src:'nb'},
    {n:'Halong-Bucht',days:'Tag 13 und 14',hi:31.7,lo:26.2,mm:364,rd:17,src:'hl'}],
   notes:[
    {t:'Laos: Regenzeit von Mai bis November. Regen kann Überschwemmungen und Erdrutsche auslösen, vor allem am Mekong und in den Bergen.',src:'aaLaos'},
    {t:'Nordvietnam: Regenzeit von Juni bis September, mit Überschwemmungen und Erdrutschen; Hanoi ist am Roten Fluss regelmäßig betroffen. Taifune treten in Vietnam vor allem zwischen Juni und November auf.',src:'aaVietnam'},
    {t:'Für die Küste um Ninh Binh nennt die Klimaquelle Taifune von Ende Mai bis Anfang November, am häufigsten von Juli bis Oktober. Fragt den Veranstalter, was gilt, wenn die Nacht auf dem Schiff in der Halong-Bucht wegen Sturm ausfällt.',src:'nb'}]},
  'bali':{
   season:'Trockenzeit auf Bali',
   stations:[
    {n:'Singapur',days:'Tag 1 bis 3',hi:31.4,lo:25.4,mm:147,rd:14,src:'sin'},
    {n:'Munduk',days:'Tag 3 bis 5',hi:24.7,lo:17.9,mm:61,rd:9,src:'cand',est:true,near:'Candikuning, Bergort am Bratan-See östlich von Munduk'},
    {n:'Ubud',days:'Tag 5 bis 8',hi:27.1,lo:22.4,mm:63,rd:11,src:'ubud'},
    {n:'Nusa Lembongan',days:'Tag 8 bis 11',hi:29.0,lo:24.1,mm:30,rd:3,src:'dps',est:true,near:'Flughafen Denpasar, rund 30 km westlich'},
    {n:'Sanur',days:'Tag 11 bis 13',hi:29.0,lo:24.1,mm:30,rd:3,src:'dps',est:true,near:'Flughafen Denpasar, rund 12 km südwestlich'}],
   notes:[
    {t:'Indonesien: Die Monsunregenzeit dauert in weiten Teilen des Landes ungefähr von November bis März. Der Juli liegt außerhalb.',src:'aaIndonesien'},
    {t:'In Singapur regnet es das ganze Jahr; die beiden Tage dort sind die regenreichsten der Reise. In den Bergen um Munduk ist es deutlich kühler als an der Küste, vor allem nachts.'}]},
  'japan-12-tage':{
   month:'März',season:'Frühling, kühl, Zeit der Kirschblüte',
   stations:[
    {n:'Tokio',days:'Tag 1 bis 4',hi:14.2,lo:5.0,mm:116,rd:10,src:'tyo'},
    {n:'Kawaguchi-See',days:'Tag 4 und 5',hi:10.5,lo:-1.3,mm:108,rd:10,src:'kawa'},
    {n:'Kyoto',days:'Tag 5 bis 8',hi:14.1,lo:4.3,mm:106,rd:11,src:'kyo'},
    {n:'Himeji',days:'Tag 8 und 9',hi:13.8,lo:3.2,mm:92,rd:9,src:'him'},
    {n:'Hiroshima',days:'Tag 9 bis 11',hi:14.5,lo:5.1,mm:118,rd:11,src:'hir'},
    {n:'Osaka',days:'Tag 11 und 12',hi:14.2,lo:6.0,mm:103,rd:10,src:'osa'}],
   notes:[
    {t:'Die Werte sind Mittel für den ganzen März. Die Reise liegt am Monatsende und reicht bis zum 1. April, es dürfte also eher etwas wärmer sein. Am Kawaguchi-See friert es nachts noch, dort fällt im März im Mittel 20 cm Schnee.'},
    {t:'Die Kirschblüte beginnt in Tokio, Kyoto, Osaka und Hiroshima meist in der letzten Märzwoche; das ist eigenes Wissen und von Jahr zu Jahr um bis zu zwei Wochen verschoben. Dann sind Sehenswürdigkeiten und Hotels besonders voll. Schiff und Seilbahn am Fuji sind laut Anbieter wetterabhängig.'}]},
  // Eigener Entwurf mit eigenem Termin: eigener Monat und eigene Stationen; im Vergleich steht er als eigener Kasten neben der Reise aus basis
  'japan-entschleunigt-herbst':{
   month:'Oktober',season:'Herbst, mild, vor der Laubfärbung',
   stations:[
    {n:'Tokio',days:'Tag 1 bis 6',hi:22.0,lo:14.8,mm:235,rd:12,src:'tyo'},
    {n:'Kawaguchi-See',days:'Tag 4, Ausflug',hi:18.3,lo:8.7,mm:230,rd:11,src:'kawa'},
    {n:'Kyoto',days:'Tag 6 bis 10',hi:23.4,lo:14.4,mm:143,rd:9,src:'kyo'},
    {n:'Himeji',days:'Tag 10, Halt',hi:23.1,lo:13.4,mm:109,rd:8,src:'him'},
    {n:'Osaka',days:'Tag 10 bis 12',hi:23.7,lo:16.0,mm:136,rd:9,src:'osa'}],
   notes:[
    {t:'Die Werte sind Mittel für den ganzen Oktober. Der Monat ist in Tokio und am Kawaguchi-See regenreich; ein Teil davon kommt von Taifunen und ihren Ausläufern.'},
    {t:'Taifune: Im Mittel der Jahre 1991 bis 2020 nähern sich im Oktober 1,7 Taifune Japan, 0,9 davon den Hauptinseln, 0,3 ziehen an Land. Im September sind es 3,3, 1,9 und 1,0.',src:'jmaTc'},
    {t:'Das Herbstlaub färbt sich Mitte Oktober erst in den Bergen; Tokio und Kyoto sind in der zweiten Novemberhälfte so weit.',src:'koyo'}]},
  // Eigenständiger Entwurf: Termin 27.04.–04.05., Werte für April; der Mai steht in der Anmerkung
  // Werte von der Paris-Seite (trips/paris.js, Kasten zum Termin) übernommen, dort auf ganze Grad gerundet
  paris:{
   month:'März',season:'Vorfrühling, kühl',
   stations:[
    {n:'Paris, Parc Montsouris',days:'Tag 2 bis 5',hi:13,lo:6,mm:45,rd:10,src:'par'}],
   notes:[
    {t:'Die Werte sind auf ganze Grad gerundet, wie auf der Seite der Reise. Im März scheint die Sonne in Paris rund 135 Stunden.'}]},
  'new-york':{
   month:'April',season:'Frühling, mild',
   stations:[
    {n:'New York, Central Park',days:'Tag 1 bis 7',hi:16.6,lo:7.5,mm:104,rd:11,src:'nyc'}],
   notes:[
    {t:'Die Werte sind Mittel für den ganzen April. Die Reise liegt am Monatsende und reicht bis zum 3. Mai, es dürfte also eher wärmer sein: Im Mai sind es im Mittel 22 Grad am Tag und 13 in der Nacht, bei 101 mm Regen an 12 Tagen.'}]}
 }
};

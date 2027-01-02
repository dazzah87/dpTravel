// Wetter im Reisemonat je Station: langjährige Mittelwerte, keine Vorhersage. Hier ändern, dann `npm run seiten`.
// month: Monat des Flugtermins aus flights.js; eine Reise mit anderem Termin trägt ihr eigenes month. Je Station: hi/lo = mittlere Tageshöchst- und Tiefsttemperatur in °C,
// mm = Regen im Monat, rd = Tage mit Regen im Monat, src = Schlüssel in sources.
// est:true heißt: für den Ort selbst gibt es keine Messreihe, die Werte stammen vom nächsten Ort mit Daten (near).
// Die Quellen zählen Regentage unterschiedlich (ab 0,2 oder ab 1 mm, teils ohne Angabe); die Zahlen sind deshalb nur grob vergleichbar.
module.exports={
 asOf:'31.12.2026',month:'Mai',
 sources:{
  tyo:['Wikipedia, Klimatabelle Tokio, Station Kitanomaru-Park (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Tokyo'],
  kyo:['Wikipedia, Klimatabelle Kyoto (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Kyoto'],
  osa:['Wikipedia, Klimatabelle Osaka (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Osaka'],
  him:['Wikipedia, Klimatabelle Himeji (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Himeji'],
  par:['Wikipedia, Klimatabelle Paris (Parc Montsouris, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Paris'],
  nyc:['Wikipedia, Klima von New York, Station Central Park (dort: NOAA, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Climate_of_New_York_City'],
  jmaTc:['Japan Meteorological Agency, Taifune je Monat (Mittel 1991–2020)','https://www.data.jma.go.jp/cpd/longfcst/en/tourist_tc.html'],
  koyo:['Japan Guide, wann sich das Laub färbt','https://www.japan-guide.com/e/e2014_when.html'],
  aaJapan:['Auswärtiges Amt, Japan: Reise- und Sicherheitshinweise','https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032'],
 },
 trips:{
  // Eigener Entwurf mit eigenem Termin: eigener Monat und eigene Stationen
  'japan-entschleunigt-herbst':{
   month:'Oktober',season:'Herbst, mild, vor der Laubfärbung',
   stations:[
    {n:'Tokio',days:'Tag 1 bis 5',hi:22.0,lo:14.8,mm:235,rd:12,src:'tyo'},
    {n:'Kyoto',days:'Tag 6 bis 10',hi:23.4,lo:14.4,mm:143,rd:9,src:'kyo'},
    {n:'Himeji',days:'Tag 10, Halt',hi:23.1,lo:13.4,mm:109,rd:8,src:'him'},
    {n:'Osaka',days:'Tag 10 bis 12',hi:23.7,lo:16.0,mm:136,rd:9,src:'osa'}],
   notes:[
    {t:'Die Werte sind Mittel für den ganzen Oktober. Der Monat ist in Tokio regenreich; ein Teil davon kommt von Taifunen und ihren Ausläufern. Für Hakone (Tag 5 und 6) habe ich keine Messreihe; in den Bergen dort ist es einige Grad kühler als in Tokio (eigenes Wissen).'},
    {t:'Taifune: Im Mittel der Jahre 1991 bis 2020 nähern sich im Oktober 1,7 Taifune Japan, 0,9 davon den Hauptinseln, 0,3 ziehen an Land. Im September sind es 3,3, 1,9 und 1,0.',src:'jmaTc'},
    {t:'Das Herbstlaub färbt sich Mitte Oktober erst in den Bergen; Tokio und Kyoto sind in der zweiten Novemberhälfte so weit.',src:'koyo'}]},
  // Eigenständiger Entwurf: New York 05.05.–13.05., Werte für Mai
  // Werte von der Paris-Seite (trips/paris.js, Kasten zum Termin) übernommen, dort auf ganze Grad gerundet
  paris:{
   month:'März',season:'Vorfrühling, kühl',
   stations:[
    {n:'Paris, Parc Montsouris',days:'Tag 1 bis 4',hi:13,lo:6,mm:45,rd:10,src:'par'}],
   notes:[
    {t:'Die Werte sind auf ganze Grad gerundet, wie auf der Seite der Reise. Im März scheint die Sonne in Paris rund 135 Stunden.'}]},
  'new-york':{
   month:'Mai',season:'Frühling, warm',
   stations:[
    {n:'New York, Central Park',days:'Tag 1 bis 7',hi:21.9,lo:12.8,mm:101,rd:12,src:'nyc'}],
   notes:[
    {t:'Die Werte sind Mittel für den ganzen Mai. Die Reise liegt in der ersten Monatshälfte, es dürfte also eher etwas kühler sein: Im April sind es im Mittel 17 Grad am Tag und 8 in der Nacht.'}]}
 }
};

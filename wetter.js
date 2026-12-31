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
  oda:['Wikipedia, Klimatabelle Odawara (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Odawara'],
  kawa:['Wikipedia, Klimatabelle Kawaguchiko (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Fujikawaguchiko'],
  kyo:['Wikipedia, Klimatabelle Kyoto (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Kyoto'],
  nara:['Wikipedia, Klimatabelle Nara (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Nara_(city)'],
  osa:['Wikipedia, Klimatabelle Osaka (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Osaka'],
  him:['Wikipedia, Klimatabelle Himeji (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Himeji'],
  hir:['Wikipedia, Klimatabelle Hiroshima (dort: Japan Meteorological Agency, Mittel 1991–2020)','https://en.wikipedia.org/wiki/Hiroshima'],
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
  'japan-10-tage':{
   season:'Hochsommer, feucht und heiß',
   stations:[
    {n:'Tokio',days:'Tag 1 bis 4',hi:29.9,lo:22.4,mm:156,rd:12,src:'tyo'},
    {n:'Hakone',days:'Tag 4 und 5',hi:29.0,lo:22.0,mm:216,rd:12,src:'oda',est:true,near:'Odawara am Fuß der Berge; in Hakone selbst ist es einige Grad kühler'},
    {n:'Kyoto',days:'Tag 5 bis 8',hi:32.0,lo:23.6,mm:224,rd:13,src:'kyo'},
    {n:'Nara',days:'Tag 7',hi:31.3,lo:22.2,mm:174,rd:12,src:'nara'},
    {n:'Osaka',days:'Tag 8 bis 10',hi:31.8,lo:24.6,mm:174,rd:11,src:'osa'}],
   notes:[
    {t:'Japan: Die Sommer sind feucht-heiß. Süd- und Westjapan werden im Spätsommer häufig von Taifunen getroffen.',src:'aaJapan'},
    {t:'Bis etwa Mitte oder Ende Juli dauert in Zentraljapan meist noch die Regenzeit; das ist eigenes Wissen, das Auswärtige Amt nennt sie nicht. Den Fuji seht ihr in Hakone nur bei klarer Sicht, im Juli ist er oft in Wolken.'}]},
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
    {t:'Die Kirschblüte beginnt in Tokio, Kyoto, Osaka und Hiroshima meist in der letzten Märzwoche; das ist eigenes Wissen und von Jahr zu Jahr um bis zu zwei Wochen verschoben. Dann sind Sehenswürdigkeiten und Hotels besonders voll. Schiff und Seilbahn am Fuji sind laut Anbieter wetterabhängig.'}]}
 }
};

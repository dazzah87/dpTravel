// Feste Nebenkosten: Gebühren für Einreise und Visa, die sicher zum Endpreis (Reisepreis und Flüge) dazukommen. Hier ändern, dann `npm run seiten`.
// Der Vergleich zeigt sie als eigene Zeile unter dem Endpreis; der Endpreis selbst bleibt Reisepreis plus Flüge.
// Hier stehen nur amtlich feste Beträge (Daryl, 31.12.2026). Geschätztes wie Essen oder Trinkgeld gehört nicht hinein;
// der Vergleich nennt es nur als nicht enthalten. Eine Auslandskrankenversicherung haben alle Reisenden schon, der Reiserücktritt ist freiwillig.
// Je Reise: visa.eur = Euro je Person (auch je Kind), umgerechnet und gerundet; text und src (Schlüssel in sources) erscheinen im Vergleich.
const USD=1.0662,IDR=19899; // 1 € = 1,0662 US-Dollar (EZB, 29.12.2026, wie in flights.js) = 19.899 Rupiah (Banque de France, 11.12.2026, wie in diy.js)
const usd=n=>Math.round(n/USD),idr=n=>Math.round(n/IDR);
module.exports={
 asOf:'31.12.2026',
 fx:'Umgerechnet mit 1 € = 1,0662 US-Dollar (EZB, 29.12.2026) = 19.899 Rupiah (Banque de France, 11.12.2026)',
 sources:{
  aaLaos:['Auswärtiges Amt, Laos','https://www.auswaertiges-amt.de/de/service/laender/laos-node/laossicherheit/201048'],
  aaVietnam:['Auswärtiges Amt, Vietnam','https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit/217274'],
  aaIndonesien:['Auswärtiges Amt, Indonesien','https://www.auswaertiges-amt.de/de/service/laender/indonesien-node/indonesiensicherheit-212396'],
  aaSingapur:['Auswärtiges Amt, Singapur','https://www.auswaertiges-amt.de/de/service/laender/singapur-node/singapursicherheit-225412'],
  aaJapan:['Auswärtiges Amt, Japan','https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032']
 },
 trips:{
  'laos-vietnam':{
   visa:{eur:usd(50),text:'Laos: E-Visum für 50 US-Dollar je Person; für Kinder ist keine Ermäßigung genannt, das Kind ist voll gerechnet. Bei der Einreise am Flughafen kostet das Visum 40 US-Dollar. Vietnam: bis 45 Tage ohne Visum.',src:['aaLaos','aaVietnam']}},
  'bali':{
   visa:{eur:idr(500000)+idr(150000),text:'Indonesien: Visum bei der Einreise für 500.000 Rupiah und Touristenabgabe für Bali von 150.000 Rupiah, beides je Person. Ob Kinder weniger zahlen, steht dort nicht; das Kind ist voll gerechnet. Singapur: bis 90 Tage ohne Visum.',src:['aaIndonesien','aaSingapur']}},
  'japan-10-tage':{
   visa:{eur:0,text:'Japan: bis 90 Tage ohne Visum, Gebühren für die Einreise nennt das Auswärtige Amt nicht. Dazu kommen vor Ort Übernachtungssteuern und die Onsen-Abgabe; der Anbieter nennt sie als nicht enthalten. Sie hängen vom Zimmerpreis ab, sind meist wenige Euro je Nacht und stehen deshalb nicht in der Rechnung.',src:['aaJapan']}},
  'japan-12-tage':{
   visa:{eur:0,text:'Japan: bis 90 Tage ohne Visum, Gebühren für die Einreise nennt das Auswärtige Amt nicht. Ob Übernachtungssteuern im Reisepreis stecken, sagt der Anbieter bei dieser Reise nicht; sie hängen vom Zimmerpreis ab und stehen deshalb nicht in der Rechnung.',src:['aaJapan']}}
 }
};

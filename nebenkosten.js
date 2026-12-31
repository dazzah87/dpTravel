// Feste Nebenkosten: Gebühren für Einreise und Visa, die sicher zum Endpreis (Reisepreis und Flüge) dazukommen. Hier ändern, dann `npm run seiten`.
// Der Vergleich zeigt sie als eigene Zeile unter dem Endpreis; der Endpreis selbst bleibt Reisepreis plus Flüge.
// Hier stehen nur amtlich feste Beträge (Daryl, 31.12.2026). Geschätztes wie Essen oder Trinkgeld gehört nicht hinein;
// der Vergleich nennt es nur als nicht enthalten. Eine Auslandskrankenversicherung haben alle Reisenden schon, der Reiserücktritt ist freiwillig.
// Je Reise: visa.eur = Euro je Person (auch je Kind), umgerechnet und gerundet; text und src (Schlüssel in sources) erscheinen im Vergleich und im Endpreis der Einzelseite.
// agency: Zusatz, der nur für die Reise des Veranstalters gilt; eigene Entwürfe mit dieser Reise als basis zeigen ihn nicht.
const USD=1.0597,IDR=19605; // 1 € = 1,0597 US-Dollar = 19.605 Rupiah (EZB, 30.12.2026, wie in flights.js und diy.js)
const usd=n=>Math.round(n/USD),idr=n=>Math.round(n/IDR);
module.exports={
 asOf:'31.12.2026',
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar = 19.605 Rupiah (EZB, 30.12.2026)',
 sources:{
  aaLaos:['Auswärtiges Amt, Laos','https://www.auswaertiges-amt.de/de/service/laender/laos-node/laossicherheit/201048'],
  aaThailand:['Auswärtiges Amt, Thailand','https://www.auswaertiges-amt.de/de/reiseundsicherheit/thailandsicherheit-201558'],
  aaVietnam:['Auswärtiges Amt, Vietnam','https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit/217274'],
  aaIndonesien:['Auswärtiges Amt, Indonesien','https://www.auswaertiges-amt.de/de/service/laender/indonesien-node/indonesiensicherheit-212396'],
  aaSingapur:['Auswärtiges Amt, Singapur','https://www.auswaertiges-amt.de/de/service/laender/singapur-node/singapursicherheit-225412'],
  aaJapan:['Auswärtiges Amt, Japan','https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032'],
  aaUsa:['Auswärtiges Amt, USA','https://www.auswaertiges-amt.de/de/service/laender/usa-node/usa-reisehinweise-201382'],
  estaFee:['Federal Register, Gebühren des US-Heimatschutzministeriums ab 16.10.2026','https://www.federalregister.gov/documents/2026/10/01/2026-20185/certain-dhs-immigration-related-fees-required-by-hr-1-fiscal-year-2027-adjustments-for-inflation']
 },
 trips:{
  'laos-vietnam':{
   visa:{eur:usd(50),what:'E-Visum für Laos; Vietnam und Thailand ohne Gebühr',text:'Laos: E-Visum für 50 US-Dollar je Person; für Kinder ist keine Ermäßigung genannt, das Kind ist voll gerechnet. Bei der Einreise am Flughafen kostet das Visum 40 US-Dollar. Vietnam: bis 45 Tage ohne Visum. Thailand, für die Nacht in Bangkok auf dem Hinweg: bis 30 Tage ohne Visum und ohne Gebühr; die kostenlose digitale Einreisekarte füllt ihr vorher online aus.',src:['aaLaos','aaVietnam','aaThailand']}},
  'bali':{
   visa:{eur:idr(500000)+idr(150000),what:'Visum bei der Einreise und Touristenabgabe für Bali',text:'Indonesien: Visum bei der Einreise für 500.000 Rupiah und Touristenabgabe für Bali von 150.000 Rupiah, beides je Person. Ob Kinder weniger zahlen, steht dort nicht; das Kind ist voll gerechnet. Singapur: bis 90 Tage ohne Visum.',src:['aaIndonesien','aaSingapur']}},
  'japan-12-tage':{
   visa:{eur:0,what:'Japan: kein Visum nötig, keine Gebühr',text:'Japan: bis 90 Tage ohne Visum, Gebühren für die Einreise nennt das Auswärtige Amt nicht.',agency:'Ob Übernachtungssteuern im Reisepreis stecken, sagt der Anbieter bei dieser Reise nicht; sie hängen vom Zimmerpreis ab und stehen deshalb nicht in der Rechnung.',src:['aaJapan']}},
  // ESTA: 40,62 US-Dollar seit 16.10.2026. Das Auswärtige Amt nennt nur die Gebührenpflicht; den Betrag nennt die Bekanntmachung im Federal Register (dort selbst nicht abrufbar, Betrag aus Berichten darüber).
  'new-york':{
   visa:{eur:usd(40.62),what:'ESTA, die elektronische Einreisegenehmigung für die USA',fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',text:'USA: Einreise ohne Visum nur mit der elektronischen Genehmigung ESTA, 40,62 US-Dollar je Person, auch für das Kind. Sie gilt zwei Jahre und für mehrere Einreisen. Jeder braucht einen eigenen elektronischen Reisepass. Den Betrag konnte ich in der amtlichen Bekanntmachung nicht selbst nachlesen, er stammt aus Berichten darüber.',src:['aaUsa','estaFee']}}
 }
};

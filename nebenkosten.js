// Feste Nebenkosten: Gebühren für Einreise und Visa, die sicher zum Endpreis (Reisepreis und Flüge) dazukommen. Hier ändern, dann `npm run seiten`.
// Der Vergleich zeigt sie als eigene Zeile unter dem Endpreis; der Endpreis selbst bleibt Reisepreis plus Flüge.
// Hier stehen nur amtlich feste Beträge (Daryl, 31.12.2026). Geschätztes wie Essen oder Trinkgeld gehört nicht hinein;
// der Vergleich nennt es nur als nicht enthalten. Eine Auslandskrankenversicherung haben alle Reisenden schon, der Reiserücktritt ist freiwillig.
// Je Reise: visa.eur = Euro je Person (auch je Kind), umgerechnet und gerundet; text und src (Schlüssel in sources) erscheinen im Vergleich und im Endpreis der Einzelseite.
// agency: Zusatz, der nur für die Reise des Veranstalters gilt; eigene Entwürfe mit dieser Reise als basis zeigen ihn nicht.
const USD=1.0597; // 1 € = 1,0597 US-Dollar (EZB, 30.12.2026, wie in flights.js)
const usd=n=>Math.round(n/USD);
module.exports={
 asOf:'31.12.2026',
 fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',
 sources:{
  aaJapan:['Auswärtiges Amt, Japan','https://www.auswaertiges-amt.de/de/reiseundsicherheit/japansicherheit-213032'],
  aaUsa:['Auswärtiges Amt, USA','https://www.auswaertiges-amt.de/de/service/laender/usa-node/usa-reisehinweise-201382'],
  estaFee:['Federal Register, Gebühren des US-Heimatschutzministeriums ab 16.10.2026','https://www.federalregister.gov/documents/2026/10/01/2026-20185/certain-dhs-immigration-related-fees-required-by-hr-1-fiscal-year-2027-adjustments-for-inflation']
 },
 trips:{
  'japan-entschleunigt-herbst':{
   visa:{eur:0,what:'Japan: kein Visum nötig, keine Gebühr',text:'Japan: bis 90 Tage ohne Visum, Gebühren für die Einreise nennt das Auswärtige Amt nicht.',src:['aaJapan']}},
  // ESTA: 40,62 US-Dollar seit 16.10.2026. Das Auswärtige Amt nennt nur die Gebührenpflicht; den Betrag nennt die Bekanntmachung im Federal Register (dort selbst nicht abrufbar, Betrag aus Berichten darüber).
  'new-york':{
   visa:{eur:usd(40.62),what:'ESTA, die elektronische Einreisegenehmigung für die USA',fx:'Umgerechnet mit 1 € = 1,0597 US-Dollar (EZB, 30.12.2026)',text:'USA: Einreise ohne Visum nur mit der elektronischen Genehmigung ESTA, 40,62 US-Dollar je Person, auch für das Kind. Sie gilt zwei Jahre und für mehrere Einreisen. Jeder braucht einen eigenen elektronischen Reisepass. Den Betrag konnte ich in der amtlichen Bekanntmachung nicht selbst nachlesen, er stammt aus Berichten darüber.',src:['aaUsa','estaFee']}}
 }
};

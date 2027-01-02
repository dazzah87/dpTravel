// Reisen, die zusammen ein Reisejahr bilden: Der Vergleich zeigt ihre Endpreise als Summe, jede ihrer Einzelseiten nennt sie unter dem Endpreis.
// Hier eine Reise ergänzen (Slug der Datei in trips/), dann `npm run seiten`. Jede Reise braucht Flüge in flights.js oder eine Rechnung mit Anreise (own.travel, wie Paris).
// Daryl, 31.12.2026: „ziel drei reisen 2027. new york, paris, japan“, in dieser Reihenfolge Paris, New York, Japan.
// notes: Zusatz je Reise im Kasten, etwa wenn ein Termin noch nicht zugesagt ist.
module.exports={
 label:'Reisejahr 2027',
 trips:['paris','new-york','japan-entschleunigt-herbst'],
 // Daryl hat am 31.12.2026 für Paris die Fassung Mittwoch bis Montag (10.–15.03.2027) gewählt, am 02.01.2027 den 10.03. ausgeschlossen; danach den 17.–22.03. gewählt und für die Rückreise den Direktflug am Sonntag, 21.03.; gebucht ist nichts.
 notes:{},
 // Obergrenzen je Reise ohne Essen (Daryl, 02.01.2027): „5.000 new york, japan 7000 wäre glaub ich ok mit allem drum und dran“, Paris „für unter 1500“. Zusammen „unter 12 000 euro wäre super“ (wish).
 // soft: Der Betrag ist nur ein Rahmen zur Orientierung, kein Deckel (Daryl, 02.01.2027 zu Paris: „die 1500 euro sind nur ein rahmen und kein deckel“); die Seiten melden dort kein Überschreiten.
 budget:{paris:1500,'new-york':5000,'japan-entschleunigt-herbst':7000},soft:['paris'],wish:12000
};

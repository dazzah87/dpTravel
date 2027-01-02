// Zurzeit leer, weil es keine Reise eines Veranstalters gibt; party wird trotzdem gebraucht. Frühere Einträge (Bali, Japan 12 Tage) liegen im Backup.
// Selbst gebucht: eigene Recherche, was dieselbe Route kostet, wenn ihr alles einzeln bucht.
// Erscheint im Vergleich als hervorgehobene Spalte und als Kasten mit allen Posten. Hier ändern, dann `npm run seiten`.
// party: die Gruppe, für die recherchiert wurde. Für andere Gruppen zeigt der Vergleich keine Zahl, er rechnet nichts hoch.
// Hotels: dasselbe Haus wie im Programm, sonst gleiche Sterneklasse und gleiche Lage (Strand bleibt Strand, Stadt bleibt Stadt).
// Je Reise Gruppen von Posten. est:true heißt geschätzt (kein festes Angebot), src verweist auf sources.
// Je Posten gilt der günstigste Preis aus LetsFG, Booking.com und Expedia (Japan: nur Booking.com); ein fünfter Wert im Posten nennt die Quelle, wenn sie von der Gruppe abweicht.
// buffer: Aufschlag auf die Summe für Buchungsgebühren, Kurse und Unvorhergesehenes.
module.exports={
 asOf:'31.12.2026',party:{adults:2,ages:[6]},buffer:0.1,
 fx:'',
 sources:{},
 trips:{}
};

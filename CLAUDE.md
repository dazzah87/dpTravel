# dpTravel

Macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und einen Vergleich. Nur für die eigene Reiseentscheidung, kein Produkt für andere Nutzer.

Aufbau der Dateien: siehe `README.md`. Zweck, Zielgruppe und Grundsätze: siehe `PRODUCT.md`.

## Befehle

```sh
npm install                # einmalig (topojson-client, world-atlas)
npm run build              # alle Reisen und den Vergleich bauen
node build.js <reise>      # eine Reise: trips/<reise>.js -> out/<slug>/index.html
node compare.js            # Vergleich aller Reisen -> out/vergleich/index.html
```

Tests und Linter gibt es nicht. Die Prüfung ist `build.js`: es validiert die Reisedaten und bricht mit einer Liste der Fehler ab.

## Neue Reise aus einem Link

1. Anbieterseite auslesen, `trips/bali.js` als Vorlage kopieren, `variant` (A, B, C ...) vergeben.
2. `node build.js <reise>` laufen lassen, bis keine Fehler mehr gemeldet werden.
3. Reise in `package.json` unter `scripts.build` ergänzen, sonst fehlt sie bei `npm run build`.
4. Flüge in `flights.js` unter dem Slug eintragen (`season` ist der Index der passenden Zeile in `prices.rows`).
5. `node compare.js`, dann die Seiten nach `export/` kopieren.

## Stolpersteine

- `out/` ist nicht versioniert, `export/` schon, wird aber von keinem Skript befüllt. Nach dem Bauen `out/<slug>/index.html` von Hand nach `export/<Name>-Reiseverlauf.html` und `out/vergleich/index.html` nach `export/Reisevergleich.html` kopieren und mit einchecken.
- `compare.js` schneidet sein CSS anhand fester Marken aus `template.html` (`.head{`, `.stage{`, `.settings{`, `@media print{`, `/* glance */` bis `/* end glance */`). Diese Marken und ihre Reihenfolge beim Umbau des CSS erhalten.
- `compare.js` nimmt jede `.js`-Datei in `trips/` auf. Dort keine Entwürfe oder Sicherungskopien ablegen.
- Fehlt eine Reise in `flights.js`, zeigt der Vergleich für alle Reisen keine Flug-Bestwerte und für die fehlende "nicht recherchiert".
- Der letzte Eintrag in `days` ist immer die Gesamtansicht (`fin:1`), kein Reisetag.
- `data/rivers.geojson` ist 7 MB groß und wird nur für Reisen mit `riverNames` gelesen. Anderer Pfad über die Umgebungsvariable `RIVERS`.
- Jede fertige Seite ist eine einzige HTML-Datei ohne externe Abhängigkeiten. Keine CDN-Links, Schriften oder Bilder von außen einbauen.

## Inhalt und Ton

Maßgeblich ist `PRODUCT.md`. Das Wichtigste daraus:

- Deutsch, Anrede "ihr". Seiten ruhig und gut lesbar halten, nichts Überflüssiges.
- Unsichere Angaben (geschätzte Orte, unklare Leistungen) immer als solche benennen.
- Preise, Termine, Flüge und Bewertungen sind Momentaufnahmen. Stand immer mitführen: `stand` und `ratingsAsOf` in der Reisedatei, `asOf` in `flights.js`.
- Flugpreise in `flights.js` gelten für die Reisegruppe der Flugsuche (`searched`) zusammen, je Reise ein günstigstes (`cheap`) und ein schnellstes (`fast`) Angebot. `party` ist die Gruppe, mit der die Seiten starten.
- Die Reisegruppe ist im Vergleich einstellbar. Die Preislogik dafür steht in `party.js` und läuft beim Bauen und im Browser; was sie hochrechnet oder annimmt, kennzeichnet sie als geschätzt.

## Design

Für Gestaltung, Kritik und Feinschliff der Seiten das Skill `/impeccable` nutzen (liegt unter `.claude/skills/impeccable`, Hinweise in der `README.md`). Die bestehende Gestaltung steht in `DESIGN.md` (Farben, Schrift, Abstände, Bausteine, Regeln), die Ergänzungen dazu in `.impeccable/design.json`. Nach Änderungen an der Gestaltung `/impeccable document` erneut laufen lassen.

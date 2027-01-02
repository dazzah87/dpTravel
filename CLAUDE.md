# dpTravel

Macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und einen Vergleich. Nur für die eigene Reiseentscheidung, kein Produkt für andere Nutzer.

Aufbau der Dateien: siehe `README.md`. Zweck, Zielgruppe und Grundsätze: siehe `PRODUCT.md`.

## Befehle

```sh
npm install                # einmalig (topojson-client, world-atlas)
npm run seiten             # alles bauen und nach export/ legen (npm run build macht dasselbe)
npm run seiten -- paris new-york  # nur diese Reisen, auch im Vergleich
node osm.js <reise>        # Kartendaten aus OpenStreetMap -> data/osm/<slug>.json (braucht Netz, --neu holt frisch)
node build.js <reise>      # eine Reise: trips/<reise>.js -> out/<slug>/index.html
node compare.js            # Vergleich aller Reisen -> out/vergleich/index.html
```

Tests und Linter gibt es nicht. Die Prüfung ist `build.js`: es validiert die Reisedaten und bricht mit einer Liste der Fehler ab.

## Neue Reise aus einem Link

1. Anbieterseite auslesen, eine vorhandene Reise als Vorlage kopieren (eine Veranstalterreise mit `prices` liegt nur noch im Backup und in der Git-Historie, `trips/bali.js`), `variant` vergeben: ein Kürzel, das zum Ziel passt (vergeben: P, N, J). `title` bestimmt den Dateinamen („Paris Trip“ wird `Paris-Trip.html`).
2. `node osm.js <reise>` holt die Kartendaten, dann `node build.js <reise>` laufen lassen, bis keine Fehler mehr gemeldet werden.
3. Flüge in `flights.js` unter dem Slug eintragen (`season` ist der Index der passenden Zeile in `prices.rows`).
4. `npm run seiten` baut alles und legt die Seiten nach `export/`; diese mit einchecken.

## Stand der Reisen (02.01.2027)

- Reisejahr 2027 (`jahr.js`), Dateien heißen so auf Wunsch von Daryl: P „Paris Trip“ (`paris`, 17.–21.03.), N „New York Trip“ (`new-york`, 06.–12.05., Landung 13.05.; Daryl: „sollten halt 5 volle tage in new york sein, hinflug und rückflug extra“), J „Japan Trip“ (`japan-entschleunigt-herbst`, 09.–22.10., eine Nacht im traditionellen Ryokan Fukuzumiro in Hakone; kein Onsen-Resort wie La Vista). Alles ohne Essen gerechnet, gebucht ist nichts.
- Rahmen je Reise (Daryl, 02.01.2027), ohne Essen, mit Anreise, Hotels, Attraktionen, Nah- und Fernverkehr: New York 5.000 €, Japan 7.000 €; Paris 1.500 € nur zur Orientierung, kein Deckel (`soft`); zusammen unter 12.000 € ist ein Wunsch. `budget`, `soft` und `wish` in `jahr.js`.
- Hotels (Daryl, 02.01.2027): mindestens 3 Sterne, gute Anbindung zählt mehr als zentrale Lage, in New York nur sichere Gegenden. New York und Tokio: immer ein Zimmer für alle drei, keine verbundenen Zimmer, keine Etagenbetten, das Kind schläft mit im Bett, gern King-Size. Das Zimmer muss für drei Personen zugelassen sein; bei Booking.com zählt `max_occupancy`, viele King-Zimmer sind nur für zwei. Paris gern mit Frühstück. Zur Wahl stehende Hotels liegen als `HOTELS` in `new-york.js` und `TOKIOS` in `japan-entschleunigt-herbst.js`; die Konstante `HOTEL` oder `TOKIO` schaltet Karte, Tage und Rechnung um.
- Nie Taxis einplanen oder einrechnen (Daryl, 02.01.2027: „nimm taxis immer raus“), immer Bahn, Bus oder zu Fuß. Einzige Ausnahme: das Taxi nach der Landung um 23:55 in Haneda nach Oimachi (Daryl, 02.01.2027: „dann lieber die taxifahrt hierfür wieder einplanen. die flüge wurden bedacht ausgewählt“). Nach Hakone ohne Romancecar, mit normalen JR-Zügen ab Oimachi über Odawara; der Kofferversand nach Kyoto und Osaka bleibt (Daryl, 02.01.2027). Kyoto: je Tag nur ein festes Ziel (Nara, Fushimi Inari, Arashiyama), nie zwei zusammenlegen (Daryl, 02.01.2027: „ich will alle nicht zu sehr herausfordern“). Nicht am Flughafen übernachten, und die gewählten Flüge nicht von sich aus tauschen.
- New York ohne Intrepid, Zoo, Karussells, Linienschiff und Freiheitsstatue von innen; die Fähre nach Staten Island ist kostenlos („der blick vom schiff reicht“). Flug Delta Main Classic, direkt.
- Entfernt: Bali (B, B1, B2) und Japan 12 Tage (C, C1) am 02.01.2027, davor Laos & Vietnam, Japan 10 Tage, C2, Vietnam for family Summer. Backup mit Seiten und Quelldaten: Projektdateien, `backup/2027-01-02/`. Nicht wieder auf GitHub bereitstellen. Die Hinweise in `docs/stolpersteine.md` zu `basis`, `same`, `compare:false`, B1 und B2 gelten für den Code, falls wieder eine Veranstalterreise dazukommt; ihre Beispieldateien liegen im Backup.

## Stolpersteine

Vor einer Änderung den passenden Abschnitt in `docs/stolpersteine.md` lesen, nicht die ganze Datei:

| Aufgabe | Abschnitt |
|---|---|
| `seiten.js`, `export/`, Release, Schriften | Bauen und Ausliefern |
| `own`, `basis`, `diy.js`, Posten und Puffer | Eigene Entwürfe und Rechnung |
| `compare.js`, `jahr.js`, `party.js` | Vergleich und Reisejahr |
| `route`, `legs`, `osm.js`, `sights`, `night` | Karte und Route |
| `template.html`, `engine.js`, Kurzfassung | Einzelseite |
| `flights.js`, `wetter.js`, `nebenkosten.js`, Hotels | Hotels, Wetter, Gebühren |

Immer gilt:

- Nach Änderungen `npm run seiten` laufen lassen und `export/` mit einchecken. In `trips/` keine Entwürfe oder Kopien ablegen, `compare.js` nimmt jede Datei dort auf.
- Jede Seite bleibt eine einzige HTML-Datei ohne Zugriffe nach außen.
- `compare.js` schneidet CSS an festen Marken aus `template.html`; vor Umbauten am CSS den Abschnitt „Vergleich und Reisejahr“ lesen.
- Kein Essen und kein Puffer für Unvorhergesehenes in den Rechnungen. Zellen im Vergleich verweisen nicht auf andere Spalten.
- Neuer Text auf Einzelseiten gehört in einen eingeklappten Abschnitt.
- Tokens sparen: `export/`, `out/` und `data/` nie lesen oder ohne `cut -c1-300` durchsuchen, sie enthalten Zeilen mit Hunderttausenden Zeichen. Gebaute Seiten im Browser prüfen und mehrere Ansichten zu einem Bild zusammenfassen.

## Inhalt und Ton

Maßgeblich ist `PRODUCT.md`. Das Wichtigste daraus:

- Deutsch, Anrede "ihr". Seiten ruhig und gut lesbar halten, nichts Überflüssiges.
- Unsichere Angaben (geschätzte Orte, unklare Leistungen) immer als solche benennen.
- Preise, Termine, Flüge und Bewertungen sind Momentaufnahmen. Stand immer mitführen: `stand` und `ratingsAsOf` in der Reisedatei, `asOf` in `flights.js`.

## Design

Für Gestaltung, Kritik und Feinschliff der Seiten das Skill `/impeccable` nutzen (liegt unter `.claude/skills/impeccable`, Hinweise in der `README.md`). Die bestehende Gestaltung steht als Kurzfassung in `DESIGN.md` (Farben, Schrift, Abstände, Regeln), ausführlich mit allen Bausteinen in `.impeccable/design-full.md`, die Ergänzungen dazu in `.impeccable/design.json`. Der Prüfhaken für Oberflächenänderungen ist in `.claude/settings.json` eingerichtet. Nach Änderungen an der Gestaltung `/impeccable document` erneut laufen lassen.

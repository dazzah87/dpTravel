# dpTravel

Macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und einen Vergleich. Nur für die eigene Reiseentscheidung, kein Produkt für andere Nutzer.

Aufbau der Dateien: siehe `README.md`. Zweck, Zielgruppe und Grundsätze: siehe `PRODUCT.md`.

## Befehle

```sh
npm install                # einmalig (topojson-client, world-atlas)
npm run seiten             # alles bauen und nach export/ legen (npm run build macht dasselbe)
npm run seiten -- bali laos-vietnam   # nur diese Reisen, auch im Vergleich
node osm.js <reise>        # Kartendaten aus OpenStreetMap -> data/osm/<slug>.json (braucht Netz, --neu holt frisch)
node build.js <reise>      # eine Reise: trips/<reise>.js -> out/<slug>/index.html
node compare.js            # Vergleich aller Reisen -> out/vergleich/index.html
```

Tests und Linter gibt es nicht. Die Prüfung ist `build.js`: es validiert die Reisedaten und bricht mit einer Liste der Fehler ab.

## Neue Reise aus einem Link

1. Anbieterseite auslesen, `trips/bali.js` als Vorlage kopieren, `variant` (A, B, C ...) vergeben.
2. `node osm.js <reise>` holt die Kartendaten, dann `node build.js <reise>` laufen lassen, bis keine Fehler mehr gemeldet werden.
3. Flüge in `flights.js` unter dem Slug eintragen (`season` ist der Index der passenden Zeile in `prices.rows`).
4. `npm run seiten` baut alles und legt die Seiten nach `export/`; diese mit einchecken.

## Stolpersteine

- `out/` ist nicht versioniert, `export/` schon. `seiten.js` befüllt `export/` (Dateiname aus `title`); `build.js` und `compare.js` allein schreiben nur nach `out/`. Nach Änderungen `npm run seiten` laufen lassen und `export/` mit einchecken.
- `.github/workflows/seiten.yml` baut die Seiten auf GitHub und hängt sie als Download `dpTravel-Seiten` an den Lauf. Bei Änderungen auf `main` legt es sie außerdem ins Release „Aktuelle Seiten“ (Tag `seiten`, wird dabei verschoben); darauf zeigen die Download-Links oben in der README. Bei einer neuen Reise dort einen Link ergänzen, bei einer entfernten den Link streichen; die Datei selbst nimmt der Lauf aus dem Release, und `npm run seiten` löscht sie aus `export/`. Dateien im Repository ändert der Lauf nicht.
- `compare.js` schneidet sein CSS anhand fester Marken aus `template.html` (`.head{`, `.stage{`, `.settings{`, `@media print{`, `/* glance */` bis `/* end glance */`). Diese Marken und ihre Reihenfolge beim Umbau des CSS erhalten.
- `compare.js` nimmt jede `.js`-Datei in `trips/` auf. Dort keine Entwürfe oder Sicherungskopien ablegen.
- Eigene Entwürfe ohne Veranstalter (`trips/bali-entschleunigt.js`, `trips/japan-entschleunigt.js`) haben `own` statt `prices` (Posten wie in `diy.js`, Geschätztes mit `est:true`, Preise aus Preislisten ohne Angebot für den Termin mit `list:true`), dazu `basis`, `changes` und `compare:false`; im Vergleich sind sie keine eigene Reise, sondern eine Spalte neben der Reise aus `basis` (B2 neben B), mit Wetter und Gebühren dieser Reise; `own.party` muss zu `party` in `diy.js` passen. Die Einzelseite zeigt die Rechnung statt des Preisrechners, als eigenen Abschnitt über die volle Breite unter den Kästen (`{{OWNCOST}}` in `template.html`). Flüge über `same:'<reise>'` in `flights.js`. Weitere Kästen unter „Was anders ist“ (Buchungsweg, Pässe, Varianten) über `boxes` (`h`, `items`, `ol:true` für nummeriert, `src` für Quellen), siehe `trips/japan-entschleunigt.js`. `same` muss die Reise aus `basis` nennen; eigene Angaben daneben (etwa ein anderes `cheap`) gehen vor. Ein Entwurf mit eigenem Termin (`trips/japan-entschleunigt-herbst.js`, C3, Herbstferien) hat kein `same`, sondern eigene Flüge mit `dates`, und in `wetter.js` einen eigenen Eintrag mit `month`; der Vergleich zeigt dann sein Wetter in der Spalte und als eigenen Kasten, und die Einzelseite vergleicht mit der Preiszeile des Veranstalters für diesen Termin (`tripAt` in `metrics.js`). Karte bei gleichem Ausschnitt (`proj`, `insetSpecs`): `node osm.js <reise> --karte-von=<reise>` übernimmt Küsten und Grenzen und holt nur die Strecken neu (Straßen über OSRM; `rail`-Abschnitte brauchen weiter Overpass). Für die beiden Japan-Reisen liegen noch keine Kartendaten in `data/osm/`, sie nutzen Natural Earth.
- Ein eigener Entwurf ohne Veranstalterreise daneben (`trips/new-york.js`, D) hat `own`, aber weder `basis` noch `changes` noch `compare:false`. Er ist im Vergleich eine eigene Spalte (`solo` in `compare.js`) und braucht eigene Einträge in `flights.js`, `wetter.js` und `nebenkosten.js` (dort bei anderer Währung ein eigenes `fx`). Hotels ohne Google-Bewertung können `b` und `bn` tragen (Booking.com, von 10, Zahl der Bewertungen); Seite und Vergleich zeigen dann diese. `mapNote` ergänzt die Fußzeile, solange Kartendaten aus OpenStreetMap fehlen (für New York der Fall; `OVERPASS=https://overpass.kumi.systems/api/interpreter node osm.js new-york` antwortete aus der Cloud nur zeitweise).
- `jahr.js` nennt die Reisen, die zusammen ein Reisejahr bilden (`trips` als Slugs in Reihenfolge, `open` für noch nicht Gerechnetes). `year` in `metrics.js` summiert ihre Endpreise mit Einreise und Visa; der Vergleich zeigt den Kasten „Reisejahr 2027“ (`yearBox`, nur ohne Reisefilter), die Einzelseiten der genannten Reisen einen Absatz im Abschnitt „Endpreis für uns“ (`yearNote` in `build.js`). Jede dort genannte Reise braucht Flüge.
- Jede Einzelseite zeigt unter den Kennzahlen den Abschnitt „Endpreis für uns“ (`endBox` in `build.js`, `{{ENDBOX}}` in `template.html`, Zahlen aus `endpreis` in `metrics.js`): Reise, günstigste Flüge, Einreise und Visa aus `nebenkosten.js`. Die Summen müssen denen im Vergleich gleichen („Endpreis“ und „Endpreis mit Einreise und Visa“). Eigene Entwürfe zahlen die Gebühren der Reise aus `basis`; `agency` in `nebenkosten.js` ist ein Zusatz nur für die Veranstalterreise, `endNotIncluded` in der Reisedatei nennt, was dem Endpreis sicher fehlt, aber keinen festen Betrag hat. Auf Seiten mit Preisrechner rechnet `engine.js` den Abschnitt für die gewählte Gruppe neu, immer zur Reisezeit des Flugtermins. Ohne Eintrag in `flights.js` entfällt der Abschnitt.
- Fehlt eine Reise in `flights.js`, zeigt der Vergleich für alle Reisen keine Flug-Bestwerte und für die fehlende "nicht recherchiert".
- `diy.js` ist die eigene Recherche „selbst gebucht“ (Hotels, Transfers, Ausflüge einzeln). Sie gilt nur für die dort genannte Gruppe (`party`); für andere Gruppen zeigt der Vergleich keine Zahl. Die Spalten (A1, B1 ...) erscheinen nur, wenn alle Reisen Flüge haben. Posten ohne festes Angebot mit `est:true` kennzeichnen. Gruppen mit Übernachtungen (Hotels, Schiff) tragen `stay:true`; ihre Summe steht im Vergleich als „darin Hotels“. Für Essen wird bei selbst gebuchten Reisen und eigenen Entwürfen nichts gerechnet, auch kein Frühstück; Hotelpreise sind Raten ohne Frühstück (Daryl, 31.12.2026). Hotels dort: dasselbe Haus wie im Programm, sonst gleiche Sterneklasse und gleiche Lage (Strand bleibt Strand).
- `nebenkosten.js` enthält nur amtlich feste Beträge, die zum Endpreis dazukommen: Gebühren für Einreise und Visa je Person (Daryl, 31.12.2026: nur Sicheres einbeziehen). Keine Schätzungen für Essen, Trinkgeld oder Versicherung eintragen; der Vergleich nennt sie nur als nicht enthalten. Der Endpreis bleibt Reisepreis plus Flüge; die Gebühren stehen als eigener Block darunter und zählen nur in „Endpreis mit Einreise und Visa“ mit. Gerechnet wird in `party.js` (`extras`), damit die Reisegruppe mitrechnet.
- `wetter.js` nennt je Station Mittelwerte für den Monat des Flugtermins (`month`). Ändert sich der Termin in `flights.js` auf einen anderen Monat, die Werte neu recherchieren. Orte ohne eigene Messreihe mit `est:true` und `near` kennzeichnen. Block und Zeilen erscheinen nur, wenn jede Reise einen Eintrag hat. Eine Reise mit eigenem Termin (`japan-12-tage`, Osterferien) trägt ihr eigenes `month`; der Vergleich nennt den Monat dann je Reise.
- Der letzte Eintrag in `days` ist immer die Gesamtansicht (`fin:1`), kein Reisetag.
- `h` je Tag zählt alle Zeit unterwegs am Boden (Fahrzeug, Bahn, Boot, auch Ausflüge), ohne Flüge und ohne Wege in der Stadt; `hRail` nennt den Anteil davon in der Bahn. Der Vergleich zeigt beides. Zeiten, die der Anbieter nicht nennt, in `mv` als eigene Schätzung kennzeichnen.
- Hotels ohne Google-Bewertung (`r`, `n`): `starsSrc` nennt die Quelle der Sterne, die Fußzeile der Seite sagt dann, dass Bewertungen fehlen.
- Die Karte kommt aus `data/osm/<slug>.json` (OpenStreetMap, eingecheckt). `osm.js` vereinfacht passend zu `proj`, `insetSpecs` und den `view` der Tage; nach Änderungen an Ausschnitt, `route`, `legs` oder `riverNames` erneut `node osm.js <reise>` laufen lassen (`build.js` meldet veraltete Strecken und bricht bei geändertem Ausschnitt ab). Rohantworten liegen in `out/osm/`. overpass-api.de weist die Cloud-Umgebung ab und die Ausweich-Server sperren schnell: `node osm.js <reise> --befehle` gibt die Abrufe als curl-Befehle aus, die auf einem anderen Rechner laufen können; die Antworten gehören nach `out/osm/`. Fehlt die Datei, nutzt `build.js` Natural Earth.
- `route` nennt nur Orte, keine Zwischenpunkte für Straßen. `legs` gibt je Abschnitt `road` (Standard), `rail` oder `boat` an. Danach richtet sich auch das Symbol der Marke: Boot nur auf `boat`, Fahrzeug auf `road`, Zug auf `rail`; das Tagessymbol (`icon`) gilt auf dem Abschnitt seiner Art und im Stand, sonst das Standardsymbol (je Reise über `modeIcons` änderbar). Ein Ausflug mit Boot und Fahrzeug braucht deshalb den Anleger als Zwischenpunkt (Koordinate) und getrennte Abschnitte. Orte, an denen Boote ankommen, liegen an der Küste, nicht in der Inselmitte. Flüsse brauchen in `riverNames` die Relation aus OpenStreetMap (`osm:[id]`).
- `data/rivers.geojson` ist 7 MB groß und wird nur für Reisen mit `riverNames` gelesen. Anderer Pfad über die Umgebungsvariable `RIVERS`.
- Jede fertige Seite ist eine einzige HTML-Datei ohne externe Abhängigkeiten. Keine CDN-Links, Schriften oder Bilder von außen einbauen.
- Die Schriften liegen als Dateien in `fonts/` und werden von `fonts.js` als data:-URL in jede Seite eingebettet (`{{FONTS}}` in `template.html`, in `compare.js` direkt). Das macht jede Seite rund 140 KB größer. Ein neuer Schnitt braucht eine Datei in `fonts/` und einen Eintrag in `fonts.js`.

## Inhalt und Ton

Maßgeblich ist `PRODUCT.md`. Das Wichtigste daraus:

- Deutsch, Anrede "ihr". Seiten ruhig und gut lesbar halten, nichts Überflüssiges.
- Unsichere Angaben (geschätzte Orte, unklare Leistungen) immer als solche benennen.
- Preise, Termine, Flüge und Bewertungen sind Momentaufnahmen. Stand immer mitführen: `stand` und `ratingsAsOf` in der Reisedatei, `asOf` in `flights.js`.
- Flugpreise in `flights.js` gelten für die Reisegruppe der Flugsuche (`searched`) zusammen, je Reise ein günstigstes (`cheap`) und ein schnellstes (`fast`) Angebot. Beide mit Aufgabegepäck und je Strecke höchstens einem Zwischenstopp (Daryl, 31.12.2026); `cheap` muss ohne Abstriche zum Programm passen, was günstiger wäre und warum es nicht gewählt ist, steht in `note`. Die `note` erscheint im Vergleich und auf der Einzelseite. `party` ist die Gruppe, mit der die Seiten starten.
- Der Vergleich hat je Reise bis zu drei Spalten (`cols` in `compare.js`): Veranstalter (A), dieselbe Route selbst gebucht aus `diy.js` (A1) und eigene Entwürfe (A2). Über „Welche Reisen zeigen?“ lassen sich Reisen und Entwürfe aus- und einblenden (gemerkt im Browser); A1 hat keinen eigenen Schalter und steht immer neben A. „im Vorteil“ und „Was die Zahlen sagen“ rechnet der Browser nur unter den gezeigten Spalten; gleiche Route oder gleiche Flüge zählen dabei nicht doppelt. Was zu einer Spalte gehört, trägt `data-c` mit ihrem Index, was zu einer Reise mit allen Fassungen gehört, `data-t`; neue Bausteine in `compare.js` brauchen eines von beiden.
- Die Reisegruppe ist im Vergleich einstellbar. Die Preislogik dafür steht in `party.js` und läuft beim Bauen und im Browser; was sie hochrechnet oder annimmt, kennzeichnet sie als geschätzt.

## Design

Für Gestaltung, Kritik und Feinschliff der Seiten das Skill `/impeccable` nutzen (liegt unter `.claude/skills/impeccable`, Hinweise in der `README.md`). Die bestehende Gestaltung steht als Kurzfassung in `DESIGN.md` (Farben, Schrift, Abstände, Regeln), ausführlich mit allen Bausteinen in `.impeccable/design-full.md`, die Ergänzungen dazu in `.impeccable/design.json`. Der Prüfhaken für Oberflächenänderungen ist in `.claude/settings.json` eingerichtet. Nach Änderungen an der Gestaltung `/impeccable document` erneut laufen lassen.

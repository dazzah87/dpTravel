# dpTravel

Macht aus einem Reiseplan eine einzelne, animierte HTML-Seite und stellt mehrere Reisen in einem Vergleich nebeneinander.

## Fertige Seiten herunterladen

Hier liegt immer der aktuelle Stand, ohne etwas ausführen zu müssen. Anklicken lädt die Datei herunter, danach im Browser öffnen. Dafür müsst ihr bei GitHub angemeldet sein, das Repository ist privat.

- [Reisevergleich](https://github.com/dazzah87/dpTravel/releases/download/seiten/Reisevergleich.html)
- [Paris Trip](https://github.com/dazzah87/dpTravel/releases/download/seiten/Paris-Trip.html)
- [New York Trip](https://github.com/dazzah87/dpTravel/releases/download/seiten/New-York-Trip.html)
- [Japan Trip](https://github.com/dazzah87/dpTravel/releases/download/seiten/Japan-Trip.html)
- [Alle Seiten als Zip](https://github.com/dazzah87/dpTravel/releases/download/seiten/dpTravel-Seiten.zip)

Andere Reisen (Bali, Japan 12 Tage) sind seit dem 02.01.2027 herausgenommen und liegen als Backup in den Projektdateien; ältere Stände stehen in der Git-Historie.

GitHub baut die Dateien bei jeder Änderung auf `main` neu. Wann zuletzt, steht unter [Aktuelle Seiten](https://github.com/dazzah87/dpTravel/releases/tag/seiten).

## Aufbau

| Datei | Zweck |
|---|---|
| `trips/<reise>.js` | Daten einer Reise: Orte, Tage, Unterkünfte, Preise, Kürzel (P, N, J) |
| `template.html` | Seitengerüst und gesamtes CSS |
| `engine.js` | Logik der Seite im Browser: Karte, Animation, Zeitleiste, Preisrechner |
| `sights.js` | Gezeichnete Wahrzeichen für die Karte |
| `metrics.js` | Kennzahlen, Endpreis und gemeinsame Bausteine für Einzelseite und Vergleich |
| `flights.js` | Flugpreise und Flugzeiten je Reise, Abflugort, Reisegruppe, Quelle und Stand; fließt in Einzelseite und Vergleich |
| `diy.js` | Eigene Recherche „selbst gebucht“: was dieselbe Route einzeln gebucht kostet, mit Posten, Quellen, Annahmen und Stand; erscheint im Vergleich als Spalte neben einer Veranstalterreise. Zurzeit leer, `party` wird trotzdem gebraucht |
| `jahr.js` | Die Reisen, die zusammen das Reisejahr 2027 bilden; der Vergleich zeigt sie zuerst und summiert ihre Endpreise |
| `nebenkosten.js` | Feste Nebenkosten je Reise: Gebühren für Einreise und Visa je Person, mit Quellen und Stand; eigene Zeile in der Rechnung, im Endpreis enthalten |
| `wetter.js` | Wetter im Reisemonat je Station (langjährige Mittelwerte) mit Quellen und Stand; im Vergleich ein eigener Abschnitt |
| `fonts.js`, `fonts/` | Die beiden Schriften als Dateien und ihre feste Einbettung in jede Seite; die Seiten laden nichts von außen |
| `party.js` | Preislogik für eine frei wählbare Reisegruppe (Erwachsene, Kinder, Alter je Kind); läuft beim Bauen und im Browser |
| `seiten.js` | Baut alles in einem Schritt und legt die Seiten nach `export/`: `npm run seiten` |
| `build.js` | Baut eine Reise: `node build.js <reise>` schreibt `out/<slug>/index.html` |
| `compare.js` | Baut den Vergleich aller Reisen: `out/vergleich/index.html` |
| `osm.js`, `data/osm/` | Kartendaten aus OpenStreetMap: `node osm.js <reise>` holt Küsten, Grenzen, Flüsse, gefahrene Straßen und Gleise und legt sie vereinfacht nach `data/osm/<reise>.json`. Die Seiten bauen daraus, ohne Netz |
| `data/rivers.geojson` | Flusslinien (Natural Earth), nur Ersatz für Reisen ohne Daten in `data/osm/` |
| `export/` | Fertige Seiten mit sprechenden Dateinamen |

## Seiten selbst bauen

Auf dem eigenen Rechner, einmalig vorbereiten:

1. [Node.js](https://nodejs.org) installieren (Version 22 oder neuer).
2. Das Repository herunterladen: auf GitHub über „Code“ und „Download ZIP“, oder mit `git clone https://github.com/dazzah87/dpTravel.git`.
3. Im Ordner ein Terminal öffnen und `npm install` ausführen.

Danach genügt jedes Mal ein Befehl:

```sh
npm run seiten
```

Er baut alle Reisen aus `trips/` und den Vergleich und legt die fertigen Seiten nach `export/`. Zum Ansehen `export/Reisevergleich.html` im Browser öffnen. Jede Seite ist eine einzelne Datei und lässt sich so weitergeben.

Nur bestimmte Reisen, auch im Vergleich:

```sh
npm run seiten -- paris new-york
```

Ohne eigenen Rechner: GitHub baut die Seiten bei jeder Änderung auf `main` selbst, die Links stehen oben unter „Fertige Seiten herunterladen“. Über „Actions“, „Seiten bauen“ und „Run workflow“ lässt sich der Bau auch von Hand starten, auf Wunsch nur für einzelne Reisen.

Was auf den Seiten steht, ändert ihr in zwei Dateien: `flights.js` (Abflugort, Reisegruppe, Flüge) und `trips/<reise>.js` (Programm, Unterkünfte, Preise).

## Neue Reise anlegen

1. Eine vorhandene Reise aus `trips/` kopieren (mit Flug: `new-york.js`, mit Anreise in der Rechnung: `paris.js`) und anpassen. `build.js` prüft die Daten und meldet fehlende Felder.
2. Je Tag: `kind` (`travel`, `program`, `free`), `h` (Transferstunden laut Programm), `tags`, Programmpunkte in `li` (Präfix `Optional: ` für Aufpreis), `at`/`on`/`route` für die Karte. `route` nennt nur die Orte; den Straßenverlauf dazwischen holt `osm.js`. Fährt ein Abschnitt nicht auf der Straße, steht das in `legs`, je Abschnitt `road`, `rail` oder `boat` (Boot bleibt eine gezeichnete Linie, hier helfen Zwischenpunkte).
3. Unterkünfte in `stays` (Kurzname, erster Tag, letzter Tag, voller Name) und Google-Eintrag in `hotels` (Place-ID, Bewertung, Anzahl).
4. `variant` setzen, `node osm.js <reise>` für die Kartendaten, dann `node build.js <reise>`, bis keine Fehler mehr gemeldet werden. Zum Schluss `npm run seiten`, das legt die Seiten nach `export/`.

## Eigener Entwurf, selbst gebucht

Eine Reise ohne Veranstalter (alle drei Reisen aus 2027) trägt statt `prices` den Block `own`: Posten je Gruppe wie in `diy.js`, mit Quelle oder als geschätzt gekennzeichnet (`est:true`); `list:true` kennzeichnet Preise aus Preislisten der Anbieter, die nicht für den Termin zugesagt sind. Die Seite zeigt dann statt des Preisrechners die Rechnung mit allen Posten. `basis` nennt die Veranstalterreise, von der der Entwurf abgeleitet ist (für den Vergleichssatz unter der Rechnung), `changes` listet, was anders ist. Mit `compare:false` ist der Entwurf im Reisevergleich keine eigene Reise, sondern eine Spalte neben der Reise aus `basis`. Weitere Kästen unter „Was anders ist“ (Buchungsweg, Pässe, Varianten) kommen über `boxes` (`h`, `items`, `ol:true` für nummeriert, `src` für Quellen), siehe `trips/japan-entschleunigt-herbst.js`. Liegt die Reise im selben Kartenausschnitt wie eine vorhandene, holt `node osm.js <reise> --karte-von=<reise>` nur die Strecken neu (Bahnabschnitte brauchen dafür weiter Overpass).

Ein eigener Entwurf ohne Veranstalterreise daneben, wie alle drei zurzeit, hat `own`, aber weder `basis` noch `compare:false`. Er ist im Vergleich eine eigene Spalte und braucht eigene Einträge in `flights.js`, `wetter.js` und `nebenkosten.js`. Reist ihr ohne Flug an (Paris im Nachtzug), steckt die Anreise in der Rechnung: `own.travel` nennt sie, die Rechnung ist dann der Endpreis, und die Einträge in den drei Dateien sind freiwillig.

Welche Reisen zusammen das Reisejahr bilden, steht in `jahr.js`. Gibt es nur diese Reisen, baut `compare.js` statt des Vergleichs die Übersicht „Unsere Reisen 2027“. Kommen andere dazu, zeigt der Vergleich beim ersten Öffnen nur diese, stellt sie nach vorn und nennt im Kasten „Reisejahr 2027“ ihre Summe; alle anderen lassen sich über „Welche Reisen zeigen?“ einblenden.

## Quellen

- Reisedaten: Seiten des Anbieters, bei eigenen Entwürfen eigene Recherche mit Quellen je Posten, Stand jeweils in der Reisedatei
- Flüge: LetsFG und Expedia, je Angebot die Quelle (`src`), Stand in `flights.js` (`asOf`)
- Selbst gebucht: LetsFG, Booking.com, Expedia und die in `diy.js` genannten Seiten, Stand dort (`asOf`); vieles davon ist geschätzt
- Einreise und Visa: Auswärtiges Amt, Stand in `nebenkosten.js` (`asOf`)
- Wetter: Klimatabellen laut `wetter.js` (Wikipedia mit WMO-Mitteln, Climate-Data.org, Climates to Travel), Hinweise des Auswärtigen Amts, Stand dort (`asOf`)
- Karte: © OpenStreetMap-Mitwirkende, [ODbL](https://www.openstreetmap.org/copyright) (Küsten, Grenzen, Flüsse, Gleise), Stand in `data/osm/<reise>.json` (`asOf`). Straßenverlauf: schnellste Strecke laut OSRM, die tatsächliche Fahrt kann abweichen. Ohne diese Daten ersatzweise Natural Earth
- Hotelbewertungen: Google, wo sie fehlt Booking.com, Stand in `ratingsAsOf`
- Übergänge: Rezepte von transitions.dev
- Schriften: Bricolage Grotesque und Figtree, Dateien von Fontsource, SIL Open Font License 1.1 (Lizenztexte in `fonts/`)

## Versionierung

Der Code liegt in Git, das Repository auf GitHub unter `dazzah87/dpTravel`. `node_modules/` und `out/` werden nicht versioniert, die fertigen Seiten in `export/` schon.

## Impeccable

Das Design-Skill [Impeccable](https://github.com/pbakaus/impeccable) (Version 4.13.22, Apache 2.0) liegt für Claude Code unter `.claude/skills/impeccable`. In Claude Code zeigt `/impeccable` die Befehle, zum Beispiel `/impeccable critique` oder `/impeccable polish`.

- Einmal je Projekt: `/impeccable init` schreibt `PRODUCT.md`, `/impeccable document` schreibt `DESIGN.md`. Beide gehören ins Repository.
- Der Design-Hook ist in `.claude/settings.json` eingerichtet. Die Subagenten fehlen bei dieser Kopie; `npx impeccable install` im Projektordner ergänzt sie, `npx impeccable update` aktualisiert das Skill.

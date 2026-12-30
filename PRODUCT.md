# Product

<!-- impeccable:product-schema 1 -->

Stand 30.12.2026. Grundlage sind Daryls Projektbeschreibung und das Repository. Zweck und Zielgruppe hat Daryl am selben Tag geklärt. Mit `/impeccable init` am selben Tag aus dem Repository ergänzt: Flüge, einstellbare Reisegruppe, Barrierefreiheit und die offenen Punkte.

## Platform

web

## Users

Daryl und die Mitreisenden. dpTravel ist nur für die eigene Reiseentscheidung gedacht, nicht für andere (Daryl, 30.12.2026). Die Seiten sprechen die Lesenden auf Deutsch mit „ihr“ an.

Die Seiten starten mit der Reisegruppe aus `flights.js` (`party`): zwei Erwachsene und ein Kind. Die Gruppe ist auf den Seiten einstellbar.

Offen: In welcher Situation die Seiten gelesen werden (Gerät, allein oder gemeinsam) ist nicht festgehalten.

## Product Purpose

dpTravel macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und stellt mehrere Reisen in einem Vergleich nebeneinander. Es dient dazu, sich zwischen den Reisen zu entscheiden.

Offen: Welche Kriterien für die Entscheidung den Ausschlag geben (zum Beispiel Preis, Fahrzeiten, Programm, Unterkünfte), ist nicht festgehalten. Der Vergleich gewichtet deshalb nichts.

## Operating Context

- Ablauf bei einem neuen Link: Seite des Anbieters auslesen, `trips/<reise>.js` anlegen, bauen, Flüge in `flights.js` eintragen, Vergleich neu bauen.
- Jede Seite ist eine einzige HTML-Datei. Die fertigen Seiten liegen in `export/`.
- Bisher drei Reisen von familien-reisen.com: A Laos & Vietnam, B Bali, C Vietnam for family Summer.

## Capabilities and Constraints

- Eine Reiseseite enthält Kennzahlen, Karte mit Tagesroute, Tageskarte, Zeitleiste, Tabelle aller Tage mit Hotels (Google-Maps-Link und Bewertung), Preisrechner, Leistungen und eine Hell/Dunkel-Einstellung.
- Der Vergleich stellt alle Reisen aus `trips/` nebeneinander.
- Flüge stehen in `flights.js`: je Reise ein günstigstes und ein schnellstes Angebot ab Frankfurt, mit Quelle und Stand. Sie fließen in Einzelseite und Vergleich.
- Die Reisegruppe (Erwachsene, Kinder, Alter je Kind) ist im Vergleich und im Preisrechner einstellbar. `party.js` rechnet die Preise dafür und kennzeichnet Hochgerechnetes und Angenommenes als „geschätzt“.
- Jede fertige Seite soll ohne externe Abhängigkeiten auskommen: keine CDN-Links, Schriften oder Bilder von außen (Regel aus `CLAUDE.md`). Stand 30.12.2026 laden `template.html` und `compare.js` die beiden Schriften noch von Google Fonts; ohne Netz greifen Systemschriften. Offen: Schriften einbetten oder die Regel anpassen.
- Tests und Linter gibt es nicht. `build.js` prüft die Reisedaten und bricht bei Fehlern ab.
- Gebaut wird mit Node: `build.js` je Reise, `compare.js` für den Vergleich, `template.html` als Gerüst mit dem gesamten CSS, `engine.js` als Logik im Browser.
- Jede neue Reise ist bisher Handarbeit, und nur ein Anbieter ist erprobt.
- Preise, Termine, Flüge und Bewertungen sind Momentaufnahmen. Der Stand steht in der jeweiligen Reisedatei (`stand`, `ratingsAsOf`) und in `flights.js` (`asOf`).

## Brand Commitments

- Name: dpTravel.
- Sprache Deutsch, Anrede „ihr“.
- Seiten ruhig und gut lesbar halten, nichts Überflüssiges.

## Evidence on Hand

- Reisedaten: `trips/laos-vietnam.js`, `trips/bali.js`, `trips/vietnam.js`, ausgelesen von den Seiten des Anbieters.
- Fertige Seiten: `export/`.
- Karte: Natural Earth (Küsten, Grenzen, Flüsse in `data/rivers.geojson`).
- Hotelbewertungen: Google, Stand in `ratingsAsOf`.
- Flüge: LetsFG, Stand in `flights.js` (`asOf`).
- Nicht vorhanden und nicht zu erfinden: Fotos, Erfahrungsberichte, eigene Preise.

## Product Principles

1. Unsichere Angaben immer benennen, zum Beispiel geschätzte Orte oder unklare Leistungen.
2. Ruhe und Lesbarkeit gehen vor, nichts Überflüssiges.
3. Momentaufnahmen als solche kennzeichnen, mit Stand.
4. Eine Reise ist eine einzelne HTML-Datei.

## Accessibility & Inclusion

Ein verbindlicher Standard ist nicht festgelegt (offen), besondere Bedürfnisse der Lesenden sind nicht bekannt. Im Code bereits vorhanden und zu erhalten: Seitensprache Deutsch, beschriftete Bereiche und Schaltflächen, Ansage des aktuellen Tages für Screenreader, Rücksicht auf „Bewegung reduzieren“, Hell/Dunkel und eine Druckansicht.

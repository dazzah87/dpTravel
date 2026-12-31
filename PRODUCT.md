# Product

<!-- impeccable:product-schema 1 -->

Stand 30.12.2026. Grundlage sind Daryls Projektbeschreibung und das Repository. Zweck und Zielgruppe hat Daryl am selben Tag geklärt. Mit `/impeccable init` am selben Tag aus dem Repository ergänzt: Flüge, einstellbare Reisegruppe, Barrierefreiheit. Lesesituation, Entscheidungskriterien und Bedürfnisse beim Lesen hat Daryl danach beantwortet.

## Platform

web

## Users

Daryl und die Mitreisenden. dpTravel ist nur für die eigene Reiseentscheidung gedacht, nicht für andere (Daryl, 30.12.2026). Die Seiten sprechen die Lesenden auf Deutsch mit „ihr“ an.

Die Seiten starten mit der Reisegruppe aus `flights.js` (`party`): zwei Erwachsene und ein Kind. Die Gruppe ist auf den Seiten einstellbar.

Gelesen wird am Rechner, allein und gemeinsam, und am Handy, dort allein (Daryl, 30.12.2026).

## Product Purpose

dpTravel macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und stellt mehrere Reisen in einem Vergleich nebeneinander. Es dient dazu, sich zwischen den Reisen zu entscheiden.

Den Ausschlag geben Preis, Unterkünfte und Programm, ohne Rangfolge untereinander (Daryl, 30.12.2026).

## Operating Context

- Ablauf bei einem neuen Link: Seite des Anbieters auslesen, `trips/<reise>.js` anlegen, bauen, Flüge in `flights.js` eintragen, Vergleich neu bauen.
- Jede Seite ist eine einzige HTML-Datei. Die fertigen Seiten liegen in `export/`.
- Zwei Reisen von familien-reisen.com: B Bali, C Japan (12 Tage, Osterferien 2027). A (Laos & Vietnam) hat Daryl am 31.12.2026 herausgenommen; die Buchstaben der übrigen Reisen bleiben. Dazu zwei eigene Entwürfe ohne Veranstalter, die im Vergleich als Spalte neben ihrer Reise stehen: B2 Bali entschleunigt und C3 Japan entschleunigt im Herbst (Herbstferien, 09.10.–22.10.2027). C2 (Japan entschleunigt zu Ostern) hat Daryl am 31.12.2026 herausgenommen; C3 behält seinen Buchstaben. Dazu E, Paris im Nachtzug: eine eigene Kurzreise ohne Veranstalter, die nicht zur Wahl steht, sondern 2027 dazukommt (Daryl, 31.12.2026: drei Reisen 2027, New York, Paris, Japan); sie hat eine eigene Seite und steht nicht im Vergleich. Die frühere Variante C (Vietnam for family Summer) hat Daryl am 30.12.2026 herausgenommen.

## Capabilities and Constraints

- Eine Reiseseite enthält Kennzahlen, Karte mit Tagesroute, Tageskarte, Zeitleiste, Tabelle aller Tage mit Hotels (Google-Maps-Link und Bewertung), Preisrechner, Leistungen und eine Hell/Dunkel-Einstellung.
- Der Vergleich stellt alle Reisen aus `trips/` nebeneinander.
- Flüge stehen in `flights.js`: je Reise ein günstigstes und ein schnellstes Angebot ab Berlin (BER), mit Quelle und Stand. Sie fließen in Einzelseite und Vergleich.
- Die Reisegruppe (Erwachsene, Kinder, Alter je Kind) ist im Vergleich und im Preisrechner einstellbar. `party.js` rechnet die Preise dafür und kennzeichnet Hochgerechnetes und Angenommenes als „geschätzt“.
- Jede fertige Seite kommt ohne externe Abhängigkeiten aus: keine CDN-Links, Schriften oder Bilder von außen. Die beiden Schriften sind fest eingebettet (Daryl, 30.12.2026).
- Tests und Linter gibt es nicht. `build.js` prüft die Reisedaten und bricht bei Fehlern ab.
- Gebaut wird mit Node: `build.js` je Reise, `compare.js` für den Vergleich, `template.html` als Gerüst mit dem gesamten CSS, `engine.js` als Logik im Browser.
- Jede neue Reise ist bisher Handarbeit, und nur ein Anbieter ist erprobt.
- Preise, Termine, Flüge und Bewertungen sind Momentaufnahmen. Der Stand steht in der jeweiligen Reisedatei (`stand`, `ratingsAsOf`) und in `flights.js` (`asOf`).

## Brand Commitments

- Name: dpTravel.
- Sprache Deutsch, Anrede „ihr“.
- Seiten ruhig und gut lesbar halten, nichts Überflüssiges.

## Evidence on Hand

- Reisedaten: `trips/bali.js`, `trips/japan-12-tage.js`, ausgelesen von den Seiten des Anbieters; die eigenen Entwürfe `trips/bali-entschleunigt.js` und `trips/japan-entschleunigt-herbst.js` beruhen auf eigener Recherche.
- Fertige Seiten: `export/`.
- Karte: OpenStreetMap (Küsten, Grenzen, Flüsse, Gleise und über OSRM der Straßenverlauf, abgelegt in `data/osm/`). Die Quellenangabe „© OpenStreetMap-Mitwirkende“ steht auf jeder Seite mit diesen Daten. Der Straßenverlauf ist die schnellste Strecke laut OSRM, also eine Annahme über die tatsächliche Fahrt. Ersatz ohne diese Daten: Natural Earth; das gilt derzeit für die beiden Japan-Reisen.
- Hotelbewertungen: Google, Stand in `ratingsAsOf`. Für die Japan-Reisen fehlen sie noch; dort stehen nur die Sterne laut Booking.com.
- Flüge: LetsFG und Expedia, je Angebot die Quelle (`src`), Stand in `flights.js` (`asOf`).
- Selbst gebucht: eigene Recherche in `diy.js`, was dieselbe Route einzeln gebucht kostet. Daryl hat sie am 30.12.2026 als hervorgehobene Spalte im Vergleich gewünscht; die Hotels müssen nicht dieselben sein, aber dem Niveau des Angebots entsprechen: gleiche Sterneklasse und gleiche Lage, kein Stadthotel für ein Strandhotel. Vieles ist geschätzt und so gekennzeichnet.
- Nicht vorhanden und nicht zu erfinden: Fotos, Erfahrungsberichte, eigene Preise.

## Product Principles

1. Unsichere Angaben immer benennen, zum Beispiel geschätzte Orte oder unklare Leistungen.
2. Ruhe und Lesbarkeit gehen vor, nichts Überflüssiges.
3. Momentaufnahmen als solche kennzeichnen, mit Stand.
4. Eine Reise ist eine einzelne HTML-Datei.

## Accessibility & Inclusion

Besondere Bedürfnisse beim Lesen, etwa große Schrift oder Farbsehschwäche, gibt es nicht (Daryl, 30.12.2026). Ein verbindlicher Standard ist nicht festgelegt. Im Code bereits vorhanden und zu erhalten: Seitensprache Deutsch, beschriftete Bereiche und Schaltflächen, Ansage des aktuellen Tages für Screenreader, Rücksicht auf „Bewegung reduzieren“, Hell/Dunkel und eine Druckansicht.

# Product

<!-- impeccable:product-schema 1 -->

Stand 30.12.2026. Grundlage sind Daryls Projektbeschreibung und das Repository. Was noch nicht entschieden ist, steht ausdrücklich als offen da.

## Platform

web

## Users

Offen. Für wen dpTravel gedacht ist, ist noch nicht geklärt. Belegt ist nur: Die Seiten sprechen die Lesenden auf Deutsch mit „ihr“ an, und alle drei bisherigen Reisen sind Familienreisen.

## Product Purpose

dpTravel macht aus Reiseplan-Links einzelne, animierte HTML-Seiten und stellt mehrere Reisen in einem Vergleich nebeneinander.

Offen: Wofür genau dpTravel dienen soll und woran sich Erfolg bemisst.

## Operating Context

- Ablauf bei einem neuen Link: Seite des Anbieters auslesen, `trips/<reise>.js` anlegen, bauen, Vergleich neu bauen.
- Jede Seite ist eine einzige HTML-Datei. Die fertigen Seiten liegen in `export/`.
- Bisher drei Reisen von familien-reisen.com: A Laos & Vietnam, B Bali, C Vietnam for family Summer.

## Capabilities and Constraints

- Eine Reiseseite enthält Kennzahlen, Karte mit Tagesroute, Tageskarte, Zeitleiste, Tabelle aller Tage mit Hotels (Google-Maps-Link und Bewertung), Preisrechner, Leistungen und eine Hell/Dunkel-Einstellung.
- Der Vergleich stellt alle Reisen aus `trips/` nebeneinander.
- Gebaut wird mit Node: `build.js` je Reise, `compare.js` für den Vergleich, `template.html` als Gerüst mit dem gesamten CSS, `engine.js` als Logik im Browser.
- Jede neue Reise ist bisher Handarbeit, und nur ein Anbieter ist erprobt.
- Preise, Termine und Bewertungen sind Momentaufnahmen. Der Stand steht in der jeweiligen Reisedatei.

## Brand Commitments

- Name: dpTravel.
- Sprache Deutsch, Anrede „ihr“.
- Seiten ruhig und gut lesbar halten, nichts Überflüssiges.

## Evidence on Hand

- Reisedaten: `trips/laos-vietnam.js`, `trips/bali.js`, `trips/vietnam.js`, ausgelesen von den Seiten des Anbieters.
- Fertige Seiten: `export/`.
- Karte: Natural Earth (Küsten, Grenzen, Flüsse in `data/rivers.geojson`).
- Hotelbewertungen: Google, Stand in `ratingsAsOf`.
- Nicht vorhanden und nicht zu erfinden: Fotos, Erfahrungsberichte, eigene Preise.

## Product Principles

1. Unsichere Angaben immer benennen, zum Beispiel geschätzte Orte oder unklare Leistungen.
2. Ruhe und Lesbarkeit gehen vor, nichts Überflüssiges.
3. Momentaufnahmen als solche kennzeichnen, mit Stand.
4. Eine Reise ist eine einzelne HTML-Datei.

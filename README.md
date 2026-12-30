# dpTravel

Macht aus einem Reiseplan eine einzelne, animierte HTML-Seite und stellt mehrere Reisen in einem Vergleich nebeneinander.

## Aufbau

| Datei | Zweck |
|---|---|
| `trips/<reise>.js` | Daten einer Reise: Orte, Tage, Unterkünfte, Preise, Variante (A, B, C) |
| `template.html` | Seitengerüst und gesamtes CSS |
| `engine.js` | Logik der Seite im Browser: Karte, Animation, Zeitleiste, Preisrechner |
| `metrics.js` | Kennzahlen und gemeinsame Bausteine für Einzelseite und Vergleich |
| `flights.js` | Flugpreise und Flugzeiten je Reise, Abflugort, Reisegruppe, Quelle und Stand; fließt in Einzelseite und Vergleich |
| `party.js` | Preislogik für eine frei wählbare Reisegruppe (Erwachsene, Kinder, Alter je Kind); läuft beim Bauen und im Browser |
| `build.js` | Baut eine Reise: `node build.js <reise>` schreibt `out/<slug>/index.html` |
| `compare.js` | Baut den Vergleich aller Reisen: `out/vergleich/index.html` |
| `data/rivers.geojson` | Flusslinien (Natural Earth) |
| `export/` | Fertige Seiten mit sprechenden Dateinamen |

## Bauen

```sh
npm install
npm run build
```

## Neue Reise anlegen

1. `trips/bali.js` kopieren und anpassen. `build.js` prüft die Daten und meldet fehlende Felder.
2. Je Tag: `kind` (`travel`, `program`, `free`), `h` (Transferstunden laut Programm), `tags`, Programmpunkte in `li` (Präfix `Optional: ` für Aufpreis), `at`/`on`/`route` für die Karte.
3. Unterkünfte in `stays` (Kurzname, erster Tag, letzter Tag, voller Name) und Google-Eintrag in `hotels` (Place-ID, Bewertung, Anzahl).
4. `variant` setzen, dann `node build.js <reise>` und `node compare.js`.

## Quellen

- Reisedaten: Seiten des Anbieters, Stand jeweils in der Reisedatei
- Flüge: LetsFG, Stand in `flights.js` (`asOf`)
- Karte: Natural Earth (Küsten, Grenzen, Flüsse)
- Hotelbewertungen: Google, Stand in `ratingsAsOf`
- Übergänge: Rezepte von transitions.dev

## Versionierung

Der Code liegt in Git, das Repository auf GitHub unter `dazzah87/dpTravel`. `node_modules/` und `out/` werden nicht versioniert, die fertigen Seiten in `export/` schon.

## Impeccable

Das Design-Skill [Impeccable](https://github.com/pbakaus/impeccable) (Version 4.13.22, Apache 2.0) liegt für Claude Code unter `.claude/skills/impeccable`. In Claude Code zeigt `/impeccable` die Befehle, zum Beispiel `/impeccable critique` oder `/impeccable polish`.

- Einmal je Projekt: `/impeccable init` schreibt `PRODUCT.md`, `/impeccable document` schreibt `DESIGN.md`. Beide gehören ins Repository.
- Der Design-Hook und die Subagenten fehlen bei dieser Kopie. `npx impeccable install` im Projektordner ergänzt sie, `npx impeccable update` aktualisiert das Skill.

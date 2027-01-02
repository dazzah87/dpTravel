---
name: dpTravel
description: Reiseverläufe als ruhige, animierte Karte und ein Vergleich daneben.
colors:
  papiergruen: "#eef2ec"
  kartenblatt: "#fbfcf9"
  tannentinte: "#16302b"
  moosgrau: "#4f635d"
  faltlinie: "#c7d3c6"
  bernstein: "#e08a1e"
  routenrot: "#c2410c"
  land: "#dde7d6"
  meer: "#b6d6da"
  fluss: "#7fb6c4"
  huegel: "#c9d8c2"
  papiergruen-dunkel: "#0f1a18"
  kartenblatt-dunkel: "#16231f"
  tannentinte-dunkel: "#e6efe9"
  moosgrau-dunkel: "#a6b9b2"
  faltlinie-dunkel: "#374b42"
  bernstein-dunkel: "#f2a23a"
  routenrot-dunkel: "#ff8a4c"
  land-dunkel: "#22362f"
  meer-dunkel: "#11323a"
  fluss-dunkel: "#2f6f80"
  huegel-dunkel: "#223630"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.6rem, 3.6vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.3rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.1
  number:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    fontFeature: "tnum"
  total:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.55
    fontFeature: "tnum"
  lead:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.55
rounded:
  swatch: "3px"
  bar: "4px"
  stay: "6px"
  chip: "8px"
  control: "10px"
  card: "14px"
  pill: "999px"
spacing:
  gap-tight: "4px"
  gap-control: "10px"
  gap-grid: "16px"
  gap-section: "18px"
  pad-card: "20px"
  pad-daycard: "22px"
components:
  card:
    backgroundColor: "{colors.kartenblatt}"
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.card}"
    padding: "20px"
  day-card:
    backgroundColor: "{colors.kartenblatt}"
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.card}"
    padding: "22px"
  button:
    backgroundColor: "{colors.kartenblatt}"
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  button-play:
    backgroundColor: "{colors.tannentinte}"
    textColor: "{colors.papiergruen}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    width: "150px"
  timeline-day:
    backgroundColor: "{colors.kartenblatt}"
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.chip}"
    height: "62px"
    padding: "4px 5px 5px"
  chip:
    backgroundColor: "{colors.kartenblatt}"
    textColor: "{colors.tannentinte}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  tile:
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  input:
    backgroundColor: "{colors.papiergruen}"
    textColor: "{colors.tannentinte}"
    rounded: "{rounded.chip}"
    padding: "7px 8px"
    height: "40px"
---

# Design System: dpTravel

<!-- impeccable:design-map -->
Name: dpTravel
Colors: primary: routenrot #c2410c; secondary: bernstein #e08a1e; tertiary: fluss #7fb6c4; neutral: papiergruen #eef2ec; primary: routenrot-dunkel #ff8a4c; secondary: bernstein-dunkel #f2a23a (+16 more in the sidecar)
Fonts: Bricolage Grotesque (display, headline, title, number, total); Figtree (lead, body, small, label)
Type sizes: display clamp(1.6rem, 3.6vw, 2.5rem), headline clamp(1.7rem, 3vw, 2.3rem), title 1.3rem, number 1.5rem, total 1.7rem, lead 1.125rem, body 1.0625rem, small 1rem, label 0.875rem
Spacing: gap-tight 4px, gap-control 10px, gap-grid 16px, gap-section 18px, pad-card 20px, pad-daycard 22px
Radius: swatch 3px, bar 4px, stay 6px, chip 8px, control 10px, card 14px, pill 999px
North Star: "Die Wanderkarte"
Rules:
- The Routen Rule. Routenrot gehört dem Weg.
- The Rollen Rule. Farben werden nur über die Variablen `--bg`, `--card`, `--ink`, `--muted`, `--line`, `--accent`, `--route`, `--land`, `--sea`, `--river`, `--hill`, `--gain` gesetzt. `--gain` ist das Grün der Ersparnis-Marke im Vergleich (Grün `#1f8a4c`, zu 20 % mit `--ink` gemischt, damit es dem hellen und dunklen Schema folgt) und steht nur dort.
- The Balken Rule. Die drei Tagesarten haben feste Farben: Reisetag Routenrot, Programm Bernstein, frei Fluss.
- The Ziffern Rule. Jede Zahl, die sich ändert oder verglichen wird, steht in Tabellenziffern (`font-variant-numeric: tabular-nums`).
- The Untergrenze Rule. 0.875rem ist die kleinste Schrift auf der Seite.
- The Stufen Rule. Es gibt genau diese Schriftgrößen: 0.875rem, 1rem, 1.0625rem, 1.125rem, 1.3rem, 1.5rem, 1.7rem und die beiden fließenden Größen für Display und Headline.
- The Schwebe Rule. Einen Schatten bekommt nur, was über anderem Inhalt liegt.
- The Einheiten Rule. Zahl und Einheit trennt kein Zeilenumbruch („3,5 Std.“, „ca. 20 Min.“, „4,6 von 5“, „2 Nächte“, „8.447 €“). Dafür sorgt `glue` in `metrics.js` (steckt in `esc`); Text, der an `esc` vorbei gebaut wird, ruft `M.glue` selbst auf.
- The Breiten Rule. Hinweise und Fußnoten in Karten nutzen die gesamte Breite der Karte, auch unter der Preistabelle im Vergleich, und der Untertitel im Kopf steht am Computer in einer Zeile (Daryl, 30.12.2026). Keine Zeilenlängen-Grenze an diesen Stellen einführen. Begrenzt auf 58ch ist nur die zentrierte Fußzeile der Reiseseiten.
Don't:
- Don't Karten, Schaltflächen oder Kacheln mit Schatten versehen.
- Don't Flächen außerhalb der Karte in Routenrot füllen.
- Don't Schrift kleiner als 0.875rem setzen.
- Don't eine dritte Schrift einführen oder Bricolage Grotesque für Fließtext nutzen.
- Don't Fotos, Zierverläufe oder Symbolbilder einbauen.
- Don't die Farben der drei Tagesarten für anderes verwenden oder vertauschen.
- Don't Dateien von außen laden, auch keine Schriften.
Do:
- Do jede Farbe über ihre Variable setzen und den hellen und dunklen Wert gemeinsam pflegen.
- Do Routenrot für den Weg und für Gewähltes als Linie verwenden, Bernstein für „hier“ und „schon vorbei“.
- Do neue Karten mit Kartenblatt, 1px Faltlinie, 14px Rundung und 20px Innenabstand bauen.
- (+4 more)
Components (20): Buttons, Zeitleiste (Signature Component), Karte (Signature Component), Tageskarte, Chips und Tags, Tabellen, Endpreis und Rechnung auf der Einzelseite, Übersicht „Unsere Reisen 2027“, Reiseauswahl im Vergleich, Reisejahr, Eigene Entwürfe in der Preistabelle, Recherche-Spalte, Eingaben, Bewegung, Schaltfläche, Abspielen, Zeitleiste, Chip, Tags, Kennzahl-Kachel, Eingabefeld
Map: template.html
Map: compare.js
Map: engine.js
Map: fonts/
Map: fonts.js
Full: .impeccable/design-full.md (read a section when you need its detail)

## Aufbau der Reiseseite (31.12.2026)

Ganz oben Karte, Tagesleiste und Tageskarte als Blickfang. Darunter die Kurzfassung: eine Karte mit dem Endpreis in Posten, Summe darunter (Balken in `--muted`, im Verhältnis zum größten Posten), „Was drin ist“ und „Kommt noch dazu“, darunter die Eckdaten. Alles Weitere steht eingeklappt in einer Karte „Zum Nachlesen“ (`.mehr`, `.fold`). Fließtext steht nie offen auf der Seite.

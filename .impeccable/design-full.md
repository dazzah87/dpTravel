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

Stand 30.12.2026, mit `/impeccable document` aus `template.html`, `compare.js` und `engine.js` ausgelesen, nach `/impeccable polish` am selben Tag nachgezogen und am 31.12.2026 mit dem Code abgeglichen (Endpreis auf den Einzelseiten, Reiseauswahl, Reisejahr und eigene Entwürfe im Vergleich, Wetter je Reisemonat). Die Werte stammen aus dem Code. Den Leitgedanken „Die Wanderkarte“ hat Daryl am 30.12.2026 bestätigt. Die Farbnamen sind ein Vorschlag.

## Overview

**Creative North Star: "Die Wanderkarte"**

Die Seiten sehen aus wie eine gut gedruckte Wanderkarte, die man auf den Tisch legt: gedämpftes Papiergrün, Land und Meer in ruhigen Flächen, und darauf eine einzige kräftige Linie, die Route. Alles andere ordnet sich dieser Linie unter. Wer die Seite öffnet, soll zuerst sehen, wo es langgeht, und erst danach lesen, was es kostet.

Die Gestaltung ist flach und sachlich. Karten liegen als helle Blätter auf dem Grund, getrennt durch feine Linien statt durch Schatten. Bewegung erklärt den Reiseverlauf (die Route wächst, die Tageskarte gleitet weiter, Zahlen zählen um) und schmückt nichts. Hell und Dunkel sind gleichwertig: dieselben Rollen, andere Werte.

Fotos, Verläufe als Dekoration und Werbesprache kommen nicht vor. Das ist eine Entscheidungshilfe für die eigene Reise, kein Reiseprospekt.

**Key Characteristics:**
- Die Karte ist die Bühne, die Route die einzige laute Farbe.
- Flach: Linie statt Schatten, Fläche statt Verlauf.
- Zwei Schriften mit klarer Arbeitsteilung: Bricolage Grotesque für Orte und Zahlen, Figtree für alles zum Lesen.
- Zahlen stehen immer in Tabellenziffern und lassen sich spaltenweise vergleichen.
- Unsicheres ist sichtbar leiser gesetzt („geschätzt“, kursiv, Moosgrau), nie versteckt.

## Colors

Eine Kartenpalette: grünliches Papier, dunkle Tannentinte, und zwei warme Töne für alles, was mit der Route zu tun hat.

### Primary
- **Routenrot** (`routenrot`, dunkel `routenrot-dunkel`): die Route auf der Karte, die Tagesnummer, der Fokusrahmen, der Rahmen des gewählten Tages, Links zu Google Maps, Reisetage in den Balken, die Warnmarke bei Tags. Wo Routenrot steht, geht es um den Weg.

### Secondary
- **Bernstein** (`bernstein`, dunkel `bernstein-dunkel`): der aktuelle Ort auf der Karte, die Unterstreichung des Ortsnamens in der Tageskarte, die Füllung vergangener Tage in der Zeitleiste, Listenpunkte, Programmtage in den Balken.

### Tertiary
- **Fluss** (`fluss`, dunkel `fluss-dunkel`): Flüsse auf der Karte, freie Tage in den Balken, der Grund ruhiger Tags (zu 28 % deckend).

### Neutral
- **Papiergrün** (`papiergruen`): Seitengrund und Grund der Eingabefelder.
- **Kartenblatt** (`kartenblatt`): Fläche aller Karten, Schaltflächen und Chips.
- **Tannentinte** (`tannentinte`): Text, und als Fläche nur für „Abspielen“ und den gewählten Balken.
- **Moosgrau** (`moosgrau`): Nebentext, Beschriftungen, Tabellenköpfe, Kartenkonturen.
- **Faltlinie** (`faltlinie`): alle Rahmen und Trennlinien.
- **Land**, **Meer**, **Hügel** (`land`, `meer`, `huegel`): nur in der Karte.

### Named Rules
**The Routen Rule.** Routenrot gehört dem Weg. Es färbt nie eine Fläche außerhalb der Karte, nur Linien, Ziffern, Rahmen und Links.

**The Rollen Rule.** Farben werden nur über die Variablen `--bg`, `--card`, `--ink`, `--muted`, `--line`, `--accent`, `--route`, `--land`, `--sea`, `--river`, `--hill`, `--gain` gesetzt. `--gain` ist das Grün der Ersparnis-Marke im Vergleich (Grün `#1f8a4c`, zu 20 % mit `--ink` gemischt, damit es dem hellen und dunklen Schema folgt) und steht nur dort. Jede Variable hat einen hellen und einen dunklen Wert, feste Farbwerte im CSS brechen das dunkle Design.

**The Balken Rule.** Die drei Tagesarten haben feste Farben: Reisetag Routenrot, Programm Bernstein, frei Fluss. Diese Zuordnung gilt in Zeitleiste, Balkenbild, Tabelle und Legende gleich.

## Typography

**Display Font:** Bricolage Grotesque (Ersatz Trebuchet MS), in den Schnitten 500 und 700. Eine Grotesk mit etwas Eigensinn, sie trägt Ortsnamen, Überschriften und große Zahlen.
**Body Font:** Figtree (Ersatz Systemschrift), 400 bis 700. Ruhig und offen, für Fließtext, Tabellen und Beschriftungen.

Beide Schriften sind fest in jede Seite eingebettet (lateinischer Zeichensatz, Dateien in `fonts/`, eingebunden über `fonts.js`). Die Seiten laden nichts von außen. Bricolage Grotesque bringt die Achse für optische Größe mit, große Überschriften fallen dadurch etwas enger und kontrastreicher aus als kleine.

### Hierarchy
- **Display** (700, `clamp(1.6rem, 3.6vw, 2.5rem)`, Zeilenhöhe 1.1): der Reisetitel, einmal je Seite.
- **Headline** (700, `clamp(1.7rem, 3vw, 2.3rem)`, 1.15): der Ort in der Tageskarte, mit Bernstein-Unterstreichung.
- **Title** (700, 1.3rem, 1.1): Überschriften der Karten, auf den Reiseseiten und im Vergleich gleich.
- **Number** (700, 1.5rem, Tabellenziffern): Kennzahlen, Kacheln, Tagesnummer.
- **Total** (700, 1.7rem, Tabellenziffern): der Gesamtpreis im Rechner, die größte Zahl der Seite.
- **Lead** (1.125rem): Untertitel im Kopf, Titel des Tages, Unterüberschriften. In Figtree, je nach Stelle 400 bis 700.
- **Body** (400, 1.0625rem, 1.55): Fließtext und Listen. Der Untertitel im Kopf ist auf 60 Zeichen Breite begrenzt.
- **Small** (1rem): Tabellen, Angaben unter der Tageskarte, Listen in den Karten.
- **Label** (600, 0.875rem): Chips, Tags, Beschriftungen, Legende, Hinweise. Kleiner wird nichts gesetzt.

### Named Rules
**The Ziffern Rule.** Jede Zahl, die sich ändert oder verglichen wird, steht in Tabellenziffern (`font-variant-numeric: tabular-nums`).

**The Untergrenze Rule.** 0.875rem ist die kleinste Schrift auf der Seite.

**The Stufen Rule.** Es gibt genau diese Schriftgrößen: 0.875rem, 1rem, 1.0625rem, 1.125rem, 1.3rem, 1.5rem, 1.7rem und die beiden fließenden Größen für Display und Headline. Eine neue Stelle nimmt die nächstliegende Stufe.

**The Einheiten Rule.** Zahl und Einheit trennt kein Zeilenumbruch („3,5 Std.“, „ca. 20 Min.“, „4,6 von 5“, „2 Nächte“, „8.447 €“). Dafür sorgt `glue` in `metrics.js` (steckt in `esc`); Text, der an `esc` vorbei gebaut wird, ruft `M.glue` selbst auf.

## Layout

Eine Spalte mit höchstens 1180px Breite, mittig, 16px Rand seitlich. Die Abschnitte stehen mit 18px Abstand untereinander: Kopf, Bühne, Steuerung mit Zeitleiste, Tabelle aller Tage, Kennzahlen, „Endpreis für uns“, Preise und Leistungen, bei eigenen Entwürfen die Rechnung, Fußzeile. Der Vergleich ordnet so: „Was es kostet“ mit Reiseauswahl, Reisegruppe und Preistabelle, dann „Reisejahr 2027“, „Die Reise im Vergleich“, „Was die Zahlen sagen“, „Einreise und Visa“, „Selbst gebucht“, „Wetter im Reisemonat“ und zuletzt je Reise eine Karte mit Höhepunkten und Stationen.

Die Bühne teilt sich in Karte und Tageskarte im Verhältnis 1.55 zu 1, mit 16px Abstand. Die Karte hat auf jeder Breite das Seitenverhältnis 960 zu 700, damit der Ausschnitt eines Tages nie beschnitten wird. In der breiten Ansicht stehen Steuerung und Zeitleiste unter der Karte in ihrer Spalte, die Tageskarte daneben reicht über beide Zeilen und darf wachsen, ohne die Knöpfe zu verschieben. Die Tageskarte zeigt auf jeder Breite zuerst drei Punkte, „Alle n Punkte zeigen“ öffnet den Rest.

Umbrüche hängen an der Breite des Containers, nicht des Fensters (Container Queries auf `.wrap`):
- bis 800px: Karte und Tageskarte untereinander.
- bis 620px: Zeitleiste in Siebenerreihen, die Reihe der Unterkünfte entfällt, die Tagestabelle wird zur Liste, „Abspielen“ nimmt die ganze Breite und die drei anderen Schaltflächen teilen sich die Zeile darunter, die Übersichtskarte ist 72px breit und sitzt oben rechts, damit sie die Beschriftung eines Kartenausschnitts unten nicht verdeckt, die Kennzahlen stehen untereinander.
- bis 460px: Tabellen in 0.875rem mit engerem Innenabstand, Karten mit 16px Innenabstand.

Raster ohne feste Spaltenzahl füllen sich selbst: Kacheln ab 132px, Kartenpaare ab 300px Spaltenbreite. Die Kästen unter den Kennzahlen (`.more`) brechen ab 300px um, die letzte Reihe füllt die Breite. Kennzahlen sind so breit wie ihre große Zahl, die in einer Zeile bleibt; die Erläuterung bricht darunter um. Die Rechnung eines eigenen Entwurfs (`.cost`) steht über die volle Breite, ab 801px als Posten, Erläuterung (höchstens 75ch) und Betrag nebeneinander. Im Preisrechner steht die Reisezeit in einer eigenen Zeile über den Personen. Der Abstand in Rastern ist 16px, zwischen Bedienelementen 10px, innerhalb der Zeitleiste 4px.

Für den Druck gibt es eine eigene Ansicht: immer hell, ohne Steuerung, Rechner und Tageskarte, Karten brechen nicht um.

### Named Rules
**The Breiten Rule.** Hinweise und Fußnoten in Karten nutzen die gesamte Breite der Karte, auch unter der Preistabelle im Vergleich, und der Untertitel im Kopf steht am Computer in einer Zeile (Daryl, 30.12.2026). Keine Zeilenlängen-Grenze an diesen Stellen einführen. Begrenzt auf 58ch ist nur die zentrierte Fußzeile der Reiseseiten.

## Elevation & Depth

Flach. Tiefe entsteht durch zwei Ebenen, Kartenblatt auf Papiergrün, und durch die Faltlinie als Rahmen (1px). Einen Schatten gibt es nur an einer Stelle, wo etwas wirklich über anderem schwebt.

**Shadow Vocabulary**
- `0 2px 10px rgb(0 0 0/.12)`: die Übersichtskarte in der Ecke der Karte.

**The Schwebe Rule.** Einen Schatten bekommt nur, was über anderem Inhalt liegt. Karten, Schaltflächen und Kacheln bleiben schattenlos.

## Shapes

Weiche, aber nicht runde Ecken, gestuft nach Größe: Karten 14px, Schaltflächen und Kacheln 10px, Zeitleistentage und Eingabefelder 8px, Unterkunftsmarken 6px, Balken 4px rundum, Farbkästchen 3px. Volle Rundung (999px) ist Chips, Tags und Marken vorbehalten.

Rahmen sind 1px in Faltlinie. Der gewählte Zustand wechselt die Rahmenfarbe zu Routenrot, statt die Fläche zu füllen. Eine gestrichelte Linie heißt „nicht aktiv“ oder „gedacht“: Unterkünfte außerhalb des gewählten Tages, die noch nicht gefahrene Route, Flugstrecken.

## Components

### Buttons
Sachlich und ruhig, Kartenblatt mit Faltlinie.
- **Form:** 10px Rundung, Innenabstand 8px 14px, Schrift 600.
- **Abspielen:** die einzige gefüllte Schaltfläche, Tannentinte mit Papiergrün-Schrift, mindestens 150px breit.
- **Hover** (nur mit Maus): Fläche mischt 16 % Bernstein ins Kartenblatt, in 120ms.
- **Gedrückt:** schrumpft auf 97 % in 80ms, löst sich in 150ms.
- **Eingeschaltet** („Ganze Route“): Rahmen in Routenrot, innen 1px verstärkt.
- **Umschalter Hell/Dunkel:** ein Schalter oben rechts im Kopf, voll gerundet, 40px hoch, mit den Wörtern „Hell“ und „Dunkel“ als Label. Unter dem gewählten Wort liegt eine Marke in Bernstein (30 % im Kartenblatt), die in 250ms hinübergleitet: Bernstein heißt „hier“. Das nicht gewählte Wort steht in Moosgrau. Ohne eigene Wahl gilt die Einstellung des Geräts.
- **Fokus:** 3px Routenrot mit 2px Abstand, für alle Bedienelemente gleich.
- **Auswahl und Rollbalken:** markierter Text liegt auf Bernstein (45 % deckend), Rollbalken in Faltlinie, Auswahlfelder in Routenrot.

### Zeitleiste (Signature Component)
Eine Schaltfläche je Reisetag, 62px hoch, 8px Rundung. Oben ein Balken in der Farbe der Tagesart, dessen Höhe die Fahrzeit zeigt, darunter die Tagesnummer. Vergangene Tage füllen sich mit Bernstein (45 % deckend), der laufende Tag füllt sich anteilig. Ein Rahmen in Routenrot gleitet in 250ms zum gewählten Tag. Darunter eine zweite Reihe mit den Unterkünften: gestrichelt, wenn nicht gewählt, durchgezogen in Routenrot für die aktuelle.

### Karte (Signature Component)
Meer als Grund, Land als Fläche mit feiner Kontur, Landesgrenzen in derselben feinen Linie, Hügel weichgezeichnet, Flüsse in Fluss. Küsten, Grenzen und Flüsse stammen aus OpenStreetMap und sind so weit vereinfacht, wie der engste Tagesausschnitt es zeigt; die Route folgt auf Straße und Schiene dem echten Verlauf, Boot und Flug bleiben frei gezeichnete Bögen. Die Route ist eine runde Linie in Routenrot: der aktuelle Abschnitt kräftig, Gefahrenes dünner und zu 60 % deckend, Kommendes gepunktet, Flüge gestrichelt. Orte sind kleine Kreise, besuchte mit Routenrot umrandet, der aktuelle in Bernstein gefüllt und größer beschriftet. Die Position trägt eine Marke mit pulsierendem Hof.

### Tageskarte
Kartenblatt, 14px Rundung, 22px Innenabstand. Von oben: Tagesnummer in Routenrot und Land als Chip, Ort als Headline, Titel in Moosgrau, Tags, Programmliste, unten durch eine Linie abgesetzt Unterkunft, Unterwegs und Verpflegung. Beim Tageswechsel gleitet die Karte 8px in Fahrtrichtung (250ms), die Programmpunkte folgen gestaffelt (40ms Versatz). Enthaltenes trägt „✓“, Optionales „+“ in Moosgrau.

### Chips und Tags
Voll gerundet, 0.875rem, 600. Chips haben Kartenblatt und Faltlinie, Tags eine getönte Fläche ohne Rahmen: Fluss für Neutrales, Routenrot (22 %) für Warnungen. Die Marke für den Bestwert im Vergleich hat Rahmen und Schrift in Routenrot.

### Karten, Kennzahlen und Kacheln
Karten: Kartenblatt, Faltlinie, 14px Rundung, 20px Innenabstand, 12px Abstand innen. Kennzahlen stehen als große Zahl über einer Beschriftung in Moosgrau. Kacheln haben einen eigenen Rahmen (10px Rundung) innerhalb der Karte.

### Tabellen
Volle Breite, Zeilen durch die Faltlinie getrennt, Innenabstand 11px 10px, Köpfe in Moosgrau. Preise rechtsbündig, Text linksbündig. Im Vergleich ist der Bestwert einer Zeile fett. Passt die Tabelle des Vergleichs in den Kasten, bleiben ihre Spaltenköpfe beim Scrollen oben stehen; die Namen dort sind Links auf die Reiseseiten. Auf schmalen Breiten wird jede Zeile zu einem kleinen Raster. Im Vergleich steht dort je Reise eine Zeile über die volle Breite, vorn ihr Kürzel (E, D, C3) als kleine Marke (Label, Moosgrau, Faltlinie, 6px gerundet); die Spaltenköpfe stehen als Legende der Kürzel über der Tabelle. Zeilen mit reinen Zahlen setzen drei Reisen nebeneinander. Flugzeiten klappt ein Knopf je Zeile auf („Flugzeiten zeigen“, 44px hoch); die Anmerkungen zu den Flügen und zum Wetter sind dort eingeklappt und stehen am Rechner offen.

Die Preistabelle im Vergleich rechnet von oben nach unten: Posten, dann der Endpreis als Summenzeile mit 2px Tannentinte darüber und der größten Zahl der Tabelle (Number, 1.5rem). Was nicht in diese Summe gehört, steht darunter in eigenen Blöcken mit einer Blocküberschrift in Bricolage Grotesque (1.125rem) und einem Label daneben, das das Verhältnis zur Summe nennt („nicht im Endpreis oben“): erst „Dazu kommen: feste Nebenkosten“, dann „Alternative: schnellste Flüge“. Die Zeile „Endpreis mit Einreise und Visa“ ist eine zweite, leisere Summe (Title, 1.3rem, ohne Balken). Die Rechnung hinter einer Zelle steht darunter als Label in Moosgrau („3 × 47 €“). In die Summen kommen nur sichere Beträge; Geschätztes bleibt außerhalb der Preistabelle des Veranstalters.

Die Wettertabelle („Wetter im Reisemonat“; den Monat nennt jede Reise selbst, weil die Termine verschieden sind) ist eine kleine Tabelle je Reise mit vier Spalten (Station, Tag / Nacht, Regen, Regentage): Köpfe als Label in Moosgrau, Stationsname in Tannentinte mit den Reisetagen als Label darunter, Werte ohne Umbruch. Sie bleibt auch schmal eine Tabelle und wird nicht zum Raster. Orte ohne eigene Messreihe tragen ein Sternchen, die Erklärung steht direkt unter der Tabelle. Sie nutzt keine Farbe für gutes oder schlechtes Wetter.

### Endpreis und Rechnung auf der Einzelseite
„Endpreis für uns“ ist eine Karte über die volle Breite (`.box.cost`): die Summe als größte Zahl der Seite (Total, 1.7rem) mit der Erklärung daneben, darunter die Posten als Tabelle (Reise, günstigste Flüge, Einreise und Visa). Die Summenzeile trägt wie im Vergleich 2px Tannentinte darüber. Bei eigenen Entwürfen steht hier oder im Abschnitt „Was kostet es für uns?“ die ganze Rechnung: Gruppen mit fetter Überschrift, je Posten Name, Erläuterung in Moosgrau (höchstens 75ch) und Betrag rechts. Reisen aus dem Reisejahr nennen darunter in einem Absatz die Summe des Jahres. Der Abschnitt nutzt keine eigene Farbe; Geschätztes trägt das kursive „geschätzt“.

### Übersicht „Unsere Reisen 2027“
Gilt, solange nur die Reisen aus `jahr.js` gezeigt werden (02.01.2027). Reihenfolge: Jahrestabelle mit „Zusammen“ rechts in der Überschrift (Zahl in Total, 1.7rem, darunter die Summenroute: je Reise ein Bogen in Routenrot, so breit wie ihr Anteil, mit Station und Namen am Ende), dann je Reise eine Karte (`.plan .trip`), dann eine Karte „Zum Nachlesen“ (`.nach`) mit aufklappbaren Zeilen. In den Reisekarten stehen Termin, fünf Zeilen mit Bezeichnung links (Dauer, Anreise, Hotels, Zeit, Wetter), Höhepunkte und ein Textlink zur Reiseseite; `subgrid` hält die Zeilen über alle Karten auf gleicher Höhe. Keine beige Hervorhebung, keine Kürzel. Am Handy nennt die Jahrestabelle die Reisen mit kurzem Namen statt Kürzel.

### Reiseauswahl im Vergleich
„Welche Reisen zeigen?“ ist eine Reihe von Chips mit Auswahlkästchen, eingefasst wie die Reisegruppe (Faltlinie, 10px Rundung, Überschrift in Bricolage Grotesque). Ein gewählter Chip hat Papiergrün als Grund, einen Rahmen in Moosgrau und Schrift in Tannentinte, 40px hoch; ein abgewählter ist durchsichtig mit Faltlinie und Moosgrau. Das Kästchen selbst ist in Tannentinte gefüllt, nicht in Routenrot. Abgewählte Reisen verschwinden aus allen Abschnitten, „im Vorteil“ und „Was die Zahlen sagen“ rechnen dann nur unter den gezeigten. Im Druck entfällt die Auswahl.

### Reisejahr
Die Karte „Reisejahr 2027 auf einen Blick“ steht als erste im Vergleich (02.01.2027): je Reise eine Spalte und rechts „Zusammen“, leicht getönt. Die Zeilen sind die Arten (Flug oder Nachtzug, Hotels, Bahn und Nahverkehr, Eintritte, Einreise), jeweils Betrag und darunter in Label-Größe, was er enthält; darunter Endpreis als Summenzeile und „Euer Rahmen“ mit dem, was bleibt. Sie steht nur, wenn der Vergleich alle Reisen enthält. Auf der Einzelseite steht der Rahmen unter der Summe der Kurzfassung.

### Eigene Entwürfe in der Preistabelle
Ein eigener Entwurf neben einer Veranstalterreise (B2 neben B) ist eine eigene Spalte ohne Tönung; sein Kopf trägt den Buchstaben und ein Tag „eigener Entwurf“. Blöcke unter dem Endpreis beginnen mit einer Blocküberschrift (`.althead`, Bricolage Grotesque 1.125rem, 34px Abstand nach oben). Eigenständige Reisen ohne Veranstalter (Paris, New York) stehen als Spalten vorn.

### Recherche-Spalte
Die Spalte „Selbst gebucht“ im Vergleich ist die einzige getönte Fläche einer Tabelle: 14 % Bernstein im Kartenblatt, oben 10px gerundet, die Trennlinien mit Bernstein gemischt. Sie zeigt eigene Recherche statt Angaben des Veranstalters und hebt sich deshalb ab, wie mit dem Textmarker auf der Karte angestrichen. Der Kasten mit den Posten darunter trägt dieselbe Markierung nur als Unterstreichung in der Überschrift. Schmal wird jede Zelle der Spalte zu einem getönten Block unter der Zeile. Geschätzte Beträge tragen immer das kursive „geschätzt“. Die Spalte steht nur in der Preistabelle („Was es kostet“) und folgt deren Zeilen: Der selbst gebuchte Preis steht in derselben Zeile und für denselben Termin wie der Veranstalterpreis, je Reise eine Zeile mit Name links und Betrag rechts. Spalte und Kasten bleiben knapp: im Kasten je Reise die Gruppensummen; Hotels, Einzelposten, Quellen und Hinweise liegen eingeklappt hinter „Hotels und alle Posten“.

### Eingaben
Felder des Preisrechners und der Reisegruppe: Papiergrün als Grund, Faltlinie, 8px Rundung, mindestens 40px hoch, Beschriftung darüber als Label. Auswahlfelder tragen statt des Browserpfeils einen eigenen kleinen Pfeil in Moosgrau. Neben der Reisegruppe im Vergleich sitzt ein runder Info-Knopf (40px, Faltlinie, Moosgrau); er fährt den Hinweis zur Reisegruppe in 250ms aus und nach 5 Sekunden wieder ein; solange Maus oder Tastaturfokus auf Knopf oder Text liegen, bleibt er stehen.

### Bewegung
Alle Übergänge nutzen `cubic-bezier(0.22,1,0.36,1)` und dauern zwischen 80ms und 500ms. Bei „Bewegung reduzieren“ entfallen alle Animationen und Übergänge.

Die Karte hat als einzige eine längere, erzählende Bewegung, die Kamerafahrt (`engine.js`):
- Von Tag zu Tag fährt die Kamera nach van Wijk und Nuij: bei weiten Wegen zieht sie erst auf und fährt dann wieder heran (1,4 bis 2,6 Sekunden).
- Unterwegs bleibt sie näher an der Marke und gibt zur Ankunft den ganzen Tagesausschnitt frei. Der Endzustand eines Tages ist immer genau sein `view`.
- Ein Ort wird erst „hier“ (Bernstein), wenn die Route ihn erreicht; beim Abspielen zeigt das ein einzelner Bernsteinring (500ms). Bei Flügen hebt die Marke leicht ab.
- Die Marke zeigt das Verkehrsmittel des Abschnitts, auf dem sie gerade fährt (aus `legs`): Boot nur auf dem Wasser, Fahrzeug an Land, Zug auf der Schiene.
- Unterkunftsorte tragen ab dem Ankunftstag ein Haus statt eines Punktes. Am Ankunftstag steht unter dem Ortsnamen „Hotel · 3 Nächte“ (beim Schiff „Schiff · 1 Nacht“), und die Tageskarte nennt die Zeile „Neue Unterkunft“. Ausflugsziele und Durchgangsorte bleiben Punkte.
- Die Zeitleiste lässt sich mit Maus oder Finger ziehen und fährt dann stufenlos durch die Reise. Bei „Bewegung reduzieren“ springt das Ziehen von Tag zu Tag, Ring und Kamerafahrt entfallen.
- Wahrzeichen (`sights.js`) zeichnen sich in 1,1 Sekunden über ihren Ort, sobald er erreicht ist: Linie in Tinte, Fläche in Blattweiß, keine Farbe.
- Fährt die Reise nachts, wird der Kartengrund dunkel, oben links steht ein Mond. Namen und Route bleiben lesbar.
- „Präsentieren“ zeigt Karte, Tageskarte und Zeitleiste im Vollbild, ohne weitere Gestaltungsmittel.

Im Vergleich zählen die Beträge des Reisejahrs beim Öffnen einmal hoch (900ms), die Balken darunter wachsen mit. Die Gesamtsumme oben rechts zählt entlang ihrer Route (1400ms); jede Station setzt sich einmal (450ms), wenn die Linie sie erreicht. Ohne Bewegung steht alles sofort fertig da.

## Do's and Don'ts

### Do:
- **Do** jede Farbe über ihre Variable setzen und den hellen und dunklen Wert gemeinsam pflegen.
- **Do** Routenrot für den Weg und für Gewähltes als Linie verwenden, Bernstein für „hier“ und „schon vorbei“.
- **Do** neue Karten mit Kartenblatt, 1px Faltlinie, 14px Rundung und 20px Innenabstand bauen.
- **Do** Zahlen in Tabellenziffern setzen und Geschätztes mit der leisen Marke „geschätzt“ kennzeichnen.
- **Do** Umbrüche als Container Query auf `.wrap` schreiben und die Stufen 800px, 620px und 460px wiederverwenden.
- **Do** jede neue Bewegung mit einer Regel für „Bewegung reduzieren“ versehen.
- **Do** die CSS-Marken erhalten, an denen `compare.js` schneidet (`.head{`, `.stage{`, `.settings{`, `@media print{`, `/* glance */` bis `/* end glance */`).

### Don't:
- **Don't** Karten, Schaltflächen oder Kacheln mit Schatten versehen. Einen Schatten hat nur die Übersichtskarte.
- **Don't** Flächen außerhalb der Karte in Routenrot füllen.
- **Don't** Schrift kleiner als 0.875rem setzen.
- **Don't** eine dritte Schrift einführen oder Bricolage Grotesque für Fließtext nutzen.
- **Don't** Fotos, Zierverläufe oder Symbolbilder einbauen. Der einzige Verlauf ist die Unterstreichung des Ortsnamens.
- **Don't** die Farben der drei Tagesarten für anderes verwenden oder vertauschen.
- **Don't** Dateien von außen laden, auch keine Schriften. Neue Schriftschnitte kommen als Datei nach `fonts/` und über `fonts.js` in die Seite.

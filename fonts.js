// Schriften fest einbetten: liefert die @font-face-Regeln mit den Dateien aus fonts/ als data:-URL.
// So laden die fertigen Seiten nichts von außen. Quelle der Dateien: Fontsource (lateinischer Zeichensatz),
// Bricolage Grotesque ist auf die Schnitte 700 bis 800 und westeuropäische Zeichen gekürzt (fontTools), mehr nutzen die Seiten nicht.
// Lizenz SIL Open Font License 1.1, siehe fonts/LICENSE-*.txt.
const fs=require('fs'),path=require('path');
const FACES=[
 {family:'Bricolage Grotesque',file:'bricolage-grotesque-latin-opsz-700-800.woff2',weight:'700 800',
  range:'U+20-7E,U+A0-A3,U+A5-AC,U+AE-FF,U+131,U+152-153,U+2C6,U+2DA,U+2DC,U+2002,U+2009,U+200B,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+202F,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212'},
 {family:'Figtree',file:'figtree-latin-wght-normal.woff2',weight:'300 900',
  range:'U+D,U+20-7E,U+A0-AC,U+AE-FF,U+131,U+152-153,U+2C6,U+2DA,U+2DC,U+300-301,U+303-304,U+308,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'}
];
const css=FACES.map(f=>'@font-face{font-family:"'+f.family+'";font-style:normal;font-weight:'+f.weight+';font-display:swap;src:url(data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'fonts',f.file)).toString('base64')+') format("woff2");unicode-range:'+f.range+'}').join('\n');
// Das Skript stößt das Laden sofort an. Sonst beginnt der Browser erst beim ersten Text damit, zeigt kurz die Ersatzschrift
// und setzt die Seite beim Wechsel neu; am Handy sprang der Vergleich dabei sichtbar.
module.exports={css,html:'<style>'+css+'</style><script>try{document.fonts.forEach(f=>f.load())}catch{}</script>'};

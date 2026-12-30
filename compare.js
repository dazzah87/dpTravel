// node compare.js  ->  out/vergleich/index.html  (alle Reisen aus trips/ nebeneinander)
const fs=require('fs'),path=require('path'),M=require('./metrics.js');
const trips=fs.readdirSync(path.join(__dirname,'trips')).filter(f=>f.endsWith('.js')).map(f=>require('./trips/'+f)).sort((a,b)=>String(a.variant).localeCompare(String(b.variant)));
const tpl=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
const style=tpl.match(/<style>([\s\S]*?)<\/style>/)[1];
const base=style.slice(0,style.indexOf('.head{'));
const glance=style.slice(style.indexOf('/* glance */'),style.indexOf('/* end glance */'));
const head=style.slice(style.indexOf('.head{'),style.indexOf('.stage{'));
const settings=style.slice(style.indexOf('.settings{'),style.indexOf('@media print{'));
const K=trips.map(M.metrics),esc=M.esc,FL=trips.map(M.flights),hasFl=FL.every(Boolean);
const flCell=k=>f=>f?M.eur(f[k].price)+'<span class="legs">'+f[k].text.map(esc).join('<br>')+'</span>':'nicht recherchiert';
const flVals=fn=>hasFl?best(FL.map(fn),true):null;
const best=(vals,low)=>{const b=low?Math.min(...vals):Math.max(...vals);return vals.filter(v=>v===b).length===1?vals.indexOf(b):-1};
const rows=[
 ['Dauer',K.map(k=>k.N+' Tage'),null],
 ['Reiseart',trips.map(t=>esc(t.facts[1])),null],
 ['Preis pro Erwachsenem',K.map(k=>k.adultMin===k.adultMax?M.eur(k.adultMin):M.eur(k.adultMin)+' bis '+M.eur(k.adultMax)),best(K.map(k=>k.adultMin),true)],
 ['2 Erwachsene + 1 Kind, günstigste Reisezeit',K.map(k=>M.eur(k.familyMin)+' (Kind '+esc(k.childCol.replace(/^Kind\s*/,''))+')'),best(K.map(k=>k.familyMin),true)],
 ['Transferzeit laut Programm',K.map(k=>M.fmtH(k.hours)),best(K.map(k=>k.hours),true)],
 ['Längste Etappe',K.map(k=>M.fmtH(k.longest)+', Tag '+k.longestDay),best(K.map(k=>k.longest),true)],
 ['Etappen ab 3 Std.',K.map(k=>String(k.longDrives)),best(K.map(k=>k.longDrives),true)],
 ['Hotelwechsel',K.map(k=>String(k.changes)),best(K.map(k=>k.changes),true)],
 ['Freie Tage',K.map(k=>String(k.free)),best(K.map(k=>k.free),false)],
 ['Programmtage',K.map(k=>String(k.program)),null],
 ['Reisetage',K.map(k=>String(k.travel)),best(K.map(k=>k.travel),true)],
 ['Google-Bewertung der Unterkünfte',K.map(k=>k.ratings.length?String(Math.min(...k.ratings).toFixed(1)).replace('.',',')+' bis '+String(Math.max(...k.ratings).toFixed(1)).replace('.',',')+' von 5':'keine Angabe'),null],
 ['Altersempfehlung',trips.map(t=>esc(t.facts[2])),null],
 ['Zeitverschiebung',trips.map(t=>esc(t.tz[0])+', '+esc(t.tz[1])),null],
 ['Flug ab Deutschland',trips.map(t=>esc(t.flight.out)+' '+esc(t.flight.back)),null],
 ['Flugtermin',FL.map(f=>f?esc(f.dates):'nicht recherchiert'),null],
 ['Reisepreis zum Flugtermin, '+esc(M.partyLabel),FL.map(f=>f?M.eur(f.trip)+' ('+esc(f.season)+')':'nicht recherchiert'),flVals(f=>f.trip)],
 ['Günstigster Flug, '+esc(M.partyLabel),FL.map(flCell('cheap')),flVals(f=>f.cheap.price)],
 ['Gesamt mit günstigstem Flug',FL.map(f=>f?M.eur(f.cheap.total):'nicht recherchiert'),flVals(f=>f.cheap.total)],
 ['Schnellster Flug, '+esc(M.partyLabel),FL.map(flCell('fast')),flVals(f=>f.fast.price)],
 ['Gesamt mit schnellstem Flug',FL.map(f=>f?M.eur(f.fast.total):'nicht recherchiert'),flVals(f=>f.fast.total)]
];
const names=trips.map(t=>(t.variant?esc(t.variant)+': ':'')+esc(t.h1));
const table='<table><thead><tr><td></td>'+names.map(n=>'<th scope="col">'+n+'</th>').join('')+'</tr></thead><tbody>'+
 rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r[1].map((v,i)=>'<td'+(r[2]===i?' class="win"':'')+'>'+v+(r[2]===i?' <span class="badge">weniger ist hier besser</span>'.replace('weniger ist hier besser',r[0]==='Freie Tage'?'mehr':'im Vorteil'):'')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
// kurze, aus den Zahlen abgeleitete Einordnung
const verdict=[];
const cmp=(label,vals,low,fmt)=>{const i=best(vals,low);if(i<0)return;verdict.push('<li><b>'+label+':</b> '+names[i]+' ('+fmt(vals[i])+' gegenüber '+vals.filter((v,j)=>j!==i).map(fmt).join(' und ')+')</li>')};
if(trips.length>1){cmp('Weniger Zeit im Auto und Boot',K.map(k=>k.hours),true,M.fmtH);cmp('Mehr freie Tage',K.map(k=>k.free),false,String);cmp('Weniger Hotelwechsel',K.map(k=>k.changes),true,String);
 cmp('Günstiger für 2 Erwachsene + 1 Kind',K.map(k=>k.familyMin),true,M.eur);cmp('Mehr Programmtage',K.map(k=>k.program),false,String);
 if(hasFl){cmp('Günstiger mit dem günstigsten Flug',FL.map(f=>f.cheap.total),true,M.eur);cmp('Günstiger mit dem schnellsten Flug',FL.map(f=>f.fast.total),true,M.eur);cmp('Kürzeste Flugzeit hin und zurück',FL.map(f=>f.fast.hours),true,M.fmtH)}}
const cards=trips.map((t,i)=>'<article class="trip"><h2>'+names[i]+'</h2><p class="sub">'+esc(t.sub)+'</p><ul class="facts">'+t.facts.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'+
 '<div class="bars">'+M.bars(t,false)+'</div><h3>Höhepunkte</h3><ul class="hi">'+t.highlights.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul>'+
 '<h3>Stationen</h3><ul class="hi">'+t.days[t.days.length-1].li.map(h=>'<li>'+esc(typeof h==='string'?h:h.t)+'</li>').join('')+'</ul>'+
 '<p class="small">Quelle: <a href="'+esc(t.url)+'" target="_blank" rel="noopener">'+esc(new URL(t.url).hostname.replace(/^www\./,''))+'</a>, Stand '+esc(t.stand)+'</p></article>').join('');
const title='Reisevergleich';
const html=`<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script>try{document.querySelector('meta[name="color-scheme"]').content=localStorage.getItem("color-scheme")??"light dark"}catch{}</script>
<title>${esc(title)}</title>
<meta name="claude:search" content="Vergleich zweier Familienreisen nebeneinander: Dauer, Preise, Transferzeit, Hotelwechsel, freie Tage, Zeitverschiebung, Flugpreise, Flugzeiten und Gesamtpreis mit Flug ab Frankfurt. Dazu je Reise ein Balkenbild der Tage, Höhepunkte und Stationen. Eine Vergleichstabelle mit kurzer Einordnung aus den Zahlen.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${base}${head}${glance}details summary{cursor:pointer}
${settings}
.box,.trip{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:12px}
.box h2,.trip h2{font-size:1.35rem}.trip h3{font-size:1.1rem}
.sub{margin:0;color:var(--muted)}
.tablewrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:1rem;font-variant-numeric:tabular-nums}
th,td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
thead th{font-family:var(--display);font-size:1.05rem}
tbody th{color:var(--muted);font-weight:600;width:22%}
td.win{font-weight:700}
.badge{display:inline-block;border:1px solid var(--route);color:var(--route);border-radius:999px;padding:0 8px;font-size:.875rem;font-weight:600;white-space:nowrap}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.hi,.verdict{margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:7px}
.legs{display:block;font-size:.875rem;font-weight:400;color:var(--muted);margin-top:3px}
.small{font-size:.875rem;color:var(--muted);margin:0}.small a{color:inherit}
@container (max-width:620px){thead{display:none}tbody tr{display:grid;grid-template-columns:repeat(${trips.length},minmax(0,1fr));gap:2px 10px;padding:9px 0;border-bottom:1px solid var(--line)}tbody th{grid-column:1/-1;width:auto}th,td{border:0;padding:0}td::before{content:attr(data-n);display:block;font-size:.875rem;color:var(--muted);font-weight:600}}
@media print{:root,:root[data-theme="dark"],:root:not([data-theme="light"]){color-scheme:light}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{background:#fff}.wrap{max-width:none;padding:0}.box,.trip{break-inside:avoid}}
</style>
</head>
<body>
<div class="wrap">
<header class="head"><div><h1>Reisevergleich</h1><p>${trips.length} Varianten nebeneinander: ${names.join(', ')}</p></div>${M.themeHtml}</header>
<section class="box"><h2>Die Zahlen</h2><div class="tablewrap">${table.replace(/<td( class="win")?>/g,(m)=>m)}</div>
<p class="small">Transferzeit: Summe der im Programm genannten Fahr- und Bootszeiten, ohne Flüge und Zug. Reisepreise ohne An- und Abreise und ohne optionale Ausflüge; die günstigste Reisezeit kann eine andere sein als der Flugtermin. Hotelbewertungen von Google, Stand ${esc(trips[0].ratingsAsOf||trips[0].stand)}.</p>
${hasFl?'<p class="small">Flüge: ab '+esc(M.F.from)+', Economy mit Aufgabegepäck, Preis für '+esc(M.partyLabel)+' ('+esc(M.F.childAge)+') zusammen, Hin- und Rückflug. Quelle: <a href="'+esc(M.F.sourceUrl)+'" target="_blank" rel="noopener">'+esc(M.F.source)+'</a>, Stand '+esc(M.F.asOf)+'. Flugpreise sind Momentaufnahmen und ändern sich täglich. Abflugort, Termin und Alter des Kindes sind Annahmen. „Günstigster Flug“ ist das günstigste Angebot, das zum Programm passt, „schnellster“ das mit der kürzesten Flugzeit. '+trips.map((t,i)=>names[i]+': '+esc(FL[i].note)).join(' ')+'</p>':''}</section>
${verdict.length?'<section class="box"><h2>Was die Zahlen sagen</h2><ul class="verdict">'+verdict.join('')+'</ul></section>':''}
<section class="pair">${cards}</section>
${M.legend}
</div>
<script>${M.themeJs}</script>
</body>
</html>`;
// Spaltenname je Zelle für die schmale Ansicht
let col=0;const out=html.replace(/<tr><th scope="row">|<td( class="win")?>/g,m=>{if(m.startsWith('<tr')){col=0;return m}const n=names[col++];return m.replace('<td','<td data-n="'+n+'"')});
const dir=path.join(__dirname,'out','vergleich');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),out);
console.log('vergleich',(out.length/1024).toFixed(0)+' KB',names.join(' | '));

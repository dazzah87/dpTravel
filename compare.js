// node compare.js  ->  out/vergleich/index.html  (alle Reisen aus trips/ nebeneinander)
const fs=require('fs'),path=require('path'),M=require('./metrics.js');
// node compare.js [reise ...]: ohne Angabe alle Reisen, sonst nur die genannten; Reisen mit compare:false (eigene Entwürfe mit basis) sind keine eigene Reise, sondern eine Spalte neben ihrer Reise
const only=process.argv.slice(2);
const files=fs.readdirSync(path.join(__dirname,'trips')).filter(f=>f.endsWith('.js')).map(f=>require('./trips/'+f)),byVar=(a,b)=>String(a.variant).localeCompare(String(b.variant));
const trips=files.filter(t=>t.compare!==false&&t.prices&&(!only.length||only.includes(t.slug))).sort(byVar);
// Eigenständige eigene Entwürfe (own ohne basis, etwa new-york): eine eigene Spalte ohne Veranstalter daneben, mit eigenen Flügen, Gebühren und eigenem Wetter
// Eigenständige Entwürfe stehen vorn, in der Reihenfolge aus jahr.js (Paris, New York), sonst nach Variante
const JAHR=(()=>{try{return require('./jahr.js').trips||[]}catch{return []}})(),jIdx=t=>{const i=JAHR.indexOf(t.slug);return i<0?JAHR.length:i};
const solos=files.filter(t=>t.compare!==false&&t.own&&!t.prices&&!t.basis&&(!only.length||only.includes(t.slug))).sort((a,b)=>jIdx(a)-jIdx(b)||byVar(a,b));
// Eigene Entwürfe (compare:false mit basis): keine eigene Reise im Vergleich, sondern eine Spalte neben der Reise, auf der sie beruhen
const owns=files.filter(t=>t.compare===false&&t.own&&trips.some(b=>b.slug===t.basis)).sort(byVar);
// Reisejahr (jahr.js). Übersicht (PLAN): Gibt es nur eigene Entwürfe und gehören alle zum Reisejahr, stehen die Reisen fest. Dann zeigt die Seite das Jahr statt eines Vergleichs:
// Kosten, je Reise eine Karte, der Rest eingeklappt; ohne Reisegruppe, Reiseauswahl und Vergleichstabelle. Kommt eine Veranstalterreise dazu, erscheint wieder der Vergleich.
const Y=M.year(only),PLAN=!!Y&&!trips.length&&!owns.length&&solos.length===Y.items.length&&solos.every(t=>Y.items.some(x=>x.slug===t.slug));
const tpl=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
const style=tpl.match(/<style>([\s\S]*?)<\/style>/)[1];
const base=style.slice(0,style.indexOf('.head{'));
const glance=style.slice(style.indexOf('/* glance */'),style.indexOf('/* end glance */'));
const head=style.slice(style.indexOf('.head{'),style.indexOf('.stage{'));
const settings=style.slice(style.indexOf('.settings{'),style.indexOf('@media print{'));
const K=trips.map(M.metrics),esc=M.esc,FL=trips.map(M.flights),hasFl=FL.every(Boolean);



const names=trips.map(t=>(t.variant?esc(t.variant)+': ':'')+esc(t.h1));
// Kurzname für die schmale Ansicht, in der jede Zelle ihre Reise nennt: Variante und Seitentitel ohne "Trip"
const shorts=trips.map(t=>(t.variant?esc(t.variant)+': ':'')+esc(t.title.replace(/\s*(Reiseverlauf|Trip)$/,'')));
// Preise, die von der Reisegruppe abhängen, rechnet party.js: hier für die Startgruppe, im Browser für die gewählte
// Nebenkosten (nebenkosten.js) und Wetter im Reisemonat (wetter.js): beides erscheint nur, wenn es für jede Reise Angaben gibt
const NK=require('./nebenkosten.js'),W=require('./wetter.js'),hasNk=hasFl&&trips.every(t=>NK.trips[t.slug]),hasW=trips.every(t=>W.trips[t.slug]);
const deg=n=>String(Math.round(n)),rng=(a,u)=>{const lo=Math.min(...a),hi=Math.max(...a);return (lo===hi?lo:lo+' bis '+hi)+u};
const wSt=trips.map(t=>hasW?W.trips[t.slug].stations:[]),wDays=wSt.map(s=>rng(s.map(x=>x.rd),'')),wMm=wSt.map(s=>rng(s.map(x=>x.mm),'\u00a0mm'));
// Reisen mit eigenem Termin tragen in wetter.js ein eigenes month; sind die Monate verschieden, steht der Monat je Reise dabei.
const MONTHS=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],MDAYS=[31,28,31,30,31,30,31,31,30,31,30,31];
const wMon=trips.map(t=>hasW?W.trips[t.slug].month||W.month:''),wLen=wMon.map(m=>MDAYS[MONTHS.indexOf(m)]||31);
// Der Monat in wetter.js muss zum Flugtermin passen (Monat des ersten oder letzten Tages); sonst stünden Werte eines anderen Monats unter falscher Überschrift
if(hasW)trips.forEach((t,i)=>{if(!MONTHS.includes(wMon[i])){console.error('wetter.js: month fehlt oder ist kein Monatsname bei '+t.slug);process.exit(1)}
 const ms=FL[i]?[...String(FL[i].dates).matchAll(/\d{2}\.(\d{2})\./g)].map(m=>MONTHS[+m[1]-1]):[];
 if(ms.length&&!ms.includes(wMon[i])){console.error('wetter.js: month '+wMon[i]+' bei '+t.slug+' passt nicht zum Flugtermin '+FL[i].dates+' in flights.js. Eigenes month eintragen und die Werte für den Monat recherchieren.');process.exit(1)}});
// Eigene Entwürfe mit eigenem Termin (japan-entschleunigt-herbst) können in wetter.js einen eigenen Eintrag tragen: eigener Monat, eigene Stationen. Ohne Eintrag gelten Wetter und Monat der Reise aus basis
const wO={};if(hasW)for(const o of [...owns,...solos]){const w=W.trips[o.slug];if(!w){if(solos.includes(o)&&!o.own.travel){console.error('wetter.js: Eintrag fehlt für '+o.slug+' (eigenständiger Entwurf, braucht eigenes Wetter)');process.exit(1)}continue}const mon=w.month||W.month,f=M.flights(o);
 if(!MONTHS.includes(mon)){console.error('wetter.js: month fehlt oder ist kein Monatsname bei '+o.slug);process.exit(1)}
 const ms=f?[...String(f.dates).matchAll(/\d{2}\.(\d{2})\./g)].map(m=>MONTHS[+m[1]-1]):[];
 if(ms.length&&!ms.includes(mon)){console.error('wetter.js: month '+mon+' bei '+o.slug+' passt nicht zum Flugtermin '+f.dates+' in flights.js. Eigenes month eintragen und die Werte für den Monat recherchieren.');process.exit(1)}
 wO[o.slug]={w,mon,len:MDAYS[MONTHS.indexOf(mon)],days:rng(w.stations.map(x=>x.rd),''),mm:rng(w.stations.map(x=>x.mm),'\u00a0mm')}}
const wOne=[...wMon,...Object.values(wO).map(x=>x.mon)].every(m=>m===wMon[0]),wTitle=wOne?'im '+esc(wMon[0]):'im Reisemonat';
// what: wofür die Gebühr ist, steht in jeder Spalte ausgeschrieben, weil jede andere Spalte ausgeblendet sein kann (Daryl, 31.12.2026)
const nkData=t=>({visa:NK.trips[t.slug].visa.eur,what:M.esc(NK.trips[t.slug].visa.what||'')});
const P0=M.F.party,Ps=trips.map((t,i)=>Object.assign(M.priceData(t,names[i]),hasNk?{extras:nkData(t)}:{})),V=M.Party.view(Ps,P0.adults,P0.ages);
const pl='<span class="party">'+esc(V.party)+'</span>',dyn=(label,key)=>[label,V.rows[key],V.wins[key],key];
// Selbst gebucht: eigene Recherche aus diy.js, je Reise Posten, Summe und Puffer; nur mit Flugdaten, weil die Spalte bei den Preisen zum Flugtermin steht
const D=require('./diy.js'),r10=n=>Math.round(n/10)*10,dParty=M.Party.label(D.party.adults,D.party.ages),tag=i=>esc(trips[i].variant||trips[i].title);
// Die Endpreise dieser Spalte nehmen den Flugpreis der Suche unverändert, deshalb muss die Gruppe von diy.js zur Flugsuche passen
{const s=M.F.searched;if(hasFl&&!(D.party.adults===s.adults&&D.party.ages.length===s.children&&D.party.ages.every(a=>a<=11))){console.error('diy.js: party ('+dParty+') passt nicht zur Flugsuche in flights.js (searched: '+s.adults+' Erwachsene + '+s.children+' Kind bis 11 Jahre). Beides auf dieselbe Gruppe bringen.');process.exit(1)}}
{const bad=[];for(const t of trips)for(const g of (D.trips[t.slug]||{}).groups||[])for(const x of g.items||[])if(typeof x[2]!=='number'||!(x[2]>0))bad.push(t.slug+': '+x[0]);
 if(bad.length){console.error('diy.js: Posten ohne Preis:\n- '+bad.join('\n- '));process.exit(1)}}
const diy=trips.map((t,i)=>{const d=D.trips[t.slug];if(!d||!hasFl)return null;
 const groups=d.groups.map(g=>({...g,sum:g.items.reduce((a,x)=>a+x[2],0)})),sub=groups.reduce((a,g)=>a+g.sum,0),buf=Math.round(sub*D.buffer),total=r10(sub+buf);
 return {groups,sub,buf,total,notes:d.notes,agency:M.Party.quote(Ps[i],D.party.adults,D.party.ages).trip}});
const hasDiy=diy.some(Boolean),dQ=Ps.map(P=>M.Party.quote(P,D.party.adults,D.party.ages));


// Hotelzeile: je Haus Link zum Google-Eintrag, Nächte, Sterne (Hotelkategorie) und Google-Bewertung; fehlt eine Angabe, steht das da
const hMeta=(s,own,r,src,b)=>M.glue((s?s+(s===1?' Stern':' Sterne')+(own?' (eigene Angabe des Hauses)':src?' (laut '+esc(src)+')':''):'Sterne: keine Angabe')+(!r&&b?', Booking.com '+b.toFixed(1).replace('.',',')+' von 10':', Google '+(r?r.toFixed(1).replace('.',',')+' von 5':'keine Angabe')));
const hLink=(name,h)=>'<a href="'+esc(M.hotelUrl(name,h))+'" target="_blank" rel="noopener">'+esc(name)+'</a>';
const hList=t=>'<ul class="hl">'+t.stays.map(s=>{const h=(t.hotels||{})[s[3]]||{},n=s[2]-s[1]+1;return /zug/i.test(s[3])?'<li>'+esc(s[3])+'<span class="legs">Nacht im Zug, kein Hotel</span></li>':'<li>'+hLink(s[3],h)+'<span class="legs">'+n+(n===1?'\u00a0Nacht':'\u00a0Nächte')+', '+hMeta(h.s,h.sOwn,h.r,h.sSrc,h.b)+'</span></li>'}).join('')+'</ul>';

// Alle Übernachtungen (stay:true in diy.js), auch die Nacht auf dem Schiff; ist ein Teil davon geschätzt, steht das dabei
const dHotels=d=>{const g=d.groups.filter(g=>g.stay);return g.length?M.eur(g.reduce((a,x)=>a+x.sum,0))+(g.some(x=>x.est)?' <span class="est">teils geschätzt</span>':''):'keine Angabe'};
// Ersparnis gegenüber dem Veranstalter für dieselbe Gruppe und dieselben Flüge; nur wenn selbst gebucht günstiger ist.
// Sie ist genau die Differenz der beiden Endpreise, die in der Zeile stehen
const dSave=(d,i)=>{const f=FL[i].cheap.raw,v=d?d.agency+f-r10(d.total+f):0;return v>0?'<span class="save"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5"/></svg>'+M.eur(v)+' günstiger</span>':''};
// Spalten: je Reise die Fassung des Veranstalters (A), dieselbe Route selbst gebucht aus diy.js (A1) und eigene Entwürfe, die auf ihr beruhen (A2 ...).
// val: feste Beträge der eigenen Fassungen, sie gelten nur für die Gruppe aus diy.js. base: Spalte der Reise; df: Spalte mit denselben Flügen (-1 = eigene Flüge)
const short=t=>esc(t.title.replace(/\s*Reiseverlauf$/,'')),cols=[];
// Fehlen einer Veranstalterreise die Flüge (hasFl), zeigt der Vergleich keine Flugpreise; Spalten, die an Flügen hängen, entfallen dann mit Hinweis. Eine Reise mit own.travel bleibt
if(!hasFl)console.warn('Hinweis: In flights.js fehlen Flüge für '+trips.filter((t,i)=>!FL[i]).map(t=>t.slug).join(', ')+'. Der Vergleich zeigt deshalb keine Flugpreise'+((x=>x.length?' und lässt diese Spalten weg: '+x.join(', '):''))([...solos.filter(o=>!o.own.travel),...owns].map(o=>o.slug))+'.');
for(const o of solos){const tr=o.own.travel,f=tr?null:M.flights(o),O=M.own(o);if(!tr&&!hasFl)continue;if(!f&&!tr){console.warn('Hinweis: '+o.slug+' hat keine Flüge in flights.js und fehlt deshalb im Vergleich.');continue}
 if(!(o.own.party.adults===D.party.adults&&String(o.own.party.ages)===String(D.party.ages))){console.error(o.slug+': own.party passt nicht zu party in diy.js. Beides auf dieselbe Gruppe bringen.');process.exit(1)}
 // own.travel (Paris im Nachtzug): Die Anreise steckt in der Rechnung, Flüge gibt es nicht; ohne Eintrag in nebenkosten.js fallen keine Gebühren an
 const nk=NK.trips[o.slug];if(hasNk&&!nk&&!tr){console.error('nebenkosten.js: Eintrag fehlt für '+o.slug);process.exit(1)}
 const x=hasNk&&nk?nk.visa.eur*(D.party.adults+D.party.ages.length):0,c=O.total+(f?f.cheap.raw:0),vo=o.variant&&!PLAN?esc(o.variant)+': ':'';
 cols.push({k:'o',solo:true,ti:-1,t:o,K:M.metrics(o),fl:f,base:cols.length,df:-1,O,same:{cheap:false,fast:false},nk,id:o.slug,v:esc(o.variant||short(o)),name:vo+esc(o.h1),short:vo+short(o),
  val:{trip:O.total,cheap:f?f.cheap.raw:null,cheapTotal:c,extras:x,withExtras:c+x,fast:f?f.fast.raw:null,fastTotal:f?O.total+f.fast.raw:null}})}
trips.forEach((t,ti)=>{const base=cols.length,fl=FL[ti],x=hasNk?dQ[ti].extras:0,v=esc(t.variant||short(t));
 cols.push({k:'a',ti,t,K:K[ti],fl,base,df:-1,id:t.slug,v,name:names[ti],short:shorts[ti]});
 if(diy[ti]){const d=diy[ti],c=r10(d.total+fl.cheap.raw),v1=t.variant?esc(t.variant)+'1':'';
  cols.push({k:'d',ti,t,K:K[ti],fl,base,df:base,d,v:v1||'selbst gebucht',name:(v1?v1+': ':'')+short(t)+', selbst gebucht',short:(v1?v1+': ':'')+'selbst gebucht',
   val:{trip:d.total,cheap:fl.cheap.raw,cheapTotal:c,extras:x,withExtras:c+x,fast:fl.fast.raw,fastTotal:r10(d.total+fl.fast.raw)}})}
 if(hasFl)for(const o of owns.filter(o=>o.basis===t.slug)){const f=M.flights(o),O=M.own(o);if(!f)continue;
  if(!(o.own.party.adults===D.party.adults&&String(o.own.party.ages)===String(D.party.ages))){console.error(o.slug+': own.party passt nicht zu party in diy.js. Beides auf dieselbe Gruppe bringen.');process.exit(1)}
  // same in flights.js übernimmt die Flüge der Reise, eigene Angaben daneben gehen vor: dieselben Flüge sind es nur, wenn Preis und Zeit übereinstimmen
  const sk=k=>(M.F.trips[o.slug]||{}).same===t.slug&&f[k].raw===fl[k].raw&&f[k].hours===fl[k].hours,same={cheap:sk('cheap'),fast:sk('fast')},c=O.total+f.cheap.raw,vo=o.variant?esc(o.variant)+': ':'';
  cols.push({k:'o',ti,t:o,K:M.metrics(o),fl:f,base,df:same.cheap&&same.fast?base:-1,O,same,id:o.slug,v:esc(o.variant||short(o)),name:vo+esc(o.h1),short:vo+short(o),
   val:{trip:O.total,cheap:f.cheap.raw,cheapTotal:c,extras:x,withExtras:c+x,fast:f.fast.raw,fastTotal:O.total+f.fast.raw}})}});
// data-cs: sichtbar, solange eine der genannten Spalten gezeigt wird (die Reise selbst oder ihre selbst gebuchte Fassung)
// Stand der Flugsuche: einer, wenn er für alle gezeigten Reisen gleich ist, sonst der allgemeine und dazu jede Reise mit eigenem asOf in flights.js
const FLTRIPS=[...trips,...solos].filter(t=>M.F.trips[t.slug]).map(t=>[t.h1,M.F.trips[t.slug].asOf||M.F.asOf]);
const FLASOF=new Set(FLTRIPS.map(x=>x[1])).size===1?FLTRIPS[0][1]:M.F.asOf+FLTRIPS.filter(x=>x[1]!==M.F.asOf).map(x=>', '+x[0]+' '+x[1]).join('');
// Spanne der Hotelbewertungen, getrennt nach Google (von 5) und Booking.com (von 10)
const ratingRange=t=>{const H=t.stays.map(s=>(t.hotels||{})[s[3]]).filter(Boolean),n1=v=>v.toFixed(1).replace('.',','),span=(v,z)=>{if(!v.length)return '';const a=n1(Math.min(...v)),b=n1(Math.max(...v));return (a===b?a:a+' bis '+b)+z};
 return [span(H.filter(h=>h.r).map(h=>h.r),' von 5 (Google)'),span(H.filter(h=>!h.r&&h.b).map(h=>h.b),' von 10 (Booking.com)')].filter(Boolean).map(M.glue).join('<br>')||'keine Angabe'};
const csAt=ci=>'data-cs="'+cols.map((c,i)=>i===ci||(c.k==='d'&&c.base===ci)?i:-1).filter(i=>i>=0).join(',')+'"';
const bv=c=>cols[c.base].v,est=s=>'<span class="est">'+s+'</span>',legs=s=>'<span class="legs">'+s+'</span>';
// Zellen der eigenen Fassungen: der Betrag gilt nur für die recherchierte Gruppe, für jede andere steht der Hinweis da
const fixed=inner=>'<span class="dv">'+inner+'</span><span class="dn" hidden>nur für '+esc(dParty)+' gerechnet</span>';
const swap=c=>{const w=(D.trips[c.t.slug]||{}).swap||[];return legs('dieselben Häuser wie '+bv(c)+(w.length?', nur in '+w.map(x=>esc(x.place)+' '+hLink(x.name)+' statt '+esc(x.for)+' ('+hMeta(x.s,0,x.r)+')').join('; '):''))};
const pCell=(c,key)=>{if(key==='dates')return c.fl?esc(c.fl.dates):c.solo&&c.t.own.dates?esc(c.t.own.dates):'nicht recherchiert';
 if(c.k==='a')return key==='hotels'?hList(c.t):V.rows[key][c.ti];
 const x=c.val,d=c.k==='d',rough=est(d?'geschätzt':c.O.est?'teils geschätzt':'eigene Rechnung');
 switch(key){
  case 'hotels':return d?fixed('darin '+dHotels(c.d)+swap(c)):hList(c.t);
  case 'trip':return fixed('rund '+M.eur(x.trip)+est(d?'geschätzt, ohne durchgehende Reiseleitung. <a href="#diy">So setzt sich der Preis zusammen</a>':'eigene Rechnung'+(c.O.est?', darin '+M.eur(c.O.est)+' geschätzt':'')+'. Alle Posten auf der Seite „'+esc(c.t.h1)+'“'));
  case 'cheap':case 'fast':if(!c.fl)return 'im Reisepreis enthalten'+legs(esc(c.t.own.travel));return fixed(M.eur(x[key])+legs(d?'dieselben Flüge wie '+bv(c):c.fl[key].text.map(esc).join('<br>')));
  case 'cheapTotal':return fixed('rund '+M.eur(x.cheapTotal)+(d?dSave(c.d,c.ti):'')+rough);
  case 'extras':{const v=c.solo?(c.nk||{}).visa:NK.trips[trips[c.ti].slug].visa,n=D.party.adults+D.party.ages.length;
   return fixed(M.eur(x.extras)+legs(!v?'Reise innerhalb der EU, keine Einreisegebühr':(v.eur?n+' × '+M.eur(v.eur)+(v.what?', ':''):'')+esc(v.what||'')))}
  default:return x[key]==null?'entfällt, An- und Abreise stehen schon im Reisepreis':fixed('rund '+M.eur(x[key])+rough)}};
// Zeile der Tabelle: label, cell je Spalte, val = Zahl für „im Vorteil“ (ohne val kein Vorteil), low = weniger ist besser, key = Zeile, die mit der Reisegruppe rechnet
const R=(label,cell,val,low)=>({label,cell,val,low});
const rows=[
 R('Dauer',c=>c.K.N+' Tage'),
 Object.assign(R('Reiseart',c=>c.k==='d'?'selbst gebucht, dieselbe Route wie '+bv(c):esc(c.t.facts[1])),{same:true}),
 R('Transferzeit laut Programm',c=>M.fmtH(c.K.hours)+(c.K.rail?legs('davon '+M.fmtH(c.K.rail)+' in der Bahn'):''),c=>c.K.hours,true),
 R('Längste Etappe',c=>M.fmtH(c.K.longest)+', Tag '+c.K.longestDay,c=>c.K.longest,true),
 R('Etappen ab 3 Std.',c=>String(c.K.longDrives),c=>c.K.longDrives,true),
 R('Hotelwechsel',c=>String(c.K.changes),c=>c.K.changes,true),
 R('Freie Tage',c=>String(c.K.free),c=>c.K.free,false),
 R('Programmtage',c=>String(c.K.program)),
 R('Reisetage',c=>String(c.K.travel),c=>c.K.travel,true),
 R('Bewertung der Unterkünfte<span class="tag">Google, wo sie fehlt Booking.com</span>',c=>ratingRange(c.t)),
 Object.assign(R('Altersempfehlung',c=>esc(c.t.facts[2])),{same:true}),
 hasW&&R('Regentage '+wTitle+' je Station<span class="tag"><a href="#wetter">Wetter '+wTitle+'</a></span>',c=>{const i=c.ti,x=c.k==='o'&&wO[c.t.slug];return c.solo&&!x?'nicht recherchiert':x?x.days+' von '+x.len+(wOne?'':' im '+esc(x.mon))+', '+esc(x.w.season):wDays[i]+' von '+wLen[i]+(wOne?'':' im '+esc(wMon[i]))+', '+esc(W.trips[trips[i].slug].season)}),
 R('Zeitverschiebung',c=>c.t.tz?esc(c.t.tz[0])+', '+esc(c.t.tz[1]):'keine'),
 R('Anreise ab Deutschland',c=>c.t.flight?esc(c.t.flight.out)+' '+esc(c.t.flight.back):c.t.arrival?esc(c.t.arrival.h)+legs(esc(c.t.arrival.text)):'keine Angabe'),
 R('Katalogpreis pro Erwachsenem',c=>c.k!=='a'?est('kein Katalogpreis'):c.K.adultMin===c.K.adultMax?M.eur(c.K.adultMin):M.eur(c.K.adultMin)+' bis '+M.eur(c.K.adultMax),c=>c.k==='a'?c.K.adultMin:null,true),
 Object.assign(R('Reisepreis zur günstigsten Reisezeit, '+pl,c=>c.k==='a'?V.rows.family[c.ti]:est('nur zum Termin gerechnet')),{key:'family'})
].filter(Boolean);
// Preise zum Flugtermin: hier steht die eigene Recherche in denselben Zeilen wie die Veranstalter
const extraFl=trips.map((t,i)=>{const m=!(M.F.trips[t.slug]||{}).extra&&/Flug ([^,.]+)/.exec(t.notIncluded||'');return m?'Bei '+esc(t.variant||shorts[i])+' fehlt außerdem der Flug '+esc(m[1])+(hasDiy?', beim Veranstalter wie bei „Selbst gebucht“':'')+'.':''}).filter(Boolean).join(' ');
const notIn=(hasNk?'<b>Nicht in „Reise und Flüge“:</b> Einreise und Visa. Die Gebühren stehen darunter und zählen erst in der Zeile „Endpreis“ mit. <b>In keiner Zeile enthalten</b>, weil sich dafür kein sicherer Betrag nennen lässt: Mahlzeiten außerhalb des Programms, Trinkgelder, optionale Ausflüge, Impfungen und persönliche Ausgaben. Eine Reiserücktrittsversicherung ist freiwillig und nicht eingerechnet. '
 :'<b>Nicht im Endpreis:</b> optionale Ausflüge, Visa, Versicherung, Trinkgelder und Mahlzeiten außerhalb des Programms. ')+extraFl;
// Stand der Bewertungen: jedes Datum, das eine Reise nennt, einmal
const asOfs=[...new Set(trips.map(t=>t.ratingsAsOf).filter(Boolean))];
const PR=(label,key)=>key==='dates'||key==='hotels'||V.rows[key]?{label,key,cell:c=>pCell(c,key)}:null;
const priceRows=[
 PR('Termin','dates'),
 PR('Reisepreis<span class="tag">'+(trips.length?'Preistabelle des Veranstalters oder eigene Rechnung':'eigene Rechnung mit allen Posten')+'</span>','trip'),
 // Hotels stecken beim Veranstalter im Reisepreis (kein Einzelpreis genannt); bei Selbst gebucht steht der Betrag aus diy.js
 PR('darin Hotels<span class="tag">Sterne laut Booking.com, Bewertung von Google oder Booking.com'+(asOfs.length?', Stand '+esc(asOfs.join(' und ')):'')+'</span>','hotels'),
 PR('Flüge, günstigste<span class="tag">Flugsuche vom '+esc(FLASOF)+'</span>','cheap'),
 // Summe steht unten: Reisepreis plus günstigste Flüge
 // Endpreis heißt nur die Summe mit Einreise und Visa; ohne Gebühren in nebenkosten.js ist die Summe aus Reise und Flügen der Endpreis
 PR((hasNk?'Reise und Flüge':'Endpreis')+'<span class="who1">'+pl+'</span><span class="tag">Reisepreis und günstigste Flüge</span>','cheapTotal'),
 // Nebenkosten: eigener Block unter der Summe, der Endpreis darüber bleibt Reisepreis plus Flüge
 PR('Einreise und Visa<span class="tag">amtliche Gebühren, <a href="#neben">Quellen</a></span>','extras'),PR('Endpreis<span class="tag">Reise, günstigste Flüge, Einreise und Visa</span>','withExtras'),
 // Alternative außerhalb der Summe
 PR('Flüge, schnellste','fast'),PR('Reise und schnellste Flüge<span class="tag">ohne Einreise und Visa</span>','fastTotal')
].filter(Boolean);
const tripLink=t=>'<a href="'+esc(t.url)+'" target="_blank" rel="noopener">'+esc(new URL(t.url).hostname.replace(/^www\./,''))+'</a>';
// Schmale Ansicht: je Reise eine Zeile, vorn ihr Kürzel (data-k); der Tabellenkopf ist dort die Legende dazu, das Kürzel im Namen (vk) entfällt dann.
// Die Flugzeiten (legs) in den Zeilen fl klappt dort ein Knopf je Zeile auf; er sitzt an der Zeile, weil der Browser die Zellen mit der Reisegruppe neu schreibt
// Dateiname der Reiseseite wie in seiten.js: Spaltenköpfe verlinken dorthin (relative Links, jede Datei bleibt für sich lauffähig)
const pageOf=t=>t.title.replace(/[^0-9A-Za-zÄÖÜäöüß]+/g,'-').replace(/^-|-$/g,'')+'.html',toPage=(c,inner)=>c.k==='d'?inner:'<a class="pg" href="./'+esc(pageOf(c.t))+'">'+inner+'</a>';
const vk=c=>c.name.startsWith(c.v+': ')?'<span class="vk">'+c.v+': </span>'+c.name.slice(c.v.length+2):c.name;
const moreBtn='<button type="button" class="more" aria-expanded="false">Flugzeiten zeigen</button>';
const mkTable=(rs,src)=>'<table aria-label="'+(src?'Preise je Reise':'Die Reisen im Vergleich')+'"><thead><tr><td class="corner"></td>'+cols.map((c,i)=>'<th scope="col" data-c="'+i+'" data-k="'+c.v+'"'+(c.k==='a'?'':' class="diy"')+'>'+toPage(c,vk(c))+(c.k==='a'?(src?'<span class="tag">'+tripLink(c.t)+'</span>':''):'<span class="tag">'+(c.k==='d'?'eigene Recherche':'eigener Entwurf')+'</span>')+'</th>').join('')+'</tr></thead><tbody>'+
 rs.map(r=>{const k=r.key,vals=r.val?cols.map(r.val):null,cells=cols.map(r.cell);
  return ((k==='fast'||k==='extras')&&src?'</tbody><tbody class="altb"><tr class="althead"><th scope="rowgroup" colspan="'+(cols.length+1)+'">'+(k==='fast'?'Alternative: schnellste Flüge<span class="tag">nicht im Endpreis</span>':'Dazu kommen: feste Nebenkosten<span class="tag">nicht in „Reise und Flüge“ oben</span>')+'</th></tr>':'')+
  '<tr'+(!k&&cells.every(x=>x.replace(/<[^>]*>/g,'').length<=3)?' class="sh"':k==='cheapTotal'?' class="end"':k==='hotels'?' class="part"':k==='withExtras'?' class="alt sum"':k==='fast'?' class="alt fl"':k==='fastTotal'||k==='extras'?' class="alt"':k==='cheap'?' class="fl"':'')+(k&&k!=='dates'&&k!=='hotels'?' data-dyn="'+k+'"':'')+(r.same?' data-same':'')+(vals?' data-best="'+esc(JSON.stringify(vals))+'" data-low="'+(r.low?1:0)+'"':'')+'><th scope="row">'+r.label+(k==='cheap'||k==='fast'?moreBtn:'')+'</th>'+
  cols.map((c,i)=>'<td data-c="'+i+'" data-k="'+c.v+'" data-n="'+c.short+'"'+(c.k==='a'?'':' class="diy"')+'>'+cells[i]+'</td>').join('')+'</tr>'}).join('')+'</tbody></table>';
const table=mkTable(rows,false),priceTable=mkTable(priceRows,true);
// Kasten mit allen Posten der eigenen Recherche
const srcLink=k=>'<a href="'+esc(D.sources[k][1])+'" target="_blank" rel="noopener">'+esc(D.sources[k][0])+'</a>';
const rate=r=>r?', Bewertung '+String(r.toFixed(1)).replace('.',',')+'\u00a0von\u00a05 bei Google':'';
const diyBox=!hasDiy?'':'<section class="box" id="diy" '+'data-cs="'+cols.map((c,i)=>c.k==='d'?i:-1).filter(i=>i>=0).join(',')+'"'+'><h2><span class="mark">Selbst gebucht</span>: woraus sich der Preis ergibt</h2>'+
 '<p class="sub">Dieselbe Route, alles einzeln gebucht, für '+esc(dParty)+', ohne Flüge ab Deutschland. Stand '+esc(D.asOf)+'.</p><div class="dtrips">'+
 diy.map((d,i)=>{const ci=cols.findIndex(c=>c.k==='d'&&c.ti===i);return !d?'':'<article class="dtrip" data-c="'+ci+'"><h3>'+cols[ci].name+'</h3>'+
  '<dl class="dsum">'+d.groups.map(g=>'<div><dt>'+esc(g.label)+(g.est?' <span class="est">geschätzt</span>':'')+'</dt><dd>'+M.eur(g.sum)+'</dd></div>').join('')+
  '<div><dt>Puffer '+Math.round(D.buffer*100)+' %</dt><dd>'+M.eur(d.buf)+'</dd></div><div class="tot"><dt>Zusammen</dt><dd>rund '+M.eur(d.total)+'</dd></div></dl>'+
  '<p class="dcmp">Beim Veranstalter '+M.eur(d.agency)+', also <b>rund '+M.eur(d.agency-d.total)+' weniger</b>.</p>'+
  '<details class="dmore"><summary>Hotels und alle Posten</summary>'+
  d.groups.map(g=>{const ks=[...new Set([g.src,...g.items.map(x=>x[4])].filter(Boolean))];
   return '<div class="dgroup"><p class="dgh"><b>'+esc(g.label)+(g.est?' <span class="est">geschätzt</span>':'')+'</b></p><ul class="ditems">'+
   g.items.map(x=>'<li><span><b>'+esc(x[0])+'</b><span class="dd">'+esc(x[1])+rate(x[3])+'</span></span><span class="pr">'+M.eur(x[2])+'</span></li>').join('')+'</ul>'+
   (ks.length?'<p class="small">'+(ks.length>1?'Quellen':'Quelle')+': '+ks.map(srcLink).join(', ')+'</p>':'')+'</div>'}).join('')+
  '<ul class="small notes">'+d.notes.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details></article>'}).join('')+'</div>'+
 '<p class="small">Für Essen ist nichts eingerechnet, auch kein Frühstück; wo ein Hotelpreis Frühstück enthält oder das offen ist, steht es in den Anmerkungen zur Reise. Ein Zimmer für alle; Preise vom '+esc(D.asOf)+', sie ändern sich täglich. „Geschätzt“ heißt: übliche Preise, kein festes Angebot.</p></section>';
// Kasten zu den festen Nebenkosten: je Reise, welche Gebühren bei der Einreise anfallen, mit Quelle
const nkLink=k=>'<a href="'+esc(NK.sources[k][1])+'" target="_blank" rel="noopener">'+esc(NK.sources[k][0])+'</a>';
const nkBox=!hasNk?'':'<section class="box" id="neben"><h2>Einreise und Visa</h2>'+
 '<p class="sub">'+(PLAN?'Die Gebühren je Person sind im Endpreis enthalten. Stand ':'Die Gebühren, die sicher zum Endpreis dazukommen, je Person. Stand ')+esc(NK.asOf)+'.</p><div class="dtrips">'+
 // je Spalte ein Kasten, in der Reihenfolge der Spalten: Reise und selbst gebuchte Fassung teilen sich einen (data-cs), jeder eigene Entwurf hat seinen eigenen
 cols.map((c,ci)=>{if(c.k==='d')return '';const x=c.solo?(c.nk||{}).visa:NK.trips[trips[c.ti].slug].visa;if(!x)return '';
  const at=c.k==='a'?csAt(ci):'data-c="'+ci+'"';
  return '<article class="dtrip" '+at+'><h3>'+c.name+'</h3><p class="nkt">'+esc(x.text+(c.k==='a'&&x.agency?' '+x.agency:''))+'</p><p class="small">'+(x.src.length>1?'Quellen':'Quelle')+': '+x.src.map(nkLink).join(', ')+'</p></article>'}).join('')+'</div>'+
 '<p class="small">'+esc(NK.fx)+'. Die Gebühren werden in fremder Währung erhoben, der Betrag in Euro schwankt mit dem Kurs.</p></section>';
// Wetter im Reisemonat: je Reise die Stationen mit langjährigen Mittelwerten
const wLink=k=>'<a href="'+esc(W.sources[k][1])+'" target="_blank" rel="noopener">'+esc(W.sources[k][0])+'</a>';
const wBox=!hasW?'':'<section class="box" id="wetter"><h2>Wetter '+wTitle+'</h2>'+
 '<p class="sub">Langjährige Mittelwerte je Station, keine Vorhersage. Ein Regentag heißt nicht Dauerregen'+(trips.length?'; in den Tropen fällt Regen oft als kräftiger Schauer':'')+'.</p><div class="dtrips">'+
 // je Spalte ein Kasten in der Reihenfolge der Spalten; ein eigener Entwurf ohne eigenen Eintrag in wetter.js zeigt das Wetter seiner Reise unter seinem Namen
 cols.map((c,ci)=>{if(c.k==='d')return null;const i=c.ti,o=c.k==='o'&&wO[c.t.slug];if(o)return {...o,at:'data-c="'+ci+'"',name:c.name};if(c.solo)return null;
  return {w:W.trips[trips[i].slug],at:c.k==='a'?csAt(ci):'data-c="'+ci+'"',name:c.name,mon:wMon[i],days:wDays[i],mm:wMm[i]}}).filter(Boolean).map(x=>{const w=x.w,ks=[...new Set(w.stations.map(s=>s.src))],est=w.stations.filter(s=>s.est);
  return '<article class="dtrip" '+x.at+'><h3>'+x.name+'</h3><p class="wsum"><b>'+(wOne?'':esc(x.mon)+': ')+esc(w.season)+'.</b> Je Station '+x.days+' Regentage im Monat, '+x.mm+' Regen, tagsüber '+rng(w.stations.map(s=>Math.round(s.hi)),'\u00a0°C')+'.</p>'+
  '<table class="wt" aria-label="Wetter '+x.name+'"><thead><tr><th scope="col">Station</th><th scope="col">Tag / Nacht</th><th scope="col">Regen</th><th scope="col">Regentage</th></tr></thead><tbody>'+
  w.stations.map(s=>'<tr><th scope="row">'+esc(s.n)+(s.est?'<sup>*</sup>':'')+'<span class="legs">'+esc(s.days)+'</span></th><td class="w">'+deg(s.hi)+' / '+deg(s.lo)+'\u00a0°C</td><td class="w">'+s.mm+'\u00a0mm</td><td class="w">'+s.rd+'</td></tr>').join('')+'</tbody></table>'+
  (est.length?'<p class="small">* Für diesen Ort gibt es keine eigene Messreihe. Die Werte stammen von: '+est.map(s=>esc(s.n)+': '+esc(s.near)).join('; ')+'.</p>':'')+
  '<details class="dmore"><summary>Anmerkungen und Quellen</summary><ul class="small notes">'+w.notes.map(n=>'<li>'+esc(n.t)+(n.src?' ('+wLink(n.src)+')':'')+'</li>').join('')+'</ul>'+
  '<p class="small">Quellen: '+ks.map(wLink).join('; ')+'</p></details></article>'}).join('')+'</div>'+
 '<p class="small">Die Quellen zählen Regentage unterschiedlich (ab 0,2 oder ab 1 mm, teils ohne Angabe), die Zahlen sind deshalb nur grob vergleichbar. Abgerufen am '+esc(W.asOf)+'.</p></section>';
// kurze, aus den Zahlen abgeleitete Einordnung
// Einordnung: jede Zeile trägt Werte und Wortlaut je Spalte mit; den Satz schreibt der Browser für die gezeigten Spalten (dup: s = gleiche Route, f = gleiche Flüge zählen nur einmal)
const verdict=[];
const cmp=(label,val,low,fmt,dup)=>{const vals=cols.map(val);verdict.push('<li data-cmp="'+esc(label)+'" data-v="'+esc(JSON.stringify(vals))+'" data-f="'+esc(JSON.stringify(vals.map(fmt)))+'" data-low="'+(low?1:0)+'" data-dup="'+dup+'" hidden></li>')};
if(cols.length>1){cmp('Weniger Zeit unterwegs in Fahrzeug, Bahn und Boot',c=>c.K.hours,true,M.fmtH,'s');cmp('Mehr freie Tage',c=>c.K.free,false,String,'s');cmp('Weniger Hotelwechsel',c=>c.K.changes,true,String,'s');
 cmp('Mehr Programmtage',c=>c.K.program,false,String,'s');
 if(hasFl)cmp('Kürzeste Flugzeit hin und zurück',c=>c.fl?c.fl.fast.hours:null,true,x=>x==null?'':M.fmtH(x),'f');
 for(const [k,l] of [['family','Günstiger ohne Flug, günstigste Reisezeit'],['cheapTotal','Günstiger mit dem günstigsten Flug'],['fastTotal','Günstiger mit dem schnellsten Flug'],['withExtras','Günstiger mit dem günstigsten Flug, Einreise und Visa']])if(V.rows[k])verdict.push('<li data-verdict="'+k+'" data-label="'+esc(l)+'" hidden></li>')}

// Auswahl der Spalten: jede Reise und jeder eigene Entwurf hat einen Schalter; die selbst gebuchte Fassung (A1) hat keinen, sie steht immer neben ihrer Reise
// Beim ersten Öffnen stehen die Reisen des Reisejahrs (jahr.js) nebeneinander, alle anderen sind ausgeblendet und lassen sich einblenden
const startOn=JAHR.length&&JAHR.every(s=>cols.some(c=>c.id===s))?JAHR:null;
const colsHtml=cols.length<2?'':'<fieldset class="who cols" id="cols"><legend>Welche Reisen zeigen?</legend>'+cols.map((c,i)=>{if(c.k==='d')return '';const d=cols[i+1]&&cols[i+1].k==='d'?cols[i+1]:null;
  return '<label class="chip"><input type="checkbox" data-col="'+esc(c.id)+'" data-i="'+i+'"'+(!startOn||startOn.includes(c.id)?' checked':'')+'><span>'+(d?c.v+' und '+d.v+': '+short(c.t):c.short)+'</span></label>'}).join('')+
 '<span class="pick">'+(startOn&&cols.some(c=>!startOn.includes(c.id))?'<button type="button" data-pick="jahr">Nur '+esc(require('./jahr.js').label)+'</button>':'')+'<button type="button" data-pick="alle">Alle zeigen</button></span>'+
 '<p class="small">Vorteile und Einordnung gelten für die gezeigten Spalten. Mindestens eine Reise bleibt gezeigt.'+(hasDiy?' Die selbst gebuchte Fassung ('+M.Party.list(cols.filter(c=>c.k==='d').map(c=>c.v))+') steht immer neben ihrer Reise.':'')+'</p></fieldset>';
// Einstellung der Reisegruppe: Erwachsene, Kinder und Alter je Kind
const ageSel=(n,a)=>'<label>Alter Kind '+n+'<select data-age>'+Array.from({length:16},(_,i)=>i+2).map(y=>'<option value="'+y+'"'+(y===a?' selected':'')+'>'+y+' Jahre</option>').join('')+'</select></label>';
const partyHtml='<fieldset class="who" id="who"><legend>Wer reist mit?</legend><label>Erwachsene<input type="number" id="whoAdults" min="1" max="6" step="1" inputmode="numeric" value="'+P0.adults+'"></label>'+
 '<label>Kinder<input type="number" id="whoKids" min="0" max="5" step="1" inputmode="numeric" value="'+P0.ages.length+'"></label><span id="whoAges">'+P0.ages.map((a,i)=>ageSel(i+1,a)).join('')+'</span>'+
 '<button type="button" class="info" id="whoInfo" aria-expanded="false" aria-controls="whoHint" aria-label="Hinweis zur Reisegruppe"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="6.4" r="1.1" fill="currentColor"/><path d="M10 9.2v5.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>'+
 '<p class="small hint" id="whoHint" role="status"><span>Kinder von 2 bis 17 Jahren. Die Preise in der Tabelle rechnen mit; was nur geschätzt ist, steht dabei.</span></p></fieldset>';
const partyJs=`
(function(){const Ps=${JSON.stringify(Ps).replace(/</g,'\\u003c')},DP=${JSON.stringify(D.party)},KEY='dptravel-party',$=id=>document.getElementById(id),who=$('who');if(!who)return;
 const clamp=(v,a,b,d)=>{v=Math.round(+v);return v!==v?d:Math.max(a,Math.min(b,v))};
 const ageSel=${ageSel.toString()};
 const read=()=>({adults:clamp($('whoAdults').value,1,6,2),ages:[...who.querySelectorAll('[data-age]')].map(s=>+s.value)});
 // Spalten: a = Veranstalter, d = selbst gebucht (folgt ihrer Reise), o = eigener Entwurf
 const C=${JSON.stringify(cols.map(c=>({k:c.k,ti:c.ti,base:c.base,df:c.df,name:c.name,val:c.val||null}))).replace(/</g,'\\u003c')},cs=[...document.querySelectorAll('[data-col]')],CK='dptravel-cols2',cnt=$('cnt');
 const draw=()=>{const st=read(),v=Party.view(Ps,st.adults,st.ages),on=C.map(()=>true);
  cs.forEach(c=>{on[+c.dataset.i]=c.checked});C.forEach((c,i)=>{if(c.k==='d')on[i]=on[c.base]});
  const shown=on.filter(Boolean).length;
  // Spalten, Karten und Kästen ausgeblendeter Reisen verschwinden (data-c = Spalte, data-cs = mehrere Spalten, etwa Reise und ihre Fassungen); die letzte gezeigte lässt sich nicht abwählen
  document.querySelectorAll('[data-c]').forEach(e=>{e.hidden=!on[+e.dataset.c]});
  document.querySelectorAll('[data-cs]').forEach(e=>{e.hidden=!e.dataset.cs.split(',').some(i=>on[+i])});
  cs.forEach(c=>{c.disabled=c.checked&&cs.filter(x=>x.checked).length===1});
  const rs=document.documentElement.style;rs.setProperty('--cols',Math.min(shown,2));rs.setProperty('--n',shown);
  if(cnt)cnt.textContent=shown===C.length?'':' (gezeigt: '+shown+' von '+C.length+' Spalten)';
  document.querySelectorAll('.party').forEach(e=>{e.textContent=v.party});
  document.querySelectorAll('tr[data-dyn]').forEach(tr=>{const k=tr.dataset.dyn;tr.querySelectorAll('td:not(.diy)').forEach((td,i)=>{td.innerHTML=v.rows[k][i]})});
  const same=st.adults===DP.adults&&String(st.ages.slice().sort())===String(DP.ages.slice().sort());document.querySelectorAll('.dv').forEach(e=>{e.hidden=!same});document.querySelectorAll('.dn').forEach(e=>{e.hidden=same});
  // Vorteil und Einordnung: nur unter den gezeigten Spalten. Eine Spalte mit derselben Route (s) oder denselben Flügen (f) wie eine gezeigte zählt nicht doppelt
  const pick=(vals,low,dup)=>{const c=[];vals.forEach((x,i)=>{if(x==null||!on[i])return;const d=dup==='s'?(C[i].k==='d'?C[i].base:-1):dup==='f'?C[i].df:-1;if(d<0||!on[d])c.push(i)});
   const x=c.map(i=>vals[i]),b=low?Math.min(...x):Math.max(...x);return {c,w:c.length>1&&x.filter(y=>y===b).length===1?c[x.indexOf(b)]:-1}};
  // Beträge der eigenen Fassungen gelten nur für ihre Gruppe; für jede andere nehmen sie am Vergleich nicht teil
  const dynVals=k=>C.map(c=>c.k==='a'?v.vals[k][c.ti]:same&&c.val&&c.val[k]!=null?c.val[k]:null);
  const mark=(tr,w)=>tr.querySelectorAll('td[data-c]').forEach(td=>{const is=+td.dataset.c===w,b=td.querySelector('.badge');td.classList.toggle('win',is);if(b&&!is)b.remove();if(is&&!b)td.insertAdjacentHTML('beforeend',' <span class="badge">im Vorteil</span>')});
  // Sind genau die Reisen des Reisejahrs gezeigt, ist das ein Plan und kein Wettbewerb: keine Marken, keine Einordnung
  const plan=JY.length>0&&cs.filter(c=>c.checked).length===JY.length&&cs.every(c=>c.checked===JY.includes(c.dataset.col));
  document.querySelectorAll('tr[data-best]').forEach(tr=>mark(tr,plan?-1:pick(JSON.parse(tr.dataset.best),tr.dataset.low==='1','s').w));
  document.querySelectorAll('tr[data-dyn]').forEach(tr=>{const k=tr.dataset.dyn;mark(tr,k==='extras'||plan?-1:pick(dynVals(k),true,k==='cheap'||k==='fast'?'f':'').w)});
  const say=(li,label,vals,f,low,dup)=>{const p=pick(vals,low,dup),o=p.c.filter(i=>i!==p.w);li.hidden=p.w<0;if(p.w<0){li.innerHTML='';return}
   const lo=o.reduce((a,i)=>vals[i]<vals[a]?i:a,o[0]),hi=o.reduce((a,i)=>vals[i]>vals[a]?i:a,o[0]);
   li.innerHTML='<b>'+label+':</b> '+C[p.w].name+' ('+f[p.w]+' gegenüber '+(o.length>3?f[lo]+' bis '+f[hi]:Party.list(o.map(i=>f[i])))+')'};
  document.querySelectorAll('[data-cmp]').forEach(li=>say(li,li.dataset.cmp,JSON.parse(li.dataset.v),JSON.parse(li.dataset.f),li.dataset.low==='1',li.dataset.dup));
  document.querySelectorAll('[data-verdict]').forEach(li=>{const a=dynVals(li.dataset.verdict);say(li,li.dataset.label,a,a.map(x=>x==null?'':Party.eur(x)),true,'')});
  const vb=$('verdict');if(vb)vb.hidden=plan||!vb.querySelector('li:not([hidden])');
  // Zeilen ohne Aussage für die gezeigten Spalten entfallen: überall nur ein Platzhalter (.est allein) oder, bei data-same, überall derselbe Text
  document.querySelectorAll('.tablewrap tbody tr').forEach(tr=>{const td=[...tr.querySelectorAll('td[data-c]')].filter(x=>!x.hidden);if(!td.length)return;
   const tx=td.map(x=>x.textContent.trim()),ph=td.every(x=>{const e=x.querySelector('.est');return e&&e.textContent.trim()===x.textContent.trim()});
   tr.hidden=ph||(tr.hasAttribute('data-same')&&td.length>1&&tx.every(t=>t===tx[0]))});
  fit();
  // Hinweise zur Reisegruppe nur für die gezeigten Reisen der Veranstalter
  const sub=Ps.filter((p,t)=>C.some((c,i)=>c.k==='a'&&c.ti===t&&on[i])),notes=sub.length?Party.view(sub,st.adults,st.ages).notes:'';
  $('whoNotes').innerHTML=notes;$('whoNotes').hidden=!notes;
  try{localStorage.setItem(KEY,JSON.stringify(st));localStorage.setItem(CK,JSON.stringify(cs.filter(c=>!c.checked).map(c=>c.dataset.col)))}catch{}};
 // Gemerkte Auswahl: ausgeblendete Spalten nach ihrem Kurznamen, damit sie auch nach einer neuen Reise noch stimmt
 try{const off=JSON.parse(localStorage.getItem(CK));if(Array.isArray(off)&&cs.some(c=>!off.includes(c.dataset.col)))cs.forEach(c=>{c.checked=!off.includes(c.dataset.col)})}catch{}
 // Passt die Tabelle in den Kasten, bleiben die Spaltenköpfe beim Scrollen oben stehen (fit); läuft sie seitlich, geht das nicht
 const fit=()=>document.querySelectorAll('.tablewrap').forEach(w=>{w.classList.remove('fit');w.classList.toggle('fit',w.scrollWidth<=w.clientWidth+1)});addEventListener('resize',fit);
 // Eingeklappte Preise: beim Öffnen die Tabelle neu messen; sind Reisen ausgeblendet, steht der Abschnitt offen, damit man die Schalter findet
 const pf=document.getElementById('preise');if(pf){pf.addEventListener('toggle',fit);if([...document.querySelectorAll('#cols input')].some(c=>!c.checked&&!c.disabled))pf.open=true}
 cs.forEach(c=>c.addEventListener('change',draw));
 const JY=${JSON.stringify(startOn||[])};document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{cs.forEach(c=>{c.disabled=false;c.checked=b.dataset.pick==='alle'||JY.includes(c.dataset.col)});draw()}));
 // Schmale Ansicht: Flugzeiten je Zeile auf- und zuklappen; breit sind sie immer zu sehen
 const mores=[...document.querySelectorAll('.more')];mores.forEach(b=>b.addEventListener('click',()=>{const o=b.closest('tr').classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Flugzeiten ausblenden':'Flugzeiten zeigen'}));
 const kids=n=>{const box=$('whoAges'),have=[...box.querySelectorAll('[data-age]')].map(s=>+s.value);while(have.length<n)have.push(9);have.length=n;box.innerHTML=have.map((a,i)=>ageSel(i+1,a)).join('')};
 try{const st=JSON.parse(localStorage.getItem(KEY));if(st&&Array.isArray(st.ages)){$('whoAdults').value=clamp(st.adults,1,6,2);const a=st.ages.slice(0,5).map(x=>clamp(x,2,17,9));$('whoKids').value=a.length;$('whoAges').innerHTML=a.map((x,i)=>ageSel(i+1,x)).join('')}}catch{}
 who.addEventListener('input',ev=>{if(ev.target.id==='whoKids')kids(clamp(ev.target.value,0,5,0));draw()});
 // Eingaben außerhalb der Grenzen beim Verlassen des Feldes sichtbar berichtigen
 who.addEventListener('change',ev=>{const t=ev.target;if(t.id==='whoAdults')t.value=clamp(t.value,1,6,2);if(t.id==='whoKids')t.value=clamp(t.value,0,5,0)});
 // Hinweis fährt auf Knopfdruck aus und nach 5 Sekunden von selbst wieder ein
 const ib=document.getElementById('whoInfo'),ih=document.getElementById('whoHint');let it=0;
 // Solange die Maus auf Knopf oder Text liegt oder der Knopf den Tastaturfokus hat, bleibt der Hinweis stehen; danach laufen die 5 Sekunden neu.
 // Die Maus zählt über pointerenter, nicht über :hover, weil :hover nach einem Fingertipp hängen bleibt.
 const over=new Set(),held=()=>over.size>0||ib.matches(':focus-visible');
 const arm=()=>{clearTimeout(it);if(ih.classList.contains('open')&&!held())it=setTimeout(()=>hint(false),5000)};
 const hint=o=>{ih.classList.toggle('open',o);ib.setAttribute('aria-expanded',o);arm()};
 [ib,ih].forEach(e=>{e.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'){over.add(e);arm()}});e.addEventListener('pointerleave',()=>{over.delete(e);arm()})});
 ib.addEventListener('focus',arm);ib.addEventListener('blur',()=>setTimeout(arm,0));
 ib.addEventListener('click',()=>hint(!ih.classList.contains('open')));
 // Ein Mausklick soll keinen Fokusrahmen hinterlassen; per Tastatur bleibt er sichtbar
 ib.addEventListener('mousedown',ev=>ev.preventDefault());
 addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>{d.open=true}));draw()})();
`;
const cards=cols.map((c,i)=>{const t=c.t;return c.k==='d'?'':'<article class="trip" data-c="'+i+'"><h2>'+c.name+'</h2><p class="sub">'+esc(t.sub)+'</p><ul class="facts">'+t.facts.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'+
 '<div class="bars">'+M.bars(t,false)+'</div><h3>Höhepunkte</h3><ul class="hi">'+t.highlights.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul>'+
 '<h3>Stationen</h3><ul class="hi">'+t.days[t.days.length-1].li.map(h=>'<li>'+esc(typeof h==='string'?h:h.t)+'</li>').join('')+'</ul>'+
 '<p class="small">'+(c.solo?'Eigener Entwurf ohne Veranstalter':(c.k==='o'?'Eigener Entwurf nach ':'Quelle: ')+'<a href="'+esc(t.url)+'" target="_blank" rel="noopener">'+esc(new URL(t.url).hostname.replace(/^www\./,''))+'</a>')+', Stand '+esc(t.stand)+'</p></article>'}).join('');
// Reisejahr (jahr.js): die Reisen, die zusammen geplant sind, als Rechnung auf einen Blick, ganz oben. Der Kasten gehört zu keiner Spalte und bleibt stehen, wenn Spalten ausgeblendet sind;
// die Beträge gelten für die Startgruppe wie die Endpreise auf den Einzelseiten. Die Zeilen sind die Arten aus parts (metrics.js) und ergeben zusammen den Endpreis.
const yearBox=!Y?'':(()=>{const I=Y.items,key=x=>x.T.h1.replace(/\s*Trip$/,''),sum=k=>I.reduce((a,x)=>a+x.parts[k],0),n1=v=>String(v.toFixed(1)).replace('.',',');
 const via=x=>x.travel?(x.T.own.via||x.travel):(v=>v.length?'Flug mit Umstieg in '+M.Party.list([...new Set(v)]):'Direktflug')([...x.f.cheap.out.via,...x.f.cheap.back.via])+', mit Koffern';
 const hotels=x=>x.T.stays.filter(s=>x.T.hotels[s[3]]).map(s=>{const h=x.T.hotels[s[3]];return '<span class="yh">'+esc(s[0])+', <span class="nw">'+(h.r?'Google '+n1(h.r)+' von 5':h.b?'Booking '+n1(h.b)+' von 10':'ohne Bewertung')+'</span></span>'}).join('');
 const was=k=>x=>x.T.own.groups.filter(g=>g.art===k).map(g=>'<span class="yh">'+esc(g.jahr||g.kurz||g.label)+'</span>').join('');
 // Stand der Preise: die Tage, an denen Rechnungen und Flüge der drei Reisen geprüft wurden
 const day=s=>s.split('.').reverse().join(''),asof=[...new Set(I.flatMap(x=>[x.T.own&&x.T.own.asOf,x.f&&x.f.asOf]).filter(Boolean))].sort((a,b)=>day(a)<day(b)?-1:1);
 const arts=[['anreise','Flug oder Nachtzug',x=>esc(via(x))],['hotel','Hotels',hotels],['bahn','Bahn und Nahverkehr',was('bahn')],['eintritt','Eintritte',was('eintritt')],['gebuehr','Einreise',x=>x.parts.gebuehr?'ESTA':'']];
 // w: Anteil am größten Posten der drei Reisen, als Balken unter dem Betrag
 const top=Math.max(...I.flatMap(x=>Object.values(x.parts)));
 const cell=(k,v,s,cls,w)=>'<td data-k="'+esc(k)+'"'+(cls?' class="'+cls+'"':'')+'><b>'+v+'</b>'+(w?'<i class="yb" style="--w:'+w.toFixed(3)+'" aria-hidden="true"></i>':'')+(s?'<span class="ys">'+s+'</span>':'')+'</td>';
 const bud=I.every(x=>x.budget)?I.reduce((a,x)=>a+x.budget,0):0,left=(t,b)=>t<=b?'bleiben '+M.eur(b-t):M.eur(t-b)+' darüber';
 // Summenroute unter „Zusammen“: je Reise ein Bogen, so breit wie ihr Anteil am Gesamtpreis. Der Bogen endet an der Station, bis zu der die Summe beim Öffnen gezählt hat.
 const RW=300,RY=25;let at=0;const legs=I.map(x=>{const a=at,w=x.total/Y.total*RW;at+=w;return{x,a,w}}),n=v=>v.toFixed(1);
 const sumRoute='<div class="srw" role="group" aria-label="Anteil der Reisen an der Summe"><svg viewBox="0 0 '+RW+' 32" aria-hidden="true">'+
  ['srt','srl'].map(c=>legs.map(l=>'<path class="'+c+'" pathLength="1" d="M'+n(l.a)+' '+RY+'Q'+n(l.a+l.w/2)+' '+n(RY-12-l.w*.19)+' '+n(l.a+l.w)+' '+RY+'"/>').join('')).join('')+
  '<circle class="sr0" cx="0" cy="'+RY+'" r="3.5"/>'+legs.map(l=>'<circle class="srs" cx="'+n(l.a+l.w)+'" cy="'+RY+'" r="5"/>').join('')+'</svg>'+
  legs.map(l=>'<button type="button" data-r="'+esc(key(l.x))+'" data-v="'+M.eur(l.x.total)+'" aria-label="'+esc(key(l.x))+', '+M.eur(l.x.total)+' von '+M.eur(Y.total)+'" aria-pressed="false" style="left:'+n(l.a/RW*100)+'%;width:'+n(l.w/RW*100)+'%"><span>'+esc(key(l.x))+'</span></button>').join('')+'</div>';
 return '<section class="box" id="jahr"><div class="jh"><div><h2>'+esc(Y.label)+' auf einen Blick</h2><p class="sub">Für '+esc(M.partyLabel)+', ohne Essen und persönliche Ausgaben. Gebucht ist nichts.</p></div>'+(I.length>1?'<div class="jsum"><p><span>Zusammen</span> <b>'+M.eur(Y.total)+'</b></p>'+sumRoute+'</div>':'')+'</div><div class="tablewrap"><table class="year" aria-label="Kosten je Reise und zusammen" style="--n:'+(I.length+1)+'"><thead><tr><td class="corner"></td>'+
  I.map(x=>'<th scope="col" data-k="'+esc(key(x))+'"><a class="pg" href="'+esc(pageOf(x.T))+'">'+esc(x.T.h1)+'</a><span class="tag">'+esc(x.dates)+'</span></th>').join('')+'<th scope="col" data-k="Zusammen">Zusammen</th></tr></thead><tbody>'+
  arts.map(([k,l,s])=>'<tr><th scope="row">'+l+'</th>'+I.map(x=>cell(key(x),x.parts[k]?M.eur(x.parts[k]):'–',x.parts[k]?s(x):'','',x.parts[k]/top)).join('')+cell('Zusammen',M.eur(sum(k)),'')+'</tr>').join('')+
  '<tr class="end"><th scope="row">Endpreis</th>'+I.map(x=>cell(key(x),M.eur(x.total),'')).join('')+cell('Zusammen',M.eur(Y.total),'')+'</tr>'+
  (bud?'<tr class="bud"><th scope="row">Euer Rahmen</th>'+I.map(x=>cell(key(x),M.eur(x.budget),x.soft?'zur Orientierung':left(x.total,x.budget))).join('')+(Y.wish?cell('Zusammen',M.eur(Y.wish),'Wunsch, '+(Y.total>Y.wish?M.eur(Y.total-Y.wish)+' darüber':'bleiben '+M.eur(Y.wish-Y.total))):cell('Zusammen',M.eur(bud),''))+'</tr>':'')+
  '</tbody></table></div>'+(Y.open?'<p class="small">'+esc(Y.open)+'. Die Summe steigt dann entsprechend.</p>':'')+
  '<p class="small">Preise sind Angebote vom '+esc(asof.length>1?asof[0]+' bis '+asof[asof.length-1]:asof[0])+' und ändern sich täglich; einzelne Posten sind geschätzt.</p></section>'})();
// Übersicht: je Reise eine Karte mit dem, was sie unterscheidet, und den Höhepunkten; die Zeilen stehen über alle Karten auf gleicher Höhe (subgrid)
const city=t=>t.h1.replace(/\s*Trip$/,''),nights=n=>n+(n===1?' Nacht':' Nächte');
const spanDays=(t,f)=>{const d=String(f?f.dates:t.own.dates),y=+d.slice(-4),m=[...d.matchAll(/(\d\d)\.(\d\d)\./g)].map(x=>Date.UTC(y,x[2]-1,+x[1]));return Math.round((m[1]-m[0])/864e5)+1};
const way=(w,l)=>[w+' '+l.date+(l.via.length?' mit Umstieg in '+l.via.join(', '):' im Direktflug'),l.dep+' bis '+l.arr.replace(/\s*\(\+1\)/,' am Folgetag')];
const hItems=t=>t.own.groups.filter(g=>g.art==='hotel').flatMap(g=>g.items),realStays=t=>t.stays.filter(s=>t.hotels[s[3]]);
const planCards=!PLAN?'':cols.map(c=>{const t=c.t,f=c.fl,st=realStays(t),n=st.reduce((a,s)=>a+s[2]-s[1]+1,0),h=hItems(t),w=wO[t.slug];
 const way2=f?[way('Hin',f.cheap.out),way('Zurück',f.cheap.back)]:(t.arrival||{}).kurz||[[t.own.travel,'']];
 const row=(k,v)=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>',hi=(t.top?t.top.map(i=>t.highlights[i]):t.highlights).slice(0,6);
 return '<article class="trip"><div><h2>'+c.name+'</h2><p class="sub">'+esc(f?f.dates:t.own.dates)+'</p></div><dl>'+
  row('Dauer',esc(spanDays(t,f)+' Tage mit An- und Abreise, '+nights(n)+' im Hotel'))+
  row('Anreise',way2.map(x=>'<span class="yh">'+esc(x[0])+(x[1]?'<span class="dd">'+esc(x[1])+'</span>':'')+'</span>').join(''))+
  row('Hotels',esc(st.length===1?'ein Hotel, kein Wechsel':st.length+' Unterkünfte: '+(h.length===st.length?h.map(x=>x[0].split(',')[0]).join(', '):'')))+
  row('Zeit',t.tz?esc(t.tz[0]+' gegenüber Berlin'):'keine Zeitverschiebung')+
  row('Wetter',w?esc(w.w.season+', tagsüber ')+rng(w.w.stations.map(s=>Math.round(s.hi)),'\u00a0°C'):'nicht recherchiert')+
  '</dl><div><h3>Höhepunkte</h3><ul class="hi">'+hi.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><p class="go"><a href="./'+esc(pageOf(t))+'">'+esc(city(t))+' Tag für Tag ansehen</a></p></article>'}).join('');
// Übersicht: dieselben fünf Posten wie in der Jahrestabelle, aufgeklappt mit ihren Einzelbeträgen
const planCost=!PLAN?'':Y.items.map(x=>{const t=x.T,G=t.own.groups,f=x.f,nk=NK.trips[t.slug],st=realStays(t),hs=hItems(t),pn=M.F.party.adults+M.F.party.ages.length;
 const it=(a,b,p)=>'<li><span><b>'+a+'</b>'+(b?'<span class="dd">'+b+'</span>':'')+'</span><span class="pr">'+M.eur(p)+'</span></li>';
 const own=k=>G.filter(g=>g.art===k).flatMap(g=>g.items.map(i=>it(esc(i[0])+(g.est?' <span class="est">geschätzt</span>':''),esc(i[1]),i[2])));
 const hot=hs.length===st.length?st.map((s,i)=>{const h=t.hotels[s[3]];return it(hLink(s[3],h),esc(nights(s[2]-s[1]+1))+', '+hMeta(h.s,h.sOwn,h.r,h.sSrc,h.b),hs[i][2])}):own('hotel');
 const sec=[['Flug oder Nachtzug','anreise',(f?[it('Flug mit Koffern',f.cheap.text.map(esc).join('<br>'),f.cheap.raw)]:[]).concat(own('anreise'))],['Hotels','hotel',hot],['Bahn und Nahverkehr','bahn',own('bahn')],['Eintritte','eintritt',own('eintritt')],['Einreise','gebuehr',x.parts.gebuehr?[it('ESTA',pn+' × '+M.eur(nk.visa.eur),x.parts.gebuehr)]:[]]];
 return '<article class="dtrip"><h3>'+esc(t.h1)+'</h3>'+sec.filter(s=>s[2].length).map(([l,k,li])=>'<div class="dgroup"><p class="dgh"><b>'+l+'</b><b class="pr">'+M.eur(x.parts[k])+'</b></p><ul class="ditems">'+li.join('')+'</ul></div>').join('')+
  '<p class="dgh tot"><span>Endpreis</span><span class="pr">'+M.eur(x.total)+'</span></p></article>'}).join('');
const inner=s=>s.replace(/^<section[^>]*><h2>[\s\S]*?<\/h2>/,'').replace(/<\/section>$/,'');
const fold=(id,h,b)=>b?'<details class="pfold" id="'+id+'"><summary><h3>'+h+'</h3></summary><div class="pbody">'+b+'</div></details>':'';
// Übersicht: kein Rechner, keine Auswahl; nur die Spaltenköpfe beim Scrollen halten und zum Drucken alles öffnen
const planJs=`(()=>{const fit=()=>document.querySelectorAll('.tablewrap').forEach(w=>{w.classList.remove('fit');w.classList.toggle('fit',w.scrollWidth<=w.clientWidth+1)});
 addEventListener('resize',fit);let shut=[];addEventListener('beforeprint',()=>{const s=[...document.querySelectorAll('details:not([open])')];shut.push(...s);s.forEach(d=>{d.open=true})});addEventListener('afterprint',()=>{shut.forEach(d=>{d.open=false});shut=[]});fit()})();`;
const flNotes=hasFl?'<details class="dmore"><summary>Anmerkungen zu den Flügen</summary><p class="small">Flüge: ab '+esc(M.F.from)+', Economy mit Aufgabegepäck, Hin- und Rückflug, gesucht für '+M.F.searched.adults+' Erwachsene + '+M.F.searched.children+' Kind (2 bis 11 Jahre) zusammen. Quellen: '+Object.values(M.F.sources).map(s=>'<a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>').join(', ')+', je Flug der günstigere Preis, Stand '+esc(FLASOF)+'. Gerundete Preise können bei der Buchung in Euro leicht abweichen. Flugpreise sind Momentaufnahmen und ändern sich täglich. Der Termin ist vorläufig. '+esc(M.F.holidays.label)+': '+esc(M.F.holidays.dates)+'. „Günstigster Flug“ ist das günstigste Angebot, das zum Programm passt, „schnellster“ das mit der kürzesten Flugzeit; beides kann derselbe Flug sein. Was davon abweicht, steht in der Anmerkung zur Reise.</p><ul class="small notes">'+cols.map((c,i)=>c.k==='d'||!c.fl?'':'<li data-c="'+i+'"><b>'+c.name+':</b> '+esc(c.fl.note)+'</li>').join('')+'</ul></details>':'';
const title=PLAN?'Unsere Reisen 2027':'Reisevergleich';
const html=`<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script>try{document.querySelector('meta[name="color-scheme"]').content=localStorage.getItem("color-scheme")??"light dark"}catch{}</script>
<title>${esc(title)}</title>
<meta name="claude:search" content="${PLAN?"Übersicht der Familienreisen 2027 ("+Y.items.map(x=>esc(x.T.h1)).join(', ')+"): Kosten je Reise und zusammen, Rahmen, Dauer, Anreise, Hotels, Wetter, Höhepunkte und alle Preise im Einzelnen.":"Vergleich mehrerer Familienreisen nebeneinander: Dauer, Preise, Transferzeit, Hotelwechsel, freie Tage, Zeitverschiebung, Flugpreise, Flugzeiten, Gesamtpreis mit Flug, Gebühren für Einreise und Visa und Wetter im Reisemonat. Dazu je Reise ein Balkenbild der Tage, Höhepunkte und Stationen. Eine Vergleichstabelle mit kurzer Einordnung aus den Zahlen."}">
${require('./fonts.js').html}
<style>${base}${head}${glance}details summary{cursor:pointer}
${settings}
.box,.trip{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:12px}
.box h2,.trip h2{font-size:1.3rem}.trip h3{font-size:1.125rem}
.sub{margin:0;color:var(--muted)}
.tablewrap{overflow-x:auto}
.tablewrap.fit{overflow:visible}.tablewrap.fit>table{table-layout:fixed}.tablewrap.fit>table:not(.year) td.corner{width:224px}.tablewrap.fit thead th,.tablewrap.fit thead td.corner{position:sticky;top:0;z-index:2}.tablewrap.fit thead th:not(.diy),.tablewrap.fit thead td.corner{background:var(--card)}
a.pg{color:inherit;text-decoration-color:var(--muted);text-underline-offset:3px}
.pick{display:flex;flex-wrap:wrap;gap:8px}.pick button{min-height:40px;padding:0 14px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-family:var(--body);font-size:1rem;font-weight:600;cursor:pointer}
table{border-collapse:collapse;width:100%;font-size:1rem;font-variant-numeric:tabular-nums}
th,td{padding:11px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
thead th{font-family:var(--display);font-size:1.0625rem}
tbody th{color:var(--muted);font-weight:600;width:${trips.length>2?19:22}%}
td.win{font-weight:700}
tr.end .who1{display:block;white-space:nowrap;font-size:1rem}
tr.end>th{font-family:var(--display);font-size:1.125rem;font-weight:700;color:var(--ink)}tr.end>td{font-family:var(--display);font-weight:700;font-variant-numeric:tabular-nums;font-size:1.5rem}tr.end>td.diy{font-size:1.3rem}.dn{font-family:var(--body);font-size:.875rem;font-weight:400;font-style:italic;color:var(--muted)}tr.end .est,tr.end .badge{font-family:var(--body);font-size:.875rem;font-weight:600}
.badge{display:inline-block;border:1px solid var(--route);color:var(--route);border-radius:999px;padding:0 8px;font-size:.875rem;font-weight:600;white-space:nowrap}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.hi,.verdict{margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:7px}
.who{border:1px solid var(--line);border-radius:10px;margin:0;padding:10px 14px 12px;display:flex;flex-wrap:wrap;align-items:end;gap:10px 14px}
.who legend{font-family:var(--display);font-weight:700;padding:0 6px}
.who label,#whoAges label{display:flex;flex-direction:column;gap:3px;font-size:.875rem;font-weight:600;color:var(--muted)}
#whoAges{display:contents}
.who input,.who select{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:7px 8px;min-height:40px}
.who select{appearance:none;-webkit-appearance:none;padding-right:34px;background-image:linear-gradient(45deg,transparent 50%,var(--muted) 50%),linear-gradient(135deg,var(--muted) 50%,transparent 50%);background-position:calc(100% - 18px) 55%,calc(100% - 13px) 55%;background-size:5px 5px;background-repeat:no-repeat}
.who input{width:4.6rem;font-variant-numeric:tabular-nums}
.who .small{flex-basis:100%}
[data-c][hidden],[data-cs][hidden],.box[hidden]{display:none!important}
.cols{align-items:center}.who.cols label.chip{flex-direction:row;align-items:center;gap:8px;min-height:40px;padding:0 14px 0 11px;border:1px solid var(--muted);border-radius:999px;background:var(--bg);color:var(--ink);font-size:1rem;cursor:pointer}
.who.cols input{width:18px;height:18px;min-height:0;margin:0;padding:0;accent-color:var(--ink)}
.cols .chip:has(input:not(:checked)){border-color:var(--line);background:transparent;color:var(--muted)}.cols .chip:has(input:disabled){cursor:default}.cols .chip:has(input:focus-visible){outline:2px solid var(--route);outline-offset:2px}
.who .info{display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid var(--line);border-radius:999px;background:var(--bg);color:var(--muted);cursor:pointer}.who .info:hover,.who .info[aria-expanded="true"]{color:var(--ink);border-color:var(--muted)}
.who .small.hint{flex:1 1 14rem;min-width:0;align-self:flex-end;min-height:40px;display:flex;align-items:center;opacity:0;visibility:hidden;transform:translateX(-8px);transition:opacity .25s cubic-bezier(.16,1,.3,1),transform .25s cubic-bezier(.16,1,.3,1),visibility 0s .25s}.who .small.hint.open{opacity:1;visibility:visible;transform:none;transition-delay:0s}
@media (prefers-reduced-motion:reduce){.who .small.hint{transition:none;transform:none}}
.est{font-size:.875rem;font-weight:400;color:var(--muted);font-style:italic}
.legs{display:block;font-size:.875rem;font-weight:400;color:var(--muted);margin-top:3px}.more{display:none}
tr.part>th{padding-left:26px;font-weight:400}tr:has(+tr.part)>*{border-bottom-color:transparent;padding-bottom:4px}tr.part>*{padding-top:2px}
tr:has(+tr.end)>*{border-bottom-color:transparent}tr.end>*{border-top:2px solid var(--ink);padding-top:14px;padding-bottom:14px}tr.end>*{border-bottom-color:transparent}tr.end>td.diy{border-radius:0 0 10px 10px}tbody tr.althead>th{width:auto;padding:34px 10px 8px;font-family:var(--display);font-size:1.125rem;font-weight:700;color:var(--ink);border-bottom:1px solid var(--line)}tr.althead .tag{display:inline;margin-left:10px}tr.alt:last-child>td.diy{border-radius:0 0 10px 10px}tr.alt:nth-child(2)>td.diy{border-radius:10px 10px 0 0}
.hl{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:1rem}.hl .legs{margin-top:1px}.hl a{color:var(--ink);text-underline-offset:3px;text-decoration-color:var(--muted)}
.small{font-size:.875rem;color:var(--muted);margin:0}.small a{color:inherit}
.notes{padding-left:1.1em;display:flex;flex-direction:column;gap:4px}
.diy{background:color-mix(in srgb,var(--accent) 14%,var(--card))}
/* Viele Spalten: die Tabelle wird breiter als der Kasten und läuft waagerecht, die Zeilentitel bleiben links stehen */
.tablewrap>table{min-width:calc(190px + var(--n,${cols.length})*150px)}.tablewrap>table tbody th[scope=row],td.corner{position:sticky;left:0;z-index:1;background:var(--card);width:190px;min-width:150px}
thead th.diy{border-radius:10px 10px 0 0;border-bottom-color:var(--accent)}
td.diy{border-bottom-color:color-mix(in srgb,var(--accent) 40%,var(--line))}
.tag a{color:inherit;text-underline-offset:3px;display:inline-block;padding:4px 0}.src{display:none}.src .nb{display:block}.src a{display:inline-block;padding:4px 0}
.tag{display:block;font-family:var(--body);font-size:.875rem;font-weight:600;color:var(--muted)}
/* Ersparnis: Grün aus einem festen Ton, mit --ink gemischt, damit es in Hell und Dunkel zur Seite passt */
.save{margin-top:6px;display:flex;width:max-content;font-family:var(--body);align-items:center;gap:6px;background:var(--gain);color:var(--card);border-radius:999px;padding:3px 13px 3px 10px;font-size:1rem;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.dl{display:flex;justify-content:space-between;align-items:baseline;gap:4px 12px;flex-wrap:wrap}.dl b{white-space:nowrap}.diy .est{display:block;margin-top:3px}.diy a{color:inherit}
.dsum{display:flex;flex-direction:column;gap:10px}.dsum p,.dsum dl,.dsum dd{margin:0}.dsum .dh{font-family:var(--display);font-weight:700;margin-top:6px}
dl.dsum,.dsum dl{display:flex;flex-direction:column;gap:5px}dl.dsum{margin:0}.dbig{font-family:var(--display);font-weight:700;font-size:1.5rem;line-height:1.1;font-variant-numeric:tabular-nums}.dless{font-size:.875rem;color:var(--muted)}.pfold>summary{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:48px;margin:-10px 0;list-style:none;cursor:pointer}.pfold>summary::-webkit-details-marker{display:none}.pfold>summary h2{margin:0}.pfold>summary::after{content:"";flex:none;width:9px;height:9px;margin:0 6px 4px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);rotate:45deg;transition:rotate .2s}.pfold[open]>summary::after{rotate:225deg;margin-bottom:-4px}.pbody{display:flex;flex-direction:column;gap:16px;margin-top:22px}@media print{.pfold>summary::after{display:none}}.dmore{display:flex;flex-direction:column;gap:12px}.dmore summary{font-weight:600;min-height:40px;display:flex;align-items:center;gap:8px}.dmore summary::before{content:"+";display:inline-grid;place-items:center;width:1.4em;height:1.4em;border:1px solid var(--line);border-radius:6px;font-weight:700}.dmore[open] summary::before{content:"\\2212"}.dmore summary::-webkit-details-marker{display:none}.dmore .dgroup{margin-top:10px}.dmore .notes{margin:12px 0 0}
dl.dsum div,.dsum dl div,.dgh,.ditems li{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.dsum dd,.pr{white-space:nowrap;font-variant-numeric:tabular-nums}.dsum dt .est{display:inline}
.tot{font-weight:700;border-top:1px solid var(--muted);padding-top:5px}
/* Reisejahr: die Rechnung aller Reisen, oben im Vergleich */
/* Balken unter jedem Posten, wie in der Kurzfassung der Einzelseiten */
.yb{display:block;height:6px;max-width:220px;margin:5px 0 4px}.yb::before{content:"";display:block;height:100%;width:calc(var(--w)*100%);min-width:6px;border-radius:4px;background:var(--muted);transform-origin:left}
@media (prefers-reduced-motion:no-preference){.yb::before{animation:yb .8s cubic-bezier(.22,1,.36,1) calc(var(--i,0)*45ms) backwards}}@keyframes yb{from{transform:scaleX(0)}}
table.year b{font-variant-numeric:tabular-nums}table.year{table-layout:fixed}table.year td.corner{width:160px}table.year thead th:last-child{width:180px}table.year th,table.year td{padding-top:9px;padding-bottom:9px}table.year tr.end>*{padding-bottom:6px}.nw{white-space:nowrap}table.year tbody b{font-size:1.125rem;font-weight:700}table.year .ys{display:block;font-family:var(--body);font-size:.875rem;font-weight:400;color:var(--muted);margin-top:2px}table.year .yh{display:block}table.year .yh+.yh{margin-top:2px}table.year tr.end b{font-size:inherit}table.year th:last-child,table.year td:last-child{background:color-mix(in srgb,var(--ink) 4%,var(--card))}table.year tr.bud>*{border-bottom:0}table.year tr.bud b{font-size:1rem}
.tablewrap.fit>table.year thead th:last-child{background:color-mix(in srgb,var(--ink) 4%,var(--card))}.tablewrap>table.year{min-width:620px}table.year.zaehlt tr.bud .ys{opacity:0}table.year tr.bud .ys{transition:opacity .3s}
.jh{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px 24px}.jh>div:first-child{flex:1 1 380px}.jh .sub{margin-top:12px}
/* Summe oben rechts mit ihrer Route: Zeigen, Antippen oder Tab auf einen Bogen nennt die Reise und hebt ihre Spalte hervor */
.jsum{width:300px;max-width:100%;margin-top:-5px}.jsum p{margin:0;display:flex;align-items:baseline;justify-content:space-between;gap:10px;color:var(--muted);font-weight:600;line-height:1.2}.jsum b{font-family:var(--display);font-size:1.7rem;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.srw{position:relative;height:56px;margin:2px 6px 0}.srw svg{display:block;width:100%;height:auto;overflow:visible}.srw path{fill:none;stroke-width:3;stroke-linecap:round}.srt{stroke:var(--line)}.srl{stroke:var(--route);stroke-dasharray:1;stroke-dashoffset:var(--o,0)}.sr0{fill:var(--route)}.srs{fill:var(--card);stroke:var(--route);stroke-width:3}.srs.vor{stroke:var(--line)}
.srw button{position:absolute;top:0;bottom:0;padding:0;border:0;background:none;color:var(--muted);font:600 .875rem/1.3 var(--body);cursor:pointer;border-radius:8px}.srw button:focus-visible{outline:0}.srw button:focus-visible span{outline:2px solid var(--ink);outline-offset:2px;border-radius:4px}.srw button span{position:absolute;z-index:1;right:0;bottom:0;transform:translateX(50%);white-space:nowrap}.srw button:last-child span{right:-6px;transform:none}.srw button.an{color:var(--ink)}.srw.wahl .srl:not(.an){stroke:var(--line)}.srw.wahl .srs:not(.an){stroke:var(--line)}.srw.wahl .sr0{fill:var(--line)}
table.year .an,.tablewrap.fit>table.year thead th.an{background:color-mix(in srgb,var(--ink) 7%,var(--card))}
@media (prefers-reduced-motion:no-preference){.srl,.srs{transition:stroke .2s}.srs{transform-box:fill-box;transform-origin:center}.srs.da{animation:srs .45s cubic-bezier(.22,1,.36,1)}table.year th,table.year td{transition:background-color .2s}}@keyframes srs{from{transform:scale(1.7)}}
/* Übersicht: Karten der Reisen, Zeilen auf gleicher Höhe; darunter alles Weitere eingeklappt */
.plan{row-gap:16px}.plan .trip{display:grid;grid-template-rows:subgrid;grid-row:span 8;gap:0}.plan dl{margin:14px 0 0;display:grid;grid-template-rows:subgrid;grid-row:span 5}.plan dl div{display:grid;grid-template-columns:5rem minmax(0,1fr);gap:10px;padding:9px 0;border-top:1px solid var(--line)}.plan dt{color:var(--muted);font-weight:600}.plan dd{margin:0}.plan .yh{display:block}.plan .yh+.yh{margin-top:6px}.plan h3{margin:14px 0 9px}.plan .trip>div:first-child .sub{font-variant-numeric:tabular-nums;margin-top:2px}.go{margin:12px 0 -8px}.go a{display:inline-flex;align-items:center;min-height:44px;color:var(--ink);font-weight:600;text-decoration-color:var(--muted);text-underline-offset:3px}
.nach{gap:0;padding-bottom:10px}.nach>h2{margin-bottom:14px}.nach .pfold{border-top:1px solid var(--line)}.nach .pfold>summary{margin:0}.nach .pfold>summary h3{font-family:var(--body);font-size:1.0625rem;font-weight:600}.nach .pbody{margin:8px 0 18px}.nach .dtrip h3{font-size:1.125rem}.nach .ditems a{color:inherit;text-decoration-color:var(--muted);text-underline-offset:3px}.nach .tot{font-family:var(--display);font-size:1.125rem;padding-top:10px}
@container (max-width:900px){table.year td.corner{width:112px}table.year thead th:last-child{width:128px}}
.nkt{margin:0}.wsum{margin:0}
table.wt{font-size:1rem}table.wt th,table.wt td{padding:8px 10px 8px 0}table.wt thead th{font-family:var(--body);font-size:.875rem;font-weight:600;color:var(--muted)}table.wt tbody th{width:auto;color:var(--ink)}table.wt td,table.wt thead th:not(:first-child){white-space:nowrap}table.wt sup{font-size:.875rem;line-height:0}
tr.sum>th{color:var(--ink);font-weight:700;font-family:var(--display);font-size:1.125rem}tr.sum>th .tag{font-family:var(--body)}tr.sum>td{font-family:var(--display);font-weight:700;font-size:1.3rem}tr.sum .est{font-family:var(--body);font-size:.875rem}
.mark{background:linear-gradient(transparent 58%,color-mix(in srgb,var(--accent) 55%,transparent) 58%);padding:0 .12em;margin:0 -.12em}
.dtrips{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:20px 32px}
.dtrip{display:flex;flex-direction:column;gap:12px}.dtrip h3{font-size:1.125rem}.dcmp,.dgh{margin:0}
.dgroup{display:flex;flex-direction:column;gap:7px;padding-top:11px;border-top:1px solid var(--line)}
.ditems{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}.ditems b{font-weight:600}
.dd{display:block;font-size:.875rem;color:var(--muted)}
@container (max-width:620px){tr.end>*{border-top:0;padding-top:2px;padding-bottom:2px}tbody tr.end{border-top:2px solid var(--ink)}tr.althead .tag{display:block;margin-left:0}tbody tr.althead>th{padding:22px 0 0}.src{display:block}tbody tr{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:10px 0;border-bottom:1px solid var(--line)}tbody th{width:auto}th,td{border:0;padding:0}.vk{display:none}td.corner{display:none}.tablewrap thead{display:block}.tablewrap thead tr{display:grid;gap:4px;padding:0 0 10px;border-bottom:1px solid var(--line)}.tablewrap thead th,.tablewrap td{position:relative;padding:6px 10px 6px 3.25rem;min-height:1.875rem;border-radius:8px}.tablewrap thead th{font-size:1rem}.tablewrap thead th .tag{display:inline;margin-left:6px}.tablewrap thead th::before,.tablewrap td::before{content:attr(data-k);position:absolute;left:8px;top:7px;box-sizing:border-box;min-width:2.25rem;padding:0 4px;text-align:center;border:1px solid var(--line);border-radius:6px;background:var(--card);font-family:var(--body);font-size:.875rem;font-weight:700;font-style:normal;line-height:1.5;color:var(--muted)}.tablewrap tr.end>td::before,.tablewrap tr.sum>td::before{top:11px}tr.end>td.diy{font-size:1.3rem}.more{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;padding:0 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:.875rem;font-weight:600;cursor:pointer}tr.fl:not(.open) .legs{display:none}tbody tr.sh{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 8px}tr.sh>th{grid-column:1/-1}.tablewrap tr.sh>td{padding:6px 8px}.tablewrap tr.sh>td::before{position:static;display:inline-block;margin-right:8px}.save{font-size:.875rem;white-space:normal;width:auto;max-width:100%}.tablewrap>table{min-width:0}.tablewrap>table tbody th[scope=row]{position:static;width:auto;min-width:0}td{overflow-wrap:break-word}.wt thead{display:table-header-group}.wt tbody tr{display:table-row}.wt th,.wt td{padding:8px 8px 8px 0;border-bottom:1px solid var(--line)}.wt td::before{content:none}.tablewrap>table.year{min-width:0}table.year thead{display:none}.tablewrap table.year td{padding-left:6.4rem}.tablewrap table.year td::before{left:0;border:0;background:none;padding:0;text-align:left;font-weight:600}table.year tbody td:last-child{background:none}.hl a{display:inline-block;padding:10px 0}}
@container (max-width:300px){table.wt{font-size:.875rem}table.wt thead th:not(:first-child){white-space:normal;hyphens:auto}table.wt th,table.wt td{padding-right:5px}}
@media print{:root,:root[data-theme="dark"],:root:not([data-theme="light"]),:root:has(> head > meta[name="color-scheme"][content="dark"]){color-scheme:light}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{background:#fff}.wrap{max-width:none;padding:0}.settings{display:none}.who{display:none}.box,.trip{break-inside:avoid}.more{display:none}tr.fl:not(.open) .legs{display:block}}
</style>
</head>
<body>
<div class="wrap">
<header class="head"><div><h1>${title}</h1><p>${PLAN?M.Party.list(Y.items.map(x=>city(x.T)))+' mit Preis, Hotels und Programm':Y?'Eure drei Reisen 2027 mit Preis, Hotels und Programm'+(trips.length+cols.filter(c=>c.solo).length>Y.items.length?'; weitere Reisen lassen sich unten einblenden':'')+'<span id="cnt" hidden></span>':`${(n=>n===2?'Zwei':n)(trips.length+cols.filter(c=>c.solo).length)} Reisen nebeneinander${hasDiy?', dazu dieselben Routen selbst gebucht':''}${cols.some(c=>c.k==='o')?(hasDiy?' und':', dazu')+' eigene Entwürfe':''}<span id="cnt"></span>`}</p></div>${M.themeHtml}</header>
<main>
${yearBox}
${PLAN?'<section class="pair plan">'+planCards+'</section>\n<section class="box nach"><h2>Zum Nachlesen</h2>'+fold('preise','Alle Preise im Einzelnen','<div class="dtrips">'+planCost+'</div>'+flNotes)+fold('neben','Einreise und Visa',inner(nkBox))+fold('wetter','Wetter '+wTitle,inner(wBox))+'</section>':`<section class="box">${Y?'<details class="pfold" id="preise"><summary><h2>Preise im Einzelnen vergleichen</h2></summary><div class="pbody">':'<h2>Was es kostet</h2>'}${colsHtml}${partyHtml}<p class="small src">${trips.map((t,i)=>'<span class="nb" '+csAt(cols.findIndex(c=>c.k==='a'&&c.ti===i))+'>'+shorts[i]+' '+tripLink(t)+'</span>').join('')}</p><div class="tablewrap">${priceTable}</div>
<p class="small">${notIn}</p>
${flNotes}
<p class="small" id="whoNotes"${V.notes?'':' hidden'}>${V.notes}</p>
${Y?'</div></details>':''}</section>
<section class="box"><h2>Die Reise im Vergleich</h2><div class="tablewrap">${table}</div>
<p class="small">Transferzeit: Summe der Zeiten in Fahrzeug, Bahn und Boot von Ort zu Ort und bei Ausflügen, ohne Flüge und ohne Wege innerhalb einer Stadt. ${trips.length?'Wo der Anbieter keine Zeit nennt, ist sie geschätzt; das steht dann am Tag auf der Seite der Reise. Die günstigste Reisezeit kann eine andere sein als der Flugtermin.':'Was davon geschätzt ist, steht am Tag auf der Seite der Reise.'} Hotelbewertungen von Google, wo sie fehlen von Booking.com, Stand ${esc(((t)=>t.ratingsAsOf||t.stand||'')(trips[0]||solos[0]||{}))}.</p>
</section>
${verdict.length?'<section class="box" id="verdict"><h2>Was die Zahlen sagen</h2><ul class="verdict">'+verdict.join('')+'</ul></section>':''}
${nkBox}
${diyBox}
${wBox}
<section class="pair">${cards}</section>
${M.legend}`}
</main>
</div>
<script>${M.themeJs}</script>
<script>// Reisejahr: Beträge zählen beim Öffnen einmal hoch. Der fertige Betrag steht schon im Dokument und bleibt es ohne Bewegung, beim Drucken und im Hintergrund.
(()=>{const t=document.querySelector('table.year');if(!t)return;t.querySelectorAll('.yb').forEach((b,i)=>b.style.setProperty('--i',i));
 if(document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const L=[...t.querySelectorAll('tbody tr:not(.bud) b')].map(b=>({b,s:b.textContent,v:+b.textContent.replace(/[^0-9]/g,'')})).filter(x=>x.v);let t0=0,off=false;
 t.classList.add('zaehlt');const end=()=>{off=true;t.classList.remove('zaehlt');L.forEach(x=>x.b.textContent=x.s)},put=(x,v)=>x.b.textContent=x.s.replace(/[0-9.]+/,Math.round(v).toLocaleString('de-DE'));
 L.forEach(x=>put(x,0));const f=n=>{if(off)return;t0=t0||n;const k=Math.min(1,(n-t0)/900);if(k===1)return end();L.forEach(x=>put(x,x.v*(1-Math.pow(1-k,4))));requestAnimationFrame(f)};
 requestAnimationFrame(f);setTimeout(end,1600);addEventListener('beforeprint',end)})()</script>
<script>// Summenroute: Die Linie läuft beim Öffnen einmal von Reise zu Reise, und die Summe zählt genau bis dorthin mit. Fertig gezeichnet steht alles schon im Dokument.
(()=>{const S=document.querySelector('.jsum');if(!S)return;const b=S.querySelector('b'),l=S.querySelector('p span'),R=S.querySelector(".srw"),B=[...R.querySelectorAll('button')],P=[...R.querySelectorAll('.srl')],C=[...R.querySelectorAll('.srs')],all=b.textContent,name=l.textContent;
 const num=s=>+s.replace(/[^0-9]/g,''),sum=num(all),E=[];B.reduce((a,x)=>(E.push(a+=num(x.dataset.v)),a),0);let live=false,pin=null;
 const put=v=>{b.textContent=all.replace(/[0-9.]+/,Math.round(v).toLocaleString('de-DE'));P.forEach((p,i)=>{const a=i?E[i-1]:0;p.style.setProperty('--o',1-Math.max(0,Math.min(1,(v-a)/(E[i]-a))));const da=v>=E[i];C[i].classList.toggle('vor',!da);C[i].classList.toggle('da',da)})};
 const end=()=>{if(!live)return;live=false;put(sum);b.textContent=all};
 const show=x=>{end();const i=B.indexOf(x);R.classList.toggle('wahl',!!x);[B,P,C].forEach(L=>L.forEach((e,j)=>e.classList.toggle('an',j===i)));l.textContent=x?x.dataset.r:name;b.textContent=x?x.dataset.v:all;
  document.querySelectorAll('table.year [data-k]').forEach(c=>c.classList.toggle('an',!!x&&c.dataset.k===x.dataset.r))};
 const fix=x=>{pin=x;B.forEach(e=>e.setAttribute('aria-pressed',e===x));show(x)};
 B.forEach(x=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(x)});x.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(pin)});
  x.addEventListener('focus',()=>{if(x.matches(':focus-visible'))show(x)});x.addEventListener('blur',()=>show(pin));x.addEventListener('click',()=>fix(pin===x?null:x))});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&R.classList.contains('wahl'))fix(null)});addEventListener('beforeprint',()=>fix(null));
 if(document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 live=true;put(0);let t0=0;const f=n=>{if(!live)return;t0=t0||n;const k=Math.min(1,(n-t0)/1400);if(k===1)return end();put(sum*(1-Math.pow(1-k,2.4)));requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(end,2200)})()</script>
<script>${PLAN?planJs:fs.readFileSync(path.join(__dirname,'party.js'),'utf8')+partyJs}</script>
</body>
</html>`;
// Spaltenname je Zelle für die schmale Ansicht
const out=html;
const dir=path.join(__dirname,'out','vergleich');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),out);
console.log('vergleich',(out.length/1024).toFixed(0)+' KB',names.join(' | '));

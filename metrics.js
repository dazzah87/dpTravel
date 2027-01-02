// Kennzahlen einer Reise, gemeinsam für Einzelseite und Vergleich
const num=s=>parseInt(String(s).replace(/\./g,''),10);
const fmtH=h=>{const r=Math.round(h*2)/2;return String(r).replace('.',',')+'\u00a0Std.'};
// Zahl und Einheit bleiben in einer Zeile: geschütztes Leerzeichen in „3,5 Std.“, „ca. 20 Min.“, „4,6 von 5“, „2 Nächte“
const glue=s=>String(s).replace(/(\d) (?=Std\.|Min\.|km\b|Uhr\b|%|€|Nächte|Nacht\b|Tag(?:en?)?\b|Jahr(?:en?)?\b|Stopps?\b|Sterne?\b)/g,'$1\u00a0').replace(/(Std\.|ca\.) (?=\d)/g,'$1\u00a0').replace(/(\d) von (?=\d)/g,'$1\u00a0von\u00a0').replace(/ → /g,'\u00a0→ ');
const eur=n=>n.toLocaleString('de-DE')+'\u00a0€';
function metrics(T){
  const days=T.days.filter(d=>!d.fin),N=days.length,hs=days.map(d=>d.h||0);
  const longest=Math.max(...hs),longestDay=hs.indexOf(longest)+1;
  const rows=T.prices?T.prices.rows:[]; // selbst gebuchte Reisen (own) haben keine Preistabelle
  const adult=rows.map(r=>num(r[1]));
  const family=rows.map(r=>2*num(r[1])+num(r[2]));
  // hours zählt alles am Boden (Fahrzeug, Bahn, Boot); rail ist der Anteil davon in der Bahn (hRail je Tag)
  // Eine Nacht im Zug ist keine Unterkunft und kein Hotelwechsel
  const inns=T.stays.filter(x=>!/zug/i.test(x[3])).length;
  return {N,hotels:inns,changes:Math.max(0,inns-1),hours:hs.reduce((a,b)=>a+b,0),rail:days.reduce((a,d)=>a+(d.hRail||0),0),longest,longestDay,
    free:days.filter(d=>d.kind==='free').length,travel:days.filter(d=>d.kind==='travel').length,program:days.filter(d=>d.kind==='program').length,
    longDrives:hs.filter(h=>h>=3).length,ratings:T.stays.map(s=>(T.hotels||{})[s[3]]).filter(h=>h&&h.r).map(h=>h.r),adultMin:Math.min(...adult),adultMax:Math.max(...adult),familyMin:Math.min(...family),childCol:T.prices?T.prices.head[2]:''};
}
// Flüge aus flights.js: Reisepreis zum Flugtermin, Flugpreis und Gesamtpreis für die Reisegruppe
const F=require('./flights.js');
const Party=require('./party.js'),partyLabel=Party.label(F.party.adults,F.party.ages);
// Altersstufen aus den Spaltenköpfen der Preistabelle, z. B. 'Kind 4–11 J.' oder '5–7'
const bands=T=>T.prices.head.slice(2).map((h,i)=>{const m=/(\d+)\s*[–-]\s*(\d+)/.exec(h);if(!m)throw new Error('Altersstufe nicht lesbar: '+h+' in '+T.slug);return {lo:+m[1],hi:+m[2],col:i+1,label:m[1]+' bis '+m[2]+' Jahre'}});
// Daten einer Reise für party.js
function priceData(T,name){const f=flights(T),age=/ab (\d+)/.exec(T.facts[2]||''),b=bands(T);
  return {name,rows:T.prices.rows.map(r=>r.slice(1).map(num)),bands:b,minAge:age?+age[1]:Math.min(...b.map(x=>x.lo)),hardMin:!!age&&!/empfohlen/.test(T.facts[2]),
    season:f?f.seasonIndex:0,seasonLabel:f?esc(f.season):'',searched:F.searched,fl:f?{cheap:f.cheap.price,fast:f.fast.price,legs:{cheap:f.cheap.text.map(esc).join('<br>'),fast:f.fast.text.map(esc).join('<br>')}}:null}}
const fmtDur=d=>{const [h,m]=String(d).split(':').map(Number);return h+' Std.'+(m?' '+m+' Min.':'')};
const durH=d=>{const [h,m]=String(d).split(':').map(Number);return h+m/60};
const legText=(l,label)=>label+' '+l.date+' '+l.route+', '+l.airline+', '+l.dep+' bis '+l.arr+', '+(l.via.length?l.via.length+(l.via.length===1?' Stopp':' Stopps')+' ('+l.via.join(', ')+')':'nonstop')+', '+fmtDur(l.dur);
// Selbst gebuchte Reise (own in der Reisedatei, aufgebaut wie ein Eintrag in diy.js): Posten je Gruppe, Summe, Puffer, Gesamt auf 10 € gerundet (ohne Puffer die genaue Summe); est = geschätzt, list = Preisliste eines Anbieters, kein Angebot für den Termin
function own(T){const o=T.own;if(!o)return null;
  const groups=o.groups.map(g=>({...g,sum:g.items.reduce((a,x)=>a+x[2],0)})),sub=groups.reduce((a,g)=>a+g.sum,0),buf=Math.round(sub*(o.buffer||0));
  return {groups,sub,buf,total:o.buffer?Math.round((sub+buf)/10)*10:sub,est:groups.filter(g=>g.est).reduce((a,g)=>a+g.sum,0),list:groups.filter(g=>g.list&&!g.est).reduce((a,g)=>a+g.sum,0),party:Party.label(o.party.adults,o.party.ages)}}
// same in flights.js: dieselben Flüge wie die genannte Reise
const flightEntry=slug=>{const f=F.trips[slug];if(!f||!f.same)return f;
  const b=F.trips[f.same];if(!b||b.same)throw new Error('flights.js: same \''+f.same+'\' bei '+slug+' nennt keine Reise mit eigenen Flügen');
  return Object.assign({},b,f)};
// Liegt der erste Tag des Flugtermins in der Reisezeit der Preiszeile? Beide als 'TT.MM.–TT.MM.JJJJ'; anders geschriebene Zeilen bleiben ungeprüft
const md=s=>{const m=/(\d{2})\.(\d{2})\./.exec(s);return m?+m[2]*100+ +m[1]:null};
const inSeason=(dates,season)=>{const p=String(season).split('–'),a=md(p[0]),b=md(p[1]||''),d=md(dates);return a===null||b===null||d===null||(a<=b?d>=a&&d<=b:d>=a||d<=b)};
const warned=new Set();
// Reisepreis des Veranstalters für die Startgruppe nach einer Zeile der Preistabelle
const rowPrice=(T,row)=>{const B=bands(T),low=B.reduce((a,b)=>b.lo<a.lo?b:a),hi=Math.max(...B.map(b=>b.hi));
  return F.party.adults*num(row[1])+F.party.ages.reduce((s,a)=>s+num(row[(a>hi?0:(B.find(b=>a>=b.lo&&a<=b.hi)||low).col)+1]),0)};
// Derselbe Preis zu einem anderen Termin ('TT.MM.–TT.MM.JJJJ'): die Zeile, in deren Reisezeit der erste Tag liegt; null, wenn keine passt oder die Zeilen anders geschrieben sind
const tripAt=(T,dates)=>{const row=T.prices&&md(dates)!==null&&T.prices.rows.find(r=>md(r[0])!==null&&md(String(r[0]).split('–')[1]||'')!==null&&inSeason(dates,r[0]));return row?rowPrice(T,row):null};
function flights(T){const f=flightEntry(T.slug);if(!f)return null;
  let row,trip;
  if(T.own&&T.basis&&F.trips[T.slug].same&&F.trips[T.slug].same!==T.basis)throw new Error('flights.js: same bei '+T.slug+' muss die Reise aus basis nennen ('+T.basis+')');
  if(T.own){ // Reisepreis ist die eigene Rechnung; sie gilt nur für ihre Gruppe
    const p=T.own.party;if(!(p.adults===F.party.adults&&String(p.ages)===String(F.party.ages)))throw new Error(T.slug+': own.party passt nicht zu party in flights.js');
    row=[T.own.dates||f.dates];trip=own(T).total}
  else{row=T.prices.rows[f.season];if(!row)throw new Error('flights.js: season '+f.season+' fehlt in '+T.slug);
  if(!inSeason(f.dates,row[0]))throw new Error('flights.js: season '+f.season+' bei '+T.slug+' ist die Reisezeit '+row[0]+', der Flugtermin '+f.dates+' liegt nicht darin');
  trip=rowPrice(T,row)}
  const x=f.extra;if(x&&!F.sources[x.src])throw new Error('flights.js: src von extra fehlt oder unbekannt in '+T.slug);
  const xp=x?x.price:0,xt=x?['Dazu '+x.label+' '+eur(x.price)+': '+x.text+', Preis von '+F.sources[x.src][0]]:[];
  // Weicht die Startgruppe von der Flugsuche ab, gilt der Preis je Sitz mal Zahl der Reisenden, wie in party.js (est = geschätzt); raw bleibt der Preis der Suche
  const s=F.searched,est=!(F.party.adults===s.adults&&F.party.ages.length===s.children&&F.party.ages.every(a=>a<=11)),seat=p=>est?Math.round(p/(s.adults+s.children)*(F.party.adults+F.party.ages.length)):p;
  const opt=o=>{if(!F.sources[o.src])throw new Error('flights.js: src fehlt oder unbekannt in '+T.slug);
   for(const l of [o.out,o.back])if(l.via.length>1&&!warned.has(T.slug+l.route)){warned.add(T.slug+l.route);console.warn('Hinweis: flights.js, '+T.slug+', '+l.route+': '+l.via.length+' Zwischenstopps, vereinbart ist höchstens einer.')}
   return {raw:o.price+xp,price:seat(o.price+xp),total:trip+seat(o.price+xp),out:o.out,back:o.back,hours:durH(o.out.dur)+durH(o.back.dur),text:[legText(o.out,'Hin'),legText(o.back,'Zurück'),'Preis von '+F.sources[o.src][0]+(o.approx?', gerundet':'')].concat(xt)}};
  return {est,dates:f.dates,asOf:f.asOf||F.asOf,season:row[0],seasonIndex:f.season,trip,note:f.note||'',extra:x,cheap:opt(f.cheap),fast:opt(f.fast)}}
// Endpreis für die Startgruppe: Reise, günstigste Flüge, Einreise und Visa (nebenkosten.js). Dieselben Zahlen wie im Vergleich.
// Ein eigener Entwurf zahlt die Gebühren der Reise aus basis. nk fehlt, wenn für die Reise nichts in nebenkosten.js steht.
const NK=require('./nebenkosten.js');
function endpreis(T){const f=flights(T);if(!f)return null;
  const nk=NK.trips[T.own&&T.basis?T.basis:T.slug]||null,n=F.party.adults+F.party.ages.length,x=nk?nk.visa.eur*n:0;
  const est=f.est||(T.own?true:Party.quote(priceData(T,''),F.party.adults,F.party.ages).est);
  return {f,nk,n,est,trip:f.trip,cheap:f.cheap.price,sum:f.cheap.total,extras:x,total:f.cheap.total+x,fastTotal:f.fast.total+x}}
// Reisejahr aus jahr.js: Endpreise mit Einreise und Visa der genannten Reisen und ihre Summe, für die Startgruppe (bei own.travel die eigene Rechnung für ihre Gruppe). null, wenn dort keine Reise steht.
// only: nur diese Reisen (node compare.js paris); Wunschsumme und offene Posten gelten nur für das ganze Jahr
function year(only){const J=require('./jahr.js');if(!J||!(J.trips||[]).length)return null;
  const part=only&&only.length,Y=part?{...J,trips:J.trips.filter(s=>only.includes(s)),open:'',wish:null}:J;if(!Y.trips.length)return null;
  // parts: Endpreis nach Arten (art der Gruppen in own, Anreise aus flights.js, Gebühren aus nebenkosten.js) für die Übersicht oben im Vergleich
  const items=Y.trips.map(slug=>{let T;try{T=require('./trips/'+slug+'.js')}catch(e){if(require('fs').existsSync(require('path').join(__dirname,'trips',slug+'.js')))throw e;throw new Error('jahr.js: Reise trips/'+slug+'.js gibt es nicht')}
    const name=(T.variant?T.variant+': ':'')+T.h1,note=(Y.notes||{})[slug]||'',budget=(Y.budget||{})[slug]||null,soft=(Y.soft||[]).includes(slug),O=T.own?own(T):null;
    const parts={anreise:0,hotel:0,bahn:0,eintritt:0,gebuehr:0};if(O)for(const g of O.groups){if(!(g.art in parts))throw new Error('jahr.js: '+slug+', Gruppe „'+g.label+'“ braucht art (anreise, hotel, bahn oder eintritt)');parts[g.art]+=g.sum}
    const done=x=>{const s=Object.values(x.parts).reduce((a,v)=>a+v,0);if(O&&s!==x.total)throw new Error('jahr.js: '+slug+', die Teile ergeben '+s+' €, der Endpreis ist '+x.total+' €');return x};
    // Reise mit Anreise in der eigenen Rechnung (own.travel, Paris im Nachtzug): Die Rechnung ist der Endpreis, Flüge gibt es nicht
    if(T.own&&T.own.travel)return done({slug,T,name,note,budget,soft,parts,dates:T.own.dates,total:O.total,est:true,travel:T.own.travel});
    const E=endpreis(T);if(!E)throw new Error('jahr.js: '+slug+' hat keine Flüge in flights.js');
    parts.anreise+=E.cheap;parts.gebuehr+=E.extras||0;
    return done({slug,T,name,note,budget,soft,parts,f:E.f,dates:E.f.dates,total:E.total,est:E.est})});
  return {label:Y.label,open:Y.open||'',wish:Y.wish||null,items,total:items.reduce((a,x)=>a+x.total,0)}}
const KIND={travel:'Reisetag',program:'Programm',free:'Frei'};
const esc=s=>glue(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// Balken je Tag: Höhe = Transferstunden, Farbe = Tagestyp
function bars(T,interactive){const days=T.days.filter(d=>!d.fin),max=Math.max(4,...days.map(d=>d.h||0));
  return days.map((d,i)=>{const label='Tag '+(i+1)+', '+KIND[d.kind]+': '+d.w+(d.h?', '+fmtH(d.h)+' unterwegs':'');
    const inner='<i style="--h:'+((d.h||0)/max).toFixed(3)+'"></i><b>'+(i+1)+'</b>';
    return interactive?'<button type="button" class="bar k-'+d.kind+'" data-day="'+i+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+inner+'</button>'
                      :'<span class="bar k-'+d.kind+'" title="'+esc(label)+'">'+inner+'</span>'}).join('')}
const legend='<ul class="legend"><li class="k-travel">Reisetag</li><li class="k-program">Programm</li><li class="k-free">Frei</li><li class="note">Balken: Zeit unterwegs</li></ul>';
// Programmpunkt einordnen: inklusive, optional oder ohne Kennzeichen (freie Tage)
function item(text,kind){const m=/^Optional:\s*/.exec(text);
  if(m)return {t:text.slice(m[0].length).replace(/^./,c=>c.toUpperCase()),k:'opt'};
  if(/\(nicht inklusive\)/.test(text))return {t:text.replace(/\s*\(nicht inklusive\)/,''),k:'opt'};
  return {t:text,k:kind==='free'?'none':'inc'}}
const liHtml=(it,i)=>'<li class="t-stagger-line '+it.k+'" style="--i:'+i+'">'+esc(it.t)+(it.k==='opt'?' <span class="badge">optional</span>':'')+'</li>';
// Unterkunft: Link zum Google-Maps-Eintrag und Bewertung
const hotelUrl=(name,h)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name)+(h&&h.pid?'&query_place_id='+encodeURIComponent(h.pid):'');
const ratingText=h=>h&&h.r?String(h.r.toFixed(1)).replace('.',',')+' von 5 bei Google ('+h.n.toLocaleString('de-DE')+' Bewertungen)':'';
// Umschalter Hell/Dunkel; die Wahl wird im Browser gespeichert
const themeHtml='<button type="button" class="settings" role="switch" aria-checked="false" aria-label="Dunkle Darstellung">'+
 '<span>Hell</span><span>Dunkel</span></button>';
// Ohne eigene Wahl gilt die Einstellung des Geräts; ein Klick legt Hell oder Dunkel fest
const themeJs=`
(function(){const meta=document.querySelector('meta[name="color-scheme"]'),sw=document.querySelector('.settings');if(!meta||!sw)return;
 const mq=matchMedia('(prefers-color-scheme:dark)');
 const dark=()=>meta.content==='dark'||(meta.content!=='light'&&mq.matches);
 const show=()=>sw.setAttribute('aria-checked',dark());
 sw.addEventListener('click',()=>{const v=dark()?'light':'dark';meta.content=v;try{localStorage.setItem('color-scheme',v)}catch{}show()});
 mq.addEventListener('change',show);show()})();`;
// Woran build.js erkennt, ob die in data/osm/ abgelegte Strecke eines Tages noch zur Reisedatei passt
const routeKey=(T,d)=>{const c=x=>{const p=typeof x==='string'?(T.places[x].real||T.places[x].c):x;return p.map(v=>v.toFixed(4)).join(',')};
 return d.route.map(c).join(';')+'|'+d.route.slice(1).map((_,i)=>(d.legs||[])[i]||'road').join(',')};
module.exports={year,own,endpreis,NK,tripAt,routeKey,F,Party,partyLabel,priceData,bands,flights,fmtDur,themeHtml,themeJs,hotelUrl,ratingText,metrics,bars,legend,item,liHtml,fmtH,eur,num,esc,glue,KIND};

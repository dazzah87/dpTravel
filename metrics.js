// Kennzahlen einer Reise, gemeinsam für Einzelseite und Vergleich
const num=s=>parseInt(String(s).replace(/\./g,''),10);
const fmtH=h=>{const r=Math.round(h*2)/2;return String(r).replace('.',',')+' Std.'};
const eur=n=>n.toLocaleString('de-DE')+' €';
function metrics(T){
  const days=T.days.filter(d=>!d.fin),N=days.length,hs=days.map(d=>d.h||0);
  const longest=Math.max(...hs),longestDay=hs.indexOf(longest)+1;
  const adult=T.prices.rows.map(r=>num(r[1]));
  const family=T.prices.rows.map(r=>2*num(r[1])+num(r[2]));
  return {N,hotels:T.stays.length,changes:T.stays.length-1,hours:hs.reduce((a,b)=>a+b,0),longest,longestDay,
    free:days.filter(d=>d.kind==='free').length,travel:days.filter(d=>d.kind==='travel').length,program:days.filter(d=>d.kind==='program').length,
    longDrives:hs.filter(h=>h>=3).length,ratings:T.stays.map(s=>(T.hotels||{})[s[3]]).filter(h=>h&&h.r).map(h=>h.r),adultMin:Math.min(...adult),adultMax:Math.max(...adult),familyMin:Math.min(...family),childCol:T.prices.head[2]};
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
function flights(T){const f=F.trips[T.slug];if(!f)return null;
  const row=T.prices.rows[f.season];if(!row)throw new Error('flights.js: season '+f.season+' fehlt in '+T.slug);
  const trip=F.party.adults*num(row[1])+F.party.ages.length*num(row[2]);
  const opt=o=>({price:o.price,total:trip+o.price,out:o.out,back:o.back,hours:durH(o.out.dur)+durH(o.back.dur),text:[legText(o.out,'Hin'),legText(o.back,'Zurück')]});
  return {dates:f.dates,season:row[0],seasonIndex:f.season,trip,note:f.note||'',cheap:opt(f.cheap),fast:opt(f.fast)}}
const KIND={travel:'Reisetag',program:'Programm',free:'Frei'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// Balken je Tag: Höhe = Transferstunden, Farbe = Tagestyp
function bars(T,interactive){const days=T.days.filter(d=>!d.fin),max=Math.max(4,...days.map(d=>d.h||0));
  return days.map((d,i)=>{const label='Tag '+(i+1)+', '+KIND[d.kind]+': '+d.w+(d.h?', '+fmtH(d.h)+' unterwegs':'');
    const inner='<i style="--h:'+((d.h||0)/max).toFixed(3)+'"></i><b>'+(i+1)+'</b>';
    return interactive?'<button type="button" class="bar k-'+d.kind+'" data-day="'+i+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+inner+'</button>'
                      :'<span class="bar k-'+d.kind+'" title="'+esc(label)+'">'+inner+'</span>'}).join('')}
const legend='<ul class="legend"><li class="k-travel">Reisetag</li><li class="k-program">Programm</li><li class="k-free">Frei</li><li class="note">Balken: Transferzeit</li></ul>';
// Programmpunkt einordnen: inklusive, optional oder ohne Kennzeichen (freie Tage)
function item(text,kind){const m=/^Optional:\s*/.exec(text);
  if(m)return {t:text.slice(m[0].length).replace(/^./,c=>c.toUpperCase()),k:'opt'};
  if(/\(nicht inklusive\)/.test(text))return {t:text.replace(/\s*\(nicht inklusive\)/,''),k:'opt'};
  return {t:text,k:kind==='free'?'none':'inc'}}
const liHtml=(it,i)=>'<li class="t-stagger-line '+it.k+'" style="--i:'+i+'">'+esc(it.t)+(it.k==='opt'?' <span class="badge">optional</span>':'')+'</li>';
// Unterkunft: Link zum Google-Maps-Eintrag und Bewertung
const hotelUrl=(name,h)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name)+(h&&h.pid?'&query_place_id='+encodeURIComponent(h.pid):'');
const ratingText=h=>h&&h.r?String(h.r.toFixed(1)).replace('.',',')+' von 5 bei Google ('+h.n.toLocaleString('de-DE')+' Bewertungen)':'';
// Einstellung "Darstellung": System, Hell oder Dunkel; gespeichert im Browser
const themeHtml='<details class="settings"><summary>Darstellung</summary><fieldset><legend>Hell oder dunkel</legend>'+
 '<label><input type="radio" name="scheme" id="schemeAuto" value="light dark" checked> Wie das Gerät</label>'+
 '<label><input type="radio" name="scheme" id="schemeLight" value="light"> Hell</label>'+
 '<label><input type="radio" name="scheme" id="schemeDark" value="dark"> Dunkel</label></fieldset></details>';
const themeJs=`
(function(){const meta=document.querySelector('meta[name="color-scheme"]'),box=document.querySelector('.settings');if(!meta||!box)return;
 box.querySelectorAll('input[name="scheme"]').forEach(r=>{r.checked=r.value===meta.content;
  r.addEventListener('change',()=>{meta.content=r.value;try{if(r.value==='light dark')localStorage.removeItem('color-scheme');else localStorage.setItem('color-scheme',r.value)}catch{}})});
 document.addEventListener('click',ev=>{if(box.open&&!box.contains(ev.target))box.open=false});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&box.open){box.open=false;box.querySelector('summary').focus()}});
})();
`;
// Woran build.js erkennt, ob die in data/osm/ abgelegte Strecke eines Tages noch zur Reisedatei passt
const routeKey=(T,d)=>{const c=x=>{const p=typeof x==='string'?(T.places[x].real||T.places[x].c):x;return p.map(v=>v.toFixed(4)).join(',')};
 return d.route.map(c).join(';')+'|'+d.route.slice(1).map((_,i)=>(d.legs||[])[i]||'road').join(',')};
module.exports={routeKey,F,Party,partyLabel,priceData,bands,flights,fmtDur,themeHtml,themeJs,hotelUrl,ratingText,metrics,bars,legend,item,liHtml,fmtH,eur,num,esc,KIND};

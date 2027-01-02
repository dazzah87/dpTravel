// node build.js <trip>   ->  out/<slug>/index.html
const fs=require('fs'),path=require('path');
const M=require('./metrics.js'),esc0=M.esc;
const name=process.argv[2];
if(!name||!fs.existsSync(path.join(__dirname,'trips',name+'.js'))){console.error('Aufruf: node build.js <reise>   (Datei trips/<reise>.js)\nVorhanden: '+fs.readdirSync(path.join(__dirname,'trips')).map(f=>f.replace(/\.js$/,'')).join(', '));process.exit(1)}
const T=require('./trips/'+name+'.js'),SIGHTS=require('./sights.js');
// Reisedaten prüfen, bevor etwas gebaut wird
(function validate(){const err=[],need=['slug','url','stand','title','h1','sub','facts','mapLabel','search','proj','places','days','stays','lastNight','finTonight','finOf','included','notIncluded','kommtDazu'];
 for(const k of need)if(T[k]===undefined)err.push('Feld fehlt: '+k);
 // Preise: entweder die Tabelle des Veranstalters (prices) oder die eigene Rechnung einer selbst gebuchten Reise (own)
 if(T.kommtDazu!==undefined&&!(Array.isArray(T.kommtDazu)&&T.kommtDazu.length&&T.kommtDazu.every(x=>typeof x==='string')))err.push('kommtDazu muss eine Liste kurzer Texte sein: was zum Endpreis oben auf der Seite noch dazukommt');
 if(!T.prices&&!T.own)err.push('Feld fehlt: prices (oder own für eine selbst gebuchte Reise)');
 if(T.own){const o=T.own;for(const k of ['asOf','party','groups','sources'])if(o[k]===undefined)err.push('own: Feld fehlt: '+k);
  for(const g of o.groups||[])if(g.kurz!==undefined&&typeof g.kurz!=='string')err.push('own: kurz einer Gruppe muss ein Text sein');
  for(const g of o.groups||[]){if(!g.label||!Array.isArray(g.items))err.push('own: Gruppe braucht label und items');
   for(const x of g.items||[]){if(typeof x[2]!=='number'||!(x[2]>0))err.push('own: Posten ohne Preis: '+x[0]);const k=x[4]||g.src;if(k&&!(o.sources||{})[k])err.push('own: unbekannte Quelle '+k+' bei '+x[0]);if(!k&&!g.est)err.push('own: Posten ohne Quelle muss in einer geschätzten Gruppe (est:true) stehen: '+x[0])}}}
 // Eigener Entwurf: basis muss eine vorhandene Reise sein; boxes brauchen Überschrift und Zeilen, unbekannte Schlüssel sind meist Tippfehler
 if(T.basis!==undefined&&!fs.existsSync(path.join(__dirname,'trips',T.basis+'.js')))err.push('basis: Reise trips/'+T.basis+'.js gibt es nicht');
 (T.boxes||[]).forEach((b,i)=>{const w='boxes['+i+']: ';
  if(typeof b.h!=='string'||!b.h)err.push(w+'h (Überschrift) fehlt');
  if(!Array.isArray(b.items)||!b.items.length||b.items.some(x=>typeof x!=='string'))err.push(w+'items muss eine Liste von Texten sein');
  if(b.src!==undefined&&!(Array.isArray(b.src)&&b.src.every(x=>Array.isArray(x)&&x.length===2&&/^https:\/\//.test(x[1]))))err.push(w+'src muss eine Liste aus [Text, https-Adresse] sein');
  for(const k of Object.keys(b))if(!['h','items','ol','src'].includes(k))err.push(w+'unbekannter Schlüssel '+k+' (erlaubt: h, items, ol, src)')});
 // Dieselbe Route selbst gebucht (diy.js) steht im Vergleichssatz eines eigenen Entwurfs: jeder Posten braucht einen Preis
 if(T.basis){const d=require('./diy.js').trips[T.basis];for(const g of (d||{}).groups||[])for(const x of g.items||[])if(typeof x[2]!=='number'||!(x[2]>0))err.push('diy.js, '+T.basis+': Posten ohne Preis: '+x[0])}
 if(!err.length){const P=T.places,D=T.days,N=D.length-1,has=k=>typeof k!=='string'||k in P;
  if(!D[N]||!D[N].fin)err.push('Der letzte Eintrag in days muss die Gesamtansicht sein (fin:1)');
  if(!T.stays.length)err.push('stays ist leer');
  D.forEach((d,i)=>{const w='Tag '+(i+1)+': ';
   for(const k of ['t','w','land','li','mv','meal','view','mode'])if(d[k]===undefined)err.push(w+'Feld fehlt: '+k);
   if(!d.fin){if(!(d.kind in M.KIND))err.push(w+'kind muss travel, program oder free sein');if(typeof d.h!=='number')err.push(w+'h (Transferstunden als Zahl) fehlt');if(d.hRail!==undefined&&!(typeof d.hRail==='number'&&d.hRail>=0&&d.hRail<=d.h))err.push(w+'hRail (Anteil der Bahn) muss eine Zahl zwischen 0 und h sein')}
   if(!d.fin&&!(d.at in P))err.push(w+'unbekannter Ort in at: '+d.at);
   for(const k of d.on||[])if(!(k in P))err.push(w+'unbekannter Ort in on: '+k);
   for(const k of [...(d.route||[]),...(d.fly||[])])if(!has(k))err.push(w+'unbekannter Ort in der Route: '+k);
   for(const [k,s] of Object.entries(d.sights||{})){if(!(k in P))err.push(w+'unbekannter Ort in sights: '+k);if(!(s in SIGHTS))err.push(w+'unbekanntes Wahrzeichen in sights: '+s+' (vorhanden: '+Object.keys(SIGHTS).join(', ')+')')}
   if(d.night&&!(Array.isArray(d.night)&&d.night.length>1&&d.night.every((x,j,a)=>Array.isArray(x)&&x.length===2&&x.every(v=>v>=0&&v<=1)&&(!j||x[0]>a[j-1][0]))))err.push(w+'night braucht mindestens zwei Paare aus [Fortschritt, Dunkelheit], je 0 bis 1, aufsteigend');
   if(d.route&&d.route.length<2)err.push(w+'route braucht mindestens zwei Punkte');
   if(d.fly&&d.route&&d.route[0]!==d.fly[1])err.push(w+'route muss am Flugziel beginnen');
   if(d.legs&&(!d.route||d.legs.length!==d.route.length-1||d.legs.some(m=>!['road','rail','boat'].includes(m))))err.push(w+'legs braucht je Abschnitt der Route road, rail oder boat');
   if(d.riverTrip){if(!(T.riverNames||[]).some(r=>r.main))err.push(w+'riverTrip braucht einen Hauptfluss (riverNames mit main:true)');for(const k of d.riverTrip)if(!P[k]||!P[k].river)err.push(w+'riverTrip-Ort ohne river:1: '+k)}});
  // Übersicht und Kennzahlen zählen Nächte über den Hotelnamen; ein Tippfehler ergäbe dort „0 Nächte“
  T.stays.forEach((s,i,a)=>{if(!/zug/i.test(s[3])&&!(s[3] in (T.hotels||{})))err.push('stays: Unterkunft fehlt in hotels: '+s[3]);
   if(i&&s[1]<=a[i-1][2])err.push('stays: '+s[3]+' überschneidet sich mit '+a[i-1][3]);
   else if(i&&s[1]>a[i-1][2]+1)console.warn('Hinweis: stays: zwischen '+a[i-1][3]+' und '+s[3]+' fehlt eine Nacht.')});
  for(const k of T.top||[])if(!(T.highlights||[])[k])err.push('top: highlights hat keinen Eintrag '+k);
  // Die Nächte der eigenen Rechnung müssen im Flugtermin liegen
  const F=require('./flights.js').trips[T.slug],span=s=>{const m=/^(\d\d)\.(\d\d)\.\D+(\d\d)\.(\d\d)\.(\d{4})$/.exec(s||'');return m&&[m[2]+m[1],m[4]+m[3],m[5]]};
  if(T.own&&T.own.dates&&F&&F.dates){const o=span(T.own.dates),f=span(F.dates);
   if(!o||!f)err.push('own.dates und dates in flights.js brauchen die Form TT.MM.–TT.MM.JJJJ');
   else if(o[2]!==f[2]||o[0]<f[0]||o[1]>f[1])err.push('own.dates ('+T.own.dates+') liegt nicht im Flugtermin '+F.dates+' aus flights.js')}
  for(const s of T.stays)if(!(s.length===4&&s[1]>=1&&s[2]>=s[1]&&s[2]<=N))err.push('stays-Eintrag ungültig: '+JSON.stringify(s));
  for(const k of T.finStops||[])if(!(k in P))err.push('unbekannter Ort in finStops: '+k)}
 if(err.length){console.error('Fehler in trips/'+name+'.js:\n- '+err.join('\n- '));process.exit(1)}})();
const PR=T.proj, r1=v=>Math.round(v*10)/10;
const span=[960/PR.kx,700/PR.ky];
const EB=[PR.lon0-span[0]*.6,PR.lat0-span[1]*1.6,PR.lon0+span[0]*1.6,PR.lat0+span[1]*.6]; // W S E N
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const P=(lon,lat)=>[(lon-PR.lon0)*PR.kx,(PR.lat0-lat)*PR.ky];
const insetSpecs=(T.insetSpecs||[]).map(n=>({n,box:[n.at[1]-n.w/2,n.at[0]-n.h/2,n.at[1]+n.w/2,n.at[0]+n.h/2],proj:(lon,lat)=>P(lon-n.at[1]+n.to[1],lat-n.at[0]+n.to[0])}));
const insetFrame=(s,paths)=>{const [x,y]=s.proj(s.box[0],s.box[3]);return {x:r1(x),y:r1(y),w:r1(s.n.w*PR.kx),h:r1(s.n.h*PR.ky),paths,label:s.n.label}};
// Pfad mit kurzen Schritten: erster Punkt absolut, danach Abstände auf eine Nachkommastelle
const num=v=>{const s=String(v);return s.startsWith('0.')?s.slice(1):s.startsWith('-0.')?'-'+s.slice(2):s};
const steps=(q,close)=>{let lx=Math.round(q[0][0]*10),ly=Math.round(q[0][1]*10),d='M'+lx/10+' '+ly/10,k=0,sep='l';
  for(let i=1;i<q.length;i++){const x=Math.round(q[i][0]*10),y=Math.round(q[i][1]*10);if(x===lx&&y===ly)continue;const b=num((y-ly)/10);d+=sep+num((x-lx)/10)+(b[0]==='-'?'':' ')+b;sep=' ';lx=x;ly=y;k++}
  return k<(close?2:1)?'':d+(close?'z':'')};
// Kartendaten aus OpenStreetMap (node osm.js <reise>), sonst als Ersatz Natural Earth
const osmFile=path.join(__dirname,'data','osm',T.slug+'.json');
const OSM=fs.existsSync(osmFile)?JSON.parse(fs.readFileSync(osmFile,'utf8')):null;
if(OSM){
  if(JSON.stringify(OSM.proj)!==JSON.stringify(PR)||JSON.stringify(OSM.insetSpecs)!==JSON.stringify(T.insetSpecs||[])){console.error('Der Kartenausschnitt in trips/'+name+'.js hat sich geändert. Bitte `node osm.js '+name+'` laufen lassen.');process.exit(1)}
  const unpack=a=>{const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1e5,y/1e5])}return o};
  const ring=(a,box,proj)=>steps(unpack(a).map(c=>proj(cl(c[0],box[0],box[2]),cl(c[1],box[1],box[3]))),true);
  const lineD=(a,proj)=>steps(unpack(a).map(c=>(proj||P)(c[0],c[1])));
  // viele kleine Flächen in wenigen Pfaden bündeln
  const bundle=ds=>{const out=[];let cur='';for(const d of ds.filter(Boolean)){if(d.length>4000){out.push(d);continue}cur+=d;if(cur.length>20000){out.push(cur);cur=''}}if(cur)out.push(cur);return out};
  T.geo=bundle(OSM.land.map(a=>ring(a,EB,P)));
  T.borders=bundle(OSM.borders.map(a=>lineD(a)));
  T.insets=insetSpecs.map((s,i)=>insetFrame(s,bundle((OSM.insets[i]||[]).map(a=>ring(a,s.box,s.proj)))));
  const main=OSM.rivers.find(r=>r.main),chain=main?unpack(main.lines[0]).map(c=>P(c[0],c[1])):null;
  T.rivers=OSM.rivers.map(r=>({d:r.lines.map(a=>lineD(a)).join(''),main:r.main||undefined}));
  // Strecken: Straße und Bahn folgen den abgelegten Linien, Boot bleibt eine weiche, gezeichnete Linie
  const onRiver=xy=>{let best=xy,bd=1e9;for(let i=0;i<chain.length-1;i++){const a=chain[i],b=chain[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?cl(((xy[0]-a[0])*dx+(xy[1]-a[1])*dy)/L,0,1):0,p=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(p[0]-xy[0],p[1]-xy[1]);if(d<bd){bd=d;best=p}}return best};
  const pt=x=>{if(typeof x!=='string')return P(x[1],x[0]);const p=T.places[x],xy=P(p.c[1],p.c[0]);return p.river&&chain?onRiver(xy):xy};
  const through=q=>{let d='';for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],e=q[Math.min(q.length-1,i+2)];d+='C'+[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(r1).join(' ')}return d};
  T.days.forEach((d,i)=>{if(!d.route||(d.legs||[]).length&&d.legs.every(m=>m==='boat'))return;const R=OSM.routes[i];
    if(!R||R.key!==M.routeKey(T,d)){console.warn('Hinweis: Tag '+(i+1)+' hat keine passende Strecke aus OpenStreetMap und wird als freie Linie gezeichnet. `node osm.js '+name+'` holt sie.');return}
    const q=d.route.map(pt);let dd='M'+q[0].map(r1).join(' ');
    for(let k=0;k<q.length-1;){const leg=R.legs[k];
      if(leg){dd+=steps([q[k],...unpack(leg.pts).map(c=>P(c[0],c[1])),q[k+1]]).replace(/^M[^l]*/,'')||'L'+q[k+1].map(r1).join(' ');k++}
      else{let e=k+1;while(e<q.length-1&&!R.legs[e])e++;dd+=through(q.slice(k,e+1));k=e}}
    d.rd=dd});
}else{
  console.warn('Hinweis: Für '+name+' liegen keine OpenStreetMap-Daten in data/osm/. Die Karte nutzt Natural Earth; `node osm.js '+name+'` holt die genaueren Daten.');
  const topo=require('topojson-client'),world=require('world-atlas/countries-10m.json');
  const countries=topo.feature(world,world.objects.countries).features;
  const riverFile=process.env.RIVERS||path.join(__dirname,'data','rivers.geojson');
  const rivers=(T.riverNames||[]).length?JSON.parse(fs.readFileSync(riverFile,'utf8')).features:[];
  // Punkte weglassen, die man nicht sieht: höchstens ein Viertel Pixel Abweichung (Karte 960 breit) im engsten Tagesausschnitt, der die Stelle zeigt.
  // Jeder Punkt wird in jedem Bild der Kamerafahrt neu gezeichnet; für Paris waren es über 30.000, davon viele auf dem Rand des Zuschnitts.
  const views=T.days.map(d=>{const [cx,cy]=P(d.view[1],d.view[0]),w=d.view[2]*PR.kx*1.3,h=w*700/960;return {x0:cx-w/2,y0:cy-h/2,x1:cx+w/2,y1:cy+h/2,tol:.25*w/960}}),coarse=Math.max(...views.map(v=>v.tol));
  const tolAt=p=>views.reduce((t,v)=>v.tol<t&&p[0]>=v.x0&&p[0]<=v.x1&&p[1]>=v.y0&&p[1]<=v.y1?v.tol:t,coarse);
  const thin=(q,[x0,y0],[x1,y1])=>{
    const on=(a,b)=>[0,1].some(k=>a[k]===b[k]&&(a[k]===[x0,y0][k]||a[k]===[x1,y1][k])),r=[];
    for(const p of q){const n=r.length;if(n>1&&on(r[n-2],r[n-1])&&on(r[n-1],p)&&on(r[n-2],p))r[n-1]=p;else r.push(p)}
    if(r.length<5)return r;
    // Douglas-Peucker auf dem geschlossenen Ring, geteilt am Punkt mit dem größten Abstand zum Anfang
    const far=r.reduce((b,p,i)=>{const d=Math.hypot(p[0]-r[0][0],p[1]-r[0][1]);return d>b[0]?[d,i]:b},[0,0])[1];
    const c=[...r,r[0]],tol=c.map(tolAt),keep=new Uint8Array(c.length),todo=[[0,far],[far,c.length-1]];keep[0]=keep[far]=1;
    while(todo.length){const [a,b]=todo.pop(),[ax,ay]=c[a],dx=c[b][0]-ax,dy=c[b][1]-ay,L=dx*dx+dy*dy;let m=-1,bv=1;
      for(let i=a+1;i<b;i++){const t=L?cl(((c[i][0]-ax)*dx+(c[i][1]-ay)*dy)/L,0,1):0,v=Math.hypot(c[i][0]-ax-t*dx,c[i][1]-ay-t*dy)/tol[i];if(v>bv){bv=v;m=i}}
      if(m>0){keep[m]=1;todo.push([a,m],[m,b])}}
    return r.filter((p,i)=>keep[i])};
  const ringPath=(ring,box,proj,minD)=>{
    const xs=ring.map(c=>c[0]),ys=ring.map(c=>c[1]);
    if(Math.max(...xs)<box[0]||Math.min(...xs)>box[2]||Math.max(...ys)<box[1]||Math.min(...ys)>box[3])return '';
    const out=[];let lx,ly;
    for(const c of ring){const [x,y]=proj(cl(c[0],box[0],box[2]),cl(c[1],box[1],box[3]));
      if(lx===undefined||Math.hypot(x-lx,y-ly)>=minD){out.push([x,y]);lx=x;ly=y}}
    return out.length>2&&Math.max(...out.map(c=>c[0]))-Math.min(...out.map(c=>c[0]))+Math.max(...out.map(c=>c[1]))-Math.min(...out.map(c=>c[1]))>2.5?steps(proj===P?thin(out,P(box[0],box[3]),P(box[2],box[1])):out,true):''};
  const landPaths=(box,proj,minD)=>{const res=[];
    for(const f of countries){const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let d='';
      for(const p of polys)for(const ring of p)d+=ringPath(ring,box,proj,minD);
      if(d)res.push(d)}
    return res};
  // Nur was die Kamera zeigen kann: alle Tagesausschnitte zusammen, an jeder Seite ein Viertel der Breite als Rand
  const VB=T.days.map(d=>{const w=d.view[2],h=w*PR.kx*700/960/PR.ky;return [d.view[1]-w/2,d.view[0]-h/2,d.view[1]+w/2,d.view[0]+h/2]}),hull=[0,1,2,3].map(i=>Math[i<2?'min':'max'](...VB.map(v=>v[i]))),mx=(hull[2]-hull[0])/4,my=(hull[3]-hull[1])/4;
  const LB=[Math.max(EB[0],hull[0]-mx),Math.max(EB[1],hull[1]-my),Math.min(EB[2],hull[2]+mx),Math.min(EB[3],hull[3]+my)];
  T.geo=landPaths(LB,P,0.9);T.borders=[];
  const inEB=c=>c[0]>=EB[0]&&c[0]<=EB[2]&&c[1]>=EB[1]&&c[1]<=EB[3];
  T.rivers=(T.riverNames||[]).map(spec=>{
    const lines=[];for(const f of rivers){if(!f.geometry||!spec.names.includes(f.properties.name))continue;
      const ls=f.geometry.type==='LineString'?[f.geometry.coordinates]:f.geometry.coordinates;
      for(const l of ls){const k=l.filter(inEB);if(k.length>1)lines.push(k)}}
    if(!lines.length)return null;
    const toD=l=>'M'+l.map(c=>P(c[0],c[1]).map(r1).join(' ')).join('L');
    if(!spec.main)return {d:lines.map(toD).join('')};
    // Hauptfluss zu einer durchgehenden Linie verketten (für Bootsfahrten)
    lines.sort((a,b)=>Math.max(b[0][1],b[b.length-1][1])-Math.max(a[0][1],a[a.length-1][1]));
    let chain=lines.shift();
    const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
    while(lines.length){const head=chain[0],tail=chain[chain.length-1];let bi=-1,bd=0.6,mode='';
      lines.forEach((l,i)=>{const a=l[0],z=l[l.length-1];
        for(const [d,m] of [[dist(tail,a),'tail'],[dist(tail,z),'tailRev'],[dist(head,z),'head'],[dist(head,a),'headRev']])if(d<bd){bd=d;bi=i;mode=m}});
      if(bi<0)break;const l=lines.splice(bi,1)[0];
      chain=mode==='tail'?chain.concat(l):mode==='tailRev'?chain.concat(l.reverse()):mode==='head'?l.concat(chain):l.reverse().concat(chain)}
    if(lines.length)console.warn('Hinweis: '+lines.length+' Flussstück(e) von '+spec.names.join('/')+' ließen sich nicht anschließen und fehlen in der Hauptlinie.');
    return {d:toD(chain),main:true};
  }).filter(Boolean);
  // Ausschnitte (z. B. weit entfernter Startort)
  T.insets=insetSpecs.map(s=>insetFrame(s,landPaths(s.box,s.proj,0.4)));
}
// riverLines: von Hand eingezeichnete Flussstücke als Listen aus [Breite, Länge], für Ausschnitte, in denen Natural Earth zu grob ist (die Seine in Paris)
if(T.riverLines&&!OSM)T.rivers.push(...T.riverLines.map(l=>({d:'M'+l.map(c=>P(c[1],c[0]).map(v=>Math.round(v*100)/100).join(' ')).join('L')})));
const MAPSOURCE=OSM?'Karte: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap-Mitwirkende</a>, Stand '+esc0(OSM.asOf)+'. Straßen zeigen die schnellste Strecke laut OSRM, die tatsächliche Fahrt kann abweichen.':'Karte: Natural Earth.'+(T.mapNote?' '+esc0(T.mapNote):'')+(T.riverLinesNote?' '+esc0(T.riverLinesNote):'');

const esc=M.esc;
// Programmpunkte einordnen und Kennzahlen berechnen
T.days.forEach(d=>{d.li=d.li.map(x=>d.fin?{t:x,k:'none'}:M.item(x,d.kind));
 // Diese Texte setzt engine.js im Browser ein, deshalb hier schon Zahl und Einheit verbinden
 for(const k of ['t','mv','meal','stay'])if(typeof d[k]==='string')d[k]=M.glue(d[k]);d.li.forEach(x=>{x.t=M.glue(x.t)})});
const K=M.metrics(T),FLT=M.flights(T);
const H=T.hotels||{};
// Günstigster und schnellster Flug können derselbe sein; dann steht er auf der Seite nur einmal
const FLSAME=!!FLT&&FLT.cheap.price===FLT.fast.price&&FLT.cheap.text.join()===FLT.fast.text.join();
// Fußzeile: Google-Bewertungen nur nennen, wenn es welche gibt; sonst die Quelle der Sterne (starsSrc)
const RATED=Object.values(H).some(h=>h.r)?'Hotelbewertungen: Google'+(Object.values(H).some(h=>!h.r&&h.b)?' oder, wo angegeben, Booking.com':'')+', Stand '+esc0(T.ratingsAsOf||T.stand)+'.':(T.starsSrc?'Hotelkategorie: '+esc0(T.starsSrc)+', Stand '+esc0(T.ratingsAsOf||T.stand)+'; ':'')+(Object.values(H).some(h=>h.b)?'Hotelbewertungen: Booking.com, Stand '+esc0(T.ratingsAsOf||T.stand)+'; bei Google noch nicht erfasst.':'Bewertungen bei Google sind noch nicht erfasst.');
for(const s of T.stays){const h=H[s[3]];s[4]=h?M.hotelUrl(s[3],h):'';s[5]=h&&h.r?M.glue(String(h.r.toFixed(1)).replace('.',',')+' von 5 bei Google'):h&&h.b?M.glue(String(h.b.toFixed(1)).replace('.',',')+' von 10 bei Booking.com'):''}
const stat=(big,small,cls)=>'<li'+(cls?' class="'+cls+'"':'')+'><b>'+big+'</b><span>'+small+'</span></li>';
// Eckdaten: nur was zur Reise passt. Nächte im Zug sind keine Unterkunft; Tagesarten ohne Tag entfallen
const INNS=T.stays.filter(x=>!/zug/i.test(x[3])),INN=new Set(INNS.map(x=>x[3])).size,plur=(n,a,b)=>n+' '+(n===1?a:b);
const FACTS=[stat(esc(T.facts[0]),esc(T.facts.slice(1,3).join(', '))),
 INN===1?stat('1 Unterkunft','kein Hotelwechsel'):stat(INN+' Unterkünfte',plur(INNS.length-1,'Hotelwechsel','Hotelwechsel')),
 stat(M.fmtH(K.hours)+' unterwegs',(K.rail>0&&K.rail>=K.hours?'alles in der Bahn':K.rail>0?'davon '+M.fmtH(K.rail)+' in der Bahn':'am Boden, ohne Flüge')+', längste Etappe '+M.fmtH(K.longest)+' an Tag '+K.longestDay),
 stat(plur(K.free,'freier Tag','freie Tage'),[K.program?plur(K.program,'Tag','Tage')+' mit Programm':'',K.travel?plur(K.travel,'Reisetag','Reisetage'):''].filter(Boolean).join(', ')),T.tz?stat(esc(T.tz[0]),'Zeitverschiebung, '+esc(T.tz[1])):''].join('');
const TRAVEL=[ T.flight?stat('Flugzeit ab Deutschland',esc(T.flight.out)+' '+esc(T.flight.back),'wide'):'',
 // arrival: Anreise ohne Flug, etwa im Nachtzug (h = Überschrift, text = Verbindung); sie steckt dann in der eigenen Rechnung
 FLT?stat('Flugpreis für '+esc(M.partyLabel)+' ab '+esc(M.F.from)+', '+esc(FLT.dates)+' (Stand '+esc(FLT.asOf)+')'+(FLT.est?', geschätzt: aus der Suche für '+M.F.searched.adults+' Erwachsene + '+M.F.searched.children+' Kind je Sitz hochgerechnet':''),(FLSAME?['cheap']:['cheap','fast']).map(k=>'<span class="fl"><strong>'+(FLSAME?'Günstigster und zugleich schnellster Flug ':k==='cheap'?'Günstigster Flug ':'Schnellster Flug ')+M.eur(FLT[k].price)+'</strong>, <b class="tot">mit Reise '+M.eur(FLT[k].total)+'</b><span class="legs">'+FLT[k].text.map(esc).join('<br>')+'</span></span>').join('')+(FLT.note?'<span class="fl"><span class="legs">'+esc(FLT.note)+'</span></span>':''),'wide'):''].join('');
const lastN=T.days.length-1;
const DAYROWS=T.days.filter(d=>!d.fin).map((d,i)=>{const n=i+1,s=T.stays.find(x=>x[1]<=n&&x[2]>=n);let stay='';
  if(s&&s[1]===n){const k=s[2]-s[1]+1;stay='<td class="inn"'+(k>1?' rowspan="'+k+'"':'')+'>'+(s[4]?'<a href="'+esc(s[4])+'" target="_blank" rel="noopener">'+esc(s[3])+'</a>':esc(s[3]))+'<span class="sub">'+k+(k===1?'\u00a0Nacht':'\u00a0Nächte')+(s[5]?', '+esc(s[5]):'')+'</span></td>'}
  else if(!s)stay='<td class="inn">'+esc(n===lastN?T.lastNight:'unterwegs')+'</td>';
  return '<tr><td><span class="k k-'+d.kind+'"></span>'+n+'<span class="sr">, '+M.KIND[d.kind]+'</span></td><td><b class="ort">'+esc(d.w)+'</b><span class="sub">'+esc(d.t)+'</span></td>'+stay+'<td>'+esc(d.mv)+'</td></tr>'}).join('');
let CALC_FIELDS='',total0=0;
if(T.prices){const PRC=T.prices,defaults=PRC.head.slice(1).map(()=>0);
{const B=M.bands(T),low=B.reduce((a,b)=>b.lo<a.lo?b:a),hi=Math.max(...B.map(b=>b.hi));defaults[0]=M.F.party.adults;M.F.party.ages.forEach(a=>{defaults[a>hi?0:(B.find(b=>a>=b.lo&&a<=b.hi)||low).col]++})}
const season0=FLT&&PRC.rows[FLT.seasonIndex]?FLT.seasonIndex:0;
CALC_FIELDS='<label>Reisezeit<select id="calcSeason">'+PRC.rows.map((r,i)=>'<option value="'+i+'"'+(i===season0?' selected':'')+'>'+esc(r[0])+'</option>').join('')+'</select></label>'+
 PRC.head.slice(1).map((h,i)=>'<label>'+esc(h)+'<input type="number" id="calcN'+i+'" min="0" max="9" step="1" inputmode="numeric" value="'+defaults[i]+'"></label>').join('');
total0=defaults.reduce((a,n,i)=>a+n*M.num(PRC.rows[season0][i+1]),0);
T.calc={start:{n:defaults,adults:M.F.party.adults,ages:M.F.party.ages},P:Object.assign(M.priceData(T,''),{season:season0},(M.NK.trips[T.slug]?{extras:{visa:M.NK.trips[T.slug].visa.eur}}:{})),prices:PRC.rows.map(r=>r.slice(1).map(M.num)),seasons:PRC.rows.map(r=>r[0]),bands:M.bands(T),
 flight:FLT?{season:FLT.seasonIndex,dates:FLT.dates,from:M.F.from,cheap:FLT.cheap.price,fast:FLT.fast.price,adults:M.F.searched.adults,children:M.F.searched.children}:null}}
// Selbst gebuchte Reise: statt Preisrechner die eigene Rechnung mit allen Posten; was geschätzt ist, steht dabei
const OWN=M.own(T),link=(u,t)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t)+'</a>';
const NUMWORD=['null','einer','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn'];
function ownBox(){const o=T.own,num=n=>n.toLocaleString('de-DE'),src=k=>link(o.sources[k][1],o.sources[k][0]);
  const rows=OWN.groups.map(g=>'<tr class="grp"><th scope="colgroup" colspan="2">'+esc(g.label)+'<span class="badge">'+(g.est?'geschätzt':g.list?'Preisliste, Stand '+esc(o.asOf):'Angebot vom '+esc(o.asOf))+'</span></th></tr>'+
    g.items.map(x=>{const k=x[4]||g.src;return '<tr><td><div class="it"><span>'+esc(x[0])+'</span><span class="sub">'+esc(x[1])+(k?'. Quelle: '+src(k):'')+'</span></div></td><td>'+num(x[2])+'</td></tr>'}).join('')).join('');
  const fixed=OWN.sub-OWN.est-OWN.list;
  // Zum Vergleich: die Veranstalterreise, von der der Entwurf abgeleitet ist, und deren Route selbst gebucht (diy.js)
  let cmp='';
  if(T.basis){const B=require('./trips/'+T.basis+'.js'),bf=M.flights(B),D=require('./diy.js'),d=D.trips[T.basis];
    // Hat der Entwurf einen eigenen Termin, gilt beim Veranstalter die Preiszeile für diesen Termin; die Recherche in diy.js bleibt die zum Termin der Reise aus basis und nennt ihn
    if(bf){const other=!!FLT&&FLT.dates!==bf.dates,at=other?M.tripAt(B,FLT.dates):null;
      cmp='Zum Vergleich: '+esc((B.variant?B.variant+': ':'')+B.h1)+' kostet beim Veranstalter für dieselbe Gruppe '+(!other?'zum selben Termin '+M.eur(bf.trip):at!==null?'zu eurem Termin laut Preistabelle '+M.eur(at):'zum Termin '+esc(bf.dates)+' '+M.eur(bf.trip));
      if(d){const sub=d.groups.reduce((a,g)=>a+g.items.reduce((b,x)=>b+x[2],0),0);cmp+=', dieselbe Route mit '+(NUMWORD[B.stays.length]||B.stays.length)+' Unterkünften selbst gebucht '+(other?'zum Termin '+esc(bf.dates)+' ':'')+'rund '+M.eur(Math.round((sub+Math.round(sub*D.buffer))/10)*10)+' (eigene Recherche, Stand '+esc(D.asOf)+')'}
      else console.warn('Hinweis: Für '+T.basis+' steht nichts in diy.js; im Vergleichssatz fehlt der Preis für dieselbe Route selbst gebucht.');
      cmp='<p class="small">'+cmp+'.</p>'}
    else console.warn('Hinweis: Für '+T.basis+' stehen keine Flüge in flights.js; der Vergleichssatz unter der Rechnung entfällt.')}
  // own.travel: die Anreise steckt in der Rechnung (Nachtzug statt Flug); dann ist die Summe schon der Endpreis
  return '<p class="ownsum"><b>rund '+M.eur(OWN.total)+'</b><span class="small">für '+esc(OWN.party)+(o.dates?', '+esc(o.dates):'')+', selbst gebucht, '+(o.travel?'mit '+esc(o.travel)+', ohne optionale Ausflüge':'ohne Flüge und optionale Ausflüge')+'. Stand '+esc(o.asOf)+'</span></p>\n'+
    '    <p class="small">Davon '+M.eur(fixed)+' aus Angeboten für genau eure Nächte, '+(OWN.list?M.eur(OWN.list)+' aus Preislisten der Anbieter, ':'')+M.eur(OWN.est)+' geschätzt'+(OWN.buf?' und '+M.eur(OWN.buf)+' Aufschlag ('+Math.round(o.buffer*100)+'\u00a0%)':'')+'. Gebucht ist nichts.</p>\n'+
    '    <div class="tablewrap"><table class="own"><thead><tr><th scope="col">Posten</th><th scope="col">Euro</th></tr></thead><tbody>'+rows+
    (OWN.buf?'<tr class="tot"><td>Zwischensumme</td><td>'+num(OWN.sub)+'</td></tr><tr><td><div class="it"><span>Aufschlag '+Math.round(o.buffer*100)+'\u00a0%</span><span class="sub">'+esc(o.bufferNote||'Buchungsgebühren, Wechselkurse, Unvorhergesehenes')+'</span></div></td><td>'+num(OWN.buf)+'</td></tr>':'')+
    '<tr class="tot"><td>Gesamt'+(OWN.buf?', auf 10\u00a0€ gerundet':'')+'</td><td>'+num(OWN.total)+'</td></tr></tbody></table></div>\n'+
    (o.notes||[]).map(n=>'    <p class="small">'+esc(n)+'</p>\n').join('')+(o.travel?yearNote():'')+'    '+cmp}
// Endpreis mit allem, was sich sicher beziffern lässt: Reise, günstigste Flüge, Einreise und Visa. Dieselben Zahlen wie im Vergleich.
// Bei Reisen mit Preisrechner rechnet engine.js die Felder mit id für eine andere Reisegruppe neu.
// Reisejahr (jahr.js): gehört die Reise dazu, nennt die Seite die anderen Reisen des Jahres und die Summe aller Endpreise mit Einreise und Visa
function yearNote(){const Y=M.year();if(!Y||!Y.items.some(x=>x.slug===T.slug))return '';
  const o=Y.items.filter(x=>x.slug!==T.slug);if(!o.length)return '';
  return '    <p class="small"><b>'+esc(Y.label)+':</b> Dazu '+(o.length>1?'kommen':'kommt')+' '+M.Party.list(o.map(x=>esc(x.name)+' mit rund '+M.eur(x.total)+' ('+esc(x.dates)+(x.note?', '+esc(x.note):'')+')'))+'. Zusammen mit dieser Reise sind das <b>rund '+M.eur(Y.total)+'</b> für '+esc(M.partyLabel)+', jeweils mit den günstigsten Flügen, Einreise und Visa'+(o.some(x=>x.travel)?' oder dem Nachtzug':'')+'.'+(Y.open?' '+esc(Y.open)+'.':'')+'</p>\n'}
function endBox(){const E=M.endpreis(T);if(!E)return '';
  const num=n=>n.toLocaleString('de-DE'),f=E.f,fx=f.extra,nk=E.nk,src=k=>link(M.NK.sources[k][1],M.NK.sources[k][0]);
  const row=(a,b,v,id,cls)=>'<tr'+(cls?' class="'+cls+'"':'')+'><td><div class="it"><span>'+a+'</span>'+(b?'<span class="sub">'+b+'</span>':'')+'</div></td><td'+(id?' id="'+id+'"':'')+'>'+num(v)+'</td></tr>';
  return '    <p class="ownsum"><b id="endTotal">'+(E.est?'rund ':'')+M.eur(E.total)+'</b><span class="small"><span id="endWho">für '+esc(M.partyLabel)+'</span>, '+esc(f.dates)+', mit '+(FLSAME?'':'den günstigsten ')+'Flügen ab '+esc(M.F.from)+(nk?', Einreise und Visa':'')+'. Stand '+esc(f.asOf||M.F.asOf)+'</span></p>\n'+
   '    <div class="tablewrap"><table class="own"><thead><tr><th scope="col">Posten</th><th scope="col">Euro</th></tr></thead><tbody>'+
   (OWN?row('Reise, selbst gebucht','eigene Rechnung im Abschnitt darunter, teils geschätzt',E.trip):row('Reise beim Veranstalter','Reisezeit '+esc(f.season)+', ohne optionale Ausflüge',E.trip,'endTrip'))+
   row(FLSAME?'Flüge':'Flüge, günstigste',(FLSAME?'günstigster und zugleich schnellster Flug, ':'')+esc(f.cheap.out.route+' und '+f.cheap.back.route)+(fx?', dazu '+esc(fx.label):'')+', mit Aufgabegepäck',E.cheap,'endFl')+
   row('Reise und Flüge','',E.sum,'endSum','tot')+
   (nk?row('Einreise und Visa','<span id="endXn">'+(E.extras?E.n+' × '+M.eur(nk.visa.eur)+', ':'')+'</span>'+(E.extras?'amtliche Gebühren':'keine Gebühren')+'. '+(nk.visa.src.length>1?'Quellen':'Quelle')+': '+nk.visa.src.map(src).join(', '),E.extras,'endX')+
    row('Endpreis','Reise, Flüge, Einreise und Visa',E.total,'endAll','tot'):'')+'</tbody></table></div>\n'+
   (FLSAME?'':'    <p class="small">Mit den schnellsten Flügen statt der günstigsten: <span id="endFast">'+(E.est?'rund ':'')+M.eur(E.fastTotal)+'</span>. Beide Flüge stehen im Abschnitt „Flüge“.</p>\n')+
   (nk?'    <p class="small">'+esc(nk.visa.text+(!OWN&&nk.visa.agency?' '+nk.visa.agency:''))+(E.extras?' '+esc(nk.visa.fx||M.NK.fx)+'; der Betrag in Euro schwankt mit dem Kurs.':'')+'</p>\n':'    <p class="small">Gebühren für Einreise und Visa sind für diese Reise nicht recherchiert.</p>\n')+
   yearNote()+
   '    <p class="small">Nicht enthalten, weil sich dafür kein sicherer Betrag nennen lässt: '+(T.endNotIncluded?esc(T.endNotIncluded)+', ':'')+(/Essen|Mahlzeit/.test(T.endNotIncluded||'')?'':'Mahlzeiten außerhalb des Programms, ')+'Trinkgelder, optionale Ausflüge, Impfungen und persönliche Ausgaben. Eine Reiserücktrittsversicherung ist freiwillig und nicht eingerechnet.</p>'}
const PRICE_TPL='<div class="calc" id="calc" role="group" aria-label="Preisrechner">\n      <div class="fields">{{CALC_FIELDS}}</div>\n      <p class="sum"><output id="calcTotal" for="calcSeason">{{CALC_TOTAL}}</output><span class="small" id="calcNote">{{CALC_NOTE}}</span></p>\n      <p class="small" id="calcFlight" hidden></p>\n    </div>\n    <details id="priceTable">\n      <summary>Alle Preise pro Person in Euro</summary>\n      <div class="tablewrap">\n        <table>\n          <thead><tr>{{P_HEAD}}</tr></thead>\n          <tbody>{{P_ROWS}}</tbody>\n        </table>\n      </div>\n    </details>\n    <p class="small">{{P_NOTE}}</p>';
const li=a=>a.map(x=>'<li>'+esc(x)+'</li>').join('');
const liStatic=d=>d.li.map(M.liHtml).join('');
const d0=T.days[0],N=T.days.length-1,st=T.stays.find(x=>x[1]<=1&&x[2]>=1),n0=st?st[2]-st[1]+1:0;
const rate0=st&&st[5]?' <span class="g">'+esc(st[5])+'</span>':'';
const stay0=st?(st[4]?'<a href="'+esc(st[4])+'" target="_blank" rel="noopener">'+esc(st[3])+'</a>':esc(st[3]))+', '+(n0>1?'Nacht&nbsp;1&nbsp;von&nbsp;'+n0:'1&nbsp;Nacht')+rate0:'unterwegs';
const p0=T.places[(d0.on&&d0.on[d0.on.length-1])||d0.at],c0=p0.real||p0.c;
const data=Object.assign({},T);for(const k of ['included','notIncluded','prices','own','arrival','changes','boxes','basis','compare','endNotIncluded','search','riverNames','riverLines','riverLinesNote','insetSpecs','facts','sub','h1','title','mapLabel','flight','tz','highlights','hotels','ratingsAsOf','starsSrc'])delete data[k];
data.drawings=Object.fromEntries([...new Set(T.days.flatMap(d=>Object.values(d.sights||{})))].map(k=>[k,SIGHTS[k]]));
const map0={FONTS:require('./fonts.js').html,THEME:M.themeHtml,THEME_JS:M.themeJs,TITLE:esc(T.title),SEARCH:esc(T.search),N:N,H1:esc(T.h1),SUB:esc(T.sub),MAPLABEL:esc(T.mapLabel),
 D_LAND:esc(d0.land),D_WHERE:esc(d0.w),D_TITLE:esc(d0.t),D_LIST:liStatic(d0),D_TAGS:(d0.tags||[]).map(x=>'<li'+(x==='lange Fahrt'?' class="warn"':'')+'>'+esc(x)+'</li>').join(''),LEGEND:M.legend,RATED,CALC_FIELDS,CALC_TOTAL:M.eur(total0),CALC_NOTE:'ohne Flüge und optionale Ausflüge',D_STAY:stay0,GM_URL:'https://www.google.com/maps/search/?api=1&amp;query='+c0.map(v=>v.toFixed(4)).join(','),SOURCE:esc(new URL(T.url).hostname.replace(/^www\./,'')),D_MOVE:esc(d0.mv),D_MEAL:esc(d0.meal),
 P_HEAD:T.prices?T.prices.head.map(h=>'<th>'+esc(h)+'</th>').join(''):'',P_ROWS:T.prices?T.prices.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join(''):'',
 P_NOTE:T.prices?esc(T.prices.note):'',STAND:esc(T.stand),URL:esc(T.url),MAPSOURCE,
 DATA:JSON.stringify(data).replace(/</g,'\\u003c'),ENGINE:fs.readFileSync(path.join(__dirname,'party.js'),'utf8')+fs.readFileSync(path.join(__dirname,'engine.js'),'utf8')};
const fill=(s,map)=>s.replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in map))throw new Error('missing '+k);return map[k]});
const SRC=esc(new URL(T.url).hostname.replace(/^www\./,''));
// Steckt die Anreise in der eigenen Rechnung (own.travel), ist sie schon der Endpreis; sonst kommt der Endpreis aus endpreis() (Reise, günstigste Flüge, Einreise und Visa)
const OWNTOP=!!OWN&&!!T.own.travel,END=OWNTOP?null:M.endpreis(T);
// Kurzfassung unter der Karte: der Endpreis in wenigen Posten mit Balken, was drin ist, was dazukommt, Eckdaten.
// Die Posten müssen genau den Endpreis ergeben. Auf Seiten mit Preisrechner rechnet engine.js die Felder mit id für eine andere Gruppe neu.
function kurz(){const rows=[];
  // Unter jedem Posten steht in einer Zeile, was er enthält: kurz der Gruppe, sonst die Namen ihrer Posten
  if(OWN){for(const g of OWN.groups)rows.push({l:g.label,v:g.sum,est:g.est,sub:g.kurz||g.items.map(x=>x[0]).join('; ')});
    if(OWN.total!==OWN.sub)rows.push({l:'Aufschlag für Unvorhergesehenes',v:OWN.total-OWN.sub,est:true,sub:Math.round(T.own.buffer*100)+'\u00a0% auf alles, gerundet'})}
  else rows.push({l:'Reise beim Veranstalter',v:END?END.trip:total0,id:'kTrip',list:T.included});
  if(END){rows.push({l:'Flüge ab '+M.F.from+', hin und zurück',v:END.cheap,id:'kFl',sub:END.f.cheap.out.route+' und '+END.f.cheap.back.route+(END.f.extra?', dazu '+END.f.extra.label:'')+', mit Aufgabegepäck'});if(END.extras)rows.push({l:'Einreise und Visa',v:END.extras,id:'kX',sub:END.nk.visa.what||'amtliche Gebühren'})}
  // Flüge zuerst, wie in der Übersicht des Vergleichs
  const fl=rows.findIndex(r=>r.id==='kFl');if(OWN&&fl>0)rows.unshift(...rows.splice(fl,1));
  const total=rows.reduce((a,r)=>a+r.v,0),want=OWNTOP?OWN.total:END?END.total:OWN?OWN.total:total0;
  if(total!==want)throw new Error('Kurzfassung: Die Posten ergeben '+total+' €, der Endpreis ist '+want+' €');
  const BUD=(require('./jahr.js').budget||{})[T.slug],SOFT=(require('./jahr.js').soft||[]).includes(T.slug);
  const max=Math.max(...rows.map(r=>r.v)),est=!!OWN||(END&&END.est),dates=END?END.f.dates:OWN&&T.own.dates?T.own.dates:'',asOf=OWN?T.own.asOf:END?M.F.asOf:T.stand;
  const who=OWN?OWN.party:M.partyLabel,hasEst=rows.some(r=>r.est),target=OWN?'rechnung':END?'endpreis':'rechner';
  return '<section class="kurz" aria-label="Preis und Leistungen">\n  <div class="kpreis">\n    <h2>Was ihr zahlt und was drin ist</h2>\n'+
   '    <p class="kwho"><span id="kWho">für '+esc(who)+'</span>'+(dates?', '+esc(dates):'')+(END||OWNTOP?'':', ohne Flüge')+'</p>\n'+
   '    <ul class="kpost">'+rows.map(r=>'<li'+(r.id?' id="'+r.id+'"':'')+' style="--w:'+(r.v/max).toFixed(3)+'"><span>'+esc(r.l)+(r.est?' <span class="badge">geschätzt</span>':'')+'</span><b>'+M.eur(r.v)+'</b><i></i>'+(r.sub?'<span class="sub">'+esc(r.sub)+'</span>':r.list?'<ul class="sub">'+li(r.list)+'</ul>':'')+'</li>').join('')+'</ul>\n'+
   '    <p class="ksum"><span>Zusammen</span><b id="kTotal">'+(est?'rund ':'')+M.eur(total)+'</b></p>\n'+
   (BUD?'    <p class="krahmen"><span>Euer Rahmen</span><b>'+M.eur(BUD)+'</b><span class="sub">'+(SOFT?'Zur Orientierung, keine Grenze.':total<=BUD?'Es bleiben rund '+M.eur(BUD-total)+'.':'Rund '+M.eur(total-BUD)+' darüber.')+'</span></p>\n':'')+
   '    <p class="small">Stand '+esc(asOf)+', gebucht ist nichts.'+(hasEst?' Geschätztes ist markiert.':'')+' <a href="#'+target+'">'+(OWN?'Alle Posten und Quellen':END?'Der Endpreis im Einzelnen':'Preisrechner')+'</a></p>\n  </div>\n'+
   '  <div class="kdrin">\n    <h2>Kommt noch dazu</h2>\n    <ul class="dazu">'+li(T.kommtDazu)+'</ul>\n    <ul class="kfacts" aria-label="Eckdaten">'+FACTS+'</ul>\n  </div>\n</section>'}
// Alles Weitere steht eingeklappt unter der Karte: ein Abschnitt je Frage, die Überschrift ist der Schalter
const fold=(id,h,body)=>body?'\n  <details class="fold"'+(id?' id="'+id+'"':'')+'>\n    <summary>'+h+'</summary>\n    <div class="fbody">\n    '+body+'\n    </div>\n  </details>':'';
const list=b=>'<'+(b.ol?'ol':'ul')+'>'+li(b.items)+'</'+(b.ol?'ol':'ul')+'>'+(b.src?'\n    <p class="small">Quellen: '+b.src.map(x=>link(x[1],x[0])).join('; ')+'</p>':'');
const MEHR='<section class="mehr" aria-label="Zum Nachlesen">\n  <h2>Zum Nachlesen</h2>'+
 fold('tage','Alle Tage und Unterkünfte','<div class="overview"><div class="tablewrap"><table>\n      <thead><tr><th scope="col">Tag</th><th scope="col">Ort und Programm</th><th scope="col">Unterkunft</th><th scope="col">Unterwegs</th></tr></thead>\n      <tbody>'+DAYROWS+'</tbody>\n    </table></div></div>')+
 (T.arrival?fold('anreise',esc(T.arrival.h),'<p>'+esc(T.arrival.text)+'</p>'):fold('anreise','Flüge',TRAVEL?'<ul class="stats">'+TRAVEL+'</ul>':''))+
 // Mit eigener Anreise ist die Rechnung der Endpreis; sonst steht der Endpreis vor der Rechnung
 (OWNTOP?fold('rechnung','Die Rechnung mit allen Posten und Quellen',ownBox()):
  fold('endpreis','Der Endpreis im Einzelnen',endBox())+(OWN?fold('rechnung','Die Reise ohne Flüge: alle Posten und Quellen',ownBox()):fold('rechner','Preis für eine andere Gruppe oder Reisezeit',fill(PRICE_TPL,map0))))+
 (T.changes?fold('','Was anders ist als beim Veranstalter','<ul>'+li(T.changes)+'</ul>'):'')+
 // boxes: weitere Abschnitte eines eigenen Entwurfs (Buchungsweg, Pässe, Varianten)
 (T.boxes||[]).map(b=>fold('',esc(b.h),list(b))).join('')+
 fold('leistungen','Leistungen im Wortlaut','<ul>'+li(T.included)+'</ul>\n    <p class="small">Nicht enthalten: '+esc(T.notIncluded)+'</p>')+'\n</section>';
const map=Object.assign({},map0,{KURZ:kurz(),MEHR,
 DATASRC:OWN&&!T.basis?'Eigener Entwurf ohne Veranstalter; Preise und Quellen stehen in der Rechnung. Stand '+esc(T.stand)+'.':OWN?'Eigener Entwurf nach der Reise '+link(T.url,(T.basis?require('./trips/'+T.basis+'.js').h1:SRC))+' von <span class="nw">'+SRC+'</span>, kein Angebot eines Veranstalters. Stand '+esc(T.stand)+'.':'Reisedaten: <a href="'+esc(T.url)+'" target="_blank" rel="noopener">'+SRC+'</a>, Stand '+esc(T.stand)+'.'});
const html=fill(fs.readFileSync(path.join(__dirname,'template.html'),'utf8'),map);
const dir=path.join(__dirname,'out',T.slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
console.log(T.slug,(html.length/1024).toFixed(0)+' KB','geo',T.geo.length,'rivers',T.rivers.length,'main',T.rivers.some(r=>r.main));

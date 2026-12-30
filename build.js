// node build.js <trip>   ->  out/<slug>/index.html
const fs=require('fs'),path=require('path'),topo=require('topojson-client');
const M=require('./metrics.js');
const name=process.argv[2];
if(!name||!fs.existsSync(path.join(__dirname,'trips',name+'.js'))){console.error('Aufruf: node build.js <reise>   (Datei trips/<reise>.js)\nVorhanden: '+fs.readdirSync(path.join(__dirname,'trips')).map(f=>f.replace(/\.js$/,'')).join(', '));process.exit(1)}
const T=require('./trips/'+name+'.js');
// Reisedaten prüfen, bevor etwas gebaut wird
(function validate(){const err=[],need=['slug','url','stand','title','h1','sub','facts','mapLabel','search','proj','places','days','stays','lastNight','finTonight','finOf','included','notIncluded','prices'];
 for(const k of need)if(T[k]===undefined)err.push('Feld fehlt: '+k);
 if(!err.length){const P=T.places,D=T.days,N=D.length-1,has=k=>typeof k!=='string'||k in P;
  if(!D[N]||!D[N].fin)err.push('Der letzte Eintrag in days muss die Gesamtansicht sein (fin:1)');
  if(!T.stays.length)err.push('stays ist leer');
  D.forEach((d,i)=>{const w='Tag '+(i+1)+': ';
   for(const k of ['t','w','land','li','mv','meal','view','mode'])if(d[k]===undefined)err.push(w+'Feld fehlt: '+k);
   if(!d.fin){if(!(d.kind in M.KIND))err.push(w+'kind muss travel, program oder free sein');if(typeof d.h!=='number')err.push(w+'h (Transferstunden als Zahl) fehlt')}
   if(!d.fin&&!(d.at in P))err.push(w+'unbekannter Ort in at: '+d.at);
   for(const k of d.on||[])if(!(k in P))err.push(w+'unbekannter Ort in on: '+k);
   for(const k of [...(d.route||[]),...(d.fly||[])])if(!has(k))err.push(w+'unbekannter Ort in der Route: '+k);
   if(d.route&&d.route.length<2)err.push(w+'route braucht mindestens zwei Punkte');
   if(d.fly&&d.route&&d.route[0]!==d.fly[1])err.push(w+'route muss am Flugziel beginnen');
   if(d.riverTrip){if(!(T.riverNames||[]).some(r=>r.main))err.push(w+'riverTrip braucht einen Hauptfluss (riverNames mit main:true)');for(const k of d.riverTrip)if(!P[k]||!P[k].river)err.push(w+'riverTrip-Ort ohne river:1: '+k)}});
  for(const s of T.stays)if(!(s.length===4&&s[1]>=1&&s[2]>=s[1]&&s[2]<=N))err.push('stays-Eintrag ungültig: '+JSON.stringify(s));
  for(const k of T.finStops||[])if(!(k in P))err.push('unbekannter Ort in finStops: '+k)}
 if(err.length){console.error('Fehler in trips/'+name+'.js:\n- '+err.join('\n- '));process.exit(1)}})();
const world=require('world-atlas/countries-10m.json');
const countries=topo.feature(world,world.objects.countries).features;
const riverFile=process.env.RIVERS||path.join(__dirname,'data','rivers.geojson');
const rivers=(T.riverNames||[]).length?JSON.parse(fs.readFileSync(riverFile,'utf8')).features:[];
const PR=T.proj, r1=v=>Math.round(v*10)/10;
const span=[960/PR.kx,700/PR.ky];
const EB=[PR.lon0-span[0]*.6,PR.lat0-span[1]*1.6,PR.lon0+span[0]*1.6,PR.lat0+span[1]*.6]; // W S E N
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function ringPath(ring,box,proj,minD){
  const xs=ring.map(c=>c[0]),ys=ring.map(c=>c[1]);
  if(Math.max(...xs)<box[0]||Math.min(...xs)>box[2]||Math.max(...ys)<box[1]||Math.min(...ys)>box[3])return '';
  const out=[];let lx,ly;
  for(const c of ring){const [x,y]=proj(cl(c[0],box[0],box[2]),cl(c[1],box[1],box[3]));
    if(lx===undefined||Math.hypot(x-lx,y-ly)>=minD){out.push(r1(x)+' '+r1(y));lx=x;ly=y}}
  return out.length>2?'M'+out.join('L')+'Z':'';
}
function landPaths(box,proj,minD){const res=[];
  for(const f of countries){const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let d='';
    for(const p of polys)for(const ring of p)d+=ringPath(ring,box,proj,minD);
    if(d)res.push(d)}
  return res}
const P=(lon,lat)=>[(lon-PR.lon0)*PR.kx,(PR.lat0-lat)*PR.ky];
T.geo=landPaths(EB,P,0.8);
// Flüsse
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
T.insets=(T.insetSpecs||[]).map(n=>{const box=[n.at[1]-n.w/2,n.at[0]-n.h/2,n.at[1]+n.w/2,n.at[0]+n.h/2];
  const proj=(lon,lat)=>P(lon-n.at[1]+n.to[1],lat-n.at[0]+n.to[0]);
  const [x,y]=proj(box[0],box[3]);
  return {x:r1(x),y:r1(y),w:r1(n.w*PR.kx),h:r1(n.h*PR.ky),paths:landPaths(box,proj,0.4),label:n.label}});

const esc=M.esc;
// Programmpunkte einordnen und Kennzahlen berechnen
T.days.forEach(d=>{d.li=d.li.map(x=>d.fin?{t:x,k:'none'}:M.item(x,d.kind))});
const K=M.metrics(T),FLT=M.flights(T);
const H=T.hotels||{};
for(const s of T.stays){const h=H[s[3]];s[4]=h?M.hotelUrl(s[3],h):'';s[5]=h&&h.r?String(h.r.toFixed(1)).replace('.',',')+' bei Google':''}
const stat=(big,small,cls)=>'<li'+(cls?' class="'+cls+'"':'')+'><b>'+big+'</b><span>'+small+'</span></li>';
const STATS=[stat(esc(T.facts[0]),esc(T.facts.slice(1,3).join(', '))),stat(K.changes+' Hotelwechsel',K.hotels+' Unterkünfte'),stat(M.fmtH(K.hours)+' Transfer','längste Etappe '+M.fmtH(K.longest)+' an Tag '+K.longestDay),
 stat(K.free+(K.free===1?' freier Tag':' freie Tage'),K.program+' Programmtage, '+K.travel+' Reisetage'),T.tz?stat(esc(T.tz[0]),'Zeitverschiebung, '+esc(T.tz[1])):'',
 T.flight?stat('Flug ab Deutschland, nicht im Preis',esc(T.flight.out)+' '+esc(T.flight.back),'wide'):'',
 FLT?stat('Flugpreis für '+esc(M.partyLabel)+' ab '+esc(M.F.from)+', '+esc(FLT.dates)+' ('+esc(M.F.source)+', Stand '+esc(M.F.asOf)+')',['cheap','fast'].map(k=>'<span class="fl"><strong>'+(k==='cheap'?'Günstigster Flug ':'Schnellster Flug ')+M.eur(FLT[k].price)+'</strong>, <b class="tot">mit Reise '+M.eur(FLT[k].total)+'</b><span class="legs">'+FLT[k].text.map(esc).join('<br>')+'</span></span>').join(''),'wide'):''].join('');
const lastN=T.days.length-1;
const DAYROWS=T.days.filter(d=>!d.fin).map((d,i)=>{const n=i+1,s=T.stays.find(x=>x[1]<=n&&x[2]>=n);let stay='';
  if(s&&s[1]===n){const k=s[2]-s[1]+1;stay='<td class="inn"'+(k>1?' rowspan="'+k+'"':'')+'>'+(s[4]?'<a href="'+esc(s[4])+'" target="_blank" rel="noopener">'+esc(s[3])+'</a>':esc(s[3]))+'<span class="sub">'+k+(k===1?' Nacht':' Nächte')+(s[5]?', '+esc(s[5]):'')+'</span></td>'}
  else if(!s)stay='<td class="inn">'+esc(n===lastN?T.lastNight:'unterwegs')+'</td>';
  return '<tr><td><span class="k k-'+d.kind+'"></span>'+n+'</td><td><b class="ort">'+esc(d.w)+'</b><span class="sub">'+esc(d.t)+'</span></td>'+stay+'<td>'+esc(d.mv)+'</td></tr>'}).join('');
const PRC=T.prices,defaults=PRC.head.slice(1).map(()=>0);
{const B=M.bands(T),low=B.reduce((a,b)=>b.lo<a.lo?b:a),hi=Math.max(...B.map(b=>b.hi));defaults[0]=M.F.party.adults;M.F.party.ages.forEach(a=>{defaults[a>hi?0:(B.find(b=>a>=b.lo&&a<=b.hi)||low).col]++})}
const season0=FLT&&PRC.rows[FLT.seasonIndex]?FLT.seasonIndex:0;
const CALC_FIELDS='<label>Reisezeit<select id="calcSeason">'+PRC.rows.map((r,i)=>'<option value="'+i+'"'+(i===season0?' selected':'')+'>'+esc(r[0])+'</option>').join('')+'</select></label>'+
 PRC.head.slice(1).map((h,i)=>'<label>'+esc(h)+'<input type="number" id="calcN'+i+'" min="0" max="9" step="1" inputmode="numeric" value="'+defaults[i]+'"></label>').join('');
const total0=defaults.reduce((a,n,i)=>a+n*M.num(PRC.rows[season0][i+1]),0);
T.calc={prices:PRC.rows.map(r=>r.slice(1).map(M.num)),seasons:PRC.rows.map(r=>r[0]),bands:M.bands(T),
 flight:FLT?{season:FLT.seasonIndex,dates:FLT.dates,from:M.F.from,cheap:FLT.cheap.price,fast:FLT.fast.price,adults:M.F.searched.adults,children:M.F.searched.children}:null};
const li=a=>a.map(x=>'<li>'+esc(x)+'</li>').join('');
const liStatic=d=>d.li.map(M.liHtml).join('');
const d0=T.days[0],N=T.days.length-1,st=T.stays.find(x=>x[1]<=1&&x[2]>=1),n0=st?st[2]-st[1]+1:0;
const rate0=st&&st[5]?' <span class="g">'+esc(st[5])+'</span>':'';
const stay0=st?(st[4]?'<a href="'+esc(st[4])+'" target="_blank" rel="noopener">'+esc(st[3])+'</a>':esc(st[3]))+', '+(n0>1?'Nacht&nbsp;1&nbsp;von&nbsp;'+n0:'1&nbsp;Nacht')+rate0:'unterwegs';
const p0=T.places[(d0.on&&d0.on[d0.on.length-1])||d0.at],c0=p0.real||p0.c;
const data=Object.assign({},T);for(const k of ['included','notIncluded','prices','search','riverNames','insetSpecs','facts','sub','h1','title','mapLabel','flight','tz','highlights','hotels','ratingsAsOf'])delete data[k];
const map={FONTS:require('./fonts.js').html,THEME:M.themeHtml,THEME_JS:M.themeJs,TITLE:esc(T.title),SEARCH:esc(T.search),N:N,H1:esc(T.h1),SUB:esc(T.sub),MAPLABEL:esc(T.mapLabel),
 D_LAND:esc(d0.land),D_WHERE:esc(d0.w),D_TITLE:esc(d0.t),D_LIST:liStatic(d0),D_TAGS:(d0.tags||[]).map(x=>'<li'+(x==='lange Fahrt'?' class="warn"':'')+'>'+esc(x)+'</li>').join(''),STATS,LEGEND:M.legend,DAYROWS,RATED:esc(T.ratingsAsOf||T.stand),CALC_FIELDS,CALC_TOTAL:M.eur(total0),CALC_NOTE:'ohne Flüge und optionale Ausflüge',D_STAY:stay0,GM_URL:'https://www.google.com/maps/search/?api=1&amp;query='+c0.map(v=>v.toFixed(4)).join(','),SOURCE:esc(new URL(T.url).hostname.replace(/^www\./,'')),D_MOVE:esc(d0.mv),D_MEAL:esc(d0.meal),
 INCLUDED:li(T.included),NOTINCLUDED:esc(T.notIncluded),
 P_HEAD:T.prices.head.map(h=>'<th>'+esc(h)+'</th>').join(''),P_ROWS:T.prices.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join(''),
 P_NOTE:esc(T.prices.note),STAND:esc(T.stand),URL:esc(T.url),
 DATA:JSON.stringify(data).replace(/</g,'\\u003c'),ENGINE:fs.readFileSync(path.join(__dirname,'engine.js'),'utf8')};
const html=fs.readFileSync(path.join(__dirname,'template.html'),'utf8').replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in map))throw new Error('missing '+k);return map[k]});
const dir=path.join(__dirname,'out',T.slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
console.log(T.slug,(html.length/1024).toFixed(0)+' KB','geo',T.geo.length,'rivers',T.rivers.length,'main',T.rivers.some(r=>r.main));

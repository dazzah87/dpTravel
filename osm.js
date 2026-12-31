// node osm.js <reise> [--neu] [--karte-von=<reise>]   ->  data/osm/<slug>.json
// Holt die Kartendaten einer Reise aus OpenStreetMap: Küsten und Grenzen, die Flüsse aus riverNames und die
// gefahrenen Strecken (Straße über OSRM, Bahn über die Gleise). Das Ergebnis ist vereinfacht und wird eingecheckt;
// build.js liest nur noch diese Datei und braucht kein Netz. Die rohen Antworten liegen in out/osm/ (nicht versioniert),
// --neu holt sie frisch. Daten © OpenStreetMap-Mitwirkende, ODbL.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const args=process.argv.slice(2),fresh=args.includes('--neu'),name=args.find(a=>!a.startsWith('--'));
if(!name||!fs.existsSync(path.join(__dirname,'trips',name+'.js'))){console.error('Aufruf: node osm.js <reise> [--neu]   (Datei trips/<reise>.js)');process.exit(1)}
const T=require('./trips/'+name+'.js'),PR=T.proj,M=require('./metrics.js');
// Mehrere Server mit denselben Daten; antwortet einer nicht, ist der nächste dran
const OVERPASS=process.env.OVERPASS?[process.env.OVERPASS]:['https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter','https://overpass.kumi.systems/api/interpreter'];
const OSRM=process.env.OSRM||'https://router.project-osrm.org';
const rawDir=path.join(__dirname,'out','osm');fs.mkdirSync(rawDir,{recursive:true});
const sleep=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);

// --- Holen (curl, damit Proxy und Zertifikate des Systems gelten), mit Ablage der rohen Antwort
function get(key,urls,post){urls=[].concat(urls);const f=path.join(rawDir,key+'.json');
  if(!fresh&&fs.existsSync(f))return JSON.parse(fs.readFileSync(f,'utf8'));
  for(let n=1;;n++){
    try{const a=['-sS','--fail','--max-time','600','-A','dpTravel-Kartenbau','-o',f];if(post)a.push('--data-urlencode','data='+post);
      execFileSync('curl',a.concat(urls[(n-1)%urls.length]),{stdio:['ignore','inherit','ignore']});
      const j=JSON.parse(fs.readFileSync(f,'utf8'));if(j.remark&&/error/i.test(j.remark))throw new Error(j.remark);
      sleep(1500);return j}
    catch(e){fs.rmSync(f,{force:true});if(n>=9)throw new Error('Abruf fehlgeschlagen ('+key+'): '+e.message);const w=Math.min(60,n*10);console.warn('  noch einmal in '+w+' s: '+key);sleep(w*1000)}}}
const QL=q=>'[out:json][timeout:600][maxsize:1073741824];'+q,plan=args.includes('--befehle'),jobs=[];
const overpass=(key,q)=>{if(plan){jobs.push([key,q]);return []}return get(key,OVERPASS,QL(q)).elements||[]};
const bb=b=>'('+[b[1],b[0],b[3],b[2]].map(v=>v.toFixed(4)).join(',')+')'; // Overpass will S,W,N,E
const line=w=>w.geometry.map(g=>[g.lon,g.lat]);

// --- Projektion und Ausschnitte wie in build.js
const span=[960/PR.kx,700/PR.ky];
const EB=[PR.lon0-span[0]*.6,PR.lat0-span[1]*1.6,PR.lon0+span[0]*1.6,PR.lat0+span[1]*.6]; // W S E N
const P=(lon,lat)=>[(lon-PR.lon0)*PR.kx,(PR.lat0-lat)*PR.ky];
const insets=(T.insetSpecs||[]).map(n=>({box:[n.at[1]-n.w/2,n.at[0]-n.h/2,n.at[1]+n.w/2,n.at[0]+n.h/2],proj:(lon,lat)=>P(lon-n.at[1]+n.to[1],lat-n.at[0]+n.to[0])}));
// Wie genau? So fein, wie der engste Tagesausschnitt an dieser Stelle zeigt (in Karteneinheiten, rund ein halber Bildpunkt).
const views=T.days.map(d=>{const [cx,cy]=P(d.view[1],d.view[0]),w=d.view[2]*PR.kx*1.2,h=w*700/960;return {x0:cx-w/2,y0:cy-h/2,x1:cx+w/2,y1:cy+h/2,tol:Math.max(.1,.45*d.view[2]*PR.kx/960)}});
const coarse=Math.max(...views.map(v=>v.tol));
const tolAt=p=>{let t=coarse;for(const v of views)if(v.tol<t&&p[0]>=v.x0&&p[0]<=v.x1&&p[1]>=v.y0&&p[1]<=v.y1)t=v.tol;return t};

// --- Vereinfachen (Douglas-Peucker, Toleranz je Punkt) in Karteneinheiten; gibt die behaltenen Punkte zurück
function simplify(pts,proj,fixed){const n=pts.length;if(n<3)return pts;
  const q=pts.map(c=>proj(c[0],c[1])),tol=q.map(p=>fixed||tolAt(p)),keep=new Uint8Array(n);keep[0]=keep[n-1]=1;
  const st=[[0,n-1]];
  while(st.length){const [a,b]=st.pop();if(b-a<2)continue;
    const ax=q[a][0],ay=q[a][1],dx=q[b][0]-ax,dy=q[b][1]-ay,L=dx*dx+dy*dy;let best=-1,bv=1;
    for(let i=a+1;i<b;i++){let t=L?((q[i][0]-ax)*dx+(q[i][1]-ay)*dy)/L:0;t=t<0?0:t>1?1:t;
      const v=Math.hypot(q[i][0]-ax-t*dx,q[i][1]-ay-t*dy)/tol[i];if(v>bv){bv=v;best=i}}
    if(best>0){keep[best]=1;st.push([a,best],[best,b])}}
  return pts.filter((_,i)=>keep[i])}
const areaPx=(ring,proj)=>{let s=0;const q=ring.map(c=>proj(c[0],c[1]));for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s)/2};

// --- Küstenlinien zu Landflächen: Wege verketten, offene Ketten am Ausschnitt entlang schließen (Land liegt links)
function landRings(ways,box){
  const key=c=>c[0]+','+c[1],byStart=new Map();
  ways.forEach(w=>{const k=key(w[0]);if(!byStart.has(k))byStart.set(k,[]);byStart.get(k).push(w)});
  // offene Ketten beginnen bei einem Weg, an dessen Anfang kein anderer endet; was übrig bleibt, sind Ringe
  const ends=new Set(ways.map(w=>key(w[w.length-1]))),used=new Set(),rings=[],lines=[];
  const follow=w=>{used.add(w);let ch=w.slice();for(;;){if(key(ch[0])===key(ch[ch.length-1]))break;const nx=(byStart.get(key(ch[ch.length-1]))||[]).find(x=>!used.has(x));if(!nx)break;used.add(nx);ch=ch.concat(nx.slice(1))}return ch};
  for(const w of ways)if(!used.has(w)&&!ends.has(key(w[0])))lines.push(follow(w));
  for(const w of ways)if(!used.has(w)){const ch=follow(w);(key(ch[0])===key(ch[ch.length-1])?rings:lines).push(ch)}
  // offene Ketten auf den Ausschnitt zuschneiden
  const [W,S,E,N]=box,inside=c=>c[0]>=W&&c[0]<=E&&c[1]>=S&&c[1]<=N;
  const clip=(a,b)=>{let t0=0,t1=1;const dx=b[0]-a[0],dy=b[1]-a[1];
    for(const [p,q] of [[-dx,a[0]-W],[dx,E-a[0]],[-dy,a[1]-S],[dy,N-a[1]]]){if(p===0){if(q<0)return null}else{const r=q/p;if(p<0){if(r>t1)return null;if(r>t0)t0=r}else{if(r<t0)return null;if(r<t1)t1=r}}}
    return [[a[0]+t0*dx,a[1]+t0*dy],[a[0]+t1*dx,a[1]+t1*dy],t0>0,t1<1]};
  const pieces=[];let loose=0;
  for(const l of lines){let cur=null;
    for(let i=0;i<l.length-1;i++){const c=clip(l[i],l[i+1]);if(!c){cur=null;continue}
      if(!cur){cur={pts:[c[0]],ok:c[2]};if(!c[2])loose++}
      cur.pts.push(c[1]);
      if(c[3]){if(cur.ok)pieces.push(cur.pts);cur=null}}
    if(cur)loose++}
  if(loose)console.warn('  Hinweis: '+loose+' Küstenstück(e) enden mitten im Ausschnitt und fehlen.');
  // Lage auf dem Rand, gegen den Uhrzeigersinn ab der Südwestecke
  const per=c=>{const e=1e-9;if(Math.abs(c[1]-S)<e)return c[0]-W;if(Math.abs(c[0]-E)<e)return (E-W)+(c[1]-S);if(Math.abs(c[1]-N)<e)return (E-W)+(N-S)+(E-c[0]);return 2*(E-W)+(N-S)+(N-c[1])};
  const total=2*(E-W)+2*(N-S),corners=[[E,S,E-W],[E,N,E-W+N-S],[W,N,2*(E-W)+N-S],[W,S,total]];
  const ent=pieces.map((p,i)=>({i,t:per(p[0])})).sort((a,b)=>a.t-b.t),done=new Set();
  for(let s=0;s<pieces.length;s++){if(done.has(s))continue;let ring=[],i=s;
    for(let guard=0;guard<=pieces.length;guard++){done.add(i);ring=ring.concat(pieces[i]);
      const t=per(pieces[i][pieces[i].length-1]),nx=ent.find(x=>x.t>=t)||ent[0],tn=nx.t>=t?nx.t:nx.t+total;
      for(let r=0;r<2;r++)for(const c of corners){const ct=c[2]+r*total;if(ct>t&&ct<tn)ring.push([c[0],c[1]])}
      if(nx.i===s)break;i=nx.i}
    rings.push(ring)}
  if(!pieces.length)console.warn('  Hinweis: Keine Küste schneidet den Ausschnitt; er gilt als Meer mit Inseln.');
  return rings.filter(r=>r.some(inside))}
function land(key,box,proj){
  const ways=overpass(key,'way["natural"="coastline"]'+bb(box)+';out skel geom qt;').map(line);
  const rings=landRings(ways,box).map(r=>simplify(r,proj)).filter(r=>r.length>3&&areaPx(r,proj)>4*tolAt(proj(r[0][0],r[0][1]))**2);
  console.log('  Küste '+key+': '+ways.length+' Wege, '+rings.length+' Flächen, '+rings.reduce((a,r)=>a+r.length,0)+' Punkte');return rings}

// --- Punkt in Landfläche (für die Grenzen: Seegrenzen fallen weg)
const inRing=(c,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>c[1])!==(b[1]>c[1])&&c[0]<(b[0]-a[0])*(c[1]-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
function borders(key,box,rings){
  const boxes=rings.map(r=>{let a=[1e9,1e9,-1e9,-1e9];for(const c of r){a[0]=Math.min(a[0],c[0]);a[1]=Math.min(a[1],c[1]);a[2]=Math.max(a[2],c[0]);a[3]=Math.max(a[3],c[1])}return a});
  const onLand=c=>rings.some((r,i)=>c[0]>=boxes[i][0]&&c[0]<=boxes[i][2]&&c[1]>=boxes[i][1]&&c[1]<=boxes[i][3]&&inRing(c,r));
  const ways=overpass(key,'relation["boundary"="administrative"]["admin_level"="2"]'+bb(box)+';way(r)'+bb(box)+';out tags geom qt;');
  const out=[];
  for(const w of ways){if(w.tags&&w.tags.maritime==='yes')continue;const l=line(w),probe=[.2,.5,.8].map(f=>l[Math.floor((l.length-1)*f)]);
    if(probe.filter(onLand).length>=2)out.push(simplify(l,P))}
  console.log('  Grenzen: '+ways.length+' Wege, davon '+out.length+' an Land');return join(out)}
// Linien mit gemeinsamen Enden zusammenhängen (weniger und längere Pfade)
function join(lines){const key=c=>c[0].toFixed(6)+','+c[1].toFixed(6),ends=new Map(),add=(k,l)=>{if(!ends.has(k))ends.set(k,[]);ends.get(k).push(l)};
  lines.forEach(l=>{add(key(l[0]),l);add(key(l[l.length-1]),l)});const used=new Set(),out=[];
  const grow=c=>{for(;;){const k=key(c[c.length-1]),at=ends.get(k);if(at.length!==2)return;const nx=at.find(x=>!used.has(x));if(!nx)return;used.add(nx);
    c.push(...(key(nx[0])===k?nx:nx.slice().reverse()).slice(1))}};
  for(const l of lines){if(used.has(l))continue;used.add(l);const c=l.slice();grow(c);c.reverse();grow(c);out.push(c)}
  return out}

// --- Kürzester Weg durch ein Netz aus Linien (Gleise, Flussarme)
function graph(lines){const id=new Map(),pts=[],adj=[],node=c=>{const k=c[0].toFixed(7)+','+c[1].toFixed(7);let i=id.get(k);if(i===undefined){i=pts.length;id.set(k,i);pts.push(c);adj.push([])}return i};
  const km=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos(a[1]*Math.PI/180),a[1]-b[1])*111.2;
  for(const l of lines)for(let i=0;i<l.length-1;i++){const a=node(l[i]),b=node(l[i+1]),d=km(l[i],l[i+1]);adj[a].push([b,d]);adj[b].push([a,d])}
  const near=c=>{let b=0,bd=1e9;pts.forEach((p,i)=>{const d=km(p,c);if(d<bd){bd=d;b=i}});return [b,bd]};
  function from(s){const dist=new Float64Array(pts.length).fill(Infinity),prev=new Int32Array(pts.length).fill(-1),heap=[[0,s]];dist[s]=0;
    const push=x=>{heap.push(x);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
    const pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i;const a=2*i+1,b=a+1;if(a<heap.length&&heap[a][0]<heap[m][0])m=a;if(b<heap.length&&heap[b][0]<heap[m][0])m=b;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
    while(heap.length){const [d,u]=pop();if(d>dist[u])continue;for(const [v,w] of adj[u])if(d+w<dist[v]){dist[v]=d+w;prev[v]=u;push([d+w,v])}}
    return {dist,prev}}
  // nächster Knoten zu zwei Orten im selben zusammenhängenden Teilnetz (Stichgleise und fremde Strecken fallen so weg)
  const pair=(a,b)=>{const comp=new Int32Array(pts.length).fill(-1);let n=0;for(let i=0;i<pts.length;i++){if(comp[i]>=0)continue;const st=[i];comp[i]=n;while(st.length){const u=st.pop();for(const [v] of adj[u])if(comp[v]<0){comp[v]=n;st.push(v)}}n++}
    const A=Array(n).fill(null),B=Array(n).fill(null);pts.forEach((p,i)=>{const c=comp[i],da=km(p,a),db=km(p,b);if(!A[c]||da<A[c][1])A[c]=[i,da];if(!B[c]||db<B[c][1])B[c]=[i,db]});
    let best=-1;for(let c=0;c<n;c++)if(best<0||A[c][1]+B[c][1]<A[best][1]+B[best][1])best=c;return best<0?null:[A[best],B[best]]};
  const trace=(prev,t)=>{const out=[];for(let u=t;u>=0;u=prev[u])out.push(pts[u]);return out.reverse()};
  return {pts,near,pair,from,trace}}

// --- Flüsse: Wege der genannten Relationen; der Hauptfluss als ein durchgehender Faden von Rand zu Rand
function rivers(){return (T.riverNames||[]).map((spec,n)=>{
  if(!spec.osm){console.warn('  Hinweis: Fluss '+spec.names.join('/')+' hat keine OpenStreetMap-Relation (osm:[...]) und fehlt.');return null}
  const ways=overpass(name+'-fluss-'+n,'relation(id:'+spec.osm.join(',')+');way(r)'+bb(EB)+';out skel geom qt;').map(line);
  if(!ways.length){console.warn('  Hinweis: Fluss '+spec.names.join('/')+' liefert keine Wege.');return null}
  let lines;
  if(spec.main){const g=graph(ways),a=g.from(0);let A=0;a.dist.forEach((d,i)=>{if(isFinite(d)&&d>a.dist[A])A=i});
    const b=g.from(A);let B=A;b.dist.forEach((d,i)=>{if(isFinite(d)&&d>b.dist[B])B=i});
    let l=g.trace(b.prev,B);if(l[0][1]<l[l.length-1][1])l.reverse(); // von Nord nach Süd
    lines=[simplify(l,P)];console.log('  Fluss '+spec.names.join('/')+': Hauptlinie '+Math.round(b.dist[B])+' km aus '+ways.length+' Wegen')}
  else{lines=join(ways.map(w=>simplify(w,P))).map(l=>simplify(l,P));console.log('  Fluss '+spec.names.join('/')+': '+ways.length+' Wege, '+lines.length+' Linien')}
  return {main:!!spec.main,lines}}).filter(Boolean)}

// --- Strecken: je Tag und Abschnitt. Straße über OSRM (schnellste Strecke), Bahn über die Gleise; Boot und Flug bleiben gezeichnet.
const coord=x=>{if(typeof x!=='string')return x;const p=T.places[x];return p.real||p.c}; // [lat,lon]
function routes(){const out={};
  T.days.forEach((d,di)=>{if(!d.route)return;const legs=[];
    for(let i=0;i<d.route.length-1;i++){const mode=(d.legs||[])[i]||'road',a=coord(d.route[i]),b=coord(d.route[i+1]),tag=name+'-tag'+(di+1)+'-'+i+'-'+[a,b].flat().map(v=>v.toFixed(4)).join('_');
      if(mode==='road'){if(plan)continue;
        const j=get(tag,OSRM+'/route/v1/driving/'+a[1]+','+a[0]+';'+b[1]+','+b[0]+'?overview=full&geometries=geojson');
        if(j.code!=='Ok'){console.warn('  Hinweis: Tag '+(di+1)+', Abschnitt '+(i+1)+': keine Straßenverbindung gefunden ('+j.code+').');continue}
        const off=j.waypoints.map(w=>Math.round(w.distance));
        if(Math.max(...off)>1500)console.warn('  Hinweis: Tag '+(di+1)+', Abschnitt '+(i+1)+': Ort liegt '+off.join(' m / ')+' m von der nächsten Straße.');
        legs[i]={km:Math.round(j.routes[0].distance/1000),h:Math.round(j.routes[0].duration/360)/10,pts:simplify(j.routes[0].geometry.coordinates,P)};
        console.log('  Tag '+(di+1)+' Straße '+(i+1)+': '+legs[i].km+' km, '+legs[i].h+' Std. laut OSRM, '+legs[i].pts.length+' Punkte')}
      else if(mode==='rail'){
        const box=[Math.min(a[1],b[1])-.4,Math.min(a[0],b[0])-.4,Math.max(a[1],b[1])+.4,Math.max(a[0],b[0])+.4];
        const g=graph(overpass(tag.replace('-tag','-bahn'),'way["railway"="rail"]'+bb(box)+';out skel geom qt;').map(line));
        if(plan)continue;
        const pr=g.pair([a[1],a[0]],[b[1],b[0]]);
        if(!pr){console.warn('  Hinweis: Tag '+(di+1)+', Abschnitt '+(i+1)+': keine Gleise gefunden.');continue}
        const [[s,sd],[t,td]]=pr,r=g.from(s);
        if(!isFinite(r.dist[t])){console.warn('  Hinweis: Tag '+(di+1)+', Abschnitt '+(i+1)+': keine durchgehenden Gleise gefunden.');continue}
        legs[i]={km:Math.round(r.dist[t]),pts:simplify(g.trace(r.prev,t),P)};
        console.log('  Tag '+(di+1)+' Bahn '+(i+1)+': '+legs[i].km+' km Gleis, Bahnhöfe '+sd.toFixed(1)+' km / '+td.toFixed(1)+' km vom Ort')}}
    if(legs.some(Boolean))out[di]={key:M.routeKey(T,d),legs}});
  return out}
// --- Ablage: Koordinaten als ganze Zahlen (1e-5 Grad), erster Punkt absolut, danach Schritte
const pack=l=>{const o=[];let px=0,py=0;for(const c of l){const x=Math.round(c[0]*1e5),y=Math.round(c[1]*1e5);o.push(x-px,y-py);px=x;py=y}return o};
if(plan)console.warn=console.log=()=>{};
console.log('OpenStreetMap für '+name+':');
// --karte-von=<reise>: Küsten, Grenzen und Flüsse aus der schon abgelegten Datei einer Reise mit demselben Ausschnitt übernehmen und nur die Strecken neu holen
// (für Varianten derselben Gegend; Overpass ist dann nur noch für rail-Abschnitte nötig). Der Stand bleibt der der übernommenen Karte.
const von=(args.find(a=>a.startsWith('--karte-von='))||'').slice(12);let BASE=null;
if(von){BASE=JSON.parse(fs.readFileSync(path.join(__dirname,'data','osm',von+'.json'),'utf8'));
  if(JSON.stringify(BASE.proj)!==JSON.stringify(PR)||JSON.stringify(BASE.insetSpecs)!==JSON.stringify(T.insetSpecs||[])){console.error('--karte-von: '+von+' hat einen anderen Kartenausschnitt (proj, insetSpecs).');process.exit(1)}
  if((T.riverNames||[]).length){console.error('--karte-von geht nur für Reisen ohne riverNames.');process.exit(1)}
  console.log('  Küsten und Grenzen übernommen von '+von+' (Stand '+BASE.asOf+')')}
const mainLand=BASE?null:land(name+'-kueste',EB,P);
const res={quelle:'© OpenStreetMap-Mitwirkende (ODbL), Strecken: OSRM',asOf:BASE?BASE.asOf:new Date().toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}),
  proj:PR,insetSpecs:T.insetSpecs||[],
  land:BASE?BASE.land:mainLand.map(pack),
  borders:BASE?BASE.borders:borders(name+'-grenzen',EB,mainLand).map(pack),
  insets:BASE?BASE.insets:insets.map((n,i)=>land(name+'-ausschnitt'+i,n.box,n.proj).map(pack)),
  rivers:BASE?BASE.rivers:rivers().map(r=>({main:r.main,lines:r.lines.map(pack)})),
  routes:Object.fromEntries(Object.entries(routes()).map(([k,v])=>[k,{key:v.key,legs:v.legs.map(l=>l?{km:l.km,h:l.h,pts:pack(l.pts)}:null)}]))};
// --befehle: nur die Abrufe ausgeben, etwa um sie auf einem anderen Rechner laufen zu lassen; die Antworten gehören nach out/osm/
if(plan){process.stdout.write(jobs.map(([k,q])=>"curl -sS --fail --max-time 600 -A dpTravel-Kartenbau -o "+k+".json --data-urlencode 'data="+QL(q)+"' "+OVERPASS[0]).join('\n')+'\n');process.exit(0)}
const file=path.join(__dirname,'data','osm',T.slug+'.json');fs.mkdirSync(path.dirname(file),{recursive:true});
fs.writeFileSync(file,JSON.stringify(res));
console.log('Geschrieben: data/osm/'+T.slug+'.json, '+(fs.statSync(file).size/1024).toFixed(0)+' KB. Danach: npm run seiten');

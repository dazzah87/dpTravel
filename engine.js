(function(){
const T=TRIP,PR=T.proj;
const P=(lat,lon)=>[(lon-PR.lon0)*PR.kx,(PR.lat0-lat)*PR.ky];
const NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const $=id=>document.getElementById(id);
const closed=pts=>{const q=pts.map(p=>P(p[0],p[1])),n=q.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let d='M'+m(q[n-1],q[0]).join(' ');for(let i=0;i<n;i++)d+=' Q'+q[i].join(' ')+' '+m(q[i],q[(i+1)%n]).join(' ');return d+'Z'};
// Catmull-Rom: weiche Linie durch alle Punkte
const through=q=>{let d='M'+q[0].join(' ');for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],e=q[Math.min(q.length-1,i+2)];d+=` C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}return d};

// Kartengrund: echte Küsten, Grenzen und Flüsse (OpenStreetMap, ersatzweise Natural Earth), dazu Ausschnitte
const svg=$('map'),geo=el('g',{id:'geo0'});svg.insertBefore(geo,svg.firstChild);
T.geo.forEach(d=>{el('path',{class:'landshape',d},geo);el('path',{class:'landshape',d},$('mShapes'))});
const sh=$('shapes');let mainRiver=null;
// Hügel: weicher Verlauf statt Weichzeichner. Der Filter musste bei jeder Kamerabewegung neu gerechnet werden
// und hat dabei die meiste Zeit gekostet. soft() ist die Deckkraft einer um 22 px weichgezeichneten Fläche im Abstand r von der Mitte.
const HILL_S=22,HILL_E=HILL_S*2.5,erf=x=>{const t=1/(1+.3275911*Math.abs(x));return Math.sign(x)*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x))};
const soft=(R,r)=>(erf((R-r)/(HILL_S*Math.SQRT2))+erf((R+r)/(HILL_S*Math.SQRT2)))/2;
(T.shapes||[]).forEach(s=>{
 if(s.k==='hills')s.items.forEach((h,i)=>{const [x,y]=P(h[0],h[1]),rx=h[2]+HILL_E,ry=h[3]+HILL_E,g=el('radialGradient',{id:'hill'+i},$('hillDefs')),cx=soft(h[2],0),cy=soft(h[3],0);
   for(let k=0;k<=10;k++)el('stop',{offset:k/10,'stop-opacity':(.7*(soft(h[2],k/10*rx)*cy+soft(h[3],k/10*ry)*cx)/2).toFixed(3)},g);
   el('ellipse',{cx:x,cy:y,rx,ry,fill:'url(#hill'+i+')'},$('hills'))});
 else if(s.k==='islets')s.items.forEach(i=>{const [x,y]=P(i[0],i[1]);el('circle',{class:'landshape',cx:x,cy:y,r:i[2]},sh)});
 else if(s.k==='land')el('path',{class:'landshape',d:closed(s.pts)},sh);
});
(T.borders||[]).forEach(d=>el('path',{class:'border',d},sh));
T.rivers.forEach(r=>{const p=el('path',{class:'river'+(r.main?'':' thin'),d:r.d},sh);if(r.main)mainRiver=p});
(T.insets||[]).forEach(n=>{el('rect',{class:'sea',x:n.x,y:n.y,width:n.w,height:n.h},sh);n.paths.forEach(d=>el('path',{class:'landshape',d},sh));el('rect',{class:'frame',x:n.x,y:n.y,width:n.w,height:n.h},sh);
 const t=el('text',{class:'geo small inset',x:n.x,y:n.y+n.h},$('geo'));t.textContent=n.label;t.setAttribute('dy','1.4em')});
(T.labels||[]).forEach(g=>{const [x,y]=P(g[1],g[2]);el('text',{class:'geo'+(g[3]?' small':''),x,y},$('geo')).textContent=g[0]});

// Länge und Punkt auf einem Pfad, selbst gerechnet: Kurven (Q, C) werden dafür in kurze Geraden zerlegt.
// Das spart die teuren Abfragen an den Browser beim Laden und in jedem Bild. Unbekannte Pfade fragt die Seite weiter beim Browser ab.
const pathOf=(d,node,N=32)=>{
 if(/[^MLlQC\d\s.-]/.test(d)){let len;return {get len(){return len??(len=node.getTotalLength())},at:l=>{const p=node.getPointAtLength(l);return [p.x,p.y]}}}
 const xs=[],ys=[],cum=[];let x=0,y=0,L=0;
 const add=(nx,ny,move)=>{if(!move)L+=Math.hypot(nx-x,ny-y);x=nx;y=ny;xs.push(x);ys.push(y);cum.push(L)};
 d.replace(/([MLlQC])([^MLlQC]*)/g,(m,c,a)=>{const n=(a.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number),w=c==='Q'?4:c==='C'?6:2;
  for(let i=0;i+w<=n.length;i+=w){
   if(w===2)add(c==='l'?x+n[i]:n[i],c==='l'?y+n[i+1]:n[i+1],c==='M'&&!i);
   else{const x0=x,y0=y,q=n.slice(i,i+w);for(let k=1;k<=N;k++){const t=k/N,u=1-t;
    if(w===4)add(u*u*x0+2*u*t*q[0]+t*t*q[2],u*u*y0+2*u*t*q[1]+t*t*q[3]);
    else add(u*u*u*x0+3*u*u*t*q[0]+3*u*t*t*q[2]+t*t*t*q[4],u*u*u*y0+3*u*u*t*q[1]+3*u*t*t*q[3]+t*t*t*q[5])}}}});
 const at=l=>{l=Math.max(0,Math.min(L,l));let a=0,b=cum.length-1;while(b-a>1){const m=(a+b)>>1;if(cum[m]<=l)a=m;else b=m}const s=cum[b]-cum[a],t=s?(l-cum[a])/s:0;return [xs[a]+(xs[b]-xs[a])*t,ys[a]+(ys[b]-ys[a])*t]};
 // nächster Punkt auf dem Linienzug
 const near=q=>{let bl=0,bd=1e9,bp=[xs[0],ys[0]];for(let i=0;i<xs.length-1;i++){const s=cum[i+1]-cum[i];if(!s)continue;const dx=xs[i+1]-xs[i],dy=ys[i+1]-ys[i],t=Math.max(0,Math.min(1,((q[0]-xs[i])*dx+(q[1]-ys[i])*dy)/(dx*dx+dy*dy))),px=xs[i]+dx*t,py=ys[i]+dy*t,e=(px-q[0])**2+(py-q[1])**2;if(e<bd){bd=e;bl=cum[i]+s*t;bp=[px,py]}}return {l:bl,xy:bp}};
 // Teile des Linienzugs im Ausschnitt v, jeder beginnt auf einem Vielfachen von step (damit Punktlinien an derselben Stelle bleiben)
 const within=(v,step)=>{const x0=v[0]-v[2]*.1,x1=v[0]+v[2]*1.1,y0=v[1]-v[3]*.1,y1=v[1]+v[3]*1.1;let out='',on=false;
  for(let i=0;i<xs.length-1;i++){const hit=Math.max(xs[i],xs[i+1])>=x0&&Math.min(xs[i],xs[i+1])<=x1&&Math.max(ys[i],ys[i+1])>=y0&&Math.min(ys[i],ys[i+1])<=y1;
   if(hit){if(!on)out+='M'+at(Math.floor(cum[i]/step)*step).join(' ')+'L'+xs[i]+' '+ys[i];out+='L'+xs[i+1]+' '+ys[i+1]}on=hit}
  return out};
 return {len:L,at,near,within}};

// Orte
const PL=T.places;
const mRiv=mainRiver?pathOf(mainRiver.getAttribute('d'),mainRiver):null,mLen=mRiv?mRiv.len:0;
const snap=xy=>{if(mRiv.near)return mRiv.near(xy);let best=0,bd=1e9;const scan=(a,b,step)=>{for(let l=Math.max(0,a);l<=Math.min(mLen,b);l+=step){const p=mRiv.at(l),d=(p[0]-xy[0])**2+(p[1]-xy[1])**2;if(d<bd){bd=d;best=l}}};scan(0,mLen,8);scan(best-8,best+8,.5);return {l:best,xy:mRiv.at(best)}};
for(const k in PL){const p=PL[k];p.xy=P(p.c[0],p.c[1]);if(p.river&&mainRiver){const s=snap(p.xy);p.xy=s.xy;p.l=s.l}
 const g=el('g',{class:'place'+(p.minor?' minor':''),transform:`translate(${p.xy[0]} ${p.xy[1]})`,style:'--side:'+p.side},$('places'));p.g=g;
 const s=el('g',{class:'sc'},g);el('circle',{r:5},s);
 el('text',{x:p.side*10,y:4.5+(p.dy||0),'text-anchor':p.side>0?'start':'end'},s).textContent=p.n;}
const pt=x=>typeof x==='string'?PL[x].xy:P(x[0],x[1]);
const alongRiver=(a,b)=>{const out=[],n=Math.max(24,Math.ceil(Math.abs(PL[b].l-PL[a].l)));for(let i=0;i<=n;i++){const p=mRiv.at(PL[a].l+(PL[b].l-PL[a].l)*i/n);out.push([Math.round(p[0]*10)/10,Math.round(p[1]*10)/10])}return out};
const arc=(a,b,s)=>`M${a[0]} ${a[1]} Q${(a[0]+b[0])/2+(b[1]-a[1])*.22*s} ${(a[1]+b[1])/2-(b[0]-a[0])*.22*s} ${b[0]} ${b[1]}`;

const DAYS=T.days,N=DAYS.length-1,FIN=N,STAYS=T.stays;
const NARROW=(svg.clientWidth||960)<520?1.3:1;
const stayOf=n=>STAYS.find(s=>n>=s[1]&&n<=s[2]);

// Routen: Vorschau (gepunktet), animierte Linie, Kopie für die Übersicht
DAYS.forEach(d=>{ let dd;
 if(d.riverTrip&&mainRiver){const out=alongRiver(d.riverTrip[0],d.riverTrip[1]);dd='M'+out.concat(out.slice(0,-1).reverse()).map(p=>p.join(' ')).join(' L')}
 else if(d.fly){dd=arc(pt(d.fly[0]),pt(d.fly[1]),d.bend||1);if(d.route)dd+=d.rd?d.rd.replace(/^M[^lLC]*/,' '):through(d.route.map(pt)).replace(/^M[^C]*/,' ')}
 else if(d.route)dd=d.rd||through(d.route.map(pt));
 if(dd){const g=el('path',{class:'ghost',d:dd},$('ghosts'));
  d.path=el('path',{class:'seg'+(d.fly&&!d.route?' air':''),d:dd},$('segs'));d.m=pathOf(dd,d.path);d.len=d.m.len;d.dots={g,d:dd,len:d.len,fine:null,cut:false};
  d.path.style.strokeDasharray='0 '+(d.len+10);
  el('path',{class:'mroute',d:dd},$('mRoutes'));}
 // Auf schmalen Karten (Handy) sind die Ortsnamen im Verhältnis größer: der Tagesausschnitt wird etwas weiter, damit sie nicht am Rand abgeschnitten werden
 const [cx,cy]=P(d.view[0],d.view[1]);const w=d.view[2]*PR.kx*(d.fin?1:NARROW),h=w*700/960;d.vb=[cx-w/2,cy-h/2,w,h];
});
const OVER=DAYS[FIN].vb;
// Unterkunftsorte: wo eine Unterkunft beginnt, steht ein Haus statt eines Punktes, am Ankunftstag mit Hinweis
STAYS.forEach(s=>{const d=DAYS[s[1]-1],named=(d.route||[]).filter(x=>typeof x==='string'),k=named.length?named[named.length-1]:d.fly?d.fly[1]:d.at,p=PL[k];if(!p)return;
 // Eine Nacht im Zug gehört auf die Strecke, nicht an den Zielort: kein Haus am Ziel, die Marke mit dem Zug zeigt sie
 if(d.route&&/zug/i.test(s[3]))return;s.place=k;
 const sc=p.g.firstChild;if(!p.note){sc.insertBefore(el('path',{class:'house',d:'M0-8.5 8.5 0H6V7.5H-6V0H-8.5Z'}),sc.firstChild);
  sc.querySelector('text').setAttribute('x',p.side*13);p.note=el('text',{class:'newstay',x:p.side*13,y:23,'text-anchor':p.side>0?'start':'end'},sc)}});
const newStay=n=>STAYS.find(s=>s[1]===n&&s.place);
// Symbol der Marke je Abschnitt: Boot nur auf dem Wasser, Fahrzeug an Land, Zug auf der Schiene
const ICON=Object.assign({air:'✈️',rail:'🚆',road:'🚐',boat:'⛴️'},T.modeIcons),KIND={};
[['air','✈️'],['rail','🚆🚄🚂'],['road','🚐🚌🚗🚕🛺'],['boat','🛶🚤🛥️⛴️🚢⛵']].forEach(([m,l])=>{for(const ch of l)if(ch!=='\ufe0f')KIND[ch]=m});
const kindOf=ic=>KIND[[...(ic||'')][0]];
let curIcon='',pNow=-1;const setIcon=ic=>{if(ic!==curIcon){curIcon=ic;$('meIcon').textContent=ic}};
const iconAt=(d,L,r)=>{if(!d.modes||!d.modes.length)return d.icon;const own=kindOf(d.icon);if(!own&&(r<=0||r>=1))return d.icon;
 let m=d.modes[0].m;for(const q of d.modes)if(L>=q.l-.5)m=q.m;return own===m?d.icon:ICON[m]};
// Durchfahrt: an welcher Stelle der Tagesstrecke ein Ort liegt. Er leuchtet auf, wenn die Route ihn erreicht.
{const seen=new Set([DAYS[0].at]);
 DAYS.forEach(d=>{if(d.path&&!d.fin){const n=Math.max(60,Math.ceil(d.len/4)),pts=[];for(let i=0;i<=n;i++)pts.push(d.m.at(d.len*i/n))
   d.pass=[...new Set([d.at,...d.on])].map(k=>{const xy=PL[k].xy;let l=0,bd=1e9;pts.forEach((q,i)=>{const dd=(q[0]-xy[0])**2+(q[1]-xy[1])**2;if(dd<bd-1e-6){bd=dd;l=d.len*i/n}});
    return {g:PL[k].g,k,l:bd>30*30?0:l,old:seen.has(k),on:null}});
   // Verkehrsmittel je Abschnitt: wo auf der Tagesstrecke welcher Abschnitt beginnt
   if(d.riverTrip)d.modes=[{l:0,m:'boat'}];
   else{d.modes=d.fly?[{l:0,m:'air'}]:[];let from=0;
    (d.route||[]).forEach((x,j,a)=>{if(j===a.length-1)return;const xy=pt(x);let bi=from,bd=1e9;
     for(let i=from;i<=n;i++){const dd=(pts[i][0]-xy[0])**2+(pts[i][1]-xy[1])**2;if(dd<bd-1e-6){bd=dd;bi=i}else if(bd<64&&dd>bd+900)break}
     from=bi;d.modes.push({l:d.len*bi/n,m:(d.legs||[])[j]||'road'})})}}
  d.on.forEach(k=>seen.add(k))})}
$('mini').setAttribute('viewBox',OVER.join(' '));

// Google-Maps-Link je Tag (echte Koordinaten)
const real=k=>(PL[k].real||PL[k].c).map(v=>v.toFixed(4)).join(',');

// Zeitleiste
const line=$('line'),btns=[],hMax=Math.max(4,...DAYS.map(d=>d.h||0));
const KINDNAME={travel:'Reisetag',program:'Programm',free:'Frei'};
for(let i=0;i<N;i++){const b=document.createElement('button');b.type='button';b.innerHTML='<span class="bh" style="--h:'+((DAYS[i].h||0)/hMax).toFixed(3)+'"></span><i>'+(i+1)+'</i>';b.setAttribute('aria-label','Tag '+(i+1)+', '+KINDNAME[DAYS[i].kind]+': '+DAYS[i].w+', '+DAYS[i].t);b.title=KINDNAME[DAYS[i].kind]+': '+DAYS[i].w+(DAYS[i].h?', '+String(DAYS[i].h).replace('.',',')+' Std. Transfer':'');b.onclick=()=>go(i,true);line.appendChild(b);btns.push(b)}
btns.forEach((b,i)=>b.classList.add('k-'+DAYS[i].kind));
const stayEls=STAYS.map(s=>{const e=document.createElement('div');e.className='stay';e.textContent=s[0];e.title=s[3];e.style.gridColumn=s[1]+' / '+(s[2]+1);$('stays').appendChild(e);return e});

const me=$('me');
// --- transitions.dev-Rezepte: Zahl, Textwechsel, gleitende Markierung
let dayNo=1,started=false;
function setNumber(next){const num=$('dNum'),prev=String(dayNo),str=String(next),same=prev.length===str.length;
 num.style.setProperty('--subtle-dir',next>=dayNo?'1':'-1');num.classList.remove('is-animating');num.replaceChildren();
 [...str].forEach((ch,i)=>{if(same&&prev[i]===ch){num.append(ch);return}
  const slot=document.createElement('span');slot.className='t-subtle-slot';
  if(same){const old=document.createElement('span');old.className='t-subtle-old';old.setAttribute('aria-hidden','true');old.textContent=prev[i];slot.appendChild(old)}
  const fresh=document.createElement('span');fresh.className='t-subtle-new';fresh.textContent=ch;slot.appendChild(fresh);num.appendChild(slot)});
 dayNo=next;void num.offsetHeight;num.classList.add('is-animating')}
const pill=line.querySelector('.t-tabs-pill');
function movePill(animate){const b=cur<N?btns[cur]:null;pill.style.opacity=b?1:0;if(!b)return;
 const set=()=>{pill.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;pill.style.width=b.offsetWidth+'px';pill.style.height=b.offsetHeight+'px'};
 if(animate)set();else{const p=pill.style.transition;pill.style.transition='none';set();void pill.offsetWidth;pill.style.transition=p}}
document.addEventListener('touchstart',()=>{},{passive:true});

const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Von selbst abspielen nur beim ersten Öffnen auf diesem Gerät, danach nur auf Knopfdruck
let seen=false;try{const k='dptravel-gesehen-'+T.slug;seen=!!localStorage.getItem(k);localStorage.setItem(k,'1')}catch(err){}
let cur=0,playing=!reduce&&!seen,e=0,last=0,vbFrom=OVER.slice(),vbNow=OVER.slice();
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const clamp=t=>Math.max(0,Math.min(1,t));
const dur=d=>d.fin?3200:d.path?7800:5400;
// Kamerafahrt nach van Wijk und Nuij: bei weiten Wegen erst aufziehen, dann wieder heranfahren
const RHO=1.25,ASP=700/960;
function flight(a,b){const x0=a[0]+a[2]/2,y0=a[1]+a[3]/2,w0=a[2],x1=b[0]+b[2]/2,y1=b[1]+b[3]/2,w1=b[2],dx=x1-x0,dy=y1-y0,d2=dx*dx+dy*dy,r2=RHO*RHO,r4=r2*r2;let f,S;
 if(d2<1e-9){S=Math.abs(Math.log(w1/w0))/RHO;f=t=>[x0+t*dx,y0+t*dy,w0*Math.pow(w1/w0,t)]}
 else{const d1=Math.sqrt(d2),b0=(w1*w1-w0*w0+r4*d2)/(2*w0*r2*d1),b1=(w1*w1-w0*w0-r4*d2)/(2*w1*r2*d1),q0=Math.log(Math.sqrt(b0*b0+1)-b0),q1=Math.log(Math.sqrt(b1*b1+1)-b1);S=(q1-q0)/RHO;
  f=t=>{const s=t*S,c=Math.cosh(q0),u=w0/(r2*d1)*(c*Math.tanh(RHO*s+q0)-Math.sinh(q0));return [x0+u*dx,y0+u*dy,w0*c/Math.cosh(RHO*s+q0)]}}
 f.ms=Math.max(1400,Math.min(2600,900+S*650));return f}
let cam=flight(OVER,OVER);
const aim=from=>{vbFrom=from.slice();cam=flight(vbFrom,DAYS[cur].vb)};
const FOLLOW=.42,TIGHT=.16;

const miniBox=document.querySelector('.mini');let boxW=0,boxH=0,miniK=0;
const measure=()=>{boxW=svg.clientWidth||960;boxH=svg.clientHeight||700;
 // Maßstab der Übersichtskarte: Pixel je Karteneinheit. Ist sie ausgeblendet, bleibt der letzte Wert.
 const k=miniBox.clientWidth/OVER[2];if(k&&k!==miniK){miniK=k;miniBox.style.setProperty('--mk',k+'px');putDot()}};
// Die Marke liegt als eigenes Element über der Karte. So pulsiert sie, ohne dass der Browser die Karte neu zeichnet.
let mePos=null;const mDot=$('mDot'),mView=$('mView');
const px=v=>v.toFixed(2)+'px';
function putDot(){if(mePos)mDot.style.transform='translate('+px((mePos[0]-OVER[0])*miniK)+','+px((mePos[1]-OVER[1])*miniK)+')'}
function putMe(){if(!mePos)return;const v=vbNow,k=Math.max(boxW/v[2],boxH/v[3]);
 me.style.transform='translate('+((mePos[0]-v[0]-v[2]/2)*k+boxW/2).toFixed(2)+'px,'+((mePos[1]-v[1]-v[3]/2)*k+boxH/2).toFixed(2)+'px)'}
function setVB(v){if(!boxW)measure();vbNow=v;svg.setAttribute('viewBox',v.join(' '));
 const s=Math.min(v[2]/boxW,v[3]/boxH);svg.style.setProperty('--s',s);trimDots(v,s);svg.classList.toggle('zoomed',v[2]<OVER[2]*.5);
 const r=mView.style;r.display=v[2]>OVER[2]*.8?'none':'';r.width=px((v[2]+7)*miniK);r.height=px((v[3]+7)*miniK);r.transform='translate('+px((v[0]-OVER[0]-3.5)*miniK)+','+px((v[1]-OVER[1]-3.5)*miniK)+')';putMe()}
// Punktlinie der Vorschau: ganz nah herangezoomt bestünde eine lange Strecke aus Zehntausenden Punkten, die der Browser in jedem Bild
// zeichnet, obwohl fast alle außerhalb liegen. Dann bekommt er nur das sichtbare Stück, die Punkte darin liegen unverändert.
function trimDots(v,s){DAYS.forEach(({dots:q})=>{if(!q)return;const cut=q.len/(8*s)>600;if(!cut&&!q.cut)return;
 if(cut){q.fine??=pathOf(q.d,null,400);if(!q.fine.within)return;q.g.setAttribute('d',q.fine.within(v,8*s))}else q.g.setAttribute('d',q.d);q.cut=cut})}
// Am Handy zeigt die Tageskarte zuerst drei Punkte; der Schalter darunter blendet die übrigen ein
function moreBtn(n,open){const b=$('dMore');if(!b)return;$('day').classList.toggle('all',!!open);b.hidden=n<=3;b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Weniger zeigen':'Alle '+n+' Punkte zeigen'}
// Ortsnamen, die im Tagesausschnitt über den Kartenrand liefen, stehen auf der anderen Seite ihres Punkts (am Handy sind die Namen im Verhältnis zur Karte groß)
function fitLabels(d){if(!boxW)measure();const v=d.vb,k=v[2]/boxW;
 for(const key in PL){const p=PL[key],ts=p.g.querySelectorAll('text');if(!ts.length)continue;let side=p.side;
  if(p.xy[0]>v[0]&&p.xy[0]<v[0]+v[2]&&p.xy[1]>v[1]&&p.xy[1]<v[1]+v[3]){let w=0;ts.forEach(t=>{w=Math.max(w,t.getComputedTextLength())});const need=(16+w)*k;
   const fitR=p.xy[0]+need<v[0]+v[2],fitL=p.xy[0]-need>v[0];if(side>0&&!fitR&&fitL)side=-1;else if(side<0&&!fitL&&fitR)side=1;else if(!fitL&&!fitR)side=p.xy[0]-v[0]>v[0]+v[2]-p.xy[0]?-1:1}
  if(p.shown===side)continue;p.shown=side;ts.forEach(t=>{t.setAttribute('x',side*Math.abs(+t.getAttribute('x')));t.setAttribute('text-anchor',side>0?'start':'end')})}
 // Überdecken sich zwei Namen, bleibt der wichtigere stehen: Orte des Tages, dann Unterkünfte, dann die übrigen. Der Punkt des anderen Orts bleibt sichtbar
 const rank=p=>{const c=p.g.classList;return c.contains('now')?3:c.contains('hotel')?2:c.contains('minor')?0:1},zoom=v[2]<OVER[2]*.5,set=[];
 Object.values(PL).sort((a,b)=>rank(b)-rank(a)).forEach(p=>{const t=p.g.querySelector('text');if(!t)return;const now=p.g.classList.contains('now');p.g.classList.remove('tight');
  if(!zoom&&!now&&p.g.classList.contains('minor'))return;
  const s=p.shown,w=p.n.length*(now?8.6:7),x=(p.xy[0]-v[0])/k+s*(now?24:10),y=(p.xy[1]-v[1])/k+(p.dy||0),b=[s>0?x:x-w,s>0?x+w:x,y];
  if(set.some(q=>b[0]<q[1]&&b[1]>q[0]&&Math.abs(b[2]-q[2])<14))p.g.classList.add('tight');else set.push(b)})}
function panel(i){const d=DAYS[i],n=i+1,st=d.fin?null:stayOf(n);
 setNumber(d.fin?N:n);$('dOf').textContent=d.fin?T.finOf:'von '+N+' Tagen';
 $('dTitle').textContent=d.t;$('dWhere').textContent=d.w;$('dLand').textContent=d.land;
 const ul=$('dList');ul.classList.remove('is-shown');ul.innerHTML='';d.li.forEach((it,k)=>{const li=document.createElement('li');li.className='t-stagger-line '+it.k;li.style.setProperty('--i',k);li.textContent=it.t;
  if(it.k==='opt'){const bd=document.createElement('span');bd.className='badge';bd.textContent='optional';li.append(' ',bd)}ul.appendChild(li)});void ul.offsetHeight;ul.classList.add('is-shown');moreBtn(d.li.length);
 const tg=$('dTags');tg.innerHTML='';(d.tags||[]).forEach(x=>{const li=document.createElement('li');li.textContent=x;if(x==='lange Fahrt')li.className='warn';tg.appendChild(li)});
 const nights=st?(st[2]>st[1]?'Nacht\u00a0'+(n-st[1]+1)+'\u00a0von\u00a0'+(st[2]-st[1]+1):'1\u00a0Nacht'):'';
 const lastDay=n===N,noStay=lastDay?T.lastNight:'unterwegs';
 const ds=$('dStay');ds.textContent='';
 if(d.fin||!st)ds.textContent=d.fin?d.stay:noStay;
 else{if(st[4]){const a=document.createElement('a');a.href=st[4];a.target='_blank';a.rel='noopener';a.textContent=st[3];ds.append(a)}else ds.append(st[3]);ds.append(', '+nights);if(st[5]){const g=document.createElement('span');g.className='g';g.textContent=st[5];ds.append(' ',g)}}
 $('dMove').textContent=d.mv;$('dMeal').textContent=d.meal;
 $('live').textContent=d.fin?d.w+': '+d.t:'Tag '+n+': '+d.w;

 pNow=-1;btns.forEach((b,j)=>{b.classList.toggle('past',j<i);b.style.removeProperty('--p');if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 STAYS.forEach((s,j)=>stayEls[j].classList.toggle('on',!d.fin&&n>=s[1]&&n<=s[2]));
 $('all').setAttribute('aria-pressed',d.fin?'true':'false');
 const seen=new Set([DAYS[0].at]);for(let j=0;j<=i;j++)DAYS[j].on.forEach(k=>seen.add(k));
 for(const k in PL){PL[k].g.classList.toggle('seen',seen.has(k));PL[k].g.classList.toggle('now',!d.fin&&(d.on.includes(k)||k===d.at))}
 DAYS.forEach((x,j)=>{if(!x.path)return;x.path.classList.toggle('done',j<i);x.path.style.strokeDasharray=j<i?(x.len+' 0'):('0 '+(x.len+10))});
 const ns=d.fin?null:newStay(n);STAYS.forEach(x=>{if(x.place)PL[x.place].g.classList.remove('arrive','hotel')});STAYS.forEach(x=>{if(x.place&&(d.fin||n>=x[1]))PL[x.place].g.classList.add('hotel')});
 if(ns){const nn=ns[2]-ns[1]+1;PL[ns.place].note.textContent=(/schiff/i.test(ns[3])?'Schiff':/zug/i.test(ns[3])?'Zug':'Hotel')+' · '+nn+(nn>1?'\u00a0Nächte':'\u00a0Nacht');PL[ns.place].g.classList.add('arrive')}
 d.arr=ns?ns.place:null;$('dStay').previousElementSibling.textContent=ns?'Neue Unterkunft':'Unterkunft';
 if(d.pass)d.pass.forEach(q=>{q.on=null});me.style.removeProperty('--lift');
 svg.classList.toggle('final',!!d.fin);me.style.display=mDot.style.display=d.fin?'none':'';
 document.querySelector('.mini').style.display=d.fin?'none':'';
 fitLabels(d);drawSights(d);
}
// Wahrzeichen des Tages: stehen über ihrem Ort und zeichnen sich, sobald die Route ihn erreicht, an Tagen ohne Strecke nach der Kamerafahrt
let sights=[];
function drawSights(d){sights.forEach(g=>g.remove());sights=[];const end=d.route?d.route[d.route.length-1]:d.fly?d.fly[1]:d.at;
 Object.entries(d.sights||{}).forEach(([k,name],i)=>{const p=PL[k],g=el('g',{class:'sight',transform:'translate(0 '+(k===d.at||k===end?-25:-13)+')'+(d.fin?'':k===d.at||k===end?' scale(1.12)':' scale(1.3)'),style:'--d:'+(d.path?120:900+i*500)+'ms'});
  T.drawings[name].forEach((q,j)=>el('path',{d:q,pathLength:1,style:'--j:'+j},g));p.g.firstChild.appendChild(g);sights.push(g)});
 if(sights.length){void svg.getBoundingClientRect();sights.forEach(g=>{getComputedStyle(g.firstChild).opacity;g.classList.add('on')})}}
// Dunkelheit der Karte beim Fortschritt r, in Zwanzigsteln, damit nicht jedes Bild neue Farben rechnet
let nightNow=-1;const mapbox=svg.parentElement;
function setNight(d,r){let v=0;const q=d.night;if(q){v=q[q.length-1][1];for(let i=1;i<q.length;i++)if(r<=q[i][0]){const a=q[i-1],b=q[i];v=a[1]+(b[1]-a[1])*clamp((r-a[0])/(b[0]-a[0]));break}}
 v=Math.round(v*20)/20;if(v!==nightNow){nightNow=v;mapbox.style.setProperty('--night',v)}}
function ping(g){const c=el('circle',{class:'ping',r:5},g.firstChild);
 const a=c.animate([{transform:'scale(1)',opacity:.9},{transform:'scale(4.6)',opacity:0}],{duration:500,easing:'cubic-bezier(0.22,1,0.36,1)'});a.onfinish=a.oncancel=()=>c.remove()}
function frame(i,t){const d=DAYS[i];
 const lead=i===0?900:0,k=ease(clamp((t-lead)/cam.ms)),v=cam(k);let pos=null,r=1;
 if(!d.fin){
  if(d.path){r=ease(clamp((t-1200)/4000));const L=d.len*r;d.path.style.strokeDasharray=L+' '+(d.len+10);pos=d.m.at(L);
   d.pass.forEach(q=>{const on=L>=q.l-.5;if(on===q.on)return;if(q.on===false&&playing&&!reduce)ping(q.g);q.on=on;q.g.classList.toggle('now',on);if(!q.old)q.g.classList.toggle('seen',on);if(q.k===d.arr)q.g.classList.toggle('arrive',on)});
   // Flug: die Marke hebt ab und setzt wieder auf
   if(d.fly){const end=d.modes[1]?d.modes[1].l:d.len;me.style.setProperty('--lift',(L<end?1+.28*Math.sin(Math.PI*L/end):1).toFixed(3))}
   setIcon(iconAt(d,L,r))}
  else{pos=PL[d.at].xy;setIcon(d.icon)}
  mePos=pos;putDot();setNight(d,d.path?r:clamp(t/dur(d)));
  // Fortschritt im Tagesknopf in halben Prozentschritten: feiner als ein Pixel, aber nur ein Bruchteil der Stiländerungen
  const p=Math.round(clamp(t/dur(d))*200)/200;if(p!==pNow){pNow=p;btns[i].style.setProperty('--p',p)}}
 if(d.fin)setNight(d,1);
 // Die Kamera fährt mit: unterwegs näher an der Marke, zur Ankunft gibt sie den ganzen Tagesausschnitt frei
 if(d.path&&pos){const w=k*(1-ease(clamp((r-.55)/.45))),tv=d.vb;v[0]+=(pos[0]-tv[0]-tv[2]/2)*FOLLOW*w;v[1]+=(pos[1]-tv[1]-tv[3]/2)*FOLLOW*w;v[2]*=1-TIGHT*w}
 const nv=[v[0]-v[2]/2,v[1]-v[2]*ASP/2,v[2],v[2]*ASP];
 if(nv.some((a,n)=>Math.abs(a-vbNow[n])>1e-3))setVB(nv);else putMe();
}
// Tageswechsel als View Transition: die Karte gleitet in Blätterrichtung, die Karte dahinter läuft live weiter
function change(update,dir){
 if(!started||reduce||!document.startViewTransition){update();return}
 try{document.startViewTransition({update,types:[dir]}).ready.catch(()=>{})}catch{try{document.startViewTransition(update)}catch{update()}}}
function go(i,jump){const from=cur,to=Math.max(0,Math.min(FIN,i));if(started&&to===from&&jump)return;if(jump&&started&&playing)setPlay(false);cur=to;
 if(jump&&!playing){e=dur(DAYS[cur]);aim(DAYS[cur].vb)}else{e=0;aim(vbNow)}
 change(()=>{panel(cur);frame(cur,e)},cur>=from?'forward':'backward');
 movePill(started);label();$('prev').disabled=cur===0;$('next').disabled=cur===FIN;started=true}
function label(){$('play').textContent=playing?'Pause':cur===FIN?'Nochmal von vorn':'Abspielen'}
function setPlay(p){playing=p;label();run()}
// Die Bildschleife läuft nur beim Abspielen. Steht die Reise, hat der Browser nichts zu tun.
let looping=false;
function run(){if(playing&&!looping){looping=true;last=0;requestAnimationFrame(tick)}}
function tick(now){const dt=last?Math.min(100,now-last):0;last=now;
 if(playing){e+=dt;const d=DAYS[cur];
  if(e>=dur(d)){frame(cur,dur(d));if(cur<FIN)go(cur+1);else setPlay(false)}
  else frame(cur,e)}
 if(playing)requestAnimationFrame(tick);else looping=false}

$('play').onclick=()=>{if(!playing&&cur===FIN){playing=true;go(0);run()}else{if(!playing&&e>=dur(DAYS[cur])){e=0;aim(vbNow)}setPlay(!playing)}};
$('prev').onclick=()=>go(cur-1,true);
$('next').onclick=()=>go(cur+1,true);
$('all').onclick=()=>{setPlay(false);go(FIN,true)};
// Präsentation: Bühne im Vollbild, von Tag 1 an abgespielt. Erlaubt der Browser kein Vollbild (eingebettete Seite), liegt sie als Popover über der Seite.
const stage=document.querySelector('.stage'),showBtn=$('show');
function showing(on){stage.classList.toggle('show',on);showBtn.textContent=on?'Beenden':'Präsentieren';showBtn.setAttribute('aria-pressed',on?'true':'false');measure();setVB(vbNow);fitLabels(DAYS[cur]);movePill(false)}
function endShow(){if(!stage.classList.contains('show'))return;if(document.fullscreenElement===stage)document.exitFullscreen();if(stage.hasAttribute('popover')){try{stage.hidePopover()}catch{}stage.removeAttribute('popover')}showing(false);showBtn.focus({preventScroll:true})}
async function startShow(){try{await stage.requestFullscreen()}catch{if(stage.showPopover){stage.setAttribute('popover','manual');try{stage.showPopover()}catch{stage.removeAttribute('popover')}}}
 showing(true);playing=!reduce;go(0);if(reduce){e=dur(DAYS[0]);aim(DAYS[0].vb);frame(0,e)}run();label()}
showBtn.onclick=()=>stage.classList.contains('show')?endShow():startShow();
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)endShow()});
// Esc zuerst: beendet die Präsentation auch, wenn gerade ein Link den Fokus hat
addEventListener('keydown',ev=>{if(ev.key==='Escape'){endShow();return}
 if(ev.altKey||ev.ctrlKey||ev.metaKey||(ev.target.closest&&ev.target.closest('a,input,textarea,select')))return;
 if(ev.key==='p'||ev.key==='P'){showBtn.click();return}
 const onCtl=ev.target.closest&&ev.target.closest('button,summary,[role=switch]');
 if(ev.key==='ArrowRight'){go(cur+1,true);ev.preventDefault()}
 else if(ev.key==='ArrowLeft'){go(cur-1,true);ev.preventDefault()}
 else if(ev.key===' '&&!onCtl){$('play').click();ev.preventDefault()}});
addEventListener('resize',()=>{measure();setVB(vbNow);movePill(false)});
// Zeitleiste ziehen: mit Maus oder Finger stufenlos durch die Reise fahren
let scrub=null,scrubbed=false;
function scrubTo(x,y){const R=scrub.R||(scrub.R=btns.map(b=>b.getBoundingClientRect()));
 // nächster Knopf, die Zeile zählt vor der Spalte (am Handy bricht die Zeitleiste um)
 let i=0,bd=1e9;R.forEach((q,j)=>{const dd=Math.max(q.top-y,0,y-q.bottom)*1e4+Math.max(q.left-x,0,x-q.right);if(dd<bd){bd=dd;i=j}});
 const q=R[i],f=reduce?1:clamp((x-q.left)/q.width);
 if(i!==cur||!scrub.aimed){cur=i;aim(i>0?DAYS[i-1].vb:OVER);scrub.aimed=true;panel(cur);movePill(false);$('prev').disabled=cur===0;$('next').disabled=false}
 e=f*dur(DAYS[cur]);frame(cur,e)}
line.addEventListener('pointerdown',ev=>{if(ev.button)return;scrub={x:ev.clientX,id:ev.pointerId,on:false,aimed:false}});
line.addEventListener('pointermove',ev=>{if(!scrub||ev.pointerId!==scrub.id)return;
 if(!scrub.on){if(Math.abs(ev.clientX-scrub.x)<8)return;scrub.on=true;try{line.setPointerCapture(ev.pointerId)}catch{}setPlay(false);line.classList.add('scrubbing')}
 scrubTo(ev.clientX,ev.clientY)});
const scrubEnd=ev=>{if(!scrub||ev.pointerId!==scrub.id)return;if(scrub.on){scrubbed=true;setTimeout(()=>{scrubbed=false},0);line.classList.remove('scrubbing');label()}scrub=null};
line.addEventListener('pointerup',scrubEnd);line.addEventListener('pointercancel',scrubEnd);
line.addEventListener('click',ev=>{if(scrubbed){ev.stopPropagation();ev.preventDefault()}},true);
// Preisrechner
const calc=$('calc');
if(calc&&T.calc){const F=T.calc.flight,P=T.calc.P,B=T.calc.bands,eur=Party.eur,cols=T.calc.prices[0].length;let carried=null;
 // Reisegruppe aus dem Vergleich übernehmen, falls dort eine gewählt wurde; das Alter der Kinder bleibt für die Hinweise erhalten
 try{const st=JSON.parse(localStorage.getItem('dptravel-party'));if(st&&Array.isArray(st.ages)){const low=B.reduce((a,b)=>b.lo<a.lo?b:a),hi=Math.max(...B.map(b=>b.hi)),n=Array(cols).fill(0),ages=st.ages.map(Number);
  ages.forEach(a=>{n[a>hi?0:(B.find(b=>a>=b.lo&&a<=b.hi)||low).col]++});const adults=Math.max(0,Math.min(9-n[0],Math.round(+st.adults||0)));n[0]+=adults;
  n.forEach((v,i)=>{$('calcN'+i).value=v});carried={n,adults,ages}}}catch{}
 // Ohne übernommene Gruppe gilt die Startgruppe mit dem Alter der Kinder
 if(!carried)carried=T.calc.start;
 // Endpreis über dem Rechner: dieselbe Gruppe, aber immer die Reisezeit des Flugtermins
 const num=v=>v.toLocaleString('de-DE'),end=(people,adults,ages,same)=>{if(!F||!$('endTotal'))return;
  const q=people?Party.quote(Object.assign({},P,{season:F.season}),adults,ages):{ok:false,why:'Bitte Personen eintragen'},set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
  $('endWho').textContent=!people?q.why:!q.ok?'für '+people+(people===1?' Person':' Personen')+': '+q.why:'für '+(same?Party.label(adults,ages):people+(people===1?' Person':' Personen'));
  // Kurzfassung: dieselben Zahlen, Balken im Verhältnis zum größten Posten
  const kz=v=>{const m=Math.max(...v.map(x=>x||0),1);['kTrip','kFl','kX'].forEach((id,i)=>{const e=$(id);if(!e)return;e.querySelector('b').textContent=v[i]===null?'–':eur(v[i]);e.style.setProperty('--w',v[i]===null?0:(v[i]/m).toFixed(3))})};
  set('kWho',$('endWho').textContent);
  if(!q.ok){for(const id of ['endTotal','endTrip','endFl','endSum','endX','endAll','endFast','kTotal'])set(id,'–');kz([null,null,null]);return}
  const r=q.est||q.flEst?'rund ':'',x=q.extras||0;
  set('endTotal',r+eur(q.trip+q.cheap+x));set('endTrip',num(q.trip));set('endFl',num(q.cheap));set('endSum',num(q.trip+q.cheap));set('endX',num(x));set('endAll',num(q.trip+q.cheap+x));
  set('kTotal',r+eur(q.trip+q.cheap+x));kz([q.trip,q.cheap,x]);set('endXn',x?people+' × '+eur(P.extras.visa)+', ':'');set('endFast',r+eur(q.trip+q.fast+x))};
 const cnt=i=>Math.max(0,Math.min(9,Math.round(+$('calcN'+i).value||0)));
 // Gerechnet wird mit party.js wie im Vergleich. Die Felder nennen nur die Altersstufe: ohne übernommenes Alter zählt das jüngste der Stufe.
 const upd=()=>{const si=P.rows[+$('calcSeason').value]?+$('calcSeason').value:0,n=Array.from({length:cols},(_,i)=>cnt(i)),people=n.reduce((a,v)=>a+v,0);
  const same=carried&&carried.n.every((v,i)=>v===n[i]),adults=same?carried.adults:n[0],ages=same?carried.ages:[].concat(...B.map(b=>Array(n[b.col]).fill(b.lo)));
  const q=Party.quote(Object.assign({},P,{season:si}),adults,ages),fl=$('calcFlight');
  end(people,adults,ages,same);
  if(!people||!q.ok){$('calcTotal').textContent=people?'–':eur(0);$('calcNote').textContent=people?q.why:'Bitte Personen eintragen';if(fl)fl.hidden=true;return}
  $('calcTotal').textContent=(q.est?'rund ':'')+eur(q.trip);
  $('calcNote').textContent='für '+people+(people===1?' Person':' Personen')+', ohne Flüge und optionale Ausflüge.'+(q.notes.length?(q.est?' Geschätzt: ':' Hinweis: ')+q.notes.join('; ')+'.':'');
  if(F&&fl){fl.hidden=false;const r=q.est||q.flEst?'rund ':'';
   fl.textContent='Mit Flug ab '+F.from+', '+F.dates+': '+r+eur(q.trip+q.cheap)+' mit dem günstigsten Flug ('+eur(q.cheap)+') oder '+r+eur(q.trip+q.fast)+' mit dem schnellsten ('+eur(q.fast)+').'+
    (q.flEst?' Der Flugpreis ist aus der Suche für '+F.adults+' Erwachsene + '+F.children+' Kind (2 bis 11 Jahre) je Sitz hochgerechnet, also geschätzt.':'')+(si!==F.season?' Der Flugtermin liegt in der Reisezeit '+T.calc.seasons[F.season]+'.':'')}};
 calc.addEventListener('input',upd);
 // Eingaben außerhalb von 0 bis 9 beim Verlassen des Feldes sichtbar berichtigen
 calc.addEventListener('change',ev=>{const m=/^calcN(\d+)$/.exec(ev.target.id);if(m)ev.target.value=cnt(+m[1])});upd()}
// Drucken: Gesamtroute zeigen und alles aufklappen; danach zurück zum Tag und zu den Abschnitten von vorher
let printed=null;addEventListener('afterprint',()=>{if(!printed)return;const {day,shut}=printed;printed=null;shut.forEach(d=>{d.open=false});if(day!==FIN)go(day,true)});
addEventListener('beforeprint',()=>{const shut=[...document.querySelectorAll('details:not([open])')];printed=printed||{day:cur,shut};shut.forEach(d=>{d.open=true});playing=false;cur=FIN;e=dur(DAYS[FIN]);aim(DAYS[FIN].vb);panel(FIN);frame(FIN,e);movePill(false);label()});
if(self.ResizeObserver){new ResizeObserver(()=>movePill(false)).observe(line);const ro=new ResizeObserver(()=>{measure();setVB(vbNow)});ro.observe(svg);ro.observe(miniBox)}

// Schalter der Tageskarte und Sprünge in eingeklappte Abschnitte: der Abschnitt klappt auf, bevor die Seite hinrollt
{const b=$('dMore');if(b){b.onclick=()=>moreBtn(DAYS[cur].li.length,!$('day').classList.contains('all'));moreBtn(DAYS[cur].li.length)}
 // Akkordeon (transitions.dev): Die Höhe des Abschnitts gleitet auf und zu, der Pfeil dreht per CSS. Ohne Bewegung klappt details wie gewohnt.
 document.querySelectorAll('.fold>summary').forEach(sm=>{const d=sm.parentElement,b=d.querySelector('.fbody');let an=null;
  sm.addEventListener('click',ev=>{if(reduce||!b||!b.animate)return;ev.preventDefault();if(an)an.cancel();
   const opening=!d.open||d.classList.contains('closing'),from=d.open?b.offsetHeight:0;d.classList.toggle('closing',!opening);if(opening)d.open=true;
   b.style.overflow='hidden';an=b.animate({height:[from+'px',(opening?b.scrollHeight:0)+'px'],opacity:opening?[from?1:0,1]:[1,0]},{duration:250,easing:'cubic-bezier(0.22,1,0.36,1)'});
   an.onfinish=()=>{an=null;b.style.overflow='';if(!opening){d.open=false;d.classList.remove('closing')}}})});
 // Balken der Kurzfassung wachsen nacheinander, sobald sie in den Blick kommen (gestaffelt wie die Punkte der Tageskarte)
 {const kz=document.querySelector('.kurz');if(kz&&!reduce&&self.IntersectionObserver){kz.querySelectorAll('.kpost li').forEach((li,i)=>li.style.setProperty('--i',i));kz.classList.add('pre');
   const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){kz.classList.remove('pre');io.disconnect()}},{threshold:.15});io.observe(kz);addEventListener('beforeprint',()=>kz.classList.remove('pre'))}}
 const openAt=()=>{const t=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(t&&t.tagName==='DETAILS'){t.open=true;t.scrollIntoView({block:'start'})}};
 addEventListener('hashchange',openAt);openAt();
 document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(t&&t.tagName==='DETAILS'){ev.preventDefault();t.open=true;t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}})}
setVB(OVER);go(0,true);run();
})();

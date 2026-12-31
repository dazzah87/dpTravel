// Preise für eine frei wählbare Reisegruppe. Läuft beim Bauen (Node) und unverändert im Browser.
// P je Reise: {name, rows (Preise je Reisezeit, Spalte 0 = Erwachsene), bands [{lo,hi,col,label}],
//   minAge, hardMin, season, seasonLabel, fl {cheap,fast,legs}, searched {adults,children},
//   extras {visa (Euro je Person)}: feste Nebenkosten für Einreise und Visa, nur im Vergleich}
(function(root){
const eur=n=>n.toLocaleString('de-DE')+'\u00a0€';
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a[a.length-1];
const label=(adults,ages)=>adults+(adults===1?' Erwachsener':' Erwachsene')+(ages.length?' + '+ages.length+(ages.length===1?' Kind':' Kinder')+' ('+list(ages.map(String))+' J.)':'');
// Preis einer Reise: Reisepreis je Altersstufe, Flug je Sitz aus der Flugsuche hochgerechnet
function quote(P,adults,ages){
  const notes=[],note=s=>{if(!notes.includes(s))notes.push(s)};
  const young=ages.some(a=>a<P.minAge);
  if(young&&P.hardMin)return {ok:false,why:'nicht buchbar, Reise ab '+P.minAge+' Jahren',notes};
  if(young)note('vom Anbieter erst ab '+P.minAge+' Jahren empfohlen');
  const low=P.bands.reduce((a,b)=>b.lo<a.lo?b:a),hi=Math.max(...P.bands.map(b=>b.hi));
  let est=false,kids=0;
  const cols=ages.map(a=>{if(a>hi){note('ab '+(hi+1)+' Jahren zum Erwachsenenpreis');return 0}
    kids++;const b=P.bands.find(b=>a>=b.lo&&a<=b.hi);if(b)return b.col;
    est=true;note('kein Preis für Kinder unter '+low.lo+' Jahren genannt, gerechnet mit dem Preis für '+low.label);return low.col});
  if(kids>1||(kids&&adults<2)){est=true;note('Kinderpreise gelten im Zimmer mit zwei Vollzahlern, für diese Gruppe beim Anbieter nachfragen')}
  if(adults%2){est=true;note('Preis je Person im Doppelzimmer, Einzelzimmer oder drittes Bett beim Anbieter nachfragen')}
  const sum=r=>adults*r[0]+cols.reduce((s,c)=>s+r[c],0);
  const out={ok:true,est,min:Math.min(...P.rows.map(sum)),trip:sum(P.rows[P.season]),notes};
  if(P.fl){const s=P.searched,seats=adults+ages.length,per=k=>Math.round(P.fl[k]/(s.adults+s.children)*seats);
    out.flEst=!(adults===s.adults&&ages.length===s.children&&ages.every(a=>a<=11));
    out.cheap=per('cheap');out.fast=per('fast')}
  // Feste Nebenkosten: Einreise und Visa je Person, auch je Kind
  if(P.extras&&P.fl)out.extras=P.extras.visa*(adults+ages.length);
  return out}
// Alles, was sich im Vergleich mit der Reisegruppe ändert: Zellen, Vorteil je Zeile, Einordnung, Hinweise
function view(Ps,adults,ages){
  const Q=Ps.map(P=>quote(P,adults,ages)),hasFl=Ps.every(P=>P.fl);
  const mark=e=>e?' <span class="est">geschätzt</span>':'';
  const cell=(fn,e,extra,pre)=>Q.map((q,i)=>!q.ok?q.why:(pre||'')+eur(fn(q))+mark(e(q))+(extra?extra(i):''));
  const win=fn=>{const v=Q.map(q=>q.ok?fn(q):Infinity),b=Math.min(...v);return isFinite(b)&&v.filter(x=>x===b).length===1?v.indexOf(b):-1};
  const defs={family:[q=>q.min,q=>q.est]};
  if(hasFl)Object.assign(defs,{trip:[q=>q.trip,q=>q.est,i=>'<span class="legs">Saison '+Ps[i].seasonLabel+'</span>'],
    cheap:[q=>q.cheap,q=>q.flEst,i=>'<span class="legs">'+Ps[i].fl.legs.cheap+'</span>'],cheapTotal:[q=>q.trip+q.cheap,q=>q.est||q.flEst],
    fast:[q=>q.fast,q=>q.flEst,i=>'<span class="legs">'+Ps[i].fl.legs.fast+'</span>'],fastTotal:[q=>q.trip+q.fast,q=>q.est||q.flEst]});
  // Einreise und Visa: eigene Zeile unter dem Endpreis, fester Betrag je Person; darunter die Summe aus Endpreis und diesem Betrag
  if(hasFl&&Ps.every(P=>P.extras))Object.assign(defs,{extras:[q=>q.extras,()=>false,i=>'<span class="legs">'+(Ps[i].extras.visa?(adults+ages.length)+' × '+eur(Ps[i].extras.visa)+(Ps[i].extras.what?', ':''):'')+(Ps[i].extras.what||'')+'</span>'],
    withExtras:[q=>q.trip+q.cheap+q.extras,q=>q.est||q.flEst]});
  const rows={},wins={},verdict={},vals={};
  // vals: der Betrag je Reise als Zahl (null = nicht buchbar), für Vergleiche über die Spalten des Vergleichs hinweg
  for(const k in defs){rows[k]=cell(...defs[k]);vals[k]=Q.map(q=>q.ok?defs[k][0](q):null);wins[k]=k==='extras'?-1:win(defs[k][0])}
  const say=(k,text)=>{const i=wins[k];verdict[k]=i<0?'':'<b>'+text+':</b> '+Ps[i].name+' ('+eur(defs[k][0](Q[i]))+' gegenüber '+list(Q.map((q,j)=>j===i?null:q.ok?eur(defs[k][0](q)):'nicht buchbar').filter(Boolean))+')'};
  say('family','Günstiger ohne Flug, günstigste Reisezeit');
  if(hasFl){say('cheapTotal','Günstiger mit dem günstigsten Flug');say('fastTotal','Günstiger mit dem schnellsten Flug')}
  if(defs.withExtras)say('withExtras','Günstiger mit dem günstigsten Flug, Einreise und Visa');
  const s=(Ps[0]||{}).searched,notes=Q.map((q,i)=>q.notes.length?Ps[i].name+': '+q.notes.join('; ')+'.':'').filter(Boolean);
  if(hasFl&&Q.some(q=>q.ok&&q.flEst))notes.push('Flugpreise hochgerechnet: Gesucht wurde für '+s.adults+' Erwachsene + '+s.children+' Kind (2 bis 11 Jahre), daraus der Preis je Sitz mal Zahl der Reisenden. Der echte Preis für diese Gruppe kann abweichen.');
  return {party:label(adults,ages),rows,wins,vals,verdict,notes:notes.join(' ')}}
const api={eur,label,list,quote,view};
if(typeof module!=='undefined')module.exports=api;else root.Party=api;
})(this);

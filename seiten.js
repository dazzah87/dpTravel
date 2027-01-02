// node seiten.js [reise ...]  ->  baut die Reisen und den Vergleich und legt die fertigen Seiten nach export/
// Ohne Angabe: alle Reisen aus trips/. Mit Angabe, z. B. `node seiten.js paris new-york`: nur diese, auch im Vergleich.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const dir=f=>path.join(__dirname,f);
const all=fs.readdirSync(dir('trips')).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)).sort();
const want=process.argv.slice(2),unknown=want.filter(t=>!all.includes(t));
if(unknown.length){console.error('Unbekannte Reise: '+unknown.join(', ')+'\nVorhanden: '+all.join(', '));process.exit(1)}
if(!fs.existsSync(dir('node_modules/topojson-client'))){console.error('Bitte zuerst einmal `npm install` ausführen.');process.exit(1)}
const trips=want.length?want:all;
const run=(...a)=>execFileSync(process.execPath,a,{cwd:__dirname,stdio:'inherit'});
for(const t of trips)run('build.js',t);
run('compare.js',...want);
// Sprechende Dateinamen aus dem Seitentitel, z. B. "New York Trip" -> New-York-Trip.html
const file=title=>title.replace(/[^0-9A-Za-zÄÖÜäöüß]+/g,'-').replace(/^-|-$/g,'')+'.html';
fs.mkdirSync(dir('export'),{recursive:true});
const done=[];
for(const t of trips){const T=require('./trips/'+t+'.js');fs.copyFileSync(dir('out/'+T.slug+'/index.html'),dir('export/'+file(T.title)));done.push(file(T.title))}
fs.copyFileSync(dir('out/vergleich/index.html'),dir('export/Reisevergleich.html'));done.push('Reisevergleich.html');
// Beim vollständigen Bau fliegen Seiten entfernter Reisen aus export/, damit dort nichts Veraltetes liegen bleibt.
if(!want.length)for(const f of fs.readdirSync(dir('export')))if(f.endsWith('.html')&&!done.includes(f)){fs.unlinkSync(dir('export/'+f));console.log('Entfernt, weil die Reise nicht mehr existiert: export/'+f)}
if(want.length)console.warn('\nHinweis: export/Reisevergleich.html zeigt jetzt nur '+trips.join(', ')+'. Vor dem Einchecken `npm run seiten` ohne Angabe laufen lassen.');
console.log('\nFertig. In export/ liegen:\n'+done.map(f=>'  '+f).join('\n')+'\nZum Ansehen export/Reisevergleich.html im Browser öffnen.');

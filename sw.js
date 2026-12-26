/* Odug çevrimdışı önbellek. Hiçbir isteği dışarı göndermez; yalnız uygulamanın kendi dosyalarını saklar.
   Önce uygulamanın kendisi kaydedilir. Sesler arkadan teker teker iner; inmeyen ses bir sonraki açılışta yeniden denenir. */
const AD='odug-v1.5.0';
const PAKETLER=['biyoloji','fizik','kimya','gokyuzu','vucut','dunya'];
const CEKIRDEK=['./','index.html','manifest.webmanifest','css/odug.css','js/odug.js',
 'yazi/baloo-2-latin-700-normal.woff2','yazi/baloo-2-latin-ext-700-normal.woff2',
 'yazi/nunito-latin-400-normal.woff2','yazi/nunito-latin-700-normal.woff2',
 'yazi/nunito-latin-ext-400-normal.woff2','yazi/nunito-latin-ext-700-normal.woff2',
 'js/hangisi_resim.js','js/hangisi_resim2.js','js/hangisi_ses.js','js/hangisi.js','js/ebeveyn.js','js/oneri.js','js/rehber_sorular.js','js/rehber.js','ses/rehber_sesler.js','ses/rehber_sesler2.js','ses/rehber_sesler3.js','ses/secenek_sesler.js','ses/secenek_sesler2.js','ses/secenek_sesler3.js','ses/masal_muzik.js','ses/masal_sesler.js','ses/masal_sesler2.js','ses/masal_sesler3.js','ses/masal_sesler4.js','ses/masal_sesler5.js','ses/masal_sesler6.js','js/masal_metin.js','js/masal.js','js/defter.js','js/derin.js','js/seviye.js','ses/rozet_sesler.js','js/ag.js','js/evren_harita.js','js/evren.js','js/yuzdur.js','js/kucuk.js','js/haftalik.js',
 'ikon/odug-192.png','ikon/odug-512.png','ikon/odug-maskable-512.png']
 .concat(PAKETLER.flatMap(p=>['paketler/'+p+'/paket.js','paketler/'+p+'/ses.js']));

function sesler(){
 self.window=self;
 try{importScripts(...PAKETLER.map(p=>'paketler/'+p+'/ses.js'))}catch(e){return[]}
 const S=self.ODUG_SES||{},liste=new Set();
 for(const p in S){const o=S[p];
  for(const k in (o.deney||{}))(o.deney[k]||[]).forEach(x=>liste.add(x));
  (o.kart||[]).forEach(a=>(a||[]).forEach(x=>liste.add(x)))}
 for(const x of [...liste])if(String(x).startsWith('data:'))liste.delete(x);
 liste.add('ses/hangisi_sesler.js');liste.add('ses/hangisi_sesler2.js');liste.add('ses/yeni_sesler.js');liste.add('ses/yeni_sesler2.js');
 return[...liste]}
const SESLER=sesler();

let dolduruluyor=null;
function doldur(){
 if(dolduruluyor)return dolduruluyor;
 dolduruluyor=caches.open(AD).then(async c=>{
  for(const s of SESLER){
   try{if(await c.match(s))continue;const r=await fetch(s);if(r.ok)await c.put(s,r)}catch(e){}
  }}).finally(()=>{dolduruluyor=null});
 return dolduruluyor}

self.addEventListener('install',e=>e.waitUntil(
 caches.open(AD).then(c=>Promise.all(CEKIRDEK.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok?c.put(u,r):null).catch(()=>null)))).then(()=>self.skipWaiting())));

self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(k=>Promise.all(k.filter(x=>x!==AD).map(x=>caches.delete(x))))
 .then(()=>self.clients.claim()).then(()=>{doldur()})));

self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate')e.waitUntil(doldur());
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(y=>{
  if(y.ok&&y.type==='basic'){const k=y.clone();caches.open(AD).then(c=>c.put(e.request,k))}
  return y})))});

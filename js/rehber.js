/* Odug — "Bar sorar": deneyi açılır pencerelerle adım adım yürütür.
   Bar her soruyu ve her seçeneği sesli okur; çocuk dokunarak (ileride sesiyle) seçer.
   Ses: kayıtlı Bar sesi varsa o, yoksa telefonun kendi içindeki Türkçe ses. İnternete hiçbir şey gitmez. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=id=>{const x=(window.REHBER_SES||{})[id];return x?[x]:[]};
const kis=t=>{const m=String(t).match(/\(([^)]*)\)/);return m?String(t).replace(/\s*\([^)]*\)/,'')+', '+m[1]:t};

/* ---------- konuşma: tek oynatıcı + telefonun yerel sesi ---------- */
const oyn=new Audio();let konNo=0;
function sustur(){konNo++;try{oyn.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}isikSondur()}
function yerelSes(){try{return speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang)&&v.localService)}catch(e){return null}}
/* parcalar: [{metin, ses?(url listesi), isik?(element)}] — sırayla okunur, bitince bitti() */
function konus(parcalar,bitti){sustur();const no=konNo;let i=0;
 const sonraki=()=>{if(no!==konNo)return;isikSondur();if(i>=parcalar.length){bitti&&bitti();return}const p=parcalar[i++];if(p.isik)p.isik.classList.add('okunuyor');
  const listeler=(p.ses||[]).slice();if(!listeler.length&&p.metin){const x=(window.SECENEK_SES||{})[p.metin];if(x)listeler.push(x)}
  const sentez=()=>{let ok=false;const devam=()=>{if(!ok){ok=true;setTimeout(sonraki,180)}};
   const v=yerelSes();if(!v||!p.metin){setTimeout(devam,Math.min(4000,600+String(p.metin||'').length*55));return}
   try{const u=new SpeechSynthesisUtterance(p.metin);u.lang='tr-TR';u.voice=v;u.rate=.9;u.onend=devam;u.onerror=devam;speechSynthesis.speak(u);setTimeout(devam,2500+p.metin.length*120)}catch(e){devam()}};
  const kayit=()=>{if(!listeler.length)return sonraki();oyn.onended=()=>{if(no===konNo)setTimeout(listeler.length?kayit:sonraki,200)};oyn.onerror=()=>{listeler.length=0;sentez()};oyn.src=listeler.shift();
   oyn.play().catch(e=>{if(e&&e.name==='NotAllowedError'){$('#rhTekrar')&&$('#rhTekrar').classList.add('cagir');sustur();return}sentez()})};
  if(listeler.length)kayit();else sentez()};
 sonraki()}
function isikSondur(){document.querySelectorAll('.rh .okunuyor').forEach(x=>x.classList.remove('okunuyor'))}
/* ilk dokunuşta oynatıcıyı aç (telefonlar ancak dokunuşla ses çaldırır) */
function sesiAc(){try{oyn.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';oyn.play().catch(()=>{})}catch(e){}try{speechSynthesis.getVoices()}catch(e){}}

/* ---------- pencere ---------- */
let kapat=null;
function pencere({adim,baslik,metin,secenek=[],dugmeler=[],ses,okunacak,onSoz,onSes,ortaSoz,secildi,izgara,yuz}){
 return new Promise(coz=>{let el=$('#rh');if(!el){el=document.createElement('div');el.id='rh';el.className='rh';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  el.innerHTML=`<div class="rh-kart"><div class="rh-ust"><span class="rh-yuz">${Odug.YUZ(54,undefined,yuz)}</span><div class="rh-adim">${esc(adim||'')}</div><button class="rh-kapat" id="rhKapat" aria-label="Bar sorar'ı kapat, kendim yapacağım">Kendim yapacağım</button></div>
   ${baslik?`<h2 class="rh-baslik">${esc(baslik)}</h2>`:''}${metin?`<p class="rh-metin" id="rhMetin">${esc(metin)}</p>`:''}
   ${secenek.length?`<div class="rh-sec ${izgara?'izgara':''}">${secenek.map((s,i)=>`<button data-i="${i}">${esc(s)}</button>`).join('')}</div>`:''}
   <div class="rh-alt"><button class="rh-tekrar" id="rhTekrar" aria-label="Tekrar dinle"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> Tekrar dinle</button>
   ${dugmeler.map((d,i)=>`<button class="dugme ${i===dugmeler.length-1?'ana':''}" data-d="${i}">${esc(d)}</button>`).join('')}</div></div>`;
  el.hidden=false;document.documentElement.classList.add('rh-acik');
  const sb=[...el.querySelectorAll('.rh-sec button')];
  const oku=()=>{const p=[];if(onSoz||onSes)p.push({metin:onSoz,ses:onSes});if(ortaSoz)p.push({metin:ortaSoz});p.push({metin:okunacak||[baslik,metin].filter(Boolean).join('. '),ses});sb.forEach((b,i)=>p.push({metin:secenek[i],isik:b}));konus(p)};
  const bitir=v=>{sustur();coz(v)};
  el.querySelector('#rhTekrar').onclick=()=>{el.querySelector('#rhTekrar').classList.remove('cagir');oku()};
  el.querySelector('#rhKapat').onclick=()=>{sustur();gizle();coz({kapat:true})};
  sb.forEach(b=>b.onclick=()=>{sb.forEach(x=>x.classList.toggle('on',x===b));if(secildi){sustur();secildi(+b.dataset.i,el).then(v=>coz(v))}else bitir({secim:+b.dataset.i})});
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>bitir({dugme:+b.dataset.d}));
  (el.querySelector('.rh-sec button')||el.querySelector('[data-d]')).focus({preventScroll:true});
  oku()})}
function gizle(){const el=$('#rh');if(el){el.hidden=true;el.innerHTML=''}document.documentElement.classList.remove('rh-acik')}

/* ---------- akış ---------- */
async function akis(c){
 const {P,k,D,S}=c,ON=((window.REHBER_SORU||{})[P.kimlik]||{})[k]||[];
 const adimSay=1+ON.length+1+D.kon.length+1;let n=0;const ad=()=>`Adım ${++n}`;
 let r=await pencere({adim:'Bar sorar',baslik:D.ad,metin:'Bu deneyi seninle adım adım yapacağım. Ben sorayım, sen seç. Hazır mısın?',ses:R('rh_giris'),dugmeler:['Hazırım!']});if(r.kapat)return;
 for(const [qi,q] of ON.entries()){const qk=P.kimlik+'_'+k+'_'+qi;
  r=await pencere({adim:ad(),baslik:q.s,ses:R('rs_'+qk),secenek:['Evet','Hayır'],secildi:async(i,el)=>{const dogru=(i===0)===q.e;
    const m=el.querySelector('.rh-sec');m.insertAdjacentHTML('afterend',`<p class="rh-geri ${dogru?'iyi':'not'}">${dogru?'Doğru!':'Aslında öyle değil.'} ${esc(q.a)}</p>`);
    el.querySelectorAll('.rh-sec button').forEach(b=>b.disabled=true);el.querySelector('.rh-yuz').innerHTML=Odug.YUZ(54,undefined,dogru?'sevinc':'saskin');
    const alt=el.querySelector('.rh-alt');alt.insertAdjacentHTML('beforeend','<button class="dugme ana" id="rhDevam">Devam</button>');
    konus([{metin:dogru?'Doğru!':'Aslında öyle değil.',ses:R(dogru?'rh_dogru':'rh_degil')},{metin:q.a,ses:R('ra_'+qk)}]);
    return new Promise(z=>{el.querySelector('#rhDevam').onclick=()=>{sustur();z({})};el.querySelector('#rhKapat').onclick=()=>{sustur();gizle();z({kapat:true})}})}});
  if(r.kapat)return}
 r=await pencere({adim:ad(),yuz:'merak',baslik:'Şimdi tahmin et',onSes:R('rh_tahmin'),metin:D.soru,ses:Odug.sesListe('soru:'+P.kimlik+':'+k)||[],okunacak:D.soru,secenek:D.tahmin.map(kis)});
 if(r.kapat)return;S.tahmin=r.secim;
 const kosulSec=async(ikinci)=>{const once={...S.p};
  for(const kn of D.kon){r=await pencere({adim:ad(),baslik:(ikinci?'Şimdi değiştir: ':'')+kn.ad,onSes:ikinci?R('rh_degistir'):undefined,okunacak:kn.ad+' seç.',secenek:kn.sec.map(kis),izgara:kn.sec.length>4});
   if(r.kapat)return false;S.p[kn.id]=r.secim}
  if(ikinci&&D.kon.every(kn=>S.p[kn.id]===once[kn.id])){r=await pencere({adim:'',baslik:'Bunu zaten denedik',metin:'Karşılaştırmak için en az bir şeyi farklı seçmeliyiz. Hadi bir daha seçelim.',onSes:R('rh_ayni'),okunacak:'Hadi bir daha seçelim.',dugmeler:['Tamam']});if(r.kapat)return false;return kosulSec(true)}
  return true};
 const dene=async()=>{gizle();c.yenile();document.querySelector('.sahne').scrollIntoView({behavior:'smooth',block:'center'});const yorum=await c.calistir();if(yorum===null)return false;
  r=await pencere({yuz:'saskin',adim:'Sonuç',baslik:'Bak ne oldu!',onSes:R('rh_bak'),okunacak:yorum.replace(/ Şimdi koşulu değiştirip.*$/,''),metin:yorum.replace(/ Şimdi koşulu değiştirip.*$/,''),dugmeler:['Devam']});return !r.kapat};
 if(!await kosulSec(false))return;if(!await dene())return;
 if(!await kosulSec(true))return;if(!await dene())return;
 const ok=c.kontrol();const nl=Odug.sesListe('neden:'+P.kimlik+':'+k)||[];
 r=await pencere({yuz:ok?'sevinc':'saskin',adim:'Neden böyle oldu?',baslik:ok?'Tahminin doğru! Tıpkı bir bilim insanı gibi düşündün.':'Bu sefer tahminin tutmadı. Yanılmak da bilimin parçası!',
  metin:(ok?'':'Doğrusu: '+D.tahmin[D.dogru]+'. ')+D.neden,ses:nl,onSes:R(ok?'rh_tuttu':'rh_tutmadi'),onSoz:ok?'Tahminin doğru!':'Bu sefer tahminin tutmadı.',ortaSoz:ok?undefined:'Doğrusu: '+kis(D.tahmin[D.dogru]),okunacak:nl.length?undefined:D.neden,dugmeler:['Bir daha dene','Bitti']});
 gizle();if(r.dugme===0){S.deneme=[];S.tahmin=null;n=0;akis(c)}}

/* deney ekranı açılınca "Bar sorar" düğmesini koy; çocuk dokununca başlar */
Odug.deneyKanca(c=>{const pan=document.querySelector('.lab .pan h2');if(!pan)return;
 pan.insertAdjacentHTML('afterend',`<button class="rh-basla" id="rhBasla">${Odug.YUZ(34)}<span><b>Bar sorar, sen seç</b><small>Deneyi adım adım birlikte yapalım</small></span></button>`);
 $('#rhBasla').onclick=()=>{sesiAc();akis(c)}});
addEventListener('hashchange',()=>{sustur();gizle()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#rh')&&!$('#rh').hidden){const b=$('#rhKapat');b&&b.click()}});
})();

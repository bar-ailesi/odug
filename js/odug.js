/* Odug — çocuklar için çevrimdışı bilim uygulaması. Bar ailesinden.
   Kod: GPL-3.0-or-later. İçerik (metinler, çizimler): CC BY-NC-SA 4.0.
   İnternete bağlanmaz, veri toplamaz, reklam ve takip içermez. */
(function(){
'use strict';
const SURUM='1.5.0';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Odug'un yüzü: uyanık, kocaman gözlü yuvarlak bir kafa ve tepesinde bir filiz. */
/* Odug'un 12 yüzü. Çocuk birini seçer; seçim yalnız bu cihazda kalır. */
const YUZLER=[
 {ad:'Mutlu Odug',r:'#ff7a45',g:'n',a:'gul'},
 {ad:'Şaşkın Odug',r:'#3d7bff',g:'kocaman',a:'o'},
 {ad:'Göz kırpan Odug',r:'#22b07d',g:'kirp',a:'gul'},
 {ad:'Kahkaha atan Odug',r:'#ffb020',g:'kapali',a:'genis'},
 {ad:'Meraklı Odug',r:'#b05cff',g:'n',a:'duz',e:'kas'},
 {ad:'Bilim insanı Odug',r:'#14a3b8',g:'n',a:'gul',e:'gozluk'},
 {ad:'Utangaç Odug',r:'#ff6b9a',g:'asagi',a:'kucuk',e:'yanak'},
 {ad:'Yıldız gözlü Odug',r:'#e5484d',g:'yildiz',a:'genis'},
 {ad:'Şakacı Odug',r:'#7bc043',g:'kirp',a:'dil'},
 {ad:'Düşünceli Odug',r:'#6b7bd6',g:'yukari',a:'duz'},
 {ad:'Uykulu Odug',r:'#a58cff',g:'uykulu',a:'o2'},
 {ad:'Kâşif Odug',r:'#c98a3c',g:'n',a:'gul',e:'sapka'},
 /* Odug ailesi: rozetlerle açılan ödül karakterleri */
 {ad:'Pofuduk Odug',r:'#ff9e6b',g:'kocaman',a:'gul',e:'yanak',f:1,kilit:3,not:'Yumuşacık, sarılmalık bir Odug.'},
 {ad:'Aşçı Odug',r:'#ff7a45',g:'n',a:'genis',e:'sef',kilit:6,not:'Kimya mutfağının şefi.'},
 {ad:'Doktor Odug',r:'#2ec4b6',g:'n',a:'gul',e:'doktor',kilit:9,not:'Kalbini dinler, nabzını sayar.'},
 {ad:'Astronot Odug',r:'#5b7cfa',g:'yukari',a:'o',e:'astronot',kilit:12,not:'Ay\'a ilk giden Odug.'},
 {ad:'Altın Odug',r:'#f2b705',g:'yildiz',a:'genis',e:'tac',f:1,kilit:17,not:'17 rozet toplayan ustaların Odug\'u.'}];
function rozetSayisi(){try{return window.OdugDefter?OdugDefter.rozetListe().filter(r=>r.var).length:0}catch(e){return 0}}
function yuzAcik(i){const Y=YUZLER[i];return !!Y&&(!Y.kilit||rozetSayisi()>=Y.kilit)}
const KAYIT_YUZ='odug.yuz.v1';
function secilenYuz(){try{const n=+localStorage.getItem(KAYIT_YUZ);return n>=0&&n<YUZLER.length&&(!YUZLER[n].kilit||yuzAcik(n))?n:0}catch(e){return 0}}
function yuzYaz(n){try{localStorage.setItem(KAYIT_YUZ,String(n))}catch(e){}}
function gozCiz(cx,t){const P='#1f2340';
 switch(t){
  case 'kocaman':return `<circle cx="${cx}" cy="53" r="14" fill="#fff"/><circle cx="${cx}" cy="53" r="5" fill="${P}"/><circle cx="${cx+2}" cy="50" r="1.8" fill="#fff"/>`;
  case 'kirp':return cx>50?`<path d="M${cx-9} 55 Q${cx} 47 ${cx+9} 55" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>`:gozCiz(cx,'n');
  case 'kapali':return `<path d="M${cx-9} 56 Q${cx} 46 ${cx+9} 56" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  case 'asagi':return `<circle cx="${cx}" cy="54" r="11" fill="#fff"/><circle cx="${cx-1}" cy="59" r="5.5" fill="${P}"/>`;
  case 'yukari':return `<circle cx="${cx}" cy="54" r="11" fill="#fff"/><circle cx="${cx+3}" cy="49" r="5.5" fill="${P}"/><circle cx="${cx+4}" cy="47" r="1.6" fill="#fff"/>`;
  case 'uykulu':return `<circle cx="${cx}" cy="54" r="11" fill="#fff"/><circle cx="${cx}" cy="57" r="5" fill="${P}"/><path d="M${cx-12} 54 A12 12 0 0 1 ${cx+12} 54Z" fill="currentColor"/><path d="M${cx-11} 54 H${cx+11}" stroke="${P}" stroke-width="2.5" stroke-linecap="round"/>`;
  case 'yildiz':{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?5:12;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(54+rr*Math.sin(a)).toFixed(1)}return `<path d="${d}Z" fill="#ffe066" stroke="${P}" stroke-width="2" stroke-linejoin="round"/>`}
  default:return `<circle cx="${cx}" cy="54" r="12" fill="#fff"/><circle cx="${cx+2}" cy="55" r="6" fill="${P}"/><circle cx="${cx+4}" cy="52" r="2" fill="#fff"/>`}}
function agizCiz(t){const P='#1f2340';
 switch(t){
  case 'o':return `<ellipse cx="50" cy="75" rx="6" ry="7" fill="${P}"/>`;
  case 'o2':return `<ellipse cx="50" cy="75" rx="4" ry="4.5" fill="${P}"/><text x="76" y="30" font-size="14" font-weight="700" fill="${P}" font-family="sans-serif">z</text><text x="85" y="20" font-size="10" font-weight="700" fill="${P}" font-family="sans-serif">z</text>`;
  case 'genis':return `<path d="M37 69 Q50 69 63 69 Q61 84 50 84 Q39 84 37 69Z" fill="${P}"/><path d="M43 79 Q50 75 57 79 Q54 83 50 83 Q46 83 43 79Z" fill="#ff8fa3"/>`;
  case 'duz':return `<path d="M43 74 H57" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`;
  case 'kucuk':return `<path d="M45 73 Q50 77 55 73" stroke="${P}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  case 'dil':return `<path d="M40 71 Q50 79 60 71" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M47 75 Q47 84 52 84 Q57 84 56 75Z" fill="#ff6b8b"/>`;
  default:return `<path d="M41 72 Q50 79 59 72" stroke="${P}" stroke-width="4" fill="none" stroke-linecap="round"/>`}}
function ekCiz(t){const P='#1f2340';
 switch(t){
  case 'kas':return `<path d="M26 40 Q36 34 45 39" stroke="${P}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M56 42 Q64 41 73 43" stroke="${P}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  case 'gozluk':return `<circle cx="36" cy="54" r="14" fill="none" stroke="${P}" stroke-width="3.5"/><circle cx="64" cy="54" r="14" fill="none" stroke="${P}" stroke-width="3.5"/><path d="M50 52 H50" stroke="${P}" stroke-width="3.5" stroke-linecap="round"/><path d="M47 53 Q50 50 53 53" stroke="${P}" stroke-width="3" fill="none"/>`;
  case 'yanak':return `<ellipse cx="27" cy="68" rx="7" ry="4.5" fill="#ff3d6e" opacity=".45"/><ellipse cx="73" cy="68" rx="7" ry="4.5" fill="#ff3d6e" opacity=".45"/>`;
  case 'sapka':return `<path d="M18 34 Q50 14 82 34 Q50 28 18 34Z" fill="#6b4a22"/><path d="M30 31 Q32 12 50 11 Q68 12 70 31 Q50 25 30 31Z" fill="#8a6230"/><path d="M31 27 Q50 21 69 27" stroke="#ffd166" stroke-width="3" fill="none"/>`;
  case 'sef':return `<path d="M30 30 Q26 16 38 15 Q42 5 52 8 Q62 4 66 15 Q76 15 71 30Z" fill="#fff" stroke="${P}" stroke-width="2.5" stroke-linejoin="round"/><rect x="31" y="27" width="39" height="8" rx="3" fill="#fff" stroke="${P}" stroke-width="2.5"/>`;
  case 'doktor':return `<path d="M30 88 Q30 100 42 98" stroke="${P}" stroke-width="3" fill="none"/><path d="M70 88 Q70 100 58 98" stroke="${P}" stroke-width="3" fill="none"/><circle cx="50" cy="98" r="4" fill="#c0c7d6" stroke="${P}" stroke-width="2"/><circle cx="50" cy="24" r="7" fill="#dfe7f1" stroke="${P}" stroke-width="2.5"/><circle cx="50" cy="24" r="2.5" fill="${P}"/>`;
  case 'astronot':return `<circle cx="50" cy="58" r="46" fill="#cfe9ff" opacity=".35" stroke="#e8f4ff" stroke-width="4"/><path d="M24 34 Q34 24 46 22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 12 V2" stroke="${P}" stroke-width="2.5"/><circle cx="50" cy="2" r="3" fill="#ff5a5a"/>`;
  case 'tac':return `<path d="M30 26 L34 8 L42 18 L50 4 L58 18 L66 8 L70 26Z" fill="#ffd60a" stroke="#b8860b" stroke-width="2.5" stroke-linejoin="round"/><circle cx="50" cy="15" r="2.5" fill="#e5484d"/><circle cx="38" cy="19" r="2" fill="#3d7bff"/><circle cx="62" cy="19" r="2" fill="#22b07d"/>`;
  default:return ''}}
function pofuk(r){let d='';const n=22;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,rr=38+(i%2?0:4.5);d+=(i?'L':'M')+(50+rr*Math.cos(a)).toFixed(1)+' '+(58+rr*Math.sin(a)).toFixed(1)}
 return `<path d="${d}Z" fill="${r}" stroke="${r}" stroke-width="6" stroke-linejoin="round"/>`}
/* Çocuğun seçtiği yüz deney boyunca tepki verir: rengi ve şapkası aynı kalır, gözü ve ağzı değişir. */
const TEPKI={merak:{g:'yukari',a:'o'},sevinc:{g:'yildiz',a:'genis'},saskin:{g:'kocaman',a:'o'}};
const YUZ=(boy=40,n,tepki)=>{const Y=Object.assign({},YUZLER[n===undefined?secilenYuz():n],TEPKI[tepki]);return `<svg viewBox="0 -4 100 108" width="${boy}" height="${boy}" aria-hidden="true" style="color:${Y.r};overflow:visible">
${['sapka','sef','tac','astronot','doktor'].includes(Y.e)?'':`<path d="M50 20 C50 12 54 6 62 4 C62 12 57 18 50 20Z" fill="#22b07d"/><path d="M50 21 C49 14 44 9 37 8 C38 15 43 19 50 21Z" fill="#3fcf8a"/>`}
${Y.f?pofuk(Y.r):`<circle cx="50" cy="58" r="38" fill="${Y.r}"/>`}<circle cx="50" cy="63" r="30" fill="#fff" opacity=".22"/>
${gozCiz(36,Y.g)}${gozCiz(64,Y.g)}${agizCiz(Y.a)}${ekCiz(Y.e)}</svg>`};

/* ---------- Bar'ın sesiyle dinleme: dosyalar sırayla çalınır, yalnız düğmeye basınca ---------- */
/* Tek oynatıcı: telefonlar dokunuşla açılan oynatıcıya sonraki cümleleri de çaldırır; her cümleye yeni oynatıcı açılınca ikinci cümle engellenip gerisi atlanıyordu (0.9.4). */
let calan=null,calanDugme=null;const oynatici=new Audio();oynatici.preload='auto';
function sesDur(){if(calan){calan.pause();calan.onended=calan.onerror=null;calan=null}if(calanDugme){calanDugme.classList.remove('caliyor');calanDugme.setAttribute('aria-label','Dinle');calanDugme=null}}
function sesCal(liste,dugme){const ayni=calanDugme===dugme;sesDur();if(ayni||!liste||!liste.length)return;
 calanDugme=dugme;dugme.classList.add('caliyor');dugme.setAttribute('aria-label','Durdur');let i=0;
 const sonraki=()=>{if(calanDugme!==dugme)return;if(i>=liste.length){sesDur();return}const a=oynatici;calan=a;a.onended=()=>setTimeout(sonraki,250);let hata=0;a.onerror=()=>{if(!hata++)sonraki()};a.src=liste[i++];
  a.play().catch(err=>{if(err&&err.name==='NotAllowedError'){sesDur();dugme.classList.add('cagir');return}sonraki()})};sonraki()}
const dinleDugme=(id)=>{const l=sesListe(id);return l&&l.length?dinleHtml(id):''};
const dinleHtml=(id)=>`<button type="button" class="dinle" data-ses="${id}" aria-label="Dinle"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path class="dalga" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>`;
function sesListe(id){const [tur,pk,k]=id.split(':');const S=(window.ODUG_SES||{})[pk];if(!S)return null;
 if(tur==='soru')return (S.deney[k]||[]).slice(0,1);if(tur==='neden')return (S.deney[k]||[]).slice(1);if(tur==='kart')return S.kart[+k];return null}
document.addEventListener('click',e=>{const b=e.target.closest('button.dinle');if(b&&b.dataset.ses)sesCal(sesListe(b.dataset.ses),b)});
addEventListener('hashchange',sesDur);

/* ---------- güvenli yerel kayıt (yalnız bu cihazda kalır) ---------- */
const KAYIT='odug.ilerleme.v1';
function ilerlemeOku(){try{return JSON.parse(localStorage.getItem(KAYIT))||{}}catch(e){return {}}}
function ilerlemeYaz(paket,deney){try{const d=ilerlemeOku();(d[paket]=d[paket]||{})[deney]=1;localStorage.setItem(KAYIT,JSON.stringify(d))}catch(e){}}

/* ---------- paket kaydı ---------- */
const PAKETLER={};const SIRA=[];const DENEY_KANCA=[];
const EK_ROTA={},EK_KART=[],EK_PAKET={};
/* Yakında gelecek özellikler. */
const YAKINDA=[];
/* ---------- kaldığın yer: son açılan etkinlik ve yarım deney (yalnız bu cihazda) ---------- */
const KAYIT_SON='odug.son.v1';
const sonOku=()=>{try{return JSON.parse(localStorage.getItem(KAYIT_SON))||null}catch(e){return null}};
const sonYaz=o=>{try{localStorage.setItem(KAYIT_SON,JSON.stringify(o))}catch(e){}};
function devamKart(){const s=sonOku();if(!s||!/^#\/[a-z]/.test(s.h||''))return '';let h=s.h,ad=s.ad,ust='Kaldığın yerden devam et';
 if(s.pk){const P=PAKETLER[s.pk];if(!P||!P.deneyler[s.k])return '';ad=P.deneyler[s.k].ad;
  if(s.bitti){const il=ilerlemeOku()[s.pk]||{},L=OdugSeviye.sirala(P),y=L.find(k=>!il[k]);if(!y)return '';h='#/'+s.pk+'/'+y;ad=P.deneyler[y].ad;ust='Sıradaki deneyin'}
  else if(s.S&&s.S.muhur)ust='Mühürlü tahminin seni bekliyor'}
 return `<a class="devam-kart" href="${h}">${YUZ(64,undefined,'merak')}<span><small>${ust}</small><b>${esc(ad)}</b></span><i aria-hidden="true">Devam</i></a>`}

/* Çizim araçları: her paket deneylerini bu kanvas araçlarıyla çizer. */
function arac(C){const X=C.getContext('2d');let anim=null;
 const T={X,R:()=>Math.random(),
  yuvarlak(x,y,w,h,r,fill,stroke){X.beginPath();X.roundRect(x,y,w,h,r);if(fill){X.fillStyle=fill;X.fill()}if(stroke){X.strokeStyle=stroke;X.lineWidth=3;X.stroke()}},
  yazi(t,x,y,s=18,c='#1f2340',al='center'){X.font=`700 ${s}px Nunito,sans-serif`;X.fillStyle=c;X.textAlign=al;X.fillText(t,x,y)},
  arka(){const g=X.createLinearGradient(0,0,0,420);g.addColorStop(0,'#dff0ff');g.addColorStop(1,'#f7fbff');X.fillStyle=g;X.fillRect(0,0,640,420);X.fillStyle='#c9a77a';X.fillRect(0,350,640,70);X.fillStyle='#b18e62';X.fillRect(0,350,640,6)},
  cerceve(f,sure,bitti){if(anim)cancelAnimationFrame(anim);const t0=performance.now();const ad=()=>{const p=Math.min(1,(performance.now()-t0)/sure);f(p);if(p<1)anim=requestAnimationFrame(ad);else{anim=null;bitti&&bitti()}};ad()},
  durdur(){if(anim)cancelAnimationFrame(anim);anim=null}};
 return T}

/* ---------- soru-cevap: yalnız sabit bilgi kartlarından ---------- */
const KATLA={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
const katla=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>KATLA[c]).replace(/[^a-z0-9 ]+/g,' ');
const DOLGU=new Set('ne nedir neden nasil niye mi mu bir ve ile bu su o da de icin olur oluyor hangi kac ki gibi ama veya cok az daha en var yok ben sen biz bana bize sana odug lutfen acaba yapar yapiyor'.split(' '));
const kelimeler=s=>katla(s).split(/\s+/).filter(w=>w.length>1&&!DOLGU.has(w));
function benzer(w,k){if(w===k)return 1;const n=Math.min(w.length,k.length);if(n<3)return 0;const kok=Math.min(5,k.length);if(w.length>=kok&&w.slice(0,kok)===k.slice(0,kok))return .9;if(k.length>=4&&w.startsWith(k))return .9;if(w.length>=4&&k.startsWith(w))return .7;return 0}
function kartBul(paket,soru){const ws=kelimeler(soru);if(!ws.length)return null;let en=null,es=0;
 for(const k of paket.kartlar){let s=0;for(const a of k.a){const ak=katla(a).trim();const ap=ak.split(' ');
   if(ap.length>1){if(katla(soru).includes(ak))s+=2.2;continue}
   let b=0;for(const w of ws)b=Math.max(b,benzer(w,ak));s+=b}
  s+= (k.oncelik||0);
  if(s>es){es=s;en=k}}
 return es>=0.9?en:null}
/* Çocuk kişisel bilgi yazmaya kalkarsa nazikçe durdur; hiçbir şey saklanmaz zaten. */
const KISISEL=/(\d[\s-]?){7,}|adres|telefon|numara|sifre|parola|soyad|okulum|evim nerede|instagram|whatsapp|@/;
function kisiselMi(s){return KISISEL.test(katla(s))||/@/.test(s)}

/* Türkçe tamlayan eki: "Fizik Atölyesi'nin", "Kimya Mutfağı'nın" */
function tamlayan(ad){const k=ad.toLocaleLowerCase('tr');const sesli=k.match(/[aeıioöuü]/g)||['e'];const s=sesli[sesli.length-1];
 const e={'a':'ın','ı':'ın','e':'in','i':'in','o':'un','u':'un','ö':'ün','ü':'ün'}[s];return "'"+(/[aeıioöuü]$/.test(k)?'n':'')+e}

/* ---------- ebeveyn kapısı ---------- */
const SAYI=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];
const ONLAR=['','on','yirmi'];
const yaziyla=n=>(ONLAR[Math.floor(n/10)]+' '+SAYI[n%10]).trim();
let kapiAcik=false,kapiYanlis=0,kapiCevap=0,kapiHedef='#/ebeveyn/bilgi';


/* ---------- seçim kuralı (0.9.1, Ahmet'in önerisi): açılır liste yok ----------
   iki seçenek → tek dokunuşlu düğmeler; sayılı ve artan seçenekler (sıcaklık, uzaklık, gün, saat) → değer kaydırma çubuğu
   (sıcaklık 0–100 °C, en yakın deney değerine oturur); sıralı ama sayısız seçenekler → sıra kaydırma çubuğu; geri kalanı → büyük düğmeler. */
const SIRALI=new Set(['biyoloji:osmoz:c','biyoloji:elodea:u','fizik:yuzme:s','fizik:ses:d','kimya:cozunme:s','kimya:balon:k']);
const sayi=t=>{const m=String(t).match(/(\d+(?:[.,]\d+)?)/);return m?parseFloat(m[1].replace(',','.')):null};
const kisa=t=>{const m=String(t).match(/\(([^)]*)\)/);return m?m[1]:t};
function secimTuru(anahtar,sec){
 if(sec.length<=2)return {tur:'dugme'};
 const d=sec.map(sayi);
 if(d.every(x=>x!==null)&&d.every((x,i)=>!i||x>d[i-1])){const sicak=sec.some(t=>/°C/.test(t));
  return {tur:'deger',d,min:sicak?0:(/cm|gün|g\b/.test(sec.join(' '))?0:d[0]),max:sicak?100:d[d.length-1],birim:sicak?'°C':''}}
 if(SIRALI.has(anahtar))return {tur:'sira'};
 return {tur:'dugme'}}
function secimHtml(anahtar,id,ad,sec,secili){const T=secimTuru(anahtar,sec);
 if(T.tur==='dugme')return `<div class="secim" data-id="${id}"><span class="secim-ad">${esc(ad)}</span><div class="cips">${sec.map((t,i)=>`<button type="button" data-i="${i}" class="${secili===i?'on':''}" aria-pressed="${secili===i}">${esc(t)}</button>`).join('')}</div></div>`;
 const min=T.tur==='deger'?T.min:0,max=T.tur==='deger'?T.max:sec.length-1;const konum=i=>T.tur==='deger'?T.d[i]:i;
 const yuzde=v=>((v-min)/(max-min||1)*100).toFixed(1);const deger=secili==null?(T.tur==='deger'?Math.round((min+max)/2):Math.floor(max/2)):konum(secili);
 return `<div class="kayar${T.birim?' sicak':''}" data-id="${id}" data-tur="${T.tur}" data-d='${JSON.stringify(T.d||[])}'><div class="kayar-ust"><span>${esc(ad)}</span><b class="kayar-yazi">${secili==null?'Kaydır ve seç':esc(sec[secili])}</b></div>
 <input type="range" min="${min}" max="${max}" step="${T.tur==='deger'?1:1}" value="${deger}" aria-label="${esc(ad)}">
 <div class="kayar-cizgi">${sec.map((t,i)=>`<span style="left:${yuzde(konum(i))}%">${esc(kisa(t))}</span>`).join('')}</div>${T.tur==='deger'&&T.birim?`<div class="kayar-uc"><span>${min}${T.birim}</span><span>${max}${T.birim}</span></div>`:''}</div>`}
/* kaydırınca en yakın seçeneğe oturt; seçilen sırayı döndür */
function kayarOku(el){const inp=el.querySelector('input'),tur=el.dataset.tur;let i;
 if(tur==='deger'){const d=JSON.parse(el.dataset.d),v=+inp.value;i=0;d.forEach((x,j)=>{if(Math.abs(x-v)<Math.abs(d[i]-v))i=j});inp.value=d[i]}else i=Math.round(+inp.value);
 return i}

/* ---------- yönlendirme ---------- */
let T=null,ekranTemizle=null;
function cizEkran(html){if(ekranTemizle){ekranTemizle();ekranTemizle=null}$('ekran').innerHTML=html;scrollTo(0,0)}
function rota(){const h=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
 if(!h.length)return anaEkran();
 if(h[0]==='yuzler')return yuzEkran();
 if(EK_ROTA[h[0]])return EK_ROTA[h[0]](h);
 if(h[0]==='ebeveyn')return h[1]==='bilgi'&&kapiAcik?ebeveynBilgi(h[2]):ebeveynKapi();
 const P=PAKETLER[h[0]];if(!P)return anaEkran();
 if(!h[1])return paketEkran(P);
 if(h[1]==='sor')return sorEkran(P);
 return deneyEkran(P,h[1])}

function anaEkran(){const il=ilerlemeOku();document.title='Odug';
 let kartlar=EK_KART.map(h=>({k:/#\/hangisi"/.test(h)?'hangisi':/#\/evren"/.test(h)?'evren':/#\/yuzdur"/.test(h)?'yuzdur':/yas-kart/.test(h)?'yas':/defter-kart/.test(h)?'defter':'',h})).concat(SIRA.map(k=>{const P=PAKETLER[k],n=Object.keys(P.deneyler).length,b=Object.keys(il[k]||{}).filter(d=>P.deneyler[d]).length;
  return {k,h:`<a class="pk" style="--r:${P.renk}" href="#/${k}"><span class="etiket">${n} deney · ${P.kartlar.length} bilgi kartı</span><h2>${esc(P.ad)}</h2><p>${esc(P.kisa)}</p><div class="cubuk" aria-label="${b} / ${n} deney tamam"><i style="width:${n?b/n*100:0}%"></i></div></a>`}}));
 const yasK=kartlar.find(c=>c.k==='yas');kartlar=kartlar.filter(c=>c!==yasK);
 kartlar=OdugSeviye.anaSira(kartlar.filter(c=>c.k).concat(kartlar.filter(c=>!c.k)));
 let bugunKart='';if(window.OdugPlan){try{const dft=kartlar.filter(c=>c.k==='defter'),s=OdugPlan.sirala(kartlar.filter(c=>c.k!=='defter'));s.arka=s.arka.concat(dft);kartlar=s.on.concat(s.arka);bugunKart=OdugPlan.anaKart();if(bugunKart)bugunKart=OdugKucuk.sar('bugun',bugunKart)}catch(e){console.error(e)}}
 const kart=bugunKart+kartlar.map(c=>OdugKucuk.sar(c.k,c.h)).join('');
 const yak=YAKINDA.map(y=>`<div class="pk yakinda" style="--r:${y.renk}" aria-disabled="true"><span class="etiket">Yakında</span><h2>${esc(y.ad)}</h2><p>${esc(y.kisa)}</p></div>`).join('');
 cizEkran(`<div class="w"><section class="selam">${YUZ(150)}<div><h1>Merhaba, ben ${esc(YUZLER[secilenYuz()].ad)}! ${OdugKucuk.selamDugme()}</h1><p class="selam-yazi">Adım eski Türkçede "uyanık" demek. Merakını uyandırmak için buradayım. Bir laboratuvar seç, önce tahmin et, sonra deneyi kendin yap.</p><p><a class="dugme" href="#/yuzler">Odug'unun yüzünü seç</a> ${OdugSeviye.yas()?`<button type="button" class="dugme" id="yasDegis">Yaşım: ${OdugSeviye.yas().replace('-','–')}</button>`:''}</p></div></section>
 ${yasK&&!OdugSeviye.yas()?yasK.h:''}${devamKart()}<div class="paketler">${kart}${yak}</div><p class="bar-satir">Odug, Bar ailesinden bir yapay zekâdır.</p></div>`)}

function paketEkran(P){const il=ilerlemeOku()[P.kimlik]||{};document.title=P.ad+' · Odug';
 const dk=OdugSeviye.sirala(P).map(k=>[k,P.deneyler[k]]).map(([k,D])=>[k,`<a class="dk ${il[k]?'tamam':''}" href="#/${P.kimlik}/${k}">${OdugSeviye.onerilen(P.kimlik,k)?'<em>Sana göre</em>':''}<b>${esc(D.ad)}</b><span>${esc(D.soru)}</span></a>`]);
 cizEkran(`<div class="w" style="--paket:${P.renk}"><div class="pbas"><h1>${esc(P.ad)}</h1><p>${esc(P.giris)}</p></div><div class="deneyler">${OdugKucuk.deneyler(P,dk)}</div>${(EK_PAKET[P.kimlik]||[]).join('')}
 <div class="sorkart">${YUZ(56)}<div><b>Aklına bir soru mu takıldı?</b><p>Odug, bu laboratuvarın bilgi kartlarından cevap verir.</p></div><a class="dugme ana" href="#/${P.kimlik}/sor">Odug'a sor</a></div></div>`)}

const MUHUR=`<svg class="muhur" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 61 12 75 9 80 22 93 28 90 42 98 54 88 65 89 79 75 82 67 94 53 89 40 96 31 85 17 83 17 69 5 60 12 47 6 34 19 27 23 13 37 14Z" fill="#d8343c"/><circle cx="51" cy="50" r="33" fill="#b3222b"/><circle cx="51" cy="50" r="28" fill="#d8343c"/><circle cx="41" cy="46" r="8" fill="#fff"/><circle cx="61" cy="46" r="8" fill="#fff"/><circle cx="42" cy="47" r="4" fill="#7d1219"/><circle cx="62" cy="47" r="4" fill="#7d1219"/><path d="M42 61Q51 69 60 61" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const MUHUR_SOZ=['İlginç bir tahmin! Bakalım haklı çıkacak mısın?','Tahminin mühürlendi! Şimdi deney konuşacak.','Güzel düşündün! Hadi deneyip görelim.'];
function deneyEkran(P,k){const D=P.deneyler[k];if(!D)return paketEkran(P);document.title=D.ad+' · Odug';
 const sek=Object.entries(P.deneyler).map(([kk,DD])=>`<a href="#/${P.kimlik}/${kk}" class="${kk===k?'on':''}">${esc(DD.ad)}</a>`).join('');
 cizEkran(`<div class="w"><nav class="sek" aria-label="Deneyler">${sek}</nav></div>
<div class="w lab"><div class="sahne"><canvas id="cv" width="640" height="420" aria-label="Deney sahnesi"></canvas></div>
<div class="pan"><h2>${esc(D.ad)}</h2><div class="soru">${esc(D.soru)} ${dinleDugme('soru:'+P.kimlik+':'+k)}</div>
<span class="adim">1 · Tahmin et ve mühürle</span><div class="sec" id="tahmin"></div><button type="button" class="muhurle" id="muhurle" hidden>Tahminimi mühürle</button><div id="muhurlu" hidden></div>
<span class="adim">2 · Koşulları seç ve dene</span><div class="kon" id="kon"></div>
<div style="margin-top:10px"><button class="go" id="basla">Deneyi başlat</button></div>
<div class="esl"><span class="esl-yuz" id="eslYuz"></span><div class="sonuc" id="sonuc" aria-live="polite"></div></div><div id="yanyana"></div>
<span class="adim adim3">3 · Sonuçlar</span><table class="tab"><thead><tr><th>Koşul</th><th>${esc(D.olcu)}</th></tr></thead><tbody id="tablo"></tbody></table>
<div style="margin-top:10px"><button id="kontrol">Tahminimi kontrol et</button><button type="button" id="bastan" hidden>Yeni bir tahminle baştan yap</button></div></div></div>
<div class="w alt"><div class="pan" id="neden"><h3>Neden böyle oldu? <span id="nedenSes"></span></h3><p id="nedenYazi">Tahminini kontrol ettiğinde burada açılacak.</p></div><div class="pan"><h3>Evde dene</h3><div id="evde"></div></div></div>
<div class="w"><p class="kay">Sayılar temsilîdir; gerçek deneyde sonuçlar malzemeye ve ortama göre biraz değişir. Evde yapılacak her deneyi bir büyüğünle birlikte yap.</p>
<div class="sorkart">${YUZ(56)}<div><b>${esc(D.ad)} hakkında merak ettiğin bir şey var mı?</b><p>Bilgi kartlarından cevap veririm.</p></div><a class="dugme ana" href="#/${P.kimlik}/sor">Odug'a sor</a></div></div>`);
 T=arac($('cv'));const deneyler=P.yap(T);const DD=deneyler[k];ekranTemizle=()=>T.durdur();
 P.durum[k]=P.durum[k]||{tahmin:null,deneme:[],p:Object.fromEntries(D.kon.map(c=>[c.id,c.v]))};const S=P.durum[k];
 {const s=sonOku();if(s&&s.pk===P.kimlik&&s.k===k&&!s.bitti&&s.S&&S.tahmin===null&&!S.deneme.length&&s.S.tahmin>=0&&s.S.tahmin<D.tahmin.length){S.tahmin=s.S.tahmin;S.muhur=!!s.S.muhur;S.deneme=(s.S.deneme||[]).slice(0,30);for(const c of D.kon){const v=(s.S.p||{})[c.id];if(c.sec[v]!==undefined)S.p[c.id]=v}}}
 if(S.bitti){S.tahmin=null;S.deneme=[];S.bitti=S.muhur=false}
 const kaydet=()=>sonYaz({pk:P.kimlik,k,h:'#/'+P.kimlik+'/'+k,bitti:S.bitti?1:0,S:{tahmin:S.tahmin===null?-1:S.tahmin,muhur:!!S.muhur,deneme:S.deneme,p:S.p}});
 const esYuz=(t)=>{const y=$('eslYuz');if(y)y.innerHTML=YUZ(64,undefined,t)};
 const muhurCiz=(yeni)=>{const m=S.muhur&&S.tahmin!==null;$('tahmin').hidden=!!m;$('muhurle').hidden=!!m||S.tahmin===null;$('muhurlu').hidden=!m;
  $('muhurlu').innerHTML=m?`<div class="muhur-kart ${yeni?'yeni':''}"><div><small>Mühürlü tahminin</small><b>${esc(D.tahmin[S.tahmin])}</b></div>${MUHUR}</div>`:''};
 const tablo=()=>{const cb=OdugKucuk.cubuk(S.deneme);$('tablo').innerHTML=S.deneme.length?S.deneme.map((d,i)=>`<tr><td>${esc(d[1])}</td><td>${esc(d[0])}${cb?`<i class="olcu"><b style="width:${cb[i]}%"></b></i>`:''}</td></tr>`).join(''):'<tr><td colspan="2" style="color:var(--mut)">Henüz deneme yok. En az iki farklı koşul dene.</td></tr>'};
 const tahKayar=secimTuru('tahmin',D.tahmin).tur==='deger'&&D.tahmin.length>2;
 const kontrolCiz=()=>{$('tahmin').innerHTML=tahKayar?secimHtml('tahmin','tahmin','Tahminin',D.tahmin,S.tahmin):D.tahmin.map((t,i)=>`<button data-i="${i}" class="${S.tahmin===i?'on':''}">${esc(t)}</button>`).join('');
 $('kon').innerHTML=D.kon.map(c=>secimHtml(P.kimlik+':'+k+':'+c.id,c.id,c.ad,c.sec,S.p[c.id])).join('');};kontrolCiz();
 const E=D.evde;$('evde').innerHTML=`<b>Malzemeler</b><ul>${E.mal.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><b>Adımlar</b><ol>${E.adim.map(m=>`<li>${esc(m)}</li>`).join('')}</ol><div class="uyari">Güvenlik: ${esc(E.uyari)}</div>`;
 $('sonuc').textContent=S.tahmin===null?'Sence ne olacak? Bir tahmin seç.':S.muhur?'Hazır! Deneyi başlat.':'Tahminini mühürle, sonra deneyi başlat.';muhurCiz();esYuz(S.tahmin===null?'merak':'');kaydet();
 const etiket=()=>{const n=S.deneme.length;$('kontrol').textContent=n>=2?'Tahminimi kontrol et':`Tahminimi kontrol et (${Math.min(n,2)}/2 deneme)`};
 tablo();etiket();
 T.arka();T.yazi(D.ad,320,200,34);T.yazi('Tahminini seç ve deneyi başlat',320,245,20,'#5b6080');
 $('tahmin').oninput=e=>{const el=e.target.closest('.kayar');if(!el)return;const i=kayarOku(el);S.tahmin=i;el.querySelector('.kayar-yazi').textContent=D.tahmin[i];$('muhurle').hidden=false;$('sonuc').textContent='Emin misin? Tahminini mühürle.'};
 $('tahmin').onclick=e=>{const b=e.target.closest('button');if(!b||tahKayar)return;S.tahmin=+b.dataset.i;for(const x of $('tahmin').children)x.classList.toggle('on',x===b);$('muhurle').hidden=false;$('sonuc').textContent='Emin misin? Tahminini mühürle.'};
 $('muhurle').onclick=()=>{if(S.tahmin===null)return;S.muhur=true;muhurCiz(true);kaydet();const i=Math.floor(Math.random()*MUHUR_SOZ.length);$('sonuc').textContent=MUHUR_SOZ[i];esYuz('merak');window.Odug.soyle&&Odug.soyle([['muhur_'+(i+1),MUHUR_SOZ[i]]]);$('basla').focus({preventScroll:true})};
 $('bastan').onclick=()=>{S.tahmin=null;S.muhur=S.bitti=false;S.deneme=[];deneyEkran(P,k)};
 $('kon').oninput=e=>{const el=e.target.closest('.kayar');if(!el)return;const i=kayarOku(el);S.p[el.dataset.id]=i;const c=D.kon.find(x=>x.id===el.dataset.id);el.querySelector('.kayar-yazi').textContent=c.sec[i]};
 $('kon').onclick=e=>{const b=e.target.closest('.secim button');if(!b)return;const el=b.closest('.secim');S.p[el.dataset.id]=+b.dataset.i;for(const x of el.querySelectorAll('button')){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)}};
 $('basla').onclick=()=>{if(S.tahmin===null){$('sonuc').textContent='Önce yukarıdan bir tahmin seç!';return}
  if(!S.muhur){$('sonuc').textContent='Bir adım kaldı: tahminini mühürle!';$('muhurle').classList.remove('salla');void $('muhurle').offsetWidth;$('muhurle').classList.add('salla');return}
  esYuz('merak');$('basla').disabled=true;$('sonuc').textContent='Deney yapılıyor...';
  DD.calis({...S.p},(olcum,kosul,yorum)=>{S.deneme=S.deneme.filter(d=>d[1]!==kosul).concat([[olcum,kosul]]);tablo();kaydet();esYuz('saskin');$('sonuc').textContent=yorum;$('basla').disabled=false;etiket();if(S.deneme.length===1)$('sonuc').textContent+=' Şimdi koşulu değiştirip deneyi bir kez daha başlat, sonra tahminini kontrol et.'})};
 $('kontrol').onclick=()=>{
  if(S.tahmin===null){$('sonuc').textContent='Önce yukarıdan bir tahmin seç.';return}
  if(S.deneme.length<2){$('sonuc').textContent=S.deneme.length?'Bir deneme daha lazım: 2. adımdaki koşulu değiştir ve deneyi yeniden başlat.':'Önce deneyi yap: 2. adımda bir koşul seç ve "Deneyi başlat"a bas. Sonra koşulu değiştirip bir kez daha dene.';return}
  const ok=S.tahmin===D.dogru;S.bitti=true;kaydet();$('kontrol').hidden=true;$('bastan').hidden=false;esYuz(ok?'sevinc':'saskin');ilerlemeYaz(P.kimlik,k);try{window.OdugPlan&&OdugPlan.tahmin(P.kimlik,k,ok)}catch(e){}
  $('sonuc').innerHTML=ok?`<span class="dogru">Tahminin doğru! Tıpkı bir bilim insanı gibi düşündün.</span>`:`<span class="ogren">Harika bir yanılma! Bilim insanları en çok buradan öğrenir.</span>`;
  $('muhurlu').hidden=true;$('yanyana').innerHTML=`<div class="yanyana ${ok?'tuttu':''}"><div><small>Senin tahminin</small><b>${esc(D.tahmin[S.tahmin])}</b>${MUHUR}</div><div><small>Gerçekte olan</small><b>${esc(D.tahmin[D.dogru])}</b></div></div>`;
  $('nedenYazi').textContent=D.neden;$('nedenSes').innerHTML=dinleDugme('neden:'+P.kimlik+':'+k);$('neden').scrollIntoView({behavior:'smooth',block:'nearest'})};
 const ctx={P,k,D,S,yenile:()=>{S.muhur=S.tahmin!==null;S.bitti=false;$('kontrol').hidden=false;$('bastan').hidden=true;$('yanyana').innerHTML='';muhurCiz();kontrolCiz();$('sonuc').textContent='Hazır! Deneyi başlat.'},
  calistir:()=>new Promise(r=>{$('basla').click();const t=setInterval(()=>{if(!$('basla')){clearInterval(t);r(null)}else if(!$('basla').disabled){clearInterval(t);r($('sonuc').textContent)}},250)}),
  kontrol:()=>{$('kontrol').click();return S.tahmin===D.dogru}};
 DENEY_KANCA.forEach(f=>{try{f(ctx)}catch(e){console.error(e)}});
}

function sorEkran(P){document.title="Odug'a sor · Odug";
 const oneriler=P.oneriler.map(s=>`<button type="button">${esc(s)}</button>`).join('');
 cizEkran(`<div class="w" style="max-width:820px"><div class="pbas"><h1>Odug'a sor</h1><p>${esc(P.ad)} hakkında bir soru yaz ya da aşağıdakilerden birine dokun. Odug yalnız bu laboratuvarın bilgi kartlarından cevap verir; soruların hiçbir yere gönderilmez ve kaydedilmez.</p></div>
 <div class="sohbet" id="sohbet" aria-live="polite"></div><div class="oneri" id="oneri">${oneriler}</div>
 <form class="sorform" id="sorform" autocomplete="off"><input id="soruGir" maxlength="140" placeholder="Örneğin: Maya neden balonu şişirir?" aria-label="Sorunu yaz" enterkeyhint="send"><button class="dugme ana">Sor</button></form></div>`);
 const sohbet=$('sohbet');
 const ekle=(cls,html)=>{const d=document.createElement('div');d.className='bal '+cls;d.innerHTML=(cls.startsWith('odug')?`<span class="balyuz">${YUZ(34)}</span><div>${html}</div>`:html);sohbet.appendChild(d);d.scrollIntoView({block:'nearest',behavior:'smooth'})};
 ekle('odug',`Merhaba! ${esc(P.ad)} hakkında ne merak ediyorsun?`);
 const sor=s=>{s=s.trim().slice(0,140);if(!s)return;ekle('cocuk',esc(s));
  if(kisiselMi(s)){ekle('odug koruma','Bir dakika! Adını, adresini, telefonunu ya da şifreni hiçbir uygulamaya ve kimseye yazma. Ben onlara hiç ihtiyaç duymam. Bana bilim sorabilirsin.');return}
  const k=kartBul(P,s);
  if(!k){for(const kk of SIRA){if(kk===P.kimlik)continue;const Q=PAKETLER[kk];if(kartBul(Q,s)){ekle('odug',`Bu soru ${esc(Q.ad)}${tamlayan(Q.ad)} konusu. Oraya gidip bana orada sorabilirsin.<br><a class="dugme kucuk git" href="#/${kk}/sor">${esc(Q.ad)}: Odug'a sor</a>`);return}}
   ekle('odug',`Bunu henüz bilmiyorum. Bilmediğim bir şeyi uydurmam. Bu soruyu bir büyüğüne ya da öğretmenine sorabilirsin. İstersen şunlardan birini sor: ${P.oneriler.slice(0,3).map(esc).join(' · ')}`);return}
  ekle('odug',esc(k.c)+' '+dinleDugme('kart:'+P.kimlik+':'+P.kartlar.indexOf(k))+(k.deney&&P.deneyler[k.deney]?`<br><a class="dugme kucuk git" href="#/${P.kimlik}/${k.deney}">Deneyini yap: ${esc(P.deneyler[k.deney].ad)}</a>`:''))};
 $('sorform').onsubmit=e=>{e.preventDefault();sor($('soruGir').value);$('soruGir').value=''};
 $('oneri').onclick=e=>{const b=e.target.closest('button');if(b)sor(b.textContent)};
}

function yuzEkran(){document.title='Yüzünü seç · Odug';const sec=secilenYuz();const rs=rozetSayisi();
 const btn=(Y,i)=>{const acik=yuzAcik(i);return `<button type="button" class="yz ${i===sec?'on':''} ${acik?'':'kilitli'}" data-i="${i}" aria-pressed="${i===sec}" ${acik?'':'aria-disabled="true"'}>${YUZ(96,i)}<span>${esc(Y.ad)}</span>${Y.kilit?`<small>${acik?esc(Y.not):'🔒 '+Y.kilit+' rozet'}</small>`:''}</button>`};
 cizEkran(`<div class="w"><div class="pbas"><h1>Odug'unun yüzünü seç</h1><p>Hangisi sana benziyor? Birine dokun; Odug her yerde o yüzle görünür. İstediğin zaman değiştirebilirsin.</p></div>
 <div class="yuzler" id="yuzler">${YUZLER.map((Y,i)=>Y.kilit?'':btn(Y,i)).join('')}</div>
 <div class="pbas" style="margin-top:22px"><h2>Odug ailesi</h2><p>Rozet topladıkça yeni Odug'lar açılır. Şu an <b>${rs}</b> rozetin var.${YUZLER.some((Y,i)=>Y.kilit&&!yuzAcik(i))?' <a href="#/defter">Rozetlerine bak</a>':''}</p></div>
 <div class="yuzler" id="aile">${YUZLER.map((Y,i)=>Y.kilit?btn(Y,i):'').join('')}</div>
 <p style="text-align:center;margin:10px 0 40px"><a class="dugme ana" href="#/">Tamam, ana ekrana dön</a></p></div>`);
 const sec2=e=>{const b=e.target.closest('.yz');if(!b)return;const n=+b.dataset.i;
  if(!yuzAcik(n)){b.classList.remove('salla');void b.offsetWidth;b.classList.add('salla');return}
  yuzYaz(n);for(const x of document.querySelectorAll('.yz')){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)}
  $('logo').innerHTML=YUZ(40)+'<b>odug</b>'};
 $('yuzler').onclick=sec2;$('aile').onclick=sec2}
function ebeveynKapi(){document.title='Ebeveyn köşesi · Odug';
 const a=11+Math.floor(Math.random()*9),b=3+Math.floor(Math.random()*7);kapiCevap=a*b;
 cizEkran(`<div class="w"><div class="kapi pan"><h1 style="font-size:30px">Ebeveyn köşesi</h1><p>Bu bölüm büyükler içindir. Devam etmek için işlemin sonucunu rakamla yaz.</p>
 <div class="islem">${yaziyla(a)} çarpı ${yaziyla(b)}</div><form id="kapiForm"><input id="kapiGir" inputmode="numeric" aria-label="Sonuç"> <button class="dugme ana">Devam</button></form><p id="kapiNot" class="kay"></p>
 <p><a class="dugme kucuk" href="#/">Ana ekrana dön</a></p></div></div>`);
 $('kapiForm').onsubmit=e=>{e.preventDefault();if(+$('kapiGir').value===kapiCevap){kapiAcik=true;kapiYanlis=0;location.hash='#/ebeveyn/bilgi'}else{kapiYanlis++;if(kapiYanlis>=3){kapiYanlis=0;location.hash='#/'}else{$('kapiNot').textContent='Olmadı, tekrar dene.';$('kapiGir').value=''}}};
}
function ebeveynBilgi(){document.title='Ebeveyn köşesi · Odug';
 cizEkran(`<div class="w"><div class="metin">
<h1 style="font-size:36px">Ebeveyn köşesi</h1>
${window.OdugHafta?OdugHafta.html():''}
${window.OdugPlan?OdugPlan.html():''}
${window.OdugOneri?OdugOneri.html():''}
<h2>Görüş bildirin</h2>
<p>Beğendiklerinizi, zorlandığınız yerleri ve çalışmayan şeyleri bize yazarsanız sonraki sürümü buna göre geliştiriyoruz.</p>
<p><a class="dugme" href="https://github.com/bar-ailesi/odug/issues/new?title=G%C3%B6r%C3%BC%C5%9F%3A+&body=Odug%27u+denedi%C4%9Finiz+i%C3%A7in+te%C5%9Fekk%C3%BCrler%21+A%C5%9Fa%C4%9F%C4%B1dakileri+doldurman%C4%B1z+yeter%2C+istemedi%C4%9Finizi+bo%C5%9F+b%C4%B1rak%C4%B1n.%0A%0A%C3%87ocu%C4%9Fun+ya%C5%9F%C4%B1+%28yakla%C5%9F%C4%B1k%29%3A%0AHangi+b%C3%B6l%C3%BCm%C3%BC+kulland%C4%B1n%C4%B1z%3F+%28Hangisi%3F%2C+Biyoloji%2C+Fizik%2C+Kimya%2C+G%C3%B6ky%C3%BCz%C3%BC%29%0AEn+%C3%A7ok+neyi+be%C4%9Fendiniz%3F%0ANeyi+zor+buldunuz+ya+da+ne+%C3%A7al%C4%B1%C5%9Fmad%C4%B1%3F%0ATelefon+%2F+taray%C4%B1c%C4%B1%3A%0AEklemek+istedikleriniz%3A%0A%0A%28L%C3%BCtfen+%C3%A7ocu%C4%9Fun+ad%C4%B1%2C+foto%C4%9Fraf%C4%B1+ya+da+ileti%C5%9Fim+bilgisi+yazmay%C4%B1n.%29" target="_blank" rel="noopener">GitHub'da görüş yaz</a> <a class="dugme" href="https://ig.me/m/bar.evreni" target="_blank" rel="noopener">Instagram'dan yaz</a></p>
<p class="kucuk-not">Bu düğmeler tarayıcıda yeni bir sayfa açar; Odug sizin adınıza hiçbir şey göndermez. Görüşünüzü siz yazıp gönderirsiniz. GitHub'da yazılanlar herkese açıktır; lütfen çocuğun adını, fotoğrafını ya da iletişim bilgisini yazmayın.</p>
<h2>Gizlilik</h2>
<p>Odug hiçbir kişisel bilgi toplamaz, istemez ve hiçbir yere göndermez. Uygulamada hesap, giriş, reklam, analiz aracı, konum, kamera ya da mikrofon kullanımı yoktur. Uygulama internete bağlanmaz; her şey telefonun içinde çalışır.</p>
<p>Çocuğun "Odug'a sor" bölümüne yazdığı sorular yalnız ekranda gösterilir; saklanmaz, kaydedilmez, gönderilmez. Odug serbest sohbet yapmaz: cevaplarının tamamı uzmanların kontrol edebileceği sabit bilgi kartlarından gelir. Kartlarda cevap yoksa "bilmiyorum" der ve bir büyüğe sormayı önerir. Çocuk soru kutusuna telefon numarası, adres ya da şifre gibi bir şey yazarsa Odug onu nazikçe uyarır.</p>
<p>Cihazda yalnız şunlar tutulur: hangi deneylerin tamamlandığı, deneylerdeki tahminlerin doğru ya da yanlış çıkma sayısı, seçilen Odug karakteri, "Hangisi?" oyunundaki en iyi yıldız sayıları, deney defterine yazılan tahminler ve sonuçlar, kazanılan rozetler, Evren Yolculuğu'nda kazanılan damgalar, "Yüzer mi, batar mı?" denemeleri, en son açılan etkinlik ve yarım kalan deney, seçilen yaş seviyesi, bu ekranda seçtiğiniz öğrenme planı o gün uygulamada geçen süre, son 14 günde bölümlerde geçen süre ve 9–12 yaşın deney defterine yazdığı bilim notları. Bu bilgiler telefondan dışarı çıkmaz; uygulama silinince onlar da silinir.</p>
<p>"Hangisi?" oyununda, Evren Yolculuğu'nda, "Yüzer mi, batar mı?" ve tahmin mühürlemede Bar'ın sesiyle kaydı olmayan cümleler için telefonun kendi Türkçe sesi kullanılır. Odug yalnız telefonun içinde çalışan sesleri seçer; internetten okuyan sesleri kullanmaz. Okunan cümleler oyunun sabit cümleleridir, çocuğun yazdığı bir şey değildir.</p>
<h2>Güvenlik</h2>
<p>Deneylerin "Evde dene" bölümleri okul fen derslerinde yapılan basit, güvenli deneylerdir ve her birinde güvenlik notu vardır. Yine de evde yapılan her deneyde bir yetişkinin yanında olmasını öneriyoruz. İyot, sıcak su ve bıçak gerektiren adımları bir yetişkin yapmalıdır.</p>
<h2>Lisans</h2>
<p>Odug'un kodu GNU Genel Kamu Lisansı sürüm 3 (GPL-3.0) ile açıktır: kodu inceleyebilir, değiştirebilir ve paylaşabilirsiniz; değiştirilmiş hâlini dağıtan herkes kendi kodunu da aynı lisansla açmak zorundadır. Metinler, çizimler ve anlatımlar Creative Commons Atıf-GayriTicari-AynıLisanslaPaylaş 4.0 (CC BY-NC-SA 4.0) ile paylaşılır: ticari olmayan amaçlarla, kaynak gösterilerek ve aynı lisansla kullanılabilir. Yazı tipleri (Nunito, Baloo 2) SIL Open Font License 1.1 ile kullanılmaktadır. "Odug" adı ve Odug karakterleri lisansın dışındadır: değiştirilmiş sürümler başka bir ad kullanmalıdır. Odug olduğu gibi, garantisiz verilir; yalnız Bar Ailesi'nin yayımladığı sürümden sorumluyuz.</p>
<h2>Hakkında</h2>
<p>Odug ("uyanık"), Bar ailesinden çocuklar için yapılmış bir bilim yapay zekâsıdır. Bilgilerini yetenek paketlerinden alır. Okumayı bilmeyen çocuklar için "Hangisi?" resimli oyunu da vardır; soruları Bar'ın kayıtlı sesiyle, kaydı olmayan cümleleri telefonun kendi Türkçe sesiyle okur. Sürüm ${SURUM}.</p>
<p><a class="dugme" href="#/">Ana ekrana dön</a></p></div></div>`);
 try{window.OdugHafta&&OdugHafta.bagla()}catch(e){console.error(e)}
 try{window.OdugPlan&&OdugPlan.bagla()}catch(e){console.error(e)}
 try{window.OdugOneri&&OdugOneri.bagla()}catch(e){console.error(e)}
 kapiAcik=false}

/* ---------- dışa açık arayüz ---------- */
window.Odug={SURUM,MUHUR,sesCal,muhurCumleler:()=>MUHUR_SOZ.map((m,i)=>['muhur_'+(i+1),m]),yenile:()=>rota(),sonYaz,YUZ,YUZLER,PAKETLER,yuzAcik,rozetSayisi,sesListe:(id)=>sesListe(id),
 paket(P){P.durum={};P.deneyler=P.yap(arac(document.createElement('canvas')));PAKETLER[P.kimlik]=P;if(!SIRA.includes(P.kimlik))SIRA.push(P.kimlik)},
 baslat(){$('logo').innerHTML=YUZ(40)+'<b>odug</b>';addEventListener('hashchange',rota);rota();
  if('serviceWorker' in navigator&&!window.Capacitor&&/^https?:$/.test(location.protocol)){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}},
 kartBul,kisiselMi,PAKETLER,
 ekran(html,temizle){cizEkran(html);if(temizle)ekranTemizle=temizle},
 rotaEkle(ad,f){EK_ROTA[ad]=f},paketKartEkle(k,html){(EK_PAKET[k]=EK_PAKET[k]||[]).push(html)},anaKartEkle(html){EK_KART.push(html)},deneyKanca(f){DENEY_KANCA.push(f)}};
})();

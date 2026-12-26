/* Odug 1.5 — yaşa göre deneyim:
   3-5 yaş: sesli mod. Ana ekranda yazı yerine resim ve dinleme düğmesi; deneyler "Bar sorar" ile kendiliğinden sesli başlar.
   9-12 yaş: bilim insanı modu. Deney bitince deftere not yazılır, sayısal sonuçlar çubukla karşılaştırılır.
   Notlar yalnız bu cihazda tutulur. Kod: GPL-3.0-or-later. Metinler: CC BY-NC-SA 4.0. Bar Ailesi. */
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kucuk=()=>OdugSeviye.yas()==='3-5';
const HOP='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
/* ana ekran kartları: sesli söz ve resim */
const KART={
 hangisi:['Hangisi oyunu! Ben sorarım, sen resme dokunursun.'],
 yuzdur:['Yüzer mi, batar mı? Haydi bir şeyleri suya bırakalım!'],
 evren:['Roketime bin! Yıldızlara uçalım.'],
 biyoloji:['Bitkiler ve minik canlılar burada.',['cicek','yaprak','tohum']],
 fizik:['Işık, gölge ve suyun gücü burada.',['fener','miknatis','ampul']],
 kimya:['Karıştıralım, bakalım ne olacak!',['sut','tuz','limon']],
 gokyuzu:['Ay, Güneş ve yıldızlar burada.',['ay','gunes','yildiz']],
 vucut:['Kendi vücudunu tanımak ister misin?',['kalp','goz','dis']],
 dunya:['Toprak, su ve rüzgâr burada.',['bulut','agac','tas']],
 defter:['Kazandığın rozetler burada.',['yildiz','kitap']],
 bugun:['Bugün bunu yapalım mı?']};
const SELAM='Merhaba! Ben Odug. Bir resme dokun, birlikte oynayalım. Ne olduğunu merak edersen hoparlöre dokun.';
const R=k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${(window.HANGISI_RESIM||{})[k]||''}</svg>`;
function sar(k,h){if(!kucuk())return h;const K=KART[k];if(!K)return h;let R3=K[1];if(k==='bugun'){const m=h.match(/href="#\/([a-z]+)/);R3=(KART[m&&m[1]]||[])[1]||['bardak','kedi','elma']}
 return `<div class="sesli-kutu" data-kart="${k}">${R3?h.replace('</h2>',`</h2><div class="sesli-resim">${R3.map(R).join('')}</div>`):h}<button type="button" class="oku" data-oku="${k}" aria-label="Dinle">${HOP}</button></div>`}
const selamDugme=()=>kucuk()?`<button type="button" class="oku oku-selam" data-oku="selam" aria-label="Odug'u dinle">${HOP}</button>`:'';
const yukle=()=>Odug.sesEk&&Odug.sesEk('ses/yeni_sesler.js');
addEventListener('hashchange',()=>{if(kucuk())yukle()});setTimeout(()=>{if(kucuk())yukle()},0);
Odug.deneyKanca(()=>yukle());
document.addEventListener('click',e=>{const b=e.target.closest('.oku');if(!b)return;e.preventDefault();const k=b.dataset.oku;
 if(k==='selam')Odug.soyle([['kc_selam',SELAM]]);
 else if(b.dataset.soru){const l=Odug.sesListe(b.dataset.soru);if(l&&l.length)Odug.sesCal(l,b);else{const [,p,d]=b.dataset.soru.split(':');Odug.soyle([['yok',Odug.PAKETLER[p].deneyler[d].soru]])}}
 else Odug.soyle([['kc_'+k,KART[k][0]]])});
/* yaş seçilince ilk söz: dokunuşla geldiği için telefon sesi açar */
document.addEventListener('click',e=>{const b=e.target.closest('.yas-secim [data-yas]');if(b&&b.dataset.yas==='3-5')yukle();if(b&&b.dataset.yas==='3-5')setTimeout(()=>Odug.soyle([['kc_selam',SELAM]]),250)});
/* paket ekranı: küçüklere uygun deneyler önde, kalanı kapalı bölümde */
function deneyler(P,liste){if(!kucuk())return liste.map(x=>x[1]).join('');
 const s=k=>`<button type="button" class="oku" data-oku="soru" data-soru="soru:${P.kimlik}:${k}" aria-label="Soruyu dinle">${HOP}</button>`;
 const on=liste.filter(x=>OdugSeviye.onerilen(P.kimlik,x[0])),arka=liste.filter(x=>!OdugSeviye.onerilen(P.kimlik,x[0]));
 return on.map(([k,h])=>`<div class="sesli-kutu">${h}${s(k)}</div>`).join('')+(arka.length?`<details class="sonra"><summary>Büyüyünce dene</summary><div class="deneyler">${arka.map(x=>x[1]).join('')}</div></details>`:'')}

/* 3-5 yaş: deney açılınca Bar sorar kendiliğinden başlar. Kapatılırsa aynı ziyarette yeniden açılmaz. */
let sonTik=0;document.addEventListener('click',()=>{sonTik=Date.now()},true);
Odug.deneyKanca(c=>{if(!kucuk()||Date.now()-sonTik>1500||c.S.bitti||c.S.muhur)return;const h=location.hash;setTimeout(()=>{const b=document.getElementById('rhBasla');if(b&&h===location.hash)b.click()},450)});

/* ---------- 9-12: bilim insanı modu ---------- */
const DEF='odug.defter.v1';
const oku=()=>{try{return JSON.parse(localStorage.getItem(DEF))||[]}catch(e){return []}};
const UYARI='Bir dakika! Nota adını, adresini, telefonunu ya da şifreni yazma. Bilim notu için onlara gerek yok.';
function notYaz(t,metin){metin=metin.trim().slice(0,400);if(Odug.kisiselMi(metin))return UYARI;const d=oku(),x=d.find(y=>y.t===t);if(!x)return 'Bu deney defterde bulunamadı.';if(metin)x.n=metin;else delete x.n;try{localStorage.setItem(DEF,JSON.stringify(d))}catch(e){return 'Not kaydedilemedi.'}return ''}
const notForm=(t,n)=>`<form class="not-form" data-t="${t}"><label>Bilim insanı notum<textarea rows="3" maxlength="400" placeholder="Neyi değiştirdin? Ne fark ettin? Bir dahaki sefere neyi denersin?">${esc(n||'')}</textarea></label><button class="dugme ana">Notu kaydet</button><p role="status"></p></form>`;
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('.not-form');if(!f)return;e.preventDefault();const h=notYaz(+f.dataset.t,f.querySelector('textarea').value);const p=f.querySelector('p');p.textContent=h||'Notun deftere yazıldı.';p.className=h?'yanlis':'dogru'});
Odug.deneyKanca(c=>{const b=document.getElementById('kontrol');if(!b)return;b.addEventListener('click',()=>setTimeout(()=>{if(OdugSeviye.yas()!=='9-12'||!c.S.bitti)return;const d=oku(),x=d[d.length-1],n=document.getElementById('neden');if(!x||x.k!==c.k||!n||document.querySelector('.not-form'))return;
 const p=document.createElement('div');p.className='pan not-pan';p.innerHTML=notForm(x.t,x.n);n.parentNode.insertBefore(p,n)},30))});
/* sayısal sonuçları çubukla göster: bütün satırlar aynı biçimde sayıyla başlıyorsa */
function cubuk(deneme){if(OdugSeviye.yas()!=='9-12'||deneme.length<2)return null;const v=deneme.map(d=>{const m=String(d[0]).replace(/\s*\([^)]*\)\s*$/,'').match(/^\s*(\d+(?:[.,]\d+)?)\s*([^\d]*)$/);return m?[parseFloat(m[1].replace(',','.')),m[2].trim()]:null});
 if(v.some(x=>!x||x[1]!==v[0][1]))return null;const en=Math.max(...v.map(x=>x[0]));return en>0?v.map(x=>Math.round(x[0]/en*100)):null}
window.OdugKucuk={sar,selamDugme,deneyler,cubuk,notForm,kucuk,cumleler:()=>Object.entries(KART).map(([k,v])=>['kc_'+k,v[0]]).concat([['kc_selam',SELAM]])};
})();

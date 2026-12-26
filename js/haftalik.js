/* Odug 1.5 — aile için haftalık keşif özeti ve evde deney malzemeleri.
   Hangi bölümde kaç dakika geçtiği gün gün, yalnız bu cihazda ve en çok 14 gün tutulur; hiçbir yere gönderilmez.
   Kod: GPL-3.0-or-later. Metinler: CC BY-NC-SA 4.0. Bar Ailesi. */
(function(){
'use strict';
const HAF='odug.hafta.v1',DEF='odug.defter.v1',ADIM=10,BOSTA=180000;
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gun=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const gunler=n=>Array.from({length:n},(_,i)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);return gun(d)});
const EK={hangisi:['"Hangisi?" oyunu','#d99100'],evren:['Evren Yolculuğu','#3a46a8'],yuzdur:['Yüzer mi, batar mı?','#2b78b5'],ag:['Orman altındaki internet','#1f7a5a']};
const alanAd=k=>Odug.PAKETLER[k]?Odug.PAKETLER[k].ad:(EK[k]||[k])[0];
const alanRenk=k=>Odug.PAKETLER[k]?Odug.PAKETLER[k].renk:(EK[k]||['','#777'])[1];
/* ---------- süre: ekran açıkken ve son 3 dakikada dokunulmuşsa sayılır ---------- */
let son=Date.now();for(const o of ['pointerdown','keydown','input'])addEventListener(o,()=>{son=Date.now()},{passive:true,capture:true});
setInterval(()=>{if(document.hidden||Date.now()-son>BOSTA)return;const k=location.hash.replace(/^#\/?/,'').split('/')[0];if(!Odug.PAKETLER[k]&&!EK[k])return;
 const h=oku(HAF,{}),g=gun(new Date());(h[g]=h[g]||{})[k]=(h[g][k]||0)+ADIM;const tut=new Set(gunler(14));for(const x in h)if(!tut.has(x))delete h[x];try{localStorage.setItem(HAF,JSON.stringify(h))}catch(e){}},ADIM*1000);
function veri(){const h=oku(HAF,{}),G=gunler(7),t={};let aktif=0;for(const g of G)if(h[g]){aktif++;for(const k in h[g])t[k]=(t[k]||0)+h[g][k]}
 const L=Object.entries(t).sort((a,b)=>b[1]-a[1]),bas=new Set(G);return {L,top:L.reduce((a,b)=>a+b[1],0),aktif,den:oku(DEF,[]).filter(x=>x.pk!=='kendi'&&bas.has(gun(new Date(x.t))))}}
const dk=s=>s<60?'1 dakikadan az':Math.round(s/60)+' dakika';
/* küçük yaşta kendiliğinden önerilmeyen deneyler: iyot, pil, yutulabilir parça, balon */
const DIKKAT={nisasta:9,devre:9,pas:9,miknatis:6,nefes:6,maya:6,balon:6};
const KUCUK={'3-5':3,'6-8':6,'9-12':9};
function uygun(P){const y=OdugSeviye.yas(),n=KUCUK[y]||6;const L=OdugSeviye.sirala(P).filter(k=>(DIKKAT[k]||0)<=n);return y==='3-5'?L.filter(k=>OdugSeviye.onerilen(P.kimlik,k)):L}
let sec=null;
function malzeme(pk){const P=Odug.PAKETLER[pk],L=uygun(P),il=(oku('odug.ilerleme.v1',{})[pk])||{};
 /* önce uygulamada yaptıkları: gerçeğini evde denemek en iyi pekiştirme */
 const s=L.filter(k=>il[k]).concat(L.filter(k=>!il[k])).slice(0,2);
 return s.map(k=>{const D=P.deneyler[k];return `<article class="mal"><h4>${esc(D.ad)}</h4><p>${il[k]?'Uygulamada yaptı. Şimdi gerçeğini birlikte deneyin.':'Önce uygulamada, sonra evde deneyebilirsiniz.'}</p>${D.evde.mal.map(m=>`<label><input type="checkbox"> <span>${esc(m)}</span></label>`).join('')}<div class="uyari">Güvenlik: ${esc(D.evde.uyari)}</div><details><summary>Nasıl yapılır?</summary><ol>${D.evde.adim.map(a=>`<li>${esc(a)}</li>`).join('')}</ol></details></article>`}).join('')}
function html(){const V=veri(),en=V.L[0],pk=(V.L.find(x=>Odug.PAKETLER[x[0]])||[Object.keys(Odug.PAKETLER)[0]])[0];sec=pk;
 let oz;if(V.top<120)oz='<p>Özet için henüz yeterli kullanım yok. Çocuğunuz birkaç dakika deney yapınca son 7 günün özeti burada görünür.</p>';
 else{const tut=V.den.filter(x=>x.dogru).length;oz=`<p class="haf-bas">Son 7 günde en çok burada vakit geçirdi: <b>${esc(alanAd(en[0]))}</b></p>
  <ul class="haf-cubuk">${V.L.slice(0,6).map(([k,s])=>`<li><span>${esc(alanAd(k))}</span><i><b style="width:${Math.max(3,s/en[1]*100).toFixed(0)}%;background:${alanRenk(k)}"></b></i><em>${dk(s)}</em></li>`).join('')}</ul>
  <p>${V.aktif} gün kullandı, toplam ${dk(V.top)}. ${V.den.length?`${V.den.length} deneyin sonucunu kontrol etti, ${tut} tahmini tuttu.`:'Bu hafta sonuna kadar götürdüğü deney yok.'}</p>`}
 return `<section class="haftalik" id="haftalik"><h2>Haftalık keşif özeti</h2>${oz}<h3>Evde birlikte deneyin</h3><p>${V.top<120?'Bir bölüm seçin':'En çok ilgilendiği laboratuvardan başladık; başka bölüm de seçebilirsiniz'}. Elinizde olanları işaretleyin.</p>
 <div class="plan-sec" id="hafSec">${Object.values(Odug.PAKETLER).map(P=>`<button type="button" data-k="${P.kimlik}" class="${P.kimlik===pk?'on':''}" aria-pressed="${P.kimlik===pk}">${esc(P.ad)}</button>`).join('')}</div><div class="mallar" id="hafMal">${malzeme(pk)}</div>
 <p class="kucuk-not">Öneriler seçili yaşa göre süzülür. Bölümlerde geçen süre yalnız bu cihazda, en çok 14 gün tutulur. Süre, ekran açıkken ve son üç dakikada dokunulmuşsa sayılır.</p></section>`}
function bagla(){const s=document.getElementById('hafSec');if(!s)return;s.onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of s.children){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)}document.getElementById('hafMal').innerHTML=malzeme(b.dataset.k)}}
window.OdugHafta={html,bagla,veri};
})();

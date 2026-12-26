/* Odug — yaşa göre seviye.
   3-5 yaş: büyük düğmeler, kısa açıklama ("Devamını oku" ile açılır).
   6-8 yaş: olduğu gibi.
   9-12 yaş: her deneyde "Biraz daha derin" bölümü ve bir düşünme/hesap sorusu.
   Yaş, ebeveyn köşesindeki plandan ya da ana ekrandaki "Kaç yaşındasın?" kartından gelir. Bar ailesinden. */
(function(){
const PLAN='odug.plan.v1';
const oku=()=>{try{return JSON.parse(localStorage.getItem(PLAN))||{}}catch(e){return {}}};
const yas=()=>oku().yas||'';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function sinif(){const y=yas();const b=document.body;if(!b)return;b.classList.toggle('yas-35',y==='3-5');b.classList.toggle('yas-912',y==='9-12');b.classList.toggle('yas-secili',!!y)}
function yasYaz(y){const p=oku();p.yas=y;try{localStorage.setItem(PLAN,JSON.stringify(p))}catch(e){}sinif()}
/* Yaşa göre sıra. Ebeveyn konu seçtiyse onun seçimi (OdugPlan) bundan sonra uygulanır ve önce gelir. */
const ANA={'3-5':['hangisi','yuzdur','evren','biyoloji','gokyuzu','dunya','fizik','kimya','vucut'],'6-8':['yuzdur','evren','biyoloji','fizik','kimya','gokyuzu','vucut','dunya','hangisi'],'9-12':['biyoloji','fizik','kimya','gokyuzu','vucut','dunya','evren','yuzdur','hangisi']};
const anaSira=L=>{const A=ANA[yas()];if(!A)return L;const n=c=>{const i=A.indexOf(c.k);return i<0?99:i};return L.map((c,i)=>[c,i]).sort((a,b)=>n(a[0])-n(b[0])||a[1]-b[1]).map(x=>x[0])};
/* 3-5 yaşın bir büyükle rahat yapacağı deneyler: tek değişken; sıcak su, iyot, balon, bıçak, küçük mıknatıs yok */
const KOLAY={biyoloji:['fasulye'],fizik:['golge','yuzme'],kimya:['karisim'],gokyuzu:['gece','ay'],vucut:['kas'],dunya:['buhar','erozyon']};
const onerilen=(pk,k)=>yas()==='3-5'&&(KOLAY[pk]||[]).includes(k);
const sirala=P=>{const L=Object.keys(P.deneyler);return L.filter(k=>onerilen(P.kimlik,k)).concat(L.filter(k=>!onerilen(P.kimlik,k)))};
window.OdugSeviye={yas,yasYaz,sinif,anaSira,onerilen,sirala};

Odug.anaKartEkle(`<div class="pk yas-kart" style="--r:#7b61ff"><h2>Kaç yaşındasın?</h2>
<div class="yas-secim"><button type="button" data-yas="3-5">3–5</button><button type="button" data-yas="6-8">6–8</button><button type="button" data-yas="9-12">9–12</button></div>
<p class="kucuk-not">Büyükler bunu sonra "Büyükler için" bölümünden değiştirebilir.</p></div>`);
document.addEventListener('click',e=>{const b=e.target.closest('.yas-secim [data-yas]');if(!b)return;yasYaz(b.dataset.yas);Odug.yenile()});
document.addEventListener('click',e=>{if(e.target.closest('#yasDegis')){yasYaz('');Odug.yenile();const k=document.querySelector('.yas-secim button');k&&k.focus()}});

function kisalt(){const el=document.getElementById('nedenYazi');if(!el||el.dataset.kisa)return;const t=el.textContent;
 const c=t.match(/[^.!?]+[.!?]+/g)||[t];if(c.length<=2)return;el.dataset.kisa='1';
 el.innerHTML=esc(c.slice(0,2).join(' ').trim())+' <button type="button" class="dugme kucuk devam">Devamını oku</button>';
 el.querySelector('.devam').onclick=()=>{el.textContent=t}}
function derin(ctx){const D=(window.DERIN||{})[ctx.P.kimlik+':'+ctx.k];const n=document.getElementById('neden');if(!D||!n||document.getElementById('derin'))return;
 const d=document.createElement('div');d.className='pan derin';d.id='derin';
 d.innerHTML=`<h3>Biraz daha derin</h3><p>${esc(D.d)}</p><div class="derin-soru"><b>Düşün ve hesapla:</b> ${esc(D.s)}</div><button type="button" class="dugme kucuk" id="derinAc">Cevabı göster</button><p class="derin-cevap" hidden>${esc(D.c)}</p>`;
 n.parentNode.insertBefore(d,n.nextSibling);
 d.querySelector('#derinAc').onclick=e=>{d.querySelector('.derin-cevap').hidden=false;e.target.remove()}}
Odug.deneyKanca(ctx=>{sinif();const k=document.getElementById('kontrol');if(!k)return;
 k.addEventListener('click',()=>setTimeout(()=>{const nd=document.getElementById('nedenYazi');if(!nd||/kontrol ettiğinde/.test(nd.textContent))return;
  const y=yas();if(y==='3-5')kisalt();if(y==='9-12')derin(ctx)},0))});
addEventListener('hashchange',sinif);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sinif);else sinif();
})();

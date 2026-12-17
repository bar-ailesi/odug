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
window.OdugSeviye={yas,yasYaz,sinif};

Odug.anaKartEkle(`<div class="pk yas-kart" style="--r:#7b61ff"><span class="etiket">Seviyeni seç</span><h2>Kaç yaşındasın?</h2>
<div class="yas-secim"><button type="button" data-yas="3-5">3–5</button><button type="button" data-yas="6-8">6–8</button><button type="button" data-yas="9-12">9–12</button></div>
<p class="kucuk-not">Büyükler bunu sonra "Büyükler için" bölümünden değiştirebilir.</p></div>`);
document.addEventListener('click',e=>{const b=e.target.closest('.yas-secim [data-yas]');if(!b)return;yasYaz(b.dataset.yas);
 const k=b.closest('.yas-kart');if(k){k.innerHTML='<span class="etiket">Seviyeni seç</span><h2>Tamam!</h2><p>Deneyler artık sana göre.</p>';setTimeout(()=>{k.style.display='none'},1500)}});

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
function one(){const k=document.querySelector('.yas-kart');if(k&&k.parentNode&&k.parentNode.firstElementChild!==k)k.parentNode.prepend(k)}
addEventListener('hashchange',()=>{sinif();setTimeout(one,0)});setTimeout(one,50);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sinif);else sinif();
})();

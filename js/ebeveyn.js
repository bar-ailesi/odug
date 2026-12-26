/* Odug — Ebeveyn köşesi: öğrenme planı, ilerleme özeti, günlük süre hatırlatması.
   Her şey yalnız bu cihazda (localStorage) tutulur; hiçbir yere gönderilmez.
   Bar Ailesi. Kod: GPL-3.0-or-later, içerik: CC BY-NC-SA 4.0. */
(function(){
const PLAN='odug.plan.v1',TAH='odug.tahmin.v1',SURE='odug.sure.v1',ILR='odug.ilerleme.v1',HG='odug.hangisi.v1';
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}};
const yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bugun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

const YAS=[{k:'3-5',ad:'3–5 yaş'},{k:'6-8',ad:'6–8 yaş'},{k:'9-12',ad:'9–12 yaş'}];
const HEDEF=[
 {k:'tahmin',ad:'Tahmin edip kontrol etmeyi',ipucu:'Deneyden önce "Sence ne olacak, neden?" diye sorun. Cevabı yanlış çıksa da tahmin ettiği için övün.'},
 {k:'doga',ad:'Canlıları ve doğayı tanımayı',ipucu:'Balkonda bir saksıya fasulye ekin ya da parkta yaprak toplayın; Biyoloji deneyleriyle bağlayın.'},
 {k:'olcme',ad:'Ölçmeyi ve karşılaştırmayı',ipucu:'Deney tablosundaki iki sonucu birlikte karşılaştırın: "Hangisi daha çok, kaç fark var?"'},
 {k:'gok',ad:'Gökyüzünü merak etmeyi',ipucu:'Bu akşam Ay\'a birlikte bakın ve şeklini Gökyüzü laboratuvarındaki Ay evreleriyle karşılaştırın.'},
 {k:'soru',ad:'Soru sormayı ve cevap aramayı',ipucu:'Günde bir "neden" sorusunu "Odug\'a sor" bölümüne birlikte yazın.'},
 {k:'guvenli',ad:'Evde güvenle deney yapmayı',ipucu:'"Evde dene" bölümündeki güvenlik notunu deneyden önce birlikte okuyun; sıcak su ve bıçağı siz kullanın.'},
 {k:'okumadan',ad:'Okumadan, resimlerle öğrenmeyi',ipucu:'"Hangisi?" oyununu yan yana oynayın; doğru resmi bulunca nesnenin adını birlikte söyleyin.'}];
const SURELER=[0,15,30,45,60];

function plan(){const p=oku(PLAN,{});return {yas:p.yas||'',konu:p.konu||[],hedef:p.hedef||[],sure:p.sure||0,gizle:!!p.gizle}}
function planYaz(p){yaz(PLAN,p)}
function paketler(){const P=Odug.PAKETLER;return Object.keys(P).map(k=>P[k])}
function konular(){return paketler().map(P=>({k:P.kimlik,ad:P.ad})).concat([{k:'hangisi',ad:'"Hangisi?" resimli oyun'},{k:'evren',ad:'Evren Yolculuğu'},{k:'yuzdur',ad:'Yüzer mi, batar mı?'}])}

/* ---------- deney tahminleri ---------- */
function tahmin(pk,dn,dogru){const t=oku(TAH,{});const a=(t[pk]=t[pk]||{});a[dn]=a[dn]||{d:0,y:0};a[dn][dogru?'d':'y']++;yaz(TAH,t)}

/* ---------- bugün için öneri ---------- */
function oneri(){const p=plan(),il=oku(ILR,{});
 let secili=p.konu.filter(k=>Odug.PAKETLER[k]);if(!secili.length)secili=paketler().map(P=>P.kimlik);
 const adaylar=[];for(const k of secili){const P=Odug.PAKETLER[k];for(const d of OdugSeviye.sirala(P))if(!(il[k]||{})[d]){adaylar.push([k,d]);break}}
 if(!adaylar.length)return null;
 const g=bugun().split('-').reduce((a,b)=>a+ +b,0);return adaylar[g%adaylar.length]}
function anaKart(){const p=plan();const ayarli=p.yas||p.konu.length||p.hedef.length;if(!ayarli)return '';
 const o=oneri();let ek=[];
 if(p.hedef.includes('tahmin'))ek.push('Önce tahmin et, sonra dene!');
 if(p.hedef.includes('guvenli'))ek.push('"Evde dene" bölümüne bir büyükle bak.');
 if(p.hedef.includes('soru'))ek.push('Aklına takılanı Odug\'a sor.');
 if(p.yas==='9-12')ek.push('Sonuçları bir deftere yaz.');
 if(p.yas==='3-5')ek.push('Bir büyüğünle birlikte yap.');
 let hedef,baslik,metin;
 if(p.yas==='3-5'&&(p.konu.includes('hangisi')||p.hedef.includes('okumadan'))){hedef='#/hangisi';baslik='"Hangisi?" oynayalım';metin='Odug sorar, sen resme dokunursun.'}
 else if(o){const P=Odug.PAKETLER[o[0]],D=P.deneyler[o[1]];hedef='#/'+o[0]+'/'+o[1];baslik=D.ad;metin=D.soru}
 else{hedef=p.konu.includes('hangisi')?'#/hangisi':'#/'+(p.konu.find(k=>Odug.PAKETLER[k])||paketler()[0].kimlik);baslik='Hepsini bitirdin!';metin='Harika! İstersen bir deneyi yeniden yap, bu sefer başka koşullar seç.'}
 return `<a class="pk bugun" style="--r:#7c5cff" href="${hedef}"><span class="etiket">Bugün senin için</span><h2>${esc(baslik)}</h2><p>${esc(metin)}</p>${ek.length?`<p class="bugun-ek">${esc(ek.join(' '))}</p>`:''}</a>`}
/* ana ekrandaki laboratuvar kartlarının sırası: seçilenler önce; istenirse diğerleri gizli */
function sirala(kartlar){const p=plan();if(!p.konu.length)return {on:kartlar,arka:[]};
 const on=[],arka=[];for(const c of kartlar)(p.konu.includes(c.k)?on:arka).push(c);
 return {on,arka:p.gizle?arka.filter(c=>!c.k):arka}}

/* ---------- günlük süre ---------- */
function sureOku(){const s=oku(SURE,{});return s.gun===bugun()?s:{gun:bugun(),sn:0,son:0}}
let hatirlatmaAcik=false;
setInterval(()=>{if(document.hidden)return;const s=sureOku();s.sn+=30;yaz(SURE,s);
 const p=plan();if(!p.sure||hatirlatmaAcik||/ebeveyn/.test(location.hash))return;
 if(s.sn>=p.sure*60&&Date.now()-(s.son||0)>10*60*1000){s.son=Date.now();yaz(SURE,s);hatirlat(p.sure)}},30000);
function hatirlat(dk){hatirlatmaAcik=true;try{speechSynthesis.cancel()}catch(e){}
 const d=document.createElement('div');d.className='sure-uyari';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="sure-kutu">${Odug.YUZ(90)}<h2>Bugün çok çalıştın!</h2><p>${dk} dakikadır deney yapıyorsun. Gözlerini biraz dinlendir, su iç, biraz hareket et. Yarın yeni deneyler seni bekliyor.</p><button class="dugme ana">Tamam</button></div>`;
 document.body.appendChild(d);d.querySelector('button').onclick=()=>{d.remove();hatirlatmaAcik=false;location.hash='#/'};d.querySelector('button').focus()}

/* ---------- ebeveyn köşesindeki bölüm ---------- */
function secimler(ad,liste,secili,coklu){return `<div class="plan-sec" data-ad="${ad}" data-coklu="${coklu?1:0}">${liste.map(x=>`<button type="button" data-k="${esc(x.k)}" aria-pressed="${secili.includes(x.k)}" class="${secili.includes(x.k)?'on':''}">${esc(x.ad)}</button>`).join('')}</div>`}
function ozet(){const il=oku(ILR,{}),t=oku(TAH,{}),hg=oku(HG,{}),s=sureOku();
 let topD=0,topY=0;const satir=paketler().map(P=>{const n=Object.keys(P.deneyler).length,b=Object.keys(il[P.kimlik]||{}).filter(d=>P.deneyler[d]).length;
  let d=0,y=0;for(const v of Object.values(t[P.kimlik]||{})){d+=v.d;y+=v.y}topD+=d;topY+=y;
  return `<tr><td>${esc(P.ad)}</td><td>${b} / ${n}</td><td>${d+y?Math.round(d/(d+y)*100)+'%':'—'}</td></tr>`}).join('');
 const yildiz=Object.values(hg).reduce((a,b)=>a+(+b||0),0);
 return `<table class="plan-tablo"><thead><tr><th>Laboratuvar</th><th>Biten deney</th><th>Doğru tahmin</th></tr></thead><tbody>${satir}</tbody></table>
 <p>Toplam doğru tahmin: <b>${topD+topY?Math.round(topD/(topD+topY)*100)+'%':'henüz yok'}</b>${topD+topY?` (${topD+topY} kontrolde ${topD} doğru)`:''} · "Hangisi?" yıldızları: <b>${yildiz}</b> · Bugün Odug'da geçen süre: <b>${Math.round(s.sn/60)} dk</b></p>
 ${window.OdugDefter?OdugDefter.ebeveynOzet():''}
 <p class="kucuk-not">Doğru tahmin oranı bir not değildir. Bilimde yanılmak da öğrenmenin parçasıdır; önemli olan tahmin etmesi ve sonucu kontrol etmesidir.</p>`}
function ipuclari(){const p=plan();const h=HEDEF.filter(x=>p.hedef.includes(x.k));if(!h.length)return '';
 return `<h3>Bu hafta birlikte deneyin</h3><ul class="plan-ipucu">${h.map(x=>`<li><b>${esc(x.ad)}:</b> ${esc(x.ipucu)}</li>`).join('')}</ul>`}
function html(){const p=plan();
 return `<section class="plan" id="plan"><h2>Öğrenme planı</h2>
 <p>Çocuğunuzun neleri öğrenmesini istediğinizi seçin. Odug ana ekranda her gün buna göre bir öneri gösterir ve seçtiğiniz laboratuvarları öne alır.</p>
 <h3>Çocuğunuz kaç yaşında?</h3>${secimler('yas',YAS,[p.yas],false)}
 <p class="kucuk-not">Seviye, ana ekrandaki sırayı ve deneyleri değiştirir: 3–5 yaşta resimli oyunlar öne gelir, küçüklere uygun deneyler "Sana göre" diye işaretlenir, düğmeler büyür ve açıklamalar kısa gelir ("Devamını oku" ile açılır); 9–12 yaşta her deneyde "Biraz daha derin" bölümü ve bir düşünme sorusu çıkar.</p>
 <h3>Hangi konuları öğrensin?</h3>${secimler('konu',konular(),p.konu,true)}
 <label class="plan-gizle"><input type="checkbox" id="planGizle" ${p.gizle?'checked':''}> Seçmediğim laboratuvarları ana ekranda gösterme</label>
 <h3>Neler kazansın?</h3>${secimler('hedef',HEDEF,p.hedef,true)}
 <h3>Günlük süre hatırlatması</h3>${secimler('sure',SURELER.map(d=>({k:String(d),ad:d?d+' dakika':'Kapalı'})),[String(p.sure)],false)}
 <p class="kucuk-not">Süre dolunca Odug çocuğa nazik bir mola hatırlatması gösterir. Uygulamayı kilitlemez.</p>
 <div id="planIpucu">${ipuclari()}</div>
 <p id="planNot" class="kucuk-not" aria-live="polite"></p>
 <h2>İlerleme</h2><div id="planOzet">${ozet()}</div>
 <p><button type="button" class="dugme kucuk" id="planSifirla">İlerlemeyi sıfırla</button></p></section>`}
function bagla(){const kok=document.getElementById('plan');if(!kok)return;
 const kaydet=m=>{const n=document.getElementById('planNot');n.textContent=m||'Kaydedildi.';document.getElementById('planIpucu').innerHTML=ipuclari()};
 kok.addEventListener('click',e=>{const b=e.target.closest('.plan-sec button');if(!b)return;const g=b.parentNode,ad=g.dataset.ad,coklu=g.dataset.coklu==='1';const p=plan();
  if(coklu){const a=p[ad];const i=a.indexOf(b.dataset.k);i<0?a.push(b.dataset.k):a.splice(i,1)}
  else p[ad]=ad==='sure'?+b.dataset.k:(p[ad]===b.dataset.k?'':b.dataset.k);
  planYaz(p);for(const x of g.querySelectorAll('button')){const on=coklu?p[ad].includes(x.dataset.k):String(p[ad])===x.dataset.k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}kaydet()});
 document.getElementById('planGizle').onchange=e=>{const p=plan();p.gizle=e.target.checked;planYaz(p);kaydet()};
 const s=document.getElementById('planSifirla');let emin=false;
 s.onclick=()=>{if(!emin){emin=true;s.textContent='Emin misiniz? Bir daha basın';s.classList.add('uyar');setTimeout(()=>{emin=false;s.textContent='İlerlemeyi sıfırla';s.classList.remove('uyar')},5000);return}
  try{[ILR,TAH,HG,'odug.evren.v1','odug.yuzdur.v1','odug.son.v1','odug.hafta.v1'].forEach(k=>localStorage.removeItem(k));window.OdugDefter&&OdugDefter.sifirla()}catch(e){}emin=false;s.textContent='İlerlemeyi sıfırla';s.classList.remove('uyar');document.getElementById('planOzet').innerHTML=ozet();kaydet('İlerleme sıfırlandı. Öğrenme planınız duruyor.')}}

window.OdugPlan={tahmin,anaKart,sirala,html,bagla};
})();

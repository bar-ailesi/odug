/* Odug — Deney defteri ve rozetler.
   Çocuğun her deneyde ne tahmin ettiği, hangi koşulları denediği ve ne bulduğu deftere yazılır; emek rozetle ödüllenir.
   Her şey yalnız bu cihazda (localStorage) tutulur; hiçbir yere gönderilmez. Bar Ailesi. Kod: GPL-3.0-or-later, içerik: CC BY-NC-SA 4.0. */
(function(){
const DEF='odug.defter.v1',ROZ='odug.rozet.v1',SAY='odug.sayac.v1',ILR='odug.ilerleme.v1',TAH='odug.tahmin.v1',HG='odug.hangisi.v1';
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}};
const yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gun=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const tarih=t=>{const d=new Date(t);return d.getDate()+' '+AYLAR[d.getMonth()]};
const paketler=()=>{const P=Odug.PAKETLER;return Object.keys(P).map(k=>P[k])};
function say(ad){const s=oku(SAY,{});s[ad]=(s[ad]||0)+1;yaz(SAY,s);rozetBak()}

/* ---------- defter kaydı ---------- */
function deftereYaz(ctx,ok){const D=ctx.D,S=ctx.S;const d=oku(DEF,[]);
 d.push({t:Date.now(),pk:ctx.P.kimlik,k:ctx.k,tah:D.tahmin[S.tahmin],dogru:!!ok,dog:D.tahmin[D.dogru],den:S.deneme.slice(-4).map(x=>[String(x[1]),String(x[0])])});
 while(d.length>150)d.shift();yaz(DEF,d)}

/* ---------- rozetler ---------- */
function veri(){const il=oku(ILR,{}),t=oku(TAH,{}),d=oku(DEF,[]),s=oku(SAY,{}),hg=oku(HG,{});
 let dogru=0,yanlis=0;for(const p in t)for(const v of Object.values(t[p])){dogru+=v.d||0;yanlis+=v.y||0}
 const biten={};let toplam=0;for(const P of paketler()){const n=Object.keys(il[P.kimlik]||{}).filter(k=>P.deneyler[k]).length;biten[P.kimlik]=n;toplam+=n}
 const gunler=[...new Set(d.map(x=>gun(x.t)))].sort();let seri=0,en=0,onceki=null;
 for(const g of gunler){const t2=new Date(g+'T12:00').getTime();seri=onceki&&t2-onceki<36*3600*1000?seri+1:1;en=Math.max(en,seri);onceki=t2}
 return {il,biten,toplam,dogru,yanlis,seri:en,s,yildiz:Object.values(hg).reduce((a,b)=>a+(+b||0),0)}}
function rozetler(){const L=[
 {k:'ilk',i:'🔬',ad:'İlk Deney',ne:'İlk deneyini bitir.',ok:v=>v.toplam>=1},
 {k:'tahmin3',i:'🎯',ad:'Keskin Göz',ne:'3 tahminin tutsun.',ok:v=>v.dogru>=3},
 {k:'tahmin10',i:'🧠',ad:'Bilim İnsanı',ne:'10 tahminin tutsun.',ok:v=>v.dogru>=10},
 {k:'yanilma',i:'💪',ad:'Yılmayan Kâşif',ne:'3 kez yanıl ama denemeyi bırakma.',ok:v=>v.yanlis>=3},
 {k:'hepsi',i:'🌈',ad:'Her Yerden Bir',ne:'Her laboratuvarda en az bir deney bitir.',ok:v=>paketler().every(P=>v.biten[P.kimlik]>=1)},
 {k:'seri3',i:'🔥',ad:'Üç Gün Üst Üste',ne:'Üç gün arka arkaya deney yap.',ok:v=>v.seri>=3},
 {k:'masal3',i:'🌙',ad:'Masal Dinleyici',ne:'3 masal dinle.',ok:v=>(v.s.masal||0)>=3},
 {k:'soru5',i:'❓',ad:'Meraklı',ne:"Odug'a 5 soru sor.",ok:v=>(v.s.soru||0)>=5},
 {k:'bar5',i:'🗣️',ad:'Bar ile Düşünen',ne:'"Bar sorar" ile 5 deney yap.',ok:v=>(v.s.rehber||0)>=5},
 {k:'muhur5',i:'🔏',ad:'Sözünün Eri',ne:'5 tahminini mühürle ve sonuna kadar kontrol et.',ok:v=>(v.s.muhur||0)>=5},
 {k:'yildiz10',i:'⭐',ad:'Resim Ustası',ne:'"Hangisi?" oyununda 10 yıldız topla.',ok:v=>v.yildiz>=10}];
 for(const P of paketler()){const n=Object.keys(P.deneyler).length;L.push({k:'lab_'+P.kimlik,i:'🏅',renk:P.renk,ad:P.ad.split(' ')[0]+' Kâşifi',tam:P.ad,ne:P.ad+"'ndaki "+n+' deneyin hepsini bitir.',ok:v=>v.biten[P.kimlik]>=n,lab:P.kimlik})}
 L.push({k:'usta',i:'👑',ad:'Odug Ustası',ne:'Bütün deneyleri bitir.',ok:v=>paketler().every(P=>v.biten[P.kimlik]>=Object.keys(P.deneyler).length)});
 return L}
/* "...'ndaki": laboratuvar adının ekine göre düzelt */
function bulunma(ad){const k=ad.toLocaleLowerCase('tr');const s=(k.match(/[aeıioöuü]/g)||['e']).pop();const kalin='aıou'.includes(s);
 const sert=/[çfhkpsşt]$/.test(k);return "'"+(/[aeıioöuü]$/.test(k)?'n':'')+(sert&&!/[aeıioöuü]$/.test(k)?'t':'d')+(kalin?'aki':'eki')}
function rozetListe(){const v=veri();return rozetler().map(r=>{r.ne=r.lab?r.ne.replace(/'ndaki /,bulunma(r.tam)+' '):r.ne;return Object.assign(r,{var:!!r.ok(v)})})}
function rozetBak(){if(/ebeveyn/.test(location.hash))return;const eski=oku(ROZ,{});const once=Object.keys(eski).length;const yeni=[];for(const r of rozetListe())if(r.var&&!eski[r.k]){eski[r.k]=Date.now();yeni.push(r)}
 if(yeni.length){yaz(ROZ,eski);const sonra=Object.keys(eski).length;const aile=Odug.YUZLER.map((Y,i)=>[Y,i]).filter(([Y])=>Y.kilit&&Y.kilit>once&&Y.kilit<=sonra);setTimeout(()=>tebrik(yeni,aile),900)}}

/* ---------- rozet sesleri: Bar'ın kaydı varsa o, yoksa telefonun Türkçe sesi ---------- */
const oyn=new Audio();let sira=0;
function yerel(){try{return speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang))}catch(e){return null}}
function seslendir(parca){const n=++sira;try{oyn.pause();speechSynthesis.cancel()}catch(e){}let i=0;
 const sonraki=()=>{if(n!==sira||i>=parca.length)return;const [k,t]=parca[i++];const u=(window.ROZET_SES||{})[k];
  const sentez=()=>{const v=yerel();if(!v){sonraki();return}try{const x=new SpeechSynthesisUtterance(t);x.lang='tr-TR';x.voice=v;x.rate=.9;x.onend=sonraki;x.onerror=sonraki;speechSynthesis.speak(x)}catch(e){sonraki()}};
  if(!u)return sentez();oyn.onended=()=>setTimeout(sonraki,250);oyn.onerror=sentez;oyn.src=u;oyn.play().catch(sentez)};sonraki()}
const rozetParca=r=>[r.k,r.ad+'. '+r.ne];
addEventListener('hashchange',()=>{sira++;try{oyn.pause()}catch(e){}});

/* ---------- yeni rozet kutlaması ---------- */
let acik=null;
function tebrik(liste,aile){aile=aile||[];if(acik)acik.remove();const r=liste[0];
 const d=document.createElement('div');d.className='rozet-tebrik';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Yeni rozet');
 d.innerHTML=`<div class="rozet-kutu"><div class="rozet-buyuk" style="--rr:${r.renk||'#ffb020'}">${r.i}</div><span class="rozet-etiket">Yeni rozet!</span><h2>${esc(r.ad)}</h2><p>${esc(r.ne)}</p>${liste.length>1?`<p class="kucuk-not">ve ${liste.length-1} rozet daha</p>`:''}${aile.map(([Y,i])=>`<div class="yeni-odug">${Odug.YUZ(56,i)}<span>Yeni Odug açıldı: ${esc(Y.ad)}!</span></div>`).join('')}${aile.some(([Y])=>Y.kilit>=17)?'<p><b>Odug Ustası paketi açıldı:</b> kendi deneyini tasarla ve ustalık sertifikanı al.</p>':''}
 <div class="rozet-alt"><a class="dugme ana" href="#/defter">Defterime bak</a><button class="dugme" type="button">Devam et</button></div></div>`;
 document.body.appendChild(d);acik=d;const kapat=()=>{sira++;try{oyn.pause()}catch(e){}d.remove();acik=null};d.querySelector('button').onclick=kapat;d.querySelector('a').onclick=kapat;d.onclick=e=>{if(e.target===d)kapat()};d.querySelector('button').focus();
 try{const can=(window.MASAL_MUZIK||{}).can;if(can){const a=new Audio(can);a.volume=.5;a.play().catch(()=>{})}}catch(e){}
 setTimeout(()=>{if(acik===d)seslendir([['yeni','Yeni rozet!'],rozetParca(r)].concat(aile.map(([Y])=>['odug_'+Y.kilit,'Yeni bir Odug açıldı: '+Y.ad+'!'])))},900);
 const k2=kapat;d.querySelector('button').onclick=()=>{sira++;try{oyn.pause()}catch(e){}k2()}}

/* ---------- Odug ailesi şeridi ve usta paketi ---------- */
function aileSerit(n){const L=Odug.YUZLER.map((Y,i)=>[Y,i]).filter(([Y])=>Y.kilit);const sira=L.find(([Y])=>Y.kilit>n);
 if(!sira)return `<div class="aile-serit usta-kutu">${Odug.YUZ(64,L[L.length-1][1])}<div><b>Odug Ustası oldun!</b> Bütün Odug'lar senin.<br><a class="dugme kucuk" href="#/tasarla">Kendi deneyini tasarla</a> <a class="dugme kucuk" href="#/sertifika">Ustalık sertifikan</a></div></div>`;
 const [Y,i]=sira,onceki=(L[L.indexOf(sira)-1]||[{kilit:0}])[0].kilit,yuz=Math.round(100*(n-onceki)/(Y.kilit-onceki));
 return `<a class="aile-serit" href="#/yuzler" style="color:inherit;text-decoration:none">${Odug.YUZ(64,i)}<div style="flex:1"><b>${Y.kilit-n} rozet daha:</b> ${esc(Y.ad)} açılacak.<div class="cubuk"><i style="width:${Math.max(4,yuz)}%"></i></div></div></a>`}
function ustaMi(){return Odug.rozetSayisi()>=17}
function kilitliEkran(){Odug.ekran(`<div class="w"><div class="pan" style="text-align:center">${Odug.YUZ(90,Odug.YUZLER.length-1)}<h1>Odug Ustası paketi</h1><p>Bu bölüm 17 rozet toplayınca açılır. Şu an ${Odug.rozetSayisi()} rozetin var.</p><a class="dugme ana" href="#/defter">Rozetlerime bak</a></div></div>`)}
function tasarla(){document.title='Kendi deneyini tasarla · Odug';if(!ustaMi())return kilitliEkran();
 Odug.ekran(`<div class="w" style="max-width:720px"><div class="pbas"><h1>Kendi deneyini tasarla</h1><p>Artık sen bir Odug Ustasısın. Merak ettiğin bir soruyu kendin dene ve deftere yaz. Evde deney yaparken bir büyüğün yanında olsun.</p></div>
 <form class="pan tasarla" id="tsForm" autocomplete="off">
 <label for="tsSoru">1. Neyi merak ediyorsun?</label><input id="tsSoru" maxlength="140" required placeholder="Örneğin: Buz tuzlu suda mı daha çabuk erir?">
 <label for="tsTah">2. Tahminin ne?</label><input id="tsTah" maxlength="140" required placeholder="Örneğin: Tuzlu suda daha çabuk erir.">
 <label for="tsMal">3. Neler kullanacaksın?</label><textarea id="tsMal" rows="2" maxlength="300"></textarea>
 <label for="tsNe">4. Ne yaptın?</label><textarea id="tsNe" rows="3" maxlength="500"></textarea>
 <label for="tsBul">5. Ne buldun?</label><textarea id="tsBul" rows="3" maxlength="500" required></textarea>
 <label><input type="checkbox" id="tsTut" style="width:auto"> Tahminim tuttu</label>
 <p style="margin-top:14px"><button class="dugme ana">Deftere yaz</button> <a class="dugme" href="#/defter">Vazgeç</a></p></form></div>`);
 document.getElementById('tsForm').onsubmit=e=>{e.preventDefault();const g=id=>document.getElementById(id).value.trim();const d=oku(DEF,[]);
  d.push({t:Date.now(),pk:'kendi',k:'kendi',soru:g('tsSoru'),tah:g('tsTah'),mal:g('tsMal'),ne:g('tsNe'),bul:g('tsBul'),dogru:document.getElementById('tsTut').checked});
  while(d.length>150)d.shift();yaz(DEF,d);location.hash='#/defter'}}
function sertifika(){document.title='Ustalık sertifikası · Odug';if(!ustaMi())return kilitliEkran();const v=veri();const t=new Date();
 Odug.ekran(`<div class="w"><div class="sertifika">${Odug.YUZ(110,Odug.YUZLER.length-1)}<p style="margin:4px 0;font-weight:800;letter-spacing:.1em">ODUG</p><h1>Ustalık Sertifikası</h1>
 <p>Bu sertifika</p><input class="ad" aria-label="Çocuğun adı" placeholder="adını buraya yaz" maxlength="40"><p>adlı bilim insanına,</p>
 <p>Odug'un ${v.toplam} deneyini tamamladığı, ${v.dogru} tahmini tuttuğu ve en az 17 rozet topladığı için verilmiştir.</p>
 <p style="font-weight:800">${t.getDate()} ${AYLAR[t.getMonth()]} ${t.getFullYear()}</p><p class="kucuk-not">Bar Ailesi · Odug</p></div>
 <p class="yazdirma" style="text-align:center;margin:16px 0 40px"><button class="dugme ana" type="button" id="yazdir">Yazdır</button> <a class="dugme" href="#/defter">Deftere dön</a><br><span class="kucuk-not">Yazdıramıyorsan ekran görüntüsü alıp saklayabilirsin. Yazdığın ad hiçbir yere kaydedilmez.</span></p></div>`);
 document.getElementById('yazdir').onclick=()=>{try{window.print()}catch(e){}}}
Odug.rotaEkle('tasarla',tasarla);Odug.rotaEkle('sertifika',sertifika);

/* ---------- defter ekranı ---------- */
function ekran(){document.title='Deney defterim · Odug';const R=rozetListe(),d=oku(DEF,[]).slice().reverse(),v=veri();
 const kazanilan=R.filter(r=>r.var).length;
 const rz=R.map(r=>`<button type="button" class="rozet ${r.var?'var':'yok'}" data-k="${r.k}" style="--rr:${r.renk||'#ffb020'}" aria-label="${esc(r.ad+'. '+r.ne)}"><span class="rozet-ik" aria-hidden="true">${r.var?r.i:'🔒'}</span><b>${esc(r.ad)}</b><small>${esc(r.ne)}</small></button>`).join('');
 const P=Odug.PAKETLER;
 const kayit=d.length?d.slice(0,40).map(x=>{if(x.pk==='kendi')return `<article class="defter-sayfa" style="--r:#f2b705"><div class="ds-ust"><span>${tarih(x.t)} · Kendi deneyim</span><span class="${x.dogru?'dogru':'ogrendi'}">${x.dogru?'Tahmin tuttu':'Yeni bir şey öğrendim'}</span></div>
  <h3>${esc(x.soru)}</h3><p><b>Tahminim:</b> ${esc(x.tah)}</p>${x.mal?`<p><b>Malzemeler:</b> ${esc(x.mal)}</p>`:''}${x.ne?`<p><b>Ne yaptım:</b> ${esc(x.ne)}</p>`:''}<p><b>Ne buldum:</b> ${esc(x.bul)}</p></article>`;
  const Pk=P[x.pk],D=Pk&&Pk.deneyler[x.k];if(!D)return'';
  return `<article class="defter-sayfa" style="--r:${Pk.renk}"><div class="ds-ust"><span>${tarih(x.t)} · ${esc(Pk.ad)}</span><span class="${x.dogru?'dogru':'ogrendi'}">${x.dogru?'Tahmin tuttu':'Yeni bir şey öğrendim'}</span></div>
  <h3><a href="#/${x.pk}/${x.k}">${esc(D.ad)}</a></h3><div class="yanyana ${x.dogru?'tuttu':''}"><div><small>Tahminim</small><b>${esc(x.tah)}</b>${Odug.MUHUR}</div><div><small>Gerçekte olan</small><b>${esc(x.dog)}</b></div></div>
  ${x.den&&x.den.length?`<table class="tab"><thead><tr><th>Koşul</th><th>${esc(D.olcu)}</th></tr></thead><tbody>${x.den.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>`:''}${x.n&&OdugSeviye.yas()!=='9-12'?`<p><b>Notum:</b> ${esc(x.n)}</p>`:''}${OdugSeviye.yas()==='9-12'?`<details class="not-ac"${x.n?' open':''}><summary>${x.n?'Notum':'Not ekle'}</summary>${OdugKucuk.notForm(x.t,x.n)}</details>`:''}</article>`}).join(''):
  `<div class="pan defter-bos">${Odug.YUZ(70)}<p>Defterin henüz boş. Bir deney yap, tahminini kontrol et; ne bulduğun buraya yazılsın.</p><a class="dugme ana" href="#/">Bir laboratuvar seç</a></div>`;
 Odug.ekran(`<div class="w" style="max-width:980px"><div class="pbas"><h1>Deney defterim</h1><p>Yaptığın her deney burada. Tahminin tutmasa da yazılır, çünkü bilim insanları yanıldıkları deneyi de not eder.</p></div>
 <div class="defter-ozet"><div><b>${v.toplam}</b><span>biten deney</span></div><div><b>${v.dogru}</b><span>tutan tahmin</span></div><div><b>${kazanilan} / ${R.length}</b><span>rozet</span></div></div>
 ${aileSerit(kazanilan)}
 <h2 class="defter-bas">Rozetlerim</h2><div class="rozetler">${rz}</div>
 <h2 class="defter-bas">Deneylerim</h2><div class="defter-liste">${kayit}</div>
 <p><a class="dugme" href="#/">Ana ekrana dön</a></p></div>`);
 const kutu=document.querySelector('.rozetler');if(kutu)kutu.onclick=e=>{const b=e.target.closest('.rozet');if(!b)return;const r=R.find(x=>x.k===b.dataset.k);if(r)seslendir([rozetParca(r)])}}

/* ---------- bağlantılar ---------- */
Odug.rotaEkle('defter',ekran);
Odug.anaKartEkle(`<a class="pk defter-kart" style="--r:#ffb020" href="#/defter"><span class="etiket">Rozetler · deney notların</span><h2>📒 Deney defterim</h2><p>Ne tahmin ettin, ne buldun? Kazandığın rozetler burada.</p></a>`);
Odug.deneyKanca(ctx=>{const k=document.getElementById('kontrol');if(!k)return;
 k.addEventListener('click',()=>{const S=ctx.S;if(S.tahmin===null||S.deneme.length<2)return;
  deftereYaz(ctx,S.tahmin===ctx.D.dogru);say('muhur');if(rhHash===location.hash){rhHash=null;say('rehber')}rozetBak()})});
let rhHash=null;
document.addEventListener('click',e=>{if(e.target.closest('#masalAc,#masalOku'))say('masal');if(e.target.closest('#rhBasla'))rhHash=location.hash},true);
addEventListener('hashchange',()=>setTimeout(rozetBak,300));
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='sorform'&&(document.getElementById('soruGir')||{}).value)say('soru')},true);
document.addEventListener('click',e=>{if(e.target.closest('#oneri button'))say('soru')},true);

/* ebeveyn köşesi için kısa özet */
function ebeveynOzet(){const R=rozetListe(),d=oku(DEF,[]);const t=oku(TAH,{});const P=Odug.PAKETLER;
 const zor=[];for(const pk in t)for(const [k,v] of Object.entries(t[pk]))if((v.y||0)>(v.d||0)&&P[pk]&&P[pk].deneyler[k])zor.push(P[pk].deneyler[k].ad);
 const son=d.slice(-5).reverse().map(x=>{const D=P[x.pk]&&P[x.pk].deneyler[x.k];return D?`<li>${tarih(x.t)}: ${esc(D.ad)} — ${x.dogru?'tahmini tuttu':'tahmini tutmadı, doğrusunu öğrendi'}</li>`:''}).join('');
 const s=oku(SAY,{});
 return `<h3>Deney defteri ve rozetler</h3><p>Kazanılan rozet: <b>${R.filter(r=>r.var).length} / ${R.length}</b> · Dinlenen masal: <b>${s.masal||0}</b> · Odug'a sorulan soru: <b>${s.soru||0}</b></p>
 ${son?`<p><b>Son deneyler</b></p><ul class="plan-ipucu">${son}</ul>`:''}
 ${zor.length?`<p><b>Birlikte tekrar bakabileceğiniz deneyler:</b> ${zor.slice(0,4).map(esc).join(', ')}. Bu deneylerde tahminler çoğunlukla tutmamış; "Neden böyle oldu?" bölümünü birlikte okuyabilirsiniz.</p>`:''}`}
window.OdugDefter={ebeveynOzet,rozetListe,sifirla(){try{[DEF,ROZ,SAY].forEach(k=>localStorage.removeItem(k))}catch(e){}}};
})();

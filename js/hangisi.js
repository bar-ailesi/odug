/* Odug "Hangisi?" — okumayı bilmeyen çocuklar için de resimli oyun.
   Odug sesli sorar, çocuk resme dokunur. Yanlışta Odug kızmaz, farkı anlatır (yönlendirme);
   ikinci yanlışta doğru resim parlar. İnternet yok, kayıt yok; yalnız en iyi yıldızlar bu cihazda tutulur.
   Kod: GPL-3.0-or-later. Metinler ve resimler: CC BY-NC-SA 4.0. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=()=>window.HANGISI_RESIM||{};

/* ad: ekranda ve seste; bu: "Bu bir ..." den sonra söylenen tanıtım; ipucu: aranan şeyi ayırt ettiren söz */
const N={
 bardak:{ad:'Bardak',bu:'Bu bir bardak. İçinden su içeriz.',ipucu:'Bardağın kulpu yoktur. Düz ve uzundur.'},
 fincan:{ad:'Fincan',bu:'Bu bir fincan. Kulpu var, içinde çay var.',ipucu:'Fincanın kulpu ve altında küçük bir tabağı var.'},
 surahi:{ad:'Sürahi',bu:'Bu bir sürahi. Bardaklara su döker.',ipucu:'Sürahi büyüktür. Kulpu ve suyu döktüğü bir ağzı var.'},
 kasik:{ad:'Kaşık',bu:'Bu bir kaşık. Çorbayı onunla içeriz.',ipucu:'Kaşığın ucu yuvarlak ve çukurdur.'},
 catal:{ad:'Çatal',bu:'Bu bir çatal. Yemeği onunla batırıp alırız.',ipucu:'Çatalın ucunda sivri dişler var.'},
 tabak:{ad:'Tabak',bu:'Bu bir tabak. Yemeği içine koyarız.',ipucu:'Tabak yuvarlak ve yassıdır.'},
 elma:{ad:'Elma',bu:'Bu bir elma. Kırmızı bir meyve.',ipucu:'Elma kırmızı ve yuvarlaktır, tepesinde sapı var.'},
 armut:{ad:'Armut',bu:'Bu bir armut. Sarı yeşil bir meyve.',ipucu:'Armudun altı şişman, üstü incedir.'},
 portakal:{ad:'Portakal',bu:'Bu bir portakal. Turuncu bir meyve.',ipucu:'Portakal turuncu ve top gibi yuvarlaktır.'},
 muz:{ad:'Muz',bu:'Bu bir muz. Sarı ve uzun bir meyve.',ipucu:'Muz sarıdır, uzundur ve kıvrıktır.'},
 cilek:{ad:'Çilek',bu:'Bu bir çilek. Üstünde minik çekirdekleri var.',ipucu:'Çilek kırmızıdır, üstünde minik noktalar ve yeşil yaprak var.'},
 uzum:{ad:'Üzüm',bu:'Bu bir üzüm salkımı. Minik taneleri var.',ipucu:'Üzüm, birbirine yapışık bir sürü minik taneden oluşur.'},
 kedi:{ad:'Kedi',bu:'Bu bir kedi. Miyav der.',ipucu:'Kedinin sivri kulakları ve uzun bıyıkları var.'},
 kopek:{ad:'Köpek',bu:'Bu bir köpek. Hav hav der.',ipucu:'Köpeğin kulakları sarkık, dili dışarıda.'},
 tavsan:{ad:'Tavşan',bu:'Bu bir tavşan. Havuç sever.',ipucu:'Tavşanın kulakları çok uzundur.'},
 balik:{ad:'Balık',bu:'Bu bir balık. Suda yüzer.',ipucu:'Balığın yüzgeçleri ve kuyruğu var. Suda yaşar.'},
 kus:{ad:'Kuş',bu:'Bu bir kuş. Kanatlarıyla uçar.',ipucu:'Kuşun gagası ve kanatları var.'},
 kelebek:{ad:'Kelebek',bu:'Bu bir kelebek. Çiçekten çiçeğe uçar.',ipucu:'Kelebeğin renkli, büyük dört kanadı var.'},
 araba:{ad:'Araba',bu:'Bu bir araba. Yolda gider.',ipucu:'Arabanın iki tekerleği görünür, içine birkaç kişi biner.'},
 otobus:{ad:'Otobüs',bu:'Bu bir otobüs. İçine çok kişi biner.',ipucu:'Otobüs uzundur ve bir sürü penceresi var.'},
 bisiklet:{ad:'Bisiklet',bu:'Bu bir bisiklet. Pedal çevirerek gider.',ipucu:'Bisikletin iki ince tekerleği ve bir selesi var.'},
 ucak:{ad:'Uçak',bu:'Bu bir uçak. Gökyüzünde uçar.',ipucu:'Uçağın büyük kanatları var, havada uçar.'},
 gemi:{ad:'Gemi',bu:'Bu bir gemi. Denizde yüzer.',ipucu:'Gemi suyun üstünde durur, bacası var.'},
 agac:{ad:'Ağaç',bu:'Bu bir ağaç. Gövdesi ve yaprakları var.',ipucu:'Ağacın kahverengi bir gövdesi ve yeşil yaprakları var.'},
 cicek:{ad:'Çiçek',bu:'Bu bir çiçek. Güzel kokar.',ipucu:'Çiçeğin renkli taç yaprakları ve ince bir sapı var.'},
 gunes:{ad:'Güneş',bu:'İşte güneş! Bize ışık ve sıcaklık verir.',ipucu:'Güneş sarı ve yuvarlaktır, etrafına ışık saçar.'},
 ay:{ad:'Ay',bu:'İşte ay! Geceleri gökyüzünde görünür.',ipucu:'Ay bazen böyle ince bir hilal gibi görünür.'},
 yildiz:{ad:'Yıldız',bu:'Bu bir yıldız. Geceleri parlar.',ipucu:'Yıldızın sivri uçları var.'},
 bulut:{ad:'Bulut',bu:'Bu bir bulut. Yağmur bulutlardan yağar.',ipucu:'Bulut beyaz ve pamuk gibi kabarıktır.'},
 top:{ad:'Top',bu:'Bu bir top. Onunla oyun oynarız.',ipucu:'Top yuvarlaktır ve renkli çizgileri var.'},
 kitap:{ad:'Kitap',bu:'Bu bir kitap. İçinde yazılar ve resimler var.',ipucu:'Kitabın sayfaları var, açılıp kapanır.'},
 tas:{ad:'Taş',bu:'Bu bir taş. Sert ve ağırdır.',ipucu:'Taş gri renklidir ve çok serttir.'}};

/* Birbirine benzeyenler: "Benzerler" seviyesinde birlikte çıkar */
const BENZER=[['bardak','fincan','surahi'],['kasik','catal','tabak'],['elma','portakal','cilek'],['armut','muz','elma'],['uzum','cilek','portakal'],
 ['kedi','kopek','tavsan'],['kus','kelebek','ucak'],['araba','otobus','bisiklet'],['gemi','ucak','araba'],['ay','gunes','yildiz'],
 ['bulut','yildiz','ay'],['agac','cicek','kelebek'],['top','portakal','tabak'],['balik','kus','kelebek']];

/* Düşün: bir özelliğe göre seç */
const KAVRAM=[
 {id:'canli',soru:'Hangisi canlı?',dogru:['kedi','kopek','tavsan','balik','kus','kelebek','agac','cicek'],yanlis:['tas','top','kitap','bardak','araba','tabak'],ipucu:'Canlılar büyür, beslenir ve nefes alır. Taş ya da top büyümez.'},
 {id:'gok',soru:'Hangisi gökyüzünde parlar?',dogru:['gunes','ay','yildiz'],yanlis:['top','elma','araba','kitap','portakal','tabak'],ipucu:'Başını kaldırıp gökyüzüne bakınca görürsün. Gündüz de gece de parlayanlar var.'},
 {id:'su',soru:'Hangisi suda yaşar?',dogru:['balik'],yanlis:['kedi','kus','tavsan','kopek','kelebek'],ipucu:'Suda yaşayan hayvanın yüzgeçleri var. Sudan nefes alır.'},
 {id:'agacta',soru:'Hangisi ağaçta yetişir?',dogru:['elma','armut','portakal'],yanlis:['top','kitap','bardak','balik','tas'],ipucu:'Bazı meyveler ağaç dallarında büyür.'},
 {id:'teker',soru:'Hangisinin tekerleği var?',dogru:['araba','otobus','bisiklet'],yanlis:['gemi','kus','agac','kitap','kelebek','balik'],ipucu:'Tekerlek yuvarlaktır ve döner. Yolda gidenlerde vardır.'},
 {id:'ucar',soru:'Hangisi uçar?',dogru:['kus','kelebek','ucak'],yanlis:['kedi','balik','araba','tavsan','agac','tas'],ipucu:'Uçabilmek için kanat gerekir.'},
 {id:'meyve',soru:'Hangisi meyve?',dogru:['elma','armut','portakal','muz','cilek','uzum'],yanlis:['top','tas','kitap','kasik','kedi','bulut'],ipucu:'Meyveler bitkilerde yetişir ve tatlıdır.'}];

const SEVIYE=[
 {id:'kolay',ad:'Kolay',kisa:'3 resim',adet:3,renk:'#22b07d'},
 {id:'orta',ad:'Orta',kisa:'4 resim',adet:4,renk:'#3d7bff'},
 {id:'benzer',ad:'Benzerler',kisa:'Dikkatli bak!',adet:3,renk:'#ff7a45'},
 {id:'dusun',ad:'Düşün',kisa:'Canlı mı, uçar mı?',adet:3,renk:'#b05cff'}];
const TUR=10;
const BRAVO=['Aferin!','Harika, buldun!','Süper!','Çok güzel!','Bravo!'];

/* ---------- ses: önce Bar'ın kayıtlı sesi, yoksa telefonun Türkçe sesi ---------- */
let calan=null;
/* Tek bir ses çalar: telefonlarda (özellikle iPhone) ilk dokunuşta açılır, sonra hep o kullanılır. */
const oynatici=new Audio();oynatici.preload='auto';let acildi=false;
const SESSIZ='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQxAADB8AhSmxhIIEVCSiJrDCQBTcu3UrAIwUdkRgQbFAZC1CQEwTJ9mjRvBA4UOLD8nKVOWfh+UlK3z/177OXrfOdKl7pyn3Xf//WreyTRUoAWgBgkOAGbZHBgG1OF6zM82DWbZaUmMBptgQhGjsyYqc9ae9XFz280948NMBWInljyzsNRFLPWdnZGWrddDsjK1unuSrVN9jJsK8KuQtQCtMBjCEtImISdNKJOopIpBFpNSMbIHCSRpRR5iakjTiyzLhchUUBwCgyKiweBv/7UsQbg8isVNoMPMjAAAA0gAAABEVFGmgqK////9bP/6XCykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq';
function sesAc(){if(acildi||!oynatici.paused)return;acildi=true;try{oynatici.src=SESSIZ;const p=oynatici.play();p&&p.catch(e=>{if(e&&e.name==='NotAllowedError')acildi=false})}catch(e){acildi=false}}
document.addEventListener('pointerdown',sesAc,{capture:true});document.addEventListener('keydown',sesAc,{capture:true});
const engellendi=()=>{const d=document.getElementById('hgDinle');if(d)d.classList.add('cagir')};
const kayitli=id=>((window.HANGISI_SES||{})[id]);
let sesYukleniyor=null;
function sesPaketi(){if(window.HANGISI_SES||!window.HANGISI_SES_YOL)return Promise.resolve();if(sesYukleniyor)return sesYukleniyor;
 sesYukleniyor=new Promise(r=>{const e=document.createElement('script');e.src=window.HANGISI_SES_YOL;e.onload=r;e.onerror=()=>{sesYukleniyor=null;r()};document.head.appendChild(e)});return sesYukleniyor}
function sus(){try{oynatici.pause()}catch(e){}if(calan){calan=null}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
/* parcalar: [[sesKimliği, metin], ...] sırayla söylenir. Kayıtlı ses yoksa telefonun Türkçe sesi okur. */
let soyNo=0;
function soyle(parcalar){sus();const benim=++soyNo;let i=0;
 const sonraki=()=>{if(benim!==soyNo||i>=parcalar.length)return;const [id,metin]=parcalar[i++];const d=kayitli(id);
  const sentez=()=>{let bitti=false;const devam=()=>{if(!bitti){bitti=true;setTimeout(sonraki,120)}};
   try{const ss=window.speechSynthesis;if(!ss)return devam();const u=new SpeechSynthesisUtterance(metin);u.lang='tr-TR';
    const v=ss.getVoices().find(v=>/^tr/i.test(v.lang)&&v.localService);if(!v)return devam();u.voice=v;u.rate=.92;u.onend=devam;u.onerror=devam;ss.speak(u);
    setTimeout(devam,1500+metin.length*110)}catch(e){devam()}};
  if(d){const a=oynatici;calan=a;a.onended=()=>setTimeout(sonraki,150);a.onerror=sentez;a.src=d;const pr=a.play();pr&&pr.then(()=>{acildi=true;const x=document.getElementById('hgDinle');x&&x.classList.remove('cagir')}).catch(e=>{if(e&&e.name==='NotAllowedError'){engellendi();return}sentez()})}else sentez()};
 sonraki()}

/* ---------- kayıt: yalnız en iyi yıldızlar ---------- */
const KAYIT='odug.hangisi.v1';
const enIyiOku=()=>{try{return JSON.parse(localStorage.getItem(KAYIT))||{}}catch(e){return {}}};
function enIyiYaz(sev,y){try{const d=enIyiOku();if(!(d[sev]>=y)){d[sev]=y;localStorage.setItem(KAYIT,JSON.stringify(d))}}catch(e){}}

/* ---------- soru üretimi ---------- */
const karistir=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const HEPSI=Object.keys(N);
/* Bir turun 10 sorusu baştan hazırlanır: aynı resim bir turda iki kez sorulmaz. */
function desteYap(sev){const D=[],kul=new Set();
 if(sev.id==='dusun'){const sira=karistir(KAVRAM).concat(karistir(KAVRAM));
  for(const k of sira){if(D.length>=TUR)break;const hedef=karistir(k.dogru).find(x=>!kul.has(x));if(!hedef)continue;kul.add(hedef);
   D.push({tur:'kavram',k,hedef,secenek:karistir([hedef,...karistir(k.yanlis).slice(0,sev.adet-1)])})}}
 else if(sev.id==='benzer'){for(const g of karistir(BENZER)){if(D.length>=TUR)break;const hedef=karistir(g).find(x=>!kul.has(x));if(!hedef)continue;kul.add(hedef);
   D.push({tur:'ad',hedef,secenek:karistir(g)})}}
 else for(const hedef of karistir(HEPSI).slice(0,TUR)){
  const yasak=new Set(BENZER.filter(g=>g.includes(hedef)).flat());
  D.push({tur:'ad',hedef,secenek:karistir([hedef,...karistir(HEPSI.filter(x=>x!==hedef&&!yasak.has(x))).slice(0,sev.adet-1)])})}
 return D}
const soruMetni=s=>s.tur==='kavram'?s.k.soru:N[s.hedef].ad+' hangisi?';
const soruSesi=s=>s.tur==='kavram'?'k_'+s.k.id+'_soru':s.hedef+'_soru';

/* ---------- ekranlar ---------- */
function giris(){document.title='Hangisi? · Odug';sus();sesPaketi();const iyi=enIyiOku();
 Odug.ekran(`<div class="w"><div class="pbas hg-bas">${Odug.YUZ(84)}<div><h1>Hangisi?</h1><p>Odug bir şey sorar, sen resme dokunursun. Okuma bilmesen de oynayabilirsin, Odug sorusunu sesli söyler. Yanılırsan Odug sana ipucu verir.</p></div></div>
 <div class="hg-seviyeler">${SEVIYE.map(v=>`<a class="pk hg-sv" style="--r:${v.renk}" href="#/hangisi/${v.id}"><span class="etiket">${esc(v.kisa)}</span><h2>${esc(v.ad)}</h2><span class="hg-yildiz" aria-label="En iyi: ${iyi[v.id]||0} / ${TUR} yıldız">${'★'.repeat(Math.round((iyi[v.id]||0)/2))}${'☆'.repeat(5-Math.round((iyi[v.id]||0)/2))}</span></a>`).join('')}</div>
 <p class="kay">Bir büyüğün yanında oynamak daha eğlenceli. Ses gelmiyorsa telefonun sesini aç.</p></div>`)}

function oyun(sevId){const sev=SEVIYE.find(v=>v.id===sevId);if(!sev)return giris();document.title=sev.ad+' · Hangisi? · Odug';
 let no=0,yildiz=0,s=null,yanlis=0,kilit=false;const deste=desteYap(sev);
 Odug.ekran(`<div class="w hg" style="--r:${sev.renk}"><div class="hg-ust"><a class="dugme kucuk" href="#/hangisi">← Seviyeler</a><span class="hg-sayac" id="hgSayac"></span></div>
 <div class="hg-soru"><span class="hg-yuz" id="hgYuz">${Odug.YUZ(70)}</span><div class="hg-balon"><b id="hgSoru"></b><p id="hgNot" aria-live="polite"></p></div>
 <button type="button" class="dinle hg-dinle" id="hgDinle" aria-label="Soruyu tekrar dinle"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>
 <div class="hg-izgara" id="hgIzgara"></div></div>`,sus);
 const sayac=()=>{$('hgSayac').textContent=`${Math.min(no+1,TUR)} / ${TUR}  ·  ★ ${yildiz}`};
 const yeni=()=>{if(no>=TUR||!deste[no])return bitti();s=deste[no];yanlis=0;kilit=false;sayac();
  $('hgSoru').textContent=soruMetni(s);$('hgNot').textContent='';$('hgYuz').classList.remove('sevinc');
  const iz=$('hgIzgara');iz.className='hg-izgara n'+s.secenek.length;
  iz.innerHTML=s.secenek.map(k=>`<button type="button" class="hg-resim" data-k="${k}" aria-label="${esc(N[k].ad)}"><svg viewBox="0 0 100 100" aria-hidden="true">${R()[k]}</svg></button>`).join('');
  soyle([[soruSesi(s),soruMetni(s)]])};
 $('hgDinle').onclick=()=>soyle([[soruSesi(s),soruMetni(s)]]);
 $('hgIzgara').onclick=e=>{const b=e.target.closest('.hg-resim');if(!b||kilit||b.disabled)return;const k=b.dataset.k;
  if(k===s.hedef){kilit=true;const puan=yanlis===0?1:0;yildiz+=puan;b.classList.add('dogru');$('hgYuz').classList.add('sevinc');
   for(const x of $('hgIzgara').children)if(x!==b)x.classList.add('soluk');
   const bi=Math.floor(Math.random()*BRAVO.length);
   const ek=s.tur==='kavram'?N[k].bu:'';
   $('hgNot').textContent=BRAVO[bi]+(puan?' Bir yıldız kazandın.':'')+(ek?' '+ek:'');
   soyle([['bravo'+(bi+1),BRAVO[bi]]].concat(ek?[[k+'_bu',ek]]:[]));sayac();
   no++;setTimeout(yeni,ek?3200:1700);return}
  yanlis++;b.classList.remove('yanlis');void b.offsetWidth;b.classList.add('yanlis');b.disabled=true;
  if(s.tur==='kavram'){$('hgNot').textContent=N[k].bu+' '+s.k.ipucu;soyle([[k+'_bu',N[k].bu],['k_'+s.k.id+'_ipucu',s.k.ipucu]])}
  else{$('hgNot').textContent=N[k].bu+' '+N[s.hedef].ipucu;soyle([[k+'_bu',N[k].bu],[s.hedef+'_ipucu',N[s.hedef].ipucu]])}
  if(yanlis>=2){const d=$('hgIzgara').querySelector(`[data-k="${s.hedef}"]`);d&&d.classList.add('isaret')}};
 function bitti(){enIyiYaz(sev.id,yildiz);sus();const metin=yildiz>=8?'Muhteşemsin! Neredeyse hepsini ilk seferde buldun.':yildiz>=5?'Çok iyi gidiyorsun! Bir tur daha oynayalım mı?':'Güzel deneme! Her oyunda daha iyi göreceksin.';
  Odug.ekran(`<div class="w hg-son" style="--r:${sev.renk}">${Odug.YUZ(130)}<h1>${yildiz} yıldız!</h1><div class="hg-buyuk">${'★'.repeat(yildiz)}<span>${'☆'.repeat(TUR-yildiz)}</span></div><p>${esc(metin)}</p>
  <p><a class="dugme ana" href="#/hangisi/${sev.id}?${Date.now()}">Bir daha oyna</a> <a class="dugme" href="#/hangisi">Başka seviye</a></p></div>`,sus);
  soyle([[yildiz>=8?'son_cok':yildiz>=5?'son_iyi':'son_deneme',metin]])}
 sesPaketi().then(yeni)}

Odug.rotaEkle('hangisi',h=>h[1]?oyun(h[1].split('?')[0]):giris());
Odug.anaKartEkle(`<a class="pk hg-ana" style="--r:#ffb020" href="#/hangisi"><span class="etiket">Resimli oyun · okumayan da oynar</span><h2>Hangisi?</h2><p>Odug sorar, sen resme dokunursun. Bardak hangisi? Hangisi canlı?</p><div class="hg-mini">${['bardak','kedi','elma','yildiz'].map(k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${R()[k]||''}</svg>`).join('')}</div></a>`);
/* Bar'ın sesiyle kaydedilecek cümlelerin listesi (işçiye verilir) */
Odug.hangisiCumleler=()=>{const L=[];for(const [k,v] of Object.entries(N)){L.push([k+'_soru',v.ad+' hangisi?'],[k+'_bu',v.bu],[k+'_ipucu',v.ipucu])}
 for(const k of KAVRAM)L.push(['k_'+k.id+'_soru',k.soru],['k_'+k.id+'_ipucu',k.ipucu]);
 BRAVO.forEach((b,i)=>L.push(['bravo'+(i+1),b]));
 L.push(['son_cok','Muhteşemsin! Neredeyse hepsini ilk seferde buldun.'],['son_iyi','Çok iyi gidiyorsun! Bir tur daha oynayalım mı?'],['son_deneme','Güzel deneme! Her oyunda daha iyi göreceksin.']);return L};
})();

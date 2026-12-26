/* Odug "Hangisi?" — okumayı bilmeyen çocuklar için de resimli oyun.
   Odug sesli sorar, çocuk resme dokunur. Yanlışta Odug kızmaz, farkı anlatır (yönlendirme);
   ikinci yanlışta doğru resim parlar. İnternet yok, kayıt yok; yalnız en iyi yıldızlar bu cihazda tutulur.
   Kod: GPL-3.0-or-later. Metinler ve resimler: CC BY-NC-SA 4.0. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=()=>window.HANGISI_RESIM||{};
/* 3D görünüm (v0.8.1, Ahmet'in isteği): çizimlere ışık, hacim ve gölge veren tek bir süzgeç. Az hareket isteyen/eski cihazda da çalışır; süzgeç yoksa düz çizim görünür. */
(function(){const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><filter id="hgHacim" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="5" specularConstant="0.9" specularExponent="18" lighting-color="#ffffff" result="s"><fePointLight x="-30" y="-50" z="120"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feDiffuseLighting in="b" surfaceScale="4" diffuseConstant="1" lighting-color="#ffffff" result="d"><feDistantLight azimuth="225" elevation="55"/></feDiffuseLighting><feComposite in="d" in2="SourceAlpha" operator="in" result="d2"/><feBlend in="SourceGraphic" in2="d2" mode="multiply" result="gm"/><feComposite in="gm" in2="SourceGraphic" operator="arithmetic" k1="0" k2="0.55" k3="0.5" k4="0.02" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="g2"/><feComposite in="s2" in2="g2" operator="arithmetic" k1="0" k2="0.75" k3="1" k4="0" result="lit"/><feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="gb"/><feOffset in="gb" dx="3" dy="6" result="go"/><feFlood flood-color="#1f2340" flood-opacity=".28"/><feComposite in2="go" operator="in" result="golge"/><feMerge><feMergeNode in="golge"/><feMergeNode in="lit"/></feMerge></filter></defs></svg>';document.body.appendChild(d.firstChild)})();
const resim=(k,cls='')=>`<svg viewBox="0 0 100 100" aria-hidden="true" style="overflow:visible"${cls?` class="${cls}"`:''}><g filter="url(#hgHacim)">${R()[k]||''}</g></svg>`;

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


/* Laboratuvar resimleri (biyoloji, fizik, kimya) */
Object.assign(N,{
 kalp:{ad:'Kalp',bu:'Bu kalp. Kanı bütün vücuda pompalar.',ipucu:'Kalp göğsümüzde durur ve hiç durmadan atar.'},
 akciger:{ad:'Akciğer',bu:'Bunlar akciğerler. Nefes alınca havayla dolarlar.',ipucu:'Akciğerler iki tanedir, göğsümüzün iki yanında durur.'},
 beyin:{ad:'Beyin',bu:'Bu beyin. Düşünmemizi ve hatırlamamızı sağlar.',ipucu:'Beyin kafamızın içindedir ve kıvrım kıvrımdır.'},
 dis:{ad:'Diş',bu:'Bu bir diş. Yemeği onunla çiğneriz.',ipucu:'Diş beyaz ve serttir, ağzımızın içindedir.'},
 goz:{ad:'Göz',bu:'Bu bir göz. Onunla görürüz.',ipucu:'Gözün ortasında yuvarlak, koyu bir bebek var.'},
 kemik:{ad:'Kemik',bu:'Bu bir kemik. Vücudumuzu dik tutar.',ipucu:'Kemik serttir, iki ucu yumru yumrudur.'},
 yaprak:{ad:'Yaprak',bu:'Bu bir yaprak. Bitki, güneş ışığıyla yaprağında besin yapar.',ipucu:'Yaprak yeşildir ve üstünde damarları var.'},
 tohum:{ad:'Tohum',bu:'Bu bir tohum. İçinden yeni bir bitki çıkar.',ipucu:'Tohumun içinden minik bir filiz çıkıyor.'},
 hucre:{ad:'Hücre',bu:'Bu bir bitki hücresi. Bütün canlılar hücrelerden oluşur.',ipucu:'Hücreyi ancak mikroskopla görürüz. Ortasında yuvarlak bir çekirdeği var.'},
 kurbaga:{ad:'Kurbağa',bu:'Bu bir kurbağa. Hem suda hem karada yaşar.',ipucu:'Kurbağa yeşildir, iri gözleri ve uzun arka bacakları var.'},
 mantar:{ad:'Mantar',bu:'Bu bir mantar. Mantarlar ne bitkidir ne hayvan, ayrı bir canlı grubudur.',ipucu:'Mantarın şapka gibi bir başı ve bir sapı var.'},
 miknatis:{ad:'Mıknatıs',bu:'Bu bir mıknatıs. Demiri kendine çeker.',ipucu:'Mıknatıs at nalı gibi kıvrıktır, uçlarında N ve S yazar.'},
 civi:{ad:'Çivi',bu:'Bu bir çivi. Demirden yapılır.',ipucu:'Çivinin sivri bir ucu ve düz bir başı var.'},
 atac:{ad:'Ataç',bu:'Bu bir ataç. Kâğıtları bir arada tutar.',ipucu:'Ataç, kıvrılmış ince bir teldir.'},
 anahtar:{ad:'Anahtar',bu:'Bu bir anahtar. Kapıyı açar.',ipucu:'Anahtarın yuvarlak bir başı ve dişli bir ucu var.'},
 tuy:{ad:'Tüy',bu:'Bu bir kuş tüyü. Çok hafiftir.',ipucu:'Tüy ince ve hafiftir, rüzgârda uçar.'},
 ampul:{ad:'Ampul',bu:'Bu bir ampul. Elektrikle ışık verir.',ipucu:'Ampul armut biçimindedir, içinde ince bir tel var.'},
 mum:{ad:'Mum',bu:'Bu bir mum. Yanınca ışık verir.',ipucu:'Mumun tepesinde küçük bir alev var.'},
 fener:{ad:'El feneri',bu:'Bu bir el feneri. Pille ışık verir.',ipucu:'El fenerinin ucundan ışık çıkar.'},
 kutuk:{ad:'Kütük',bu:'Bu bir ağaç kütüğü. Tahta suda yüzer.',ipucu:'Kütük kahverengi ve yuvarlaktır, ucunda halkaları var.'},
 ordek:{ad:'Oyuncak ördek',bu:'Bu bir oyuncak ördek. Suda yüzer.',ipucu:'Oyuncak ördek sarıdır ve suyun üstünde durur.'},
 sut:{ad:'Süt',bu:'Bu bir kutu süt. Süt bir sıvıdır.',ipucu:'Süt kutusunun üstünde süt yazar.'},
 buz:{ad:'Buz',bu:'Bu bir buz küpü. Buz, donmuş sudur.',ipucu:'Buz şeffaf ve soğuktur, ısınınca erir.'},
 dondurma:{ad:'Dondurma',bu:'Bu bir dondurma. Sıcakta erir.',ipucu:'Dondurma bir külahın içindedir.'},
 limon:{ad:'Limon',bu:'Bu bir limon. Tadı ekşidir.',ipucu:'Limon sarıdır, iki ucu sivridir.'},
 seker:{ad:'Şeker',bu:'Bu bir küp şeker. Tadı tatlıdır.',ipucu:'Küp şeker beyaz bir küptür.'},
 tuz:{ad:'Tuz',bu:'Bu bir tuzluk. Tuz suda çözünür.',ipucu:'Tuzluğun üstünde küçük delikler var.'},
 cikolata:{ad:'Çikolata',bu:'Bu bir çikolata. Sıcakta erir.',ipucu:'Çikolata kahverengidir ve kare kare bölünür.'},
 ekmek:{ad:'Ekmek',bu:'Bu bir ekmek. Fırında pişer.',ipucu:'Ekmeğin üstü kızarmıştır ve çizikleri var.'},
 balon:{ad:'Balon',bu:'Bu bir balon. İçinde hava, yani gaz var.',ipucu:'Balon yuvarlaktır ve bir ipi var.'},
 meyvesuyu:{ad:'Meyve suyu',bu:'Bu bir bardak meyve suyu. Meyve suyu bir sıvıdır.',ipucu:'Meyve suyunun içinde bir pipet var.'}});

/* Laboratuvarların Hangisi? soruları: yarısı adıyla, yarısı özelliğiyle */
const LAB={
 biyoloji:{ad:'Biyoloji',renk:'#22b07d',adlar:['kalp','akciger','beyin','dis','goz','kemik','yaprak','tohum','hucre','kurbaga','mantar'],kavram:[
  {id:'b_bitki',soru:'Hangisi bitki?',dogru:['agac','cicek','yaprak'],yanlis:['kedi','balik','kus','kurbaga','tas','mantar'],ipucu:'Bitkiler toprakta büyür, yeşil yaprakları vardır ve yer değiştirmez.'},
  {id:'b_hayvan',soru:'Hangisi hayvan?',dogru:['kedi','balik','kus','kurbaga','kelebek','tavsan'],yanlis:['agac','cicek','mantar','tas','yaprak'],ipucu:'Hayvanlar hareket eder ve beslenmek için yiyecek arar.'},
  {id:'b_pompa',soru:'Hangisi kanı vücuda pompalar?',dogru:['kalp'],yanlis:['akciger','beyin','dis','goz','kemik'],ipucu:'Kanı pompalayan organ göğsümüzde hiç durmadan atar.'},
  {id:'b_nefes',soru:'Hangisiyle nefes alırız?',dogru:['akciger'],yanlis:['kalp','beyin','dis','kemik','goz'],ipucu:'Nefes alınca hava, göğsümüzdeki iki organa dolar.'},
  {id:'b_gor',soru:'Hangisiyle görürüz?',dogru:['goz'],yanlis:['dis','kemik','kalp','beyin'],ipucu:'Bir şeye bakarken onu kullanırız.'},
  {id:'b_dusun',soru:'Hangisiyle düşünürüz?',dogru:['beyin'],yanlis:['kalp','dis','kemik','akciger'],ipucu:'Düşünmemizi sağlayan organ kafamızın içindedir.'},
  {id:'b_ikisi',soru:'Hangisi hem suda hem karada yaşar?',dogru:['kurbaga'],yanlis:['balik','kedi','kus','tavsan'],ipucu:'Bu hayvan yavruyken suda yaşar, büyüyünce karaya da çıkar.'}]},
 fizik:{ad:'Fizik',renk:'#3d7bff',adlar:['miknatis','civi','atac','anahtar','tuy','ampul','mum','fener','kutuk','ordek','top'],kavram:[
  {id:'f_miknatis',soru:'Hangisi mıknatısa yapışır?',dogru:['civi','atac'],yanlis:['tuy','kitap','elma','kutuk','top'],ipucu:'Mıknatıs demirden yapılmış şeyleri çeker. Kâğıt, tahta ve plastik yapışmaz.'},
  {id:'f_yuzer',soru:'Hangisi suda yüzer?',dogru:['kutuk','ordek','top'],yanlis:['tas','civi','anahtar'],ipucu:'Hafif ve içi hava dolu şeyler suyun üstünde kalır. Taş ve demir batar.'},
  {id:'f_isik',soru:'Hangisi ışık verir?',dogru:['ampul','mum','fener','gunes'],yanlis:['kitap','tas','top','anahtar','kutuk'],ipucu:'Işık veren şeyler karanlıkta etrafı aydınlatır.'},
  {id:'f_hafif',soru:'Hangisi en hafif?',dogru:['tuy'],yanlis:['tas','kutuk','kitap','anahtar'],ipucu:'O kadar hafiftir ki üflesen uçar.'},
  {id:'f_yuvarlan',soru:'Hangisi itince yuvarlanır?',dogru:['top'],yanlis:['kitap','anahtar','tuy','ekmek'],ipucu:'Yuvarlak şeyler itince yuvarlanır.'}]},
 kimya:{ad:'Kimya',renk:'#ff7a45',adlar:['sut','buz','dondurma','limon','seker','tuz','cikolata','ekmek','balon','meyvesuyu','mum'],kavram:[
  {id:'k_sivi',soru:'Hangisi sıvı?',dogru:['sut','meyvesuyu'],yanlis:['tas','buz','ekmek','seker','kitap','civi'],ipucu:'Sıvılar akar, bardağa dökülür ve kabın şeklini alır.'},
  {id:'k_kati',soru:'Hangisi katı?',dogru:['tas','buz','kitap','civi','seker'],yanlis:['sut','meyvesuyu'],ipucu:'Katıların kendi şekli vardır, elimizle tutabiliriz.'},
  {id:'k_erir',soru:'Hangisi sıcakta erir?',dogru:['buz','dondurma','cikolata','mum'],yanlis:['tas','civi','kitap','anahtar'],ipucu:'Bazı katılar ısınınca yumuşar ve sıvı olur. Buna erime denir.'},
  {id:'k_eksi',soru:'Hangisinin tadı ekşi?',dogru:['limon'],yanlis:['seker','sut','ekmek','cikolata'],ipucu:'Ekşi şeyler yüzümüzü buruşturur. Sarı, sivri uçlu bir meyve düşün.'},
  {id:'k_tatli',soru:'Hangisinin tadı tatlı?',dogru:['seker','cikolata','dondurma'],yanlis:['limon','tuz'],ipucu:'Tatlı şeylerin içinde şeker vardır.'},
  {id:'k_cozunur',soru:'Hangisi suda çözünür?',dogru:['seker','tuz'],yanlis:['tas','civi','kutuk','anahtar'],ipucu:'Suda çözünen şey karıştırınca kaybolmuş gibi görünür ama hâlâ suyun içindedir.'},
  {id:'k_gaz',soru:'Hangisinin içinde gaz var?',dogru:['balon'],yanlis:['tas','sut','civi','seker'],ipucu:'Gazları göremeyiz ama bir şeyi şişirebilirler.'}]}};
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
SEVIYE.push(...Object.entries(LAB).map(([id,L])=>({id,ad:L.ad,kisa:'Resimli sorular',adet:3,renk:L.renk,lab:true})));
const TUR=10;
const KAVRAM_HEPSI=KAVRAM.concat(...Object.values(LAB).map(L=>L.kavram));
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
/* tek bir ses dosyasını bir kez yükler; soyle() yüklenmekte olanı kısa süre bekler */
const ekSes={};let bekleyen=0;
function sesEk(y){if(ekSes[y])return ekSes[y];bekleyen++;return ekSes[y]=new Promise(r=>{const e=document.createElement('script');e.src=y;const b=o=>{bekleyen--;if(!o)delete ekSes[y];r(o)};e.onload=()=>b(true);e.onerror=()=>b(false);document.head.appendChild(e)})}
function sesPaketi(){const yol=[].concat(window.HANGISI_SES_YOL||[]);if(!yol.length)return Promise.resolve();if(sesYukleniyor)return sesYukleniyor;
 const yukle=y=>new Promise(r=>{const e=document.createElement('script');e.src=y;e.onload=()=>r(true);e.onerror=()=>r(false);document.head.appendChild(e)});
 sesYukleniyor=Promise.all(yol.map(yukle)).then(s=>{if(s.includes(false))sesYukleniyor=null});return sesYukleniyor}
function sus(){try{oynatici.pause()}catch(e){}if(calan){calan=null}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
/* parcalar: [[sesKimliği, metin], ...] sırayla söylenir. Kayıtlı ses yoksa telefonun Türkçe sesi okur. */
let soyNo=0;
function soyle(parcalar){sus();const benim=++soyNo;let i=0;const t0=Date.now();
 const basla=()=>{if(benim!==soyNo)return;if(bekleyen>0&&!kayitli(parcalar[0]&&parcalar[0][0])&&Date.now()-t0<5000)return void setTimeout(basla,120);sonraki()};
 const sonraki=()=>{if(benim!==soyNo)return;if(i>=parcalar.length){document.querySelectorAll('.soyluyor').forEach(x=>x.classList.remove('soyluyor'));return}const [id,metin,el]=parcalar[i++];document.querySelectorAll('.soyluyor').forEach(x=>x.classList.remove('soyluyor'));if(el&&el.isConnected)el.classList.add('soyluyor');const d=kayitli(id);
  const sentez=()=>{let bitti=false;const devam=()=>{if(!bitti){bitti=true;setTimeout(sonraki,120)}};
   try{const ss=window.speechSynthesis;if(!ss)return devam();const u=new SpeechSynthesisUtterance(metin);u.lang='tr-TR';
    const v=ss.getVoices().find(v=>/^tr/i.test(v.lang)&&v.localService);if(!v)return devam();u.voice=v;u.rate=.92;u.onend=devam;u.onerror=devam;ss.speak(u);
    setTimeout(devam,1500+metin.length*110)}catch(e){devam()}};
  if(d){const a=oynatici;calan=a;a.onended=()=>setTimeout(sonraki,150);a.onerror=sentez;a.src=d;const pr=a.play();pr&&pr.then(()=>{acildi=true;const x=document.getElementById('hgDinle');x&&x.classList.remove('cagir')}).catch(e=>{if(e&&e.name==='NotAllowedError'){engellendi();return}sentez()})}else sentez()};
 basla()}

/* ---------- kayıt: yalnız en iyi yıldızlar ---------- */
const KAYIT='odug.hangisi.v1';
const enIyiOku=()=>{try{return JSON.parse(localStorage.getItem(KAYIT))||{}}catch(e){return {}}};
function enIyiYaz(sev,y){try{const d=enIyiOku();if(!(d[sev]>=y)){d[sev]=y;localStorage.setItem(KAYIT,JSON.stringify(d))}}catch(e){}}

/* ---------- soru üretimi ---------- */
const karistir=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const HEPSI=Object.keys(N);
/* Bir turun 10 sorusu baştan hazırlanır: aynı resim bir turda iki kez sorulmaz. */
function desteYap(sev){const D=[],kul=new Set();
 if(LAB[sev.id]){const L=LAB[sev.id];const ad=karistir(L.adlar),kv=karistir(L.kavram).concat(karistir(L.kavram));let ai=0,ki=0;
  for(let n=0;n<TUR*3&&D.length<TUR;n++){
   if(n%2===0&&ai<ad.length){const hedef=ad[ai++];if(kul.has(hedef))continue;kul.add(hedef);D.push({tur:'ad',hedef,secenek:karistir([hedef,...karistir(L.adlar.filter(x=>x!==hedef)).slice(0,sev.adet-1)])})}
   else if(ki<kv.length){const k=kv[ki++];const hedef=karistir(k.dogru).find(x=>!kul.has(x));if(!hedef)continue;kul.add(hedef);D.push({tur:'kavram',k,hedef,secenek:karistir([hedef,...karistir(k.yanlis.filter(x=>!kul.has(x)||true)).slice(0,sev.adet-1)])})}}}
 else if(sev.id==='dusun'){const sira=karistir(KAVRAM).concat(karistir(KAVRAM));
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
function giris(){document.title='Hangisi? · Odug';Odug.sonYaz({h:'#/hangisi',ad:'Hangisi?'});sus();sesPaketi();const iyi=enIyiOku();
 Odug.ekran(`<div class="w"><div class="pbas hg-bas">${Odug.YUZ(84)}<div><h1>Hangisi?</h1><p>Odug bir şey sorar, sen resme dokunursun. Okuma bilmesen de oynayabilirsin, Odug sorusunu sesli söyler. Yanılırsan Odug sana ipucu verir.</p></div></div>
 <div class="hg-seviyeler">${SEVIYE.filter(v=>!v.lab).map(v=>`<a class="pk hg-sv" style="--r:${v.renk}" href="#/hangisi/${v.id}"><span class="etiket">${esc(v.kisa)}</span><h2>${esc(v.ad)}</h2><span class="hg-yildiz" aria-label="En iyi: ${iyi[v.id]||0} / ${TUR} yıldız">${'★'.repeat(Math.round((iyi[v.id]||0)/2))}${'☆'.repeat(5-Math.round((iyi[v.id]||0)/2))}</span></a>`).join('')}</div>
 <h2 class="hg-ara">Laboratuvarlarda Hangisi?</h2><div class="hg-seviyeler">${SEVIYE.filter(v=>v.lab).map(v=>`<a class="pk hg-sv" style="--r:${v.renk}" href="#/hangisi/${v.id}"><span class="etiket">${esc(v.kisa)}</span><h2>${esc(v.ad)}</h2><span class="hg-yildiz" aria-label="En iyi: ${iyi[v.id]||0} / ${TUR} yıldız">${'★'.repeat(Math.round((iyi[v.id]||0)/2))}${'☆'.repeat(5-Math.round((iyi[v.id]||0)/2))}</span></a>`).join('')}</div>
 <p class="kay">Bir büyüğün yanında oynamak daha eğlenceli. Ses gelmiyorsa telefonun sesini aç.</p></div>`)}

function oyun(sevId){const sev=SEVIYE.find(v=>v.id===sevId);if(!sev)return giris();document.title=sev.ad+' · Hangisi? · Odug';
 let no=0,yildiz=0,s=null,yanlis=0,kilit=false;const deste=desteYap(sev);
 Odug.ekran(`<div class="w hg" style="--r:${sev.renk}"><div class="hg-ust"><a class="dugme kucuk" href="#/hangisi">← Seviyeler</a><span class="hg-sayac" id="hgSayac"></span></div>
 <div class="hg-soru"><span class="hg-yuz" id="hgYuz">${Odug.YUZ(70)}</span><div class="hg-balon"><b id="hgSoru"></b><p id="hgNot" aria-live="polite"></p></div>
 <button type="button" class="dinle hg-dinle" id="hgDinle" aria-label="Soruyu tekrar dinle"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>
 <div class="hg-izgara" id="hgIzgara"></div></div>`,sus);
 const sayac=()=>{$('hgSayac').textContent=`${Math.min(no+1,TUR)} / ${TUR}  ·  ★ ${yildiz}`};
 const yeni=()=>{if(no>=TUR||!deste[no])return bitti();s=deste[no];yanlis=0;kilit=false;sayac();
  $('hgSoru').textContent=soruMetni(s);$('hgNot').textContent='';$('hgYuz').classList.remove('sevinc');$('hgYuz').innerHTML=Odug.YUZ(70);
  const iz=$('hgIzgara');iz.className='hg-izgara n'+s.secenek.length;
  iz.innerHTML=s.secenek.map(k=>`<button type="button" class="hg-resim" data-k="${k}" aria-label="${esc(N[k].ad)}">${resim(k)}</button>`).join('');
  soyle([[soruSesi(s),soruMetni(s)]])};
 $('hgDinle').onclick=()=>soyle([[soruSesi(s),soruMetni(s)]]);
 $('hgIzgara').onclick=e=>{const b=e.target.closest('.hg-resim');if(!b||kilit||b.disabled)return;const k=b.dataset.k;
  if(k===s.hedef){kilit=true;const puan=yanlis===0?1:0;yildiz+=puan;b.classList.add('dogru');$('hgYuz').classList.add('sevinc');$('hgYuz').innerHTML=Odug.YUZ(70,undefined,'sevinc');
   for(const x of $('hgIzgara').children)if(x!==b)x.classList.add('soluk');
   const bi=Math.floor(Math.random()*BRAVO.length);
   const ek=s.tur==='kavram'?N[k].bu:'';
   $('hgNot').textContent=BRAVO[bi]+(puan?' Bir yıldız kazandın.':'')+(ek?' '+ek:'');
   soyle([['bravo'+(bi+1),BRAVO[bi]]].concat(ek?[[k+'_bu',ek]]:[]));sayac();
   no++;setTimeout(yeni,ek?3200:1700);return}
  yanlis++;$('hgYuz').innerHTML=Odug.YUZ(70,undefined,'saskin');b.classList.remove('yanlis');void b.offsetWidth;b.classList.add('yanlis');b.disabled=true;
  if(s.tur==='kavram'){$('hgNot').textContent=N[k].bu+' '+s.k.ipucu;soyle([[k+'_bu',N[k].bu],['k_'+s.k.id+'_ipucu',s.k.ipucu]])}
  else{$('hgNot').textContent=N[k].bu+' '+N[s.hedef].ipucu;soyle([[k+'_bu',N[k].bu],[s.hedef+'_ipucu',N[s.hedef].ipucu]])}
  if(yanlis>=2){const d=$('hgIzgara').querySelector(`[data-k="${s.hedef}"]`);d&&d.classList.add('isaret')}};
 function bitti(){enIyiYaz(sev.id,yildiz);sus();const metin=yildiz>=8?'Muhteşemsin! Neredeyse hepsini ilk seferde buldun.':yildiz>=5?'Çok iyi gidiyorsun! Bir tur daha oynayalım mı?':'Güzel deneme! Her oyunda daha iyi göreceksin.';
  Odug.ekran(`<div class="w hg-son" style="--r:${sev.renk}">${Odug.YUZ(130)}<h1>${yildiz} yıldız!</h1><div class="hg-buyuk">${'★'.repeat(yildiz)}<span>${'☆'.repeat(TUR-yildiz)}</span></div><p>${esc(metin)}</p>
  <p><a class="dugme ana" href="#/hangisi/${sev.id}?${Date.now()}">Bir daha oyna</a> <a class="dugme" href="#/hangisi">Başka seviye</a></p></div>`,sus);
  soyle([[yildiz>=8?'son_cok':yildiz>=5?'son_iyi':'son_deneme',metin]])}
 sesPaketi().then(yeni)}

Odug.soyle=soyle;Odug.sus=sus;Odug.sesPaketi=sesPaketi;Odug.sesEk=sesEk;
Odug.rotaEkle('hangisi',h=>h[1]?oyun(h[1].split('?')[0]):giris());
Odug.anaKartEkle(`<a class="pk hg-ana" style="--r:#ffb020" href="#/hangisi"><span class="etiket">Resimli oyun · okumayan da oynar</span><h2>Hangisi?</h2><p>Odug sorar, sen resme dokunursun. Bardak hangisi? Hangisi canlı?</p><div class="hg-mini">${['bardak','kedi','elma','yildiz'].map(k=>resim(k)).join('')}</div></a>`);
for(const [id,L] of Object.entries(LAB))Odug.paketKartEkle&&Odug.paketKartEkle(id,`<div class="sorkart hg-labkart" style="--r:${L.renk}"><div class="hg-mini">${L.adlar.slice(0,3).map(k=>resim(k)).join('')}</div><div><b>Resimli soru: Hangisi?</b><p>Odug sesli sorar, sen doğru resme dokunursun.</p></div><a class="dugme ana" href="#/hangisi/${id}">Oyna</a></div>`);
/* Bar'ın sesiyle kaydedilecek cümlelerin listesi (işçiye verilir) */
Odug.hangisiCumleler=()=>{const L=[];for(const [k,v] of Object.entries(N)){L.push([k+'_soru',v.ad+' hangisi?'],[k+'_bu',v.bu],[k+'_ipucu',v.ipucu])}
 if(Odug.agCumleler)L.push(...Odug.agCumleler());
 for(const k of KAVRAM_HEPSI)L.push(['k_'+k.id+'_soru',k.soru],['k_'+k.id+'_ipucu',k.ipucu]);
 BRAVO.forEach((b,i)=>L.push(['bravo'+(i+1),b]));
 L.push(['son_cok','Muhteşemsin! Neredeyse hepsini ilk seferde buldun.'],['son_iyi','Çok iyi gidiyorsun! Bir tur daha oynayalım mı?'],['son_deneme','Güzel deneme! Her oyunda daha iyi göreceksin.']);return L};
})();

/* Odug — "Evren Yolculuğu": Dünya'dan görebildiğimiz evrenin kenarına, tek ve kesintisiz bir uzaklaşma.
   Her an tek ölçek vardır: ekrandaki uzaklıklar, yörüngeler ve büyüklükler o ölçekle gerçektir. Gözle görülmeyecek
   kadar küçülen cisimlerin yerini ışıklı bir nokta, yakından görünüşünü büyüteç gösterir.
   Pasaport damgaları yalnız bu cihazda tutulur. İnternete bağlanmaz.
   Bar Ailesi. Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const azHareket=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PI2=Math.PI*2,AB=1.496e8,IY=9.4607e12,ISIK=299792.458; /* km, km, km/sn */
const KAYIT='odug.evren.v1';
const kayitOku=()=>{try{return JSON.parse(localStorage.getItem(KAYIT))||{}}catch(e){return {}}};
const kayitYaz=k=>{try{localStorage.setItem(KAYIT,JSON.stringify(k))}catch(e){}};
const tohum=n=>()=>{n=(n*16807)%2147483647;return (n-1)/2147483646};

/* ---------- sayıları çocuk diliyle yaz ---------- */
const tr=(n,b)=>n.toLocaleString('tr-TR',{maximumFractionDigits:b===undefined?(n<20?1:0):b});
function buyuk(n){for(const [s,a] of [[1e15,'katrilyon'],[1e12,'trilyon'],[1e9,'milyar'],[1e6,'milyon'],[1e4,'bin']])if(n>=s*.9995){const m=n/(s===1e4?1e3:s);return tr(m)+' '+a}return tr(Math.round(n))}
const uzaklik=km=>km<.09*IY?buyuk(km)+' km':(km/IY<1000?tr(km/IY):buyuk(km/IY))+' ışık yılı';
function sure(sn){if(sn<1)return 'bir saniyeden kısa';if(sn<90)return tr(sn)+' saniye';if(sn<5400)return tr(sn/60,0)+' dakika';if(sn<172800)return tr(sn/3600,0)+' saat';
 const g=sn/86400;if(g<60)return tr(g,0)+' gün';if(g<700)return tr(g/30.4,0)+' ay';return buyuk(g/365.25)+' yıl'}

/* ---------- duraklar ----------
   V: ekranın gösterdiği yarıçap (km). d: anlatılan uzaklık (km). */
const DURAK=[
 {id:'ev_dunya',ad:'Kalkış: Dünya',V:7450,d:400,o:'iss',yol:'',
  metin:'Burası evimiz, Dünya. Kırmızı noktanın olduğu yer Türkiye. Uzay İstasyonu yalnızca 400 kilometre yukarımızda döner ve içinde insanlar yaşar.',
  ek:'Uzay İstasyonu saatte yaklaşık 28 bin kilometre hızla gider. Dünya çevresindeki bir turu yaklaşık bir buçuk saatte bitirir.'},
 {id:'ev_ay',ad:'Ay',V:4.55e5,d:384400,o:'ay',yol:'Dünya ile Ay arasına 30 tane Dünya sığar!',
  metin:'İşte Ay! Bize en yakın gök cismi. İnsanlar Ay\'a roketle yaklaşık üç günde gitti. Bak, Dünya buradan ne kadar küçük.',
  ek:'Ay\'ın ışığı aslında Güneş\'in ışığıdır; Ay onu yansıtır. Bu ışık bize 1,3 saniyede gelir. Yani Ay\'ı hep 1,3 saniye önceki hâliyle görürüz.',
  soru:{d:'ay',s:'Ay\'a kadar bir yol olsa, arabayla ne kadar sürerdi?',sec:['1 gün','5 ay','100 yıl'],c:1,evet:'Doğru! Hiç durmadan, saatte 100 kilometre hızla yaklaşık 5 ay sürerdi.',hayir:'Aşağıdaki "Ne kadar sürer?" kutusunda arabaya bak, sonra bir daha dene.'}},
 {id:'ev_gunes',ad:'Güneş',V:1.75e8,d:AB,o:'gunes',yol:'Güneş, Ay\'dan yaklaşık 390 kat daha uzakta.',
  metin:'Güneş bir yıldızdır. Bize en yakın yıldız odur. O kadar büyüktür ki içine bir milyondan fazla Dünya sığar. Güneş\'e asla çıplak gözle bakma!',
  ek:'Dünya ile Güneş arasındaki bu uzaklığa astronomi birimi denir. Yaklaşık 150 milyon kilometredir. Merkür ve Venüs, Güneş\'e bizden daha yakındır.',
  soru:{d:'gunes',s:'Güneş\'in ışığı bize ne kadar sürede gelir?',sec:['Hemen','8 dakika','1 yıl'],c:1,evet:'Evet! Işık yaklaşık 8 dakikada gelir. Şu an gördüğün gün ışığı, 8 dakika önce yola çıktı.',hayir:'Işık çok hızlıdır ama yol da çok uzun. "Ne kadar sürer?" kutusunda ışığa bak.'}},
 {id:'ev_mars',ad:'Mars',V:4.5e8,d:2.279e8,gunesten:1,o:'mars',yol:'Yeni bir komşu geliyor: kızıl gezegen!',
  metin:'Mars\'a kızıl gezegen denir, çünkü toprağında pas rengi demir vardır. Orada şimdi insan yok ama gezen robotlar var.',
  ek:'Mars\'ta bir gün, Dünya\'dakinden yaklaşık 40 dakika uzundur. Bir Mars yılı ise 687 Dünya günü sürer.'},
 {id:'ev_jupiter',ad:'Jüpiter',V:1.1e9,d:7.785e8,gunesten:1,o:'jupiter',yol:'Mars ile Jüpiter arasında asteroit kuşağı var. Kayalar birbirinden çok uzak, rahatça geçeriz.',
  metin:'Jüpiter bulutlardan oluşan dev bir gezegendir. Üstünde duracak sert bir yer yoktur. Kırmızı lekesi, yıllardır dinmeyen kocaman bir fırtınadır.',
  ek:'Jüpiter\'in çapı Dünya\'nın yaklaşık 11 katıdır. Kendi çevresindeki bir dönüşünü ise yalnızca 10 saatte tamamlar.',
  soru:{d:'jupiter',s:'Güneş\'in çevresindeki en büyük gezegen hangisi?',sec:['Dünya','Mars','Jüpiter'],c:2,evet:'Harika! Jüpiter en büyük gezegen. Yan yana 11 Dünya, onun bir ucundan öbür ucuna uzanır.',hayir:'İpucu: Bulutlardan oluşan, kırmızı lekeli deve bak.'}},
 {id:'ev_saturn',ad:'Satürn',V:1.95e9,d:1.434e9,gunesten:1,o:'saturn',yol:'Gezegenlerin arası gittikçe açılıyor.',
  metin:'Satürn\'ün halkaları sert bir tabak gibi görünür ama değildir. Halkalar sayısız buz ve kaya parçasından oluşur.',
  ek:'Halkalar yüz binlerce kilometre genişliğindedir ama kalınlıkları çoğu yerde yalnızca on metre kadardır.'},
 {id:'ev_neptun',ad:'Neptün',V:5.6e9,d:4.495e9,gunesten:1,o:'neptun',yol:'Uranüs\'ün yanından geçiyoruz!',
  metin:'Neptün, Güneş\'e en uzak gezegendir. Çok soğuk, çok rüzgârlı ve masmavidir. Güneş ışığı oraya 4 saatte ulaşır.',
  ek:'Neptün, Güneş\'in çevresini yaklaşık 165 yılda dolaşır. Yanına yalnız bir kez araç gitti: 1989\'da Voyager 2.'},
 {id:'ev_voyager',ad:'Voyager 1',V:3.05e10,d:2.595e10,o:'voyager',yol:'Bütün gezegenler arkamızda kaldı.',
  metin:'Bu küçük uzay aracı 1977\'de yola çıktı ve hâlâ gidiyor. İnsanların yaptığı hiçbir şey ondan daha uzağa gitmedi. İçinde Dünya\'dan sesler taşıyan altın bir plak var.',
  ek:'Voyager 1, 18 Kasım 2026\'da bizden bir ışık günü uzağa ulaştı. Yani ona "merhaba" desek, sözümüz bir günde gider.',
  soru:{d:'voyager',s:'Voyager 1 başka bir yıldıza vardı mı?',sec:['Evet, vardı','Yarı yolda','Daha çok yolu var'],c:2,evet:'Doğru! En yakın yıldız kadar uzağa gitmesi bile yaklaşık 75 bin yıl sürerdi.',hayir:'İpucu: "Uç!" düğmesine bas, en yakın yıldız ne kadar uzakta bak. Sonra geri gel.'}},
 {id:'ev_yildiz',ad:'En yakın yıldız komşumuz',V:4.9*IY,d:4.24*IY,o:'proxima',yol:'Şimdi uzun bir boşluk var. Neredeyse hiçbir şey yok...',
  metin:'Güneş\'ten sonra bize en yakın yıldız budur. Adı Proksima. Küçük ve kırmızıdır. Buradan sonra kilometre yetmez, ışık yılı deriz.',
  ek:'Işık yılı bir zaman değil, uzaklıktır: ışığın bir yılda gittiği yol. Yaklaşık 9,5 trilyon kilometre eder. Proksima\'nın çevresinde Dünya kadar bir gezegen de bulundu.'},
 {id:'ev_ulker',ad:'Ülker yıldızları',V:540*IY,d:444*IY,o:'ulker',yol:'Gece gördüğün yıldızların çoğu bu yolun üzerinde.',
  metin:'Ülker, birlikte doğmuş yıldızlardan oluşan bir kümedir. Kış gecelerinde onu gözünle görebilirsin. Küçük bir yıldız salkımına benzer.',
  ek:'Ülker\'den bugün gelen ışık yaklaşık 440 yıl önce yola çıktı. O zaman teleskop henüz icat edilmemişti.'},
 {id:'ev_samanyolu',ad:'Samanyolu',V:88000*IY,d:26000*IY,merkez:1,o:'samanyolu',buyutme:0,yol:'Gökadamız ortaya çıkıyor!',
  metin:'Bu bizim yıldız şehrimiz, Samanyolu. İçinde yüz milyardan fazla yıldız var. Güneş de onlardan yalnızca biri. Tam ortasında dev bir kara delik bulunur.',
  ek:'Samanyolu\'nun bir ucundan öbür ucuna ışık yaklaşık 100 bin yılda gider. Bu resim bir çizimdir; hiçbir araç Samanyolu\'nun dışına çıkıp fotoğrafını çekemedi.',
  soru:{d:'samanyolu',s:'Biz Samanyolu\'nun neresindeyiz?',sec:['Tam ortasında','Ortayla kenar arasında','Dışında'],c:1,evet:'Bildin! Ne tam ortadayız ne de en uçta. İkisinin arasında, sakin bir yerdeyiz.',hayir:'Resimde "Biz buradayız" yazan noktayı bul.'}},
 {id:'ev_andromeda',ad:'Andromeda',V:2.95e6*IY,d:2.5e6*IY,o:'andromeda',yol:'Samanyolu\'ndan çıktık. Gökadaların arası çok karanlık.',
  metin:'Andromeda, komşumuz olan büyük gökadadır. O da milyarlarca yıldızdan oluşur. Çok karanlık bir yerde, onu gözünle küçük bir bulut gibi görebilirsin.',
  ek:'Andromeda\'nın bugün gördüğümüz ışığı 2,5 milyon yıl önce yola çıktı. O zaman Dünya\'da bizim gibi insanlar yoktu.'},
 {id:'ev_basak',ad:'Başak gökada kümesi',V:6.4e7*IY,d:5.4e7*IY,o:'basak',yarissiz:1,yol:'Artık her ışık noktası bir yıldız değil, koca bir gökada!',
  metin:'Gökadalar da bir arada yaşar. Bu kümede binden fazla gökada var. Her birinin içinde milyarlarca yıldız bulunur.',
  ek:'Bu ışık yaklaşık 54 milyon yıl önce yola çıktı. Büyük dinozorlar ondan yaklaşık 12 milyon yıl önce yok olmuştu.'},
 {id:'ev_kenar',ad:'Görebildiğimiz evrenin kenarı',V:5.3e10*IY,d:4.65e10*IY,o:'kenar',buyutme:0,yarissiz:1,isik:13.8e9,yol:'Son durağa gidiyoruz. Sıkı tutun!',
  metin:'Buradan daha uzağını göremeyiz, çünkü oranın ışığı bize daha ulaşmadı. Evren burada bitmiyor. Ötesinde ne olduğunu henüz kimse bilmiyor.',
  ek:'Gördüğümüz en eski ışık 13,8 milyar yıl önce yola çıktı. Evren o sırada genişlediği için, ışığın çıktığı yer bugün yaklaşık 46 milyar ışık yılı uzakta.',
  soru:{d:'evren',s:'Çok uzağa bakınca aslında neyi görürüz?',sec:['Geçmişi','Geleceği','Hiçbir şeyi'],c:0,evet:'Mükemmel! Işığın gelmesi zaman alır. Bu yüzden ne kadar uzağa bakarsak o kadar geçmişi görürüz.',hayir:'İpucu: Güneş\'in ışığı 8 dakika önce yola çıkmıştı. Peki daha uzaktaki bir yerin ışığı?'}}];
const SON=DURAK.length-1;
const DAMGA=[['ay','Ay'],['gunes','Güneş'],['jupiter','Jüpiter'],['voyager','Voyager'],['samanyolu','Samanyolu'],['evren','Evren']];

/* ---------- gök cisimleri (km). a: yön, derece; 90 = yukarı ---------- */
const yon=(d,a)=>[d*Math.cos(a*Math.PI/180),-d*Math.sin(a*Math.PI/180)];
const GN=yon(AB,82);
const gez=(d,a)=>{const p=yon(d,a);return [GN[0]+p[0],GN[1]+p[1]]};
const CISIM=[
 {k:'iss',ad:'Uzay İstasyonu',p:yon(6771,108),r:.05,c:'#fff',a:3e3,b:1.3e4},
 {k:'ay',ad:'Ay',p:yon(384400,103),r:1737,c:'#e9e4d6',a:1e5,b:4e6},
 {k:'gunes',ad:'Güneş',p:GN,r:696000,c:'#ffd23f',a:2e7,b:3e9},
 {k:'merkur',ad:'Merkür',p:gez(5.79e7,205),r:2440,c:'#c4b9ab',yor:5.79e7,a:5e7,b:5e8},
 {k:'venus',ad:'Venüs',p:gez(1.082e8,150),r:6052,c:'#f6d999',yor:1.082e8,a:5e7,b:7e8},
 {k:'mars',ad:'Mars',p:gez(2.279e8,106),r:3390,c:'#ff7b4f',yor:2.279e8,a:2e8,b:1.6e9},
 {k:'jupiter',ad:'Jüpiter',p:gez(7.785e8,100),r:69911,c:'#f0c795',yor:7.785e8,a:5e8,b:6e9},
 {k:'saturn',ad:'Satürn',p:gez(1.434e9,107),r:58232,c:'#f4dca0',yor:1.434e9,a:9e8,b:1.1e10},
 {k:'uranus',ad:'Uranüs',p:gez(2.872e9,68),r:25362,c:'#a6eef0',yor:2.872e9,a:2e9,b:1.7e10},
 {k:'neptun',ad:'Neptün',p:gez(4.495e9,99),r:24622,c:'#6d95ff',yor:4.495e9,a:3e9,b:2.6e10},
 {k:'voyager',ad:'Voyager 1',p:yon(2.595e10,104),r:.01,c:'#ffd23f',a:1.4e10,b:3e11},
 {k:'proxima',ad:'Proksima',p:yon(4.24*IY,102),r:1,c:'#ff7a5c',a:2*IY,b:40*IY},
 {k:'sirius',ad:'Akyıldız (Sirius)',p:yon(8.6*IY,66),r:1,c:'#cfe4ff',a:7*IY,b:90*IY},
 {k:'vega',ad:'Vega',p:yon(25*IY,120),r:1,c:'#dbe9ff',a:20*IY,b:190*IY},
 {k:'aldebaran',ad:'Aldebaran',p:yon(65*IY,72),r:1,c:'#ffab6e',a:50*IY,b:450*IY},
 {k:'ulker',ad:'Ülker',p:yon(444*IY,101),r:1,c:'#a9ccff',a:250*IY,b:4e3*IY},
 {k:'betelgeuse',ad:'Betelgeuse',p:yon(550*IY,63),r:1,c:'#ff7d4d',a:400*IY,b:5e3*IY},
 {k:'lmc',ad:'Büyük Macellan Bulutu',p:yon(1.6e5*IY,60),r:1,c:'#cdd8ff',a:1.4e5*IY,b:1.6e6*IY},
 {k:'andromeda',ad:'Andromeda',p:yon(2.5e6*IY,100),r:1,c:'#ffe1bd',a:1.4e6*IY,b:2.4e7*IY},
 {k:'basak',ad:'Başak kümesi',p:yon(5.4e7*IY,102),r:1,c:'#ffd9b0',a:3e7*IY,b:6e8*IY}];
const BUL=Object.fromEntries(CISIM.map(c=>[c.k,c]));
const MERKEZ=yon(26000*IY,118); /* Samanyolu'nun merkezi */

/* ---------- yakından görünüşler: büyüteç, damga ve kart için ---------- */
function kure(X,x,y,r,ic,dis){X.save();X.beginPath();X.arc(x,y,r,0,PI2);X.clip();X.fillStyle=dis;X.fillRect(x-r,y-r,2*r,2*r);ic&&ic();
 const g=X.createRadialGradient(x-r*.4,y-r*.45,r*.25,x-r*.1,y-r*.1,r*1.15);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,6,30,.62)');X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.restore()}
const daire=(X,x,y,r,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,r,0,PI2);X.fill()};
const oval=(X,x,y,a,b,c,d)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,a,b,d||0,0,PI2);X.fill()};
function parilti(X,x,y,r,c,g){const q=X.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${g===undefined?1:g})`);q.addColorStop(1,`rgba(${c},0)`);X.fillStyle=q;X.fillRect(x-r,y-r,2*r,2*r)}
function yildiz(X,x,y,r,c){parilti(X,x,y,r*2.6,c,.7);daire(X,x,y,r,`rgb(${c})`);daire(X,x-r*.2,y-r*.2,r*.55,'rgba(255,255,255,.65)')}
function bant(X,x,y,r,L){for(const [t,h,c] of L)oval(X,x,y+t*r,r*1.2,h*r,c)}
const RESIM={
 ay(X,x,y,r){kure(X,x,y,r,()=>{for(const [a,b,c] of [[-.3,-.35,.34],[.2,-.15,.26],[-.1,.25,.22]])oval(X,x+a*r,y+b*r,c*r*1.2,c*r,'#bdb7aa');
   for(const [a,b,c] of [[.45,.4,.16],[-.55,.3,.12],[.5,-.5,.11],[.05,.62,.13],[-.2,-.72,.09],[.72,0,.08]]){daire(X,x+a*r,y+b*r,c*r,'#aba598');daire(X,x+a*r+c*r*.18,y+b*r+c*r*.18,c*r*.8,'#d5d0c3')}},'#e6e1d4')},
 gunes(X,x,y,r){parilti(X,x,y,r*1.5,'255,170,40',.75);daire(X,x,y,r*.82,'#ffb21f');daire(X,x,y,r*.7,'#ffcb3d');daire(X,x-r*.1,y-r*.12,r*.48,'#ffe07a');for(const [a,b,c] of [[.3,.32,.07],[.42,.22,.04],[-.36,.4,.05]])daire(X,x+a*r,y+b*r,c*r,'#e88b12')},
 mars(X,x,y,r){kure(X,x,y,r,()=>{oval(X,x-.1*r,y+.1*r,.62*r,.2*r,'#a4431f',-.2);oval(X,x+.35*r,y-.3*r,.4*r,.16*r,'#b9522a',.3);oval(X,x-.4*r,y+.55*r,.3*r,.12*r,'#b9522a');oval(X,x,y-.98*r,.42*r,.2*r,'#fff4ec')},'#dd6f3f')},
 jupiter(X,x,y,r){kure(X,x,y,r,()=>{bant(X,x,y,r,[[-.72,.12,'#b98a62'],[-.42,.13,'#fbeed8'],[-.18,.11,'#b87447'],[.1,.12,'#fff3df'],[.32,.12,'#c0845a'],[.62,.11,'#e2bd92'],[.84,.12,'#a9795a']]);oval(X,x+.3*r,y+.33*r,.24*r,.13*r,'#fbe3c8');oval(X,x+.3*r,y+.33*r,.19*r,.095*r,'#c8472a')},'#e9c69c')},
 saturn(X,x,y,r){const q=r*.58,h=(b,s)=>{X.save();X.translate(x,y);X.rotate(-.32);X.lineWidth=r*.1;for(const [k,c] of [[.98,'#d9bd86'],[.83,'#f3dfae'],[.7,'#b69563']]){X.strokeStyle=c;X.beginPath();X.ellipse(0,0,r*k,r*k*.3,0,b,s);X.stroke()}X.restore()};
   h(Math.PI,PI2);kure(X,x,y,q,()=>bant(X,x,y,q,[[-.55,.14,'#d8b877'],[-.1,.12,'#fff0c9'],[.3,.14,'#d3ae6b'],[.7,.14,'#c39c5b']]),'#efd596');h(0,Math.PI)},
 neptun(X,x,y,r){kure(X,x,y,r,()=>{bant(X,x,y,r,[[-.5,.16,'#5f8dff'],[.2,.14,'#2f55c8'],[.65,.16,'#5a86f5']]);oval(X,x-.25*r,y+.05*r,.24*r,.12*r,'#23409f');X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=r*.045;X.lineCap='round';for(const [a,b,c] of [[-.3,.22,.35],[.15,-.32,.45],[.1,.5,.3]]){X.beginPath();X.moveTo(x+a*r,y+b*r);X.quadraticCurveTo(x+(a+c/2)*r,y+(b-.05)*r,x+(a+c)*r,y+b*r);X.stroke()}},'#4270e6')},
 iss(X,x,y,r){X.save();X.translate(x,y);X.rotate(-.25);for(const s of [-1,1])for(const t of [.42,.76]){X.fillStyle='#2c55b8';X.fillRect(s*t*r-r*.13,-r*.56,r*.26,r*1.12);X.strokeStyle='#8fb4ff';X.lineWidth=Math.max(1,r*.02);for(let i=-3;i<4;i++){X.beginPath();X.moveTo(s*t*r-r*.13,i*r*.16);X.lineTo(s*t*r+r*.13,i*r*.16);X.stroke()}}
   X.fillStyle='#c8cfdd';X.fillRect(-r*.92,-r*.035,r*1.84,r*.07);X.fillStyle='#f4f6fb';X.beginPath();X.roundRect(-r*.13,-r*.42,r*.26,r*.84,r*.1);X.fill();X.fillStyle='#aeb7c9';X.fillRect(-r*.13,-r*.08,r*.26,r*.05);X.fillRect(-r*.13,r*.16,r*.26,r*.05);X.restore()},
 voyager(X,x,y,r){X.save();X.translate(x,y);X.rotate(-.35);X.strokeStyle='#c9d0de';X.lineWidth=r*.045;X.lineCap='round';X.beginPath();X.moveTo(0,.1*r);X.lineTo(.92*r,.5*r);X.moveTo(0,.1*r);X.lineTo(-.8*r,.62*r);X.moveTo(-.1*r,.2*r);X.lineTo(-.25*r,.92*r);X.stroke();
   X.fillStyle='#8d97ab';X.beginPath();X.roundRect(-.3*r,0,.6*r,.26*r,.05*r);X.fill();daire(X,.12*r,.13*r,.1*r,'#ffc93c');daire(X,.12*r,.13*r,.03*r,'#a8730d');
   oval(X,0,-.22*r,.66*r,.3*r,'#dfe5f0');oval(X,0,-.27*r,.6*r,.24*r,'#ffffff');X.strokeStyle='#9aa5ba';X.lineWidth=r*.03;X.beginPath();X.moveTo(-.3*r,-.24*r);X.lineTo(0,-.66*r);X.lineTo(.3*r,-.24*r);X.stroke();daire(X,0,-.66*r,.06*r,'#ff7a45');X.fillStyle='#5d6780';X.fillRect(.78*r,.4*r,.16*r,.2*r);X.restore()},
 proxima(X,x,y,r){yildiz(X,x,y,r*.5,'255,98,66')},
 ulker(X,x,y,r){parilti(X,x,y,r,'90,140,255',.45);for(const [a,b,c] of [[-.05,-.05,.15],[.3,-.18,.12],[-.36,-.12,.12],[-.3,.24,.12],[.08,.34,.13],[-.58,.1,.1],[.5,.12,.09],[.1,-.45,.07],[-.15,-.36,.06]])yildiz(X,x+a*r,y+b*r,c*r*.75,'170,205,255')},
 samanyolu(X,x,y,r){X.drawImage(gokada('sy'),x-r,y-r,2*r,2*r)},
 andromeda(X,x,y,r){X.save();X.translate(x,y);X.rotate(-.6);X.scale(1,.42);X.drawImage(gokada('an'),-r*1.05,-r*1.05,2.1*r,2.1*r);X.restore()},
 basak(X,x,y,r){const R=tohum(41);parilti(X,x,y,r,'255,190,140',.22);for(let i=0;i<26;i++){const a=R()*PI2,q=Math.pow(R(),.8)*r*.82,b=r*(.05+R()*.09),c=['255,220,180','255,196,150','190,210,255'][i%3];X.save();X.translate(x+q*Math.cos(a),y+q*Math.sin(a));X.rotate(R()*3);X.scale(1,.35+R()*.6);parilti(X,0,0,b*1.5,c,.9);daire(X,0,0,b*.28,'#fff8ec');X.restore()}},
 evren(X,x,y,r){X.drawImage(ag(),x-r,y-r,2*r,2*r)}};
RESIM.kenar=RESIM.evren;

/* gökada ve evren ağı bir kez çizilir, sonra resim gibi kullanılır */
const depo={};
const tuval=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
function gokada(t){if(depo[t])return depo[t];const N=760,c=tuval(N),X=c.getContext('2d'),R=tohum(t==='sy'?17:29),m=N/2,an=t==='an';X.globalCompositeOperation='lighter';
 parilti(X,m,m,m*.98,an?'150,130,170':'90,110,210',.3);
 const kol=an?3:4;for(let i=0;i<7600;i++){const q=Math.pow(R(),.72),k=i%kol,sac=(R()+R()+R()-1.5)*(.3+.16*q);const th=k*PI2/kol+Math.log(q*9+1)*2.5+sac*(1.25-q*.5),rr=q*m*.95+(R()-.5)*m*.04;
  const s=R(),ren=s<.07?'255,120,170':s<.5?(an?'255,226,190':'190,210,255'):(an?'215,205,235':'150,180,255');X.fillStyle=`rgba(${ren},${(.2+.6*R())*(1.05-q*.72)})`;const b=s<.07?2+R()*2.4:.6+R()*1.6;X.beginPath();X.arc(m+rr*Math.cos(th),m+rr*Math.sin(th),b,0,PI2);X.fill()}
 X.save();X.translate(m,m);X.rotate(.7);X.scale(1,an?.85:.5);parilti(X,0,0,m*.36,'255,214,150',.95);parilti(X,0,0,m*.17,'255,244,214',.95);X.restore();return depo[t]=c}
function ag(){if(depo.ag)return depo.ag;const N=900,c=tuval(N),X=c.getContext('2d'),R=tohum(5),m=N/2,r=m*.985;
 X.save();X.beginPath();X.arc(m,m,r,0,PI2);X.clip();X.fillStyle='#0b0a22';X.fillRect(0,0,N,N);X.globalCompositeOperation='lighter';
 const D=[];for(let i=0;i<420;i++){const a=R()*PI2,q=Math.sqrt(R())*r;D.push([m+q*Math.cos(a),m+q*Math.sin(a)])}
 D.forEach((p,i)=>{D.map((q,j)=>[j,Math.hypot(p[0]-q[0],p[1]-q[1])]).filter(z=>z[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(([j,u])=>{const q=D[j],n=Math.ceil(u/2.6);X.strokeStyle='rgba(120,110,255,.16)';X.lineWidth=5;X.beginPath();X.moveTo(...p);X.lineTo(...q);X.stroke();
   for(let k=0;k<n;k++){const t=k/n,s=(R()-.5)*7;X.fillStyle=`rgba(${R()<.4?'255,205,170':'185,185,255'},${.25+R()*.5})`;X.fillRect(p[0]+(q[0]-p[0])*t+s,p[1]+(q[1]-p[1])*t+(R()-.5)*7,1.3,1.3)}});parilti(X,p[0],p[1],9+R()*9,'255,214,180',.5)});
 X.globalCompositeOperation='source-over';const g=X.createRadialGradient(m,m,r*.8,m,m,r);g.addColorStop(0,'rgba(255,130,60,0)');g.addColorStop(.7,'rgba(255,130,60,.35)');g.addColorStop(1,'rgba(255,205,120,.95)');X.fillStyle=g;X.fillRect(0,0,N,N);X.restore();return depo.ag=c}

/* ---------- sahne ---------- */
function sahneKur(cv){
 const X=cv.getContext('2d');let W=0,H=0,mx=0,my=0,R=0,u=0,anim=0,buy=0,ucus=false,etiket=[];
 const rs=tohum(11),YL=Array.from({length:230},(_,i)=>({a:rs()*PI2,q:rs(),s:.5+rs()*1.5,f:rs()*6,c:i%5?'225,232,255':'255,220,180',e:.35+rs()*.6,d:rs()*3}));
 const log=Math.log10;
 const olcek=t=>{const i=Math.min(SON-1,Math.max(0,Math.floor(t))),k=t-i;return Math.pow(10,log(DURAK[i].V)*(1-k)+log(DURAK[i+1].V)*k)};
 const yumus=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
 function boyutla(){const q=cv.getBoundingClientRect();if(!q.width)return;W=q.width;H=q.height;const o=Math.min(2,devicePixelRatio||1);cv.width=W*o;cv.height=H*o;X.setTransform(o,0,0,o,0,0);mx=W/2;my=H-128;R=my-86;ciz()}
 function dunya(r,t){const sal=azHareket?0:Math.sin(t*.12)*9,l0=(33+sal)*Math.PI/180,f0=16*Math.PI/180,sf=Math.sin(f0),cf=Math.cos(f0);
  const iz=(lo,la)=>{lo=lo*Math.PI/180-l0;la*=Math.PI/180;const c=Math.cos(la),x=c*Math.sin(lo),y=cf*Math.sin(la)-sf*c*Math.cos(lo),z=sf*Math.sin(la)+cf*c*Math.cos(lo);return [x,y,z]};
  parilti(X,mx,my,r*1.16,'90,170,255',.55);
  X.save();X.beginPath();X.arc(mx,my,r,0,PI2);X.clip();const g=X.createRadialGradient(mx-r*.3,my-r*.5,r*.1,mx,my,r);g.addColorStop(0,'#3fa9ec');g.addColorStop(.7,'#1c74c4');g.addColorStop(1,'#0e4a94');X.fillStyle=g;X.fillRect(mx-r,my-r,2*r,2*r);
  if(r>3){X.fillStyle='#6cc070';X.strokeStyle='#4da35a';X.lineWidth=Math.min(2,r/120);X.lineJoin='round';
   for(const p of window.EVREN_HARITA||[]){let on=0;X.beginPath();for(let i=0;i<p.length;i+=2){let [x,y,z]=iz(p[i],p[i+1]);if(z>0)on++;else{const h=Math.hypot(x,y)||1;x/=h;y/=h;x*=1.01;y*=1.01}i?X.lineTo(mx+x*r,my-y*r):X.moveTo(mx+x*r,my-y*r)}if(on){X.closePath();X.fillStyle=p[1]<-60?'#f4f8fc':'#6cc070';X.fill();if(r>60)X.stroke()}}
   /* Grönland ve kuzey buzları, Sahra */
   if(r>20){X.globalAlpha=.75;for(const [lo,la,a,b,c] of [[8,23,.34,.13,'236,208,132'],[47,23,.15,.13,'236,208,132']]){const [x,y,z]=iz(lo,la);if(z>.1){X.save();X.translate(mx+x*r,my-y*r);X.scale(a*r*z,b*r);X.beginPath();X.arc(0,0,1,0,PI2);const q=X.createRadialGradient(0,0,.45,0,0,1);q.addColorStop(0,`rgba(${c},1)`);q.addColorStop(1,`rgba(${c},0)`);X.fillStyle=q;X.fill();X.restore()}}X.globalAlpha=1;
    for(const [lo,la,b] of [[-20,48,.13],[60,5,.16],[-15,8,.12],[75,52,.14],[20,60,.1],[8,-12,.13],[100,30,.12],[-45,30,.12]]){const [x,y,z]=iz(lo+(azHareket?0:t*.7),la);if(z<=.05)continue;const q=b*r;X.globalAlpha=Math.min(.85,z*1.4);for(const [a,e,s] of [[0,0,1],[-.8,.12,.65],[.8,.1,.7]])oval(X,mx+x*r+a*q*z,my-y*r+e*q,q*s*z,q*s*.34,'#fff')}X.globalAlpha=1}}
  const s=X.createRadialGradient(mx,my-r*.12,r*.72,mx,my,r*1.02);s.addColorStop(0,'rgba(0,0,20,0)');s.addColorStop(1,'rgba(0,10,60,.5)');X.fillStyle=s;X.fillRect(mx-r,my-r,2*r,2*r);X.restore();
  if(r>90){const [x,y]=iz(35,39),n=azHareket?1:1+.25*Math.sin(t*3);X.strokeStyle='rgba(255,60,70,.6)';X.lineWidth=2;X.beginPath();X.arc(mx+x*r,my-y*r,9*n,0,PI2);X.stroke();daire(X,mx+x*r,my-y*r,4.5,'#ff3b48');yaz('Türkiye',mx+x*r+12,my-y*r+5,14,'#fff','left')}}
 function yaz(m,x,y,b,c,h){X.font=`700 ${b}px Nunito,sans-serif`;X.textAlign=h||'center';X.lineWidth=3.5;X.lineJoin='round';X.strokeStyle='rgba(6,8,32,.85)';X.strokeText(m,x,y);X.fillStyle=c;X.fillText(m,x,y)}
 function etk(m,x,y,b,c,on,sag){X.font=`700 ${b}px Nunito,sans-serif`;const g=X.measureText(m).width;let l=sag?x+11:x-g/2,t=sag?y-b*.6:y+10;l=Math.max(6,Math.min(W-g-6,l));const k=[l-3,t-2,l+g+3,t+b+3];
  if(k[3]>H-100||(k[1]<74&&!on))return;if(!on&&etiket.some(e=>k[0]<e[2]&&k[2]>e[0]&&k[1]<e[3]&&k[3]>e[1]))return;etiket.push(k);yaz(m,l,t+b*.85,b,c,'left')}
 function ciz(){if(!W)return;const t=performance.now()/1000,V=olcek(u),L=log(V),o=R/V,D=DURAK[Math.round(u)],dur=!ucus&&Math.abs(u-Math.round(u))<.06;etiket=[];
  X.globalAlpha=1;X.globalCompositeOperation='source-over';
  /* gök: mavi hava, lacivert uzay, mor gökadalar */
  const n1=yumus(L,15,18),g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${12+14*n1},${14-4*n1},${46-4*n1})`);g.addColorStop(1,`rgb(${28+22*n1},${36-14*n1},${92-14*n1})`);X.fillStyle=g;X.fillRect(0,0,W,H);
  const cap=Math.hypot(W,H)*.62,gk=yumus(L,19,20);
  for(const s of YL){const q=(((s.q-L*.55)%1)+1)%1,r=cap*Math.pow(10,q*1.5-1.5),a=s.e*Math.max(0,Math.min(1,(q-.32)*3.5,(1-q)*8))*(azHareket?1:.8+.2*Math.sin(t*2+s.f));const x=mx+r*Math.cos(s.a),y=my-60+r*Math.sin(s.a);
   if(gk>0){X.save();X.translate(x,y);X.rotate(s.d);X.scale(1,.45);parilti(X,0,0,3+s.s*4*gk,s.c,a);X.restore()}
   X.fillStyle=`rgba(${s.c},${a})`;X.beginPath();X.arc(x,y,s.s*(1-.45*gk),0,PI2);X.fill()}
  /* on katlık uzaklık halkaları */
  const iy=V>3e12,bz=iy?IY:1;for(let k=Math.floor(log(V/bz))-1;k<=Math.ceil(log(V/bz));k++){const r=Math.pow(10,k)*bz*o;if(r<46||r>R*1.35||V<2e4)continue;const a=Math.min(1,(r-46)/40)*.32;X.strokeStyle=`rgba(170,200,255,${a})`;X.lineWidth=1;X.setLineDash([3,7]);X.beginPath();X.arc(mx,my,r,0,PI2);X.stroke();X.setLineDash([]);
   const ax=mx+r*Math.cos(-.42),ay=my+r*Math.sin(-.42);if(ax<W-70&&V<4e10*IY){X.globalAlpha=Math.min(1,a*2.6);yaz(uzaklik(Math.pow(10,k)*bz),ax,ay,12,'#b9cdf5');X.globalAlpha=1}}
  /* evrenin kenarı */
  const ev=yumus(L,log(1.2e9*IY),log(1.2e10*IY));if(ev>0){const r=4.65e10*IY*o;X.globalAlpha=ev;if(r<R*1.6){X.fillStyle='#07061a';X.beginPath();X.rect(0,0,W,H);X.arc(mx,my,r,0,PI2,true);X.fill()}X.drawImage(ag(),mx-r,my-r,2*r,2*r);X.globalAlpha=1}
  /* Samanyolu */
  const gr=5e4*IY*o,ga=yumus(gr,3,14)*yumus(R*14/Math.max(gr,1),1,3.2);if(ga>0){const x=mx+MERKEZ[0]*o,y=my+MERKEZ[1]*o;X.globalAlpha=ga;X.drawImage(gokada('sy'),x-gr,y-gr,2*gr,2*gr);X.globalAlpha=1;if(gr>70){etk('Merkezdeki kara delik',x,y+4,13,'#ffe6b0')}else if(gr>8)etk('Samanyolu',x,y+gr*.5,14,'#dfe6ff',1)}
  /* yörüngeler */
  for(const c of CISIM)if(c.yor){const r=c.yor*o;if(r<16||r>R*5)continue;const a=Math.min(1,(r-16)/24)*.42;X.strokeStyle=`rgba(190,205,255,${a})`;X.lineWidth=1.3;X.beginPath();X.arc(mx+GN[0]*o,my+GN[1]*o,r,0,PI2);X.stroke()}
  if(V>3e8&&V<8e9){const r1=2.2*AB*o,r2=3.2*AB*o,q=tohum(3),x0=mx+GN[0]*o,y0=my+GN[1]*o,a=yumus(r2,22,60)*yumus(R*2.4/r1,.5,1);X.fillStyle=`rgba(214,196,164,${.65*a})`;for(let i=0;i<420;i++){const w=q()*PI2,r=r1+(r2-r1)*(q()+q())/2;X.fillRect(x0+r*Math.cos(w),y0+r*Math.sin(w),1.4,1.4)}if(r2>90&&r1<R*.75)etk('Asteroit kuşağı',x0-(r1+r2)/2*.8,y0-(r1+r2)/2*.55,12,'#d9c9a8')}
  /* Dünya / biz */
  const er=6371*o;if(er>1.2)dunya(er,t);
  if(er<9){parilti(X,mx,my,13,V<3e10?'120,190,255':'255,225,140',.75);daire(X,mx,my,3.2,V<3e10?'#8fd0ff':'#ffe9a8');etk(V<2e9?'Dünya':V<1e13?'Güneş ve Dünya':V>1e9*IY||V<2e4*IY?'Biz':V<1e6*IY?'Biz buradayız':'Biz',mx+4,my,14,'#fff',1,1)}
  /* cisimler */
  const L2=CISIM.map(c=>({c,x:mx+c.p[0]*o,y:my+c.p[1]*o})).filter(z=>V>z.c.a&&V<z.c.b).sort((a,b)=>(b.c.k===D.o)-(a.c.k===D.o));
  for(const {c,x,y} of L2){const m=Math.hypot(x-mx,y-my);if(x<-60||x>W+60||y<-60||y>H+60||m<20&&er<9)continue;const on=dur&&c.k===D.o,s=yumus(m,20,40)*yumus(L,log(c.a),log(c.a)+.12),r=c.r*o;X.globalAlpha=s;
   if(c.k==='andromeda'){const q=76000*IY*o*1.05;q>5?RESIM.andromeda(X,x,y,q):parilti(X,x,y,9,'255,225,189',.9)}
   else if(c.k==='basak')RESIM.basak(X,x,y,Math.max(10,7e6*IY*o));
   else if(c.k==='ulker'&&V<900*IY)RESIM.ulker(X,x,y,17);
   else if(r>5&&RESIM[c.k])RESIM[c.k](X,x,y,r);
   else{const n=azHareket?1:1+.18*Math.sin(t*2.4+x);parilti(X,x,y,(c.k==='gunes'?24:12)*n,c.k==='gunes'?'255,200,70':'255,255,255',.42);daire(X,x,y,Math.max(c.k==='gunes'?6:3.2,r),c.c)}
   if(on){X.strokeStyle='#ffd23f';X.lineWidth=2.5;X.beginPath();X.arc(x,y,17+(azHareket?0:2*Math.sin(t*4)),0,PI2);X.stroke()}
   etk(c.ad,x,on?y-49:y,on?16:13,on?'#ffe07a':'#e5ebff',on);X.globalAlpha=1}
  if(ev>.9&&V>4e10*IY){etk('En eski ışık',mx,my-4.65e10*IY*o+4,14,'#ffe0b0',1)}
  /* büyüteç */
  const hedef=dur&&D.buyutme!==0&&RESIM[D.o]?1:0;buy=azHareket?hedef:buy+(hedef-buy)*.14;
  if(buy>.02&&BUL[D.o]){const c=BUL[D.o],x=mx+c.p[0]*o,y=my+c.p[1]*o,m=Math.max(46,Math.min(82,Math.min(W*.13,H*.17)))*buy,bx=W-m-18,by=Math.max(m+84,my-R*.5),a=Math.atan2(y-by,x-bx);
   X.strokeStyle='rgba(255,210,63,.85)';X.lineWidth=2.5;X.setLineDash([6,6]);X.beginPath();X.moveTo(bx+m*Math.cos(a),by+m*Math.sin(a));X.lineTo(x-20*Math.cos(a),y-20*Math.sin(a));X.stroke();X.setLineDash([]);
   X.save();X.beginPath();X.arc(bx,by,m,0,PI2);X.fillStyle='#0b0f33';X.fill();X.clip();RESIM[D.o](X,bx,by,m*.76);X.restore();X.lineWidth=5;X.strokeStyle='#ffd23f';X.beginPath();X.arc(bx,by,m,0,PI2);X.stroke();yaz('Yakından',bx,by+m+19,13,'#ffe07a')}
 }
 function dongu(){ciz();anim=requestAnimationFrame(dongu)}
 const ro=new ResizeObserver(boyutla);ro.observe(cv);boyutla();if(!azHareket)anim=requestAnimationFrame(dongu);
 return {ayarla(v,f){u=v;ucus=!!f;if(azHareket)ciz()},olcek,dokun(ex,ey){const q=cv.getBoundingClientRect(),x=ex-q.left,y=ey-q.top,V=olcek(u),o=R/V;let en=null,em=34;for(const c of CISIM){if(V<c.a||V>c.b)continue;const m=Math.hypot(mx+c.p[0]*o-x,my+c.p[1]*o-y);if(m<em){em=m;en=c.k}}return en},
  dur(){cancelAnimationFrame(anim);ro.disconnect()}}}

/* ---------- roket: pencerede çocuğun seçtiği Odug ---------- */
const roket=()=>`<svg viewBox="0 0 120 190" aria-hidden="true"><g class="ev-alev"><path d="M44 146 Q60 200 76 146Z" fill="#ff7a45"/><path d="M51 146 Q60 180 69 146Z" fill="#ffd23f"/></g>
<path d="M32 98 Q8 112 10 150 L36 136Z" fill="#e5484d"/><path d="M88 98 Q112 112 110 150 L84 136Z" fill="#b8323a"/>
<path d="M60 4 Q98 44 90 146 H30 Q22 44 60 4Z" fill="#f7f8fd"/><path d="M60 4 Q98 44 90 146 H70 Q84 50 60 4Z" fill="#cfd6ea"/><path d="M60 4 Q76 20 84 44 H36 Q44 20 60 4Z" fill="#ff7a45"/><path d="M60 4 Q76 20 84 44 H70 Q68 20 60 4Z" fill="#dc5a28"/>
<rect x="30" y="134" width="60" height="13" rx="5" fill="#3b4468"/><circle cx="60" cy="84" r="29" fill="#3b4468"/><circle cx="60" cy="84" r="24" fill="#bfe6ff"/></svg><span class="ev-yuz">${Odug.YUZ(40)}</span>`;

/* ---------- ekran ---------- */
function resimle(kok){for(const c of kok.querySelectorAll('canvas[data-r]')){const b=c.clientWidth||+c.dataset.b||64,o=Math.min(2,devicePixelRatio||1);c.width=c.height=b*o;const X=c.getContext('2d');X.scale(o,o);RESIM[c.dataset.r](X,b/2,b/2,b*(c.dataset.r==='gunes'?.4:.44))}}
const yas=()=>window.OdugSeviye?OdugSeviye.yas():'';
const iki=m=>(m.match(/[^.!?]+[.!?]+/g)||[m]).slice(0,2).join('').trim();
const HAYIR3='Bir daha düşün. Başka birine dokun!';
function ekran(yol){document.title='Evren Yolculuğu · Odug';let K=kayitOku();K.damga=K.damga||{};
 Odug.ekran(`<div class="w ev"><div class="pbas"><h1>Evren Yolculuğu</h1></div>
 <div class="ev-iki"><div class="ev-sahne" id="evSahne"><canvas id="evCv" role="img" aria-label="Dünya'dan uzaklaşan uzay manzarası"></canvas>
  <div class="ev-sayac"><b id="evUzak"></b><span id="evNereden"></span></div><div class="ev-yol" id="evYol" hidden></div><div class="ev-roket" id="evRoket">${roket()}</div>
  <div class="ev-kumanda"><input type="range" id="evKol" min="0" max="${SON*1000}" step="1" value="0" aria-label="Uzaklık kolu"><div class="ev-dugme"><button type="button" class="dugme" id="evGeri">Geri</button><button type="button" class="dugme ana" id="evUc">Uç!</button></div></div></div>
 <div class="pan ev-pan" id="evPan" aria-live="polite"></div></div>
 <h2 class="ev-ara">Evren pasaportum</h2><div class="ev-pasaport" id="evPas"></div>
 <p class="kay">Uzaklıklar ve büyüklükler her an aynı ölçekle çizilir. Çok küçülen cisimlerin yerini ışıklı noktalar gösterir. Gezegenlerin yönleri ile Samanyolu ve evren ağı resimleri temsilîdir. Sayılar yuvarlanmıştır.</p>
 <div class="sorkart">${Odug.YUZ(56)}<div><b>Uzay hakkında merak ettiğin bir şey var mı?</b><p>Gökyüzü bilgi kartlarından cevap veririm.</p></div><a class="dugme ana" href="#/gokyuzu/sor">Odug'a sor</a></div></div>`,()=>{cancelAnimationFrame(ucusId);S.dur();Odug.sus&&Odug.sus()});
 const S=sahneKur($('evCv'));let u=0,i=0,ucusId=0;Odug.sesEk&&Odug.sesEk('ses/yeni_sesler2.js');
 const konus=l=>Odug.soyle&&Odug.soyle(l);
 function sayac(){const a=Math.min(SON-1,Math.floor(u)),k=u-a,A=DURAK[a],B=DURAK[a+1];$('evUzak').textContent=uzaklik(Math.pow(10,Math.log10(A.d)*(1-k)+Math.log10(B.d)*k));const D=DURAK[Math.round(u)];
  $('evNereden').textContent=D.gunesten?'Güneş\'ten uzakta':D.merkez?'Samanyolu\'nun ortasından uzakta':D.o==='iss'?'yerden yukarıda':'Dünya\'dan uzakta';$('evKol').value=Math.round(u*1000);$('evKol').setAttribute('aria-valuetext',$('evUzak').textContent);
  $('evGeri').disabled=u<=.001;$('evUc').textContent=u>=SON-.001?'Eve dön':'Uç!'}
 function pasaport(yeni){$('evPas').innerHTML=DAMGA.map(([k,ad])=>`<div class="ev-damga ${K.damga[k]?'var':''} ${yeni===k?'yeni':''}"><canvas data-r="${k}" data-b="72"></canvas><b>${ad}</b></div>`).join('')+(DAMGA.every(([k])=>K.damga[k])?`<div class="ev-tamam">${Odug.YUZ(64)}<div><b>Sen artık bir Evren Yolcususun!</b><p>Altı damganın hepsini topladın.</p></div></div>`:'');resimle($('evPas'))}
 function panel(ses){$('evRoket').querySelector('.ev-yuz').innerHTML=Odug.YUZ(40);const D=DURAK[i],Q=D.soru,K3=yas()==='3-5',m=K3?iki(D.metin):D.metin,mid=D.id+(K3?'_k':''),isikSn=D.isik?D.isik*31557600:D.d/ISIK;
  const satir=[['araba','🚗','Araba',D.d/100*3600],['ucak','✈️','Uçak',D.d/900*3600],['isik','💡','Işık',isikSn]].filter(r=>!D.yarissiz||r[0]==='isik');
  $('evPan').innerHTML=`<div class="ag-ust"><span class="adim">${i+1}. durak / ${DURAK.length}</span><button type="button" class="dinle" id="evDinle" aria-label="Dinle"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>
  <h2>${esc(D.ad)}</h2><p>${esc(m)}</p>${yas()==='9-12'?`<p class="ev-ek">${esc(D.ek)}</p>`:yas()==='3-5'?'':`<details class="ev-ek"><summary>Daha fazlasını merak ediyorum</summary><p>${esc(D.ek)}</p></details>`}
  ${Q?`<div class="ev-soru"><b>${esc(Q.s)}</b><div class="cips">${Q.sec.map((s,k)=>`<button type="button" data-k="${k}">${esc(s)}</button>`).join('')}</div><p class="ag-geri" id="evCevap">${K.damga[Q.d]?'Bu damgayı kazandın.':'Doğru bil, pasaportuna damga kazan!'}</p></div>`:''}
  <h3>${D.yarissiz?'Işığı ne zaman yola çıktı?':D.gunesten?'Güneş\'ten buraya ne kadar sürer?':D.merkez?'Buradan ortasına ne kadar sürer?':'Buraya ne kadar sürer?'}</h3><ul class="ev-yaris">${satir.map(r=>`<li><span aria-hidden="true">${r[1]}</span><i>${r[2]}</i><b>${sure(r[3])}${D.yarissiz?' önce':''}</b></li>`).join('')}</ul>`;
  const oku=()=>konus([[mid,m]].concat(Q?[[D.id+'_soru',Q.s]].concat(K3?[...$('evPan').querySelectorAll('.cips button')].map((b,k)=>[D.id+'_sec'+k,Q.sec[k],b]):[]):[]));$('evDinle').onclick=oku;
  if(Q)$('evPan').querySelector('.cips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const ok=+b.dataset.k===Q.c;for(const x of b.parentNode.children)x.classList.toggle('on',x===b);const c=$('evCevap');c.textContent=ok?Q.evet:K3?HAYIR3:Q.hayir;c.className='ag-geri '+(ok?'dogru':'yanlis');$('evRoket').querySelector('.ev-yuz').innerHTML=Odug.YUZ(40,undefined,ok?'sevinc':'saskin');
   konus([ok?[D.id+'_evet',Q.evet]:K3?['ev_hayir3',HAYIR3]:[D.id+'_hayir',Q.hayir]]);if(ok&&!K.damga[Q.d]){K.damga[Q.d]=Date.now();kayitYaz(K);pasaport(Q.d)}};
  if(ses)oku()}
 const kal=()=>Odug.sonYaz(i>0&&i<SON?{h:'#/evren/'+i,ad:'Evren Yolculuğu: '+DURAK[i].ad}:{h:'#/evren',ad:'Evren Yolculuğu'});
 function uc(h){cancelAnimationFrame(ucusId);Odug.sus&&Odug.sus();h=Math.max(0,Math.min(SON,h));const b=u,ileri=h>b,yol=$('evYol'),bit=()=>{u=h;i=h;S.ayarla(u);sayac();$('evRoket').classList.remove('ucuyor','geri');yol.hidden=true;panel(true);kal()};
  if(azHareket||h===b)return bit();
  const adim=Math.abs(Math.log10(S.olcek(h)/S.olcek(b))),sur=Math.min(6500,1700+850*adim),t0=performance.now();$('evRoket').classList.add('ucuyor');$('evRoket').classList.toggle('geri',!ileri);
  const n=ileri&&Math.abs(h-b)<=1?DURAK[h].yol:h===0?'Eve dönüyoruz!':'';yol.textContent=n;yol.hidden=!n;
  const kare=()=>{const p=Math.min(1,(performance.now()-t0)/sur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;u=b+(h-b)*e;S.ayarla(u,1);sayac();if(p<1)ucusId=requestAnimationFrame(kare);else bit()};ucusId=requestAnimationFrame(kare)}
 $('evUc').onclick=()=>uc(u>=SON-.001?0:Math.floor(u+.001)+1);$('evGeri').onclick=()=>uc(Math.ceil(u-.001)-1);
 $('evKol').oninput=e=>{cancelAnimationFrame(ucusId);$('evRoket').classList.remove('ucuyor','geri');$('evYol').hidden=true;u=+e.target.value/1000;const y=Math.round(u);S.ayarla(u);sayac();if(y!==i&&Math.abs(u-y)<.3){Odug.sus&&Odug.sus();i=y;panel(false)}};
 $('evKol').onchange=()=>{const y=Math.round(u);if(Math.abs(u-y)<.12)uc(y)};
 $('evCv').onclick=e=>{const k=S.dokun(e.clientX,e.clientY),y=DURAK.findIndex(D=>D.o===k);if(y>=0&&y!==u)uc(y)};
 {const b=parseInt((yol||[])[1],10);if(b>0&&b<=SON){u=i=b;S.ayarla(u)}}
 sayac();panel(true);pasaport();kal()}

Odug.rotaEkle('evren',h=>ekran(h));
Odug.paketKartEkle('gokyuzu',`<a class="sorkart ev-kart" href="#/evren"><div class="ev-mini" aria-hidden="true"></div><div><b>Evren Yolculuğu</b><p>Odug'un roketine bin, Dünya'dan evrenin kenarına uç. 6 damga topla.</p></div><span class="dugme ana">Uçalım</span></a>`);
Odug.anaKartEkle(`<a class="pk ev-ana" style="--r:#ffd23f" href="#/evren"><span class="etiket">14 durak · 6 damga</span><h2>Evren Yolculuğu</h2><p>Odug'un roketine bin. Ay'ı, gezegenleri ve yıldızları geç, evrenin kenarına uç!</p><div class="ev-ana-gok" aria-hidden="true"></div></a>`);
/* Bar'ın sesiyle kaydedilecek cümleler */
Odug.evrenCumleler=()=>[['ev_hayir3',HAYIR3]].concat(DURAK.flatMap(D=>[[D.id,D.metin],[D.id+'_k',iki(D.metin)]].concat(D.soru?[...D.soru.sec.map((s,k)=>[D.id+'_sec'+k,s]),[D.id+'_soru',D.soru.s],[D.id+'_evet',D.soru.evet],[D.id+'_hayir',D.soru.hayir]]:[])));
})();

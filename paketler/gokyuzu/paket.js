/* Odug yetenek paketi: Gökyüzü Gözlemevi
   Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. Bar ailesinden. */
Odug.paket({
kimlik:'gokyuzu',
ad:'Gökyüzü Gözlemevi',
renk:'#ffb020',
kisa:'Ay evreleri, gece-gündüz, mevsimler, gezegenler, gölge saati ve kraterler.',
giris:'Gökyüzünün altı büyük sorusu. Bazılarını canlandırarak, bazılarını evde gözlem yaparak çözeceğiz. Gökbilimciler de böyle çalışır: gözlem yap, tahmin et, modeli dene. Unutma: Güneş\'e asla doğrudan bakma.',
yap(T){const {X,R,yuvarlak,yazi,arka,cerceve}=T;
const ara=(a,b,x)=>a+(b-a)*x;
function uzay(){X.fillStyle='#0d1030';X.fillRect(0,0,640,420);for(let i=0;i<90;i++){X.fillStyle=`rgba(255,255,255,${.3+(i%5)*.12})`;X.fillRect((i*137)%640,(i*251)%420,i%7?1.5:2.5,i%7?1.5:2.5)}}
function gunes(x,y,r){const g=X.createRadialGradient(x,y,r*.3,x,y,r*2.2);g.addColorStop(0,'rgba(255,220,90,1)');g.addColorStop(.45,'rgba(255,180,40,.5)');g.addColorStop(1,'rgba(255,180,40,0)');X.fillStyle=g;X.beginPath();X.arc(x,y,r*2.2,0,6.29);X.fill();X.fillStyle='#ffd24a';X.beginPath();X.arc(x,y,r,0,6.29);X.fill()}
/* Ay'ın görünüşü: f = 0 yeni ay, 0.5 dolunay */
function ayCiz(x,y,r,f){X.fillStyle='#2a2d45';X.beginPath();X.arc(x,y,r,0,6.29);X.fill();X.fillStyle='#f1efe6';
 const c=Math.cos(f*2*Math.PI);for(let dy=-r;dy<r;dy++){const w=Math.sqrt(r*r-(dy+.5)*(dy+.5));let a,b;
  if(f<=.5){a=w*c;b=w}else{a=-w;b=-w*c}if(b>a)X.fillRect(x+a,y+dy,b-a,1.2)}}
return {
ay:{ad:'Ay evreleri',
 soru:'Ay neden her gece farklı bir şekilde görünür?',
 tahmin:['Dünya\'nın gölgesi Ay\'ı örttüğü için','Güneş\'in aydınlattığı yüzünü farklı açılardan gördüğümüz için'],dogru:1,
 kon:[{id:'g',ad:'Yeni Ay\'dan sonra',sec:['0. gün','4. gün','7. gün','11. gün','15. gün','22. gün'],v:2}],
 olcu:'Gökyüzünde Ay',
 calis(p,bit){const gun=[0,4,7,11,15,22][p.g];const ad=['Yeni Ay (görünmez)','Hilal','İlk dördün (yarım)','Şişkin Ay','Dolunay','Son dördün (yarım)'][p.g];
  cerceve(q=>{uzay();gunes(40,210,30);
   const f0=Math.max(0,gun-4)/29.5,f1=gun/29.5,f=ara(f0,f1,Math.min(1,q*1.2));const a=Math.PI-f*2*Math.PI;
   X.strokeStyle='rgba(255,255,255,.25)';X.setLineDash([4,6]);X.beginPath();X.arc(260,210,120,0,6.29);X.stroke();X.setLineDash([]);
   X.fillStyle='#3d7bff';X.beginPath();X.arc(260,210,26,0,6.29);X.fill();X.fillStyle='#22b07d';X.beginPath();X.arc(252,202,10,0,6.29);X.fill();
   X.fillStyle='rgba(13,16,48,.55)';X.beginPath();X.arc(260,210,26,-Math.PI/2,Math.PI/2);X.fill();
   const mx=260+Math.cos(a)*120,my=210-Math.sin(a)*120;X.fillStyle='#f1efe6';X.beginPath();X.arc(mx,my,12,0,6.29);X.fill();X.fillStyle='rgba(13,16,48,.7)';X.beginPath();X.arc(mx,my,12,-Math.PI/2,Math.PI/2);X.fill();
   X.fillStyle='rgba(255,255,255,.08)';yuvarlak(440,60,180,220,18,'rgba(255,255,255,.06)','rgba(255,255,255,.25)');ayCiz(530,160,60,f);
   yazi('Dünya\'dan görünüş',530,85,16,'#cfd3ef');yazi(`${Math.round(f*29.5)}. gün`,530,255,20,'#fff');yazi('Güneş',40,270,16,'#ffd24a');
  },5000,()=>bit(ad,`${gun}. gün`,`Ay'ın ${gun}. gününde gökyüzünde ${ad.toLocaleLowerCase('tr')} görünür.`))},
 neden:'Ay kendi ışığı olmayan bir gök cismidir; Güneş\'in ışığını yansıtır. Ay\'ın her zaman yarısı aydınlıktır. Ay, Dünya\'nın çevresinde yaklaşık yirmi dokuz buçuk günde bir tur atarken biz bu aydınlık yarının bazen tamamını, bazen bir kısmını, bazen de hiç görmeyiz. Ay evrelerine Dünya\'nın gölgesi sebep olmaz; o yalnız Ay tutulmasında olur.',
 evde:{mal:['Bir top ya da portakal','Bir masa lambası (Güneş)','Karanlık bir oda'],adim:['Lambayı odanın bir köşesine koy ve yak.','Topu kolunu uzatıp önünde tut; senin başın Dünya olsun.','Kendi çevrende yavaşça dön ve topun aydınlık kısmının şeklini izle.','Bir ay boyunca her akşam Ay\'ı çiz ve tarihini yaz.'],uyari:'Lambanın ampulü ısınır, dokunma. Akşam gözlemine bir büyüğünle çık.'}},
gece:{ad:'Gece ve gündüz',
 soru:'Gece ve gündüz neden oluşur?',
 tahmin:['Güneş Dünya\'nın çevresinde döndüğü için','Dünya kendi çevresinde döndüğü için'],dogru:1,
 kon:[{id:'s',ad:'Türkiye\'de saat',sec:['06.00','12.00','18.00','24.00'],v:1}],
 olcu:'Türkiye\'de ne var?',
 calis(p,bit){const hedef=[-Math.PI/2,0,Math.PI/2,Math.PI][p.s];const sonuc=['Güneş doğuyor','Gündüz, Güneş tepede','Güneş batıyor','Gece'][p.s];
  cerceve(q=>{uzay();gunes(60,210,40);const a=ara(hedef-Math.PI*1.5,hedef,Math.min(1,q*1.15));
   X.fillStyle='#2b62d9';X.beginPath();X.arc(380,210,110,0,6.29);X.fill();
   X.fillStyle='#2fae6a';for(let i=0;i<5;i++){const b=a+i*1.25;const x=380+Math.cos(b+Math.PI)*70,y=210+Math.sin(i*2.3)*60;if(Math.cos(b+Math.PI)>-.95){X.beginPath();X.ellipse(x,y,18+i*3,12,0,0,6.29);X.fill()}}
   const tx=380+Math.cos(Math.PI+a)*108,ty=190;X.fillStyle='#ff7a45';X.beginPath();X.arc(tx,ty,9,0,6.29);X.fill();
   X.fillStyle='rgba(5,8,30,.65)';X.beginPath();X.arc(380,210,110,-Math.PI/2,Math.PI/2);X.fill();
   yazi('Türkiye',tx,ty-16,14,'#fff');yazi(['06.00','12.00','18.00','24.00'][p.s],560,60,26,'#fff');
  },5000,()=>bit(sonuc,`Saat ${['06.00','12.00','18.00','24.00'][p.s]}`,`Dünya döndükçe Türkiye ${['aydınlığa giriyor.','Güneş\'e dönük.','karanlığa giriyor.','Güneş\'e arkasını dönmüş.'][p.s]}`))},
 neden:'Dünya, kendi ekseni çevresinde yaklaşık yirmi dört saatte bir tur döner. Dünya\'nın Güneş\'e dönük yarısında gündüz, öbür yarısında gece yaşanır. Güneş bize doğudan doğup batıdan batıyormuş gibi görünür, ama aslında dönen Dünya\'dır. Çok eskiden insanlar Güneş\'in Dünya\'nın çevresinde döndüğünü sanıyordu.',
 evde:{mal:['Bir el feneri ya da lamba','Bir top ya da portakal','Bir yapışkanlı not (Türkiye)'],adim:['Topun üstüne küçük bir not yapıştır; burası Türkiye olsun.','Feneri topa tut.','Topu yavaşça kendi çevresinde döndür.','Not ışıklı taraftayken gündüz, karanlık taraftayken gece olduğunu izle.'],uyari:'Fenerin ışığını kimsenin gözüne tutma.'}},
mevsim:{ad:'Mevsimler',
 soru:'Yazın neden hava sıcaktır?',
 tahmin:['Dünya Güneş\'e daha yakın olduğu için','Güneş ışınları daha dik geldiği için'],dogru:1,
 kon:[{id:'a',ad:'Ay',sec:['Haziran','Eylül','Aralık','Mart'],v:0}],
 olcu:'İstanbul\'da öğle Güneşi ve gün uzunluğu',
 calis(p,bit){const aci=[72,49,26,49][p.a];const gun=['15 saat','12 saat','9 saat','12 saat'][p.a];const mev=['Yaz başlıyor','Sonbahar başlıyor','Kış başlıyor','İlkbahar başlıyor'][p.a];
  cerceve(q=>{const k=Math.min(1,q*1.3);const g=X.createLinearGradient(0,0,0,420);g.addColorStop(0,p.a===2?'#9bb7d6':'#7ec3ff');g.addColorStop(1,'#eaf6ff');X.fillStyle=g;X.fillRect(0,0,640,420);
   X.fillStyle=p.a===2?'#f3f6fa':'#7fc96b';X.fillRect(0,340,640,80);
   const r=230;const ac=aci*Math.PI/180*k;const sx=120+Math.cos(ac)*r*1.6,sy=340-Math.sin(ac)*r;
   X.strokeStyle='rgba(255,200,60,.5)';X.setLineDash([6,6]);X.beginPath();X.moveTo(sx,sy);X.lineTo(120,340);X.stroke();X.setLineDash([]);
   X.fillStyle='#ffd24a';X.beginPath();X.arc(sx,sy,26,0,6.29);X.fill();
   X.strokeStyle='#ff7a45';X.lineWidth=3;X.beginPath();X.arc(120,340,60,-ac,0);X.stroke();yazi(`${Math.round(aci*k)}°`,200,320,20,'#c4501f');
   X.fillStyle='#ff7a45';X.fillRect(112,300,16,40);X.beginPath();X.arc(120,292,10,0,6.29);X.fill();
   const gl=40/Math.tan(Math.max(.1,ac));X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(120+Math.min(400,gl)/2+8,342,Math.min(400,gl)/2,5,0,0,6.29);X.fill();
   yazi(['Haziran','Eylül','Aralık','Mart'][p.a]+' · '+mev,430,60,22);yazi('Gün uzunluğu: '+gun,430,95,20,'#3d4570');
  },4500,()=>bit(`Öğlen ${aci}°, gün ${gun}`,['Haziran','Eylül','Aralık','Mart'][p.a],`${['Haziran','Eylül','Aralık','Mart'][p.a]} ayında öğle Güneşi ${aci} derece yükseklikte, gündüz yaklaşık ${gun} sürer.`))},
 neden:'Dünya\'nın ekseni biraz eğiktir. Dünya Güneş\'in çevresinde dönerken yılın bir döneminde bizim yarımküremiz Güneş\'e doğru eğik olur. O zaman Güneş ışınları daha dik gelir, gündüzler uzar ve hava ısınır: bu yazdır. Kışın ışınlar yatık gelir, gündüzler kısalır. Aslında Dünya, Güneş\'e en yakın noktasına ocak ayında gelir; yani mevsimleri uzaklık değil eğiklik yapar.',
 evde:{mal:['El feneri','Bir kâğıt'],adim:['Feneri kâğıda tam dik tut ve ışık lekesine bak.','Şimdi feneri yatık tut.','Yatık ışığın daha geniş ama daha soluk bir alana yayıldığını gör.','Öğlen gölgeni yazın ve kışın karşılaştır.'],uyari:'Güneş\'e asla doğrudan bakma; gölgelere bak.'}},
gezegen:{ad:'Gezegenlerde ağırlık',
 soru:'Ay\'da tartıya çıksan tartı ne gösterir?',
 tahmin:['Dünya\'dakinden çok','Dünya\'dakinden az','Aynı'],dogru:1,
 kon:[{id:'g',ad:'Nerede tartılıyorsun?',sec:['Dünya','Ay','Merkür','Venüs','Mars','Jüpiter','Satürn'],v:1}],
 olcu:'30 kg\'lık çocuğun tartısı',
 calis(p,bit){const k=[1,.165,.38,.91,.38,2.53,1.07][p.g];const ad=['Dünya','Ay','Merkür','Venüs','Mars','Jüpiter','Satürn'][p.g];const kg=Math.round(30*k*10)/10;
  const renk=['#3d7bff','#c9c9c9','#a39a8f','#e8c77a','#d4643a','#d9a066','#e8d29a'][p.g];
  cerceve(q=>{uzay();X.fillStyle=renk;X.beginPath();X.arc(320,700,420,0,6.29);X.fill();
   const z=Math.abs(Math.sin(q*Math.PI*3))*(80/k>220?220:80/k)*(q<.66?1:0);
   yuvarlak(270,262,100,20,6,'#eee','#999');X.fillStyle='#222';X.fillRect(300,266,40,12);
   X.fillStyle='#ff7a45';X.fillRect(308,200-z,24,50);X.beginPath();X.arc(320,188-z,14,0,6.29);X.fill();
   if(p.g===5&&false){}
   yazi(ad,320,60,28,'#fff');const gos=q<.66?(z<2?kg:0):kg;yazi(`Tartı: ${String(gos).replace('.',',')} kg`,520,140,22,'#ffd166');
  },4500,()=>bit(`${String(kg).replace('.',',')} kg`,ad,`${ad}'da tartı ${String(kg).replace('.',',')} kilogram gösterdi.`))},
 neden:'Ağırlık, bir gök cisminin bizi kendine çekme gücüdür. Ay, Dünya\'dan çok küçük olduğu için bizi daha az çeker; orada tartı Dünya\'dakinin yaklaşık altıda birini gösterir ve çok yükseğe zıplayabiliriz. Jüpiter dev bir gezegen olduğu için bizi çok daha güçlü çeker. Ama vücudumuzdaki madde miktarı, yani kütlemiz, her yerde aynı kalır. Jüpiter ve Satürn\'ün üstünde durulacak katı bir yüzey yoktur; oradaki sayılar bulutların tepesi içindir.',
 evde:{mal:['Bir tartı','Kâğıt ve kalem'],adim:['Kendini tart.','Ay\'daki ağırlığını bulmak için sonucu altıya böl.','Mars için ağırlığını yaklaşık üçe böl.','Sonuçları bir tabloya yaz.'],uyari:'Tartının üstünde zıplama; tartı bozulabilir, sen de düşebilirsin.'}},
golge:{ad:'Gölge saati',
 soru:'Gün içinde gölgemiz en kısa ne zaman olur?',
 tahmin:['Sabah erken','Öğle saatlerinde','Akşamüstü'],dogru:1,
 kon:[{id:'s',ad:'Saat',sec:['09.00','12.00','15.00','17.00'],v:0}],
 olcu:'1 metrelik çubuğun gölgesi',
 calis(p,bit){const yuk=[20,47,40,21][p.s];const yon=[1,.15,-1,-1][p.s];const L=Math.round(100/Math.tan(yuk*Math.PI/180));
  cerceve(q=>{const k=Math.min(1,q*1.3);X.fillStyle='#bde3ff';X.fillRect(0,0,640,420);X.fillStyle='#c9a77a';X.fillRect(0,300,640,120);
   X.save();X.translate(320,320);X.scale(1,.35);X.strokeStyle='rgba(0,0,0,.15)';X.lineWidth=3;X.beginPath();X.arc(0,0,230,0,6.29);X.stroke();X.restore();
   const gl=Math.min(300,L*1.1)*k;const gx=320-yon*gl,gy=320-(p.s===1?gl*.25:0)*.3;X.strokeStyle='rgba(40,30,20,.45)';X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(320,320);X.lineTo(gx,gy+ (p.s===1?-gl*.3:0));X.stroke();
   X.strokeStyle='#6b4a22';X.lineWidth=8;X.beginPath();X.moveTo(320,320);X.lineTo(320,210);X.stroke();
   const sx=320+yon*260,sy=220-yuk*4;X.fillStyle='#ffd24a';X.beginPath();X.arc(sx,sy,22,0,6.29);X.fill();
   yazi(['09.00','12.00','15.00','17.00'][p.s],80,50,26);yazi(`Gölge: ${Math.round(L*k)} cm`,520,50,22);
  },4000,()=>bit(`${L} cm`,`Saat ${['09.00','12.00','15.00','17.00'][p.s]}`,`Saat ${['09.00','12.00','15.00','17.00'][p.s]} için 1 metrelik çubuğun gölgesi ${L} santimetre.`))},
 neden:'Güneş gün boyunca gökyüzünde doğudan batıya doğru yol alıyormuş gibi görünür. Sabah ve akşam alçakta olduğu için gölgeler uzundur. Öğle saatlerinde en yüksek noktasına çıkar ve gölgeler en kısa olur. Gölgenin yönü de Güneş\'in tersine döner. Eski insanlar zamanı bu yüzden güneş saatleriyle ölçerdi. Buradaki sayılar ilkbaharda İstanbul için yaklaşıktır.',
 evde:{mal:['Bir çubuk ya da kalem','Hamur ya da kum','Beyaz bir karton','Kalem'],adim:['Kartonu güneşli bir yere koy, çubuğu hamurla ortasına dik.','Her saat başı gölgenin ucunu işaretle ve saati yaz.','Gün sonunda gölgelerin boyunu ve yönünü karşılaştır.','Ertesi gün bu kartonla saati tahmin etmeyi dene.'],uyari:'Güneş\'e asla doğrudan bakma, yalnız gölgeye bak. Uzun süre güneşte kalacaksan şapka tak.'}},
krater:{ad:'Krater deneyi',
 soru:'Taşı daha yüksekten bırakırsak oluşan krater nasıl olur?',
 tahmin:['Daha büyük olur','Daha küçük olur','Değişmez'],dogru:0,
 kon:[{id:'h',ad:'Bırakma yüksekliği',sec:['20 cm','50 cm','100 cm'],v:1}],
 olcu:'Krater çapı',
 calis(p,bit){const cap=[3.5,4.6,5.8][p.h];const yuk=[70,140,240][p.h];
  cerceve(q=>{X.fillStyle='#2a2340';X.fillRect(0,0,640,420);X.fillStyle='#e9e0cf';X.fillRect(120,300,400,70);X.fillStyle='#8a6a4a';X.fillRect(120,300,400,6);
   const dus=Math.min(1,q*1.8);const by=300-yuk+yuk*dus*dus;
   if(dus<1){X.fillStyle='#9aa3ad';X.beginPath();X.arc(320,by-8,10,0,6.29);X.fill()}
   else{const k=Math.min(1,(q-.55)*3);const w=cap*30*k;X.fillStyle='#5a4535';X.beginPath();X.ellipse(320,304,w,10*k,0,0,6.29);X.fill();
    X.fillStyle='rgba(233,224,207,.9)';for(let i=0;i<10;i++){const a=i/10*6.29;X.beginPath();X.ellipse(320+Math.cos(a)*(w+12*k),302,6*k,3*k,0,0,6.29);X.fill()}
    for(let i=0;i<14*(1-k);i++){X.fillStyle='rgba(120,80,40,.8)';X.beginPath();X.arc(320+Math.cos(i)*w*1.5*k,300-Math.abs(Math.sin(i*1.7))*40*k,2,0,6.29);X.fill()}}
   X.strokeStyle='rgba(255,255,255,.35)';X.setLineDash([4,4]);X.beginPath();X.moveTo(470,300);X.lineTo(470,300-yuk);X.stroke();X.setLineDash([]);yazi(['20 cm','50 cm','100 cm'][p.h],500,300-yuk/2,18,'#fff');
  },3500,()=>bit(`${String(cap).replace('.',',')} cm`,['20 cm','50 cm','100 cm'][p.h],`Bilye ${['20','50','100'][p.h]} santimetreden düşünce ${String(cap).replace('.',',')} santimetrelik bir krater açtı.`))},
 neden:'Krater, bir cismin bir yüzeye hızla çarpmasıyla oluşan çukurdur. Yüksekten düşen taş daha hızlı çarpar ve daha çok enerji taşır, bu yüzden daha büyük bir krater açar. Ay\'ın yüzeyi milyonlarca yıl boyunca uzaydan gelen taşların çarpmasıyla oluşmuş kraterlerle doludur. Ay\'da rüzgâr ve yağmur olmadığı için bu kraterler silinmez.',
 evde:{mal:['Derin bir tepsi','Un','Biraz kakao','Bir bilye ya da küçük taş','Cetvel'],adim:['Tepsiye un döküp düzle, üstüne ince bir kakao tabakası serp.','Bilyeyi yirmi santimetreden bırak, krateri ölç.','Elli ve yüz santimetreden tekrarla.','Kakaonun dağılışından oluşan ışınları incele.'],uyari:'Bilyeyi kimsenin üstüne atma; küçük çocukların ağzına almasına izin verme. Unu solumamaya dikkat et, bitince ortalığı birlikte temizleyin.'}}
};
},
kartlar:[
{
"a": [
"güneş",
"yıldız mı"
],
"c": "Güneş bir yıldızdır. Gökyüzündeki öteki yıldızlar da güneşlerdir ama çok uzakta oldukları için küçük birer nokta gibi görünürler. Güneş, Dünya'dan yaklaşık yüz elli milyon kilometre uzaktadır."
},
{
"a": [
"güneşe bak",
"güneş tutulması izle",
"gözüm",
"bakabilir",
"bakarsam",
"bakmak"
],
"c": "Güneş'e asla doğrudan bakma; dürbünle ya da teleskopla ise hiç bakma. Gözlerine kalıcı zarar verebilir. Güneş tutulmasını yalnız özel tutulma gözlükleriyle ve bir büyüğünle izle.",
"deney": "golge",
"oncelik": 0.3
},
{
"a": [
"ay",
"ayın ışığı",
"ay parlar"
],
"c": "Ay, Dünya'nın uydusudur ve kendi ışığı yoktur. Gece parlak görünmesinin sebebi Güneş ışığını yansıtmasıdır. Ay, Dünya'nın çevresindeki bir turunu yaklaşık yirmi yedi günde tamamlar.",
"deney": "ay"
},
{
"a": [
"evre",
"hilal",
"dolunay",
"yarım ay",
"ay neden değişir",
"farklı görünür",
"her gece"
],
"c": "Ay'ın her zaman yarısı aydınlıktır. Ay Dünya'nın çevresinde dönerken bu aydınlık yarıyı farklı açılardan görürüz. Yeni Ay'dan bir sonraki Yeni Ay'a yaklaşık yirmi dokuz buçuk gün geçer.",
"deney": "ay"
},
{
"a": [
"tutulma",
"ay tutulması",
"güneş tutulması"
],
"c": "Ay tutulmasında Dünya, Güneş ile Ay'ın arasına girer ve gölgesi Ay'ın üstüne düşer. Güneş tutulmasında ise Ay, Güneş ile Dünya'nın arasına girer ve Güneş'i örter.",
"deney": "ay"
},
{
"a": [
"gece",
"gündüz",
"dünya döner"
],
"c": "Dünya kendi çevresinde yaklaşık yirmi dört saatte bir döner. Güneş'e dönük tarafta gündüz, öbür tarafta gece yaşanır.",
"deney": "gece"
},
{
"a": [
"güneş doğar",
"güneş batar",
"doğu",
"batı",
"doğudan",
"batıdan"
],
"c": "Güneş doğudan doğar, batıdan batar gibi görünür. Aslında hareket eden Güneş değil, kendi çevresinde dönen Dünya'dır.",
"deney": "gece"
},
{
"a": [
"mevsim",
"yaz",
"kış",
"sıcak"
],
"c": "Mevsimler, Dünya'nın ekseninin eğik olmasından oluşur. Yazın Güneş ışınları daha dik gelir ve gündüzler uzar. Kışın ışınlar yatık gelir ve gündüzler kısalır.",
"deney": "mevsim"
},
{
"a": [
"yıl",
"dünya güneşin etrafında",
"yörünge"
],
"c": "Dünya, Güneş'in çevresindeki bir turunu yaklaşık üç yüz altmış beş gün altı saatte tamamlar; buna bir yıl denir. Dört yılda bir şubat ayına bir gün eklememizin sebebi bu fazladan altı saattir.",
"deney": "mevsim"
},
{
"a": [
"gezegen",
"güneş sistemi",
"kaç gezegen"
],
"c": "Güneş sisteminde sekiz gezegen vardır. Güneş'e yakından uzağa doğru: Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün.",
"deney": "gezegen"
},
{
"a": [
"jüpiter",
"en büyük gezegen"
],
"c": "Jüpiter, Güneş sisteminin en büyük gezegenidir; içine binden fazla Dünya sığar. Katı bir yüzeyi yoktur, dev bir gaz topudur. Üstündeki Büyük Kırmızı Leke, Dünya'dan büyük bir fırtınadır.",
"deney": "gezegen"
},
{
"a": [
"satürn",
"halka"
],
"c": "Satürn, çevresindeki güzel halkalarıyla tanınır. Halkalar milyarlarca buz ve kaya parçasından oluşur. Satürn de Jüpiter gibi bir gaz devidir.",
"deney": "gezegen"
},
{
"a": [
"mars",
"kırmızı gezegen"
],
"c": "Mars'a kırmızı gezegen denir, çünkü toprağında paslı demir vardır. Mars'ta Güneş sisteminin en yüksek yanardağı Olympus bulunur. İnsanlar Mars'ı incelemek için oraya robot araçlar gönderdi.",
"deney": "gezegen"
},
{
"a": [
"venüs",
"en sıcak gezegen",
"çoban yıldızı"
],
"c": "Venüs, Güneş sisteminin en sıcak gezegenidir; kalın bulutları ısıyı içeride tutar. Akşam ya da sabah gökyüzünde çok parlak görünür, bu yüzden ona Çoban Yıldızı da denir.",
"deney": "gezegen"
},
{
"a": [
"ağırlık",
"tartı",
"kütle",
"zıpla",
"ne kadar ağır",
"ağır olurum"
],
"c": "Kütle, vücudumuzdaki madde miktarıdır ve her yerde aynı kalır. Ağırlık ise bir gök cisminin bizi çekme gücüdür. Ay'da ağırlığımız Dünya'dakinin yaklaşık altıda biridir.",
"deney": "gezegen"
},
{
"a": [
"yerçekimi",
"çekim"
],
"c": "Yerçekimi, kütlesi olan her şeyin birbirini çekmesidir. Dünya bizi kendine çeker, bu yüzden yere basarız. Güneş'in çekimi de gezegenleri yörüngede tutar.",
"deney": "gezegen"
},
{
"a": [
"gölge",
"güneş saati",
"öğle",
"gölgemiz",
"gün içinde"
],
"c": "Gölgemiz sabah ve akşam uzun, öğle saatlerinde en kısadır. Çünkü Güneş öğlen gökyüzünde en yüksek noktasındadır. Eskiden insanlar zamanı güneş saatleriyle ölçerdi.",
"deney": "golge"
},
{
"a": [
"krater",
"çukur"
],
"c": "Krater, uzaydan gelen bir taşın bir gök cismine çarpmasıyla oluşan çukurdur. Ay'da rüzgâr ve yağmur olmadığı için kraterler milyonlarca yıl silinmeden kalır.",
"deney": "krater"
},
{
"a": [
"kayan yıldız",
"meteor",
"göktaşı"
],
"c": "Kayan yıldız aslında yıldız değildir. Uzaydan gelen küçük bir taş ya da toz parçası atmosfere girip sürtünmeyle ısınır ve parlayarak yanar. Yere ulaşan parçalara göktaşı denir.",
"deney": "krater"
},
{
"a": [
"kuyruklu yıldız"
],
"c": "Kuyruklu yıldızlar buz, toz ve kayadan oluşan gök cisimleridir. Güneş'e yaklaştıklarında buzları buharlaşır ve arkalarında uzun, parlak bir kuyruk oluşur."
},
{
"a": [
"yıldız",
"yıldızlar neden parlar",
"takımyıldız"
],
"c": "Yıldızlar, içlerinde enerji üreten dev gaz toplarıdır. İnsanlar yıldızları gruplara ayırıp onlara şekiller yakıştırmıştır; bunlara takımyıldız denir. Büyükayı en bilinenlerdendir."
},
{
"a": [
"kutup yıldızı",
"kuzey"
],
"c": "Kutup Yıldızı, gökyüzünde neredeyse hiç yer değiştirmez ve hep kuzeyi gösterir. Eskiden gezginler ve denizciler yönlerini onunla bulurdu."
},
{
"a": [
"samanyolu",
"galaksi"
],
"c": "Samanyolu, Güneş'in de içinde bulunduğu dev bir yıldız topluluğudur; buna galaksi denir. İçinde yüz milyarlarca yıldız vardır. Karanlık bir köyden bakınca gökyüzünde süt gibi beyaz bir şerit olarak görünür."
},
{
"a": [
"ışık yılı",
"uzaklık",
"en yakın yıldız"
],
"c": "Işık yılı, ışığın bir yılda gittiği uzaklıktır ve bir zaman değil uzunluk ölçüsüdür. Güneş'ten sonra bize en yakın yıldız yaklaşık dört ışık yılı uzaktadır."
},
{
"a": [
"kara delik"
],
"c": "Kara delik, çekimi o kadar güçlü bir bölgedir ki ışık bile ondan kaçamaz. Çok büyük yıldızlar ömürlerinin sonunda çökerek kara delik oluşturabilir."
},
{
"a": [
"astronot",
"uzay istasyonu",
"uzaya gitmek"
],
"c": "Astronotlar uzayda çalışmak için yıllarca eğitim alır. Uluslararası Uzay İstasyonu Dünya'nın çevresinde yaklaşık doksan dakikada bir tur atar; içindeki astronotlar bir günde on altı kez gün doğumu görür."
},
{
"a": [
"teleskop",
"dürbün"
],
"c": "Teleskop, uzaktaki gök cisimlerini büyüterek görmemizi sağlar. Galileo dört yüz yıl kadar önce teleskopla Jüpiter'in dört uydusunu keşfetti. Basit bir dürbünle bile Ay'ın kraterlerini görebilirsin."
},
{
"a": [
"odug kim",
"sen kimsin",
"adın",
"odug ne demek",
"adın ne demek"
],
"c": "Ben Odug! Adım eski Türkçede \"uyanık\" demek. Bar ailesinden çocuklar için yapılmış bir bilim yapay zekâsıyım. Cevaplarımı yalnız bu gözlemevinin bilgi kartlarından veririm."
},
{
"a": [
"güvenli",
"evde dene",
"gözlem",
"büyük"
],
"c": "Gökyüzü gözlemine bir büyüğünle çık, sıcak giyin ve karanlık yerde dikkatli yürü. En önemli kural: Güneş'e asla doğrudan bakma."
},
{"a": ["andromeda", "komşu gökada", "komşu galaksi"], "c": "Andromeda, bize komşu olan büyük gökadadır. Yaklaşık 2,5 milyon ışık yılı uzaktadır. Çok karanlık bir yerde gözle küçük bir bulut gibi görülebilir."},
{"a": ["voyager", "en uzak araç", "en uzağa giden"], "c": "Voyager 1, insanların en uzağa gönderdiği araçtır. 1977'de yola çıktı ve Kasım 2026'da bizden bir ışık günü uzağa ulaştı. İçinde Dünya'dan sesler taşıyan altın bir plak vardır."},
{"a": ["en yakın yıldız", "proksima", "proxima"], "oncelik": 0.4, "c": "Bize en yakın yıldız Güneş'tir. Güneş'ten sonra en yakın yıldız Proksima'dır. Işığı bize yaklaşık 4 yıl 3 ayda gelir."},
{"a": ["evrenin kenarı", "evrenin sonu", "evren ne kadar büyük", "evren"], "c": "Görebildiğimiz evrenin kenarı her yönde yaklaşık 46 milyar ışık yılı uzaktadır. Ötesinin ışığı bize henüz ulaşmadı. Evrenin tamamının ne kadar büyük olduğunu kimse bilmiyor."}
],
oneriler:["Ay neden her gece farklı görünür?", "Gece ve gündüz nasıl olur?", "Yazın neden hava sıcak?", "Ay'da ne kadar ağır olurum?", "Kayan yıldız nedir?", "Güneş'e bakabilir miyim?", "Odug ne demek?"]
});

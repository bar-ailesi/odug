/* Odug yetenek paketi: Kimya Mutfağı
   Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. Bar ailesinden. */
Odug.paket({
kimlik:'kimya',
ad:'Kimya Mutfağı',
renk:'#b05cff',
kisa:'Asit-baz, gaz, kristal, karışım, çözünme ve paslanma.',
giris:'Mutfaktaki güvenli malzemelerle altı kimya deneyi. Önce tahmin et, sonra dene. Kimyacılar maddelerin nasıl değiştiğini böyle keşfeder. Unutma: temizlik ürünleri asla deney malzemesi değildir.',
yap(T){const {X,R,yuvarlak,yazi,arka,cerceve}=T;
const ara=(a,b,x)=>a+(b-a)*x;
function karistir(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),B=h(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`}
function bardak(x,y,w,h,sivi,dolu=.75){yuvarlak(x,y,w,h,18,'rgba(200,230,255,.45)','#7fa9d6');X.fillStyle=sivi;X.fillRect(x+4,y+h*(1-dolu),w-8,h*dolu-4)}
return {
lahana:{ad:'Lahana suyu ile asit-baz',
 soru:'Mor lahana suyuna limon suyu damlatırsak rengi ne olur?',
 tahmin:['Pembe-kırmızı olur','Yeşil olur','Değişmez'],dogru:0,
 kon:[{id:'s',ad:'Damlatılan',sec:['Limon suyu','Sirke','Saf su','Karbonatlı su','Sabunlu su'],v:0}],
 olcu:'Lahana suyunun rengi',
 calis(p,bit){const hedef=['#e8457a','#d9529a','#7b4fb8','#3f8fa8','#3fae6a'][p.s];const ad=['Limon suyu','Sirke','Saf su','Karbonatlı su','Sabunlu su'][p.s];const sonuc=['Pembe-kırmızı','Pembe','Mor kaldı','Mavi-yeşil','Yeşil'][p.s];
  cerceve(q=>{arka();const k=Math.max(0,Math.min(1,(q-.35)*2));bardak(250,150,140,200,karistir('#7b4fb8',hedef,k));
   X.fillStyle='#ffe08a';X.fillRect(300,40,40,70);X.beginPath();X.moveTo(300,110);X.lineTo(340,110);X.lineTo(320,130);X.fill();
   if(q<.35){const dy=130+(q/.35)*80;X.fillStyle=hedef;X.beginPath();X.arc(320,dy,7,0,6.29);X.fill()}
   yazi(ad,320,30,22);if(q>.6)yazi(sonuc,520,200,26,hedef);
  },4000,()=>bit(sonuc,ad,['Lahana suyu pembe-kırmızı oldu.','Lahana suyu pembe oldu.','Lahana suyu mor kaldı.','Lahana suyu mavi-yeşil oldu.','Lahana suyu yeşil oldu.'][p.s]))},
 neden:'Mor lahananın içinde renk değiştiren bir boya vardır. Bu boya asitlerde pembe-kırmızı, nötr sularda mor, bazlarda ise mavi-yeşil olur. Limon ve sirke asittir, bu yüzden lahana suyu pembeleşir. Karbonat ve sabun bazdır, lahana suyunu yeşile çevirir. Rengi değişerek asit mi baz mı olduğunu gösteren maddelere belirteç denir.',
 evde:{mal:['Yarım mor lahana','Sıcak su (bir büyük döksün)','Süzgeç, şeffaf bardaklar','Limon suyu, sirke, karbonat, sabunlu su'],adim:['Bir büyüğün lahanayı doğrayıp sıcak suda bekletmesini ve süzmesini iste.','Mor suyu birkaç bardağa paylaştır.','Her bardağa farklı bir sıvı ekle.','Renkleri karşılaştır ve not al.'],uyari:'Yalnız bu listedeki mutfak malzemelerini kullan. Çamaşır suyu, kireç çözücü gibi temizlik ürünlerini asla kullanma ve karıştırma. Sıcak suyu bir büyük döksün.'}},
balon:{ad:'Karbonat ve sirke balonu',
 soru:'Sirke yerine su koyarsak karbonat balonu şişirir mi?',
 tahmin:['Şişirir','Şişirmez'],dogru:1,
 kon:[{id:'s',ad:'Şişedeki sıvı',sec:['Sirke','Su'],v:0},{id:'k',ad:'Karbonat',sec:['1 çay kaşığı','1 yemek kaşığı','2 yemek kaşığı'],v:1}],
 olcu:'Balonun çevresi',
 calis(p,bit){const gaz=p.s===0?[.35,.75,1][p.k]:0;const cevre=Math.round(14+gaz*26);
  cerceve(q=>{arka();yuvarlak(270,180,100,170,26,'rgba(200,230,255,.5)','#7fa9d6');X.fillStyle=p.s?'#cfeaff':'#f3e3b8';X.fillRect(274,260,92,86);
   const r=14+gaz*Math.min(1,q*1.3)*62;X.fillStyle='#7fa9d6';X.fillRect(300,150,40,34);
   X.fillStyle='#b05cff';X.beginPath();X.ellipse(320,150-r*.8,r*.85,r,0,0,6.29);X.fill();X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.ellipse(305,138-r*.9,r*.2,r*.3,-.4,0,6.29);X.fill();
   if(gaz>0&&q<.8)for(let i=0;i<30*gaz;i++){const y=346-((q*600+i*41)%86);X.fillStyle='rgba(255,255,255,.85)';X.beginPath();X.arc(282+(i*23%76),y,3,0,6.29);X.fill()}
   yazi(p.s?'Su + karbonat':'Sirke + karbonat',520,80,22);
  },5000,()=>bit(gaz?`${cevre} cm`:'Şişmedi',`${p.s?'Su':'Sirke'}, ${['1 çay','1 yemek','2 yemek'][p.k]} kaşığı karbonat`,gaz?'Köpürdü ve balon şişti! Karbondioksit gazı oluştu.':'Hiç köpürmedi, balon şişmedi.'))},
 neden:'Sirke bir asittir, karbonat ise bir bazdır. İkisi buluşunca kimyasal bir tepkime olur ve karbondioksit gazı açığa çıkar. Köpükler bu gazdır; şişede yer bulamayınca balonu şişirir. Su asit olmadığı için karbonatla bu tepkimeyi yapmaz. Daha çok karbonat koyunca daha çok gaz çıkar, ta ki sirke bitene kadar.',
 evde:{mal:['Boş küçük pet şişe','Balon','Sirke (yarım bardak)','Karbonat','Huni ya da kâğıttan huni'],adim:['Şişeye sirke koy.','Huniyle balonun içine karbonat doldur.','Balonu şişenin ağzına geçir, karbonatı içine dök.','Balonun şişmesini izle.'],uyari:'Şişeyi yüzüne doğru tutma ve kapağını kapatma. Sirke gözüne kaçarsa bol suyla yıka. Deneyi bir büyüğünle yap.'}},
kristal:{ad:'Kristal büyütme',
 soru:'Az tuzlu sudan büyük kristaller büyür mü?',
 tahmin:['Büyük kristaller çıkar','Kristal çıkmaz ya da çok az çıkar'],dogru:1,
 kon:[{id:'c',ad:'Kavanozdaki su',sec:['Az tuzlu su','Doymuş tuzlu su','Doymuş şekerli su'],v:1}],
 olcu:'Bir hafta sonra',
 calis(p,bit){const n=[2,26,16][p.c];const sekil=p.c===2?'cubuk':'kup';
  cerceve(q=>{arka();bardak(230,110,180,240,'#e9f3fb',.8-q*.25);X.strokeStyle='#8a6b4a';X.lineWidth=3;X.beginPath();X.moveTo(220,100);X.lineTo(420,100);X.moveTo(320,100);X.lineTo(320,300);X.stroke();
   const k=Math.floor(n*q);for(let i=0;i<k;i++){const s=(4+((i*7)%9))*(.4+q*.8);const y=140+(i*53%150),x=320+((i*37%2)?1:-1)*(3+i%4);
    X.fillStyle=p.c===2?'rgba(255,250,235,.95)':'rgba(255,255,255,.95)';X.strokeStyle='#9fb6cc';X.lineWidth=1.5;
    if(sekil==='kup'){X.fillRect(x-s/2,y-s/2,s,s);X.strokeRect(x-s/2,y-s/2,s,s)}else{X.save();X.translate(x,y);X.rotate(i);X.fillRect(-s,-s/3,s*2,s/1.5);X.strokeRect(-s,-s/3,s*2,s/1.5);X.restore()}}
   yazi(`${Math.round(q*7)}. gün`,520,80,24);
  },6000,()=>bit(['Kristal neredeyse yok','Bol küp şeklinde kristal','İpte uzun şeker kristalleri'][p.c],['Az tuzlu su','Doymuş tuzlu su','Doymuş şekerli su'][p.c],['Bir haftada neredeyse hiç kristal oluşmadı.','İpin üstünde küçük küpler büyüdü!','İpte parlak şeker kristalleri büyüdü!'][p.c]))},
 neden:'Suya tuz katıp karıştırdıkça tuz çözünür, ama bir noktadan sonra su daha fazlasını çözemez. Buna doymuş çözelti denir. Doymuş çözeltiden su yavaş yavaş buharlaşınca, fazla tuz tanecikleri birbirine dizilir ve kristaller oluşur. Tuz kristalleri küp şeklindedir. Az tuzlu suda çok su buharlaşmadan kristal oluşmaz.',
 evde:{mal:['Cam kavanoz','Sıcak su (bir büyük koysun)','Tuz ya da şeker','İp ve bir kalem'],adim:['Bir büyüğün kavanoza sıcak su koymasını iste.','Tuzu kaşık kaşık ekleyip karıştır; artık erimeyince dur.','İpi kaleme bağla, kalemi kavanozun üstüne koy ve ipi suya sarkıt.','Kavanozu sarsmadan bir hafta bekle, her gün bak.'],uyari:'Sıcak suyu bir büyük koysun. Deney şekerini ya da tuzunu yeme. Kavanozu küçük kardeşlerin ulaşamayacağı yere koy.'}},
karisim:{ad:'Yağ, su ve deterjan',
 soru:'Yağ ile suyu bir şişede çalkalarsak karışırlar mı?',
 tahmin:['Karışır, tek renk olur','Bir süre sonra yine ayrılır'],dogru:1,
 kon:[{id:'d',ad:'Şişede',sec:['Su ve yağ','Su, yağ ve bulaşık deterjanı'],v:0}],
 olcu:'Çalkalayıp bekleyince',
 calis(p,bit){
  cerceve(q=>{arka();const salla=q<.35;const dx=salla?Math.sin(q*90)*18:0;X.save();X.translate(dx,0);yuvarlak(270,110,100,240,26,'rgba(200,230,255,.5)','#7fa9d6');
   const ayr=q<.35?0:Math.min(1,(q-.35)/.5);
   if(p.d===0){const sar=ara(.5,1,ayr);X.fillStyle='#bfe3ff';X.fillRect(274,230,92,116);X.fillStyle=`rgba(240,200,60,${sar})`;X.fillRect(274,170,92,60);
    if(ayr<1)for(let i=0;i<40*(1-ayr);i++){X.fillStyle='rgba(240,200,60,.9)';X.beginPath();X.arc(280+(i*29%80),180+(i*47%160)*(1-ayr),4+i%3,0,6.29);X.fill()}}
   else{X.fillStyle='#f3e8c4';X.fillRect(274,170,92,176);for(let i=0;i<60;i++){X.fillStyle='rgba(240,200,60,.7)';X.beginPath();X.arc(280+(i*29%80),178+(i*47%164),2,0,6.29);X.fill()}}
   X.restore();yazi(q<.35?'Çalkalanıyor...':'Bekleniyor',520,80,22);
  },5000,()=>bit(p.d?'Bulanık, karışık kaldı':'İki kat oldu: yağ üstte',p.d?'Su, yağ ve deterjan':'Su ve yağ',p.d?'Deterjan yağı minicik damlalara böldü, karışım bulanık kaldı.':'Yağ ve su yeniden ayrıldı; yağ üstte yüzüyor.'))},
 neden:'Su ve yağ birbirini sevmez: tanecikleri birbirine tutunmaz. Çalkalayınca yağ küçük damlalara ayrılır ama damlalar hemen yeniden birleşir ve yağ, sudan hafif olduğu için üste çıkar. Deterjanın tanecikleri bir ucuyla suya, öbür ucuyla yağa tutunur. Böylece yağı minicik damlalar hâlinde suyun içinde tutar. Bulaşıkları deterjanla bu yüzden yıkarız.',
 evde:{mal:['Kapaklı küçük şeffaf şişe','Su','Bir kaşık sıvı yağ','Birkaç damla bulaşık deterjanı'],adim:['Şişeye su ve yağ koy, kapağını sıkıca kapat.','Çalkala ve bir dakika bekle.','Birkaç damla deterjan ekle, tekrar çalkala.','İki durumu karşılaştır.'],uyari:'Deterjanı ağzına alma, gözüne kaçarsa bol suyla yıka. Bitince karışımı lavaboya dök ve şişeyi yıka.'}},
cozunme:{ad:'Şeker ne zaman hızlı erir?',
 soru:'Şekeri sıcak suya atarsak soğuk suya göre ne olur?',
 tahmin:['Daha hızlı erir','Daha yavaş erir','Aynı sürede erir'],dogru:0,
 kon:[{id:'s',ad:'Su',sec:['Soğuk','Ilık','Sıcak'],v:2},{id:'k',ad:'Karıştırma',sec:['Karıştırma yok','Kaşıkla karıştır'],v:0}],
 olcu:'Şeker küpü ne kadar sürede eridi?',
 calis(p,bit){const dak=[6,3,1.5][p.s]/(p.k?3:1);const yaz=dak<1?`${Math.round(dak*60)} saniye`:`${String(dak).replace('.',',')} dakika`;
  cerceve(q=>{arka();bardak(240,150,160,200,['#d8ecff','#e6f1fa','#fde7d9'][p.s]);const kal=Math.max(0,1-q*1.15);const s=44*Math.sqrt(kal);
   if(s>1){X.fillStyle='#fff';X.strokeStyle='#cfd6e0';X.lineWidth=2;X.fillRect(320-s/2,340-s,s,s);X.strokeRect(320-s/2,340-s,s,s)}
   for(let i=0;i<30*(1-kal);i++){X.fillStyle='rgba(255,255,255,.6)';X.beginPath();X.arc(260+(i*37%120),220+(i*29%110),2,0,6.29);X.fill()}
   if(p.k){X.save();X.translate(320,250);X.rotate(Math.sin(q*30)*.4);X.fillStyle='#b9bec6';X.fillRect(-4,-120,8,130);X.restore()}
   if(p.s===2)for(let i=0;i<3;i++){X.strokeStyle='rgba(150,150,150,.4)';X.lineWidth=3;X.beginPath();X.moveTo(290+i*20,140);X.quadraticCurveTo(280+i*20+Math.sin(q*10+i)*10,110,295+i*20,80);X.stroke()}
   yazi(['Soğuk su','Ilık su','Sıcak su'][p.s]+(p.k?', karıştırılıyor':''),320,60,22);
  },4500,()=>bit(yaz,`${['Soğuk','Ilık','Sıcak'][p.s]} su, ${p.k?'karıştırarak':'karıştırmadan'}`,`Şeker küpü ${yaz} içinde eridi.`))},
 neden:'Şeker suda çözünürken taneciklerine ayrılır ve suyun içine dağılır. Sıcak suda su tanecikleri daha hızlı hareket eder, şekere daha sık çarpar ve onu daha çabuk çözer. Karıştırmak da şekerin çevresine hep yeni su getirdiği için çözünmeyi hızlandırır. Toz şeker küp şekerden de hızlı erir, çünkü suyla değen yüzeyi daha büyüktür.',
 evde:{mal:['Üç bardak','Soğuk, ılık ve sıcak su (bir büyük koysun)','Üç küp şeker','Kaşık ve saat'],adim:['Bardaklara farklı sıcaklıkta su koy.','Her birine aynı anda bir küp şeker at.','Hangisinin önce eridiğini saatle ölç.','Bir kez de karıştırarak dene.'],uyari:'Sıcak suyu bir büyük koysun, bardağı devirme. Deney şekerli suyunu içmeden önce bir büyüğe sor.'}},
pas:{ad:'Çivi nerede paslanır?',
 soru:'Demir çivi hangi ortamda en çok paslanır?',
 tahmin:['Kuru havada','Tuzlu suda','Yağla kaplı suda'],dogru:1,
 kon:[{id:'o',ad:'Çivinin ortamı',sec:['Kuru hava','Musluk suyu','Tuzlu su','Yağla kaplı kaynamış su'],v:2}],
 olcu:'Beş gün sonra pas',
 calis(p,bit){const pas=[0,.45,1,.08][p.o];
  cerceve(q=>{arka();const dolu=[0,.6,.6,.6][p.o];bardak(250,130,140,220,['rgba(0,0,0,0)','#d8ecff','#e9eef2','#d8ecff'][p.o],dolu);
   if(p.o===3){X.fillStyle='rgba(240,200,60,.85)';X.fillRect(254,130+220*(1-dolu)-12,132,14)}
   const k=pas*q;X.fillStyle=karistir('#8e96a0','#b5551f',k);X.fillRect(312,150,16,180);X.fillRect(300,146,40,10);X.beginPath();X.moveTo(312,330);X.lineTo(328,330);X.lineTo(320,348);X.fill();
   for(let i=0;i<18*k;i++){X.fillStyle='rgba(160,70,20,.8)';X.beginPath();X.arc(314+(i*7%12),160+(i*53%165),2+(i%3),0,6.29);X.fill()}
   yazi(`${Math.round(q*5)}. gün`,520,80,24);
  },5000,()=>bit(['Paslanmadı','Biraz paslandı','Çok paslandı','Neredeyse hiç'][p.o],['Kuru hava','Musluk suyu','Tuzlu su','Yağla kaplı su'][p.o],['Kuru havadaki çivi parlak kaldı.','Sudaki çivide kahverengi pas lekeleri oluştu.','Tuzlu sudaki çivi kahverengi pasla kaplandı!','Yağ havayı kestiği için çivi neredeyse hiç paslanmadı.'][p.o]))},
 neden:'Pas, demirin hem su hem de havadaki oksijenle birleşmesiyle oluşan kahverengi bir maddedir. Bu bir kimyasal tepkimedir: demir başka bir maddeye dönüşür. Kuru havada su olmadığı için paslanma çok yavaştır. Yağ, suya hava girmesini engellediği için orada da çivi neredeyse hiç paslanmaz. Tuz ise paslanmayı hızlandırır; deniz kenarındaki arabaların daha çabuk paslanması bu yüzdendir.',
 evde:{mal:['Dört demir çivi','Dört küçük kavanoz','Su, tuz, biraz sıvı yağ'],adim:['Bir kavanozu kuru bırak, birine su, birine tuzlu su koy.','Dördüncüsüne bir büyüğün kaynatıp soğuttuğu suyu koy, üstüne ince bir yağ tabakası dök.','Her kavanoza bir çivi bırak.','Beş gün boyunca her gün bak ve not al.'],uyari:'Çivinin sivri ucuyla dikkatli ol. Paslı çiviyle oynama, bitince ellerini yıka. Su kaynatma işini bir büyük yapsın.'}}
};
},
kartlar:[
{
"a": [
"kimya",
"kimyacı"
],
"c": "Kimya, maddelerin neyden yapıldığını ve nasıl değiştiğini inceleyen bilimdir. Ekmek pişirmek, demirin paslanması, sabunun kiri temizlemesi hep kimyadır."
},
{
"a": [
"madde",
"katı",
"sıvı",
"gaz hâli"
],
"c": "Madde, yer kaplayan ve kütlesi olan her şeydir. Maddeler katı, sıvı ya da gaz olabilir. Buz katı, su sıvı, su buharı gazdır; üçü de aynı maddedir."
},
{
"a": [
"atom",
"molekül",
"tanecik"
],
"c": "Her şey atom denen çok küçük taneciklerden oluşur. Atomlar birleşerek molekülleri yapar. Örneğin bir su molekülü iki hidrojen ve bir oksijen atomundan oluşur."
},
{
"a": [
"asit",
"ekşi",
"limon"
],
"c": "Limon ve sirke gibi ekşi tadı olan maddelerin çoğu asittir. Mor lahana suyunu pembe-kırmızıya çevirirler. Güçlü asitler tehlikelidir, onlara asla dokunmayız.",
"deney": "lahana"
},
{
"a": [
"baz",
"sabun",
"kaygan"
],
"c": "Bazlar asitlerin tersidir. Sabun ve karbonat bazdır; mor lahana suyunu maviye ya da yeşile çevirirler. Sabunlu suyun elimizde kaygan durması bazlardandır.",
"deney": "lahana"
},
{
"a": [
"belirteç",
"indikatör",
"renk değiştir",
"lahana"
],
"c": "Belirteç, asit ya da baz olduğunu rengini değiştirerek gösteren maddedir. Mor lahana suyu evde yapılabilen güzel bir belirteçtir.",
"deney": "lahana"
},
{
"a": [
"ph"
],
"c": "pH, bir maddenin ne kadar asit ya da baz olduğunu gösteren bir ölçektir. Ortadaki yedi nötrdür, saf su gibi. Yediden küçükler asit, büyükler bazdır.",
"deney": "lahana"
},
{
"a": [
"karbonat",
"sirke",
"köpür"
],
"c": "Karbonat ve sirke birleşince kimyasal bir tepkime olur ve karbondioksit gazı çıkar. Köpükler bu gazdır; bir balonu bile şişirebilir.",
"deney": "balon"
},
{
"a": [
"karbondioksit",
"gazoz",
"kabarcık"
],
"c": "Karbondioksit renksiz bir gazdır. Gazozun içindeki kabarcıklar karbondioksittir. Kapağı açınca gaz dışarı kaçmaya başlar.",
"deney": "balon"
},
{
"a": [
"tepkime",
"kimyasal değişim",
"kimyasal tepkime"
],
"c": "Kimyasal tepkimede maddeler birleşir ya da ayrışır ve yeni maddeler oluşur. Gaz çıkması, renk değişmesi, ısı çıkması tepkimenin işaretleridir. Paslanma ve kek pişmesi kimyasal değişimdir.",
"deney": "balon"
},
{
"a": [
"fiziksel değişim",
"buz erir",
"erime",
"fark"
],
"c": "Fiziksel değişimde maddenin kendisi değişmez, yalnız şekli ya da hâli değişir. Buzun erimesi, kâğıdın yırtılması fiziksel değişimdir. Kâğıdın yanması ise kimyasal değişimdir."
},
{
"a": [
"kristal",
"tuz kristali",
"küp"
],
"c": "Kristal, taneciklerin düzenli sıralar hâlinde dizildiği katıdır. Tuz kristalleri minicik küpler şeklindedir. Doymuş tuzlu su yavaşça buharlaşınca kristaller büyür.",
"deney": "kristal"
},
{
"a": [
"doymuş",
"çözelti"
],
"c": "Çözelti, bir maddenin başka bir maddede tamamen çözünmesiyle oluşan karışımdır; şekerli su gibi. Su daha fazla şekeri ya da tuzu çözemeyecek hâle gelince doymuş çözelti olur.",
"deney": "kristal"
},
{
"a": [
"kar tanesi",
"kar taneleri",
"kar"
],
"c": "Kar taneleri, havadaki su buharının donarak oluşturduğu buz kristalleridir. Hepsi altı kollu olur ama iki kar tanesi neredeyse hiç birbirinin aynısı değildir.",
"deney": "kristal"
},
{
"a": [
"çözünme",
"çözün",
"erir",
"şeker erir",
"kaybolur",
"şeker suda"
],
"c": "Şeker suya atılınca taneciklerine ayrılıp suyun içine dağılır; buna çözünme denir. Sıcak suda ve karıştırınca çözünme hızlanır.",
"deney": "cozunme"
},
{
"a": [
"karışım",
"karışım nedir"
],
"c": "Karışım, iki ya da daha fazla maddenin bir araya gelmesidir ama maddeler birbirine dönüşmez. Tuzlu su, salata ve kum ile çakıl karışımdır.",
"deney": "karisim"
},
{
"a": [
"yağ",
"su ve yağ",
"karışmaz",
"yağ yüzer"
],
"c": "Yağ ve su birbirine karışmaz. Yağ sudan hafif olduğu için üstte yüzer. Çalkalasan da bir süre sonra yine ayrılırlar.",
"deney": "karisim"
},
{
"a": [
"deterjan",
"bulaşık"
],
"c": "Deterjanın tanecikleri bir ucuyla suya, öbür ucuyla yağa tutunur. Yağı minicik damlalara bölüp suyun içinde tutar; bu yüzden bulaşıktaki yağı temizler.",
"deney": "karisim"
},
{
"a": [
"mayonez",
"emülsiyon"
],
"c": "Mayonez, yağın yumurta sarısı sayesinde minicik damlalar hâlinde suya karıştığı bir karışımdır. Böyle karışımlara emülsiyon denir.",
"deney": "karisim"
},
{
"a": [
"pas",
"paslan",
"çivi"
],
"c": "Pas, demirin su ve havadaki oksijenle birleşmesiyle oluşan kahverengi bir maddedir. Tuz paslanmayı hızlandırır. Demiri boyamak ya da yağlamak onu korur.",
"deney": "pas"
},
{
"a": [
"oksijen",
"yanma",
"ateş"
],
"c": "Bir şeyin yanması için oksijen gerekir. Mumun üstüne bir bardak kapatınca oksijen bittiği için mum söner. Ateşle asla tek başına oynama."
},
{
"a": [
"buharlaşma",
"buhar",
"kaynama"
],
"c": "Su ısınınca buharlaşıp gaz hâline geçer. Kaynayan suyun üstündeki buhar çok sıcaktır ve yakabilir; ocaktaki tencerelere yaklaşmamalıyız."
},
{
"a": [
"çamaşır suyu",
"kireç çözücü",
"temizlik ürün",
"birbirine karıştır"
],
"oncelik": 0.3,
"c": "Temizlik ürünlerini asla birbirine karıştırma. Bazıları karışınca zehirli gaz çıkarabilir. Bu ürünler deney malzemesi değildir; onları yalnız büyükler, etiketindeki talimatla kullanır."
},
{
"a": [
"zehir",
"yutarsam",
"içersem",
"kokla",
"şişe",
"tatma",
"tadabilir"
],
"oncelik": 0.3,
"c": "Bilmediğin hiçbir şişeyi koklama, tatma ya da içme. Biri yanlışlıkla bir kimyasal yutarsa hemen bir büyüğe söyle; büyükler zehir danışma hattını ya da yüz on iki acil numarasını arar."
},
{
"a": [
"kek",
"ekmek kabarır",
"pişirme"
],
"c": "Kek pişerken kabartma tozundaki maddeler tepkimeye girer ve karbondioksit gazı çıkar. Gaz kabarcıkları hamuru kabartır ve kekin içi süngerimsi olur.",
"deney": "balon"
},
{
"a": [
"odug kim",
"sen kimsin",
"adın",
"odug ne demek",
"adın ne demek"
],
"c": "Ben Odug! Adım eski Türkçede \"uyanık\" demek. Bar ailesinden çocuklar için yapılmış bir bilim yapay zekâsıyım. Cevaplarımı yalnız bu mutfağın bilgi kartlarından veririm."
},
{
"a": [
"güvenli",
"evde dene",
"büyük",
"dikkat",
"deney yaparken",
"deneyi yaparken"
],
"c": "Kimya deneylerini yalnız mutfaktaki güvenli malzemelerle ve bir büyüğünle yap. Sıcak suyu büyükler koysun. Temizlik ürünlerini asla kullanma. Her deneyin güvenlik notunu mutlaka oku."
}
],
oneriler:["Limon neden lahana suyunu pembe yapar?", "Karbonat ve sirke neden köpürür?", "Kristal nasıl büyür?", "Yağ ve su neden karışmaz?", "Pas nedir?", "Temizlik ürünlerini karıştırabilir miyim?", "Odug ne demek?"]
});

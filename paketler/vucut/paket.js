/* Odug yetenek paketi: Vücut Laboratuvarı
   Bar ailesinden. */
Odug.paket({
kimlik:'vucut',
ad:'Vücut Laboratuvarı',
renk:'#ff6b57',
kisa:'Kalp atışı, nefes, tepki hızı, kör nokta, tat-koku ve kaslar.',
giris:'Bu laboratuvarın deney aleti sensin! Altı deneyde kendi vücudunu tanıyacaksın. Önce tahmin et, sonra dene. Kendini zorlama; başın dönerse ya da yorulursan dur ve dinlen.',
yap(T){const {X,yuvarlak,yazi,arka,cerceve}=T;
const virgul=n=>String(n).replace('.',',');
function kalp(x,y,s,renk){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=renk;X.beginPath();X.moveTo(0,30);
 X.bezierCurveTo(-60,-10,-30,-55,0,-25);X.bezierCurveTo(30,-55,60,-10,0,30);X.fill();X.restore()}
function cocuk(x,y,kol){/* basit çocuk figürü; kol: 0 düz, 1 bükük */
 X.fillStyle='#ffd3b0';X.beginPath();X.arc(x,y-120,26,0,6.29);X.fill();
 X.fillStyle='#3d7bff';yuvarlak(x-28,y-92,56,80,14,'#3d7bff');
 X.strokeStyle='#ffd3b0';X.lineWidth=14;X.lineCap='round';
 X.beginPath();X.moveTo(x-28,y-80);X.lineTo(x-50,y-30);X.stroke();
 X.beginPath();X.moveTo(x+28,y-80);if(kol){X.lineTo(x+70,y-60);X.lineTo(x+62,y-112)}else{X.lineTo(x+70,y-60);X.lineTo(x+118,y-46)}X.stroke();
 X.strokeStyle='#2c2f4a';X.lineWidth=16;X.beginPath();X.moveTo(x-14,y-14);X.lineTo(x-18,y+40);X.moveTo(x+14,y-14);X.lineTo(x+18,y+40);X.stroke()}
return {
nabiz:{ad:'Kalbin ne kadar hızlı atar?',
 soru:'Bir dakika zıpladıktan sonra kalbin nasıl atar?',
 tahmin:['Yavaşlar','Hızlanır','Değişmez'],dogru:1,
 kon:[{id:'e',ad:'Ne yaptın?',sec:['Oturup dinlendim','Yürüdüm','1 dakika zıpladım'],v:0}],
 olcu:'Dakikadaki kalp atışı',
 calis(p,bit){const atis=[85,105,140][p.e];const per=60/atis;
  cerceve(q=>{arka();const t=q*6;const vur=Math.max(0,1-((t%per)/per)*4);
   kalp(320,190,1.6+vur*.35,'#e5484d');
   X.strokeStyle='#e5484d';X.lineWidth=3;X.beginPath();for(let i=0;i<=200;i++){const tt=t-2+i/100,f=(tt%per)/per;const yy=f<.08?-40*Math.sin(f/.08*Math.PI):0;const xx=120+i*2;i?X.lineTo(xx,320+yy):X.moveTo(xx,320+yy)}X.stroke();
   yazi(`Sayılan atış: ${Math.floor(t/per)}`,520,80,22);yazi(['Dinlenme','Yürüyüş','Zıplama'][p.e],120,80,22);
   if(q>.97)yazi(`${atis} atış / dakika`,320,385,26,'#1f2340');
  },6000,()=>bit(`${atis}`,['Dinlenme','Yürüyüş','Zıplama'][p.e],p.e===2?`Zıpladıktan sonra kalbin dakikada ${atis} kez attı. Çok hızlandı!`:p.e===1?`Yürürken kalbin dakikada ${atis} kez attı.`:`Dinlenirken kalbin dakikada ${atis} kez attı.`))},
 neden:'Koşup zıpladığında kasların çok çalışır ve daha çok oksijen ister. Oksijeni kaslara kan taşır. Kalp de kanı daha hızlı pompalamak için daha sık atar. Dinlenince kalbin yavaş yavaş eski hızına döner. Çocukların kalbi büyüklerinkinden biraz daha hızlı atar. Düzenli hareket eden birinin kalbi güçlenir ve dinlenirken daha sakin atar.',
 evde:{mal:['Saniyesi gösteren bir saat ya da telefon','Bir büyük'],adim:['İki parmağını bileğinin başparmak tarafına ya da boynunun yanına hafifçe koy.','On beş saniye boyunca atışları say, sayıyı dörtle çarp.','Bir dakika yerinde zıpla, sonra hemen yeniden say.','İki sayıyı karşılaştır.'],uyari:'Kendini zorlama. Başın döner, göğsün ağrır ya da nefesin daralırsa hemen dur ve bir büyüğe söyle. Kalp rahatsızlığı olan çocuklar bu deneyi doktora sormadan yapmamalı.'}},
nefes:{ad:'Bir nefeste balon',
 soru:'Derin bir nefes alıp üflersek balon, normal nefese göre ne olur?',
 tahmin:['Daha büyük olur','Aynı kalır','Daha küçük olur'],dogru:0,
 kon:[{id:'n',ad:'Nefes',sec:['Normal nefes','Derin nefes'],v:0}],
 olcu:'Balonun genişliği',
 calis(p,bit){const litre=[.3,1.5][p.n];const cap=Math.round(Math.cbrt(6*litre*1000/Math.PI)*10)/10;const r=cap*7;
  cerceve(q=>{arka();const s=Math.min(1,q*1.3);const rr=8+(r-8)*s;
   cocuk(170,350,0);X.fillStyle='#ff6b8b';X.beginPath();X.ellipse(250+rr,200,rr,rr*1.1,0,0,6.29);X.fill();
   X.fillStyle='#ffffff55';X.beginPath();X.ellipse(250+rr*.6,200-rr*.5,rr*.2,rr*.3,-.5,0,6.29);X.fill();
   X.strokeStyle='#d94a6a';X.lineWidth=3;X.beginPath();X.moveTo(198,232);X.lineTo(250,205);X.stroke();
   yazi(['Normal nefes','Derin nefes'][p.n],520,60,22);if(q>.8)yazi(`Genişlik: yaklaşık ${virgul(cap)} cm`,470,390,22);
  },4500,()=>bit(`${virgul(cap)} cm`,['Normal nefes','Derin nefes'][p.n],p.n?`Derin nefesle balon yaklaşık ${virgul(cap)} santimetre oldu. Yaklaşık ${virgul(litre)} litre hava üfledin.`:`Normal nefesle balon yaklaşık ${virgul(cap)} santimetre oldu. Yaklaşık ${virgul(litre)} litre hava üfledin.`))},
 neden:'Akciğerlerin iki büyük süngere benzer; nefes alınca havayla dolar. Normal nefeste akciğerlerine giren havanın sadece küçük bir kısmını kullanırız. Derin nefes alınca göğüs kafesin genişler, diyafram denen kas aşağı iner ve akciğerlerin çok daha fazla havayla dolar. Bu yüzden derin nefesle balon çok daha büyük olur. Bu deneydeki sayılar bir çocuk için yaklaşık değerlerdir; herkesinki biraz farklıdır.',
 evde:{mal:['Bir balon','Mezura ya da ip ve cetvel','Bir büyük'],adim:['Normal nefes al ve tek nefeste balona üfle.','Balonun ağzını parmaklarınla sıkıca tut; bir büyük genişliğini ölçsün.','Havayı boşalt. Bu kez derin nefes alıp tek nefeste üfle ve yeniden ölç.'],uyari:'Başın dönerse dur ve biraz dinlen. Balonu ağzına alıp çiğneme; patlamış balon parçaları boğazda tıkanabilir. Lateks alerjisi olanlar balon kullanmamalı.'}},
tepki:{ad:'Cetveli yakala',
 soru:'Cetvelin düştüğünü gözle mi, kulakla mı daha çabuk fark ederiz?',
 tahmin:['Gözle','Kulakla','İkisi aynı'],dogru:1,
 kon:[{id:'u',ad:'Neyle fark ediyorsun?',sec:['Gözle (cetvele bakarak)','Kulakla (gözler kapalı, "bırak" sesiyle)','Dokunarak (gözler kapalı, omzuna dokununca)'],v:0}],
 olcu:'Cetvelin düştüğü mesafe',
 calis(p,bit){const sn=[.22,.17,.15][p.u];const cm=Math.round(.5*9.81*sn*sn*100);
  cerceve(q=>{arka();const t=Math.min(sn,q*.5);const d=.5*9.81*t*t*100;const yakaladi=q*.5>=sn;const el=150,py=6;
   const alt=el+d*py;/* cetvelin sıfır ucu */
   X.save();X.beginPath();X.rect(0,0,640,350);X.clip();
   yuvarlak(300,alt-30*py,40,30*py,4,'#ffd166','#b8860b');
   for(let v=0;v<=30;v+=1){const y=alt-v*py;X.fillStyle='#6b4a00';X.fillRect(300,y-1,v%5?7:14,2);if(v%10===0&&v)yazi(String(v),330,y+5,12,'#6b4a00')}
   X.restore();
   const acik=yakaladi?0:14;X.fillStyle='#ffd3b0';
   yuvarlak(252,el-acik-22,46,22,11,'#ffd3b0','#e0a882');yuvarlak(342,el-acik-22,46,22,11,'#ffd3b0','#e0a882');
   yazi(['Gözle','Kulakla','Dokunarak'][p.u],120,80,22);if(q>.6)yazi(`Yakaladın! ${cm} cm`,520,80,24,'#1f9e70');
  },3000,()=>bit(`${cm} cm`,['Gözle','Kulakla','Dokunarak'][p.u],`${['Gözle','Kulakla','Dokunarak'][p.u]} fark edince cetvel ${cm} santimetre düştü. Bu yaklaşık ${virgul(sn)} saniyelik bir tepki demek.`))},
 neden:'Bir şeyi fark edip elini kapatman için önce sinyalin beynine ulaşması, sonra beyninin kaslara emir göndermesi gerekir. Buna tepki süresi denir. Ses ve dokunma sinyalleri beyinde görmeye göre biraz daha çabuk işlenir. Bu yüzden insanlar sese ve dokunmaya, gördüklerine göre biraz daha çabuk tepki verir. Koşu yarışlarında başlangıcın ışıkla değil düdük ya da tabanca sesiyle verilmesinin bir sebebi de budur. Cetvel ne kadar az düşerse tepki o kadar hızlıdır.',
 evde:{mal:['30 santimetrelik bir cetvel','Bir arkadaş ya da bir büyük'],adim:['Arkadaşın cetveli sıfır ucu aşağıda olacak şekilde tutsun.','Başparmağınla işaret parmağını cetvelin sıfır çizgisinin iki yanına, değmeden koy.','Arkadaşın haber vermeden bıraksın, sen yakala. Parmaklarının üstündeki sayıyı oku.','Bir de gözlerin kapalıyken o "bırak" deyince yakala. Her birini beş kez dene.'],uyari:'Cetveli yüzüne doğru tutma. Ağır ya da sivri bir şey kullanma.'}},
korNokta:{ad:'Gözündeki kör nokta',
 soru:'Bir gözünü kapatıp kâğıda yaklaşınca, kâğıttaki bir nokta kaybolabilir mi?',
 tahmin:['Evet, bir anda kaybolur','Hayır, hep görünür'],dogru:0,
 kon:[{id:'m',ad:'Kâğıda uzaklık',sec:['50 cm','30 cm','15 cm'],v:0}],
 olcu:'Nokta görünüyor mu?',
 calis(p,bit){const kayip=p.m===1;
  cerceve(q=>{arka();yuvarlak(110,90,420,220,16,'#ffffff','#c9ced6');
   X.strokeStyle='#1f2340';X.lineWidth=6;X.beginPath();X.moveTo(190,180);X.lineTo(230,220);X.moveTo(230,180);X.lineTo(190,220);X.stroke();
   const a=kayip?Math.max(0,1-q*2.5):1;X.globalAlpha=a;X.fillStyle='#1f2340';X.beginPath();X.arc(430,200,20,0,6.29);X.fill();X.globalAlpha=1;
   yazi('Sol gözünü kapat, sağ gözünle çarpıya bak',320,70,18,'#5b6080');yazi(['50 cm uzakta','30 cm uzakta','15 cm uzakta'][p.m],320,345,22);
   if(q>.7)yazi(kayip?'Nokta kayboldu!':'Nokta görünüyor',320,395,24,kayip?'#d93c41':'#1f9e70');
  },4000,()=>bit(kayip?'Kayboldu':'Görünüyor',['50 cm','30 cm','15 cm'][p.m],kayip?'Yaklaşık 30 santimetrede nokta kayboldu! Görüntüsü gözünün kör noktasına düştü.':'Bu uzaklıkta nokta görünüyor. Biraz daha yaklaşıp uzaklaşarak dene.'))},
 neden:'Gözünün arkasında ışığı algılayan milyonlarca hücre vardır. Ama görme sinirinin gözden çıktığı küçük bir yerde bu hücreler yoktur. Bu yere kör nokta denir. Bir noktanın görüntüsü tam oraya düşünce onu göremezsin. Günlük hayatta fark etmeyiz, çünkü iki gözümüz birbirinin kör noktasını kapatır ve beynimiz boşluğu çevresindeki renkle doldurur. Hangi uzaklıkta kaybolacağı, kâğıttaki çarpı ile nokta arasındaki mesafeye göre değişir.',
 evde:{mal:['Beyaz bir kâğıt','Siyah kalem','Cetvel'],adim:['Kâğıdın soluna bir çarpı, ondan yaklaşık 8 santimetre sağa dolu bir nokta çiz.','Sol gözünü kapat, sağ gözünle yalnız çarpıya bak.','Kâğıdı yüzüne doğru yavaşça yaklaştır, sonra uzaklaştır.','Noktanın kaybolduğu uzaklığı bir büyük ölçsün.'],uyari:'Gözüne bastırma, kâğıdı gözüne değdirme.'}},
tatKoku:{ad:'Burnunu tutunca tat',
 soru:'Burnunu tıkayınca elma ile armudu tadından ayırt edebilir misin?',
 tahmin:['Kolayca ayırırım','Zorlanırım'],dogru:1,
 kon:[{id:'b',ad:'Burnun',sec:['Açık','Kapalı (parmaklarınla tut)'],v:0}],
 olcu:'10 lokmada kaç doğru?',
 calis(p,bit){const dogru=p.b?5:9;
  cerceve(q=>{arka();const n=Math.min(10,Math.floor(q*11));
   for(let i=0;i<10;i++){const x=95+i*50,y=230;const ac=i<n;const ok=i<dogru;const elma=i%2===0;
    X.fillStyle=elma?'#e5484d':'#b7d65a';X.beginPath();X.arc(x,y,18,0,6.29);X.fill();X.fillStyle='#6b4a22';X.fillRect(x-2,y-26,4,10);
    if(ac)yazi(ok?'✓':'✗',x,y+50,26,ok?'#1f9e70':'#d93c41')}
   yazi(p.b?'Burun kapalı':'Burun açık',320,80,24);yazi('Gözler bağlı, sırayla elma ve armut',320,120,18,'#5b6080');
   if(q>.95)yazi(`10 lokmada ${dogru} doğru`,320,350,26);
  },5000,()=>bit(`${dogru}/10`,p.b?'Burun kapalı':'Burun açık',p.b?`Burnun kapalıyken 10 lokmanın ${dogru} tanesini bildin. Bu neredeyse tahmin etmek kadar!`:`Burnun açıkken 10 lokmanın ${dogru} tanesini doğru bildin.`))},
 neden:'Dilin yalnız beş temel tadı ayırt eder: tatlı, tuzlu, ekşi, acı ve umami denen et suyu tadı. Elma da armut da tatlıdır, dil onları pek ayıramaz. Yediğimiz şeyin kendine özgü lezzeti ise çoğunlukla burnumuzdan gelir. Çiğnerken yiyeceğin kokusu ağzımızın arkasından burnumuza çıkar. Burnu tıkayınca bu koku gelmez, elma ile armut birbirine benzer. Nezle olunca yemeklerin tatsız gelmesi de bu yüzdendir.',
 evde:{mal:['Bir elma ve bir armut','Göz bağı için temiz bir bez','Bir büyük'],adim:['Bir büyük elmayı ve armudu soyup aynı büyüklükte küçük parçalara kessin.','Gözlerini bağla ve burnunu parmaklarınla tut.','Büyüğün sana karışık sırayla on parça versin; her birinin ne olduğunu söyle.','Sonra burnun açıkken tekrar dene ve sonuçları karşılaştır.'],uyari:'Meyveyi bir büyük kessin. Gözlerin bağlıyken bıçağa dokunma. Alerjin olan bir yiyecekle bu deneyi yapma. Parçaları iyice çiğne.'}},
kas:{ad:'Kollarındaki kaslar',
 soru:'Kolunu bükünce hangi kasın sertleşir?',
 tahmin:['Kolun önündeki kas','Kolun arkasındaki kas','İkisi de aynı'],dogru:0,
 kon:[{id:'h',ad:'Hareket',sec:['Kolu bük (yukarı kaldır)','Kolu düzelt (aşağı it)'],v:0}],
 olcu:'Hangi kas kasıldı?',
 calis(p,bit){const buk=p.h===0;
  cerceve(q=>{arka();const a=buk?q:1-q;
   const om=[180,230],dir=[360,230],ang=-a*1.7;const el=[dir[0]+Math.cos(ang)*150,dir[1]+Math.sin(ang)*150];
   X.fillStyle='#3d7bff';yuvarlak(60,150,120,200,30,'#3d7bff');
   X.lineCap='round';X.strokeStyle='#ffd3b0';X.lineWidth=44;X.beginPath();X.moveTo(...om);X.lineTo(...dir);X.stroke();
   X.lineWidth=38;X.beginPath();X.moveTo(...dir);X.lineTo(...el);X.stroke();
   X.fillStyle='#ffd3b0';X.beginPath();X.arc(el[0],el[1],24,0,6.29);X.fill();
   const on=buk?q:0,arkaK=buk?0:q;
   X.fillStyle=`rgba(229,72,77,${.4+on*.55})`;X.beginPath();X.ellipse(270,214-on*10,62-on*8,10+on*12,0,0,6.29);X.fill();
   X.fillStyle=`rgba(61,123,255,${.4+arkaK*.55})`;X.beginPath();X.ellipse(270,248+arkaK*4,62-arkaK*8,9+arkaK*10,0,0,6.29);X.fill();
   yazi('Ön kas: pazı',470,110,20,'#e5484d');yazi('Arka kas: arka kol',470,140,20,'#3d7bff');
   if(q>.8)yazi(buk?'Pazı kasıldı, kısaldı ve sertleşti':'Arka kol kası kasıldı',320,395,22);
  },3500,()=>bit(buk?'Ön kas (pazı)':'Arka kas',buk?'Kolu bükmek':'Kolu düzeltmek',buk?'Kolunu bükünce önündeki pazı kası kasılıp sertleşti.':'Kolunu düzeltince arkasındaki kas kasılıp sertleşti.'))},
 neden:'Kaslar yalnız çekebilir, itemez. Bu yüzden çift çalışırlar. Kolunu bükünce kolunun önündeki pazı kası kasılır, kısalır ve sertleşir; arkadaki kas gevşer. Kolunu düzeltince bu kez arkadaki kas kasılır, öndeki gevşer. Vücudunda altı yüzden fazla kas vardır. Kalbin de bir kastır ve hiç durmadan çalışır.',
 evde:{mal:['Kendi kolun'],adim:['Sol elini sağ kolunun ön tarafına koy.','Sağ kolunu yavaşça bük. Elinin altında kasın sertleştiğini hisset.','Şimdi sol elini kolunun arka tarafına koy ve kolunu masaya doğru bastır.','Hangi hareketle hangi kasın sertleştiğini yaz.'],uyari:'Ağır bir şey kaldırma; bu deney kendi kolunla yapılır. Bir yerin ağrırsa dur.'}}
}},
kartlar:[
{a:['kalp','kalbim','kalp atışı','nabız','nabzım'],c:'Kalp, göğsünün ortasında yumruğun büyüklüğünde bir kastır. Kanı bütün vücuda pompalar. Bir çocuğun kalbi dinlenirken dakikada yaklaşık 70 ile 110 kez atar.',deney:'nabiz'},
{a:['kan','damar','damarlar'],c:'Kan, vücudunda damarların içinde dolaşır. Hücrelere oksijen ve besin taşır, atıkları alır götürür. Kalp kanı damarlara pompalar.',deney:'nabiz'},
{a:['spor','egzersiz','koşu','koşmak','zıplamak'],c:'Hareket edince kasların daha çok oksijen ister, kalbin ve nefesin hızlanır. Düzenli hareket kalbi ve kasları güçlendirir. Yorulunca dinlenmek de en az hareket kadar önemlidir.',deney:'nabiz'},
{a:['akciğer','akciğerler','nefes','soluk'],c:'İki akciğerin göğüs kafesinin içinde, kalbin iki yanındadır. Nefes alınca havadaki oksijen akciğerlerden kana geçer, nefes verince karbondioksit dışarı çıkar.',deney:'nefes'},
{a:['oksijen'],c:'Oksijen havada bulunan ve vücudumuzun yaşamak için ihtiyaç duyduğu bir gazdır. Akciğerlerimiz onu havadan alır, kanımız hücrelere taşır. Bitkiler de havaya oksijen verir.',deney:'nefes'},
{a:['diyafram','hıçkırık'],c:'Diyafram, akciğerlerinin altında kubbe gibi duran bir kastır. Nefes alınca aşağı iner, akciğerlerine yer açar. Hıçkırık, diyaframın birden ve kendiliğinden kasılmasıdır.',deney:'nefes'},
{a:['beyin','beynim','düşünmek'],c:'Beyin, vücudunun yönetim merkezidir. Gördüklerini, duyduklarını ve dokunduklarını anlar; kaslarına ne yapacaklarını söyler. Kafatası onu korur.',deney:'tepki'},
{a:['sinir','sinirler','refleks','tepki'],c:'Sinirler, beyninle vücudunun her yeri arasında mesaj taşıyan çok ince yollardır. Mesajlar sinirlerde çok hızlı gider. Sıcak bir şeye dokunduğunda elini düşünmeden çekmen bir reflekstir.',deney:'tepki'},
{a:['tepki süresi','hızlı','çabuk'],c:'Bir şeyi fark etmenle hareket etmen arasında geçen süreye tepki süresi denir. İnsanlar genellikle sese ve dokunmaya, gördüklerine göre biraz daha çabuk tepki verir.',deney:'tepki'},
{a:['göz','gözüm','görmek','görme'],c:'Gözün bir fotoğraf makinesine benzer. Işık gözbebeğinden girer, gözün arkasındaki ağ tabakaya düşer. Oradaki hücreler görüntüyü sinirlerle beynine gönderir; görmeyi asıl beyin yapar.',deney:'korNokta'},
{a:['kör nokta','kayboldu','nokta'],c:'Her gözde görme sinirinin çıktığı küçük bir yer vardır; orada ışığı algılayan hücre yoktur. Buna kör nokta denir. İki gözün birbirinin kör noktasını kapattığı için günlük hayatta fark etmeyiz.',deney:'korNokta'},
{a:['gözbebeği','ışık','karanlık'],c:'Gözbebeğin ışığa göre büyüyüp küçülür. Karanlıkta büyür ki daha çok ışık girsin; güçlü ışıkta küçülür. Ayna karşısında bir lambayı yakıp söndürerek bunu görebilirsin.',deney:'korNokta'},
{a:['tat','dil','tatlı','tuzlu','ekşi','acı','umami'],c:'Dilin beş temel tadı ayırt eder: tatlı, tuzlu, ekşi, acı ve umami. Dilin her yeri bu tatların hepsini alabilir. Dilin bir bölgesinin yalnız tatlıyı, bir bölgesinin yalnız ekşiyi aldığı yanlış bir inanıştır.',deney:'tatKoku'},
{a:['koku','burun','koklamak'],c:'Burnunun içinde kokuları algılayan özel hücreler vardır. Bir yiyeceğin lezzetinin büyük kısmını aslında koklayarak anlarız. Nezle olunca yemeklerin tatsız gelmesi bu yüzdendir.',deney:'tatKoku'},
{a:['duyu','duyular','beş duyu'],c:'Görme, işitme, koklama, tatma ve dokunma beş temel duyumuzdur. Bunların dışında dengemizi ve vücudumuzun nerede olduğunu anlamamızı sağlayan duyularımız da vardır.',deney:'tatKoku'},
{a:['kas','kaslar','pazı','güç'],c:'Kaslar kasılıp kısalarak vücudunu hareket ettirir. Yalnız çekebilirler, itemezler; bu yüzden çiftler hâlinde çalışırlar. Vücudunda altı yüzden fazla kas vardır.',deney:'kas'},
{a:['kemik','kemikler','iskelet'],c:'İskeletin vücudunu ayakta tutar ve beynin, kalbin gibi organlarını korur. Yetişkinlerde 206 kemik vardır. Bebekler daha çok kemikle doğar; bazıları büyürken birleşir.',deney:'kas'},
{a:['eklem','dirsek','diz'],c:'İki kemiğin birleştiği yere eklem denir. Dirseğin ve dizin menteşe gibi açılıp kapanır. Omzun ise her yöne dönebilir.',deney:'kas'},
{a:['büyümek','boy','uzamak','uyku'],c:'Çocuklar büyürken kemikleri uzar. Büyümeye yardım eden maddelerin çoğu uykuda salgılanır. Bu yüzden iyi uyumak, iyi beslenmek ve hareket etmek büyümek için önemlidir.'},
{a:['su','su içmek','susamak'],c:'Vücudunun yarısından fazlası sudur. Terleyince ve nefes verince su kaybedersin. Susadığında su içmek vücudunun düzgün çalışmasına yardım eder.'},
{a:['mide','sindirim','yemek'],c:'Yediğin yemek ağzında çiğnenir, yemek borusundan mideye iner. Mide ve bağırsaklar onu küçük parçalara ayırır; besinler kana geçer. Buna sindirim denir.'},
{a:['deri','ten','dokunmak'],c:'Deri, vücudunun en büyük organıdır. Seni mikroplardan korur, sıcağı soğuğu ve dokunmayı hisseder. Terleyerek vücudunu serinletir.'},
{a:['güvenli','evde dene','dikkat','deney yaparken'],c:'Vücut deneylerini kendini zorlamadan yap. Başın dönerse, bir yerin ağrırsa ya da nefesin daralırsa hemen dur ve bir büyüğe söyle. Yiyecekli deneyleri bir büyükle yap.'}
],
oneriler:['Kalbim neden hızlı atıyor?','Akciğerler ne işe yarar?','Kör nokta nedir?','Burnumu tutunca neden tat alamıyorum?','Kaslar nasıl çalışır?','Kaç kemiğimiz var?']
});

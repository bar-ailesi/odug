/* Odug yetenek paketi: Biyoloji Laboratuvarı
   Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. Bar ailesinden. */
Odug.paket({
kimlik:'biyoloji',
ad:'Biyoloji Laboratuvarı',
renk:'#22b07d',
kisa:'Maya, fotosentez, osmoz, nişasta, çimlenme ve difüzyon.',
giris:'Okullarda en çok yapılan altı deney. Her birinde önce tahmin et, sonra koşulları değiştirip deneyi kendin yap. Bilim insanları da böyle çalışır: soru sor, tahmin et, dene, sonucu yaz.',
yap(T){const {X,R,yuvarlak,yazi,arka,cerceve}=T;
return {
maya:{ad:'Maya balonu',
 soru:'Maya en çok hangi suda gaz çıkarır, yani balonu en çok hangi suda şişirir?',
 tahmin:['Buz gibi su (5°C)','Oda suyu (20°C)','Ilık su (37°C)','Çok sıcak su (70°C)'],dogru:2,
 kon:[{id:'s',ad:'Su sıcaklığı',sec:['Buz gibi (5°C)','Oda (20°C)','Ilık (37°C)','Çok sıcak (70°C)'],v:2},{id:'k',ad:'Şeker',sec:['Var','Yok'],v:0}],
 olcu:'Balon çevresi (1 saat sonra)',
 calis(p,bit){const hiz=[.08,.45,1,0][p.s]*(p.k===0?1:.12);const cevre=Math.round(14+hiz*30);
  cerceve(q=>{arka();const r=18+hiz*q*60;
   X.fillStyle='rgba(180,220,255,.6)';yuvarlak(250,170,140,180,30,'rgba(190,225,255,.55)','#7fa9d6');
   X.fillStyle=['#bfe3ff','#d9f0ff','#ffe7b8','#ffc2a8'][p.s];X.fillRect(254,250,132,96);
   for(let i=0;i<hiz*18;i++){const y=346-((q*500+i*37)%96);X.fillStyle='rgba(255,255,255,.8)';X.beginPath();X.arc(262+(i*29%118),y,3,0,6.29);X.fill()}
   X.fillStyle='#7fa9d6';X.fillRect(300,130,40,44);
   X.fillStyle=['#ff6b8b','#ff6b8b','#ff6b8b','#ff6b8b'][0];X.beginPath();X.ellipse(320,130-r*.8,r*.85,r,0,0,6.29);X.fill();
   X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.ellipse(305,118-r*.9,r*.2,r*.3,-.4,0,6.29);X.fill();
   yazi(`${Math.round(q*60)} dakika`,520,60,24);yazi(p.s===3?'Mayalar öldü':'',520,92,18,'#e5484d');
  },6000,()=>bit(hiz<.02?`${cevre} cm (hiç şişmedi)`:`${cevre} cm`,`${['Buz gibi su','Oda sıcaklığında su','Ilık su','Çok sıcak su'][p.s]}, şeker ${p.k===0?'var':'yok'}`,
   p.s===2&&p.k===0?'Balon kocaman şişti! Mayalar şekeri yiyip karbondioksit gazı çıkardı.':p.s===3?'Balon hiç şişmedi. Çok sıcak su mayaları öldürdü.':p.k===1?'Şeker olmadan mayalar aç kaldı, çok az gaz çıktı.':'Balon biraz şişti. Mayalar soğukta yavaş çalışır.'))},
 neden:'Maya, gözle göremeyeceğimiz kadar küçük canlı mantarlardan oluşur. Şekeri yiyip enerji elde ederken karbondioksit gazı çıkarırlar; balonu bu gaz şişirir. Ilık suda (vücut sıcaklığına yakın) en hızlı çalışırlar. Soğukta yavaşlarlar, çok sıcakta ise ölürler. Ekmek hamurunun kabarması da aynı olaydır.',
 evde:{mal:['Boş pet şişe','Balon','1 paket kuru maya','2 yemek kaşığı şeker','Ilık su (elini yakmayacak kadar)'],adim:['Şişeye bir bardak ılık su koy.','Mayayı ve şekeri ekleyip çalkala.','Balonu şişenin ağzına geçir.','30-60 dakika bekle, balonu ölç.'],uyari:'Su sıcaklığını bir büyüğün kontrol etsin; kaynar su kullanma.'}},
elodea:{ad:'Su bitkisi ve ışık',
 soru:'Lambayı su bitkisine yaklaştırınca bitkinin çıkardığı kabarcık sayısı ne olur?',
 tahmin:['Artar','Azalır','Değişmez'],dogru:0,
 kon:[{id:'u',ad:'Lamba uzaklığı',sec:['10 cm','20 cm','40 cm','Lamba kapalı'],v:1}],
 olcu:'Kabarcık / dakika',
 calis(p,bit){const n=[34,13,4,0][p.u];const lx=[150,105,40,40][p.u];
  cerceve(q=>{arka();
   if(p.u<3){const g=X.createRadialGradient(lx+30,200,10,lx+30,200,240);g.addColorStop(0,'rgba(255,240,150,.7)');g.addColorStop(1,'rgba(255,240,150,0)');X.fillStyle=g;X.fillRect(0,0,640,420)}
   X.fillStyle='#555';X.fillRect(lx,140,30,90);X.fillStyle=p.u<3?'#ffe066':'#999';X.beginPath();X.arc(lx+30,185,24,-1.6,1.6);X.fill();
   yuvarlak(330,60,120,290,24,'rgba(190,225,255,.5)','#7fa9d6');X.fillStyle='#bfe3ff';X.fillRect(334,110,112,236);
   X.strokeStyle='#2e9e4f';X.lineWidth=5;X.beginPath();X.moveTo(390,340);X.quadraticCurveTo(375,260,392,180);X.stroke();
   for(let i=0;i<9;i++){X.fillStyle='#3fbf63';X.beginPath();X.ellipse(388+(i%2?14:-14),330-i*17,13,5,(i%2?.6:-.6),0,6.29);X.fill()}
   const k=Math.floor(q*n);for(let i=0;i<k;i++){const y=180-((q*n-i)/n*8%1)*70-((performance.now()/9+i*23)%60);if(y>112){X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(392+Math.sin(i)*4,y,3.5,0,6.29);X.fill()}}
   yazi(`Sayılan kabarcık: ${k}`,540,60,22);yazi(`${Math.round(q*60)} saniye`,540,92,18,'#5b6080');
  },7000,()=>bit(`${n}`,`Lamba ${['10 cm','20 cm','40 cm','kapalı'][p.u]}`,n===0?'Karanlıkta hiç kabarcık çıkmadı.':`1 dakikada ${n} kabarcık saydık.`))},
 neden:'Bitkiler ışığı kullanarak besin yapar; buna fotosentez denir. Fotosentez sırasında oksijen gazı açığa çıkar ve su bitkisinde bu oksijen kabarcık olarak görünür. Işık ne kadar güçlüyse (lamba ne kadar yakınsa) fotosentez o kadar hızlı olur, kabarcık da o kadar çok çıkar. Karanlıkta fotosentez durur.',
 evde:{mal:['Akvaryum bitkisi (Elodea)','Su dolu cam bardak veya şişe','Masa lambası','Kronometre'],adim:['Bitkiyi suya koy, ucunu biraz kes.','Lambayı 10 cm uzağa koy, 1 dakika kabarcık say.','Lambayı uzaklaştırıp tekrar say.','Sonuçları tabloya yaz.'],uyari:'Lambayı suya değdirme, prize ıslak elle dokunma.'}},
osmoz:{ad:'Patates ve tuzlu su',
 soru:'Çok tuzlu suda bekleyen patates çubuğuna ne olur?',
 tahmin:['Büyür ve sertleşir','Küçülür ve yumuşar','Hiç değişmez'],dogru:1,
 kon:[{id:'c',ad:'Kaptaki su',sec:['Saf su','Az tuzlu su','Çok tuzlu su'],v:2}],
 olcu:'Kütle değişimi (1 gün sonra)',
 calis(p,bit){const d=[8,-3,-16][p.c];
  cerceve(q=>{arka();yuvarlak(170,180,300,170,26,'rgba(190,225,255,.55)','#7fa9d6');X.fillStyle=['#cfeaff','#dfeef6','#eef2f2'][p.c];X.fillRect(174,220,292,126);
   if(p.c>0)for(let i=0;i<p.c*30;i++){X.fillStyle='rgba(255,255,255,.9)';X.fillRect(180+(i*53%280),226+(i*31%110),3,3)}
   const L=210*(1+d/100*q),ega=p.c===2?q*.25:0;X.save();X.translate(320,280);X.rotate(ega);X.fillStyle='#f2d38b';yuvarlak(-L/2,-16,L,32,8,'#f2d38b','#d9b45f');X.restore();
   yazi(`${Math.round(q*24)} saat`,320,60,24);yazi(`Kütle: ${d>0?'+':''}${Math.round(d*q)}%`,320,95,22,d>0?'#22b07d':'#e5484d');
  },6000,()=>bit(`${d>0?'+':''}${d}%`,['Saf su','Az tuzlu su','Çok tuzlu su'][p.c],d>0?'Patates su aldı, biraz uzadı ve sertleşti.':p.c===2?'Patates su kaybetti, küçüldü ve büküldü.':'Patates biraz su kaybetti.'))},
 neden:'Patates hücrelerinin zarından su geçebilir. Su, az tuzlu (daha sulu) taraftan çok tuzlu tarafa doğru akar; buna osmoz denir. Saf suda dışarıdaki su hücrelere girer, patates şişip sertleşir. Çok tuzlu suda ise hücrelerdeki su dışarı çıkar, patates küçülüp yumuşar. Turşu yapılırken sebzelerin buruşması da bu yüzdendir.',
 evde:{mal:['Bir patates','3 bardak','Tuz','Cetvel ve mutfak terazisi'],adim:['Bir büyüğün patatesten eşit boyda 3 çubuk kesmesini iste.','Çubukları ölç ve tart.','Bardaklara saf su, az tuzlu ve çok tuzlu su koy; her birine bir çubuk bırak.','Ertesi gün tekrar ölç ve tart.'],uyari:'Patatesi bıçakla bir büyük kessin.'}},
nisasta:{ad:'Nişasta testi',
 soru:'İki gün karanlıkta bekleyen bir bitkinin yaprağında nişasta var mıdır?',
 tahmin:['Var, çok var','Yok ya da çok az'],dogru:1,
 kon:[{id:'b',ad:'Damlatılacak yer',sec:['Patates','Ekmek','Pirinç','Elma','Toz şeker','Işıkta kalmış yaprak','Karanlıkta kalmış yaprak'],v:0}],
 olcu:'İyot rengi',
 calis(p,bit){const n=[1,1,1,.25,0,1,.05][p.b];const ad=['Patates','Ekmek','Pirinç','Elma','Toz şeker','Işıkta kalmış yaprak','Karanlıkta kalmış yaprak'][p.b];
  const renk=['#f2e3b3','#e9c27d','#f7f3ea','#f3e7b4','#ffffff','#3fbf63','#7ac97a'][p.b];
  cerceve(q=>{arka();X.fillStyle='#fff';X.beginPath();X.ellipse(320,300,200,40,0,0,6.29);X.fill();X.strokeStyle='#ccd';X.lineWidth=3;X.stroke();
   if(p.b>=5){X.fillStyle=renk;X.beginPath();X.ellipse(320,282,120,48,0,0,6.29);X.fill()}else{X.fillStyle=renk;yuvarlak(220,240,200,60,20,renk,'#d6c79e')}
   const dq=Math.min(1,q*3);X.fillStyle='#8a5a2b';X.fillRect(306,60,28,70);X.beginPath();X.arc(320,140+dq*90,8,0,6.29);X.fillStyle='#b06a1c';if(q<.33)X.fill();
   if(q>.33){const k=Math.min(1,(q-.33)*2);const c=n>.5?`rgba(30,20,80,${.85*k})`:n>.1?`rgba(60,40,90,${.45*k})`:`rgba(190,110,30,${.8*k})`;X.fillStyle=c;X.beginPath();X.ellipse(320,272,40+k*40,18+k*14,0,0,6.29);X.fill()}
   yazi(ad,320,50,24);
  },4000,()=>bit(n>.5?'Mavi-siyah':n>.1?'Hafif mor':'Kahverengi kaldı',ad,n>.5?'Renk mavi-siyaha döndü: burada nişasta var!':n>.1?'Biraz morardı: az nişasta var.':'Renk değişmedi: nişasta yok.'))},
 neden:'İyot çözeltisi kahverengidir ama nişastaya değince mavi-siyaha döner. Patates, ekmek ve pirinç nişastadan zengindir. Şekerde nişasta yoktur. Bitkiler ışıkta fotosentezle besin yapar ve fazlasını nişasta olarak saklar; karanlıkta bekleyen bitki bu nişastayı harcar, yaprağında nişasta kalmaz. Olgun elmanın nişastası çoğunlukla şekere dönüşmüştür.',
 evde:{mal:['Tentürdiyot (eczaneden, az miktar)','Damlalık','Patates, ekmek, pirinç, şeker','Beyaz tabak'],adim:['Yiyecekleri tabağa koy.','Her birine bir damla iyot damlat.','Renklerin değişimini izle ve not al.'],uyari:'İyot zehirlidir: ağza alma, yutma, gözüne değdirme; iyot damlattığın yiyecekleri yeme. Yaprak testi kaynayan alkol gerektirir; onu yalnız okulda öğretmenle yap.'}},
fasulye:{ad:'Fasulye çimlenmesi',
 soru:'Fasulyenin çimlenmesi için ışık gerekli midir?',
 tahmin:['Evet, ışıksız çimlenmez','Hayır, ışıksız da çimlenir'],dogru:1,
 kon:[{id:'g',ad:'Kaç gün',sec:['3 gün','6 gün','10 gün'],v:2}],
 olcu:'10 günde ne oldu?',
 calis(p,bit){const gun=[3,6,10][p.g];
  const K=[{ad:'Su + ışık + ılık',b:1,renk:'#3fbf63'},{ad:'Su yok',b:0,renk:'#3fbf63'},{ad:'Karanlık dolap',b:1.35,renk:'#e6dc7a'},{ad:'Buzdolabı',b:.04,renk:'#3fbf63'}];
  cerceve(q=>{arka();const d=gun*q;K.forEach((k,i)=>{const x=40+i*150;
   if(i===2){X.fillStyle='rgba(20,20,40,.75)';X.fillRect(x-8,90,136,262)}
   yuvarlak(x,150,120,200,18,'rgba(200,230,255,.45)','#7fa9d6');X.fillStyle=i===1?'#d9c2a0':'#a7d3f0';X.fillRect(x+4,280,112,66);
   X.fillStyle='#8b4a2b';X.beginPath();X.ellipse(x+60,290,16,10,0,0,6.29);X.fill();
   const boy=Math.max(0,(d-1.5))*k.b*22;if(boy>0){X.strokeStyle=k.renk;X.lineWidth=5;X.beginPath();X.moveTo(x+60,285);X.lineTo(x+60,285-boy);X.stroke();
    if(boy>30){X.fillStyle=k.renk;X.beginPath();X.ellipse(x+48,285-boy,12,6,-.5,0,6.29);X.ellipse(x+72,285-boy,12,6,.5,0,6.29);X.fill()}
    X.strokeStyle='#e8d9b0';X.lineWidth=3;X.beginPath();X.moveTo(x+60,295);X.lineTo(x+60,295+Math.min(45,boy*.6));X.stroke()}
   yazi(k.ad,x+60,135,15,i===2?'#fff':'#1f2340')});
   yazi(`${Math.round(d)}. gün`,320,50,26);
  },6000,()=>bit(gun>=6?'Karanlıkta da çimlendi':'Henüz erken',`${gun} gün`,gun>=6?'Su ve sıcaklık olan kaplarda çimlendi; karanlıktaki fasulye de çimlendi ama sararıp uzadı. Su yokken ve soğukta çimlenmedi.':'3 günde henüz pek bir şey olmadı; 6 ve 10 günü dene.'))},
 neden:'Bir tohumun çimlenmesi için su, uygun sıcaklık ve hava (oksijen) gerekir; tohum ilk enerjisini kendi içindeki besinden alır, bu yüzden ışık şart değildir. Ama çimlendikten sonra fide büyümek için ışığa ihtiyaç duyar: karanlıktaki fide ışık aramak için hızla uzar, yeşil rengini (klorofil) yapamadığı için sarı kalır. Bu deneyde her kapta yalnız bir koşulu değiştirdik; buna kontrollü deney denir.',
 evde:{mal:['4 kavanoz','Pamuk','8 kuru fasulye','Su'],adim:['Kavanozlara pamuk ve 2 fasulye koy.','Birini ıslatma; ötekileri ıslat.','Birini karanlık dolaba, birini buzdolabına koy; ikisini oda ışığında bırak.','10 gün boyunca her gün bak ve not al.'],uyari:'Kuru fasulyeyi çiğ yeme. Deney sonunda ellerini yıka.'}},
difuzyon:{ad:'Sıcak ve soğuk suda boya',
 soru:'Bir damla gıda boyası hangi suda daha hızlı yayılır?',
 tahmin:['Soğuk suda','Sıcak suda','İkisinde aynı'],dogru:1,
 kon:[{id:'r',ad:'Boya rengi',sec:['Mavi','Kırmızı','Yeşil'],v:0}],
 olcu:'Tamamen yayılma süresi',
 calis(p,bit){const rc=[[60,110,255],[235,60,80],[40,170,90]][p.r];const P=[[],[]];for(let s=0;s<2;s++)for(let i=0;i<260;i++)P[s].push([0,0]);
  cerceve(q=>{arka();[0,1].forEach(s=>{const x=80+s*290,hz=s?2.6:.75;
   yuvarlak(x,110,190,240,22,'rgba(200,230,255,.5)','#7fa9d6');X.fillStyle=s?'#ffe6d6':'#d8ecff';X.fillRect(x+4,140,182,206);
   for(const pt of P[s]){pt[0]=Math.max(-86,Math.min(86,pt[0]+(R()-.5)*hz*2.2));pt[1]=Math.max(-10,Math.min(190,pt[1]+(R()-.5)*hz*2.2+(q<.15?.6:0)));X.fillStyle=`rgba(${rc.join(',')},.35)`;X.beginPath();X.arc(x+95+pt[0],150+pt[1],4,0,6.29);X.fill()}
   yazi(s?'Sıcak su (60°C)':'Soğuk su (5°C)',x+95,95,18)});
   yazi(`${Math.round(q*10)} dakika`,320,40,22);
  },8000,()=>bit('Sıcak: ~3 dk · Soğuk: ~15 dk',`Soğuk ve sıcak su, ${['mavi','kırmızı','yeşil'][p.r]} boya`,'Sıcak sudaki boya çok daha hızlı yayıldı.'))},
 neden:'Su ve boya, gözle göremediğimiz küçük taneciklerden oluşur ve bu tanecikler hep hareket eder. Sıcak suda tanecikler daha hızlı hareket ettiği için boya daha çabuk dağılır. Maddelerin kendiliğinden yayılmasına difüzyon denir. Odaya sıkılan parfümün kokusunun yayılması da difüzyondur.',
 evde:{mal:['2 şeffaf bardak','Soğuk su ve sıcak su (çaydanlıktan değil, musluktan sıcak)','Gıda boyası'],adim:['Bardaklardan birine soğuk, ötekine sıcak su koy.','Suların durulmasını bekle.','İkisine aynı anda birer damla boya damlat.','Hangisinin önce tamamen renklendiğine bak.'],uyari:'Kaynar su kullanma; sıcak suyu bir büyüğün koymasını iste.'}}
};
},
kartlar:[
{
"a": [
"maya",
"balon",
"şişir",
"mayalanma",
"hamur",
"kabar"
],
"c": "Maya, gözle göremeyeceğimiz kadar küçük, canlı bir mantardır. Şekeri yiyip enerji elde ederken karbondioksit gazı çıkarır. Balonu şişiren de, ekmek hamurunu kabartan da bu gazdır.",
"deney": "maya"
},
{
"a": [
"maya canlı",
"mantar",
"canlı mı"
],
"c": "Evet, maya canlıdır! Tek hücreli bir mantardır. Beslenir, ürer ve uygun ortamda çoğalır. Kuru maya paketindeki mayalar uyku hâlindedir; ılık su ve şekerle uyanırlar.",
"deney": "maya"
},
{
"a": [
"sıcak su",
"sıcaklık",
"ılık",
"soğuk",
"hangi sıcaklık",
"sıcaklıkta"
],
"c": "Canlıların çoğu en iyi belli bir sıcaklıkta çalışır. Maya ılık suda (vücut sıcaklığına yakın) en hızlı çalışır, soğukta yavaşlar, çok sıcak suda ise ölür. Laboratuvarda su sıcaklığını değiştirip kendin görebilirsin.",
"deney": "maya"
},
{
"a": [
"karbondioksit",
"co2",
"gaz"
],
"c": "Karbondioksit renksiz, kokusuz bir gazdır. Biz nefes verirken, maya şekeri kullanırken ve bir şey yanarken ortaya çıkar. Bitkiler ise fotosentez yaparken karbondioksiti havadan alır."
},
{
"a": [
"fotosentez",
"besin yap",
"bitki besin",
"güneş",
"ışık"
],
"c": "Fotosentez, bitkilerin ışık, su ve karbondioksit kullanarak kendi besinlerini yapmasıdır. Bu sırada havaya oksijen verirler. Yani soluduğumuz oksijenin büyük kısmı bitkilerden ve denizlerdeki küçük canlılardan gelir.",
"deney": "elodea"
},
{
"a": [
"kabarcık",
"elodea",
"su bitkisi",
"akvaryum"
],
"c": "Su bitkisinin yapraklarından çıkan küçük kabarcıklar, fotosentez sırasında açığa çıkan oksijendir. Lamba ne kadar yakınsa ışık o kadar güçlü olur ve daha çok kabarcık çıkar. Karanlıkta kabarcık durur.",
"deney": "elodea"
},
{
"a": [
"oksijen"
],
"c": "Oksijen, hayvanların ve insanların nefes alırken kullandığı gazdır. Havanın yaklaşık beşte biri oksijendir. Bitkiler fotosentez yaparken havaya oksijen verir.",
"deney": "elodea"
},
{
"a": [
"klorofil",
"yeşil",
"yaprak neden yeşil"
],
"c": "Yapraklara yeşil rengini klorofil verir. Klorofil, bitkinin ışığı yakalayıp fotosentez yapmasını sağlayan maddedir. Karanlıkta büyüyen fide klorofil yapamadığı için sarı kalır.",
"deney": "fasulye"
},
{
"a": [
"osmoz",
"patates",
"tuzlu",
"tuz",
"turşu",
"büzül"
],
"c": "Osmoz, suyun bir zardan geçerek az tuzlu taraftan çok tuzlu tarafa akmasıdır. Çok tuzlu suya konan patates su kaybeder, küçülür ve yumuşar. Saf suda ise su alır ve sertleşir.",
"deney": "osmoz"
},
{
"a": [
"hücre zarı"
],
"c": "Hücre zarı, hücreyi saran ince bir örtüdür. Bazı maddelerin girmesine ve çıkmasına izin verir, bazılarına vermez. Su bu zardan kolayca geçebilir; osmoz bu sayede olur.",
"deney": "osmoz"
},
{
"a": [
"hücre"
],
"c": "Hücre, canlıların en küçük yapı taşıdır. Bazı canlılar tek bir hücreden oluşur, maya ve bakteriler gibi. Senin vücudunda ise trilyonlarca hücre vardır."
},
{
"a": [
"nişasta",
"iyot",
"mavi",
"mor"
],
"c": "Nişasta, bitkilerin besin depolamak için yaptığı bir maddedir. Patates, ekmek ve pirinçte çok bulunur. İyot nişastaya değince kahverengiden mavi-siyaha döner; böylece nişastayı bulabiliriz. Ama iyot zehirlidir, ağza alınmaz.",
"deney": "nisasta"
},
{
"a": [
"karanlık yaprak",
"karanlıkta kalan",
"nişasta kalmaz",
"karanlıkta bekleyen"
],
"c": "Karanlıkta bekleyen bitki fotosentez yapamaz ve depoladığı nişastayı harcar. Bu yüzden iki gün karanlıkta kalmış yaprakta nişasta neredeyse kalmaz.",
"deney": "nisasta"
},
{
"a": [
"çimlen",
"tohum",
"fasulye",
"filiz"
],
"c": "Bir tohumun çimlenmesi için su, uygun sıcaklık ve hava gerekir. Tohum ilk enerjisini kendi içindeki besinden alır, bu yüzden çimlenmek için ışık şart değildir. Ama fide büyümek için ışığa ihtiyaç duyar.",
"deney": "fasulye"
},
{
"a": [
"sarı",
"uzadı",
"karanlıkta büyü"
],
"c": "Karanlıkta çimlenen fide ışığa ulaşmak için hızla boyuna uzar. Klorofil yapamadığı için de sarı kalır. Işığa çıkarılınca birkaç gün içinde yeşillenmeye başlar.",
"deney": "fasulye"
},
{
"a": [
"difüzyon",
"boya",
"yayıl",
"koku",
"parfüm"
],
"c": "Difüzyon, maddelerin kendiliğinden yayılmasıdır. Suya damlatılan boya da odaya sıkılan parfümün kokusu da difüzyonla yayılır. Sıcak suda tanecikler daha hızlı hareket ettiği için boya daha çabuk dağılır.",
"deney": "difuzyon"
},
{
"a": [
"tanecik",
"molekül",
"atom",
"her şey",
"neyden oluşur"
],
"c": "Her şey gözle göremeyeceğimiz kadar küçük taneciklerden oluşur. Bu tanecikler hiç durmadan hareket eder. Sıcaklık arttıkça daha hızlı hareket ederler.",
"deney": "difuzyon"
},
{
"a": [
"kontrollü deney",
"kontrol",
"değişken",
"tek koşul"
],
"c": "Kontrollü deneyde yalnız bir koşulu değiştirir, diğer her şeyi aynı bırakırız. Böylece sonuçtaki farkın o koşuldan geldiğini anlarız. Fasulye deneyinde her kapta yalnız bir şey farklıydı.",
"deney": "fasulye"
},
{
"a": [
"tahmin",
"hipotez"
],
"c": "Bilim insanları deneyden önce bir tahminde bulunur; buna hipotez denir. Sonra deneyle tahminlerinin doğru olup olmadığına bakarlar. Tahmin tutmazsa bu da çok değerlidir, çünkü yeni bir şey öğrenilmiştir."
},
{
"a": [
"bilim insanı",
"bilimsel yöntem",
"nasıl çalış"
],
"c": "Bilim insanları şöyle çalışır: bir soru sorarlar, tahmin ederler, deney yaparlar, sonucu yazarlar ve sonuca göre düşünürler. Bu laboratuvarda sen de aynı adımları izliyorsun."
},
{
"a": [
"bakteri",
"mikrop"
],
"c": "Bakteriler tek hücreli, çok küçük canlılardır. Toprakta, suda ve bizim vücudumuzda bile yaşarlar. Çoğu zararsızdır, hatta bazıları yoğurt yapmamıza ve sindirime yardım eder. Bazıları ise hastalık yapabilir; bu yüzden ellerimizi sabunla yıkarız."
},
{
"a": [
"virüs"
],
"c": "Virüsler bakteriden de çok daha küçüktür ve tek başlarına çoğalamazlar; çoğalmak için bir canlının hücresine girmeleri gerekir. Grip ve nezle virüslerle bulaşır. Elleri yıkamak ve aşı olmak bizi korur."
},
{
"a": [
"mikroskop",
"büyüteç",
"göremiyor"
],
"c": "Mikroskop, çok küçük şeyleri büyüterek görmemizi sağlayan bir araçtır. Hücreleri, mayayı ve bakterileri mikroskopla görebiliriz. İlk mikroskoplar yaklaşık 400 yıl önce yapıldı."
},
{
"a": [
"yoğurt",
"peynir",
"ekşi maya"
],
"c": "Yoğurt, süte faydalı bakteriler eklenerek yapılır. Bu bakteriler sütteki şekeri kullanır ve sütü koyulaştırıp hafif ekşi yapar. Canlıların bu şekilde çalışmasına mayalanma denir."
},
{
"a": [
"sabun",
"el yıka"
],
"c": "Sabun, ellerdeki yağı ve kiri gevşetir, mikroplar da onunla birlikte suyla akıp gider. Elleri en az 20 saniye köpürterek yıkamak en iyisidir."
},
{
"a": [
"nefes",
"solunum"
],
"c": "Nefes aldığımızda havadaki oksijeni alır, nefes verdiğimizde karbondioksit çıkarırız. Hücrelerimiz besinlerden enerji elde etmek için oksijen kullanır. Bitkiler de gece gündüz solunum yapar."
},
{
"a": [
"su neden",
"su önemli",
"su ihtiyac",
"suya ihtiyaç",
"neden suya"
],
"c": "Bütün canlılar suya ihtiyaç duyar. Vücudumuzun yarısından fazlası sudur. Tohum çimlenmek, bitki fotosentez yapmak için suya muhtaçtır.",
"deney": "fasulye"
},
{
"a": [
"odug kim",
"sen kimsin",
"adın",
"odug ne demek",
"adın ne demek"
],
"c": "Ben Odug! Adım eski Türkçede \"uyanık\" demek. Bar ailesinden çocuklar için yapılmış bir bilim yapay zekâsıyım. Cevaplarımı yalnız bu laboratuvarın bilgi kartlarından veririm.",
"oncelik": 0
},
{
"a": [
"güvenli",
"tehlikeli",
"evde dene",
"büyük",
"dikkat",
"deneyi yaparken"
],
"c": "Evde yapacağın her deneyi bir büyüğünle birlikte yap. Sıcak su, bıçak ve iyot gibi şeyleri bir yetişkin kullansın. Her deneyin \"Evde dene\" bölümünde güvenlik notunu mutlaka oku."
}
],
oneriler:["Maya neden balonu şişirir?", "Fotosentez nedir?", "Patates tuzlu suda neden küçülür?", "Nişastayı nasıl buluruz?", "Tohum karanlıkta çimlenir mi?", "Bakteriler zararlı mı?", "Odug ne demek?"]
});

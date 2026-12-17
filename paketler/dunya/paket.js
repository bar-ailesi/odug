/* Odug yetenek paketi: Dünya Laboratuvarı
   Deprem, yağmur ve toprak, su döngüsü, yanardağ, toprak katmanları ve deniz meltemi.
   Bar ailesinden. */
Odug.paket({
kimlik:'dunya',
ad:'Dünya Laboratuvarı',
renk:'#2f9e8f',
kisa:'Deprem, toprak, su döngüsü, yanardağ, toprak katmanları ve rüzgâr.',
giris:'Üzerinde yaşadığımız Dünya hiç durmadan değişiyor: yer sallanıyor, yağmur toprağı taşıyor, su göğe çıkıp geri yağıyor. Altı deneyde bunların nasıl olduğunu keşfedeceksin. Önce tahmin et, sonra dene.',
yap(T){const {X,yuvarlak,yazi,arka,cerceve}=T;
const virgul=n=>String(n).replace('.',',');
function gunes(x,y,r,q){X.fillStyle='#ffc93c';X.beginPath();X.arc(x,y,r,0,6.29);X.fill();X.strokeStyle='#ffc93c';X.lineWidth=4;
 for(let i=0;i<10;i++){const a=i/10*6.28+(q||0);X.beginPath();X.moveTo(x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8));X.lineTo(x+Math.cos(a)*(r+20),y+Math.sin(a)*(r+20));X.stroke()}}
function bulut(x,y,s,renk){X.fillStyle=renk||'#ffffff';X.beginPath();X.arc(x,y,22*s,0,6.29);X.arc(x+26*s,y-10*s,28*s,0,6.29);X.arc(x+56*s,y,22*s,0,6.29);X.rect(x,y,56*s,20*s);X.fill()}
function bina(x,taban,sag,tur){/* sag: tepe kayması (px); tur 0 desteksiz, 1 çapraz, 2 kauçuk */
 const w=90,h=190,kat=4;const ayak=tur===2?14:0;
 if(tur===2){X.fillStyle='#3b3f58';for(const ax of [x+8,x+w-26])yuvarlak(ax+sag*.08,taban-ayak,18,ayak,4,'#3b3f58')}
 const y0=taban-ayak;const k=i=>sag*Math.pow(i/kat,1.3);
 X.fillStyle='#e9ddc7';X.strokeStyle='#8a7a5e';X.lineWidth=3;X.beginPath();
 X.moveTo(x+k(0),y0);X.lineTo(x+w+k(0),y0);
 for(let i=1;i<=kat;i++)X.lineTo(x+w+k(i),y0-h*i/kat);
 for(let i=kat;i>=0;i--)X.lineTo(x+k(i),y0-h*i/kat);X.fill();X.stroke();
 for(let i=1;i<kat;i++){X.beginPath();X.moveTo(x+k(i),y0-h*i/kat);X.lineTo(x+w+k(i),y0-h*i/kat);X.stroke()}
 X.fillStyle='#7cc6ff';for(let i=0;i<kat;i++)for(const c of [.2,.6]){const yy=y0-h*(i+.75)/kat,kk=(k(i)+k(i+1))/2;X.fillRect(x+w*c+kk,yy,18,16)}
 if(tur===1){X.strokeStyle='#c0392b';X.lineWidth=4;for(let i=0;i<kat;i++){X.beginPath();X.moveTo(x+k(i),y0-h*i/kat);X.lineTo(x+w+k(i+1),y0-h*(i+1)/kat);X.moveTo(x+w+k(i),y0-h*i/kat);X.lineTo(x+k(i+1),y0-h*(i+1)/kat);X.stroke()}}}
return {
deprem:{ad:'Sallanan bina',
 soru:'Bir binaya çapraz destek ya da kauçuk ayak eklersek depremde ne olur?',
 tahmin:['Daha çok sallanır','Daha az sallanır','Hiç fark etmez'],dogru:1,
 kon:[{id:'b',ad:'Bina',sec:['Desteksiz bina','Çapraz destekli bina','Kauçuk ayaklı bina'],v:0}],
 olcu:'Çatının sallanma genişliği',
 calis(p,bit){const gen=[12,5,2][p.b];const ad=['Desteksiz','Çapraz destekli','Kauçuk ayaklı'][p.b];
  cerceve(q=>{arka();const t=q*5;const sars=Math.sin(t*14)*10*(q<.85?1:0);
   X.fillStyle='#8d6e4a';X.fillRect(120+sars,330,400,20);X.fillStyle='#5c4630';X.fillRect(140,350,360,10);
   const sag=Math.sin(t*14-.9)*gen*3*(q<.85?1:Math.max(0,1-(q-.85)*7));
   bina(275+sars,330,sag,p.b);
   yazi('Sarsıntı masası',320,40,20,'#5b6080');yazi(ad+' bina',320,70,22);
   if(q>.9)yazi(`Çatı ${gen} cm sallandı`,320,395,24,'#1f2340')},5000,
   ()=>bit(`${gen} cm`,ad,p.b===0?`Desteksiz binanın çatısı ${gen} santimetre sallandı. Bu çok fazla!`:p.b===1?`Çapraz destekler binayı sıkılaştırdı. Çatı yalnız ${gen} santimetre sallandı.`:`Kauçuk ayaklar sarsıntının çoğunu emdi. Çatı yalnız ${gen} santimetre sallandı.`))},
 neden:'Deprem, yerin derinliğindeki büyük kaya parçalarının birden kaymasıyla olur ve yer sallanır. Desteksiz bir bina bu sallantıda bir yana bir yana eğilir. Çapraz destekler binanın katlarını birbirine sıkıca bağlar, bina kolay eğilmez. Kauçuk ayaklar ise sarsıntıyı yutan bir yastık gibidir; yer sallanırken bina daha az sallanır. Türkiye depremlerin sık olduğu bir ülke. Bu yüzden binaları sağlam yapmak ve deprem anında ne yapacağımızı bilmek çok önemli: Çök, kapan, tutun!',
 evde:{mal:['Şeker küpleri ya da tahta bloklar','Pipetler ve oyun hamuru','Bir tepsi','Bir büyük'],adim:['Tepsinin üstüne şeker küplerinden iki küçük kule yap.','Kulelerden birinin yanlarına pipetleri çapraz yapıştırıp oyun hamuruyla tuttur.','Tepsiyi iki elinle yavaşça ileri geri salla.','Hangi kulenin önce yıkıldığına bak.'],uyari:'Tepsiyi masanın üstünde salla, şeker küplerini yeme. Gerçek bir deprem tatbikatını okulunda ya da evde bir büyükle birlikte yap.'}},
erozyon:{ad:'Yağmur ve toprak',
 soru:'Yağmur yağınca hangi yamaçtan daha çok toprak akıp gider?',
 tahmin:['Çıplak yamaçtan','Bitkili yamaçtan','İkisinden de aynı'],dogru:0,
 kon:[{id:'y',ad:'Yamaç',sec:['Çıplak toprak','Çimenli','Ağaçlı'],v:0}],
 olcu:'Kapta biriken toprak',
 calis(p,bit){const g=[120,30,12][p.y];const ad=['Çıplak toprak','Çimenli','Ağaçlı'][p.y];
  const damla=Array.from({length:40},(_,i)=>[(i*53)%420+60,(i*97)%300]);
  cerceve(q=>{arka();bulut(70,40,1.4,'#9aa7b8');bulut(250,30,1.6,'#9aa7b8');bulut(430,45,1.3,'#9aa7b8');
   X.strokeStyle='#5aa9e6';X.lineWidth=2;for(const [dx,dy] of damla){const yy=(dy+q*2400)%300+70;X.beginPath();X.moveTo(dx,yy);X.lineTo(dx-3,yy+10);X.stroke()}
   X.fillStyle='#9b6b43';X.beginPath();X.moveTo(40,150);X.lineTo(470,330);X.lineTo(40,330);X.fill();
   if(p.y===1){X.strokeStyle='#3fa34d';X.lineWidth=3;for(let i=0;i<60;i++){const x=50+i*7,y=150+(x-40)*180/430;X.beginPath();X.moveTo(x,y);X.lineTo(x-2,y-10);X.stroke()}}
   if(p.y===2){for(let i=0;i<6;i++){const x=80+i*65,y=150+(x-40)*180/430;X.fillStyle='#6d4c2f';X.fillRect(x-4,y-40,8,40);X.fillStyle='#2e8b57';X.beginPath();X.arc(x,y-50,24,0,6.29);X.fill()}
    X.strokeStyle='#6d4c2f';X.lineWidth=2;for(let i=0;i<12;i++){const x=60+i*35,y=150+(x-40)*180/430;X.beginPath();X.moveTo(x,y+4);X.lineTo(x+8,y+24);X.stroke()}}
   X.fillStyle=`rgba(140,95,55,${.25+.5*g/120})`;X.beginPath();const akis=Math.min(1,q*1.6);X.moveTo(470,330);X.quadraticCurveTo(500,330,520,340);X.lineTo(520,335);X.fill();
   X.strokeStyle='#4a5a70';X.lineWidth=3;X.strokeRect(500,300,90,50);const dol=Math.min(1,q*1.2)*g/120*44;
   X.fillStyle='#8c5f37';X.fillRect(502,348-dol,86,dol);
   yazi(ad+' yamaç',220,385,22);if(q>.9)yazi(`${g} g toprak`,545,290,20,'#1f2340')},5000,
   ()=>bit(`${g} g`,ad,p.y===0?`Çıplak yamaçtan kaba ${g} gram toprak aktı. Yağmur toprağı kolayca taşıdı.`:`${ad} yamaçtan kaba yalnız ${g} gram toprak aktı. Bitkilerin kökleri toprağı tuttu.`))},
 neden:'Yağmur damlaları toprağa çarpınca küçük toprak parçalarını yerinden oynatır, akan su da onları aşağı taşır. Buna erozyon denir. Bitkilerin kökleri toprağı bir ağ gibi tutar, yaprakları da yağmurun hızını keser. Bu yüzden ağaçlı ve çimenli yamaçtan çok daha az toprak akar. Verimli toprağın birkaç santimetresinin oluşması yüzlerce yıl sürer. Ağaç dikmek toprağımızı korur.',
 evde:{mal:['İki küçük plastik kap ya da tepsi','Toprak','Çim tohumu ya da yosun','İki bardak','Sulama kabı','Bir büyük'],adim:['Bir kaba yalnız toprak koy. Öbürüne de toprak koy ve üstüne çim tohumu ek; birkaç hafta çimlenmesini bekle.','İki kabı da aynı açıyla eğ, alt uçlarına birer bardak koy.','İkisine de sulama kabıyla aynı miktarda su dök.','Hangi bardağa daha bulanık su aktığına bak.'],uyari:'Toprakla çalıştıktan sonra ellerini iyice yıka. Bu deneyi balkonda ya da bahçede yap.'}},
buhar:{ad:'Kaybolan su',
 soru:'Güneşteki su mu, gölgedeki su mu daha çabuk buharlaşır?',
 tahmin:['Güneşteki','Gölgedeki','İkisi de aynı'],dogru:0,
 kon:[{id:'g',ad:'Tabak nerede?',sec:['Gölgede','Güneşte'],v:0}],
 olcu:'Bir günde azalan su',
 calis(p,bit){const ml=[15,45][p.g];
  cerceve(q=>{arka();if(p.g){gunes(520,80,40,q*2)}else{bulut(440,60,1.5,'#c9d3df');X.fillStyle='#00000018';X.fillRect(150,90,340,260)}
   const kalan=200-ml*q;const h=60*kalan/200;
   yuvarlak(220,300,200,50,18,'#e8eef6','#9fb0c4');X.fillStyle='#5aa9e6';X.fillRect(230,345-h*.6,180,h*.6);
   if(q<.95)for(let i=0;i<(p.g?7:2);i++){const ph=(q*3+i/7)%1;X.strokeStyle=`rgba(150,190,230,${1-ph})`;X.lineWidth=3;const x=250+i*24;X.beginPath();X.moveTo(x,290-ph*120);X.quadraticCurveTo(x+10,280-ph*120,x,270-ph*120);X.stroke()}
   yazi(p.g?'Güneşte':'Gölgede',320,40,22);yazi(`Saat ${Math.floor(8+q*10)}:00`,100,40,20,'#5b6080');
   if(q>.9)yazi(`${ml} mL su buharlaştı`,320,395,24)},5000,
   ()=>bit(`${ml} mL`,p.g?'Güneşte':'Gölgede',p.g?`Güneşteki tabaktan bir günde ${ml} mililitre su buharlaştı.`:`Gölgedeki tabaktan bir günde yalnız ${ml} mililitre su buharlaştı.`))},
 neden:'Su ısınınca minik parçacıkları hızlanır ve bazıları havaya karışıp görünmez su buharına dönüşür. Buna buharlaşma denir. Güneş suyu ısıttığı için güneşteki su daha çabuk buharlaşır. Göllerden ve denizlerden yükselen buhar gökyüzünde soğur, minik damlacıklara dönüşür ve bulut olur. Damlacıklar birleşip ağırlaşınca yağmur ya da kar olarak geri yağar. Bu hiç bitmeyen yolculuğa su döngüsü denir.',
 evde:{mal:['İki aynı tabak','Ölçü kabı','Su','Kalem ve kâğıt'],adim:['İki tabağa da aynı miktarda su koy.','Birini güneş alan bir pencerenin önüne, öbürünü gölgeye koy.','Ertesi gün iki tabaktaki suyu ölçü kabına dök ve ölç.','Sonuçları bir kâğıda yaz.'],uyari:'Tabakları kimsenin takılıp düşürmeyeceği bir yere koy. Cam tabak kullanacaksan bir büyük yardım etsin.'}},
yanardag:{ad:'Akan lav',
 soru:'Koyu lav mı, akışkan lav mı daha uzağa akar?',
 tahmin:['Koyu lav','Akışkan lav','İkisi aynı yere kadar'],dogru:1,
 kon:[{id:'l',ad:'Lav yerine ne kullanalım?',sec:['Bal (koyu lav gibi)','Şurup (orta)','Su (akışkan lav gibi)'],v:0}],
 olcu:'Eğik tepside 10 saniyede aldığı yol',
 calis(p,bit){const cm=[3,14,55][p.l];const ad=['Bal','Şurup','Su'][p.l];const renk=['#e0a526','#c76b1f','#ff5a2c'][p.l];
  cerceve(q=>{arka();X.fillStyle='#7a6250';X.beginPath();X.moveTo(60,350);X.lineTo(250,120);X.lineTo(300,120);X.lineTo(600,350);X.fill();
   X.fillStyle='#4b3a2e';X.beginPath();X.ellipse(275,122,26,8,0,0,6.29);X.fill();
   const yol=Math.min(1,q*1.15)*(cm/55);const L=yol*300;
   X.strokeStyle=renk;X.lineCap='round';X.lineWidth=p.l===0?22:p.l===1?16:10;X.beginPath();X.moveTo(285,125);
   for(let s=0;s<=L;s+=6){const x=285+s*.95,y=125+s*.75+Math.sin(s/18)*4;X.lineTo(x,y)}X.stroke();
   if(p.l===0&&q<.9){X.fillStyle='#ffffffaa';for(let i=0;i<3;i++){X.beginPath();X.arc(290+i*6,118-((q*90+i*20)%40),5,0,6.29);X.fill()}}
   yazi(ad,520,60,24);if(q>.9)yazi(`${cm} cm aktı`,500,100,22,'#1f2340')},5000,
   ()=>bit(`${cm} cm`,ad,p.l===2?`Su 10 saniyede ${cm} santimetre aktı. Akışkan olan çok uzağa gider!`:`${ad} 10 saniyede yalnız ${cm} santimetre aktı.`))},
 neden:'Yanardağlardan çıkan erimiş kayaya lav denir. Bazı lavlar su gibi akışkandır; yamaçtan aşağı hızla akar ve kilometrelerce uzağa gider. Bazı lavlar ise bal gibi koyudur; zor akar ve yanardağın yakınında birikir. Koyu lav, içindeki gazın kolayca çıkmasına izin vermez. Gaz birikir ve bu tür yanardağlar daha çok patlayarak püskürür. Türkiye\'de de Erciyes ve Hasan Dağı gibi çok uzun zamandır püskürmeyen eski yanardağlar vardır.',
 evde:{mal:['Bir tepsi','Kalın bir kitap','Bal, şurup ve su','Üç kaşık','Cetvel','Bir büyük'],adim:['Tepsinin bir ucunu kitabın üstüne koyarak eğ.','Üst uca yan yana birer kaşık bal, şurup ve su dök.','On saniye say.','Her birinin ne kadar aktığını cetvelle ölç.'],uyari:'Gerçek lav çok sıcaktır ve çok tehlikelidir; bu deneyi soğuk malzemelerle yap. Bal ve şurup yapışkandır, işin bitince tepsiyi bir büyükle birlikte yıka.'}},
katman:{ad:'Toprağın katmanları',
 soru:'Bir kazıda en eski şeyleri hangi katmanda buluruz?',
 tahmin:['En üstteki katmanda','Ortadaki katmanda','En alttaki katmanda'],dogru:2,
 kon:[{id:'k',ad:'Nereyi kazalım?',sec:['Üst katman','Orta katman','Alt katman'],v:0}],
 olcu:'Bulunan şey ve yaşı',
 calis(p,bit){const bul=[['Plastik oyuncak','yaklaşık 30 yıllık'],['Kırık çömlek parçası','yaklaşık 2 bin yıllık'],['Deniz kabuğu fosili','milyonlarca yıllık']][p.k];
  const KAT=[['#a57a52',150,210],['#8a6242',210,280],['#6b4b35',280,350]];
  cerceve(q=>{arka();X.fillStyle='#6db56d';X.fillRect(0,140,640,12);
   KAT.forEach(([r,a,b])=>{X.fillStyle=r;X.fillRect(0,a,640,b-a)});X.fillStyle='#5c4630';X.fillRect(0,350,640,70);
   yazi('Üst',40,185,18,'#fff','left');yazi('Orta',40,250,18,'#fff','left');yazi('Alt',40,320,18,'#fff','left');
   const [r,a,b]=KAT[p.k];const der=Math.min(1,q*1.4)*(b-152);X.fillStyle='#e9e1d3';X.fillRect(300,152,70,der);
   X.strokeStyle='#333';X.lineWidth=5;X.beginPath();X.moveTo(360,100+der);X.lineTo(330,152+der-10);X.stroke();X.fillStyle='#777';X.fillRect(318,148+der-12,26,12);
   if(q>.75){const y=(a+b)/2;if(p.k===0){yuvarlak(390,y-12,40,24,8,'#ff5a7a')}else if(p.k===1){X.fillStyle='#c86a3a';X.beginPath();X.arc(410,y,22,3.3,6.1);X.fill()}else{X.strokeStyle='#f3eadb';X.lineWidth=3;X.beginPath();for(let i=0;i<6;i++){X.moveTo(410,y+12);X.lineTo(392+i*7,y-12)}X.stroke();X.beginPath();X.arc(410,y,20,3.4,6.0);X.stroke()}}
   if(q>.9)yazi(`${bul[0]}: ${bul[1]}`,320,395,22,'#ffffff')},4800,
   ()=>bit(bul[1],['Üst','Orta','Alt'][p.k]+' katman',`${['Üst','Orta','Alt'][p.k]} katmanda bir ${bul[0].toLocaleLowerCase('tr')} bulduk. ${bul[1].charAt(0).toLocaleUpperCase('tr')+bul[1].slice(1)}.`))},
 neden:'Toprak ve kum, yüzyıllar boyunca kat kat birikir. Her yeni katman eskisinin üstüne yığılır. Bu yüzden genellikle en alttaki katman en eski, en üstteki en yenidir. Bilim insanları kazı yaparken bir şeyin hangi katmanda bulunduğuna bakarak ne kadar eski olduğunu tahmin eder. Dağların tepesinde deniz kabuğu fosilleri bulunması da o kayaların çok uzun zaman önce denizin dibinde oluştuğunu gösterir.',
 evde:{mal:['Şeffaf bir kavanoz ya da bardak','Kum, toprak ve küçük çakıl','Su','Bir büyük'],adim:['Kavanoza önce çakıl, sonra toprak, sonra kum koy.','Her katmanın arasına küçük bir oyuncak ya da düğme göm.','Yandan bak: hangisi önce kondu, hangisi en sonra?','İstersen biraz su dök, kavanozun kapağını kapatıp çalkala ve katmanların yeniden nasıl dizildiğini izle.'],uyari:'Kavanoz camsa bir büyük tutsun. Kum ve toprağı ağzına götürme, işin bitince ellerini yıka.'}},
meltem:{ad:'Kumsalda rüzgâr',
 soru:'Güneşin altında kum mu, su mu daha çabuk ısınır?',
 tahmin:['Kum','Su','İkisi aynı ısınır'],dogru:0,
 kon:[{id:'m',ad:'Kapta ne var?',sec:['Su','Kum'],v:0}],
 olcu:'15 dakikada sıcaklık artışı',
 calis(p,bit){const c=[3,11][p.m];
  cerceve(q=>{arka();gunes(320,70,38,q*2);
   yuvarlak(230,240,180,100,16,'#e8eef6','#9fb0c4');X.fillStyle=p.m?'#e9c98a':'#5aa9e6';X.fillRect(236,262,168,74);
   if(p.m){X.fillStyle='#d2ae6c';for(let i=0;i<40;i++)X.fillRect(240+(i*37)%160,266+(i*23)%66,3,3)}
   const s=20+c*Math.min(1,q*1.1);X.fillStyle='#fff';yuvarlak(470,130,30,200,15,'#fff','#9fb0c4');
   const h=(s-15)/20*170;X.fillStyle='#e5484d';X.fillRect(478,320-h,14,h);X.beginPath();X.arc(485,328,16,0,6.29);X.fill();
   yazi(`${virgul(Math.round(s*10)/10)} °C`,560,200,22);yazi(`${Math.round(q*15)} dakika`,100,60,20,'#5b6080');
   yazi(p.m?'Kum':'Su',320,230,22);if(q>.9)yazi(`Sıcaklık ${c} derece arttı`,320,395,24)},5000,
   ()=>bit(`${c} °C`,p.m?'Kum':'Su',p.m?`Kum 15 dakikada ${c} derece ısındı. Çok çabuk ısındı!`:`Su 15 dakikada yalnız ${c} derece ısındı.`))},
 neden:'Kum ve kara güneşte çabuk ısınır, su ise yavaş ısınır. Yazın kumsalda kum ayaklarını yakarken deniz serin kalır. Isınan karanın üstündeki hava hafifler ve yükselir. Onun yerine denizin üstündeki serin hava karaya doğru akar. İşte gündüz denizden karaya esen bu serin rüzgâra deniz meltemi denir. Gece kara çabuk soğur, deniz ılık kalır ve rüzgâr bu kez karadan denize eser.',
 evde:{mal:['İki aynı kap','Kum ya da toprak','Su','Mutfak termometresi','Bir büyük'],adim:['Bir kaba kum, öbürüne aynı miktarda su koy.','İkisini de güneş alan bir yere koy.','On beş dakika bekle.','Bir büyük termometreyle ikisinin de sıcaklığını ölçsün.'],uyari:'Güneşte uzun süre bekleme, şapka tak ve su iç. Termometreyi bir büyük kullansın; cam termometre kırılırsa dokunma.'}}
}},
kartlar:[
{a:['deprem','sarsıntı','yer sallanması','zelzele'],c:'Deprem, yerin derinliğindeki büyük kaya parçalarının birden kayması ya da kırılmasıyla olur. Bu kayma dalgalar yayar ve yer sallanır.',deney:'deprem'},
{a:['fay','fay hattı','levha','plaka'],c:'Dünya\'nın kabuğu, yap boz parçaları gibi büyük levhalardan oluşur. Levhaların birbirine sürtündüğü yerlere fay denir. Depremler çoğunlukla fayların üstünde olur.',deney:'deprem'},
{a:['çök kapan tutun','deprem anında','deprem olunca','ne yapmalıyım'],c:'Deprem olursa çök, kapan, tutun! Sağlam bir masanın yanına çök, başını ve enseni kollarınla koru, masanın ayağına tutun. Sarsıntı bitene kadar bekle. Merdivene ve asansöre koşma, pencerelerden uzak dur.',deney:'deprem'},
{a:['deprem çantası','acil durum çantası'],c:'Her evde bir deprem çantası olmalı: su, dayanıklı yiyecek, el feneri, yedek pil, düdük, ilk yardım malzemesi ve sıcak tutan giysi. Çantanın yerini ailecek bilin.',deney:'deprem'},
{a:['sağlam bina','depreme dayanıklı','bina'],c:'Depreme dayanıklı binalar sağlam malzemeyle, kurallara uygun yapılır. Çapraz destekler binayı sıkılaştırır, bazı binaların altındaki kauçuk yastıklar sarsıntıyı yutar.',deney:'deprem'},
{a:['erozyon','toprak kaybı','toprak akması'],c:'Yağmurun, rüzgârın ve akan suyun toprağı taşımasına erozyon denir. Bitkisiz toprak çok çabuk taşınır.',deney:'erozyon'},
{a:['ağaç','orman','kök','ağaç dikmek'],c:'Ağaçların kökleri toprağı bir ağ gibi tutar, yaprakları yağmurun hızını keser. Ormanlar toprağı korur, havayı temizler ve hayvanlara yuva olur.',deney:'erozyon'},
{a:['toprak','verimli toprak'],c:'Toprak; ufalanmış kaya, çürümüş bitkiler, su, hava ve sayısız minik canlıdan oluşur. Birkaç santimetre verimli toprağın oluşması yüzlerce yıl sürer.',deney:'erozyon'},
{a:['su döngüsü','yağmur','yağmur nasıl yağar'],c:'Güneş denizleri ve gölleri ısıtır, su buharlaşıp göğe çıkar. Buhar soğuyunca bulut olur, bulutlardaki damlalar ağırlaşınca yağmur ya da kar olarak yere düşer. Su tekrar denizlere döner.',deney:'buhar'},
{a:['buharlaşma','buhar','su nereye gider'],c:'Su ısınınca bir kısmı görünmez su buharına dönüşüp havaya karışır. Islak çamaşırlar bu sayede kurur.',deney:'buhar'},
{a:['bulut','bulutlar'],c:'Bulutlar, havada asılı duran milyonlarca minik su damlacığı ya da buz kristalinden oluşur. Damlacıklar çok küçük olduğu için düşmeden havada kalır.',deney:'buhar'},
{a:['kar','dolu'],c:'Bulutun içi çok soğuksa su damlacıkları buz kristallerine dönüşür ve kar tanesi olur. Her kar tanesinin altı kolu vardır.',deney:'buhar'},
{a:['yanardağ','volkan','püskürme'],c:'Yanardağ, yerin derinliğindeki erimiş kayanın yeryüzüne çıktığı dağdır. Yerin altındayken bu erimiş kayaya magma, dışarı çıkınca lav denir.',deney:'yanardag'},
{a:['lav','magma'],c:'Lav, çok sıcak erimiş kayadır. Soğuyunca katılaşıp yeni kaya olur. Bazı adalar, denizin dibindeki yanardağlardan çıkan lavın katılaşmasıyla oluşmuştur.',deney:'yanardag'},
{a:['erciyes','hasan dağı','türkiye yanardağ','peri bacası','peri bacaları','kapadokya'],c:'Türkiye\'de Erciyes ve Hasan Dağı gibi çok uzun zamandır püskürmeyen eski yanardağlar vardır. Kapadokya\'nın peri bacaları da eski yanardağ küllerinin rüzgâr ve yağmurla aşınmasıyla oluşmuştur.',deney:'yanardag'},
{a:['katman','katmanlar','tabaka'],c:'Toprak ve kum yüzyıllar boyunca kat kat birikir. Genellikle en alttaki katman en eski, en üstteki en yenidir.',deney:'katman'},
{a:['fosil','fosiller'],c:'Fosil, çok uzun zaman önce yaşamış bir canlının kayaya dönüşmüş kalıntısı ya da izidir. Dinozor kemikleri ve deniz kabukları en bilinen fosillerdir.',deney:'katman'},
{a:['kazı','arkeoloji','arkeolog'],c:'Arkeologlar eski insanlardan kalan eşyaları kazı yaparak bulur. Bir eşyanın hangi katmanda bulunduğu, ne kadar eski olduğunu anlamalarına yardım eder.',deney:'katman'},
{a:['rüzgâr','rüzgar','meltem'],c:'Rüzgâr, havanın bir yerden başka bir yere akmasıdır. Isınan hava yükselir, yerine serin hava gelir. Kumsalda gündüz denizden karaya serin bir meltem eser.',deney:'meltem'},
{a:['deniz','kumsal','plaj'],c:'Deniz suyu güneşte yavaş ısınır ve yavaş soğur. Bu yüzden yazın deniz serin, kumsal sıcaktır; sonbaharda ise deniz bir süre daha ılık kalır.',deney:'meltem'},
{a:['dünya','gezegen','dünyanın içi'],c:'Dünya katman katmandır: dışta ince bir kabuk, altında sıcak ve yavaşça akan manto, en ortada da çok sıcak bir çekirdek vardır.'},
{a:['dağ','dağlar','dağ nasıl oluşur'],c:'Dağların çoğu, Dünya\'nın kabuğundaki levhaların milyonlarca yıl boyunca birbirine çarpıp kabuğu yukarı itmesiyle oluşur. Bazı dağlar da yanardağdır.'},
{a:['güvenli','evde dene','dikkat','deney yaparken'],c:'Dünya deneylerinde toprak, kum ve su kullanırız. Deneyden sonra ellerini yıka, cam kapları bir büyük tutsun. Gerçek lav ve gerçek deprem tehlikelidir; biz bunları güvenli modellerle deneriz.'}
],
oneriler:['Deprem neden olur?','Deprem olunca ne yapmalıyım?','Yağmur nasıl yağar?','Yanardağ nedir?','Fosil nedir?','Rüzgâr nasıl oluşur?']
});

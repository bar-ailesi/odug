/* Odug yetenek paketi: Fizik Atölyesi
   Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. Bar ailesinden. */
Odug.paket({
kimlik:'fizik',
ad:'Fizik Atölyesi',
renk:'#3d7bff',
kisa:'Mıknatıs, sarkaç, yüzme-batma, ses, gölge ve elektrik.',
giris:'Okullarda en çok yapılan altı fizik deneyi. Önce tahmin et, sonra koşulları değiştirip dene. Fizikçiler de böyle çalışır: ölç, karşılaştır, nedenini düşün.',
yap(T){const {X,R,yuvarlak,yazi,arka,cerceve}=T;
/* ses deneyi için kısa bir "çın" sesi (yalnız deney başlatılınca çalar) */
function cin(f){try{const A=window.__odugAC||(window.__odugAC=new (window.AudioContext||window.webkitAudioContext)());const t=A.currentTime;
 [1,2.76,5.4].forEach((k,i)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=f*k;g.gain.setValueAtTime([.25,.08,.03][i],t);g.gain.exponentialRampToValueAtTime(.0001,t+[1.6,.8,.4][i]);o.connect(g).connect(A.destination);o.start(t);o.stop(t+1.7)})}catch(e){}}
return {
miknatis:{ad:'Mıknatıs neyi çeker?',
 soru:'Bütün metaller mıknatısa yapışır mı?',
 tahmin:['Evet, hepsi yapışır','Hayır, yalnız bazıları'],dogru:1,
 kon:[{id:'m',ad:'Cisim',sec:['Ataş (demir)','Bakır tel','Alüminyum folyo','Çivi (demir)','Plastik kaşık','Tahta kalem','Kâğıt'],v:0}],
 olcu:'Mıknatısa yapıştı mı?',
 calis(p,bit){const ad=['Ataş','Bakır tel','Alüminyum folyo','Çivi','Plastik kaşık','Tahta kalem','Kâğıt'][p.m];const cek=p.m===0||p.m===3;const metal=p.m<4;
  const renk=['#9aa3ad','#c8743b','#d9dde2','#7d858e','#ff8fb1','#d9a45b','#ffffff'][p.m];
  cerceve(q=>{arka();const iner=Math.min(1,q*1.8),cik=Math.max(0,(q-.55)/.45);const my=60+iner*150-cik*120;
   // mıknatıs
   X.lineWidth=34;X.lineCap='butt';X.strokeStyle='#e5484d';X.beginPath();X.moveTo(290,my);X.lineTo(290,my+70);X.stroke();X.strokeStyle='#3d7bff';X.beginPath();X.moveTo(350,my);X.lineTo(350,my+70);X.stroke();
   X.strokeStyle='#e5484d';X.beginPath();X.arc(320,my,30,Math.PI,1.5*Math.PI);X.stroke();X.strokeStyle='#3d7bff';X.beginPath();X.arc(320,my,30,1.5*Math.PI,2*Math.PI);X.stroke();
   yazi('N',290,my+64,18,'#fff');yazi('S',350,my+64,18,'#fff');
   // cisim
   let oy=330;if(cek&&iner>=.98)oy=Math.max(my+98,330-cik*400);if(cek&&iner>.85&&iner<.98)oy=330-(iner-.85)/.13*40;
   X.save();X.translate(320,oy);X.fillStyle=renk;X.strokeStyle='#555';X.lineWidth=2;
   if(p.m===0){X.lineWidth=4;X.strokeStyle=renk;X.beginPath();X.roundRect(-40,-10,80,20,10);X.stroke()}
   else if(p.m===1){X.lineWidth=5;X.strokeStyle=renk;X.beginPath();X.moveTo(-50,0);X.bezierCurveTo(-20,-15,20,15,50,0);X.stroke()}
   else if(p.m===3){X.fillRect(-45,-4,80,8);X.beginPath();X.moveTo(35,-7);X.lineTo(50,0);X.lineTo(35,7);X.fill();X.fillRect(-50,-9,8,18)}
   else{yuvarlak(-45,-12,90,24,8,renk,'#888')}
   X.restore();
   if(q>.6)yazi(cek?'Yapıştı!':'Yapışmadı',520,80,26,cek?'#1f9e70':'#d93c41');yazi(ad,120,80,22);
  },4500,()=>bit(cek?'Evet':'Hayır',ad,cek?`${ad} mıknatısa yapıştı. İçinde demir var.`:metal?`${ad} bir metal ama mıknatısa yapışmadı!`:`${ad} mıknatısa yapışmadı.`))},
 neden:'Mıknatıs her metali çekmez. Demir, nikel ve kobalt gibi birkaç metali çeker. Ataş ve çivi demirden yapıldığı için yapışır. Bakır ve alüminyum da metaldir ama mıknatıs onları çekmez. Plastik, tahta ve kâğıt da çekilmez. Buzdolabı kapağına mıknatıs yapışır, çünkü kapağın içinde demirli bir sac vardır.',
 evde:{mal:['Bir buzdolabı mıknatısı','Ataş, çivi, bakır tel','Alüminyum folyo, plastik kaşık, tahta kalem'],adim:['Cisimleri masaya diz.','Mıknatısı her birine yaklaştır.','Yapışanları ve yapışmayanları iki ayrı listeye yaz.'],uyari:'Küçük ve güçlü mıknatısları ağzına alma, yutma. Mıknatısı telefon, kart ve saatlerden uzak tut.'}},
sarkac:{ad:'Sarkaç',
 soru:'Sarkacın ucuna daha ağır bir cisim asarsak, on salınım süresi nasıl değişir?',
 tahmin:['Kısalır','Uzar','Değişmez'],dogru:2,
 kon:[{id:'l',ad:'İp uzunluğu',sec:['25 cm','50 cm','100 cm'],v:1},{id:'k',ad:'Uçtaki cisim',sec:['Hafif (20 g)','Ağır (200 g)'],v:0}],
 olcu:'10 salınım süresi',
 calis(p,bit){const L=[.25,.5,1][p.l];const Tp=2*Math.PI*Math.sqrt(L/9.81);const on=(Tp*10).toFixed(1).replace('.',',');const boy=[90,170,290][p.l];const r=p.k?20:12;
  cerceve(q=>{arka();const t=q*Math.min(12,Tp*10);X.fillStyle='#8a5a2b';X.fillRect(160,30,320,14);
   const a=.38*Math.cos(2*Math.PI*t/Tp);const x=320+Math.sin(a)*boy,y=44+Math.cos(a)*boy;
   X.strokeStyle='#555';X.lineWidth=2;X.beginPath();X.moveTo(320,44);X.lineTo(x,y);X.stroke();
   const g=X.createRadialGradient(x-r/3,y-r/3,2,x,y,r);g.addColorStop(0,p.k?'#c9ced6':'#ffd08a');g.addColorStop(1,p.k?'#6b7280':'#e09a3a');X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,6.29);X.fill();
   yazi(`Süre: ${t.toFixed(1).replace('.',',')} sn`,540,80,22);yazi(`Salınım: ${Math.floor(t/Tp)}`,540,112,20,'#5b6080');
  },6000,()=>bit(`${on} sn`,`${['25','50','100'][p.l]} cm, ${p.k?'ağır':'hafif'} cisim`,`On salınım ${on} saniye sürdü.`))},
 neden:'Bir sarkacın ne kadar hızlı salındığını ipin uzunluğu belirler. İp uzadıkça bir salınım daha uzun sürer. Uçtaki cismin ağırlığı ise süreyi neredeyse hiç değiştirmez; hafif ve ağır cisim aynı sürede salınır. Galileo bunu yüzlerce yıl önce bir kilisedeki avizeyi izlerken fark etti. Eski duvar saatleri bu yüzden sarkaçla çalışır.',
 evde:{mal:['İp','Bir silgi ve bir anahtarlık','Cetvel','Kronometre'],adim:['İpi bir masanın kenarına bağla, ucuna silgiyi as.','Sarkacı biraz yana çekip bırak, on salınımı say ve süreyi ölç.','Silgi yerine anahtarlığı as ve tekrar ölç.','İpi kısaltıp bir kez daha dene.'],uyari:'Sarkacı çok yükseğe çekme ve yüzüne doğru sallama.'}},
yuzme:{ad:'Tuzlu suda yumurta',
 soru:'Musluk suyunda batan yumurta, çok tuzlu suda ne yapar?',
 tahmin:['Yine batar','Yüzer','Erir'],dogru:1,
 kon:[{id:'s',ad:'Bardaktaki su',sec:['Musluk suyu','Biraz tuzlu su','Çok tuzlu su'],v:2}],
 olcu:'Yumurta nerede durdu?',
 calis(p,bit){const hedef=[320,250,150][p.s];
  cerceve(q=>{arka();yuvarlak(230,110,180,240,24,'rgba(200,230,255,.5)','#7fa9d6');X.fillStyle=['#cfeaff','#dcecf4','#e8eef0'][p.s];X.fillRect(234,130,172,216);
   if(p.s)for(let i=0;i<p.s*28;i++){X.fillStyle='rgba(255,255,255,.9)';X.fillRect(240+(i*47%160),140+(i*29%200),3,3)}
   const y=ara(150,hedef,Math.min(1,q*1.4))+Math.sin(q*12)*(q<.7?3:0);
   X.fillStyle='#f6e7c9';X.strokeStyle='#d8c39b';X.lineWidth=2;X.beginPath();X.ellipse(320,y,22,28,0,0,6.29);X.fill();X.stroke();
   yazi(['Musluk suyu','Biraz tuzlu su','Çok tuzlu su'][p.s],320,90,22);
  },4500,()=>bit(['Dibe battı','Ortada asılı kaldı','Yüzeye çıktı'][p.s],['Musluk suyu','Biraz tuzlu su','Çok tuzlu su'][p.s],['Yumurta dibe battı.','Yumurta suyun ortasında asılı kaldı!','Yumurta yüzdü!'][p.s]))},
 neden:'Bir cismin batıp batmaması, suyun onu ne kadar güçlü yukarı ittiğine bağlıdır. Tuz suda çözününce su daha yoğun, yani aynı hacimde daha ağır olur. Yoğun su yumurtayı daha güçlü iter ve yumurta yüzer. Musluk suyu yumurtadan daha az yoğun olduğu için yumurta batar. Ölü Deniz çok tuzlu olduğu için insanlar orada kolayca yüzer.',
 evde:{mal:['İki şeffaf bardak','Su','Tuz (birkaç kaşık)','İki çiğ yumurta'],adim:['Bardaklara su koy.','Birine kaşık kaşık tuz ekleyip iyice karıştır.','İki bardağa da yumurtayı yavaşça bırak.','Hangisi batıyor, hangisi yüzüyor? Not al.'],uyari:'Çiğ yumurtaya dokunduktan sonra ellerini sabunla yıka. Tuzlu suyu içme.'}},
ses:{ad:'Bardakların sesi',
 soru:'Bardağa ne kadar çok su koyarsak, kaşıkla vurunca çıkan ses nasıl olur?',
 tahmin:['İncelir','Kalınlaşır','Değişmez'],dogru:1,
 kon:[{id:'d',ad:'Bardaktaki su',sec:['Boş','Çeyrek','Yarım','Dolu'],v:2}],
 olcu:'Ses',
 calis(p,bit){const f=[1180,1040,860,640][p.d];const sev=[0,.25,.5,.85][p.d];let caldi=false;
  cerceve(q=>{arka();yuvarlak(260,130,120,220,14,'rgba(200,230,255,.45)','#7fa9d6');const sy=346-sev*212;X.fillStyle='#9fd0f5';X.fillRect(264,sy,112,346-sy);
   const vur=q>.2&&q<.3;const kx=vur?395:430,ky=180;X.save();X.translate(kx,ky);X.rotate(vur?-.2:-.6);X.fillStyle='#b9bec6';X.fillRect(0,-4,90,8);X.beginPath();X.ellipse(-4,0,14,10,0,0,6.29);X.fill();X.restore();
   if(q>.22&&!caldi){caldi=true;cin(f)}
   if(q>.22){const k=(q-.22)/.78;for(let i=0;i<3;i++){const r=20+((k*240+i*60)%180);X.strokeStyle=`rgba(61,123,255,${Math.max(0,.6-r/300)})`;X.lineWidth=3;X.beginPath();X.arc(320,200,r,-.9,.9);X.stroke();X.beginPath();X.arc(320,200,r,Math.PI-.9,Math.PI+.9);X.stroke()}}
   yazi(['İnce (tiz) ses','İnce ses','Orta ses','Kalın (pes) ses'][p.d],320,70,24);
  },3500,()=>bit(`${['Çok ince','İnce','Orta','Kalın'][p.d]} (yaklaşık ${f} Hz)`,['Boş bardak','Çeyrek dolu','Yarım dolu','Dolu bardak'][p.d],'Bardak çınladı! Sesi duydun mu?'))},
 neden:'Ses, titreşimlerden oluşur. Kaşıkla vurunca bardak titreşir. Bardaktaki su arttıkça titreşen kütle artar, bardak daha yavaş titreşir ve ses kalınlaşır. Saniyedeki titreşim sayısına frekans denir; frekans azaldıkça ses pesleşir. Şişenin ağzına üflersen tersi olur: orada titreşen şey içerideki havadır ve hava azaldıkça ses incelir.',
 evde:{mal:['Dört aynı cam bardak','Su','Metal bir kaşık'],adim:['Bardaklara farklı miktarda su koy: boş, çeyrek, yarım, dolu.','Kaşıkla her birine hafifçe vur.','Seslerini incelikten kalınlığa doğru sırala.','İstersen basit bir şarkı çalmayı dene.'],uyari:'Bardağa hafifçe vur; sert vurursan cam kırılabilir. Bunu bir büyüğünle yap.'}},
golge:{ad:'Gölgenin boyu',
 soru:'Lambayı oyuncağa yaklaştırınca duvardaki gölgesi ne olur?',
 tahmin:['Büyür','Küçülür','Değişmez'],dogru:0,
 kon:[{id:'u',ad:'Lamba ile oyuncak arası',sec:['20 cm','40 cm','80 cm'],v:1}],
 olcu:'Gölgenin boyu (10 cm oyuncak)',
 calis(p,bit){const d=[20,40,80][p.u];const g=10*100/d;const lx=80,ox=80+d*4.6,wx=540;
  cerceve(q=>{X.fillStyle='#1d2238';X.fillRect(0,0,640,420);X.fillStyle='#e9e2cf';X.fillRect(wx,20,90,330);X.fillStyle='#3a3f58';X.fillRect(0,350,640,70);
   const ac=Math.min(1,q*3);const oyH=40;const top=350-oyH;const gH=Math.min(330,g*4*ac+oyH*(1-ac));
   const grd=X.createLinearGradient(lx,0,wx,0);grd.addColorStop(0,`rgba(255,240,170,${.55*ac})`);grd.addColorStop(1,`rgba(255,240,170,${.15*ac})`);
   X.fillStyle=grd;X.beginPath();X.moveTo(lx,300);X.lineTo(wx,20);X.lineTo(wx,350);X.lineTo(lx,320);X.fill();
   X.fillStyle=`rgba(29,34,56,${.85*ac})`;X.fillRect(wx,350-gH,90,gH);
   X.fillStyle='#ffd166';X.beginPath();X.arc(lx,310,16,0,6.29);X.fill();X.fillStyle='#777';X.fillRect(lx-6,326,12,24);
   X.fillStyle='#ff7a45';X.fillRect(ox-10,top,20,oyH);X.beginPath();X.arc(ox,top-8,12,0,6.29);X.fill();
   yazi(`Gölge: ${Math.round(g*ac*10)/10} cm`.replace('.',','),300,60,24,'#fff');
  },4000,()=>bit(`${String(Math.round(g*10)/10).replace('.',',')} cm`,`Lamba ${d} cm uzakta`,`Duvardaki gölge ${String(Math.round(g*10)/10).replace('.',',')} santimetre oldu.`))},
 neden:'Işık düz bir çizgi boyunca yayılır. Önüne bir cisim gelince arkasına ışık ulaşamaz ve gölge oluşur. Lamba cisme yaklaştıkça cisim ışığın daha büyük bir kısmını keser, bu yüzden duvardaki gölge büyür. Lamba uzaklaşınca gölge küçülür. Akşamüstü Güneş alçaldığında gölgelerimizin uzaması da ışığın düz gitmesindendir.',
 evde:{mal:['El feneri ya da masa lambası','Küçük bir oyuncak','Düz bir duvar','Cetvel'],adim:['Odayı karart, oyuncağı duvarın önüne koy.','Feneri oyuncağa yakın tut, gölgeyi ölç.','Feneri uzaklaştır ve gölgeyi tekrar ölç.','Elinle hayvan gölgeleri yapmayı dene.'],uyari:'Masa lambasının ampulü ısınır, dokunma. Karanlıkta yürürken dikkatli ol.'}},
devre:{ad:'Basit elektrik devresi',
 soru:'Kurşun kalemin içindeki uç (grafit) elektriği iletir mi?',
 tahmin:['İletir, ampul yanar','İletmez, ampul yanmaz'],dogru:0,
 kon:[{id:'c',ad:'Araya konan',sec:['Bakır tel','Alüminyum folyo','Ataş','Kurşun kalem ucu','Plastik pipet','Tahta çubuk','Silgi'],v:3}],
 olcu:'Ampul',
 calis(p,bit){const ad=['Bakır tel','Alüminyum folyo','Ataş','Kurşun kalem ucu','Plastik pipet','Tahta çubuk','Silgi'][p.c];const isik=[1,1,1,.35,0,0,0][p.c];
  const renk=['#c8743b','#d9dde2','#9aa3ad','#3b3f46','#ff8fb1','#d9a45b','#ff6b8b'][p.c];
  cerceve(q=>{arka();const ac=Math.min(1,q*2.5);
   // pil
   yuvarlak(90,220,70,120,10,'#2b2f3d');X.fillStyle='#ffb020';X.fillRect(90,220,70,30);X.fillStyle='#888';X.fillRect(115,210,20,10);yazi('1,5 V',125,300,16,'#fff');
   // teller
   X.strokeStyle='#e5484d';X.lineWidth=5;X.beginPath();X.moveTo(125,210);X.lineTo(125,120);X.lineTo(300,120);X.stroke();
   X.strokeStyle='#1f2340';X.beginPath();X.moveTo(125,340);X.lineTo(125,360);X.lineTo(520,360);X.lineTo(520,230);X.stroke();
   X.beginPath();X.moveTo(380,120);X.lineTo(520,120);X.lineTo(520,170);X.stroke();
   // ampul
   const parl=isik*ac;if(parl>0){const g=X.createRadialGradient(520,200,5,520,200,120*parl+10);g.addColorStop(0,`rgba(255,230,120,${.8*parl})`);g.addColorStop(1,'rgba(255,230,120,0)');X.fillStyle=g;X.fillRect(380,60,260,280)}
   X.fillStyle=parl>0?`rgb(255,${220+35*parl|0},${120+60*(1-parl)|0})`:'rgba(230,240,255,.9)';X.strokeStyle='#7fa9d6';X.lineWidth=3;X.beginPath();X.arc(520,195,28,0,6.29);X.fill();X.stroke();
   X.fillStyle='#9aa3ad';X.fillRect(506,220,28,18);
   // aradaki cisim
   X.fillStyle=renk;yuvarlak(300,108,80,24,6,renk,'#555');yazi(ad,340,95,18);
   // elektronlar
   if(isik>0&&ac>=1){const n=Math.floor(8*isik)+2;for(let i=0;i<n;i++){const k=((q*2+i/n)%1);const per=[[125,210],[125,120],[520,120],[520,360],[125,360],[125,340]];
     const pts=[];let tot=0;for(let j=0;j<per.length-1;j++){const l=Math.hypot(per[j+1][0]-per[j][0],per[j+1][1]-per[j][1]);pts.push(l);tot+=l}
     let s=k*tot,j=0;while(s>pts[j]&&j<pts.length-1){s-=pts[j];j++}const f=s/pts[j];X.fillStyle='#ffd166';X.beginPath();X.arc(per[j][0]+(per[j+1][0]-per[j][0])*f,per[j][1]+(per[j+1][1]-per[j][1])*f,5,0,6.29);X.fill()}}
  },4000,()=>bit(isik>=1?'Parlak yandı':isik>0?'Sönük yandı':'Yanmadı',ad,isik>=1?`${ad} elektriği iletti, ampul yandı.`:isik>0?`${ad} elektriği biraz iletti: ampul sönük yandı!`:`${ad} elektriği iletmedi, ampul yanmadı.`))},
 neden:'Elektriğin içinden kolayca geçtiği maddelere iletken, geçemediği maddelere yalıtkan denir. Bakır, alüminyum ve demir gibi metaller iyi iletkendir. Plastik, tahta ve silgi yalıtkandır; bu yüzden kabloların dışı plastikle kaplanır. Kurşun kalemin ucu aslında kurşun değil grafittir ve elektriği biraz iletir, bu yüzden ampul sönük yanar.',
 evde:{mal:['1,5 voltluk kalem pil','Küçük bir ampul ya da LED ve duy','İki parça yalıtılmış tel','Test edilecek cisimler'],adim:['Bir büyüğünle pili, ampulü ve telleri bağla; araya bir boşluk bırak.','Boşluğa sırayla cisimleri koy.','Ampul yanıyor mu? İletken ve yalıtkan diye iki liste yap.'],uyari:'Yalnız küçük pille çalış. Prize, uzatma kablosuna ve elektrikli eşyaların içine asla bir şey sokma. Pilin iki ucunu doğrudan bir telle birleştirme; tel ısınır.'}}
};
function ara(a,b,x){return a+(b-a)*x}
},
kartlar:[
{
"a": [
"mıknatıs",
"mıknatis",
"çeker",
"yapışır"
],
"c": "Mıknatıs, demir, nikel ve kobalt gibi bazı metalleri çeken bir cisimdir. Her metali çekmez: bakır ve alüminyum mıknatısa yapışmaz.",
"deney": "miknatis"
},
{
"a": [
"kutup",
"kuzey",
"güney",
"itme",
"iter",
"kutupları",
"kutbu"
],
"c": "Her mıknatısın iki kutbu vardır: kuzey ve güney. Farklı kutuplar birbirini çeker, aynı kutuplar birbirini iter.",
"deney": "miknatis"
},
{
"a": [
"pusula",
"yön bul"
],
"c": "Pusulanın iğnesi küçük bir mıknatıstır. Dünya da kocaman bir mıknatıs gibi davrandığı için iğne hep kuzeyi gösterir. Denizciler yüzyıllardır yönlerini pusulayla bulur.",
"deney": "miknatis"
},
{
"a": [
"buzdolabı",
"buzdolabına",
"yapışır",
"buzdolabı kapağı",
"kapağına"
],
"c": "Buzdolabı kapağının içinde demirli bir sac vardır. Mıknatıs bu demiri çektiği için kapağa yapışır.",
"deney": "miknatis",
"oncelik": 0.2
},
{
"a": [
"sarkaç",
"salınım",
"salın",
"avize",
"duvar saati"
],
"c": "Sarkaç, bir ipin ucuna asılı salınan cisimdir. Bir salınımın süresini ipin uzunluğu belirler; uçtaki cismin ağırlığı süreyi neredeyse değiştirmez. Eski duvar saatleri bu yüzden sarkaçla çalışır.",
"deney": "sarkac"
},
{
"a": [
"galileo",
"galile"
],
"c": "Galileo yaklaşık dört yüz yıl önce yaşamış İtalyan bir bilim insanıdır. Sarkaçları inceledi, teleskopla Jüpiter'in uydularını keşfetti. Deney yapmanın önemini herkese gösterdi.",
"deney": "sarkac"
},
{
"a": [
"yerçekimi",
"yer çekimi",
"düşer",
"neden düşer"
],
"c": "Yerçekimi, Dünya'nın her şeyi kendine doğru çekmesidir. Elinden bıraktığın top bu yüzden yere düşer. Ay da Dünya'nın çekimi sayesinde etrafımızda döner."
},
{
"a": [
"ağır",
"hafif",
"hangisi önce düşer"
],
"c": "Hava olmasaydı ağır ve hafif cisimler aynı anda yere düşerdi. Havada tüyün yavaş düşmesinin sebebi havanın onu yavaşlatmasıdır. Astronotlar Ay'da bir çekiçle bir tüyü bıraktı, ikisi aynı anda yere değdi.",
"deney": "sarkac"
},
{
"a": [
"yüzer",
"yüzme",
"batar",
"batma",
"yumurta"
],
"c": "Bir cismin yüzüp yüzmemesi, suyun onu ne kadar güçlü yukarı ittiğine bağlıdır. Tuzlu su daha yoğun olduğu için yumurtayı daha güçlü iter ve yumurta yüzer.",
"deney": "yuzme"
},
{
"a": [
"yoğunluk",
"yoğun"
],
"c": "Yoğunluk, bir maddenin aynı hacimde ne kadar ağır olduğudur. Aynı büyüklükteki bir demir küp, bir tahta küpten çok daha ağırdır; demirin yoğunluğu daha fazladır.",
"deney": "yuzme"
},
{
"a": [
"gemi",
"kaldırma kuvveti",
"demir gemi"
],
"c": "Suyun cisimleri yukarı itmesine kaldırma kuvveti denir. Dev demir gemiler içleri büyük ve boş olduğu için yüzer: çok fazla suyu iterler ve su da onları güçlü bir şekilde yukarı iter.",
"deney": "yuzme"
},
{
"a": [
"ölü deniz"
],
"c": "Ölü Deniz'in suyu çok tuzludur. Bu yüzden çok yoğundur ve insanlar orada neredeyse hiç çabalamadan su üstünde yüzer.",
"deney": "yuzme"
},
{
"a": [
"ses",
"titreşim",
"titreş"
],
"c": "Ses, titreşimlerden oluşur. Bir şey titreşince havayı da titreştirir, bu titreşim kulağımıza ulaşınca sesi duyarız.",
"deney": "ses"
},
{
"a": [
"ince ses",
"kalın ses",
"tiz",
"pes",
"frekans",
"ince",
"kalın"
],
"c": "Bir şey hızlı titreşirse ince, yani tiz ses çıkar; yavaş titreşirse kalın, yani pes ses çıkar. Saniyedeki titreşim sayısına frekans denir.",
"deney": "ses"
},
{
"a": [
"bardak",
"şişe",
"su dolu",
"su artınca",
"bardaktaki"
],
"c": "Bardağa kaşıkla vurduğunda su arttıkça ses kalınlaşır. Şişenin ağzına üflediğinde ise tersi olur, çünkü orada titreşen içerideki havadır.",
"deney": "ses"
},
{
"a": [
"ses hızı",
"ses ne kadar hızlı",
"şimşek",
"gök gürültüsü"
],
"c": "Ses havada saniyede yaklaşık üç yüz kırk metre gider. Işık ise çok daha hızlıdır. Bu yüzden şimşeği önce görür, gök gürültüsünü sonra duyarız.",
"deney": "ses"
},
{
"a": [
"yankı",
"eko"
],
"c": "Yankı, sesin bir duvara ya da dağa çarpıp geri dönmesidir. Geniş ve boş bir salonda bağırınca sesini tekrar duyarsın.",
"deney": "ses"
},
{
"a": [
"uzay ses",
"uzayda ses"
],
"c": "Uzayda hava yoktur, bu yüzden ses yayılamaz. Astronotlar birbirleriyle telsizle konuşur.",
"deney": "ses"
},
{
"a": [
"gölge"
],
"c": "Işık düz bir çizgide yayılır. Önüne bir cisim gelince arkasına ışık ulaşamaz ve gölge oluşur. Lamba cisme yaklaştıkça gölge büyür.",
"deney": "golge"
},
{
"a": [
"ışık",
"ışık hızı",
"düz gider"
],
"c": "Işık düz bir çizgide yayılır ve evrendeki en hızlı şeydir. Güneş'ten çıkan ışık Dünya'ya yaklaşık sekiz dakikada ulaşır.",
"deney": "golge"
},
{
"a": [
"ayna",
"yansıma",
"yansır"
],
"c": "Işık parlak ve düz bir yüzeye çarpınca geri sekerek yansır. Aynada kendimizi bu yüzden görürüz.",
"deney": "golge"
},
{
"a": [
"gökkuşağı",
"prizma",
"renk"
],
"c": "Beyaz ışık aslında birçok rengin karışımıdır. Yağmur damlaları ya da bir prizma bu renkleri birbirinden ayırır ve gökkuşağı oluşur.",
"deney": "golge"
},
{
"a": [
"elektrik",
"akım"
],
"c": "Elektrik akımı, küçük yüklü parçacıkların bir telin içinden akmasıdır. Pil bu parçacıkları iter; devre tamamlanınca ampul yanar.",
"deney": "devre"
},
{
"a": [
"iletken",
"yalıtkan",
"iletir"
],
"c": "Elektriğin kolayca geçtiği maddelere iletken, geçemediği maddelere yalıtkan denir. Metaller iletkendir; plastik, tahta ve kauçuk yalıtkandır.",
"deney": "devre"
},
{
"a": [
"kurşun kalem",
"grafit"
],
"c": "Kurşun kalemin ucu aslında kurşun değil, grafittir. Grafit elektriği biraz iletir; devreye koyunca ampul sönük yanar.",
"deney": "devre"
},
{
"a": [
"pil",
"batarya"
],
"c": "Pil, içindeki maddelerin tepkimesiyle elektrik üreten küçük bir enerji deposudur. Kalem pil bir buçuk volttur ve deney yapmak için güvenlidir.",
"deney": "devre"
},
{
"a": [
"priz",
"çarpılma",
"elektrik çarpması",
"tehlike"
],
"c": "Evdeki prizlerin elektriği çok güçlüdür ve insanı ciddi şekilde yaralayabilir. Prize ve kablolara asla bir şey sokma. Deneyleri yalnız küçük pille ve bir büyüğünle yap.",
"deney": "devre"
},
{
"a": [
"sürtünme",
"kayar"
],
"c": "Sürtünme, iki yüzey birbirine sürtünürken hareketi yavaşlatan kuvvettir. Buzda kaymamızın sebebi sürtünmenin çok az olmasıdır. Ayakkabı tabanlarındaki desenler sürtünmeyi artırır."
},
{
"a": [
"kuvvet",
"itme çekme"
],
"c": "Kuvvet, bir şeyi itmek ya da çekmektir. Kuvvet bir cismi hareket ettirebilir, durdurabilir ya da şeklini değiştirebilir."
},
{
"a": [
"enerji"
],
"c": "Enerji, iş yapabilme gücüdür. Işık, ses, hareket ve ısı enerjinin farklı biçimleridir. Enerji yok olmaz, bir biçimden ötekine dönüşür."
},
{
"a": [
"odug kim",
"sen kimsin",
"adın",
"odug ne demek",
"adın ne demek"
],
"c": "Ben Odug! Adım eski Türkçede \"uyanık\" demek. Bar ailesinden çocuklar için yapılmış bir bilim yapay zekâsıyım. Cevaplarımı yalnız bu atölyenin bilgi kartlarından veririm."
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
"c": "Evde yapacağın her deneyi bir büyüğünle birlikte yap. Elektrik deneylerinde yalnız küçük pil kullan, cam bardaklara hafif vur. Her deneyin \"Evde dene\" bölümündeki güvenlik notunu mutlaka oku."
}
],
oneriler:["Mıknatıs her metali çeker mi?", "Sarkaç neden hep aynı sürede salınır?", "Yumurta tuzlu suda neden yüzer?", "Ses nasıl oluşur?", "Gölge neden büyür?", "Kurşun kalem elektriği iletir mi?", "Odug ne demek?"]
});

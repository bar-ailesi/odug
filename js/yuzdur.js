/* Odug — "Yüzer mi, batar mı?": sürükle-bırak su deneyi.
   Çocuk cismi suya götürür, önce tahminini mühürler, sonra bırakır. Hareket gerçek yoğunluk oranlarıyla hesaplanır:
   cisim, kendi yoğunluğu suyunkinden küçükse yüzer ve o oranda batık kalır. Tuzlu suya geçince içindekiler yeniden hesaplanır.
   Kayıt yalnız bu cihazda. Kod: GPL-3.0-or-later. Metinler ve çizimler: CC BY-NC-SA 4.0. Bar Ailesi. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const azHareket=matchMedia('(prefers-reduced-motion: reduce)').matches,PI2=Math.PI*2,KAYIT='odug.yuzdur.v1';
const oku=()=>{try{const k=JSON.parse(localStorage.getItem(KAYIT))||{};k.b=k.b||{};return k}catch(e){return {b:{}}}};
const yaz=k=>{try{localStorage.setItem(KAYIT,JSON.stringify(k))}catch(e){}};
/* y: yoğunluk (g/cm³, yuvarlak), w/h: sahnedeki boy */
const CISIM=[
 {k:'tas',ad:'Taş',y:2.6,w:58,h:42,n:'Taş, aynı büyüklükteki sudan daha ağırdır. Bu yüzden batar.'},
 {k:'tahta',ad:'Tahta',y:.6,w:84,h:32,n:'Tahta, aynı büyüklükteki sudan daha hafiftir. Bu yüzden yüzer.'},
 {k:'elma',ad:'Elma',y:.8,w:58,h:56,n:'Elmanın içinde minik hava boşlukları vardır. Bu yüzden yüzer.'},
 {k:'para',ad:'Madeni para',y:8,w:38,h:12,n:'Para küçüktür ama metaldir. Metal sudan çok daha ağırdır, para batar.'},
 {k:'buz',ad:'Buz',y:.92,w:50,h:46,n:'Buz sudan birazcık hafiftir. Yüzer ama çoğu suyun altında kalır.'},
 {k:'mantar',ad:'Mantar tıpa',y:.24,w:32,h:42,n:'Mantar tıpanın içi hava dolu minik odacıklarla doludur. Suyun tepesinde durur.'},
 {k:'yumurta',ad:'Çiğ yumurta',y:1.06,w:40,h:50,n:'Yumurta sudan birazcık ağırdır, batar.',t:'Tuzlu su yumurtadan daha ağırdır. Yumurtayı yukarı iter ve yumurta yüzer!'},
 {k:'portakal',ad:'Portakal',y:.87,w:58,h:58,n:'Portakalın kabuğu hava doludur. Can yeleği gibi onu yüzdürür.'},
 {k:'soyulmus',ad:'Soyulmuş portakal',y:1.04,w:50,h:50,n:'Kabuk gidince hava da gitti. Can yeleksiz kalan portakal batar.',t:'Tuzlu su, kabuksuz portakalı bile yukarı iter.'},
 {k:'hamurtop',ad:'Hamur top',y:1.25,w:42,h:42,n:'Hamur top sıkışık ve ağırdır, batar.'},
 {k:'hamurkayik',ad:'Hamur kayık',y:.5,w:92,h:36,n:'Aynı hamur, kayık yapınca yüzer! İçindeki boşluk hava doludur. Dev gemiler de böyle yüzer.'},
 {k:'sise',ad:'Kapalı boş şişe',y:.1,w:36,h:76,n:'Şişenin içi hava dolu. Hava çok hafiftir, şişe yüzer.'}];
const BUL=Object.fromEntries(CISIM.map(c=>[c.k,c]));
const SU=[{ad:'Musluk suyu',y:1,c:['#8fd6f7','#2f8fd0']},{ad:'Çok tuzlu su',y:1.15,c:['#a9e4dd','#3a9c9c']}];
const yuzer=(c,s)=>c.y<SU[s].y;
/* sözler: ekrandaki yazı ile Bar'ın kaydı aynı yerden gelir */
const SOZ={soru:c=>['yz_'+c.k+'_soru',c.ad+': sence yüzer mi, batar mı?'],
 muhur:y=>['yz_muhur_'+(y?'yuzer':'batar'),`Tahminin mühürlendi: ${y?'yüzer':'batar'}. Bakalım haklı çıkacak mısın?`],
 sonuc:(c,s,ok)=>['yz_'+c.k+(s&&c.t?'_tuz':'')+(ok?'_evet':'_hayir'),(ok?'Tahminin tuttu! ':'Harika bir yanılma! ')+(s&&c.t?c.t:c.n)],
 su:(s,L)=>L.length?['yz_su_'+s+'_'+L.map(c=>c.k).join('_'),s?`Suya bol tuz attık. Bak, ${L.map(c=>c.ad.toLocaleLowerCase('tr')).join(' ve ')} yukarı çıkıyor!`:`Musluk suyuna döndük. ${L.map((c,i)=>i?c.ad.toLocaleLowerCase('tr'):c.ad).join(' ve ')} yine batıyor.`]:s?['yz_tuz','Suya bol tuz attık. Çiğ yumurtayı bir dene!']:['yz_musluk','Musluk suyuna döndük.'],
 bos:['yz_bos','Su boşaldı. Yeni bir şey seç!']};
const DEGISEN=CISIM.filter(c=>yuzer(c,0)!==yuzer(c,1));
Odug.yuzdurCumleler=()=>[SOZ.bos,SOZ.muhur(1),SOZ.muhur(0)].concat(CISIM.map(SOZ.soru),CISIM.flatMap(c=>[0,1].flatMap(s=>s&&!c.t?[]:[SOZ.sonuc(c,s,1),SOZ.sonuc(c,s,0)])),[0,1].flatMap(s=>[[],[DEGISEN[0]],[DEGISEN[1]],DEGISEN].map(L=>SOZ.su(s,L))));

/* ---------- çizimler: (0,0) orta nokta ---------- */
const el=(X,x,y,a,b,c,r)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,a,b,r||0,0,PI2);X.fill()};
const yol=(X,c,f)=>{X.fillStyle=c;X.beginPath();f();X.closePath();X.fill()};
const CIZ={
 tas(X,w,h){yol(X,'#7d8496',()=>{X.moveTo(-w/2,h*.2);X.quadraticCurveTo(-w*.48,-h*.35,-w*.1,-h/2);X.quadraticCurveTo(w*.35,-h*.5,w/2,h*.05);X.quadraticCurveTo(w*.45,h/2,0,h/2);X.quadraticCurveTo(-w*.42,h/2,-w/2,h*.2)});yol(X,'#a3aabc',()=>{X.moveTo(-w*.36,-h*.02);X.quadraticCurveTo(-w*.1,-h*.46,w*.22,-h*.3);X.quadraticCurveTo(-w*.02,-h*.18,-w*.36,-h*.02)});el(X,w*.15,h*.15,4,2.6,'#666d80');el(X,-w*.16,h*.24,3,2,'#666d80')},
 tahta(X,w,h){X.fillStyle='#c98b4a';X.beginPath();X.roundRect(-w/2,-h/2,w,h,5);X.fill();X.fillStyle='#e0a765';X.fillRect(-w/2+3,-h/2+2,w-6,h*.26);X.strokeStyle='#9c6530';X.lineWidth=2;for(const y of [-.02,.24]){X.beginPath();X.moveTo(-w*.42,h*y);X.bezierCurveTo(-w*.1,h*(y-.12),w*.1,h*(y+.12),w*.42,h*y);X.stroke()}},
 elma(X,w,h){el(X,-w*.17,h*.06,w*.33,h*.43,'#d9363e');el(X,w*.17,h*.06,w*.33,h*.43,'#c42a35');el(X,-w*.22,-h*.08,w*.1,h*.15,'#ff8d8d',.4);X.strokeStyle='#6b4423';X.lineWidth=4;X.lineCap='round';X.beginPath();X.moveTo(0,-h*.28);X.quadraticCurveTo(1,-h*.42,5,-h*.5);X.stroke();el(X,w*.2,-h*.42,w*.16,h*.07,'#4fae57',-.4)},
 para(X,w,h){el(X,0,h*.14,w/2,h*.42,'#a97a1e');el(X,0,-h*.12,w/2,h*.4,'#f0c24b');el(X,0,-h*.12,w*.36,h*.24,'#d9a632')},
 buz(X,w,h){X.globalAlpha=.86;X.fillStyle='#d4f1ff';X.beginPath();X.roundRect(-w/2,-h/2,w,h,9);X.fill();X.strokeStyle='#8cc9ea';X.lineWidth=2.5;X.stroke();X.globalAlpha=1;yol(X,'#ffffff',()=>{X.moveTo(-w*.34,-h*.3);X.lineTo(-w*.02,-h*.34);X.lineTo(-w*.32,h*.02)});el(X,w*.16,h*.14,4,4,'#fff');el(X,w*.02,h*.26,2.5,2.5,'#fff')},
 mantar(X,w,h){yol(X,'#cf9f6b',()=>{X.moveTo(-w/2,-h/2);X.lineTo(w/2,-h/2);X.lineTo(w*.4,h/2);X.lineTo(-w*.4,h/2)});el(X,0,-h/2,w/2,5,'#e6bf90');for(const [a,b] of [[-.2,-.1],[.18,.02],[-.05,.24],[.2,.3],[-.22,.36]])el(X,a*w,b*h,2.2,1.6,'#8f6235')},
 yumurta(X,w,h){el(X,0,h*.06,w/2,h*.44,'#e9cfa9');el(X,0,-h*.08,w*.4,h*.42,'#e9cfa9');el(X,-w*.14,-h*.16,w*.13,h*.17,'#fff4df',.3)},
 portakal(X,w,h){el(X,0,0,w/2,h/2,'#f08a1d');el(X,-w*.16,-h*.18,w*.16,h*.12,'#ffc06e',-.5);for(const [a,b] of [[.1,.1],[.24,-.1],[-.06,.28],[-.26,.12],[.22,.26]])el(X,a*w,b*h,1.8,1.8,'#c96b0b');el(X,3,-h*.44,5,3,'#4fae57')},
 soyulmus(X,w,h){el(X,0,0,w/2,h/2,'#ffb04a');X.strokeStyle='#ffe0ad';X.lineWidth=3;for(const a of [-.62,0,.62]){X.beginPath();X.ellipse(0,0,Math.abs(a)*w*.42+.1,h*.47,0,a<0?Math.PI/2:-Math.PI/2,a<0?Math.PI*1.5:Math.PI/2);X.stroke()}el(X,0,-h*.44,6,4,'#fff0d2')},
 hamurtop(X,w,h){el(X,0,0,w/2,h/2,'#9a6bdc');el(X,-w*.15,-h*.17,w*.17,h*.12,'#c5a5f2',-.5);X.strokeStyle='#7d4fc0';X.lineWidth=2;X.beginPath();X.arc(w*.1,h*.08,w*.18,.2,1.6);X.stroke()},
 hamurkayik(X,w,h){yol(X,'#9a6bdc',()=>{X.moveTo(-w/2,-h/2);X.quadraticCurveTo(-w*.4,h/2,-w*.12,h/2);X.lineTo(w*.12,h/2);X.quadraticCurveTo(w*.4,h/2,w/2,-h/2);X.quadraticCurveTo(0,-h*.12,-w/2,-h/2)});yol(X,'#7d4fc0',()=>{X.moveTo(-w/2,-h/2);X.quadraticCurveTo(0,-h*.12,w/2,-h/2);X.quadraticCurveTo(0,-h*.34,-w/2,-h/2)})},
 sise(X,w,h){X.globalAlpha=.72;X.fillStyle='#bfe9f7';X.beginPath();X.roundRect(-w/2,-h*.24,w,h*.74,9);X.fill();yol(X,'#bfe9f7',()=>{X.moveTo(-w/2,-h*.16);X.lineTo(-w*.17,-h*.38);X.lineTo(w*.17,-h*.38);X.lineTo(w/2,-h*.16)});X.globalAlpha=1;X.strokeStyle='#5aa9c8';X.lineWidth=2;X.beginPath();X.roundRect(-w/2,-h*.24,w,h*.74,9);X.stroke();X.fillStyle='#e5484d';X.beginPath();X.roundRect(-w*.24,-h/2,w*.48,h*.14,3);X.fill();X.fillStyle='#fff';X.fillRect(-w*.3,-h*.1,5,h*.42)}};

/* ---------- ekran ---------- */
function ekran(){document.title='Yüzer mi, batar mı? · Odug';Odug.sonYaz({h:'#/yuzdur',ad:'Yüzer mi, batar mı?'});let K=oku(),su=0,secili=null,bekle=false,icerde=[],damla=[],anim=0,son=0,W=0,H=0,ol=1,duzey=0;
 Odug.ekran(`<div class="w yz-sayfa"><div class="pbas"><h1>Yüzer mi, batar mı?</h1></div>
 <div class="yz-iki"><div><div class="yz-sahne"><canvas id="yzCv" role="img" aria-label="Su dolu büyük akvaryum"></canvas>
   <div class="yz-soru" id="yzSoru" hidden><b id="yzSoruYazi"></b><div><button type="button" class="yz-y" data-t="1"><svg viewBox="0 0 44 30" aria-hidden="true"><path d="M2 17q5-5 10 0t10 0 10 0 10 0V30H2Z" fill="#9fdcf5"/><circle cx="22" cy="12" r="8" fill="#ffb020"/></svg>Yüzer</button><button type="button" class="yz-b" data-t="0"><svg viewBox="0 0 44 30" aria-hidden="true"><path d="M2 5q5-5 10 0t10 0 10 0 10 0V30H2Z" fill="#9fdcf5"/><circle cx="22" cy="21" r="8" fill="#ffb020"/></svg>Batar</button></div></div></div>
  <div class="yz-raf" id="yzRaf" aria-label="Cisimler">${CISIM.map(c=>`<button type="button" data-k="${c.k}"><canvas></canvas><span>${esc(c.ad)}</span></button>`).join('')}</div></div>
 <div class="pan yz-pan"><div class="esl"><span class="esl-yuz" id="yzYuz">${Odug.YUZ(72)}</span><div class="sonuc" id="yzNot" aria-live="polite">Bir şey seç ve suya sürükle. İstersen yalnız dokun.</div></div>
  <h3>Hangi su?</h3><div class="cips" id="yzSu">${SU.map((s,i)=>`<button type="button" data-i="${i}" class="${i?'':'on'}" aria-pressed="${!i}">${s.ad}</button>`).join('')}</div>
  <div class="yz-tablo"><div><h3>Yüzenler</h3><ul id="yzYuzen"></ul></div><div><h3>Batanlar</h3><ul id="yzBatan"></ul></div></div>
  <p class="yz-say" id="yzSay"></p><button type="button" class="dugme" id="yzBos">Hepsini sudan çıkar</button></div></div>
 <p class="kay">Yoğunluklar yuvarlak ortalama değerlerdir. Elma, yumurta ve taş gerçekte çeşidine göre biraz değişir. Evde denerken bir büyüğün yanında olsun, sonunda ellerini yıka.</p>
 <div class="sorkart">${Odug.YUZ(56)}<div><b>Yumurtayı gerçekten yüzdürmek ister misin?</b><p>Fizik Atölyesi'nde bu deneyin evde nasıl yapılacağı var.</p></div><a class="dugme ana" href="#/fizik/yuzme">Deneye git</a></div></div>`,()=>{cancelAnimationFrame(anim);ro.disconnect();Odug.sus&&Odug.sus();removeEventListener('pointermove',tasi);removeEventListener('pointerup',birak);removeEventListener('pointercancel',birak);golge&&golge.remove()});
 const cv=$('yzCv'),X=cv.getContext('2d');let golge=null,tut=null;
 const yuz=t=>{const y=$('yzYuz');if(y)y.innerHTML=Odug.YUZ(72,undefined,t)};
 const de=([id,m],t)=>{$('yzNot').textContent=m;yuz(t);Odug.soyle&&id&&Odug.soyle([[id,m]])};
 for(const b of $('yzRaf').children){const c=BUL[b.dataset.k],q=b.querySelector('canvas'),o=2;q.width=120*o;q.height=88*o;const x=q.getContext('2d');x.scale(o,o);x.translate(60,46);CIZ[c.k](x,c.w,c.h)}
 const suUst=()=>H*.36-duzey,taban=()=>H-20;
 function boyutla(){const r=cv.getBoundingClientRect();if(!r.width)return;const eW=W;W=r.width;H=r.height;ol=Math.max(.72,Math.min(1.15,W/560));const o=Math.min(2,devicePixelRatio||1);cv.width=W*o;cv.height=H*o;X.setTransform(o,0,0,o,0,0);if(eW)icerde.forEach(z=>{z.x*=W/eW});ciz()}
 function fizik(dt){const y0=suUst(),t0=taban(),yo=SU[su].y;
  for(const z of icerde){const h=z.c.h*ol,ust=z.y-h/2,bat=Math.max(0,Math.min(1,(z.y+h/2-y0)/h));
   if(z.asili)continue;
   if(!z.girdi&&bat>0){z.girdi=1;if(!azHareket)for(let i=0;i<16;i++)damla.push({x:z.x+(Math.random()-.5)*z.c.w,y:y0,vx:(Math.random()-.5)*190,vy:-90-Math.random()*230,r:2+Math.random()*4})}
   const f=(z.c.y-yo*bat)/(z.c.y+.6*yo*bat),a=620*f/(Math.abs(f)+.1);z.v+=a*dt;z.v*=Math.exp(-(bat>0?3.4:.1)*dt);z.v=Math.max(-420,Math.min(620,z.v));z.y+=z.v*dt;
   if(z.y+h/2>t0){z.y=t0-h/2;z.v=z.v>60?-z.v*.18:0}
   if(ust<-h)z.y=-h/2}
  /* üst üste binenleri yana aç */
  for(let i=0;i<icerde.length;i++)for(let j=i+1;j<icerde.length;j++){const a=icerde[i],b=icerde[j];if(a.asili||b.asili)continue;const mx=(a.c.w+b.c.w)/2*ol*.92,my=(a.c.h+b.c.h)/2*ol*.8,dx=b.x-a.x;if(Math.abs(dx)<mx&&Math.abs(b.y-a.y)<my){const q=(mx-Math.abs(dx))*Math.min(1,dt*7)/2*(dx>=0?1:-1);a.x-=q;b.x+=q}}
  for(const z of icerde){const s=z.c.w*ol/2+14;z.x=Math.max(s,Math.min(W-s,z.x))}
  for(const d of damla){d.vy+=700*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}damla=damla.filter(d=>d.y<y0+6);
  const hed=icerde.reduce((t,z)=>t+(z.asili?0:z.c.w*z.c.h*ol*ol*Math.min(1,z.c.y/yo)*.8),0)/Math.max(1,W);duzey+=(Math.min(H*.1,hed)-duzey)*Math.min(1,dt*3)}
 function ciz(){if(!W)return;const t=performance.now()/1000,y0=suUst(),S=SU[su];X.clearRect(0,0,W,H);
  X.fillStyle='#fdf3d9';X.fillRect(0,0,W,H);X.fillStyle='#f7e4b5';X.beginPath();X.arc(W*.84,H*.16,H*.13,0,PI2);X.fill();
  const dl=(x,k)=>y0+(azHareket?0:Math.sin(x*.022+t*1.7+k)*3.4+Math.sin(x*.051-t*2.1)*1.6);
  const bir=z=>{const h=z.c.h*ol;X.save();X.translate(z.x,z.asili?H*.17+(azHareket?0:Math.sin(t*3)*3):z.y);if(!z.asili&&z.y-h/2<y0&&yuzer(z.c,su)&&!azHareket)X.rotate(Math.sin(t*1.6+z.f)*.055);X.scale(ol,ol);CIZ[z.c.k](X,z.c.w,z.c.h);X.restore()};
  X.fillStyle=S.c[0];X.globalAlpha=.55;X.beginPath();X.moveTo(0,H);for(let x=0;x<=W+10;x+=10)X.lineTo(x,dl(x,2)-5);X.lineTo(W,H);X.fill();X.globalAlpha=1;
  for(const z of icerde)bir(z);
  const g=X.createLinearGradient(0,y0,0,H);g.addColorStop(0,S.c[0]);g.addColorStop(1,S.c[1]);X.fillStyle=g;X.globalAlpha=.42;X.beginPath();X.moveTo(0,H);for(let x=0;x<=W+10;x+=10)X.lineTo(x,dl(x,0));X.lineTo(W,H);X.fill();X.globalAlpha=1;
  X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=3;X.beginPath();for(let x=0;x<=W+10;x+=10)x?X.lineTo(x,dl(x,0)):X.moveTo(x,dl(x,0));X.stroke();
  if(su)for(let i=0;i<70;i++){X.fillStyle='rgba(255,255,255,.65)';X.fillRect((i*97.3)%W,y0+14+(i*53.7+(azHareket?0:t*5))%Math.max(1,H-y0-30),2.4,2.4)}
  X.fillStyle='#e2c58b';X.beginPath();X.moveTo(0,H);X.lineTo(0,taban()+4);for(let x=0;x<=W+20;x+=20)X.lineTo(x,taban()+3+Math.sin(x*.05)*3);X.lineTo(W,H);X.fill();
  for(const z of icerde)if(!z.asili&&z.y+z.c.h*ol/2>taban()-1){X.save();X.translate(z.x,z.y);X.scale(ol,ol);X.globalAlpha=.75;CIZ[z.c.k](X,z.c.w,z.c.h);X.restore()}
  X.fillStyle='#d9f2ff';for(const d of damla){X.beginPath();X.arc(d.x,d.y,d.r,0,PI2);X.fill()}}
 function dongu(n){const dt=Math.min(.04,(n-son)/1000||0);son=n;for(let i=0;i<4;i++)fizik(dt/4);ciz();anim=requestAnimationFrame(dongu)}
 function tablo(){const iki=[[],[]];for(const c of CISIM)if((K.b[c.k]||{})[su]!==undefined)iki[yuzer(c,su)?0:1].push(c.ad);const li=a=>a.length?a.map(x=>`<li>${esc(x)}</li>`).join(''):'<li class="yok">Henüz yok</li>';$('yzYuzen').innerHTML=li(iki[0]);$('yzBatan').innerHTML=li(iki[1]);
  const n=CISIM.filter(c=>Object.keys(K.b[c.k]||{}).length).length;$('yzSay').textContent=n>=CISIM.length?'Hepsini denedin! Sen bir su bilginisin.':`${n} / ${CISIM.length} cismi denedin`;
  for(const b of $('yzRaf').children)b.classList.toggle('suda',icerde.some(z=>z.c.k===b.dataset.k))}
 function sonuc(z){const c=z.c,y=yuzer(c,su),ok=z.tah===y;K.b[c.k]=K.b[c.k]||{};K.b[c.k][su]=ok?1:0;yaz(K);tablo();
  de(SOZ.sonuc(c,su,ok),ok?'sevinc':'saskin')}
 function getir(k,x){if(bekle){const z=icerde.find(q=>q.asili);if(z){icerde.splice(icerde.indexOf(z),1)}}
  const v=icerde.findIndex(z=>z.c.k===k);if(v>=0)icerde.splice(v,1);
  const c=BUL[k],z={c,x:x===undefined?W/2:x,y:H*.17,v:0,f:Math.random()*6,asili:1};icerde.push(z);bekle=true;$('yzSoruYazi').textContent=c.ad+' ne yapacak?';$('yzSoru').hidden=false;tablo();
  de(SOZ.soru(c),'merak');if(azHareket)ciz();$('yzSoru').querySelector('button').focus({preventScroll:true})}
 $('yzSoru').onclick=e=>{const b=e.target.closest('button');if(!b)return;const z=icerde.find(q=>q.asili);if(!z)return;z.tah=b.dataset.t==='1';z.asili=0;z.y=H*.17;bekle=false;$('yzSoru').hidden=true;
  de(SOZ.muhur(z.tah),'merak');
  if(azHareket){for(let i=0;i<900;i++)fizik(.016);ciz()}const s=su;setTimeout(()=>{if($('yzNot')&&icerde.includes(z)&&s===su)sonuc(z)},azHareket?500:2600)};
 $('yzSu').onclick=e=>{const b=e.target.closest('button');if(!b||+b.dataset.i===su)return;su=+b.dataset.i;for(const x of $('yzSu').children){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)}
  for(const z of icerde)if(!z.asili){const b=K.b[z.c.k]=K.b[z.c.k]||{};if(b[su]===undefined)b[su]=2}yaz(K);
  const deg=icerde.filter(z=>!z.asili&&yuzer(z.c,0)!==yuzer(z.c,1));if(azHareket){for(let i=0;i<900;i++)fizik(.016);ciz()}tablo();
  de(SOZ.su(su,DEGISEN.filter(c=>deg.some(z=>z.c===c))),deg.length?'saskin':undefined)};
 $('yzBos').onclick=()=>{icerde=[];bekle=false;$('yzSoru').hidden=true;tablo();de(SOZ.bos);if(azHareket)ciz()};
 /* sürükleme: parmak kımıldarsa taşır, kımıldamazsa dokunma sayılır */
 function tasi(e){if(!tut||e.pointerId!==tut.id)return;if(!golge){if(Math.hypot(e.clientX-tut.x,e.clientY-tut.y)<7)return;const c=BUL[tut.k];golge=document.createElement('canvas');golge.className='yz-golge';golge.width=240;golge.height=176;const x=golge.getContext('2d');x.scale(2,2);x.translate(60,46);CIZ[c.k](x,c.w,c.h);document.body.appendChild(golge)}
  golge.style.transform=`translate(${e.clientX-60}px,${e.clientY-46}px)`}
 function birak(e){if(!tut||e.pointerId!==tut.id)return;const k=tut.k;tut=null;if(!golge)return;golge.remove();golge=null;atla=true;setTimeout(()=>atla=false,60);const r=cv.getBoundingClientRect();if(e.type!=='pointercancel'&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top-30&&e.clientY<r.bottom)getir(k,e.clientX-r.left)}
 let atla=false;$('yzRaf').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||e.button)return;tut={k:b.dataset.k,x:e.clientX,y:e.clientY,id:e.pointerId};if(e.target.hasPointerCapture&&e.target.hasPointerCapture(e.pointerId))e.target.releasePointerCapture(e.pointerId)});
 $('yzRaf').onclick=e=>{const b=e.target.closest('button');if(!b||atla)return;getir(b.dataset.k);const r=cv.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.5)cv.scrollIntoView({behavior:azHareket?'auto':'smooth',block:'center'})};
 addEventListener('pointermove',tasi);addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
 const ro=new ResizeObserver(boyutla);ro.observe(cv);boyutla();tablo();Odug.sesEk&&Odug.sesEk('ses/yeni_sesler.js');
 if(!azHareket)anim=requestAnimationFrame(n=>{son=n;dongu(n)});
 }
const mini=()=>`<div class="yz-mini" aria-hidden="true"><i></i><i></i><i></i></div>`;
Odug.rotaEkle('yuzdur',ekran);
Odug.anaKartEkle(`<a class="pk yz-kart" style="--r:#2f8fd0" href="#/yuzdur"><span class="etiket">Sürükle, bırak, gör</span><h2>Yüzer mi, batar mı?</h2><p>12 cismi suya bırak. Önce sen tahmin et!</p>${mini()}</a>`);
Odug.paketKartEkle('fizik',`<a class="sorkart yz-pkart" href="#/yuzdur">${mini()}<div><b>Yüzer mi, batar mı?</b><p>Taşı, elmayı, buzu suya sürükle. Suya tuz atınca ne değişiyor?</p></div><span class="dugme ana">Dene</span></a>`);
})();

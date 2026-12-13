/* Odug — "Orman altındaki internet": mantar ağı (mikoriza) keşif sayfası.
   Fikir: Ahmet'in gösterdiği parlayan ağ sitesi. Bilgiler okul düzeyinde ve doğrulanmış olanlarla sınırlı;
   tartışmalı kısım (ağaçlar ağ üzerinden birbirine besin/uyarı gönderir mi) açıkça "hâlâ araştırılıyor" diye söylenir.
   Kod: GPL-3.0-or-later. Metinler: CC BY-NC-SA 4.0. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const azHareket=matchMedia('(prefers-reduced-motion: reduce)').matches;

const ADIMLAR=[
 {id:'ag_1',ad:'Toprağın altına bak',goster:{},metin:'Ormanın altında gözle göremediğimiz bir ağ var. Mantarların incecik iplikleri toprağın içinde yayılır ve ağaçların köklerine sarılır.'},
 {id:'ag_2',ad:'Ağaç şeker verir',goster:{seker:1},metin:'Ağaç, yapraklarında güneş ışığıyla şeker yapar. Bu şekerin bir kısmını köklerinden mantara verir. Turuncu noktalar şekeri gösteriyor.'},
 {id:'ag_3',ad:'Mantar su ve mineral verir',goster:{su:1},metin:'Mantar iplikleri toprağın her yerine uzanır. Suyu ve mineralleri toplayıp ağacın köklerine taşır. Mavi noktalar onları gösteriyor.'},
 {id:'ag_4',ad:'İkisi de kazanır',goster:{seker:1,su:1,parla:1},metin:'Ağaç şeker verir, mantar su ve mineral getirir. İkisi de kazanır. Ağaç kökü ile mantarın bu ortaklığına mikoriza denir. Bu iplikler saç telinden bile incedir.'},
 {id:'ag_5',ad:'Hâlâ araştırılıyor',goster:{seker:1,su:1,soru:1},metin:'Bazı bilim insanları ağaçların bu ağ üzerinden birbirine besin ya da uyarı gönderebildiğini düşünüyor. Bazıları bunun henüz kanıtlanmadığını söylüyor. Bilim böyle ilerler: soru sorar, dener, tartışır.'},
 {id:'ag_6',ad:'Sıra sende',goster:{seker:1,su:1},metin:'Bakalım ne öğrendin? Aşağıdaki iki soruyu cevapla.',soru:true}];
const SORULAR=[
 {id:'ag_s1',soru:'Ağaç mantara ne verir?',sec:['Şeker','Taş','Işık'],dogru:0,evet:'Doğru! Ağaç, güneşle yaptığı şekerin bir kısmını mantara verir.',hayir:'Bir daha düşün: ağaç yapraklarında güneşle ne yapıyordu?'},
 {id:'ag_s2',soru:'Mantar ağaca ne getirir?',sec:['Şeker','Su ve mineral','Yaprak'],dogru:1,evet:'Harika! Mantar iplikleri topraktan su ve mineral toplayıp ağaca getirir.',hayir:'Bir daha düşün: mavi noktalar neyi taşıyordu?'}];

/* ---------- sahne ---------- */
function sahneKur(cv){
 const X=cv.getContext('2d');let W=0,H=0,oran=1,anim=null,t0=performance.now();
 let secili=-1,goster={},rastgele=1;
 const R=()=>{rastgele=(rastgele*16807)%2147483647;return (rastgele-1)/2147483646};
 let agaclar=[],kokler=[],dugum=[],kenar=[],parca=[],mantarlar=[],yildiz=[];
 function kur(){
  rastgele=7;const zemin=H*0.34;
  agaclar=[0.14,0.37,0.63,0.86].map((x,i)=>({x:x*W,y:zemin,h:H*(0.16+0.06*((i*7)%3)/2),r:Math.min(W,H)*(0.055+0.012*(i%2)),fidan:i===2}));
  agaclar[2].h=H*0.09;agaclar[2].r*=0.6;
  kokler=[];dugum=[];kenar=[];
  agaclar.forEach((a,ai)=>{const n=4;for(let k=0;k<n;k++){const aci=(-0.85+k*(1.7/(n-1)))+(R()-.5)*.3;const boy=H*(0.12+R()*0.12)*(a.fidan?0.6:1);
   const ux=a.x+Math.sin(aci)*boy,uy=a.y+Math.cos(aci)*boy;kokler.push({a:ai,x0:a.x,y0:a.y,x1:ux,y1:uy,cx:a.x+Math.sin(aci)*boy*0.4+(R()-.5)*20,cy:a.y+boy*0.6});
   dugum.push({x:ux,y:uy,agac:ai,d:Infinity})}});
  const ekst=Math.round(26+W/40);for(let i=0;i<ekst;i++)dugum.push({x:W*(0.04+R()*0.92),y:zemin+H*(0.08+R()*0.58),agac:-1,d:Infinity});
  /* yakın düğümleri bağla */
  for(let i=0;i<dugum.length;i++){const yak=dugum.map((d,j)=>[j,Math.hypot(d.x-dugum[i].x,(d.y-dugum[i].y)*1.3)]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]).slice(0,3);
   for(const [j,m] of yak){if(m>W*0.26)continue;if(kenar.some(e=>(e.a===i&&e.b===j)||(e.a===j&&e.b===i)))continue;
    const mx=(dugum[i].x+dugum[j].x)/2+(R()-.5)*m*0.5,my=(dugum[i].y+dugum[j].y)/2+(R()-.5)*m*0.4;kenar.push({a:i,b:j,cx:mx,cy:my,boy:m})}}
  /* büyüme sırası: ilk ağaçtan yayılan mesafe */
  dugum.forEach(d=>{if(d.agac===0)d.d=0});
  for(let tur=0;tur<60;tur++){let deg=false;for(const e of kenar){const A=dugum[e.a],B=dugum[e.b];
   if(A.d+e.boy<B.d){B.d=A.d+e.boy;deg=true}if(B.d+e.boy<A.d){A.d=B.d+e.boy;deg=true}}if(!deg)break}
  const enUzak=Math.max(...dugum.map(d=>isFinite(d.d)?d.d:0))||1;dugum.forEach(d=>{if(!isFinite(d.d))d.d=enUzak;d.d/=enUzak});
  kenar.forEach(e=>{e.bas=Math.min(dugum[e.a].d,dugum[e.b].d)});
  parca=[];for(let i=0;i<90;i++)parca.push({e:Math.floor(R()*kenar.length),u:R(),hiz:0.12+R()*0.18,tur:i%2?'su':'seker'});
  mantarlar=[0.26,0.5,0.74,0.95].map(x=>({x:x*W,y:zemin}));
  yildiz=Array.from({length:50},()=>({x:R()*W,y:R()*zemin*0.85,f:R()*6.28}));
 }
 function boyutla(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;oran=Math.min(2,devicePixelRatio||1);cv.width=W*oran;cv.height=H*oran;X.setTransform(oran,0,0,oran,0,0);kur()}
 const egri=(x0,y0,cx,cy,x1,y1,u)=>{const a=1-u;return [a*a*x0+2*a*u*cx+u*u*x1,a*a*y0+2*a*u*cy+u*u*y1]};
 function ciz(){const t=(performance.now()-t0)/1000,zemin=H*0.34,buyu=azHareket?1:Math.min(1,t/6);
  X.globalCompositeOperation='source-over';
  const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1730');g.addColorStop(0.34,'#10223a');g.addColorStop(0.345,'#1a120c');g.addColorStop(1,'#07090c');X.fillStyle=g;X.fillRect(0,0,W,H);
  for(const s of yildiz){X.fillStyle=`rgba(200,225,255,${0.25+0.25*Math.sin(t+s.f)})`;X.fillRect(s.x,s.y,1.4,1.4)}
  /* toprak dokusu */
  X.fillStyle='rgba(120,80,40,.08)';for(let i=0;i<40;i++){const x=(i*97)%W,y=zemin+((i*53)%Math.max(1,H-zemin));X.beginPath();X.arc(x,y,2+(i%3),0,6.28);X.fill()}
  X.globalCompositeOperation='lighter';
  /* kökler */
  for(const k of kokler){const sec=secili===k.a;X.strokeStyle=sec?'rgba(255,190,110,.75)':'rgba(255,170,90,.35)';X.lineWidth=sec?3:2;X.beginPath();X.moveTo(k.x0,k.y0);X.quadraticCurveTo(k.cx,k.cy,k.x1,k.y1);X.stroke()}
  /* mantar iplikleri */
  const parla=goster.parla?0.5+0.5*Math.sin(t*3):0;
  for(const e of kenar){const p=Math.max(0,Math.min(1,(buyu-e.bas*0.8)/0.25));if(p<=0)continue;const A=dugum[e.a],B=dugum[e.b];
   const bag=secili>=0&&(A.agac===secili||B.agac===secili);
   X.beginPath();X.moveTo(A.x,A.y);const n=12;for(let i=1;i<=Math.ceil(n*p);i++){const [x,y]=egri(A.x,A.y,e.cx,e.cy,B.x,B.y,Math.min(p,i/n));X.lineTo(x,y)}
   X.strokeStyle=`rgba(90,255,210,${0.10+parla*0.12+(bag?0.18:0)})`;X.lineWidth=6;X.stroke();
   X.strokeStyle=`rgba(190,255,240,${0.55+parla*0.3+(bag?0.3:0)})`;X.lineWidth=1.2;X.stroke()}
  for(const d of dugum){const p=Math.max(0,Math.min(1,(buyu-d.d*0.8)/0.2));if(p<=0)continue;X.fillStyle=`rgba(160,255,230,${0.5*p})`;X.beginPath();X.arc(d.x,d.y,2.2,0,6.28);X.fill()}
  /* akan parçacıklar */
  if(buyu>=1){for(const q of parca){if(!goster[q.tur])continue;const e=kenar[q.e];if(!e)continue;q.u+=q.hiz/60;if(q.u>1){q.u=0;q.e=Math.floor(Math.random()*kenar.length)}
   const A=dugum[e.a],B=dugum[e.b];const yon=(q.tur==='seker')===(A.d<=B.d);const u=yon?q.u:1-q.u;const [x,y]=egri(A.x,A.y,e.cx,e.cy,B.x,B.y,u);
   const r=q.tur==='seker'?[255,170,60]:[90,170,255];const gr=X.createRadialGradient(x,y,0,x,y,7);gr.addColorStop(0,`rgba(${r},.95)`);gr.addColorStop(1,`rgba(${r},0)`);X.fillStyle=gr;X.beginPath();X.arc(x,y,7,0,6.28);X.fill()}
   /* kökün içinde yukarı-aşağı akış */
   for(const k of kokler){for(let i=0;i<2;i++){const u=((t*0.35+i*0.5+k.a*0.13)%1);
    if(goster.seker){const [x,y]=egri(k.x0,k.y0,k.cx,k.cy,k.x1,k.y1,u);X.fillStyle='rgba(255,170,60,.8)';X.beginPath();X.arc(x,y,2.6,0,6.28);X.fill()}
    if(goster.su){const [x,y]=egri(k.x0,k.y0,k.cx,k.cy,k.x1,k.y1,1-u);X.fillStyle='rgba(90,170,255,.85)';X.beginPath();X.arc(x,y,2.6,0,6.28);X.fill()}}}}
  /* soru işareti: ağaçtan ağaca? */
  if(goster.soru){X.font='700 22px "Baloo 2",sans-serif';X.textAlign='center';for(let i=0;i<agaclar.length-1;i++){const a=agaclar[i],b=agaclar[i+1];const x=(a.x+b.x)/2,y=zemin+H*0.3+Math.sin(t*2+i)*6;
   X.setLineDash([6,8]);X.strokeStyle='rgba(200,150,255,.5)';X.lineWidth=2;X.beginPath();X.moveTo(a.x,zemin+H*0.12);X.quadraticCurveTo(x,y+30,b.x,zemin+H*0.12);X.stroke();X.setLineDash([]);
   X.fillStyle='rgba(220,180,255,.95)';X.fillText('?',x,y+4)}}
  /* ağaçlar */
  agaclar.forEach((a,i)=>{const sec=secili===i;const sal=azHareket?0:Math.sin(t*0.8+i)*2;
   X.strokeStyle=sec?'rgba(160,255,140,.95)':'rgba(120,230,120,.6)';X.lineWidth=sec?3:2;
   X.beginPath();X.moveTo(a.x-a.r*0.12,a.y);X.lineTo(a.x-a.r*0.08,a.y-a.h);X.moveTo(a.x+a.r*0.12,a.y);X.lineTo(a.x+a.r*0.08,a.y-a.h);X.stroke();
   for(const [dx,dy,rr] of [[0,-1,1],[-0.6,-0.55,0.75],[0.6,-0.55,0.75]]){const cx=a.x+dx*a.r+sal,cy=a.y-a.h+dy*a.r*0.6;
    const gr=X.createRadialGradient(cx,cy,0,cx,cy,a.r*rr*1.4);gr.addColorStop(0,`rgba(80,220,120,${sec?.35:.22})`);gr.addColorStop(1,'rgba(80,220,120,0)');X.fillStyle=gr;X.beginPath();X.arc(cx,cy,a.r*rr*1.4,0,6.28);X.fill();
    X.beginPath();X.arc(cx,cy,a.r*rr,0,6.28);X.stroke()}
   if(goster.seker&&buyu>=1){for(let k=0;k<3;k++){const u=((t*0.4+k/3+i*0.2)%1);X.fillStyle='rgba(255,170,60,.85)';X.beginPath();X.arc(a.x,a.y-a.h+u*a.h,2.4,0,6.28);X.fill()}}});
  /* zemin çizgisi ve mantar şapkaları */
  X.strokeStyle='rgba(150,255,190,.35)';X.lineWidth=1.5;X.beginPath();X.moveTo(0,zemin);X.lineTo(W,zemin);X.stroke();
  for(const m of mantarlar){if(buyu<0.7)continue;X.strokeStyle='rgba(255,120,140,.8)';X.lineWidth=2;X.beginPath();X.moveTo(m.x,m.y);X.lineTo(m.x,m.y-9);X.stroke();X.beginPath();X.arc(m.x,m.y-9,7,Math.PI,0);X.stroke()}
  X.globalCompositeOperation='source-over';
  if(!azHareket)anim=requestAnimationFrame(ciz)}
 function tikla(ev){const r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
  let en=-1,em=1e9;agaclar.forEach((a,i)=>{const m=Math.hypot(x-a.x,(y-(a.y-a.h*0.6))*0.7);if(m<em){em=m;en=i}});
  if(em<Math.min(W,H)*0.16||y<H*0.34){secili=en;const bag=kenar.filter(e=>dugum[e.a].agac===en||dugum[e.b].agac===en).length;
   return {tur:'agac',bag,fidan:agaclar[en].fidan}}
  secili=-1;return {tur:'toprak'}}
 addEventListener('resize',boyutla);boyutla();if(azHareket)ciz();else anim=requestAnimationFrame(ciz);
 return {goster(g){goster=g;if(azHareket)ciz()},tikla,dur(){cancelAnimationFrame(anim);removeEventListener('resize',boyutla)},boyutla};
}

/* ---------- ekran ---------- */
function ekran(){document.title='Orman altındaki internet · Odug';
 Odug.ekran(`<div class="w ag-sayfa"><div class="pbas"><h1>Orman altındaki internet</h1><p>Ağaçların kökleri ile mantar iplikleri toprağın altında kocaman bir ağ kurar. Ağaca ya da toprağa dokun, adımları takip et.</p></div>
 <div class="ag-sahne"><canvas id="agCv" aria-label="Toprağın altındaki mantar ağı"></canvas><div class="ag-ipucu" id="agIpucu" aria-live="polite">Bir ağaca dokun</div>
 <div class="ag-lejant"><span><i style="background:#ffaa3c"></i>şeker</span><span><i style="background:#5aaaff"></i>su ve mineral</span><span><i style="background:#bef"></i>mantar ipliği</span></div></div>
 <div class="pan ag-pan"><div class="ag-ust"><span class="adim" id="agNo"></span><button type="button" class="dinle" id="agDinle" aria-label="Dinle"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>
 <h2 id="agBaslik"></h2><p id="agMetin"></p><div id="agSoru"></div>
 <div class="ag-dugmeler"><button type="button" id="agGeri">← Geri</button><div class="ag-noktalar" id="agNoktalar"></div><button type="button" class="go" id="agIleri">İleri →</button></div></div>
 <p class="kay">Bilgiler okul fen kitaplarındaki düzeydedir. Ağaçların bu ağ üzerinden birbiriyle "konuşup konuşmadığı" bilim insanları arasında hâlâ tartışılıyor; Odug bunu kanıtlanmış gibi anlatmaz.</p>
 <div class="sorkart">${Odug.YUZ(56)}<div><b>Mantarlar hakkında merak ettiğin bir şey var mı?</b><p>Biyoloji kartlarından cevap veririm.</p></div><a class="dugme ana" href="#/biyoloji/sor">Odug'a sor</a></div></div>`,()=>{S.dur();Odug.sus&&Odug.sus()});
 Odug.sesPaketi&&Odug.sesPaketi();const S=sahneKur($('agCv'));let a=0;const cevap={};
 const konus=(id,metin)=>Odug.soyle&&Odug.soyle([[id,metin]]);
 function goster(){const A=ADIMLAR[a];$('agNo').textContent=`${a+1} / ${ADIMLAR.length}`;$('agBaslik').textContent=A.ad;$('agMetin').textContent=A.metin;S.goster(A.goster);
  $('agGeri').disabled=a===0;$('agIleri').style.visibility=a===ADIMLAR.length-1?'hidden':'visible';
  $('agNoktalar').innerHTML=ADIMLAR.map((_,i)=>`<i class="${i===a?'on':''}"></i>`).join('');
  $('agSoru').innerHTML=A.soru?SORULAR.map((q,qi)=>`<div class="ag-q"><b>${esc(q.soru)}</b><div class="sec">${q.sec.map((s,si)=>`<button type="button" data-q="${qi}" data-s="${si}">${esc(s)}</button>`).join('')}</div><p class="ag-geri" id="agG${qi}"></p></div>`).join(''):'';
  konus(A.id,A.metin)}
 $('agGeri').onclick=()=>{if(a>0){a--;goster()}};$('agIleri').onclick=()=>{if(a<ADIMLAR.length-1){a++;goster()}};
 $('agDinle').onclick=()=>{const A=ADIMLAR[a];konus(A.id,A.metin)};
 $('agSoru').onclick=e=>{const b=e.target.closest('button[data-q]');if(!b)return;const q=SORULAR[+b.dataset.q],ok=+b.dataset.s===q.dogru;
  for(const x of b.parentNode.children)x.classList.toggle('on',x===b);b.classList.toggle('dogru',ok);const g=$('agG'+b.dataset.q);g.textContent=ok?q.evet:q.hayir;g.className='ag-geri '+(ok?'dogru':'yanlis');
  konus(q.id+(ok?'_evet':'_hayir'),ok?q.evet:q.hayir);cevap[b.dataset.q]=ok};
 $('agCv').addEventListener('click',ev=>{const r=S.tikla(ev);let m;
  if(r.tur==='agac')m=r.fidan?`Bu küçük bir fidan. Kökleri ${r.bag} mantar ipliğiyle ağa bağlı.`:`Bu ağacın kökleri ${r.bag} mantar ipliğiyle ağa bağlı.`;
  else m='Burası toprak. Parlak çizgiler mantar iplikleri. Gerçekte saç telinden bile incedirler.';
  $('agIpucu').textContent=m});
 goster()}

Odug.rotaEkle('ag',()=>ekran());
Odug.paketKartEkle&&Odug.paketKartEkle('biyoloji',`<a class="sorkart ag-kart" href="#/ag"><div class="ag-mini" aria-hidden="true"></div><div><b>Orman altındaki internet</b><p>Ağaçlar ile mantarlar toprağın altında nasıl ortak çalışır? Parlayan ağı keşfet.</p></div><span class="dugme ana">Keşfet</span></a>`);
/* Bar'ın sesiyle kaydedilecek cümleler */
Odug.agCumleler=()=>ADIMLAR.map(A=>[A.id,A.metin]).concat(...SORULAR.map(q=>[[q.id+'_evet',q.evet],[q.id+'_hayir',q.hayir]]));
})();

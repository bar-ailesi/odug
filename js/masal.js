/* Odug — Masal modu: deneyi bitiren çocuğa, deneyin gerçek bilgisinden kısa bir masal.
   Kayıtlı ses varsa Bar'ın sesiyle, yoksa telefonun yerel Türkçe sesiyle okunur. Kod: GPL-3.0-or-later. Metinler ve sesler: CC BY-NC-SA 4.0. Bar ailesinden. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ses=id=>(window.MASAL_SES||{})[id];
const oyn=new Audio(),muz=new Audio(),can=new Audio();muz.loop=true;let no=0,solma=null;
const MZ=k=>(window.MASAL_MUZIK||{})[k];
function muzikBasla(){const m=MZ('ninni');if(!m)return;clearInterval(solma);if(muz.src!==m)muz.src=m;muz.volume=0;muz.currentTime=0;muz.play().catch(()=>{});let v=0;solma=setInterval(()=>{v=Math.min(.16,v+.02);muz.volume=v;if(v>=.16)clearInterval(solma)},120)}
function muzikBitir(){clearInterval(solma);solma=setInterval(()=>{const v=Math.max(0,muz.volume-.015);muz.volume=v;if(v<=0){clearInterval(solma);muz.pause()}},120)}
function canCal(){const c=MZ('can');if(!c)return;can.src=c;can.volume=.5;can.play().catch(()=>{})}
function dur(){no++;try{oyn.pause()}catch(e){}muzikBitir();try{speechSynthesis.cancel()}catch(e){}document.querySelectorAll('.masal .okunuyor').forEach(x=>x.classList.remove('okunuyor'))}
function yerel(){try{return speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang)&&v.localService)}catch(e){return null}}
function oku(parca,bitti){dur();const n=no;let i=0;
 const sonraki=()=>{if(n!==no)return;document.querySelectorAll('.masal .okunuyor').forEach(x=>x.classList.remove('okunuyor'));
  if(i>=parca.length){bitti&&bitti();return}const p=parca[i++];if(p.el){p.el.classList.add('okunuyor');p.el.scrollIntoView({block:'nearest',behavior:'smooth'})}
  const sentez=()=>{const v=yerel();let ok=false;const devam=()=>{if(!ok){ok=true;setTimeout(sonraki,600)}};
   if(!v){setTimeout(devam,1100+p.t.length*60);return}
   try{const u=new SpeechSynthesisUtterance(p.t);u.lang='tr-TR';u.voice=v;u.rate=.8;u.onend=devam;u.onerror=devam;speechSynthesis.speak(u);setTimeout(devam,3000+p.t.length*130)}catch(e){devam()}};
  const s=ses(p.id);if(!s)return sentez();
  oyn.onended=()=>{if(n===no)setTimeout(sonraki,600)};oyn.onerror=sentez;oyn.src=s;oyn.play().catch(sentez)};
 sonraki()}
function ac(key,kok){const M=window.MASAL[key];
 kok.innerHTML=`<div class="masal-kart"><h3>🌙 ${esc(M.b)}</h3><p class="masal-not">${esc(window.MASAL_GIRIS)}</p>${M.s.map((s,i)=>`<p data-i="${i}">${esc(s)}</p>`).join('')}<p class="masal-not son">${esc(window.MASAL_BITIS)}</p>
 <div class="masal-alt"><button class="dugme ana" id="masalOku">Baştan dinle</button><button class="dugme" id="masalDur">Durdur</button><button class="dugme" id="masalKapat">Kapat</button></div></div>`;
 const basla=()=>{const ps=[...kok.querySelectorAll('.masal-kart p')];
  const parca=[{id:'giris',t:window.MASAL_GIRIS,el:ps[0]},{id:key+':baslik',t:M.b+'.'}].concat(M.s.map((t,i)=>({id:key+':'+i,t,el:ps[i+1]}))).concat([{id:'bitis',t:window.MASAL_BITIS,el:ps[ps.length-1]}]);
  canCal();muzikBasla();const n=no;setTimeout(()=>{if(n!==no)return;oku(parca,()=>{canCal();muzikBitir()});muzikBasla()},1200)};
 $('#masalOku').onclick=basla;$('#masalDur').onclick=dur;$('#masalKapat').onclick=()=>{dur();kok.innerHTML='';dugme(key,kok,true)};
 basla()}
function dugme(key,kok,goster){kok.innerHTML=`<button class="masal-ac" id="masalAc" ${goster?'':'hidden'}><span class="ay">🌙</span><span><b>Masalını dinle</b><small>${esc(window.MASAL[key].b)}</small></span></button>`;
 $('#masalAc').onclick=()=>ac(key,kok)}
Odug.deneyKanca(ctx=>{const key=ctx.P.kimlik+':'+ctx.k;if(!window.MASAL||!window.MASAL[key])return;
 const neden=$('#neden');if(!neden)return;neden.insertAdjacentHTML('afterend','<div class="masal" id="masal"></div>');const kok=$('#masal');
 let bitti=false;try{bitti=!!((JSON.parse(localStorage.getItem('odug.ilerleme.v1'))||{})[ctx.P.kimlik]||{})[ctx.k]}catch(e){}
 dugme(key,kok,bitti);
 const k=$('#kontrol');if(k)k.addEventListener('click',()=>setTimeout(()=>{const b=$('#masalAc');let ok=false;try{ok=!!((JSON.parse(localStorage.getItem('odug.ilerleme.v1'))||{})[ctx.P.kimlik]||{})[ctx.k]}catch(e){}if(b&&ok)b.hidden=false},50));
 addEventListener('hashchange',dur,{once:true})});
})();

/* Odug — Ebeveyn köşesi: "Deney öner". Aileler başka ders ve konularda deney önerir.
   Uygulama hiçbir şey göndermez: öneri, GitHub'da önceden doldurulmuş bir sayfa olarak tarayıcıda açılır
   ya da metin kopyalanıp istenen yere yapıştırılır. Hiçbir şey cihazda saklanmaz.
   Bar Ailesi. Kod: GPL-3.0-or-later, içerik: CC BY-NC-SA 4.0. */
(function(){
const DEPO='https://github.com/bar-ailesi/odug';
const DERS=['Fen bilimleri','Matematik','Türkçe','Sosyal bilgiler','Coğrafya','Sağlık ve vücut','Teknoloji ve tasarım','Müzik','Görsel sanatlar','Başka'];
const YAS=['3-5','6-8','9-12'];
let secili={ders:'',yas:''};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function dugmeler(ad,liste){return `<div class="plan-sec" data-oneri="${ad}">${liste.map(x=>`<button type="button" data-k="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('')}</div>`}
function html(){secili={ders:'',yas:''};
 return `<section class="tasarla deney-oner" id="deneyOner"><h2>Deney öner</h2>
 <p>Çocuğunuzun okulda gördüğü ya da merak ettiği bir konu mu var? Başka bir derste, başka bir konuda deney önerin. Uygun bulduklarımızı güvenlik kontrolünden geçirip Odug'un bir sonraki sürümüne ekliyoruz.</p>
 <h3>Hangi ders?</h3>${dugmeler('ders',DERS)}
 <h3>Kaç yaş için?</h3>${dugmeler('yas',YAS)}
 <label for="onKonu">Konu</label><input id="onKonu" maxlength="80" placeholder="Örneğin: Kesirler, mıknatıslar, su döngüsü">
 <label for="onFikir">Deney fikri</label><textarea id="onFikir" rows="4" maxlength="800" placeholder="Çocuk ne yapacak, ne gözlemleyecek, neyi öğrenecek?"></textarea>
 <label for="onMal">Malzemeler (isteğe bağlı)</label><textarea id="onMal" rows="2" maxlength="300" placeholder="Evde bulunabilen malzemeler"></textarea>
 <label for="onGuv">Güvenlik notu (isteğe bağlı)</label><input id="onGuv" maxlength="200">
 <p class="kucuk-not">Önerileriniz herkese açık olur; lütfen çocuğun adını, fotoğrafını ya da iletişim bilgisini yazmayın. Odug sizin adınıza hiçbir şey göndermez ve yazdıklarınızı saklamaz.</p>
 <p class="deney-oner-dugmeler"><button type="button" class="dugme ana" id="onGonder">GitHub'da gönder</button> <button type="button" class="dugme kucuk" id="onKopya">Metni kopyala</button> <a class="dugme kucuk" href="${DEPO}/issues?q=label%3A%22deney+%C3%B6nerisi%22" target="_blank" rel="noopener">Önerilenleri gör</a></p>
 <p id="onNot" class="kucuk-not" aria-live="polite"></p></section>`}
function deger(){const v=id=>(document.getElementById(id).value||'').trim();
 return {ders:secili.ders,yas:secili.yas,konu:v('onKonu'),fikir:v('onFikir'),malzeme:v('onMal'),guvenlik:v('onGuv')}}
function eksik(d){if(!d.ders)return 'Lütfen bir ders seçin.';if(!d.konu)return 'Lütfen konuyu yazın.';if(d.fikir.length<10)return 'Lütfen deney fikrini biraz anlatın.';return ''}
function metin(d){return `Odug için deney önerisi\nDers: ${d.ders}\nYaş: ${d.yas||'-'}\nKonu: ${d.konu}\nDeney fikri: ${d.fikir}\nMalzemeler: ${d.malzeme||'-'}\nGüvenlik notu: ${d.guvenlik||'-'}`}
function adres(d){const q=new URLSearchParams({template:'deney-onerisi.yml',title:'Deney önerisi: '+d.konu,ders:d.ders,yas:d.yas,konu:d.konu,fikir:d.fikir,malzeme:d.malzeme,guvenlik:d.guvenlik});return DEPO+'/issues/new?'+q.toString()}
function bagla(){const kok=document.getElementById("deneyOner");if(!kok)return;const not=m=>{document.getElementById('onNot').textContent=m};
 kok.addEventListener('click',e=>{const b=e.target.closest('[data-oneri] button');if(!b)return;const ad=b.parentNode.dataset.oneri;secili[ad]=secili[ad]===b.dataset.k?'':b.dataset.k;
  for(const x of b.parentNode.querySelectorAll('button')){const on=x.dataset.k===secili[ad];x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}});
 document.getElementById('onGonder').onclick=()=>{const d=deger(),h=eksik(d);if(h)return not(h);
  const w=window.open(adres(d),'_blank');try{if(w)w.opener=null}catch(e){}not(!w?'Tarayıcı yeni sayfayı açamadı. "Metni kopyala" ile kopyalayıp bize iletebilirsiniz.':'GitHub sayfası açıldı. Orada "Submit" düğmesine basınca öneriniz bize ulaşır.')};
 document.getElementById('onKopya').onclick=async()=>{const d=deger(),h=eksik(d);if(h)return not(h);
  try{await navigator.clipboard.writeText(metin(d));not('Kopyalandı. İstediğiniz yere yapıştırıp bize iletebilirsiniz.')}catch(e){not('Kopyalanamadı; metni elle seçip kopyalayabilirsiniz.')}};
}
window.OdugOneri={html,bagla};
})();

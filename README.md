# Odug

**Odug** ("uyanık", eski Türkçe) çocuklar için internetsiz çalışan, açık kaynaklı bir bilim uygulamasıdır. Bar ailesinden.

*Odug (Old Turkic for "awake") is an offline, open-source science app for children. Turkish only for now.*

## Neler var?

Altı laboratuvar, 36 deney:

| Laboratuvar | Deneyler |
|---|---|
| Biyoloji Laboratuvarı | Maya balonu, su bitkisi ve ışık, patates ve tuzlu su, nişasta testi, fasulye çimlenmesi, sıcak-soğuk suda boya |
| Fizik Atölyesi | Mıknatıs, sarkaç, tuzlu suda yumurta, bardakların sesi, gölgenin boyu, basit elektrik devresi |
| Kimya Mutfağı | Lahana suyu ile asit-baz, karbonat-sirke balonu, kristal büyütme, yağ-su-deterjan, çözünme, paslanma |
| Gökyüzü Gözlemevi | Ay evreleri, gece-gündüz, mevsimler, gezegenlerde ağırlık, gölge saati, krater deneyi |
| Vücut Laboratuvarı | Kalp atışı, bir nefeste balon, cetveli yakala (tepki süresi), gözdeki kör nokta, burnu tutunca tat, kollardaki kaslar |
| Dünya Laboratuvarı | Sallanan bina (deprem), yağmur ve toprak (erozyon), kaybolan su (buharlaşma), akan lav, toprağın katmanları, kumsalda rüzgâr |

Her deneyde çocuk önce tahmin eder, koşulları değiştirerek deneyi canlandırır, sonuç tablosunu okur ve nedenini öğrenir. "Evde dene" bölümleri güvenlik notlarıyla birlikte gelir. Anlatımlar Bar'ın sesiyle dinlenebilir.

**Bar sorar, sen seç:** Deney istenirse açılır pencerelerle adım adım yürür; Bar her soruyu ve her seçeneği kendi sesiyle okur, çocuk dokunarak seçer.

**Masal modu:** Deneyi bitiren çocuk, o deneyin gerçek bilgisinden yazılmış kısa bir masalı Bar'ın sesiyle dinler (36 deney, 36 masal).

**Deney defteri ve rozetler:** Çocuğun tahminleri ve sonuçları deftere yazılır. 18 rozet vardır; rozet topladıkça yeni Odug karakterleri açılır (Pofuduk, Aşçı, Doktor, Astronot ve Altın Odug). Bütün rozetleri toplayan çocuk "Kendi deneyini tasarla" bölümünü ve ustalık sertifikasını açar.

**Yaş seviyeleri:** 3-5, 6-8 ve 9-12 yaş için anlatım değişir. Küçükler için kısa açıklamalar, büyükler için "Biraz daha derin" bölümleri vardır.

**Ebeveyn köşesi:** Büyükler çocuğun yaşını, öğrenmesini istedikleri konuları ve hedefleri seçer; ana ekranda her gün buna göre bir öneri çıkar. Deney defterinin özeti, ilerleme ve günlük süre hatırlatması da buradadır. Her şey yalnız cihazda kalır.

**Evren Yolculuğu:** Çocuk Odug'un roketiyle Dünya'dan görebildiğimiz evrenin kenarına 14 durakta uçar. Uzaklıklar her an gerçek ölçekle çizilir; altı soruyu bilen evren pasaportuna altı damga kazanır. Kıta haritası: Natural Earth (kamu malı).

**Yüzer mi, batar mı?:** Çocuk 12 cismi suya sürükler, tahminini mühürler ve ne olduğunu görür. Suya tuz atınca yumurta yukarı çıkar.

**Tahmin mührü:** Her deneyde tahmin deneyden önce mühürlenir; sonunda tahmin ile gerçek sonuç yan yana gelir. Seçilen Odug deney boyunca tepki verir.

**Yaşa göre deneyim:** 3–5 yaşta sesli mod vardır: ana ekran resimlerle ve dinleme düğmeleriyle gelir, deneyler "Bar sorar" ile sesli yürür. 9–12 yaşta çocuk deftere bilim notu yazar.

**Haftalık keşif özeti:** Aile, çocuğun son 7 günde en çok hangi bölümde vakit geçirdiğini ve evde birlikte yapılacak deneylerin malzeme listesini görür. Bilgi cihazdan çıkmaz.

**Deney öner:** Aileler ebeveyn köşesinden başka derslerde ve konularda (matematik, Türkçe, sosyal bilgiler, sağlık ve daha fazlası) deney önerebilir. Öneri GitHub'da açılır; uygun bulunanlar güvenlik kontrolünden geçirilip sonraki sürümlere eklenir. Önerilenler: [deney önerileri](https://github.com/bar-ailesi/odug/issues?q=label%3A%22deney+%C3%B6nerisi%22).

**Odug'a sor:** Odug serbest sohbet yapmaz. Cevaplarının tamamı uzmanların kontrol edebileceği sabit bilgi kartlarından gelir; bilmediği bir şeyi uydurmaz.

## İlkeler

1. **İnternetsiz.** Yazı tipleri ve sesler dahil her şey uygulamanın içindedir; hiçbir ağ isteği yapılmaz.
2. **Veri toplamaz.** Hesap, reklam, analiz aracı, konum, kamera ya da mikrofon yoktur. Sorular saklanmaz.
3. **Çocuğu korur.** Soru kutusuna telefon, adres gibi kişisel bilgi yazılırsa uyarır. Büyükler bölümü ebeveyn kapısının arkasındadır.
4. **Güvenli deneyler.** Yalnız ev ve okulda güvenle yapılabilecek deneyler; her birinde güvenlik notu.

Bu ilkeleri bozan katkılar (ağ isteği, takip, reklam, veri toplama) kabul edilmez.

## Kullanmak

Tarayıcıda `index.html` dosyasını açmak yeterlidir. Telefonda "Ana ekrana ekle" ile uygulama gibi kurulur ve internetsiz çalışır. Android paketi için `android/ANDROID_KURULUM.md` dosyasına bakın.

## Yeni yetenek paketi eklemek

`paketler/<ad>/paket.js` dosyası `Odug.paket({...})` çağırır: `kimlik`, `ad`, `renk`, `kisa`, `giris`, deneyleri döndüren `yap(T)`, `kartlar` ve `oneriler`. Ayrıntılar için `KATKI.md`.

## Lisans

- Kod: [GPL-3.0-or-later](LICENSE)
- Metinler, çizimler, sesli anlatımlar ve maskot: [CC BY-NC-SA 4.0](LISANS-ICERIK.md)
- Yazı tipleri (Nunito, Baloo 2): SIL Open Font License 1.1 (`yazi/OFL.txt`)
- "Odug" adı, maskotu ve Odug karakterleri lisansın dışındadır; değiştirilmiş sürümler farklı bir ad kullanmalıdır: [MARKA.md](MARKA.md)

Kullanım koşulları: [KULLANIM_KOSULLARI.md](KULLANIM_KOSULLARI.md)

Gizlilik politikası: [GIZLILIK.md](GIZLILIK.md)

Bar Ailesi'nin bütün araçları: **[bar-ailesi.github.io](https://bar-ailesi.github.io/)**

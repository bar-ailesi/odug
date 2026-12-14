# Odug

Odug ("uyanık"), çocuklar için internetsiz çalışan bir bilim uygulamasıdır. Bar ailesinden.

- Sürüm: 1.0.0 (14 Aralık 2026)
- Dört laboratuvar: Biyoloji, Fizik, Kimya, Gökyüzü (24 deney, 117 bilgi kartı)
- "Hangisi?" resimli oyunu: okumayı bilmeyen çocuklar için (63 resim; 4 genel seviye + Biyoloji, Fizik, Kimya laboratuvarlarında resimli sorular)

## İlkeler

1. İnternete bağlanmaz. Bütün dosyalar uygulamanın içindedir; yazı tipleri bile.
2. Veri toplamaz. Hesap, reklam, analiz aracı, konum, kamera, mikrofon yok.
3. Serbest sohbet yok. "Odug'a sor" yalnız sabit bilgi kartlarından cevap verir; bilmiyorsa "bilmiyorum" der.
4. Çocuk soru kutusuna telefon, adres, şifre gibi bir şey yazarsa Odug onu uyarır. Yazılan hiçbir şey saklanmaz.
5. "Büyükler için" bölümü ebeveyn kapısının (yazıyla verilen çarpma işlemi) arkasındadır.
6. Her "Evde dene" bölümünde güvenlik notu vardır.

## Yapı

```
index.html                  kabuk
css/odug.css                görünüm
js/odug.js                  çekirdek: paket kaydı, yönlendirme, laboratuvar motoru, soru-cevap, ebeveyn kapısı
paketler/biyoloji/paket.js  ilk yetenek paketi (deneyler + bilgi kartları)
yazi/                       Nunito ve Baloo 2 (SIL OFL 1.1)
ikon/                       uygulama simgeleri
manifest.webmanifest, sw.js telefona kurulum ve çevrimdışı çalışma
android/                    Android paketleme dosyaları (Capacitor)
```

## Yeni yetenek paketi eklemek

`paketler/<ad>/paket.js` dosyası `Odug.paket({...})` çağırır:

- `kimlik`, `ad`, `renk`, `kisa`, `giris`
- `yap(T)`: deneyleri döndürür. `T` çizim araçlarıdır: `X` (kanvas), `R`, `yuvarlak`, `yazi`, `arka`, `cerceve`.
  Her deney: `ad`, `soru`, `tahmin[]`, `dogru`, `kon[]`, `olcu`, `calis(p, bitti)`, `neden`, `evde{mal, adim, uyari}`
- `kartlar[]`: `{a: [anahtar kelimeler], c: "cevap", deney: "bağlı deney"}`
- `oneriler[]`: soru-cevap ekranındaki hazır sorular

Sonra `index.html` içine `<script src="paketler/<ad>/paket.js">` satırı ve `sw.js` listesine dosya eklenir.

## "Hangisi?" resimli oyunu (0.7.0)

Fikir: Ahmet. Odug bir şey sorar ("Bardak hangisi?"), çocuk resme dokunur.

- Seviyeler: Kolay (3 resim), Orta (4 resim), Benzerler (bardak, fincan, sürahi gibi birbirine benzeyenler), Düşün ("Hangisi canlı?", "Hangisi uçar?" gibi özelliğe göre seçim). Her tur 10 soru.
- Yönlendirme: yanlış resme dokununca Odug o resmin ne olduğunu ve aranan şeyin farkını söyler. İkinci yanlışta doğru resim parlar. İlk seferde bulunan her soru bir yıldız.
- Resimler `js/hangisi_resim.js` içinde elle çizilmiş SVG'lerdir (32 resim). Sözler ve ipuçları `js/hangisi.js` içindedir.
- Ses: önce Bar'ın kayıtlı sesi (`js/hangisi_ses.js`), yoksa telefonun kendi Türkçe sesi. Yalnız cihazın içinde çalışan sesler seçilir; internetten okuyan sesler kullanılmaz.
- 0.8.0: Biyoloji (organlar, bitki/hayvan, hücre), Fizik (mıknatıs, yüzme-batma, ışık) ve Kimya (sıvı/katı, erime, tat, çözünme, gaz) için resimli sorular. Laboratuvar sayfalarından da açılır. Resimler `js/hangisi_resim2.js`, sorular `LAB` içinde.
- Yeni resim eklemek: `HANGISI_RESIM` içine `viewBox 0 0 100 100` bir çizim, `N` içine `ad`, `bu`, `ipucu`. Benzer grupları `BENZER`, özellik soruları `KAVRAM` listesindedir.

## 1.0.0 ile gelenler (14 Aralık 2026)

- **Bar sorar, sen seç:** Deney açılır pencerelerle adım adım yürür. Bar iki ısınma sorusu, tahmin, koşul seçimi ve sonucu sesli okur; her seçenek okunurken parlar. Kayıtlar `ses/rehber_sesler.js` ve `ses/secenek_sesler.js`, kod `js/rehber.js`, sorular `js/rehber_sorular.js`.
- **Masal modu:** Deneyi bitiren çocuğa o deneyin gerçek bilgisinden kısa bir masal anlatılır (24 deney, 24 masal; "önce doğru bilgi, sonra masal"). Arkada bu projede üretilmiş telifsiz bir ninni çalar. Kod `js/masal.js`, metinler `js/masal_metin.js`, sesler `ses/masal_sesler.js`, müzik `ses/masal_muzik.js`.
- **Ebeveyn köşesi — öğrenme planı:** Çarpma kapısının arkasında yaş, konu, hedef ve günlük süre hatırlatması seçilir. Ana ekranda her gün "Bugün senin için" önerisi çıkar; ilerleme ve doğru tahmin oranı gösterilir. Her şey yalnız cihazda tutulur. Kod `js/ebeveyn.js`.
- **Eklenti kancası:** `Odug.deneyKanca(f)` her deney ekranı açıldığında `f({P,k,D,S,yenile,calistir,kontrol})` çağırır.

## Lisanslar

- Kod: GPL-3.0-or-later (`LICENSE`)
- Metinler, çizimler, anlatımlar: CC BY-NC-SA 4.0 (`LISANS-ICERIK.md`)
- Yazı tipleri: SIL Open Font License 1.1 (`yazi/OFL.txt`)

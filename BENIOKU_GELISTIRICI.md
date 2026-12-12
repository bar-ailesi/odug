# Odug

Odug ("uyanık"), çocuklar için internetsiz çalışan bir bilim uygulamasıdır. Bar ailesinden.

- Sürüm: 0.1.0 (12 Aralık 2026)
- İlk yetenek paketi: Biyoloji Laboratuvarı (6 deney, 29 bilgi kartı)
- Yakında: Fizik Atölyesi, Kimya Mutfağı, Gökyüzü Gözlemevi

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

## Lisanslar

- Kod: GPL-3.0-or-later (`LICENSE`)
- Metinler, çizimler, anlatımlar: CC BY-NC-SA 4.0 (`LISANS-ICERIK.md`)
- Yazı tipleri: SIL Open Font License 1.1 (`yazi/OFL.txt`)

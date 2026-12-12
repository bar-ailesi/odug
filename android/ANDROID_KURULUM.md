# Odug'u Android uygulaması yapmak

Bu adımlar Bar'ın ev bilgisayarında (Windows) yapılır. Hepsi ücretsizdir.

1. Node.js LTS ve Android Studio kurulu olmalı (resmî sitelerinden).
2. Bu klasörde: `npm install`
3. `npm run hazirla` → uygulama dosyaları `www` klasörüne kopyalanır.
4. `npx cap add android` (yalnız ilk sefer) → `android` projesi oluşur.
5. `npx cap sync android`
6. `npx cap open android` → Android Studio açılır. Build > Generate Signed App Bundle.

## Mağaza için kontrol listesi

- `AndroidManifest.xml` içinde INTERNET izni kaldırılmalı (uygulama ağ kullanmıyor).
- Google Play "Aileler" programı: hedef kitle formu, gizlilik politikası adresi (GIZLILIK.md yayımlanmalı),
  içerik derecelendirme anketi, veri güvenliği formu ("veri toplanmıyor").
- İmzalama anahtarı yalnız ev bilgisayarında saklanır; Drive'a, iş kutusuna ve koda konmaz.
- Uygulama kimliği `com.odug.bilim` geçicidir; geliştirici hesabı açılınca son hâli verilir.

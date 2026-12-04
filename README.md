# Karanlık Dao — Final GitHub Paketi (Faz 1 + 2 + 3)

**Karanlık Dao** Xianxia ruhsal gelişim simülasyonunun tüm fazları tamamlanmış, **14 tak-çıkar alt modüllü**, **2.5D canlı haritalı**, **3D karakter/aura vitrinli**, **Guqin ortam müzikli**, **cihazlar arası kayıt kodlu**, **PWA & Android APK** destekli final sürümüdür.

## Paket İçeriği
- `src/modules/01` – `10`: Çekirdek oyun motoru (24 aşama, 17 bölge, Canlı AI, Yasaklı Ruh Tohumu, 4 Gizli Alem, Kozmetikler, Dao Pusulası, Taktiksel Düello)
- `src/modules/11-map25d-diorama.js`: 2.5D canlı Xuanhuang kıta haritası & Tarikat/Mağara dioraması
- `src/modules/12-showcase-3d.js`: Three.js 3D karakter, Qi aurası, uçan kılıç ve kozmetik vitrini
- `src/modules/13-pwa-mobile.js`: Mobil PWA kurulum yöneticisi ve Capacitor köprüsü
- `src/modules/14-polish-audio-cloud.js`: Web Audio pentatonik Guqin ortam müziği, cihazlar arası kayıt taşıma (`KDAO3:...`), Hafif Grafik Modu ve hata koruma katmanı
- `.github/workflows/`: Otomatik **GitHub Pages** yayını (`deploy-pages.yml`) ve tek tıkla **Android APK** derleyici (`build-android-apk.yml`)

## GitHub'a Yükleme (4 Adım)
1. GitHub'da yeni bir **Public** depo aç (ör. `karanlik-dao`).
2. Bu ZIP içindeki tüm dosya ve klasörleri (`.github` klasörü dahil) doğrudan deponun ana dizinine yükle.
3. **Settings → Pages → Source: GitHub Actions** seç. Birkaç dakika içinde `https://<kullanici-adin>.github.io/karanlik-dao/` canlı açılır.
4. *(İsteğe bağlı Android APK)* **Actions → Build Android APK (Capacitor) → Run workflow** çalıştırıp oluşan APK'yı **Artifacts** bölümünden indir.

> **Güvenlik:** Gemini API anahtarını koda yazma; yalnızca oyun içindeki **✨ Canlı AI** penceresinden gir.

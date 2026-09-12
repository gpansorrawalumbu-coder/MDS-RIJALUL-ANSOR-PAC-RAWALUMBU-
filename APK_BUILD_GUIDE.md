# 📱 Panduan Build APK Binary Murni via GitHub Actions

Aplikasi **Buku Saku MDS Rijalul Ansor** telah dikonfigurasi penuh dengan struktur proyek Android resmi (Capacitor + Gradle) serta pipeline otomatisasi **GitHub Actions** untuk memproduksi file binary Android (`.apk`) murni.

---

## ⚡ Cara Menjalankan Build APK di GitHub

### Opsi 1: Otomatis via Push / Tag
- Setiap kali Anda melakukan `git push` ke branch `main` atau `master`, GitHub Actions akan otomatis mengompilasi APK.
- Jika Anda membuat Tag rilis (contoh: `v1.0.0`), GitHub Actions akan mengompilasi APK dan otomatis mempublikasikannya ke halaman **GitHub Releases**.

### Opsi 2: Manual (1-Klik via GitHub Actions)
1. Buka repositori proyek Anda di GitHub.
2. Klik tab **Actions** di bagian atas.
3. Di bilah sisi kiri, pilih workflow: **`Build Android APK (Murni)`**.
4. Klik tombol **`Run workflow`** di sebelah kanan.
5. Pilih tipe build yang diinginkan:
   - **`debug`** *(Direkomendasikan)*: Langsung dapat di-install di HP Android mana saja tanpa perlu keystore signature manual.
   - **`release-unsigned`**: APK rilis tanpa sertifikat untuk ditandatangani mandiri dengan keystore resmi.
   - **`both`**: Menghasilkan kedua file APK sekaligus.
6. Klik tombol hijau **`Run workflow`**.

---

## 📥 Cara Mengunduh File APK Hasil Build

1. Buka tab **Actions** di repositori GitHub.
2. Klik run workflow yang baru saja selesai (bertanda centang hijau ✅).
3. Gulir ke bagian paling bawah pada halaman ringkasan (*Summary*), Anda akan melihat bagian **Artifacts**.
4. Klik file artefak bernama:
   **`Buku-Saku-MDS-Rijalul-Ansor-APK`**
5. Ekstrak file zip yang terunduh, Anda akan mendapatkan:
   - `Buku-Saku-MDS-Rijalul-Ansor-Debug.apk` *(Siap kirim via WhatsApp/Telegram dan langsung instal di smartphone)*
   - `CHECKSUMS.txt` *(Verifikasi integritas file SHA-256)*

---

## ⚙️ Spesifikasi & Konfigurasi Teknis APK

| Parameter | Keterangan |
| :--- | :--- |
| **Package ID / App ID** | `id.or.ansor.rawalumbu.bukusaku` |
| **Nama Aplikasi** | `Buku Saku MDS Rijalul Ansor` |
| **Versi** | `1.0 (versionCode 1)` |
| **Target Android** | Android 7.0 (API 24) s/d Android 15 (API 35) |
| **Sifat Aplikasi** | 100% Offline Standalone Binary (semua bacaan & data terkompilasi dalam APK) |
| **Pipeline Runner** | `ubuntu-latest` + JDK 21 Temurin + Android SDK + Gradle 8.14 |

---

## 💻 Menjalankan Build di Komputer Lokal (Opsional)

Jika ingin melakukan kompilasi langsung di komputer lokal menggunakan Android Studio:
```bash
# 1. Pastikan dependensi terpasang
npm install

# 2. Build web assets & sinkronisasi ke proyek Android
npm run cap:build

# 3. Buka proyek native Android di Android Studio
npx cap open android
```
Atau kompilasi APK langsung dari terminal:
```bash
cd android
./gradlew assembleDebug
# Hasil APK akan berada di: android/app/build/outputs/apk/debug/app-debug.apk
```

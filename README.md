# WisataKita - Prototipe Web Interaktif (Tahap 3)
**Tim Masuk Monitor** | IT FEST X CTS Academic Competition 2026

## Struktur File Modular
- `index.html` - Struktur halaman semantik multi-tampilan (Beranda & Smart Village Explorer, Detail Destinasi & Reservasi Terpadu + Eco-Pledge, Portal Pengelola Desa / Pokdarwis & Mitra UMKM, serta Modal Login RBAC & Pembayaran QRIS / E-Ticket QR).
- `style.css` - Implementasi penuh Design System WisataKita (`Deep Forest #172A22`, `Leaf Sage #4A735E`, `Terracotta #B85B38`, `Warm Canvas #F6F4EE`, `Pure Surface #FFFFFF`, `Earth Slate #5F6862`) dan tipografi `Fraunces` + `Plus Jakarta Sans` + `JetBrains Mono`.
- `script.js` - Logika interaktif pencarian & filter desa wisata, pemilihan paket bundling UMKM, validasi kuota daya dukung harian (*Carrying Capacity Control*), persetujuan wajib *Eco & Cultural Pledge*, kalkulator transparansi bagi hasil (`85% UMKM / 7% Desa / 8% Platform`), simulasi pembayaran QRIS + penerbitan E-Ticket QR, serta sinkronisasi real-time ke Dashboard Pokdarwis.

## Perbaikan Fungsi Utama
- Menu navigasi mobile dengan status aksesibilitas yang jelas.
- Modal login dan pembayaran dapat ditutup dengan `Escape`, dilengkapi penguncian fokus, dan mengembalikan fokus ke kontrol pembuka.
- Validasi pembayaran memeriksa layanan yang dipilih, persetujuan Eco-Pledge, serta ketersediaan kuota.
- Validasi E-Ticket membedakan kode yang ditemukan dan kode yang tidak ditemukan.
- Tampilan mobile beradaptasi tanpa overflow horizontal.
- Data angka dan nama di halaman ditandai sebagai contoh simulasi untuk menghindari klaim yang tampak nyata.

## Cara Menjalankan di VS Code
1. Ekstrak seluruh isi file ZIP ke dalam satu folder proyek (misalnya `wisatakita-prototype`).
2. Buka folder di **Visual Studio Code**, klik kanan pada `index.html`, lalu pilih **Open with Live Server** (atau buka langsung `index.html` di browser).

## Cara Membuat Link Publik (GitHub Pages) untuk Laporan Tahap 3
1. Buat repositori publik baru di GitHub (misalnya `wisatakita-prototype`).
2. Unggah `index.html`, `style.css`, dan `script.js` ke branch `main`.
3. Buka **Settings > Pages**, pilih sumber **Deploy from a branch (`main` / `/root`)**, lalu simpan.
4. Salin URL publik yang muncul (misalnya `https://ezycardiansyahfizri.github.io/wisatakita-prototype/`) untuk dicantumkan pada **Bab IV Subbab 4.4 (Link Prototype)** laporan Tahap 3 dan dibagikan kepada responden pengujian (Bab V).

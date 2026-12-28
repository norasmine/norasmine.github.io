# Portofolio Interaktif — Naura Jasmine Doelah

Website portofolio pribadi berbasis HTML, CSS, dan JavaScript murni (tanpa build step), siap diunggah langsung ke **`https://norasmine.github.io`** via GitHub Pages.

## Fitur Utama

- **Nuansa Gen Z Editorial × Formal + Statistika**: Palet ivory–charcoal–burgundy–dusty rose, *bell-curve* `N(0,1)` di slot foto hero, indikator progres baca `F(x)`, dan tata letak majalah yang rapi untuk rekruter/dosen.
- **Slot Foto Kosong (Siap Drop Nanti)**: Foto pribadi di Hero dan Polaroid sengaja dikosongkan dan diganti *editorial monogram placeholder* (`N.J.`) sampai foto siap kamu masukkan.
- **Eksplorer Interaktif X̄ Control Chart**: Pengunjung bisa ganti skenario (`Stable`, `Mean Shift`, `High Volatility`), geser batas kontrol `±1.5σ` sampai `±3.0σ`, dan klik titik mana pun untuk melihat Z-score serta status *In-Control / Out-of-Control* (diberi label simulasi ilustratif).
- **Grafik Distribusi Peran Interaktif**: Klik batang distribusi (`Head / Supervisor`, `2026 Term`, `2025 Term`) untuk menyaring daftar 7 peran organisasi secara langsung.
- **Galeri / Vault Sertifikat (10 Slot)**: Setiap pengalaman kerja, publikasi riset, dan organisasi punya tombol **Certificate** yang membuka *lightbox modal* (`Prev/Next` + keyboard `← → Esc`). Mendukung **Pratinjau file lokal** untuk mengetes PDF/JPG sebelum diunggah.
- **Skills Cross-Highlighter**: Klik tombol skill (`R`, `SQL`, `Leadership`, dll.) untuk melihat bukti kaitannya dengan mata kuliah, riset, atau pengalaman di CV.
- **Toggle Bahasa (EN / ID)**: Seluruh konten dan label interaktif bisa diganti antara Bahasa Inggris dan Bahasa Indonesia.

## Struktur Folder

```text
naura-portfolio/
├── index.html          # Struktur halaman & seluruh isi CV
├── styles.css          # Sistem desain editorial & responsif
├── script.js           # Konfigurasi foto/sertifikat & fitur interaktif
├── assets/
│   ├── certs/          # Taruh file sertifikat PDF/JPG/PNG di sini
│   ├── rupiah-research.jpg
│   ├── statistics-desk.jpg
│   └── Naura_Jasmine_Doelah_CV.pdf
└── README.md
```

## Cara Menambahkan Foto Pribadi Nanti

1. Masukkan foto kamu ke folder `assets/`, misalnya:
   - `assets/hero-photo.png` (disarankan PNG transparan agar rapi di atas *arch* burgundy)
   - `assets/profile-photo.jpg` (rasio 1:1 / kotak untuk kartu Polaroid)
2. Buka `script.js`, lalu isi objek `SITE_CONFIG` di bagian paling atas:
   ```js
   const SITE_CONFIG = {
     heroPhoto: "assets/hero-photo.png",
     polaroidPhoto: "assets/profile-photo.jpg"
   };
   ```

## Cara Menambahkan Sertifikat Nanti

1. Simpan file sertifikat (`.pdf`, `.jpg`, `.png`, atau `.webp`) ke dalam folder `assets/certs/`.
2. Buka `script.js`, cari array `CERTIFICATES`, lalu isi kolom `file` sesuai ID pengalaman:
   ```js
   {
     id: "org-himasta-2026",
     ...
     file: "assets/certs/himasta-2026.pdf"
   }
   ```
3. Titik indikator pada tombol **Certificate** otomatis berubah menjadi hijau ketika file sudah terpasang, dan pengunjung bisa melihat serta mengunduh sertifikat langsung dari modal.

## Cara Upload ke `https://norasmine.github.io`

1. Buat repository baru di akun GitHub **`https://github.com/norasmine`** dengan nama persis:
   ```
   norasmine.github.io
   ```
   *(Pastikan visibility = **Public**, dan jangan centang "Add a README file" agar tidak bentrok saat push).*
2. Jalankan perintah berikut di terminal dari dalam folder proyek ini:
   ```bash
   git remote add origin https://github.com/norasmine/norasmine.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. Buka repository `norasmine.github.io` → **Settings** → **Pages**.
4. Pada bagian **Build and deployment**, pastikan:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
5. Tunggu 1–2 menit. Portofolio kamu akan live di **`https://norasmine.github.io`**!

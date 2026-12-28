# Portofolio Editorial — Naura Jasmine Doelah

Website portofolio statis (HTML, CSS, JavaScript) untuk GitHub Pages: **https://norasmine.github.io/**

## Arah Desain
- **Palet Warna**: `#241C40` (dominan gelap & teks), `#F7F5EF` (latar terang editorial), `#6F4BF2` (judul, tombol, tautan), `#A38DF2` (sekunder & garis tipis), `#CDF27E` (aksen terbatas `<5%`, hanya di atas latar gelap).
- **Tipografi**: `Bodoni Moda` (judul) dan `Plus Jakarta Sans` (isi, label, UI, angka tabular).
- **Prinsip**: Formal, editorial, terstruktur, tanpa stiker, tulisan tangan, coretan, klip kertas, washi tape, emoji, atau sapaan santai.

## Struktur Folder
```text
norasmine.github.io/
├── index.html          # Struktur semantik 8 bagian + shell modal lembar arsip
├── styles.css          # Sistem desain editorial & responsif
├── data.js             # Seluruh data CV (EN/ID), foto, dokumentasi, sertifikat, & simulasi X̄
├── script.js           # Renderer dinamis, hover preview, modal arsip, filter, simulasi, & i18n
├── assets/
│   ├── certs/          # Simpan file sertifikat (PDF/JPG/PNG/WEBP)
│   ├── docs/           # Simpan foto dokumentasi pengalaman & organisasi
│   ├── rupiah-research.jpg
│   ├── statistics-desk.jpg
│   └── Naura_Jasmine_Doelah_CV.pdf
└── README.md
```

## Cara Memperbarui Data, Foto, dan Sertifikat
Seluruh data dipusatkan di **`data.js`**:
1. **Foto profil / hero**: taruh file di `assets/`, lalu isi `meta.heroPhoto` (mis. `"assets/portrait-hero.png"`) dan `meta.profilePhoto` (mis. `"assets/profile-formal.jpg"`).
2. **Foto dokumentasi**: taruh file di `assets/docs/`, lalu isi `previewPhoto` dan `documentation.photo` pada entri di `experiences`, `organisations`, atau `projects`.
3. **Sertifikat**: taruh file di `assets/certs/`, lalu isi `certificate.file` pada entri terkait.
4. **Bagian yang masih perlu dilengkapi dari CV**:
   - Periode kerja *Community Satisfaction Surveyor* (`RSUP Dr. Hasan Sadikin Bandung`).
   - Detail lengkap riset *Analisis Performa Rupiah terhadap Mata Uang Global Menggunakan X̄ Control Chart*: latar belakang, sumber penyedia data, hasil kuantitatif, perangkat lunak yang digunakan, dan peran kepenulisan.
   - Rincian 5 program BE Himasta 2026 (`LKMM`, `SPL`, `PMB`, `Open House`, `Himasta Regeneration`), nama 3 tim `SPL 2026`, nama 2 departemen `BEM KEMA FMIPA`, dan rincian program kaderisasi `2025`.
   - Bukti proyek spesifik untuk `Python`, `Microsoft Excel`, `Google Colab`, `HTML`, dan `JavaScript`.

# Portofolio — Naura Jasmine Doelah

Website portofolio interaktif **Dark Mode** berbasis HTML, CSS, dan JavaScript statis untuk GitHub Pages: **https://norasmine.github.io/**

## Palet Warna & Konsep
- **Space Cadet** `#192853` (latar utama dark mode) & **Deep Navy** `#101B3B` (kontras antar bagian)
- **Gargoyle Gas** `#FFE14E` (aksen utama modern, tombol, highlight, dan batas grafik kontrol)
- **Alice Blue** `#EFF8FF` (teks utama & kartu kontras dossier/kontak)
- **Konsep**: Dinamis editorial modern — cover `PORTFOLIO` berlapis di belakang *arch* foto + tanda tangan italic `Naura Jasmine`, kartu *ID Dossier* Polaroid berklip kertas, spread kerja bernomor besar (`01`/`02`), *bento grid* organisasi, eksplorer interaktif **X̄ control chart**, **Certificate Vault** (10 slot), dan kartu penutup surat (*"and that's a wrap!"*).

## Struktur Folder
```text
norasmine.github.io/
├── index.html          # Struktur halaman & shell modal detail
├── styles.css          # Sistem desain Dark Mode modern & responsif
├── data.js             # Seluruh data CV (EN/ID), foto, sertifikat, & simulasi X̄
├── script.js           # Interaktivitas, hover preview, modal, filter, & i18n
├── assets/
│   ├── certs/          # Simpan file sertifikat PDF/JPG/PNG/WEBP di sini
│   ├── docs/           # Simpan foto dokumentasi di sini
│   ├── rupiah-research.jpg
│   ├── statistics-desk.jpg
│   └── Naura_Jasmine_Doelah_CV.pdf
└── README.md
```

Seluruh pembaruan teks, foto profil (`meta.heroPhoto`, `meta.profilePhoto`), foto dokumentasi, dan sertifikat dilakukan cukup di file **`data.js`**.

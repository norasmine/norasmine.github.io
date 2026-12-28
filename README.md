# Template Portofolio Monokrom (Hitam Putih)

Template website portofolio editorial monokrom berbasis HTML, CSS, dan JavaScript statis (tanpa *build step*), siap langsung di-host di **GitHub Pages**.

## Struktur Folder

```text
portfolio-monochrome/
├── index.html      # Struktur 8 halaman + modal detail
├── styles.css      # Sistem desain monokrom (#0D0D0D, #171717, #F2F2F2, #A3A3A3, #333333)
├── script.js       # Data placeholder, render grid, filter, dan pop-up detail
├── assets/         # Tempat foto (otomatis hitam putih via CSS) & file sertifikat
└── README.md
```

## Cara Mengisi Konten

1. Ganti teks placeholder (`[...]`) di `index.html` untuk bagian Sampul, Profil, Daftar Isi, dan Penutup.
2. Ganti array `EXPERIENCE_ITEMS`, `ORGANISATION_ITEMS`, `PROJECT_ITEMS`, dan `GALLERY_ITEMS` di `script.js`.
3. Simpan seluruh foto ke folder `assets/` (CSS otomatis menerapkan filter `grayscale(100%)`).

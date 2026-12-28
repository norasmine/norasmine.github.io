/* ==========================================================
   Naura Jasmine Doelah — Interactive Portfolio Script
   Drop-in Config Guide:
   1. To add your personal photos later, copy them into assets/
      and fill SITE_CONFIG below (e.g. "assets/hero-photo.png").
   2. To add certificates later, copy PDF/JPG/PNG files into
      assets/certs/ and fill the `file` field inside CERTIFICATES.
   ========================================================== */

const SITE_CONFIG = {
  heroPhoto: "",     // e.g. "assets/hero-photo.png" (transparent PNG looks best!)
  polaroidPhoto: ""  // e.g. "assets/profile-photo.jpg"
};

const CERTIFICATES = [
  {
    id: "work-aslab",
    title: "Laboratory Assistant, Database Course",
    titleId: "Asisten Laboratorium, Mata Kuliah Basis Data",
    org: "Department of Statistics, Universitas Padjadjaran",
    period: "Feb 2026 – Jul 2026",
    file: "" // e.g. "assets/certs/aslab-database-2026.pdf"
  },
  {
    id: "work-rshs",
    title: "Community Satisfaction Surveyor",
    titleId: "Surveyor Kepuasan Masyarakat",
    org: "RSUP Dr. Hasan Sadikin Bandung",
    period: "Field Survey · Bandung, West Java",
    file: ""
  },
  {
    id: "research-snsa",
    title: "Publication: Analisis Performa Rupiah (X̄ Control Chart)",
    titleId: "Publikasi: Analisis Performa Rupiah (X̄ Control Chart)",
    org: "Seminar Nasional Statistika Aktuaria V",
    period: "2026",
    file: ""
  },
  {
    id: "org-himasta-2026",
    title: "Head of the Cadre Development Department",
    titleId: "Kepala Departemen Pengembangan Sumber Daya Anggota",
    org: "BE Himasta FMIPA Unpad",
    period: "Jan 2026 – Dec 2026",
    file: ""
  },
  {
    id: "org-spl-2026",
    title: "Project Supervisor (115 Staff · 3 Teams)",
    titleId: "Project Supervisor (115 Staf · 3 Tim)",
    org: "Studi Pengenalan Lingkungan",
    period: "Feb 2026 – Dec 2026",
    file: ""
  },
  {
    id: "org-statday-2026",
    title: "Liaison Officer Division Staff",
    titleId: "Staf Divisi Liaison Officer",
    org: "Statistics Day",
    period: "Mar 2026 – Dec 2026",
    file: ""
  },
  {
    id: "org-bem-2025",
    title: "Associate of the Internal Control Unit",
    titleId: "Associate Internal Control Unit",
    org: "BEM KEMA FMIPA Unpad",
    period: "Mar 2025 – Feb 2026",
    file: ""
  },
  {
    id: "org-spl-2025",
    title: "Project Supervisor (Medical Division)",
    titleId: "Project Supervisor (Divisi Medis)",
    org: "Studi Pengenalan Lingkungan",
    period: "Mar 2025 – Nov 2025",
    file: ""
  },
  {
    id: "org-mipa-2025",
    title: "Head of Facilitator Division",
    titleId: "Kepala Divisi Fasilitator",
    org: "MIPA Bersatu",
    period: "Jul 2025 – Nov 2025",
    file: ""
  },
  {
    id: "org-himasta-2025",
    title: "Cadre Development Department Staff",
    titleId: "Staf Departemen Pengembangan Sumber Daya Anggota",
    org: "BE Himasta FMIPA Unpad",
    period: "Jan 2025 – Dec 2025",
    file: ""
  }
];

/* Illustrative standardized Z-score series for interactive X̄ chart demo */
const XBAR_SCENARIOS = {
  stable: {
    labelEn: "Stable (In-Control)",
    labelId: "Stabil (Terkendali)",
    points: [
      { period: "2021 Q2", z: 0.42 },
      { period: "2021 Q4", z: -0.65 },
      { period: "2022 Q2", z: 0.18 },
      { period: "2022 Q4", z: 0.94 },
      { period: "2023 Q2", z: -0.32 },
      { period: "2023 Q4", z: 0.55 },
      { period: "2024 Q2", z: -0.88 },
      { period: "2024 Q4", z: 0.26 },
      { period: "2025 Q1", z: 0.71 },
      { period: "2025 Q3", z: -0.49 },
      { period: "2025 Q4", z: 0.14 },
      { period: "2026 Q1", z: -0.22 }
    ]
  },
  shift: {
    labelEn: "Mean Shift",
    labelId: "Pergeseran Rata-rata",
    points: [
      { period: "2021 Q2", z: -0.25 },
      { period: "2021 Q4", z: 0.18 },
      { period: "2022 Q2", z: -0.10 },
      { period: "2022 Q4", z: 0.62 },
      { period: "2023 Q2", z: 1.05 },
      { period: "2023 Q4", z: 1.48 },
      { period: "2024 Q2", z: 1.72 },
      { period: "2024 Q4", z: 2.15 },
      { period: "2025 Q1", z: 1.64 },
      { period: "2025 Q3", z: 2.38 },
      { period: "2025 Q4", z: 1.82 },
      { period: "2026 Q1", z: 1.32 }
    ]
  },
  volatile: {
    labelEn: "High Volatility",
    labelId: "Volatilitas Tinggi",
    points: [
      { period: "2021 Q2", z: 0.85 },
      { period: "2021 Q4", z: -1.62 },
      { period: "2022 Q2", z: 2.28 },
      { period: "2022 Q4", z: -0.94 },
      { period: "2023 Q2", z: 1.56 },
      { period: "2023 Q4", z: -2.41 },
      { period: "2024 Q2", z: 0.44 },
      { period: "2024 Q4", z: 2.65 },
      { period: "2025 Q1", z: -1.88 },
      { period: "2025 Q3", z: 1.92 },
      { period: "2025 Q4", z: -0.60 },
      { period: "2026 Q1", z: 2.12 }
    ]
  }
};

/* Skill-to-CV evidence mapping (strictly grounded in the attached CV) */
const SKILL_EVIDENCE = {
  R: {
    name: "R",
    en: "Applied across Statistics coursework and projects at Universitas Padjadjaran, including statistical modeling, time series, spatial analysis, data mining, and statistical quality control.",
    id: "Digunakan dalam perkuliahan dan proyek Statistika di Universitas Padjadjaran, mencakup pemodelan statistika, deret waktu, analisis spasial, data mining, dan pengendalian kualitas statistika.",
    links: [
      { label: "Education · Unpad", href: "#education" },
      { label: "Research · X̄ Control Chart", href: "#research" }
    ]
  },
  Python: {
    name: "Python",
    en: "Listed in technical toolkit for data processing and statistical exploration — ready to link future notebooks and projects from github.com/norasmine.",
    id: "Tercantum dalam toolkit teknis untuk pengolahan data dan eksplorasi statistika — siap ditautkan ke proyek notebook mendatang di github.com/norasmine.",
    links: [{ label: "GitHub Profile ↗", href: "https://github.com/norasmine", external: true }]
  },
  SQL: {
    name: "SQL",
    en: "Taught and debugged weekly as Laboratory Assistant for the Database Course, guiding more than 30 students through relational queries and result interpretation.",
    id: "Diajarkan dan di-debug setiap minggu sebagai Asisten Laboratorium Mata Kuliah Basis Data, membimbing lebih dari 30 mahasiswa dalam kueri relasional dan interpretasi hasil.",
    links: [{ label: "Work 01 · Database Lab Assistant", href: "#exp-work-1" }]
  },
  Excel: {
    name: "Microsoft Excel",
    en: "Part of core analytical toolkit supporting structured survey recording, spreadsheet organization, and quantitative summaries.",
    id: "Bagian dari perangkat analisis utama untuk pencatatan survei terstruktur, pengelolaan spreadsheet, dan ringkasan kuantitatif.",
    links: [{ label: "Work 02 · RSUP Dr. Hasan Sadikin", href: "#exp-work-2" }]
  },
  Colab: {
    name: "Google Colab",
    en: "Cloud notebook environment included in technical toolkit for collaborative Python data workflows — ready to connect future repositories.",
    id: "Lingkungan notebook berbasis cloud dalam toolkit teknis untuk alur kerja data Python secara kolaboratif.",
    links: [{ label: "GitHub Profile ↗", href: "https://github.com/norasmine", external: true }]
  },
  HTML: {
    name: "HTML",
    en: "Used to structure semantic web pages — including this portfolio built directly for GitHub Pages.",
    id: "Digunakan untuk menyusun halaman web semantik — termasuk website portofolio ini yang siap diunggah ke GitHub Pages.",
    links: [{ label: "GitHub Profile ↗", href: "https://github.com/norasmine", external: true }]
  },
  JS: {
    name: "JavaScript",
    en: "Used for client-side interactivity such as this site's X̄ control chart explorer, certificate modal, bilingual switcher, and cross-linked filters.",
    id: "Digunakan untuk interaktivitas sisi klien seperti simulator X̄ control chart, modal sertifikat, switcher bahasa EN/ID, dan filter interaktif pada portofolio ini.",
    links: [{ label: "Try X̄ Chart Explorer", href: "#research" }]
  },
  Leadership: {
    name: "Leadership",
    en: "Demonstrated across Head of Cadre Development (team of 9), Head of Facilitator Division (33 facilitators, 900+ students), and Project Supervisor roles (115 staff).",
    id: "Terbukti melalui peran Kepala Departemen Pengembangan SDM (tim 9 orang), Kepala Divisi Fasilitator (33 fasilitator, 900+ mahasiswa), dan Project Supervisor (115 staf).",
    links: [
      { label: "BE Himasta 2026", href: "#org-1" },
      { label: "MIPA Bersatu 2025", href: "#org-6" },
      { label: "SPL 2026", href: "#org-2" }
    ]
  },
  ProjectMgmt: {
    name: "Project Management",
    en: "Ran 6 main cadre programs from early planning to evaluation, built the Himasta Regeneration roadmap, and supervised cross-team execution at SPL.",
    id: "Menjalankan 6 program utama kaderisasi dari perencanaan hingga evaluasi, menyusun roadmap Himasta Regeneration, serta mengawasi eksekusi lintas tim di SPL.",
    links: [
      { label: "BE Himasta 2026", href: "#org-1" },
      { label: "SPL 2026", href: "#org-2" },
      { label: "BE Himasta 2025", href: "#org-7" }
    ]
  },
  PublicSpeaking: {
    name: "Public Speaking",
    en: "Honed through weekly lab instruction (30+ students), consistent briefings across 33 facilitators, and participant-facing coordination at Statistics Day.",
    id: "Diasah melalui pengajaran praktikum mingguan (30+ mahasiswa), penyampaian arahan konsisten kepada 33 fasilitator, dan koordinasi peserta di Statistics Day.",
    links: [
      { label: "Lab Assistant 2026", href: "#exp-work-1" },
      { label: "MIPA Bersatu 2025", href: "#org-6" }
    ]
  },
  TeamMgmt: {
    name: "Team Management",
    en: "Supervised 115 staff across 3 project teams (SPL 2026), led 11 Medical Division staff (SPL 2025), and matched committee staff via Lokakarya SDM.",
    id: "Mendampingi 115 staf di 3 tim proyek (SPL 2026), memimpin 11 staf Divisi Medis (SPL 2025), serta memetakan staf panitia melalui Lokakarya SDM.",
    links: [
      { label: "SPL 2026", href: "#org-2" },
      { label: "SPL 2025", href: "#org-5" }
    ]
  },
  Communication: {
    name: "Communication",
    en: "Central to direct respondent surveys at RSUP Dr. Hasan Sadikin, bridging departments at BEM KEMA FMIPA, and liaising with Blazture artist management.",
    id: "Kunci dalam survei langsung responden RSUP Dr. Hasan Sadikin, menjadi jembatan antar departemen di BEM KEMA FMIPA, dan berkoordinasi dengan manajemen artis Blazture.",
    links: [
      { label: "RSUP Dr. Hasan Sadikin", href: "#exp-work-2" },
      { label: "BEM KEMA 2025", href: "#org-4" },
      { label: "Statistics Day 2026", href: "#org-3" }
    ]
  }
};

const TRANSLATIONS = {
  id: {
    "nav.about": "Tentang",
    "nav.education": "Pendidikan",
    "nav.experience": "Pengalaman",
    "nav.research": "Riset",
    "nav.leadership": "Organisasi",
    "nav.skills": "Keahlian",
    "nav.contact": "Kontak",
    "nav.cv": "Unduh CV",

    "hero.greeting": "Hai, selamat datang di portofolioku.",
    "hero.photoSlot": "Slot foto · nyusul",
    "hero.lead":
      "Mahasiswa Statistika tahun ketiga di Universitas Padjadjaran — berfokus mengubah data menjadi wawasan yang jelas, memimpin tim secara terstruktur, dan mendukung pengambilan keputusan yang tepat.",
    "hero.ctaWork": "Coba Grafik Interaktif",
    "hero.ctaCerts": "Galeri Sertifikat (10)",
    "hero.ctaCv": "CV PDF ↓",

    "stats.gpa": "IPK · Unpad",
    "stats.currencies": "Mata Uang Dianalisis",
    "stats.students": "Mahasiswa Disambut",
    "stats.staff": "Staf Didampingi",

    "about.eyebrow": "PROFIL & RINGKASAN",
    "about.cardSubtitle": "KENALAN SINGKAT",
    "about.photoSlot": "Foto nyusul",
    "about.polaroidCaption": "Bogor → Jatinangor",
    "about.roleLabel": "PERAN",
    "about.roleVal": "Mahasiswa Statistika & Pemimpin Tim",
    "about.baseLabel": "DOMISILI",
    "about.trait1": "Berbasis Data",
    "about.trait2": "Teliti",
    "about.trait3": "Kolaboratif",
    "about.campusLabel": "UNIVERSITAS & ESTIMASI LULUS",
    "about.focusLabel": "FOKUS AKADEMIK",
    "about.focusVal": "Analisis statistika, pengolahan data & metode kuantitatif",
    "about.langLabel": "BAHASA",
    "about.pubLabel": "PUBLIKASI TERBARU",
    "about.pubVal": "Seminar Nasional Statistika Aktuaria V (2026)",
    "about.titlePart1": "Berpikir jernih,",
    "about.titlePart2": "berbasis data.",
    "about.summary":
      "Mahasiswa Statistika tahun ketiga di Universitas Padjadjaran dengan pengalaman di bidang kepemimpinan mahasiswa, manajemen program, dan pengolahan data. Melalui asisten praktikum laboratorium, survei lapangan, dan peran organisasi, saya belajar menyampaikan ide secara jelas, memperhatikan detail, serta membantu tim bekerja sama dengan baik. Tertarik menggunakan data untuk memahami masalah dan mendukung keputusan yang lebih baik.",
    "about.pillar1Title": "Ketelitian Statistika",
    "about.pillar1Desc":
      "Perkuliahan dan proyek di bidang pemodelan statistika, deret waktu, analisis spasial, data mining, manajemen basis data, dan pengendalian kualitas.",
    "about.pillar2Title": "Kepemimpinan Terstruktur",
    "about.pillar2Desc":
      "Pengalaman mengoordinasikan hingga 115 staf, 33 fasilitator, serta program mahasiswa berskala besar dari perencanaan awal hingga evaluasi.",
    "about.pillar3Title": "Komunikasi Lab & Lapangan",
    "about.pillar3Desc":
      "Pengalaman langsung membimbing 30+ mahasiswa dalam praktikum SQL mingguan dan memandu responden rumah sakit dalam survei data primer yang akurat.",

    "edu.eyebrow": "PENDIDIKAN & MATA KULIAH",
    "edu.degree":
      "Sarjana Statistika — Fokus pada analisis statistika, pengolahan data, dan metode kuantitatif",
    "edu.gpaLabel": "IPK Kumulatif",
    "edu.desc":
      "Mempelajari teori statistika, pengolahan data, dan metode kuantitatif dengan fokus mengubah data menjadi wawasan yang jelas dan bermanfaat. Memperoleh pengalaman praktis melalui mata kuliah dan proyek di bidang pemodelan statistika, deret waktu, analisis spasial, data mining, manajemen basis data, dan pengendalian kualitas statistika menggunakan R.",
    "edu.courseLabel": "MATA KULIAH & AREA PRAKTIS UTAMA",
    "edu.caption":
      "Fondasi kuantitatif — mengolah pengamatan mentah menjadi interpretasi yang terstruktur.",

    "work.eyebrow": "PENGALAMAN KERJA & LAPANGAN",
    "work.titlePart1": "Pengalaman",
    "work.titlePart2": "terapan.",
    "work.sub":
      "Peran langsung yang mencakup pengajaran laboratorium akademik serta pengumpulan data primer untuk evaluasi layanan kesehatan.",
    "work.tag1": "Pengajaran Akademik",
    "work.role1": "Asisten Laboratorium, Mata Kuliah Basis Data",
    "work.desc1":
      "Mendukung pembelajaran praktis pada mata kuliah Basis Data dengan membimbing lebih dari 30 mahasiswa setiap minggu dalam sesi laboratorium saat menerapkan konsep basis data dan SQL ke latihan langsung. Memberikan bantuan konseptual dan teknis, termasuk menemukan serta memperbaiki error pada kueri dan memahami hasilnya, sekaligus membantu menyiapkan materi praktikum, latihan, dan penilaian.",
    "work.h1a": "mahasiswa dibimbing/minggu",
    "work.h1b": "debugging kueri & konsep",
    "work.h1c": "materi & penilaian lab",
    "work.tag2": "Survei Lapangan",
    "work.role2": "Surveyor Kepuasan Masyarakat",
    "work.desc2":
      "Mengumpulkan data primer melalui survei kepuasan masyarakat terstruktur di RSUP Dr. Hasan Sadikin untuk membantu mengevaluasi kualitas layanan kesehatan. Berkomunikasi langsung dengan responden, memandu pengisian survei, dan memastikan setiap jawaban lengkap, konsisten, serta akurat. Mencatat masukan responden guna mendukung evaluasi dan peningkatan layanan.",
    "work.h2a": "data survei terstruktur",
    "work.h2b": "pemeriksaan akurasi & kelengkapan",
    "work.h2c": "umpan balik layanan kesehatan",

    "res.eyebrow": "RISET & LAB INTERAKTIF",
    "res.category": "PENGENDALIAN KUALITAS STATISTIKA · ANALISIS NILAI TUKAR",
    "res.desc":
      "Menganalisis performa Rupiah terhadap 155 mata uang global menggunakan data nilai tukar 2021–2026 dengan menerapkan standardisasi Z-score dan X̄ control chart. Dipublikasikan pada Seminar Nasional Statistika Aktuaria V (2026).",
    "res.s1t": "Ruang Lingkup & Dataset",
    "res.s1d": "155 mata uang global dibandingkan terhadap IDR selama periode pengamatan 2021–2026.",
    "res.s2t": "Standardisasi Z-Score",
    "res.s2d": "Menyamakan skala nilai tukar yang beragam agar pergerakan relatif dapat dievaluasi secara konsisten.",
    "res.s3t": "Pemantauan X̄ Control Chart",
    "res.s3d": "Menerapkan batas pengendalian kualitas statistika (UCL, CL, LCL) untuk memantau stabilitas dan pergeseran performa rata-rata.",
    "res.chartLabel": "EKSPLORER INTERAKTIF X̄ CONTROL CHART",
    "res.chartNote": "Simulasi ilustratif — bukan angka asli dari paper",
    "res.scenStable": "Stabil",
    "res.scenShift": "Geser Mean",
    "res.scenVolatile": "Volatilitas",
    "res.inspectHint": "Klik titik mana saja pada grafik untuk melihat nilai Z-score terstandardisasinya.",

    "lead.eyebrow": "PENGALAMAN ORGANISASI",
    "lead.titlePart1": "Memimpin tim,",
    "lead.titlePart2": "menjalankan program.",
    "lead.filterAll": "Semua",
    "lead.filterLead": "Ketua & Supervisor",
    "lead.imp1": "Mahasiswa baru FMIPA disambut",
    "lead.imp2": "Staf didampingi di 3 tim",
    "lead.imp3": "Fasilitator dari 9 himpunan",
    "lead.imp4": "Program utama kaderisasi",
    "lead.distTitle": "DISTRIBUSI PERAN (n = 7) — KLIK BATANG UNTUK FILTER",
    "lead.distHead": "Ketua / Supervisor",

    "org.r1.role": "Kepala Departemen Pengembangan Sumber Daya Anggota",
    "org.r1.b1": "Memimpin tim beranggotakan 9 orang dalam mengembangkan anggota Himasta, mulai dari perencanaan awal hingga evaluasi.",
    "org.r1.b2": "Menjalankan 6 program utama: Lokakarya SDM, LKMM, SPL, PMB, Open House, dan Himasta Regeneration.",
    "org.r1.b3": "Memetakan staf ke kepanitiaan SPL, Statistics Day, dan MUNAS XVIII melalui Lokakarya SDM sesuai minat dan kemampuan mereka.",
    "org.r2.role": "Project Supervisor",
    "org.r2.b1": "Mendampingi 115 staf di tiga tim proyek serta memantau perkembangan kerja mereka.",
    "org.r2.b2": "Bekerja sama dengan Project Officer dan Vice Project Officer untuk menyelesaikan permasalahan lintas tim.",
    "org.r3.role": "Staf Divisi Liaison Officer",
    "org.r3.b1": "Menjadi narahubung bagi peserta RASIO dan SNS serta membantu pertanyaan logistik selama acara berlangsung.",
    "org.r3.b2": "Berkoordinasi langsung dengan manajemen artis untuk mengatur jadwal dan kebutuhan teknis penampilan tamu Blazture.",
    "org.r4.role": "Associate Internal Control Unit",
    "org.r4.b1": "Berperan sebagai penghubung antara dua departemen dengan struktur organisasi yang lebih luas.",
    "org.r4.b2": "Menyampaikan masukan terkait pelaksanaan program dan budaya kerja, lalu menindaklanjutinya lintas departemen.",
    "org.r5.role": "Project Supervisor",
    "org.r5.b1": "Ikut merumuskan konsep dan tema program sejak tahap awal perencanaan.",
    "org.r5.b2": "Memimpin 11 staf Divisi Medis selama masa persiapan hingga hari pelaksanaan acara.",
    "org.r6.role": "Kepala Divisi Fasilitator",
    "org.r6.b1": "Memimpin 33 fasilitator dari 9 himpunan mahasiswa dalam menyambut lebih dari 900 mahasiswa baru FMIPA.",
    "org.r6.b2": "Menjaga konsistensi jadwal dan penyampaian informasi agar setiap kelompok memperoleh arahan yang sama.",
    "org.r7.role": "Staf Departemen Pengembangan Sumber Daya Anggota",
    "org.r7.b1": "Bertanggung jawab atas program Himasta Regeneration dan menyusun roadmap persiapan generasi pemimpin berikutnya.",
    "org.r7.b2": "Membantu merencanakan dan menjalankan program pengembangan kader lainnya sebagai bagian dari tim acara.",

    "skill.eyebrow": "KEAHLIAN & BAHASA",
    "skill.titlePart1": "Perangkat &",
    "skill.titlePart2": "kapabilitas.",
    "skill.note": "klik keahlian untuk melihat buktinya di CV",
    "skill.hardTitle": "Hard Skills",
    "skill.hardDesc":
      "Komputasi statistika, kueri basis data, analisis spreadsheet, dan dasar pengembangan halaman web.",
    "skill.softTitle": "Soft Skills",
    "skill.softDesc":
      "Dibangun melalui dua tahun kepemimpinan organisasi, asistensi lab, koordinasi lintas tim, dan public speaking.",
    "skill.langTitle": "Bahasa",
    "skill.langDesc":
      "Terbiasa berkolaborasi di lingkungan akademik, organisasi, maupun profesional menggunakan kedua bahasa ini.",
    "skill.evDefaultKicker": "BUKTI KEAHLIAN",
    "skill.evDefaultText":
      "Pilih salah satu tombol keahlian di atas untuk melihat keterkaitannya dengan mata kuliah, riset, atau pengalaman organisasi.",

    "cert.btn": "Sertifikat",
    "cert.pubBtn": "Sertifikat",
    "cert.openVault": "Buka Galeri Sertifikat",
    "cert.prev": "Sebelumnya",
    "cert.next": "Berikutnya",
    "cert.tryLocal": "Pratinjau file lokal",
    "cert.openOriginal": "Buka File",

    "contact.title1": "Mari bekerja",
    "contact.title2": "sama.",
    "contact.note": "dan selesai sudah — terima kasih!",
    "contact.salutation": "Terima kasih sudah meluangkan waktu melihat portofolio saya.",
    "contact.body":
      "Saya terbuka untuk kesempatan magang analisis data, kolaborasi riset, kerja sama kegiatan mahasiswa, maupun diskusi tentang bagaimana data membantu keputusan yang lebih jernih. Jangan ragu untuk menghubungi saya.",
    "contact.copy": "Salin",
    "contact.phoneLabel": "TELEPON / WHATSAPP",
    "contact.cvBtn": "Unduh CV Lengkap (PDF)",

    "footer.top": "Kembali ke atas ↑",
    "toast.copied": "Email berhasil disalin!",
    "toast.lang": "Bahasa diubah ke Bahasa Indonesia"
  },
  en: {
    "toast.copied": "Email copied to clipboard!",
    "toast.lang": "Language switched to English"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Store original English copy from DOM for clean round-trip toggling
  const i18nElements = document.querySelectorAll("[data-i18n]");
  i18nElements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!TRANSLATIONS.en[key]) {
      TRANSLATIONS.en[key] = el.textContent.trim();
    }
  });

  // ----------------------------------------
  // 0. Drop-in Personal Photo Slots
  // ----------------------------------------
  const heroImg = document.getElementById("hero-portrait-img");
  const heroSlot = document.getElementById("hero-photo-placeholder");
  if (SITE_CONFIG.heroPhoto && heroImg && heroSlot) {
    heroImg.src = SITE_CONFIG.heroPhoto;
    heroImg.hidden = false;
    heroSlot.hidden = true;
  }

  const polaroidImg = document.getElementById("polaroid-photo-img");
  const polaroidSlot = document.getElementById("polaroid-placeholder");
  if (SITE_CONFIG.polaroidPhoto && polaroidImg && polaroidSlot) {
    polaroidImg.src = SITE_CONFIG.polaroidPhoto;
    polaroidImg.hidden = false;
    polaroidSlot.hidden = true;
  }

  // Mark certificate trigger dots when real files are configured
  document.querySelectorAll(".cert-trigger[data-cert-id]").forEach((btn) => {
    const id = btn.getAttribute("data-cert-id");
    const cert = CERTIFICATES.find((c) => c.id === id);
    if (cert && cert.file) {
      btn.classList.add("has-file");
    }
  });

  // ----------------------------------------
  // 1. Sticky Nav + Scroll Progress Hairline
  // ----------------------------------------
  const siteNav = document.getElementById("site-nav");
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroScrollStat = document.getElementById("hero-scroll-stat");

  const handleScroll = () => {
    const y = window.scrollY;
    siteNav.classList.toggle("is-scrolled", y > 12);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, y / maxScroll));
    if (progressBar) {
      progressBar.style.width = `${(ratio * 100).toFixed(1)}%`;
    }
    if (heroScrollStat) {
      heroScrollStat.textContent = `F(x) = ${ratio.toFixed(2)} · BOGOR & SUMEDANG`;
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // ----------------------------------------
  // 2. Mobile Menu Drawer
  // ----------------------------------------
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const closeDrawer = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeDrawer();
  });

  // ----------------------------------------
  // 3. Toast Helper
  // ----------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (message) => {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  // ----------------------------------------
  // 4. Language Toggle (EN / ID)
  // ----------------------------------------
  const langButtons = document.querySelectorAll(".lang-btn");
  let currentLang = "en";
  let activeSkillKey = null;

  const setLanguage = (lang, announce = true) => {
    currentLang = lang;
    document.documentElement.lang = lang;

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    i18nElements.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = TRANSLATIONS[lang]?.[key];
      if (text) el.textContent = text;
    });

    renderXbarChart();
    if (activeSkillKey) renderSkillEvidence(activeSkillKey);
    if (!certModal.hidden) renderCertModal();
    updateFilterNote();

    if (announce) {
      showToast(TRANSLATIONS[lang]["toast.lang"]);
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang");
      if (target && target !== currentLang) setLanguage(target, true);
    });
  });

  // ----------------------------------------
  // 5. Interactive X-bar Control Chart Explorer
  // ----------------------------------------
  const xbarSvg = document.getElementById("xbar-svg");
  const sigmaSlider = document.getElementById("sigma-slider");
  const sigmaReadout = document.getElementById("sigma-readout");
  const labOocBadge = document.getElementById("lab-ooc-badge");
  const labInspector = document.getElementById("lab-inspector");
  const scenarioTabs = document.querySelectorAll(".lab-tab");

  let activeScenario = "stable";
  let sigmaLimit = 2.0;
  let selectedPointIdx = null;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const elSvg = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (text) node.textContent = text;
    return node;
  };

  const renderInspector = (pt) => {
    if (!labInspector) return;
    if (!pt) {
      labInspector.innerHTML =
        currentLang === "id"
          ? `<span class="mono-label">Klik titik mana saja pada grafik untuk melihat nilai Z-score terstandardisasinya.</span>`
          : `<span class="mono-label">Click any point on the chart to inspect its standardized Z-score.</span>`;
      return;
    }
    const isOoc = Math.abs(pt.z) > sigmaLimit;
    const sign = pt.z >= 0 ? "+" : "";
    const statusText = isOoc
      ? currentLang === "id"
        ? "DI LUAR BATAS (Out-of-Control)"
        : "OUT-OF-CONTROL"
      : currentLang === "id"
        ? "TERKENDALI (In-Control)"
        : "IN-CONTROL";
    labInspector.innerHTML = `
      <strong>${pt.period}</strong> &nbsp;&middot;&nbsp;
      Z = <strong>${sign}${pt.z.toFixed(2)}</strong> &nbsp;&middot;&nbsp;
      Limits: <strong>&plusmn;${sigmaLimit.toFixed(1)}&sigma;</strong> &nbsp;&middot;&nbsp;
      <span class="${isOoc ? "is-ooc-txt" : "is-ok-txt"}">${statusText}</span>
    `;
  };

  const renderXbarChart = () => {
    if (!xbarSvg) return;
    xbarSvg.innerHTML = "";

    const data = XBAR_SCENARIOS[activeScenario].points;
    const W = 500;
    const H = 175;
    const padL = 48;
    const padR = 22;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const zMax = 3.2;

    const mapX = (i) => padL + (i / (data.length - 1)) * plotW;
    const mapY = (z) => padT + ((zMax - z) / (zMax * 2)) * plotH;

    // Control band background
    const yUcl = mapY(sigmaLimit);
    const yLcl = mapY(-sigmaLimit);
    const yCl = mapY(0);

    xbarSvg.appendChild(
      elSvg("rect", {
        x: padL,
        y: yUcl,
        width: plotW,
        height: yLcl - yUcl,
        fill: "#F4F0EA"
      })
    );

    // Subtle outer guide frame
    xbarSvg.appendChild(
      elSvg("rect", {
        x: padL,
        y: padT,
        width: plotW,
        height: plotH,
        fill: "none",
        stroke: "#E2DBD0",
        "stroke-width": 1
      })
    );

    // UCL line
    xbarSvg.appendChild(
      elSvg("line", {
        x1: padL,
        y1: yUcl,
        x2: padL + plotW,
        y2: yUcl,
        stroke: "#7A2338",
        "stroke-width": 1.3,
        "stroke-dasharray": "5 4"
      })
    );
    xbarSvg.appendChild(
      elSvg("text", { x: 8, y: yUcl + 3, class: "svg-label-accent" }, "UCL")
    );

    // CL line
    xbarSvg.appendChild(
      elSvg("line", {
        x1: padL,
        y1: yCl,
        x2: padL + plotW,
        y2: yCl,
        stroke: "#1B1918",
        "stroke-width": 1,
        "stroke-dasharray": "3 3",
        opacity: 0.55
      })
    );
    xbarSvg.appendChild(elSvg("text", { x: 14, y: yCl + 3, class: "svg-label" }, "CL"));

    // LCL line
    xbarSvg.appendChild(
      elSvg("line", {
        x1: padL,
        y1: yLcl,
        x2: padL + plotW,
        y2: yLcl,
        stroke: "#7A2338",
        "stroke-width": 1.3,
        "stroke-dasharray": "5 4"
      })
    );
    xbarSvg.appendChild(
      elSvg("text", { x: 8, y: yLcl + 3, class: "svg-label-accent" }, "LCL")
    );

    // Polyline connecting series
    const ptsAttr = data.map((pt, idx) => `${mapX(idx).toFixed(1)},${mapY(pt.z).toFixed(1)}`).join(" ");
    xbarSvg.appendChild(
      elSvg("polyline", {
        fill: "none",
        stroke: "#1B1918",
        "stroke-width": 1.75,
        "stroke-linejoin": "round",
        points: ptsAttr
      })
    );

    // Points + count OOC
    let oocCount = 0;
    data.forEach((pt, idx) => {
      const isOoc = Math.abs(pt.z) > sigmaLimit;
      if (isOoc) oocCount++;
      const isSelected = selectedPointIdx === idx;
      const cx = mapX(idx);
      const cy = mapY(pt.z);

      if (isOoc) {
        xbarSvg.appendChild(
          elSvg("circle", {
            cx,
            cy,
            r: 8,
            fill: "rgba(122,35,56,0.14)",
            stroke: "#7A2338",
            "stroke-width": 1
          })
        );
      }

      const circle = elSvg("circle", {
        cx,
        cy,
        r: isSelected ? 6 : 4.2,
        fill: isOoc ? "#7A2338" : "#FAF8F4",
        stroke: isOoc ? "#7A2338" : "#1B1918",
        "stroke-width": isSelected ? 2.5 : 1.7,
        class: "xbar-pt",
        tabindex: 0,
        role: "button",
        "aria-label": `${pt.period}: Z = ${pt.z.toFixed(2)}`
      });

      const selectPt = () => {
        selectedPointIdx = idx;
        renderXbarChart();
        renderInspector(pt);
      };
      circle.addEventListener("click", selectPt);
      circle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPt();
        }
      });

      xbarSvg.appendChild(circle);

      // Sparse X-axis labels for crispness
      if (idx === 0 || idx === 3 || idx === 6 || idx === 9 || idx === data.length - 1) {
        xbarSvg.appendChild(
          elSvg(
            "text",
            {
              x: cx,
              y: H - 10,
              "text-anchor": idx === 0 ? "start" : idx === data.length - 1 ? "end" : "middle",
              class: "svg-year"
            },
            pt.period
          )
        );
      }
    });

    if (sigmaReadout) {
      sigmaReadout.textContent = `±${sigmaLimit.toFixed(1)}σ`;
    }
    if (labOocBadge) {
      labOocBadge.textContent =
        currentLang === "id"
          ? `${oocCount} / ${data.length} di luar batas`
          : `${oocCount} / ${data.length} out-of-control`;
      labOocBadge.classList.toggle("is-alert", oocCount > 0);
    }

    if (selectedPointIdx !== null && data[selectedPointIdx]) {
      renderInspector(data[selectedPointIdx]);
    } else {
      renderInspector(null);
    }
  };

  scenarioTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeScenario = tab.getAttribute("data-scenario");
      selectedPointIdx = null;
      scenarioTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderXbarChart();
    });
  });

  if (sigmaSlider) {
    sigmaSlider.addEventListener("input", () => {
      sigmaLimit = parseFloat(sigmaSlider.value);
      renderXbarChart();
    });
  }

  renderXbarChart();

  // ----------------------------------------
  // 6. Organisational Filter Tabs + Distribution Chart Sync
  // ----------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const distRows = document.querySelectorAll(".dist-row[data-filter-sync]");
  const ledgerItems = document.querySelectorAll("#leadership-list .ledger-item");
  const distActiveNote = document.getElementById("dist-active-note");
  let currentFilter = "all";

  const updateFilterNote = () => {
    const visible = Array.from(ledgerItems).filter((el) => !el.classList.contains("is-hidden")).length;
    if (distActiveNote) {
      distActiveNote.textContent =
        currentLang === "id"
          ? `Menampilkan: ${visible} / ${ledgerItems.length}`
          : `Showing: ${visible} / ${ledgerItems.length}`;
    }
  };

  const applyOrgFilter = (filter) => {
    currentFilter = filter;
    filterButtons.forEach((b) => {
      const isActive = b.getAttribute("data-filter") === filter;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    distRows.forEach((row) => {
      row.classList.toggle("is-active", row.getAttribute("data-filter-sync") === filter);
    });

    ledgerItems.forEach((item) => {
      const year = item.getAttribute("data-year");
      const type = item.getAttribute("data-type");
      const matches =
        filter === "all" ||
        (filter === "2026" && year === "2026") ||
        (filter === "2025" && year === "2025") ||
        (filter === "head" && type === "head");

      item.classList.toggle("is-hidden", !matches);
      if (matches) item.classList.add("is-visible");
    });

    updateFilterNote();
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyOrgFilter(btn.getAttribute("data-filter")));
  });

  distRows.forEach((row) => {
    row.addEventListener("click", () => {
      const target = row.getAttribute("data-filter-sync");
      applyOrgFilter(currentFilter === target ? "all" : target);
    });
  });

  // ----------------------------------------
  // 7. Certificate Lightbox Vault Modal (with local preview!)
  // ----------------------------------------
  const certModal = document.getElementById("cert-modal");
  const certBackdrop = document.getElementById("cert-modal-backdrop");
  const certCloseBtn = document.getElementById("cert-modal-close");
  const certModalIndex = document.getElementById("cert-modal-index");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalMeta = document.getElementById("cert-modal-meta");
  const certModalStage = document.getElementById("cert-modal-stage");
  const certPrevBtn = document.getElementById("cert-prev-btn");
  const certNextBtn = document.getElementById("cert-next-btn");
  const certLocalFile = document.getElementById("cert-local-file");
  const certDownloadLink = document.getElementById("cert-download-link");
  const openVaultBtn = document.getElementById("open-vault-btn");
  const heroVaultBtn = document.getElementById("hero-cta-certs");

  let activeCertIdx = 0;
  // Temporary client-side previews so Naura can test files before uploading
  const localPreviews = {};

  const renderCertModal = () => {
    const cert = CERTIFICATES[activeCertIdx];
    const displayTitle = currentLang === "id" ? cert.titleId : cert.title;
    const numStr = String(activeCertIdx + 1).padStart(2, "0");

    certModalIndex.textContent = `${numStr} / ${CERTIFICATES.length}`;
    certModalTitle.textContent = displayTitle;
    certModalMeta.textContent = `${cert.org} · ${cert.period}`;

    const preview = localPreviews[cert.id];
    const fileUrl = preview ? preview.url : cert.file;
    const isPdf = preview
      ? preview.type === "application/pdf" || preview.name.toLowerCase().endsWith(".pdf")
      : fileUrl && fileUrl.toLowerCase().endsWith(".pdf");

    certModalStage.innerHTML = "";

    if (fileUrl) {
      if (isPdf) {
        const frame = document.createElement("iframe");
        frame.src = fileUrl;
        frame.title = displayTitle;
        frame.className = "cert-real-pdf";
        certModalStage.appendChild(frame);
      } else {
        const img = document.createElement("img");
        img.src = fileUrl;
        img.alt = displayTitle;
        img.className = "cert-real-img";
        certModalStage.appendChild(img);
      }
      certDownloadLink.href = fileUrl;
      certDownloadLink.hidden = false;
    } else {
      const sheet = document.createElement("div");
      sheet.className = "cert-placeholder-sheet";
      const note =
        currentLang === "id"
          ? `Slot sertifikat siap diisi. Taruh file PDF/JPG ke <code>assets/certs/</code> lalu isi field <code>file</code> untuk ID <code>${cert.id}</code> di <code>script.js</code> — atau klik <strong>Pratinjau file lokal</strong> di bawah untuk melihat hasilnya sekarang.`
          : `Certificate slot ready. Drop your PDF/JPG into <code>assets/certs/</code> and set the <code>file</code> field for <code>${cert.id}</code> in <code>script.js</code> — or click <strong>Preview local file</strong> below to test how it looks right now.`;
      sheet.innerHTML = `
        <span class="cert-sheet-issuer">${cert.org}</span>
        <div class="cert-sheet-role">${displayTitle}</div>
        <span class="cert-sheet-period">${cert.period}</span>
        <p class="cert-sheet-note">${note}</p>
      `;
      certModalStage.appendChild(sheet);
      certDownloadLink.hidden = true;
    }
  };

  const openCertModal = (index = 0) => {
    activeCertIdx = (index + CERTIFICATES.length) % CERTIFICATES.length;
    renderCertModal();
    certModal.hidden = false;
    document.body.classList.add("modal-open");
    certCloseBtn.focus();
  };

  const closeCertModal = () => {
    certModal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  document.querySelectorAll(".cert-trigger[data-cert-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-cert-id");
      const idx = CERTIFICATES.findIndex((c) => c.id === id);
      openCertModal(idx >= 0 ? idx : 0);
    });
  });

  if (openVaultBtn) openVaultBtn.addEventListener("click", () => openCertModal(0));
  if (heroVaultBtn) heroVaultBtn.addEventListener("click", () => openCertModal(0));
  if (certCloseBtn) certCloseBtn.addEventListener("click", closeCertModal);
  if (certBackdrop) certBackdrop.addEventListener("click", closeCertModal);

  if (certPrevBtn) {
    certPrevBtn.addEventListener("click", () => {
      activeCertIdx = (activeCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length;
      renderCertModal();
    });
  }

  if (certNextBtn) {
    certNextBtn.addEventListener("click", () => {
      activeCertIdx = (activeCertIdx + 1) % CERTIFICATES.length;
      renderCertModal();
    });
  }

  if (certLocalFile) {
    certLocalFile.addEventListener("change", () => {
      const file = certLocalFile.files?.[0];
      if (!file) return;
      const cert = CERTIFICATES[activeCertIdx];
      if (localPreviews[cert.id]) {
        URL.revokeObjectURL(localPreviews[cert.id].url);
      }
      localPreviews[cert.id] = {
        url: URL.createObjectURL(file),
        type: file.type,
        name: file.name
      };
      // Temporarily mark dot green for this session
      document
        .querySelectorAll(`.cert-trigger[data-cert-id="${cert.id}"]`)
        .forEach((b) => b.classList.add("has-file"));
      renderCertModal();
      showToast(
        currentLang === "id"
          ? `Pratinjau lokal: ${file.name}`
          : `Local preview loaded: ${file.name}`
      );
      certLocalFile.value = "";
    });
  }

  document.addEventListener("keydown", (e) => {
    if (certModal.hidden) return;
    if (e.key === "Escape") closeCertModal();
    if (e.key === "ArrowLeft") {
      activeCertIdx = (activeCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length;
      renderCertModal();
    }
    if (e.key === "ArrowRight") {
      activeCertIdx = (activeCertIdx + 1) % CERTIFICATES.length;
      renderCertModal();
    }
  });

  // ----------------------------------------
  // 8. Interactive Skills Evidence Explorer
  // ----------------------------------------
  const skillButtons = document.querySelectorAll(".skill-token[data-skill]");
  const evidenceKicker = document.getElementById("evidence-kicker");
  const evidenceText = document.getElementById("evidence-text");
  const evidenceLinks = document.getElementById("evidence-links");

  const renderSkillEvidence = (skillKey) => {
    const info = SKILL_EVIDENCE[skillKey];
    if (!info) return;
    evidenceKicker.textContent =
      currentLang === "id" ? `BUKTI · ${info.name.toUpperCase()}` : `EVIDENCE · ${info.name.toUpperCase()}`;
    evidenceText.textContent = currentLang === "id" ? info.id : info.en;
    evidenceLinks.innerHTML = "";
    info.links.forEach((lnk) => {
      const a = document.createElement("a");
      a.href = lnk.href;
      a.className = "evidence-link";
      a.textContent = lnk.label;
      if (lnk.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else if (lnk.href.startsWith("#org-")) {
        // Ensure filtered items become visible when jumping straight to them
        a.addEventListener("click", () => applyOrgFilter("all"));
      }
      evidenceLinks.appendChild(a);
    });
  };

  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-skill");
      activeSkillKey = key;
      skillButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderSkillEvidence(key);
    });
  });

  // ----------------------------------------
  // 9. Copy Email Button
  // ----------------------------------------
  const copyBtn = document.getElementById("copy-email-btn");
  const copyBtnText = document.getElementById("copy-btn-text");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      const prev = copyBtnText.textContent;
      copyBtnText.textContent = currentLang === "id" ? "Tersalin!" : "Copied!";
      showToast(TRANSLATIONS[currentLang]["toast.copied"]);
      setTimeout(() => {
        copyBtnText.textContent = prev;
      }, 1800);
    });
  }

  // ----------------------------------------
  // 10. Scroll Reveal & Scrollspy
  // ----------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const navLinks = document.querySelectorAll("#nav-links a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
});

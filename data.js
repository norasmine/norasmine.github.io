/* ==========================================================================
   PORTFOLIO DATA — Naura Jasmine Doelah
   Satu file terpisah agar seluruh isi portofolio, foto, dokumentasi,
   dan sertifikat mudah diperbarui tanpa mengubah index.html atau script.js.

   SUMBER DATA UTAMA: Naura_Jasmine_Doelah-resume_(16).pdf
   Catatan: Informasi yang belum tercantum di CV ditandai secara eksplisit
   dengan status "missing" ("Perlu dilengkapi") — tidak ada data yang dikarang.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  meta: {
    siteUrl: "https://norasmine.github.io/",
    cvPdf: "assets/Naura_Jasmine_Doelah_CV.pdf",
    // Isi path foto setelah file dimasukkan ke folder assets/
    // Contoh: "assets/portrait-hero.png" (disarankan PNG transparan / cut-out)
    heroPhoto: "",
    // Contoh: "assets/profile-formal.jpg"
    profilePhoto: ""
  },

  profile: {
    name: "Naura Jasmine Doelah",
    monogram: "NJ",
    location: "Bogor, West Java, Indonesia",
    phoneRaw: "85697055949",
    // Catatan audit: di CV tertulis "85697055949" tanpa awalan 0/+62.
    // Diformat standar Indonesia (+62) untuk tautan telepon/WhatsApp.
    phoneDisplay: "+62 856-9705-5949",
    phoneHref: "https://wa.me/6285697055949",
    email: "norasminework@gmail.com",
    linkedinLabel: "linkedin.com/in/naurajasminedoelah",
    linkedinUrl: "https://www.linkedin.com/in/naurajasminedoelah",
    githubLabel: "github.com/norasmine",
    githubUrl: "https://github.com/norasmine",
    summary: {
      en: "Third-year Statistics student at Universitas Padjadjaran with experience in student leadership, program management, and working with data. Through laboratory teaching, field surveys, and organizational roles, I have learned to explain ideas clearly, pay attention to detail, and help teams work well together. Interested in using data to understand problems and support better decisions.",
      id: "Mahasiswa Statistika tahun ketiga di Universitas Padjadjaran dengan pengalaman dalam kepemimpinan mahasiswa, manajemen program, dan pengolahan data. Melalui pengajaran laboratorium, survei lapangan, dan peran organisasi, saya belajar menyampaikan ide secara jelas, memperhatikan detail, serta membantu tim bekerja sama dengan baik. Tertarik menggunakan data untuk memahami masalah dan mendukung pengambilan keputusan yang lebih baik."
    },
    highlights: [
      { value: "30", suffix: "+", label: { en: "Students Taught Weekly (SQL Lab)", id: "Mahasiswa Dibimbing / Minggu (Lab SQL)" } },
      { value: "155", suffix: "", label: { en: "Global Currencies Analyzed", id: "Mata Uang Global Dianalisis" } },
      { value: "900", suffix: "+", label: { en: "New FMIPA Students Welcomed", id: "Mahasiswa Baru FMIPA Disambut" } },
      { value: "115", suffix: "", label: { en: "Staff Accompanied (SPL 2026)", id: "Staf Didampingi (SPL 2026)" } }
    ]
  },

  education: {
    institution: "Universitas Padjadjaran",
    location: "Sumedang, West Java, Indonesia",
    period: { en: "Aug 2024 – Feb 2028 (Expected)", id: "Agu 2024 – Feb 2028 (Estimasi)" },
    degree: {
      en: "Bachelor's Degree in Statistics (focus on statistical analysis, data processing, and quantitative methods)",
      id: "Sarjana Statistika (fokus pada analisis statistika, pengolahan data, dan metode kuantitatif)"
    },
    description: {
      en: "Studying statistical theory, data processing, and quantitative methods, with a focus on turning data into clear and useful insights. Gaining practical experience through coursework and projects in statistical modeling, time series, spatial analysis, data mining, database management, and statistical quality control using R.",
      id: "Mempelajari teori statistika, pengolahan data, dan metode kuantitatif dengan fokus mengubah data menjadi wawasan yang jelas dan bermanfaat. Memperoleh pengalaman praktis melalui mata kuliah dan proyek di bidang pemodelan statistika, deret waktu, analisis spasial, data mining, manajemen basis data, dan pengendalian kualitas statistika menggunakan R."
    },
    coursework: [
      { en: "Statistical Modeling", id: "Pemodelan Statistika" },
      { en: "Time Series", id: "Deret Waktu (Time Series)" },
      { en: "Spatial Analysis", id: "Analisis Spasial" },
      { en: "Data Mining", id: "Data Mining" },
      { en: "Database Management", id: "Manajemen Basis Data" },
      { en: "Statistical Quality Control (R)", id: "Pengendalian Kualitas Statistika (R)" }
    ],
    plateImage: "assets/statistics-desk.jpg"
  },

  experiences: [
    {
      id: "exp-aslab",
      code: "EXP-01",
      role: { en: "Laboratory Assistant, Database Course", id: "Asisten Laboratorium, Mata Kuliah Basis Data" },
      organization: "Department of Statistics, Padjadjaran University",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Feb 2026 – Jul 2026", id: "Feb 2026 – Jul 2026" },
      periodMissing: false,
      category: { en: "Academic Teaching", id: "Pengajaran Akademik" },
      metric: { en: "30+ students / week", id: "30+ mahasiswa / minggu" },
      previewPhoto: "", // Contoh: "assets/docs/aslab-database.jpg"
      summary: {
        en: "Guided more than 30 students weekly in hands-on Database and SQL lab sessions, troubleshooting queries and preparing assessments.",
        id: "Membimbing lebih dari 30 mahasiswa setiap minggu dalam sesi praktikum Basis Data dan SQL, membantu debugging kueri, serta menyiapkan materi dan penilaian."
      },
      responsibilities: {
        en: [
          "Supported hands-on learning in the Database course by guiding more than 30 students in weekly lab sessions as they applied database concepts and SQL to practical exercises.",
          "Gave conceptual and technical help along the way, including finding and fixing errors in queries and understanding their results.",
          "Helped prepare lab materials, exercises, and assessments."
        ],
        id: [
          "Mendukung pembelajaran praktis pada mata kuliah Basis Data dengan membimbing lebih dari 30 mahasiswa dalam sesi laboratorium mingguan saat menerapkan konsep basis data dan SQL ke latihan praktis.",
          "Memberikan bantuan konseptual dan teknis, termasuk menemukan serta memperbaiki error pada kueri dan memahami hasilnya.",
          "Membantu menyiapkan materi praktikum, latihan, dan penilaian."
        ]
      },
      documentation: {
        photo: "", // Contoh: "assets/docs/aslab-doc.jpg"
        caption: {
          en: "Documentation photo to be provided (optional: lab session or teaching material snapshot).",
          id: "Foto dokumentasi perlu dilengkapi (opsional: sesi praktikum atau materi ajar)."
        }
      },
      certificate: {
        id: "work-aslab",
        file: "assets/certs/EXP-01.jpg", // Contoh: "assets/certs/aslab-database-2026.pdf"
        note: { en: "Certificate slot ready to be attached.", id: "Slot sertifikat siap dilengkapi." }
      }
    },
    {
      id: "exp-rshs",
      code: "EXP-02",
      role: { en: "Community Satisfaction Surveyor", id: "Surveyor Kepuasan Masyarakat" },
      organization: "Rumah Sakit Umum Pusat Dokter Hasan Sadikin Bandung",
      location: "Bandung, West Java, Indonesia",
      period: { en: "Period to be provided", id: "Periode perlu dilengkapi" },
      periodMissing: true,
      category: { en: "Field Survey", id: "Survei Lapangan" },
      metric: { en: "Primary Survey Data", id: "Data Survei Primer" },
      previewPhoto: "",
      summary: {
        en: "Served in field data collection at RSUP Dr. Hasan Sadikin Bandung, conducting structured community satisfaction surveys directly with respondents to support reliable healthcare service evaluation.",
        id: "Terlibat dalam pengumpulan data lapangan di RSUP Dr. Hasan Sadikin Bandung melalui survei kepuasan masyarakat terstruktur secara langsung bersama responden guna mendukung evaluasi kualitas layanan kesehatan."
      },
      responsibilities: {
        en: [
          "Conducted primary data collection through structured community satisfaction surveys across RSUP Dr. Hasan Sadikin to help evaluate healthcare service quality.",
          "Engaged directly with respondents, walked them through each survey item clearly, and safeguarded completeness, consistency, and accuracy of every answer.",
          "Documented respondent feedback systematically so it could be used as reliable input for ongoing service evaluation and improvement."
        ],
        id: [
          "Melaksanakan pengumpulan data primer melalui survei kepuasan masyarakat terstruktur di RSUP Dr. Hasan Sadikin untuk membantu mengevaluasi kualitas layanan kesehatan.",
          "Berinteraksi langsung dengan responden, memandu setiap pertanyaan survei secara jelas, serta menjaga kelengkapan, konsistensi, dan akurasi seluruh jawaban.",
          "Mencatat masukan responden secara sistematis sebagai dasar evaluasi dan peningkatan layanan yang berkelanjutan."
        ]
      },
      documentation: {
        photo: "",
        caption: {
          en: "Documentation photo to be provided (keep respondent privacy protected).",
          id: "Foto dokumentasi perlu dilengkapi (pastikan privasi responden tetap terjaga)."
        }
      },
      certificate: {
        id: "work-rshs",
        file: "",
        note: { en: "Certificate / assignment letter slot ready to be attached.", id: "Slot sertifikat / surat tugas siap dilengkapi." }
      }
    }
  ],

  organisations: [
    {
      id: "org-himasta-2026",
      code: "ORG-01",
      year: "2026",
      tier: "head",
      role: {
        en: "Head of the Cadre Development Department",
        id: "Kepala Departemen Kaderisasi (Cadre Development)"
      },
      organization: "BE Himasta FMIPA Unpad",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Jan 2026 – Dec 2026", id: "Jan 2026 – Des 2026" },
      metric: { en: "Team of 9 · 6 Programs · 5/6 KPIs Met", id: "Tim 9 Orang · 6 Program · 5/6 KPI Tercapai" },
      previewPhoto: "",
      summary: {
        en: "Led a team of 9 in BE Himasta Kabinet Madya Prakarsa 2026, managing member mapping, leadership training, freshmen orientation, and regeneration across 6 main programs (verified via LPJ 2026).",
        id: "Memimpin tim beranggotakan 9 orang di BE Himasta Kabinet Madya Prakarsa 2026, mengelola pemetaan anggota, pelatihan kepemimpinan, kaderisasi mahasiswa baru, dan regenerasi melalui 6 program utama (data terverifikasi dari LPJ 2026)."
      },
      responsibilities: {
        en: [
          "Led a team of 9 staff across planning, execution, KPI evaluation, and final reporting (LPJ) for all 6 Cadre Development programs.",
          "Oversaw cross-committee HR mapping (Lokakarya SDM) distributing 2024–2025 cohorts across SPL 2026, Statistics Day 2026, and MUNAS IHMSI XVIII.",
          "Coordinated closely with Trio SPL, Steering Committee, student bodies (BE, BPA, FUSI), and 5 Himasta UKMs to deliver structured student development."
        ],
        id: [
          "Memimpin 9 staf mulai dari perencanaan, pelaksanaan, evaluasi KPI, hingga penyusunan LPJ akhir untuk seluruh 6 program kerja Departemen Kaderisasi.",
          "Mengawal pemetaan SDM lintas kepanitiaan (Lokakarya SDM) guna mendistribusikan angkatan 2024–2025 ke SPL 2026, Statistics Day 2026, dan MUNAS IHMSI XVIII.",
          "Berkoordinasi intensif bersama Trio SPL, Steering Committee, lembaga kemahasiswaan (BE, BPA, FUSI), serta 5 UKM Himasta demi pembinaan anggota yang terstruktur."
        ]
      },
      programs: [
        { name: "Lokakarya SDM (6 Mar & 1 Apr 2026)", detail: { en: "Forum aligning HR allocation across SPL 2026, Statday 2026, and MUNAS IHMSI XVIII for cohorts 2024–2025. Realized: 95.75% (203/212) mapped (98.37% class of 2025; 92.13% class of 2024; target ≥97%).", id: "Forum musyawarah pembagian SDM lintas kepanitiaan SPL 2026, Statday 2026, dan MUNAS IHMSI XVIII untuk angkatan 2024–2025. Realisasi: 95,75% (203/212) terpetakan (98,37% angkatan 2025; 92,13% angkatan 2024; target ≥97%)." } },
        { name: "LKMM — Latihan Kepemimpinan & Manajerial (9–11 Mar 2026)", detail: { en: "3-day leadership & managerial training for class of 2025 featuring interest mapping, committee core sharing sessions, speakers, and FGD. Realized: 95.90% (117/122) completed all 3 days (target ≥92% — achieved).", id: "Pelatihan kepemimpinan & manajerial 3 hari bagi angkatan 2025 (pemetaan minat bakat, sharing session inti kepanitiaan, pematerian, dan FGD). Realisasi: 95,90% (117/122) mengikuti penuh 3 hari (target ≥92% — tercapai)." } },
        { name: "PMB — Pengenalan Minat Bakat (31 Aug – 29 Sep 2026)", detail: { en: "Introduced all 5 Himasta UKMs (STATIS, SKETSA, BOSS, SMART, FOKASI) plus academic & organizational sharing sessions for 2026 freshmen. Realized: 97.71% (128/131) >80% attendance (target ≥90% — achieved).", id: "Pengenalan 5 UKM Himasta (STATIS, SKETSA, BOSS, SMART, FOKASI) beserta sharing session akademik dan organisasi bagi mahasiswa baru 2026. Realisasi: 97,71% (128/131) kehadiran >80% (target ≥90% — tercapai)." } },
        { name: "SPL 2026 — Studi Pengenalan Lingkungan (23 Aug – 24 Oct 2026)", detail: { en: "Core freshmen orientation & cadre program (+ 3-day KG socialization, 20–22 Jul 2026). Realized: 96.95% avg attendance, 98.47% (129/131) task completion, and 100% (131/131) attending ≥50% sessions — all KPIs achieved.", id: "Rangkaian orientasi dan pengkaderan utama mahasiswa baru 2026 (+ sosialisasi KG 3 hari, 20–22 Jul 2026). Realisasi: rata-rata kehadiran 96,95%, tugas 98,47% (129/131), dan 100% (131/131) mengikuti ≥50% kegiatan — seluruh KPI tercapai." } },
        { name: "Open House (4–24 Nov 2026)", detail: { en: "3-week hands-on internship placing active 2026 freshmen into Himasta LK and UKMs to explore organizational roles firsthand (exceeded 2-week target — achieved).", id: "Program magang langsung selama 3 minggu bagi angkatan 2026 di setiap LK dan UKM Himasta untuk mengeksplorasi peran organisasi (melampaui target minimal 2 minggu — tercapai)." } },
        { name: "Himasta Regeneration (19–20 Nov 2026)", detail: { en: "Leadership handover prep for class of 2025 with external speakers and informal forums alongside FUSI, BE, and BPA 2026. Realized: 93.28% (111/119) full pre-/post-test score on LK roles (target ≥85% — achieved).", id: "Persiapan estafet kepemimpinan angkatan 2025 berupa pematerian eksternal dan forum diskusi bersama FUSI, BE, dan BPA 2026. Realisasi: 93,28% (111/119) lulus penuh pre-test & post-test peran LK (target ≥85% — tercapai)." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-himasta-2026", file: "assets/certs/ORG-01.jpg", note: { en: "BE Himasta 2026 certificate attached.", id: "Sertifikat BE Himasta 2026 terlampir." } }
    },
    {
      id: "org-spl-2026",
      code: "ORG-02",
      year: "2026",
      tier: "head",
      role: { en: "Project Supervisor", id: "Project Supervisor" },
      organization: "Studi Pengenalan Lingkungan",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Feb 2026 – Dec 2026", id: "Feb 2026 – Des 2026" },
      metric: { en: "115 Staff · 96.95% Avg Attendance", id: "115 Staf · 96,95% Kehadiran" },
      previewPhoto: "",
      summary: {
        en: "Supervised 115 committee staff across 3 project teams alongside Trio SPL, Steering Committee, and Cadre Development — keeping SPL 2026 aligned across 11 operational divisions.",
        id: "Mendampingi 115 panitia di 3 tim proyek bersama Trio SPL, Steering Committee, dan Departemen Kaderisasi guna menjaga keselarasan pelaksanaan SPL 2026 pada 11 divisi operasional."
      },
      responsibilities: {
        en: [
          "Accompanied 115 staff across three project teams, monitoring progress, readiness, and cross-division alignment throughout Feb–Dec 2026.",
          "Coordinated closely with Trio SPL (Project Officers & Vice Project Officers), Steering Committee, and the Cadre Development team to resolve cross-team operational issues and align decisions.",
          "Contributed to delivering key SPL 2026 outcomes reported in the LPJ: 96.95% avg attendance across SPL 1–5 & Workshop, 98.47% task completion, and 100% of 131 freshmen attending ≥50% of sessions."
        ],
        id: [
          "Mendampingi 115 staf pada tiga tim proyek, memantau progres, kesiapan, dan penyelarasan kerja lintas divisi sepanjang Feb–Des 2026.",
          "Berkoordinasi intensif dengan Trio SPL (Project Officers & Vice Project Officers), Steering Committee, serta tim Kaderisasi untuk menyelesaikan masalah operasional lintas tim dan menyelaraskan keputusan.",
          "Turut mengawal capaian utama SPL 2026 sesuai LPJ: rata-rata kehadiran 96,95% (SPL 1–5 & Workshop), pengerjaan tugas 98,47%, serta 100% dari 131 mahasiswa baru hadir di ≥50% rangkaian kegiatan."
        ]
      },
      programs: [
        { name: "Studi Pengenalan Lingkungan 2026 (23 Aug – 24 Oct 2026)", detail: { en: "Multi-session freshmen orientation (KG socialization 20–22 Jul 2026, SPL 1–5, Workshop) supported by 11 operational divisions: Sekretaris, Bendahara, Acara, Asesor, Pendamping Kelompok, Humas, Rohani, Tatib, PDD, Medik, and Logistik.", id: "Rangkaian orientasi mahasiswa baru (sosialisasi KG 20–22 Jul 2026, SPL 1–5, Workshop) yang dijalankan 11 divisi operasional: Sekretaris, Bendahara, Acara, Asesor, Pendamping Kelompok, Humas, Rohani, Tatib, PDD, Medik, dan Logistik." } },
        { name: "Supervision & Alignment (LPJ 2026 Outcomes)", detail: { en: "Achieved 96.95% average attendance (SPL 1/2/5: 99.24%), 98.47% (129/131) task completion, and 100% (131/131) participating in ≥50% of sessions. Specific sub-names of the 3 supervised team groupings are not itemized in the LPJ.", id: "Mencapai rata-rata kehadiran 96,95% (SPL 1/2/5: 99,24%), tugas 98,47% (129/131), dan 100% (131/131) hadir di ≥50% sesi. Nama spesifik pengelompokan 3 tim proyek tidak dirinci terpisah di LPJ." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-spl-2026", file: "", note: { en: "Certificate slot ready to be attached.", id: "Slot sertifikat siap dilengkapi." } }
    },
    {
      id: "org-statday-2026",
      code: "ORG-03",
      year: "2026",
      tier: "staff",
      role: { en: "Liaison Officer Division Staff", id: "Staf Divisi Liaison Officer" },
      organization: "Statistics Day",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Mar 2026 – Dec 2026", id: "Mar 2026 – Des 2026" },
      metric: { en: "RASIO · SNS · Blazture", id: "RASIO · SNS · Blazture" },
      previewPhoto: "",
      summary: {
        en: "Point of contact for RASIO and SNS participants and coordinated guest performance logistics for Blazture.",
        id: "Narahubung peserta RASIO dan SNS serta berkoordinasi langsung dengan manajemen artis Blazture."
      },
      responsibilities: {
        en: [
          "Served as a point of contact for RASIO and SNS participants, helping them with logistics questions as they came up.",
          "Worked directly with artist management to arrange schedules and event requirements for the Blazture guest performance."
        ],
        id: [
          "Menjadi narahubung bagi peserta RASIO dan SNS untuk membantu menjawab pertanyaan logistik selama kegiatan.",
          "Berkoordinasi langsung dengan manajemen artis untuk mengatur jadwal dan kebutuhan teknis penampilan tamu Blazture."
        ]
      },
      programs: [
        { name: "RASIO & SNS", detail: { en: "Participant logistics liaison as listed in CV.", id: "Koordinasi logistik peserta sesuai yang tercantum di CV." } },
        { name: "Blazture Guest Performance", detail: { en: "Schedule and event requirement coordination with artist management.", id: "Koordinasi jadwal dan kebutuhan acara bersama manajemen artis." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-statday-2026", file: "", note: { en: "Certificate slot ready to be attached.", id: "Slot sertifikat siap dilengkapi." } }
    },
    {
      id: "org-bem-2025",
      code: "ORG-04",
      year: "2025",
      tier: "staff",
      role: { en: "Associate of the Internal Control Unit", id: "Associate Internal Control Unit" },
      organization: "BEM KEMA FMIPA Unpad",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Mar 2025 – Feb 2026", id: "Mar 2025 – Feb 2026" },
      metric: { en: "Internal Control Unit", id: "Internal Control Unit" },
      previewPhoto: "",
      summary: {
        en: "Bridged two departments with the wider organization and followed up on program execution and work culture concerns.",
        id: "Menghubungkan dua departemen dengan struktur organisasi serta menindaklanjuti evaluasi program dan budaya kerja."
      },
      responsibilities: {
        en: [
          "Acted as a bridge between two departments and the wider organization.",
          "Raised concerns about program execution and work culture, then followed them up across departments."
        ],
        id: [
          "Berperan sebagai penghubung antara dua departemen dengan organisasi secara keseluruhan.",
          "Menyampaikan evaluasi terkait pelaksanaan program dan budaya kerja, lalu menindaklanjutinya lintas departemen."
        ]
      },
      programs: [
        { name: "Internal Monitoring & Cross-Department Follow-up", detail: { en: "Specific names of the two assigned departments are not listed in the CV and can be added here.", id: "Nama kedua departemen yang didampingi belum tercantum di CV dan dapat dilengkapi." }, partial: true }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-bem-2025", file: "assets/certs/ORG-04.jpg", note: { en: "BEM KEMA FMIPA 2025 certificate attached.", id: "Sertifikat BEM KEMA FMIPA 2025 terlampir." } }
    },
    {
      id: "org-spl-2025",
      code: "ORG-05",
      year: "2025",
      tier: "head",
      role: { en: "Project Supervisor", id: "Project Supervisor" },
      organization: "Studi Pengenalan Lingkungan",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Mar 2025 – Nov 2025", id: "Mar 2025 – Nov 2025" },
      metric: { en: "11 Medical Staff", id: "11 Staf Medis" },
      previewPhoto: "",
      summary: {
        en: "Helped shape the program concept and theme from the beginning and led 11 staff in the Medical Division.",
        id: "Turut membentuk konsep dan tema program sejak awal serta memimpin 11 staf Divisi Medis."
      },
      responsibilities: {
        en: [
          "Helped shape the program concept and theme from the very beginning.",
          "Led 11 staff in the Medical Division through preparation and the event days."
        ],
        id: [
          "Membantu merumuskan konsep dan tema program sejak tahap awal.",
          "Memimpin 11 staf di Divisi Medis selama persiapan hingga hari pelaksanaan acara."
        ]
      },
      programs: [
        { name: "Concept & Theme Formulation", detail: { en: "Contributed from the initial planning stage as stated in the CV.", id: "Berkontribusi sejak tahap perencanaan awal sesuai yang tercantum di CV." } },
        { name: "Medical Division Supervision (11 staff)", detail: { en: "Preparation and event-day operations.", id: "Pendampingan masa persiapan dan hari pelaksanaan acara." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-spl-2025", file: "assets/certs/ORG-05.jpg", note: { en: "SPL 2025 certificate attached.", id: "Sertifikat SPL 2025 terlampir." } }
    },
    {
      id: "org-mipa-2025",
      code: "ORG-06",
      year: "2025",
      tier: "head",
      role: { en: "Head of Facilitator Division", id: "Kepala Divisi Fasilitator" },
      organization: "MIPA Bersatu",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Jul 2025 – Nov 2025", id: "Jul 2025 – Nov 2025" },
      metric: { en: "33 Facilitators · 900+ Students", id: "33 Fasilitator · 900+ Mahasiswa" },
      previewPhoto: "",
      summary: {
        en: "Led 33 facilitators from 9 student associations in welcoming more than 900 new FMIPA students with consistent guidance.",
        id: "Memimpin 33 fasilitator dari 9 himpunan mahasiswa dalam menyambut lebih dari 900 mahasiswa baru FMIPA."
      },
      responsibilities: {
        en: [
          "Led 33 facilitators from 9 student associations in welcoming more than 900 new FMIPA students.",
          "Kept schedules and messages consistent so that every group received the same guidance."
        ],
        id: [
          "Memimpin 33 fasilitator dari 9 himpunan mahasiswa dalam menyambut lebih dari 900 mahasiswa baru FMIPA.",
          "Menjaga konsistensi jadwal dan pesan agar setiap kelompok memperoleh arahan yang sama."
        ]
      },
      programs: [
        { name: "New Student Onboarding (900+ Students)", detail: { en: "Coordinated 33 facilitators across 9 student associations with unified schedules and guidance.", id: "Koordinasi 33 fasilitator lintas 9 himpunan mahasiswa dengan jadwal dan arahan terpadu." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-mipa-2025", file: "", note: { en: "Certificate slot ready to be attached.", id: "Slot sertifikat siap dilengkapi." } }
    },
    {
      id: "org-himasta-2025",
      code: "ORG-07",
      year: "2025",
      tier: "staff",
      role: { en: "Cadre Development Department Staff", id: "Staf Departemen Pengembangan Kader" },
      organization: "BE Himasta FMIPA Unpad",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Jan 2025 – Dec 2025", id: "Jan 2025 – Des 2025" },
      metric: { en: "Regeneration Roadmap", id: "Roadmap Regenerasi" },
      previewPhoto: "",
      summary: {
        en: "Served as Cadre Development staff in BE Himasta Kabinet Katalisator Harmoni 2025 — taking charge of Himasta Regeneration while supporting the same core department program ecosystem as 2026 at the staff level.",
        id: "Menjabat sebagai staf Departemen Kaderisasi pada BE Himasta Kabinet Katalisator Harmoni 2025 — bertanggung jawab atas Himasta Regeneration serta mendukung rangkaian program inti departemen yang serupa dengan 2026 pada peran staf."
      },
      responsibilities: {
        en: [
          "Took charge of Himasta Regeneration and built a leadership preparation roadmap for the next generation of Himasta leaders.",
          "Supported planning and on-ground execution of the department's core cadre development programs (orientation, member mapping, leadership training, unit introductions, and regeneration) as part of the 2025 staff team."
        ],
        id: [
          "Bertanggung jawab atas program Himasta Regeneration dan menyusun roadmap persiapan generasi pemimpin Himasta berikutnya.",
          "Membantu perencanaan dan pelaksanaan teknis rangkaian program inti departemen kaderisasi (orientasi, pemetaan anggota, pelatihan kepemimpinan, pengenalan UKM/LK, dan regenerasi) sebagai staf pada periode 2025."
        ]
      },
      programs: [
        { name: "Himasta Regeneration (2025)", detail: { en: "Built a structured roadmap preparing the next generation of leaders for Himasta student bodies.", id: "Menyusun roadmap terstruktur untuk mempersiapkan generasi penerus kepemimpinan di lembaga kemahasiswaan Himasta." } },
        { name: "Core Cadre Development Programs (Staff Role)", detail: { en: "Supported the same core Cadre Development program cycle described in ORG-01 (Lokakarya SDM, LKMM, PMB, SPL, Open House) as department staff in 2025. Specific 2025 KPI figures are not listed here.", id: "Mendukung siklus program inti Departemen Kaderisasi yang serupa dengan ORG-01 (Lokakarya SDM, LKMM, PMB, SPL, Open House) dalam peran staf pada 2025. Angka KPI khusus tahun 2025 tidak dicantumkan di sini." } }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-himasta-2025", file: "assets/certs/ORG-07.jpg", note: { en: "BE Himasta 2025 certificate attached.", id: "Sertifikat BE Himasta 2025 terlampir." } }
    }
  ],

  projects: [
    {
      id: "proj-rupiah-xbar",
      code: "RES-01",
      year: "2026",
      title: "Analisis Performa Rupiah terhadap Mata Uang Global Menggunakan X̄ Control Chart",
      venue: "Seminar Nasional Statistika Aktuaria V (2026)",
      category: { en: "Published Research · Statistical Quality Control", id: "Publikasi Ilmiah · Pengendalian Kualitas Statistika" },
      metric: { en: "155 Currencies · 2021–2026", id: "155 Mata Uang · 2021–2026" },
      previewPhoto: "assets/rupiah-research.jpg",
      paperPdf: "assets/docs/RES-01_Paper.pdf",
      summary: {
        en: "Investigated whether Indonesia's Rupiah depreciation against SDR (Apr 2021 – Apr 2026) was a local anomaly or part of a global trend, comparing 155 currencies via Z-score standardization and X̄ control charts (L = 2).",
        id: "Mengkaji apakah pelemahan Rupiah terhadap SDR (Apr 2021 – Apr 2026) merupakan anomali domestik atau tren global dengan membandingkan 155 mata uang melalui standardisasi Z-score dan X̄ control chart (L = 2)."
      },
      archive: {
        background: {
          missing: false,
          en: "As the Rupiah weakened to record levels in May 2026 (reaching ~Rp17,800/USD cited in abstract, surpassing 1998 nominal levels), this study tested whether IDR pressure was Indonesia-specific or a broader global currency shift.",
          id: "Saat Rupiah melemah ke rekor terendah pada Mei 2026 (mencapai ~Rp17.800/USD pada abstrak, melampaui level nominal 1998), riset ini menguji apakah tekanan IDR bersifat spesifik Indonesia atau bagian dari tren mata uang global."
        },
        data: {
          missing: false,
          en: "Monthly end-of-month exchange rate tables of 155 countries against IMF Special Drawing Rights (SDR), April 2021 – April 2026, sourced from XE Currency Exchange Rate Tables (xe.com/currencytables/?from=XDR).",
          id: "Data nilai tukar akhir bulan dari 155 negara terhadap Special Drawing Rights (SDR) IMF, April 2021 – April 2026, diambil dari XE Currency Exchange Rate Tables (xe.com/currencytables/?from=XDR)."
        },
        method: {
          missing: false,
          en: "Two-stage Statistical Process Control: (1) Internal historical IDR/SDR X̄ Control Chart (L = 2); (2) Cross-country Z-score standardization (Z = (x − x̄) / s) followed by comparative X̄ Control Chart (L = 2) overall and annually (2022–2025).",
          id: "Dua tahap pengendalian kualitas statistika: (1) X̄ Control Chart historis internal IDR/SDR (L = 2); (2) standardisasi Z-score lintas negara (Z = (x − x̄) / s) dilanjutkan X̄ Control Chart komparatif (L = 2) keseluruhan dan per tahun (2022–2025)."
        },
        results: {
          missing: false,
          en: "IDR strengthened to its peak on Aug 31, 2022 (near LCL), then weakened consistently to Rp23,757.34/SDR on Apr 30, 2026 (+14.8% vs Apr 2021), breaching UCL. Globally, IDR ranked #7 weakest out of 155 currencies (standardized value 2.51927) and moved out-of-control above UCL in 2025–2026.",
          id: "IDR menguat hingga puncak pada 31 Agustus 2022 (mendekati LCL), lalu melemah konsisten hingga Rp23.757,34/SDR pada 30 April 2026 (+14,8% dibanding Apr 2021) dan menembus UCL. Secara global, IDR berada di peringkat #7 dari 155 mata uang (nilai standarisasi 2,51927) dan keluar batas kendali (> UCL) pada 2025–2026."
        },
        software: {
          missing: false,
          en: "Python (explicitly used for collecting exchange rate tables from XE). Specific charting/statistical software used for final plots is not named in the published paper.",
          id: "Python (disebutkan eksplisit untuk pengambilan data nilai tukar dari XE). Perangkat lunak pembuat grafik akhir tidak disebutkan secara spesifik dalam naskah publikasi."
        },
        role: {
          missing: false,
          en: "Co-author (listed 9th of 17 authors, Department of Statistics, FMIPA Universitas Padjadjaran; corresponding author: Yuyun Hidayat). Specific individual task split is not stated in the paper.",
          id: "Co-author (penulis ke-9 dari 17 penulis, Program Studi Statistika FMIPA Universitas Padjadjaran; penulis korespondensi: Yuyun Hidayat). Rincian pembagian tugas per individu tidak tercantum dalam naskah."
        },
        publication: {
          missing: false,
          en: "Published in Seminar Nasional Statistika Aktuaria V (2026), Departemen Statistika FMIPA Unpad · ISSN Print 2087-2590 · ISSN Online 2599-2546 · http://prosiding.snsa.statistics.unpad.ac.id",
          id: "Dipublikasikan di Seminar Nasional Statistika Aktuaria V (2026), Departemen Statistika FMIPA Unpad · ISSN Cetak 2087-2590 · ISSN Online 2599-2546 · http://prosiding.snsa.statistics.unpad.ac.id"
        }
      },
      certificate: {
        id: "research-snsa",
        file: "",
        note: { en: "Publication certificate / acceptance letter slot ready to be attached.", id: "Slot sertifikat publikasi / LoA siap dilengkapi." }
      }
    }
  ],

  researchDashboard: {
    kpis: [
      { value: "155", label: { en: "Currencies vs SDR", id: "Mata Uang vs SDR" }, sub: { en: "Apr 2021 – Apr 2026", id: "Apr 2021 – Apr 2026" } },
      { value: "#7", label: { en: "IDR Global Rank", id: "Peringkat IDR" }, sub: { en: "Z = 2.51927 (Table 2)", id: "Z = 2,51927 (Tabel 2)" } },
      { value: "+14.8%", label: { en: "IDR / SDR Shift", id: "Perubahan IDR/SDR" }, sub: { en: "Rp20,699 → Rp23,757", id: "Rp20.699 → Rp23.757" } },
      { value: "> UCL", label: { en: "2025–2026 Status", id: "Status 2025–2026" }, sub: { en: "Out-of-control · L=2", id: "Out-of-control · L=2" } }
    ],
    // Exact Table 2 values from RES-01_Paper.pdf (page 5)
    top10: [
      { rank: 1, code: "IRR", country: { en: "Iran", id: "Iran" }, z: 3.88905, isIdr: false, note: { en: "Highest standardized weakening against SDR in Table 2.", id: "Nilai standarisasi tertinggi (pelemahan terbesar) di Tabel 2." } },
      { rank: 2, code: "LYD", country: { en: "Libya", id: "Libya" }, z: 3.151127, isIdr: false, note: { en: "Rank #2 out of 155 currencies.", id: "Peringkat #2 dari 155 mata uang." } },
      { rank: 3, code: "NPR", country: { en: "Nepal", id: "Nepal" }, z: 2.888122, isIdr: false, note: { en: "Rank #3 out of 155 currencies.", id: "Peringkat #3 dari 155 mata uang." } },
      { rank: 4, code: "INR", country: { en: "India*", id: "India*" }, z: 2.873633, isIdr: false, note: { en: "*Paper Table 2 swaps the printed country labels between INR and BTN (both 2.873633).", id: "*Pada Tabel 2 naskah, label negara INR dan BTN tertukar (keduanya 2,873633)." } },
      { rank: 5, code: "BTN", country: { en: "Bhutan*", id: "Bhutan*" }, z: 2.873633, isIdr: false, note: { en: "*Pegged 1:1 to INR; paper Table 2 swaps printed labels between INR and BTN.", id: "*Dipatok 1:1 dengan INR; pada Tabel 2 naskah label cetak tertukar." } },
      { rank: 6, code: "PHP", country: { en: "Philippines", id: "Filipina" }, z: 2.768033, isIdr: false, note: { en: "Highest Southeast Asian peer ahead of Indonesia.", id: "Negara Asia Tenggara tepat di atas Indonesia pada Tabel 2." } },
      { rank: 7, code: "IDR", country: { en: "Indonesia", id: "Indonesia" }, z: 2.51927, isIdr: true, note: { en: "Above UCL (L = 2) — statistically significant out-of-control weakening vs global peers.", id: "Berada di atas UCL (L = 2) — pelemahan out-of-control yang signifikan dibanding mata uang global." } },
      { rank: 8, code: "PGK", country: { en: "Papua New Guinea", id: "Papua Nugini" }, z: 2.17454, isIdr: false, note: { en: "Rank #8 out of 155 currencies.", id: "Peringkat #8 dari 155 mata uang." } },
      { rank: 9, code: "MUR", country: { en: "Mauritius", id: "Mauritius" }, z: 2.13159, isIdr: false, note: { en: "Rank #9 out of 155 currencies.", id: "Peringkat #9 dari 155 mata uang." } },
      { rank: 10, code: "HNL", country: { en: "Honduras", id: "Honduras" }, z: 2.045349, isIdr: false, note: { en: "Rank #10 out of 155 currencies.", id: "Peringkat #10 dari 155 mata uang." } }
    ],
    // Exact August 2023 SDR Basket weights cited in paper page 3
    sdrBasket: [
      { code: "USD", name: { en: "US Dollar", id: "Dolar AS" }, weight: 43.38, color: "#4859A8" },
      { code: "EUR", name: { en: "Euro", id: "Euro" }, weight: 29.31, color: "#EC6A3B" },
      { code: "CNY", name: { en: "Chinese Yuan", id: "Yuan China" }, weight: 12.28, color: "#F4B63E" },
      { code: "JPY", name: { en: "Japanese Yen", id: "Yen Jepang" }, weight: 7.59, color: "#138A5B" },
      { code: "GBP", name: { en: "British Pound", id: "Pound Sterling" }, weight: 7.44, color: "#6B2D1B" }
    ],
    // Exact progression reported in paper pages 5–7
    timeline: [
      { year: "2021", status: "in", tag: { en: "BELOW CL", id: "DI BAWAH CL" }, desc: { en: "April 2021 baseline: Rp20,698.66/SDR (USD 1.43, EUR 1.19); fell to Rp20,011.20 by Nov 2021.", id: "Baseline April 2021: Rp20.698,66/SDR (USD 1,43, EUR 1,19); menguat ke Rp20.011,20 pada Nov 2021." } },
      { year: "Aug 2022", status: "peak", tag: { en: "PEAK STRENGTH", id: "PUNCAK PENGUATAN" }, desc: { en: "Strongest internal IDR/SDR point (Aug 31, 2022), nearly touching the Lower Control Limit (LCL).", id: "Titik penguatan internal IDR/SDR tertinggi (31 Agu 2022), hampir menyentuh LCL." } },
      { year: "2023", status: "in", tag: { en: "NEARING CL", id: "MENDEKATI CL" }, desc: { en: "IDR moved upward toward the Center Line — pressure increasing, still statistically in-control.", id: "Titik IDR bergerak naik mendekati CL — tekanan meningkat namun masih terkendali." } },
      { year: "2024", status: "warn", tag: { en: "ABOVE CL", id: "MELEWATI CL" }, desc: { en: "Crossed above CL vs 155 currencies, signaling faster weakening than most global peers.", id: "Melewati garis CL dibanding 155 mata uang, menandakan pelemahan relatif lebih besar." } },
      { year: "2025", status: "ooc", tag: { en: "OUT OF CONTROL", id: "DI LUAR KENDALI" }, desc: { en: "IDR breached the Upper Control Limit (UCL) in annual global comparison (L = 2).", id: "IDR menembus Upper Control Limit (UCL) pada grafik komparatif global tahunan (L = 2)." } },
      { year: "Apr 2026", status: "ooc", tag: { en: "Rp23,757 / SDR", id: "Rp23.757 / SDR" }, desc: { en: "Endpoint Apr 30, 2026: Rp23,757.34/SDR (USD 1.37, EUR 1.17) — above UCL in internal & global charts.", id: "Titik akhir 30 Apr 2026: Rp23.757,34/SDR (USD 1,37, EUR 1,17) — menembus UCL internal & global." } }
    ],
    // Exact sample rows printed in paper Table 1 (pages 2–3)
    table1Sample: [
      { date: "2021-04-30", usd: "$1.43", eur: "€1.19", idr: "Rp20,698.66" },
      { date: "2021-05-31", usd: "$1.45", eur: "€1.18", idr: "Rp20,638.88" },
      { date: "2021-08-31", usd: "$1.42", eur: "€1.21", idr: "Rp20,289.29" },
      { date: "2021-11-30", usd: "$1.40", eur: "€1.24", idr: "Rp20,011.20" },
      { date: "2026-04-30", usd: "$1.37", eur: "€1.17", idr: "Rp23,757.34" }
    ]
  },

  skills: {
    hard: [
      { key: "R", label: "R", evidence: { en: "Explicitly stated in CV Education for coursework and projects in statistical modeling, time series, spatial analysis, data mining, database management, and statistical quality control using R.", id: "Tercantum di bagian Pendidikan CV untuk mata kuliah dan proyek pemodelan statistika, deret waktu, analisis spasial, data mining, manajemen basis data, dan pengendalian kualitas statistika menggunakan R." }, links: [{ label: "Education · Unpad", href: "#education" }] },
      { key: "Python", label: "Python", evidence: { en: "Listed under Hard Skills in the CV and explicitly cited in RES-01 (SNSA V 2026) for collecting 155-country exchange rate tables from XE Currency Tables.", id: "Tercantum pada Hard Skills di CV dan disebutkan eksplisit dalam publikasi RES-01 (SNSA V 2026) untuk pengambilan data nilai tukar 155 negara dari XE." }, links: [{ label: "RES-01 · Rupiah X̄ Paper", href: "#riset", openModal: { type: "proj", id: "proj-rupiah-xbar" } }] },
      { key: "SQL", label: "SQL", evidence: { en: "Applied weekly as Laboratory Assistant, Database Course — guiding 30+ students in practical SQL exercises, finding and fixing query errors, and understanding results.", id: "Digunakan setiap minggu sebagai Asisten Laboratorium Mata Kuliah Basis Data — membimbing 30+ mahasiswa dalam latihan SQL, memperbaiki error kueri, dan memahami hasilnya." }, links: [{ label: "EXP-01 · Lab Assistant", href: "#experience", openModal: { type: "exp", id: "exp-aslab" } }] },
      { key: "Excel", label: "Microsoft Excel", evidence: { en: "Listed under Hard Skills in the CV. Specific project evidence is not detailed in the CV and can be linked later.", id: "Tercantum pada bagian Hard Skills di CV. Bukti proyek spesifik belum dirinci di CV dan dapat ditautkan kemudian." }, links: [] },
      { key: "Colab", label: "Google Colab", evidence: { en: "Listed under Hard Skills in the CV. Specific notebook evidence is not detailed in the CV and can be linked later.", id: "Tercantum pada bagian Hard Skills di CV. Bukti notebook spesifik belum dirinci di CV dan dapat ditautkan kemudian." }, links: [] },
      { key: "HTML", label: "HTML", evidence: { en: "Listed under Hard Skills in the CV.", id: "Tercantum pada bagian Hard Skills di CV." }, links: [] },
      { key: "JS", label: "JavaScript", evidence: { en: "Listed under Hard Skills in the CV.", id: "Tercantum pada bagian Hard Skills di CV." }, links: [] }
    ],
    soft: [
      { key: "Leadership", label: "Leadership", evidence: { en: "Evidenced in BE Himasta (leading a team of 9), MIPA Bersatu (33 facilitators across 9 student associations), and SPL 2025 (11 Medical Division staff).", id: "Terbukti di BE Himasta (memimpin tim 9 orang), MIPA Bersatu (33 fasilitator dari 9 himpunan), dan SPL 2025 (11 staf Divisi Medis)." }, links: [{ label: "ORG-01 · BE Himasta", href: "#leadership", openModal: { type: "org", id: "org-himasta-2026" } }, { label: "ORG-06 · MIPA Bersatu", href: "#leadership", openModal: { type: "org", id: "org-mipa-2025" } }] },
      { key: "ProjectMgmt", label: "Project Management", evidence: { en: "Evidenced in running 6 main programs at BE Himasta (planning to evaluation), building the Himasta Regeneration roadmap, and cross-team supervision at SPL.", id: "Terbukti melalui pengelolaan 6 program utama di BE Himasta (perencanaan hingga evaluasi), penyusunan roadmap Himasta Regeneration, serta supervisi lintas tim di SPL." }, links: [{ label: "ORG-01 · BE Himasta", href: "#leadership", openModal: { type: "org", id: "org-himasta-2026" } }, { label: "ORG-02 · SPL 2026", href: "#leadership", openModal: { type: "org", id: "org-spl-2026" } }] },
      { key: "PublicSpeaking", label: "Public Speaking", evidence: { en: "Listed under Soft Skills in the CV; supported by weekly teaching sessions for 30+ students and consistent guidance delivery across MIPA Bersatu groups.", id: "Tercantum pada bagian Soft Skills di CV; didukung oleh pengajaran mingguan bagi 30+ mahasiswa dan penyampaian arahan konsisten di MIPA Bersatu." }, links: [{ label: "EXP-01 · Lab Assistant", href: "#experience", openModal: { type: "exp", id: "exp-aslab" } }] },
      { key: "TeamMgmt", label: "Team Management", evidence: { en: "Evidenced in supervising 115 staff across 3 project teams (SPL 2026), leading 11 Medical Division staff (SPL 2025), and committee matching via Lokakarya SDM.", id: "Terbukti dalam pendampingan 115 staf pada 3 tim proyek (SPL 2026), kepemimpinan 11 staf Divisi Medis (SPL 2025), dan penempatan staf melalui Lokakarya SDM." }, links: [{ label: "ORG-02 · SPL 2026", href: "#leadership", openModal: { type: "org", id: "org-spl-2026" } }, { label: "ORG-05 · SPL 2025", href: "#leadership", openModal: { type: "org", id: "org-spl-2025" } }] },
      { key: "Communication", label: "Communication", evidence: { en: "Evidenced in direct respondent guidance at RSUP Dr. Hasan Sadikin, acting as a bridge between two departments at BEM KEMA FMIPA, and liaison work at Statistics Day.", id: "Terbukti dalam komunikasi langsung responden di RSUP Dr. Hasan Sadikin, penghubung dua departemen di BEM KEMA FMIPA, serta koordinasi peserta dan manajemen artis di Statistics Day." }, links: [{ label: "EXP-02 · RSUP Hasan Sadikin", href: "#experience", openModal: { type: "exp", id: "exp-rshs" } }, { label: "ORG-03 · Statistics Day", href: "#leadership", openModal: { type: "org", id: "org-statday-2026" } }] }
    ],
    languages: [
      { name: "Bahasa Indonesia", code: "ID" },
      { name: "English", code: "EN" }
    ]
  },

  // Simulasi ilustratif untuk eksplorer X̄ control chart (bukan data asli paper)
  xbarSimulation: {
    stable: [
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
    ],
    shift: [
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
    ],
    volatile: [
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
  },

  ui: {
    en: {
      nav: { profile: "About", education: "Education", experience: "Work", leadership: "Leadership", research: "Research", skills: "Skills", contact: "Contact", cv: "Download CV" },
      hero: {
        greeting: "Hi, since you're here — welcome.",
        blockLabel: "STATISTICS · UNPAD",
        title: "PORTFOLIO",
        subtitle: "Third-year Statistics student at Universitas Padjadjaran — turning data into clear insights, leading teams with structure, and building thoughtful decisions.",
        ctaArchive: "Explore Work",
        ctaVault: "Certificate Vault",
        ctaCv: "CV PDF",
        photoLabel: "Portrait slot · add later",
        photoHint: "assets/portrait-hero.png"
      },
      sections: {
        profile: { idx: "01", label: "MEET THE PERSON", title: "Background &", titleItalic: "summary." },
        education: { idx: "02", label: "EDUCATION", title: "Universitas", titleItalic: "Padjadjaran" },
        experience: { idx: "03", label: "WORK & FIELD EXPERIENCE", title: "Applied", titleItalic: "experience." },
        leadership: { idx: "04", label: "ORGANISATIONAL EXPERIENCE", title: "Leading teams,", titleItalic: "delivering programs." },
        research: { idx: "05", label: "RESEARCH & INTERACTIVE LAB", title: "Research &", titleItalic: "control charts." },
        skills: { idx: "06", label: "SKILLS & LANGUAGES", title: "Tools &", titleItalic: "capabilities." },
        contact: { idx: "07", label: "CONTACT", title: "Let's work", titleItalic: "together." }
      },
      profileLabels: {
        photoPlaceholder: "Drop photo",
        photoHint: "assets/profile-formal.jpg",
        caption: "Bogor → Jatinangor",
        name: "NAME",
        role: "ROLE",
        roleVal: "Statistics Student & Team Leader",
        base: "BASED IN",
        campus: "UNIVERSITY",
        program: "PROGRAM",
        location: "LOCATION",
        languages: "LANGUAGES",
        email: "EMAIL",
        phone: "PHONE"
      },
      eduLabels: {
        coursework: "KEY COURSEWORK & PRACTICAL AREAS",
        figCaption: "FIG. 01 — Quantitative foundation and statistical analysis notes."
      },
      cardActions: {
        openArchive: "Open Details",
        hoverPeriod: "Period",
        photoSlot: "Documentation photo slot",
        hoverHint: "Hover to preview · click to open details"
      },
      filters: {
        all: "All",
        head: "Head & Supervisor",
        vaultBtn: "Certificate Vault",
        distTitle: "ROLE DISTRIBUTION (n = 7) — CLICK TO FILTER",
        distShowing: "Showing"
      },
      research: {
        simTitle: "Interactive X̄ Control Chart Explorer",
        simDisclaimer: "Illustrative simulation only — not actual values from the published paper.",
        scenStable: "Stable",
        scenShift: "Mean Shift",
        scenVolatile: "High Volatility",
        limits: "Limits",
        oocLabel: "out-of-control",
        inspectHint: "Click any point on the chart to inspect its standardized Z-score.",
        inControl: "IN-CONTROL",
        outOfControl: "OUT-OF-CONTROL"
      },
      skills: {
        hard: "Hard Skills",
        soft: "Soft Skills",
        languages: "Languages",
        note: "click any skill to see its CV basis",
        evidenceKicker: "CV EVIDENCE",
        evidenceHint: "Pick a skill above to inspect where it appears in the CV."
      },
      archive: {
        close: "Close",
        tabResp: "Responsibilities",
        tabProg: "Programs",
        tabDoc: "Documentation",
        tabCert: "Certificate",
        tabSummary: "Summary",
        projLabels: {
          background: "Background",
          data: "Data",
          method: "Method",
          results: "Results",
          software: "Software",
          role: "My Role",
          publication: "Publication"
        },
        needsUpdate: "To be provided",
        certMissing: "No certificate file attached yet. Drop a PDF/JPG into assets/certs/ and update the file path in data.js, or preview a local file below.",
        previewLocal: "Preview local file",
        openFile: "Open File",
        prev: "Previous",
        next: "Next",
        vaultTitle: "Certificate Vault",
        vaultSub: "All 10 credentials across experience, research, and organisational leadership."
      },
      contact: {
        note: "and that's a wrap!",
        salutation: "Thank you for taking the time to look through my portfolio.",
        lead: "I'm open to data analytics internships, research collaborations, student organization partnerships, and thoughtful conversations about turning data into clearer decisions.",
        copy: "Copy",
        copied: "Copied!",
        email: "EMAIL",
        linkedin: "LINKEDIN",
        github: "GITHUB",
        phone: "PHONE / WHATSAPP",
        cv: "Download Full CV (PDF)",
        top: "Back to top"
      }
    },
    id: {
      nav: { profile: "Tentang", education: "Pendidikan", experience: "Pengalaman", leadership: "Organisasi", research: "Riset", skills: "Keahlian", contact: "Kontak", cv: "Unduh CV" },
      hero: {
        greeting: "Hai, selamat datang di portofolioku.",
        blockLabel: "STATISTIKA · UNPAD",
        title: "PORTFOLIO",
        subtitle: "Mahasiswa Statistika tahun ketiga di Universitas Padjadjaran — mengubah data menjadi wawasan yang jelas, memimpin tim secara terstruktur, dan mendukung keputusan yang tepat.",
        ctaArchive: "Lihat Karya",
        ctaVault: "Galeri Sertifikat",
        ctaCv: "CV PDF",
        photoLabel: "Slot foto · nyusul",
        photoHint: "assets/portrait-hero.png"
      },
      sections: {
        profile: { idx: "01", label: "KENALAN SINGKAT", title: "Profil &", titleItalic: "ringkasan." },
        education: { idx: "02", label: "PENDIDIKAN", title: "Universitas", titleItalic: "Padjadjaran" },
        experience: { idx: "03", label: "PENGALAMAN KERJA & LAPANGAN", title: "Pengalaman", titleItalic: "terapan." },
        leadership: { idx: "04", label: "PENGALAMAN ORGANISASI", title: "Memimpin tim,", titleItalic: "menjalankan program." },
        research: { idx: "05", label: "RISET & LAB INTERAKTIF", title: "Riset &", titleItalic: "control chart." },
        skills: { idx: "06", label: "KEAHLIAN & BAHASA", title: "Perangkat &", titleItalic: "kapabilitas." },
        contact: { idx: "07", label: "KONTAK", title: "Mari bekerja", titleItalic: "sama." }
      },
      profileLabels: {
        photoPlaceholder: "Foto nyusul",
        photoHint: "assets/profile-formal.jpg",
        caption: "Bogor → Jatinangor",
        name: "NAMA",
        role: "PERAN",
        roleVal: "Mahasiswa Statistika & Pemimpin Tim",
        base: "DOMISILI",
        campus: "UNIVERSITAS",
        program: "PROGRAM STUDI",
        location: "DOMISILI",
        languages: "BAHASA",
        email: "EMAIL",
        phone: "TELEPON"
      },
      eduLabels: {
        coursework: "MATA KULIAH & AREA PRAKTIS UTAMA",
        figCaption: "FIG. 01 — Fondasi kuantitatif dan catatan analisis statistika."
      },
      cardActions: {
        openArchive: "Lihat Detail",
        hoverPeriod: "Periode",
        photoSlot: "Slot foto dokumentasi",
        hoverHint: "Arahkan kursor untuk pratinjau · klik untuk detail lengkap"
      },
      filters: {
        all: "Semua",
        head: "Ketua & Supervisor",
        vaultBtn: "Galeri Sertifikat",
        distTitle: "DISTRIBUSI PERAN (n = 7) — KLIK UNTUK FILTER",
        distShowing: "Menampilkan"
      },
      research: {
        simTitle: "Eksplorer Interaktif X̄ Control Chart",
        simDisclaimer: "Hanya simulasi ilustratif — bukan nilai asli dari publikasi.",
        scenStable: "Stabil",
        scenShift: "Geser Mean",
        scenVolatile: "Volatilitas",
        limits: "Batas",
        oocLabel: "di luar batas",
        inspectHint: "Klik titik mana saja pada grafik untuk melihat Z-score terstandardisasinya.",
        inControl: "TERKENDALI",
        outOfControl: "DI LUAR BATAS"
      },
      skills: {
        hard: "Hard Skills",
        soft: "Soft Skills",
        languages: "Bahasa",
        note: "klik keahlian untuk melihat buktinya di CV",
        evidenceKicker: "BUKTI DI CV",
        evidenceHint: "Pilih keahlian di atas untuk melihat keterkaitannya dengan CV."
      },
      archive: {
        close: "Tutup",
        tabResp: "Tanggung Jawab",
        tabProg: "Program",
        tabDoc: "Dokumentasi",
        tabCert: "Sertifikat",
        tabSummary: "Ringkasan",
        projLabels: {
          background: "Latar Belakang",
          data: "Data",
          method: "Metode",
          results: "Hasil",
          software: "Perangkat Lunak",
          role: "Peran Saya",
          publication: "Publikasi"
        },
        needsUpdate: "Perlu dilengkapi",
        certMissing: "File sertifikat belum dilampirkan. Taruh PDF/JPG ke assets/certs/ lalu isi path file di data.js, atau pratinjau file lokal di bawah.",
        previewLocal: "Pratinjau file lokal",
        openFile: "Buka File",
        prev: "Sebelumnya",
        next: "Berikutnya",
        vaultTitle: "Certificate Vault",
        vaultSub: "Seluruh 10 slot sertifikat untuk pengalaman, riset, dan kepemimpinan organisasi."
      },
      contact: {
        note: "dan selesai sudah — terima kasih!",
        salutation: "Terima kasih sudah meluangkan waktu melihat portofolio saya.",
        lead: "Saya terbuka untuk magang analisis data, kolaborasi riset, kerja sama kegiatan mahasiswa, maupun diskusi seputar pengolahan data.",
        copy: "Salin",
        copied: "Tersalin!",
        email: "EMAIL",
        linkedin: "LINKEDIN",
        github: "GITHUB",
        phone: "TELEPON / WHATSAPP",
        cv: "Unduh CV Lengkap (PDF)",
        top: "Kembali ke atas"
      }
    }
  }
};

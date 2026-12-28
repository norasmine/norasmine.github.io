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
        file: "assets/certs/EXP-01.pdf", // Contoh: "assets/certs/aslab-database-2026.pdf"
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
        en: "Collected primary data through structured community satisfaction surveys to help evaluate healthcare service quality at RSUP Dr. Hasan Sadikin.",
        id: "Mengumpulkan data primer melalui survei kepuasan masyarakat terstruktur guna membantu mengevaluasi kualitas layanan kesehatan di RSUP Dr. Hasan Sadikin."
      },
      responsibilities: {
        en: [
          "Collected primary data through structured community satisfaction surveys at RSUP Dr. Hasan Sadikin to help evaluate the quality of healthcare services.",
          "Spoke directly with respondents, guided them through the survey, and made sure every response was complete, consistent, and accurate.",
          "Recorded respondent feedback to support service evaluation and improvement."
        ],
        id: [
          "Mengumpulkan data primer melalui survei kepuasan masyarakat terstruktur di RSUP Dr. Hasan Sadikin untuk membantu mengevaluasi kualitas layanan kesehatan.",
          "Berinteraksi langsung dengan responden, memandu pengisian survei, serta memastikan setiap jawaban lengkap, konsisten, dan akurat.",
          "Mencatat masukan responden guna mendukung evaluasi dan peningkatan layanan."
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
        id: "Kepala Departemen Pengembangan Kader (Cadre Development)"
      },
      organization: "BE Himasta FMIPA Unpad",
      location: "Sumedang, West Java, Indonesia",
      period: { en: "Jan 2026 – Dec 2026", id: "Jan 2026 – Des 2026" },
      metric: { en: "Team of 9 · 6 Programs", id: "Tim 9 Orang · 6 Program" },
      previewPhoto: "",
      summary: {
        en: "Led a team of 9 in developing Himasta members across 6 main programs from planning to evaluation.",
        id: "Memimpin tim beranggotakan 9 orang dalam pengembangan anggota Himasta melalui 6 program utama dari perencanaan hingga evaluasi."
      },
      responsibilities: {
        en: [
          "Led a team of 9 in developing Himasta members, guiding the work from early planning to evaluation.",
          "Ran 6 main programs: Lokakarya SDM, LKMM, SPL, PMB, Open House, and Himasta Regeneration.",
          "Matched staff with the SPL, Statistics Day, and MUNAS XVIII committees through Lokakarya SDM, based on their interests and abilities."
        ],
        id: [
          "Memimpin tim beranggotakan 9 orang dalam mengembangkan anggota Himasta, mulai dari perencanaan awal hingga evaluasi.",
          "Menjalankan 6 program utama: Lokakarya SDM, LKMM, SPL, PMB, Open House, dan Himasta Regeneration.",
          "Menempatkan staf pada kepanitiaan SPL, Statistics Day, dan MUNAS XVIII melalui Lokakarya SDM berdasarkan minat dan kemampuan mereka."
        ]
      },
      programs: [
        { name: "Lokakarya SDM", detail: { en: "Matching staff with SPL, Statistics Day, and MUNAS XVIII committees based on interests and abilities.", id: "Penempatan staf ke kepanitiaan SPL, Statistics Day, dan MUNAS XVIII berdasarkan minat dan kemampuan." } },
        { name: "LKMM", detail: { en: "Listed in CV as one of 6 main programs; detailed description to be provided.", id: "Tercantum di CV sebagai salah satu dari 6 program utama; rincian perlu dilengkapi." }, partial: true },
        { name: "SPL", detail: { en: "Listed in CV as one of 6 main programs; detailed description to be provided.", id: "Tercantum di CV sebagai salah satu dari 6 program utama; rincian perlu dilengkapi." }, partial: true },
        { name: "PMB", detail: { en: "Listed in CV as one of 6 main programs; detailed description to be provided.", id: "Tercantum di CV sebagai salah satu dari 6 program utama; rincian perlu dilengkapi." }, partial: true },
        { name: "Open House", detail: { en: "Listed in CV as one of 6 main programs; detailed description to be provided.", id: "Tercantum di CV sebagai salah satu dari 6 program utama; rincian perlu dilengkapi." }, partial: true },
        { name: "Himasta Regeneration", detail: { en: "Listed in CV as one of 6 main programs; detailed description to be provided.", id: "Tercantum di CV sebagai salah satu dari 6 program utama; rincian perlu dilengkapi." }, partial: true }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-himasta-2026", file: "assets/certs/ORG-01.pdf", note: { en: "BE Himasta 2026 certificate attached.", id: "Sertifikat BE Himasta 2026 terlampir." } }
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
      metric: { en: "115 Staff · 3 Teams", id: "115 Staf · 3 Tim" },
      previewPhoto: "",
      summary: {
        en: "Accompanied 115 staff across three project teams, tracking progress and resolving cross-team issues.",
        id: "Mendampingi 115 staf di tiga tim proyek, memantau progres, dan menyelesaikan permasalahan lintas tim."
      },
      responsibilities: {
        en: [
          "Accompany 115 staff across three project teams and keep track of their progress.",
          "Work with the Project Officers and Vice Project Officers to solve problems that involve more than one team."
        ],
        id: [
          "Mendampingi 115 staf di tiga tim proyek dan memantau perkembangan kerja mereka.",
          "Bekerja sama dengan Project Officers dan Vice Project Officers untuk menyelesaikan permasalahan lintas tim."
        ]
      },
      programs: [
        { name: "Studi Pengenalan Lingkungan (2026)", detail: { en: "Specific names of the three supervised project teams are not listed in the CV and can be added here.", id: "Nama spesifik tiga tim proyek yang didampingi belum tercantum di CV dan dapat dilengkapi." }, partial: true }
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
      certificate: { id: "org-bem-2025", file: "assets/certs/ORG-04.pdf", note: { en: "BEM KEMA FMIPA 2025 certificate attached.", id: "Sertifikat BEM KEMA FMIPA 2025 terlampir." } }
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
      certificate: { id: "org-spl-2025", file: "assets/certs/ORG-05.pdf", note: { en: "SPL 2025 certificate attached.", id: "Sertifikat SPL 2025 terlampir." } }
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
        en: "Took charge of Himasta Regeneration and built a leadership preparation roadmap alongside other cadre development programs.",
        id: "Menangani Himasta Regeneration dan menyusun roadmap persiapan generasi pemimpin berikutnya."
      },
      responsibilities: {
        en: [
          "Took charge of Himasta Regeneration and built a roadmap for preparing the next generation of leaders.",
          "Helped plan and run other cadre development programs as part of the event teams."
        ],
        id: [
          "Bertanggung jawab atas program Himasta Regeneration dan menyusun roadmap persiapan generasi pemimpin berikutnya.",
          "Membantu merencanakan dan menjalankan program pengembangan kader lainnya sebagai bagian dari tim acara."
        ]
      },
      programs: [
        { name: "Himasta Regeneration", detail: { en: "Built a roadmap for preparing the next generation of leaders.", id: "Menyusun roadmap persiapan generasi pemimpin berikutnya." } },
        { name: "Other Cadre Development Programs", detail: { en: "Specific program names for 2025 are not itemized in the CV and can be added here.", id: "Nama spesifik program kaderisasi lain pada 2025 belum dirinci di CV dan dapat dilengkapi." }, partial: true }
      ],
      documentation: { photo: "", caption: { en: "Documentation photo to be provided.", id: "Foto dokumentasi perlu dilengkapi." } },
      certificate: { id: "org-himasta-2025", file: "assets/certs/ORG-07.pdf", note: { en: "BE Himasta 2025 certificate attached.", id: "Sertifikat BE Himasta 2025 terlampir." } }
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
      summary: {
        en: "Analyzed the Rupiah's performance against 155 global currencies using 2021–2026 exchange rate data, applying Z-score standardization and an X̄ control chart.",
        id: "Menganalisis performa Rupiah terhadap 155 mata uang global menggunakan data nilai tukar 2021–2026 dengan standardisasi Z-score dan X̄ control chart."
      },
      archive: {
        background: {
          missing: true,
          en: "Detailed background narrative is not provided in the CV — to be completed.",
          id: "Uraian latar belakang lengkap belum tercantum di CV — perlu dilengkapi."
        },
        data: {
          missing: false,
          en: "2021–2026 exchange rate data comparing the Rupiah against 155 global currencies (specific data provider/source URL to be completed).",
          id: "Data nilai tukar periode 2021–2026 yang membandingkan Rupiah terhadap 155 mata uang global (sumber penyedia data perlu dilengkapi)."
        },
        method: {
          missing: false,
          en: "Z-score standardization and X̄ control chart.",
          id: "Standardisasi Z-score dan X̄ control chart."
        },
        results: {
          missing: true,
          en: "Quantitative findings and conclusions are not listed in the CV — to be completed.",
          id: "Hasil kuantitatif dan kesimpulan belum tercantum di CV — perlu dilengkapi."
        },
        software: {
          missing: true,
          en: "Specific software used in this publication is not explicitly stated in the CV — to be completed.",
          id: "Perangkat lunak spesifik yang digunakan pada publikasi ini belum disebutkan secara eksplisit di CV — perlu dilengkapi."
        },
        role: {
          missing: true,
          en: "Individual contribution / authorship role (e.g., first author or co-author) is not listed in the CV — to be completed.",
          id: "Peran individu / status kepenulisan (mis. penulis utama atau anggota tim) belum tercantum di CV — perlu dilengkapi."
        },
        publication: {
          missing: false,
          en: "Published in Seminar Nasional Statistika Aktuaria V (2026). Proceedings link / DOI can be added once available.",
          id: "Dipublikasikan dalam Seminar Nasional Statistika Aktuaria V (2026). Tautan prosiding / DOI dapat ditambahkan bila tersedia."
        }
      },
      certificate: {
        id: "research-snsa",
        file: "",
        note: { en: "Publication certificate / acceptance letter slot ready to be attached.", id: "Slot sertifikat publikasi / LoA siap dilengkapi." }
      }
    }
  ],

  skills: {
    hard: [
      { key: "R", label: "R", evidence: { en: "Explicitly stated in CV Education for coursework and projects in statistical modeling, time series, spatial analysis, data mining, database management, and statistical quality control using R.", id: "Tercantum di bagian Pendidikan CV untuk mata kuliah dan proyek pemodelan statistika, deret waktu, analisis spasial, data mining, manajemen basis data, dan pengendalian kualitas statistika menggunakan R." }, links: [{ label: "Education · Unpad", href: "#education" }] },
      { key: "Python", label: "Python", evidence: { en: "Listed under Hard Skills in the CV. Specific project evidence is not detailed in the CV and can be linked later.", id: "Tercantum pada bagian Hard Skills di CV. Bukti proyek spesifik belum dirinci di CV dan dapat ditautkan kemudian." }, links: [] },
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

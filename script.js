/* ==========================================================================
   Portfolio Monochrome — Placeholder Data & Interactivity
   Seluruh isi menggunakan teks dan foto placeholder.
   Ganti nilai array di bawah dengan data asli Anda saat siap.
   ========================================================================== */

const EXPERIENCE_ITEMS = [
  {
    code: "EXP-01",
    period: "[BULAN TAHUN – BULAN TAHUN]",
    title: "[JABATAN / POSISI 01]",
    org: "[NAMA INSTITUSI / PERUSAHAAN]",
    summary: "[Ringkasan singkat peran, ruang lingkup kerja, atau tanggung jawab utama.]",
    photo: "assets/exp-01.jpg",
    details: [
      { label: "Periode", value: "[BULAN TAHUN – BULAN TAHUN]" },
      { label: "Lokasi", value: "[KOTA, NEGARA]" },
      { label: "Uraian 01", value: "[Placeholder tanggung jawab atau kontribusi utama pertama.]" },
      { label: "Uraian 02", value: "[Placeholder tanggung jawab atau kontribusi utama kedua.]" },
      { label: "Sertifikat", value: "[assets/certs/exp-01.pdf]" }
    ]
  },
  {
    code: "EXP-02",
    period: "[BULAN TAHUN – BULAN TAHUN]",
    title: "[JABATAN / POSISI 02]",
    org: "[NAMA INSTITUSI / PERUSAHAAN]",
    summary: "[Ringkasan singkat peran, ruang lingkup kerja, atau tanggung jawab utama.]",
    photo: "assets/exp-02.jpg",
    details: [
      { label: "Periode", value: "[BULAN TAHUN – BULAN TAHUN]" },
      { label: "Lokasi", value: "[KOTA, NEGARA]" },
      { label: "Uraian 01", value: "[Placeholder tanggung jawab atau kontribusi utama pertama.]" },
      { label: "Uraian 02", value: "[Placeholder tanggung jawab atau kontribusi utama kedua.]" },
      { label: "Sertifikat", value: "[assets/certs/exp-02.pdf]" }
    ]
  }
];

const ORGANISATION_ITEMS = [
  {
    code: "ORG-01",
    period: "[BULAN TAHUN – BULAN TAHUN]",
    title: "[PERAN ORGANISASI 01]",
    org: "[NAMA ORGANISASI]",
    summary: "[Ringkasan singkat kontribusi dalam organisasi.]",
    photo: "assets/org-01.jpg",
    details: [
      { label: "Periode", value: "[BULAN TAHUN – BULAN TAHUN]" },
      { label: "Tanggung Jawab", value: "[Placeholder tanggung jawab utama.]" },
      { label: "Program", value: "[Placeholder daftar program kerja.]" },
      { label: "Dokumentasi", value: "[assets/docs/org-01.jpg]" },
      { label: "Sertifikat", value: "[assets/certs/org-01.pdf]" }
    ]
  },
  {
    code: "ORG-02",
    period: "[BULAN TAHUN – BULAN TAHUN]",
    title: "[PERAN ORGANISASI 02]",
    org: "[NAMA ORGANISASI]",
    summary: "[Ringkasan singkat kontribusi dalam organisasi.]",
    photo: "assets/org-02.jpg",
    details: [
      { label: "Periode", value: "[BULAN TAHUN – BULAN TAHUN]" },
      { label: "Tanggung Jawab", value: "[Placeholder tanggung jawab utama.]" },
      { label: "Program", value: "[Placeholder daftar program kerja.]" },
      { label: "Dokumentasi", value: "[assets/docs/org-02.jpg]" },
      { label: "Sertifikat", value: "[assets/certs/org-02.pdf]" }
    ]
  },
  {
    code: "ORG-03",
    period: "[BULAN TAHUN – BULAN TAHUN]",
    title: "[PERAN ORGANISASI 03]",
    org: "[NAMA ORGANISASI]",
    summary: "[Ringkasan singkat kontribusi dalam organisasi.]",
    photo: "assets/org-03.jpg",
    details: [
      { label: "Periode", value: "[BULAN TAHUN – BULAN TAHUN]" },
      { label: "Tanggung Jawab", value: "[Placeholder tanggung jawab utama.]" },
      { label: "Program", value: "[Placeholder daftar program kerja.]" },
      { label: "Dokumentasi", value: "[assets/docs/org-03.jpg]" },
      { label: "Sertifikat", value: "[assets/certs/org-03.pdf]" }
    ]
  }
];

const PROJECT_ITEMS = [
  {
    code: "PRJ-01",
    period: "[TAHUN]",
    title: "[JUDUL PROYEK 01]",
    org: "[KATEGORI / PUBLIKASI]",
    summary: "[Ringkasan singkat tujuan, metode, atau hasil proyek.]",
    photo: "assets/project-01.jpg",
    details: [
      { label: "Latar Belakang", value: "[Placeholder latar belakang proyek.]" },
      { label: "Data", value: "[Placeholder sumber dan cakupan data.]" },
      { label: "Metode", value: "[Placeholder metode atau pendekatan.]" },
      { label: "Hasil", value: "[Placeholder ringkasan hasil.]" },
      { label: "Perangkat", value: "[Placeholder bahasa / perangkat lunak.]" },
      { label: "Peran", value: "[Placeholder peran dalam tim.]" },
      { label: "Tautan", value: "[URL / DOI PLACEHOLDER]" }
    ]
  },
  {
    code: "PRJ-02",
    period: "[TAHUN]",
    title: "[JUDUL PROYEK 02]",
    org: "[KATEGORI / PUBLIKASI]",
    summary: "[Ringkasan singkat tujuan, metode, atau hasil proyek.]",
    photo: "assets/project-02.jpg",
    details: [
      { label: "Latar Belakang", value: "[Placeholder latar belakang proyek.]" },
      { label: "Data", value: "[Placeholder sumber dan cakupan data.]" },
      { label: "Metode", value: "[Placeholder metode atau pendekatan.]" },
      { label: "Hasil", value: "[Placeholder ringkasan hasil.]" },
      { label: "Perangkat", value: "[Placeholder bahasa / perangkat lunak.]" },
      { label: "Peran", value: "[Placeholder peran dalam tim.]" },
      { label: "Tautan", value: "[URL / DOI PLACEHOLDER]" }
    ]
  }
];

const GALLERY_ITEMS = [
  { code: "GAL-01", type: "gallery", label: "[FOTO GALERI 01]", period: "[TAHUN]", path: "assets/gallery-01.jpg", ratio: "ratio-landscape" },
  { code: "GAL-02", type: "gallery", label: "[FOTO GALERI 02]", period: "[TAHUN]", path: "assets/gallery-02.jpg", ratio: "ratio-landscape" },
  { code: "GAL-03", type: "gallery", label: "[FOTO GALERI 03]", period: "[TAHUN]", path: "assets/gallery-03.jpg", ratio: "ratio-landscape" },
  { code: "GAL-04", type: "gallery", label: "[FOTO GALERI 04]", period: "[TAHUN]", path: "assets/gallery-04.jpg", ratio: "ratio-landscape" },
  { code: "CRT-01", type: "certificate", label: "[SERTIFIKAT 01]", period: "[TAHUN]", path: "assets/certs/cert-01.pdf", ratio: "ratio-cert" },
  { code: "CRT-02", type: "certificate", label: "[SERTIFIKAT 02]", period: "[TAHUN]", path: "assets/certs/cert-02.pdf", ratio: "ratio-cert" },
  { code: "CRT-03", type: "certificate", label: "[SERTIFIKAT 03]", period: "[TAHUN]", path: "assets/certs/cert-03.pdf", ratio: "ratio-cert" },
  { code: "CRT-04", type: "certificate", label: "[SERTIFIKAT 04]", period: "[TAHUN]", path: "assets/certs/cert-04.pdf", ratio: "ratio-cert" }
];

document.addEventListener("DOMContentLoaded", () => {
  // Helper: render entry cards with hover preview
  const renderEntryGrid = (containerId, items, groupName, showThumb = false) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="entry-card" data-group="${groupName}" data-idx="${idx}">
        ${
          showThumb
            ? `<div class="media-placeholder ratio-landscape entry-thumb">
                <span class="slot-code">${item.code}</span>
                <span class="slot-path">${item.photo}</span>
              </div>`
            : ""
        }
        <div class="entry-top">
          <span>${item.code}</span>
          <span>${item.period}</span>
        </div>
        <h3 class="entry-title">${item.title}</h3>
        <p class="entry-org">${item.org}</p>
        <p class="entry-summary">${item.summary}</p>
        <div class="entry-foot">
          <span>Detail</span>
          <span>&rarr;</span>
        </div>
        <div class="card-preview" aria-hidden="true">
          <div class="preview-frame">${item.photo}</div>
          <div>
            <div class="preview-period">${item.period}</div>
            <p class="preview-desc">${item.summary}</p>
          </div>
          <div class="preview-cta">Klik untuk membuka detail &rarr;</div>
        </div>
      </button>`
      )
      .join("");
  };

  renderEntryGrid("experience-grid", EXPERIENCE_ITEMS, "experience", false);
  renderEntryGrid("organisation-grid", ORGANISATION_ITEMS, "organisation", false);
  renderEntryGrid("project-grid", PROJECT_ITEMS, "project", true);

  // Render framed gallery & certificate grid
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY_ITEMS.map(
      (item, idx) => `
      <button type="button" class="gallery-card" data-type="${item.type}" data-group="gallery" data-idx="${idx}">
        <div class="media-placeholder ${item.ratio}">
          <span class="slot-code">${item.code}</span>
          <span class="slot-path">${item.path}</span>
        </div>
        <div class="gallery-caption">
          <span>${item.label}</span>
          <span>${item.type === "gallery" ? "Galeri" : "Sertifikat"}</span>
        </div>
      </button>`
    ).join("");
  }

  // Filter buttons for gallery & certificates
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("#gallery-grid .gallery-card").forEach((card) => {
        const match = target === "all" || card.getAttribute("data-type") === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Pop-up modal controller
  const modal = document.getElementById("detail-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  const GROUPS = {
    experience: EXPERIENCE_ITEMS,
    organisation: ORGANISATION_ITEMS,
    project: PROJECT_ITEMS,
    gallery: GALLERY_ITEMS
  };

  let activeGroup = "experience";
  let activeIdx = 0;

  const renderModal = () => {
    const list = GROUPS[activeGroup] || [];
    const item = list[activeIdx];
    if (!item) return;

    if (activeGroup === "gallery") {
      modalCode.textContent = `${item.code} · 0${activeIdx + 1} / 0${list.length}`;
      modalTitle.textContent = item.label;
      modalMeta.textContent = `${item.type === "gallery" ? "Galeri" : "Sertifikat"} — ${item.period}`;
      modalBody.innerHTML = `
        <div class="media-placeholder ${item.ratio}">
          <span class="slot-code">${item.code}</span>
          <span class="slot-title">[PREVIEW HITAM PUTIH]</span>
          <span class="slot-path">${item.path}</span>
        </div>`;
    } else {
      modalCode.textContent = `${item.code} · 0${activeIdx + 1} / 0${list.length}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.org} — ${item.period}`;
      modalBody.innerHTML = `
        <div class="media-placeholder ratio-landscape">
          <span class="slot-code">DOKUMENTASI</span>
          <span class="slot-path">${item.photo}</span>
        </div>
        <ul class="modal-list">
          ${item.details.map((d) => `<li><strong>${d.label}</strong> ${d.value}</li>`).join("")}
        </ul>`;
    }
  };

  const openModal = (group, idx) => {
    activeGroup = group;
    activeIdx = idx;
    renderModal();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  const stepModal = (dir) => {
    const list = GROUPS[activeGroup] || [];
    if (!list.length) return;
    activeIdx = (activeIdx + dir + list.length) % list.length;
    renderModal();
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-group][data-idx]");
    if (trigger) {
      openModal(trigger.getAttribute("data-group"), Number(trigger.getAttribute("data-idx")));
    }
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", () => stepModal(-1));
  modalNext.addEventListener("click", () => stepModal(1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById("menu-btn");
  const navStrip = document.getElementById("nav-strip");
  menuBtn.addEventListener("click", () => {
    const open = navStrip.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navStrip.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navStrip.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth scroll reveal (reduced-motion safe)
  const revealEls = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // Active nav link on scroll
  const navLinks = document.querySelectorAll("#nav-strip a");
  const sections = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }
});

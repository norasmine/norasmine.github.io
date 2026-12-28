/* ==========================================================================
   Naura Jasmine Doelah — ANALOG Editorial Magazine Spread Controller
   Drives bilingual EN/ID UI, spinning vinyl/CD discs, coursework slider,
   leadership spread carousel + grid toggle, rising modals, Certificate Vault,
   interactive X-bar control chart turntable, and CV evidence matrix.
   ========================================================================== */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let lang = "en";
  let currentOrgFilter = "all";
  let orgViewMode = "slide"; // "slide" | "grid"
  let orgSlideIndex = 0;
  let eduSlideIndex = 0;

  let activeSkillKey = null;
  let activeScenario = "stable";
  let sigmaLimit = 2.0;
  let selectedPointIdx = null;

  let modalMode = null; // "exp" | "org" | "proj" | "vault"
  let modalIndex = 0;
  let modalTab = "summary";

  const localDocPreviews = {};
  const localCertPreviews = {};

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const t = (val) => (val && typeof val === "object" && "en" in val ? val[lang] ?? val.en : val ?? "");
  const ui = (path) => path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), DATA.ui[lang]) ?? "";

  const svgEl = (tag, attrs = {}, text = null) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    if (text !== null) el.textContent = text;
    return el;
  };

  let toastTimer = null;
  const showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  };

  const applyPhotos = () => {
    const pImg = document.getElementById("profile-photo-img");
    const pPh = document.getElementById("profile-photo-placeholder");
    if (DATA.meta.profilePhoto) {
      pImg.src = DATA.meta.profilePhoto;
      pImg.hidden = false;
      pPh.hidden = true;
    } else {
      pImg.hidden = true;
      pPh.hidden = false;
    }
  };

  // Interactive UI text sync (EN / ID)
  const renderUiText = () => {
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const val = ui(el.getAttribute("data-ui"));
      if (val) el.textContent = val;
    });

    const isId = lang === "id";
    document.getElementById("nav-toc-link").textContent = isId ? "Indeks" : "Index";
    document.getElementById("mob-toc-link").textContent = isId ? "Indeks" : "Index";

    // Cover
    document.getElementById("cover-dict-word").textContent = isId ? "sta·tis·ti·ka" : "stat·is·tics";
    document.getElementById("cover-dict-def").textContent = isId
      ? "ilmu mengumpulkan, menganalisis, dan menafsirkan data — mengubah angka mentah menjadi keputusan jelas dan cerita bermakna."
      : "the craft of collecting, analyzing, and interpreting data — turning raw numbers into clear decisions and human stories.";
    document.getElementById("hero-line-1").textContent = "PORTO";
    document.getElementById("hero-line-2").textContent = isId ? "FOLIO" : "FOLIO";
    document.getElementById("hero-tagline").textContent = isId
      ? "NAURA JASMINE DOELAH — KEMBALI KE DATA YANG JELAS"
      : "NAURA JASMINE DOELAH — A RETURN TO CLEAR DATA";

    // Nav Track link (Work & Orgs)
    const navTrack = document.getElementById("nav-track-link");
    const mobTrack = document.getElementById("mob-track-link");
    if (navTrack) navTrack.textContent = isId ? "Kerja & Org" : "Work & Orgs";
    if (mobTrack) mobTrack.textContent = isId ? "Kerja & Org" : "Work & Orgs";

    // Compact TOC Hub (5 Stations)
    document.getElementById("toc-eyebrow").textContent = isId ? "02 · INDEKS INTERAKTIF" : "02 · INTERACTIVE INDEX";
    document.getElementById("toc-l1").textContent = isId ? "DAFTAR" : "TABLE OF";
    document.getElementById("toc-l2").textContent = isId ? "ISI MAJALAH" : "CONTENTS";
    document.getElementById("toc-hint").textContent = isId
      ? "Pilih bab untuk dibuka — atau tampilkan semua sekaligus."
      : "Pick a chapter to open — or show all at once.";
    document.getElementById("toc-c1-t").innerHTML = isId
      ? 'Riset &amp; Lab <span class="xbar-sym">X</span>'
      : 'Research &amp; <span class="xbar-sym">X</span> Lab';
    document.getElementById("toc-c1-s").textContent = isId ? "Paper · dashboard 4 tab" : "Paper · 4-tab dashboard";
    document.getElementById("toc-c2-t").textContent = isId ? "Pengalaman & Org" : "Experience & Orgs";
    document.getElementById("toc-c2-s").textContent = isId ? "2 kerja · 7 peran org" : "2 work · 7 org roles";
    document.getElementById("toc-c3-t").textContent = isId ? "Pendidikan" : "Education";
    document.getElementById("toc-c3-s").textContent = isId ? "Unpad · dek 6 slide" : "Unpad · 6-slide deck";
    document.getElementById("toc-c4-t").textContent = isId ? "Keahlian & Alat" : "Skills & Toolkit";
    document.getElementById("toc-c4-s").textContent = isId ? "Klik skill untuk bukti CV" : "Click skill for CV proof";
    document.getElementById("toc-c5-t").textContent = isId ? "Gudang Sertifikat" : "Certificate Vault";
    document.getElementById("toc-c5-s").textContent = isId ? "10 slot · 5 JPG siap" : "10 slots · 5 ready JPGs";
    document.getElementById("toc-active-hint").textContent = isId
      ? "KLIK SALAH SATU BAB UNTUK MEMBUKA"
      : "CLICK ANY STATION TO REVEAL";
    document.getElementById("chapter-back-link").innerHTML = isId ? "&uarr; INDEKS" : "&uarr; INDEX";
    document.getElementById("chapter-close-btn").innerHTML = isId ? "TUTUP &times;" : "CLOSE &times;";
    if (typeof syncStationChrome === "function") syncStationChrome();

    // Profile
    document.getElementById("prof-question").textContent = isId
      ? "Apa yang mengubah angka mentah menjadi kejelasan?"
      : "What turns raw numbers into clarity?";
    document.getElementById("who-l1").textContent = isId ? "CERITA DI" : "THE CASE";
    document.getElementById("who-l2").textContent = isId ? "BALIK DATA" : "FOR DATA";

    // Education
    document.getElementById("edu-kicker-script").textContent = isId ? "Fondasi dari" : "The Weight of";

    // Work
    document.getElementById("exp-sub-kicker").textContent = isId ? "DITERAPKAN DI LAPANGAN" : "APPLIED IN THE FIELD";
    document.getElementById("exp-h-text").textContent = isId ? "KERJA & LAPANGAN" : "WORK & FIELD";

    // Leadership
    document.getElementById("lead-kicker-v").textContent = isId ? "INI" : "THE";
    document.getElementById("lead-l1").textContent = isId ? "ARSIP" : "LEADERSHIP";
    document.getElementById("lead-l2").textContent = isId ? "ORGANISASI" : "ARCHIVE";
    document.getElementById("lead-quote").innerHTML = isId
      ? "<em>&ldquo;Tujuh peran, kepanitiaan, dan program &mdash; geser halamannya atau buka Certificate Vault.&rdquo;</em>"
      : "<em>&ldquo;Seven roles, student committees, and programs &mdash; flip the spreads or open the Certificate Vault.&rdquo;</em>";
    document.getElementById("org-prev-lbl").textContent = isId ? "SEBELUMNYA" : "PREV SPREAD";
    document.getElementById("org-next-lbl").textContent = isId ? "BERIKUTNYA" : "NEXT SPREAD";
    document.getElementById("org-view-slide").textContent = isId ? "SLIDE" : "SLIDE";
    document.getElementById("org-view-grid").textContent = isId ? "GRID" : "GRID";

    // Research
    document.getElementById("res-oval-note").innerHTML = isId
      ? "<em>&ldquo;Menstandarkan volatilitas &mdash; satu Z-score sekaligus.&rdquo;</em>"
      : "<em>&ldquo;Standardizing volatility &mdash; one Z-score at a time.&rdquo;</em>";
    document.getElementById("res-l1").textContent = isId ? "FORMAT" : "THE RESEARCH";
    document.getElementById("res-l2").innerHTML = isId ? 'RISET <span class="xbar-sym">X</span>' : "FORMAT";

    // Skills
    document.getElementById("skill-l1").textContent = isId ? "ALAT &" : "TOOLS &";
    document.getElementById("skill-l2").textContent = isId ? "KEMAMPUAN" : "CAPABILITIES";

    // Contact
    document.getElementById("ct-l1").textContent = isId ? "MARI KERJA" : "LET'S WORK";
    document.getElementById("ct-l2").textContent = isId ? "SAMA" : "TOGETHER";
    document.getElementById("tt-caption").textContent = isId
      ? "Klik piringan hitam atau tombol untuk putar / jeda."
      : "Click the record or switch to pause/play the deck.";
    updateTurntableStatus();
  };

  // Highlight Metrics
  const renderMetrics = () => {
    document.getElementById("hero-metrics").innerHTML = DATA.profile.highlights
      .map(
        (m) => `
      <div class="hero-metric">
        <dt>${esc(t(m.label))}</dt>
        <dd>${esc(m.value)}${m.suffix ? `<span>${esc(m.suffix)}</span>` : ""}</dd>
      </div>`
      )
      .join("");
  };

  // Profile
  const renderProfile = () => {
    document.getElementById("profile-summary").textContent = t(DATA.profile.summary);
    const L = DATA.ui[lang].profileLabels;
    const rows = [
      [L.name, DATA.profile.name],
      [L.campus, DATA.education.institution],
      [L.program, t(DATA.education.degree)],
      [L.languages, DATA.skills.languages.map((l) => l.name).join(" · ")]
    ];
    document.getElementById("profile-table").innerHTML = rows
      .map(([k, v]) => `<div class="dossier-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
      .join("");
    document.getElementById("about-links").innerHTML = `
      <a href="mailto:${esc(DATA.profile.email)}" class="who-link">${esc(DATA.profile.email)}</a>
      <a href="${esc(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="who-link">LinkedIn</a>
      <a href="${esc(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="who-link">GitHub</a>
      <a href="${esc(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer" class="who-link">${esc(DATA.profile.phoneDisplay)}</a>`;
  };

  // Education + Coursework Horizontal Slider
  const updateEduCounter = () => {
    const total = DATA.education.coursework.length;
    document.getElementById("edu-counter").textContent = `${String(eduSlideIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  };

  const renderEducation = () => {
    document.getElementById("edu-period").textContent = t(DATA.education.period);
    document.getElementById("edu-degree").textContent = t(DATA.education.degree);
    document.getElementById("edu-description").textContent = t(DATA.education.description);

    const track = document.getElementById("edu-coursework-track");
    const tagText = lang === "id" ? "MATA KULIAH UNPAD" : "UNPAD COURSEWORK";
    track.innerHTML = DATA.education.coursework
      .map(
        (c, i) => `
      <article class="course-slide">
        <span class="course-num">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="course-name">${esc(t(c))}</h3>
        <span class="course-tag">${tagText}</span>
      </article>`
      )
      .join("");
    updateEduCounter();
  };

  const scrollEduBy = (dir) => {
    const track = document.getElementById("edu-coursework-track");
    const total = DATA.education.coursework.length;
    eduSlideIndex = (eduSlideIndex + dir + total) % total;
    const card = track.children[eduSlideIndex];
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    updateEduCounter();
  };
  document.getElementById("edu-prev-btn").addEventListener("click", () => scrollEduBy(-1));
  document.getElementById("edu-next-btn").addEventListener("click", () => scrollEduBy(1));

  // Shared Preview Panel (Solid opaque rising overlay — zero ghosting!)
  const previewHtml = (photo, period, summary) => `
    <div class="card-preview" aria-hidden="true">
      <div class="preview-media">${photo ? `<img src="${esc(photo)}" alt="" />` : `<span>${esc(ui("cardActions.photoSlot"))}</span>`}</div>
      <div>
        <div class="preview-period">${esc(period)}</div>
        <p class="preview-desc">${esc(summary)}</p>
      </div>
      <div class="preview-cta">${esc(ui("cardActions.openArchive"))} &rarr;</div>
    </div>`;

  // Work & Field Cards
  const renderExperiences = () => {
    const el = document.getElementById("experience-list");
    el.innerHTML = DATA.experiences
      .map(
        (exp, idx) => `
      <button type="button" class="entry-card" data-open-type="exp" data-open-idx="${idx}">
        <div class="entry-top">
          <span>${esc(exp.code)}</span>
          <span class="entry-badge">${esc(t(exp.category))}</span>
        </div>
        <h3 class="entry-role">${esc(t(exp.role))}</h3>
        <p class="entry-org">${esc(exp.organization)}</p>
        <p class="entry-period${exp.periodMissing ? " is-missing" : ""}">${esc(t(exp.period))}</p>
        <p class="entry-summary">${esc(t(exp.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(exp.metric))}</span>
          <span>${esc(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(localDocPreviews[exp.id]?.url || exp.documentation.photo, t(exp.period), t(exp.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(el);
  };

  // Filtered Organisations Helper
  const getFilteredOrgs = () =>
    DATA.organisations
      .map((org, origIdx) => ({ org, origIdx }))
      .filter(({ org }) => {
        if (currentOrgFilter === "all") return true;
        if (currentOrgFilter === "2026") return String(org.year) === "2026";
        if (currentOrgFilter === "2025") return String(org.year) === "2025";
        if (currentOrgFilter === "head") return org.tier === "head";
        return true;
      });

  const tones = ["ink", "cobalt", "green", "rust"];

  // Render Leadership Carousel (Magazine Spreads) + Grid View
  const renderOrganisations = () => {
    const filtered = getFilteredOrgs();
    if (orgSlideIndex >= filtered.length) orgSlideIndex = 0;

    // Update count label
    document.getElementById("dist-count-label").textContent = `${ui("filters.distShowing").toUpperCase()} ${filtered.length} / ${DATA.organisations.length}`;

    // Mode A: Spread Carousel
    const track = document.getElementById("org-carousel-track");
    const dots = document.getElementById("org-dots");
    const openLbl = ui("cardActions.openArchive");
    const certLbl = lang === "id" ? "BUKA SERTIFIKAT & DETAIL" : "OPEN ARCHIVE & CERTIFICATE";

    track.innerHTML = filtered
      .map(({ org, origIdx }, i) => {
        const tone = tones[origIdx % tones.length];
        const hasCert = Boolean(org.certificate && org.certificate.file);
        const viewCertLbl = lang === "id" ? "LIHAT SERTIFIKAT" : "VIEW CERTIFICATE";
        const detailsLbl = lang === "id" ? "LIHAT DETAIL" : "DETAILS";
        return `
        <article class="org-slide" data-tone="${tone}">
          <div class="org-slide-left">
            <div class="slide-issue-row">
              <span>${esc(org.code)} &middot; ${esc(org.year)}</span>
              <span>${esc(t(org.category))}</span>
            </div>
            <div>
              <div class="slide-big-idx">${String(i + 1).padStart(2, "0")}</div>
              <p class="slide-org-name">${esc(org.organization)}</p>
              <p class="slide-meta-line">${esc(t(org.period))}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="mag-btn btn-mustard" data-open-type="org" data-open-idx="${origIdx}">${esc(detailsLbl)} &rarr;</button>
              ${hasCert ? `<button type="button" class="mag-btn btn-cream-outline" data-open-type="org" data-open-idx="${origIdx}" data-open-tab="cert">${esc(viewCertLbl)}</button>` : ""}
            </div>
          </div>
          <div class="org-slide-right">
            <div>
              <h3 class="slide-role-title">${esc(t(org.role))}</h3>
              <p class="slide-summary">${esc(t(org.summary))}</p>
            </div>
            <div class="slide-foot">
              <span class="slide-metric-pill">${esc(t(org.metric))}</span>
              <span class="mono-kicker">${String(i + 1).padStart(2, "0")} / ${String(filtered.length).padStart(2, "0")}</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    dots.innerHTML = filtered
      .map(
        (_, i) =>
          `<button type="button" class="c-dot${i === orgSlideIndex ? " is-active" : ""}" data-slide-idx="${i}" role="tab" aria-selected="${i === orgSlideIndex}" aria-label="Slide ${i + 1}">${String(i + 1).padStart(2, "0")}</button>`
      )
      .join("");

    dots.querySelectorAll(".c-dot").forEach((btn) =>
      btn.addEventListener("click", () => {
        orgSlideIndex = Number(btn.getAttribute("data-slide-idx"));
        syncOrgCarousel();
      })
    );

    bindModalTriggers(track);
    syncOrgCarousel();

    // Mode B: Grid View
    const grid = document.getElementById("organisation-grid");
    grid.innerHTML = filtered
      .map(
        ({ org, origIdx }) => `
      <button type="button" class="entry-card" data-open-type="org" data-open-idx="${origIdx}">
        <div class="entry-top">
          <span>${esc(org.code)} &middot; ${esc(org.year)}</span>
          <span class="entry-badge">${esc(t(org.category))}</span>
        </div>
        <h3 class="entry-role">${esc(t(org.role))}</h3>
        <p class="entry-org">${esc(org.organization)}</p>
        <p class="entry-period">${esc(t(org.period))}</p>
        <p class="entry-summary">${esc(t(org.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(org.metric))}</span>
          <span>${esc(openLbl)} &rarr;</span>
        </div>
        ${previewHtml(localDocPreviews[org.id]?.url || org.documentation.photo, t(org.period), t(org.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(grid);
  };

  const syncOrgCarousel = () => {
    const track = document.getElementById("org-carousel-track");
    if (!track) return;
    track.style.transform = `translateX(-${orgSlideIndex * 100}%)`;
    document.querySelectorAll("#org-dots .c-dot").forEach((d, i) => {
      const active = i === orgSlideIndex;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-selected", String(active));
    });
  };

  const stepOrgSlide = (dir) => {
    const len = getFilteredOrgs().length;
    if (!len) return;
    orgSlideIndex = (orgSlideIndex + dir + len) % len;
    syncOrgCarousel();
  };
  document.getElementById("org-prev-btn").addEventListener("click", () => stepOrgSlide(-1));
  document.getElementById("org-next-btn").addEventListener("click", () => stepOrgSlide(1));

  // Touch swipe support on carousel viewport
  const carouselViewport = document.querySelector(".org-carousel-viewport");
  let touchStartX = null;
  carouselViewport.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  carouselViewport.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) stepOrgSlide(diff < 0 ? 1 : -1);
    touchStartX = null;
  }, { passive: true });

  // View Toggle (SLIDE / GRID)
  const setOrgView = (mode) => {
    orgViewMode = mode;
    const isSlide = mode === "slide";
    document.getElementById("org-carousel-wrap").hidden = !isSlide;
    document.getElementById("organisation-grid").hidden = isSlide;
    document.getElementById("org-view-slide").classList.toggle("is-active", isSlide);
    document.getElementById("org-view-slide").setAttribute("aria-pressed", String(isSlide));
    document.getElementById("org-view-grid").classList.toggle("is-active", !isSlide);
    document.getElementById("org-view-grid").setAttribute("aria-pressed", String(!isSlide));
  };
  document.getElementById("org-view-slide").addEventListener("click", () => setOrgView("slide"));
  document.getElementById("org-view-grid").addEventListener("click", () => setOrgView("grid"));

  // Org Filters + Distribution Sync
  const applyOrgFilter = (filter) => {
    currentOrgFilter = filter;
    orgSlideIndex = 0;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const a = b.getAttribute("data-filter") === filter;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", String(a));
    });
    document.querySelectorAll(".dist-bar-btn").forEach((bar) =>
      bar.classList.toggle("is-active", bar.getAttribute("data-filter-sync") === filter)
    );
    renderOrganisations();
  };
  document.querySelectorAll(".filter-btn").forEach((b) =>
    b.addEventListener("click", () => applyOrgFilter(b.getAttribute("data-filter")))
  );
  document.querySelectorAll(".dist-bar-btn").forEach((bar) =>
    bar.addEventListener("click", () =>
      applyOrgFilter(currentOrgFilter === bar.getAttribute("data-filter-sync") ? "all" : bar.getAttribute("data-filter-sync"))
    )
  );

  // Research Projects
  const renderProjects = () => {
    const el = document.getElementById("project-grid");
    el.innerHTML = DATA.projects
      .map(
        (p, idx) => `
      <button type="button" class="entry-card" data-open-type="proj" data-open-idx="${idx}">
        <div class="entry-top">
          <span>${esc(p.code)} &middot; ${esc(p.year)}</span>
          <span class="entry-badge">${esc(t(p.category))}</span>
        </div>
        ${p.previewPhoto ? `<img src="${esc(p.previewPhoto)}" alt="${esc(p.title)}" class="proj-cover" />` : ""}
        <h3 class="entry-role">${esc(p.title)}</h3>
        <p class="entry-org">${esc(p.venue)}</p>
        <p class="entry-summary">${esc(t(p.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(p.metric))}</span>
          <span>${esc(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(p.previewPhoto, `${p.venue} · ${p.year}`, t(p.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(el);
  };

  // Skills & CV Evidence Panel
  const renderSkills = () => {
    const mkBtns = (arr) =>
      arr
        .map(
          (s) =>
            `<button type="button" class="skill-btn${activeSkillKey === s.key ? " is-active" : ""}" data-skill-key="${esc(s.key)}">${esc(s.label)}</button>`
        )
        .join("");

    document.getElementById("skills-hard").innerHTML = mkBtns(DATA.skills.hard);
    document.getElementById("skills-soft").innerHTML = mkBtns(DATA.skills.soft);
    document.getElementById("skills-languages").innerHTML = DATA.skills.languages
      .map((l) => `<li class="lang-item"><strong>${esc(l.name)}</strong><span>${esc(t(l.level))}</span></li>`)
      .join("");

    document.querySelectorAll(".skill-btn").forEach((b) =>
      b.addEventListener("click", () => {
        activeSkillKey = b.getAttribute("data-skill-key");
        document.querySelectorAll(".skill-btn").forEach((x) =>
          x.classList.toggle("is-active", x.getAttribute("data-skill-key") === activeSkillKey)
        );
        renderSkillEvidence(activeSkillKey);
      })
    );

    if (activeSkillKey) renderSkillEvidence(activeSkillKey);
    else {
      document.getElementById("evidence-kicker").textContent = ui("skills.evidenceKicker");
      document.getElementById("evidence-text").textContent = ui("skills.evidenceHint");
      document.getElementById("evidence-links").innerHTML = "";
    }
  };

  const renderSkillEvidence = (key) => {
    const skill = [...DATA.skills.hard, ...DATA.skills.soft].find((s) => s.key === key);
    if (!skill) return;
    const panel = document.getElementById("evidence-panel");
    panel.classList.remove("is-pop");
    void panel.offsetWidth;
    panel.classList.add("is-pop");

    document.getElementById("evidence-kicker").textContent = `${ui("skills.evidenceKicker")} · ${skill.label.toUpperCase()}`;
    document.getElementById("evidence-text").textContent = t(skill.evidence);
    const wrap = document.getElementById("evidence-links");
    wrap.innerHTML = "";
    skill.links.forEach((lnk) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "evidence-link-btn";
      btn.textContent = lnk.label;
      btn.addEventListener("click", () => {
        if (lnk.openModal) {
          const arr =
            lnk.openModal.type === "exp"
              ? DATA.experiences
              : lnk.openModal.type === "proj"
                ? DATA.projects
                : DATA.organisations;
          const idx = arr.findIndex((i) => i.id === lnk.openModal.id);
          if (idx >= 0) openModal(lnk.openModal.type, idx);
        } else if (lnk.href) {
          document.querySelector(lnk.href.replace("#education", "#pendidikan"))?.scrollIntoView({ behavior: "smooth" });
        }
      });
      wrap.appendChild(btn);
    });
  };

  // Contact
  const renderContact = () => {
    const L = DATA.ui[lang].contact;
    document.getElementById("contact-list").innerHTML = `
      <div class="contact-row">
        <dt>${esc(L.email)}</dt>
        <dd>
          <a href="mailto:${esc(DATA.profile.email)}">${esc(DATA.profile.email)}</a>
          <button type="button" class="copy-email-btn" id="copy-email-btn">${esc(L.copy)}</button>
        </dd>
      </div>
      <div class="contact-row"><dt>${esc(L.linkedin)}</dt><dd><a href="${esc(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${esc(DATA.profile.linkedinLabel)}</a></dd></div>
      <div class="contact-row"><dt>${esc(L.github)}</dt><dd><a href="${esc(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(DATA.profile.githubLabel)}</a></dd></div>
      <div class="contact-row"><dt>${esc(L.phone)}</dt><dd><a href="${esc(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer">${esc(DATA.profile.phoneDisplay)}</a></dd></div>
      <div><a href="${esc(DATA.meta.cvPdf)}" target="_blank" rel="noopener noreferrer" download class="contact-cv-btn">${esc(L.cv)}</a></div>`;

    document.getElementById("copy-email-btn").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(DATA.profile.email); }
      catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = DATA.profile.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      e.target.textContent = L.copied;
      showToast(`${L.copied} ${DATA.profile.email}`);
      setTimeout(() => { e.target.textContent = L.copy; }, 1800);
    });
  };

  // Interactive Spinning Vinyl & CD Controls
  document.querySelectorAll("[data-spin-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const paused = btn.classList.toggle("is-paused");
      showToast(paused ? (lang === "id" ? "Piringan dijeda" : "Vinyl paused") : (lang === "id" ? "Piringan diputar" : "Vinyl spinning"));
    });
  });

  // Back Cover Turntable Deck
  const ttDeck = document.getElementById("contact-turntable");
  const ttVinyl = document.getElementById("tt-vinyl-btn");
  const ttToggleBtn = document.getElementById("tt-toggle-btn");
  const ttStatusLbl = document.getElementById("tt-status-lbl");
  let ttPlaying = true;

  const updateTurntableStatus = () => {
    ttDeck.classList.toggle("is-playing", ttPlaying);
    ttVinyl.classList.toggle("is-paused", !ttPlaying);
    ttToggleBtn.textContent = ttPlaying ? (lang === "id" ? "JEDA" : "PAUSE") : (lang === "id" ? "PUTAR" : "PLAY");
    ttStatusLbl.textContent = ttPlaying
      ? (lang === "id" ? "BERPUTAR • 33 RPM" : "PLAYING • 33 RPM")
      : (lang === "id" ? "DIJEDA • STANDBY" : "PAUSED • STANDBY");
  };
  const toggleTurntable = () => { ttPlaying = !ttPlaying; updateTurntableStatus(); };
  ttVinyl.addEventListener("click", toggleTurntable);
  ttToggleBtn.addEventListener("click", toggleTurntable);

  // Rising Magazine Archive Modal
  const modal = document.getElementById("archive-modal");
  const modalBackdrop = document.getElementById("archive-backdrop");
  const modalClose = document.getElementById("archive-close");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalCode = document.getElementById("archive-code");
  const modalTitle = document.getElementById("archive-title");
  const modalMeta = document.getElementById("archive-meta");
  const modalTabs = document.getElementById("archive-tabs");
  const modalBody = document.getElementById("archive-body");
  const modalPrev = document.getElementById("archive-prev-btn");
  const modalNext = document.getElementById("archive-next-btn");
  const modalActions = document.getElementById("archive-actions");

  const getVault = () => [
    ...DATA.experiences.map((e) => ({ certId: e.certificate.id, code: e.code, title: t(e.role), org: e.organization, period: t(e.period), file: e.certificate.file })),
    ...DATA.projects.map((p) => ({ certId: p.certificate.id, code: p.code, title: p.title, org: p.venue, period: p.year, file: p.certificate.file })),
    ...DATA.organisations.map((o) => ({ certId: o.certificate.id, code: o.code, title: t(o.role), org: o.organization, period: t(o.period), file: o.certificate.file }))
  ];

  const bindModalTriggers = (root) =>
    root.querySelectorAll("[data-open-type]").forEach((btn) =>
      btn.addEventListener("click", () =>
        openModal(
          btn.getAttribute("data-open-type"),
          Number(btn.getAttribute("data-open-idx")),
          btn.getAttribute("data-open-tab") || null
        )
      )
    );

  const replayBodyAnim = () => {
    modalBody.style.animation = "none";
    void modalBody.offsetWidth;
    modalBody.style.animation = "";
  };

  const makeMediaBox = ({ fileUrl, isPdf, missingText, accept, onSelect }) => {
    const box = document.createElement("div");
    box.className = "media-box";
    if (fileUrl) {
      if (isPdf) { const f = document.createElement("iframe"); f.src = fileUrl; f.title = "Preview"; box.appendChild(f); }
      else { const i = document.createElement("img"); i.src = fileUrl; i.alt = "Preview"; box.appendChild(i); }
    } else {
      const p = document.createElement("p"); p.className = "media-note"; p.textContent = missingText; box.appendChild(p);
    }
    const input = document.createElement("input");
    input.type = "file"; input.id = "modal-local-input"; input.accept = accept; input.hidden = true;
    input.addEventListener("change", () => { if (input.files?.[0]) { onSelect(input.files[0]); input.value = ""; } });
    const lbl = document.createElement("label");
    lbl.className = "local-upload-label"; lbl.setAttribute("for", "modal-local-input"); lbl.textContent = ui("archive.previewLocal");
    lbl.appendChild(input); box.appendChild(lbl);
    return box;
  };

  const renderModal = () => {
    const A = DATA.ui[lang].archive;
    modalPrev.textContent = A.prev;
    modalNext.textContent = A.next;
    modalTabs.innerHTML = "";
    modalBody.innerHTML = "";
    modalActions.innerHTML = "";
    replayBodyAnim();

    let len = 1;
    let certUrl = "";

    const buildTabs = (tabs) => {
      if (!tabs.some((x) => x.id === modalTab)) modalTab = tabs[0].id;
      tabs.forEach((tb) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `modal-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        b.textContent = tb.label;
        b.addEventListener("click", () => { modalTab = tb.id; renderModal(); });
        modalTabs.appendChild(b);
      });
    };

    if (modalMode === "exp") {
      const item = DATA.experiences[modalIndex];
      len = DATA.experiences.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role);
      modalMeta.textContent = `${item.organization} · ${t(item.period)}`;
      buildTabs([{ id: "summary", label: A.tabResp }, { id: "doc", label: A.tabDoc }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "summary") modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;
      else if (modalTab === "doc") modalBody.appendChild(makeMediaBox({ fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo, isPdf: false, missingText: t(item.documentation.caption), accept: ".png,.jpg,.jpeg,.webp", onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderExperiences(); renderModal(); } }));
      else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "org") {
      const item = DATA.organisations[modalIndex];
      len = DATA.organisations.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role);
      modalMeta.textContent = `${item.organization} · ${t(item.period)} · ${item.location}`;
      buildTabs([{ id: "resp", label: A.tabResp }, { id: "prog", label: A.tabProg }, { id: "doc", label: A.tabDoc }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "resp") modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;
      else if (modalTab === "prog") modalBody.innerHTML = `<div class="archive-programs">${item.programs.map((p) => `<div class="program-item${p.partial ? " is-partial" : ""}"><strong>${esc(p.name)}</strong><p>${esc(t(p.detail))}</p></div>`).join("")}</div>`;
      else if (modalTab === "doc") modalBody.appendChild(makeMediaBox({ fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo, isPdf: false, missingText: t(item.documentation.caption), accept: ".png,.jpg,.jpeg,.webp", onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderOrganisations(); renderModal(); } }));
      else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "proj") {
      const item = DATA.projects[modalIndex];
      len = DATA.projects.length;
      modalCode.textContent = `${item.code} · ${item.year}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.venue} · ${t(item.metric)}`;
      buildTabs([{ id: "fields", label: A.tabSummary }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "fields") {
        const keys = ["background", "data", "method", "results", "software", "role", "publication"];
        modalBody.innerHTML = `<dl class="archive-fields">${keys.map((k) => `<div class="archive-field-row"><dt>${esc(A.projLabels[k])}</dt><dd class="${item.archive[k].missing ? "is-missing" : ""}">${esc(t(item.archive[k]))}</dd></div>`).join("")}</dl>`;
      } else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "vault") {
      const vault = getVault();
      len = vault.length;
      const item = vault[modalIndex];
      modalCode.textContent = `${A.vaultTitle} · ${String(modalIndex + 1).padStart(2, "0")} / ${len}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.org} · ${item.period}`;
      const p = localCertPreviews[item.certId];
      certUrl = p?.url || item.file;
      modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certId] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
    }

    modalPrev.disabled = len <= 1;
    modalNext.disabled = len <= 1;
    const actionBtns = [];
    if (modalMode === "proj" && DATA.projects[modalIndex]?.paperPdf) {
      const lbl = lang === "id" ? "Baca Paper (PDF)" : "Read Paper (PDF)";
      actionBtns.push(`<a href="${esc(DATA.projects[modalIndex].paperPdf)}" target="_blank" rel="noopener noreferrer" class="modal-nav-btn">${esc(lbl)} &nearr;</a>`);
    }
    if (certUrl) actionBtns.push(`<a href="${esc(certUrl)}" target="_blank" rel="noopener noreferrer" class="modal-nav-btn">${esc(A.openFile)}</a>`);
    modalActions.innerHTML = actionBtns.join("");
  };

  const openModal = (mode, idx = 0, initialTab = null) => {
    modalMode = mode;
    modalIndex = idx;
    modalTab = initialTab || (mode === "org" ? "resp" : mode === "proj" ? "fields" : "summary");
    modalDialog.style.animation = "none";
    void modalDialog.offsetWidth;
    modalDialog.style.animation = "";
    renderModal();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  };
  const closeModal = () => { modal.hidden = true; document.body.classList.remove("modal-open"); };
  const stepModal = (dir) => {
    const len = modalMode === "exp" ? DATA.experiences.length : modalMode === "org" ? DATA.organisations.length : modalMode === "proj" ? DATA.projects.length : getVault().length;
    if (len > 1) { modalIndex = (modalIndex + dir + len) % len; renderModal(); }
  };

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", () => stepModal(-1));
  modalNext.addEventListener("click", () => stepModal(1));
  document.getElementById("open-vault-btn").addEventListener("click", () => openModal("vault", 0));
  document.getElementById("hero-vault-btn").addEventListener("click", () => openModal("vault", 0));
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  // Interactive X-bar Control Chart + Linked Research Vinyl Speed
  const xbarSvg = document.getElementById("xbar-svg");
  const sigmaSlider = document.getElementById("sigma-slider");
  const sigmaReadout = document.getElementById("sigma-readout");
  const simOocBadge = document.getElementById("sim-ooc-badge");
  const simInspector = document.getElementById("sim-inspector");
  const resVinyl = document.getElementById("res-vinyl-btn");
  const resVinylRpm = document.getElementById("res-vinyl-rpm");
  const resVinylMode = document.getElementById("res-vinyl-mode");

  const renderInspector = (pt) => {
    const R = DATA.ui[lang].research;
    if (!pt) { simInspector.textContent = R.inspectHint; return; }
    const ooc = Math.abs(pt.z) > sigmaLimit;
    simInspector.innerHTML = `<strong>${esc(pt.period)}</strong> &middot; Z = <strong>${pt.z >= 0 ? "+" : ""}${pt.z.toFixed(2)}</strong> &middot; ${esc(R.limits)}: <strong>&plusmn;${sigmaLimit.toFixed(1)}&sigma;</strong> &middot; <span class="${ooc ? "txt-ooc" : "txt-ok"}">${ooc ? R.outOfControl : R.inControl}</span>`;
  };

  const renderXbar = () => {
    const pts = DATA.xbarSimulation[activeScenario];
    const W = 520, H = 215, pL = 50, pR = 16, pT = 18, pB = 34;
    const plotW = W - pL - pR, plotH = H - pT - pB, zMax = 3.2;
    const padX = 18;
    const mapX = (i) => pL + padX + (i / (pts.length - 1)) * (plotW - padX * 2);
    const mapY = (z) => pT + ((zMax - z) / (zMax * 2)) * plotH;

    // Sync research vinyl spin speed to selected scenario
    resVinyl.classList.remove("speed-shift", "speed-volatile");
    if (activeScenario === "shift") {
      resVinyl.classList.add("speed-shift");
      resVinylRpm.textContent = "45";
      resVinylMode.textContent = "SHIFT";
    } else if (activeScenario === "volatile") {
      resVinyl.classList.add("speed-volatile");
      resVinylRpm.textContent = "78";
      resVinylMode.textContent = "VOLATILE";
    } else {
      resVinylRpm.textContent = "33";
      resVinylMode.textContent = "STABLE";
    }

    xbarSvg.innerHTML = "";
    const yUcl = mapY(sigmaLimit), yLcl = mapY(-sigmaLimit), yCl = mapY(0);

    xbarSvg.appendChild(svgEl("rect", { x: pL, y: yUcl, width: plotW, height: yLcl - yUcl, fill: "rgba(72,89,168,0.28)" }));
    xbarSvg.appendChild(svgEl("rect", { x: pL, y: pT, width: plotW, height: plotH, fill: "none", stroke: "rgba(244,241,234,0.28)", "stroke-width": 1.2 }));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yUcl, x2: pL + plotW, y2: yUcl, stroke: "#F4B63E", "stroke-width": 1.5, "stroke-dasharray": "6 4" }));
    xbarSvg.appendChild(svgEl("text", { x: pL - 8, y: yUcl + 4, "text-anchor": "end", fill: "#F4B63E", "font-family": "IBM Plex Mono, monospace", "font-size": 12, "font-weight": 700 }, "UCL"));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yCl, x2: pL + plotW, y2: yCl, stroke: "#F4F1EA", "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.55 }));
    xbarSvg.appendChild(svgEl("text", { x: pL - 8, y: yCl + 4, "text-anchor": "end", fill: "#F4F1EA", "font-family": "IBM Plex Mono, monospace", "font-size": 12, opacity: 0.85 }, "CL"));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yLcl, x2: pL + plotW, y2: yLcl, stroke: "#F4B63E", "stroke-width": 1.5, "stroke-dasharray": "6 4" }));
    xbarSvg.appendChild(svgEl("text", { x: pL - 8, y: yLcl + 4, "text-anchor": "end", fill: "#F4B63E", "font-family": "IBM Plex Mono, monospace", "font-size": 12, "font-weight": 700 }, "LCL"));
    xbarSvg.appendChild(svgEl("polyline", { fill: "none", stroke: "#F4F1EA", "stroke-width": 2.4, "stroke-linejoin": "round", points: pts.map((pt, i) => `${mapX(i).toFixed(1)},${mapY(pt.z).toFixed(1)}`).join(" ") }));

    let ooc = 0;
    pts.forEach((pt, i) => {
      const isOoc = Math.abs(pt.z) > sigmaLimit;
      if (isOoc) ooc++;
      const cx = mapX(i), cy = mapY(pt.z);
      if (isOoc) xbarSvg.appendChild(svgEl("circle", { cx, cy, r: 9.5, fill: "rgba(236,106,59,0.28)", stroke: "#EC6A3B", "stroke-width": 1.4, class: "ooc-ring" }));
      const c = svgEl("circle", { cx, cy, r: selectedPointIdx === i ? 6.5 : 4.8, fill: isOoc ? "#EC6A3B" : "#141414", stroke: isOoc ? "#F4B63E" : "#F4F1EA", "stroke-width": selectedPointIdx === i ? 2.6 : 2, class: "xbar-pt", tabindex: 0, role: "button", "aria-label": `${pt.period}: Z = ${pt.z.toFixed(2)}` });
      const pick = () => { selectedPointIdx = i; renderXbar(); };
      c.addEventListener("click", pick);
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      xbarSvg.appendChild(c);
      if (i === 0 || i === 4 || i === 8 || i === pts.length - 1) {
        xbarSvg.appendChild(svgEl("text", { x: cx, y: H - 10, "text-anchor": i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle", fill: "#F4F1EA", "font-family": "IBM Plex Mono, monospace", "font-size": 11, opacity: 0.88 }, pt.period));
      }
    });

    sigmaReadout.textContent = `±${sigmaLimit.toFixed(1)}σ`;
    simOocBadge.textContent = `${ooc} / ${pts.length} ${DATA.ui[lang].research.oocLabel}`;
    renderInspector(selectedPointIdx !== null ? pts[selectedPointIdx] : null);
  };

  document.querySelectorAll(".sim-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      activeScenario = tab.getAttribute("data-scenario");
      selectedPointIdx = null;
      document.querySelectorAll(".sim-tab").forEach((tb) => {
        const a = tb === tab;
        tb.classList.toggle("is-active", a);
        tb.setAttribute("aria-selected", String(a));
      });
      renderXbar();
    })
  );
  sigmaSlider.addEventListener("input", () => { sigmaLimit = parseFloat(sigmaSlider.value); renderXbar(); });

  // Research Dashboard (Real Data from SNSA V 2026 Paper)
  let selectedTop10Code = "IDR";
  let selectedSdrCode = "USD";

  const renderResearchDashboard = () => {
    const D = DATA.researchDashboard;
    if (!D) return;
    const isId = lang === "id";

    // Dashboard bilingual chrome labels
    document.getElementById("read-paper-lbl").textContent = isId
      ? "BACA PAPER LENGKAP (PDF · 8 HALAMAN)"
      : "READ FULL PAPER (PDF · 8 PAGES)";
    document.getElementById("dtab-top10").textContent = isId ? "TOP 10 PERINGKAT" : "TOP 10 RANKING";
    document.getElementById("dtab-sdr").textContent = isId ? "KERANJANG SDR" : "SDR BASKET";
    document.getElementById("dtab-timeline").textContent = isId ? "LINIMASA '21–'26" : "TIMELINE '21–'26";
    document.getElementById("dtab-sim").innerHTML = isId
      ? '<span class="xbar-sym">X</span> SIMULATOR'
      : '<span class="xbar-sym">X</span> SIMULATOR';
    document.getElementById("dp-top10-title").textContent = isId
      ? "10 MATA UANG TERLEMAH VS SDR (TABEL 2)"
      : "TOP 10 WEAKEST CURRENCIES VS SDR (TABLE 2)";
    document.getElementById("dp-top10-sub").textContent = isId
      ? "Nilai standarisasi asli dari SNSA V (2026) · klik batang untuk detail."
      : "Exact standardized values from SNSA V (2026) · click any bar to inspect.";
    document.getElementById("top10-footnote").textContent = isId
      ? "*Pada Tabel 2 naskah asli, label negara INR dan BTN tertukar (keduanya 2,873633)."
      : "*Paper Table 2 swaps the printed country labels between INR and BTN (both 2.873633).";
    document.getElementById("dp-sdr-title").textContent = isId
      ? "KOMPOSISI KERANJANG SDR IMF (AGU 2023)"
      : "IMF SDR BASKET COMPOSITION (AUG 2023)";
    document.getElementById("dp-sdr-sub").textContent = isId
      ? "Tolok ukur netral yang dipakai di riset alih-alih USD saja."
      : "Neutral benchmark used in the paper instead of USD alone.";
    document.getElementById("dp-tl-title").textContent = isId
      ? "LINTASAN IDR VS MATA UANG GLOBAL (2021–2026)"
      : "IDR TRAJECTORY VS GLOBAL PEERS (2021–2026)";
    document.getElementById("dp-tl-sub").textContent = isId
      ? "Ringkasan temuan Gambar 1–6 & Tabel 1 pada naskah publikasi."
      : "Summary of findings across Figures 1–6 & Table 1 of the paper.";
    document.getElementById("t1-kicker").textContent = isId
      ? "CONTOH DATA — TABEL 1 (IDR / SDR)"
      : "SAMPLE DATA — TABLE 1 (IDR / SDR)";

    // KPI Strip
    document.getElementById("dash-kpis").innerHTML = D.kpis
      .map(
        (k) => `
      <div class="dash-kpi">
        <dt>${esc(t(k.label))}</dt>
        <dd>${esc(k.value)}</dd>
        <span class="dash-kpi-sub">${esc(t(k.sub))}</span>
      </div>`
      )
      .join("");

    // Panel 1: Top 10 Horizontal Bar Chart
    const maxZ = 4.1;
    const uclPct = (2.0 / maxZ) * 100;
    const chartEl = document.getElementById("top10-chart");
    chartEl.innerHTML = D.top10
      .map((item) => {
        const w = Math.min(100, (item.z / maxZ) * 100).toFixed(2);
        const isAct = item.code === selectedTop10Code;
        return `
        <button type="button" class="top10-row${item.isIdr ? " is-idr" : ""}${isAct ? " is-active" : ""}" data-code="${esc(item.code)}">
          <span class="top10-label">#${item.rank} ${esc(item.code)}</span>
          <span class="top10-track">
            <span class="top10-fill" style="width:${w}%"></span>
            <span class="top10-ucl-tick" style="left:${uclPct.toFixed(1)}%" aria-hidden="true"></span>
          </span>
          <span class="top10-val">${item.z.toFixed(2)}</span>
        </button>`;
      })
      .join("");

    // Place vertical L=2 UCL guide aligned across track column using CSS calc via wrapper or inline note
    const renderTop10Inspector = () => {
      const sel = D.top10.find((x) => x.code === selectedTop10Code) || D.top10[6];
      document.getElementById("top10-inspector").innerHTML =
        `<strong>#${sel.rank} ${esc(sel.code)} (${esc(t(sel.country))})</strong> &middot; ` +
        `Z = <strong>${sel.z.toFixed(6)}</strong> &middot; ` +
        `<span class="txt-ooc">${esc(isId ? "DI ATAS L = 2 UCL" : "ABOVE L = 2 UCL")}</span> &mdash; ${esc(t(sel.note))}`;
    };
    chartEl.querySelectorAll(".top10-row").forEach((btn) =>
      btn.addEventListener("click", () => {
        selectedTop10Code = btn.getAttribute("data-code");
        chartEl.querySelectorAll(".top10-row").forEach((b) =>
          b.classList.toggle("is-active", b.getAttribute("data-code") === selectedTop10Code)
        );
        renderTop10Inspector();
      })
    );
    renderTop10Inspector();

    // Panel 2: SDR Basket Donut Chart
    const donut = document.getElementById("sdr-donut");
    donut.innerHTML = "";
    const R = 74, C = 2 * Math.PI * R;
    let offset = 0;
    D.sdrBasket.forEach((sl) => {
      const dash = (sl.weight / 100) * C;
      const circle = svgEl("circle", {
        cx: 110,
        cy: 110,
        r: R,
        fill: "none",
        stroke: sl.color,
        "stroke-width": sl.code === selectedSdrCode ? 34 : 28,
        "stroke-dasharray": `${dash.toFixed(2)} ${(C - dash).toFixed(2)}`,
        "stroke-dashoffset": (-offset).toFixed(2),
        transform: "rotate(-90 110 110)",
        class: `sdr-slice${sl.code === selectedSdrCode ? " is-active" : ""}`,
        "data-sdr": sl.code
      });
      circle.addEventListener("click", () => {
        selectedSdrCode = sl.code;
        renderResearchDashboard();
      });
      donut.appendChild(circle);
      offset += dash;
    });
    const activeSdr = D.sdrBasket.find((s) => s.code === selectedSdrCode) || D.sdrBasket[0];
    donut.appendChild(svgEl("text", { x: 110, y: 105, "text-anchor": "middle", fill: "#F4F1EA", "font-family": "Archivo Black, sans-serif", "font-size": 24 }, activeSdr.code));
    donut.appendChild(svgEl("text", { x: 110, y: 128, "text-anchor": "middle", fill: "#F4B63E", "font-family": "IBM Plex Mono, monospace", "font-size": 14, "font-weight": 700 }, `${activeSdr.weight.toFixed(2)}%`));

    const legend = document.getElementById("sdr-legend");
    legend.innerHTML = D.sdrBasket
      .map(
        (sl) => `
      <button type="button" class="sdr-leg-btn${sl.code === selectedSdrCode ? " is-active" : ""}" data-sdr="${esc(sl.code)}">
        <span class="sdr-leg-name"><span class="sdr-dot" style="background:${sl.color}"></span>${esc(sl.code)} &middot; ${esc(t(sl.name))}</span>
        <span class="sdr-leg-wt">${sl.weight.toFixed(2)}%</span>
      </button>`
      )
      .join("");
    legend.querySelectorAll(".sdr-leg-btn").forEach((b) =>
      b.addEventListener("click", () => {
        selectedSdrCode = b.getAttribute("data-sdr");
        renderResearchDashboard();
      })
    );
    document.getElementById("sdr-inspector").innerHTML = isId
      ? `<strong>${esc(activeSdr.code)} (${esc(t(activeSdr.name))})</strong> menyumbang <strong>${activeSdr.weight.toFixed(2)}%</strong> dari keranjang SDR IMF (Agustus 2023) yang dipakai untuk menstandarkan 155 mata uang.`
      : `<strong>${esc(activeSdr.code)} (${esc(t(activeSdr.name))})</strong> holds a <strong>${activeSdr.weight.toFixed(2)}%</strong> weight inside the IMF SDR basket (Aug 2023) used as the neutral benchmark across 155 currencies.`;

    // Panel 3: Timeline & Table 1 Sample
    document.getElementById("tl-grid").innerHTML = D.timeline
      .map(
        (pt) => `
      <article class="tl-card${pt.status === "ooc" ? " is-ooc" : pt.status === "peak" ? " is-peak" : pt.status === "warn" ? " is-warn" : ""}">
        <div class="tl-head">
          <span class="tl-year">${esc(pt.year)}</span>
          <span class="tl-tag">${esc(t(pt.tag))}</span>
        </div>
        <p class="tl-desc">${esc(t(pt.desc))}</p>
      </article>`
      )
      .join("");

    document.querySelector("#t1-table tbody").innerHTML = D.table1Sample
      .map((r) => `<tr><td>${esc(r.date)}</td><td>${esc(r.usd)}</td><td>${esc(r.eur)}</td><td>${esc(r.idr)}</td></tr>`)
      .join("");
  };

  // Dashboard Tab Switching
  document.querySelectorAll(".dash-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-dash-tab");
      document.querySelectorAll(".dash-tab").forEach((tb) => {
        const active = tb === tab;
        tb.classList.toggle("is-active", active);
        tb.setAttribute("aria-selected", String(active));
      });
      ["top10", "sdr", "timeline", "sim"].forEach((id) => {
        document.getElementById(`dpane-${id}`).hidden = id !== target;
      });
    });
  });

  const renderAll = () => {
    document.documentElement.lang = lang;
    renderUiText();
    renderMetrics();
    renderProfile();
    renderEducation();
    renderExperiences();
    renderOrganisations();
    renderProjects();
    renderResearchDashboard();
    renderSkills();
    renderContact();
    renderXbar();
    if (!modal.hidden) renderModal();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (next === lang) return;
      lang = next;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        const a = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-active", a);
        b.setAttribute("aria-pressed", String(a));
      });
      renderAll();
      showToast(lang === "id" ? "Bahasa: Indonesia" : "Language: English");
    })
  );

  // Mobile Menu
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => {
    const exp = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!exp));
    mobileMenu.hidden = exp;
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    })
  );
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1020) {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    }
  });

  // Scroll Progress
  const progressBar = document.getElementById("scroll-progress-bar");
  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / max) * 100)).toFixed(1)}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Reveal + Scrollspy
  const revealEls = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  const navLinks = document.querySelectorAll("#nav-links a");
  const sections = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.getAttribute("id");
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // Progressive Disclosure Chapter Hub (Fadhli-style short initial page)
  let activeStation = null; // null | "research" | "track" | "education" | "skills" | "all"
  const stationSections = Array.from(document.querySelectorAll("[data-station]"));
  const stationBtns = Array.from(document.querySelectorAll("[data-open-station]"));
  const chapterBar = document.getElementById("chapter-bar");
  const chapterBarLabel = document.getElementById("chapter-bar-label");
  const toggleAllBtn = document.getElementById("toggle-all-btn");
  const toggleAllLbl = document.getElementById("toggle-all-lbl");

  const stationNames = {
    en: {
      research: "CHAPTER 01 · RESEARCH & X̄ DASHBOARD",
      track: "CHAPTER 02 · EXPERIENCE & ORGANISATIONS",
      education: "CHAPTER 03 · EDUCATION & COURSEWORK",
      skills: "CHAPTER 04 · SKILLS & TOOLKIT",
      all: "ALL CHAPTERS OPEN (01–04)"
    },
    id: {
      research: "BAB 01 · RISET & DASHBOARD X̄",
      track: "BAB 02 · PENGALAMAN & ORGANISASI",
      education: "BAB 03 · PENDIDIKAN & MATA KULIAH",
      skills: "BAB 04 · KEAHLIAN & ALAT",
      all: "SEMUA BAB TERBUKA (01–04)"
    }
  };

  function syncStationChrome() {
    if (!chapterBar) return;
    const isId = lang === "id";
    const isOpen = activeStation !== null;
    chapterBar.hidden = !isOpen;
    if (isOpen) {
      chapterBarLabel.textContent = stationNames[lang]?.[activeStation] || "";
    }
    stationBtns.forEach((btn) => {
      const s = btn.getAttribute("data-open-station");
      const act = activeStation === s || activeStation === "all";
      btn.classList.toggle("is-active", activeStation === s);
      btn.setAttribute("aria-expanded", String(act));
    });
    if (toggleAllLbl) {
      toggleAllLbl.textContent = activeStation === "all"
        ? (isId ? "TUTUP SEMUA BAB" : "COLLAPSE ALL")
        : (isId ? "LIHAT SEMUA SEKALIGUS (4)" : "VIEW ALL AT ONCE (4)");
    }
  }

  const revealInside = (sec) => {
    sec.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  };

  const openStation = (name, scrollTarget = null) => {
    activeStation = name;
    stationSections.forEach((sec) => {
      const match = name === "all" || sec.getAttribute("data-station") === name;
      sec.hidden = !match;
      if (match) revealInside(sec);
    });
    syncStationChrome();
    onScroll();
    const targetEl = scrollTarget ? document.querySelector(scrollTarget) : chapterBar;
    if (targetEl) {
      requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const closeStations = () => {
    activeStation = null;
    stationSections.forEach((sec) => { sec.hidden = true; });
    syncStationChrome();
    onScroll();
    document.getElementById("daftar-isi")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  stationBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-open-station");
      if (activeStation === target) closeStations();
      else openStation(target);
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      if (activeStation === "all") closeStations();
      else openStation("all");
    });
  }

  document.getElementById("chapter-close-btn")?.addEventListener("click", closeStations);
  document.getElementById("toc-vault-tile")?.addEventListener("click", () => openModal("vault", 0));

  // Intercept nav links & cover Explore Work CTA so hidden stations auto-open cleanly
  document.querySelectorAll("[data-nav-station]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      openStation(a.getAttribute("data-nav-station"), a.getAttribute("href"));
    });
  });
  const heroExplore = document.querySelector('.cover-actions a[href="#organisasi"]');
  if (heroExplore) {
    heroExplore.addEventListener("click", (e) => {
      e.preventDefault();
      openStation("track", "#organisasi");
    });
  }

  // Pressing Esc collapses active chapter drawer when no modal is open
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.hidden && activeStation !== null) {
      closeStations();
    }
  });

  // Ensure skill evidence jumps also open Education station if hidden
  document.getElementById("evidence-links")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".evidence-link-btn");
    if (btn && /education/i.test(btn.textContent || "")) {
      openStation("education", "#pendidikan");
    }
  });

  applyPhotos();
  renderAll();
  syncStationChrome();
  onScroll();
})();

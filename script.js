/* ==========================================================================
   Naura Jasmine Doelah — Dark Mode Editorial Controller (Black/Orange/White)
   Data loaded strictly untouched from window.PORTFOLIO_DATA (data.js).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let lang = "en";
  let currentOrgFilter = "all";
  let activeScenario = "stable";
  let sigmaLimit = 2.0;
  let selectedPointIdx = null;
  let activeSkillKey = null;

  let modalMode = null;
  let modalIndex = 0;
  let modalTab = "resp";
  const localCertPreviews = {};
  const localDocPreviews = {};

  const t = (val) => {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[lang] ?? val.en ?? "";
  };

  const ui = (path) =>
    path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), DATA.ui[lang]) || "";

  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  };

  const applyPhotos = () => {
    const heroImg = document.getElementById("hero-photo-img");
    const heroPh = document.getElementById("hero-photo-placeholder");
    if (DATA.meta.heroPhoto && heroImg && heroPh) {
      heroImg.src = DATA.meta.heroPhoto;
      heroImg.hidden = false;
      heroPh.hidden = true;
    }
    const profImg = document.getElementById("profile-photo-img");
    const profPh = document.getElementById("profile-photo-placeholder");
    if (DATA.meta.profilePhoto && profImg && profPh) {
      profImg.src = DATA.meta.profilePhoto;
      profImg.hidden = false;
      profPh.hidden = true;
    }
  };

  const renderUiText = () => {
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const val = ui(el.getAttribute("data-ui"));
      if (val) el.textContent = val;
    });
    const isId = lang === "id";
    document.getElementById("cover-title").textContent = isId ? "PORTOFOLIO" : "PORTFOLIO";
    document.getElementById("cover-oval").textContent = isId ? "* naura jasmine doelah" : "* naura jasmine doelah";
    document.getElementById("about-hello").textContent = isId ? "halo!" : "hello!";
    document.getElementById("contents-kicker").textContent = isId
      ? "Temukan & klik kata yang dilingkari untuk menuju bagian tersebut"
      : "Find & click any circled word to jump to that section";
    document.getElementById("toc-mode-puzzle").textContent = isId ? "Teka-teki" : "Puzzle";
    document.getElementById("toc-mode-list").textContent = isId ? "Daftar" : "List";
    document.getElementById("edu-badge").textContent = isId ? "pendidikan." : "education.";
    document.getElementById("work-blk-1").textContent = isId ? "pengajaran." : "teaching.";
    document.getElementById("work-blk-2").textContent = isId ? "survei lapangan." : "field surveys.";
    document.getElementById("org-blk").textContent = isId ? "kepemimpinan." : "leadership.";
    document.getElementById("res-welcome").textContent = isId ? "selamat datang di" : "welcome to my";
    document.getElementById("skill-blk").textContent = isId ? "keahlian." : "toolkit.";
    document.getElementById("contact-blk").textContent = isId ? "kontak." : "contact.";
    document.getElementById("closing-vsub").textContent = isId ? "telah melihat portofolio saya" : "for taking a look at my portfolio";
  };

  const renderMetrics = () => {
    document.getElementById("hero-metrics").innerHTML = DATA.profile.highlights
      .map((m) => `<div class="cover-metric"><dt>${esc(t(m.label))}</dt><dd>${esc(m.value)}${m.suffix ? `<span>${esc(m.suffix)}</span>` : ""}</dd></div>`)
      .join("");
  };

  const renderProfile = () => {
    document.getElementById("profile-summary").textContent = t(DATA.profile.summary);
    const L = DATA.ui[lang].profileLabels;
    const rows = [
      [L.name, DATA.profile.name],
      [L.campus, `${DATA.education.institution} (${t(DATA.education.period)})`],
      [L.program, t(DATA.education.degree)],
      [L.location, DATA.profile.location],
      [L.languages, DATA.skills.languages.map((l) => l.name).join(" · ")]
    ];
    document.getElementById("profile-table").innerHTML = rows
      .map(([k, v]) => `<div class="info-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
      .join("");

    document.getElementById("about-links").innerHTML = `
      <a href="mailto:${esc(DATA.profile.email)}" class="about-pill">${esc(DATA.profile.email)}</a>
      <a href="${esc(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="about-pill">LinkedIn</a>
      <a href="${esc(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="about-pill">GitHub</a>
      <a href="${esc(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer" class="about-pill">${esc(DATA.profile.phoneDisplay)}</a>`;
  };

  // Word-Search Puzzle Table of Contents (10 columns x 7 rows)
  const PUZZLE_DATA = {
    en: [
      { word: "about",      start: 3, fillerBefore: "mx",  fillerAfter: "rvq", href: "#profil",     num: "02", label: "About" },
      { word: "education",  start: 1, fillerBefore: "",    fillerAfter: "n",   href: "#pendidikan", num: "04", label: "Education" },
      { word: "work",       start: 4, fillerBefore: "kpz", fillerAfter: "tbd", href: "#pengalaman", num: "05", label: "Experience" },
      { word: "leader",     start: 2, fillerBefore: "s",   fillerAfter: "yhw", href: "#organisasi", num: "06", label: "Leadership" },
      { word: "research",   start: 2, fillerBefore: "c",   fillerAfter: "f",   href: "#riset",      num: "07", label: "Research Lab" },
      { word: "skills",     start: 3, fillerBefore: "jl",  fillerAfter: "gp",  href: "#keahlian",   num: "08", label: "Skills" },
      { word: "contact",    start: 1, fillerBefore: "",    fillerAfter: "euz", href: "#penutup",    num: "09", label: "Contact" }
    ],
    id: [
      { word: "profil",     start: 3, fillerBefore: "ax",  fillerAfter: "mq",  href: "#profil",     num: "02", label: "Profil" },
      { word: "pendidikan", start: 1, fillerBefore: "",    fillerAfter: "",    href: "#pendidikan", num: "04", label: "Pendidikan" },
      { word: "kerja",      start: 4, fillerBefore: "btz", fillerAfter: "sn",  href: "#pengalaman", num: "05", label: "Pengalaman" },
      { word: "organisasi", start: 1, fillerBefore: "",    fillerAfter: "",    href: "#organisasi", num: "06", label: "Organisasi" },
      { word: "riset",      start: 3, fillerBefore: "cp",  fillerAfter: "vwd", href: "#riset",      num: "07", label: "Riset & Lab" },
      { word: "keahlian",   start: 2, fillerBefore: "u",   fillerAfter: "g",   href: "#keahlian",   num: "08", label: "Keahlian" },
      { word: "kontak",     start: 3, fillerBefore: "fl",  fillerAfter: "hy",  href: "#penutup",    num: "09", label: "Kontak" }
    ]
  };

  let tocMode = "puzzle";

  const applyTocMode = () => {
    const isPuzzle = tocMode === "puzzle";
    document.getElementById("puzzle-board").hidden = !isPuzzle;
    document.getElementById("puzzle-clues").hidden = !isPuzzle;
    document.getElementById("toc-list").hidden = isPuzzle;
    document.getElementById("toc-mode-puzzle").classList.toggle("is-active", isPuzzle);
    document.getElementById("toc-mode-puzzle").setAttribute("aria-pressed", String(isPuzzle));
    document.getElementById("toc-mode-list").classList.toggle("is-active", !isPuzzle);
    document.getElementById("toc-mode-list").setAttribute("aria-pressed", String(!isPuzzle));
  };

  document.querySelectorAll(".toc-mode-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      tocMode = btn.getAttribute("data-toc-mode");
      applyTocMode();
    })
  );

  const renderToc = () => {
    const isId = lang === "id";
    const rows = PUZZLE_DATA[lang] || PUZZLE_DATA.en;

    const board = document.getElementById("puzzle-board");
    const clues = document.getElementById("puzzle-clues");
    board.innerHTML = "";
    clues.innerHTML = "";

    const setHighlight = (idx, active) => {
      board.querySelector(`[data-pz-idx="${idx}"]`)?.classList.toggle("is-highlighted", active);
      clues.querySelector(`[data-pz-idx="${idx}"]`)?.classList.toggle("is-highlighted", active);
    };

    rows.forEach((r, idx) => {
      const rowEl = document.createElement("div");
      rowEl.className = "puzzle-row";

      for (const ch of r.fillerBefore) {
        const sp = document.createElement("span");
        sp.className = "puzzle-letter";
        sp.setAttribute("aria-hidden", "true");
        sp.textContent = ch;
        rowEl.appendChild(sp);
      }

      const wordBtn = document.createElement("a");
      wordBtn.href = r.href;
      wordBtn.className = "puzzle-word-oval";
      wordBtn.setAttribute("data-pz-idx", String(idx));
      wordBtn.setAttribute("aria-label", `${r.num} ${r.label}`);
      wordBtn.style.setProperty("--start", String(r.start));
      wordBtn.style.setProperty("--span", String(r.word.length));
      for (const ch of r.word) {
        const sp = document.createElement("span");
        sp.textContent = ch;
        wordBtn.appendChild(sp);
      }
      wordBtn.addEventListener("mouseenter", () => setHighlight(idx, true));
      wordBtn.addEventListener("mouseleave", () => setHighlight(idx, false));
      rowEl.appendChild(wordBtn);

      for (const ch of r.fillerAfter) {
        const sp = document.createElement("span");
        sp.className = "puzzle-letter";
        sp.setAttribute("aria-hidden", "true");
        sp.textContent = ch;
        rowEl.appendChild(sp);
      }

      board.appendChild(rowEl);

      const chip = document.createElement("a");
      chip.href = r.href;
      chip.className = "clue-chip";
      chip.setAttribute("data-pz-idx", String(idx));
      chip.innerHTML = `<strong>${r.num}</strong> ${esc(r.label)}`;
      chip.addEventListener("mouseenter", () => setHighlight(idx, true));
      chip.addEventListener("mouseleave", () => setHighlight(idx, false));
      clues.appendChild(chip);
    });

    const items = [
      ["01", "#sampul", isId ? "Sampul" : "Cover", isId ? "Pembuka" : "Intro"],
      ["02", "#profil", isId ? "Profil" : "About", isId ? "Ringkasan & Strip" : "Summary & Strip"],
      ["04", "#pendidikan", isId ? "Pendidikan" : "Education", "Unpad · 3.38/4.00"],
      ["05", "#pengalaman", isId ? "Pengalaman" : "Experience", "EXP-01 — EXP-02"],
      ["06", "#organisasi", isId ? "Organisasi" : "Leadership", "7 Roles · 2025–2026"],
      ["07", "#riset", isId ? "Riset & Lab" : "Research Lab", "X̄ Control Chart"],
      ["08", "#keahlian", isId ? "Keahlian" : "Skills", isId ? "Hard · Soft · Bahasa" : "Hard · Soft · Languages"],
      ["09", "#penutup", isId ? "Penutup" : "Contact", "CV & Links"]
    ];
    document.getElementById("toc-list").innerHTML = items
      .map(([num, href, title, hint]) => `<li><a href="${href}"><span class="toc-num">${num}</span><span class="toc-name">${esc(title)}</span><span class="toc-hint">${esc(hint)}</span></a></li>`)
      .join("");

    applyTocMode();
  };

  const renderEducation = () => {
    document.getElementById("edu-period").textContent = `${t(DATA.education.period)} · ${DATA.education.location}`;
    document.getElementById("edu-degree").textContent = t(DATA.education.degree);
    document.getElementById("edu-gpa").innerHTML = `${esc(DATA.education.gpa)}<small>/${esc(DATA.education.gpaScale)}</small>`;
    document.getElementById("edu-description").textContent = t(DATA.education.description);
    document.getElementById("edu-coursework").innerHTML = DATA.education.coursework.map((c) => `<li>${esc(t(c))}</li>`).join("");
  };

  const previewHtml = (photo, period, summary) => `
    <div class="card-preview" aria-hidden="true">
      <div class="preview-media">${photo ? `<img src="${esc(photo)}" alt="" />` : `<span>${esc(ui("cardActions.photoSlot"))}</span>`}</div>
      <div>
        <div class="preview-period">${esc(period)}</div>
        <p class="preview-desc">${esc(summary)}</p>
      </div>
      <div class="preview-cta">${esc(ui("cardActions.openArchive"))} &rarr;</div>
    </div>`;

  const renderExperiences = () => {
    const el = document.getElementById("experience-list");
    el.innerHTML = DATA.experiences
      .map((exp, idx) => `
      <button type="button" class="entry-card" data-open-type="exp" data-open-idx="${idx}">
        <div class="entry-top">
          <span class="entry-code">${esc(exp.code)}</span>
          <span class="entry-badge">${esc(t(exp.category))}</span>
        </div>
        <h3 class="entry-role">${esc(t(exp.role))}</h3>
        <p class="entry-org">${esc(exp.organization)}</p>
        <p class="entry-period${exp.periodMissing ? " is-missing" : ""}">${esc(t(exp.period))}</p>
        <p class="entry-summary">${esc(t(exp.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(exp.metric))}</span>
          <span class="entry-open">${esc(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(localDocPreviews[exp.id]?.url || exp.previewPhoto, t(exp.period), t(exp.summary))}
      </button>`)
      .join("");
    bindModalTriggers(el);
  };

  const renderOrganisations = () => {
    const el = document.getElementById("organisation-grid");
    el.innerHTML = DATA.organisations
      .map((org, idx) => `
      <button type="button" class="entry-card${idx === 0 ? " org-card-featured" : ""}" data-open-type="org" data-open-idx="${idx}" data-year="${org.year}" data-tier="${org.tier}">
        <div class="entry-top">
          <span class="entry-code">${esc(org.code)}</span>
          <span class="entry-badge">${esc(org.year)}</span>
        </div>
        <h3 class="entry-role">${esc(t(org.role))}</h3>
        <p class="entry-org">${esc(org.organization)}</p>
        <p class="entry-period">${esc(t(org.period))}</p>
        <p class="entry-summary">${esc(t(org.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(org.metric))}</span>
          <span class="entry-open">${esc(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(localDocPreviews[org.id]?.url || org.previewPhoto, t(org.period), t(org.summary))}
      </button>`)
      .join("");
    bindModalTriggers(el);
    applyOrgFilter(currentOrgFilter);
  };

  const renderProjects = () => {
    const el = document.getElementById("project-grid");
    el.innerHTML = DATA.projects
      .map((proj, idx) => `
      <button type="button" class="entry-card" data-open-type="proj" data-open-idx="${idx}" style="height:100%">
        ${proj.previewPhoto ? `<img src="${esc(proj.previewPhoto)}" alt="" class="proj-cover" />` : ""}
        <div class="entry-top">
          <span class="entry-code">${esc(proj.code)}</span>
          <span class="entry-badge">${esc(proj.year)}</span>
        </div>
        <h3 class="entry-role">${esc(proj.title)}</h3>
        <p class="entry-org">${esc(proj.venue)}</p>
        <p class="entry-period">${esc(t(proj.category))}</p>
        <p class="entry-summary">${esc(t(proj.summary))}</p>
        <div class="entry-foot">
          <span>${esc(t(proj.metric))}</span>
          <span class="entry-open">${esc(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(proj.previewPhoto, `${proj.year} · ${proj.venue}`, t(proj.summary))}
      </button>`)
      .join("");
    bindModalTriggers(el);
  };

  const renderSkills = () => {
    const build = (arr) =>
      arr.map((s) => `<button type="button" class="skill-btn${activeSkillKey === s.key ? " is-active" : ""}" data-skill-key="${esc(s.key)}">${esc(s.label)}</button>`).join("");
    document.getElementById("skills-hard").innerHTML = build(DATA.skills.hard);
    document.getElementById("skills-soft").innerHTML = build(DATA.skills.soft);
    document.getElementById("skills-languages").innerHTML = DATA.skills.languages
      .map((l) => `<li><span>${esc(l.name)}</span><span class="lang-code">${esc(l.code)}</span></li>`)
      .join("");

    document.querySelectorAll(".skill-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeSkillKey = btn.getAttribute("data-skill-key");
        document.querySelectorAll(".skill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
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
          const arr = lnk.openModal.type === "exp" ? DATA.experiences : DATA.organisations;
          const idx = arr.findIndex((i) => i.id === lnk.openModal.id);
          if (idx >= 0) openModal(lnk.openModal.type, idx);
        } else if (lnk.href) {
          document.querySelector(lnk.href.replace("#education", "#pendidikan"))?.scrollIntoView({ behavior: "smooth" });
        }
      });
      wrap.appendChild(btn);
    });
  };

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
        document.body.appendChild(tmp); tmp.select(); document.execCommand("copy"); tmp.remove();
      }
      e.target.textContent = L.copied;
      showToast(`${L.copied} ${DATA.profile.email}`);
      setTimeout(() => { e.target.textContent = L.copy; }, 1800);
    });
  };

  // Filters + Synced Distribution Bars
  const applyOrgFilter = (filter) => {
    currentOrgFilter = filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const a = b.getAttribute("data-filter") === filter;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", String(a));
    });
    document.querySelectorAll(".dist-bar-btn").forEach((bar) =>
      bar.classList.toggle("is-active", bar.getAttribute("data-filter-sync") === filter)
    );
    const cards = document.querySelectorAll("#organisation-grid .entry-card");
    let visible = 0;
    cards.forEach((c) => {
      const y = c.getAttribute("data-year"), tier = c.getAttribute("data-tier");
      const ok = filter === "all" || (filter === "2026" && y === "2026") || (filter === "2025" && y === "2025") || (filter === "head" && tier === "head");
      c.classList.toggle("is-hidden", !ok);
      if (ok) visible++;
    });
    document.getElementById("dist-count-label").textContent = `${ui("filters.distShowing")} ${visible} / ${cards.length}`;
  };

  document.querySelectorAll(".filter-btn").forEach((b) => b.addEventListener("click", () => applyOrgFilter(b.getAttribute("data-filter"))));
  document.querySelectorAll(".dist-bar-btn").forEach((bar) =>
    bar.addEventListener("click", () => applyOrgFilter(currentOrgFilter === bar.getAttribute("data-filter-sync") ? "all" : bar.getAttribute("data-filter-sync")))
  );

  // Modal System
  const modal = document.getElementById("archive-modal");
  const modalBackdrop = document.getElementById("archive-backdrop");
  const modalClose = document.getElementById("archive-close");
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
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-type"), Number(btn.getAttribute("data-open-idx"))))
    );

  const makeMediaBox = ({ fileUrl, isPdf, missingText, accept, onSelect }) => {
    const box = document.createElement("div");
    box.className = "media-box";
    if (fileUrl) {
      if (isPdf) {
        const f = document.createElement("iframe"); f.src = fileUrl; f.title = "Document preview"; box.appendChild(f);
      } else {
        const i = document.createElement("img"); i.src = fileUrl; i.alt = "Preview"; box.appendChild(i);
      }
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
    modalPrev.textContent = A.prev; modalNext.textContent = A.next;
    modalTabs.innerHTML = ""; modalBody.innerHTML = ""; modalActions.innerHTML = "";
    let len = 1, certUrl = "";

    const buildTabs = (tabs) => {
      if (!tabs.some((x) => x.id === modalTab)) modalTab = tabs[0].id;
      tabs.forEach((tb) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = `modal-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        b.textContent = tb.label; b.addEventListener("click", () => { modalTab = tb.id; renderModal(); });
        modalTabs.appendChild(b);
      });
    };

    if (modalMode === "exp") {
      const item = DATA.experiences[modalIndex]; len = DATA.experiences.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role); modalMeta.textContent = `${item.organization} · ${t(item.period)}`;
      buildTabs([{ id: "summary", label: A.tabResp }, { id: "doc", label: A.tabDoc }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "summary") modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;
      else if (modalTab === "doc") modalBody.appendChild(makeMediaBox({ fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo, isPdf: false, missingText: t(item.documentation.caption), accept: ".png,.jpg,.jpeg,.webp", onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderExperiences(); renderModal(); } }));
      else {
        const p = localCertPreviews[item.certificate.id]; certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "org") {
      const item = DATA.organisations[modalIndex]; len = DATA.organisations.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role); modalMeta.textContent = `${item.organization} · ${t(item.period)} · ${item.location}`;
      buildTabs([{ id: "resp", label: A.tabResp }, { id: "prog", label: A.tabProg }, { id: "doc", label: A.tabDoc }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "resp") modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`;
      else if (modalTab === "prog") modalBody.innerHTML = `<div class="archive-programs">${item.programs.map((p) => `<div class="program-item${p.partial ? " is-partial" : ""}"><strong>${esc(p.name)}</strong><p>${esc(t(p.detail))}</p></div>`).join("")}</div>`;
      else if (modalTab === "doc") modalBody.appendChild(makeMediaBox({ fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo, isPdf: false, missingText: t(item.documentation.caption), accept: ".png,.jpg,.jpeg,.webp", onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderOrganisations(); renderModal(); } }));
      else {
        const p = localCertPreviews[item.certificate.id]; certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "proj") {
      const item = DATA.projects[modalIndex]; len = DATA.projects.length;
      modalCode.textContent = `${item.code} · ${item.year}`;
      modalTitle.textContent = item.title; modalMeta.textContent = `${item.venue} · ${t(item.metric)}`;
      buildTabs([{ id: "fields", label: A.tabSummary }, { id: "cert", label: A.tabCert }]);
      if (modalTab === "fields") {
        const keys = ["background", "data", "method", "results", "software", "role", "publication"];
        modalBody.innerHTML = `<dl class="archive-fields">${keys.map((k) => `<div class="archive-field-row"><dt>${esc(A.projLabels[k])}</dt><dd class="${item.archive[k].missing ? "is-missing" : ""}">${esc(t(item.archive[k]))}</dd></div>`).join("")}</dl>`;
      } else {
        const p = localCertPreviews[item.certificate.id]; certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
      }
    } else if (modalMode === "vault") {
      const vault = getVault(); len = vault.length; const item = vault[modalIndex];
      modalCode.textContent = `${A.vaultTitle} · ${String(modalIndex + 1).padStart(2, "0")} / ${len}`;
      modalTitle.textContent = item.title; modalMeta.textContent = `${item.org} · ${item.period}`;
      const p = localCertPreviews[item.certId]; certUrl = p?.url || item.file;
      modalBody.appendChild(makeMediaBox({ fileUrl: certUrl, isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"), missingText: A.certMissing, accept: ".pdf,.png,.jpg,.jpeg,.webp", onSelect: (f) => { localCertPreviews[item.certId] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); } }));
    }

    modalPrev.hidden = len <= 1; modalNext.hidden = len <= 1;
    if (certUrl) {
      const a = document.createElement("a"); a.href = certUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; a.download = ""; a.className = "open-file-link"; a.textContent = A.openFile; modalActions.appendChild(a);
    }
  };

  const openModal = (mode, idx = 0) => {
    modalMode = mode; modalIndex = idx; modalTab = mode === "org" ? "resp" : mode === "proj" ? "fields" : "summary";
    renderModal(); modal.hidden = false; document.body.classList.add("modal-open"); modalClose.focus();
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

  // Interactive X-bar Control Chart (Black / Orange / White)
  const xbarSvg = document.getElementById("xbar-svg");
  const sigmaSlider = document.getElementById("sigma-slider");
  const sigmaReadout = document.getElementById("sigma-readout");
  const simOocBadge = document.getElementById("sim-ooc-badge");
  const simInspector = document.getElementById("sim-inspector");
  const SVG_NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs = {}, txt = "") => {
    const n = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (txt) n.textContent = txt;
    return n;
  };

  const renderInspector = (pt) => {
    const R = DATA.ui[lang].research;
    if (!pt) { simInspector.textContent = R.inspectHint; return; }
    const ooc = Math.abs(pt.z) > sigmaLimit;
    simInspector.innerHTML = `<strong>${esc(pt.period)}</strong> &middot; Z = <strong>${pt.z >= 0 ? "+" : ""}${pt.z.toFixed(2)}</strong> &middot; ${esc(R.limits)}: <strong>&plusmn;${sigmaLimit.toFixed(1)}&sigma;</strong> &middot; <span class="${ooc ? "txt-ooc" : "txt-ok"}">${ooc ? R.outOfControl : R.inControl}</span>`;
  };

  const renderXbar = () => {
    const pts = DATA.xbarSimulation[activeScenario];
    const W = 520, H = 205, pL = 48, pR = 22, pT = 18, pB = 30;
    const plotW = W - pL - pR, plotH = H - pT - pB, zMax = 3.2;
    const mapX = (i) => pL + (i / (pts.length - 1)) * plotW;
    const mapY = (z) => pT + ((zMax - z) / (zMax * 2)) * plotH;

    xbarSvg.innerHTML = "";
    const yUcl = mapY(sigmaLimit), yLcl = mapY(-sigmaLimit), yCl = mapY(0);

    xbarSvg.appendChild(svgEl("rect", { x: pL, y: yUcl, width: plotW, height: yLcl - yUcl, fill: "rgba(250,250,250,0.05)" }));
    xbarSvg.appendChild(svgEl("rect", { x: pL, y: pT, width: plotW, height: plotH, fill: "none", stroke: "rgba(250,250,250,0.16)", "stroke-width": 1 }));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yUcl, x2: pL + plotW, y2: yUcl, stroke: "#FF5100", "stroke-width": 1.3, "stroke-dasharray": "5 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yUcl + 4, fill: "#FF5100", "font-family": "Inter, sans-serif", "font-size": 10, "font-weight": 700 }, "UCL"));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yCl, x2: pL + plotW, y2: yCl, stroke: "#888892", "stroke-width": 1, "stroke-dasharray": "3 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 14, y: yCl + 4, fill: "#888892", "font-family": "Inter, sans-serif", "font-size": 10 }, "CL"));
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yLcl, x2: pL + plotW, y2: yLcl, stroke: "#FF5100", "stroke-width": 1.3, "stroke-dasharray": "5 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yLcl + 4, fill: "#FF5100", "font-family": "Inter, sans-serif", "font-size": 10, "font-weight": 700 }, "LCL"));
    xbarSvg.appendChild(svgEl("polyline", { fill: "none", stroke: "#FAFAFA", "stroke-width": 2, "stroke-linejoin": "round", points: pts.map((pt, i) => `${mapX(i).toFixed(1)},${mapY(pt.z).toFixed(1)}`).join(" ") }));

    let ooc = 0;
    pts.forEach((pt, i) => {
      const isOoc = Math.abs(pt.z) > sigmaLimit; if (isOoc) ooc++;
      const cx = mapX(i), cy = mapY(pt.z);
      if (isOoc) xbarSvg.appendChild(svgEl("circle", { cx, cy, r: 9, fill: "rgba(255,81,0,0.2)", stroke: "#FF5100", "stroke-width": 1.1 }));
      const c = svgEl("circle", { cx, cy, r: selectedPointIdx === i ? 6 : 4.2, fill: isOoc ? "#FF5100" : "#060607", stroke: isOoc ? "#FF5100" : "#FAFAFA", "stroke-width": selectedPointIdx === i ? 2.6 : 1.8, class: "xbar-pt", tabindex: 0, role: "button", "aria-label": `${pt.period}: Z = ${pt.z.toFixed(2)}` });
      const pick = () => { selectedPointIdx = i; renderXbar(); };
      c.addEventListener("click", pick); c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      xbarSvg.appendChild(c);
      if (i === 0 || i === 3 || i === 6 || i === 9 || i === pts.length - 1) {
        xbarSvg.appendChild(svgEl("text", { x: cx, y: H - 9, "text-anchor": i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle", fill: "#B8B8C0", "font-family": "Inter, sans-serif", "font-size": 9 }, pt.period));
      }
    });

    sigmaReadout.textContent = `±${sigmaLimit.toFixed(1)}σ`;
    simOocBadge.textContent = `${ooc} / ${pts.length} ${DATA.ui[lang].research.oocLabel}`;
    renderInspector(selectedPointIdx !== null ? pts[selectedPointIdx] : null);
  };

  document.querySelectorAll(".sim-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      activeScenario = tab.getAttribute("data-scenario"); selectedPointIdx = null;
      document.querySelectorAll(".sim-tab").forEach((tb) => { const a = tb === tab; tb.classList.toggle("is-active", a); tb.setAttribute("aria-selected", String(a)); });
      renderXbar();
    })
  );
  sigmaSlider.addEventListener("input", () => { sigmaLimit = parseFloat(sigmaSlider.value); renderXbar(); });

  const renderAll = () => {
    document.documentElement.lang = lang;
    renderUiText(); renderMetrics(); renderProfile(); renderToc();
    renderEducation(); renderExperiences(); renderOrganisations(); renderProjects();
    renderSkills(); renderContact(); renderXbar();
    if (!modal.hidden) renderModal();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (next === lang) return;
      lang = next;
      document.querySelectorAll(".lang-btn").forEach((b) => { const a = b.getAttribute("data-lang") === lang; b.classList.toggle("is-active", a); b.setAttribute("aria-pressed", String(a)); });
      renderAll();
      showToast(lang === "id" ? "Bahasa diubah ke Bahasa Indonesia" : "Language switched to English");
    })
  );

  // Mobile nav
  const menuBtn = document.getElementById("menu-btn");
  const navStrip = document.getElementById("nav-strip");
  menuBtn.addEventListener("click", () => {
    const open = navStrip.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navStrip.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    navStrip.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false");
  }));

  // Scroll progress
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
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  const navLinks = document.querySelectorAll("#nav-strip a");
  const sections = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute("id");
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
        }
      });
    }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });
    sections.forEach((s) => spy.observe(s));
  }

  applyPhotos();
  renderAll();
  onScroll();
});

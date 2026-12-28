/* ==========================================================================
   Naura Jasmine Doelah — Dark Editorial Portfolio Controller
   Powered by window.PORTFOLIO_DATA (data.js).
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

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const getVaultItems = () => {
    const items = [];
    DATA.experiences.forEach((e) =>
      items.push({
        certId: e.certificate.id,
        code: e.code,
        title: t(e.role),
        org: e.organization,
        period: t(e.period),
        file: e.certificate.file
      })
    );
    DATA.projects.forEach((p) =>
      items.push({
        certId: p.certificate.id,
        code: p.code,
        title: p.title,
        org: p.venue,
        period: p.year,
        file: p.certificate.file
      })
    );
    DATA.organisations.forEach((o) =>
      items.push({
        certId: o.certificate.id,
        code: o.code,
        title: t(o.role),
        org: o.organization,
        period: t(o.period),
        file: o.certificate.file
      })
    );
    return items;
  };

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2300);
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

  const renderUiLabels = () => {
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const val = ui(el.getAttribute("data-ui"));
      if (val) el.textContent = val;
    });
  };

  const renderHero = () => {
    document.getElementById("hero-metrics").innerHTML = DATA.profile.highlights
      .map(
        (m) => `
      <div class="hero-stat-item">
        <dt>${escapeHtml(t(m.label))}</dt>
        <dd>${escapeHtml(m.value)}${m.suffix ? `<span>${escapeHtml(m.suffix)}</span>` : ""}</dd>
      </div>`
      )
      .join("");
  };

  const renderProfile = () => {
    document.getElementById("profile-summary").textContent = t(DATA.profile.summary);
    const L = DATA.ui[lang].profileLabels;
    const rows = [
      [L.campus, `${DATA.education.institution} · ${t(DATA.education.period)}`],
      [L.program, t(DATA.education.degree)],
      [L.languages, DATA.skills.languages.map((l) => l.name).join(" · ")],
      ["PUBLICATION", "Seminar Nasional Statistika Aktuaria V (2026)"]
    ];
    document.getElementById("id-meta-table").innerHTML = rows
      .map(([k, v]) => `<div class="id-meta-row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`)
      .join("");

    document.getElementById("about-links").innerHTML = `
      <a href="mailto:${escapeHtml(DATA.profile.email)}" class="about-link-pill">${escapeHtml(DATA.profile.email)}</a>
      <a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="about-link-pill">LinkedIn &nearr;</a>
      <a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="about-link-pill">GitHub &nearr;</a>
      <a href="${escapeHtml(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer" class="about-link-pill">${escapeHtml(DATA.profile.phoneDisplay)}</a>`;
  };

  const renderEducation = () => {
    document.getElementById("edu-period").textContent = `${t(DATA.education.period)} · ${DATA.education.location}`;
    document.getElementById("edu-degree").textContent = t(DATA.education.degree);
    document.getElementById("edu-gpa").innerHTML = `${escapeHtml(DATA.education.gpa)}<small>/${escapeHtml(DATA.education.gpaScale)}</small>`;
    document.getElementById("edu-description").textContent = t(DATA.education.description);
    document.getElementById("edu-coursework").innerHTML = DATA.education.coursework
      .map((c) => `<li>${escapeHtml(t(c))}</li>`)
      .join("");
  };

  const previewHtml = (photo, period, summary) => `
    <div class="card-preview" aria-hidden="true">
      <div class="preview-media">${photo ? `<img src="${escapeHtml(photo)}" alt="" />` : `<span>${escapeHtml(ui("cardActions.photoSlot"))}</span>`}</div>
      <div>
        <div class="preview-period">${escapeHtml(period)}</div>
        <p class="preview-summary">${escapeHtml(summary)}</p>
      </div>
      <div class="preview-cta">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</div>
    </div>`;

  const renderExperiences = () => {
    const el = document.getElementById("experience-list");
    el.innerHTML = DATA.experiences
      .map(
        (exp, idx) => `
      <button type="button" class="work-spread-card" data-open-type="exp" data-open-idx="${idx}">
        <div class="work-big-num" aria-hidden="true">0${idx + 1}</div>
        <div>
          <div class="work-meta-line">
            <span class="mono-muted work-period${exp.periodMissing ? " is-missing" : ""}">${escapeHtml(t(exp.period))}</span>
            <span class="work-badge">${escapeHtml(t(exp.category))}</span>
          </div>
          <h3 class="work-role">${escapeHtml(t(exp.role))}</h3>
          <p class="work-org">${escapeHtml(exp.organization)}</p>
          <p class="work-summary">${escapeHtml(t(exp.summary))}</p>
          <div class="work-foot">
            <span>${escapeHtml(t(exp.metric))}</span>
            <span class="open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
          </div>
        </div>
        ${previewHtml(localDocPreviews[exp.id]?.url || exp.previewPhoto, t(exp.period), t(exp.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(el);
  };

  const renderOrganisations = () => {
    const el = document.getElementById("organisation-grid");
    el.innerHTML = DATA.organisations
      .map(
        (org, idx) => `
      <button type="button" class="org-card" data-open-type="org" data-open-idx="${idx}" data-year="${org.year}" data-tier="${org.tier}">
        <div class="card-top-meta">
          <span class="card-code">${escapeHtml(org.code)}</span>
          <span class="card-year-pill">${escapeHtml(org.year)}</span>
        </div>
        <h3 class="card-role">${escapeHtml(t(org.role))}</h3>
        <p class="card-org">${escapeHtml(org.organization)}</p>
        <p class="card-period">${escapeHtml(t(org.period))}</p>
        <div class="card-foot">
          <span>${escapeHtml(t(org.metric))}</span>
          <span class="open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(localDocPreviews[org.id]?.url || org.previewPhoto, t(org.period), t(org.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(el);
    applyOrgFilter(currentOrgFilter);
  };

  const renderProjects = () => {
    const el = document.getElementById("project-grid");
    el.innerHTML = DATA.projects
      .map(
        (proj, idx) => `
      <button type="button" class="proj-card" data-open-type="proj" data-open-idx="${idx}">
        ${proj.previewPhoto ? `<img src="${escapeHtml(proj.previewPhoto)}" alt="" class="proj-cover" />` : ""}
        <div class="card-top-meta">
          <span class="card-code">${escapeHtml(proj.code)}</span>
          <span class="card-year-pill">${escapeHtml(proj.year)}</span>
        </div>
        <h3 class="card-role">${escapeHtml(proj.title)}</h3>
        <p class="card-org">${escapeHtml(proj.venue)}</p>
        <p class="card-period">${escapeHtml(t(proj.category))}</p>
        <div class="card-foot">
          <span>${escapeHtml(t(proj.metric))}</span>
          <span class="open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${previewHtml(proj.previewPhoto, `${proj.year} · ${proj.venue}`, t(proj.summary))}
      </button>`
      )
      .join("");
    bindModalTriggers(el);
  };

  const renderSkills = () => {
    const build = (list) =>
      list
        .map(
          (s) =>
            `<button type="button" class="skill-btn${activeSkillKey === s.key ? " is-active" : ""}" data-skill-key="${escapeHtml(s.key)}">${escapeHtml(s.label)}</button>`
        )
        .join("");
    document.getElementById("skills-hard").innerHTML = build(DATA.skills.hard);
    document.getElementById("skills-soft").innerHTML = build(DATA.skills.soft);
    document.getElementById("skills-languages").innerHTML = DATA.skills.languages
      .map((l) => `<li><span>${escapeHtml(l.name)}</span><span class="lang-code">${escapeHtml(l.code)}</span></li>`)
      .join("");

    document.querySelectorAll(".skill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillKey = btn.getAttribute("data-skill-key");
        document.querySelectorAll(".skill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSkillEvidence(activeSkillKey);
      });
    });

    if (activeSkillKey) {
      renderSkillEvidence(activeSkillKey);
    } else {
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
          document.querySelector(lnk.href)?.scrollIntoView({ behavior: "smooth" });
        }
      });
      wrap.appendChild(btn);
    });
  };

  const renderContact = () => {
    const L = DATA.ui[lang].contact;
    document.getElementById("contact-list").innerHTML = `
      <div class="contact-row">
        <dt>${escapeHtml(L.email)}</dt>
        <dd>
          <a href="mailto:${escapeHtml(DATA.profile.email)}">${escapeHtml(DATA.profile.email)}</a>
          <button type="button" class="copy-email-btn" id="copy-email-btn">${escapeHtml(L.copy)}</button>
        </dd>
      </div>
      <div class="contact-row">
        <dt>${escapeHtml(L.linkedin)}</dt>
        <dd><a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.linkedinLabel)} &nearr;</a></dd>
      </div>
      <div class="contact-row">
        <dt>${escapeHtml(L.github)}</dt>
        <dd><a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.githubLabel)} &nearr;</a></dd>
      </div>
      <div class="contact-row">
        <dt>${escapeHtml(L.phone)}</dt>
        <dd><a href="${escapeHtml(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.phoneDisplay)} &nearr;</a></dd>
      </div>
      <div>
        <a href="${escapeHtml(DATA.meta.cvPdf)}" target="_blank" rel="noopener noreferrer" download class="contact-cta-btn">${escapeHtml(L.cv)}</a>
      </div>`;

    document.getElementById("copy-email-btn").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = DATA.profile.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      e.target.textContent = L.copied;
      showToast(`${L.copied} ${DATA.profile.email}`);
      setTimeout(() => {
        e.target.textContent = L.copy;
      }, 1800);
    });
  };

  // Org Filter + Distribution Sync
  const applyOrgFilter = (filter) => {
    currentOrgFilter = filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const active = b.getAttribute("data-filter") === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".dist-bar-btn").forEach((bar) => {
      bar.classList.toggle("is-active", bar.getAttribute("data-filter-sync") === filter);
    });
    const cards = document.querySelectorAll("#organisation-grid .org-card");
    let count = 0;
    cards.forEach((card) => {
      const y = card.getAttribute("data-year");
      const tier = card.getAttribute("data-tier");
      const ok =
        filter === "all" ||
        (filter === "2026" && y === "2026") ||
        (filter === "2025" && y === "2025") ||
        (filter === "head" && tier === "head");
      card.classList.toggle("is-hidden", !ok);
      if (ok) count++;
    });
    document.getElementById("dist-count-label").textContent = `${ui("filters.distShowing")} ${count} / ${cards.length}`;
  };

  document.querySelectorAll(".filter-btn").forEach((btn) =>
    btn.addEventListener("click", () => applyOrgFilter(btn.getAttribute("data-filter")))
  );
  document.querySelectorAll(".dist-bar-btn").forEach((bar) =>
    bar.addEventListener("click", () => {
      const target = bar.getAttribute("data-filter-sync");
      applyOrgFilter(currentOrgFilter === target ? "all" : target);
    })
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

  const bindModalTriggers = (root) => {
    root.querySelectorAll("[data-open-type]").forEach((btn) =>
      btn.addEventListener("click", () =>
        openModal(btn.getAttribute("data-open-type"), Number(btn.getAttribute("data-open-idx")))
      )
    );
  };

  const makeMediaBox = ({ fileUrl, isPdf, missingText, accept, onSelect }) => {
    const box = document.createElement("div");
    box.className = "archive-media-box";
    if (fileUrl) {
      if (isPdf) {
        const iframe = document.createElement("iframe");
        iframe.src = fileUrl;
        iframe.title = "Document preview";
        box.appendChild(iframe);
      } else {
        const img = document.createElement("img");
        img.src = fileUrl;
        img.alt = "Preview";
        box.appendChild(img);
      }
    } else {
      const p = document.createElement("p");
      p.className = "media-box-note";
      p.textContent = missingText;
      box.appendChild(p);
    }
    const input = document.createElement("input");
    input.type = "file";
    input.id = "modal-local-upload";
    input.accept = accept;
    input.hidden = true;
    input.addEventListener("change", () => {
      const f = input.files?.[0];
      if (!f) return;
      onSelect(f);
      input.value = "";
    });
    const lbl = document.createElement("label");
    lbl.className = "local-upload-label";
    lbl.setAttribute("for", "modal-local-upload");
    lbl.textContent = ui("archive.previewLocal");
    lbl.appendChild(input);
    box.appendChild(lbl);
    return box;
  };

  const renderModal = () => {
    const A = DATA.ui[lang].archive;
    modalPrev.textContent = A.prev;
    modalNext.textContent = A.next;
    modalTabs.innerHTML = "";
    modalBody.innerHTML = "";
    modalActions.innerHTML = "";

    let len = 1;
    let certUrl = "";

    if (modalMode === "exp") {
      const item = DATA.experiences[modalIndex];
      len = DATA.experiences.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role);
      modalMeta.textContent = `${item.organization} · ${t(item.period)}`;
      const tabs = [
        { id: "summary", label: A.tabResp },
        { id: "doc", label: A.tabDoc },
        { id: "cert", label: A.tabCert }
      ];
      if (!tabs.some((x) => x.id === modalTab)) modalTab = "summary";
      tabs.forEach((tb) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        b.textContent = tb.label;
        b.addEventListener("click", () => { modalTab = tb.id; renderModal(); });
        modalTabs.appendChild(b);
      });
      if (modalTab === "summary") {
        modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`;
      } else if (modalTab === "doc") {
        modalBody.appendChild(makeMediaBox({
          fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo,
          isPdf: false,
          missingText: t(item.documentation.caption),
          accept: ".png,.jpg,.jpeg,.webp",
          onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderExperiences(); renderModal(); }
        }));
      } else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({
          fileUrl: certUrl,
          isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"),
          missingText: A.certMissing,
          accept: ".pdf,.png,.jpg,.jpeg,.webp",
          onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); }
        }));
      }
    } else if (modalMode === "org") {
      const item = DATA.organisations[modalIndex];
      len = DATA.organisations.length;
      modalCode.textContent = `${item.code} · 0${modalIndex + 1} / 0${len}`;
      modalTitle.textContent = t(item.role);
      modalMeta.textContent = `${item.organization} · ${t(item.period)} · ${item.location}`;
      const tabs = [
        { id: "resp", label: A.tabResp },
        { id: "prog", label: A.tabProg },
        { id: "doc", label: A.tabDoc },
        { id: "cert", label: A.tabCert }
      ];
      if (!tabs.some((x) => x.id === modalTab)) modalTab = "resp";
      tabs.forEach((tb) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        b.textContent = tb.label;
        b.addEventListener("click", () => { modalTab = tb.id; renderModal(); });
        modalTabs.appendChild(b);
      });
      if (modalTab === "resp") {
        modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`;
      } else if (modalTab === "prog") {
        modalBody.innerHTML = `<div class="archive-programs">${item.programs.map((p) => `<div class="program-item${p.partial ? " is-partial" : ""}"><strong>${escapeHtml(p.name)}</strong><p>${escapeHtml(t(p.detail))}</p></div>`).join("")}</div>`;
      } else if (modalTab === "doc") {
        modalBody.appendChild(makeMediaBox({
          fileUrl: localDocPreviews[item.id]?.url || item.documentation.photo,
          isPdf: false,
          missingText: t(item.documentation.caption),
          accept: ".png,.jpg,.jpeg,.webp",
          onSelect: (f) => { localDocPreviews[item.id] = { url: URL.createObjectURL(f) }; renderOrganisations(); renderModal(); }
        }));
      } else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({
          fileUrl: certUrl,
          isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"),
          missingText: A.certMissing,
          accept: ".pdf,.png,.jpg,.jpeg,.webp",
          onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); }
        }));
      }
    } else if (modalMode === "proj") {
      const item = DATA.projects[modalIndex];
      len = DATA.projects.length;
      modalCode.textContent = `${item.code} · ${item.year}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.venue} · ${t(item.metric)}`;
      const tabs = [
        { id: "fields", label: A.tabSummary },
        { id: "cert", label: A.tabCert }
      ];
      if (!tabs.some((x) => x.id === modalTab)) modalTab = "fields";
      tabs.forEach((tb) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        b.textContent = tb.label;
        b.addEventListener("click", () => { modalTab = tb.id; renderModal(); });
        modalTabs.appendChild(b);
      });
      if (modalTab === "fields") {
        const keys = ["background", "data", "method", "results", "software", "role", "publication"];
        modalBody.innerHTML = `<dl class="archive-fields">${keys.map((k) => `<div class="archive-field-row"><dt>${escapeHtml(A.projLabels[k])}</dt><dd class="${item.archive[k].missing ? "is-missing" : ""}">${escapeHtml(t(item.archive[k]))}</dd></div>`).join("")}</dl>`;
      } else {
        const p = localCertPreviews[item.certificate.id];
        certUrl = p?.url || item.certificate.file;
        modalBody.appendChild(makeMediaBox({
          fileUrl: certUrl,
          isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"),
          missingText: A.certMissing,
          accept: ".pdf,.png,.jpg,.jpeg,.webp",
          onSelect: (f) => { localCertPreviews[item.certificate.id] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); }
        }));
      }
    } else if (modalMode === "vault") {
      const vault = getVaultItems();
      len = vault.length;
      const item = vault[modalIndex];
      modalCode.textContent = `${A.vaultTitle} · ${String(modalIndex + 1).padStart(2, "0")} / ${len}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.org} · ${item.period}`;
      const p = localCertPreviews[item.certId];
      certUrl = p?.url || item.file;
      modalBody.appendChild(makeMediaBox({
        fileUrl: certUrl,
        isPdf: p ? p.isPdf : certUrl.toLowerCase().endsWith(".pdf"),
        missingText: A.certMissing,
        accept: ".pdf,.png,.jpg,.jpeg,.webp",
        onSelect: (f) => { localCertPreviews[item.certId] = { url: URL.createObjectURL(f), isPdf: f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf") }; renderModal(); }
      }));
    }

    modalPrev.hidden = len <= 1;
    modalNext.hidden = len <= 1;
    if (certUrl) {
      const a = document.createElement("a");
      a.href = certUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.download = "";
      a.className = "open-file-link";
      a.textContent = A.openFile;
      modalActions.appendChild(a);
    }
  };

  const openModal = (mode, index = 0) => {
    modalMode = mode;
    modalIndex = index;
    modalTab = mode === "org" ? "resp" : mode === "proj" ? "fields" : "summary";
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
    const len = modalMode === "exp" ? DATA.experiences.length : modalMode === "org" ? DATA.organisations.length : modalMode === "proj" ? DATA.projects.length : getVaultItems().length;
    if (len <= 1) return;
    modalIndex = (modalIndex + dir + len) % len;
    renderModal();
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

  // X-bar Control Chart Simulator (Space Cadet + Alice Blue + Gargoyle Gas Yellow!)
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
    if (!pt) {
      simInspector.textContent = R.inspectHint;
      return;
    }
    const isOoc = Math.abs(pt.z) > sigmaLimit;
    const sign = pt.z >= 0 ? "+" : "";
    simInspector.innerHTML = `<strong>${escapeHtml(pt.period)}</strong> &middot; Z = <strong>${sign}${pt.z.toFixed(2)}</strong> &middot; ${escapeHtml(R.limits)}: <strong>&plusmn;${sigmaLimit.toFixed(1)}&sigma;</strong> &middot; <span class="${isOoc ? "txt-ooc" : "txt-ok"}">${isOoc ? R.outOfControl : R.inControl}</span>`;
  };

  const renderXbar = () => {
    const pts = DATA.xbarSimulation[activeScenario];
    const W = 520, H = 205, pL = 48, pR = 22, pT = 18, pB = 30;
    const plotW = W - pL - pR;
    const plotH = H - pT - pB;
    const zMax = 3.2;
    const mapX = (i) => pL + (i / (pts.length - 1)) * plotW;
    const mapY = (z) => pT + ((zMax - z) / (zMax * 2)) * plotH;

    xbarSvg.innerHTML = "";
    const yUcl = mapY(sigmaLimit), yLcl = mapY(-sigmaLimit), yCl = mapY(0);

    xbarSvg.appendChild(svgEl("rect", { x: pL, y: yUcl, width: plotW, height: yLcl - yUcl, fill: "rgba(239,248,255,0.06)" }));
    xbarSvg.appendChild(svgEl("rect", { x: pL, y: pT, width: plotW, height: plotH, fill: "none", stroke: "rgba(239,248,255,0.16)", "stroke-width": 1 }));

    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yUcl, x2: pL + plotW, y2: yUcl, stroke: "#FFE14E", "stroke-width": 1.3, "stroke-dasharray": "5 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yUcl + 4, fill: "#FFE14E", "font-family": "JetBrains Mono, monospace", "font-size": 10, "font-weight": 600 }, "UCL"));

    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yCl, x2: pL + plotW, y2: yCl, stroke: "#8AA3C7", "stroke-width": 1, "stroke-dasharray": "3 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 14, y: yCl + 4, fill: "#8AA3C7", "font-family": "JetBrains Mono, monospace", "font-size": 10 }, "CL"));

    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yLcl, x2: pL + plotW, y2: yLcl, stroke: "#FFE14E", "stroke-width": 1.3, "stroke-dasharray": "5 4" }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yLcl + 4, fill: "#FFE14E", "font-family": "JetBrains Mono, monospace", "font-size": 10, "font-weight": 600 }, "LCL"));

    xbarSvg.appendChild(svgEl("polyline", { fill: "none", stroke: "#EFF8FF", "stroke-width": 2, "stroke-linejoin": "round", points: pts.map((pt, i) => `${mapX(i).toFixed(1)},${mapY(pt.z).toFixed(1)}`).join(" ") }));

    let ooc = 0;
    pts.forEach((pt, i) => {
      const isOoc = Math.abs(pt.z) > sigmaLimit;
      if (isOoc) ooc++;
      const cx = mapX(i), cy = mapY(pt.z);
      if (isOoc) {
        xbarSvg.appendChild(svgEl("circle", { cx, cy, r: 9, fill: "rgba(255,225,78,0.18)", stroke: "#FFE14E", "stroke-width": 1.1 }));
      }
      const c = svgEl("circle", {
        cx, cy, r: selectedPointIdx === i ? 6 : 4.2,
        fill: isOoc ? "#FFE14E" : "#192853",
        stroke: isOoc ? "#FFE14E" : "#EFF8FF",
        "stroke-width": selectedPointIdx === i ? 2.6 : 1.8,
        class: "xbar-pt", tabindex: 0, role: "button",
        "aria-label": `${pt.period}: Z = ${pt.z.toFixed(2)}`
      });
      const pick = () => { selectedPointIdx = i; renderXbar(); };
      c.addEventListener("click", pick);
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      xbarSvg.appendChild(c);
      if (i === 0 || i === 3 || i === 6 || i === 9 || i === pts.length - 1) {
        xbarSvg.appendChild(svgEl("text", { x: cx, y: H - 9, "text-anchor": i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle", fill: "#B8C9E0", "font-family": "JetBrains Mono, monospace", "font-size": 9 }, pt.period));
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
  sigmaSlider.addEventListener("input", () => {
    sigmaLimit = parseFloat(sigmaSlider.value);
    renderXbar();
  });

  // Language switch
  const renderAll = () => {
    document.documentElement.lang = lang;
    renderUiLabels();
    renderHero();
    renderProfile();
    renderEducation();
    renderExperiences();
    renderOrganisations();
    renderProjects();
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
        const active = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderAll();
      showToast(lang === "id" ? "Bahasa diubah ke Bahasa Indonesia" : "Language switched to English");
    })
  );

  // Mobile menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const closeDrawer = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  };
  menuToggle.addEventListener("click", () => {
    const exp = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!exp));
    mobileDrawer.hidden = exp;
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
  window.addEventListener("resize", () => { if (window.innerWidth > 1000) closeDrawer(); });

  // Nav elevation + scroll progress F(x)
  const siteNav = document.getElementById("site-nav");
  const progressBar = document.getElementById("scroll-progress-bar");
  const heroScrollStat = document.getElementById("hero-scroll-stat");
  const onScroll = () => {
    const y = window.scrollY;
    siteNav.classList.toggle("is-scrolled", y > 12);
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const r = Math.min(1, Math.max(0, y / max));
    progressBar.style.width = `${(r * 100).toFixed(1)}%`;
    if (heroScrollStat) heroScrollStat.textContent = `F(x) = ${r.toFixed(2)} · BOGOR & SUMEDANG`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Reveal + Scrollspy
  const revealEls = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }

  const navLinks = document.querySelectorAll("#nav-links a");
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

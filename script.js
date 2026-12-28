/* ==========================================================================
   Naura Jasmine Doelah — Portfolio Controller
   Reads all content from window.PORTFOLIO_DATA (data.js).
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

  // Modal state
  let modalMode = null; // "exp" | "org" | "proj" | "vault"
  let modalIndex = 0;
  let modalTab = "resp";
  const localCertPreviews = {}; // { certId: { url, isPdf, name } }
  const localDocPreviews = {};  // { itemId: { url, name } }

  const t = (val) => {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[lang] ?? val.en ?? "";
  };

  const ui = (path) => {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), DATA.ui[lang]) || "";
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Build ordered Certificate Vault index across all sections
  const getVaultItems = () => {
    const items = [];
    DATA.experiences.forEach((e) => {
      items.push({
        certId: e.certificate.id,
        code: e.code,
        title: t(e.role),
        org: e.organization,
        period: t(e.period),
        file: e.certificate.file,
        note: t(e.certificate.note)
      });
    });
    DATA.projects.forEach((p) => {
      items.push({
        certId: p.certificate.id,
        code: p.code,
        title: p.title,
        org: p.venue,
        period: p.year,
        file: p.certificate.file,
        note: t(p.certificate.note)
      });
    });
    DATA.organisations.forEach((o) => {
      items.push({
        certId: o.certificate.id,
        code: o.code,
        title: t(o.role),
        org: o.organization,
        period: t(o.period),
        file: o.certificate.file,
        note: t(o.certificate.note)
      });
    });
    return items;
  };

  // Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  // ----------------------------------------
  // 1. Photos (drop-in placeholders)
  // ----------------------------------------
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

  // ----------------------------------------
  // 2. Render Static Sections from data.js
  // ----------------------------------------
  const renderUiLabels = () => {
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const text = ui(el.getAttribute("data-ui"));
      if (text) el.textContent = text;
    });
    const expHint = document.getElementById("exp-interaction-hint");
    if (expHint) {
      expHint.textContent =
        lang === "id"
          ? "Arahkan kursor untuk pratinjau; klik atau ketuk kartu untuk membuka lembar arsip."
          : "Hover to preview; click or tap a card to open its archive sheet.";
    }
  };

  const renderHero = () => {
    const metricsEl = document.getElementById("hero-metrics");
    if (!metricsEl) return;
    metricsEl.innerHTML = DATA.profile.highlights
      .map(
        (m) => `
      <div class="hero-metric">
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
      [L.name, DATA.profile.name],
      [L.campus, `${DATA.education.institution} (${t(DATA.education.period)})`],
      [L.program, t(DATA.education.degree)],
      [L.location, DATA.profile.location],
      [L.languages, DATA.skills.languages.map((l) => l.name).join(" · ")],
      [L.email, `<a href="mailto:${escapeHtml(DATA.profile.email)}">${escapeHtml(DATA.profile.email)}</a>`, true],
      [L.phone, `<a href="${escapeHtml(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.phoneDisplay)}</a>`, true]
    ];
    document.getElementById("dossier-table").innerHTML = rows
      .map(
        ([label, val, raw]) => `
      <div class="dossier-row">
        <dt>${escapeHtml(label)}</dt>
        <dd>${raw ? val : escapeHtml(val)}</dd>
      </div>`
      )
      .join("");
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

  const buildPreviewHtml = (photo, period, summary) => {
    const mediaHtml = photo
      ? `<img src="${escapeHtml(photo)}" alt="" />`
      : `<span>${escapeHtml(ui("cardActions.photoSlot"))}</span>`;
    return `
      <div class="card-preview" aria-hidden="true">
        <div class="preview-media">${mediaHtml}</div>
        <div>
          <div class="preview-period">${escapeHtml(period)}</div>
          <p class="preview-summary">${escapeHtml(summary)}</p>
        </div>
        <div class="preview-cta">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</div>
      </div>`;
  };

  const renderExperiences = () => {
    const grid = document.getElementById("experience-grid");
    grid.innerHTML = DATA.experiences
      .map(
        (exp, idx) => `
      <button type="button" class="archive-card" data-open-type="exp" data-open-idx="${idx}">
        <div class="card-top-meta">
          <span class="card-code">${escapeHtml(exp.code)}</span>
          <span class="card-badge">${escapeHtml(t(exp.category))}</span>
        </div>
        <h3 class="card-role">${escapeHtml(t(exp.role))}</h3>
        <p class="card-org">${escapeHtml(exp.organization)}</p>
        <p class="card-period${exp.periodMissing ? " is-missing" : ""}">${escapeHtml(t(exp.period))} · ${escapeHtml(exp.location)}</p>
        <div class="card-metric">
          <span>${escapeHtml(t(exp.metric))}</span>
          <span class="card-open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${buildPreviewHtml(localDocPreviews[exp.id]?.url || exp.previewPhoto, t(exp.period), t(exp.summary))}
      </button>`
      )
      .join("");
    bindArchiveTriggers(grid);
  };

  const renderOrganisations = () => {
    const grid = document.getElementById("organisation-grid");
    grid.innerHTML = DATA.organisations
      .map(
        (org, idx) => `
      <button type="button" class="archive-card" data-open-type="org" data-open-idx="${idx}" data-year="${org.year}" data-tier="${org.tier}">
        <div class="card-top-meta">
          <span class="card-code">${escapeHtml(org.code)}</span>
          <span class="card-badge">${escapeHtml(org.year)}</span>
        </div>
        <h3 class="card-role">${escapeHtml(t(org.role))}</h3>
        <p class="card-org">${escapeHtml(org.organization)}</p>
        <p class="card-period">${escapeHtml(t(org.period))}</p>
        <div class="card-metric">
          <span>${escapeHtml(t(org.metric))}</span>
          <span class="card-open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${buildPreviewHtml(localDocPreviews[org.id]?.url || org.previewPhoto, t(org.period), t(org.summary))}
      </button>`
      )
      .join("");
    bindArchiveTriggers(grid);
    applyOrgFilter(currentOrgFilter);
  };

  const renderProjects = () => {
    const grid = document.getElementById("project-grid");
    grid.innerHTML = DATA.projects
      .map(
        (proj, idx) => `
      <button type="button" class="archive-card archive-card-dark" data-open-type="proj" data-open-idx="${idx}">
        ${proj.previewPhoto ? `<img src="${escapeHtml(proj.previewPhoto)}" alt="" class="project-cover-thumb" />` : ""}
        <div class="card-top-meta">
          <span class="card-code">${escapeHtml(proj.code)}</span>
          <span class="card-badge">${escapeHtml(proj.year)}</span>
        </div>
        <h3 class="card-role">${escapeHtml(proj.title)}</h3>
        <p class="card-org">${escapeHtml(proj.venue)}</p>
        <p class="card-period">${escapeHtml(t(proj.category))}</p>
        <div class="card-metric">
          <span>${escapeHtml(t(proj.metric))}</span>
          <span class="card-open-cue">${escapeHtml(ui("cardActions.openArchive"))} &rarr;</span>
        </div>
        ${buildPreviewHtml(proj.previewPhoto, `${proj.year} · ${proj.venue}`, t(proj.summary))}
      </button>`
      )
      .join("");
    bindArchiveTriggers(grid);
  };

  const renderSkills = () => {
    const hardEl = document.getElementById("skills-hard");
    const softEl = document.getElementById("skills-soft");
    const langEl = document.getElementById("skills-languages");

    const buildButtons = (arr) =>
      arr
        .map(
          (s) =>
            `<button type="button" class="skill-btn${activeSkillKey === s.key ? " is-active" : ""}" data-skill-key="${escapeHtml(s.key)}">${escapeHtml(s.label)}</button>`
        )
        .join("");

    hardEl.innerHTML = buildButtons(DATA.skills.hard);
    softEl.innerHTML = buildButtons(DATA.skills.soft);
    langEl.innerHTML = DATA.skills.languages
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
    const all = [...DATA.skills.hard, ...DATA.skills.soft];
    const skill = all.find((s) => s.key === key);
    if (!skill) return;
    document.getElementById("evidence-kicker").textContent = `${ui("skills.evidenceKicker")} · ${skill.label.toUpperCase()}`;
    document.getElementById("evidence-text").textContent = t(skill.evidence);
    const linksWrap = document.getElementById("evidence-links");
    linksWrap.innerHTML = "";
    skill.links.forEach((lnk) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "evidence-link-btn";
      btn.textContent = lnk.label;
      btn.addEventListener("click", () => {
        if (lnk.openModal) {
          const list = lnk.openModal.type === "exp" ? DATA.experiences : DATA.organisations;
          const idx = list.findIndex((i) => i.id === lnk.openModal.id);
          if (idx >= 0) openArchive(lnk.openModal.type, idx);
        } else if (lnk.href) {
          document.querySelector(lnk.href)?.scrollIntoView({ behavior: "smooth" });
        }
      });
      linksWrap.appendChild(btn);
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
        <dd><a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.linkedinLabel)}</a></dd>
      </div>
      <div class="contact-row">
        <dt>${escapeHtml(L.github)}</dt>
        <dd><a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.githubLabel)}</a></dd>
      </div>
      <div class="contact-row">
        <dt>${escapeHtml(L.phone)}</dt>
        <dd><a href="${escapeHtml(DATA.profile.phoneHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(DATA.profile.phoneDisplay)}</a></dd>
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
      showToast(`${L.copied}: ${DATA.profile.email}`);
      setTimeout(() => {
        e.target.textContent = L.copy;
      }, 1800);
    });
  };

  // ----------------------------------------
  // 3. Organisation Filter + Distribution Bar Sync
  // ----------------------------------------
  const applyOrgFilter = (filter) => {
    currentOrgFilter = filter;
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      const active = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".dist-bar-btn").forEach((bar) => {
      bar.classList.toggle("is-active", bar.getAttribute("data-filter-sync") === filter);
    });
    const cards = document.querySelectorAll("#organisation-grid .archive-card");
    let visible = 0;
    cards.forEach((card) => {
      const year = card.getAttribute("data-year");
      const tier = card.getAttribute("data-tier");
      const match =
        filter === "all" ||
        (filter === "2026" && year === "2026") ||
        (filter === "2025" && year === "2025") ||
        (filter === "head" && tier === "head");
      card.classList.toggle("is-hidden", !match);
      if (match) visible++;
    });
    document.getElementById("dist-count-label").textContent = `${ui("filters.distShowing")} ${visible} / ${cards.length}`;
  };

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyOrgFilter(btn.getAttribute("data-filter")));
  });
  document.querySelectorAll(".dist-bar-btn").forEach((bar) => {
    bar.addEventListener("click", () => {
      const target = bar.getAttribute("data-filter-sync");
      applyOrgFilter(currentOrgFilter === target ? "all" : target);
    });
  });

  // ----------------------------------------
  // 4. Archive Sheet Modal (Exp / Org 4 tabs / Proj 7 fields / Vault)
  // ----------------------------------------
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

  const bindArchiveTriggers = (root) => {
    root.querySelectorAll("[data-open-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openArchive(btn.getAttribute("data-open-type"), Number(btn.getAttribute("data-open-idx")));
      });
    });
  };

  const renderMediaBox = ({ fileUrl, isPdf, missingText, onLocalSelect, accept }) => {
    const box = document.createElement("div");
    box.className = "archive-media-box";
    if (fileUrl) {
      if (isPdf) {
        const frame = document.createElement("iframe");
        frame.src = fileUrl;
        frame.title = "Document preview";
        box.appendChild(frame);
      } else {
        const img = document.createElement("img");
        img.src = fileUrl;
        img.alt = "Documentation preview";
        box.appendChild(img);
      }
    } else {
      const note = document.createElement("p");
      note.className = "media-box-note";
      note.textContent = missingText;
      box.appendChild(note);
    }

    if (onLocalSelect) {
      const inputId = "archive-local-input";
      const label = document.createElement("label");
      label.className = "local-upload-label";
      label.setAttribute("for", inputId);
      label.textContent = ui("archive.previewLocal");
      const input = document.createElement("input");
      input.type = "file";
      input.id = inputId;
      input.accept = accept;
      input.hidden = true;
      input.addEventListener("change", () => {
        const file = input.files?.[0];
        if (!file) return;
        onLocalSelect(file);
        input.value = "";
      });
      label.appendChild(input);
      box.appendChild(label);
    }
    return box;
  };

  const renderArchive = () => {
    const A = DATA.ui[lang].archive;
    modalPrev.textContent = A.prev;
    modalNext.textContent = A.next;
    modalTabs.innerHTML = "";
    modalBody.innerHTML = "";
    modalActions.innerHTML = "";

    let listLen = 1;
    let activeCertUrl = "";

    if (modalMode === "exp") {
      const item = DATA.experiences[modalIndex];
      listLen = DATA.experiences.length;
      modalCode.textContent = `${item.code} · ${String(modalIndex + 1).padStart(2, "0")} / ${String(listLen).padStart(2, "0")}`;
      modalTitle.textContent = t(item.role);
      modalMeta.textContent = `${item.organization} · ${t(item.period)}`;

      const tabs = [
        { id: "summary", label: A.tabResp },
        { id: "doc", label: A.tabDoc },
        { id: "cert", label: A.tabCert }
      ];
      if (!tabs.some((x) => x.id === modalTab)) modalTab = "summary";
      tabs.forEach((tb) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        btn.textContent = tb.label;
        btn.addEventListener("click", () => {
          modalTab = tb.id;
          renderArchive();
        });
        modalTabs.appendChild(btn);
      });

      if (modalTab === "summary") {
        modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`;
      } else if (modalTab === "doc") {
        const docUrl = localDocPreviews[item.id]?.url || item.documentation.photo;
        modalBody.appendChild(
          renderMediaBox({
            fileUrl: docUrl,
            isPdf: false,
            missingText: t(item.documentation.caption),
            accept: ".png,.jpg,.jpeg,.webp",
            onLocalSelect: (file) => {
              localDocPreviews[item.id] = { url: URL.createObjectURL(file), name: file.name };
              renderExperiences();
              renderArchive();
            }
          })
        );
      } else {
        const certPrev = localCertPreviews[item.certificate.id];
        activeCertUrl = certPrev?.url || item.certificate.file;
        const isPdf = certPrev ? certPrev.isPdf : activeCertUrl.toLowerCase().endsWith(".pdf");
        modalBody.appendChild(
          renderMediaBox({
            fileUrl: activeCertUrl,
            isPdf,
            missingText: A.certMissing,
            accept: ".pdf,.png,.jpg,.jpeg,.webp",
            onLocalSelect: (file) => {
              localCertPreviews[item.certificate.id] = {
                url: URL.createObjectURL(file),
                isPdf: file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
                name: file.name
              };
              renderArchive();
            }
          })
        );
      }
    } else if (modalMode === "org") {
      const item = DATA.organisations[modalIndex];
      listLen = DATA.organisations.length;
      modalCode.textContent = `${item.code} · ${String(modalIndex + 1).padStart(2, "0")} / ${String(listLen).padStart(2, "0")}`;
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
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        btn.textContent = tb.label;
        btn.addEventListener("click", () => {
          modalTab = tb.id;
          renderArchive();
        });
        modalTabs.appendChild(btn);
      });

      if (modalTab === "resp") {
        modalBody.innerHTML = `<ul class="archive-list">${t(item.responsibilities).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`;
      } else if (modalTab === "prog") {
        modalBody.innerHTML = `<div class="archive-programs">${item.programs
          .map(
            (p) => `
          <div class="program-item${p.partial ? " is-partial" : ""}">
            <strong>${escapeHtml(p.name)}</strong>
            <p>${escapeHtml(t(p.detail))}</p>
          </div>`
          )
          .join("")}</div>`;
      } else if (modalTab === "doc") {
        const docUrl = localDocPreviews[item.id]?.url || item.documentation.photo;
        modalBody.appendChild(
          renderMediaBox({
            fileUrl: docUrl,
            isPdf: false,
            missingText: t(item.documentation.caption),
            accept: ".png,.jpg,.jpeg,.webp",
            onLocalSelect: (file) => {
              localDocPreviews[item.id] = { url: URL.createObjectURL(file), name: file.name };
              renderOrganisations();
              renderArchive();
            }
          })
        );
      } else {
        const certPrev = localCertPreviews[item.certificate.id];
        activeCertUrl = certPrev?.url || item.certificate.file;
        const isPdf = certPrev ? certPrev.isPdf : activeCertUrl.toLowerCase().endsWith(".pdf");
        modalBody.appendChild(
          renderMediaBox({
            fileUrl: activeCertUrl,
            isPdf,
            missingText: A.certMissing,
            accept: ".pdf,.png,.jpg,.jpeg,.webp",
            onLocalSelect: (file) => {
              localCertPreviews[item.certificate.id] = {
                url: URL.createObjectURL(file),
                isPdf: file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
                name: file.name
              };
              renderArchive();
            }
          })
        );
      }
    } else if (modalMode === "proj") {
      const item = DATA.projects[modalIndex];
      listLen = DATA.projects.length;
      modalCode.textContent = `${item.code} · ${item.year}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.venue} · ${t(item.metric)}`;

      const tabs = [
        { id: "fields", label: A.tabSummary },
        { id: "cert", label: A.tabCert }
      ];
      if (!tabs.some((x) => x.id === modalTab)) modalTab = "fields";
      tabs.forEach((tb) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `archive-tab-btn${modalTab === tb.id ? " is-active" : ""}`;
        btn.textContent = tb.label;
        btn.addEventListener("click", () => {
          modalTab = tb.id;
          renderArchive();
        });
        modalTabs.appendChild(btn);
      });

      if (modalTab === "fields") {
        const keys = ["background", "data", "method", "results", "software", "role", "publication"];
        modalBody.innerHTML = `<dl class="archive-fields">${keys
          .map((k) => {
            const field = item.archive[k];
            return `
            <div class="archive-field-row">
              <dt>${escapeHtml(A.projLabels[k])}</dt>
              <dd class="${field.missing ? "is-missing" : ""}">${escapeHtml(t(field))}</dd>
            </div>`;
          })
          .join("")}</dl>`;
      } else {
        const certPrev = localCertPreviews[item.certificate.id];
        activeCertUrl = certPrev?.url || item.certificate.file;
        const isPdf = certPrev ? certPrev.isPdf : activeCertUrl.toLowerCase().endsWith(".pdf");
        modalBody.appendChild(
          renderMediaBox({
            fileUrl: activeCertUrl,
            isPdf,
            missingText: A.certMissing,
            accept: ".pdf,.png,.jpg,.jpeg,.webp",
            onLocalSelect: (file) => {
              localCertPreviews[item.certificate.id] = {
                url: URL.createObjectURL(file),
                isPdf: file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
                name: file.name
              };
              renderArchive();
            }
          })
        );
      }
    } else if (modalMode === "vault") {
      const vault = getVaultItems();
      listLen = vault.length;
      const item = vault[modalIndex];
      modalCode.textContent = `${A.vaultTitle} · ${String(modalIndex + 1).padStart(2, "0")} / ${listLen}`;
      modalTitle.textContent = item.title;
      modalMeta.textContent = `${item.org} · ${item.period}`;

      const certPrev = localCertPreviews[item.certId];
      activeCertUrl = certPrev?.url || item.file;
      const isPdf = certPrev ? certPrev.isPdf : activeCertUrl.toLowerCase().endsWith(".pdf");
      modalBody.appendChild(
        renderMediaBox({
          fileUrl: activeCertUrl,
          isPdf,
          missingText: A.certMissing,
          accept: ".pdf,.png,.jpg,.jpeg,.webp",
          onLocalSelect: (file) => {
            localCertPreviews[item.certId] = {
              url: URL.createObjectURL(file),
              isPdf: file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"),
              name: file.name
            };
            renderArchive();
          }
        })
      );
    }

    modalPrev.hidden = listLen <= 1;
    modalNext.hidden = listLen <= 1;

    if (activeCertUrl) {
      const a = document.createElement("a");
      a.href = activeCertUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.download = "";
      a.className = "open-file-link";
      a.textContent = A.openFile;
      modalActions.appendChild(a);
    }
  };

  const openArchive = (mode, index = 0) => {
    modalMode = mode;
    modalIndex = index;
    modalTab = mode === "org" ? "resp" : mode === "proj" ? "fields" : "summary";
    renderArchive();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  };

  const closeArchive = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  const stepArchive = (dir) => {
    const len =
      modalMode === "exp"
        ? DATA.experiences.length
        : modalMode === "org"
          ? DATA.organisations.length
          : modalMode === "proj"
            ? DATA.projects.length
            : getVaultItems().length;
    if (len <= 1) return;
    modalIndex = (modalIndex + dir + len) % len;
    renderArchive();
  };

  modalClose.addEventListener("click", closeArchive);
  modalBackdrop.addEventListener("click", closeArchive);
  modalPrev.addEventListener("click", () => stepArchive(-1));
  modalNext.addEventListener("click", () => stepArchive(1));
  document.getElementById("open-vault-btn").addEventListener("click", () => openArchive("vault", 0));
  document.getElementById("hero-vault-btn").addEventListener("click", () => openArchive("vault", 0));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeArchive();
    if (e.key === "ArrowLeft") stepArchive(-1);
    if (e.key === "ArrowRight") stepArchive(1);
  });

  // ----------------------------------------
  // 5. Interactive X-bar Control Chart Simulation (Dark surface)
  // ----------------------------------------
  const xbarSvg = document.getElementById("xbar-svg");
  const sigmaSlider = document.getElementById("sigma-slider");
  const sigmaReadout = document.getElementById("sigma-readout");
  const simOocBadge = document.getElementById("sim-ooc-badge");
  const simInspector = document.getElementById("sim-inspector");
  const SVG_NS = "http://www.w3.org/2000/svg";

  const svgEl = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (text) node.textContent = text;
    return node;
  };

  const renderSimInspector = (pt) => {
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
    const yUcl = mapY(sigmaLimit);
    const yLcl = mapY(-sigmaLimit);
    const yCl = mapY(0);

    // Control band
    xbarSvg.appendChild(svgEl("rect", { x: pL, y: yUcl, width: plotW, height: yLcl - yUcl, fill: "rgba(163, 141, 242, 0.1)" }));
    xbarSvg.appendChild(svgEl("rect", { x: pL, y: pT, width: plotW, height: plotH, fill: "none", stroke: "rgba(163, 141, 242, 0.25)", "stroke-width": 1 }));

    // UCL / CL / LCL
    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yUcl, x2: pL + plotW, y2: yUcl, stroke: "#CDF27E", "stroke-width": 1.2, "stroke-dasharray": "5 4", opacity: 0.85 }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yUcl + 4, fill: "#CDF27E", "font-family": "Plus Jakarta Sans, sans-serif", "font-size": 10, "font-weight": 700 }, "UCL"));

    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yCl, x2: pL + plotW, y2: yCl, stroke: "#A38DF2", "stroke-width": 1, "stroke-dasharray": "3 4", opacity: 0.65 }));
    xbarSvg.appendChild(svgEl("text", { x: 14, y: yCl + 4, fill: "#A38DF2", "font-family": "Plus Jakarta Sans, sans-serif", "font-size": 10, "font-weight": 600 }, "CL"));

    xbarSvg.appendChild(svgEl("line", { x1: pL, y1: yLcl, x2: pL + plotW, y2: yLcl, stroke: "#CDF27E", "stroke-width": 1.2, "stroke-dasharray": "5 4", opacity: 0.85 }));
    xbarSvg.appendChild(svgEl("text", { x: 8, y: yLcl + 4, fill: "#CDF27E", "font-family": "Plus Jakarta Sans, sans-serif", "font-size": 10, "font-weight": 700 }, "LCL"));

    // Series line
    const dAttr = pts.map((pt, i) => `${mapX(i).toFixed(1)},${mapY(pt.z).toFixed(1)}`).join(" ");
    xbarSvg.appendChild(svgEl("polyline", { fill: "none", stroke: "#A38DF2", "stroke-width": 2, "stroke-linejoin": "round", points: dAttr }));

    let ooc = 0;
    pts.forEach((pt, i) => {
      const isOoc = Math.abs(pt.z) > sigmaLimit;
      if (isOoc) ooc++;
      const cx = mapX(i), cy = mapY(pt.z);
      if (isOoc) {
        xbarSvg.appendChild(svgEl("circle", { cx, cy, r: 8.5, fill: "rgba(205, 242, 126, 0.16)", stroke: "#CDF27E", "stroke-width": 1 }));
      }
      const c = svgEl("circle", {
        cx,
        cy,
        r: selectedPointIdx === i ? 6 : 4.2,
        fill: isOoc ? "#CDF27E" : "#241C40",
        stroke: isOoc ? "#CDF27E" : "#F7F5EF",
        "stroke-width": selectedPointIdx === i ? 2.6 : 1.7,
        class: "xbar-pt",
        tabindex: 0,
        role: "button",
        "aria-label": `${pt.period}: Z = ${pt.z.toFixed(2)}`
      });
      const pick = () => {
        selectedPointIdx = i;
        renderXbar();
      };
      c.addEventListener("click", pick);
      c.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
      xbarSvg.appendChild(c);

      if (i === 0 || i === 3 || i === 6 || i === 9 || i === pts.length - 1) {
        xbarSvg.appendChild(
          svgEl(
            "text",
            {
              x: cx,
              y: H - 9,
              "text-anchor": i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle",
              fill: "#CBC3E6",
              "font-family": "Plus Jakarta Sans, sans-serif",
              "font-size": 9.5
            },
            pt.period
          )
        );
      }
    });

    sigmaReadout.textContent = `±${sigmaLimit.toFixed(1)}σ`;
    simOocBadge.textContent = `${ooc} / ${pts.length} ${DATA.ui[lang].research.oocLabel}`;
    renderSimInspector(selectedPointIdx !== null ? pts[selectedPointIdx] : null);
  };

  document.querySelectorAll(".sim-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeScenario = tab.getAttribute("data-scenario");
      selectedPointIdx = null;
      document.querySelectorAll(".sim-tab").forEach((tb) => {
        const active = tb === tab;
        tb.classList.toggle("is-active", active);
        tb.setAttribute("aria-selected", String(active));
      });
      renderXbar();
    });
  });

  sigmaSlider.addEventListener("input", () => {
    sigmaLimit = parseFloat(sigmaSlider.value);
    renderXbar();
  });

  // ----------------------------------------
  // 6. Language Toggle, Nav, Scroll Progress, Reveal
  // ----------------------------------------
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
    if (!modal.hidden) renderArchive();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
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
    });
  });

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
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1020) closeDrawer();
  });

  // Scroll progress
  const progressBar = document.getElementById("scroll-progress-bar");
  const updateProgress = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / max) * 100)).toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });

  // Scroll reveal (reduced motion aware)
  const revealEls = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // Scrollspy
  const navLinks = document.querySelectorAll("#nav-links a");
  const sections = Array.from(navLinks).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  applyPhotos();
  renderAll();
  updateProgress();
});

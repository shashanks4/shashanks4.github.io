/**
 * Editorial TPM Portfolio — Client Interactions
 * Reads from window.PORTFOLIO_DATA (data/profile.js)
 * Zero external dependencies · GitHub Pages ready
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // -------------------------------------------------------------------------
  // Theme Management (Light / Dark)
  // -------------------------------------------------------------------------
  const THEME_KEY = "tpm-portfolio-theme";
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");

  function setTheme(mode) {
    root.setAttribute("data-theme", mode);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        mode === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
      themeBtn.innerHTML =
        mode === "dark"
          ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
          : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch (_) {}
  }

  let initialTheme = "light";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      initialTheme = saved;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      initialTheme = "dark";
    }
  } catch (_) {}
  setTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  // -------------------------------------------------------------------------
  // Render Profile & Hero Content
  // -------------------------------------------------------------------------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.shortRole} Portfolio`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("brand-name", p.name);
    setText("brand-role", p.shortRole);
    setText("hero-eyebrow", p.eyebrow);
    setText("hero-lead", p.summary);
    setText("portrait-caption-left", p.portraitCaptionLeft);
    setText("portrait-caption-right", p.portraitCaptionRight);
    setText("footer-owner", `${p.name} · ${p.shortRole}`);
    setText("contact-email-display", p.email);

    const headlineEl = $("#hero-headline");
    if (headlineEl) {
      headlineEl.innerHTML = `${esc(p.headlineLead)} <em>${esc(p.headlineEmphasis)}</em>`;
    }

    const portraitImg = $("#hero-portrait");
    if (portraitImg) {
      portraitImg.src = p.portrait;
      portraitImg.alt = `Portrait of ${p.name}, ${p.shortRole}`;
    }

    const domainsEl = $("#hero-domains");
    if (domainsEl) {
      domainsEl.innerHTML = p.domains
        .map((d) => `<span class="hero-domain-label">${esc(d)}</span>`)
        .join("");
    }

    const metricsEl = $("#metrics-grid");
    if (metricsEl) {
      metricsEl.innerHTML = p.metrics
        .map(
          (m) => `
        <div class="metric-cell reveal">
          <div class="metric-value">${esc(m.value)}</div>
          <div class="metric-label">${esc(m.label)}</div>
        </div>`
        )
        .join("");
    }

    const linkedinLink = $("#contact-linkedin");
    if (linkedinLink) linkedinLink.href = p.linkedin;
    const githubLink = $("#contact-github");
    if (githubLink) githubLink.href = p.github;
    const mailtoLink = $("#contact-mailto");
    if (mailtoLink) mailtoLink.href = `mailto:${p.email}`;
  }

  // -------------------------------------------------------------------------
  // Render Selected Programs & Category Filter
  // -------------------------------------------------------------------------
  function renderPrograms() {
    const grid = $("#programs-grid");
    if (!grid) return;

    grid.innerHTML = data.programs
      .map(
        (prg) => `
      <button type="button" class="program-card reveal" data-category="${esc(prg.category)}" data-program-id="${esc(prg.id)}" id="program-card-${esc(prg.id)}" aria-label="Read case study: ${esc(prg.title)}">
        <div class="program-media">
          <img src="${esc(prg.image)}" alt="${esc(prg.imageAlt)}" decoding="async" />
        </div>
        <div class="program-body">
          <div class="program-meta">
            <span class="program-tag">${esc(prg.categoryLabel)}</span>
            <span class="tabular">${esc(prg.code)} · ${esc(prg.year)}</span>
          </div>
          <h3 class="program-title">${esc(prg.title)}</h3>
          <p class="program-summary">${esc(prg.summary)}</p>
          <div class="program-stats">
            ${prg.stats
              .map(
                (s) => `
              <div>
                <div class="program-stat-val">${esc(s.value)}</div>
                <div class="program-stat-key">${esc(s.label)}</div>
              </div>`
              )
              .join("")}
          </div>
          <div class="program-cta-row">
            <span>Read case study</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>
        </div>
      </button>`
      )
      .join("");

    $$(".program-card", grid).forEach((card) => {
      card.addEventListener("click", () => {
        const prg = data.programs.find((p) => p.id === card.dataset.programId);
        if (prg) openProgramModal(prg);
      });
    });

    // Category filter tabs
    const filterTabs = $$(".filter-tab");
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-pressed", String(isActive));
        });
        $$(".program-card", grid).forEach((card) => {
          const match = cat === "all" || card.dataset.category === cat;
          card.classList.toggle("is-hidden", !match);
          if (match) card.classList.add("visible");
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // Render Interactive Delivery Roadmap (2022–2026)
  // -------------------------------------------------------------------------
  function renderRoadmap() {
    const container = $("#roadmap-rows");
    if (!container) return;

    const minY = 2022;
    const maxY = 2027;
    const span = maxY - minY;

    // Sort chronologically descending (newest on top)
    const sorted = [...data.programs].sort((a, b) => b.endYear - a.endYear);

    container.innerHTML = sorted
      .map((prg) => {
        const leftPct = ((prg.startYear - minY) / span) * 100;
        const widthPct = ((prg.endYear - prg.startYear) / span) * 100;
        const milePct = ((prg.milestoneYear - minY) / span) * 100;
        const toneClass =
          prg.tone === "secondary"
            ? "tone-secondary"
            : prg.tone === "warm"
            ? "tone-warm"
            : "";

        return `
        <div class="roadmap-row" role="button" tabindex="0" data-program-id="${esc(prg.id)}" aria-label="Open ${esc(prg.title)} timeline details">
          <div class="roadmap-row-label">
            <div class="roadmap-row-name">${esc(prg.title)}</div>
            <div class="roadmap-row-code">${esc(prg.code)} · ${esc(prg.year)}</div>
          </div>
          <div class="roadmap-track">
            <div class="roadmap-gridlines" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="roadmap-bar ${toneClass}" style="left:${leftPct.toFixed(2)}%; width:${widthPct.toFixed(2)}%;" title="${esc(prg.title)} (${esc(prg.year)})">
              ${esc(prg.barLabel)}
            </div>
            <span class="roadmap-milestone" style="left:${milePct.toFixed(2)}%;" title="Production cutover / GA milestone"></span>
          </div>
        </div>`;
      })
      .join("");

    $$(".roadmap-row", container).forEach((row) => {
      const open = () => {
        const prg = data.programs.find((p) => p.id === row.dataset.programId);
        if (prg) openProgramModal(prg);
      };
      row.addEventListener("click", open);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // Render Interactive 4-Phase Operating Model
  // -------------------------------------------------------------------------
  function renderOperatingModel() {
    const tabsEl = $("#phase-tabs");
    const panelEl = $("#phase-panel");
    if (!tabsEl || !panelEl) return;

    function showPhase(index) {
      const phase = data.phases[index];
      if (!phase) return;
      $$(".phase-tab", tabsEl).forEach((t, i) => {
        const active = i === index;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panelEl.style.opacity = "0.25";
      window.setTimeout(() => {
        panelEl.innerHTML = `
          <div>
            <p class="eyebrow">Phase ${esc(phase.num)} · ${esc(phase.name)}</p>
            <h3>${esc(phase.title)}</h3>
            <p>${esc(phase.description)}</p>
          </div>
          <div class="phase-details-list">
            <div class="phase-detail-block">
              <h4>Core Artifacts</h4>
              <div class="artifact-tags">
                ${phase.artifacts
                  .map((a) => `<span class="artifact-tag">${esc(a)}</span>`)
                  .join("")}
              </div>
            </div>
            <div class="phase-detail-block">
              <h4>Operating Cadence</h4>
              <p>${esc(phase.cadence)}</p>
            </div>
          </div>`;
        panelEl.style.opacity = "1";
      }, 90);
    }

    tabsEl.innerHTML = data.phases
      .map(
        (ph, idx) => `
      <button type="button" class="phase-tab ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-phase-index="${idx}" id="phase-tab-${ph.num}">
        <span class="phase-num">${esc(ph.num)}</span>
        <span class="phase-name">${esc(ph.name)}</span>
      </button>`
      )
      .join("");

    $$(".phase-tab", tabsEl).forEach((tab) => {
      tab.addEventListener("click", () => {
        showPhase(Number(tab.dataset.phaseIndex));
      });
    });

    showPhase(0);
  }

  // -------------------------------------------------------------------------
  // Render Experience, Credentials & Field Notes
  // -------------------------------------------------------------------------
  function renderExperience() {
    const expEl = $("#exp-list");
    if (expEl) {
      expEl.innerHTML = data.experience
        .map(
          (item) => `
        <div class="exp-row reveal">
          <div class="exp-period">${esc(item.period)}</div>
          <div>
            <h3 class="exp-role">${esc(item.role)}</h3>
            <div class="exp-company">${esc(item.company)}</div>
          </div>
          <p class="exp-impact">${esc(item.impact)}</p>
        </div>`
        )
        .join("");
    }

    const credEl = $("#cred-list");
    if (credEl) {
      credEl.innerHTML = data.credentials
        .map((c) => `<span class="cred-chip">${esc(c)}</span>`)
        .join("");
    }

    const toolEl = $("#toolkit-list");
    if (toolEl) {
      toolEl.innerHTML = data.toolkit
        .map((t) => `<span class="cred-chip">${esc(t)}</span>`)
        .join("");
    }
  }

  function renderNotes() {
    const notesEl = $("#notes-list");
    if (!notesEl) return;

    notesEl.innerHTML = data.notes
      .map(
        (n) => `
      <button type="button" class="note-row reveal" data-note-id="${esc(n.id)}" id="note-row-${esc(n.id)}">
        <span class="note-date">${esc(n.date)}</span>
        <span class="note-title">${esc(n.title)}</span>
        <span class="note-read">${esc(n.readTime)} →</span>
      </button>`
      )
      .join("");

    $$(".note-row", notesEl).forEach((row) => {
      row.addEventListener("click", () => {
        const note = data.notes.find((n) => n.id === row.dataset.noteId);
        if (note) openNoteModal(note);
      });
    });
  }

  // -------------------------------------------------------------------------
  // Modal Reader (Case Study / Essay / Executive Summary)
  // -------------------------------------------------------------------------
  const modalBackdrop = $("#modal-backdrop");
  const modalCode = $("#modal-code");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close");
  let lastFocus = null;

  function openModal(codeText, html) {
    lastFocus = document.activeElement;
    modalCode.textContent = codeText;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalBackdrop.scrollTop = 0;
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  function openProgramModal(prg) {
    const risksHtml = prg.risks
      .map(
        (r) => `
      <tr>
        <td>${esc(r.risk)}</td>
        <td><span class="severity-badge ${r.severity === "Medium" ? "med" : ""}">${esc(r.severity)}</span></td>
        <td>${esc(r.mitigation)}</td>
      </tr>`
      )
      .join("");

    const html = `
      <img class="modal-hero-img" src="${esc(prg.image)}" alt="${esc(prg.imageAlt)}" />
      <div class="modal-content">
        <p class="eyebrow">${esc(prg.categoryLabel)} · ${esc(prg.year)}</p>
        <h2 class="modal-title">${esc(prg.title)}</h2>
        <p class="modal-lead">${esc(prg.summary)}</p>

        <div class="modal-kpi-row">
          ${prg.stats
            .map(
              (s) => `
            <div>
              <div class="modal-kpi-val">${esc(s.value)}</div>
              <div class="modal-kpi-label">${esc(s.label)}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="modal-section">
          <h4>Executive Context</h4>
          <p>${esc(prg.context)}</p>
        </div>

        <div class="modal-section">
          <h4>Program Scope & Ownership</h4>
          <p>${esc(prg.scope)}</p>
        </div>

        <div class="modal-section">
          <h4>Key Risks & Mitigations</h4>
          <div style="overflow-x:auto;">
            <table class="risk-table">
              <thead>
                <tr>
                  <th>Risk</th>
                  <th>Severity</th>
                  <th>Mitigation Strategy</th>
                </tr>
              </thead>
              <tbody>${risksHtml}</tbody>
            </table>
          </div>
        </div>

        <div class="modal-section">
          <h4>Measured Outcomes</h4>
          <ul class="outcome-list">
            ${prg.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}
          </ul>
        </div>
      </div>`;
    openModal(`${prg.code} · CASE STUDY`, html);
  }

  function openNoteModal(note) {
    const html = `
      <div class="modal-content">
        <p class="eyebrow">${esc(note.date)} · ${esc(note.readTime)}</p>
        <h2 class="modal-title">${esc(note.title)}</h2>
        <div style="display:grid; gap:1.15rem; margin-top:1.5rem;">
          ${note.paragraphs.map((p) => `<p style="margin:0; color:var(--ink-secondary); line-height:1.78; font-size:1.03rem;">${esc(p)}</p>`).join("")}
        </div>
      </div>`;
    openModal("FIELD NOTE", html);
  }

  // Resume / Print summary trigger
  const resumeBtn = $("#open-resume-btn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // -------------------------------------------------------------------------
  // Contact Interactions (Copy Email & Inquiry Form)
  // -------------------------------------------------------------------------
  const copyEmailBtn = $("#copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = data.profile.email;
      const label = copyEmailBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      if (label) {
        const original = label.textContent;
        label.textContent = "Email copied";
        setTimeout(() => {
          label.textContent = original;
        }, 2200);
      }
    });
  }

  const inquiryForm = $("#inquiry-form");
  const formStatus = $("#form-status");
  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#inquiry-name").value.trim();
      const email = $("#inquiry-email").value.trim();
      const msg = $("#inquiry-message").value.trim();

      if (!name || !email || !msg) {
        formStatus.textContent = "Please fill in your name, email, and note.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      formStatus.innerHTML = `Message prepared for ${esc(data.profile.name)}. <a href="mailto:${esc(data.profile.email)}?subject=${subject}&body=${body}" style="text-decoration:underline; color:#f4f2ec;">Open in your mail client →</a>`;
      inquiryForm.reset();
    });
  }

  // -------------------------------------------------------------------------
  // Header Scroll State, Mobile Nav & Scroll Spy
  // -------------------------------------------------------------------------
  const header = $("#site-header");
  const menuBtn = $("#menu-toggle");
  const mobileNav = $("#mobile-nav");

  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("a", mobileNav).forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Scroll Reveal Observer (with fast-scroll safety fallback)
  function observeReveals() {
    const targets = $$(".reveal");
    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.1) el.classList.add("visible");
      });
    };

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "80px 0px -16px 0px" }
    );
    targets.forEach((el) => io.observe(el));
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
  }

  // Active nav highlight (single active link)
  function setupScrollSpy() {
    const sections = ["programs", "approach", "experience", "writing", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".nav-links .nav-link");
    if (!sections.length) return;

    const updateActive = () => {
      const probe = window.scrollY + (window.innerHeight || 720) * 0.35;
      let current = "";
      for (const s of sections) {
        if (s.offsetTop <= probe) current = s.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sections[sections.length - 1].id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          Boolean(current) && link.getAttribute("href") === `#${current}`
        );
      });
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  // Initialize
  renderProfile();
  renderPrograms();
  renderRoadmap();
  renderOperatingModel();
  renderExperience();
  renderNotes();
  observeReveals();
  setupScrollSpy();
})();

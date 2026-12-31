/**
 * Software-Focused TPM Portfolio — Interactive Animation Engine
 * Reads strictly from window.PORTFOLIO_DATA (data/profile.js)
 * Zero external dependencies · GitHub Pages ready
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Shared canvas state (declared before setTheme calls drawCanvasFrame)
  let activeHeroIdx = 0;
  let canvasPhase = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let canvasCtx = null;
  let canvasEl = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  // -------------------------------------------------------------------------
  // Theme Toggle (with Canvas Color Sync)
  // -------------------------------------------------------------------------
  const THEME_KEY = "tpm-software-theme";
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");

  function setTheme(mode, animate = false) {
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
      if (animate) {
        themeBtn.classList.remove("spin");
        void themeBtn.offsetWidth;
        themeBtn.classList.add("spin");
      }
    }
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch (_) {}
    if (typeof drawCanvasFrame === "function") drawCanvasFrame();
  }

  let initialTheme = "light";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") initialTheme = saved;
  } catch (_) {}
  setTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next, true);
    });
  }

  // -------------------------------------------------------------------------
  // Render Profile & Animated Metrics Count-Up
  // -------------------------------------------------------------------------
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.brandLabel} — ${p.shortRole}`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("brand-name", p.name !== "Your Name" ? p.name : p.brandLabel);
    setText("brand-mark", p.name !== "Your Name" ? p.name.charAt(0).toUpperCase() : "T");
    setText("hero-eyebrow", p.eyebrow);
    setText("hero-lead", p.summary);
    setText("footer-owner", p.name !== "Your Name" ? `${p.name} · ${p.shortRole}` : p.shortRole);
    setText("contact-email-display", p.email);

    const h1 = $("#hero-headline");
    if (h1) h1.innerHTML = `${esc(p.headlineLead)} <em>${esc(p.headlineEmphasis)}</em>`;

    const li = $("#contact-linkedin");
    if (li) li.href = p.linkedin;
    const gh = $("#contact-github");
    if (gh) gh.href = p.github;
    const mt = $("#contact-mailto");
    if (mt) mt.href = `mailto:${p.email}`;

    const metricsGrid = $("#metrics-grid");
    if (metricsGrid) {
      metricsGrid.innerHTML = p.metrics
        .map(
          (m, idx) => `
        <div class="metric-cell reveal">
          <div class="metric-value" data-count-idx="${idx}">${esc(m.prefix)}${esc(m.target)}${esc(m.suffix)}</div>
          <div class="metric-label">${esc(m.label)}</div>
        </div>`
        )
        .join("");
      setupCountUps();
    }
  }

  function setupCountUps() {
    const els = $$("[data-count-idx]");
    if (!els.length || prefersReduced) return;

    const animateMetric = (el) => {
      const m = data.profile.metrics[Number(el.dataset.countIdx)];
      if (!m || el.dataset.counted) return;
      el.dataset.counted = "1";
      const dur = 1150;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = m.target * eased;
        el.textContent = `${m.prefix}${val.toFixed(m.decimals)}${m.suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = `${m.prefix}${m.decimals ? m.target.toFixed(m.decimals) : m.target}${m.suffix}`;
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach(animateMetric);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateMetric(e.target);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    els.forEach((el) => io.observe(el));
  }

  // -------------------------------------------------------------------------
  // Hero Interactive Delivery Pipeline Canvas
  // -------------------------------------------------------------------------

  function getThemeColors() {
    const cs = getComputedStyle(root);
    return {
      bg: cs.getPropertyValue("--bg-subtle").trim() || "#eceee9",
      surface: cs.getPropertyValue("--surface").trim() || "#ffffff",
      ink: cs.getPropertyValue("--ink").trim() || "#121715",
      muted: cs.getPropertyValue("--ink-muted").trim() || "#5b6661",
      accent: cs.getPropertyValue("--accent").trim() || "#0f5132",
      accentSoft: cs.getPropertyValue("--accent-soft").trim() || "#e3f0e9",
      warm: cs.getPropertyValue("--warm").trim() || "#b45309",
      line: cs.getPropertyValue("--line-strong").trim() || "rgba(18,23,21,0.2)"
    };
  }

  function resizeCanvas() {
    if (!canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvasEl.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = 220;
    canvasEl.width = w * dpr;
    canvasEl.height = h * dpr;
    canvasCtx = canvasEl.getContext("2d");
    canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawCanvasFrame() {
    if (!canvasEl || !canvasCtx) return;
    const c = getThemeColors();
    const rect = canvasEl.getBoundingClientRect();
    const W = Math.max(300, Math.round(rect.width));
    const H = 220;
    const item = data.heroNodes[activeHeroIdx];
    const nodes = item.nodes;

    canvasCtx.clearRect(0, 0, W, H);

    // Subtle parallax wave baseline
    const padX = Math.max(42, W * 0.1);
    const span = W - padX * 2;
    const pts = nodes.map((label, i) => {
      const t = i / (nodes.length - 1);
      const x = padX + t * span;
      const wave = Math.sin(t * Math.PI * 2 + canvasPhase * 0.8) * 14;
      const pullY = (pointerY - 0.5) * 16 * Math.sin(t * Math.PI);
      const y = H * 0.52 + wave + pullY;
      return { x, y, label };
    });

    // Subtle background orbital arcs
    canvasCtx.save();
    canvasCtx.strokeStyle = c.line;
    canvasCtx.lineWidth = 1;
    canvasCtx.globalAlpha = 0.4;
    for (let r = 0; r < 2; r++) {
      canvasCtx.beginPath();
      canvasCtx.ellipse(
        W * 0.5 + (pointerX - 0.5) * 12,
        H * 0.54,
        W * (0.34 + r * 0.12),
        H * (0.28 + r * 0.12),
        0,
        0,
        Math.PI * 2
      );
      canvasCtx.stroke();
    }
    canvasCtx.restore();

    // Smooth curved spine connecting all pipeline stages
    canvasCtx.save();
    canvasCtx.beginPath();
    canvasCtx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      canvasCtx.bezierCurveTo(mx, pts[i].y, mx, pts[i + 1].y, pts[i + 1].x, pts[i + 1].y);
    }
    canvasCtx.strokeStyle = c.accent;
    canvasCtx.lineWidth = 2.2;
    canvasCtx.stroke();
    canvasCtx.restore();

    // Animated signal packets traveling along curve
    for (let p = 0; p < 2; p++) {
      const u = ((canvasPhase * 0.28 + p * 0.5) % 1);
      const segF = u * (pts.length - 1);
      const idx = Math.min(pts.length - 2, Math.floor(segF));
      const localT = segF - idx;
      const p0 = pts[idx];
      const p1 = pts[idx + 1];
      const sx = p0.x + (p1.x - p0.x) * localT;
      const sy = p0.y + (p1.y - p0.y) * localT;

      canvasCtx.save();
      canvasCtx.beginPath();
      canvasCtx.arc(sx, sy, 5, 0, Math.PI * 2);
      canvasCtx.fillStyle = p === 0 ? c.accent : c.warm;
      canvasCtx.fill();
      canvasCtx.beginPath();
      canvasCtx.arc(sx, sy, 10, 0, Math.PI * 2);
      canvasCtx.strokeStyle = p === 0 ? c.accent : c.warm;
      canvasCtx.globalAlpha = 0.28;
      canvasCtx.lineWidth = 2;
      canvasCtx.stroke();
      canvasCtx.restore();
    }

    // Pipeline stage nodes + crisp labels
    pts.forEach((pt, i) => {
      const isActive = Math.floor((canvasPhase * 0.55) % pts.length) === i;
      canvasCtx.save();
      canvasCtx.beginPath();
      canvasCtx.arc(pt.x, pt.y, isActive ? 14 : 11, 0, Math.PI * 2);
      canvasCtx.fillStyle = isActive ? c.accentSoft : c.surface;
      canvasCtx.fill();
      canvasCtx.lineWidth = 2;
      canvasCtx.strokeStyle = isActive ? c.accent : c.line;
      canvasCtx.stroke();

      canvasCtx.fillStyle = isActive ? c.accent : c.ink;
      canvasCtx.font = "600 10px 'JetBrains Mono', ui-monospace, monospace";
      canvasCtx.textAlign = "center";
      canvasCtx.textBaseline = "middle";
      canvasCtx.fillText(`0${i + 1}`, pt.x, pt.y + 0.5);

      // Node label pill below/above alternating cleanly
      const labelY = i % 2 === 0 ? pt.y + 30 : pt.y - 28;
      canvasCtx.fillStyle = c.muted;
      canvasCtx.font = "500 11px 'JetBrains Mono', ui-monospace, monospace";
      canvasCtx.fillText(pt.label, pt.x, labelY);
      canvasCtx.restore();
    });

    // Subtle header stamp inside canvas
    canvasCtx.save();
    canvasCtx.fillStyle = c.muted;
    canvasCtx.font = "500 10px 'JetBrains Mono', ui-monospace, monospace";
    canvasCtx.textAlign = "left";
    canvasCtx.fillText(`${item.company.toUpperCase()}  ·  ${item.period.toUpperCase()}`, 12, 18);
    canvasCtx.restore();
  }

  function renderHeroTelemetry() {
    const tabsEl = $("#hero-node-tabs");
    const statsEl = $("#hero-node-stats");
    const captionEl = $("#hero-flow-caption");
    canvasEl = $("#delivery-canvas");
    if (!tabsEl || !statsEl || !canvasEl) return;

    const showCompany = (idx) => {
      activeHeroIdx = idx;
      const item = data.heroNodes[idx];
      $$(".node-tab", tabsEl).forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (captionEl) captionEl.textContent = item.flowCaption;
      statsEl.style.opacity = "0.25";
      setTimeout(() => {
        statsEl.innerHTML = `
          <div class="t-stat">
            <div class="t-stat-val">${esc(item.primaryStat)}</div>
            <div class="t-stat-label">${esc(item.primaryLabel)}</div>
          </div>
          <div class="t-stat">
            <div class="t-stat-val">${esc(item.secondaryStat)}</div>
            <div class="t-stat-label">${esc(item.secondaryLabel)}</div>
          </div>
          <div class="t-stat">
            <div class="t-stat-val">${esc(item.tertiaryStat)}</div>
            <div class="t-stat-label">${esc(item.tertiaryLabel)}</div>
          </div>`;
        statsEl.style.opacity = "1";
      }, 80);
      drawCanvasFrame();
    };

    tabsEl.innerHTML = data.heroNodes
      .map(
        (n, i) =>
          `<button type="button" class="node-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-idx="${i}">${esc(n.company.split(" ")[0])}</button>`
      )
      .join("");

    $$(".node-tab", tabsEl).forEach((btn) => {
      btn.addEventListener("click", () => showCompany(Number(btn.dataset.idx)));
    });

    canvasEl.addEventListener("mousemove", (e) => {
      const r = canvasEl.getBoundingClientRect();
      pointerX = (e.clientX - r.left) / r.width;
      pointerY = (e.clientY - r.top) / r.height;
    });
    canvasEl.addEventListener("mouseleave", () => {
      pointerX = 0.5;
      pointerY = 0.5;
    });

    resizeCanvas();
    window.addEventListener("resize", () => {
      resizeCanvas();
      drawCanvasFrame();
    });

    showCompany(0);

    if (!prefersReduced) {
      const loop = () => {
        canvasPhase += 0.018;
        drawCanvasFrame();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  // -------------------------------------------------------------------------
  // Render Marquee Tools Ribbon
  // -------------------------------------------------------------------------
  function renderMarquee() {
    const track = $("#marquee-track");
    if (!track) return;
    const html = data.marqueeTools
      .map((t) => `<span class="marquee-item">${esc(t)}</span>`)
      .join("");
    track.innerHTML = html + html;
  }

  // -------------------------------------------------------------------------
  // Bespoke Software-UI Visuals for each Case Study Card (Zero Stock Photos)
  // -------------------------------------------------------------------------
  function renderMiniUI(type) {
    if (type === "siemens-dashboard") {
      return `
        <div class="ui-preview" aria-hidden="true">
          <div class="ui-preview-bar">
            <span>jira-adoption-monitor.app</span>
            <span class="ui-pill">LIVE KPI · 200+ TRACKS</span>
          </div>
          <div class="mini-dash-grid">
            <div class="mini-panel">
              <div class="mini-kpi-label">Stakeholder Jira Adoption</div>
              <div class="mini-kpi-big">20% → 100%</div>
              <div class="anim-bar-track"><div class="anim-bar-fill"></div></div>
            </div>
            <div class="mini-panel">
              <div class="mini-kpi-label">Reporting Saved: 65 hrs/wk</div>
              <div class="mini-bars"><span></span><span></span><span></span><span></span><span></span></div>
            </div>
          </div>
        </div>`;
    }
    if (type === "cloud-latency") {
      return `
        <div class="ui-preview" aria-hidden="true">
          <div class="ui-preview-bar">
            <span>stress-test-benchmark.log</span>
            <span class="ui-pill warm">125× FASTER</span>
          </div>
          <div class="latency-rows">
            <div class="latency-row">
              <div class="latency-top"><span>Legacy Media Pipeline</span><span>2–3 min (~150s)</span></div>
              <div class="race-track"><div class="race-slow"></div></div>
            </div>
            <div class="latency-row">
              <div class="latency-top"><span>Post-Cloud Migration</span><span style="color:var(--accent);font-weight:600;">1.2s</span></div>
              <div class="race-track"><div class="race-fast"></div></div>
            </div>
          </div>
          <div class="platform-chips"><span>Web</span><span>iOS</span><span>Android</span><span>95%+ on-time</span></div>
        </div>`;
    }
    if (type === "llm-parser") {
      return `
        <div class="ui-preview" aria-hidden="true">
          <div class="ui-preview-bar">
            <span>llm-prd-parser.py</span>
            <span class="ui-pill">-2–3 HRS / ENG / SPRINT</span>
          </div>
          <div class="parser-grid">
            <div class="parser-box">
              <div class="parser-head">PRD / BRD Input</div>
              <div># KYC Flow v2</div>
              <div>- Verify ID API</div>
              <div>- Retry on 5xx</div>
              <div>- Audit log event</div>
            </div>
            <div class="parser-arrow">→</div>
            <div class="parser-box">
              <div class="parser-head">Structured Jira Output</div>
              <div class="jira-line">EPIC · Wallet MVP Launch</div>
              <div class="jira-line">STORY · 3rd-party KYC API</div>
              <div class="jira-line">AC · p99 &lt; 1.2s verified</div>
            </div>
          </div>
        </div>`;
    }
    return `
      <div class="ui-preview" aria-hidden="true">
        <div class="ui-preview-bar">
          <span>clinical-release-gate.yml</span>
          <span class="ui-pill">UAT · PROD READY</span>
        </div>
        <div class="clinical-pipeline">
          <div class="clin-step"><strong>01</strong>Clinical Need</div>
          <div class="clin-step"><strong>02</strong>User Stories</div>
          <div class="clin-step"><strong>03</strong>QA &amp; UAT</div>
          <div class="clin-step"><strong>04</strong>Prod Deploy</div>
        </div>
        <div class="clin-metrics">
          <span>+10% record eff.</span>
          <span>-5% med errors</span>
          <span>~12% clinician CSAT</span>
        </div>
      </div>`;
  }

  function renderPrograms() {
    const grid = $("#programs-grid");
    if (!grid) return;

    grid.innerHTML = data.programs
      .map(
        (prg) => `
      <button type="button" class="program-card reveal" data-category="${esc(prg.category)}" data-program-id="${esc(prg.id)}" id="program-card-${esc(prg.id)}" aria-label="Open case study: ${esc(prg.title)}">
        ${renderMiniUI(prg.visualType)}
        <div class="program-body">
          <div class="program-meta">
            <span>${esc(prg.company)} · ${esc(prg.categoryLabel)}</span>
            <span class="tabular">${esc(prg.code)}</span>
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
            <span>Inspect architecture &amp; risks</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>
        </div>
      </button>`
      )
      .join("");

    // Subtle 3D tilt & cursor sheen on desktop hover
    $$(".program-card", grid).forEach((card) => {
      card.addEventListener("click", () => {
        const prg = data.programs.find((p) => p.id === card.dataset.programId);
        if (prg) openProgramModal(prg);
      });

      if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
          const rx = (0.5 - py) * 3.2;
          const ry = (px - 0.5) * 3.2;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      }
    });

    // Category filter tabs
    const filterTabs = $$(".section#programs .filter-tab");
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-pressed", String(active));
        });
        $$(".program-card", grid).forEach((card) => {
          const show = cat === "all" || card.dataset.category === cat;
          card.classList.toggle("is-hidden", !show);
          if (show) card.classList.add("visible");
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // Interactive Before -> After Impact Lab
  // -------------------------------------------------------------------------
  function renderImpactLab() {
    const tabsEl = $("#lab-tabs");
    const stageEl = $("#lab-stage");
    if (!tabsEl || !stageEl) return;

    const showItem = (idx) => {
      const item = data.impactLab[idx];
      if (!item) return;
      $$(".lab-tab", tabsEl).forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      stageEl.innerHTML = `
        <div>
          <div class="lab-company">${esc(item.company)}</div>
          <h3 class="lab-title">${esc(item.title)}</h3>
          <div class="lab-delta">${esc(item.deltaBadge)}</div>
          <p class="lab-detail">${esc(item.detail)}</p>
        </div>
        <div class="lab-bars">
          <div class="lab-bar-row">
            <div class="lab-bar-meta">
              <span>${esc(item.beforeLabel)}</span>
              <span class="lab-bar-val" style="color:var(--warm);">${esc(item.beforeValue)}</span>
            </div>
            <div class="lab-track">
              <div class="lab-fill before" data-target-w="${item.beforeWidth}%"></div>
            </div>
          </div>
          <div class="lab-bar-row">
            <div class="lab-bar-meta">
              <span>${esc(item.afterLabel)}</span>
              <span class="lab-bar-val" style="color:var(--accent);">${esc(item.afterValue)}</span>
            </div>
            <div class="lab-track">
              <div class="lab-fill after" data-target-w="${item.afterWidth}%"></div>
            </div>
          </div>
        </div>`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          $$(".lab-fill", stageEl).forEach((bar) => {
            bar.style.width = bar.dataset.targetW;
          });
        });
      });
    };

    tabsEl.innerHTML = data.impactLab
      .map(
        (item, i) =>
          `<button type="button" class="lab-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-idx="${i}" id="lab-tab-${esc(item.id)}">${esc(item.tab)}</button>`
      )
      .join("");

    $$(".lab-tab", tabsEl).forEach((btn) => {
      btn.addEventListener("click", () => showItem(Number(btn.dataset.idx)));
    });

    showItem(0);
  }

  // -------------------------------------------------------------------------
  // Render Chronological Timeline, Experience & Education
  // -------------------------------------------------------------------------
  function renderTimelineAndExperience() {
    const rowsEl = $("#roadmap-rows");
    if (rowsEl) {
      const minY = 2021;
      const maxY = 2027;
      const span = maxY - minY;

      rowsEl.innerHTML = data.timeline
        .map((t) => {
          const left = ((t.startYear - minY) / span) * 100;
          const width = Math.max(4, ((t.endYear - t.startYear) / span) * 100);
          const mile = ((t.milestoneYear - minY) / span) * 100;
          const tone = t.tone === "secondary" ? "tone-secondary" : t.tone === "warm" ? "tone-warm" : "";
          const clickable = Boolean(t.programId);

          return `
          <div class="roadmap-row ${clickable ? "clickable" : ""}" ${clickable ? `role="button" tabindex="0" data-program-id="${esc(t.programId)}"` : ""}>
            <div class="roadmap-row-label">
              <div class="roadmap-row-name">${esc(t.label)}</div>
              <div class="roadmap-row-code">${esc(t.period)}</div>
            </div>
            <div class="roadmap-track">
              <div class="roadmap-gridlines" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
              <div class="roadmap-bar ${tone}" style="left:${left.toFixed(2)}%; width:${width.toFixed(2)}%;" title="${esc(t.label)}: ${esc(t.barLabel)}">${width > 12 ? esc(t.barLabel) : ""}</div>
              <span class="roadmap-milestone" style="left:${mile.toFixed(2)}%;" title="${esc(t.sub)}"></span>
            </div>
          </div>`;
        })
        .join("");

      $$(".roadmap-row.clickable", rowsEl).forEach((row) => {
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

    const expEl = $("#exp-list");
    if (expEl) {
      expEl.innerHTML = data.experience
        .map(
          (role) => `
        <article class="exp-card reveal">
          <div class="exp-card-head">
            <div>
              <h3 class="exp-role">${esc(role.role)}</h3>
              <div class="exp-company">${esc(role.company)}</div>
            </div>
            <span class="exp-period">${esc(role.period)}</span>
          </div>
          <div class="exp-highlights">
            ${role.highlights
              .map(
                (h) => `
              <div class="exp-item">
                <span class="exp-item-tag">${esc(h.tag)}</span>
                <span>${esc(h.text)}</span>
              </div>`
              )
              .join("")}
          </div>
        </article>`
        )
        .join("");
    }

    const eduEl = $("#edu-card");
    if (eduEl && data.education) {
      const e = data.education;
      eduEl.innerHTML = `
        <div>
          <p class="eyebrow" style="margin-bottom:0.2rem;">Education · ${esc(e.date)}</p>
          <h3 class="edu-school">${esc(e.school)}</h3>
          <p class="edu-degree">${esc(e.degree)}</p>
        </div>
        <div class="edu-gpa-box">
          <div class="edu-gpa-val">${esc(e.gpa)}</div>
          <div class="edu-gpa-sub">STEM Designated</div>
        </div>`;
    }
  }

  // -------------------------------------------------------------------------
  // Render Interactive Core Skills Matrix
  // -------------------------------------------------------------------------
  function renderSkills() {
    const filtersEl = $("#skill-filters");
    const gridEl = $("#skills-grid");
    if (!filtersEl || !gridEl) return;

    filtersEl.innerHTML = `
      <button type="button" class="filter-tab active" data-skill-filter="all" aria-pressed="true">All</button>
      ${data.skillGroups
        .map(
          (g) => `<button type="button" class="filter-tab" data-skill-filter="${esc(g.id)}" aria-pressed="false">${esc(g.short)}</button>`
        )
        .join("")}`;

    gridEl.innerHTML = data.skillGroups
      .map(
        (g) => `
      <div class="skill-card reveal" data-group="${esc(g.id)}">
        <div class="skill-card-head">
          <div class="skill-card-kicker">${esc(g.short)}</div>
          <h3 class="skill-card-title">${esc(g.label)}</h3>
        </div>
        <div class="skill-chips">
          ${g.skills.map((s) => `<span class="skill-chip">${esc(s)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");

    $$(".filter-tab", filtersEl).forEach((tab) => {
      tab.addEventListener("click", () => {
        const f = tab.dataset.skillFilter;
        $$(".filter-tab", filtersEl).forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-pressed", String(active));
        });
        $$(".skill-card", gridEl).forEach((card) => {
          const show = f === "all" || card.dataset.group === f;
          card.classList.toggle("is-hidden", !show);
          if (show) card.classList.add("visible");
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // Case Study Modal
  // -------------------------------------------------------------------------
  const modalBackdrop = $("#modal-backdrop");
  const modalCode = $("#modal-code");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close");
  let lastFocus = null;

  function openProgramModal(prg) {
    lastFocus = document.activeElement;
    modalCode.textContent = `${prg.code} · ${prg.company.toUpperCase()} · CASE STUDY`;
    modalBody.innerHTML = `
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
          <h4>Problem &amp; Context</h4>
          <p>${esc(prg.context)}</p>
        </div>
        <div class="modal-section">
          <h4>Execution Scope &amp; Ownership</h4>
          <p>${esc(prg.scope)}</p>
        </div>
        <div class="modal-section">
          <h4>Key Risks &amp; Mitigations</h4>
          <div style="overflow-x:auto;">
            <table class="risk-table">
              <thead><tr><th>Risk</th><th>Severity</th><th>Mitigation</th></tr></thead>
              <tbody>
                ${prg.risks
                  .map(
                    (r) => `
                  <tr>
                    <td>${esc(r.risk)}</td>
                    <td><span class="severity-badge ${r.severity === "Medium" ? "med" : ""}">${esc(r.severity)}</span></td>
                    <td>${esc(r.mitigation)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="modal-section">
          <h4>Verified Outcomes</h4>
          <ul class="outcome-list">${prg.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        </div>
      </div>`;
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
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });

  // -------------------------------------------------------------------------
  // Actions: Print PDF, Copy Email, Draft Inquiry, Mobile Nav
  // -------------------------------------------------------------------------
  const resumeBtn = $("#open-resume-btn");
  if (resumeBtn) resumeBtn.addEventListener("click", () => window.print());

  const copyBtn = $("#copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.profile.email);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = data.profile.email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Copied ${data.profile.email}`);
    });
  }

  const form = $("#inquiry-form");
  const statusEl = $("#form-status");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#inquiry-name").value.trim();
      const email = $("#inquiry-email").value.trim();
      const msg = $("#inquiry-message").value.trim();
      if (!name || !email || !msg) {
        statusEl.textContent = "Please fill in your name, email, and message.";
        return;
      }
      const subject = encodeURIComponent(`TPM Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      statusEl.innerHTML = `Draft ready. <a href="mailto:${esc(data.profile.email)}?subject=${subject}&body=${body}" style="text-decoration:underline;color:#f3f6f4;">Open in mail client →</a>`;
      showToast("Inquiry email drafted");
      form.reset();
    });
  }

  const header = $("#site-header");
  const progressBar = $("#scroll-progress");
  const menuBtn = $("#menu-toggle");
  const mobileNav = $("#mobile-nav");

  const onScroll = () => {
    const sy = window.scrollY;
    if (header) header.classList.toggle("scrolled", sy > 12);
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.width = `${Math.min(100, (sy / maxScroll) * 100).toFixed(2)}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  // Scroll Reveal & Single-Active Scroll Spy
  function setupRevealsAndSpy() {
    const targets = $$(".reveal");
    const revealNow = () => {
      const vh = window.innerHeight || 720;
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 1.12) el.classList.add("visible");
      });
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "80px 0px -12px 0px" }
      );
      targets.forEach((el) => io.observe(el));
    } else {
      targets.forEach((el) => el.classList.add("visible"));
    }
    revealNow();

    const sections = ["programs", "impact-lab", "experience", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".nav-links .nav-link");
    const spy = () => {
      const probe = window.scrollY + (window.innerHeight || 720) * 0.35;
      let cur = "";
      for (const s of sections) if (s.offsetTop <= probe) cur = s.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        cur = sections[sections.length - 1]?.id || cur;
      }
      navLinks.forEach((a) => a.classList.toggle("active", Boolean(cur) && a.getAttribute("href") === `#${cur}`));
    };
    window.addEventListener("scroll", () => {
      revealNow();
      spy();
    }, { passive: true });
    spy();
  }

  // Initialize Everything
  renderProfile();
  renderHeroTelemetry();
  renderMarquee();
  renderPrograms();
  renderImpactLab();
  renderTimelineAndExperience();
  renderSkills();
  setupRevealsAndSpy();
})();

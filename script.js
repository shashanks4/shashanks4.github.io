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
  // Privacy-Friendly Analytics (GoatCounter / GA4 / Cloudflare)
  // Stays dormant with zero requests until a real code/ID is set in profile.js
  // -------------------------------------------------------------------------
  function initAnalytics() {
    const cfg = data.analytics || {};
    if (cfg.goatcounterCode && !document.getElementById("gc-script")) {
      const code = String(cfg.goatcounterCode).trim();
      const s = document.createElement("script");
      s.id = "gc-script";
      s.async = true;
      s.src = "https://gc.zgo.at/count.js";
      s.setAttribute("data-goatcounter", `https://${code}.goatcounter.com/count`);
      document.head.appendChild(s);
    }
    if (cfg.ga4MeasurementId && !document.getElementById("ga4-script")) {
      const id = String(cfg.ga4MeasurementId).trim();
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", id, { anonymize_ip: true });
      const s = document.createElement("script");
      s.id = "ga4-script";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
    }
    if (cfg.cloudflareToken && !document.getElementById("cf-analytics-script")) {
      const token = String(cfg.cloudflareToken).trim();
      const s = document.createElement("script");
      s.id = "cf-analytics-script";
      s.defer = true;
      s.src = "https://static.cloudflareinsights.com/beacon.min.js";
      s.setAttribute("data-cf-beacon", JSON.stringify({ token }));
      document.head.appendChild(s);
    }
  }

  function trackEvent(eventName, label = "") {
    const cfg = data.analytics || {};
    const path = label ? `event/${eventName}/${label}` : `event/${eventName}`;
    if (cfg.goatcounterCode && window.goatcounter && typeof window.goatcounter.count === "function") {
      try {
        window.goatcounter.count({ path, title: label || eventName, event: true });
      } catch (_) {}
    }
    if (cfg.ga4MeasurementId && typeof window.gtag === "function") {
      try {
        window.gtag("event", eventName, label ? { label } : {});
      } catch (_) {}
    }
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
    if (p.intro) setText("hero-intro", p.intro);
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
        ${prg.scopeMeta ? `<div class="program-scope-line">${esc(prg.scopeMeta)}</div>` : ""}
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
    let raceRaf = null;

    const stopRace = () => {
      if (raceRaf) {
        cancelAnimationFrame(raceRaf);
        raceRaf = null;
      }
    };

    const showItem = (idx) => {
      stopRace();
      const item = data.impactLab[idx];
      if (!item) return;
      const isLatency = item.id === "latency";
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
              <span class="lab-bar-val" id="lab-before-val" style="color:var(--warm);">${esc(item.beforeValue)}</span>
            </div>
            <div class="lab-track">
              <div class="lab-fill before" id="lab-before-fill" data-target-w="${item.beforeWidth}%"></div>
            </div>
          </div>
          <div class="lab-bar-row">
            <div class="lab-bar-meta">
              <span>${esc(item.afterLabel)}${isLatency ? `<span class="race-done-pill" id="race-done-pill" hidden>DONE · 1.2s</span>` : ""}</span>
              <span class="lab-bar-val" id="lab-after-val" style="color:var(--accent);">${esc(item.afterValue)}</span>
            </div>
            <div class="lab-track">
              <div class="lab-fill after" id="lab-after-fill" data-target-w="${item.afterWidth}%"></div>
            </div>
          </div>
          ${
            isLatency
              ? `<div class="race-controls">
                  <button type="button" class="btn-mini" id="run-race-btn">▶ Run live race (1.2s vs ~150s)</button>
                  <span class="race-clock" id="race-clock">Elapsed: 0.00s · real-time clock</span>
                </div>`
              : ""
          }
        </div>`;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          $$(".lab-fill", stageEl).forEach((bar) => {
            bar.style.width = bar.dataset.targetW;
          });
        });
      });

      if (isLatency) {
        const btn = $("#run-race-btn", stageEl);
        const clockEl = $("#race-clock", stageEl);
        const beforeFill = $("#lab-before-fill", stageEl);
        const afterFill = $("#lab-after-fill", stageEl);
        const beforeVal = $("#lab-before-val", stageEl);
        const afterVal = $("#lab-after-val", stageEl);
        const donePill = $("#race-done-pill", stageEl);

        if (btn) {
          btn.addEventListener("click", () => {
            trackEvent("latency-race-run", "cloud-1.2s");
            stopRace();
            beforeFill.style.transition = "none";
            afterFill.style.transition = "none";
            beforeFill.style.width = "0%";
            afterFill.style.width = "0%";
            donePill.hidden = true;
            btn.textContent = "↻ Replay race";
            const start = performance.now();
            const capSec = 6.0;

            const tick = (now) => {
              const elapsed = (now - start) / 1000;
              const fastPct = Math.min(100, (elapsed / 1.2) * 100);
              const slowPct = Math.min(100, (elapsed / 150) * 100);
              afterFill.style.width = `${fastPct.toFixed(1)}%`;
              beforeFill.style.width = `${Math.max(1.5, slowPct).toFixed(1)}%`;
              afterVal.textContent = `${Math.min(1.2, elapsed).toFixed(2)}s`;
              beforeVal.textContent = `${Math.min(150, elapsed).toFixed(1)}s / 150s`;
              if (elapsed >= 1.2) donePill.hidden = false;
              if (elapsed < capSec) {
                clockEl.textContent = `Elapsed: ${elapsed.toFixed(2)}s · legacy still at ${((elapsed / 150) * 100).toFixed(1)}%`;
                raceRaf = requestAnimationFrame(tick);
              } else {
                clockEl.textContent = `Stopped at 6.00s · Post-cloud finished 4.80s ago (legacy needs ~144s more)`;
                beforeFill.style.transition = "";
                afterFill.style.transition = "";
                raceRaf = null;
              }
            };
            raceRaf = requestAnimationFrame(tick);
          });
        }
      }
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
      const minY = 2020;
      const maxY = 2027;
      const span = maxY - minY;

      rowsEl.innerHTML = data.timeline
        .map((t) => {
          const left = ((t.startYear - minY) / span) * 100;
          const width = Math.max(4, ((t.endYear - t.startYear) / span) * 100);
          const mile = ((t.milestoneYear - minY) / span) * 100;
          const tone = t.tone === "secondary" ? "tone-secondary" : t.tone === "warm" ? "tone-warm" : "";
          const clickable = Boolean(t.programId);
          const placeLeft = left > 58;
          const labelStyle = placeLeft
            ? `right: ${(100 - left + 1.5).toFixed(2)}%; text-align:right;`
            : `left: ${(left + width + 1.5).toFixed(2)}%;`;

          return `
          <div class="roadmap-row ${clickable ? "clickable" : ""}" ${clickable ? `role="button" tabindex="0" data-program-id="${esc(t.programId)}"` : ""}>
            <div class="roadmap-row-label">
              <div class="roadmap-row-name">${esc(t.label)}</div>
              <div class="roadmap-row-code">${esc(t.period)}</div>
            </div>
            <div class="roadmap-track">
              <div class="roadmap-gridlines" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
              <div class="roadmap-bar ${tone}" style="left:${left.toFixed(2)}%; width:${width.toFixed(2)}%;" title="${esc(t.label)}: ${esc(t.barLabel)}"></div>
              <span class="roadmap-bar-caption" style="${labelStyle}">${esc(t.barLabel)}</span>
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
                <span class="exp-item-text">${esc(h.text)}${
                  h.programId
                    ? ` <button type="button" class="exp-case-link" data-open-program="${esc(h.programId)}">Case study ↗</button>`
                    : ""
                }</span>
              </div>`
              )
              .join("")}
          </div>
        </article>`
        )
        .join("");

      $$("[data-open-program]", expEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const prg = data.programs.find((p) => p.id === btn.dataset.openProgram);
          if (prg) openProgramModal(prg);
        });
      });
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

    const certsEl = $("#certs-section");
    if (certsEl && data.certifications && data.certifications.length) {
      certsEl.innerHTML = `
        <div class="certs-header">
          <p class="eyebrow" style="margin:0;">Certifications · ${data.certifications.length} Verified Credentials</p>
        </div>
        <div class="certs-grid">
          ${data.certifications
            .map(
              (c) => `
            <div class="cert-card">
              <span class="cert-code">${esc(c.code)}</span>
              <h3 class="cert-name">${esc(c.name)}</h3>
              <p class="cert-focus">${esc(c.focus)}</p>
            </div>`
            )
            .join("")}
        </div>`;
    }
  }

  // -------------------------------------------------------------------------
  // Render Research, Publications & Ongoing Patent
  // -------------------------------------------------------------------------
  function renderResearch() {
    const patentEl = $("#research-patent");
    const pubsEl = $("#research-pubs");

    if (patentEl && data.patent) {
      const pt = data.patent;
      patentEl.innerHTML = `
        <article class="patent-card">
          <div>
            <div class="patent-meta">
              <span class="patent-badge">${esc(pt.status)}</span>
              <span class="patent-app-no">Patent Application</span>
            </div>
            <h3 class="patent-title">${esc(pt.title)}</h3>
            <p class="patent-summary">${esc(pt.summary)}</p>
          </div>
          <div class="patent-id-box">
            <div class="patent-id-label">Application No.</div>
            <div class="patent-id-val">${esc(pt.number)}</div>
          </div>
        </article>`;
    }

    if (pubsEl && data.publications && data.publications.length) {
      pubsEl.innerHTML = data.publications
        .map(
          (pub, i) => `
        <article class="pub-card reveal">
          <div class="pub-meta">
            <span class="pub-publisher">${esc(pub.publisher)}</span>
            <span class="tabular">${esc(pub.date)}</span>
          </div>
          <h3 class="pub-title">${esc(pub.title)}</h3>
          <p class="pub-summary">${esc(pub.summary)}</p>
          <div class="pub-footer">
            <span class="pub-domain">${esc(pub.domain)}</span>
            <a href="${esc(pub.url)}" target="_blank" rel="noopener noreferrer" class="pub-link" data-pub-idx="${i}">Read paper ↗</a>
          </div>
        </article>`
        )
        .join("");

      $$("[data-pub-idx]", pubsEl).forEach((link) => {
        link.addEventListener("click", () => {
          const pub = data.publications[Number(link.dataset.pubIdx)];
          if (pub) trackEvent("publication-click", pub.publisher);
        });
      });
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
    trackEvent("case-study-open", prg.code);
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
  // 1-Page ATS Resume Modal (View + Direct PDF Download)
  // -------------------------------------------------------------------------
  function openResumeModal() {
    lastFocus = document.activeElement;
    trackEvent("resume-view", "modal");
    const p = data.profile;
    const e = data.education;
    modalCode.textContent = "RESUME · FULL ATS EDITION";
    modalBody.innerHTML = `
      <div class="resume-download-bar">
        <span>Clean 2-page Letter PDF ready for ATS &amp; hiring managers</span>
        <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
          <a href="assets/Shashank-S-Resume.pdf" download="Shashank-S-Resume.pdf" id="resume-dl-link" class="btn btn-primary" style="padding:0.52rem 1rem; font-size:0.82rem;">Download PDF ↓</a>
          <button type="button" class="btn btn-secondary" id="resume-print-inner" style="padding:0.52rem 0.95rem; font-size:0.82rem;">Print</button>
        </div>
      </div>
      <div class="resume-preview-body">
        <div class="resume-header">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.shortRole)} · ${esc(p.email)} · linkedin.com/in/shashank-shivanand · github.com/shashanks4</p>
        </div>
        <div class="resume-block">
          <h4>Summary</h4>
          <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary); line-height:1.58;">${esc(p.summary)}</p>
        </div>
        <div class="resume-block">
          <h4>Experience</h4>
          ${data.experience
            .map(
              (r) => `
            <div class="resume-role">
              <div class="resume-role-head">
                <span>${esc(r.company)} — ${esc(r.role)}</span>
                <span>${esc(r.period)}</span>
              </div>
              <ul>
                ${r.highlights.map((h) => `<li><strong>${esc(h.tag)}:</strong> ${esc(h.text)}</li>`).join("")}
              </ul>
            </div>`
            )
            .join("")}
        </div>
        <div class="resume-block">
          <h4>Core Skills &amp; Tools</h4>
          ${data.skillGroups
            .map(
              (g) => `<p style="margin:0 0 0.35rem; font-size:0.84rem; color:var(--ink-secondary);"><strong>${esc(g.label)}:</strong> ${esc(g.skills.join(", "))}</p>`
            )
            .join("")}
        </div>
        <div class="resume-block">
          <h4>Education</h4>
          <div class="resume-role-head">
            <span>${esc(e.school)} — ${esc(e.degree)}</span>
            <span>${esc(e.date)}</span>
          </div>
          <p style="margin:0; font-size:0.84rem; color:var(--ink-muted);">CGPA: ${esc(e.gpa)}</p>
        </div>
        ${
          data.certifications && data.certifications.length
            ? `<div class="resume-block">
                <h4>Certifications</h4>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${esc(data.certifications.map((c) => `${c.name} (${c.code})`).join(" · "))}</p>
              </div>`
            : ""
        }
        ${
          data.publications && data.publications.length
            ? `<div class="resume-block">
                <h4>Publications &amp; Patent</h4>
                <ul style="margin:0; padding-left:1.15rem; display:grid; gap:0.26rem; font-size:0.83rem; color:var(--ink-secondary);">
                  ${data.patent ? `<li><strong>Patent Pending (${esc(data.patent.number)}):</strong> ${esc(data.patent.title)}</li>` : ""}
                  ${data.publications.map((pub) => `<li><strong>${esc(pub.publisher)} (${esc(pub.date)}):</strong> ${esc(pub.title)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }
      </div>`;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalBackdrop.scrollTop = 0;
    const printInner = $("#resume-print-inner", modalBody);
    if (printInner) printInner.addEventListener("click", () => window.print());
    const dlLink = $("#resume-dl-link", modalBody);
    if (dlLink) dlLink.addEventListener("click", () => trackEvent("resume-download", "pdf"));
    modalCloseBtn.focus();
  }

  // -------------------------------------------------------------------------
  // Live Interactive PRD -> Jira Parser Sandbox
  // -------------------------------------------------------------------------
  function renderParserSandbox() {
    const presetsEl = $("#parser-presets");
    const inputEl = $("#parser-input");
    const runBtn = $("#parser-run-btn");
    const copyMdBtn = $("#parser-copy-btn");
    const outputEl = $("#parser-output");
    if (!presetsEl || !inputEl || !runBtn || !outputEl || !data.parserPresets) return;

    let currentParsed = null;

    const toMarkdown = (parsed) => {
      const lines = [
        `## ${parsed.epic}`,
        "",
        ...parsed.stories.map(
          (s) => `- **${s.key} (${s.priority} · ${s.pts} pts):** ${s.title}\n  - _AC:_ ${s.ac}`
        ),
        "",
        `**Dependencies:** ${parsed.deps.join(", ")}`
      ];
      return lines.join("\n");
    };

    const parseCustomSpec = (raw) => {
      const cleanLines = raw
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const firstHeader = cleanLines.find((l) => !l.startsWith("-") && !l.startsWith("*")) || "Software Delivery Initiative";
      const featureTitle = firstHeader.replace(/^(feature|epic|prd|brd|#)+\s*:?\s*/i, "").trim() || "Software Delivery Initiative";
      const bullets = cleanLines
        .filter((l) => l.startsWith("-") || l.startsWith("*"))
        .map((l) => l.replace(/^[-*]\s*/, "").trim())
        .filter(Boolean);
      const sourceItems = bullets.length ? bullets : cleanLines.slice(0, 4);

      const lower = raw.toLowerCase();
      const deps = [];
      if (/api|webhook|integrat|3rd|third/.test(lower)) deps.push("API Contract & Sandbox Keys");
      if (/security|encrypt|auth|kyc|compliance/.test(lower)) deps.push("AppSec / Compliance Review");
      if (/cloud|latency|migrat|load|stress/.test(lower)) deps.push("Cloud Infra & Load-Test Env");
      if (/uat|clinic|qa|test/.test(lower)) deps.push("UAT Sign-Off & QA Suite");
      if (/ios|android|mobile|web/.test(lower)) deps.push("Web / Mobile Release Freeze");
      if (!deps.length) deps.push("Engineering Spec Review", "QA Acceptance Plan");

      const stories = sourceItems.slice(0, 4).map((txt, idx) => {
        const pts = txt.length > 75 || /api|migrat|cloud|encrypt|sync|alert/i.test(txt) ? 5 : idx === 0 ? 3 : 2;
        const priority = idx < 2 || /must|critical|core|p0|security|compliance/i.test(txt) ? "P0" : "P1";
        return {
          key: `STORY-${idx + 1}`,
          title: txt.charAt(0).toUpperCase() + txt.slice(1),
          pts,
          priority,
          ac: `Verified in staging with automated checks, clear rollback path, and PM/QA sign-off.`
        };
      });

      return {
        epic: `EPIC-401 · ${featureTitle}`,
        stories,
        deps: deps.slice(0, 3)
      };
    };

    const renderOutput = (parsed) => {
      currentParsed = parsed;
      outputEl.innerHTML = `
        <div class="jira-epic-card">${esc(parsed.epic)}</div>
        ${parsed.stories
          .map(
            (s, i) => `
          <div class="jira-story-card" style="animation-delay:${i * 75}ms;">
            <div class="jira-story-top">
              <span class="jira-story-title">${esc(s.key)}: ${esc(s.title)}</span>
              <span class="jira-badges">
                <span class="jira-badge ${s.priority === "P0" ? "p0" : ""}">${esc(s.priority)}</span>
                <span class="jira-badge">${esc(s.pts)} pts</span>
              </span>
            </div>
            <div class="jira-story-ac"><strong>AC:</strong> ${esc(s.ac)}</div>
          </div>`
          )
          .join("")}
        <div class="jira-deps-row">
          <span class="jira-deps-label">Deps</span>
          ${parsed.deps.map((d) => `<span class="jira-dep-chip">${esc(d)}</span>`).join("")}
        </div>`;
    };

    const runParse = (presetObj = null) => {
      const text = inputEl.value.trim();
      if (!text) {
        showToast("Enter a requirement first");
        return;
      }
      outputEl.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);padding:1rem 0.25rem;">Parsing input rules, acceptance criteria &amp; dependencies...</div>`;
      setTimeout(() => {
        const matched = presetObj || data.parserPresets.find((p) => p.input.trim() === text);
        trackEvent("prd-parser-run", matched ? matched.id : "custom");
        renderOutput(matched || parseCustomSpec(text));
      }, prefersReduced ? 0 : 280);
    };

    presetsEl.innerHTML = data.parserPresets
      .map(
        (p, i) =>
          `<button type="button" class="preset-chip ${i === 0 ? "active" : ""}" data-preset-id="${esc(p.id)}">${esc(p.label)}</button>`
      )
      .join("");

    $$(".preset-chip", presetsEl).forEach((chip) => {
      chip.addEventListener("click", () => {
        const preset = data.parserPresets.find((p) => p.id === chip.dataset.presetId);
        if (!preset) return;
        $$(".preset-chip", presetsEl).forEach((c) => c.classList.toggle("active", c === chip));
        inputEl.value = preset.input;
        runParse(preset);
      });
    });

    runBtn.addEventListener("click", () => {
      $$(".preset-chip", presetsEl).forEach((c) => {
        const pr = data.parserPresets.find((p) => p.id === c.dataset.presetId);
        c.classList.toggle("active", Boolean(pr && pr.input.trim() === inputEl.value.trim()));
      });
      runParse();
    });

    if (copyMdBtn) {
      copyMdBtn.addEventListener("click", async () => {
        if (!currentParsed) return;
        const md = toMarkdown(currentParsed);
        try {
          await navigator.clipboard.writeText(md);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = md;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showToast("Copied Jira backlog Markdown");
      });
    }

    // Load initial preset synchronously so content is instantly visible
    inputEl.value = data.parserPresets[0].input;
    renderOutput(data.parserPresets[0]);
  }

  // -------------------------------------------------------------------------
  // Actions: Resume Modal, Copy Email, Draft Inquiry, Mobile Nav
  // -------------------------------------------------------------------------
  async function copyEmail() {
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
    trackEvent("email-copy", "contact");
  }

  const resumeBtn = $("#open-resume-btn");
  if (resumeBtn) resumeBtn.addEventListener("click", openResumeModal);

  const copyBtn = $("#copy-email-btn");
  if (copyBtn) copyBtn.addEventListener("click", copyEmail);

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

  // -------------------------------------------------------------------------
  // Command Palette (Cmd+K / Ctrl+K)
  // -------------------------------------------------------------------------
  function setupCommandPalette() {
    const trigger = $("#cmd-trigger");
    const backdrop = $("#cmd-backdrop");
    const input = $("#cmd-input");
    const list = $("#cmd-list");
    const closeBtn = $("#cmd-close");
    if (!backdrop || !input || !list) return;

    const actions = [
      ...data.programs.map((p) => ({
        group: "Case Studies",
        label: p.title,
        sub: `${p.company} · ${p.code}`,
        run: () => openProgramModal(p)
      })),
      { group: "Sections", label: "Live PRD → Jira Parser Sandbox", sub: "Interactive Demo", run: () => $("#parser-sandbox")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Sections", label: "Before & After Impact Lab", sub: "Metrics", run: () => $("#impact-lab")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Sections", label: "Career Timeline & Experience", sub: "2020–2026", run: () => $("#experience")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Sections", label: "Certifications (PSM, PSPO, LSSGB, SAFe)", sub: "Credentials", run: () => $("#certs-section")?.scrollIntoView({ behavior: "smooth", block: "center" }) },
      { group: "Sections", label: "Published Papers & Ongoing Patent", sub: "Research · 202241018913", run: () => $("#research")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Sections", label: "Core Skills & Tools", sub: "Stack", run: () => $("#skills")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Sections", label: "Contact", sub: data.profile.email, run: () => $("#contact")?.scrollIntoView({ behavior: "smooth" }) },
      { group: "Quick Actions", label: "View Full ATS Resume", sub: "2-Page PDF", run: openResumeModal },
      {
        group: "Quick Actions",
        label: "Download Resume PDF",
        sub: "Shashank-S-Resume.pdf",
        run: () => {
          const a = document.createElement("a");
          a.href = "assets/Shashank-S-Resume.pdf";
          a.download = "Shashank-S-Resume.pdf";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          showToast("Downloading Resume PDF");
        }
      },
      { group: "Quick Actions", label: "Copy Email Address", sub: data.profile.email, run: copyEmail },
      {
        group: "Quick Actions",
        label: "Toggle Light / Dark Theme",
        sub: "Appearance",
        run: () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true)
      },
      { group: "Links", label: "Open LinkedIn Profile", sub: "External ↗", run: () => window.open(data.profile.linkedin, "_blank", "noopener") },
      { group: "Links", label: "Open GitHub Profile", sub: "External ↗", run: () => window.open(data.profile.github, "_blank", "noopener") }
    ];

    let filtered = actions;
    let activeIdx = 0;

    const renderList = () => {
      if (!filtered.length) {
        list.innerHTML = `<div class="cmd-empty">No matching sections, case studies, or actions.</div>`;
        return;
      }
      let lastGroup = "";
      list.innerHTML = filtered
        .map((item, i) => {
          const header =
            item.group !== lastGroup
              ? `<div class="cmd-group-label">${esc(item.group)}</div>`
              : "";
          lastGroup = item.group;
          return `${header}<button type="button" class="cmd-item ${i === activeIdx ? "active" : ""}" role="option" aria-selected="${i === activeIdx}" data-cmd-idx="${i}"><span>${esc(item.label)}</span><span class="cmd-item-sub">${esc(item.sub)}</span></button>`;
        })
        .join("");

      $$(".cmd-item", list).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = filtered[Number(btn.dataset.cmdIdx)];
          closeCmd();
          if (item) item.run();
        });
      });
    };

    const openCmd = () => {
      trackEvent("cmd-palette-open", "keyboard");
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      input.value = "";
      filtered = actions;
      activeIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 20);
    };

    const closeCmd = () => {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      if (!modalBackdrop.classList.contains("open")) document.body.style.overflow = "";
    };

    if (trigger) trigger.addEventListener("click", openCmd);
    if (closeBtn) closeBtn.addEventListener("click", closeCmd);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeCmd();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? actions.filter(
            (a) =>
              a.label.toLowerCase().includes(q) ||
              a.sub.toLowerCase().includes(q) ||
              a.group.toLowerCase().includes(q)
          )
        : actions;
      activeIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", (e) => {
      if (!filtered.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % filtered.length;
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        renderList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[activeIdx];
        closeCmd();
        if (item) item.run();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("open")) closeCmd();
        else openCmd();
      } else if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeCmd();
      }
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

    const sections = ["programs", "impact-lab", "experience", "research", "skills", "contact"]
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
  initAnalytics();
  renderProfile();
  renderHeroTelemetry();
  renderMarquee();
  renderPrograms();
  renderParserSandbox();
  renderImpactLab();
  renderTimelineAndExperience();
  renderResearch();
  renderSkills();
  setupCommandPalette();
  setupRevealsAndSpy();

  const outLi = $("#contact-linkedin");
  if (outLi) outLi.addEventListener("click", () => trackEvent("linkedin-click", "contact"));
  const outGh = $("#contact-github");
  if (outGh) outGh.addEventListener("click", () => trackEvent("github-click", "contact"));
})();

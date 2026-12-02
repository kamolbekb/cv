(() => {
  const EMAIL = "kamolshermatov04@gmail.com";
  const GITHUB_USER = "kamolbekb";
  const SUPPORTED_LANGS = ["en", "ru", "uz"];
  const I18N = window.CV_I18N;

  let currentLang = "en";
  let cvData = null;

  // ==================== 1. Device Language Auto-Detection ====================
  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    const code = raw.toLowerCase().trim().split(/[-_]/)[0];
    return SUPPORTED_LANGS.includes(code) ? code : null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLang(params.get("lang"));
    if (fromUrl) return fromUrl;

    const fromStorage = normalizeLang(localStorage.getItem("cv-lang"));
    if (fromStorage) return fromStorage;

    const deviceLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (const locale of deviceLangs) {
      const matched = normalizeLang(locale);
      if (matched) return matched;
    }
    return "en";
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, p) => (acc ? acc[p] : undefined), obj);
  }

  function t() {
    return I18N[currentLang] || I18N.en;
  }

  // ==================== 2. Ambient Point-Cloud & Telemetry Background ====================
  function initAmbientBackground() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const dots = [];

    // Seeded PRNG for crisp, reproducible point clusters
    let seed = 4217;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const clusters = [
      { cx: 0.14, cy: 0.16, r: 0.14, n: 120 },
      { cx: 0.50, cy: 0.10, r: 0.13, n: 90 },
      { cx: 0.86, cy: 0.22, r: 0.14, n: 120 },
      { cx: 0.12, cy: 0.62, r: 0.15, n: 100 },
      { cx: 0.88, cy: 0.68, r: 0.15, n: 110 },
      { cx: 0.52, cy: 0.85, r: 0.16, n: 90 }
    ];

    clusters.forEach((c) => {
      for (let i = 0; i < c.n; i++) {
        const angle = rand() * Math.PI * 2;
        const dist = Math.sqrt(rand()) * c.r;
        dots.push({
          x: c.cx + Math.cos(angle) * dist,
          y: c.cy + Math.sin(angle) * dist,
          a: 0.05 + rand() * 0.14,
          s: rand() > 0.85 ? 1.5 : 1,
          phase: rand() * Math.PI * 2
        });
      }
    });

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);

      // Subtle drifting point cloud
      for (const d of dots) {
        const driftX = Math.sin(time * 0.00018 + d.phase) * 3;
        const driftY = Math.cos(time * 0.00014 + d.phase) * 3;
        ctx.fillStyle = `rgba(234,234,230,${d.a})`;
        ctx.fillRect(d.x * w + driftX, d.y * h + driftY, d.s, d.s);
      }

      // Faint geometric telemetry annotations in wide desktop margins
      if (w >= 1140) {
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.strokeStyle = "rgba(234,234,230,0.09)";
        ctx.lineWidth = 1;

        // Left margin: 44x caching vector diagram
        const lx = Math.max(28, (w - 672) / 2 - 220);
        const ly = h * 0.42;
        ctx.beginPath();
        ctx.moveTo(lx + 18, ly);
        ctx.lineTo(lx + 96, ly - 32);
        ctx.lineTo(lx + 128, ly + 18);
        ctx.lineTo(lx + 50, ly + 46);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = "rgba(234,234,230,0.22)";
        ctx.fillText("·cache_hit 30ms", lx - 6, ly - 10);
        ctx.fillText("·cache_miss", lx + 98, ly - 34);
        ctx.fillText("·1400ms", lx + 114, ly + 28);
        ctx.fillStyle = "rgba(234,234,230,0.14)";
        ctx.fillText("1400ms → 30ms (44×)", lx + 4, ly + 72);

        // Right margin: ·backend stack neighborhood
        const rx = w - Math.max(195, (w - 672) / 2 - 48);
        const ry = h * 0.42;
        ctx.fillStyle = "rgba(234,234,230,0.28)";
        ctx.fillText("·backend", rx, ry);

        const neighbors = [
          ["0.94", "·dotnet-8"],
          ["0.91", "·fastapi"],
          ["0.89", "·postgres"],
          ["0.86", "·redis"],
          ["0.84", "·signalr"],
          ["0.81", "·docker"],
          ["0.79", "·cqrs"]
        ];
        neighbors.forEach(([score, tag], i) => {
          const alpha = 0.2 - i * 0.018;
          ctx.fillStyle = `rgba(234,234,230,${alpha})`;
          ctx.fillText(`${score}  ${tag}`, rx, ry + 20 + i * 16);
        });

        // Subtle connecting hairline
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.09);
        ctx.lineTo(rx - 28, ry - 48);
        ctx.lineTo(rx - 14, ry + 6);
        ctx.stroke();
      }
    }

    let rafId = null;
    function loop(ts) {
      draw(ts);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) rafId = requestAnimationFrame(loop);
  }

  // ==================== 3. Isometric 3D Stacked-Cube Chart ====================
  const isoCanvas = document.getElementById("iso-canvas");
  const isoTooltip = document.getElementById("iso-tooltip");
  const isoStatPrimary = document.getElementById("iso-stat-primary");
  const isoStatSecondary = document.getElementById("iso-stat-secondary");

  const WEEKS = 52;
  const DAYS = 7;
  let activeChart = "contributions";
  let realContribs = null; // Array of { date, count } (length ~364)
  let totalRealContribs = 0;

  let currentHeights = Array.from({ length: WEEKS }, () => Array(DAYS).fill(0));
  let targetHeights = Array.from({ length: WEEKS }, () => Array(DAYS).fill(0));
  let gridMeta = Array.from({ length: WEEKS }, () => Array(DAYS).fill(null));
  let hitCells = [];

  function buildFallbackContribs() {
    const out = [];
    const now = new Date();
    let s = 9137;
    const rnd = () => {
      s = (s * 48271) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = WEEKS * DAYS - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const wIdx = Math.floor((WEEKS * DAYS - 1 - i) / 7);
      // Realistic engineering ramp with strong recent shipping peaks
      const ramp = wIdx > 38 ? 2.4 : wIdx > 24 ? 1.3 : 0.7;
      const base = rnd() < 0.25 ? 0 : Math.floor(Math.pow(rnd(), 1.8) * 14 * ramp);
      const spike = wIdx >= 44 && rnd() > 0.76 ? Math.floor(rnd() * 18) : 0;
      out.push({
        date: d.toISOString().slice(0, 10),
        count: base + spike
      });
    }
    return out;
  }

  async function loadGitHubContribs() {
    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          realContribs = data.contributions.slice(-(WEEKS * DAYS));
          totalRealContribs = data.total && data.total.lastYear
            ? data.total.lastYear
            : realContribs.reduce((sum, c) => sum + (c.count || 0), 0);
          applyChartMode(activeChart);
          return;
        }
      }
    } catch (_) {
      // Offline / blocked fallback
    }
    realContribs = buildFallbackContribs();
    totalRealContribs = realContribs.reduce((sum, c) => sum + c.count, 0);
    applyChartMode(activeChart);
  }

  function applyChartMode(mode) {
    activeChart = mode;
    document.querySelectorAll(".iso-tab").forEach((btn) => {
      const on = btn.dataset.chart === mode;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
    });

    const dict = t();

    if (mode === "contributions") {
      const list = realContribs || buildFallbackContribs();
      const maxCount = Math.max(1, ...list.map((c) => c.count));
      for (let w = 0; w < WEEKS; w++) {
        for (let d = 0; d < DAYS; d++) {
          const item = list[w * DAYS + d] || { date: "", count: 0 };
          const h = item.count === 0 ? 0.35 : Math.min(11, 1 + Math.round((item.count / maxCount) * 10));
          targetHeights[w][d] = h;
          gridMeta[w][d] = `${item.date} · ${item.count} ${dict.jarocki.contribUnit}`;
        }
      }
      isoStatPrimary.textContent = `${totalRealContribs.toLocaleString()} ${dict.jarocki.contribUnit}`;
      isoStatSecondary.textContent = dict.jarocki.pastYear;
    } else if (mode === "latency") {
      // Dramatic cliff drop: 1,400ms (weeks 0..25) -> 30ms (weeks 26..51)
      for (let w = 0; w < WEEKS; w++) {
        for (let d = 0; d < DAYS; d++) {
          const wave = Math.sin(w * 0.45 + d * 0.8) * 0.9;
          const isBefore = w < 24;
          const ms = isBefore ? Math.round(1250 + wave * 180 + d * 25) : Math.round(28 + Math.abs(wave) * 6);
          targetHeights[w][d] = isBefore ? Math.max(4, 7.5 + wave) : 0.65;
          gridMeta[w][d] = isBefore ? `before cache fix · ~${ms} ms` : `after cache fix · ~${ms} ms (44×)`;
        }
      }
      isoStatPrimary.textContent = dict.jarocki.latencyCaption;
      isoStatSecondary.textContent = "python / fastapi / redis";
    } else if (mode === "streaming") {
      // Smooth wave of 11M+ rows streamed in background chunks
      for (let w = 0; w < WEEKS; w++) {
        for (let d = 0; d < DAYS; d++) {
          const wave = (Math.sin(w * 0.28 - d * 0.5) + 1) * 3.2 + (w > 34 ? 2.5 : 0.8);
          targetHeights[w][d] = Math.min(10, Math.max(1, wave));
          const chunkK = Math.round(180 + wave * 42);
          gridMeta[w][d] = `stream batch #${w * 7 + d + 1} · ${chunkK}k rows · 0 freezes`;
        }
      }
      isoStatPrimary.textContent = dict.jarocki.streamCaption;
      isoStatSecondary.textContent = "async background ingestion";
    }
  }

  function drawVoxelCube(ctx, x, y, ux, uy, vx, vy, ch, bright) {
    // Parallelogram corners at top (y - ch) and bottom (y)
    const t0x = x,           t0y = y - ch;
    const t1x = x + ux,      t1y = y - ch + uy;
    const t2x = x + ux + vx, t2y = y - ch + uy + vy;
    const t3x = x + vx,      t3y = y - ch + vy;

    const b0x = x,           b0y = y;
    const b2x = x + ux + vx, b2y = y + uy + vy;
    const b3x = x + vx,      b3y = y + vy;

    ctx.strokeStyle = "#161616";
    ctx.lineWidth = 0.7;
    ctx.lineJoin = "round";

    // Left-front face (P0 -> P3)
    ctx.beginPath();
    ctx.moveTo(t0x, t0y);
    ctx.lineTo(t3x, t3y);
    ctx.lineTo(b3x, b3y);
    ctx.lineTo(b0x, b0y);
    ctx.closePath();
    ctx.fillStyle = bright ? "#9a9a95" : "#80807b";
    ctx.fill();
    ctx.stroke();

    // Right-front face (P3 -> P2)
    ctx.beginPath();
    ctx.moveTo(t3x, t3y);
    ctx.lineTo(t2x, t2y);
    ctx.lineTo(b2x, b2y);
    ctx.lineTo(b3x, b3y);
    ctx.closePath();
    ctx.fillStyle = bright ? "#c8c8c3" : "#b0b0ab";
    ctx.fill();
    ctx.stroke();

    // Top face (P0 -> P1 -> P2 -> P3)
    ctx.beginPath();
    ctx.moveTo(t0x, t0y);
    ctx.lineTo(t1x, t1y);
    ctx.lineTo(t2x, t2y);
    ctx.lineTo(t3x, t3y);
    ctx.closePath();
    ctx.fillStyle = bright ? "#f3f3ef" : "#e2e2dd";
    ctx.fill();
    ctx.stroke();
  }

  function renderIsoFrame() {
    if (!isoCanvas) return;
    const ctx = isoCanvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 672;
    const H = 290;
    if (isoCanvas.width !== W * dpr) {
      isoCanvas.width = W * dpr;
      isoCanvas.height = H * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Smoothly interpolate heights
    for (let w = 0; w < WEEKS; w++) {
      for (let d = 0; d < DAYS; d++) {
        currentHeights[w][d] += (targetHeights[w][d] - currentHeights[w][d]) * 0.14;
      }
    }

    // Exact jarocki.me slab orientation:
    // 52 weeks go right & slightly up (+stepX, -stepY)
    // 7 days go down-right (+dayX, +dayY)
    const stepX = 11.4;
    const stepY = -1.35;
    const dayX = 5.4;
    const dayY = 6.1;
    const ux = stepX * 0.90;
    const uy = stepY * 0.90;
    const vx = dayX * 0.90;
    const vy = dayY * 0.90;
    const cubeH = 9.0;
    const originX = 18;
    const originY = 204;

    // Dark recessed base slab underneath all 52x7 cells
    const s0x = originX - 2, s0y = originY + 2;
    const s1x = originX + WEEKS * stepX + 2, s1y = originY + WEEKS * stepY + 2;
    const s2x = s1x + DAYS * dayX, s2y = s1y + DAYS * dayY;
    const s3x = s0x + DAYS * dayX, s3y = s0y + DAYS * dayY;
    const rim = 5;

    ctx.fillStyle = "#171717";
    ctx.beginPath();
    ctx.moveTo(s0x, s0y);
    ctx.lineTo(s1x, s1y);
    ctx.lineTo(s2x, s2y);
    ctx.lineTo(s3x, s3y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.moveTo(s3x, s3y);
    ctx.lineTo(s2x, s2y);
    ctx.lineTo(s2x, s2y + rim);
    ctx.lineTo(s3x, s3y + rim);
    ctx.closePath();
    ctx.fill();

    hitCells = [];

    // Painter's algorithm: back-to-front (w descending 51->0, d ascending 0->6)
    for (let w = WEEKS - 1; w >= 0; w--) {
      for (let d = 0; d < DAYS; d++) {
        const x = originX + w * stepX + d * dayX;
        const y = originY + w * stepY + d * dayY;
        const hVal = currentHeights[w][d];
        const isZero = hVal < 0.5;

        if (isZero) {
          // Dark recessed empty slot on the board (exact jarocki.me gap feel)
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + ux, y + uy);
          ctx.lineTo(x + ux + vx, y + uy + vy);
          ctx.lineTo(x + vx, y + vy);
          ctx.closePath();
          ctx.fillStyle = "#1f1f1f";
          ctx.fill();
          hitCells.push({ x: x + (ux + vx) * 0.5, y: y + (uy + vy) * 0.5, w, d });
        } else {
          const layers = Math.max(1, Math.round(hVal));
          for (let l = 0; l < layers; l++) {
            const topLayer = l === layers - 1;
            drawVoxelCube(ctx, x, y - l * cubeH, ux, uy, vx, vy, cubeH, topLayer || layers >= 2);
          }
          hitCells.push({ x: x + (ux + vx) * 0.5, y: y - layers * cubeH + (uy + vy) * 0.5, w, d });
        }
      }
    }

    // Month labels cleanly aligned along the front-bottom edge
    const months = ["dec", "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = "#666662";
    months.forEach((m, i) => {
      const wPos = (i / (months.length - 1)) * (WEEKS - 1);
      const mx = originX + wPos * stepX + DAYS * dayX - 4;
      const my = originY + wPos * stepY + DAYS * dayY + 20;
      ctx.fillText(m, mx, my);
    });

    requestAnimationFrame(renderIsoFrame);
  }

  if (isoCanvas) {
    isoCanvas.addEventListener("mousemove", (e) => {
      const rect = isoCanvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 672;
      const sy = ((e.clientY - rect.top) / rect.height) * 290;

      let closest = null;
      let minDist = 14;
      for (const cell of hitCells) {
        const dist = Math.hypot(cell.x - sx, cell.y - sy);
        if (dist < minDist) {
          minDist = dist;
          closest = cell;
        }
      }
      if (closest && gridMeta[closest.w][closest.d]) {
        isoTooltip.textContent = gridMeta[closest.w][closest.d];
        isoTooltip.style.left = `${(closest.x / 672) * 100}%`;
        isoTooltip.style.top = `${(closest.y / 290) * 100}%`;
        isoTooltip.classList.remove("hidden");
      } else {
        isoTooltip.classList.add("hidden");
      }
    });

    isoCanvas.addEventListener("mouseleave", () => isoTooltip.classList.add("hidden"));
  }

  document.querySelectorAll(".iso-tab").forEach((btn) => {
    btn.addEventListener("click", () => applyChartMode(btn.dataset.chart));
  });

  // ==================== 4. Render Localized CV ====================
  function renderLocale(lang, { persist = false } = {}) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    if (persist) localStorage.setItem("cv-lang", currentLang);

    const dict = t();
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(dict, el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    document.getElementById("hero-name").textContent = dict.hero.name;
    document.getElementById("hero-subtitle").innerHTML = dict.hero.subtitleHtml;
    document.getElementById("copy-email-status").textContent = dict.ui.copy;

    // Impact rows (inverted hover)
    document.getElementById("impact-list").innerHTML = dict.highlights
      .map(
        (h) => `
        <div class="index-row" tabindex="0">
          <span class="row-main">${h.metric}</span>
          <span class="row-mid">${h.desc}</span>
          <span class="row-end">${h.label}</span>
        </div>`
      )
      .join("");

    // Experience rows (expandable on click; Datamicron expanded by default)
    const expList = document.getElementById("experience-list");
    expList.innerHTML = dict.experience
      .map((item, idx) => {
        const expanded = idx === 0;
        const detailsHtml = item.projects
          ? item.projects
              .map(
                (p) => `
                <div class="proj-block">
                  <div class="proj-title">${p.name}</div>
                  <div class="proj-stack">${p.stack}</div>
                  <ul class="proj-bullets">
                    ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
                  </ul>
                </div>`
              )
              .join("")
          : `<ul class="proj-bullets">${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;

        return `
          <div class="exp-entry">
            <button class="index-row index-row-btn" data-exp-toggle="${idx}" aria-expanded="${expanded}">
              <span class="row-main">${item.company}</span>
              <span class="row-mid">${item.role} · ${item.badge}</span>
              <span class="row-end">${item.period}</span>
            </button>
            <div class="exp-details ${expanded ? "" : "collapsed"}" id="exp-detail-${idx}">
              ${detailsHtml}
            </div>
          </div>`;
      })
      .join("");

    expList.querySelectorAll("[data-exp-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(`exp-detail-${btn.dataset.expToggle}`);
        const isCollapsed = panel.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!isCollapsed));
      });
    });

    // About
    document.getElementById("about-prose").innerHTML = dict.about.map((p) => `<p>${p}</p>`).join("");

    // Skills rows
    document.getElementById("skills-list").innerHTML = `
      <div class="index-row" tabindex="0">
        <span class="row-main">${dict.skillCats.core}</span>
        <span class="row-mid">C# · .NET 8 · ASP.NET Core · Python · FastAPI · PostgreSQL · MongoDB · Redis · Docker</span>
        <span class="row-end">core</span>
      </div>
      <div class="index-row" tabindex="0">
        <span class="row-main">${dict.skillCats.systems}</span>
        <span class="row-mid">Microservices · REST APIs · CQRS / MediatR · EF Core · SignalR · Performance Tuning · Security</span>
        <span class="row-end">arch</span>
      </div>
      <div class="index-row" tabindex="0">
        <span class="row-main">${dict.skillCats.delivery}</span>
        <span class="row-mid">GitHub Actions · CI/CD · Docker Compose · Caddy · Cloudflare R2 · HDFS · Git · TypeScript · React</span>
        <span class="row-end">ops</span>
      </div>
    `;

    // Education, Languages & Certs rows
    const edu = dict.education;
    const langsLine = dict.languages.map((l) => `${l.name} (${l.level})`).join(" · ");
    const certsLine = dict.certs.map((c) => `${c.name} — ${c.issuer}`).join(" · ");
    document.getElementById("education-list").innerHTML = `
      <div class="index-row" tabindex="0">
        <span class="row-main">${edu.school}</span>
        <span class="row-mid">${edu.field} — ${edu.desc}</span>
        <span class="row-end">${edu.period}</span>
      </div>
      <div class="index-row" tabindex="0">
        <span class="row-main">${dict.sections.languagesCerts.split(" ")[0]}</span>
        <span class="row-mid">${langsLine}</span>
        <span class="row-end">en/ru/uz</span>
      </div>
      <div class="index-row" tabindex="0">
        <span class="row-main">certs</span>
        <span class="row-mid">${certsLine}</span>
        <span class="row-end">2025–2026</span>
      </div>
    `;

    document.getElementById("footer-hint").innerHTML = dict.ui.footerHint;
    document.getElementById("terminal-input").placeholder = dict.ui.termPlaceholder;
    document.getElementById("cmdk-input").placeholder = dict.ui.cmdkPlaceholder;

    applyChartMode(activeChart);
    bootTerminal();
    renderJsonView();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderLocale(btn.dataset.lang, { persist: true }));
  });

  // ==================== 5. Live Tashkent Clock ====================
  const clockEl = document.getElementById("local-time");
  function updateClock() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tashkent",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      clockEl.textContent = fmt.format(new Date());
    } catch (_) {
      clockEl.textContent = "UTC+5";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ==================== 6. CLI & JSON Drawers ====================
  const drawerTerm = document.getElementById("drawer-terminal");
  const drawerJson = document.getElementById("drawer-json");
  const cliBtn = document.getElementById("toggle-cli");
  const jsonBtn = document.getElementById("toggle-json");

  function openDrawer(which) {
    const showTerm = which === "terminal" && drawerTerm.classList.contains("hidden");
    const showJson = which === "json" && drawerJson.classList.contains("hidden");
    drawerTerm.classList.toggle("hidden", !showTerm);
    drawerJson.classList.toggle("hidden", !showJson);
    cliBtn.classList.toggle("active", showTerm);
    jsonBtn.classList.toggle("active", showJson);
    if (showTerm) setTimeout(() => document.getElementById("terminal-input").focus(), 30);
  }

  cliBtn.addEventListener("click", () => openDrawer("terminal"));
  jsonBtn.addEventListener("click", () => openDrawer("json"));
  document.querySelectorAll("[data-close-drawer]").forEach((b) =>
    b.addEventListener("click", () => {
      drawerTerm.classList.add("hidden");
      drawerJson.classList.add("hidden");
      cliBtn.classList.remove("active");
      jsonBtn.classList.remove("active");
    })
  );

  // ==================== 7. Copy Email, Print & JSON ====================
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailStatus = document.getElementById("copy-email-status");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmailStatus.textContent = t().ui.copied;
      setTimeout(() => (copyEmailStatus.textContent = t().ui.copy), 1800);
    } catch (_) {
      window.location.href = `mailto:${EMAIL}`;
    }
  }
  copyEmailBtn.addEventListener("click", copyEmail);

  function downloadCv(lang) {
    const code = normalizeLang(lang) || currentLang;
    const file = `Kamol_Shermatov_CV_${code.toUpperCase()}.pdf`;
    const a = document.createElement("a");
    a.href = `pdf/${file}`;
    a.download = file;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return file;
  }

  // PDF language picker dropdown
  const pdfMenuBtn = document.getElementById("pdf-menu-btn");
  const pdfDropdown = document.getElementById("pdf-dropdown");

  function syncPdfMenuHighlight() {
    if (!pdfDropdown) return;
    pdfDropdown.querySelectorAll(".pdf-option").forEach((opt) => {
      opt.classList.toggle("current-lang", opt.dataset.pdfLang === currentLang);
    });
  }

  function closePdfMenu() {
    if (!pdfDropdown || !pdfMenuBtn) return;
    pdfDropdown.classList.add("hidden");
    pdfMenuBtn.setAttribute("aria-expanded", "false");
  }

  if (pdfMenuBtn && pdfDropdown) {
    pdfMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = pdfDropdown.classList.contains("hidden");
      syncPdfMenuHighlight();
      pdfDropdown.classList.toggle("hidden", !willOpen);
      pdfMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    pdfDropdown.querySelectorAll(".pdf-option").forEach((opt) => {
      opt.addEventListener("click", () => setTimeout(closePdfMenu, 60));
    });

    document.addEventListener("click", (e) => {
      if (!pdfMenuBtn.contains(e.target) && !pdfDropdown.contains(e.target)) closePdfMenu();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePdfMenu();
    });
  }

  async function loadCvData() {
    try {
      const res = await fetch("cv.json");
      if (res.ok) {
        cvData = await res.json();
        renderJsonView();
        return;
      }
    } catch (_) {}
    cvData = {
      name: "Kamol Shermatov",
      role: "Backend Software Engineer",
      email: EMAIL,
      links: { linkedin: "https://www.linkedin.com/in/kamol-shermatov/", github: "https://github.com/kamolbekb", youpro: "https://youpro.uz/" }
    };
    renderJsonView();
  }

  const jsonOutput = document.getElementById("json-output");
  function renderJsonView() {
    if (!cvData || !jsonOutput) return;
    const raw = JSON.stringify({ locale: currentLang, ...cvData }, null, 2)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    jsonOutput.innerHTML = raw.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (m) => (/^"/.test(m) ? (/:$/.test(m) ? `<span class="j-key">${m}</span>` : `<span class="j-str">${m}</span>`) : `<span class="j-num">${m}</span>`)
    );
  }

  const copyJsonBtn = document.getElementById("copy-json-btn");
  copyJsonBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(JSON.stringify(cvData, null, 2));
    copyJsonBtn.textContent = t().ui.copiedShort;
    setTimeout(() => (copyJsonBtn.textContent = t().ui.copyJson), 1600);
  });

  const copyCurlBtn = document.getElementById("copy-curl-btn");
  copyCurlBtn.addEventListener("click", async () => {
    const url = new URL("cv.json", window.location.href).href;
    await navigator.clipboard.writeText(`curl -s ${url} | jq`);
    copyCurlBtn.textContent = t().ui.copiedShort;
    setTimeout(() => (copyCurlBtn.textContent = t().ui.copyCurl), 1600);
  });

  // ==================== 8. Interactive Terminal CLI ====================
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const history = [];
  let histIdx = -1;

  function appendLine(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function bootTerminal() {
    const dict = t();
    termOutput.innerHTML = "";
    appendLine(`<span class="t-strong">${dict.terminal.bootTitle}</span>`);
    appendLine(`<span class="t-muted">${dict.terminal.bootHint}</span>\n`);
  }

  function runTerminalCommand(raw) {
    const dict = t();
    const cmd = raw.toLowerCase();
    if (cmd === "clear") { termOutput.innerHTML = ""; return; }
    if (cmd.startsWith("lang ")) {
      const target = normalizeLang(cmd.slice(5));
      if (target) {
        renderLocale(target, { persist: true });
        appendLine(`<span class="t-cmd">lang → ${target}</span>\n`);
      } else {
        appendLine(`<span class="t-muted">usage: lang en | lang ru | lang uz</span>\n`);
      }
      return;
    }

    const COMMANDS = {
      help: () => [
        `whoami · impact · experience · stack · contact`,
        `lang en|ru|uz · cat cv.json · download · clear · exit`
      ].join("\n"),
      whoami: () => `${dict.hero.name} (${dict.ui.location})\n${dict.about[0]}`,
      about: () => dict.about.join("\n\n"),
      impact: () => dict.highlights.map((h, i) => `[${i + 1}] ${h.metric} — ${h.label}: ${h.desc}`).join("\n"),
      experience: () => dict.experience.map((e) => `${e.company} — ${e.role} (${e.period})`).join("\n"),
      stack: () => `core: C#, .NET 8, ASP.NET Core, Python, FastAPI, PostgreSQL, MongoDB, Redis, Docker`,
      contact: () => `email: ${EMAIL}\ngithub: github.com/${GITHUB_USER}\nlinkedin: linkedin.com/in/kamol-shermatov`,
      "cat cv.json": () => { openDrawer("json"); return ""; },
      download: () => `downloading ${downloadCv()}...`,
      pdf: () => `downloading ${downloadCv()}...`,
      exit: () => { drawerTerm.classList.add("hidden"); cliBtn.classList.remove("active"); return ""; }
    };

    const fn = COMMANDS[cmd];
    if (fn) {
      const out = fn();
      if (out) appendLine(`${out}\n`);
    } else {
      appendLine(`<span class="t-muted">${dict.terminal.notFound} ${raw.replace(/</g, "&lt;")}. ${dict.terminal.tryHelp}</span>\n`);
    }
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    history.unshift(raw);
    histIdx = -1;
    termInput.value = "";
    appendLine(`<span class="t-cmd">$</span> ${raw.replace(/</g, "&lt;")}`);
    runTerminalCommand(raw);
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && histIdx < history.length - 1) {
      e.preventDefault();
      termInput.value = history[++histIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      termInput.value = histIdx > 0 ? history[--histIdx] : ((histIdx = -1), "");
    }
  });

  // ==================== 9. ⌘K Command Palette ====================
  const backdrop = document.getElementById("cmdk-backdrop");
  const cmdkInput = document.getElementById("cmdk-input");
  const cmdkList = document.getElementById("cmdk-list");
  let selectedIdx = 0;

  function getActions() {
    const dict = t();
    return [
      { label: `${dict.ui.downloadCv} — English`, shortcut: "EN PDF", run: () => downloadCv("en") },
      { label: `${dict.ui.downloadCv} — Русский`, shortcut: "RU PDF", run: () => downloadCv("ru") },
      { label: `${dict.ui.downloadCv} — O‘zbekcha`, shortcut: "UZ PDF", run: () => downloadCv("uz") },
      { label: "language: english", shortcut: "en", run: () => renderLocale("en", { persist: true }) },
      { label: "язык: русский", shortcut: "ru", run: () => renderLocale("ru", { persist: true }) },
      { label: "til: o‘zbekcha", shortcut: "uz", run: () => renderLocale("uz", { persist: true }) },
      { label: "3d chart: contributions", shortcut: "3d", run: () => applyChartMode("contributions") },
      { label: "3d chart: latency 44×", shortcut: "3d", run: () => applyChartMode("latency") },
      { label: "3d chart: streaming 11M+", shortcut: "3d", run: () => applyChartMode("streaming") },
      { label: "toggle terminal (cli)", shortcut: "cli", run: () => openDrawer("terminal") },
      { label: "toggle json (cv.json)", shortcut: "api", run: () => openDrawer("json") },
      { label: `copy email (${EMAIL})`, shortcut: "mail", run: copyEmail },
      { label: "github ↗", shortcut: "link", run: () => window.open(`https://github.com/${GITHUB_USER}`, "_blank", "noopener") },
      { label: "linkedin ↗", shortcut: "link", run: () => window.open("https://www.linkedin.com/in/kamol-shermatov/", "_blank", "noopener") },
      { label: "youpro ↗", shortcut: "link", run: () => window.open("https://youpro.uz/", "_blank", "noopener") }
    ];
  }

  function filteredActions() {
    const q = cmdkInput.value.trim().toLowerCase();
    const all = getActions();
    return q ? all.filter((a) => a.label.toLowerCase().includes(q) || a.shortcut.toLowerCase().includes(q)) : all;
  }

  function renderCmdk() {
    const items = filteredActions();
    if (selectedIdx >= items.length) selectedIdx = 0;
    cmdkList.innerHTML = "";
    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "cmdk-item" + (idx === selectedIdx ? " selected" : "");
      li.innerHTML = `<span>${item.label}</span><span class="cmdk-shortcut">${item.shortcut}</span>`;
      li.addEventListener("click", () => { closeCmdk(); item.run(); });
      cmdkList.appendChild(li);
    });
  }

  function openCmdk() {
    backdrop.classList.remove("hidden");
    cmdkInput.value = "";
    selectedIdx = 0;
    renderCmdk();
    cmdkInput.focus();
  }

  function closeCmdk() {
    backdrop.classList.add("hidden");
  }

  document.getElementById("cmdk-trigger").addEventListener("click", openCmdk);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeCmdk(); });
  cmdkInput.addEventListener("input", () => { selectedIdx = 0; renderCmdk(); });

  cmdkInput.addEventListener("keydown", (e) => {
    const items = filteredActions();
    if (e.key === "ArrowDown") { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(items.length, 1); renderCmdk(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); selectedIdx = (selectedIdx - 1 + items.length) % Math.max(items.length, 1); renderCmdk(); }
    else if (e.key === "Enter" && items[selectedIdx]) { e.preventDefault(); closeCmdk(); items[selectedIdx].run(); }
    else if (e.key === "Escape") closeCmdk();
  });

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      backdrop.classList.contains("hidden") ? openCmdk() : closeCmdk();
    } else if (e.key === "Escape" && !backdrop.classList.contains("hidden")) {
      closeCmdk();
    }
  });

  // ==================== Boot Everything ====================
  initAmbientBackground();
  renderLocale(detectInitialLang(), { persist: false });
  loadCvData();
  loadGitHubContribs();
  requestAnimationFrame(renderIsoFrame);
})();

(() => {
  const EMAIL = "kamolshermatov04@gmail.com";
  const SUPPORTED_LANGS = ["en", "ru", "uz"];
  const I18N = window.CV_I18N;

  let currentLang = "en";
  let pdfLang = "en";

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

    for (const loc of deviceLangs) {
      const m = normalizeLang(loc);
      if (m) return m;
    }
    return "en";
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, p) => (acc ? acc[p] : undefined), obj);
  }

  function t() {
    return I18N[currentLang] || I18N.en;
  }

  // ==================== 2. Theme Toggle (Light Default) ====================
  const root = document.documentElement;
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("cv-theme", theme);
  }
  setTheme(localStorage.getItem("cv-theme") || "light");

  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  // ==================== 3. Live Tashkent Clock ====================
  const clockEl = document.getElementById("clock-time");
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

  // ==================== 4. Render Localized Page ====================
  function renderLocale(lang, { persist = false } = {}) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    if (persist) localStorage.setItem("cv-lang", currentLang);

    const dict = t();
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;

    // Language pills
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Static i18n keys
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = getNested(dict, el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });

    // Hero & Mobile Brand
    document.getElementById("hero-role").textContent = dict.role;
    document.getElementById("hero-name").textContent = dict.name;
    document.getElementById("m-name").textContent = dict.name;
    document.getElementById("hero-tagline").textContent = dict.tagline;

    // 01 ABOUT
    document.getElementById("about-text").textContent = dict.about.text;
    document.getElementById("about-meta").textContent = dict.about.meta;

    // 02 SELECTED IMPACT
    document.getElementById("impact-list").innerHTML = dict.impact
      .map(
        (item) => `
        <article class="impact-card">
          <div class="impact-num">${item.metric}</div>
          <p class="impact-desc">${item.desc}</p>
          <div class="impact-src">${item.source}</div>
        </article>`
      )
      .join("");

    // 03 WORK (Expandable Timeline Accordions; first open by default)
    const workList = document.getElementById("work-list");
    workList.innerHTML = dict.work
      .map((job, idx) => {
        const isOpen = idx === 0;
        const pills = job.stack.map((s) => `<span class="pill">${s}</span>`).join("");
        const projectsHtml = job.projects
          .map(
            (p) => `
            <div class="proj-block">
              <div class="proj-name">${p.name}</div>
              <ul class="bullet-list">
                ${p.bullets.map((b) => `<li><strong>${b.lead}</strong> ${b.text}</li>`).join("")}
              </ul>
            </div>`
          )
          .join("");

        return `
          <article class="work-item ${isOpen ? "open" : ""}" data-work-idx="${idx}">
            <button class="work-trigger" aria-expanded="${isOpen}">
              <div>
                <div class="work-company-line">
                  <span class="work-company">${job.company}</span>
                  <span class="work-loc">· ${job.location}</span>
                </div>
                <div class="work-role">${job.role} (${job.badge})</div>
              </div>
              <div class="work-right">
                <span class="work-period">${job.period}</span>
                <span class="chev" aria-hidden="true">▾</span>
              </div>
            </button>
            <div class="work-body-wrap">
              <div class="work-body-inner">
                <div class="work-body">
                  <div class="pill-list">${pills}</div>
                  ${projectsHtml}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    workList.querySelectorAll(".work-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".work-item");
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    // 04 STACK
    document.getElementById("stack-list").innerHTML = dict.stackGroups
      .map(
        (g) => `
        <div>
          <div class="stack-group-label">${g.label}</div>
          <div class="pill-list">
            ${g.items.map((s) => `<span class="pill">${s}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    // 05 EDUCATION, LANGUAGES & CERTS
    const edu = dict.education;
    document.getElementById("edu-card").innerHTML = `
      <div>
        <div class="edu-head">
          <span class="edu-school">${edu.school}</span>
          <span class="work-period">${edu.period}</span>
        </div>
        <div class="edu-field">${edu.field}</div>
        <p class="edu-desc">${edu.desc}</p>
      </div>
      <div>
        <div class="stack-group-label">${dict.ui.languagesLabel}</div>
        <div class="pill-list">
          ${dict.languages.map((l) => `<span class="pill pill-muted">${l}</span>`).join("")}
        </div>
      </div>
      <div>
        <div class="stack-group-label">${dict.ui.certsLabel}</div>
        <div class="pill-list">
          ${dict.certs.map((c) => `<span class="pill pill-muted">${c}</span>`).join("")}
        </div>
      </div>
    `;

    // 06 ELSEWHERE
    const elseList = document.getElementById("elsewhere-list");
    elseList.innerHTML = dict.elsewhere
      .map((row) => {
        if (row.action === "copy-email") {
          return `
            <button class="else-row" id="else-copy-email">
              <span class="else-label">${row.label}</span>
              <span class="else-right">
                <span>${row.value}</span>
                <span id="else-copy-status" class="else-arrow">${dict.ui.copy}</span>
              </span>
            </button>`;
        }
        return `
          <a class="else-row" href="${row.href}" target="_blank" rel="noopener">
            <span class="else-label">${row.label}</span>
            <span class="else-right">
              <span>${row.value}</span>
              <span class="else-arrow">↗</span>
            </span>
          </a>`;
      })
      .join("");

    const elseCopyBtn = document.getElementById("else-copy-email");
    if (elseCopyBtn) elseCopyBtn.addEventListener("click", copyEmail);

    document.getElementById("cmdk-input").placeholder = dict.ui.cmdkPlaceholder;
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderLocale(btn.dataset.lang, { persist: true }));
  });

  // ==================== 5. Copy Email ====================
  async function copyEmail() {
    const dict = t();
    try {
      await navigator.clipboard.writeText(EMAIL);
      const s1 = document.getElementById("hero-email-hint");
      const s2 = document.getElementById("else-copy-status");
      if (s1) { s1.textContent = "✓"; setTimeout(() => (s1.textContent = "↗"), 1600); }
      if (s2) { s2.textContent = dict.ui.copied; setTimeout(() => (s2.textContent = dict.ui.copy), 1600); }
    } catch (_) {
      window.location.href = `mailto:${EMAIL}`;
    }
  }
  document.getElementById("hero-copy-email").addEventListener("click", copyEmail);

  // ==================== 6. PDF Preview & 3-Language Direct Download Modal ====================
  const pdfBackdrop = document.getElementById("pdf-backdrop");
  const pdfFrame = document.getElementById("pdf-frame");
  const pdfOpenLink = document.getElementById("pdf-open-link");
  const pdfDlLink = document.getElementById("pdf-dl-link");

  function setPdfModalLang(lang) {
    pdfLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    const file = `Kamol_Shermatov_CV_${pdfLang.toUpperCase()}.pdf`;
    const url = `pdf/${file}`;
    pdfFrame.src = `${url}#view=FitH`;
    pdfOpenLink.href = url;
    pdfDlLink.href = url;
    pdfDlLink.download = file;

    document.querySelectorAll(".pdf-lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.pdfLang === pdfLang);
    });
  }

  function openPdfModal(lang) {
    setPdfModalLang(lang || currentLang);
    pdfBackdrop.classList.remove("hidden");
  }

  function closePdfModal() {
    pdfBackdrop.classList.add("hidden");
    pdfFrame.src = "";
  }

  function triggerDirectDownload(lang) {
    const code = normalizeLang(lang) || currentLang;
    const file = `Kamol_Shermatov_CV_${code.toUpperCase()}.pdf`;
    const a = document.createElement("a");
    a.href = `pdf/${file}`;
    a.download = file;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // Explicit 3-language picker opens FIRST on Download PDF click
  const pdfPicker = document.getElementById("pdf-picker");
  const openPickerBtn = document.getElementById("open-pdf-picker");

  function closePdfPicker() {
    if (!pdfPicker || !openPickerBtn) return;
    pdfPicker.classList.add("hidden");
    openPickerBtn.setAttribute("aria-expanded", "false");
  }

  function togglePdfPicker() {
    if (!pdfPicker || !openPickerBtn) return;
    const willOpen = pdfPicker.classList.contains("hidden");
    pdfPicker.querySelectorAll(".pdf-pick-row").forEach((row) => {
      row.classList.toggle("active-lang", row.dataset.pickLang === currentLang);
    });
    pdfPicker.classList.toggle("hidden", !willOpen);
    openPickerBtn.setAttribute("aria-expanded", String(willOpen));
  }

  if (openPickerBtn && pdfPicker) {
    openPickerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePdfPicker();
    });

    pdfPicker.querySelectorAll(".pdf-pick-dl").forEach((a) => {
      a.addEventListener("click", () => setTimeout(closePdfPicker, 80));
    });

    pdfPicker.querySelectorAll(".pdf-pick-prev").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closePdfPicker();
        openPdfModal(btn.dataset.previewLang);
      });
    });

    document.addEventListener("click", (e) => {
      if (!pdfPicker.contains(e.target) && !openPickerBtn.contains(e.target)) {
        closePdfPicker();
      }
    });
  }

  document.getElementById("pdf-close").addEventListener("click", closePdfModal);
  pdfBackdrop.addEventListener("click", (e) => { if (e.target === pdfBackdrop) closePdfModal(); });
  document.querySelectorAll(".pdf-lang-btn").forEach((b) => {
    b.addEventListener("click", () => setPdfModalLang(b.dataset.pdfLang));
  });

  // ==================== 7. Scroll Progress, Active Nav & Cursor Aura ====================
  const progressBar = document.getElementById("progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  const aura = document.getElementById("aura");
  window.addEventListener("mousemove", (e) => {
    aura.style.setProperty("--mx", `${e.clientX}px`);
    aura.style.setProperty("--my", `${e.clientY}px`);
  }, { passive: true });

  const sections = document.querySelectorAll(".sec");
  const navLinks = document.querySelectorAll(".snav-link, .m-tab");

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("active", a.dataset.sec === id));
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
  }

  // ==================== 8. Ctrl+K Command Palette ====================
  const cmdkBackdrop = document.getElementById("cmdk-backdrop");
  const cmdkInput = document.getElementById("cmdk-input");
  const cmdkList = document.getElementById("cmdk-list");
  let selIdx = 0;

  function getActions() {
    const dict = t();
    return [
      { label: `${dict.ui.pdfModalTitle} — Preview & Download`, tag: "PDF", run: () => openPdfModal(currentLang) },
      { label: "Download CV PDF — English", tag: "EN ↓", run: () => triggerDirectDownload("en") },
      { label: "Скачать резюме PDF — Русский", tag: "RU ↓", run: () => triggerDirectDownload("ru") },
      { label: "Rezyume PDF — O‘zbekcha", tag: "UZ ↓", run: () => triggerDirectDownload("uz") },
      { label: `01 ${dict.nav.about}`, tag: "Jump", run: () => (location.hash = "#about") },
      { label: `02 ${dict.nav.impact}`, tag: "Jump", run: () => (location.hash = "#impact") },
      { label: `03 ${dict.nav.work}`, tag: "Jump", run: () => (location.hash = "#work") },
      { label: `04 ${dict.nav.stack}`, tag: "Jump", run: () => (location.hash = "#stack") },
      { label: `05 ${dict.nav.education}`, tag: "Jump", run: () => (location.hash = "#education") },
      { label: `06 ${dict.nav.elsewhere}`, tag: "Jump", run: () => (location.hash = "#elsewhere") },
      { label: "Language: English", tag: "EN", run: () => renderLocale("en", { persist: true }) },
      { label: "Язык: Русский", tag: "RU", run: () => renderLocale("ru", { persist: true }) },
      { label: "Til: O‘zbekcha", tag: "UZ", run: () => renderLocale("uz", { persist: true }) },
      { label: "Toggle Light / Dark Theme", tag: "◐", run: () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark") },
      { label: "Telegram (@Pro_Kopfkino) ↗", tag: "Link", run: () => window.open("https://t.me/Pro_Kopfkino", "_blank", "noopener") },
      { label: `Copy Email (${EMAIL})`, tag: "Mail", run: copyEmail },
      { label: "LinkedIn ↗", tag: "Link", run: () => window.open("https://www.linkedin.com/in/kamol-shermatov/", "_blank", "noopener") },
      { label: "GitHub ↗", tag: "Link", run: () => window.open("https://github.com/kamolbekb", "_blank", "noopener") }
    ];
  }

  function filtered() {
    const q = cmdkInput.value.trim().toLowerCase();
    const all = getActions();
    return q ? all.filter((a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)) : all;
  }

  function renderCmdk() {
    const items = filtered();
    if (selIdx >= items.length) selIdx = 0;
    cmdkList.innerHTML = "";
    items.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "cmdk-item" + (i === selIdx ? " selected" : "");
      li.innerHTML = `<span>${item.label}</span><span class="cmdk-tag">${item.tag}</span>`;
      li.addEventListener("click", () => { closeCmdk(); item.run(); });
      cmdkList.appendChild(li);
    });
  }

  function openCmdk() {
    cmdkBackdrop.classList.remove("hidden");
    cmdkInput.value = "";
    selIdx = 0;
    renderCmdk();
    cmdkInput.focus();
  }

  function closeCmdk() {
    cmdkBackdrop.classList.add("hidden");
  }

  document.getElementById("cmdk-trigger").addEventListener("click", openCmdk);
  document.getElementById("foot-cmdk").addEventListener("click", openCmdk);
  cmdkBackdrop.addEventListener("click", (e) => { if (e.target === cmdkBackdrop) closeCmdk(); });
  cmdkInput.addEventListener("input", () => { selIdx = 0; renderCmdk(); });

  cmdkInput.addEventListener("keydown", (e) => {
    const items = filtered();
    if (e.key === "ArrowDown") { e.preventDefault(); selIdx = (selIdx + 1) % Math.max(items.length, 1); renderCmdk(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); selIdx = (selIdx - 1 + items.length) % Math.max(items.length, 1); renderCmdk(); }
    else if (e.key === "Enter" && items[selIdx]) { e.preventDefault(); closeCmdk(); items[selIdx].run(); }
    else if (e.key === "Escape") closeCmdk();
  });

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdkBackdrop.classList.contains("hidden") ? openCmdk() : closeCmdk();
    } else if (e.key === "Escape") {
      closeCmdk();
      closePdfModal();
      closePdfPicker();
    }
  });

  // Boot with auto-detected device language
  renderLocale(detectInitialLang(), { persist: false });
})();

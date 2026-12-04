/* Figure Composer GitHub Pages — Live Releases Sync, Tabs, Lightbox & ZH/EN Toggle */
(function () {
  const REPO = "hihaoer/FigureComposer";
  const RELEASES_PAGE = `https://github.com/${REPO}/releases`;
  const FALLBACK_TAG = "v1.0.1";
  const FALLBACK_RELEASE_PAGE = `${RELEASES_PAGE}/tag/${FALLBACK_TAG}`;
  const LATEST_API = `https://api.github.com/repos/${REPO}/releases/latest`;
  const TAG_API = `https://api.github.com/repos/${REPO}/releases/tags/${FALLBACK_TAG}`;

  let currentLang = "zh";
  let liveRelease = {
    version: FALLBACK_TAG,
    downloadUrl: FALLBACK_RELEASE_PAGE,
    sizeText: "~47.5 MB",
    dateText: "2026-12-04",
  };

  // 1. Spotlight Tabs
  const tabs = document.querySelectorAll(".spot-tab");
  const panels = document.querySelectorAll(".spot-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      tabs.forEach((t) => t.classList.toggle("active", t === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === targetId));
    });
  });

  // 2. Screenshot Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 3. Bilingual Dictionary (ZH / EN)
  const EN = {
    "nav.features": "Workflow",
    "nav.capabilities": "Features",
    "nav.scenarios": "Use Cases",
    "nav.download": "Download",
    "nav.faq": "FAQ",
    "nav.download_cta": "Download",
    "hero.badge_offline": "100% Local & Offline · Zero Cloud Upload",
    "hero.badge_portable": "Windows 64-bit Portable EXE",
    "hero.title": "Scientific Multi-Panel Figures,<br />Unified Scales &amp; Vector Labels <span class=\"gradient-text\">in One Studio</span>",
    "hero.subtitle": "A native desktop figure workstation tailored for biomedical, microscopy (SEM/TEM), and simulation research. Calibrate real-world scales across photos, batch-export all specimen measurements to Excel, edit with Photoshop-style multi-layer cutout & Clone Stamp, compose Excel-like nested grids with LaTeX/Markdown math, and export 600 DPI publication-ready PNG/TIFF/SVG/PDF.",
    "hero.cta_primary": `Download for Windows (${liveRelease.version})`,
    "hero.cta_releases": "View All GitHub Releases",
    "hero.meta": "Windows 10 / 11 (64-bit) · Standalone Portable EXE (~47.5 MB) · No Python or runtime required",
    "spot.eyebrow": "Interactive Workflow",
    "spot.title": "Three Everyday Research Pain Points, Solved Natively",
    "spot.desc": "Switch tabs to preview real application screens (click any image to zoom fullscreen)",
    "spot.tab1": "1. Elastic Grids & Vector Labels",
    "spot.tab2": "2. Unified Scale & Batch Excel Measure",
    "spot.tab3": "3. Multi-Layer Cutout & Clone Stamp",
    "spot.p1_title": "Elastic Nested Grids + Excel-Style Text, Borders & Format Painter",
    "spot.p1_desc": "Drag-select to merge cells, recursively split sub-cells, double-click cells or textboxes for inline editing, paint styles across main grid & floating tables with Format Painter, apply Excel-style border presets, swap any two cells, and render pure vector LaTeX & Markdown math.",
    "spot.p1_li1": "Lossless px / mm switching at 600 DPI; custom export dimensions by percentage or aspect-locked width/height",
    "spot.p1_li2": "Physical rulers (cm/mm/μm/nm), colormaps, HD zoom insets (independent box/connector/zoom styling) & 16 scientific patterns",
    "spot.p1_li3": "PPT-style shape boolean ops, 4 gradient families, Ctrl+G grouping, and 6 publication export formats",
    "spot.p2_title": "Dual-Workflow Unified Scale + All-Image Measurement Export to Excel",
    "spot.p2_desc": "Choose between 1:1 Benchmark Image scale or Fixed Target Scale (e.g., 20 px/mm) across nm / μm / mm / cm, paired with an independent polyline & smooth Bézier curve length measurement studio.",
    "spot.p2_li1": "Independent 2-point straighten line (1→2) decoupled from ruler A→B for one-click vertical/horizontal alignment",
    "spot.p2_li2": "Measure curved specimens via Bézier arc-length integration and export all images' measurements into a single Excel (.xlsx) workbook",
    "spot.p2_li3": "Compact .fcproj stores lossless originals + calibration recipes with multi-core parallel reconstruction and one-click revert",
    "spot.p3_title": "Photoshop-Style Multi-Layer Smart Cutout, Fill & Clone Stamp",
    "spot.p3_desc": "Includes Colon/Tray physics model, Materials multi-target model, and General Organ model—now powered by non-destructive layers, selection color fill, eyedropper, 60fps Clone Stamp, and clickable history timeline.",
    "spot.p3_li1": "Unified yellow selection box with PPT-style edge midpoint handles, right-click add/delete anchor, and two-step independent undo",
    "spot.p3_li2": "Lag-free 2000% zoom anchor editing, batch anchor box-select deletion, open-stroke trim/patch, and Taubin smoothing",
    "spot.p3_li3": "Non-destructive storage inside .fcproj with layer visibility/opacity compositing and template-based cell-view batch export",
    "feat.eyebrow": "Full Feature Set",
    "feat.title": "Crafted for Every Detail of Journal Publication",
    "feat.c1_t": "Elastic Grids & Excel-Like Editing",
    "feat.c1_d": "Insert/delete rows & cols, merge & nested splits, double-click inline cell text, Format Painter, Excel border presets, resizable floating tables, and cell swapping.",
    "feat.c2_t": "Dual-Mode Scale & Excel Length Export",
    "feat.c2_d": "Benchmark 1:1 or Fixed Target scale workflows across nm–cm, 16-bit TIFF contrast stretching, curve arc-length measurement, and one-click all-image Excel (.xlsx) summary.",
    "feat.c3_t": "PS-Style Multi-Layer Cutout & Stamp",
    "feat.c3_d": "3 dedicated segmentation models, unified editable selection boxes with midpoint handles, fill layers, eyedropper, 60fps Clone Stamp, clickable history, and optional AI endpoint.",
    "feat.c4_t": "Auto Numbering & LaTeX / Markdown",
    "feat.c4_d": "Independent in-panel & outside auto-numbering with vertical alignment & cell exclusion, plus inline ^sup^ / ~sub~ / **bold** and pure vector LaTeX equations.",
    "feat.c5_t": "Rulers, Patterns & Custom Zoom Insets",
    "feat.c5_d": "Calibrated scale bars, custom-tick rulers, 7 colormaps, 4 PPT gradient families, 16 scientific hatch patterns, and independently styled HD zoom insets.",
    "feat.c6_t": "70% Smaller .fcproj & 6 Export Formats",
    "feat.c6_d": "5-layer lossless .fcproj compression (70%+ smaller) with multi-core parallel loading & autosave; export PNG/TIFF/JPEG/BMP/SVG/PDF at custom dimensions + local MCP AI.",
    "scn.eyebrow": "Research Use Cases",
    "scn.title": "Built Across Scientific Disciplines",
    "scn.s1_t": "Macro Animal Organs & Tissues",
    "scn.s1_d": "Mouse colons, tumors, hearts photographed with rulers: unify physical scale, straighten specimen axis, extract pure white background, measure curved lengths to Excel, and compose cleanly.",
    "scn.s2_t": "SEM / TEM Electron Microscopy",
    "scn.s2_d": "Native nm / μm calibration, 100% lossless pixel cropping, calibrated scale bars, and circular/rectangular high-res zoom callouts.",
    "scn.s3_t": "16-bit Fluorescence Microscopy",
    "scn.s3_d": "Direct 16-bit TIFF decoding with 0.1–99.9% percentile contrast stretch, dual-language labels, and automatic panel lettering.",
    "scn.s4_t": "FEA / CFD Simulation Fields",
    "scn.s4_d": "Standard Jet/Turbo/Viridis colorbars and vector LaTeX equations; exported SVGs remain 100% editable in Adobe Illustrator.",
    "trust.t1": "All raw research photos and .fcproj files stay strictly on your local computer—zero cloud uploads.",
    "trust.t2": "No Python environment or dependencies to install—download one standalone EXE and run immediately.",
    "trust.t3": "Open Help → About Figure Composer and click Check for Updates anytime to check GitHub Releases.",
    "dl.eyebrow": "Get Started",
    "dl.title": "Download Figure Composer for Windows",
    "dl.desc": "Download the standalone Windows 64-bit portable executable free via GitHub Releases.",
    "dl.k_ver": "Latest Version",
    "dl.k_sys": "Platform",
    "dl.k_size": "Package Size",
    "dl.k_date": "Release Date",
    "dl.btn_primary": `Download from GitHub Releases (${liveRelease.version})`,
    "dl.btn_repo": "Visit Repository / Feedback",
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "What if Windows SmartScreen warns on first launch?",
    "faq.a1": "Because this indie academic tool does not yet carry a commercial EV certificate, Windows SmartScreen may show a generic warning. Confirm you downloaded from <code>github.com/hihaoer/FigureComposer/releases</code>, then click \"More info\" → \"Run anyway\".",
    "faq.q2": "Is Figure Composer open source? Free for journal publications?",
    "faq.a2": "The source code is currently closed-source, while the compiled Windows application is free for researchers, students, and personal use. Figures you create belong 100% to you with zero watermarks.",
    "faq.q3": "How do I update to newer versions?",
    "faq.a3": "Open Help → About Figure Composer inside the app and click Check for Updates to query GitHub Releases and jump directly to the latest download.",
    "faq.q4": "How can I report bugs or suggest features?",
    "faq.a4": "Please open an issue on <a href=\"https://github.com/hihaoer/FigureComposer/issues\" target=\"_blank\" rel=\"noopener\">GitHub Issues</a> or email <a href=\"mailto:zhanghaocq@foxmail.com\">zhanghaocq@foxmail.com</a>.",
  };

  // Snapshot original ZH text from DOM
  const ZH = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    ZH[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  function syncReleaseUI() {
    const ver = liveRelease.version;
    const navVer = document.getElementById("nav-version");
    const heroVer = document.getElementById("hero-version-badge");
    const dlVer = document.getElementById("dl-version");
    const dlSize = document.getElementById("dl-size");
    const dlDate = document.getElementById("dl-date");
    const heroLbl = document.getElementById("hero-download-label");

    if (navVer) navVer.textContent = ver;
    if (heroVer) heroVer.textContent = currentLang === "zh" ? `最新版本 ${ver}` : `Latest ${ver}`;
    if (dlVer) dlVer.textContent = ver;
    if (dlSize) dlSize.textContent = currentLang === "zh" ? `${liveRelease.sizeText} (免安装单文件)` : `${liveRelease.sizeText} (Portable EXE)`;
    if (dlDate) dlDate.textContent = liveRelease.dateText;
    if (heroLbl) {
      heroLbl.textContent = currentLang === "zh" ? `免费下载 Windows 版 (${ver})` : `Download for Windows (${ver})`;
    }

    const dlPrimary = document.getElementById("dl-primary-btn");
    if (dlPrimary) {
      dlPrimary.textContent = currentLang === "zh" ? `前往 GitHub Releases 下载 (${ver})` : `Download from GitHub Releases (${ver})`;
    }

    ["nav-download-btn", "hero-download-btn", "dl-primary-btn"].forEach((id) => {
      const a = document.getElementById(id);
      if (a) a.href = liveRelease.downloadUrl;
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = lang === "en" ? EN : ZH;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
    const langBtn = document.getElementById("btn-lang");
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    syncReleaseUI();
  }

  const btnLang = document.getElementById("btn-lang");
  if (btnLang) {
    btnLang.addEventListener("click", () => applyLang(currentLang === "zh" ? "en" : "zh"));
  }

  // 4. Live GitHub Releases API fetch (try /latest first, fallback to /tags/v1.0.1, then static v1.0.1 release page)
  function applyReleasePayload(data) {
    if (!data || !data.tag_name) return false;
    liveRelease.version = data.tag_name.startsWith("v") ? data.tag_name : `v${data.tag_name}`;
    liveRelease.dateText = (data.published_at || "").slice(0, 10) || liveRelease.dateText;
    liveRelease.downloadUrl = data.html_url || FALLBACK_RELEASE_PAGE;
    if (Array.isArray(data.assets) && data.assets.length > 0) {
      const exe = data.assets.find((a) => /\.exe$/i.test(a.name || "")) || data.assets[0];
      if (exe && exe.browser_download_url) {
        liveRelease.downloadUrl = exe.browser_download_url;
        if (exe.size > 0) {
          liveRelease.sizeText = `${(exe.size / (1024 * 1024)).toFixed(1)} MB`;
        }
      }
    }
    syncReleaseUI();
    return true;
  }

  fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (applyReleasePayload(data)) return;
      return fetch(TAG_API, { headers: { Accept: "application/vnd.github+json" } })
        .then((r2) => (r2.ok ? r2.json() : null))
        .then((data2) => {
          if (!applyReleasePayload(data2)) syncReleaseUI();
        });
    })
    .catch(() => {
      syncReleaseUI();
    });
})();

/* Figure Composer GitHub Pages — Live Releases Sync, Tabs, Lightbox & ZH/EN Toggle */
(function () {
  const REPO = "hihaoer/FigureComposer";
  const RELEASES_PAGE = `https://github.com/${REPO}/releases`;
  const LATEST_API = `https://api.github.com/repos/${REPO}/releases/latest`;

  let currentLang = "zh";
  let liveRelease = {
    version: "v1.0.0",
    downloadUrl: RELEASES_PAGE,
    sizeText: "~49 MB",
    dateText: "2026-11-28",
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
    "hero.subtitle": "A native desktop figure workstation tailored for biomedical, microscopy (SEM/TEM), and simulation research. Calibrate real-world scales across photos, extract clean white-background specimens, compose nested grids with native LaTeX math, and export 600 DPI publication-ready PNG/TIFF/SVG/PDF.",
    "hero.cta_primary": `Download for Windows (${liveRelease.version})`,
    "hero.cta_releases": "View All GitHub Releases",
    "hero.meta": "Windows 10 / 11 (64-bit) · Standalone Portable EXE (~49 MB) · No Python or runtime required",
    "spot.eyebrow": "Interactive Workflow",
    "spot.title": "Three Everyday Research Pain Points, Solved Natively",
    "spot.desc": "Switch tabs to preview real application screens (click any image to zoom fullscreen)",
    "spot.tab1": "1. Elastic Grids & Vector Labels",
    "spot.tab2": "2. Unified Scale & Independent Straighten",
    "spot.tab3": "3. Smart Cutout & White Background",
    "spot.p1_title": "Elastic Nested Grids + 100% Native-Pixel Consistent Cropping",
    "spot.p1_desc": "Drag-select to merge cells, recursively split sub-cells to arbitrary depth, lock uniform display scaling across panels, and pair independent inside/outside auto-numbering with pure vector LaTeX equations.",
    "spot.p1_li1": "Lossless px / mm switching at 600 DPI with strict cross-panel scale fidelity",
    "spot.p1_li2": "Built-in physical rulers (cm/mm/μm/nm), colormaps (Jet/Turbo/Viridis) & HD zoom insets",
    "spot.p1_li3": "PPT-style shape boolean ops, per-anchor smooth curves, and 6 publication export formats",
    "spot.p2_title": "Multi-Photo Unified Physical Scale + Independent 2-Point Straightening",
    "spot.p2_desc": "Normalize photos captured at varying heights (mouse colons, hearts) or multi-magnification SEM/TEM images into a single px/mm or px/nm scale by marking ruler ticks A→B.",
    "spot.p2_li1": "Independent 2-point straighten line (1→2) decoupled from ruler A→B for one-click vertical/horizontal alignment",
    "spot.p2_li2": "Lossless original images & measurements saved inside .fcproj; reopen preserves all state, revert anytime, or switch benchmark to rescale all",
    "spot.p2_li3": "Deleting a benchmark image offers dropdown selection of any remaining calibrated photo with automatic batch rescaling",
    "spot.p3_title": "Smart Subject Cutout & Background Fill Built for Lab Specimens",
    "spot.p3_desc": "Includes a 6-step colon/tray physics model and general organ model with rectangle/polygon ROI selection to exclude tilted rulers and cold side shadows, producing silky white or transparent cutouts.",
    "spot.p3_li1": "Taubin volume-preserving contour smoothing + self-intersection-free Bézier splines",
    "spot.p3_li2": "2000% zoom anchor editing, open-stroke slice trim/patch, and proportional contour expansion",
    "spot.p3_li3": "Non-destructive storage with template-based batch export of cell views",
    "feat.eyebrow": "Full Feature Set",
    "feat.title": "Crafted for Every Detail of Journal Publication",
    "feat.c1_t": "Elastic Grids & Nested Splits",
    "feat.c1_d": "Insert/delete rows & columns, merge spans, recursive splits with optional 0 gap, proportional sibling resizing, and independent margins.",
    "feat.c2_t": "Unified Scale (Macro & SEM nm)",
    "feat.c2_d": "Full nm / μm / mm / cm support, 16-bit TIFF auto-contrast stretching, lossless original retention, and one-click re-benchmarking.",
    "feat.c3_t": "Smart Cutout & Clean Fill",
    "feat.c3_d": "Rect/polygon ROI, atomic brush undo, open-stroke slice/patch refinement, contour scale expansion, and optional external AI segmentation.",
    "feat.c4_t": "Auto Numbering & LaTeX Math",
    "feat.c4_d": "Independent in-panel & outside auto-numbering with cell exclusion, dual Latin/CJK fonts, and built-in vector LaTeX with 7 formula libraries.",
    "feat.c5_t": "Scale Bars, Colorbars & Zoom Insets",
    "feat.c5_d": "Calibrated scale bars, customizable rulers, 7 scientific colormap presets, HD native-pixel zoom insets, and shape boolean operations.",
    "feat.c6_t": "6 Export Formats & Local MCP AI",
    "feat.c6_d": "Single-file .fcproj archives; export PNG, LZW TIFF, JPEG, BMP, editable SVG, and vector PDF; includes optional local MCP AI bridge.",
    "scn.eyebrow": "Research Use Cases",
    "scn.title": "Built Across Scientific Disciplines",
    "scn.s1_t": "Macro Animal Organs & Tissues",
    "scn.s1_d": "Mouse colons, tumors, hearts photographed with rulers: unify physical scale, straighten specimen axis, extract pure white background, and compose cleanly.",
    "scn.s2_t": "SEM / TEM Electron Microscopy",
    "scn.s2_d": "Native nm / μm calibration, 100% lossless pixel cropping, calibrated scale bars, and circular/rectangular high-res zoom callouts.",
    "scn.s3_t": "16-bit Fluorescence Microscopy",
    "scn.s3_d": "Direct 16-bit TIFF decoding with 0.1–99.9% percentile contrast stretch, dual-language labels, and automatic panel lettering.",
    "scn.s4_t": "FEA / CFD Simulation Fields",
    "scn.s4_d": "Standard Jet/Turbo/Viridis colorbars and vector LaTeX equations; exported SVGs remain 100% editable in Adobe Illustrator.",
    "trust.t1": "All raw research photos and .fcproj files stay strictly on your local computer—zero cloud uploads.",
    "trust.t2": "No Python environment or dependencies to install—download one standalone EXE and run immediately.",
    "trust.t3": "Use Help → Check for Updates inside the app to check GitHub Releases anytime.",
    "dl.eyebrow": "Get Started",
    "dl.title": "Download Figure Composer for Windows",
    "dl.desc": "Distributed free for personal and academic research via GitHub Releases (currently closed-source).",
    "dl.k_ver": "Latest Version",
    "dl.k_sys": "Platform",
    "dl.k_size": "Package Size",
    "dl.k_date": "Release Date",
    "dl.btn_primary": "Download from GitHub Releases",
    "dl.btn_repo": "Visit Repository / Feedback",
    "faq.title": "Frequently Asked Questions",
    "faq.q1": "What if Windows SmartScreen warns on first launch?",
    "faq.a1": "Because this indie academic tool does not yet carry a commercial EV certificate, Windows SmartScreen may show a generic warning. Confirm you downloaded from <code>github.com/hihaoer/FigureComposer/releases</code>, then click \"More info\" → \"Run anyway\".",
    "faq.q2": "Is Figure Composer open source? Free for journal publications?",
    "faq.a2": "The source code is currently closed-source, while the compiled Windows application is free for researchers, students, and personal use. Figures you create belong 100% to you with zero watermarks.",
    "faq.q3": "How do I update to newer versions?",
    "faq.a3": "Open Help → Check for Updates (or click Check for Updates in the About dialog) inside the app to check GitHub Releases and jump directly to the latest download.",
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

  // 4. Live GitHub Releases API fetch (graceful fallback if no release yet or offline)
  fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.tag_name) return;
      liveRelease.version = data.tag_name.startsWith("v") ? data.tag_name : `v${data.tag_name}`;
      liveRelease.dateText = (data.published_at || "").slice(0, 10) || liveRelease.dateText;
      liveRelease.downloadUrl = data.html_url || RELEASES_PAGE;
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
    })
    .catch(() => {
      syncReleaseUI();
    });
})();

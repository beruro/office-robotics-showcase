(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const THEME_STORAGE_KEY = "or_showcase_theme";
  const HOVER_PREVIEW_DELAY_MS = 150;
  const BENTO_HOVER_INTENT_MS = 110;
  const MAX_INLINE_VIDEOS = 4;

  const DEFAULT_DOMAINS = [
    { id: "all", label: "全部任务", shortLabel: "全部", icon: "grid" },
    { id: "featured", label: "精选实拍对照", shortLabel: "精选对照", icon: "spark", isFeaturedFilter: true },
    { id: "workstation", label: "办公与文具", shortLabel: "办公文具", icon: "desk" },
    { id: "pantry", label: "茶水与厨房", shortLabel: "茶水厨房", icon: "cup" },
    { id: "it", label: "机房与硬件", shortLabel: "机房硬件", icon: "cpu" },
    { id: "copyroom", label: "打印与会议", shortLabel: "打印会议", icon: "printer" },
    { id: "dexterous", label: "通用双臂工具", shortLabel: "通用双臂", icon: "arm" }
  ];

  const STATUS_META = {
    latest: { label: "最新精选", cls: "latest" },
    open: { label: "待合 PR", cls: "open" },
    merged: { label: "已合主干", cls: "merged" }
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    data: null,
    activeDomain: "all",
    activeStatus: "all",      // "all" | "latest" | "open" | "merged"
    searchQuery: "",
    viewMode: "grid",         // "grid" | "modules" | "featured"
    lastBrowseViewMode: "grid",
    gridCols: 3,              // 3 | 4
    spotlightDismissed: false,
    activeBentoSuiteId: null,
    collapsedModules: Object.create(null),
    playbackRate: 1,          // 0.5 | 1 | 1.5 | 2
    cinemaPlayMode: "loop",   // "loop" | "auto"
    userSetPlayMode: false,
    isComposing: false,
    inlineEntries: [],
    pendingTimers: [],
    gridCleanups: [],
    inlineObserver: null,
    theater: {
      isOpen: false,
      items: [],
      index: 0,
      contextLabel: "",
      openerEl: null
    },
    lightbox: {
      isOpen: false,
      items: [],
      index: 0,
      openerEl: null
    }
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroMetaNote: document.getElementById("hero-meta-note"),
    btnThemeToggle: document.getElementById("btn-theme-toggle"),
    btnHeroCinema: document.getElementById("btn-hero-cinema"),
    btnHeroFeatured: document.getElementById("btn-hero-featured"),
    btnHeroFeaturedLabel: document.getElementById("btn-hero-featured-label"),
    kpiGrid: document.getElementById("kpi-grid"),

    controlBar: document.getElementById("control-bar"),
    domainFilters: document.getElementById("domain-filters"),
    viewModeSwitch: document.getElementById("view-mode-switch"),
    searchInput: document.getElementById("search-input"),
    searchKbd: document.getElementById("search-kbd"),
    searchClear: document.getElementById("search-clear"),
    statusFilters: document.getElementById("status-filters"),
    resultCountPill: document.getElementById("result-count-pill"),
    gridColsControl: document.getElementById("grid-cols-control"),
    gridColsGroup: document.getElementById("grid-cols-group"),
    btnCinemaFiltered: document.getElementById("btn-cinema-filtered"),

    showcaseRoot: document.getElementById("showcase-root"),
    footerBrand: document.getElementById("footer-brand"),
    fabBackTop: document.getElementById("fab-back-top"),

    // Theater Modal
    theaterModal: document.getElementById("theater-modal"),
    theaterPanel: document.getElementById("theater-panel"),
    theaterDomainBadge: document.getElementById("theater-domain-badge"),
    theaterStatusBadge: document.getElementById("theater-status-badge"),
    theaterCodeBadge: document.getElementById("theater-code-badge"),
    theaterTitle: document.getElementById("theater-title"),
    theaterCounter: document.getElementById("theater-counter"),
    theaterClose: document.getElementById("theater-close"),
    theaterVideo: document.getElementById("theater-video"),
    theaterPrev: document.getElementById("theater-prev"),
    theaterNext: document.getElementById("theater-next"),
    theaterPrevBtn: document.getElementById("theater-prev-btn"),
    theaterNextBtn: document.getElementById("theater-next-btn"),
    theaterModuleLine: document.getElementById("theater-module-line"),
    theaterSummary: document.getElementById("theater-summary"),
    theaterBadges: document.getElementById("theater-badges"),
    theaterTechMeta: document.getElementById("theater-tech-meta"),
    theaterSpeedGroup: document.getElementById("theater-speed-group"),
    theaterPlaymodeGroup: document.getElementById("theater-playmode-group"),
    theaterQueueCount: document.getElementById("theater-queue-count"),
    theaterQueueContext: document.getElementById("theater-queue-context"),
    theaterQueueList: document.getElementById("theater-queue-list"),

    // Lightbox Modal
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxPanel: document.getElementById("lightbox-panel"),
    lightboxTag: document.getElementById("lightbox-tag"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxThumbs: document.getElementById("lightbox-thumbs")
  };

  /* ------------------------------------------------------------------------
     Safe DOM & SVG Icon Helpers (Zero External Dependencies)
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function createSvg(viewBox, shapes, className) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);

    shapes.forEach(function (spec) {
      const child = document.createElementNS(SVG_NS, spec.tag || "path");
      Object.keys(spec).forEach(function (key) {
        if (key !== "tag") child.setAttribute(key, spec[key]);
      });
      svg.appendChild(child);
    });
    return svg;
  }

  function iconPlay() {
    return createSvg(
      "0 0 16 16",
      [{ d: "M4.5 2.9a.7.7 0 0 1 1.07-.6l7.6 4.95a.7.7 0 0 1 0 1.2l-7.6 4.95a.7.7 0 0 1-1.07-.6V2.9Z", fill: "currentColor" }],
      "icon"
    );
  }

  function iconClose() {
    return createSvg(
      "0 0 16 16",
      [{ d: "M4.2 4.2 11.8 11.8M11.8 4.2 4.2 11.8", stroke: "currentColor", "stroke-width": "1.55", "stroke-linecap": "round" }],
      "icon"
    );
  }

  function iconZoom() {
    return createSvg(
      "0 0 16 16",
      [
        { tag: "circle", cx: "7.2", cy: "7.2", r: "4.6", stroke: "currentColor", "stroke-width": "1.45" },
        { d: "M10.7 10.7 13.8 13.8", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" },
        { d: "M7.2 5.2v4M5.2 7.2h4", stroke: "currentColor", "stroke-width": "1.35", "stroke-linecap": "round" }
      ],
      "icon"
    );
  }

  function iconArrowRight() {
    return createSvg(
      "0 0 20 20",
      [
        { d: "M4 10h11.5", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round" },
        { d: "M11.2 5.5 15.8 10l-4.6 4.5", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }
      ],
      "icon"
    );
  }

  function iconCheck() {
    return createSvg(
      "0 0 16 16",
      [
        { tag: "circle", cx: "8", cy: "8", r: "6.4", stroke: "currentColor", "stroke-width": "1.35" },
        { d: "M5.3 8.1 7.1 9.9 10.8 6.1", stroke: "currentColor", "stroke-width": "1.45", "stroke-linecap": "round", "stroke-linejoin": "round" }
      ],
      "highlights-list__icon"
    );
  }

  function iconChevronDown() {
    return createSvg(
      "0 0 16 16",
      [{ d: "M4.2 6.2 8 10l3.8-3.8", stroke: "currentColor", "stroke-width": "1.55", "stroke-linecap": "round", "stroke-linejoin": "round" }],
      "icon"
    );
  }

  function iconSearch() {
    return createSvg(
      "0 0 16 16",
      [
        { tag: "circle", cx: "7.2", cy: "7.2", r: "4.8", stroke: "currentColor", "stroke-width": "1.45" },
        { d: "M10.8 10.8 14 14", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }
      ],
      "icon"
    );
  }

  function iconSpark() {
    return createSvg(
      "0 0 16 16",
      [{ d: "M8 1.6 9.6 5.9 13.9 7.5 9.6 9.1 8 13.4 6.4 9.1 2.1 7.5 6.4 5.9 8 1.6Z", stroke: "currentColor", "stroke-width": "1.35", "stroke-linejoin": "round" }],
      "icon"
    );
  }

  function iconForDomain(name) {
    switch (name) {
      case "spark":
        return iconSpark();
      case "desk":
        return createSvg(
          "0 0 16 16",
          [
            { tag: "rect", x: "2.2", y: "2.6", width: "11.6", height: "7.6", rx: "1.3", stroke: "currentColor", "stroke-width": "1.35" },
            { d: "M5.5 13.4h5M8 10.2v3.2", stroke: "currentColor", "stroke-width": "1.35", "stroke-linecap": "round" }
          ],
          "icon"
        );
      case "cup":
        return createSvg(
          "0 0 16 16",
          [
            { d: "M3 5.2h7.6v4.6a3.4 3.4 0 0 1-3.4 3.4h-.8A3.4 3.4 0 0 1 3 9.8V5.2Z", stroke: "currentColor", "stroke-width": "1.35", "stroke-linejoin": "round" },
            { d: "M10.6 6.2h1.5a1.7 1.7 0 0 1 0 3.4h-1.5", stroke: "currentColor", "stroke-width": "1.35" },
            { d: "M5.4 2.4v1.4M8.2 2.4v1.4", stroke: "currentColor", "stroke-width": "1.3", "stroke-linecap": "round" }
          ],
          "icon"
        );
      case "cpu":
        return createSvg(
          "0 0 16 16",
          [
            { tag: "rect", x: "4.2", y: "4.2", width: "7.6", height: "7.6", rx: "1.3", stroke: "currentColor", "stroke-width": "1.35" },
            { d: "M6.5 2v2.2M9.5 2v2.2M6.5 11.8V14M9.5 11.8V14M2 6.5h2.2M2 9.5h2.2M11.8 6.5H14M11.8 9.5H14", stroke: "currentColor", "stroke-width": "1.3", "stroke-linecap": "round" }
          ],
          "icon"
        );
      case "printer":
        return createSvg(
          "0 0 16 16",
          [
            { d: "M4.5 5.4V2.6h7v2.8", stroke: "currentColor", "stroke-width": "1.35", "stroke-linejoin": "round" },
            { d: "M4.5 11H3a1.4 1.4 0 0 1-1.4-1.4V6.8A1.4 1.4 0 0 1 3 5.4h10a1.4 1.4 0 0 1 1.4 1.4v2.8A1.4 1.4 0 0 1 13 11h-1.5", stroke: "currentColor", "stroke-width": "1.35" },
            { tag: "rect", x: "4.5", y: "9.2", width: "7", height: "4.2", rx: "0.8", stroke: "currentColor", "stroke-width": "1.35" }
          ],
          "icon"
        );
      case "arm":
        return createSvg(
          "0 0 16 16",
          [
            { d: "M2.8 13.2h6.4", stroke: "currentColor", "stroke-width": "1.4", "stroke-linecap": "round" },
            { d: "M5.2 13.2 7 8.4l4.2-3.4", stroke: "currentColor", "stroke-width": "1.4", "stroke-linecap": "round", "stroke-linejoin": "round" },
            { tag: "circle", cx: "7", cy: "8.4", r: "1.3", fill: "currentColor" },
            { d: "M11.2 5 13.4 3.6M11.2 5l2.2 1.8", stroke: "currentColor", "stroke-width": "1.35", "stroke-linecap": "round" }
          ],
          "icon"
        );
      case "grid":
      default:
        return createSvg(
          "0 0 16 16",
          [
            { tag: "rect", x: "2.1", y: "2.1", width: "4.9", height: "4.9", rx: "1.1", stroke: "currentColor", "stroke-width": "1.35" },
            { tag: "rect", x: "9", y: "2.1", width: "4.9", height: "4.9", rx: "1.1", stroke: "currentColor", "stroke-width": "1.35" },
            { tag: "rect", x: "2.1", y: "9", width: "4.9", height: "4.9", rx: "1.1", stroke: "currentColor", "stroke-width": "1.35" },
            { tag: "rect", x: "9", y: "9", width: "4.9", height: "4.9", rx: "1.1", stroke: "currentColor", "stroke-width": "1.35" }
          ],
          "icon"
        );
    }
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (`#btn-theme-toggle`)
     ------------------------------------------------------------------------ */
  function getCurrentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "light" || attr === "dark" ? attr : "dark";
  }

  function applyTheme(nextTheme, persist) {
    const theme = nextTheme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (dom.btnThemeToggle) {
      dom.btnThemeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "切换为浅色画廊主题" : "切换为暗色放映室主题"
      );
    }
    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (_err) {
        // Ignore private browsing / file:// storage restrictions
      }
    }
  }

  function toggleTheme() {
    const curr = getCurrentTheme();
    applyTheme(curr === "dark" ? "light" : "dark", true);
  }

  /* ------------------------------------------------------------------------
     Formatting & Classification Helpers
     ------------------------------------------------------------------------ */
  function formatDuration(sec) {
    if (typeof sec !== "number" || !Number.isFinite(sec) || sec <= 0) return "";
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = Math.round(sec % 60);
      return m + ":" + (s < 10 ? "0" : "") + s;
    }
    return sec.toFixed(1).replace(/\.0$/, "") + "s";
  }

  function formatSize(mb) {
    if (typeof mb !== "number" || !Number.isFinite(mb) || mb <= 0) return "";
    return mb >= 10 ? mb.toFixed(1) + " MB" : mb.toFixed(2).replace(/\.?0+$/, "") + " MB";
  }

  function isVerifiedText(text) {
    if (!text) return false;
    return /(1\/1|7\/7|100%|reward|pass|verified|0\s*collisions|spill\s*0\.0|全拒|成功|通过|达标|零穿透|0\s*穿透|零误触|无穿透|无碰撞|完好|最新精选|✓|✅)/i.test(
      String(text)
    );
  }

  function normalizeStatus(status) {
    if (status === "latest" || status === "open" || status === "merged") return status;
    return "merged";
  }

  function getStatusLabel(status, prLabel, prNumber) {
    if (prLabel) return String(prLabel);
    if (prNumber !== null && prNumber !== undefined && prNumber !== "") {
      return "PR #" + prNumber;
    }
    const meta = STATUS_META[normalizeStatus(status)];
    return meta ? meta.label : "已合主干";
  }

  function configurePlaysInline(videoEl) {
    videoEl.playsInline = true;
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("webkit-playsinline", "");
    videoEl.setAttribute("x5-playsinline", "true");
    videoEl.setAttribute("x5-video-player-type", "h5");
  }

  /* ------------------------------------------------------------------------
     Data Normalization (v2 Native + Graceful v1 Suites Fallback)
     ------------------------------------------------------------------------ */
  function normalizeShowcaseData(raw) {
    const domains =
      Array.isArray(raw.domains) && raw.domains.length > 0
        ? raw.domains.slice()
        : DEFAULT_DOMAINS.slice();

    const domainById = Object.create(null);
    domains.forEach(function (d) {
      if (d && d.id) domainById[d.id] = d;
    });

    let featuredSuites = Array.isArray(raw.featuredSuites) ? raw.featuredSuites.slice() : [];
    let modules = Array.isArray(raw.modules) ? raw.modules.slice() : [];
    let videos = Array.isArray(raw.videos) ? raw.videos.slice() : [];

    // Graceful v1 fallback when data.js only has `suites` and not yet v2 `videos`
    if (videos.length === 0 && Array.isArray(raw.suites) && raw.suites.length > 0) {
      featuredSuites = [];
      modules = [];
      videos = [];

      raw.suites.forEach(function (suite, sIdx) {
        const modId = suite.slug || suite.id || "suite-" + (sIdx + 1);
        const inferredDomain = suite.id === "oil" ? "pantry" : "workstation";
        const suiteVids = Array.isArray(suite.videos) ? suite.videos : [];
        const videoIds = [];

        suiteVids.forEach(function (v, vIdx) {
          const vidId = v.id || modId + "_" + (vIdx + 1);
          videoIds.push(vidId);
          videos.push({
            id: vidId,
            code: v.code || String(videos.length + 1).padStart(2, "0"),
            moduleId: modId,
            moduleName: suite.name || modId,
            caseName: v.caseName || "",
            title: v.title || v.caseName || "仿真演示",
            summary: v.summary || "",
            domain: v.domain || inferredDomain,
            status: v.status || "latest",
            prNumber: v.prNumber !== undefined ? v.prNumber : null,
            prLabel: v.prLabel || "最新精选",
            featured: true,
            src: v.src || "",
            poster: v.poster || "",
            durationSec: v.durationSec || 0,
            sizeMB: v.sizeMB || 0,
            resolution: v.resolution || "",
            badges: Array.isArray(v.badges) ? v.badges : [],
            tags: Array.isArray(v.tags) ? v.tags : []
          });
        });

        featuredSuites.push({
          id: suite.id || modId,
          index: suite.index || String(sIdx + 1).padStart(2, "0"),
          name: suite.name || modId,
          slug: suite.slug || modId,
          tagline: suite.tagline || "",
          description: suite.description || "",
          refLabelZh: suite.refLabelZh || "",
          refLabelEn: suite.refLabelEn || "",
          connectorLabel: suite.connectorLabel || "",
          refImage: suite.refImage || "",
          refCaption: suite.refCaption || "",
          heroImage: suite.heroImage || "",
          heroCaption: suite.heroCaption || "",
          highlights: Array.isArray(suite.highlights) ? suite.highlights : [],
          metrics: Array.isArray(suite.metrics) ? suite.metrics : [],
          gallery: Array.isArray(suite.gallery) ? suite.gallery : [],
          videoIds: videoIds
        });

        modules.push({
          id: modId,
          name: suite.name || modId,
          tagline: suite.tagline || "",
          domain: inferredDomain,
          status: "latest",
          prNumber: null,
          prLabel: "最新精选",
          featured: true
        });
      });
    }

    const moduleById = Object.create(null);
    modules.forEach(function (m) {
      if (m && m.id) moduleById[m.id] = m;
    });

    const featuredSuiteBySlug = Object.create(null);
    const featuredSuiteById = Object.create(null);
    featuredSuites.forEach(function (fs) {
      if (!fs) return;
      if (fs.slug) featuredSuiteBySlug[fs.slug] = fs;
      if (fs.moduleId) featuredSuiteBySlug[fs.moduleId] = fs;
      if (fs.id) featuredSuiteById[fs.id] = fs;
    });

    const videoById = Object.create(null);
    const normalizedVideos = videos.map(function (v, idx) {
      const mod = (v.moduleId && moduleById[v.moduleId]) || null;
      const domainId = v.domain || (mod && mod.domain) || "workstation";
      const domainObj = domainById[domainId] || null;
      const status = normalizeStatus(v.status || (mod && mod.status));
      const prNumber = v.prNumber !== undefined ? v.prNumber : (mod ? mod.prNumber : null);
      const prLabel = getStatusLabel(status, v.prLabel || (mod && mod.prLabel), prNumber);
      const featured = Boolean(v.featured || (mod && mod.featured));
      const badges = Array.isArray(v.badges) ? v.badges.filter(Boolean) : [];
      const tags = Array.isArray(v.tags) ? v.tags.filter(Boolean) : [];
      const rawGallery =
        Array.isArray(v.gallery) && v.gallery.length > 0
          ? v.gallery
          : mod && Array.isArray(mod.gallery)
          ? mod.gallery
          : [];
      const gallery = rawGallery.filter(function (g) {
        return g && g.src;
      });

      const searchParts = [
        v.code || "",
        v.title || "",
        v.summary || "",
        v.moduleName || (mod && mod.name) || "",
        v.moduleId || "",
        v.caseName || "",
        prLabel,
        STATUS_META[status] ? STATUS_META[status].label : "",
        domainObj ? (domainObj.label || "") + " " + (domainObj.shortLabel || "") : "",
        badges.join(" "),
        tags.join(" ")
      ];
      if (prNumber !== null && prNumber !== undefined && prNumber !== "") {
        searchParts.push("#" + prNumber, "pr" + prNumber, "pr #" + prNumber, String(prNumber));
      }

      const item = {
        id: v.id || "vid_" + (idx + 1),
        code: v.code || String(idx + 1).padStart(2, "0"),
        moduleId: v.moduleId || (mod && mod.id) || "misc",
        moduleName: v.moduleName || (mod && mod.name) || v.moduleId || "仿真任务",
        caseName: v.caseName || "",
        title: v.title || v.caseName || "仿真演示",
        summary: v.summary || "",
        domain: domainId,
        status: status,
        prNumber: prNumber,
        prLabel: prLabel,
        featured: featured,
        src: v.src || "",
        poster: v.poster || "",
        durationSec: typeof v.durationSec === "number" ? v.durationSec : 0,
        sizeMB: typeof v.sizeMB === "number" ? v.sizeMB : 0,
        resolution: v.resolution || "",
        badges: badges,
        tags: tags,
        gallery: gallery,
        _searchText: searchParts.join(" ").toLowerCase()
      };

      videoById[item.id] = item;
      return item;
    });

    return {
      title: raw.title || "Office Robotics · 双臂具身操作仿真展厅",
      subtitle: raw.subtitle || "",
      stats: Array.isArray(raw.stats) ? raw.stats : [],
      domains: domains,
      domainById: domainById,
      featuredSuites: featuredSuites,
      featuredSuiteBySlug: featuredSuiteBySlug,
      featuredSuiteById: featuredSuiteById,
      modules: modules,
      moduleById: moduleById,
      videos: normalizedVideos,
      videoById: videoById
    };
  }

  /* ------------------------------------------------------------------------
     Filtering, Grouping & Playlist Computation
     ------------------------------------------------------------------------ */
  function getDomainCount(domainObj) {
    if (!state.data || !domainObj) return 0;
    const all = state.data.videos;
    if (domainObj.id === "all") return all.length;
    if (domainObj.isFeaturedFilter || domainObj.id === "featured") {
      let c = 0;
      for (let i = 0; i < all.length; i += 1) {
        if (all[i].featured) c += 1;
      }
      return c;
    }
    let count = 0;
    for (let i = 0; i < all.length; i += 1) {
      if (all[i].domain === domainObj.id) count += 1;
    }
    return count;
  }

  function getFeaturedVideos() {
    if (!state.data) return [];
    const ordered = [];
    const seen = Object.create(null);

    state.data.featuredSuites.forEach(function (suite) {
      const ids = Array.isArray(suite.videoIds) ? suite.videoIds : [];
      ids.forEach(function (id) {
        const v = state.data.videoById[id];
        if (v && !seen[v.id]) {
          seen[v.id] = true;
          ordered.push(v);
        }
      });
    });

    state.data.videos.forEach(function (v) {
      if (v.featured && !seen[v.id]) {
        seen[v.id] = true;
        ordered.push(v);
      }
    });

    return ordered;
  }

  function getSuiteVideos(suite) {
    if (!state.data || !suite) return [];
    const list = [];
    const ids = Array.isArray(suite.videoIds) ? suite.videoIds : [];
    ids.forEach(function (id) {
      const v = state.data.videoById[id];
      if (v) list.push(v);
    });
    if (list.length === 0 && suite.slug) {
      state.data.videos.forEach(function (v) {
        if (v.moduleId === suite.slug) list.push(v);
      });
    }
    return list;
  }

  function getFilteredVideos() {
    if (!state.data) return [];
    const domainObj = state.data.domainById[state.activeDomain] || null;
    const isFeaturedDomain =
      state.activeDomain === "featured" || Boolean(domainObj && domainObj.isFeaturedFilter);
    const tokens = state.searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return state.data.videos.filter(function (v) {
      if (state.activeDomain !== "all") {
        if (isFeaturedDomain) {
          if (!v.featured) return false;
        } else if (v.domain !== state.activeDomain) {
          return false;
        }
      }

      if (state.activeStatus !== "all" && v.status !== state.activeStatus) {
        return false;
      }

      if (tokens.length > 0) {
        for (let i = 0; i < tokens.length; i += 1) {
          if (v._searchText.indexOf(tokens[i]) === -1) return false;
        }
      }
      return true;
    });
  }

  function groupVideosByModule(videos) {
    const groupsMap = Object.create(null);
    const orderedIds = [];

    if (state.data && Array.isArray(state.data.modules)) {
      state.data.modules.forEach(function (m) {
        if (m && m.id && !groupsMap[m.id]) {
          groupsMap[m.id] = { module: m, videos: [] };
          orderedIds.push(m.id);
        }
      });
    }

    videos.forEach(function (v) {
      const mid = v.moduleId || "misc";
      if (!groupsMap[mid]) {
        groupsMap[mid] = {
          module: {
            id: mid,
            name: v.moduleName || mid,
            tagline: "",
            domain: v.domain,
            status: v.status,
            prNumber: v.prNumber,
            prLabel: v.prLabel,
            featured: v.featured
          },
          videos: []
        };
        orderedIds.push(mid);
      }
      groupsMap[mid].videos.push(v);
    });

    const result = [];
    orderedIds.forEach(function (id) {
      if (groupsMap[id].videos.length > 0) {
        result.push(groupsMap[id]);
      }
    });
    return result;
  }

  function buildFilterContextLabel() {
    if (!state.data) return "全部任务";
    if (state.viewMode === "featured") {
      return "精选实拍对照（" + state.data.featuredSuites.length + " 组核心任务）";
    }
    const parts = [];
    if (state.activeDomain !== "all") {
      const d = state.data.domainById[state.activeDomain];
      parts.push(d ? d.label || d.shortLabel : state.activeDomain);
    }
    if (state.activeStatus !== "all" && STATUS_META[state.activeStatus]) {
      parts.push(STATUS_META[state.activeStatus].label);
    }
    if (state.searchQuery.trim()) {
      parts.push("“" + state.searchQuery.trim() + "”");
    }
    return parts.length > 0 ? parts.join(" · ") : "全部 " + state.data.videos.length + " 段任务";
  }

  /* ------------------------------------------------------------------------
     Inline Video, Hover Preview & Bento Lifecycle + Proximity Spotlight
     ------------------------------------------------------------------------ */
  function registerTimer(timerId) {
    if (timerId) state.pendingTimers.push(timerId);
    return timerId;
  }

  function clearPendingTimers() {
    while (state.pendingTimers.length > 0) {
      window.clearTimeout(state.pendingTimers.pop());
    }
  }

  function ensureInlineObserver() {
    if (state.inlineObserver || typeof window.IntersectionObserver !== "function") {
      return state.inlineObserver;
    }
    state.inlineObserver = new window.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const vid = entry.target;
          if (!vid) return;

          const tracked = state.inlineEntries.find(function (item) {
            return item && item.videoEl === vid;
          });

          if (!entry.isIntersecting) {
            if (tracked && tracked.kind === "hover" && typeof tracked.restore === "function") {
              tracked.restore();
              return;
            }
            if (typeof vid.pause === "function" && !vid.paused) {
              vid.pause();
            }
          } else if (
            tracked &&
            tracked.autoResume &&
            !state.theater.isOpen &&
            !state.lightbox.isOpen &&
            vid.paused &&
            vid.getAttribute("src")
          ) {
            const p = vid.play();
            if (p && typeof p.catch === "function") {
              p.catch(function () {});
            }
          }
        });
      },
      { threshold: 0.15 }
    );
    return state.inlineObserver;
  }

  function teardownHoverEntries() {
    const copy = state.inlineEntries.slice();
    copy.forEach(function (item) {
      if (item && item.kind === "hover" && typeof item.restore === "function") {
        item.restore();
      }
    });
  }

  function pauseAllInlineVideos() {
    clearPendingTimers();
    teardownHoverEntries();
    state.inlineEntries.forEach(function (item) {
      if (item && item.videoEl && !item.videoEl.paused) {
        item.videoEl.pause();
      }
    });
  }

  function resumeAmbientInlineVideosIfVisible() {
    if (state.theater.isOpen || state.lightbox.isOpen) return;
    state.inlineEntries.forEach(function (item) {
      if (!item || !item.autoResume || !item.videoEl || !item.videoEl.isConnected) return;
      const rect = item.videoEl.getBoundingClientRect();
      const inView = rect.bottom > 40 && rect.top < window.innerHeight - 40;
      if (inView && item.videoEl.paused && item.videoEl.getAttribute("src")) {
        const p = item.videoEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
      }
    });
  }

  function cleanupAllInlineVideos() {
    clearPendingTimers();

    while (state.gridCleanups.length > 0) {
      const fn = state.gridCleanups.pop();
      if (typeof fn === "function") fn();
    }

    const copy = state.inlineEntries.slice();
    copy.forEach(function (item) {
      if (item && typeof item.restore === "function") {
        item.restore();
      }
    });
    state.inlineEntries = [];
  }

  function releaseVideoDecoder(videoEl) {
    if (!videoEl) return;
    if (state.inlineObserver) {
      try {
        state.inlineObserver.unobserve(videoEl);
      } catch (_e) {
        // Ignore
      }
    }
    try {
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.load();
    } catch (_e) {
      // Ignore
    }
  }

  function applyVideoPlaybackRate(videoEl) {
    if (!videoEl) return;
    videoEl.defaultPlaybackRate = state.playbackRate;
    try {
      videoEl.playbackRate = state.playbackRate;
    } catch (_err) {
      // Ignore pre-metadata playbackRate exception
    }
  }

  /* Linear 1.5px Proximity Cross-Card Spotlight (`--mx`, `--my`) */
  function attachGridProximitySpotlight(gridEl) {
    if (!gridEl) return;
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    function updateCards() {
      rafId = 0;
      if (!gridEl.isConnected) return;
      const cards = gridEl.querySelectorAll(".video-card");
      if (!cards.length) return;

      const winH = window.innerHeight || 900;
      const writes = [];

      // Batch all DOM measurements before writing CSS custom properties (zero layout thrash)
      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i];
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -260 || rect.top > winH + 260) continue;
        if (
          pointerX < rect.left - 320 ||
          pointerX > rect.right + 320 ||
          pointerY < rect.top - 320 ||
          pointerY > rect.bottom + 320
        ) {
          writes.push({ card: card, mx: "-999px", my: "-999px" });
        } else {
          writes.push({
            card: card,
            mx: Math.round(pointerX - rect.left) + "px",
            my: Math.round(pointerY - rect.top) + "px"
          });
        }
      }

      for (let j = 0; j < writes.length; j += 1) {
        const w = writes[j];
        w.card.style.setProperty("--mx", w.mx);
        w.card.style.setProperty("--my", w.my);
      }
    }

    function onPointerMove(e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCards);
      }
    }

    function onPointerLeave() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      const cards = gridEl.querySelectorAll(".video-card");
      for (let i = 0; i < cards.length; i += 1) {
        cards[i].style.setProperty("--mx", "-999px");
        cards[i].style.setProperty("--my", "-999px");
      }
    }

    gridEl.addEventListener("pointermove", onPointerMove, { passive: true });
    gridEl.addEventListener("pointerleave", onPointerLeave, { passive: true });

    state.gridCleanups.push(function () {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      gridEl.removeEventListener("pointermove", onPointerMove);
      gridEl.removeEventListener("pointerleave", onPointerLeave);
    });
  }

  /* ------------------------------------------------------------------------
     Masthead & Sticky Command Dock Rendering
     ------------------------------------------------------------------------ */
  function renderHero() {
    const data = state.data;
    const totalVideos = data.videos.length;
    const totalModules = data.modules.length;
    const featuredCount = data.featuredSuites.length;

    if (data.title) {
      document.title = data.title;
      if (dom.heroTitle) dom.heroTitle.textContent = data.title;
      if (dom.footerBrand) dom.footerBrand.textContent = data.title;
    }
    if (data.subtitle && dom.heroSubtitle) {
      dom.heroSubtitle.textContent = data.subtitle;
    }

    // Keep #hero-meta-note in the footer intact (preserves keyboard shortcut <kbd> hints)

    if (dom.btnHeroFeaturedLabel) {
      dom.btnHeroFeaturedLabel.textContent = featuredCount + " 组精选对照";
    }
    if (dom.btnHeroFeatured) {
      dom.btnHeroFeatured.hidden = featuredCount === 0;
    }
    if (dom.btnHeroCinema) {
      dom.btnHeroCinema.disabled = totalVideos === 0;
    }

    if (dom.searchInput) {
      dom.searchInput.placeholder =
        "搜索 " + totalVideos + " 段任务：锤子、倒油、防潮箱、乌萨奇、#30...";
    }

    clearNode(dom.kpiGrid);
    const stats =
      data.stats.length > 0
        ? data.stats
        : [
            { label: "实渲演示视频", value: totalVideos + " 段" },
            { label: "任务场景模块", value: totalModules + " 组" },
            { label: "1:1 实拍对照", value: featuredCount + " 组精选" },
            { label: "离线直开", value: "零依赖" }
          ];

    stats.forEach(function (stat) {
      if (!stat) return;
      const chip = el("div", "telemetry-chip");
      chip.appendChild(el("span", "telemetry-chip__val", stat.value || "—"));
      chip.appendChild(el("span", "telemetry-chip__lbl", stat.label || ""));
      dom.kpiGrid.appendChild(chip);
    });
  }

  function renderDomainFilters() {
    clearNode(dom.domainFilters);
    const frag = document.createDocumentFragment();

    state.data.domains.forEach(function (d) {
      if (!d || !d.id) return;
      const isFeatured = Boolean(d.isFeaturedFilter || d.id === "featured");
      const count = getDomainCount(d);
      if (d.id !== "all" && count === 0 && state.data.videos.length < 15) return;

      const isActive =
        state.viewMode === "featured" ? isFeatured : state.activeDomain === d.id;

      const btn = el(
        "button",
        "filter-pill" +
          (isFeatured ? " filter-pill--featured" : "") +
          (isActive ? " is-active" : "")
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.setAttribute("data-domain-filter", d.id);
      if (d.label) btn.title = d.label;

      btn.appendChild(iconForDomain(d.icon));
      btn.appendChild(el("span", "filter-pill__label", d.shortLabel || d.label || d.id));
      btn.appendChild(el("span", "filter-pill__count", String(count)));
      frag.appendChild(btn);
    });

    dom.domainFilters.appendChild(frag);
  }

  function syncViewModeUI() {
    dom.viewModeSwitch.querySelectorAll("[data-view]").forEach(function (btn) {
      const active = btn.getAttribute("data-view") === state.viewMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (dom.gridColsControl) {
      dom.gridColsControl.hidden = state.viewMode !== "grid";
    }
  }

  function syncStatusUI() {
    dom.statusFilters.querySelectorAll("[data-status]").forEach(function (btn) {
      const active = btn.getAttribute("data-status") === state.activeStatus;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncSearchUI() {
    const hasQuery = Boolean(state.searchQuery.length > 0);
    if (dom.searchClear) dom.searchClear.hidden = !hasQuery;
    if (dom.searchKbd) dom.searchKbd.hidden = hasQuery;
  }

  function updateToolbarMeta(filteredCount) {
    const total = state.data ? state.data.videos.length : 0;

    if (state.viewMode === "featured") {
      const suiteCount = state.data ? state.data.featuredSuites.length : 0;
      const featuredVids = getFeaturedVideos().length;
      dom.resultCountPill.textContent = "实拍对照 " + suiteCount + " 组 · " + featuredVids + " 段";
      dom.resultCountPill.classList.add("is-filtered");
      dom.btnCinemaFiltered.disabled = featuredVids === 0;
      return;
    }

    const isFiltered =
      state.activeDomain !== "all" ||
      state.activeStatus !== "all" ||
      state.searchQuery.trim().length > 0;

    dom.resultCountPill.textContent = isFiltered
      ? "显示 " + filteredCount + " / " + total + " 段"
      : total + " 段";
    dom.resultCountPill.classList.toggle("is-filtered", isFiltered);
    dom.btnCinemaFiltered.disabled = filteredCount === 0;
  }

  /* ------------------------------------------------------------------------
     Zero-Collision Video Cards + 150ms Hover-to-Preview + Adaptive Spotlight
     ------------------------------------------------------------------------ */
  function createBadgeElement(text, dark) {
    const verified = isVerifiedText(text);
    let cls = "badge ";
    if (dark) {
      cls += verified ? "badge--dark-verified" : "badge--dark-neutral";
    } else {
      cls += verified ? "badge--verified" : "badge--neutral";
    }
    return el("span", cls, text);
  }

  function createVideoCard(video, options) {
    const opts = options || {};
    const playlist = opts.playlist || [video];
    const playlistIndex = opts.playlistIndex || 0;
    const contextLabel = opts.contextLabel || "";
    const hideModuleEyebrow = Boolean(opts.hideModuleEyebrow);
    const isSingleSpotlight = Boolean(opts.isSingleSpotlight);
    const status = normalizeStatus(video.status);

    const card = el(
      "article",
      "video-card" + (isSingleSpotlight ? " video-card--spotlight" : "")
    );

    // 1. Clean Zero-Collision Stage (no top-left status/code HUD collision!)
    const stage = el("div", "video-card__stage");

    const posterImg = document.createElement("img");
    posterImg.className = "video-card__poster";
    posterImg.src = video.poster || "";
    posterImg.alt = video.title || video.moduleName || "仿真视频缩略图";
    posterImg.loading = isSingleSpotlight ? "eager" : "lazy";
    posterImg.decoding = "async";
    stage.appendChild(posterImg);

    const hoverPlay = el("span", "stage-hover-play");
    hoverPlay.setAttribute("aria-hidden", "true");
    hoverPlay.appendChild(iconPlay());
    stage.appendChild(hoverPlay);

    const durText = formatDuration(video.durationSec);
    if (durText) {
      stage.appendChild(el("span", "stage-duration", durText));
    }

    const scrub = el("div", "stage-scrub");
    const scrubFill = el("span", "stage-scrub__fill");
    scrubFill.style.transformOrigin = "left center";
    scrubFill.style.transform = "scaleX(0)";
    scrub.appendChild(scrubFill);
    stage.appendChild(scrub);

    function openCardInCinema(opener) {
      openTheater(playlist, playlistIndex, opener || stage, {
        contextLabel: contextLabel
      });
    }

    if (isSingleSpotlight && video.src) {
      // Adaptive Single-Result Spotlight: Auto-mount live looping inline <video>
      const spotVideo = document.createElement("video");
      spotVideo.className = "video-card__preview";
      spotVideo.controls = true;
      spotVideo.muted = true;
      spotVideo.defaultMuted = true;
      spotVideo.setAttribute("muted", "");
      spotVideo.loop = true;
      spotVideo.autoplay = true;
      spotVideo.setAttribute("autoplay", "");
      configurePlaysInline(spotVideo);
      spotVideo.preload = "auto";
      if (video.poster) spotVideo.poster = video.poster;
      spotVideo.src = video.src;
      applyVideoPlaybackRate(spotVideo);

      spotVideo.addEventListener("loadedmetadata", function () {
        applyVideoPlaybackRate(spotVideo);
      });
      spotVideo.addEventListener("loadeddata", function () {
        card.classList.add("is-previewing");
      });
      spotVideo.addEventListener("playing", function () {
        card.classList.add("is-previewing");
      });
      spotVideo.addEventListener("timeupdate", function () {
        const d = spotVideo.duration;
        const ratio =
          d > 0 && Number.isFinite(d)
            ? Math.max(0, Math.min(1, spotVideo.currentTime / d))
            : 0;
        scrubFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      });

      stage.insertBefore(spotVideo, hoverPlay);
      card.classList.add("is-previewing");

      const spotEntry = {
        kind: "spotlight",
        autoResume: false,
        card: card,
        videoEl: spotVideo,
        restore: function () {
          releaseVideoDecoder(spotVideo);
          if (spotVideo.parentNode === stage) {
            stage.removeChild(spotVideo);
          }
          card.classList.remove("is-previewing");
          const idx = state.inlineEntries.indexOf(spotEntry);
          if (idx !== -1) state.inlineEntries.splice(idx, 1);
        }
      };
      state.inlineEntries.push(spotEntry);

      const obs = ensureInlineObserver();
      if (obs) obs.observe(spotVideo);

      const p = spotVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {});
      }
    } else if (video.src) {
      // Standard Card: 150ms-Intent Muted Hover-to-Preview
      let isHovered = false;
      let hoverTimer = 0;
      let hoverEntry = null;

      function cleanupHover() {
        if (hoverTimer) {
          window.clearTimeout(hoverTimer);
          hoverTimer = 0;
        }
        if (hoverEntry) {
          const entryRef = hoverEntry;
          hoverEntry = null;
          releaseVideoDecoder(entryRef.videoEl);
          if (entryRef.videoEl && entryRef.videoEl.parentNode === stage) {
            stage.removeChild(entryRef.videoEl);
          }
          const idx = state.inlineEntries.indexOf(entryRef);
          if (idx !== -1) state.inlineEntries.splice(idx, 1);
        }
        card.classList.remove("is-previewing");
        scrubFill.style.transform = "scaleX(0)";
      }

      function mountHoverVideo() {
        hoverTimer = 0;
        if (
          !isHovered ||
          hoverEntry ||
          !card.isConnected ||
          state.theater.isOpen ||
          state.lightbox.isOpen
        ) {
          return;
        }

        // Guarantee at most 1 active hover preview across the grid
        teardownHoverEntries();

        // Cap total concurrent inline decoders
        while (state.inlineEntries.length >= MAX_INLINE_VIDEOS) {
          const candidate = state.inlineEntries.find(function (it) {
            return it && it.kind !== "bento";
          });
          if (candidate && typeof candidate.restore === "function") {
            candidate.restore();
          } else {
            break;
          }
        }

        const previewVid = document.createElement("video");
        previewVid.className = "video-card__preview";
        previewVid.muted = true;
        previewVid.defaultMuted = true;
        previewVid.setAttribute("muted", "");
        previewVid.loop = true;
        configurePlaysInline(previewVid);
        previewVid.preload = "auto";
        previewVid.src = video.src;
        applyVideoPlaybackRate(previewVid);

        const entry = {
          kind: "hover",
          autoResume: false,
          card: card,
          videoEl: previewVid,
          restore: cleanupHover
        };
        hoverEntry = entry;
        state.inlineEntries.push(entry);

        previewVid.addEventListener("loadedmetadata", function () {
          applyVideoPlaybackRate(previewVid);
        });

        function markPreviewing() {
          if (!isHovered || hoverEntry !== entry) return;
          card.classList.add("is-previewing");
        }

        previewVid.addEventListener("loadeddata", markPreviewing);
        previewVid.addEventListener("playing", markPreviewing);
        previewVid.addEventListener("timeupdate", function () {
          if (hoverEntry !== entry) return;
          const d = previewVid.duration;
          const ratio =
            d > 0 && Number.isFinite(d)
              ? Math.max(0, Math.min(1, previewVid.currentTime / d))
              : 0;
          scrubFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
        });

        stage.insertBefore(previewVid, hoverPlay);

        const obs = ensureInlineObserver();
        if (obs) obs.observe(previewVid);

        const p = previewVid.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
      }

      card.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        isHovered = true;
        if (hoverEntry || hoverTimer) return;
        hoverTimer = registerTimer(
          window.setTimeout(mountHoverVideo, HOVER_PREVIEW_DELAY_MS)
        );
      });

      card.addEventListener("pointerleave", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        isHovered = false;
        cleanupHover();
      });

      card.addEventListener("pointercancel", function () {
        isHovered = false;
        cleanupHover();
      });
    }

    stage.addEventListener("click", function () {
      if (isSingleSpotlight && stage.querySelector("video")) return;
      openCardInCinema(stage);
    });

    card.appendChild(stage);

    // 2. Clean Editorial Card Body below Stage
    const body = el("div", "video-card__body");

    const metaTop = el("div", "video-card__meta-top");
    const metaLeft = el("div", "video-card__meta-left");

    const statusTag = el("span", "card-status-tag card-status-tag--" + status);
    const statusDot = el("span", "status-pill__dot status-pill__dot--" + status);
    statusDot.setAttribute("aria-hidden", "true");
    statusTag.appendChild(statusDot);
    statusTag.appendChild(document.createTextNode(video.prLabel));
    metaLeft.appendChild(statusTag);

    if (!hideModuleEyebrow && video.moduleName) {
      const modBtn = el("button", "video-card__module", video.moduleName);
      modBtn.type = "button";
      modBtn.title = "筛选该模块：" + video.moduleName;
      modBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        applyModuleSearch(video.moduleName);
      });
      metaLeft.appendChild(modBtn);
    }

    metaTop.appendChild(metaLeft);

    if (video.code) {
      metaTop.appendChild(el("span", "card-code", "#" + video.code));
    }
    body.appendChild(metaTop);

    const titleEl = el("h4", "video-card__title", video.title);
    titleEl.title = video.title;
    titleEl.addEventListener("click", function () {
      openCardInCinema(titleEl);
    });
    body.appendChild(titleEl);

    if (video.summary) {
      body.appendChild(el("p", "video-card__summary", video.summary));
    }

    const cardLightboxItems = getVideoLightboxItems(video);
    const displayBadges = isSingleSpotlight ? video.badges : video.badges.slice(0, 2);
    if (displayBadges.length > 0 || cardLightboxItems.length > 0) {
      const badgeRow = el("div", "badge-row");
      displayBadges.forEach(function (b) {
        badgeRow.appendChild(createBadgeElement(b, false));
      });
      if (cardLightboxItems.length > 0) {
        const galBtn = el("button", "badge badge--gallery-btn");
        galBtn.type = "button";
        galBtn.title = "点击查看高清动作与细节验证图集（" + cardLightboxItems.length + " 张）";
        galBtn.appendChild(iconZoom());
        galBtn.appendChild(el("span", "", "图集 · " + cardLightboxItems.length + " 张"));
        galBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          openLightbox(cardLightboxItems, 0, galBtn);
        });
        badgeRow.appendChild(galBtn);
      }
      body.appendChild(badgeRow);
    }

    // 3. Adaptive Single-Result Spotlight Actions & 5-Thumb Strobe Filmstrip
    if (isSingleSpotlight) {
      const actionsRow = el("div", "spotlight-actions");

      const cinemaBtn = el("button", "ctrl-btn ctrl-btn--primary");
      cinemaBtn.type = "button";
      cinemaBtn.appendChild(iconPlay());
      cinemaBtn.appendChild(el("span", "", "影院大屏播放"));
      cinemaBtn.addEventListener("click", function () {
        openCardInCinema(cinemaBtn);
      });
      actionsRow.appendChild(cinemaBtn);

      const matchedSuite =
        (video.moduleId &&
          state.data &&
          (state.data.featuredSuiteBySlug[video.moduleId] ||
            state.data.featuredSuiteById[video.moduleId])) ||
        null;

      if (matchedSuite) {
        const suiteBtn = el("button", "ctrl-btn ctrl-btn--accent");
        suiteBtn.type = "button";
        suiteBtn.appendChild(iconSpark());
        suiteBtn.appendChild(el("span", "", "查看对照详情"));
        suiteBtn.addEventListener("click", function () {
          switchToFeaturedSuite(matchedSuite.id);
        });
        actionsRow.appendChild(suiteBtn);
      }

      body.appendChild(actionsRow);

      if (cardLightboxItems.length > 0) {
        const filmstrip = el("div", "spotlight-filmstrip");
        filmstrip.appendChild(
          el(
            "div",
            "spotlight-filmstrip__label",
            "高清动作频闪与细节图集（" + cardLightboxItems.length + " 张 · 点击放大）"
          )
        );

        const track = el("div", "spotlight-filmstrip__track");
        cardLightboxItems.slice(0, 5).forEach(function (item, idx) {
          const thumbBtn = el("button", "spotlight-thumb");
          thumbBtn.type = "button";
          thumbBtn.title = item.title || "点击放大查看细节图";
          thumbBtn.setAttribute(
            "aria-label",
            "放大查看第 " + (idx + 1) + " 张：" + (item.title || "细节图")
          );

          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.title || "高清细节验证图";
          img.loading = "lazy";
          img.decoding = "async";
          thumbBtn.appendChild(img);

          thumbBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            openLightbox(cardLightboxItems, idx, thumbBtn);
          });
          track.appendChild(thumbBtn);
        });

        filmstrip.appendChild(track);
        body.appendChild(filmstrip);
      }
    }

    card.appendChild(body);
    return card;
  }

  /* ------------------------------------------------------------------------
     Interactive Flagship Bento Showreel (`createBentoShowreel`)
     ------------------------------------------------------------------------ */
  function formatBentoKicker(suite) {
    const parts = [];
    if (suite.index) parts.push("SUITE " + suite.index);
    if (suite.slug) parts.push(suite.slug);
    return parts.join(" · ");
  }

  function renderBentoMetricsInto(container, suite) {
    clearNode(container);
    const metrics = Array.isArray(suite.metrics) ? suite.metrics.slice(0, 5) : [];
    metrics.forEach(function (m) {
      if (!m) return;
      const cell = el("div", "bento-metric");
      cell.appendChild(el("span", "bento-metric__lbl", m.label || ""));
      cell.appendChild(el("span", "bento-metric__val", m.value || "—"));
      container.appendChild(cell);
    });
  }

  function createBentoShowreel(allowDismiss) {
    const suites = state.data.featuredSuites;
    if (!suites || suites.length === 0) return null;

    let currentSuite = null;
    if (state.activeBentoSuiteId) {
      currentSuite =
        suites.find(function (s) {
          return s && s.id === state.activeBentoSuiteId;
        }) || null;
    }
    if (!currentSuite) {
      currentSuite =
        suites.find(function (s) {
          return s && s.id === "hammer";
        }) || suites[0];
      state.activeBentoSuiteId = currentSuite.id;
    }

    let currentSuiteVideos = getSuiteVideos(currentSuite);
    let currentLightboxItems = getSuiteLightboxItems(currentSuite);

    const section = el("section", "bento-hero");
    section.setAttribute("aria-label", "1:1 Real-to-Sim 精选实拍与动力学基准舞台");

    // 1. Header Bar
    const head = el("div", "bento-hero__head");

    const headLeft = el("div", "bento-hero__left");
    headLeft.style.display = "flex";
    headLeft.style.alignItems = "center";
    headLeft.style.gap = "10px";
    headLeft.style.flexWrap = "wrap";
    headLeft.style.minWidth = "0";

    const badge = el("span", "spotlight-badge");
    badge.appendChild(iconSpark());
    badge.appendChild(el("span", "", "1:1 Real-to-Sim 精选实拍与动力学基准"));
    headLeft.appendChild(badge);

    headLeft.appendChild(
      el("span", "bento-hero__sub", "悬停或点击右侧卡片即时切换实渲舞台")
    );
    head.appendChild(headLeft);

    const headActions = el("div", "bento-hero__actions");
    const deepLinkBtn = el("button", "spotlight-link-btn", "进入深度对照视图 →");
    deepLinkBtn.type = "button";
    deepLinkBtn.addEventListener("click", function () {
      switchToFeaturedSuite(state.activeBentoSuiteId);
    });
    headActions.appendChild(deepLinkBtn);

    if (allowDismiss) {
      const dismissBtn = el("button", "spotlight-dismiss-btn");
      dismissBtn.type = "button";
      dismissBtn.setAttribute("aria-label", "收起精选实拍与动力学基准舞台");
      dismissBtn.title = "收起";
      dismissBtn.appendChild(iconClose());
      dismissBtn.addEventListener("click", function () {
        state.spotlightDismissed = true;
        renderShowcase();
      });
      headActions.appendChild(dismissBtn);
    }

    head.appendChild(headActions);
    section.appendChild(head);

    // 2. Main Bento Grid (Left Stage + Right 4-Suite Selector Rail)
    const bentoGrid = el("div", "bento-hero__grid");

    // 2a. Left Stage
    const stageWrap = el("div", "bento-stage");
    const viewport = el("div", "bento-stage__viewport");

    const leadVideo = currentSuiteVideos[0] || null;
    const stageVideo = document.createElement("video");
    stageVideo.className = "bento-stage__video";
    stageVideo.muted = true;
    stageVideo.defaultMuted = true;
    stageVideo.setAttribute("muted", "");
    stageVideo.loop = true;
    configurePlaysInline(stageVideo);
    stageVideo.preload = "metadata";
    if ((leadVideo && leadVideo.poster) || currentSuite.heroImage) {
      stageVideo.poster = (leadVideo && leadVideo.poster) || currentSuite.heroImage;
    }
    if (leadVideo && leadVideo.src) {
      stageVideo.src = leadVideo.src;
    }
    applyVideoPlaybackRate(stageVideo);
    viewport.appendChild(stageVideo);

    const overlay = el("div", "bento-stage__overlay");

    const copyWrap = el("div", "bento-stage__copy");
    const kickerEl = el("div", "bento-stage__kicker", formatBentoKicker(currentSuite));
    const titleEl = el("h3", "bento-stage__title", currentSuite.name || "");
    const taglineEl = el("p", "bento-stage__tagline", currentSuite.tagline || "");
    copyWrap.appendChild(kickerEl);
    copyWrap.appendChild(titleEl);
    copyWrap.appendChild(taglineEl);
    overlay.appendChild(copyWrap);

    const ctasWrap = el("div", "bento-stage__ctas");

    const cinemaCta = el("button", "bento-cta bento-cta--primary");
    cinemaCta.type = "button";
    cinemaCta.disabled = currentSuiteVideos.length === 0;
    cinemaCta.appendChild(iconPlay());
    cinemaCta.appendChild(el("span", "", "影院大屏"));
    cinemaCta.addEventListener("click", function (e) {
      e.stopPropagation();
      if (currentSuiteVideos.length === 0) return;
      openTheater(currentSuiteVideos, 0, cinemaCta, {
        contextLabel: "精选基准 · " + (currentSuite.name || currentSuite.id)
      });
    });
    ctasWrap.appendChild(cinemaCta);

    const galleryCta = el("button", "bento-cta");
    galleryCta.type = "button";
    galleryCta.hidden = currentLightboxItems.length === 0;
    galleryCta.appendChild(iconZoom());
    const galleryCtaText = el(
      "span",
      "",
      "高清图集 (" + currentLightboxItems.length + ")"
    );
    galleryCta.appendChild(galleryCtaText);
    galleryCta.addEventListener("click", function (e) {
      e.stopPropagation();
      if (currentLightboxItems.length === 0) return;
      openLightbox(currentLightboxItems, 0, galleryCta);
    });
    ctasWrap.appendChild(galleryCta);

    const detailCta = el("button", "bento-cta", "对照详情 →");
    detailCta.type = "button";
    detailCta.addEventListener("click", function (e) {
      e.stopPropagation();
      switchToFeaturedSuite(currentSuite.id);
    });
    ctasWrap.appendChild(detailCta);

    overlay.appendChild(ctasWrap);
    viewport.appendChild(overlay);

    const progressTrack = el("div", "bento-stage__progress");
    const progressFill = el("span", "bento-stage__progress-fill");
    progressFill.style.transformOrigin = "left";
    progressFill.style.transform = "scaleX(0)";
    progressTrack.appendChild(progressFill);
    viewport.appendChild(progressTrack);

    viewport.addEventListener("click", function (e) {
      if (e.target.closest("button")) return;
      if (currentSuiteVideos.length === 0) return;
      openTheater(currentSuiteVideos, 0, cinemaCta, {
        contextLabel: "精选基准 · " + (currentSuite.name || currentSuite.id)
      });
    });

    stageVideo.addEventListener("loadedmetadata", function () {
      applyVideoPlaybackRate(stageVideo);
    });
    stageVideo.addEventListener("timeupdate", function () {
      const dur = stageVideo.duration;
      const ratio =
        dur > 0 && Number.isFinite(dur)
          ? Math.max(0, Math.min(1, stageVideo.currentTime / dur))
          : 0;
      progressFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    });

    stageWrap.appendChild(viewport);

    const metricsBar = el("div", "bento-stage__metrics");
    renderBentoMetricsInto(metricsBar, currentSuite);
    stageWrap.appendChild(metricsBar);

    bentoGrid.appendChild(stageWrap);

    // Register Bento stage video for IntersectionObserver auto-pause & cleanup
    const bentoEntry = {
      kind: "bento",
      autoResume: true,
      card: section,
      videoEl: stageVideo,
      restore: function () {
        releaseVideoDecoder(stageVideo);
        const idx = state.inlineEntries.indexOf(bentoEntry);
        if (idx !== -1) state.inlineEntries.splice(idx, 1);
      }
    };
    state.inlineEntries.push(bentoEntry);

    const obs = ensureInlineObserver();
    if (obs) obs.observe(stageVideo);

    if (leadVideo && leadVideo.src && !state.theater.isOpen && !state.lightbox.isOpen) {
      const playPromise = stageVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }

    // 2b. Right Selector Rail
    const rail = el("div", "bento-rail");
    const tileButtons = [];
    let railIntentTimer = 0;

    function clearRailIntent() {
      if (railIntentTimer) {
        window.clearTimeout(railIntentTimer);
        railIntentTimer = 0;
      }
    }

    function activateBentoSuite(nextSuite) {
      if (!nextSuite || nextSuite.id === currentSuite.id) return;

      currentSuite = nextSuite;
      state.activeBentoSuiteId = nextSuite.id;
      currentSuiteVideos = getSuiteVideos(nextSuite);
      currentLightboxItems = getSuiteLightboxItems(nextSuite);

      tileButtons.forEach(function (entry) {
        const active = entry.suite.id === nextSuite.id;
        entry.btn.classList.toggle("is-active", active);
        entry.btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      kickerEl.textContent = formatBentoKicker(nextSuite);
      titleEl.textContent = nextSuite.name || "";
      taglineEl.textContent = nextSuite.tagline || "";

      cinemaCta.disabled = currentSuiteVideos.length === 0;
      galleryCta.hidden = currentLightboxItems.length === 0;
      galleryCtaText.textContent = "高清图集 (" + currentLightboxItems.length + ")";

      renderBentoMetricsInto(metricsBar, nextSuite);

      progressFill.style.transform = "scaleX(0)";
      const nextLead = currentSuiteVideos[0] || null;
      const nextPoster = (nextLead && nextLead.poster) || nextSuite.heroImage || "";
      const nextSrc = (nextLead && nextLead.src) || "";

      try {
        stageVideo.pause();
      } catch (_e) {
        // Ignore
      }

      if (nextPoster) {
        stageVideo.poster = nextPoster;
      } else {
        stageVideo.removeAttribute("poster");
      }

      if (nextSrc) {
        stageVideo.src = nextSrc;
        applyVideoPlaybackRate(stageVideo);
        stageVideo.load();
        if (!state.theater.isOpen && !state.lightbox.isOpen) {
          const p = stageVideo.play();
          if (p && typeof p.catch === "function") {
            p.catch(function () {});
          }
        }
      } else {
        stageVideo.removeAttribute("src");
        stageVideo.load();
      }
    }

    suites.forEach(function (suite) {
      const suiteVids = getSuiteVideos(suite);
      const suiteLb = getSuiteLightboxItems(suite);
      const lead = suiteVids[0] || null;
      const isActive = suite.id === currentSuite.id;

      const tile = el("button", "bento-tile" + (isActive ? " is-active" : ""));
      tile.type = "button";
      tile.setAttribute("aria-pressed", isActive ? "true" : "false");

      const thumb = el("div", "bento-tile__thumb");
      const thumbImg = document.createElement("img");
      thumbImg.src = (lead && lead.poster) || suite.heroImage || suite.refImage || "";
      thumbImg.alt = suite.name || "";
      thumbImg.loading = "lazy";
      thumbImg.decoding = "async";
      thumb.appendChild(thumbImg);
      if (suite.index) {
        thumb.appendChild(el("span", "bento-tile__idx", suite.index));
      }
      tile.appendChild(thumb);

      const tileBody = el("div", "bento-tile__body");
      const tileTop = el("div", "bento-tile__top");
      tileTop.appendChild(el("span", "bento-tile__title", suite.name || ""));
      tileTop.appendChild(
        el("span", "bento-tile__meta", suiteVids.length + " 视频 · " + suiteLb.length + " 图")
      );
      tileBody.appendChild(tileTop);

      if (suite.tagline) {
        tileBody.appendChild(el("p", "bento-tile__desc", suite.tagline));
      }
      tile.appendChild(tileBody);

      tile.addEventListener("click", function () {
        clearRailIntent();
        activateBentoSuite(suite);
      });

      tile.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        clearRailIntent();
        if (suite.id === currentSuite.id) return;
        railIntentTimer = registerTimer(
          window.setTimeout(function () {
            railIntentTimer = 0;
            if (!tile.isConnected) return;
            activateBentoSuite(suite);
          }, BENTO_HOVER_INTENT_MS)
        );
      });

      tile.addEventListener("pointerleave", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        clearRailIntent();
      });

      tile.addEventListener("pointercancel", clearRailIntent);

      tileButtons.push({ suite: suite, btn: tile });
      rail.appendChild(tile);
    });

    bentoGrid.appendChild(rail);
    section.appendChild(bentoGrid);
    return section;
  }

  /* ------------------------------------------------------------------------
     Mode 1: Video Grid Renderer (`视频网格`)
     ------------------------------------------------------------------------ */
  function renderGridView(videos) {
    const shell = el("div", "grid-shell");
    const contextLabel = buildFilterContextLabel();

    const domainObj = state.data.domainById[state.activeDomain] || null;
    const hasSearchOrStatus =
      Boolean(state.searchQuery.trim()) || state.activeStatus !== "all";
    const isDefaultUnfiltered =
      state.activeDomain === "all" && !hasSearchOrStatus;
    const isFeaturedDomain =
      (state.activeDomain === "featured" ||
        Boolean(domainObj && domainObj.isFeaturedFilter)) &&
      !hasSearchOrStatus;

    if ((isDefaultUnfiltered && !state.spotlightDismissed) || isFeaturedDomain) {
      const bento = createBentoShowreel(!isFeaturedDomain);
      if (bento) shell.appendChild(bento);
    }

    const isSingle = videos.length === 1;
    const isPair = videos.length === 2;
    let gridClass = "showcase-grid";
    if (isSingle) {
      gridClass += " showcase-grid--single";
    } else if (isPair) {
      gridClass += " showcase-grid--pair";
    }

    const grid = el("div", gridClass);
    grid.setAttribute("data-cols", String(state.gridCols));
    attachGridProximitySpotlight(grid);

    const frag = document.createDocumentFragment();
    for (let i = 0; i < videos.length; i += 1) {
      frag.appendChild(
        createVideoCard(videos[i], {
          playlist: videos,
          playlistIndex: i,
          contextLabel: contextLabel,
          isSingleSpotlight: isSingle
        })
      );
    }
    grid.appendChild(frag);
    shell.appendChild(grid);
    return shell;
  }

  /* ------------------------------------------------------------------------
     Mode 2: Modules Grouped View Renderer (`按模块`)
     ------------------------------------------------------------------------ */
  function renderModulesView(videos) {
    const shell = el("div", "modules-shell");
    const groups = groupVideosByModule(videos);
    const filterContext = buildFilterContextLabel();

    const globalIndexById = Object.create(null);
    videos.forEach(function (v, idx) {
      globalIndexById[v.id] = idx;
    });

    if (groups.length > 3) {
      const helper = el("div", "modules-helper-bar");
      helper.appendChild(
        el(
          "span",
          "modules-helper-bar__summary",
          "共 " + groups.length + " 个任务模块 · " + videos.length + " 段仿真视频"
        )
      );

      const helperActions = el("div", "modules-helper-bar__actions");
      const expandAllBtn = el("button", "ctrl-btn ctrl-btn--sm", "展开全部");
      expandAllBtn.type = "button";
      expandAllBtn.addEventListener("click", function () {
        state.collapsedModules = Object.create(null);
        dom.showcaseRoot.querySelectorAll(".module-group").forEach(function (node) {
          node.classList.remove("is-collapsed");
          const tgl = node.querySelector(".module-group__toggle");
          if (tgl) tgl.setAttribute("aria-expanded", "true");
        });
      });

      const collapseAllBtn = el("button", "ctrl-btn ctrl-btn--sm", "折叠全部");
      collapseAllBtn.type = "button";
      collapseAllBtn.addEventListener("click", function () {
        pauseAllInlineVideos();
        groups.forEach(function (g) {
          state.collapsedModules[g.module.id] = true;
        });
        dom.showcaseRoot.querySelectorAll(".module-group").forEach(function (node) {
          node.classList.add("is-collapsed");
          const tgl = node.querySelector(".module-group__toggle");
          if (tgl) tgl.setAttribute("aria-expanded", "false");
        });
      });

      helperActions.appendChild(expandAllBtn);
      helperActions.appendChild(collapseAllBtn);
      helper.appendChild(helperActions);
      shell.appendChild(helper);
    }

    const listWrap = el("div", "modules-list");
    const frag = document.createDocumentFragment();

    groups.forEach(function (group) {
      const mod = group.module;
      const modVideos = group.videos;
      const isCollapsed = Boolean(state.collapsedModules[mod.id]);
      const status = normalizeStatus(mod.status);
      const statusMeta = STATUS_META[status] || STATUS_META.merged;
      const domainObj = state.data.domainById[mod.domain] || null;
      const matchedFeatured =
        state.data.featuredSuiteBySlug[mod.id] || state.data.featuredSuiteById[mod.id] || null;

      const section = el("section", "module-group" + (isCollapsed ? " is-collapsed" : ""));
      section.setAttribute("data-module-id", mod.id);

      const header = el("div", "module-group__header");

      const toggleBtn = el("button", "module-group__toggle");
      toggleBtn.type = "button";
      toggleBtn.setAttribute("aria-expanded", isCollapsed ? "false" : "true");

      const chevron = el("span", "module-group__chevron");
      chevron.appendChild(iconChevronDown());
      toggleBtn.appendChild(chevron);

      const heading = el("div", "module-group__heading");
      const meta = el("div", "module-group__meta");

      const stChip = el("span", "module-status-chip module-status-chip--" + status);
      const dot = el("span", "status-pill__dot status-pill__dot--" + status);
      stChip.appendChild(dot);
      stChip.appendChild(document.createTextNode(statusMeta.label));
      meta.appendChild(stChip);

      if (mod.prNumber !== null && mod.prNumber !== undefined && mod.prNumber !== "") {
        meta.appendChild(el("span", "module-pr-chip", "PR #" + mod.prNumber));
      } else if (mod.prLabel && mod.prLabel !== statusMeta.label) {
        meta.appendChild(el("span", "module-pr-chip", mod.prLabel));
      }

      if (domainObj) {
        meta.appendChild(el("span", "module-domain-chip", domainObj.label || domainObj.shortLabel));
      }

      heading.appendChild(meta);
      heading.appendChild(el("h3", "module-group__title", mod.name || mod.id));
      if (mod.tagline) {
        heading.appendChild(el("p", "module-group__tagline", mod.tagline));
      }
      toggleBtn.appendChild(heading);

      toggleBtn.addEventListener("click", function () {
        const nextCollapsed = !section.classList.contains("is-collapsed");
        section.classList.toggle("is-collapsed", nextCollapsed);
        toggleBtn.setAttribute("aria-expanded", nextCollapsed ? "false" : "true");
        if (nextCollapsed) {
          state.collapsedModules[mod.id] = true;
          section.querySelectorAll("video").forEach(function (v) {
            if (!v.paused) v.pause();
          });
        } else {
          delete state.collapsedModules[mod.id];
        }
      });

      header.appendChild(toggleBtn);

      const actions = el("div", "module-group__actions");
      const modGalleryItems = getModuleLightboxItems(mod);

      if (matchedFeatured) {
        const featBtn = el("button", "ctrl-btn ctrl-btn--sm ctrl-btn--accent");
        featBtn.type = "button";
        featBtn.appendChild(iconSpark());
        featBtn.appendChild(el("span", "", "实拍对照"));
        featBtn.addEventListener("click", function () {
          switchToFeaturedSuite(matchedFeatured.id);
        });
        actions.appendChild(featBtn);
      } else if (modGalleryItems.length > 0) {
        const galGroupBtn = el("button", "ctrl-btn ctrl-btn--sm ctrl-btn--accent");
        galGroupBtn.type = "button";
        galGroupBtn.appendChild(iconZoom());
        galGroupBtn.appendChild(el("span", "", "细节图集 (" + modGalleryItems.length + ")"));
        galGroupBtn.addEventListener("click", function () {
          openLightbox(modGalleryItems, 0, galGroupBtn);
        });
        actions.appendChild(galGroupBtn);
      }

      actions.appendChild(el("span", "module-count-pill", modVideos.length + " 段"));

      const playGroupBtn = el("button", "ctrl-btn ctrl-btn--sm");
      playGroupBtn.type = "button";
      playGroupBtn.appendChild(iconPlay());
      playGroupBtn.appendChild(el("span", "", "本组连播"));
      playGroupBtn.addEventListener("click", function () {
        openTheater(modVideos, 0, playGroupBtn, {
          contextLabel: "模块：" + (mod.name || mod.id),
          forcePlayMode: "auto"
        });
      });
      actions.appendChild(playGroupBtn);

      header.appendChild(actions);
      section.appendChild(header);

      const body = el("div", "module-group__body");
      const mGrid = el("div", "module-group__grid");
      mGrid.setAttribute("data-count", String(modVideos.length));
      attachGridProximitySpotlight(mGrid);

      modVideos.forEach(function (video) {
        const gIdx =
          globalIndexById[video.id] !== undefined ? globalIndexById[video.id] : 0;
        mGrid.appendChild(
          createVideoCard(video, {
            playlist: videos,
            playlistIndex: gIdx,
            contextLabel: filterContext,
            hideModuleEyebrow: true
          })
        );
      });

      body.appendChild(mGrid);
      section.appendChild(body);
      frag.appendChild(section);
    });

    listWrap.appendChild(frag);
    shell.appendChild(listWrap);
    return shell;
  }

  /* ------------------------------------------------------------------------
     Mode 3: Flagship Real-vs-Sim Editorial View (`实拍对照`)
     ------------------------------------------------------------------------ */
  function getModuleLightboxItems(mod) {
    if (!mod || !state.data) return [];
    const matchedSuite =
      (mod.id &&
        (state.data.featuredSuiteBySlug[mod.id] || state.data.featuredSuiteById[mod.id])) ||
      null;
    if (matchedSuite) {
      return getSuiteLightboxItems(matchedSuite);
    }
    const gal = Array.isArray(mod.gallery) ? mod.gallery : [];
    const items = [];
    const seen = Object.create(null);
    const tagPrefix = (mod.name || mod.id || "任务模块") + " · 动作与细节图集";
    gal.forEach(function (g) {
      if (!g || !g.src || seen[g.src]) return;
      seen[g.src] = true;
      items.push({
        src: g.src,
        tag: tagPrefix,
        title: g.title || (mod.name || "") + " 细节验证图",
        caption: g.caption || ""
      });
    });
    return items;
  }

  function getVideoLightboxItems(video) {
    if (!video || !state.data) return [];
    const mod = (video.moduleId && state.data.moduleById[video.moduleId]) || null;
    const matchedSuite =
      (video.moduleId &&
        (state.data.featuredSuiteBySlug[video.moduleId] ||
          state.data.featuredSuiteById[video.moduleId])) ||
      null;
    if (matchedSuite) {
      return getSuiteLightboxItems(matchedSuite);
    }
    const gal =
      Array.isArray(video.gallery) && video.gallery.length > 0
        ? video.gallery
        : mod && Array.isArray(mod.gallery)
        ? mod.gallery
        : [];
    const items = [];
    const seen = Object.create(null);
    const label = video.moduleName || (mod && mod.name) || video.title || "任务模块";
    gal.forEach(function (g) {
      if (!g || !g.src || seen[g.src]) return;
      seen[g.src] = true;
      items.push({
        src: g.src,
        tag: label + " · 动作与细节图集",
        title: g.title || label + " 细节验证图",
        caption: g.caption || ""
      });
    });
    return items;
  }

  function getSuiteLightboxItems(suite) {
    const items = [];
    const seen = Object.create(null);
    const prefix = (suite.index ? suite.index + " " : "") + (suite.name || "");
    const gallery = Array.isArray(suite.gallery) ? suite.gallery : [];

    const galleryBySrc = Object.create(null);
    gallery.forEach(function (g) {
      if (g && g.src && !galleryBySrc[g.src]) {
        galleryBySrc[g.src] = g;
      }
    });

    function pushUnique(item) {
      if (!item || !item.src || seen[item.src]) return;
      seen[item.src] = true;
      items.push(item);
    }

    if (suite.refImage) {
      const refMatch = galleryBySrc[suite.refImage];
      const refTagLabel = suite.refLabelZh || "实拍参考图";
      pushUnique({
        src: suite.refImage,
        tag: prefix + " · " + refTagLabel,
        title:
          (refMatch && refMatch.title) ||
          (suite.name || "资产") + " — " + (suite.refLabelZh || "真实世界参考图"),
        caption: (refMatch && refMatch.caption) || suite.refCaption || ""
      });
    }
    if (suite.heroImage) {
      const match = galleryBySrc[suite.heroImage];
      pushUnique({
        src: suite.heroImage,
        tag: prefix + " · MuJoCo 1:1 渲染",
        title: (match && match.title) || (suite.name || "资产") + " — 1:1 MuJoCo 仿真渲染",
        caption: (match && match.caption) || suite.heroCaption || ""
      });
    }
    gallery.forEach(function (g) {
      if (!g || !g.src) return;
      pushUnique({
        src: g.src,
        tag: prefix + " · 细节验证图",
        title: g.title || (suite.name || "") + " 细节图",
        caption: g.caption || ""
      });
    });
    return items;
  }

  function findLightboxIndex(items, src) {
    for (let i = 0; i < items.length; i += 1) {
      if (items[i].src === src) return i;
    }
    return 0;
  }

  function createComparisonCard(opts) {
    const btn = el("button", "compare-card");
    btn.type = "button";
    btn.setAttribute("aria-label", "点击放大查看：" + opts.labelZh);

    const head = el("div", "compare-card__head");
    const tag = el("span", "compare-tag" + (opts.isSim ? " compare-tag--sim" : ""));
    tag.appendChild(document.createTextNode(opts.labelZh));
    tag.appendChild(el("span", "compare-tag__en", opts.labelEn));
    head.appendChild(tag);

    const zoomHint = el("span", "zoom-hint");
    zoomHint.appendChild(iconZoom());
    zoomHint.appendChild(el("span", "", "查看大图"));
    head.appendChild(zoomHint);
    btn.appendChild(head);

    const media = el("div", "compare-card__media");
    const img = document.createElement("img");
    img.src = opts.src;
    img.alt = opts.caption || opts.labelZh;
    img.loading = "lazy";
    img.decoding = "async";
    media.appendChild(img);
    btn.appendChild(media);

    if (opts.caption) {
      btn.appendChild(el("div", "compare-card__caption", opts.caption));
    }

    btn.addEventListener("click", function () {
      openLightbox(opts.lightboxItems, opts.lightboxIndex, btn);
    });
    return btn;
  }

  function renderFeaturedView() {
    const suites = state.data.featuredSuites;
    const allFeaturedVideos = getFeaturedVideos();
    const container = el("div", "featured-editorial");

    if (suites.length > 1) {
      const jumpBar = el("div", "featured-jump-bar");
      const linksWrap = el("div", "featured-jump-bar__links");

      suites.forEach(function (suite) {
        const a = el("a", "featured-jump-pill");
        a.href = "#suite-" + (suite.id || "");
        if (suite.index) {
          a.appendChild(el("span", "featured-jump-pill__idx", suite.index));
        }
        a.appendChild(document.createTextNode(suite.name || suite.id || ""));
        linksWrap.appendChild(a);
      });
      jumpBar.appendChild(linksWrap);

      if (allFeaturedVideos.length > 0) {
        const playFeaturedBtn = el("button", "ctrl-btn ctrl-btn--sm ctrl-btn--accent");
        playFeaturedBtn.type = "button";
        playFeaturedBtn.appendChild(iconPlay());
        playFeaturedBtn.appendChild(
          el("span", "", "影院连播全部精选 (" + allFeaturedVideos.length + ")")
        );
        playFeaturedBtn.addEventListener("click", function () {
          openTheater(allFeaturedVideos, 0, playFeaturedBtn, {
            contextLabel: "精选实拍对照（" + suites.length + " 组核心任务）",
            forcePlayMode: "auto"
          });
        });
        jumpBar.appendChild(playFeaturedBtn);
      }

      container.appendChild(jumpBar);
    }

    const wrapper = el("div", "suite-list");

    suites.forEach(function (suite) {
      const section = el("section", "suite-section");
      section.id = "suite-" + (suite.id || "");
      const suiteVideos = getSuiteVideos(suite);
      const lightboxItems = getSuiteLightboxItems(suite);

      // 1. Suite Header
      const header = el("div", "suite-header");
      const headerMain = el("div", "suite-header__main");

      const metaRow = el("div", "suite-header__meta");
      if (suite.index) {
        metaRow.appendChild(el("span", "suite-index-badge", "SUITE " + suite.index));
      }
      if (suite.slug) {
        metaRow.appendChild(el("span", "suite-slug-badge", suite.slug));
      }
      metaRow.appendChild(el("span", "suite-count-badge", suiteVideos.length + " 段演示视频"));
      headerMain.appendChild(metaRow);

      headerMain.appendChild(el("h2", "suite-title", suite.name || suite.id || ""));
      if (suite.tagline) {
        headerMain.appendChild(el("p", "suite-tagline", suite.tagline));
      }
      if (suite.description) {
        headerMain.appendChild(el("p", "suite-description", suite.description));
      }
      header.appendChild(headerMain);

      const metrics = Array.isArray(suite.metrics) ? suite.metrics : [];
      if (metrics.length > 0) {
        const metricsWrap = el("div", "suite-metrics");
        metrics.forEach(function (m) {
          if (!m) return;
          const verified = isVerifiedText(m.value) || isVerifiedText(m.label);
          const chip = el("div", "metric-chip" + (verified ? " metric-chip--verified" : ""));
          chip.appendChild(el("span", "metric-chip__label", m.label || ""));
          chip.appendChild(el("span", "metric-chip__value", m.value || ""));
          metricsWrap.appendChild(chip);
        });
        header.appendChild(metricsWrap);
      }
      section.appendChild(header);

      // 2. Real-vs-Sim / Biomechanics Comparison Panel (Preserves refLabelZh/En & connectorLabel)
      const highlights = Array.isArray(suite.highlights) ? suite.highlights : [];
      if (suite.refImage || suite.heroImage || highlights.length > 0) {
        const panel = el("div", "comparison-panel");

        if (suite.refImage || suite.heroImage) {
          const compGrid = el("div", "comparison-grid");

          if (suite.refImage) {
            compGrid.appendChild(
              createComparisonCard({
                src: suite.refImage,
                labelZh: suite.refLabelZh || "实拍参考图",
                labelEn: suite.refLabelEn || "REAL REFERENCE",
                caption: suite.refCaption || "",
                isSim: false,
                lightboxItems: lightboxItems,
                lightboxIndex: findLightboxIndex(lightboxItems, suite.refImage)
              })
            );
          }

          if (suite.refImage && suite.heroImage) {
            const connector = el("div", "compare-connector");
            const circle = el("div", "compare-connector__circle");
            circle.appendChild(iconArrowRight());
            connector.appendChild(circle);
            connector.appendChild(
              el("span", "compare-connector__label", suite.connectorLabel || "1:1 还原")
            );
            compGrid.appendChild(connector);
          }

          if (suite.heroImage) {
            compGrid.appendChild(
              createComparisonCard({
                src: suite.heroImage,
                labelZh: "MuJoCo 仿真渲染",
                labelEn: "SIMULATION 1:1",
                caption: suite.heroCaption || "",
                isSim: true,
                lightboxItems: lightboxItems,
                lightboxIndex: findLightboxIndex(lightboxItems, suite.heroImage)
              })
            );
          }

          panel.appendChild(compGrid);
        }

        if (highlights.length > 0) {
          const strip = el("div", "highlights-strip");
          const ul = el("ul", "highlights-list");
          highlights.forEach(function (h) {
            if (!h) return;
            const li = el("li", "highlights-list__item");
            li.appendChild(iconCheck());
            li.appendChild(el("span", "", h));
            ul.appendChild(li);
          });
          strip.appendChild(ul);
          panel.appendChild(strip);
        }

        section.appendChild(panel);
      }

      // 3. Rollout Videos
      if (suiteVideos.length > 0) {
        const videoBlock = el("div", "video-block");
        const subHead = el("div", "subsection-head");

        const subTitle = el("h3", "subsection-title");
        subTitle.appendChild(document.createTextNode("仿真执行视频"));
        subTitle.appendChild(
          el("span", "subsection-title__en", "ROLLOUT VIDEOS · " + suiteVideos.length)
        );
        subHead.appendChild(subTitle);

        const subActions = el("div", "subsection-actions");
        const playSuiteBtn = el("button", "ctrl-btn ctrl-btn--sm");
        playSuiteBtn.type = "button";
        playSuiteBtn.appendChild(iconPlay());
        playSuiteBtn.appendChild(el("span", "", "本组连播"));
        playSuiteBtn.addEventListener("click", function () {
          openTheater(suiteVideos, 0, playSuiteBtn, {
            contextLabel: "实拍对照 · " + (suite.name || suite.id),
            forcePlayMode: "auto"
          });
        });
        subActions.appendChild(playSuiteBtn);
        subHead.appendChild(subActions);
        videoBlock.appendChild(subHead);

        const vGrid = el("div", "video-grid");
        attachGridProximitySpotlight(vGrid);

        suiteVideos.forEach(function (video, idx) {
          vGrid.appendChild(
            createVideoCard(video, {
              playlist: suiteVideos,
              playlistIndex: idx,
              contextLabel: "实拍对照 · " + (suite.name || suite.id),
              hideModuleEyebrow: true
            })
          );
        });
        videoBlock.appendChild(vGrid);
        section.appendChild(videoBlock);
      }

      // 4. Detail & Verification Gallery Strip
      const gallery = Array.isArray(suite.gallery)
        ? suite.gallery.filter(function (g) {
            return g && g.src;
          })
        : [];

      if (gallery.length > 0) {
        const galleryBlock = el("div", "gallery-block");
        const gHead = el("div", "subsection-head");
        const gTitle = el("h3", "subsection-title");
        gTitle.appendChild(document.createTextNode("细节与验证图集"));
        gTitle.appendChild(
          el("span", "subsection-title__en", "DETAIL GALLERY · " + gallery.length + " 张 · 点击放大")
        );
        gHead.appendChild(gTitle);
        galleryBlock.appendChild(gHead);

        const countMod =
          gallery.length <= 3 || gallery.length === 5
            ? " gallery-grid--count-" + gallery.length
            : "";
        const gGrid = el("div", "gallery-grid" + countMod);

        gallery.forEach(function (item) {
          const gBtn = el("button", "gallery-card");
          gBtn.type = "button";
          gBtn.setAttribute("aria-label", "点击放大查看：" + (item.title || "细节验证图"));

          const thumb = el("div", "gallery-card__thumb");
          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.title || item.caption || "细节验证图";
          img.loading = "lazy";
          img.decoding = "async";
          thumb.appendChild(img);

          const zoomBadge = el("span", "gallery-card__zoom");
          zoomBadge.appendChild(iconZoom());
          thumb.appendChild(zoomBadge);
          gBtn.appendChild(thumb);

          const gBody = el("div", "gallery-card__body");
          if (item.title) gBody.appendChild(el("div", "gallery-card__title", item.title));
          if (item.caption) gBody.appendChild(el("div", "gallery-card__caption", item.caption));
          gBtn.appendChild(gBody);

          gBtn.addEventListener("click", function () {
            openLightbox(lightboxItems, findLightboxIndex(lightboxItems, item.src), gBtn);
          });

          gGrid.appendChild(gBtn);
        });

        galleryBlock.appendChild(gGrid);
        section.appendChild(galleryBlock);
      }

      wrapper.appendChild(section);
    });

    container.appendChild(wrapper);
    return container;
  }

  /* ------------------------------------------------------------------------
     Empty State Renderer
     ------------------------------------------------------------------------ */
  function renderEmptyState(isMissingData) {
    const box = el("div", "empty-state");
    const iconWrap = el("div", "empty-state__icon");
    iconWrap.appendChild(iconSearch());
    box.appendChild(iconWrap);

    if (isMissingData) {
      box.appendChild(el("h3", "empty-state__title", "暂无可展示的任务数据"));
      box.appendChild(
        el("p", "empty-state__desc", "请确认 data.js 与 media/ 目录已位于当前站点文件夹中。")
      );
      return box;
    }

    box.appendChild(el("h3", "empty-state__title", "未找到匹配的仿真任务"));
    box.appendChild(
      el(
        "p",
        "empty-state__desc",
        "当前筛选条件（" + buildFilterContextLabel() + "）下暂无匹配结果，可尝试更换关键词或重置筛选。"
      )
    );

    const actions = el("div", "empty-state__actions");
    const resetBtn = el("button", "ctrl-btn ctrl-btn--primary", "重置全部筛选");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", resetAllFilters);
    actions.appendChild(resetBtn);
    box.appendChild(actions);
    return box;
  }

  /* ------------------------------------------------------------------------
     Main Render Orchestrator & State Transitions
     ------------------------------------------------------------------------ */
  function renderShowcase() {
    cleanupAllInlineVideos();
    clearNode(dom.showcaseRoot);

    if (!state.data || state.data.videos.length === 0) {
      updateToolbarMeta(0);
      dom.showcaseRoot.appendChild(renderEmptyState(true));
      return;
    }

    if (state.viewMode === "featured") {
      updateToolbarMeta(getFeaturedVideos().length);
      if (state.data.featuredSuites.length === 0) {
        dom.showcaseRoot.appendChild(renderEmptyState(false));
      } else {
        dom.showcaseRoot.appendChild(renderFeaturedView());
      }
      return;
    }

    const filtered = getFilteredVideos();
    updateToolbarMeta(filtered.length);

    if (filtered.length === 0) {
      dom.showcaseRoot.appendChild(renderEmptyState(false));
      return;
    }

    if (state.viewMode === "modules") {
      dom.showcaseRoot.appendChild(renderModulesView(filtered));
    } else {
      dom.showcaseRoot.appendChild(renderGridView(filtered));
    }
  }

  function resetAllFilters() {
    state.activeDomain = "all";
    state.activeStatus = "all";
    state.searchQuery = "";
    if (dom.searchInput) dom.searchInput.value = "";
    if (state.viewMode === "featured") {
      state.viewMode = state.lastBrowseViewMode || "grid";
    }
    syncSearchUI();
    syncStatusUI();
    syncViewModeUI();
    renderDomainFilters();
    renderShowcase();
  }

  function applyModuleSearch(moduleName) {
    state.searchQuery = moduleName || "";
    if (dom.searchInput) dom.searchInput.value = state.searchQuery;
    state.activeDomain = "all";
    state.activeStatus = "all";
    if (state.viewMode === "featured") {
      state.viewMode = state.lastBrowseViewMode || "grid";
    }
    syncSearchUI();
    syncStatusUI();
    syncViewModeUI();
    renderDomainFilters();
    renderShowcase();
    scrollToControlBarIfStuck();
  }

  function switchToFeaturedSuite(suiteId) {
    if (suiteId) {
      state.activeBentoSuiteId = suiteId;
    }
    state.viewMode = "featured";
    syncViewModeUI();
    renderDomainFilters();
    renderShowcase();

    window.requestAnimationFrame(function () {
      if (suiteId) {
        const target = document.getElementById("suite-" + suiteId);
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      if (dom.controlBar) {
        const top = Math.max(0, dom.controlBar.offsetTop - 4);
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  }

  function scrollToControlBarIfStuck() {
    if (!dom.controlBar) return;
    const rect = dom.controlBar.getBoundingClientRect();
    if (rect.top <= 1 && window.scrollY > dom.controlBar.offsetTop) {
      window.scrollTo({ top: Math.max(0, dom.controlBar.offsetTop - 4), behavior: "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     Flagship Cinema Split-Modal Playlist (`#theater-modal`)
     ------------------------------------------------------------------------ */
  function syncTheaterSpeedUI() {
    dom.theaterSpeedGroup.querySelectorAll("[data-speed]").forEach(function (btn) {
      const active = Number(btn.getAttribute("data-speed")) === state.playbackRate;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncTheaterPlaymodeUI() {
    dom.theaterPlaymodeGroup.querySelectorAll("[data-playmode]").forEach(function (btn) {
      const active = btn.getAttribute("data-playmode") === state.cinemaPlayMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (dom.theaterVideo) {
      dom.theaterVideo.loop = state.cinemaPlayMode === "loop";
    }
  }

  function setPlaybackRate(rate) {
    const parsed = Number(rate);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    state.playbackRate = parsed;
    syncTheaterSpeedUI();
    applyVideoPlaybackRate(dom.theaterVideo);
    state.inlineEntries.forEach(function (entry) {
      if (entry && entry.videoEl) applyVideoPlaybackRate(entry.videoEl);
    });
  }

  function setCinemaPlayMode(mode, byUser) {
    if (mode !== "loop" && mode !== "auto") return;
    state.cinemaPlayMode = mode;
    if (byUser) state.userSetPlayMode = true;
    syncTheaterPlaymodeUI();
  }

  function buildTheaterQueue() {
    clearNode(dom.theaterQueueList);
    const items = state.theater.items;
    dom.theaterQueueCount.textContent = items.length + " 段";
    dom.theaterQueueContext.textContent = state.theater.contextLabel || "";
    dom.theaterQueueContext.hidden = !state.theater.contextLabel;

    const frag = document.createDocumentFragment();
    items.forEach(function (video, idx) {
      const itemBtn = el("button", "queue-item");
      itemBtn.type = "button";
      itemBtn.setAttribute("role", "option");
      itemBtn.setAttribute("data-queue-index", String(idx));

      itemBtn.appendChild(el("span", "queue-item__idx", String(idx + 1).padStart(2, "0")));

      const thumb = el("div", "queue-item__thumb");
      const img = document.createElement("img");
      img.src = video.poster || "";
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      thumb.appendChild(img);
      const tag = el("span", "queue-item__playing-tag", "播放中");
      tag.hidden = true;
      thumb.appendChild(tag);
      itemBtn.appendChild(thumb);

      const body = el("div", "queue-item__body");
      body.appendChild(el("span", "queue-item__title", video.title));

      const sub = el("div", "queue-item__sub");
      const modText = video.moduleName + (video.prLabel ? " · " + video.prLabel : "");
      sub.appendChild(el("span", "queue-item__module", modText));
      const dur = formatDuration(video.durationSec);
      if (dur) sub.appendChild(el("span", "queue-item__dur", dur));
      body.appendChild(sub);

      itemBtn.appendChild(body);
      frag.appendChild(itemBtn);
    });

    dom.theaterQueueList.appendChild(frag);
  }

  function syncActiveQueueItem(scrollIntoView) {
    const idx = state.theater.index;
    const buttons = dom.theaterQueueList.querySelectorAll(".queue-item");
    buttons.forEach(function (btn, i) {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      const tag = btn.querySelector(".queue-item__playing-tag");
      if (tag) tag.hidden = !active;
      if (active && scrollIntoView && typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  function renderTheaterSlide() {
    const items = state.theater.items;
    const idx = state.theater.index;
    const video = items[idx];
    if (!video) return;

    const domainObj = state.data && state.data.domainById[video.domain];
    const domainLabel = domainObj ? domainObj.shortLabel || domainObj.label : "";
    dom.theaterDomainBadge.textContent = domainLabel;
    dom.theaterDomainBadge.hidden = !domainLabel;

    dom.theaterStatusBadge.className =
      "modal__chip modal__chip--status-" + normalizeStatus(video.status);
    dom.theaterStatusBadge.textContent = video.prLabel || "";
    dom.theaterStatusBadge.hidden = !video.prLabel;

    dom.theaterCodeBadge.textContent = video.code ? "#" + video.code : "";
    dom.theaterCodeBadge.hidden = !video.code;

    dom.theaterTitle.textContent = video.title || video.caseName || "仿真演示视频";
    dom.theaterCounter.textContent = idx + 1 + " / " + items.length;

    dom.theaterModuleLine.textContent = video.moduleName || "";
    dom.theaterModuleLine.hidden = !video.moduleName;

    dom.theaterSummary.textContent = video.summary || "";
    dom.theaterSummary.hidden = !video.summary;

    clearNode(dom.theaterBadges);
    video.badges.forEach(function (b) {
      dom.theaterBadges.appendChild(createBadgeElement(b, true));
    });
    const theaterLightboxItems = getVideoLightboxItems(video);
    if (theaterLightboxItems.length > 0) {
      const thGalBtn = el("button", "badge badge--gallery-btn badge--gallery-btn-dark");
      thGalBtn.type = "button";
      thGalBtn.appendChild(iconZoom());
      thGalBtn.appendChild(el("span", "", "查看细节图集 (" + theaterLightboxItems.length + " 张)"));
      thGalBtn.addEventListener("click", function () {
        openLightbox(theaterLightboxItems, 0, thGalBtn);
      });
      dom.theaterBadges.appendChild(thGalBtn);
    }

    const techParts = [];
    if (video.resolution) techParts.push(video.resolution);
    const dur = formatDuration(video.durationSec);
    if (dur) techParts.push(dur);
    const sz = formatSize(video.sizeMB);
    if (sz) techParts.push(sz);
    if (video.caseName) techParts.push(video.caseName);
    dom.theaterTechMeta.textContent = techParts.join(" · ");

    const disableNav = items.length <= 1;
    dom.theaterPrev.disabled = disableNav;
    dom.theaterNext.disabled = disableNav;
    dom.theaterPrevBtn.disabled = disableNav;
    dom.theaterNextBtn.disabled = disableNav;

    syncActiveQueueItem(true);

    const tv = dom.theaterVideo;
    tv.pause();
    if (video.poster) {
      tv.poster = video.poster;
    } else {
      tv.removeAttribute("poster");
    }
    tv.src = video.src || "";
    tv.muted = true;
    tv.loop = state.cinemaPlayMode === "loop";
    applyVideoPlaybackRate(tv);
    tv.load();

    const playPromise = tv.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        // Gracefully ignore mobile autoplay restrictions
      });
    }
  }

  function openTheater(videos, startIndex, openerEl, options) {
    if (!Array.isArray(videos) || videos.length === 0) return;

    pauseAllInlineVideos();

    const opts = options || {};
    if (opts.forcePlayMode) {
      setCinemaPlayMode(opts.forcePlayMode, false);
    } else if (!state.userSetPlayMode) {
      setCinemaPlayMode("loop", false);
    }

    state.theater.isOpen = true;
    state.theater.items = videos.slice();
    state.theater.index = Math.max(0, Math.min(startIndex || 0, videos.length - 1));
    state.theater.contextLabel = opts.contextLabel || buildFilterContextLabel();
    state.theater.openerEl = openerEl || null;

    syncTheaterSpeedUI();
    syncTheaterPlaymodeUI();
    buildTheaterQueue();
    renderTheaterSlide();

    dom.theaterModal.classList.add("is-open");
    dom.theaterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    updateFabVisibility();

    if (dom.theaterPanel) {
      dom.theaterPanel.focus();
    } else {
      dom.theaterClose.focus();
    }
  }

  function closeTheater() {
    if (!state.theater.isOpen) return;

    dom.theaterVideo.pause();
    state.theater.isOpen = false;
    dom.theaterModal.classList.remove("is-open");
    dom.theaterModal.setAttribute("aria-hidden", "true");

    if (!state.lightbox.isOpen) {
      document.body.classList.remove("modal-open");
      resumeAmbientInlineVideosIfVisible();
    }
    updateFabVisibility();

    if (state.theater.openerEl && document.contains(state.theater.openerEl)) {
      state.theater.openerEl.focus();
    }
    state.theater.openerEl = null;
  }

  function stepTheater(delta) {
    if (!state.theater.isOpen || state.theater.items.length <= 1) return;
    const len = state.theater.items.length;
    state.theater.index = (state.theater.index + delta + len) % len;
    renderTheaterSlide();
  }

  /* ------------------------------------------------------------------------
     Image Lightbox Modal (`#lightbox-modal`)
     ------------------------------------------------------------------------ */
  function renderLightboxSlide() {
    const items = state.lightbox.items;
    const idx = state.lightbox.index;
    const item = items[idx];
    if (!item) return;

    dom.lightboxTag.textContent = item.tag || "";
    dom.lightboxTag.hidden = !item.tag;
    dom.lightboxTitle.textContent = item.title || "高清细节预览";
    dom.lightboxCounter.textContent = idx + 1 + " / " + items.length;
    dom.lightboxCaption.textContent = item.caption || "";
    dom.lightboxCaption.hidden = !item.caption;

    dom.lightboxImg.src = item.src;
    dom.lightboxImg.alt = item.title || item.caption || "预览图";

    const disableNav = items.length <= 1;
    dom.lightboxPrev.disabled = disableNav;
    dom.lightboxNext.disabled = disableNav;

    const thumbBtns = dom.lightboxThumbs.querySelectorAll(".lightbox__thumb-btn");
    thumbBtns.forEach(function (btn, i) {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "true" : "false");
      if (active && typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
  }

  function buildLightboxThumbs() {
    clearNode(dom.lightboxThumbs);
    const items = state.lightbox.items;
    if (items.length <= 1) {
      dom.lightboxThumbs.hidden = true;
      return;
    }
    dom.lightboxThumbs.hidden = false;

    const frag = document.createDocumentFragment();
    items.forEach(function (item, idx) {
      const btn = el("button", "lightbox__thumb-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", "切换到第 " + (idx + 1) + " 张：" + (item.title || ""));
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        state.lightbox.index = idx;
        renderLightboxSlide();
      });
      frag.appendChild(btn);
    });
    dom.lightboxThumbs.appendChild(frag);
  }

  function openLightbox(items, startIndex, openerEl) {
    if (!Array.isArray(items) || items.length === 0) return;

    pauseAllInlineVideos();

    state.lightbox.isOpen = true;
    state.lightbox.items = items;
    state.lightbox.index = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    state.lightbox.openerEl = openerEl || null;

    buildLightboxThumbs();
    renderLightboxSlide();

    dom.lightboxModal.classList.add("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    updateFabVisibility();

    if (dom.lightboxPanel) {
      dom.lightboxPanel.focus();
    } else {
      dom.lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!state.lightbox.isOpen) return;

    state.lightbox.isOpen = false;
    dom.lightboxModal.classList.remove("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "true");

    if (!state.theater.isOpen) {
      document.body.classList.remove("modal-open");
      resumeAmbientInlineVideosIfVisible();
    }
    updateFabVisibility();

    if (state.lightbox.openerEl && document.contains(state.lightbox.openerEl)) {
      state.lightbox.openerEl.focus();
    }
    state.lightbox.openerEl = null;
  }

  function stepLightbox(delta) {
    if (!state.lightbox.isOpen || state.lightbox.items.length <= 1) return;
    const len = state.lightbox.items.length;
    state.lightbox.index = (state.lightbox.index + delta + len) % len;
    renderLightboxSlide();
  }

  /* ------------------------------------------------------------------------
     Scroll UI Helpers (Sticky Bar Shadow & Floating Back-to-Top)
     ------------------------------------------------------------------------ */
  function updateFabVisibility() {
    if (!dom.fabBackTop) return;
    const modalOpen = state.theater.isOpen || state.lightbox.isOpen;
    const shouldShow = !modalOpen && window.scrollY > 500;
    dom.fabBackTop.hidden = false;
    dom.fabBackTop.classList.toggle("is-visible", shouldShow);
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Theme Toggle
    if (dom.btnThemeToggle) {
      applyTheme(getCurrentTheme(), false);
      dom.btnThemeToggle.addEventListener("click", toggleTheme);
    }

    // Hero CTAs
    if (dom.btnHeroCinema) {
      dom.btnHeroCinema.addEventListener("click", function () {
        if (!state.data || state.data.videos.length === 0) return;
        openTheater(state.data.videos, 0, dom.btnHeroCinema, {
          contextLabel: "全部 " + state.data.videos.length + " 段任务连播",
          forcePlayMode: "auto"
        });
      });
    }

    if (dom.btnHeroFeatured) {
      dom.btnHeroFeatured.addEventListener("click", function () {
        switchToFeaturedSuite(state.activeBentoSuiteId);
      });
    }

    // Domain Filter Pills Delegation
    dom.domainFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-domain-filter]");
      if (!btn) return;
      const nextDomain = btn.getAttribute("data-domain-filter");
      if (!nextDomain) return;

      const domainObj = state.data && state.data.domainById[nextDomain];
      const isFeaturedPill =
        nextDomain === "featured" || Boolean(domainObj && domainObj.isFeaturedFilter);

      if (state.viewMode === "featured") {
        if (isFeaturedPill) return;
        state.viewMode = state.lastBrowseViewMode || "grid";
        syncViewModeUI();
      } else if (nextDomain === state.activeDomain) {
        return;
      }

      state.activeDomain = nextDomain;
      renderDomainFilters();
      renderShowcase();
      scrollToControlBarIfStuck();
    });

    // 3-Mode View Switch
    dom.viewModeSwitch.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      const nextMode = btn.getAttribute("data-view");
      if (!nextMode || nextMode === state.viewMode) return;

      state.viewMode = nextMode;
      if (nextMode === "grid" || nextMode === "modules") {
        state.lastBrowseViewMode = nextMode;
      }
      syncViewModeUI();
      renderDomainFilters();
      renderShowcase();
      scrollToControlBarIfStuck();
    });

    // Instant Search Input (with IME composition support)
    let searchTimer = null;
    function commitSearch() {
      const nextVal = dom.searchInput.value;
      if (nextVal === state.searchQuery && state.viewMode !== "featured") {
        syncSearchUI();
        return;
      }
      state.searchQuery = nextVal;
      syncSearchUI();

      if (state.viewMode === "featured" && nextVal.trim()) {
        state.viewMode = state.lastBrowseViewMode || "grid";
        syncViewModeUI();
        renderDomainFilters();
      }

      renderShowcase();
    }

    dom.searchInput.addEventListener("compositionstart", function () {
      state.isComposing = true;
    });

    dom.searchInput.addEventListener("compositionend", function () {
      state.isComposing = false;
      window.clearTimeout(searchTimer);
      commitSearch();
    });

    dom.searchInput.addEventListener("input", function () {
      syncSearchUI();
      if (state.isComposing) return;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(commitSearch, 45);
    });

    dom.searchClear.addEventListener("click", function () {
      window.clearTimeout(searchTimer);
      dom.searchInput.value = "";
      state.searchQuery = "";
      syncSearchUI();
      renderShowcase();
      dom.searchInput.focus();
    });

    // Status Segmented Pills
    dom.statusFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      const nextStatus = btn.getAttribute("data-status");
      if (!nextStatus) return;

      if (state.viewMode === "featured") {
        state.viewMode = state.lastBrowseViewMode || "grid";
        syncViewModeUI();
        renderDomainFilters();
      } else if (nextStatus === state.activeStatus) {
        return;
      }

      state.activeStatus = nextStatus;
      syncStatusUI();
      renderShowcase();
      scrollToControlBarIfStuck();
    });

    // Grid Density Toggle (3列 / 4列)
    dom.gridColsGroup.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-cols]");
      if (!btn) return;
      const cols = Number(btn.getAttribute("data-cols"));
      if ((cols !== 3 && cols !== 4) || cols === state.gridCols) return;

      state.gridCols = cols;
      dom.gridColsGroup.querySelectorAll("[data-cols]").forEach(function (b) {
        const active = Number(b.getAttribute("data-cols")) === cols;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      const grid = dom.showcaseRoot.querySelector(".showcase-grid");
      if (grid) grid.setAttribute("data-cols", String(cols));
    });

    // Toolbar Launch Cinema with Currently Filtered Playlist
    dom.btnCinemaFiltered.addEventListener("click", function () {
      if (!state.data) return;
      const playlist =
        state.viewMode === "featured" ? getFeaturedVideos() : getFilteredVideos();
      if (playlist.length === 0) return;
      openTheater(playlist, 0, dom.btnCinemaFiltered, {
        contextLabel: buildFilterContextLabel(),
        forcePlayMode: "auto"
      });
    });

    // Theater Queue Click Delegation
    dom.theaterQueueList.addEventListener("click", function (e) {
      const item = e.target.closest("[data-queue-index]");
      if (!item) return;
      const idx = Number(item.getAttribute("data-queue-index"));
      if (!Number.isFinite(idx) || idx < 0 || idx >= state.theater.items.length) return;
      if (idx === state.theater.index) {
        if (dom.theaterVideo.paused) {
          dom.theaterVideo.play().catch(function () {});
        }
        return;
      }
      state.theater.index = idx;
      renderTheaterSlide();
    });

    // Theater Speed & Playback Mode Controls
    dom.theaterSpeedGroup.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-speed]");
      if (!btn) return;
      setPlaybackRate(btn.getAttribute("data-speed"));
    });

    dom.theaterPlaymodeGroup.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-playmode]");
      if (!btn) return;
      setCinemaPlayMode(btn.getAttribute("data-playmode"), true);
    });

    // Theater Video Sync & Auto-Advance on Ended
    dom.theaterVideo.addEventListener("loadedmetadata", function () {
      applyVideoPlaybackRate(dom.theaterVideo);
    });
    dom.theaterVideo.addEventListener("play", function () {
      applyVideoPlaybackRate(dom.theaterVideo);
    });
    dom.theaterVideo.addEventListener("ended", function () {
      if (
        state.theater.isOpen &&
        state.cinemaPlayMode === "auto" &&
        state.theater.items.length > 1
      ) {
        stepTheater(1);
      }
    });

    // Modal Buttons & Backdrop Close
    dom.theaterClose.addEventListener("click", closeTheater);
    dom.theaterPrev.addEventListener("click", function () {
      stepTheater(-1);
    });
    dom.theaterNext.addEventListener("click", function () {
      stepTheater(1);
    });
    dom.theaterPrevBtn.addEventListener("click", function () {
      stepTheater(-1);
    });
    dom.theaterNextBtn.addEventListener("click", function () {
      stepTheater(1);
    });

    dom.lightboxClose.addEventListener("click", closeLightbox);
    dom.lightboxPrev.addEventListener("click", function () {
      stepLightbox(-1);
    });
    dom.lightboxNext.addEventListener("click", function () {
      stepLightbox(1);
    });

    document.addEventListener("click", function (e) {
      const closeTarget = e.target.getAttribute && e.target.getAttribute("data-close-modal");
      if (closeTarget === "theater") closeTheater();
      if (closeTarget === "lightbox") closeLightbox();
    });

    // Floating Back-to-Top
    if (dom.fabBackTop) {
      dom.fabBackTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Keyboard Shortcuts
    document.addEventListener("keydown", function (e) {
      const activeEl = document.activeElement;
      const tagName = activeEl && activeEl.tagName ? activeEl.tagName.toUpperCase() : "";
      const isTextInput =
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT" ||
        Boolean(activeEl && activeEl.isContentEditable);

      // `/` focuses search input when outside inputs and modals
      if (
        e.key === "/" &&
        !isTextInput &&
        !state.theater.isOpen &&
        !state.lightbox.isOpen &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault();
        if (dom.searchInput) {
          dom.searchInput.focus();
          dom.searchInput.select();
        }
        return;
      }

      if (e.key === "Escape") {
        if (state.lightbox.isOpen) {
          e.preventDefault();
          closeLightbox();
        } else if (state.theater.isOpen) {
          e.preventDefault();
          closeTheater();
        } else if (activeEl === dom.searchInput) {
          if (dom.searchInput.value) {
            dom.searchInput.value = "";
            state.searchQuery = "";
            syncSearchUI();
            renderShowcase();
          } else {
            dom.searchInput.blur();
          }
        }
        return;
      }

      if (state.lightbox.isOpen) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepLightbox(1);
        }
        return;
      }

      if (state.theater.isOpen) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepTheater(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepTheater(1);
        } else if (e.key === " " || e.code === "Space") {
          if (
            isTextInput ||
            tagName === "BUTTON" ||
            tagName === "A" ||
            activeEl === dom.theaterVideo
          ) {
            return;
          }
          e.preventDefault();
          if (dom.theaterVideo.paused) {
            dom.theaterVideo.play().catch(function () {});
          } else {
            dom.theaterVideo.pause();
          }
        }
      }
    });

    // Passive Scroll Handler for Sticky Bar Elevation & Back-to-Top FAB
    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          if (dom.controlBar) {
            const rect = dom.controlBar.getBoundingClientRect();
            dom.controlBar.classList.toggle("is-stuck", rect.top <= 1 && window.scrollY > 24);
          }
          updateFabVisibility();
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();

    if (!window.SHOWCASE_DATA || typeof window.SHOWCASE_DATA !== "object") {
      if (dom.heroSubtitle) {
        dom.heroSubtitle.textContent =
          "未检测到演示数据集（data.js），请确保数据文件位于同一目录。";
      }
      renderShowcase();
      return;
    }

    state.data = normalizeShowcaseData(window.SHOWCASE_DATA);

    if (state.data.featuredSuites.length > 0 && !state.activeBentoSuiteId) {
      const hammerSuite = state.data.featuredSuites.find(function (s) {
        return s && s.id === "hammer";
      });
      state.activeBentoSuiteId = hammerSuite
        ? hammerSuite.id
        : state.data.featuredSuites[0].id;
    }

    renderHero();
    syncViewModeUI();
    syncStatusUI();
    syncSearchUI();
    renderDomainFilters();
    renderShowcase();
    updateFabVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

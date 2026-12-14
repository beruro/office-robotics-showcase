(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    data: null,
    activeSuiteId: "all",
    viewMode: "full", // "full" | "wall"
    wallCols: 3,      // 2 | 3 | 4
    playbackRate: 1,  // 0.5 | 1 | 1.5 | 2
    loop: true,
    theater: {
      isOpen: false,
      items: [],
      index: 0,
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
    kpiGrid: document.getElementById("kpi-grid"),
    controlBar: document.getElementById("control-bar"),
    suiteFilters: document.getElementById("suite-filters"),
    viewModeSwitch: document.getElementById("view-mode-switch"),
    viewWallLabel: document.getElementById("view-wall-label"),
    btnPlayAll: document.getElementById("btn-play-all"),
    btnPauseAll: document.getElementById("btn-pause-all"),
    globalSpeedGroup: document.getElementById("global-speed-group"),
    btnLoopToggle: document.getElementById("btn-loop-toggle"),
    wallColsControl: document.getElementById("wall-cols-control"),
    wallColsGroup: document.getElementById("wall-cols-group"),
    playbackStatus: document.getElementById("playback-status"),
    showcaseRoot: document.getElementById("showcase-root"),
    footerBrand: document.getElementById("footer-brand"),

    // Theater Modal
    theaterModal: document.getElementById("theater-modal"),
    theaterSuiteBadge: document.getElementById("theater-suite-badge"),
    theaterCodeBadge: document.getElementById("theater-code-badge"),
    theaterTitle: document.getElementById("theater-title"),
    theaterCounter: document.getElementById("theater-counter"),
    theaterClose: document.getElementById("theater-close"),
    theaterVideo: document.getElementById("theater-video"),
    theaterPrev: document.getElementById("theater-prev"),
    theaterNext: document.getElementById("theater-next"),
    theaterPrevBtn: document.getElementById("theater-prev-btn"),
    theaterNextBtn: document.getElementById("theater-next-btn"),
    theaterSummary: document.getElementById("theater-summary"),
    theaterBadges: document.getElementById("theater-badges"),
    theaterTechMeta: document.getElementById("theater-tech-meta"),
    theaterSpeedGroup: document.getElementById("theater-speed-group"),
    theaterLoopToggle: document.getElementById("theater-loop-toggle"),

    // Lightbox Modal
    lightboxModal: document.getElementById("lightbox-modal"),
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
     Safe DOM & Formatting Helpers
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function createSvg(viewBox, paths, className) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);

    paths.forEach(function (spec) {
      const p = document.createElementNS(SVG_NS, spec.tag || "path");
      Object.keys(spec).forEach(function (key) {
        if (key !== "tag") p.setAttribute(key, spec[key]);
      });
      svg.appendChild(p);
    });
    return svg;
  }

  function iconExpand() {
    return createSvg(
      "0 0 16 16",
      [
        { d: "M10 2.5h3.5V6", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" },
        { d: "M13.5 2.5 9.2 6.8", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" },
        { d: "M6 13.5H2.5V10", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" },
        { d: "M2.5 13.5 6.8 9.2", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }
      ],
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

  function iconPlaySmall() {
    return createSvg(
      "0 0 16 16",
      [{ d: "M4.5 3.1a.65.65 0 0 1 1-.55l7.4 4.9a.65.65 0 0 1 0 1.1l-7.4 4.9a.65.65 0 0 1-1-.55V3.1Z", fill: "currentColor" }],
      "icon"
    );
  }

  function iconPauseSmall() {
    return createSvg(
      "0 0 16 16",
      [
        { tag: "rect", x: "3.6", y: "3", width: "3", height: "10", rx: "0.9", fill: "currentColor" },
        { tag: "rect", x: "9.4", y: "3", width: "3", height: "10", rx: "0.9", fill: "currentColor" }
      ],
      "icon"
    );
  }

  function formatDuration(sec) {
    if (typeof sec !== "number" || !Number.isFinite(sec) || sec <= 0) return "";
    if (sec >= 60) {
      const m = Math.floor(sec / 60);
      const s = Math.round(sec % 60);
      return m + ":" + (s < 10 ? "0" : "") + s;
    }
    return (sec < 10 ? sec.toFixed(1) : Math.round(sec)) + "s";
  }

  function formatSize(mb) {
    if (typeof mb !== "number" || !Number.isFinite(mb) || mb <= 0) return "";
    return mb >= 10 ? mb.toFixed(1) + " MB" : mb.toFixed(2).replace(/\.?0+$/, "") + " MB";
  }

  function isVerifiedText(text) {
    if (!text) return false;
    return /(1\/1|7\/7|100%|reward|pass|verified|0\s*collisions|spill\s*0\.0|全拒|成功|通过|达标|零穿透|0\s*穿透|零误触|无穿透|无碰撞|完好|✓|✅)/i.test(
      String(text)
    );
  }

  function getSuites() {
    if (!state.data || !Array.isArray(state.data.suites)) return [];
    return state.data.suites;
  }

  function getVisibleSuites() {
    const suites = getSuites();
    if (state.activeSuiteId === "all") return suites;
    return suites.filter(function (s) {
      return s.id === state.activeSuiteId;
    });
  }

  function getTotalVideoCount(suites) {
    return suites.reduce(function (acc, suite) {
      return acc + (Array.isArray(suite.videos) ? suite.videos.length : 0);
    }, 0);
  }

  function getVisiblePlaylist() {
    const list = [];
    getVisibleSuites().forEach(function (suite) {
      const videos = Array.isArray(suite.videos) ? suite.videos : [];
      videos.forEach(function (video) {
        list.push({ suite: suite, video: video });
      });
    });
    return list;
  }

  function getSuiteLightboxItems(suite) {
    const items = [];
    const seen = Object.create(null);
    const prefix = (suite.index ? suite.index + " " : "") + (suite.name || "");
    const gallery = Array.isArray(suite.gallery) ? suite.gallery : [];

    // Pre-index gallery metadata by src so deduplicated heroImage retains its rich caption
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
      pushUnique({
        src: suite.refImage,
        tag: prefix + " · 实拍参考图",
        title: (suite.name || "资产") + " — 真实世界参考图",
        caption: suite.refCaption || ""
      });
    }
    if (suite.heroImage) {
      const match = galleryBySrc[suite.heroImage];
      pushUnique({
        src: suite.heroImage,
        tag: prefix + " · MuJoCo 1:1 渲染",
        title: (match && match.title) || ((suite.name || "资产") + " — 1:1 MuJoCo 仿真渲染"),
        caption: (match && match.caption) || suite.heroCaption || ""
      });
    }
    gallery.forEach(function (g) {
      if (!g || !g.src) return;
      pushUnique({
        src: g.src,
        tag: prefix + " · 细节验证图",
        title: g.title || (suite.name + " 细节图"),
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

  /* ------------------------------------------------------------------------
     Video Sync & Playback Controls
     ------------------------------------------------------------------------ */
  function getGridVideos(container) {
    const scope = container || dom.showcaseRoot;
    return Array.prototype.slice.call(scope.querySelectorAll("video[data-grid-video='true']"));
  }

  function applyVideoSettings(videoEl) {
    if (!videoEl) return;
    videoEl.loop = state.loop;
    videoEl.defaultPlaybackRate = state.playbackRate;
    try {
      videoEl.playbackRate = state.playbackRate;
    } catch (_err) {
      // Ignore rare browser errors before media initialization
    }
  }

  function syncAllVideos() {
    getGridVideos().forEach(applyVideoSettings);
    applyVideoSettings(dom.theaterVideo);
    updatePlaybackStatus();
  }

  function playVideosInScope(scope) {
    const videos = getGridVideos(scope);
    videos.forEach(function (v) {
      v.muted = true;
      applyVideoSettings(v);
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          // Gracefully ignore browser autoplay/abort rejections
        });
      }
    });
    updatePlaybackStatus();
  }

  function pauseVideosInScope(scope) {
    getGridVideos(scope).forEach(function (v) {
      if (!v.paused) {
        v.pause();
      }
    });
    updatePlaybackStatus();
  }

  function setPlaybackRate(rate) {
    const parsed = Number(rate);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    state.playbackRate = parsed;

    [dom.globalSpeedGroup, dom.theaterSpeedGroup].forEach(function (group) {
      if (!group) return;
      const btns = group.querySelectorAll("[data-speed]");
      btns.forEach(function (btn) {
        const active = Number(btn.getAttribute("data-speed")) === parsed;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });

    syncAllVideos();
  }

  function setLoopEnabled(enabled) {
    state.loop = Boolean(enabled);

    [dom.btnLoopToggle, dom.theaterLoopToggle].forEach(function (btn) {
      if (!btn) return;
      btn.classList.toggle("is-active", state.loop);
      btn.setAttribute("aria-pressed", state.loop ? "true" : "false");
    });

    syncAllVideos();
  }

  function updatePlaybackStatus() {
    if (!dom.playbackStatus) return;
    const videos = getGridVideos();
    const total = videos.length;
    let playing = 0;
    videos.forEach(function (v) {
      if (!v.paused && !v.ended) playing += 1;
    });

    clearNode(dom.playbackStatus);
    const dot = el("span", "playback-status__dot");
    dot.setAttribute("aria-hidden", "true");
    dom.playbackStatus.appendChild(dot);

    const rateLabel = state.playbackRate + "×";
    if (total === 0) {
      dom.playbackStatus.classList.remove("is-playing");
      dom.playbackStatus.appendChild(document.createTextNode("无视频"));
    } else if (playing > 0) {
      dom.playbackStatus.classList.add("is-playing");
      dom.playbackStatus.appendChild(
        document.createTextNode("播放中 " + playing + "/" + total + " · " + rateLabel)
      );
    } else {
      dom.playbackStatus.classList.remove("is-playing");
      dom.playbackStatus.appendChild(
        document.createTextNode("当前 " + total + " 段 · " + rateLabel)
      );
    }
  }

  /* ------------------------------------------------------------------------
     Header, KPI & Filter Rendering
     ------------------------------------------------------------------------ */
  function renderHero() {
    const data = state.data;
    const suites = getSuites();
    const totalVideos = getTotalVideoCount(suites);

    if (data.title) {
      document.title = data.title;
      dom.heroTitle.textContent = data.title;
      dom.footerBrand.textContent = data.title;
    }
    if (data.subtitle) {
      dom.heroSubtitle.textContent = data.subtitle;
    }

    // Update wall toggle label dynamically with exact total count
    clearNode(dom.viewWallLabel);
    dom.viewWallLabel.appendChild(document.createTextNode("纯视频墙"));
    dom.viewWallLabel.appendChild(
      el("span", "hide-md", "（一屏速览全部 " + totalVideos + " 段）")
    );

    if (dom.heroMetaNote) {
      dom.heroMetaNote.textContent =
        suites.length + " 套资产 · " + totalVideos + " 段仿真视频 · 离线直开";
    }

    // KPI Cards
    clearNode(dom.kpiGrid);
    const stats = Array.isArray(data.stats) ? data.stats : [];
    stats.forEach(function (stat) {
      if (!stat) return;
      const card = el("div", "kpi-card");
      card.appendChild(el("div", "kpi-card__value", stat.value || "—"));
      card.appendChild(el("div", "kpi-card__label", stat.label || ""));
      dom.kpiGrid.appendChild(card);
    });
  }

  function renderSuiteFilters() {
    clearNode(dom.suiteFilters);
    const suites = getSuites();
    const totalVideos = getTotalVideoCount(suites);

    // "All" pill
    const allBtn = el(
      "button",
      "filter-pill" + (state.activeSuiteId === "all" ? " is-active" : "")
    );
    allBtn.type = "button";
    allBtn.setAttribute("role", "tab");
    allBtn.setAttribute("aria-selected", state.activeSuiteId === "all" ? "true" : "false");
    allBtn.setAttribute("data-suite-filter", "all");
    allBtn.appendChild(el("span", "filter-pill__label", "全部任务"));
    allBtn.appendChild(el("span", "filter-pill__count", String(totalVideos)));
    dom.suiteFilters.appendChild(allBtn);

    suites.forEach(function (suite) {
      const isActive = state.activeSuiteId === suite.id;
      const btn = el("button", "filter-pill" + (isActive ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.setAttribute("data-suite-filter", suite.id);

      const rawName = String(suite.name || suite.id || "");
      const idx = suite.index ? String(suite.index) : "";
      if (idx && !rawName.startsWith(idx)) {
        btn.appendChild(el("span", "filter-pill__idx", idx));
      }
      btn.appendChild(el("span", "filter-pill__label", rawName));

      const count = Array.isArray(suite.videos) ? suite.videos.length : 0;
      btn.appendChild(el("span", "filter-pill__count", String(count)));
      dom.suiteFilters.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     Video Card Builder (Shared by Full Mode & Pure Video Wall Mode)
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

  function createVideoCard(suite, video, options) {
    const isWall = Boolean(options && options.isWall);
    const playlist = options.playlist;
    const playlistIndex = options.playlistIndex;

    const card = el("article", "video-card" + (isWall ? " video-card--wall" : ""));

    // Video Stage
    const stage = el("div", "video-stage");

    const videoEl = document.createElement("video");
    videoEl.controls = true;
    videoEl.playsInline = true;
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("webkit-playsinline", "");
    videoEl.setAttribute("x5-playsinline", "true");
    videoEl.setAttribute("x5-video-player-type", "h5");
    videoEl.muted = true;
    videoEl.setAttribute("muted", "");
    videoEl.loop = state.loop;
    videoEl.preload = "metadata";
    videoEl.setAttribute("data-grid-video", "true");
    if (video.poster) {
      videoEl.poster = video.poster;
    }
    if (video.src) {
      videoEl.src = video.src;
    }
    applyVideoSettings(videoEl);

    videoEl.addEventListener("loadedmetadata", function () {
      applyVideoSettings(videoEl);
    });
    videoEl.addEventListener("play", function () {
      applyVideoSettings(videoEl);
      card.classList.add("is-playing");
      updatePlaybackStatus();
    });
    videoEl.addEventListener("pause", function () {
      card.classList.remove("is-playing");
      updatePlaybackStatus();
    });
    videoEl.addEventListener("ended", function () {
      card.classList.remove("is-playing");
      updatePlaybackStatus();
    });

    stage.appendChild(videoEl);

    // Top Overlay Bar (does not collide with bottom native video controls)
    const topBar = el("div", "video-stage__top");
    const leftGroup = el("div", "video-stage__left");

    if (video.code) {
      leftGroup.appendChild(el("span", "stage-pill stage-pill--code", video.code));
    }
    if (isWall && suite) {
      const suiteLabel =
        (suite.index ? suite.index + " " : "") + (suite.name || suite.id || "");
      leftGroup.appendChild(el("span", "stage-pill stage-pill--suite", suiteLabel));
    }

    const rightGroup = el("div", "video-stage__right");

    const metaParts = [];
    const dur = formatDuration(video.durationSec);
    const sz = formatSize(video.sizeMB);
    if (dur) metaParts.push(dur);
    if (sz) metaParts.push(sz);
    if (metaParts.length > 0) {
      rightGroup.appendChild(
        el("span", "stage-pill stage-pill--meta", metaParts.join(" · "))
      );
    }

    const theaterBtn = el("button", "theater-btn");
    theaterBtn.type = "button";
    theaterBtn.setAttribute("aria-label", "在影院模式中查看大图播放：" + (video.title || video.code || ""));
    theaterBtn.appendChild(iconExpand());
    theaterBtn.appendChild(el("span", "", "影院大图"));
    theaterBtn.addEventListener("click", function () {
      openTheater(playlist, playlistIndex, theaterBtn);
    });
    rightGroup.appendChild(theaterBtn);

    topBar.appendChild(leftGroup);
    topBar.appendChild(rightGroup);
    stage.appendChild(topBar);
    card.appendChild(stage);

    // Card Body
    const body = el("div", "video-card__body");

    const titleRow = el("div", "video-card__title-row");
    titleRow.appendChild(
      el("h4", "video-card__title", video.title || video.caseName || video.code || "仿真演示")
    );
    if (
      !isWall &&
      video.caseName &&
      video.caseName !== video.title &&
      video.caseName !== video.code
    ) {
      const caseSpan = el("span", "video-card__case", video.caseName);
      caseSpan.title = video.caseName;
      titleRow.appendChild(caseSpan);
    }
    body.appendChild(titleRow);

    if (video.summary) {
      body.appendChild(el("p", "video-card__summary", video.summary));
    }

    const badges = Array.isArray(video.badges) ? video.badges : [];
    if (badges.length > 0) {
      const badgeRow = el("div", "badge-row");
      badges.forEach(function (b) {
        if (b) badgeRow.appendChild(createBadgeElement(b, false));
      });
      body.appendChild(badgeRow);
    }

    card.appendChild(body);
    return card;
  }

  /* ------------------------------------------------------------------------
     Full Mode Renderer
     ------------------------------------------------------------------------ */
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

  function renderFullMode(suites, playlist) {
    const wrapper = el("div", "suite-list");

    // Precompute starting index in global playlist for each suite
    let videoOffset = 0;

    suites.forEach(function (suite) {
      const section = el("section", "suite-section");
      section.id = "suite-" + (suite.id || "");
      const videos = Array.isArray(suite.videos) ? suite.videos : [];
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
      metaRow.appendChild(el("span", "suite-count-badge", videos.length + " 段演示视频"));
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

      // 2. Real-vs-Sim Comparison Panel
      const highlights = Array.isArray(suite.highlights) ? suite.highlights : [];
      if (suite.refImage || suite.heroImage || highlights.length > 0) {
        const panel = el("div", "comparison-panel");

        if (suite.refImage || suite.heroImage) {
          const compGrid = el("div", "comparison-grid");

          if (suite.refImage) {
            compGrid.appendChild(
              createComparisonCard({
                src: suite.refImage,
                labelZh: "实拍参考图",
                labelEn: "REAL REFERENCE",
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
            connector.appendChild(el("span", "compare-connector__label", "1:1 还原"));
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

      // 3. Video Grid (2-column responsive)
      if (videos.length > 0) {
        const videoBlock = el("div", "video-block");
        const subHead = el("div", "subsection-head");

        const subTitle = el("h3", "subsection-title");
        subTitle.appendChild(document.createTextNode("仿真执行视频"));
        subTitle.appendChild(el("span", "subsection-title__en", "ROLLOUT VIDEOS · " + videos.length));
        subHead.appendChild(subTitle);

        const subActions = el("div", "subsection-actions");
        const suitePlayBtn = el("button", "ctrl-btn ctrl-btn--sm");
        suitePlayBtn.type = "button";
        suitePlayBtn.appendChild(iconPlaySmall());
        suitePlayBtn.appendChild(el("span", "", "播放本组"));
        suitePlayBtn.addEventListener("click", function () {
          playVideosInScope(videoBlock);
        });

        const suitePauseBtn = el("button", "ctrl-btn ctrl-btn--sm");
        suitePauseBtn.type = "button";
        suitePauseBtn.appendChild(iconPauseSmall());
        suitePauseBtn.appendChild(el("span", "", "暂停本组"));
        suitePauseBtn.addEventListener("click", function () {
          pauseVideosInScope(videoBlock);
        });

        subActions.appendChild(suitePlayBtn);
        subActions.appendChild(suitePauseBtn);
        subHead.appendChild(subActions);
        videoBlock.appendChild(subHead);

        const vGrid = el("div", "video-grid");
        videos.forEach(function (video, idx) {
          const card = createVideoCard(suite, video, {
            isWall: false,
            playlist: playlist,
            playlistIndex: videoOffset + idx
          });
          vGrid.appendChild(card);
        });
        videoBlock.appendChild(vGrid);
        section.appendChild(videoBlock);
      }

      videoOffset += videos.length;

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
          if (item.title) {
            gBody.appendChild(el("div", "gallery-card__title", item.title));
          }
          if (item.caption) {
            gBody.appendChild(el("div", "gallery-card__caption", item.caption));
          }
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

    return wrapper;
  }

  /* ------------------------------------------------------------------------
     Pure Video Wall Mode Renderer
     ------------------------------------------------------------------------ */
  function renderWallMode(playlist) {
    const shell = el("div", "wall-shell");

    const banner = el("div", "wall-banner");
    const left = el("div", "wall-banner__left");
    left.appendChild(
      el("span", "wall-banner__title", "纯视频墙模式 · 共 " + playlist.length + " 段演示视频")
    );
    left.appendChild(
      el("span", "wall-banner__tip", "点击上方「全部播放」与「2×」可同屏高速联播所有任务")
    );
    banner.appendChild(left);
    shell.appendChild(banner);

    const grid = el("div", "video-wall-grid");
    grid.setAttribute("data-cols", String(state.wallCols));

    playlist.forEach(function (entry, idx) {
      const card = createVideoCard(entry.suite, entry.video, {
        isWall: true,
        playlist: playlist,
        playlistIndex: idx
      });
      grid.appendChild(card);
    });

    shell.appendChild(grid);
    return shell;
  }

  /* ------------------------------------------------------------------------
     Main Render Orchestrator
     ------------------------------------------------------------------------ */
  function renderShowcase() {
    // Pause any existing grid videos before replacing DOM
    pauseVideosInScope(dom.showcaseRoot);
    clearNode(dom.showcaseRoot);

    const suites = getVisibleSuites();
    const playlist = getVisiblePlaylist();

    if (dom.wallColsControl) {
      dom.wallColsControl.hidden = state.viewMode !== "wall";
    }

    if (suites.length === 0 || (state.viewMode === "wall" && playlist.length === 0)) {
      const empty = el("div", "empty-state");
      empty.appendChild(el("h3", "empty-state__title", "暂无可展示的任务内容"));
      empty.appendChild(
        el("p", "empty-state__desc", "请确认 data.js 与 media/ 目录已在当前路径下生成完毕。")
      );
      dom.showcaseRoot.appendChild(empty);
      updatePlaybackStatus();
      return;
    }

    if (state.viewMode === "wall") {
      dom.showcaseRoot.appendChild(renderWallMode(playlist));
    } else {
      dom.showcaseRoot.appendChild(renderFullMode(suites, playlist));
    }

    updatePlaybackStatus();
  }

  /* ------------------------------------------------------------------------
     Theater Video Modal
     ------------------------------------------------------------------------ */
  function renderTheaterSlide() {
    const items = state.theater.items;
    const idx = state.theater.index;
    const entry = items[idx];
    if (!entry) return;

    const suite = entry.suite || {};
    const video = entry.video || {};

    const suiteLabel =
      (suite.index ? suite.index + " " : "") + (suite.name || suite.id || "");
    dom.theaterSuiteBadge.textContent = suiteLabel;
    dom.theaterSuiteBadge.hidden = !suiteLabel;

    dom.theaterCodeBadge.textContent = video.code || "";
    dom.theaterCodeBadge.hidden = !video.code;

    dom.theaterTitle.textContent = video.title || video.caseName || "仿真演示视频";
    dom.theaterCounter.textContent = idx + 1 + " / " + items.length;

    dom.theaterSummary.textContent = video.summary || "";
    dom.theaterSummary.hidden = !video.summary;

    clearNode(dom.theaterBadges);
    const badges = Array.isArray(video.badges) ? video.badges : [];
    badges.forEach(function (b) {
      if (b) dom.theaterBadges.appendChild(createBadgeElement(b, true));
    });

    const techParts = [];
    if (video.caseName) techParts.push(video.caseName);
    if (video.resolution) techParts.push(video.resolution);
    const dur = formatDuration(video.durationSec);
    if (dur) techParts.push(dur);
    const sz = formatSize(video.sizeMB);
    if (sz) techParts.push(sz);
    dom.theaterTechMeta.textContent = techParts.join(" · ");

    const disableNav = items.length <= 1;
    dom.theaterPrev.disabled = disableNav;
    dom.theaterNext.disabled = disableNav;
    dom.theaterPrevBtn.disabled = disableNav;
    dom.theaterNextBtn.disabled = disableNav;

    const tv = dom.theaterVideo;
    tv.pause();
    if (video.poster) {
      tv.poster = video.poster;
    } else {
      tv.removeAttribute("poster");
    }
    tv.src = video.src || "";
    tv.muted = true;
    applyVideoSettings(tv);
    tv.load();

    const playPromise = tv.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        // Autoplay might be deferred on some mobile WebViews; user can tap play
      });
    }
  }

  function openTheater(items, startIndex, openerEl) {
    if (!Array.isArray(items) || items.length === 0) return;

    // Pause background grid videos automatically
    pauseVideosInScope(dom.showcaseRoot);

    state.theater.isOpen = true;
    state.theater.items = items;
    state.theater.index = Math.max(0, Math.min(startIndex, items.length - 1));
    state.theater.openerEl = openerEl || null;

    renderTheaterSlide();

    dom.theaterModal.classList.add("is-open");
    dom.theaterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    dom.theaterClose.focus();
  }

  function closeTheater() {
    if (!state.theater.isOpen) return;

    dom.theaterVideo.pause();
    state.theater.isOpen = false;
    dom.theaterModal.classList.remove("is-open");
    dom.theaterModal.setAttribute("aria-hidden", "true");

    if (!state.lightbox.isOpen) {
      document.body.classList.remove("modal-open");
    }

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
     Image Lightbox Modal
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
      dom.lightboxThumbs.appendChild(btn);
    });
  }

  function openLightbox(items, startIndex, openerEl) {
    if (!Array.isArray(items) || items.length === 0) return;

    state.lightbox.isOpen = true;
    state.lightbox.items = items;
    state.lightbox.index = Math.max(0, Math.min(startIndex, items.length - 1));
    state.lightbox.openerEl = openerEl || null;

    buildLightboxThumbs();
    renderLightboxSlide();

    dom.lightboxModal.classList.add("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    dom.lightboxClose.focus();
  }

  function closeLightbox() {
    if (!state.lightbox.isOpen) return;

    state.lightbox.isOpen = false;
    dom.lightboxModal.classList.remove("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "true");

    if (!state.theater.isOpen) {
      document.body.classList.remove("modal-open");
    }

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
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Suite Filter Delegation
    dom.suiteFilters.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-suite-filter]");
      if (!btn) return;
      const nextId = btn.getAttribute("data-suite-filter");
      if (!nextId || nextId === state.activeSuiteId) return;

      state.activeSuiteId = nextId;
      renderSuiteFilters();
      renderShowcase();

      // If scrolled below the sticky bar, smoothly bring main content top into view
      const barRect = dom.controlBar.getBoundingClientRect();
      if (barRect.top <= 1 && window.scrollY > dom.controlBar.offsetTop) {
        window.scrollTo({ top: Math.max(0, dom.controlBar.offsetTop - 4), behavior: "smooth" });
      }
    });

    // View Mode Switch
    dom.viewModeSwitch.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      const nextMode = btn.getAttribute("data-view");
      if (!nextMode || nextMode === state.viewMode) return;

      state.viewMode = nextMode;
      dom.viewModeSwitch.querySelectorAll("[data-view]").forEach(function (b) {
        const active = b.getAttribute("data-view") === nextMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      renderShowcase();
    });

    // Wall Column Count Toggle
    dom.wallColsGroup.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-cols]");
      if (!btn) return;
      const cols = Number(btn.getAttribute("data-cols"));
      if (!cols || cols === state.wallCols) return;

      state.wallCols = cols;
      dom.wallColsGroup.querySelectorAll("[data-cols]").forEach(function (b) {
        const active = Number(b.getAttribute("data-cols")) === cols;
        b.classList.toggle("is-active", active);
      });

      const grid = dom.showcaseRoot.querySelector(".video-wall-grid");
      if (grid) {
        grid.setAttribute("data-cols", String(cols));
      }
    });

    // Global Play / Pause
    dom.btnPlayAll.addEventListener("click", function () {
      playVideosInScope(dom.showcaseRoot);
    });

    dom.btnPauseAll.addEventListener("click", function () {
      pauseVideosInScope(dom.showcaseRoot);
    });

    // Global & Theater Speed Controls
    function handleSpeedClick(e) {
      const btn = e.target.closest("[data-speed]");
      if (!btn) return;
      setPlaybackRate(btn.getAttribute("data-speed"));
    }
    dom.globalSpeedGroup.addEventListener("click", handleSpeedClick);
    dom.theaterSpeedGroup.addEventListener("click", handleSpeedClick);

    // Global & Theater Loop Toggles
    dom.btnLoopToggle.addEventListener("click", function () {
      setLoopEnabled(!state.loop);
    });
    dom.theaterLoopToggle.addEventListener("click", function () {
      setLoopEnabled(!state.loop);
    });

    // Theater Video Sync
    dom.theaterVideo.addEventListener("loadedmetadata", function () {
      applyVideoSettings(dom.theaterVideo);
    });
    dom.theaterVideo.addEventListener("play", function () {
      applyVideoSettings(dom.theaterVideo);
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

    // Keyboard Shortcuts
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.lightbox.isOpen) {
          e.preventDefault();
          closeLightbox();
        } else if (state.theater.isOpen) {
          e.preventDefault();
          closeTheater();
        }
        return;
      }

      if (e.key === "ArrowLeft") {
        if (state.lightbox.isOpen) {
          e.preventDefault();
          stepLightbox(-1);
        } else if (state.theater.isOpen) {
          e.preventDefault();
          stepTheater(-1);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        if (state.lightbox.isOpen) {
          e.preventDefault();
          stepLightbox(1);
        } else if (state.theater.isOpen) {
          e.preventDefault();
          stepTheater(1);
        }
      }
    });

    // Sticky Bar Elevation on Scroll
    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          const rect = dom.controlBar.getBoundingClientRect();
          dom.controlBar.classList.toggle("is-stuck", rect.top <= 1 && window.scrollY > 24);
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
      dom.heroSubtitle.textContent = "未检测到演示数据集（data.js），请确保数据文件位于同一目录。";
      renderShowcase();
      return;
    }

    state.data = window.SHOWCASE_DATA;
    renderHero();
    renderSuiteFilters();
    renderShowcase();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

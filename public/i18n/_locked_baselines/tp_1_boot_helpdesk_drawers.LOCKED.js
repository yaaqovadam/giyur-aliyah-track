/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_1_boot_helpdesk_drawers.js
 * Blocks: 01..16 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 01 (L1..L23)] ==================== */
try {
/* === GAT STARLINK & SAFED HOUSEHOLD ANALYTICS GUARD (5 DEVICES ONLY — KEEPS ALL REAL ISRAELI PHONES) === */
(function enforceSafedStarlinkIgnore() {
  try {
    var tz = (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
    var ua = navigator.userAgent || '';
    var pth = location.pathname || '/';
    var srch = location.search || '';
    var hwW = (window.screen && window.screen.width) || 0;
    var hwH = (window.screen && window.screen.height) || 0;
    var hwMin = Math.min(hwW || 9999, hwH || 9999);
    var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    var isAdminRoute = (pth === '/analytics' || pth.indexOf('/analytics/') === 0 || pth === '/concierge' || pth.indexOf('/concierge/') === 0 || /[?&]ignore_me=1\b/i.test(srch));
    var uid = '';
    var wa = '';
    var admTok = '';
    try {
      uid = localStorage.getItem('gat_uid') || '';
      wa = localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_wa_phone') || '';
      admTok = localStorage.getItem('gat_admin_session_tok') || '';
    } catch (e) {}
    var isAdminAcct = (uid === 'wa_972539332613' || uid === 'wa_972534742332' || wa === '972539332613' || wa === '972534742332' || (admTok && admTok.length > 20 && admTok.indexOf('analytics_readonly_viewer') === -1));

    // CRITICAL: Every iPhone UA contains 'CPU iPhone OS ... like Mac OS X'! Always exclude mobile UAs when checking desktop Macintosh!
    var isTrueDesktopMac = /Macintosh/i.test(ua) && !/iPhone|iPad|iPod|Android|Mobile/i.test(ua);
    var isSafed375iPhone = /iPhone/i.test(ua) && hwMin === 375;
    var isSafed5Device = (tz === 'Asia/Jerusalem') && (isTrueDesktopMac || isSafed375iPhone);

    if (isLocal || isAdminRoute || isAdminAcct || isSafed5Device) {
      if (isLocal || isAdminRoute || isAdminAcct) {
        try { localStorage.setItem('gat_safed_confirmed_v2', '1'); } catch (e) {}
      }
      try { localStorage.setItem('gat_ignore_device', '1'); } catch (e) {}
      document.cookie = 'gat_ignore_device=1; path=/; max-age=315360000; SameSite=Lax';
      window.__GAT_IGNORE_ANALYTICS__ = true;
    } else if (localStorage.getItem('gat_safed_confirmed_v2') !== '1') {
      // Self-heal real Israeli iPhones (>375px), Samsung/Pixel Androids, and /concierge-booking/ visitors mistakenly stamped earlier!
      try {
        localStorage.removeItem('gat_ignore_device');
        localStorage.removeItem('gat_ignore_analytics');
      } catch (e) {}
      document.cookie = 'gat_ignore_device=; path=/; max-age=0; SameSite=Lax';
      window.__GAT_IGNORE_ANALYTICS__ = false;
    }
  } catch (e) {}
})();
} catch (_gatBlkErr_01) {
  console.error('[GAT Block 01 Runtime Boundary Caught Error]:', _gatBlkErr_01);
}


/* ==================== [GAT ISOLATED BLOCK 02 (L24..L773)] ==================== */
try {
// === [LINE-1 SSOT START] UNIVERSAL SPOK DRAG + CLEAN ONBOARDING + APPBAR + INPUT CONTRAST ===
(function initGatLine1SingleSourceOfTruth() {
  if (window.__gatLine1SsotActive) return;
  window.__gatLine1SsotActive = true;

  var SPOK_POS_KEY = "gat_spok_fab_xy_v10";
  var SPOK_OPENED_KEY = "gat_spok_opened_v10";
  var hadInitialTab4Param = (/[?&]tab=4\b/.test(window.location.search || "") || window.location.hash === "#view-4");

  function isSearchCrawler() {
    var ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
    return /(googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|facebot|ia_archiver|applebot|twitterbot|linkedinbot|whatsapp|telegrambot|discordbot)/i.test(ua);
  }

  function injectLine1SsotCss() {
    if (document.getElementById("gat-line1-ssot-css")) return;
    var st = document.createElement("style");
    st.id = "gat-line1-ssot-css";
    st.textContent = [
      "/* 1. Appbar, Globe Pill & Language Dropdown SSOT */",
      "header.app-header { position:fixed !important; top:0 !important; left:0 !important; right:0 !important; width:100% !important; height:62px !important; background:#082548 !important; border-bottom:1px solid rgba(2,136,232,0.35) !important; box-shadow:0 2px 10px rgba(8,37,72,0.22) !important; display:flex !important; align-items:center !important; justify-content:space-between !important; padding:0 18px !important; z-index:9500 !important; }",
      ".app-header .app-nav-back:not(.visible) { display:none !important; } .app-header .app-nav-back.visible { display:inline-flex !important; align-items:center !important; justify-content:center !important; width:28px !important; height:36px !important; margin-inline-start:-6px !important; margin-inline-end:4px !important; color:#ffffff !important; text-decoration:none !important; background:transparent !important; border:none !important; cursor:pointer !important; }",
      ".app-header .app-nav-back svg { width:22px !important; height:22px !important; stroke:#ffffff !important; stroke-width:2.5 !important; stroke-linecap:round !important; stroke-linejoin:round !important; fill:none !important; }",
      ".app-header .brand { display:inline-flex !important; align-items:center !important; text-decoration:none !important; gap:0 !important; flex-shrink:0 !important; }",
      ".app-header .brand-title { font-size:1.25rem !important; font-weight:850 !important; letter-spacing:-0.4px !important; color:#ffffff !important; white-space:nowrap !important; text-decoration:none !important; }",
      ".app-header .brand-title span { color:#0298ec !important; }",
      ".app-header .header-right { display:flex !important; align-items:center !important; gap:10px !important; }",
      "body[data-gat-is-home-root='1'] .app-header .app-nav-back, body[data-gat-is-home-root='1'] #app-nav-back { display:none !important; }",
      "body[data-gat-is-home-root='1'] .app-header .brand { display:inline-flex !important; }",
      "body[data-gat-is-home-root='0'] .app-header .app-nav-back, body[data-gat-is-home-root='0'] #app-nav-back { display:inline-flex !important; }",
      "body[data-gat-is-home-root='0'] .app-header .brand { display:none !important; }",
      "@media (max-width: 410px) { .app-header { padding:0 10px !important; } .app-header .brand-title { font-size:1.1rem !important; } .app-header .header-right { gap:6px !important; } }",
      "#gat-top-search-trigger-btn { background:transparent !important; border:none !important; box-shadow:none !important; color:#ffffff !important; width:38px !important; height:40px !important; min-width:38px !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; cursor:pointer !important; padding:0 !important; margin-inline-start:auto !important; margin-inline-end:-7px !important; flex-shrink:0 !important; }",
      "#gat-top-search-trigger-btn svg { width:25px !important; height:25px !important; stroke:#ffffff !important; stroke-width:2.35 !important; fill:none !important; }",
      "#appbar-profile-btn { margin-inline-start:0 !important; }",
      ".app-header .lang-btn, #globe-lang-btn { background:transparent !important; border:none !important; box-shadow:none !important; border-radius:0 !important; padding:2px 4px !important; color:#ffffff !important; display:inline-flex !important; flex-direction:column !important; align-items:center !important; justify-content:center !important; gap:1px !important; cursor:pointer !important; height:38px !important; min-width:30px !important; }",
      ".app-header .lang-btn svg, #globe-lang-btn svg { width:17px !important; height:17px !important; min-width:17px !important; min-height:17px !important; stroke:#38bdf8 !important; fill:none !important; stroke-width:2 !important; }",
      "#gat-lang-pop { position:fixed !important; top:58px !important; right:54px !important; background:#ffffff !important; border:1.5px solid #cbd5e1 !important; border-radius:14px !important; box-shadow:0 14px 34px rgba(8,37,72,0.25) !important; padding:6px !important; z-index:99999 !important; display:none !important; flex-direction:column !important; gap:3px !important; min-width:168px !important; }",
      "html[dir='rtl'] #gat-lang-pop { right:auto !important; left:54px !important; }",
      "#gat-lang-pop.open { display:flex !important; }",
      ".gat-lang-opt { display:flex !important; align-items:center !important; justify-content:space-between !important; gap:10px !important; padding:8px 11px !important; border-radius:9px !important; border:none !important; background:transparent !important; color:#082548 !important; -webkit-text-fill-color:#082548 !important; font-size:0.84rem !important; font-weight:800 !important; cursor:pointer !important; text-align:left !important; width:100% !important; }",
      ".gat-lang-opt:hover, .gat-lang-opt.active { background:#e0f2fe !important; color:#0284c7 !important; -webkit-text-fill-color:#0284c7 !important; }",
      "/* 2. Universal 🖖 Spok Button SSOT */",
      "#gat-meet-spok-early-bar, #gat-hero-inline-spok-row, #gat-hero-spok-inline-row, #gat-hero-inline-spok-pill, #gat-ask-spok-inline-pill, #gat-ask-spok-bottom-pill { display:none !important; visibility:hidden !important; height:0 !important; margin:0 !important; padding:0 !important; overflow:hidden !important; border:none !important; }",
      "#gat-hd-fab, #gat-legacy-noop-fab, #gat-legacy-disabled-spok-fab { display:none !important; visibility:hidden !important; pointer-events:none !important; }",
      "#gat-draggable-spok-fab { position:fixed !important; width:54px !important; height:54px !important; min-width:54px !important; min-height:54px !important; border-radius:50% !important; background:radial-gradient(circle at 32% 28%, #38bdf8 0%, #0284c7 52%, #0369a1 100%) !important; border:2px solid #38bdf8 !important; box-shadow:0 6px 16px rgba(2,132,199,0.44), inset 0 1px 2px rgba(255,255,255,0.4) !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; padding:0 !important; margin:0 !important; cursor:grab !important; touch-action:none !important; user-select:none !important; -webkit-user-select:none !important; -webkit-user-drag:none !important; z-index:2147483640 !important; }",
      "#gat-draggable-spok-fab:active { cursor:grabbing !important; }",
      "#gat-draggable-spok-fab, #gat-draggable-spok-fab * { touch-action:none !important; transition:none !important; -webkit-tap-highlight-color:transparent !important; }",
      "#gat-draggable-spok-fab * { pointer-events:none !important; user-select:none !important; -webkit-user-select:none !important; -webkit-user-drag:none !important; }",
      "#gat-draggable-spok-fab .gat-vulcan-hand { font-size:34px !important; line-height:1 !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; transform:translateY(-1px) !important; pointer-events:none !important; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.32)) !important; }",
      "/* 3. Universal Input Contrast SSOT (Never white-on-white) */",
      "#loc-checkout-modal input, #loc-checkout-modal textarea, #gat-step3-popup-card input, #chk-payer-name-inp, #chk-card-last4-inp, #chk-wa-phone-inp, #chk-wa-code-inp, #gat-step3-name-inp, #gat-step3-c4-inp, #gat-prof-wa-inp, #gat-prof-otp-inp, #gat-prof-passcode-inp, #gat-hd-input, input[style*='background:#fff'], input[style*='background: #fff'], input[style*='background:#ffffff'], input[style*='background: #ffffff'] { color:#0f172a !important; -webkit-text-fill-color:#0f172a !important; background-color:#ffffff !important; caret-color:#0284c7 !important; }",
      "#loc-checkout-modal input::placeholder, #gat-step3-popup-card input::placeholder { color:#64748b !important; -webkit-text-fill-color:#64748b !important; opacity:1 !important; }",
      "#gat-topright-real-close { color:#0f172a !important; -webkit-text-fill-color:#0f172a !important; }",
      "details:not(footer details), .faq-item:not(footer .faq-item), .gat-2026-visible-20qa-bank details, [id^='gat-tab-faq'] details { background:#ffffff !important; background-color:#ffffff !important; border:1.5px solid #cbd5e1 !important; color:#082548 !important; -webkit-text-fill-color:#082548 !important; opacity:1 !important; }",
      "details:not(footer details) > summary, details:not(footer details) > summary *, .faq-item:not(footer .faq-item) > summary, .faq-item:not(footer .faq-item) > summary *, summary.gat-faq-q, summary.gat-faq-q *, summary.faq-q, summary.faq-q *, [id^='gat-tab-faq'] details > summary, [id^='gat-tab-faq'] details > summary * { color:#082548 !important; -webkit-text-fill-color:#082548 !important; font-weight:800 !important; opacity:1 !important; visibility:visible !important; }",
      "details:not(footer details), .faq-item:not(footer .faq-item), .gat-2026-visible-20qa-bank details, [id^='gat-tab-faq'] details { background:#ffffff !important; background-color:#ffffff !important; border:1.5px solid #cbd5e1 !important; color:#082548 !important; -webkit-text-fill-color:#082548 !important; opacity:1 !important; }",
      "details:not(footer details) > summary, details:not(footer details) > summary *, .faq-item:not(footer .faq-item) > summary, .faq-item:not(footer .faq-item) > summary *, summary.gat-faq-q, summary.gat-faq-q *, summary.faq-q, summary.faq-q *, [id^='gat-tab-faq'] details > summary, [id^='gat-tab-faq'] details > summary * { color:#082548 !important; -webkit-text-fill-color:#082548 !important; font-weight:800 !important; opacity:1 !important; visibility:visible !important; }",
      "/* 4. 100% SEO-Safe Pre-Onboarding & Change-Track Clean View-0 Lock (Human-only; Googlebot sees all SEO text) */",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 > *:not(#gat-onboarding-stage),",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 .exodus-alert,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 #gat-onboarded-active-hub,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 #gat-9-boxes-container,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 .obs-grid,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 #gat-seo-hub-details,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #view-0 #gat-seo-library,",
      "body:not([data-gat-seo-bot='1'])[data-gat-hide-v0-extras='1'] #gat-tab-faq-0 {",
      "  display:none !important; max-height:0 !important; overflow:hidden !important; visibility:hidden !important; opacity:0 !important; pointer-events:none !important; margin:0 !important; padding:0 !important; border:none !important;",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  }

  function isUserTrulyOnboardedAndNotInQuiz() {
    try { if (localStorage.getItem("gat_track_undone_v1") === "1") return false; } catch (e) {}
    if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
    var st = window.__gatWizardState || window.__gatWizState;
    if (st && (st.forceRetake || ["intro_q1", "q2", "q2b", "q3", "q4", "em1", "em2"].indexOf(st.mode) !== -1)) {
      return false;
    }
    try {
      var bpRaw = localStorage.getItem("gat_track_blueprint_v1");
      if (bpRaw && bpRaw.indexOf('"trackId"') !== -1) return true;
      if (window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId) return true;
    } catch (e) {}
    return false;
  }

  window.isTrueRootHubPath = function() {
    var p = (window.location.pathname || "/").replace(/\/index\.html$/i, "").replace(/\/+$/, "");
    return (p === "" || /^\/(he|fr|es|de|ru)$/i.test(p));
  };

  window.enforceCleanOnboardingOnlyOnView0 = function() {
    if (!document.body) return;
    // Always hide crawler-only .gat-hub-pillar-links for human visitors on all pages
    if (!isSearchCrawler()) {
      var pillarNavs = document.querySelectorAll(".gat-hub-pillar-links");
      for (var p = 0; p < pillarNavs.length; p++) {
        pillarNavs[p].style.setProperty("display", "none", "important");
      }
    }
    // CRITICAL: On Spoke & Form pages (anything other than /, /he/, /fr/, /es/, /de/, /ru/),
    // NEVER hide #view-0 children! Always show the spoke <article> and hide #gat-onboarding-stage.
    if (!window.isTrueRootHubPath()) {
      document.body.removeAttribute("data-gat-hide-v0-extras");
      document.body.removeAttribute("data-gat-human-new");
      var spStage = document.getElementById("gat-onboarding-stage");
      if (spStage) spStage.style.setProperty("display", "none", "important");
      var spFunnel = document.getElementById("gat-3track-funnel-card");
      if (spFunnel) spFunnel.style.setProperty("display", "none", "important");
      var spV0 = document.getElementById("view-0");
      if (spV0 && (!window.gatActiveTab || window.gatActiveTab === 0)) {
        spV0.classList.add("active");
        spV0.style.setProperty("display", "block", "important");
        var spChs = spV0.children;
        for (var k = 0; k < spChs.length; k++) {
          var cEl = spChs[k];
          if (!cEl || cEl.id === "gat-onboarding-stage" || cEl.id === "gat-3track-funnel-card") continue;
          cEl.style.removeProperty("display");
        }
      }
      return;
    }

    if (isSearchCrawler()) {
      document.body.setAttribute("data-gat-seo-bot", "1");
      document.body.removeAttribute("data-gat-hide-v0-extras");
      return;
    }
    var v0 = document.getElementById("view-0");
    var stage = document.getElementById("gat-onboarding-stage");
    var onboardedAndDone = isUserTrulyOnboardedAndNotInQuiz();
    if (!onboardedAndDone) {
      if (stage && stage.innerHTML.trim().length > 20) {
        document.body.setAttribute("data-gat-hide-v0-extras", "1");
        document.body.setAttribute("data-gat-human-new", "1");
        document.body.removeAttribute("data-gat-onboarded");
        stage.style.setProperty("display", "block", "important");
        stage.style.setProperty("visibility", "visible", "important");
        stage.style.setProperty("opacity", "1", "important");
        if (v0 && (!window.gatActiveTab || window.gatActiveTab === 0)) {
          v0.style.setProperty("display", "block", "important");
          var chs = v0.children;
          for (var i = 0; i < chs.length; i++) {
            var ch = chs[i];
            if (!ch || ch.id === "gat-onboarding-stage") continue;
            ch.style.setProperty("display", "none", "important");
          }
        }
        var faq0 = document.getElementById("gat-tab-faq-0");
        if (faq0) faq0.style.setProperty("display", "none", "important");
        var hub = document.getElementById("gat-onboarded-active-hub");
        if (hub) hub.style.setProperty("display", "none", "important");
      } else {
        document.body.removeAttribute("data-gat-hide-v0-extras");
      }
    } else {
      document.body.removeAttribute("data-gat-hide-v0-extras");
      document.body.removeAttribute("data-gat-human-new");
      document.body.setAttribute("data-gat-onboarded", "1");
    }
  };

  function setFabCoords(fab, x, y) {
    var vw = window.innerWidth || document.documentElement.clientWidth || 390;
    var vh = window.innerHeight || document.documentElement.clientHeight || 700;
    var cx = Math.max(8, Math.min(vw - 62, Math.round(x)));
    var cy = Math.max(8, Math.min(vh - 62, Math.round(y)));
    fab.style.setProperty("position", "fixed", "important");
    fab.style.setProperty("left", cx + "px", "important");
    fab.style.setProperty("top", cy + "px", "important");
    fab.style.setProperty("right", "auto", "important");
    fab.style.setProperty("bottom", "auto", "important");
    return { x: cx, y: cy };
  }

  window.markGatSpokOpenedForever = function() {
    try { localStorage.setItem("gat_spok_opened_v10", "1"); } catch (e) {}
    var row = document.getElementById("gat-static-cover-ask-spok-row");
    if (row) row.style.setProperty("display", "none", "important");
  };

  function openSpokChatNow() {
    window.markGatSpokOpenedForever();
    if (typeof window.gatOpenSpokDrawerNow === "function") {
      window.gatOpenSpokDrawerNow();
      return;
    }
    if (typeof window.toggleGatHelpdesk === "function") {
      window.toggleGatHelpdesk(true);
    }
    var d = document.getElementById("gat-hd-drawer") || document.getElementById("gat-spok-drawer");
    if (d) {
      d.classList.add("open");
      d.style.setProperty("display", "flex", "important");
      d.style.setProperty("visibility", "visible", "important");
      d.style.setProperty("opacity", "1", "important");
      d.style.setProperty("z-index", "2147483645", "important");
    }
  }

  var activeFab = null;
  var activePointerId = null;
  var isDragging = false;
  var startX = 0, startY = 0, origL = 0, origT = 0;
  var lastDragEndMs = 0, lastOpenMs = 0;

  // Normalize target element in Safari/Chrome when clicking on the 🖖 text/emoji node (nodeType === 3)
  function findSpokFabFromEvent(e) {
    var t = e && e.target;
    if (!t) return null;
    if (t.nodeType === 3) t = t.parentElement;
    if (!t) return null;
    if (t.id === "gat-draggable-spok-fab") return t;
    if (t.closest) return t.closest("#gat-draggable-spok-fab");
    while (t && t !== document.body) {
      if (t.id === "gat-draggable-spok-fab") return t;
      t = t.parentElement;
    }
    return null;
  }

  function getClientXY(e) {
    if (e.touches && e.touches.length > 0) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    if (e.changedTouches && e.changedTouches.length > 0) return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
    return { x: typeof e.clientX === "number" ? e.clientX : 0, y: typeof e.clientY === "number" ? e.clientY : 0 };
  }

  function handleDragStart(e) {
    var fab = findSpokFabFromEvent(e);
    if (!fab) return;
    if ((e.type === "mousedown" || e.pointerType === "mouse") && typeof e.button === "number" && e.button !== 0) return;

    if (e.cancelable && (e.type === "mousedown" || e.pointerType === "mouse")) {
      e.preventDefault();
    }
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();

    if (typeof e.pointerId === "number") {
      activePointerId = e.pointerId;
      try {
        if (fab.setPointerCapture) fab.setPointerCapture(e.pointerId);
      } catch (err) {}
    } else {
      activePointerId = null;
    }

    var pt = getClientXY(e);
    var r = fab.getBoundingClientRect();
    activeFab = fab;
    isDragging = false;
    startX = pt.x;
    startY = pt.y;
    origL = r.left;
    origT = r.top;
    fab.style.setProperty("transition", "none", "important");
  }

  function handleDragMove(e) {
    if (!activeFab) return;
    if (activePointerId !== null && typeof e.pointerId === "number" && e.pointerId !== activePointerId) return;
    var pt = getClientXY(e);
    var dx = pt.x - startX;
    var dy = pt.y - startY;
    if (!isDragging && Math.hypot(dx, dy) > 4) {
      isDragging = true;
      activeFab.setAttribute("data-user-dragged", "1");
      if (activeFab.parentElement !== document.body) {
        document.body.appendChild(activeFab);
      }
    }
    if (isDragging) {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      setFabCoords(activeFab, origL + dx, origT + dy);
    }
  }

  function handleDragEnd(e) {
    if (!activeFab) return;
    if (activePointerId !== null && typeof e.pointerId === "number" && e.pointerId !== activePointerId) return;
    var fab = activeFab;
    var didDrag = isDragging;
    var pid = activePointerId;
    activeFab = null;
    activePointerId = null;
    isDragging = false;

    if (pid !== null) {
      try {
        if (fab.releasePointerCapture) fab.releasePointerCapture(pid);
      } catch (err) {}
    }

    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();

    if (e.type === "pointercancel" || e.type === "touchcancel") return;

    if (didDrag) {
      lastDragEndMs = Date.now();
      var r = fab.getBoundingClientRect();
      try {
        localStorage.setItem(SPOK_POS_KEY, JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) }));
        localStorage.setItem("gat_spok_dragged_once_v1", "1");
      } catch (err) {}
    } else {
      if (Date.now() - lastOpenMs < 350) return;
      lastOpenMs = Date.now();
      openSpokChatNow();
    }
  }

  window.addEventListener("dragstart", function(e) {
    if (findSpokFabFromEvent(e)) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, { capture: true, passive: false });

  if (typeof window.PointerEvent === "function") {
    window.addEventListener("pointerdown", handleDragStart, { capture: true, passive: false });
    window.addEventListener("pointermove", handleDragMove, { capture: true, passive: false });
    window.addEventListener("pointerup", handleDragEnd, { capture: true, passive: false });
    window.addEventListener("pointercancel", handleDragEnd, { capture: true, passive: false });
  } else {
    window.addEventListener("mousedown", handleDragStart, { capture: true, passive: false });
    window.addEventListener("mousemove", handleDragMove, { capture: true, passive: false });
    window.addEventListener("mouseup", handleDragEnd, { capture: true, passive: false });
    window.addEventListener("touchstart", handleDragStart, { capture: true, passive: false });
    window.addEventListener("touchmove", handleDragMove, { capture: true, passive: false });
    window.addEventListener("touchend", handleDragEnd, { capture: true, passive: false });
    window.addEventListener("touchcancel", handleDragEnd, { capture: true, passive: false });
  }

  window.addEventListener("click", function(e) {
    var fab = findSpokFabFromEvent(e);
    if (!fab) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (Date.now() - lastDragEndMs < 450 || Date.now() - lastOpenMs < 350) return;
    lastOpenMs = Date.now();
    openSpokChatNow();
  }, { capture: true, passive: false });

  function isAnySpokChatOpen() {
    var ids = ["gat-hd-drawer", "gat-spok-drawer", "gat-hd-panel"];
    for (var i = 0; i < ids.length; i++) {
      var d = document.getElementById(ids[i]);
      if (!d) continue;
      var cs = window.getComputedStyle(d);
      if ((d.classList.contains("open") || d.getAttribute("data-v16-open") === "1") && cs.display !== "none" && cs.visibility !== "hidden" && d.offsetHeight > 60) {
        return true;
      }
    }
    return false;
  }

  function syncAskSpokRowAndSidleFab(fab) {
    var vw = window.innerWidth || document.documentElement.clientWidth || 390;
    var vh = window.innerHeight || document.documentElement.clientHeight || 700;
    var openedEver = false;
    var saved = null;
    try {
      openedEver = (localStorage.getItem("gat_spok_opened_v10") === "1");
      saved = JSON.parse(localStorage.getItem(SPOK_POS_KEY) || "null");
    } catch (e) {}

    var askRow = document.getElementById("gat-static-cover-ask-spok-row");
    var askText = document.getElementById("gat-static-cover-ask-spok-text") || (askRow && askRow.querySelector("span"));
    var heroCard = document.getElementById("gat-wiz-step-hero_landing");
    var v0 = document.getElementById("view-0");
    var onOnboardingCover = Boolean(heroCard && heroCard.offsetParent !== null && (!v0 || v0.classList.contains("active")));

    // Rule 1: Once Spok has been opened even once, "✨ Ask Spok →" NEVER returns.
    // Otherwise, it shows ONLY when on the homepage onboarding cover card.
    if (openedEver || !onOnboardingCover) {
      if (askRow) askRow.style.setProperty("display", "none", "important");
    } else if (askRow) {
      askRow.style.setProperty("display", "flex", "important");
    }

    // Rule 2: Once the user moves/drags 🖖, it stays where they moved it and NEVER snaps back
    if (saved && typeof saved.x === "number" && typeof saved.y === "number" && saved.x >= 0 && saved.x <= vw - 40 && saved.y >= 0 && saved.y <= vh - 40) {
      fab.setAttribute("data-user-dragged", "1");
      if (fab.getAttribute("data-pos-init") !== "1") {
        setFabCoords(fab, saved.x, saved.y);
        fab.setAttribute("data-pos-init", "1");
      }
      return;
    }

    // Rule 3: For as long as "✨ Ask Spok →" appears on the homepage onboarding card (and user hasn't moved 🖖),
    // sidle 🖖 right up next to the arrow (8px gap, vertically aligned with the text)
    if (!openedEver && onOnboardingCover && !fab.getAttribute("data-user-dragged") && askRow && askText) {
      var tRect = askText.getBoundingClientRect();
      if (tRect.width > 10 && tRect.top > 40 && tRect.bottom <= vh) {
        var isRtl = (document.documentElement.dir === "rtl");
        var fabW = 54, fabH = 54;
        var tx = isRtl ? Math.round(tRect.left - fabW - 8) : Math.round(tRect.right + 8);
        var ty = Math.round(tRect.top + (tRect.height / 2) - (fabH / 2));
        setFabCoords(fab, tx, ty);
        fab.setAttribute("data-pos-init", "1");
        fab.setAttribute("data-sidled-to-arrow", "1");
        return;
      }
    }

    // Rule 4: When off the onboarding cover page (or after Spok was opened) and user hasn't dragged 🖖,
    // park 🖖 in the bottom-right corner
    if (!fab.getAttribute("data-user-dragged") && (fab.getAttribute("data-pos-init") !== "1" || fab.getAttribute("data-sidled-to-arrow") === "1")) {
      fab.removeAttribute("data-sidled-to-arrow");
      fab.style.setProperty("position", "fixed", "important");
      fab.style.setProperty("bottom", "calc(80px + env(safe-area-inset-bottom, 0px))", "important");
      fab.style.setProperty("right", "16px", "important");
      fab.style.setProperty("left", "auto", "important");
      fab.style.setProperty("top", "auto", "important");
      fab.setAttribute("data-pos-init", "1");
    }
  }

  function ensureSingleDraggableVulcanSpok(forceReposition) {
    if (!document.body) return;

    var legacyIds = ["gat-hd-fab", "gat-legacy-noop-fab", "gat-legacy-disabled-spok-fab", "gat-ask-spok-bottom-pill", "gat-spok-fab", "spok-fab-pill", "ask-spok-pill"];
    for (var k = 0; k < legacyIds.length; k++) {
      var leg = document.getElementById(legacyIds[k]);
      if (leg) {
        leg.style.setProperty("display", "none", "important");
        leg.style.setProperty("visibility", "hidden", "important");
        leg.style.setProperty("pointer-events", "none", "important");
      }
    }

    var allFabs = document.querySelectorAll("#gat-draggable-spok-fab");
    for (var i = 1; i < allFabs.length; i++) {
      if (allFabs[i] && allFabs[i].parentNode) allFabs[i].parentNode.removeChild(allFabs[i]);
    }
    var fab = allFabs[0];
    if (!fab) {
      fab = document.createElement("button");
      fab.type = "button";
      fab.id = "gat-draggable-spok-fab";
      fab.setAttribute("aria-label", "Ask Spok");
      fab.innerHTML = '<span class="gat-vulcan-hand">🖖</span>';
      document.body.appendChild(fab);
    } else if (fab.parentElement !== document.body) {
      document.body.appendChild(fab);
    }
    if (fab.hasAttribute("onclick")) fab.removeAttribute("onclick");
    if (!fab.querySelector(".gat-vulcan-hand")) {
      fab.innerHTML = '<span class="gat-vulcan-hand">🖖</span>';
    }

    if (isAnySpokChatOpen()) {
      window.markGatSpokOpenedForever();
      fab.style.setProperty("display", "none", "important");
      fab.style.setProperty("visibility", "hidden", "important");
      fab.style.setProperty("pointer-events", "none", "important");
      return;
    }

    fab.style.setProperty("display", "inline-flex", "important");
    fab.style.setProperty("visibility", "visible", "important");
    fab.style.setProperty("opacity", "1", "important");
    fab.style.setProperty("pointer-events", "auto", "important");

    if (!activeFab) {
      syncAskSpokRowAndSidleFab(fab);
    }
  }

  window.syncGatAskSpokSidle = function() {
    var fab = document.getElementById("gat-draggable-spok-fab");
    if (fab && !activeFab) syncAskSpokRowAndSidleFab(fab);
  };
  window.addEventListener("resize", window.syncGatAskSpokSidle, { passive: true });
  document.addEventListener("scroll", window.syncGatAskSpokSidle, { capture: true, passive: true });

  function tickLine1Ssot() {
    injectLine1SsotCss();
    ensureSingleDraggableVulcanSpok();
    window.enforceCleanOnboardingOnlyOnView0();
    var v0 = document.getElementById("view-0");
    var v4 = document.getElementById("view-4");
    if (v0 && v4 && !isUserTrulyOnboardedAndNotInQuiz() && (hadInitialTab4Param || v4.classList.contains("active") || window.__gatPendingUnonboardedTrackerGate)) {
      hadInitialTab4Param = false;
      window.__gatPendingUnonboardedTrackerGate = false;
      window.gatActiveTab = 0;
      v4.classList.remove("active");
      v4.style.setProperty("display", "none", "important");
      v0.classList.add("active");
      v0.style.setProperty("display", "block", "important");
      if (window.__gatWizardState) {
        window.__gatWizardState.mode = "hero_landing";
        window.__gatWizardState.forceRetake = false;
      }
      if (typeof window.renderGatOnboardingStage === "function") {
        try { window.renderGatOnboardingStage(); } catch (e) {}
      }
      window.enforceCleanOnboardingOnlyOnView0();
      if (typeof window.showGatTrackerGatePopup === "function") {
        window.showGatTrackerGatePopup();
      }
    }
  }

  tickLine1Ssot();
  document.addEventListener("DOMContentLoaded", tickLine1Ssot);
  window.addEventListener("load", tickLine1Ssot);
  window.addEventListener("resize", function() { ensureSingleDraggableVulcanSpok(true); });
  setInterval(tickLine1Ssot, 1100);
})();
// === [LINE-1 SSOT END] ===

// === GAT SAFED 5-DEVICE EXCLUSION GUARD (KEEPS AMSTERDAM, MADRID & ALL REAL ISRAELI PHONES) ===
window.__isGatSafedFamilyDevice = function() {
  try {
    var pth = window.location.pathname || "/";
    var srch = window.location.search || "";
    var hst = window.location.hostname || "";
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    var ua = navigator.userAgent || "";
    var hwMin = Math.min((window.screen && window.screen.width) || 9999, (window.screen && window.screen.height) || 9999);

    if (
      /[?&]ignore_me=1\b/i.test(srch) ||
      pth === "/analytics" || pth.indexOf("/analytics/") === 0 ||
      pth === "/concierge" || pth.indexOf("/concierge/") === 0 ||
      hst === "localhost" || hst === "127.0.0.1"
    ) {
      document.cookie = "gat_ignore_device=1; path=/; max-age=315360000; SameSite=Lax";
      try { localStorage.setItem("gat_safed_confirmed_v2", "1"); localStorage.setItem("gat_ignore_analytics", "1"); } catch (e) {}
      return true;
    }

    if (localStorage.getItem("gat_safed_confirmed_v2") === "1") return true;

    var uid = localStorage.getItem("gat_uid") || "";
    var wa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
    if (uid === "wa_972539332613" || uid === "wa_972534742332" || wa === "972539332613" || wa === "972534742332") {
      document.cookie = "gat_ignore_device=1; path=/; max-age=315360000; SameSite=Lax";
      try { localStorage.setItem("gat_safed_confirmed_v2", "1"); localStorage.setItem("gat_ignore_analytics", "1"); } catch (e) {}
      return true;
    }

    if (tz === "Asia/Jerusalem") {
      var isTrueMac = /Macintosh/i.test(ua) && !/iPhone|iPad|iPod|Android|Mobile/i.test(ua);
      var is375iPhone = /iPhone/i.test(ua) && hwMin === 375;
      if (isTrueMac || is375iPhone) {
        document.cookie = "gat_ignore_device=1; path=/; max-age=315360000; SameSite=Lax";
        try { localStorage.setItem("gat_ignore_analytics", "1"); } catch (e) {}
        return true;
      }
    }
  } catch (e) {}
  return false;
};
window.__isGatSafedFamilyDevice();
// === END GAT SAFED 5-DEVICE EXCLUSION GUARD ===

window.__gatIsHumanOrProblemQuery = window.__gatIsHumanOrProblemQuery || function(){ return false; };

  // === GAT UNIVERSAL PRICING LADDER & FULL-PACKAGE BREAKDOWN ENFORCER ===
  const GAT_LADDER_I18N_6L = {
    en: {
      forms90: "📄 8 Hebrew PIBA Forms & Clerk Decoder (90-Day Pass • $89)",
      formsLife: "📄 8 Hebrew PIBA Forms & 5-Yr Renewals (Lifetime Pass • $149)",
      couples75: "💑 300-Q 2-Phone Couples Sync Only (No AI Doc Audit • $75)",
      couples90: "💑 Spousal 300-Q 2-Phone + AI Doc Audit (90-Day • Both Partners • $129)",
      couplesLife: "💑 Spousal 300-Q 2-Phone Lifetime (All 5 Annual Interviews • Both Partners • $229)",
      bd90: "🕍 700 Beit Din Qs + 56 Songs & Prayers (90-Day Pass • $149)",
      bdLife: "🕍 700 Beit Din Qs + 56 Songs & Prayers (Lifetime Mastery • $249)",
      solo90: "🛡️ Full Solo All-Access Suite — All 3 Engines (90-Day • 1 Person • $249)",
      soloLife: "🛡️ Full Solo All-Access Suite — All 3 Engines (Lifetime • 1 Person • $399)",
      vip649Btn: "👑 Complete VIP Couple 2-Phone Lifetime Full Package ($649)",
      samePkgOr: " — or lock in Lifetime ownership of this exact package with ",
      fullPkgHeader: "👑 WHAT YOU GET IN THE $649 COMPLETE VIP COUPLE FULL PACKAGE (2 PARTNERS • LIFETIME):",
      fullPkgItems: [
        "📱 2 Synced Phones for Both Partners for Life (covers all 5 years of Misrad HaPanim renewals)",
        "📄 All 8 Official Hebrew PIBA Form Stampers (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef, MR/14a, MR/14b, 11-Page Security CV) + Clerk Demand Sheet Decoder",
        "💑 All 300 Separated-Room Couples Interrogation Questions + Live 2-Phone Contradiction Detector",
        "⚖️ All 700 Beit Din Tribunal Questions + 🎵 All 56 Shabbat Songs, Prayers & Brachot Karaoke + AI Pitch Grader",
        "✍️ 8-Persona Rabbi, Witness & Host Family Hebrew Letter Studio + 📸 Unlimited Smart Document/Apostille Scanner + ✨ 24/7 Spok"
      ]
    },
    he: {
      forms90: "📄 מנוע 8 טפסי משרד הפנים בעברית + מפענח מכתבים (90 יום • $89)",
      formsLife: "📄 מנוע 8 טפסי משרד הפנים + חידושים שנתיים (לכל החיים • $149)",
      couples75: "💑 סינכרון 300 שאלות שימוע זוגי ב-2 טלפונים (ללא סורק AI • $75)",
      couples90: "💑 חבילת 300 שאלות שימוע ב-2 טלפונים + סורק מסמכים (90 יום • ל-2 בני הזוג • $129)",
      couplesLife: "💑 חבילת 300 שאלות שימוע ב-2 טלפונים לכל החיים (כל 5 הראיונות השנתיים • $229)",
      bd90: "🕍 700 שאלות בית הדין + 56 שירי שבת ותפילות (90 יום • $149)",
      bdLife: "🕍 700 שאלות בית הדין + 56 שירי שבת ותפילות (לכל החיים עד המקווה • $249)",
      solo90: "🛡️ חבילת יחיד מלאה — כל 3 המנועים יחד (90 יום • אדם אחד • $249)",
      soloLife: "🛡️ חבילת יחיד מלאה — כל 3 המנועים יחד (לכל החיים • אדם אחד • $399)",
      vip649Btn: "👑 החבילה המלאה VIP לזוגות ב-2 טלפונים לכל החיים ($649)",
      samePkgOr: " — או שדרגו לגישה לכל החיים לאותה חבילה בדיוק עם ",
      fullPkgHeader: "👑 מה כוללת החבילה המלאה VIP לזוגות ($649 • ל-2 בני הזוג לכל החיים):",
      fullPkgItems: [
        "📱 גישה מלאה מ-2 טלפונים מסונכרנים לשני בני הזוג לכל החיים (כל 5 שנות ההליך המדורג)",
        "📄 כל 8 טפסי משרד הפנים הרשמיים בעברית (אש/1, אש/3, אש/6, אש/456, נספח א׳, מר/14א-ב, קו״ח 11 עמ׳) + מפענח דפי דרישות",
        "💑 מאגר 300 שאלות השימוע הזוגי בחדרים נפרדים + גלאי סתירות חי בין 2 טלפונים",
        "⚖️ כל 700 שאלות בית הדין לגיור + 🎵 56 שירי שבת, תפילות וברכות בקריוקי + מאמן הגייה",
        "✍️ מחולל מכתבי רב מלווה, עדים ומשפחה מאמצת + 📸 סורק מסמכים ואפוסטיל ללא הגבלה + ✨ עוזר AI אישי 24/7"
      ]
    },
    fr: {
      forms90: "📄 8 Formulaires PIBA en Hébreu & Décodeur (Pass 90 Jours • $89)",
      formsLife: "📄 8 Formulaires PIBA en Hébreu & Renouvellements 5 Ans (Pass À Vie • $149)",
      couples75: "💑 300 Questions Couple sur 2 Téléphones (Sans Audit Doc IA • $75)",
      couples90: "💑 300 Questions Couple sur 2 Téléphones + Audit Doc IA (90 Jours • 2 Partenaires • $129)",
      couplesLife: "💑 300 Questions Couple sur 2 Téléphones À Vie (Les 5 Entretiens Annuels • $229)",
      bd90: "🕍 700 Questions Beit Din + 56 Chants & Prières (Pass 90 Jours • $149)",
      bdLife: "🕍 700 Questions Beit Din + 56 Chants & Prières (Pass À Vie • $249)",
      solo90: "🛡️ Suite Complète Solo — Les 3 Moteurs (90 Jours • 1 Personne • $249)",
      soloLife: "🛡️ Suite Complète Solo — Les 3 Moteurs (À Vie • 1 Personne • $399)",
      vip649Btn: "👑 Pack Complet VIP Couple 2 Téléphones À Vie ($649)",
      samePkgOr: " — ou passez à l'accès À Vie pour ce même pack avec ",
      fullPkgHeader: "👑 TOUT CE QUI EST INCLUS DANS LE PACK COMPLET VIP COUPLE ($649 • 2 PARTENAIRES À VIE) :",
      fullPkgItems: [
        "📱 2 Téléphones Synchronisés pour les Deux Partenaires À Vie (couvre les 5 ans de renouvellements)",
        "📄 Les 8 Formulaires Officiels PIBA en Hébreu (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef, MR/14a/b, CV 11p) + Décodeur de Lettres",
        "💑 Les 300 Questions d'Entretien Couple en Salles Séparées + Détecteur de Contradictions sur 2 Téléphones",
        "⚖️ Les 700 Questions du Beit Din + 🎵 Les 56 Chants de Chabbat, Prières & Brakhot Karaoké + Évaluateur Audio IA",
        "✍️ Studio de Lettres en Hébreu (Rabbin, Témoins, Famille) + 📸 Scanner Intelligent d'Apostilles Illimité + ✨ IA 24/7"
      ]
    },
    es: {
      forms90: "📄 8 Formularios PIBA en Hebreo y Decodificador (Pase 90 Días • $89)",
      formsLife: "📄 8 Formularios PIBA en Hebreo y Renovaciones 5 Años (Pase de por Vida • $149)",
      couples75: "💑 300 Preguntas Pareja en 2 Móviles (Sin Escáner Doc IA • $75)",
      couples90: "💑 300 Preguntas Pareja en 2 Móviles + Escáner IA (90 Días • 2 Personas • $129)",
      couplesLife: "💑 300 Preguntas Pareja en 2 Móviles de por Vida (Las 5 Entrevistas Anuales • $229)",
      bd90: "🕍 700 Preguntas Beit Din + 56 Canciones y Rezos (Pase 90 Días • $149)",
      bdLife: "🕍 700 Preguntas Beit Din + 56 Canciones y Rezos (De por Vida • $249)",
      solo90: "🛡️ Suite Completa Individual — Los 3 Motores (90 Días • 1 Persona • $249)",
      soloLife: "🛡️ Suite Completa Individual — Los 3 Motores (De por Vida • 1 Persona • $399)",
      vip649Btn: "👑 Paquete Completo VIP Pareja 2 Móviles de por Vida ($649)",
      samePkgOr: " — o asegura el acceso De por Vida a este mismo paquete con ",
      fullPkgHeader: "👑 TODO LO QUE INCLUYE EL PAQUETE COMPLETO VIP PAREJA ($649 • 2 PERSONAS DE POR VIDA):",
      fullPkgItems: [
        "📱 2 Teléfonos Sincronizados para Ambos Miembros de la Pareja de por Vida (cubre los 5 años de renovaciones)",
        "📄 Los 8 Formularios Oficiales PIBA en Hebreo (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef, MR/14a/b, CV 11 págs.) + Decodificador",
        "💑 Las 300 Preguntas de Entrevista en Salas Separadas + Detector de Contradicciones en Vivo en 2 Móviles",
        "⚖️ Las 700 Preguntas del Beit Din + 🎵 Las 56 Canciones de Shabat, Rezos y Brajot en Karaoke + Evaluador IA",
        "✍️ Estudio de Cartas en Hebreo (Rabino, Testigos, Familia) + 📸 Escáner Inteligente de Apostillas Ilimitado + ✨ Socio IA 24/7"
      ]
    },
    de: {
      forms90: "📄 8 Hebräische PIBA-Formulare & Brief-Decoder (90-Tage-Pass • $89)",
      formsLife: "📄 8 Hebräische PIBA-Formulare & 5-Jahres-Verlängerungen (Lifetime-Pass • $149)",
      couples75: "💑 300 Paar-Fragen auf 2 Handys (Ohne KI-Dokumentenprüfung • $75)",
      couples90: "💑 300 Paar-Fragen auf 2 Handys + KI-Dok-Prüfung (90 Tage • Beide Partner • $129)",
      couplesLife: "💑 300 Paar-Fragen auf 2 Handys Lifetime (Alle 5 Jahres-Interviews • Beide Partner • $229)",
      bd90: "🕍 700 Beit-Din-Fragen + 56 Lieder & Gebete (90-Tage-Pass • $149)",
      bdLife: "🕍 700 Beit-Din-Fragen + 56 Lieder & Gebete (Lifetime-Pass • $249)",
      solo90: "🛡️ Komplettpaket Solo — Alle 3 Systeme (90 Tage • 1 Person • $249)",
      soloLife: "🛡️ Komplettpaket Solo — Alle 3 Systeme (Lifetime • 1 Person • $399)",
      vip649Btn: "👑 Komplettpaket VIP Paar (2 Handys • Lifetime • $649)",
      samePkgOr: " — oder sichern Sie sich den Lifetime-Zugang für genau dieses Paket mit ",
      fullPkgHeader: "👑 WAS DAS $649 VIP-PAAR-KOMPLETTPAKET ALLES ENTHÄLT (BEIDE PARTNER • LIFETIME):",
      fullPkgItems: [
        "📱 2 Synchronisierte Handys für Beide Partner auf Lebenszeit (deckt alle 5 Jahre der PIBA-Verlängerungen ab)",
        "📄 Alle 8 Offiziellen Hebräischen PIBA-Formular-Generator (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef, MR/14a/b, 11-S. CV) + Brief-Decoder",
        "💑 Alle 300 Paar-Interview-Fragen in getrennten Räumen + Live-Widerspruchs-Detektor auf 2 Handys",
        "⚖️ Alle 700 Beit-Din-Prüfungsfragen + 🎵 Alle 56 Schabbat-Lieder, Gebete & Brachot Karaoke + KI-Aussprachetrainer",
        "✍️ Hebräischer Brief-Generator (Rabbiner, Zeugen, Gastfamilie) + 📸 Unbegrenzter Apostille-Smart-Scanner + ✨ 24/7 KI-Partner"
      ]
    },
    ru: {
      forms90: "📄 8 анкет МВД на иврите + Переводчик писем (Доступ на 90 дней • $89)",
      formsLife: "📄 8 анкет МВД на иврите + Продления на 5 лет (Безлимит навсегда • $149)",
      couples75: "💑 300 вопросов МВД на 2 телефонах (Без ИИ-проверки документов • $75)",
      couples90: "💑 300 вопросов МВД на 2 телефонах + ИИ-сканер (90 дней • Для обоих партнёров • $129)",
      couplesLife: "💑 300 вопросов МВД на 2 телефонах Навсегда (Все 5 ежегодных интервью • $229)",
      bd90: "🕍 700 вопросов Бейт-Дина + 56 песен и молитв (90 дней • $149)",
      bdLife: "🕍 700 вопросов Бейт-Дина + 56 песен и молитв (Навсегда до миквы • $249)",
      solo90: "🛡️ Полный пакет для 1 человека — Все 3 модуля (90 дней • $249)",
      soloLife: "🛡️ Полный пакет для 1 человека — Все 3 модуля (Навсегда • $399)",
      vip649Btn: "👑 Полный VIP-пакет для пары на 2 телефонах Навсегда ($649)",
      samePkgOr: " — или выберите пожизненный доступ к этому же пакету: ",
      fullPkgHeader: "👑 ЧТО ВХОДИТ В ПОЛНЫЙ VIP-ПАКЕТ ДЛЯ ПАРЫ ЗА $649 (ДЛЯ ОБОИХ ПАРТНЁРОВ • НАВСЕГДА):",
      fullPkgItems: [
        "📱 2 синхронизированных телефона для обоих партнёров навсегда (на все 5 лет ступенчатой процедуры СТУПРО)",
        "📄 Все 8 официальных анкет МВД на иврите (Аш/1, Аш/3, Аш/6, Аш/456, Неспах Алеф, МР/14а/б, анкета Натива 11 стр.) + Переводчик писем",
        "💑 Все 300 вопросов перекрёстного допроса пар в разных комнатах + Детектор противоречий на 2 телефонах",
        "⚖️ Все 700 вопросов суда Бейт-Дина + 🎵 Все 56 субботних песен, молитв и благословений в караоке + ИИ-тренер",
        "✍️ Генератор писем на иврите (раввин, свидетели, семья) + 📸 Безлимитный Умный Сканер документов и апостилей + ✨ Spok (Спок) 24/7"
      ]
    }
  };

  window.enforceGatPricingLadderOnText = function(rawText, langCode) {
    if (!rawText || typeof rawText !== "string") return rawText;
    const lg = (langCode && GAT_LADDER_I18N_6L[langCode]) ? langCode : "en";
    const L = GAT_LADDER_I18N_6L[lg] || GAT_LADDER_I18N_6L.en;
    let out = rawText;

    // 1. Standardize button labels inside [[SKU:...|...]] tags so $129 never claims "+ Forms" and always states "2-Phone / Both Partners"
    out = out.replace(/\[\[SKU:couples_90d_129\|[^\]]+\]\]/g, "[[SKU:couples_90d_129|" + L.couples90 + "]]");
    out = out.replace(/\[\[SKU:couples_life_229\|[^\]]+\]\]/g, "[[SKU:couples_life_229|" + L.couplesLife + "]]");
    out = out.replace(/\[\[SKU:forms_90d_89\|[^\]]+\]\]/g, "[[SKU:forms_90d_89|" + L.forms90 + "]]");
    out = out.replace(/\[\[SKU:forms_life_149\|[^\]]+\]\]/g, "[[SKU:forms_life_149|" + L.formsLife + "]]");
    out = out.replace(/\[\[SKU:bd_suite_90d_149\|[^\]]+\]\]/g, "[[SKU:bd_suite_90d_149|" + L.bd90 + "]]");
    out = out.replace(/\[\[SKU:bd_suite_life_249\|[^\]]+\]\]/g, "[[SKU:bd_suite_life_249|" + L.bdLife + "]]");
    out = out.replace(/\[\[SKU:suite_solo_90d_249\|[^\]]+\]\]/g, "[[SKU:suite_solo_90d_249|" + L.solo90 + "]]");
    out = out.replace(/\[\[SKU:suite_solo_life_399\|[^\]]+\]\]/g, "[[SKU:suite_solo_life_399|" + L.soloLife + "]]");
    out = out.replace(/\[\[SKU:vip_couple_649\|[^\]]+\]\]/g, "[[SKU:vip_couple_649|" + L.vip649Btn + "]]");

    // 2. Whenever a 90-Day SKU is shown WITHOUT its matching Lifetime SKU of that same package, automatically insert the Lifetime SKU right after it!
    if (out.indexOf("SKU:couples_90d_129") !== -1 && out.indexOf("SKU:couples_life_229") === -1) {
      out = out.replace(/(\[\[SKU:couples_90d_129\|[^\]]+\]\])/, "$1" + L.samePkgOr + "[[SKU:couples_life_229|" + L.couplesLife + "]]");
    }
    if (out.indexOf("SKU:forms_90d_89") !== -1 && out.indexOf("SKU:forms_life_149") === -1) {
      out = out.replace(/(\[\[SKU:forms_90d_89\|[^\]]+\]\])/, "$1" + L.samePkgOr + "[[SKU:forms_life_149|" + L.formsLife + "]]");
    }
    if (out.indexOf("SKU:bd_suite_90d_149") !== -1 && out.indexOf("SKU:bd_suite_life_249") === -1) {
      out = out.replace(/(\[\[SKU:bd_suite_90d_149\|[^\]]+\]\])/, "$1" + L.samePkgOr + "[[SKU:bd_suite_life_249|" + L.bdLife + "]]");
    }
    if (out.indexOf("SKU:suite_solo_90d_249") !== -1 && out.indexOf("SKU:suite_solo_life_399") === -1) {
      out = out.replace(/(\[\[SKU:suite_solo_90d_249\|[^\]]+\]\])/, "$1" + L.samePkgOr + "[[SKU:suite_solo_life_399|" + L.soloLife + "]]");
    }

    return out;
  };

  window.buildGatVip649FullPackageBreakdownHtml = function(langCode) {
    const lg = (langCode && GAT_LADDER_I18N_6L[langCode]) ? langCode : "en";
    const L = GAT_LADDER_I18N_6L[lg] || GAT_LADDER_I18N_6L.en;
    const isRtl = (lg === "he");
    const itemsHtml = L.fullPkgItems.map(function(item) {
      return '<li style="font-size:0.77rem;color:#1e293b;line-height:1.42;font-weight:700;margin-bottom:4px;">' + item + '</li>';
    }).join("");
    return (
      '<div class="gat-vip649-breakdown-box" dir="' + (isRtl ? "rtl" : "ltr") + '" style="background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);border:1.5px solid #f59e0b;border-radius:12px;padding:10px 12px;margin:8px 0;text-align:start;">' +
        '<div style="font-size:0.76rem;font-weight:900;color:#92400e;margin-bottom:6px;letter-spacing:0.01em;">' + L.fullPkgHeader + '</div>' +
        '<ul style="list-style:none;padding:0;margin:0;">' + itemsHtml + '</ul>' +
      '</div>'
    );
  };
} catch (_gatBlkErr_02) {
  console.error('[GAT Block 02 Runtime Boundary Caught Error]:', _gatBlkErr_02);
}


/* ==================== [GAT ISOLATED BLOCK 03 (L774..L784)] ==================== */
try {
(function captureGatInitialUrlBeforeHydration() {
  if (!window.__GAT_INITIAL_URL_STATE) {
    window.__GAT_INITIAL_URL_STATE = {
      search: window.location.search || "",
      hash: window.location.hash || "",
      pathname: window.location.pathname || "/",
      hydrated: false
    };
  }
})();
} catch (_gatBlkErr_03) {
  console.error('[GAT Block 03 Runtime Boundary Caught Error]:', _gatBlkErr_03);
}


/* ==================== [GAT ISOLATED BLOCK 04 (L785..L817)] ==================== */
try {
(function syncGatPageLangAndChatHistoryOnBoot() {
  try {
    var qL = (new URLSearchParams(window.location.search).get("lang") || "").slice(0, 2).toLowerCase();
    var p = window.location.pathname || "/";
    var m = p.match(/^\/(he|fr|es|de|ru)(\/|$)/i);
    var pageLang = "";
    if (["en", "he", "fr", "es", "de", "ru"].indexOf(qL) !== -1) {
      pageLang = qL;
    } else if (m) {
      pageLang = m[1].toLowerCase();
    } else if (p.indexOf("/app") !== 0) {
      var docL = String((document.documentElement && document.documentElement.lang) || "en").slice(0, 2).toLowerCase();
      pageLang = ["en", "he", "fr", "es", "de", "ru"].indexOf(docL) !== -1 ? docL : "en";
    }
    if (pageLang) {
      window.gatLang = pageLang;
      window.appLang = pageLang;
      localStorage.setItem("gat_lang", pageLang);
      localStorage.setItem("zehut_lang", pageLang);
      var prevChatLang = localStorage.getItem("gat_hd_hist_lang") || "";
      var rawHist = (localStorage.getItem("gat_hd_rolling_v2") || "") + " " + (localStorage.getItem("gat_helpdesk_hist_v2") || "") + " " + (sessionStorage.getItem("gat_hd_screen_v6") || "");
      var hasWrongScript = (pageLang === "en" && /[\u0590-\u05FF\u0400-\u04FF]/.test(rawHist)) ||
                           (pageLang === "he" && /[a-zA-Z]{15,}/.test(rawHist) && !/[\u0590-\u05FF]/.test(rawHist));
      if ((prevChatLang && prevChatLang !== pageLang) || hasWrongScript) {
        localStorage.removeItem("gat_hd_rolling_v2");
        localStorage.removeItem("gat_helpdesk_hist_v2");
        sessionStorage.removeItem("gat_hd_screen_v6");
        window._gatHelpdeskHistory = [];
      }
      localStorage.setItem("gat_hd_hist_lang", pageLang);
    }
  } catch (e) {}
})();
} catch (_gatBlkErr_04) {
  console.error('[GAT Block 04 Runtime Boundary Caught Error]:', _gatBlkErr_04);
}


/* ==================== [GAT ISOLATED BLOCK 05 (L818..L893)] ==================== */
try {
// === GAT HARD BROWSER WIPE (?fresh=1) V1 START ===
(function checkGatHardFreshWipeV1() {
  try {
    window.addEventListener("storage", function(ev) {
      if (ev && ev.key === "gat_force_wipe_all_tabs" && ev.newValue) {
        window.gatUid = "";
        try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
        window.location.reload();
      }
    });
    var sp = new URLSearchParams(window.location.search || "");
    if (sp.get("fresh") !== "1" && sp.get("wipe") !== "1") return;
    window.__gatFreshWipeActive = true;
    try { localStorage.setItem("gat_force_wipe_all_tabs", String(Date.now())); } catch (e) {}
    try { localStorage.clear(); localStorage.setItem("gat_explicit_logged_out", "1"); } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
    try { localStorage.setItem("gat_fresh_arrival_reset_v8", "1"); } catch (e) {}
    try { localStorage.setItem("gat_unchecked_decl_fix_v1", "1"); } catch (e) {}
    try {
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax; Secure";
    } catch (e) {}

    var wipeDb = function(dbName) {
      return new Promise(function(resolve) {
        if (!window.indexedDB) return resolve();
        var done = false;
        var finish = function() { if (!done) { done = true; resolve(); } };
        setTimeout(finish, 450);
        try {
          var rq = window.indexedDB.open(dbName);
          rq.onsuccess = function(ev) {
            try {
              var db = ev.target.result;
              var stores = Array.from(db.objectStoreNames || []);
              if (stores.length > 0) {
                var tx = db.transaction(stores, "readwrite");
                stores.forEach(function(st) { try { tx.objectStore(st).clear(); } catch (ex) {} });
                tx.oncomplete = function() {
                  try { db.close(); } catch (e) {}
                  try { window.indexedDB.deleteDatabase(dbName); } catch (e) {}
                  finish();
                };
                tx.onerror = function() { try { db.close(); } catch (e) {} finish(); };
              } else {
                try { db.close(); } catch (e) {}
                finish();
              }
            } catch (ex) { finish(); }
          };
          rq.onerror = finish;
        } catch (ex) { finish(); }
      });
    };

    Promise.all([
      wipeDb("gat_persistent_auth_db"),
      wipeDb("gat_doc_vault_v1"),
      wipeDb("gat_doc_vault_idb_v1"),
      wipeDb("firebaseLocalStorageDb")
    ]).then(function() {
      try {
        if (window.firebase && typeof window.firebase.auth === "function" && window.firebase.apps && window.firebase.apps.length) {
          window.firebase.auth().signOut().catch(function(){});
        }
      } catch (e) {}
      sp.delete("fresh");
      sp.delete("wipe");
      var qs = sp.toString();
      var cleanUrl = window.location.pathname + (qs ? "?" + qs : "") + (window.location.hash || "");
      try { localStorage.removeItem("gat_explicit_logged_out"); } catch (e) {}
      window.location.replace(cleanUrl);
    });
  } catch (err) {}
})();
} catch (_gatBlkErr_05) {
  console.error('[GAT Block 05 Runtime Boundary Caught Error]:', _gatBlkErr_05);
}


/* ==================== [GAT ISOLATED BLOCK 06 (L894..L934)] ==================== */
try {
// === GAT HARD BROWSER WIPE (?fresh=1) V1 END ===
// === GAT 1-TAP FRESH BROWSER RESET HOOK START ===
(function checkGatFreshDeviceResetParam() {
  try {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get("fresh") !== "1") return;
    try { localStorage.clear(); localStorage.setItem("gat_explicit_logged_out", "1"); } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
    try {
      document.cookie.split(";").forEach(function(c) {
        var eq = c.indexOf("=");
        var name = (eq > -1 ? c.slice(0, eq) : c).trim();
        if (name) {
          document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax";
          document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax; Secure";
        }
      });
    } catch (e) {}
    var dbNames = ["gat_persistent_auth_db", "gat_doc_vault_v1", "gat_vault_db", "gat_doc_vault", "firebaseLocalStorageDb"];
    var finishRedirect = function() {
      sp.delete("fresh");
      var qs = sp.toString();
      window.location.replace(window.location.pathname + (qs ? "?" + qs : ""));
    };
    if (window.indexedDB) {
      if (typeof window.indexedDB.databases === "function") {
        window.indexedDB.databases().then(function(dbs) {
          (dbs || []).forEach(function(d) { if (d && d.name && dbNames.indexOf(d.name) === -1) dbNames.push(d.name); });
          dbNames.forEach(function(n) { try { window.indexedDB.deleteDatabase(n); } catch (e) {} });
          setTimeout(finishRedirect, 250);
        }).catch(function() {
          dbNames.forEach(function(n) { try { window.indexedDB.deleteDatabase(n); } catch (e) {} });
          setTimeout(finishRedirect, 250);
        });
        return;
      }
      dbNames.forEach(function(n) { try { window.indexedDB.deleteDatabase(n); } catch (e) {} });
    }
    setTimeout(finishRedirect, 200);
  } catch (e) {}
})();
} catch (_gatBlkErr_06) {
  console.error('[GAT Block 06 Runtime Boundary Caught Error]:', _gatBlkErr_06);
}


/* ==================== [GAT ISOLATED BLOCK 07 (L935..L2175)] ==================== */
try {
// === GAT 1-TAP FRESH BROWSER RESET HOOK END ===
// === GAT 24/7 IN-APP AI HELPDESK & CONCIERGE WIDGET ===
(function initGatAiHelpdeskWidget() {
  if (window._gatHelpdeskMounted) return;
  window._gatHelpdeskMounted = true;

  const STORAGE_KEY = "gat_hd_rolling_v2";
  const POS_KEY = "gat_hd_fab_pos_v1";
  const MAX_ROLLING_MSGS = 8;

  const HD_I18N = {
    en: {
      title: "✨ Spok",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Ask about this form, deadlines, or passes...",
      send: "Ask",
      welcome: "👋 **Shalom! I'm your personal Giyur & Aliyah Spok.**\n\n*(Tip: You can drag my ✨ icon anywhere on screen!)*\n\nTap any status or form below — I'll **open that page behind this window**, explain what to watch out for, and you can tap **⎯ Minimize** to read the page and tap **✨** anytime to continue!",
      tracksTitle: "📍 TAP YOUR STATUS OR FORM:",
      tracks: [
        { icon: "💑", label: "Spousal / Partner Visa (Form Ash/6 & Ash/3)", mod: "hebrew-engine", form: "ash6", q: "I need the Spousal / Partner Visa (Nohal 5.2.0008 / 5.2.0009 Form Ash/6 & Ash/3). Open it and explain the sections, time limits, and what I need." },
        { icon: "✈️", label: "In-Israel Aliyah / Shinui Ma'amad (Form Ash/456)", mod: "hebrew-engine", form: "ash456", q: "I am making Aliyah from inside Israel (Shinui Ma'amad Form Ash/456). Open the form and explain the sections and 24-month Sal Klita rule." },
        { icon: "🏛️", label: "Va'adat Charigim / Conversion Visa (Form Ash/1)", mod: "hebrew-engine", form: "ash1", q: "I need to pass Va'adat Charigim (Exceptions Committee Form Ash/1) for Giyur. Open Form Ash/1 and explain the 180-day clock and requirements." },
        { icon: "🪪", label: "First Teudat Zehut / Passport / Nativ CV (MR/14a, MR/14b)", mod: "hebrew-engine", form: "mr14a", q: "I need First Teudat Zehut (MR/14a), Israeli Passport (MR/14b), or Nativ Security CV. Open it and explain what to leave blank for the clerk." },
        { icon: "🕍", label: "Beit Din 700 Questions & 56 Shabbat Songs/Prayers", mod: "beit-din-150", form: "", q: "How do the 700 Beit Din Tribunal Questions and 56 Shabbat Songs/Prayers Karaoke Grader prepare me for the Beit Din?" },
        { icon: "🤝", label: "Red-Ribbon Notary, Rabbi, Kallah & Lawyer Escort", mod: "vetted-team", form: "", q: "Explain your Vetted Red-Ribbon Notary Translation, Sponsoring Rabbi (Rav Melaveh), Madrichat Kallah, and 1-Hour Lawyer Escort." }
      ],
      jumpReadBtn: "📖 Minimize & Read Page (Tap ✨ to Resume)"
    },
    he: {
      title: "✨ שותף למסלול",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "שאל על הטופס, מועדים או חבילות...",
      send: "שאל",
      welcome: "👋 **שלום! אני השותף האישי שלך למסלול הגיור והעלייה.**\n\n*(טיפ: ניתן לגרור את כפתור ה-✨ לכל מקום במסך!)*\n\nלחצו על המעמד או הטופס למטה — אני **אפתח את העמוד ברקע**, אסביר ממה להיזהר, ותוכלו ללחוץ על **⎯ מזער** כדי לקרוא את העמוד ולחזור אליי בלחיצה על **✨**!",
      tracksTitle: "📍 בחר מעמד או טופס:",
      tracks: [
        { icon: "💑", label: "הליך מדורג לבני זוג (טופס אש/6 ואש/3)", mod: "hebrew-engine", form: "ash6", q: "אני צריך אשרת בני זוג (נוהל 5.2.0008 / 5.2.0009 טופס אש/6 ואש/3). פתח לי את העמוד והסבר על הסעיפים ולוחות הזמנים." },
        { icon: "✈️", label: "עלייה מתוך ישראל / שינוי מעמד (טופס אש/456)", mod: "hebrew-engine", form: "ash456", q: "אני עושה שינוי מעמד לעולה מתוך ישראל (טופס אש/456). פתח את הטופס והסבר איך זה עובד." },
        { icon: "🏛️", label: "וועדת חריגים לגיור (טופס אש/1)", mod: "hebrew-engine", form: "ash1", q: "אני צריך לעבור וועדת חריגים לגיור (טופס אש/1). פתח את הטופס והסבר את המלכודות." },
        { icon: "🪪", label: "תעודת זהות ראשונה / דרכון / שאלון נתיב (מר/14א, מר/14ב)", mod: "hebrew-engine", form: "mr14a", q: "אני צריך טופס תעודת זהות ראשונה (מר/14א), דרכון (מר/14ב) או שאלון נתיב." },
        { icon: "🕍", label: "700 שאלות בית הדין ו-56 שירי שבת ותפילות", mod: "beit-din-150", form: "", q: "איך מאגר 700 השאלות לבית הדין ואימון 56 שירי השבת והתפילות מכינים אותי לדיינים?" },
        { icon: "🤝", label: "תרגום נוטריוני, רב מלווה, מדריכת כלה וליווי עו״ד", mod: "vetted-team", form: "", q: "הסבר לי על שירותי תרגום נוטריוני (סרט אדום), רב מלווה, מדריכת כלה וליווי עו״ד במשרד הפנים." }
      ],
      jumpReadBtn: "📖 מזער וקרא את העמוד (לחץ ✨ להמשך)"
    },
    fr: {
      title: "✨ Spok",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Question sur ce formulaire, délais ou pass...",
      send: "Envoyer",
      welcome: "👋 **Chalom ! Je suis votre Spok Giyur & Aliyah.**\n\n*(Astuce : vous pouvez déplacer le bouton ✨ où vous voulez sur l'écran !)*\n\nTouchez votre statut ou formulaire ci-dessous : j'ouvre **la page en arrière-plan**, je vous explique les délais et pièges, et vous pouvez toucher **⎯ Réduire** pour lire la page puis **✨** pour continuer !",
      tracksTitle: "📍 TOUCHEZ VOTRE STATUT OU FORMULAIRE :",
      tracks: [
        { icon: "💑", label: "Visa Conjoint / Partenaire (Ash/6 & Ash/3)", mod: "hebrew-engine", form: "ash6", q: "J'ai besoin du visa conjoint (Nohal 5.2.0008 / 5.2.0009 Formulaire Ash/6 & Ash/3). Ouvrez la page et expliquez-moi." },
        { icon: "✈️", label: "Aliyah en Israël / Shinui Ma'amad (Ash/456)", mod: "hebrew-engine", form: "ash456", q: "Je fais mon Aliyah depuis Israël (Shinui Ma'amad Formulaire Ash/456). Ouvrez le formulaire et expliquez-moi." },
        { icon: "🏛️", label: "Va'adat Charigim / Conversion (Formulaire Ash/1)", mod: "hebrew-engine", form: "ash1", q: "Je dois passer la Va'adat Charigim (Formulaire Ash/1) pour le Giyur. Ouvrez Ash/1 et expliquez les pièges." },
        { icon: "🪪", label: "1ère Teudat Zehut / Passeport / CV Nativ (MR/14a/b)", mod: "hebrew-engine", form: "mr14a", q: "J'ai besoin de la première Teudat Zehut (MR/14a), Passeport (MR/14b) ou CV Nativ." },
        { icon: "🕍", label: "700 Questions Beit Din & 56 Chants/Prières", mod: "beit-din-150", form: "", q: "Comment les 700 questions du Beit Din et les 56 chants/prières de Chabbat me préparent-ils au tribunal ?" },
        { icon: "🤝", label: "Notaire Ruban Rouge, Rabbin, Kallah & Avocat", mod: "vetted-team", form: "", q: "Expliquez-moi vos services Notaire Ruban Rouge, Rabbin accompagnateur, Madrichat Kallah et Avocat au Misrad HaPanim." }
      ],
      jumpReadBtn: "📖 Réduire & lire la page (Touchez ✨ pour reprendre)"
    },
    es: {
      title: "✨ Spok",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Pregunta sobre este formulario, plazos o pases...",
      send: "Enviar",
      welcome: "👋 **¡Shalom! Soy tu Spok de Giyur y Aliyah.**\n\n*(Consejo: ¡puedes arrastrar el botón ✨ a cualquier parte de la pantalla!)*\n\nToca el estatus o formulario abajo: abriré **esa página de fondo**, te explicaré las trampas y plazos, y podrás tocar **⎯ Minimizar** para leer la página y **✨** para continuar.",
      tracksTitle: "📍 TOCA TU ESTATUS O FORMULARIO:",
      tracks: [
        { icon: "💑", label: "Visa de Pareja / Cónyuge (Formulario Ash/6 y Ash/3)", mod: "hebrew-engine", form: "ash6", q: "Necesito la visa de pareja (Nohal 5.2.0008 / 5.2.0009 Formulario Ash/6 y Ash/3). Abre la página y explícame." },
        { icon: "✈️", label: "Aliyah en Israel / Shinui Ma'amad (Ash/456)", mod: "hebrew-engine", form: "ash456", q: "Hago Aliyah dentro de Israel (Shinui Ma'amad Formulario Ash/456). Abre el formulario y explícame." },
        { icon: "🏛️", label: "Va'adat Jariguim / Conversión (Formulario Ash/1)", mod: "hebrew-engine", form: "ash1", q: "Necesito pasar Va'adat Jariguim (Formulario Ash/1) para Giyur. Abre Ash/1 y explica las trampas." },
        { icon: "🪪", label: "1ª Teudat Zehut / Pasaporte / CV Nativ (MR/14a/b)", mod: "hebrew-engine", form: "mr14a", q: "Necesito la primera Teudat Zehut (MR/14a), Pasaporte (MR/14b) o CV Nativ." },
        { icon: "🕍", label: "700 Preguntas Beit Din y 56 Canciones/Rezos", mod: "beit-din-150", form: "", q: "¿Cómo me preparan las 700 preguntas del Beit Din y las 56 canciones/rezos de Shabat?" },
        { icon: "🤝", label: "Notario Cinta Roja, Rabino, Kalá y Abogado", mod: "vetted-team", form: "", q: "Explícame los servicios de Notario Cinta Roja, Rabino patrocinador, Madrijat Kalá y Abogado en Misrad HaPanim." }
      ],
      jumpReadBtn: "📖 Minimizar y leer página (Toca ✨ para seguir)"
    },
    de: {
      title: "✨ Track-Partner",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Frage zu Formular, Fristen oder Pässen...",
      send: "Fragen",
      welcome: "👋 **Schalom! Ich bin Ihr persönlicher Giyur & Aliyah Track-Partner.**\n\n*(Tipp: Sie können das ✨-Symbol frei auf dem Bildschirm verschieben!)*\n\nTippen Sie unten auf Ihr Formular oder Ihren Status: Ich **öffne die Seite im Hintergrund**, erkläre Fristen & Fallen, und Sie können auf **⎯ Minimieren** tippen, um in Ruhe zu lesen, und danach auf **✨**!",
      tracksTitle: "📍 STATUS ODER FORMULAR ANTIPPEN:",
      tracks: [
        { icon: "💑", label: "Ehepartner-Visum (Formular Ash/6 & Ash/3)", mod: "hebrew-engine", form: "ash6", q: "Ich brauche das Ehepartner-Visum (Nohal 5.2.0008 / 5.2.0009 Formular Ash/6 & Ash/3). Öffne die Seite und erkläre es mir." },
        { icon: "✈️", label: "Aliyah in Israel / Shinui Ma'amad (Ash/456)", mod: "hebrew-engine", form: "ash456", q: "Ich mache Aliyah innerhalb Israels (Shinui Ma'amad Formular Ash/456). Öffne das Formular und erkläre es." },
        { icon: "🏛️", label: "Va'adat Charigim / Giur-Visum (Formular Ash/1)", mod: "hebrew-engine", form: "ash1", q: "Ich muss durch die Va'adat Charigim (Formular Ash/1) für den Giur. Öffne Ash/1 und erkläre die Fallen." },
        { icon: "🪪", label: "1. Teudat Zehut / Reisepass / Nativ-CV (MR/14a/b)", mod: "hebrew-engine", form: "mr14a", q: "Ich benötige die erste Teudat Zehut (MR/14a), den Pass (MR/14b) oder den Nativ-Lebenslauf." },
        { icon: "🕍", label: "700 Beit-Din-Fragen & 56 Schabbat-Lieder/Gebete", mod: "beit-din-150", form: "", q: "Wie bereiten mich die 700 Beit-Din-Fragen und 56 Schabbat-Lieder/Gebete auf das Tribunal vor?" },
        { icon: "🤝", label: "Rotband-Notar, Rabbiner, Kallah & Anwalts-Begleitung", mod: "vetted-team", form: "", q: "Erkläre mir die Services für Rotband-Notar, begleitenden Rabbiner, Madrichat Kallah und Anwalts-Begleitung." }
      ],
      jumpReadBtn: "📖 Minimieren & Seite lesen (✨ zum Fortsetzen)"
    },
    ru: {
      title: "✨ Партнёр по треку",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Спросите про анкету, сроки или тариф...",
      send: "Спросить",
      welcome: "👋 **Шалом! Я ваш персональный партнёр по треку гиюра и репатриации.**\n\n*(Совет: значок ✨ можно перетащить в любое удобное место экрана!)*\n\nНажмите на ваш статус или анкету ниже — я **открою эту страницу на фоне**, объясню все сроки и ловушки, а вы сможете нажать **⎯ Свернуть**, изучить страницу и нажать **✨**, чтобы продолжить!",
      tracksTitle: "📍 ВЫБЕРИТЕ СТАТУС ИЛИ АНКЕТУ МВД:",
      tracks: [
        { icon: "💑", label: "Виза супругов / партнёров (ССТ Анкета Аш/6 и Аш/3)", mod: "hebrew-engine", form: "ash6", q: "Мне нужна виза супругов / ССТ (Ноаль 5.2.0008 / 5.2.0009, анкета Аш/6 и Аш/3). Открой страницу и объясни разделы и сроки." },
        { icon: "✈️", label: "Репатриация внутри Израиля / Шинуй Маамад (Аш/456)", mod: "hebrew-engine", form: "ash456", q: "Я делаю репатриацию внутри Израиля (Шинуй Маамад, анкета Аш/456). Открой анкету и объясни процесс." },
        { icon: "🏛️", label: "Ваадат Харигим / Виза для гиюра (Анкета Аш/1)", mod: "hebrew-engine", form: "ash1", q: "Мне нужно пройти Ваадат Харигим (анкета Аш/1) для гиюра. Открой Аш/1 и объясни подводные камни." },
        { icon: "🪪", label: "Первый Теудат-Зеут / Даркон / Анкета Натив (МР/14а/б)", mod: "hebrew-engine", form: "mr14a", q: "Мне нужен первый Теудат-Зеут (МР/14а), загранпаспорт (МР/14б) или 11-стр. анкета Натив." },
        { icon: "🕍", label: "700 вопросов Бейт-Дина и 56 песен/молитв караоке", mod: "beit-din-150", form: "", q: "Как 700 вопросов Бейт-Дина и караоке-тренажёр 56 песен/молитв готовят к раввинскому суду?" },
        { icon: "🤝", label: "Нотариус (красная лента), Раввин, Калла и Адвокат в МВД", mod: "vetted-team", form: "", q: "Расскажи про нотариальный перевод с красной лентой, сопровождающего раввина, Мадрихат Калла и адвоката в МВД." }
      ],
      jumpReadBtn: "📖 Свернуть и изучить страницу (Нажмите ✨ для продолжения)"
    }
  };

  function loadRollingHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.slice(-MAX_ROLLING_MSGS) : [];
    } catch (e) {
      return [];
    }
  }

  function saveRollingHistory(arr) {
    try {
      const trimmed = Array.isArray(arr) ? arr.slice(-MAX_ROLLING_MSGS) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      window._gatHelpdeskHistory = trimmed;
    } catch (e) {}
  }

  window._gatHelpdeskHistory = loadRollingHistory();

  function getLang() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (HD_I18N[pathLang]) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return HD_I18N[l] ? l : "en";
  }

  function formatMd(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  // Works both inside /app/ AND from any landing page (/, /he/, /fr/, /es/, /de/, /ru/)!
    // Works inside /app/ AND on any landing/spoke page — opens modules, forms, OR specific Free Truth Popups (obs / term)!
  window.gatNavigateAndMinimize = function(modName, formKey, shouldMinimize) {
    try {
      if (modName === "obs") {
        if (typeof window.openObstacle === "function") {
          window.openObstacle(Number(formKey || 0));
          if (shouldMinimize) window.toggleGatHelpdesk(false, true);
          return;
        } else {
          if (shouldMinimize) window.toggleGatHelpdesk(false, true);
          window.location.href = "/?obs=" + encodeURIComponent(formKey || "0");
          return;
        }
      }
      if (modName === "term") {
        if (typeof window.openTerm === "function") {
          window.openTerm(String(formKey || "go_bag"));
          if (shouldMinimize) window.toggleGatHelpdesk(false, true);
          return;
        } else {
          if (shouldMinimize) window.toggleGatHelpdesk(false, true);
          window.location.href = "/?term=" + encodeURIComponent(formKey || "go_bag");
          return;
        }
      }
      if (modName === "beit-din") modName = "beit-din-150";
      if (modName === "couples-sim") modName = "couples-sync";
      const isInsideApp = typeof window.openMod === "function";

      if (!isInsideApp) {
        if (shouldMinimize) {
          window.toggleGatHelpdesk(false, true);
          const targetUrl = "/app/?mod=" + encodeURIComponent(modName || "hebrew-engine") + (formKey ? "&form=" + encodeURIComponent(formKey) : "");
          window.location.href = targetUrl;
        }
        return;
      }

      if (modName === "paywall") {
        if (typeof window.openProPaywall === "function") window.openProPaywall();
      } else if (modName && typeof window.openMod === "function") {
        window.openMod(modName);
      }
      if (formKey) {
        window.activePibaFormKey = formKey;
        if (typeof window.switchActivePibaForm === "function") {
          window.switchActivePibaForm(formKey);
        } else if (typeof window.selectPibaFormTab === "function") {
          window.selectPibaFormTab(formKey);
        } else {
          const sel = document.querySelector('[data-form-key="' + formKey + '"], button[onclick*="\'' + formKey + '\'"]');
          if (sel && typeof sel.click === "function") sel.click();
        }
      }
      if (shouldMinimize) {
        window.toggleGatHelpdesk(false, true);
      }
    } catch (e) {
      console.warn("gatNavigateAndMinimize note:", e);
    }
  };

  // Auto-open ?obs=... or ?term=... when arriving on homepage from /app/
  setTimeout(function() {
    try {
      const sp = new URLSearchParams(window.location.search);
      if (sp.has("obs") && typeof window.openObstacle === "function") {
        window.openObstacle(Number(sp.get("obs")));
      } else if (sp.has("term") && typeof window.openTerm === "function") {
        window.openTerm(sp.get("term"));
      }
    } catch (e) {}
  }, 350);

    function parseReplyAndBuildHtml(rawReply, t) {
    let clean = String(rawReply || "");
    const askMatches = [];
    const navMatches = [];
    let cryProblemEncoded = "";
    clean = clean.replace(/\[\[CRY_HELP:([^\]]*)\]\]/gi, function(_, enc) {
      cryProblemEncoded = (enc || "").trim();
      return "";
    });
    const askRegex = new RegExp("\\[\\[ASK:([^|\\r\\n]+)\\|([\\s\\S]*?)\\]\\]", "gi");
    clean = clean.replace(askRegex, function(_, qStr, lblStr) {
      askMatches.push({ q: (qStr || "").trim(), label: (lblStr || "").trim() });
      return "";
    });
    const navRegex = new RegExp("\\[\\[NAV:([^|\\r\\n]+)\\|([^|\\r\\n]*)(?:\\|([\\s\\S]*?))?\\]\\]", "gi");
    clean = clean.replace(navRegex, function(_, m1, m2, m3) {
      navMatches.push({ mod: (m1 || "").trim(), form: (m2 || "").trim(), label: (m3 || "").trim() });
      return "";
    }).trim();

    let html = '<div>' + formatMd(clean) + '</div>';
    if (askMatches.length > 0) {
      html += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">';
      askMatches.forEach(function(am) {
        const safeQ = am.q.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        html += '<button type="button" class="gat-hd-track-card" style="background:#fffbeb;border:2px solid #f59e0b;color:#78350f;padding:11px 13px;font-size:0.84rem;" onclick="window.sendGatHelpdeskMsg(\'' + safeQ + '\')">' + am.label + '</button>';
      });
      html += '</div>';
    }
    if (navMatches.length > 0) {
      navMatches.forEach(function(nm, idx) {
        const btnLbl = nm.label || t.jumpReadBtn;
        const bgStyle = idx === 0
          ? "background:linear-gradient(135deg,#0288D1 0%,#03A9F4 100%);color:#ffffff;border:none;"
          : "background:#f0f9ff;color:#082548;border:1.5px solid #7dd3fc;margin-top:6px;";
        html += '<button type="button" class="gat-hd-jump-btn" style="' + bgStyle + '" onclick="window.gatNavigateAndMinimize(\'' + nm.mod + '\', \'' + nm.form + '\', true)">' + btnLbl + '</button>';
      });
    }
    if (cryProblemEncoded) {
      const savedWa = (localStorage.getItem("gat_wa_phone") || "").replace(/"/g, "&quot;");
      html += '<div style="margin-top:10px;background:#fffbeb;border:2px solid #f59e0b;border-radius:12px;padding:10px 11px;color:#0f172a;">' +
        '<div style="font-weight:900;font-size:0.8rem;color:#b45309;margin-bottom:4px;">📲 Still stuck? Leave your WhatsApp for our tech desk:</div>' +
        '<input type="tel" id="gat-cry-wa-inp" value="' + savedWa + '" placeholder="+972-50-000-0000 (Your WhatsApp #)" style="width:100%;padding:7px 9px;border-radius:8px;border:1.5px solid #fcd34d;background:#fff;font-size:0.8rem;margin-bottom:6px;" />' +
        '<input type="text" id="gat-cry-extra-inp" placeholder="Optional: Any extra detail (form/button)" style="width:100%;padding:7px 9px;border-radius:8px;border:1.5px solid #fcd34d;background:#fff;font-size:0.78rem;margin-bottom:7px;" />' +
        '<button type="button" id="gat-cry-send-btn" onclick="window.submitPreAiCryForHelp(\'' + cryProblemEncoded.replace(/'/g, "\\'") + '\')" style="width:100%;background:linear-gradient(135deg,#d97706 0%,#b45309 100%);color:#fff;border:none;border-radius:8px;padding:8px 11px;font-size:0.8rem;font-weight:900;cursor:pointer;">🚀 Send Issue + My WhatsApp to Tech Desk</button>' +
        '<div id="gat-cry-status" style="display:none;margin-top:6px;font-size:0.76rem;line-height:1.38;"></div>' +
      '</div>';
    }
    if (navMatches.length > 0 || cryProblemEncoded) {
      return {
        html,
        navMod: navMatches[0] ? navMatches[0].mod : "",
        navForm: navMatches[0] ? navMatches[0].form : ""
      };
    }
    const targetMod = window.currentMod || "hebrew-engine";
    const targetForm = window.activePibaFormKey || "";
    html += '<button type="button" class="gat-hd-jump-btn" onclick="window.gatNavigateAndMinimize(\'' + targetMod + '\', \'' + targetForm + '\', true)">' + t.jumpReadBtn + '</button>';
    return { html, navMod: "", navForm: "" };
  }

  function applySavedFabPosition(fab) {
    try {
      const raw = localStorage.getItem(POS_KEY);
      if (!raw) return;
      const pos = JSON.parse(raw);
      if (typeof pos.x === "number" && typeof pos.y === "number") {
        const maxX = window.innerWidth - 62;
        const maxY = window.innerHeight - 62;
        const clampedX = Math.max(8, Math.min(maxX, pos.x));
        const clampedY = Math.max(8, Math.min(maxY, pos.y));
        fab.style.left = clampedX + "px";
        fab.style.top = clampedY + "px";
        fab.style.right = "auto";
        fab.style.bottom = "auto";
      }
    } catch (e) {}
  }

  function makeFabDraggable(fab) {
    let isDown = false;
    let hasMoved = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    function onStart(clientX, clientY) {
      isDown = true;
      hasMoved = false;
      startX = clientX;
      startY = clientY;
      const rect = fab.getBoundingClientRect();
      origLeft = rect.left;
      origTop = rect.top;
      fab.style.transition = "none";
    }

    function onMove(clientX, clientY, e) {
      if (!isDown) return;
      const dx = clientX - startX;
      const dy = clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        hasMoved = true;
      }
      if (!hasMoved) return;
      if (e && e.cancelable) e.preventDefault();
      const maxX = window.innerWidth - 60;
      const maxY = window.innerHeight - 60;
      const nextX = Math.max(8, Math.min(maxX, origLeft + dx));
      const nextY = Math.max(8, Math.min(maxY, origTop + dy));
      fab.style.left = nextX + "px";
      fab.style.top = nextY + "px";
      fab.style.right = "auto";
      fab.style.bottom = "auto";
    }

    function onEnd() {
      if (!isDown) return;
      isDown = false;
      fab.style.transition = "transform 0.16s ease, box-shadow 0.16s ease";
      if (hasMoved) {
        const rect = fab.getBoundingClientRect();
        try {
          localStorage.setItem(POS_KEY, JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
        } catch (e) {}
      } else {
        window.toggleGatHelpdesk(true);
      }
    }

    fab.addEventListener("touchstart", function(e) {
      if (!e.touches || !e.touches[0]) return;
      onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    fab.addEventListener("touchmove", function(e) {
      if (!e.touches || !e.touches[0]) return;
      onMove(e.touches[0].clientX, e.touches[0].clientY, e);
      e.stopPropagation();
    }, { passive: false });

    fab.addEventListener("touchend", function(e) {
      e.preventDefault();
      e.stopPropagation();
      onEnd();
    }, { passive: false });

    fab.addEventListener("mousedown", function(e) {
      if (e.button !== 0) return;
      onStart(e.clientX, e.clientY);
      function mm(ev) { onMove(ev.clientX, ev.clientY, ev); }
      function mu() {
        window.removeEventListener("mousemove", mm);
        window.removeEventListener("mouseup", mu);
        onEnd();
      }
      window.addEventListener("mousemove", mm);
      window.addEventListener("mouseup", mu);
    });

    window.addEventListener("resize", function() {
      applySavedFabPosition(fab);
    });
  }

  function mountDom() {
    if (document.getElementById("gat-hd-fab")) return;
    const style = document.createElement("style");
    style.textContent = `
      html, body {
        overflow-x: clip !important;
        max-width: 100vw !important;
      }
      body.gat-hd-lock-scroll {
        overflow: hidden !important;
        touch-action: none !important;
      }
      /* Draggable Circular 54x54px Button with Flutter Colors.lightBlue (#03A9F4 / #4FC3F7) */
      #gat-hd-fab {
        position: fixed;
        right: 14px;
        bottom: 18px;
        width: 54px;
        height: 54px;
        border-radius: 50%;
        z-index: 9990;
        background: linear-gradient(135deg, #082548 0%, #03A9F4 100%);
        color: #ffffff;
        border: 2.5px solid #4FC3F7;
        padding: 0;
        font-size: 1.55rem;
        line-height: 1;
        cursor: grab;
        user-select: none;
        -webkit-user-select: none;
        touch-action: none;
        box-shadow: 0 8px 24px rgba(3, 169, 244, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.16s ease, box-shadow 0.16s ease;
        -webkit-tap-highlight-color: transparent;
      }
      #gat-hd-fab:active { cursor: grabbing; }
      html[dir="rtl"] #gat-hd-fab { right: auto; left: 14px; }
      #gat-hd-fab:hover { transform: scale(1.06); box-shadow: 0 10px 28px rgba(3, 169, 244, 0.75); }
      #gat-hd-fab.gat-hd-hidden { display: none !important; }
      #gat-hd-fab.gat-hd-pulse {
        animation: gatFabPulse 1.6s infinite;
        background: linear-gradient(135deg, #0288D1 0%, #03A9F4 100%);
        border-color: #81D4FA;
      }
      #gat-hd-badge {
        position: absolute;
        top: -4px;
        right: -4px;
        background: #03A9F4;
        color: #ffffff;
        font-size: 0.68rem;
        font-weight: 900;
        min-width: 20px;
        height: 20px;
        border-radius: 999px;
        border: 2px solid #ffffff;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 0 4px;
        pointer-events: none;
      }
      @keyframes gatFabPulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(3, 169, 244, 0.75), 0 8px 24px rgba(3, 169, 244, 0.45); }
        50% { transform: scale(1.08); box-shadow: 0 0 22px 8px rgba(79, 195, 247, 0.85), 0 12px 32px rgba(3, 169, 244, 0.85); }
      }
      #gat-hd-drawer, #gat-hd-drawer * {
        box-sizing: border-box !important;
      }
      #gat-hd-drawer {
        position: fixed;
        left: 8px !important;
        right: 8px !important;
        bottom: 10px !important;
        width: calc(100vw - 16px) !important;
        max-width: 384px !important;
        margin: 0 auto !important;
        height: min(560px, calc(100dvh - 80px));
        background: #ffffff;
        border: 2px solid #03A9F4;
        border-radius: 18px;
        box-shadow: 0 20px 50px rgba(8, 37, 72, 0.5);
        z-index: 9998;
        display: none;
        flex-direction: column;
        overflow: hidden;
        overscroll-behavior: contain;
        touch-action: pan-y;
      }
      @media (min-width: 500px) {
        #gat-hd-drawer {
          left: auto;
          right: 16px;
          width: 390px;
          margin: 0;
        }
        html[dir="rtl"] #gat-hd-drawer {
          right: auto;
          left: 16px;
        }
      }
      html[dir="rtl"] #gat-hd-drawer { direction: rtl; text-align: right; }
      #gat-hd-drawer.open { display: flex; animation: gatHdPop 0.16s ease-out; }
      @keyframes gatHdPop { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      .gat-hd-head {
        background: linear-gradient(135deg, #082548 0%, #0b3b59 100%);
        color: #ffffff;
        height: 48px;
        min-height: 48px;
        padding: 0 10px 0 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-shrink: 0;
        border-bottom: 1px solid rgba(79, 195, 247, 0.35);
      }
      .gat-hd-head-title {
        font-size: 0.92rem;
        font-weight: 900;
        color: #ffffff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        flex: 1;
        min-width: 0;
      }
      .gat-hd-top-btns {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }
      .gat-hd-mini-btn {
        background: #03A9F4;
        color: #ffffff;
        border: 1.5px solid #81D4FA;
        width: 32px;
        height: 30px;
        padding: 0;
        border-radius: 8px;
        font-size: 1rem;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gat-hd-clear-btn {
        background: rgba(255,255,255,0.14);
        color: #e2e8f0;
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gat-hd-wa-link {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #10b981;
        color: #ffffff;
        text-decoration: none;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        font-size: 0.85rem;
      }
      .gat-hd-msgs {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
        overscroll-behavior: contain;
        touch-action: pan-y;
        padding: 12px;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .gat-hd-bubble {
        max-width: 94%;
        padding: 11px 13px;
        border-radius: 14px;
        font-size: 0.85rem;
        line-height: 1.48;
        word-wrap: break-word;
      }
      .gat-hd-bubble.bot {
        align-self: flex-start;
        background: #ffffff;
        color: #0f172a;
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
      }
      .gat-hd-bubble.user {
        align-self: flex-end;
        background: #03A9F4;
        color: #ffffff;
        font-weight: 600;
      }
      .gat-hd-tracks-lbl {
        font-size: 0.7rem;
        font-weight: 900;
        color: #0288D1;
        margin: 10px 0 6px;
        letter-spacing: 0.02em;
      }
      .gat-hd-track-grid {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .gat-hd-track-card {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        background: #f0f9ff;
        color: #0b3b59;
        border: 1.5px solid #81D4FA;
        border-radius: 10px;
        padding: 8px 10px;
        font-size: 0.78rem;
        font-weight: 800;
        cursor: pointer;
        text-align: start;
      }
      .gat-hd-track-card:active { background: #b3e5fc; }
      .gat-hd-jump-btn {
        display: block;
        width: 100%;
        margin-top: 10px;
        background: linear-gradient(135deg, #0288D1 0%, #03A9F4 100%);
        color: #ffffff;
        border: none;
        border-radius: 10px;
        padding: 9px 12px;
        font-size: 0.78rem;
        font-weight: 900;
        cursor: pointer;
        text-align: center;
      }
      .gat-hd-foot {
        padding: 8px 10px;
        background: #ffffff;
        border-top: 1.5px solid #e2e8f0;
        display: flex;
        gap: 6px;
        align-items: center;
        flex-shrink: 0;
      }
      #gat-hd-input {
        flex: 1;
        padding: 9px 11px !important;
        border-radius: 10px !important;
        border: 1.5px solid #cbd5e1 !important;
        font-size: 16px !important;
        margin: 0 !important;
        min-width: 0 !important;
      }
      #gat-hd-send {
        background: #03A9F4;
        color: #ffffff;
        border: none;
        border-radius: 10px;
        padding: 9px 13px;
        font-size: 0.82rem;
        font-weight: 900;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);

    const fab = document.createElement("button");
    fab.id = "gat-hd-fab";
    fab.type = "button";
    fab.setAttribute("aria-label", "Spok");
    fab.innerHTML = '<span class="gat-vulcan-hand" style="pointer-events:none;font-size:32px;line-height:1;">\ud83d\udd96</span><span id="gat-hd-badge"></span>';
    document.body.appendChild(fab);

    applySavedFabPosition(fab);
    makeFabDraggable(fab);

    const drawer = document.createElement("div");
    drawer.id = "gat-hd-drawer"; drawer.setAttribute("data-nosnippet", "");
    drawer.innerHTML = `
      <div class="gat-hd-head">
        <div class="gat-hd-head-title" id="gat-hd-title"></div>
        <div class="gat-hd-top-btns">
          <button type="button" class="gat-hd-clear-btn" id="gat-hd-clear" title="Reset" onclick="window.clearGatHelpdeskChat()"></button>
          
          <button type="button" class="gat-hd-mini-btn" id="gat-hd-min" onclick="window.toggleGatHelpdesk(false, true)"></button>
        </div>
      </div>
      <div class="gat-hd-msgs" id="gat-hd-msgs"></div>
      <form class="gat-hd-foot" onsubmit="event.preventDefault(); window.sendGatHelpdeskMsg();">
        <input type="text" id="gat-hd-input" autocomplete="off" />
        <button type="submit" id="gat-hd-send"></button>
      </form>
    `;
    document.body.appendChild(drawer);

    const msgsEl = document.getElementById("gat-hd-msgs");
    if (msgsEl) {
      msgsEl.addEventListener("touchmove", function(e) {
        e.stopPropagation();
      }, { passive: true });
      msgsEl.addEventListener("wheel", function(e) {
        e.stopPropagation();
      }, { passive: true });
    }
    drawer.addEventListener("touchmove", function(e) {
      if (!msgsEl || !msgsEl.contains(e.target)) {
        e.preventDefault();
      }
      e.stopPropagation();
    }, { passive: false });

    window.refreshGatHelpdeskI18n(true);
  }

  const REPORT_UI_I18N = {
    en: {
      btn: "🛠️ Report a Problem / Bug (Instant Pre-AI Dispatch)",
      title: "🛠️ Report a Problem to Engineering",
      sub: "Found a form field, upload, or display issue? Send it straight to our dev desk (instant dispatch):",
      catLbl: "1. Where is the issue?",
      cats: [
        ["forms_stamper", "📄 Form / PDF Stamper"],
        ["doc_upload", "📸 Document Upload / Scan"],
        ["payment_unlock", "💳 Payment / Pass Unlock"],
        ["mobile_ui", "📱 Mobile Display / Buttons"],
        ["other", "🔊 Audio / Other"]
      ],
      descPh: "Describe what happened (e.g., which form or button you tapped)...",
      contactPh: "Your WhatsApp or Email (so we can reply)",
      sendBtn: "🚀 Send Problem Report Now",
      sending: "⏳ Sending report...",
      okMsg: "✅ Report #{id} sent directly to our engineering WhatsApp! We are on it."
    },
    he: {
      btn: "🛠️ דיווח על תקלה / בעיה טכנית (ללא המתנה)",
      title: "🛠️ דיווח מהיר על תקלה לצוות הפיתוח",
      sub: "נתקלתם בבעיה בטופס, בהעלאת מסמך או בתצוגה? שלחו דיווח ישיר אלינו:",
      catLbl: "1. באיזה חלק נתקלתם בבעיה?",
      cats: [
        ["forms_stamper", "📄 מילוי טפסים / PDF"],
        ["doc_upload", "📸 העלאת וסריקת תעודות"],
        ["payment_unlock", "💳 תשלום / פתיחת גישה"],
        ["mobile_ui", "📱 תצוגה בנייד / כפתורים"],
        ["other", "🔊 אודיו / אחר"]
      ],
      descPh: "תארו בקצרה מה קרה (למשל באיזה טופס או כפתור לחצתם)...",
      contactPh: "מספר וואטסאפ או אימייל לחזרה",
      sendBtn: "🚀 שלח דיווח עכשיו",
      sending: "⏳ שולח דיווח...",
      okMsg: "✅ דיווח מס׳ #{id} נשלח ישירות לוואטסאפ הפיתוח שלנו! נטפל בזה מיד."
    },
    fr: {
      btn: "🛠️ Signaler un problème / bug technique",
      title: "🛠️ Signaler un problème à l'équipe technique",
      sub: "Un souci avec un formulaire, un scan ou l'affichage ? Envoyez-le directement :",
      catLbl: "1. Où se situe le problème ?",
      cats: [
        ["forms_stamper", "📄 Formulaire / PDF"],
        ["doc_upload", "📸 Import / Scan de document"],
        ["payment_unlock", "💳 Paiement / Accès"],
        ["mobile_ui", "📱 Affichage mobile"],
        ["other", "🔊 Audio / Autre"]
      ],
      descPh: "Décrivez ce qui s'est passé...",
      contactPh: "Votre WhatsApp ou E-mail",
      sendBtn: "🚀 Envoyer le signalement",
      sending: "⏳ Envoi en cours...",
      okMsg: "✅ Signalement #{id} envoyé directement à notre équipe !"
    },
    es: {
      btn: "🛠️ Reportar un problema o fallo técnico",
      title: "🛠️ Reportar un problema al equipo técnico",
      sub: "¿Algún fallo con un formulario, carga de documento o pantalla? Envíelo directo:",
      catLbl: "1. ¿Dónde ocurrió el problema?",
      cats: [
        ["forms_stamper", "📄 Formulario / PDF"],
        ["doc_upload", "📸 Subida / Escaneo de doc"],
        ["payment_unlock", "💳 Pago / Desbloqueo"],
        ["mobile_ui", "📱 Pantalla móvil"],
        ["other", "🔊 Audio / Otro"]
      ],
      descPh: "Describa qué sucedió...",
      contactPh: "Su WhatsApp o Email",
      sendBtn: "🚀 Enviar reporte ahora",
      sending: "⏳ Enviando...",
      okMsg: "✅ ¡Reporte #{id} enviado directamente a soporte técnico!"
    },
    de: {
      btn: "🛠️ Technisches Problem / Fehler melden",
      title: "🛠️ Problem direkt an die Technik melden",
      sub: "Problem beim Formular, Dokumenten-Upload oder Display? Direkt absenden:",
      catLbl: "1. Wo tritt das Problem auf?",
      cats: [
        ["forms_stamper", "📄 Formular / PDF-Stamper"],
        ["doc_upload", "📸 Dokumenten-Scan / Upload"],
        ["payment_unlock", "💳 Zahlung / Freischaltung"],
        ["mobile_ui", "📱 Mobile Ansicht"],
        ["other", "🔊 Audio / Sonstiges"]
      ],
      descPh: "Beschreiben Sie kurz das Problem...",
      contactPh: "Ihre WhatsApp-Nummer oder E-Mail",
      sendBtn: "🚀 Bericht jetzt senden",
      sending: "⏳ Wird gesendet...",
      okMsg: "✅ Bericht #{id} direkt an unser Entwicklerteam gesendet!"
    },
    ru: {
      btn: "🛠️ Сообщить о проблеме / ошибке",
      title: "🛠️ Сообщить о проблеме в техподдержку",
      sub: "Ошибка в анкете, загрузке документа или отображении? Отправьте напрямую:",
      catLbl: "1. Где возникла проблема?",
      cats: [
        ["forms_stamper", "📄 Анкета / PDF"],
        ["doc_upload", "📸 Загрузка / Скан документа"],
        ["payment_unlock", "💳 Оплата / Доступ"],
        ["mobile_ui", "📱 Мобильный экран"],
        ["other", "🔊 Аудио / Другое"]
      ],
      descPh: "Опишите, что произошло...",
      contactPh: "Ваш WhatsApp или Email для ответа",
      sendBtn: "🚀 Отправить отчёт",
      sending: "⏳ Отправка...",
      okMsg: "✅ Отчёт #{id} отправлен напрямую разработчикам!"
    }
  };

  window.openGatProblemReporter = function() {
    mountDom();
    const d = document.getElementById("gat-hd-drawer");
    if (d && !d.classList.contains("open")) window.toggleGatHelpdesk(true);
    const msgs = document.getElementById("gat-hd-msgs");
    if (!msgs) return;
    const existing = document.getElementById("gat-hd-problem-card");
    if (existing) existing.remove();

    const l = getLang();
    const rp = REPORT_UI_I18N[l] || REPORT_UI_I18N.en;
    const card = document.createElement("div");
    card.id = "gat-hd-problem-card";
    card.className = "gat-hd-bubble bot";
    card.style.cssText = "background:#fffbeb;border:2px solid #f59e0b;border-radius:14px;padding:12px;color:#0f172a;";

    const catOptionsHtml = rp.cats.map(function(c) {
      return '<option value="' + c[0] + '">' + c[1] + '</option>';
    }).join("");

    const savedContact = localStorage.getItem("gat_wa_phone") || localStorage.getItem("gat_user_email") || "";
    card.innerHTML =
      '<div style="font-weight:900;font-size:0.88rem;color:#b45309;margin-bottom:4px;">' + rp.title + '</div>' +
      '<div style="font-size:0.76rem;color:#78350f;margin-bottom:8px;line-height:1.38;">' + rp.sub + '</div>' +
      '<label style="display:block;font-size:0.74rem;font-weight:800;color:#92400e;margin-bottom:3px;">' + rp.catLbl + '</label>' +
      '<select id="gat-rp-cat" style="width:100%;padding:7px 9px;border-radius:8px;border:1.5px solid #fcd34d;background:#fff;font-size:0.8rem;font-weight:700;color:#0f172a;margin-bottom:7px;">' + catOptionsHtml + '</select>' +
      '<textarea id="gat-rp-desc" rows="3" placeholder="' + rp.descPh + '" style="width:100%;padding:8px 9px;border-radius:8px;border:1.5px solid #fcd34d;background:#fff;font-size:0.8rem;color:#0f172a;margin-bottom:7px;resize:vertical;"></textarea>' +
      '<input type="text" id="gat-rp-contact" value="' + savedContact.replace(/"/g, '&quot;') + '" placeholder="' + rp.contactPh + '" style="width:100%;padding:7px 9px;border-radius:8px;border:1.5px solid #fcd34d;background:#fff;font-size:0.8rem;color:#0f172a;margin-bottom:8px;" />' +
      '<button type="button" id="gat-rp-submit-btn" onclick="window.submitGatProblemReport()" style="width:100%;background:linear-gradient(135deg,#d97706 0%,#b45309 100%);color:#fff;border:none;border-radius:9px;padding:9px 12px;font-size:0.82rem;font-weight:900;cursor:pointer;">' + rp.sendBtn + '</button>' +
      '<div id="gat-rp-status" style="display:none;margin-top:7px;font-size:0.78rem;font-weight:800;"></div>';

    msgs.appendChild(card);
    setTimeout(function() {
      msgs.scrollTop = Math.max(0, card.offsetTop - 8);
      const descEl = document.getElementById("gat-rp-desc");
      if (descEl) descEl.focus();
    }, 30);
  };

  window.submitGatProblemReport = async function() {
    const l = getLang();
    const rp = REPORT_UI_I18N[l] || REPORT_UI_I18N.en;
    const catEl = document.getElementById("gat-rp-cat");
    const descEl = document.getElementById("gat-rp-desc");
    const contEl = document.getElementById("gat-rp-contact");
    const btnEl = document.getElementById("gat-rp-submit-btn");
    const stEl = document.getElementById("gat-rp-status");
    const desc = descEl ? descEl.value.trim() : "";
    if (!desc) {
      if (descEl) descEl.focus();
      return;
    }
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = rp.sending;
    }
    try {
      const apiUrl = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
        ? "https://giyuraliyahtrack.com/api/auditDoc"
        : "/api/auditDoc";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "report_problem",
          category: catEl ? catEl.value : "general",
          description: desc,
          contact: contEl ? contEl.value.trim() : "",
          uid: window.gatUid || localStorage.getItem("gat_uid") || "anon",
          lang: l,
          pageUrl: window.location.href,
          currentMod: window.currentMod || "landing",
          currentForm: window.activePibaFormKey || "",
          screen: window.innerWidth + "x" + window.innerHeight,
          formSnapshot: window.gatFormsState || {}
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error((data && data.error) || "Submission error");
      if (stEl) {
        stEl.style.display = "block";
        stEl.style.color = "#15803d";
        stEl.textContent = rp.okMsg.replace("{id}", data.ticketId || "OK");
      }
      if (btnEl) btnEl.style.display = "none";
    } catch (e) {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = rp.sendBtn;
      }
      if (stEl) {
        stEl.style.display = "block";
        stEl.style.color = "#b91c1c";
        stEl.textContent = "⚠️ " + (e.message || "Please try again.");
      }
    }
  };

  function buildWelcomeBubble(t) {
    const wrap = document.createElement("div");
    wrap.className = "gat-hd-bubble bot";
    const l = getLang();
    const rp = REPORT_UI_I18N[l] || REPORT_UI_I18N.en;
    let tracksHtml = '<div class="gat-hd-tracks-lbl">' + t.tracksTitle + '</div><div class="gat-hd-track-grid">';
    t.tracks.forEach(function(tr, idx) {
      tracksHtml += '<button type="button" class="gat-hd-track-card" onclick="window.tapGatTrackCard(' + idx + ')"><span>' + tr.icon + '</span><span>' + tr.label + '</span></button>';
    });
    tracksHtml += "</div>";
    
    wrap.innerHTML = '<div>' + formatMd(t.welcome) + '</div>' + tracksHtml;
    return wrap;
  }

  window.tapGatTrackCard = function(idx) {
    const t = HD_I18N[getLang()] || HD_I18N.en;
    const tr = t.tracks[idx];
    if (!tr) return;
    window.gatNavigateAndMinimize(tr.mod, tr.form, false);
    window.sendGatHelpdeskMsg(tr.q, tr.mod, tr.form);
  };

  window.clearGatHelpdeskChat = function() {
    saveRollingHistory([]);
    const msgs = document.getElementById("gat-hd-msgs");
    if (msgs) msgs.innerHTML = "";
    window.refreshGatHelpdeskI18n(true);
  };


  // Keep #drawer-top-sync-btn localized on 6-language switches
  const SYNC_DRAWER_LABELS = {
    en: "📲 Sync Devices & Pass Code",
    he: "📲 סנכרון מכשירים וקוד גישה",
    fr: "📲 Synchroniser les Appareils & Code",
    es: "📲 Sincronizar Dispositivos y Código",
    de: "📲 Geräte synchronisieren & Pass-Code",
    ru: "📲 Синхронизация устройств и Код"
  };
  function syncLeftDrawerTopBtn() {
    const l = getLang();
    const btn = document.getElementById("drawer-top-sync-btn");
    if (btn) {
      btn.innerHTML = '<span data-i18n="sync_drawer_btn">' + (SYNC_DRAWER_LABELS[l] || SYNC_DRAWER_LABELS.en) + '</span>';
    }
  }

  window.refreshGatHelpdeskI18n = function(rebuildHistory) {
    const l = getLang();
    const t = HD_I18N[l] || HD_I18N.en;
    const isRtl = l === "he";
    const drw = document.getElementById("gat-hd-drawer");
    if (drw) drw.dir = isRtl ? "rtl" : "ltr";
    const ttl = document.getElementById("gat-hd-title");
    if (ttl) ttl.textContent = t.title;
    const minB = document.getElementById("gat-hd-min");
    if (minB) minB.textContent = t.minBtn || "—";
    const rstB = document.getElementById("gat-hd-clear");
    if (rstB) rstB.textContent = t.clearBtn || "↺";
    const waB = document.getElementById("gat-hd-wa");
    if (waB) waB.textContent = t.waBtn || "📲";
    const inp = document.getElementById("gat-hd-input");
    if (inp) inp.placeholder = t.placeholder;
    const snd = document.getElementById("gat-hd-send");
    if (snd) snd.textContent = t.send;
    syncLeftDrawerTopBtn();

    const msgs = document.getElementById("gat-hd-msgs");
    if (msgs && rebuildHistory !== false) {
      msgs.innerHTML = "";
      msgs.appendChild(buildWelcomeBubble(t));
      (window._gatHelpdeskHistory || []).forEach(function(item) {
        const b = document.createElement("div");
        b.className = "gat-hd-bubble " + (item.role === "user" ? "user" : "bot");
        if (item.role === "user") {
          b.textContent = String(item.text || "").replace(/^(FIANCE_IL:|FIANCE_FJ:|FIANCE_OT:|\[fiance_[^\]]+\])\s*/i, "");
        } else {
          let botText = item.text || "";
          if (item.routeKey) {
            botText = getPreAiReplyByRouteKey(item.routeKey, l) || botText;
          } else if (/fiance_israeli|FIANCE_IL:|Avant de voyager pour vous marier/.test(botText)) {
            botText = getPreAiReplyByRouteKey("fiance_ask", l) || botText;
          }
          b.innerHTML = parseReplyAndBuildHtml(botText, t).html;
        }
        msgs.appendChild(b);
      });
      if (!window._gatHelpdeskHistory || window._gatHelpdeskHistory.length === 0) {
        msgs.scrollTop = 0;
      } else {
        const lastBot = msgs.lastElementChild;
        msgs.scrollTop = lastBot ? Math.max(0, lastBot.offsetTop - 8) : 0;
      }
    }
  };

  window.toggleGatHelpdesk = function(forceState, pulseFabOnMinimize) {
    mountDom();
    const d = document.getElementById("gat-hd-drawer");
    const fab = document.getElementById("gat-hd-fab");
    const spokFab = document.getElementById("gat-draggable-spok-fab");
    if (!d) return;
    const next = typeof forceState === "boolean" ? forceState : !d.classList.contains("open");
    if (next) {
      window.refreshGatHelpdeskI18n(false);
      d.classList.add("open");
      d.style.setProperty("display", "flex", "important");
      d.style.setProperty("z-index", "2147483645", "important");
      document.body.classList.add("gat-hd-lock-scroll");
      if (fab) {
        fab.classList.add("gat-hd-hidden");
        fab.classList.remove("gat-hd-pulse");
      }
      if (spokFab) {
        spokFab.style.setProperty("display", "none", "important");
      }
      const msgs = document.getElementById("gat-hd-msgs");
      if (msgs) {
        if (!window._gatHelpdeskHistory || window._gatHelpdeskHistory.length === 0) {
          msgs.scrollTop = 0;
        }
      }
    } else {
      d.classList.remove("open");
      d.style.setProperty("display", "none", "important");
      document.body.classList.remove("gat-hd-lock-scroll");
      window.refreshGatHelpdeskI18n(false);
      if (fab) {
        fab.classList.remove("gat-hd-hidden");
        if (pulseFabOnMinimize || (window._gatHelpdeskHistory && window._gatHelpdeskHistory.length > 0)) {
          fab.classList.add("gat-hd-pulse");
        }
      }
      if (spokFab) {
        spokFab.style.setProperty("display", "inline-flex", "important");
      }
    }
  };


  const GAT_6LANG_PACK = window.GAT_6LANG_PACK = {"en": {"cat1": "🕍 CATEGORY 1: CONVERSION, PRIVATE BEIT DINS & RABBANUT", "cat2": "🛂 CATEGORY 2: VISA CLOCKS, 5 APOSTILLED DOCS & TOURIST SURVIVAL", "cat3": "💍 CATEGORY 3: SPOUSAL VISA (5.2.0008), CLERK SHEETS & PAST RECORDS", "freeTag": "Free Playbooks", "f_h": "🧭 Tell Us What Track You Are Interested In:", "f_s": "Tap your track below to open your step-by-step Case Playbook:", "f_b1": "🕍 1) Giyur — I Want to Convert (or Validate My Conversion)", "f_b2": "✈️ 2) Aliyah — I Want to Make Aliyah to Israel (or Spousal Visa)", "f_b3": "✡️ 3) Both — I Want to Convert AND Make Aliyah / Marry", "q1_t": "Step 1 of 2: Where are you in your conversion journey right now?", "q1_opts": [["🏛️ Converted / converting at a Private Beit Din (Gush Etzion, Bnei Brak, Chabad, or Overseas)", "priv_bd"], ["💔 Considering / completed a Non-Orthodox conversion (Reform / Conservative 'Dahan' ruling)", "dahan_bd"], ["🛂 In Israel on a 90-Day B/2 Tourist Visa & want State Giyur (Va'adat Charigim)", "tourist_vc"], ["📚 Need a Vetted Sponsoring Rabbi, Madrichat Kallah & 700-Q Beit Din Prep", "state_prep"]], "q2_t": "Step 1 of 2: Which Aliyah or Residency situation fits you?", "q2_opts": [["🚨 Still Abroad / Emergency Exit: What 5 Apostilled Docs must be in my Go-Bag before flying?", "go_bag"], ["✈️ In Israel: Making Aliyah from inside Israel (Shinui Ma'amad Form Ash/456 & 24-Mo Sal Klita)", "shinui"], ["💍 Married or Unmarried Partner of an Israeli Citizen (Spousal Visa Nohal 5.2.0008 / Form Ash/6)", "spousal"], ["🛡️ Applying for Aliyah or Spousal Visa with an Old / Expunged Record (Teudat Yosher)", "crim"]], "q3_t": "Step 1 of 2: What is your current situation for Converting + Making Aliyah?", "q3_opts": [["⚠️ Converted / converting via Gush Etzion / Bnei Brak / Private or Overseas Beit Din & want Aliyah / Marriage", "priv_bd"], ["💑 With an Israeli Partner: Need BOTH Spousal Visa (Nohal 5.2.0008) + Rabbanut Conversion (Sec. ג.10)", "dual"], ["🛂 On a B/2 Tourist Visa (No Israeli partner) & need Va'adat Charigim (Form Ash/1) + Survival Guide", "tourist_vc"], ["✈️ Still Abroad: Planning to come to Israel to convert & make Aliyah (5 Apostilled Docs first!)", "go_bag"]], "res": {"priv_bd": ["🚨 PRIVATE / OVERSEAS BEIT DIN PLAYBOOK", "Why Misrad HaPanim & the Rabbanut Block Gush Etzion / Private Conversions", "Misrad HaPanim stalls tourist private conversions for 2–5+ years, and the Chief Rabbinate 100% blocks marriage registration unless you complete State Rabbanut validation ('Ishur Giyur' / Giyur L'Chumra) or run the Spousal Track (Nohal 5.2.0008) in parallel.", [["1️⃣ Read First: Private Conversion & Gush Etzion Trap", "obs:0"], ["2️⃣ Read Next: Post-Mikvah & 9-Month Community Rule", "obs:2"], ["3️⃣ Read Next: Pulling All 5 Apostilled Docs (180d Clock)", "obs:1"]]], "dahan_bd": ["⚠️ NON-ORTHODOX ('DAHAN') PLAYBOOK", "Why the Rabbanut Blocks 'Dahan' Conversions from Marriage in Israel", "A non-Orthodox conversion permanently bars you and your future children from marrying through the Israeli Rabbanut. You can complete a 100% Halachic, Rabbanut-recognized track in the exact same timeframe.", [["1️⃣ Read First: The Unfiltered Dahan vs. Rabbanut Truth", "term:dahan_truth"], ["2️⃣ Read Next: Vetted Rabbanut Rabbi & Madrichat Kallah", "obs:5"], ["3️⃣ Read Next: Passing Va'adat Charigim (Form Ash/1)", "obs:3"]]], "tourist_vc": ["🏛️ B/2 TOURIST TO STATE GIYUR PLAYBOOK", "How to Pass Va'adat Charigim (Form Ash/1) Before Your 90-Day Clock Expires", "Tourists must pass the Exceptions Committee with Form Ash/1, a Hebrew Michtav Hesber, 5–8+ Israeli Rabbi/Host Family letters, and 5 Apostilled Homeland Docs.", [["1️⃣ Read First: Va'adat Charigim & Freezing Your 90d Clock", "obs:3"], ["2️⃣ Read Next: The 5 Mandatory Apostilled Docs", "obs:1"], ["3️⃣ Read Next: Legal Remote Work & Housing on B/2 Visa", "obs:8"]]], "state_prep": ["🕍 BEIT DIN & RABBANUT PREP PLAYBOOK", "Both Partners Must Study! Vetted Rabbi, Kallah & 700-Q Beit Din Exam", "Even when one spouse is a born-Jewish Israeli citizen, BOTH partners must study with a Rabbanut-recognized Rabbi and Madrichat Kallah.", [["1️⃣ Read First: Vetted Rabbi, Kallah & Exam Guide", "obs:5"], ["2️⃣ Read Next: 5–8+ Israeli Rabbi & Host Family Letters", "term:community_letters"], ["3️⃣ Launch 700 Beit Din Deck & 56 Songs Karaoke →", "app:beit-din-150|"]]], "go_bag": ["🚨 PRE-FLIGHT GO-BAG PLAYBOOK", "Do NOT Board a Plane Without All 5 Double-Apostilled Originals", "Ordering foreign Birth Certificates, Single Status Proofs, and FBI/ACRO/RCMP Police Checks remotely from Israel takes months while your 180-day clock runs out.", [["1️⃣ Read First: Pre-Flight Go-Bag Checklist", "term:go_bag"], ["2️⃣ Read Next: The 5 Apostilled Docs & 180-Day Clock", "obs:1"], ["3️⃣ Read Next: Moving Funds & Paying Rent in ₪ Without TZ", "term:fx_shield"]]], "shinui": ["✈️ IN-ISRAEL ALIYAH (SHINUI MA'AMAD)", "Form Ash/456, MR/14a/b & The 24-Month Sal Klita Cliff", "Requires Form Ash/456 (fee-exempt per Sec. ג.7), MR/14a/b, Nativ Security CV, and fresh <180d Apostilles. Warning: >24 cumulative months in Israel in the prior 3 years cancels the ~21,700 NIS Sal Klita!", [["1️⃣ Read First: 5 Apostilled Docs & 24-Mo Sal Klita Rules", "term:five_docs"], ["2️⃣ Read Next: 60–90 Day Bridge Health Insurance", "term:bridge_health"], ["3️⃣ Open Form Ash/456 & MR/14a Hebrew Filler →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 SPOUSAL VISA PLAYBOOK (NOHAL 5.2.0008)", "Passing the Graduated Spousal Process & 300-Question Separated-Room Interview", "Clerks audit every date on your 6-page Form Ash/6 (or 13-clause Nespach Alef) and separate you into two rooms for 80 daily-life questions.", [["1️⃣ Read First: 300-Question Separated-Room Interrogation", "obs:6"], ["2️⃣ Read Next: The 5 Apostilled Docs & Sec. ד.2.ה Exemption", "obs:1"], ["3️⃣ Open Form Ash/6 Hebrew Engine →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 DUAL-TRACK COUPLE PLAYBOOK (SEC. ג.10)", "Run Spousal Residency AND Rabbanut Conversion Simultaneously!", "Under Nohal 5.2.0008 Sec. ג.10, you have the statutory right to lock in your Spousal B/1 work permit AND complete Rabbanut conversion at the same time—and BOTH partners must study!", [["1️⃣ Read First: Both Partners Must Study (Rabbi & Kallah)", "obs:5"], ["2️⃣ Read Next: 300-Question Separated-Room Interview", "obs:6"], ["3️⃣ Read Next: Why Private Conversions Block Rabbanut Weddings", "obs:2"]]], "crim": ["🛡️ REHABILITATION PLAYBOOK", "Never Hide an Old or Expunged Arrest — Use a Rehabilitation Dossier", "Checking 'No Criminal Record' when an expunged arrest shows on an FBI/ACRO/RCMP check causes instant rejection. Upfront disclosure with a Hebrew Rehabilitation Michtav Hesber prevents 2-year appeals.", [["1️⃣ Read First: Applying With a Criminal Record Guide", "obs:7"], ["2️⃣ Read Next: The 5 Apostilled Docs & 3-Bucket Check", "obs:1"], ["3️⃣ Request Vetted Lawyer Review / Escort →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **HOLD ON — Before You Fly Home & Back, Your Track Depends on ONE Critical Question!**\n\nMisrad HaPanim **refuses** immediate Aliyah on a tourist Private Beit Din conversion (Gush Etzion, Bnei Brak, etc.), and the Chief Rabbinate **100% blocks** private conversions for marriage in Israel.\n\n**Golden Rule While You Are Home:** Do NOT board your return flight without pulling all **5 double-Apostilled Homeland Docs** in person (Long-Form Birth Cert, Police Check <180d, Single Status Proof) + your **double-Apostilled Marriage Certificate**!\n\n👇 **To give you the exact track for you and your fiancé, tap who your fiancé is below:**\n\n[[ASK:FIANCE_IL: My fiancé is an Israeli Citizen|🇮🇱 A) My Fiancé Is an Israeli Citizen]]\n[[ASK:FIANCE_FJ: My fiancé is a Born Jew from abroad|✡️ B) My Fiancé Is a Born Jew from Abroad]]\n[[ASK:FIANCE_OT: My fiancé is also converting / not Jewish|🌍 C) My Fiancé Is Converting / Not an Israeli or Born Jew]]\n[[NAV:obs|0|📖 Or Minimize & Read: Private Beit Din Truth Popup]]", "fiance_il": "🇮🇱 **Your Fiancé Is an Israeli Citizen — Your Exact Dual-Track Playbook:**\n\n1. **While Home Getting Married:** Pull all **5 double-Apostilled Homeland Docs** in person + get an **Apostille on your Marriage Certificate** (listing prior status as 'Single' for the Sec. ד.2.ה exemption!).\n2. **Enter Spousal Track (*Nohal 5.2.0008* / Form Ash/6):** Locks in your legal residency & B/1 work visa immediately.\n3. **Run Rabbanut Conversion Simultaneously (Sec. ג.10):** Under Sec. ג.10, you can complete your **State Rabbanut validation (*Giyur L'Chumra* / *Ishur Giyur*)** in parallel! Both you and your Israeli spouse must study with a Rabbanut-recognized Rabbi & Madrichat Kallah.\n\n[[NAV:obs|1|1️⃣ Read First: Pull All 5 Apostilled Docs While Home]]\n[[NAV:obs|5|2️⃣ Read Next: Both Partners Must Study (Rabbi & Kallah)]]\n[[NAV:hebrew-engine|ash6|3️⃣ Open Form Ash/6 Spousal Dossier Engine]]", "fiance_fj": "✡️ **Your Fiancé Is a Born Jew from Abroad (Making Aliyah Together):**\n\n1. **Why Your Private Conversion Alone Won't Work:** Misrad HaPanim does not recognize a tourist's private Israeli conversion for independent Aliyah.\n2. **Before Flying Back:** Pull **both partners' 5 double-Apostilled civil documents**, your fiancé's Orthodox **Proof of Judaism (*Ishur Yahadut*)**, and your **Apostilled Marriage Certificate** into your Carry-On Go-Bag, then complete **Rabbanut Validation (*Ishur Giyur*)** in Israel so you and your future kids have 100% recognized status!\n\n[[NAV:term|go_bag|1️⃣ Read First: Pre-Flight Go-Bag (Bring All 5 Docs!)]]\n[[NAV:obs|2|2️⃣ Read Next: Rabbanut Validation (Ishur Giyur) for Future Kids]]\n[[NAV:obs|5|3️⃣ Read Next: Vetted Rabbanut Rabbi & Madrichat Kallah Guide]]", "fiance_ot": "🚨 **STOP — Danger Zone If Neither Partner Is an Israeli Citizen or Born Jew:**\n\nA private Israeli conversion done on a tourist visa does **not** grant Law of Return rights to you or your spouse! If you fly home, marry a partner who is not an Israeli or born Jew, and fly back expecting Aliyah, **Misrad HaPanim will block you both.**\n\n**Your 2 Legal Paths:**\n• **Option A (Overseas Recognized Community):** Validate/complete conversion for BOTH partners at a Rabbanut-recognized overseas Beit Din (RCA, London, Consistoire) + live in that community **9–12 full months AFTER the Mikvah**.\n• **Option B (In-Israel *Va'adat Charigim*):** Pull all **5 double-Apostilled Homeland Docs** while home, return to Israel, and file **Form Ash/1** to enter official State Conversion.\n\n[[NAV:term|overseas_giyur|1️⃣ Read First: Overseas 9–12 Month Community Rule]]\n[[NAV:obs|3|2️⃣ Read Next: Passing Va'adat Charigim (Form Ash/1) in Israel]]\n[[NAV:obs|1|3️⃣ Read Next: Pulling All 5 Apostilled Docs While Home]]", "priv_bd": "⚠️ **CRITICAL WARNING — Read This Before Going to Misrad HaPanim!**\n\nA conversion through **Gush Etzion (*Giyur K'Halacha*), Bnei Brak (Rabbi Karelitz), Jerusalem private courts, Chabad, or an unvalidated overseas Beit Din** is a **Private Beit Din** conversion—**NOT** the State Rabbanut (*Ma'arach HaGiyur*).\n\n1. **Misrad HaPanim Blocks Aliyah:** Misrad HaPanim **refuses** immediate Aliyah on a tourist private conversion and stalls *Bagatz* files for **2 to 5+ years**.\n2. **The Rabbanut Blocks Marriage:** The Chief Rabbinate **100% rejects** Gush Etzion and private conversions for marriage in Israel.\n3. **Your 2 Real Paths:** Complete **State Rabbanut Conversion / Validation (*Ishur Giyur* + 5 Apostilled Docs + 9-Mo Community)** OR file the **Spousal Track (*Nohal 5.2.0008 / Form Ash/6*)**.\n\n[[NAV:obs|0|1️⃣ Read First: Private Beit Din & Gush Etzion Trap]]\n[[NAV:obs|2|2️⃣ Read Next: 9-Month Community & Ishur Giyur Rule]]\n[[NAV:obs|1|3️⃣ Read Next: The 5 Mandatory Apostilled Homeland Docs]]", "dahan": "⚠️ **STOP — The Truth About Non-Orthodox ('Dahan Ruling') Conversions:**\n\n1. **The Chief Rabbinate 100% rejects non-Orthodox conversions**—permanently blocking you and your future children from marrying a Jewish citizen through the Rabbanut.\n2. **Misrad HaPanim drags *Dahan* files out for years**, whereas you can complete a **100% Halachic, Rabbanut-recognized conversion** in the same timeframe with our Vetted Sponsoring Rabbi & Madrichat Kallah!\n\n[[NAV:term|dahan_truth|1️⃣ Read First: The Unfiltered Dahan vs. Rabbanut Truth]]\n[[NAV:obs|5|2️⃣ Read Next: Vetted Rabbanut Sponsoring Rabbi & Kallah Guide]]", "vc": "🏛️ **Passing *Va'adat Charigim* (Form Ash/1) on a B/2 Tourist Visa:**\n\nTourists are blocked from State Conversion unless they first pass **Va'adat Charigim** with Form Ash/1, Ash/3, a Hebrew *Michtav Hesber*, 5–8+ Israeli Rabbi/Host Family letters, and 5 Apostilled Homeland Docs before their 90-day visa expires.\n\n[[NAV:obs|3|1️⃣ Read First: Passing Va'adat Charigim & Freezing Your Clock]]\n[[NAV:obs|1|2️⃣ Read Next: The 5 Mandatory Apostilled Docs]]\n[[NAV:hebrew-engine|ash1|3️⃣ Open Form Ash/1 & Ash/3 Guided Hebrew Engine]]"}}, "he": {"cat1": "🕍 קטגוריה 1: גיור, בתי דין פרטיים והרבנות הראשית", "cat2": "🛂 קטגוריה 2: שעון אשרת תייר, 5 מסמכי אפוסטיל והישרדות בארץ", "cat3": "💍 קטגוריה 3: הליך מדורג (5.2.0008), דרישות מסמכים ועבר פלילי", "freeTag": "מדריכים בחינם", "f_h": "🧭 באיזה מסלול אתם מתעניינים?", "f_s": "לחצו על המסלול שלכם לפתיחת תוכנית העבודה המדויקת צעד אחר צעד:", "f_b1": "🕍 1) גיור — אני רוצה להתגייר (או לאמת גיור קיים)", "f_b2": "✈️ 2) עלייה — אני רוצה לעשות עלייה לישראל (או אשרת בני זוג)", "f_b3": "✡️ 3) שניהם — אני רוצה גם להתגייר וגם לעשות עלייה / להינשא", "q1_t": "שלב 1 מתוך 2: היכן אתם נמצאים בתהליך הגיור כרגע?", "q1_opts": [["🏛️ התגיירתי / מתגייר בבית דין פרטי (גוש עציון, בני ברק, חב״ד או בחו״ל)", "priv_bd"], ["💔 שוקל / עברתי גיור לא-אורתודוקסי (רפורמי / קונסרבטיבי — פס״ד דהן)", "dahan_bd"], ["🛂 נמצא בישראל באשרת תייר B/2 ורוצה גיור ממלכתי (וועדת חריגים)", "tourist_vc"], ["📚 זקוק לרב מלווה מוכר ברבנות, מדריכת כלה והכנה ל-700 שאלות בית הדין", "state_prep"]], "q2_t": "שלב 1 מתוך 2: איזה מסלול עלייה או הסדרת מעמד מתאים לכם?", "q2_opts": [["🚨 עדיין בחו״ל / עליית חירום: אילו 5 מסמכי אפוסטיל חובה להביא בתיק היד לפני הטיסה?", "go_bag"], ["✈️ נמצא בישראל: שינוי מעמד לעולה בארץ (טופס אש/456 ומלכודת 24 חודשי סל קליטה)", "shinui"], ["💍 נשוי או ידוע בציבור של אזרח/ית ישראלי/ת (הליך מדורג נוהל 5.2.0008 / טופס אש/6)", "spousal"], ["🛡️ בקשת עלייה או אשרת בני זוג עם רישום / עבר פלילי ישן (תעודת יושר)", "crim"]], "q3_t": "שלב 1 מתוך 2: מה המצב הנוכחי שלכם לשילוב גיור ועלייה?", "q3_opts": [["⚠️ התגיירתי בגוש עציון / בני ברק / גיור פרטי או בחו״ל ורוצה עלייה / נישואין", "priv_bd"], ["💑 בזוגיות עם אזרח/ית ישראלי/ת: צריך גם הליך מדורג (5.2.0008) וגם גיור ברבנות (סעיף ג.10)", "dual"], ["🛂 באשרת תייר B/2 (ללא בן זוג ישראלי) וצריך וועדת חריגים (אש/1) + מדריך מחייה", "tourist_vc"], ["✈️ עדיין בחו״ל: מתכנן להגיע לישראל לגיור ועלייה (5 מסמכי אפוסטיל תחילה!)", "go_bag"]], "res": {"priv_bd": ["🚨 תוכנית עבודה • גיור פרטי / גוש עציון / חו״ל", "מדוע משרד הפנים והרבנות חוסמים גיור פרטי (וכיצד פותרים זאת)", "משרד הפנים מקפיא תיקי גיור פרטי של תיירים ל-2–5+ שנים, והרבנות הראשית חוסמת ב-100% רישום נישואין ללא אימות ברבנות הראשית (׳אישור גיור׳ / גיור לחומרא) או פתיחת הליך מדורג (נוהל 5.2.0008) במקביל.", [["1️⃣ קראו תחילה: מלכודת הגיור הפרטי וגוש עציון", "obs:0"], ["2️⃣ השלב הבא: חוק 9 חודשי קהילה ואישור גיור", "obs:2"], ["3️⃣ השלב הבא: 5 מסמכי האפוסטיל מחו״ל (180 יום)", "obs:1"]]], "dahan_bd": ["⚠️ תוכנית עבודה • גיור לא-אורתודוקסי (פס״ד דהן)", "מדוע הרבנות הראשית חוסמת בוגרי גיור ׳דהן׳ מנישואין בישראל", "גיור לא-אורתודוקסי חוסם לצמיתות אתכם ואת ילדיכם העתידיים מנישואין כדת משה וישראל ברבנות. ניתן להשלים גיור הלכתי המוכר ב-100% ברבנות באותו פרק זמן.", [["1️⃣ קראו תחילה: האמת על פס״ד דהן מול הרבנות", "term:dahan_truth"], ["2️⃣ השלב הבא: רב מלווה ומדריכת כלה מוכרים ברבנות", "obs:5"], ["3️⃣ השלב הבא: מעבר וועדת חריגים (טופס אש/1)", "obs:3"]]], "tourist_vc": ["🏛️ תוכנית עבודה • מתייר B/2 לגיור ממלכתי", "כיצד לעבור וועדת חריגים (טופס אש/1) לפני פקיעת 90 ימי האשרה", "תיירים חייבים לעבור את וועדת החריגים עם טופס אש/1, מכתב הסבר חוקי בעברית, 5–8+ מכתבי רב וקהילה ו-5 מסמכי אפוסטיל.", [["1️⃣ קראו תחילה: וועדת חריגים והקפאת שעון 90 היום", "obs:3"], ["2️⃣ השלב הבא: 5 מסמכי האפוסטיל מחו״ל", "obs:1"], ["3️⃣ השלב הבא: עבודה מרחוק ומגורים חוקיים לתייר", "obs:8"]]], "state_prep": ["🕍 תוכנית עבודה • הכנה לבית הדין והרבנות", "שני בני הזוג חייבים ללמוד! רב מלווה, מדריכת כלה ומבחן 700 השאלות", "גם כאשר אחד מבני הזוג הוא אזרח ישראלי יהודי מלידה, בית הדין מחייב את שני בני הזוג בלימוד עם רב מלווה ומדריכת כלה מוסמכת.", [["1️⃣ קראו תחילה: מדריך רב מלווה, מדריכת כלה ומבחן בית הדין", "obs:5"], ["2️⃣ השלב הבא: 5–8+ מכתבי המלצה מרב ומשפחה מארחת", "term:community_letters"], ["3️⃣ פתיחת מאגר 700 שאלות בית הדין ו-56 שירי שבת →", "app:beit-din-150|"]]], "go_bag": ["🚨 פרוטוקול תיק-יד (GO-BAG) לפני טיסה", "אל תעלו על מטוס ללא 5 מסמכי המקור המאומתים באפוסטיל כפול", "הזמנת תעודת לידה מורחבת, תמצית רווקות ותעודת יושר פדרלית מרחוק מתוך ישראל אורכת חודשים בזמן ששעון 180 הימים פוקע.", [["1️⃣ קראו תחילה: רשימת החובה לתיק היד לפני טיסה", "term:go_bag"], ["2️⃣ השלב הבא: 5 מסמכי האפוסטיל ושעון 180 הימים", "obs:1"], ["3️⃣ השלב הבא: העברת כספים ותשלום שכ״ד ב-₪ ללא ת״ז", "term:fx_shield"]]], "shinui": ["✈️ עלייה מתוך ישראל (שינוי מעמד • נוהל 5.2.0001)", "טופס אש/456, מר/14 ומלכודת 24 החודשים של סל הקליטה", "מחייב טופס אש/456 (פטור מאגרה לפי סעיף ג.7), מר/14 ואפוסטיל בתוקף <180 יום. אזהרה: שהייה של מעל 24 חודשים מצטברים ב-3 השנים האחרונות שוללת את מענק סל הקליטה (~21,700 ₪)!", [["1️⃣ קראו תחילה: 5 מסמכי האפוסטיל וכללי סל קליטה", "term:five_docs"], ["2️⃣ השלב הבא: ביטוח רפואי גישור ל-60–90 יום", "term:bridge_health"], ["3️⃣ פתיחת ממלא טופס אש/456 ומר/14 בעברית →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 תוכנית עבודה • הליך מדורג (נוהל 5.2.0008)", "מעבר ההליך המדורג לבני זוג וראיון 80 השאלות בחדרים נפרדים", "פקידי משרד הפנים בוחנים כל תאריך בטופס אש/6 (או תצהיר נספח א׳) ומפרידים ביניכם לשני חדרים ל-300 שאלות טריוויה על חיי היום-יום.", [["1️⃣ קראו תחילה: ראיון 80 השאלות בחדרים נפרדים", "obs:6"], ["2️⃣ השלב הבא: 5 מסמכי האפוסטיל ופטור סעיף ד.2.ה", "obs:1"], ["3️⃣ פתיחת ממלא טופס אש/6 בעברית →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 מסלול כפול לבני זוג (סעיף ג.10)", "זכותכם החוקית לנהל הליך מדורג וגיור ממלכתי במקביל!", "לפי נוהל 5.2.0008 סעיף ג.10, זכותכם החוקית לקבל אשרת עבודה B/1 בהליך המדורג ולהשלים גיור ברבנות במקביל ללא סגירת תיק!", [["1️⃣ קראו תחילה: שני בני הזוג חייבים ללמוד (רב ומדריכת כלה)", "obs:5"], ["2️⃣ השלב הבא: ראיון 80 השאלות בחדרים נפרדים", "obs:6"], ["3️⃣ השלב הבא: מדוע גיור פרטי חוסם חתונה ברבנות", "obs:2"]]], "crim": ["🛡️ תוכנית שיקום • עלייה / אשרה עם רישום פלילי", "לעולם אל תסתירו מעצר ישן או מחוק — הגישו אוגדן שיקום חוקי", "סימון ׳אין עבר פלילי׳ כשמעצר ישן מופיע בבדיקת טביעות אצבע פדרלית גורם לדחייה מיידית. גילוי נאות מראש עם מכתב הסבר בעברית מונע ערעורים של שנתיים.", [["1️⃣ קראו תחילה: מדריך עלייה ואשרה עם עבר פלילי", "obs:7"], ["2️⃣ השלב הבא: 5 מסמכי האפוסטיל ובדיקת 3 המדינות", "obs:1"], ["3️⃣ בקשת ליווי עו״ד / בדיקת תיק →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **רגע לפני שאתם טסים — המסלול שלכם תלוי בשאלה קריטית אחת!**\n\nמשרד הפנים **אינו מאשר** עלייה מיידית על סמך גיור פרטי באשרת תייר (גוש עציון, בני ברק וכו׳), והרבנות הראשית **חוסמת ב-100%** גיור פרטי לנישואין בישראל.\n\n**כלל ברזל בזמן שאתם בחו״ל:** אל תעלו על טיסת החזור בלי להוציא ידנית את **5 מסמכי האפוסטיל מחו״ל** (תעודת לידה מורחבת, תעודת יושר <180 יום, תמצית רווקות) + **תעודת נישואין מאומתת באפוסטיל**!\n\n👇 **כדי להתאים לכם את המסלול המדויק, לחצו מיהו בן/בת הזוג שלכם:**\n\n[[ASK:FIANCE_IL: בן/בת הזוג אזרח/ית ישראלי/ת|🇮🇱 א) בן/בת הזוג שלי אזרח/ית ישראלי/ת]]\n[[ASK:FIANCE_FJ: בן/בת הזוג יהודי/יה מלידה מחו״ל|✡️ ב) בן/בת הזוג יהודי/יה מלידה מחו״ל (עולים יחד)]]\n[[ASK:FIANCE_OT: בן/בת הזוג מתגייר/ת או לא ישראלי/יה|🌍 ג) בן/בת הזוג מתגייר/ת / לא אזרח ישראלי או יהודי מלידה]]\n[[NAV:obs|0|📖 או מזערו וקראו: מלכודת הגיור הפרטי]]", "fiance_il": "🇮🇱 **בן/בת הזוג אזרח/ית ישראלי/ת — המסלול הכפול שלכם (סעיף ג.10):**\n\n1. **בזמן שאתם בחו״ל לחתונה:** הוציאו ידנית את **5 מסמכי האפוסטיל** + החתימו **אפוסטיל על תעודת הנישואין** (וודאו שמצבכם הקודם רשום כ׳רווק/ה׳ לקבלת פטור סעיף ד.2.ה!).\n2. **פתחו הליך מדורג (נוהל 5.2.0008 / טופס אש/6):** מעניק אשרת עבודה B/1 ומעמד חוקי מיידי.\n3. **השלימו גיור ברבנות במקביל (סעיף ג.10):** לפי סעיף ג.10 זכותכם להשלים **אימות ברבנות הראשית (גיור לחומרא / אישור גיור)** במקביל להליך המדורג!\n\n[[NAV:obs|1|1️⃣ קראו תחילה: 5 מסמכי האפוסטיל מחו״ל]]\n[[NAV:obs|5|2️⃣ השלב הבא: שני בני הזוג חייבים ללמוד (רב ומדריכת כלה)]]\n[[NAV:hebrew-engine|ash6|3️⃣ פתיחת טופס אש/6 להליך מדורג]]", "fiance_fj": "✡️ **בן/בת הזוג יהודי/יה מלידה מחו״ל (עולים יחד לישראל):**\n\n1. **מדוע הגיור הפרטי לבדו לא יספיק:** משרד הפנים אינו מכיר בגיור פרטי של תייר בישראל לעלייה עצמאית.\n2. **לפני טיסת החזור:** הביאו בתיק היד את **5 מסמכי האפוסטיל של שניכם**, **אישור יהדות אורתודוקסי** של בן/בת הזוג, ו**תעודת נישואין עם אפוסטיל**, ובארץ השלימו **אישור גיור ברבנות הראשית**!\n\n[[NAV:term|go_bag|1️⃣ קראו תחילה: תיק-יד (Go-Bag) לפני טיסה]]\n[[NAV:obs|2|2️⃣ השלב הבא: אישור גיור ברבנות למען הילדים]]\n[[NAV:obs|5|3️⃣ השלב הבא: רב מלווה ומדריכת כלה מוכרים]]", "fiance_ot": "🚨 **עצרו — אזור סכנה כאשר שני בני הזוג אינם אזרחים ישראלים או יהודים מלידה:**\n\nגיור פרטי שנעשה בישראל באשרת תייר **אינו מקנה זכות שבות** לכם או לבן/בת זוגכם! אם תטוסו להתחתן ותחזרו בציפייה לעלייה, **משרד הפנים יסרב לשניכם.**\n\n**2 האפשרויות החוקיות שלכם:**\n• **אפשרות א׳ (קהילה מוכרת בחו״ל):** השלמת גיור בבית דין מוכר בחו״ל (RCA, בד״ץ לונדון, קונסיסטואר) + **9–12 חודשי מגורים בקהילה לאחר המקווה**.\n• **אפשרות ב׳ (וועדת חריגים בישראל):** איסוף **5 מסמכי האפוסטיל** בחו״ל והגשת **טופס אש/1** לוועדת חריגים לגיור ממלכתי.\n\n[[NAV:term|overseas_giyur|1️⃣ קראו תחילה: חוק 9–12 חודשי קהילה בחו״ל]]\n[[NAV:obs|3|2️⃣ השלב הבא: מעבר וועדת חריגים (טופס אש/1)]]\n[[NAV:obs|1|3️⃣ השלב הבא: 5 מסמכי האפוסטיל מחו״ל]]", "priv_bd": "⚠️ **עצרו — קראו זאת לפני שתפנו למשרד הפנים או לרבנות!**\n\nגיור דרך **גוש עציון (׳גיור כהלכה׳), בני ברק (ר׳ קרליץ), בתי דין פרטיים או גיור בחו״ל ללא אישור** נחשב **גיור פרטי** ולא גיור ממלכתי של הרבנות הראשית.\n1. **משרד הפנים:** פקידי משרד הפנים **אינם מאשרים עלייה** למי שהתגייר בגיור פרטי באשרת תייר ומקפיאים תיקים ל-2–5+ שנים.\n2. **הרבנות הראשית:** הרבנות **מסרבת ב-100%** לרשום לנישואין בוגרי גיור פרטי ללא השלמת **מסלול הרבנות הראשית (׳אישור גיור׳ / גיור לחומרא)** או **הליך מדורג (נוהל 5.2.0008 / טופס אש/6)**.\n\n[[NAV:obs|0|1️⃣ קראו תחילה: מלכודת הגיור הפרטי וגוש עציון]]\n[[NAV:obs|2|2️⃣ קראו כעת: חוק 9 חודשי קהילה ואישור גיור]]\n[[NAV:obs|1|3️⃣ קראו כעת: 5 מסמכי האפוסטיל מחו״ל (שעון 180 יום)]]", "dahan": "⚠️ **עצרו — האמת על גיור לא-אורתודוקסי (פסק דין דהן):**\n\n1. **הרבנות הראשית פוסלת ב-100% גיור לא-אורתודוקסי**—וחוסמת לצמיתות אתכם ואת ילדיכם מנישואין כדת משה וישראל.\n2. **משרד הפנים גורר תיקי דהן במשך שנים**, בעוד שניתן להשלים **גיור הלכתי המוכר ב-100% ברבנות** באותו פרק זמן עם הרב המלווה ומדריכת הכלה שלנו!\n\n[[NAV:term|dahan_truth|1️⃣ קראו תחילה: האמת על פס״ד דהן מול הרבנות]]\n[[NAV:obs|5|2️⃣ קראו כעת: רב מלווה ומדריכת כלה מוכרים ברבנות]]", "vc": "🏛️ **מעבר וועדת חריגים (טופס אש/1) באשרת תייר B/2:**\n\nתיירים חסומים מכניסה לגיור ממלכתי ללא מעבר **וועדת חריגים** עם טופס אש/1, אש/3, מכתב הסבר בעברית, 5–8+ מכתבי רב וקהילה ו-5 מסמכי אפוסטיל לפני פקיעת 90 ימי האשרה.\n\n[[NAV:obs|3|1️⃣ קראו תחילה: מעבר וועדת חריגים והקפאת השעון]]\n[[NAV:obs|1|2️⃣ קראו כעת: 5 מסמכי האפוסטיל מחו״ל]]\n[[NAV:hebrew-engine|ash1|3️⃣ פתיחת ממלא טופס אש/1 ואש/3 בעברית]]"}}, "fr": {"cat1": "🕍 CATÉGORIE 1 : CONVERSION, BEIT DIN PRIVÉS & GRAND RABBINAT", "cat2": "🛂 CATÉGORIE 2 : DÉLAIS VISA, 5 DOCUMENTS APOSTILLÉS & SURVIE TOURISTE", "cat3": "💍 CATÉGORIE 3 : VISA CONJOINT (5.2.0008), LETTRES PIBA & CASIER", "freeTag": "Guides Gratuits", "f_h": "🧭 Quel parcours vous intéresse ?", "f_s": "Touchez votre parcours ci-dessous pour ouvrir votre guide étape par étape :", "f_b1": "🕍 1) Giyur — Je veux me convertir (ou valider ma conversion)", "f_b2": "✈️ 2) Aliyah — Je veux faire mon Aliyah en Israël (ou Visa Conjoint)", "f_b3": "✡️ 3) Les Deux — Je veux me convertir ET faire mon Aliyah / me marier", "q1_t": "Étape 1 sur 2 : Où en êtes-vous dans votre parcours de conversion ?", "q1_opts": [["🏛️ Converti(e) / en cours dans un Beit Din Privé (Gush Etzion, Bnei Brak, Chabad ou Étranger)", "priv_bd"], ["💔 Conversion non-orthodoxe envisagée / effectuée (Réformée / Massorti — arrêt Dahan)", "dahan_bd"], ["🛂 En Israël sous visa touriste B/2 (90j) & souhaite le Giyur d'État (Va'adat Charigim)", "tourist_vc"], ["📚 Besoin d'un Rabbin accompagnateur reconnu, Madrichat Kallah & préparation 700 questions", "state_prep"]], "q2_t": "Étape 1 sur 2 : Quelle situation d'Aliyah ou de statut vous correspond ?", "q2_opts": [["🚨 Encore à l'étranger / Départ d'urgence : Quels 5 documents apostillés mettre dans mon Go-Bag ?", "go_bag"], ["✈️ Déjà en Israël : Aliyah en Israël (Shinui Ma'amad Formulaire Ash/456 & Sal Klita 24 mois)", "shinui"], ["💍 Conjoint marié ou concubin d'un citoyen israélien (Procédure Nohal 5.2.0008 / Form. Ash/6)", "spousal"], ["🛡️ Demande d'Aliyah ou Visa Conjoint avec un ancien antécédent / Casier (Bulletin n°3)", "crim"]], "q3_t": "Étape 1 sur 2 : Quelle est votre situation actuelle pour Conversion + Aliyah ?", "q3_opts": [["⚠️ Converti(e) via Gush Etzion / Bnei Brak / Beit Din privé ou étranger & souhaite Aliyah / Mariage", "priv_bd"], ["💑 En couple avec un(e) Israélien(ne) : Besoin Visa Conjoint (5.2.0008) + Conversion Rabbinat (Art. ג.10)", "dual"], ["🛂 Sous visa touriste B/2 (sans conjoint israélien) : Besoin Va'adat Charigim (Ash/1) + Guide Survie", "tourist_vc"], ["✈️ Encore à l'étranger : Prévoit de venir en Israël pour conversion & Aliyah (5 docs apostillés d'abord !)", "go_bag"]], "res": {"priv_bd": ["🚨 GUIDE BEIT DIN PRIVÉ / ÉTRANGER", "Pourquoi le Misrad HaPanim et le Grand Rabbinat bloquent Gush Etzion / les conversions privées", "Le Misrad HaPanim bloque les conversions privées touristes pendant 2 à 5+ ans, et le Grand Rabbinat refuse à 100% d'enregistrer le mariage sans validation d'État ('Ishur Giyur' / Giyur L'Chumra) ou dossier Conjoint (Nohal 5.2.0008) en parallèle.", [["1️⃣ À lire d'abord : Piège Gush Etzion & Beit Din Privé", "obs:0"], ["2️⃣ Étape 2 : Règle des 9 mois en communauté & Ishur Giyur", "obs:2"], ["3️⃣ Étape 3 : Les 5 documents apostillés (Délai 180j)", "obs:1"]]], "dahan_bd": ["⚠️ GUIDE CONVERSION NON-ORTHODOXE ('DAHAN')", "Pourquoi le Grand Rabbinat bloque les conversions 'Dahan' pour le mariage en Israël", "Une conversion non-orthodoxe vous interdit définitivement (ainsi qu'à vos futurs enfants) de vous marier via le Rabbinat israélien. Vous pouvez accomplir un parcours 100% Halakhique reconnu dans le même délai.", [["1️⃣ À lire d'abord : La vérité sur l'arrêt Dahan vs Rabbinat", "term:dahan_truth"], ["2️⃣ Étape 2 : Rabbin accompagnateur & Madrichat Kallah reconnus", "obs:5"], ["3️⃣ Étape 3 : Passer la Va'adat Charigim (Form. Ash/1)", "obs:3"]]], "tourist_vc": ["🏛️ GUIDE TOURISTE B/2 VERS GIYUR D'ÉTAT", "Comment passer la Va'adat Charigim (Form. Ash/1) avant la fin des 90 jours", "Les touristes doivent obtenir l'accord de la Commission des Exceptions avec le formulaire Ash/1, une lettre explicative en hébreu (Michtav Hesber), 5–8+ lettres de rabbins et les 5 documents apostillés.", [["1️⃣ À lire d'abord : Va'adat Charigim & gel du délai de 90j", "obs:3"], ["2️⃣ Étape 2 : Les 5 documents apostillés obligatoires", "obs:1"], ["3️⃣ Étape 3 : Télétravail légal & logement sous visa B/2", "obs:8"]]], "state_prep": ["🕍 PRÉPARATION BEIT DIN & RABBINAT", "Les deux partenaires doivent étudier ! Rabbin, Kallah & Examen 700 Questions", "Même si l'un des conjoints est citoyen israélien juif de naissance, le Beit Din exige que les DEUX partenaires étudient avec un rabbin reconnu et une Madrichat Kallah certifiée.", [["1️⃣ À lire d'abord : Guide Rabbin, Kallah & Examen Beit Din", "obs:5"], ["2️⃣ Étape 2 : 5–8+ lettres de recommandation rabbiniques", "term:community_letters"], ["3️⃣ Ouvrir les 700 Questions Beit Din & 56 Chants →", "app:beit-din-150|"]]], "go_bag": ["🚨 PROTOCOLE GO-BAG AVANT LE VOL", "Ne montez PAS dans l'avion sans vos 5 originaux doublement apostillés", "Commander une Copie Intégrale de Naissance, un Certificat de Célibat et un Bulletin n°3 depuis Israël prend des mois pendant que le délai de 180 jours expire.", [["1️⃣ À lire d'abord : Check-list Go-Bag avant départ", "term:go_bag"], ["2️⃣ Étape 2 : Les 5 documents apostillés & l'horloge des 180j", "obs:1"], ["3️⃣ Étape 3 : Transférer des fonds & payer son loyer en ₪ sans TZ", "term:fx_shield"]]], "shinui": ["✈️ ALIYAH EN ISRAËL (SHINUI MA'AMAD • NOHAL 5.2.0001)", "Formulaire Ash/456, MR/14a/b & le piège des 24 mois du Sal Klita", "Exige le formulaire Ash/456 (exonéré de frais art. ג.7), MR/14a/b et des apostilles <180j. Attention : >24 mois cumulés en Israël durant les 3 dernières années annule la prime Sal Klita (~21 700 ₪) !", [["1️⃣ À lire d'abord : 5 documents apostillés & règles Sal Klita", "term:five_docs"], ["2️⃣ Étape 2 : Assurance santé pont de 60–90 jours", "term:bridge_health"], ["3️⃣ Ouvrir le générateur hébreu Ash/456 & MR/14a →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 GUIDE VISA CONJOINT (NOHAL 5.2.0008)", "Réussir la procédure graduée et l'interrogatoire des 80 questions en salles séparées", "Les agents vérifient chaque date du formulaire Ash/6 (6 pages) et vous séparent dans deux pièces pour 80 questions sur votre vie quotidienne.", [["1️⃣ À lire d'abord : L'interrogatoire des 80 questions en salles séparées", "obs:6"], ["2️⃣ Étape 2 : Les 5 documents apostillés & dispense art. ד.2.ה", "obs:1"], ["3️⃣ Ouvrir le moteur hébreu Formulaire Ash/6 →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 GUIDE DOUBLE PARCOURS COUPLE (ART. ג.10)", "Menez simultanément votre résidence conjoint ET votre conversion au Rabbinat !", "Selon le Nohal 5.2.0008 art. ג.10, vous avez le droit légal d'obtenir votre permis de travail B/1 conjoint ET de compléter votre conversion au Rabbinat en parallèle !", [["1️⃣ À lire d'abord : Les deux partenaires doivent étudier", "obs:5"], ["2️⃣ Étape 2 : L'interrogatoire des 80 questions", "obs:6"], ["3️⃣ Étape 3 : Pourquoi les conversions privées bloquent les mariages", "obs:2"]]], "crim": ["🛡️ GUIDE RÉHABILITATION • CASIER JUDICIAIRE", "Ne cachez jamais une ancienne arrestation — Utilisez un dossier de réhabilitation", "Cocher 'Aucun antécédent' lorsqu'une mention figure sur le casier judiciaire entraîne un refus immédiat. Une déclaration transparente avec lettre explicative en hébreu évite 2 ans de recours.", [["1️⃣ À lire d'abord : Guide Aliyah / Visa avec antécédents", "obs:7"], ["2️⃣ Étape 2 : Les 5 documents apostillés & vérification 3 pays", "obs:1"], ["3️⃣ Demander l'assistance d'un avocat vérifié →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **ATTENTION — Avant de voyager pour vous marier, votre parcours dépend d'UNE question clé !**\n\nLe Misrad HaPanim **refuse** l'Aliyah immédiate après une conversion privée sous visa touriste (Gush Etzion, Bnei Brak, etc.), et le Grand Rabbinat **bloque à 100%** ces conversions pour le mariage en Israël.\n\n**Règle d'or pendant votre séjour au pays :** Ne reprenez PAS l'avion sans récupérer en personne vos **5 documents originaux apostillés** + votre **Acte de Mariage apostillé** !\n\n👇 **Pour connaître votre parcours exact, indiquez le statut de votre fiancé(e) :**\n\n[[ASK:FIANCE_IL: Mon/ma fiancé(e) est citoyen(ne) israélien(ne)|🇮🇱 A) Mon/ma fiancé(e) est citoyen(ne) israélien(ne)]]\n[[ASK:FIANCE_FJ: Mon/ma fiancé(e) est Juif/Juive de naissance à l'étranger|✡️ B) Mon/ma fiancé(e) est Juif/Juive de naissance (Aliyah ensemble)]]\n[[ASK:FIANCE_OT: Mon/ma fiancé(e) est aussi en conversion / non-Israélien|🌍 C) Mon/ma fiancé(e) se convertit / n'est ni Israélien ni Juif de naissance]]\n[[NAV:obs|0|📖 Ou réduire & lire : Piège des Beit Din Privés]]", "fiance_il": "🇮🇱 **Votre fiancé(e) est citoyen(ne) israélien(ne) — Votre Double Parcours (Art. ג.10) :**\n\n1. **Pendant votre séjour au pays :** Récupérez vos **5 documents apostillés** + faites apostiller votre **Acte de Mariage** (mentionnant votre état antérieur 'Célibataire' pour la dispense art. ד.2.ה !).\n2. **Ouvrez le dossier Conjoint (*Nohal 5.2.0008* / Form. Ash/6) :** Vous donne immédiatement un visa de travail B/1.\n3. **Validation au Grand Rabbinat en parallèle (Art. ג.10) :** Vous avez le droit légal de mener simultanément votre dossier Conjoint et votre conversion d'État (*Ishur Giyur* / *Giyur L'Chumra*) !\n\n[[NAV:obs|1|1️⃣ À lire d'abord : Les 5 documents apostillés]]\n[[NAV:obs|5|2️⃣ Étape 2 : Les deux partenaires doivent étudier]]\n[[NAV:hebrew-engine|ash6|3️⃣ Ouvrir le générateur hébreu Formulaire Ash/6]]", "fiance_fj": "✡️ **Votre fiancé(e) est Juif/Juive de naissance à l'étranger (Aliyah ensemble) :**\n\n1. **Pourquoi votre conversion privée seule ne suffit pas :** Le Misrad HaPanim ne reconnaît pas une conversion privée touriste pour une Aliyah indépendante.\n2. **Avant de revenir en Israël :** Mettez dans votre Go-Bag les **5 documents apostillés des deux conjoints**, l'**Attestation de Judaïté (*Ishur Yahadut*)** du Consistoire de votre fiancé(e) et votre **Acte de Mariage apostillé**, puis validez votre conversion auprès du Grand Rabbinat !\n\n[[NAV:term|go_bag|1️⃣ À lire d'abord : Check-list Go-Bag avant le vol]]\n[[NAV:obs|2|2️⃣ Étape 2 : Validation Rabbinat (Ishur Giyur)]]\n[[NAV:obs|5|3️⃣ Étape 3 : Rabbin accompagnateur & Madrichat Kallah]]", "fiance_ot": "🚨 **STOP — Danger si aucun des deux partenaires n'est citoyen israélien ou Juif de naissance :**\n\nUne conversion privée effectuée en Israël sous visa touriste **ne donne pas droit à la Loi du Retour** ! Si vous rentrez vous marier avec un partenaire non-israélien et revenez demander l'Aliyah, **le Misrad HaPanim vous refusera tous les deux.**\n\n**Vos 2 options légales :**\n• **Option A (Communauté reconnue à l'étranger) :** Valider la conversion des deux conjoints via le Consistoire/Beit Din reconnu + résider **9 à 12 mois complets APRÈS le Mikvé** dans cette communauté.\n• **Option B (*Va'adat Charigim* en Israël) :** Récupérer vos **5 documents apostillés** au pays et déposer le **Formulaire Ash/1**.\n\n[[NAV:term|overseas_giyur|1️⃣ À lire d'abord : Règle des 9–12 mois à l'étranger]]\n[[NAV:obs|3|2️⃣ Étape 2 : Passer la Va'adat Charigim (Form. Ash/1)]]\n[[NAV:obs|1|3️⃣ Étape 3 : Les 5 documents apostillés]]", "priv_bd": "⚠️ **AVERTISSEMENT CRITIQUE — Lisez ceci avant d'aller au Misrad HaPanim !**\n\nUne conversion via **Gush Etzion (*Giyur K'Halacha*), Bnei Brak (Rabbi Karelitz), un Beit Din privé ou à l'étranger sans validation** est une **conversion privée**—et **NON** le Giyur d'État du Grand Rabbinat.\n\n1. **Le Misrad HaPanim bloque l'Aliyah :** Refus d'Aliyah immédiate sous visa touriste et dossiers gelés pendant **2 à 5+ ans**.\n2. **Le Grand Rabbinat bloque le mariage :** Refus à **100%** d'enregistrer votre mariage sans validation officielle du Rabbinat (*Ishur Giyur*) ou procédure Conjoint (*Nohal 5.2.0008 / Form. Ash/6*).\n\n[[NAV:obs|0|1️⃣ À lire d'abord : Piège Gush Etzion & Beit Din Privé]]\n[[NAV:obs|2|2️⃣ Étape 2 : Règle des 9 mois & Ishur Giyur]]\n[[NAV:obs|1|3️⃣ Étape 3 : Les 5 documents apostillés obligatoires]]", "dahan": "⚠️ **STOP — La vérité sur les conversions non-orthodoxes ('Arrêt Dahan') :**\n\n1. **Le Grand Rabbinat rejette à 100% les conversions non-orthodoxes**—vous empêchant définitivement (ainsi que vos enfants) de vous marier via le Rabbinat en Israël.\n2. **Vous pouvez accomplir une conversion 100% Halakhique reconnue par le Rabbinat** dans le même délai avec notre Rabbin accompagnateur et Madrichat Kallah !\n\n[[NAV:term|dahan_truth|1️⃣ À lire d'abord : Vérité arrêt Dahan vs Rabbinat]]\n[[NAV:obs|5|2️⃣ Étape 2 : Rabbin accompagnateur & Madrichat Kallah]]", "vc": "🏛️ **Passer la *Va'adat Charigim* (Formulaire Ash/1) sous visa touriste B/2 :**\n\nLes touristes doivent obtenir l'autorisation de la Commission des Exceptions avec les formulaires Ash/1 et Ash/3, un *Michtav Hesber* en hébreu, 5–8+ lettres rabbiniques et les 5 documents apostillés avant l'expiration des 90 jours.\n\n[[NAV:obs|3|1️⃣ À lire d'abord : Va'adat Charigim & gel du délai]]\n[[NAV:obs|1|2️⃣ Étape 2 : Les 5 documents apostillés]]\n[[NAV:hebrew-engine|ash1|3️⃣ Ouvrir le moteur hébreu Formulaires Ash/1 & Ash/3]]"}}, "es": {"cat1": "🕍 CATEGORÍA 1: CONVERSIÓN, BEIT DIN PRIVADOS Y GRAN RABINATO", "cat2": "🛂 CATEGORÍA 2: RELOJES DE VISA, 5 DOCS APOSTILLADOS Y SUPERVIVENCIA", "cat3": "💍 CATEGORÍA 3: VISA DE PAREJA (5.2.0008), CARTAS PIBA Y ANTECEDENTES", "freeTag": "Guías Gratis", "f_h": "🧭 ¿En qué vía estás interesado?", "f_s": "Toca tu vía abajo para abrir tu plan de acción paso a paso:", "f_b1": "🕍 1) Giyur — Quiero convertirme (o validar mi conversión)", "f_b2": "✈️ 2) Aliyá — Quiero hacer Aliyá a Israel (o Visa Conyugal)", "f_b3": "✡️ 3) Ambos — Quiero convertirme Y hacer Aliyá / Casarme", "q1_t": "Paso 1 de 2: ¿Dónde te encuentras en tu proceso de conversión ahora mismo?", "q1_opts": [["🏛️ Me convertí / estoy convirtiéndome en un Beit Din Privado (Gush Etzion, Bnei Brak, Jabad o Exterior)", "priv_bd"], ["💔 Considerando / completé una conversión No-Ortodoxa (Reformista / Conservadora — fallo Dahan)", "dahan_bd"], ["🛂 En Israel con visa de turista B/2 (90d) y quiero Giyur Estatal (Va'adat Jariguim)", "tourist_vc"], ["📚 Necesito Rabino Patrocinador reconocido, Madrijat Kalá y preparación de 700 preguntas", "state_prep"]], "q2_t": "Paso 1 de 2: ¿Qué situación de Aliyá o residencia se ajusta a ti?", "q2_opts": [["🚨 Aún en el extranjero / Salida de emergencia: ¿Qué 5 docs apostillados llevar en mi Go-Bag?", "go_bag"], ["✈️ Ya en Israel: Aliyá desde dentro de Israel (Shinui Ma'amad Form. Ash/456 y Sal Klita 24 meses)", "shinui"], ["💍 Cónyuge casado o pareja de hecho de un ciudadano israelí (Nohal 5.2.0008 / Form. Ash/6)", "spousal"], ["🛡️ Solicitud de Aliyá o Visa de Pareja con antecedentes penales antiguos / cancelados", "crim"]], "q3_t": "Paso 1 de 2: ¿Cuál es tu situación actual para Conversión + Aliyá?", "q3_opts": [["⚠️ Convertido vía Gush Etzion / Bnei Brak / Beit Din privado o exterior y quiero Aliyá / Matrimonio", "priv_bd"], ["💑 En pareja con ciudadano(a) israelí: Necesito Visa Conyugal (5.2.0008) + Conversión Rabinato (Sec. ג.10)", "dual"], ["🛂 Con visa de turista B/2 (sin pareja israelí): Necesito Va'adat Jariguim (Ash/1) + Guía Supervivencia", "tourist_vc"], ["✈️ Aún en el extranjero: Planeo ir a Israel para convertir y hacer Aliyá (¡5 docs apostillados primero!)", "go_bag"]], "res": {"priv_bd": ["🚨 PLAN DE ACCIÓN • BEIT DIN PRIVADO / EXTERIOR", "Por qué Misrad HaPanim y el Gran Rabinato bloquean Gush Etzion / conversiones privadas", "Misrad HaPanim congela las conversiones privadas de turistas durante 2 a 5+ años, y el Gran Rabinato rechaza al 100% registrar matrimonios sin validación estatal ('Ishur Giyur' / Giyur L'Jumra) o trámite Conyugal (Nohal 5.2.0008) en paralelo.", [["1️⃣ Leer primero: Trampa de Gush Etzion y Beit Din Privado", "obs:0"], ["2️⃣ Paso 2: Regla de 9 meses en comunidad e Ishur Giyur", "obs:2"], ["3️⃣ Paso 3: Los 5 documentos apostillados (Reloj 180d)", "obs:1"]]], "dahan_bd": ["⚠️ PLAN DE ACCIÓN • CONVERSIÓN NO-ORTODOXA ('DAHAN')", "Por qué el Gran Rabinato bloquea las conversiones 'Dahan' para casarse en Israel", "Una conversión no-ortodoxa te impide permanentemente a ti y a tus futuros hijos casarse por el Rabinato israelí. Puedes completar una vía 100% Halájica reconocida en el mismo plazo.", [["1️⃣ Leer primero: La verdad sobre el fallo Dahan vs. Rabinato", "term:dahan_truth"], ["2️⃣ Paso 2: Rabino Patrocinador y Madrijat Kalá reconocidos", "obs:5"], ["3️⃣ Paso 3: Aprobar Va'adat Jariguim (Form. Ash/1)", "obs:3"]]], "tourist_vc": ["🏛️ PLAN DE ACCIÓN • TURISTA B/2 A GIYUR ESTATAL", "Cómo aprobar Va'adat Jariguim (Form. Ash/1) antes de que venzan tus 90 días", "Los turistas deben aprobar el Comité de Excepciones con el Formulario Ash/1, una carta legal en hebreo (Mijtav Hesber), 5–8+ cartas rabínicas y los 5 documentos apostillados.", [["1️⃣ Leer primero: Va'adat Jariguim y congelar el reloj de 90d", "obs:3"], ["2️⃣ Paso 2: Los 5 documentos apostillados obligatorios", "obs:1"], ["3️⃣ Paso 3: Trabajo remoto legal y vivienda con visa B/2", "obs:8"]]], "state_prep": ["🕍 PREPARACIÓN BEIT DIN Y RABINATO", "¡Ambos miembros de la pareja deben estudiar! Rabino, Kalá y Examen de 700 Preguntas", "Incluso cuando uno de los cónyuges es ciudadano israelí judío de nacimiento, el Beit Din exige que AMBOS estudien con un Rabino reconocido y una Madrijat Kalá certificada.", [["1️⃣ Leer primero: Guía de Rabino, Kalá y Examen Beit Din", "obs:5"], ["2️⃣ Paso 2: 5–8+ cartas de recomendación rabínicas", "term:community_letters"], ["3️⃣ Abrir 700 Preguntas Beit Din y 56 Canciones →", "app:beit-din-150|"]]], "go_bag": ["🚨 PROTOCOLO GO-BAG ANTES DEL VUELO", "NO subas al avión sin tus 5 originales doblemente apostillados", "Pedir Partida Literal de Nacimiento, Fe de Soltería y Antecedentes Penales a distancia desde Israel tarda meses mientras vence el plazo de 180 días.", [["1️⃣ Leer primero: Lista Go-Bag antes de volar", "term:go_bag"], ["2️⃣ Paso 2: Los 5 documentos apostillados y el reloj de 180d", "obs:1"], ["3️⃣ Paso 3: Transferir fondos y pagar alquiler en ₪ sin TZ", "term:fx_shield"]]], "shinui": ["✈️ ALIYÁ EN ISRAEL (SHINUI MA'AMAD • NOHAL 5.2.0001)", "Formulario Ash/456, MR/14a/b y el límite de 24 meses de la Sal Klita", "Requiere Formulario Ash/456 (exento de tasa art. ג.7), MR/14a/b y apostillas <180d. ¡Atención: >24 meses acumulados en Israel en los 3 años previos cancela la beca Sal Klita (~21.700 ₪)!", [["1️⃣ Leer primero: 5 documentos apostillados y reglas Sal Klita", "term:five_docs"], ["2️⃣ Paso 2: Seguro médico puente de 60–90 días", "term:bridge_health"], ["3️⃣ Abrir generador hebreo Ash/456 y MR/14a →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 PLAN VISA CONYUGAL (NOHAL 5.2.0008)", "Superar el proceso gradual y el interrogatorio de 80 preguntas en salas separadas", "Los funcionarios revisan cada fecha del Formulario Ash/6 (6 páginas) y los separan en dos salas para hacerles 80 preguntas de la vida diaria.", [["1️⃣ Leer primero: Interrogatorio de 80 preguntas en salas separadas", "obs:6"], ["2️⃣ Paso 2: Los 5 documentos apostillados y exención art. ד.2.ה", "obs:1"], ["3️⃣ Abrir motor hebreo Formulario Ash/6 →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 DOBLE VÍA PARA PAREJAS (SEC. ג.10)", "¡Tramita tu Residencia Conyugal Y tu Conversión en el Rabinato simultáneamente!", "Según el Nohal 5.2.0008 sec. ג.10, tienes el derecho legal de asegurar tu permiso de trabajo B/1 conyugal Y completar tu conversión en el Rabinato al mismo tiempo.", [["1️⃣ Leer primero: Ambos miembros de la pareja deben estudiar", "obs:5"], ["2️⃣ Paso 2: Interrogatorio de 80 preguntas", "obs:6"], ["3️⃣ Paso 3: Por qué las conversiones privadas bloquean bodas", "obs:2"]]], "crim": ["🛡️ PLAN DE REHABILITACIÓN • ANTECEDENTES PENALES", "Nunca ocultes un arresto antiguo o cancelado — Usa un Dossier de Rehabilitación", "Marcar 'Sin antecedentes' cuando un registro antiguo aparece en el informe federal causa rechazo inmediato. La declaración previa con carta legal en hebreo evita apelaciones de 2 años.", [["1️⃣ Leer primero: Guía Aliyá / Visa con antecedentes", "obs:7"], ["2️⃣ Paso 2: Los 5 documentos apostillados y regla de 3 países", "obs:1"], ["3️⃣ Solicitar revisión o acompañamiento de abogado →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **ALTO — Antes de viajar para casarte, ¡tu vía depende de UNA pregunta crítica!**\n\nMisrad HaPanim **rechaza** la Aliyá inmediata con una conversión privada de turista (Gush Etzion, Bnei Brak, etc.), y el Gran Rabinato **bloquea al 100%** las conversiones privadas para casarse en Israel.\n\n**Regla de Oro mientras estás en tu país:** ¡NO abordes tu vuelo de regreso sin sacar en persona tus **5 documentos originales doblemente apostillados** + tu **Acta de Matrimonio apostillada**!\n\n👇 **Para darte la vía exacta para ti y tu prometido(a), toca quién es tu pareja abajo:**\n\n[[ASK:FIANCE_IL: Mi prometido(a) es ciudadano(a) israelí|🇮🇱 A) Mi prometido(a) es ciudadano(a) israelí]]\n[[ASK:FIANCE_FJ: Mi prometido(a) es judío(a) de nacimiento del extranjero|✡️ B) Mi prometido(a) es judío(a) de nacimiento (hacemos Aliyá juntos)]]\n[[ASK:FIANCE_OT: Mi prometido(a) también se convierte / no es israelí|🌍 C) Mi prometido(a) se convierte / no es ciudadano israelí ni judío de nacimiento]]\n[[NAV:obs|0|📖 O minimizar y leer: Trampa de Beit Din Privados]]", "fiance_il": "🇮🇱 **Tu prometido(a) es ciudadano(a) israelí — Tu Doble Vía Exacta (Sec. ג.10):**\n\n1. **Mientras estás en tu país casándote:** Saca en persona tus **5 documentos apostillados** + apostilla tu **Acta de Matrimonio** (asegúrate de que indique tu estado previo 'Soltero/a' para la exención de la Sec. ד.2.ה).\n2. **Abre el Trámite Conyugal (*Nohal 5.2.0008* / Form. Ash/6):** Asegura tu visa de trabajo B/1 de inmediato.\n3. **Completa la conversión del Rabinato en paralelo (Sec. ג.10):** ¡Tienes el derecho legal de tramitar tu residencia conyugal y la validación estatal del Rabinato (*Ishur Giyur* / *Giyur L'Jumra*) simultáneamente!\n\n[[NAV:obs|1|1️⃣ Leer primero: Los 5 documentos apostillados]]\n[[NAV:obs|5|2️⃣ Paso 2: Ambos deben estudiar (Rabino y Kalá)]]\n[[NAV:hebrew-engine|ash6|3️⃣ Abrir motor hebreo Formulario Ash/6]]", "fiance_fj": "✡️ **Tu prometido(a) es judío(a) de nacimiento del extranjero (Aliyá juntos):**\n\n1. **Por qué tu conversión privada sola no basta:** Misrad HaPanim no reconoce una conversión privada de turista para Aliyá independiente.\n2. **Antes de volar de regreso:** Lleva en tu Go-Bag los **5 documentos apostillados de ambos**, el **Certificado de Judaísmo (*Ishur Yahadut*)** ortodoxo de tu pareja y su **Acta de Matrimonio apostillada**, ¡y valida tu conversión en el Gran Rabinato en Israel!\n\n[[NAV:term|go_bag|1️⃣ Leer primero: Lista Go-Bag antes del vuelo]]\n[[NAV:obs|2|2️⃣ Paso 2: Validación del Rabinato (Ishur Giyur)]]\n[[NAV:obs|5|3️⃣ Paso 3: Rabino Patrocinador y Madrijat Kalá]]", "fiance_ot": "🚨 **ALTO — Zona de Peligro si ninguno de los dos es ciudadano israelí o judío de nacimiento:**\n\n¡Una conversión privada hecha en Israel con visa de turista **no otorga derechos de la Ley del Retorno** ni a ti ni a tu cónyuge! Si vuelas a casarte y regresan esperando hacer Aliyá, **Misrad HaPanim los rechazará a ambos.**\n\n**Tus 2 opciones legales:**\n• **Opción A (Comunidad reconocida en el exterior):** Validar la conversión de ambos en un Beit Din reconocido (AMIA, FCJE, RCA) + vivir **9 a 12 meses completos DESPUÉS de la Mikve** en esa comunidad.\n• **Opción B (*Va'adat Jariguim* en Israel):** Traer tus **5 documentos apostillados** y presentar el **Formulario Ash/1**.\n\n[[NAV:term|overseas_giyur|1️⃣ Leer primero: Regla de 9–12 meses en el exterior]]\n[[NAV:obs|3|2️⃣ Paso 2: Aprobar Va'adat Jariguim (Form. Ash/1)]]\n[[NAV:obs|1|3️⃣ Paso 3: Los 5 documentos apostillados]]", "priv_bd": "⚠️ **ADVERTENCIA CRÍTICA — ¡Lee esto antes de ir a Misrad HaPanim!**\n\nUna conversión a través de **Gush Etzion (*Giyur K'Halaja*), Bnei Brak (Rabino Karelitz), cortes privadas o en el exterior sin validar** es una **conversión privada**—**NO** el Giyur Estatal del Gran Rabinato.\n\n1. **Misrad HaPanim bloquea la Aliyá:** Rechaza la Aliyá inmediata de turistas y congela expedientes durante **2 a 5+ años**.\n2. **El Gran Rabinato bloquea el matrimonio:** Rechaza al **100%** las conversiones privadas para casarse en Israel sin validación estatal (*Ishur Giyur*) o trámite Conyugal (*Nohal 5.2.0008 / Form. Ash/6*).\n\n[[NAV:obs|0|1️⃣ Leer primero: Trampa de Gush Etzion y Beit Din Privado]]\n[[NAV:obs|2|2️⃣ Paso 2: Regla de 9 meses e Ishur Giyur]]\n[[NAV:obs|1|3️⃣ Paso 3: Los 5 documentos apostillados obligatorios]]", "dahan": "⚠️ **ALTO — La verdad sobre las conversiones no-ortodoxas ('Fallo Dahan'):**\n\n1. **El Gran Rabinato rechaza al 100% las conversiones no-ortodoxas**—impidiéndote permanentemente a ti y a tus futuros hijos casarse por el Rabinato en Israel.\n2. ¡Puedes completar una **conversión 100% Halájica reconocida por el Rabinato** en el mismo tiempo con nuestro Rabino Patrocinador y Madrijat Kalá!\n\n[[NAV:term|dahan_truth|1️⃣ Leer primero: Verdad fallo Dahan vs. Rabinato]]\n[[NAV:obs|5|2️⃣ Paso 2: Rabino Patrocinador y Madrijat Kalá]]", "vc": "🏛️ **Cómo aprobar *Va'adat Jariguim* (Formulario Ash/1) con visa de turista B/2:**\n\nLos turistas deben aprobar el Comité de Excepciones con los Formularios Ash/1 y Ash/3, un *Mijtav Hesber* en hebreo, 5–8+ cartas rabínicas y los 5 documentos apostillados antes de que venzan sus 90 días.\n\n[[NAV:obs|3|1️⃣ Leer primero: Aprobar Va'adat Jariguim y congelar reloj]]\n[[NAV:obs|1|2️⃣ Paso 2: Los 5 documentos apostillados]]\n[[NAV:hebrew-engine|ash1|3️⃣ Abrir motor hebreo Formularios Ash/1 y Ash/3]]"}}, "de": {"cat1": "🕍 KATEGORIE 1: GIUR, PRIVATE BEIT DINS & OBERRABBINAT", "cat2": "🛂 KATEGORIE 2: VISA-FRISTEN, 5 APOSTILLE-DOKUMENTE & TOURISTEN-SURVIVAL", "cat3": "💍 KATEGORIE 3: EHEPARTNER-VISUM (5.2.0008), PIBA-BRIEFE & VORSTRAFEN", "freeTag": "Gratis-Guides", "f_h": "🧭 Welcher Track interessiert Sie?", "f_s": "Tippen Sie unten auf Ihren Track, um Ihren Schritt-für-Schritt-Plan zu öffnen:", "f_b1": "🕍 1) Giur — Ich möchte konvertieren (oder meinen Giur bestätigen)", "f_b2": "✈️ 2) Alija — Ich möchte Alija nach Israel machen (oder Partner-Visum)", "f_b3": "✡️ 3) Beides — Ich möchte konvertieren UND Alija machen / Heiraten", "q1_t": "Schritt 1 von 2: Wo stehen Sie gerade bei Ihrem Giur?", "q1_opts": [["🏛️ Konvertiert / in Vorbereitung bei einem privaten Beit Din (Gush Etzion, Bnei Brak, Chabad oder Ausland)", "priv_bd"], ["💔 Nicht-orthodoxer Giur geplant / abgeschlossen (Reform / Konservativ — Dahan-Urteil)", "dahan_bd"], ["🛂 In Israel mit 90-Tage B/2 Touristenvisum & möchte staatlichen Giur (Va'adat Charigim)", "tourist_vc"], ["📚 Suche anerkannten Begleitrabbiner, Madrichat Kallah & 700-Fragen Beit-Din-Training", "state_prep"]], "q2_t": "Schritt 1 von 2: Welche Alija- oder Aufenthaltssituation trifft auf Sie zu?", "q2_opts": [["🚨 Noch im Ausland / Notfall-Ausreise: Welche 5 Apostille-Dokumente gehören ins Go-Bag?", "go_bag"], ["✈️ Bereits in Israel: Alija im Inland (Shinui Ma'amad Formular Ash/456 & 24-Monate Sal Klita)", "shinui"], ["💍 Verheiratet oder Lebenspartner eines israelischen Staatsbürgers (Nohal 5.2.0008 / Form. Ash/6)", "spousal"], ["🛡️ Antrag auf Alija oder Partner-Visum mit altem / gelöschtem Eintrag im Führungszeugnis", "crim"]], "q3_t": "Schritt 1 von 2: Wie ist Ihre aktuelle Situation für Giur + Alija?", "q3_opts": [["⚠️ Konvertiert über Gush Etzion / Bnei Brak / privates oder ausländisches Beit Din & möchte Alija / Heirat", "priv_bd"], ["💑 Mit israelischem Partner: Brauche Partner-Visum (5.2.0008) + Rabbinats-Giur gleichzeitig (Abs. ג.10)", "dual"], ["🛂 Mit B/2 Touristenvisum (ohne israelischen Partner): Brauche Va'adat Charigim (Ash/1) + Survival-Guide", "tourist_vc"], ["✈️ Noch im Ausland: Plane Einreise nach Israel für Giur & Alija (zuerst 5 Apostille-Dokumente sichern!)", "go_bag"]], "res": {"priv_bd": ["🚨 LEITFADEN • PRIVATES / AUSLÄNDISCHES BEIT DIN", "Warum Misrad HaPanim und das Oberrabbinat Gush Etzion / private Konversionen blockieren", "Misrad HaPanim friert private Touristen-Konversionen für 2–5+ Jahre ein, und das Oberrabbinat lehnt die Heiratsregistrierung zu 100% ab, sofern Sie keine staatliche Rabbinatsbestätigung ('Ishur Giyur') oder das Ehepartner-Verfahren (Nohal 5.2.0008) durchlaufen.", [["1️⃣ Zuerst lesen: Gush-Etzion- & Privat-Beit-Din-Falle", "obs:0"], ["2️⃣ Schritt 2: 9-Monate-Gemeinderegel & Ishur Giyur", "obs:2"], ["3️⃣ Schritt 3: Die 5 Apostille-Dokumente (180-Tage-Frist)", "obs:1"]]], "dahan_bd": ["⚠️ LEITFADEN • NICHT-ORTHODOXER GIUR ('DAHAN')", "Warum das Oberrabbinat 'Dahan'-Konversionen für Hochzeiten in Israel sperrt", "Ein nicht-orthodoxer Giur schließt Sie und Ihre zukünftigen Kinder dauerhaft von einer Heirat über das israelische Rabbinat aus. Sie können im gleichen Zeitraum einen 100% halachischen, vom Rabbinat anerkannten Weg absolvieren.", [["1️⃣ Zuerst lesen: Die Wahrheit über Dahan vs. Rabbinat", "term:dahan_truth"], ["2️⃣ Schritt 2: Anerkannter Rabbiner & Madrichat Kallah", "obs:5"], ["3️⃣ Schritt 3: Va'adat Charigim bestehen (Form. Ash/1)", "obs:3"]]], "tourist_vc": ["🏛️ LEITFADEN • B/2 TOURIST ZUM STAATLICHEN GIUR", "Wie Sie die Va'adat Charigim (Form. Ash/1) vor Ablauf der 90 Tage bestehen", "Touristen müssen den Ausnahmeausschuss mit Formular Ash/1, einem hebräischen Erklärungsschreiben (Michtav Hesber), 5–8+ Rabbinerbriefen und 5 Apostille-Dokumenten passieren.", [["1️⃣ Zuerst lesen: Va'adat Charigim & 90-Tage-Uhr stoppen", "obs:3"], ["2️⃣ Schritt 2: Die 5 Pflichtdokumente mit Apostille", "obs:1"], ["3️⃣ Schritt 3: Legale Fernarbeit & Wohnen mit B/2 Visum", "obs:8"]]], "state_prep": ["🕍 BEIT-DIN- & RABBINATS-VORBEREITUNG", "Beide Partner müssen lernen! Rabbiner, Kallah & 700-Fragen-Prüfung", "Selbst wenn ein Partner gebürtiger jüdischer Israeli ist, verlangt das Beit Din, dass BEIDE Partner bei einem anerkannten Rabbiner und einer zertifizierten Madrichat Kallah lernen.", [["1️⃣ Zuerst lesen: Rabbiner-, Kallah- & Prüfungs-Guide", "obs:5"], ["2️⃣ Schritt 2: 5–8+ Empfehlungsbriefe von Rabbiner & Gastfamilie", "term:community_letters"], ["3️⃣ 700 Beit-Din-Fragen & 56 Schabbat-Lieder starten →", "app:beit-din-150|"]]], "go_bag": ["🚨 GO-BAG-PROTOKOLL VOR DEM ABFLUG", "Steigen Sie NICHT ohne alle 5 doppelt apostillierten Originale ins Flugzeug", "Geburtenregisterauszug, Erweiterte Meldebescheinigung und Führungszeugnis aus Israel zu bestellen dauert Monate, während Ihre 180-Tage-Frist abläuft.", [["1️⃣ Zuerst lesen: Pre-Flight Go-Bag Checkliste", "term:go_bag"], ["2️⃣ Schritt 2: Die 5 Apostille-Dokumente & 180-Tage-Frist", "obs:1"], ["3️⃣ Schritt 3: Geldtransfer & Miete in ₪ zahlen ohne TZ", "term:fx_shield"]]], "shinui": ["✈️ INLANDS-ALIJA (SHINUI MA'AMAD • NOHAL 5.2.0001)", "Formular Ash/456, MR/14a/b & die 24-Monate-Klippe beim Sal Klita", "Erfordert Formular Ash/456 (gebührenfrei gem. Abs. ג.7), MR/14a/b und frische Apostillen (<180T). Achtung: >24 kumulierte Monate in Israel in den letzten 3 Jahren streichen den Sal Klita (~21.700 ₪)!", [["1️⃣ Zuerst lesen: 5 Apostille-Dokumente & Sal-Klita-Regeln", "term:five_docs"], ["2️⃣ Schritt 2: 60–90 Tage Überbrückungs-Krankenversicherung", "term:bridge_health"], ["3️⃣ Hebräischen Formular-Generator Ash/456 öffnen →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 EHEPARTNER-VISUM LEITFADEN (NOHAL 5.2.0008)", "Stufenverfahren & das 300-Fragen-Interview in getrennten Räumen bestehen", "Beamte prüfen jedes Datum auf Ihrem 6-seitigen Formular Ash/6 und trennen Sie in zwei Räume für 80 Alltagsfragen.", [["1️⃣ Zuerst lesen: Das 300-Fragen-Interview in getrennten Räumen", "obs:6"], ["2️⃣ Schritt 2: Die 5 Apostille-Dokumente & Befreiung Abs. ד.2.ה", "obs:1"], ["3️⃣ Hebräische Engine für Formular Ash/6 öffnen →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 DOPPEL-TRACK FÜR PAARE (ABS. ג.10)", "Ehepartner-Aufenthalt UND Rabbinats-Giur gleichzeitig führen!", "Gemäß Nohal 5.2.0008 Abs. ג.10 haben Sie das gesetzliche Recht, Ihre B/1-Arbeitserlaubnis zu sichern UND gleichzeitig den Rabbinats-Giur zu absolvieren!", [["1️⃣ Zuerst lesen: Beide Partner müssen lernen (Rabbiner & Kallah)", "obs:5"], ["2️⃣ Schritt 2: 300-Fragen-Interview in getrennten Räumen", "obs:6"], ["3️⃣ Schritt 3: Warum private Giurim Rabbinats-Hochzeiten sperren", "obs:2"]]], "crim": ["🛡️ REHABILITATIONS-LEITFADEN • FÜHRUNGSZEUGNIS", "Verschweigen Sie niemals alte Einträge — Nutzen Sie ein Rehabilitations-Dossier", "'Keine Vorstrafen' anzukreuzen, wenn ein alter Eintrag im Bundeszentralregister erscheint, führt zur sofortigen Ablehnung. Offene Darlegung mit hebräischem Erklärungsschreiben verhindert 2 Jahre Berufung.", [["1️⃣ Zuerst lesen: Alija / Visum mit Vorstrafe", "obs:7"], ["2️⃣ Schritt 2: Die 5 Apostille-Dokumente & 3-Länder-Prüfung", "obs:1"], ["3️⃣ Geprüften Anwalt / Begleitung anfordern →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **STOPP — Bevor Sie zur Hochzeit heimfliegen, hängt Ihr Weg von EINER entscheidenden Frage ab!**\n\nMisrad HaPanim **verweigert** die sofortige Alija nach einem privaten Touristen-Giur (Gush Etzion, Bnei Brak usw.), und das Oberrabbinat **blockiert private Konversionen zu 100%** für Hochzeiten in Israel.\n\n**Goldene Regel während Sie zu Hause sind:** Fliegen Sie NICHT zurück, ohne persönlich alle **5 doppelt apostillierten Heimatdokumente** + Ihre **apostillierte Heiratsurkunde** mitzunehmen!\n\n👇 **Tippen Sie unten an, wer Ihr(e) Verlobte(r) ist:**\n\n[[ASK:FIANCE_IL: Mein(e) Verlobte(r) ist israelische(r) Staatsbürger(in)|🇮🇱 A) Mein(e) Verlobte(r) ist israelische(r) Staatsbürger(in)]]\n[[ASK:FIANCE_FJ: Mein(e) Verlobte(r) ist gebürtige(r) Jude/Jüdin aus dem Ausland|✡️ B) Mein(e) Verlobte(r) ist gebürtige(r) Jude/Jüdin (Alija gemeinsam)]]\n[[ASK:FIANCE_OT: Mein(e) Verlobte(r) konvertiert ebenfalls / nicht israelisch|🌍 C) Mein(e) Verlobte(r) konvertiert / ist weder Israeli noch gebürtige(r) Jude/Jüdin]]\n[[NAV:obs|0|📖 Oder minimieren & lesen: Privat-Beit-Din-Falle]]", "fiance_il": "🇮🇱 **Ihr(e) Verlobte(r) ist israelische(r) Staatsbürger(in) — Ihr Doppel-Track (Abs. ג.10):**\n\n1. **Während Sie zur Hochzeit zu Hause sind:** Holen Sie persönlich alle **5 Apostille-Dokumente** + die **Apostille auf Ihrer Heiratsurkunde** (mit Vermerk des vorherigen Familienstands 'ledig' für die Befreiung nach Abs. ד.2.ה!).\n2. **Starten Sie das Ehepartner-Verfahren (*Nohal 5.2.0008* / Form. Ash/6):** Sichert sofort Ihr B/1-Arbeitsvisum.\n3. **Rabbinats-Giur parallel abschließen (Abs. ג.10):** Sie haben das gesetzliche Recht, Ihr Partner-Verfahren und die staatliche Rabbinatsbestätigung (*Ishur Giyur* / *Giyur L'Chumra*) gleichzeitig zu führen!\n\n[[NAV:obs|1|1️⃣ Zuerst lesen: Die 5 Apostille-Dokumente]]\n[[NAV:obs|5|2️⃣ Schritt 2: Beide Partner müssen lernen]]\n[[NAV:hebrew-engine|ash6|3️⃣ Hebräische Engine für Formular Ash/6 öffnen]]", "fiance_fj": "✡️ **Ihr(e) Verlobte(r) ist gebürtige(r) Jude/Jüdin aus dem Ausland (Gemeinsame Alija):**\n\n1. **Warum Ihr privater Giur allein nicht reicht:** Misrad HaPanim erkennt private Touristen-Konversionen nicht für eine eigenständige Alija an.\n2. **Vor dem Rückflug:** Packen Sie die **5 Apostille-Dokumente beider Partner**, den orthodoxen **Judentumsnachweis (*Ischur Jahadut*)** Ihres Partners und Ihre **apostillierte Heiratsurkunde** ins Handgepäck (Go-Bag) und lassen Sie Ihren Giur beim Oberrabbinat in Israel bestätigen!\n\n[[NAV:term|go_bag|1️⃣ Zuerst lesen: Pre-Flight Go-Bag Checkliste]]\n[[NAV:obs|2|2️⃣ Schritt 2: Rabbinats-Bestätigung (Ishur Giyur)]]\n[[NAV:obs|5|3️⃣ Schritt 3: Begleitrabbiner & Madrichat Kallah]]", "fiance_ot": "🚨 **STOPP — Gefahrenzone, wenn keiner der Partner israelischer Staatsbürger oder gebürtiger Jude ist:**\n\nEin privater Giur in Israel mit Touristenvisum **verleiht kein Rückkehrrecht**! Wenn Sie heimfliegen, heiraten und gemeinsam Alija beantragen wollen, **lehnt Misrad HaPanim Sie beide ab.**\n\n**Ihre 2 legalen Wege:**\n• **Option A (Anerkannte Auslandsgemeinde):** Giur beider Partner bei einem vom Oberrabbinat anerkannten Beit Din (ORD, IKG, IRG, RCA) + **9–12 volle Monate Gemeindemitgliedschaft NACH der Mikwe**.\n• **Option B (*Va'adat Charigim* in Israel):** Alle **5 Apostille-Dokumente** mitbringen und **Formular Ash/1** einreichen.\n\n[[NAV:term|overseas_giyur|1️⃣ Zuerst lesen: 9–12-Monate-Regel im Ausland]]\n[[NAV:obs|3|2️⃣ Schritt 2: Va'adat Charigim bestehen (Form. Ash/1)]]\n[[NAV:obs|1|3️⃣ Schritt 3: Die 5 Apostille-Dokumente]]", "priv_bd": "⚠️ **KRITISCHE WARNUNG — Lesen Sie dies vor dem Gang zum Misrad HaPanim!**\n\nEine Konversion über **Gush Etzion (*Giyur K'Halacha*), Bnei Brak (Rabbi Karelitz), private Gerichte oder im Ausland ohne Bestätigung** ist ein **privater Giur**—**NICHT** der staatliche Giur des Oberrabbinats.\n\n1. **Misrad HaPanim blockiert Alija:** Keine sofortige Alija für Touristen und 2 bis 5+ Jahre eingefrorene Akten.\n2. **Das Oberrabbinat blockiert Hochzeiten:** **100% Ablehnung** privater Konversionen für Eheschließungen ohne staatliche Bestätigung (*Ishur Giyur*) oder Ehepartner-Track (*Nohal 5.2.0008 / Form. Ash/6*).\n\n[[NAV:obs|0|1️⃣ Zuerst lesen: Gush-Etzion- & Privat-Beit-Din-Falle]]\n[[NAV:obs|2|2️⃣ Schritt 2: 9-Monate-Regel & Ishur Giyur]]\n[[NAV:obs|1|3️⃣ Schritt 3: Die 5 Pflichtdokumente mit Apostille]]", "dahan": "⚠️ **STOPP — Die Wahrheit über nicht-orthodoxe Konversionen ('Dahan-Urteil'):**\n\n1. **Das Oberrabbinat lehnt nicht-orthodoxe Konversionen zu 100% ab**—wodurch Sie und Ihre zukünftigen Kinder niemals über das Rabbinat in Israel heiraten können.\n2. Sie können im gleichen Zeitraum einen **100% halachischen, vom Rabbinat anerkannten Giur** mit unserem Begleitrabbiner und unserer Madrichat Kallah absolvieren!\n\n[[NAV:term|dahan_truth|1️⃣ Zuerst lesen: Dahan-Urteil vs. Oberrabbinat]]\n[[NAV:obs|5|2️⃣ Schritt 2: Begleitrabbiner & Madrichat Kallah]]", "vc": "🏛️ **Die *Va'adat Charigim* (Formular Ash/1) mit B/2 Touristenvisum bestehen:**\n\nTouristen müssen vor Ablauf der 90 Tage den Ausnahmeausschuss mit Formular Ash/1, Ash/3, einem hebräischen *Michtav Hesber*, 5–8+ Rabbinerbriefen und 5 Apostille-Dokumenten passieren.\n\n[[NAV:obs|3|1️⃣ Zuerst lesen: Va'adat Charigim & Frist-Stopp]]\n[[NAV:obs|1|2️⃣ Schritt 2: Die 5 Apostille-Dokumente]]\n[[NAV:hebrew-engine|ash1|3️⃣ Hebräische Engine für Formular Ash/1 & Ash/3 öffnen]]"}}, "ru": {"cat1": "🕍 КАТЕГОРИЯ 1: ГИЮР, ЧАСТНЫЕ БЕЙТ-ДИНЫ И ГЛАВНЫЙ РАВВИНАТ", "cat2": "🛂 КАТЕГОРИЯ 2: СРОКИ ВИЗ, 5 ДОКУМЕНТОВ С АПОСТИЛЕМ И ВЫЖИВАНИЕ ТУРИСТА", "cat3": "💍 КАТЕГОРИЯ 3: ВИЗА СУПРУГОВ ССТ (5.2.0008), ПИСЬМА МВД И СУДИМОСТЬ", "freeTag": "Бесплатные гиды", "f_h": "🧭 Какой трек вас интересует?", "f_s": "Выберите ваш маршрут ниже, чтобы открыть пошаговый план действий:", "f_b1": "🕍 1) Гиюр — Я хочу пройти гиюр (или подтвердить мой гиюр)", "f_b2": "✈️ 2) Алия — Я хочу репатриироваться в Израиль (или виза ССТ)", "f_b3": "✡️ 3) Оба — Я хочу пройти гиюр И репатриироваться / вступить в брак", "q1_t": "Шаг 1 из 2: На каком этапе гиюра вы находитесь сейчас?", "q1_opts": [["🏛️ Прошёл / прохожу гиюр в частном Бейт-Дине (Гуш-Эцион, Бней-Брак, Хабад или за рубежом)", "priv_bd"], ["💔 Рассматриваю / прошёл неортодоксальный гиюр (Реформистский / Консервативный — решение Дахан)", "dahan_bd"], ["🛂 В Израиле по турвизе B/2 (90 дней) и хочу государственный гиюр (Ваадат Харигим)", "tourist_vc"], ["📚 Нужен признанный раввин (Рав Мелаве), Мадрихат Калла и подготовка к 700 вопросам Бейт-Дина", "state_prep"]], "q2_t": "Шаг 1 из 2: Какая ситуация репатриации или резидентства вам подходит?", "q2_opts": [["🚨 Ещё за границей / Экстренный выезд: Какие 5 документов с апостилем должны быть в папке Go-Bag?", "go_bag"], ["✈️ Уже в Израиле: Репатриация внутри Израиля (Шинуй Маамад анкета Аш/456 и лимит 24 мес. Саль Клита)", "shinui"], ["💍 Официальный супруг(а) или гражданский партнёр израильтянина (ССТ Ноаль 5.2.0008 / анкета Аш/6)", "spousal"], ["🛡️ Заявление на Алию или ССТ при наличии старой / погашенной судимости (Справка МВД)", "crim"]], "q3_t": "Шаг 1 из 2: Какова ваша ситуация для прохождения гиюра и репатриации?", "q3_opts": [["⚠️ Прошёл гиюр через Гуш-Эцион / Бней-Брак / частный или зарубежный Бейт-Дин и хочу Алию / брак", "priv_bd"], ["💑 В паре с гражданином Израиля: Нужны И виза ССТ (5.2.0008), И гиюр Раввината одновременно (п. ג.10)", "dual"], ["🛂 По турвизе B/2 (без партнёра-израильтянина): Нужна Ваадат Харигим (Аш/1) + гид по выживанию", "tourist_vc"], ["✈️ Ещё за границей: Планирую приехать в Израиль для гиюра и Алии (сначала 5 документов с апостилем!)", "go_bag"]], "res": {"priv_bd": ["🚨 ПЛАН ДЕЙСТВИЙ • ЧАСТНЫЙ / ЗАРУБЕЖНЫЙ БЕЙТ-ДИН", "Почему МВД и Главный раввинат блокируют Гуш-Эцион и частные гиюры", "МВД замораживает дела туристов с частным гиюром на 2–5+ лет, а Главный раввинат на 100% отказывает в регистрации брака без государственного подтверждения («Ишур Гиюр» / Гиюр ле-Хумра) или параллельного открытия ССТ (Ноаль 5.2.0008).", [["1️⃣ Читать сначала: Ловушка Гуш-Эцион и частных Бейт-Динов", "obs:0"], ["2️⃣ Шаг 2: Правило 9 месяцев в общине и Ишур Гиюр", "obs:2"], ["3️⃣ Шаг 3: 5 документов с апостилем (часы 180 дней)", "obs:1"]]], "dahan_bd": ["⚠️ ПЛАН ДЕЙСТВИЙ • НЕОРТОДОКСАЛЬНЫЙ ГИЮР («ДАХАН»)", "Почему Главный раввинат блокирует гиюр «Дахан» для брака в Израиле", "Неортодоксальный гиюр навсегда лишает вас и ваших будущих детей права вступить в брак через Раввинат Израиля. Вы можете пройти 100% галахический, признанный Раввинатом гиюр за тот же срок.", [["1️⃣ Читать сначала: Вся правда о решении Дахан и Раввинате", "term:dahan_truth"], ["2️⃣ Шаг 2: Признанный раввин и Мадрихат Калла", "obs:5"], ["3️⃣ Шаг 3: Прохождение Ваадат Харигим (анкета Аш/1)", "obs:3"]]], "tourist_vc": ["🏛️ ПЛАН ДЕЙСТВИЙ • ОТ ТУРВИЗЫ B/2 К ГОСГИЮРУ", "Как пройти Ваадат Харигим (анкета Аш/1) до истечения 90 дней визы", "Туристы обязаны пройти Комиссию по исключениям с анкетой Аш/1, письмом-объяснением на иврите (Михтав Эсбер), 5–8+ письмами от раввинов и 5 документами с апостилем.", [["1️⃣ Читать сначала: Ваадат Харигим и заморозка 90 дней", "obs:3"], ["2️⃣ Шаг 2: 5 обязательных документов с апостилем", "obs:1"], ["3️⃣ Шаг 3: Легальная удалённая работа и жильё по визе B/2", "obs:8"]]], "state_prep": ["🕍 ПОДГОТОВКА К БЕЙТ-ДИНУ И РАВВИНАТУ", "Учиться обязаны ОБА партнёра! Раввин, Мадрихат Калла и экзамен из 700 вопросов", "Даже если один из супругов — урождённый еврей и гражданин Израиля, Бейт-Дин требует, чтобы ОБА партнёра прошли обучение у признанного раввина и сертифицированной Мадрихат Калла.", [["1️⃣ Читать сначала: Гид по раввину, Калле и экзамену", "obs:5"], ["2️⃣ Шаг 2: 5–8+ рекомендательных писем от раввина и семьи", "term:community_letters"], ["3️⃣ Открыть 700 вопросов Бейт-Дина и 56 песен Шаббата →", "app:beit-din-150|"]]], "go_bag": ["🚨 ПРОТОКОЛ GO-BAG ПЕРЕД ВЫЛЕТОМ", "НЕ садитесь в самолёт без всех 5 оригиналов с двойным апостилем", "Дистанционный заказ свидетельства о рождении ЗАГС, справки о незамужестве (Форма №15) и справки о несудимости МВД из Израиля занимает месяцы, пока истекают 180 дней.", [["1️⃣ Читать сначала: Чек-лист папки Go-Bag перед вылетом", "term:go_bag"], ["2️⃣ Шаг 2: 5 документов с апостилем и часы 180 дней", "obs:1"], ["3️⃣ Шаг 3: Перевод средств и оплата аренды в ₪ без ТЗ", "term:fx_shield"]]], "shinui": ["✈️ АЛИЯ ВНУТРИ ИЗРАИЛЯ (ШИНУЙ МААМАД • НОАЛЬ 5.2.0001)", "Анкета Аш/456, МР/14а/б и ловушка 24 месяцев корзины абсорбции (Саль Клита)", "Требуется анкета Аш/456 (без пошлины по п. ג.7), МР/14 и свежие апостили (<180 дн.). Внимание: >24 суммарных месяцев в Израиле за последние 3 года лишают вас выплаты Саль Клита (~21 700 ₪)!", [["1️⃣ Читать сначала: 5 документов с апостилем и правила Саль Клита", "term:five_docs"], ["2️⃣ Шаг 2: Мостовая медстраховка на 60–90 дней", "term:bridge_health"], ["3️⃣ Открыть заполнение анкет Аш/456 и МР/14 на иврите →", "app:hebrew-engine|ash456"]]], "spousal": ["💍 ПЛАН ДЕЙСТВИЙ • ВИЗА СУПРУГОВ ССТ (НОАЛЬ 5.2.0008)", "Прохождение ступенчатой процедуры (СТУПРО) и перекрёстного допроса из 300 вопросов", "Чиновники МВД проверяют каждую дату в 6-страничной анкете Аш/6 и разводят вас по разным кабинетам для 80 бытовых вопросов.", [["1️⃣ Читать сначала: Перекрёстный допрос из 300 вопросов", "obs:6"], ["2️⃣ Шаг 2: 5 документов с апостилем и льгота п. ד.2.ה", "obs:1"], ["3️⃣ Открыть генератор анкеты Аш/6 на иврите →", "app:hebrew-engine|ash6"]]], "dual": ["✡️💍 ДВОЙНОЙ ТРЕК ДЛЯ ПАР (П. ג.10)", "Ведите ступенчатую процедуру ССТ И гиюр в Раввинате одновременно!", "Согласно Ноаль 5.2.0008 п. ג.10, вы имеете законное право получить рабочую визу B/1 по ССТ И параллельно проходить государственный гиюр без закрытия дела!", [["1️⃣ Читать сначала: Учиться обязаны оба партнёра", "obs:5"], ["2️⃣ Шаг 2: Перекрёстный допрос из 300 вопросов", "obs:6"], ["3️⃣ Шаг 3: Почему частный гиюр блокирует свадьбу в Раввинате", "obs:2"]]], "crim": ["🛡️ ПЛАН РЕАБИЛИТАЦИИ • СПРАВКА О НЕСУДИМОСТИ", "Никогда не скрывайте старую или погашенную судимость — подавайте досье реабилитации", "Отметка «Не судим» при наличии старой записи в базе МВД приводит к немедленному отказу за сокрытие. Честное раскрытие с юридическим письмом на иврите спасает от 2 лет апелляций.", [["1️⃣ Читать сначала: Гид по Алии и ССТ при наличии судимости", "obs:7"], ["2️⃣ Шаг 2: 5 документов с апостилем и правило 3 стран", "obs:1"], ["3️⃣ Запросить проверку дела / сопровождение адвоката →", "app:vetted-team|"]]]}, "pre_ai": {"fiance_ask": "⚠️ **ВНИМАНИЕ — Прежде чем лететь домой на свадьбу, ваш маршрут зависит от ОДНОГО ключевого вопроса!**\n\nМВД Израиля **отказывает** в немедленной репатриации после частного гиюра по турвизе (Гуш-Эцион, Бней-Брак и др.), а Главный раввинат **на 100% блокирует** частные гиюры для брака в Израиле.\n\n**Золотое правило, пока вы дома:** НЕ садитесь на обратный рейс, пока лично не получите все **5 оригиналов документов с двойным апостилем** + **свидетельство о браке с апостилем**!\n\n👇 **Чтобы получить точный план для вас и вашего жениха/невесты, выберите статус вашего партнёра:**\n\n[[ASK:FIANCE_IL: Мой жених / невеста — гражданин(ка) Израиля|🇮🇱 А) Мой жених / невеста — гражданин(ка) Израиля]]\n[[ASK:FIANCE_FJ: Мой жених / невеста — еврей(ка) по рождению из-за рубежа|✡️ Б) Мой жених / невеста — еврей(ка) по рождению (репатриируемся вместе)]]\n[[ASK:FIANCE_OT: Мой жених / невеста тоже проходит гиюр / не израильтянин|🌍 В) Мой партнёр проходит гиюр / не гражданин Израиля и не еврей по рождению]]\n[[NAV:obs|0|📖 Или свернуть и прочесть: Ловушка частных Бейт-Динов]]", "fiance_il": "🇮🇱 **Ваш партнёр — гражданин(ка) Израиля (Ваш двойной трек по п. ג.10):**\n\n1. **Пока вы дома на свадьбе:** Лично получите все **5 документов с апостилем** + поставьте **апостиль на свидетельство о браке** (убедитесь, что указан добрачный статус «холост / не замужем» для льготы п. ד.2.ה!).\n2. **Откройте ступенчатую процедуру ССТ (*Ноаль 5.2.0008* / анкета Аш/6):** Это сразу даст вам легальный статус и рабочую визу B/1.\n3. **Проходите гиюр Раввината параллельно (п. ג.10):** По закону вы имеете право вести дело ССТ и государственное подтверждение гиюра (*Ишур Гиюр* / *Гиюр ле-Хумра*) одновременно!\n\n[[NAV:obs|1|1️⃣ Читать сначала: 5 документов с апостилем]]\n[[NAV:obs|5|2️⃣ Шаг 2: Учиться обязаны оба партнёра]]\n[[NAV:hebrew-engine|ash6|3️⃣ Открыть генератор анкеты Аш/6 на иврите]]", "fiance_fj": "✡️ **Ваш партнёр — еврей(ка) по рождению из-за рубежа (Репатриация вместе):**\n\n1. **Почему вашего частного гиюра недостаточно:** МВД не признаёт частный гиюр туриста в Израиле для самостоятельной Алии.\n2. **Перед обратным вылетом:** Соберите в ручную кладь (Go-Bag) **5 документов с апостилем обоих супругов**, ортодоксальное **подтверждение еврейства (*Ишур Яадут*)** партнёра и **свидетельство о браке с апостилем**, а в Израиле пройдите подтверждение гиюра в Главном раввинате!\n\n[[NAV:term|go_bag|1️⃣ Читать сначала: Чек-лист Go-Bag перед вылетом]]\n[[NAV:obs|2|2️⃣ Шаг 2: Подтверждение Раввината (Ишур Гиюр)]]\n[[NAV:obs|5|3️⃣ Шаг 3: Сопровождающий раввин и Мадрихат Калла]]", "fiance_ot": "🚨 **СТОП — Опасная зона, если ни один из партнёров не гражданин Израиля и не еврей по рождению:**\n\nЧастный гиюр, пройденный в Израиле по турвизе, **не даёт права на Закон о возвращении** ни вам, ни вашему супругу! Если вы улетите пожениться и вернётесь подавать на Алию, **МВД откажет вам обоим.**\n\n**Ваши 2 законных пути:**\n• **Вариант А (Признанная община за рубежом):** Пройти/подтвердить гиюр обоих партнёров в признанном Главным раввинатом Бейт-Дине (ФЕОР, КЕРООР, RCA) + прожить **9–12 полных месяцев в этой общине ПОСЛЕ миквы**.\n• **Вариант Б (*Ваадат Харигим* в Израиле):** Привезти все **5 документов с апостилем** и подать **анкету Аш/1**.\n\n[[NAV:term|overseas_giyur|1️⃣ Читать сначала: Правило 9–12 месяцев в общине за рубежом]]\n[[NAV:obs|3|2️⃣ Шаг 2: Прохождение Ваадат Харигим (анкета Аш/1)]]\n[[NAV:obs|1|3️⃣ Шаг 3: 5 документов с апостилем]]", "priv_bd": "⚠️ **КРИТИЧЕСКОЕ ПРЕДУПРЕЖДЕНИЕ — Прочтите перед походом в МВД!**\n\nГиюр через **Гуш-Эцион (*Гиюр ке-Галаха*), Бней-Брак (р. Карелиц), частные суды или за рубежом без подтверждения** — это **частный гиюр**, а **НЕ** государственный гиюр Главного раввината (*Маарах ха-Гиюр*).\n\n1. **МВД блокирует Алию:** Отказ в репатриации туристам и заморозка дел на **2–5+ лет**.\n2. **Главный раввинат блокирует брак:** **100% отказ** в регистрации брака без подтверждения Главного раввината (*Ишур Гиюр*) или ступенчатой процедуры ССТ (*Ноаль 5.2.0008 / анкета Аш/6*).\n\n[[NAV:obs|0|1️⃣ Читать сначала: Ловушка Гуш-Эцион и частных Бейт-Динов]]\n[[NAV:obs|2|2️⃣ Шаг 2: Правило 9 месяцев в общине и Ишур Гиюр]]\n[[NAV:obs|1|3️⃣ Шаг 3: 5 обязательных документов с апостилем]]", "dahan": "⚠️ **СТОП — Вся правда о неортодоксальном гиюре («Решение Дахан»):**\n\n1. **Главный раввинат на 100% отвергает неортодоксальные гиюры** — навсегда блокируя вам и вашим будущим детям брак через Раввинат в Израиле.\n2. Вы можете пройти **100% галахический, признанный Раввинатом гиюр** за тот же срок с нашим сопровождающим раввином и Мадрихат Калла!\n\n[[NAV:term|dahan_truth|1️⃣ Читать сначала: Правда о решении Дахан и Раввинате]]\n[[NAV:obs|5|2️⃣ Шаг 2: Признанный раввин и Мадрихат Калла]]", "vc": "🏛️ **Прохождение *Ваадат Харигим* (анкета Аш/1) по турвизе B/2:**\n\nТуристы обязаны пройти Комиссию по исключениям с анкетами Аш/1 и Аш/3, письмом на иврите (*Михтав Эсбер*), 5–8+ письмами раввинов и 5 документами с апостилем до истечения 90 дней визы.\n\n[[NAV:obs|3|1️⃣ Читать сначала: Ваадат Харигим и заморозка срока]]\n[[NAV:obs|1|2️⃣ Шаг 2: 5 обязательных документов с апостилем]]\n[[NAV:hebrew-engine|ash1|3️⃣ Открыть генератор анкет Аш/1 и Аш/3 на иврите]]"}}};

  function detectQueryOrPageLang(rawText, fallbackLang) {
    const s = String(rawText || "");
    if (/[\u0590-\u05FF]/.test(s)) return "he";
    if (/[\u0400-\u04FF]/.test(s)) return "ru";
    const uiL = (typeof getLang === "function" ? getLang() : fallbackLang) || "en";
    if (GAT_6LANG_PACK[uiL]) return uiL;
    return "en";
  }

  function getPreAiReplyByRouteKey(routeKey, lang) {
    const l = GAT_6LANG_PACK[lang] ? lang : "en";
    const P = GAT_6LANG_PACK[l].pre_ai;
    return P[routeKey] || GAT_6LANG_PACK.en.pre_ai[routeKey] || "";
  }

  function matchPreAiInstantRoute(rawText, lang) {
    const q = String(rawText || "").trim();
    const ql = q.toLowerCase();
    if (!ql || ql.length > 320) return null;
    const l = detectQueryOrPageLang(rawText, lang);
    const P = (GAT_6LANG_PACK[l] || GAT_6LANG_PACK.en).pre_ai;

    if (q.indexOf("FIANCE_IL:") !== -1 || ql.indexOf("fiance_israeli") !== -1) {
      return { routeKey: "fiance_il", reply: P.fiance_il };
    }
    if (q.indexOf("FIANCE_FJ:") !== -1 || ql.indexOf("fiance_foreign_jew") !== -1) {
      return { routeKey: "fiance_fj", reply: P.fiance_fj };
    }
    if (q.indexOf("FIANCE_OT:") !== -1 || ql.indexOf("fiance_other") !== -1) {
      return { routeKey: "fiance_ot", reply: P.fiance_ot };
    }

    const hasPrivateOrGiyur = /(gush etzion|גוש עציון|гуш.?эцион|giyur k.?halacha|גיור כהלכה|гиюр ке.?галаха|bnei brak|בני ברק|бней.?брак|karelitz|קרליץ|карелиц|private beit din|private conversion|בית דין פרטי|גיור פרטי|частный гиюр|частный бейт|conversion privée|conversión privada|privater giur|chabad|חב"ד|хабад|badatz|בד"ץ|overseas conversion|converted abroad|rca|consistoire)/.test(ql);
    const hasMarriageOrFiance = /(marry|marriage|fiance|fiancée|finace|wedding|partner|boyfriend|girlfriend|husband|wife|going home|goinghome|חתונה|להתחתן|ארוס|ארוסה|בן זוג|בת זוג|marier|mariage|fiancé|conjoint|casar|casarme|boda|prometido|pareja|heiraten|hochzeit|verlobt|жениться|выйти замуж|свадьб|жених|невест|супруг)/.test(ql);

    if (hasPrivateOrGiyur && hasMarriageOrFiance) {
      return { routeKey: "fiance_ask", reply: P.fiance_ask };
    }
    if (hasPrivateOrGiyur) {
      return { routeKey: "priv_bd", reply: P.priv_bd };
    }
    if (/(reform conversion|conservative conversion|masorti|non-orthodox|dahan|פסק דין דהן|פס"ד דהן|גיור רפורמי|גיור קונסרבטיבי|дахан|реформист|консервативн|réformé|massorti|reformista|conservador)/.test(ql)) {
      return { routeKey: "dahan", reply: P.dahan };
    }
    if (/(va.?adat charigim|va.?adat jariguim|וועדת חריגים|ועדת חריגים|ваадат харигим|exceptions committee|commission des exceptions|comité de excepciones|convert on a tourist visa|b\/2 visa conversion)/.test(ql)) {
      return { routeKey: "vc", reply: P.vc };
    }
    return null;
  }

  window.sendGatHelpdeskMsg = async function(optionalText, overrideMod, overrideForm) {
    mountDom();
    const t = HD_I18N[getLang()] || HD_I18N.en;
    const inp = document.getElementById("gat-hd-input");
    const msgs = document.getElementById("gat-hd-msgs");
    const text = (optionalText || (inp ? inp.value : "")).trim();
    if (!text || !msgs) return;
    if (!optionalText && inp) inp.value = "";

    const uBub = document.createElement("div");
    uBub.className = "gat-hd-bubble user";
    uBub.textContent = text;
    msgs.appendChild(uBub);

    const loadingBub = document.createElement("div");
    loadingBub.className = "gat-hd-bubble bot";
    loadingBub.innerHTML = '<div class="gat-hd-typing-indicator" aria-label="Thinking">' + '<span class="gat-hd-typing-spark">✨</span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '</div>';
    msgs.appendChild(loadingBub);
    msgs.scrollTop = msgs.scrollHeight;

    const preAiFn = window.matchPreAiInstantRoute || matchPreAiInstantRoute;
    const preAiHit = preAiFn(text, getLang());
    if (preAiHit) {
      const cleanUserText = text.replace(/^(FIANCE_IL:|FIANCE_FJ:|FIANCE_OT:|\[fiance_[^\]]+\])\s*/i, "");
      uBub.textContent = cleanUserText;
      const parsedPre = parseReplyAndBuildHtml(preAiHit.reply, t);
      loadingBub.innerHTML = parsedPre.html;
      const nextHistPre = (window._gatHelpdeskHistory || []).concat([
        { role: "user", text: cleanUserText },
        { role: "model", text: preAiHit.reply, routeKey: preAiHit.routeKey || "" }
      ]);
      saveRollingHistory(nextHistPre);
      window.refreshGatHelpdeskI18n(false);
      // Auto-open the matched popup / tab / module in the background when on the target page!
      if (preAiHit.autoNav && typeof window.gatExecuteSmartNav === "function") {
        const navParts = String(preAiHit.autoNav).split("|");
        const nKind = navParts[0], nArg = navParts[1] || "";
        const onHome = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
        const onApp = window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function";
        if ((nKind === "obs" || nKind === "term" || nKind === "tab") && onHome) {
          window.gatExecuteSmartNav(preAiHit.autoNav, false);
        } else if (onApp && !["obs", "term", "tab", "pricing", "concierge"].includes(nKind)) {
          window.gatExecuteSmartNav(preAiHit.autoNav, false);
        }
      }
      setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 8); }, 20);
      return;
    }
    try {
      const res = await fetch("/api/auditDoc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "helpdesk_chat",
          uid: window.gatUid || localStorage.getItem("gat_uid") || "anon",
          lang: getLang(),
          currentMod: overrideMod || window.currentMod || "landing",
          currentForm: overrideForm || window.activePibaFormKey || "ash1",
          formSnapshot: (function() {
            const st = window.gatFormsState || {};
            return {
              activeForm: overrideForm || window.activePibaFormKey || "ash1",
              visaType: st.pf_current_visa_type || "",
              visaExpiry: st.pf_visa_expiry_date || "",
              entryDate: st.pf_entry_date_il || "",
              maritalStatus: st.pf_marital_status || "",
              countryOfBirth: st.pf_birth_country || ""
            };
          })(),
          message: text,
          history: window._gatHelpdeskHistory
        })
      });
      const data = await res.json();
      const rawReply = (data && data.reply) ? data.reply : "Please try again.";
      const parsed = parseReplyAndBuildHtml(rawReply, t);
      loadingBub.innerHTML = parsed.html;

      if (parsed.navMod && parsed.navMod !== "paywall" && typeof window.openMod === "function") {
        window.gatNavigateAndMinimize(parsed.navMod, parsed.navForm, false);
      }

      const nextHist = (window._gatHelpdeskHistory || []).concat([
        { role: "user", text: text },
        { role: "model", text: rawReply }
      ]);
      saveRollingHistory(nextHist);
      window.refreshGatHelpdeskI18n(false);
    } catch (e) {
      loadingBub.innerHTML = "⚠️ Please try again.";
    }
    setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 8); }, 20);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountDom);
  } else {
    mountDom();
  }
})();
} catch (_gatBlkErr_07) {
  console.error('[GAT Block 07 Runtime Boundary Caught Error]:', _gatBlkErr_07);
}


/* ==================== [GAT ISOLATED BLOCK 08 (L2176..L2341)] ==================== */
try {
// === UNIVERSAL LEFT SLIDE-OUT DRAWER WITH TOP "📲 SYNC DEVICES" BUTTON ===
(function initUniversalLeftDrawerSyncBtn() {
  const SYNC_LABELS = {
    en: "📲 Sync Devices & Pass Code",
    he: "📲 סנכרון מכשירים וקוד גישה",
    fr: "📲 Synchroniser Appareils & Code",
    es: "📲 Sincronizar Dispositivos y Código",
    de: "📲 Geräte synchronisieren & Code",
    ru: "📲 Синхронизация устройств и Код"
  };

  function curLang() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (SYNC_LABELS[pathLang]) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return SYNC_LABELS[l] ? l : "en";
  }

  function ensureLeftDrawerAndTopButton() {
    // 1. Keep <header class="topbar"> clean for the Language Selector (🌐 EN)
    const strayTopBtn = document.querySelector("header.topbar #top-sync-btn");
    if (strayTopBtn) strayTopBtn.remove();

    const globeBtn = document.getElementById("globe-lang-btn");
    if (globeBtn) {
      globeBtn.style.display = "inline-flex";
      globeBtn.style.flexShrink = "0";
    }

    // 2. If inside /app/ and #left-drawer doesn't exist yet, create the Left Drawer
    if (!document.getElementById("left-drawer")) {
      const style = document.createElement("style");
      style.textContent = `
        #left-edge-handle { touch-action: none !important; -webkit-user-select: none !important; user-select: none !important;
          position: fixed; left: 0; top: 50%; transform: translate3d(0, -50%, 0);
          z-index: 9991; width: 24px; height: 82px; background: #082548;
          border: 2px solid #03A9F4; border-left: none; border-radius: 0 12px 12px 0;
          box-shadow: 3px 0 14px rgba(8, 37, 72, 0.35);
          display: flex; align-items: center; justify-content: center;
          color: #4FC3F7; font-weight: 900; font-size: 0.95rem; cursor: pointer;
        }
        html[dir="rtl"] #left-edge-handle { touch-action: none !important; -webkit-user-select: none !important; user-select: none !important;
          left: auto; right: 0; border-right: none; border-left: 2px solid #03A9F4;
          border-radius: 12px 0 0 12px;
        }
        #left-drawer {
          position: fixed; inset: 0; background: rgba(8, 37, 72, 0.55);
          z-index: 9996; display: flex; justify-content: flex-start;
          opacity: 0; pointer-events: none; transition: opacity 0.24s ease;
          backdrop-filter: blur(2px);
        }
        html[dir="rtl"] #left-drawer { justify-content: flex-end; }
        #left-drawer.open { opacity: 1; pointer-events: auto; }
        #left-drawer-panel {
          background: #ffffff; width: 310px; max-width: 85vw; height: 100%;
          padding: 18px 14px; display: flex; flex-direction: column; gap: 10px;
          overflow-y: auto; transform: translateX(-100%);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 10px 0 30px rgba(0,0,0,0.25);
        }
        html[dir="rtl"] #left-drawer-panel { transform: translateX(100%); }
        #left-drawer.open #left-drawer-panel { transform: translateX(0); }
        .gat-ld-item {
          display: flex; align-items: center; gap: 10px; width: 100%;
          padding: 12px 12px; border: none; border-bottom: 1px solid #f1f5f9;
          background: transparent; color: #082548; font-size: 0.92rem;
          font-weight: 800; text-align: start; cursor: pointer; border-radius: 10px;
        }
        .gat-ld-item:hover { background: #f0f9ff; }
      `;
      document.head.appendChild(style);

      const handle = document.createElement("div");
      handle.id = "left-edge-handle";
      handle.innerHTML = "<span>❯</span>";
      handle.onclick = function() { window.toggleLeftDrawer(true); };
      document.body.appendChild(handle);

      const bd = document.createElement("div");
      bd.id = "left-drawer"; bd.setAttribute("data-nosnippet", "");
      bd.onclick = function(e) { if (e.target === bd) window.toggleLeftDrawer(false); };
      bd.innerHTML = `
        <aside id="left-drawer-panel">
          <div class="drawer-brand-center" style="margin: 0 -4px; padding: 4px 10px 14px; border-bottom: 1.5px solid #e2e8f0; text-align: center;">
            <div style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;white-space:nowrap;font-size:1.28rem;font-weight:900;letter-spacing:-0.02em;color:#082548;line-height:1.1;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9px;background:#0288E8;color:#fff;flex-shrink:0;box-shadow:0 4px 10px rgba(2,136,232,0.3);">
                <svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#ffffff;"><path d="M12 1.5L15.1 6.9H21.3L18.2 12L21.3 17.1H15.1L12 22.5L8.9 17.1H2.7L5.8 12L2.7 6.9H8.9L12 1.5Z"/></svg>
              </span>
              <span>Giyur<span style="color:#03A9F4;">Aliyah</span>Track</span>
            </div>
          </div>
          <div id="left-drawer-after-title-slot"></div>
          <button type="button" class="gat-ld-item" data-ld-key="home" onclick="window.toggleLeftDrawer(false); if(window.location.pathname.indexOf('/app')===0){ window.location.href='/'; } else if(typeof window.switchTab==='function'){ window.switchTab(0); }">🏠 Home & Track Guide</button>
          <button type="button" class="gat-ld-item" data-ld-key="hebrew" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('hebrew-engine'); else window.location.href='/app/?module=hebrew-engine';">📸 Statutory Hebrew & 8 Forms</button>
          <button type="button" class="gat-ld-item" data-ld-key="bd" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('beit-din-150'); else window.location.href='/app/?module=beit-din-150';">🕍 700 Beit Din Flashcards</button>
          <button type="button" class="gat-ld-item" data-ld-key="couples" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('couples-sync'); else window.location.href='/app/?module=couples-sync';">📱 300 Couples 2-Phone Sync</button>
          <button type="button" class="gat-ld-item" data-ld-key="songs" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('songs-prayers'); else window.location.href='/app/?module=songs-prayers';">🎵 56 Songs, Prayers & Brachot</button>
          <button type="button" class="gat-ld-item" data-ld-key="rabbi" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('rabbi-letters'); else window.location.href='/app/?module=rabbi-letters';">✍️ Rabbi & Host Family Letters</button>
          <button type="button" class="gat-ld-item" data-ld-key="vetted" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('vetted-team'); else window.location.href='/app/?module=vetted-team';">🤝 Vetted Notary, Rabbi & Lawyer</button>
          <button type="button" class="gat-ld-item" data-ld-key="paywall" style="color:#0288D1;" onclick="window.toggleLeftDrawer(false); if(typeof window.openProPaywall==='function') window.openProPaywall(); else window.location.href='/app/?paywall=1';">🔓 View Passes & Pricing</button>
        </aside>
      `;
      document.body.appendChild(bd);

      window.toggleLeftDrawer = function(open) { const d = document.getElementById("left-drawer"); if (d) d.classList.toggle("open", typeof open === "boolean" ? open : !d.classList.contains("open")); };
    }

    // 3. On landing pages (or /app/), upgrade the top .drawer-brand-center inside #left-drawer-panel
    //    so it shows the full-width GiyurAliyahTrack logo+title with 10px horizontal padding,
    //    and place #drawer-top-sync-btn IMMEDIATELY BELOW the divider as the #1 first option!
    const panel = document.getElementById("left-drawer-panel");
    if (panel) {
      const brandBox = panel.querySelector(".drawer-brand-center");
      if (brandBox && !brandBox.getAttribute("data-gat-maxed")) {
        brandBox.setAttribute("data-gat-maxed", "1");
        brandBox.style.cssText = "margin: 0 0 14px 0 !important; max-width: 100% !important; padding: 4px 10px 14px 10px !important; border-bottom: 1.5px solid #e2e8f0 !important; text-align: center !important;";
        brandBox.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;white-space:nowrap;font-size:1.28rem;font-weight:900;letter-spacing:-0.02em;color:#082548;line-height:1.1;direction:ltr;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9px;background:#0288E8;color:#fff;flex-shrink:0;box-shadow:0 4px 10px rgba(2,136,232,0.3);">
              <svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:#ffffff;"><path d="M12 1.5L15.1 6.9H21.3L18.2 12L21.3 17.1H15.1L12 22.5L8.9 17.1H2.7L5.8 12L2.7 6.9H8.9L12 1.5Z"/></svg>
            </span>
            <span>Giyur<span style="color:#03A9F4;">Aliyah</span>Track</span>
          </div>
        `;
      }

      let btn = panel.querySelector("#drawer-top-sync-btn"); if (btn && btn.tagName === "A") { btn.removeAttribute("href"); }
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "drawer-top-sync-btn";
        btn.style.cssText = "width:100%;background:linear-gradient(135deg,#082548 0%,#03A9F4 100%);color:#ffffff;border:2.5px solid #4FC3F7;padding:13px 14px;border-radius:12px;font-size:0.92rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin:2px 0 12px 0;box-shadow:0 6px 18px rgba(3,169,244,0.42);";
        btn.onclick = function(e) {
          if (e && e.preventDefault) e.preventDefault();
          if (e && e.stopPropagation) e.stopPropagation();
          if (typeof window.toggleLeftDrawer === "function") window.toggleLeftDrawer(false);
          const appDr = document.getElementById("app-drawer");
          if (appDr) appDr.classList.remove("open");
          if (typeof window.openDeviceSyncModal === "function") {
            window.openDeviceSyncModal();
          } else {
            window.location.href = "/app/?sync=1";
          }
          return false;
        };
      }

      // Ensure btn is placed RIGHT AFTER .drawer-brand-center (below the divider line!)
      if (brandBox && brandBox.parentNode) {
        if (brandBox.nextElementSibling !== btn) {
          brandBox.parentNode.insertBefore(btn, brandBox.nextElementSibling);
        }
      }
      var wantSpan = '<span>' + (SYNC_LABELS[curLang()] || SYNC_LABELS.en) + '</span>'; if (btn.innerHTML !== wantSpan) { btn.innerHTML = wantSpan; }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureLeftDrawerAndTopButton);
  } else {
    ensureLeftDrawerAndTopButton();
  }
  setInterval(ensureLeftDrawerAndTopButton, 1200);
})();
} catch (_gatBlkErr_08) {
  console.error('[GAT Block 08 Runtime Boundary Caught Error]:', _gatBlkErr_08);
}


/* ==================== [GAT ISOLATED BLOCK 09 (L2342..L2523)] ==================== */
try {
// === 3-BUTTON HOMEPAGE TRACK DIAGNOSTIC FUNNEL (100% 6-LANGUAGE NATIVE) ===
(function initThreeButtonTrackFunnel() {
  const STEP_PILLS_I18N = {
    en: ["1. Choose Track", "2. Your Situation", "3. Action Plan"],
    he: ["1. בחירת מסלול", "2. המצב שלכם", "3. תוכנית פעולה"],
    fr: ["1. Choisir Parcours", "2. Votre Situation", "3. Plan d'Action"],
    es: ["1. Elegir Vía", "2. Tu Situación", "3. Plan de Acción"],
    de: ["1. Track Wählen", "2. Ihre Situation", "3. Aktionsplan"],
    ru: ["1. Выбор трека", "2. Ваша ситуация", "3. План действий"]
  };

  function getFunnelLang() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    const pack = window.GAT_6LANG_PACK || {};
    if (pack[pathLang]) return pathLang;
    const activeL = String(window.gatLang || window.appLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    if (pack[activeL]) return activeL;
    return "en";
  }

  function updateStepPills(activeStep) {
    const l = getFunnelLang();
    const pills = STEP_PILLS_I18N[l] || STEP_PILLS_I18N.en;
    const bar = document.getElementById("gat-3track-step-pills");
    if (!bar) return;
    bar.innerHTML = pills.map(function(lbl, idx) {
      const stepNum = idx + 1;
      const isCurrent = stepNum === activeStep;
      const isDone = stepNum < activeStep;
      const bg = isCurrent
        ? "linear-gradient(135deg,#082548 0%,#0288D1 100%)"
        : (isDone ? "#e0f2fe" : "#f1f5f9");
      const col = isCurrent ? "#ffffff" : (isDone ? "#0369a1" : "#64748b");
      const bdr = isCurrent ? "1.5px solid #03A9F4" : (isDone ? "1px solid #38bdf8" : "1px solid #cbd5e1");
      return '<div style="background:' + bg + ';color:' + col + ';border:' + bdr + ';border-radius:999px;padding:6px 8px;font-size:0.73rem;font-weight:900;text-align:center;">' + (isDone ? "✓ " : "") + lbl + '</div>';
    }).join("");
  }

  function highlightActiveTrackBtn(n) {
    [1, 2, 3].forEach(function(idx) {
      const btn = document.getElementById("gat-track-btn-" + idx);
      if (!btn) return;
      if (idx === n) {
        btn.style.background = "linear-gradient(135deg,#0288D1 0%,#03A9F4 100%)";
        btn.style.borderColor = "#fde047";
        btn.style.boxShadow = "0 0 0 3px rgba(253,224,71,0.45), 0 8px 20px rgba(3,169,244,0.4)";
      } else {
        btn.style.background = "linear-gradient(135deg,#082548 0%,#03A9F4 100%)";
        btn.style.borderColor = "#4FC3F7";
        btn.style.boxShadow = "0 6px 16px rgba(3,169,244,0.22)";
      }
    });
  }

  window.selectGatMainTrack = function(n, skipScroll) {
    window._gatActiveFunnelTrack = n;
    window._gatActiveFunnelRes = null;
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {};
    const L = pack[l] || pack.en;
    const box = document.getElementById("gat-3track-diag-box");
    if (!box || !L) return;

    updateStepPills(2);
    highlightActiveTrackBtn(n);

    const titleStr = n === 1 ? L.q1_t : (n === 2 ? L.q2_t : L.q3_t);
    const listArr = n === 1 ? L.q1_opts : (n === 2 ? L.q2_opts : L.q3_opts);
    box.innerHTML =
      '<div id="gat-3track-step1-panel" style="background:#f0f9ff;border:2.5px solid #0288D1;border-radius:16px;padding:15px;margin-top:12px;box-shadow:0 10px 26px rgba(2,136,209,0.18);">' +
        '<div style="font-size:0.95rem;font-weight:900;color:#082548;margin-bottom:10px;">👇 ' + titleStr + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          listArr.map(function(x) {
            return '<button type="button" onclick="window.showGatDiagResult(\'' + x[1] + '\')" style="width:100%;background:#ffffff;color:#082548;border:2px solid #38bdf8;border-radius:12px;padding:12px 14px;font-size:0.86rem;font-weight:850;text-align:start;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 2px 8px rgba(8,37,72,0.06);"><span>' + x[0] + '</span><span style="color:#0288D1;font-weight:900;">❯</span></button>';
          }).join("") +
        '</div>' +
      '</div>';

    if (!skipScroll) {
      setTimeout(function() {
        try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
      }, 40);
    }
  };

  window.showGatDiagResult = function(k, skipScroll) {
    window._gatActiveFunnelRes = k;
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {};
    const L = pack[l] || pack.en;
    const r = L && L.res ? L.res[k] : null;
    const box = document.getElementById("gat-3track-diag-box");
    if (!r || !box) return;

    updateStepPills(3);

    box.innerHTML =
      '<div id="gat-3track-step2-panel" style="background:#082548;color:#fff;border:2.5px solid #03A9F4;border-radius:18px;padding:16px;margin-top:12px;box-shadow:0 14px 32px rgba(8,37,72,0.32);">' +
        '<div style="display:inline-block;background:rgba(3,169,244,0.22);border:1px solid #4FC3F7;color:#81D4FA;font-size:0.68rem;font-weight:900;padding:4px 10px;border-radius:999px;margin-bottom:8px;">' + r[0] + '</div>' +
        '<h3 style="font-size:1.04rem;font-weight:900;color:#fff;margin:0 0 8px 0;">' + r[1] + '</h3>' +
        '<p style="font-size:0.84rem;color:#e2e8f0;line-height:1.48;margin:0 0 12px 0;">' + r[2] + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          r[3].map(function(s) {
            return '<button type="button" onclick="window.runGatPlaybookStep(\'' + s[1] + '\')" style="width:100%;background:linear-gradient(135deg,#0288D1 0%,#03A9F4 100%);color:#fff;border:1.5px solid #81D4FA;border-radius:11px;padding:11px 13px;font-size:0.84rem;font-weight:900;text-align:start;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;"><span>' + s[0] + '</span><span>→</span></button>';
          }).join("") +
        '</div>' +
      '</div>';

    if (!skipScroll) {
      setTimeout(function() {
        try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
      }, 40);
    }
  };

  window.runGatPlaybookStep = function(act) {
    const p = String(act || "").split(":"), k = p[0], v = p[1] || "";
    if (k === "obs" && typeof window.openObstacle === "function") window.openObstacle(Number(v));
    else if (k === "term" && typeof window.openTerm === "function") window.openTerm(v);
    else if (k === "tab" && typeof window.switchTab === "function") window.switchTab(Number(v));
    else if (k === "app") {
      const m = v.split("|");
      const modKey = encodeURIComponent(m[0] || "hebrew-engine");
      window.location.href = "/app/?module=" + modKey + "&mod=" + modKey + (m[1] ? "&form=" + encodeURIComponent(m[1]) : "");
    }
  };

  window.syncFunnelAndCatHeadersI18n = function() {
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {};
    const u = pack[l] || pack.en;
    if (!u) return;

    const c1 = document.getElementById("gat-cat-hdr-1");
    if (c1) c1.innerHTML = '<span>' + u.cat1 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';
    const c2 = document.getElementById("gat-cat-hdr-2");
    if (c2) c2.innerHTML = '<span>' + u.cat2 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';
    const c3 = document.getElementById("gat-cat-hdr-3");
    if (c3) c3.innerHTML = '<span>' + u.cat3 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';

    const sec = document.getElementById("gat-3track-funnel-card");
    if (sec) {
      const bCss = "width:100%;background:linear-gradient(135deg,#082548 0%,#03A9F4 100%);color:#fff;border:2.5px solid #4FC3F7;padding:13px 15px;border-radius:14px;font-size:0.92rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 6px 16px rgba(3,169,244,0.22);text-align:start;transition:all 0.15s ease;";
      sec.innerHTML =
        '<div id="gat-3track-step-pills" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px;"></div>' +
        '<div style="font-size:1.06rem;font-weight:900;color:#082548;margin-bottom:3px;">' + u.f_h + '</div>' +
        '<div style="font-size:0.81rem;color:#475569;font-weight:700;margin-bottom:10px;">' + u.f_s + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:9px;">' +
          '<button type="button" id="gat-track-btn-1" style="' + bCss + '" onclick="window.selectGatMainTrack(1)"><span>' + u.f_b1 + '</span><span>❯</span></button>' +
          '<button type="button" id="gat-track-btn-2" style="' + bCss + '" onclick="window.selectGatMainTrack(2)"><span>' + u.f_b2 + '</span><span>❯</span></button>' +
          '<button type="button" id="gat-track-btn-3" style="' + bCss + '" onclick="window.selectGatMainTrack(3)"><span>' + u.f_b3 + '</span><span>❯</span></button>' +
        '</div>' +
        '<div id="gat-3track-diag-box"></div>';

      updateStepPills(1);

      // Restore open state if the user had already tapped a track or playbook before applyLang finished!
      if (window._gatActiveFunnelTrack) {
        window.selectGatMainTrack(window._gatActiveFunnelTrack, true);
        if (window._gatActiveFunnelRes) {
          window.showGatDiagResult(window._gatActiveFunnelRes, true);
        }
      }
    }
  };

  function mount() {
    const v0 = document.getElementById("view-0");
    if (!v0) return;
    if (!document.getElementById("gat-3track-funnel-card")) {
      const em = v0.querySelector("[onclick*='go_bag']") || v0.children[1];
      if (!em) return;
      const sec = document.createElement("section");
      sec.id = "gat-3track-funnel-card"; sec.setAttribute("data-nosnippet", "");
      sec.style.cssText = "background:#fff;border:2.5px solid #03A9F4;border-radius:20px;padding:15px 14px;margin:8px 0 16px 0;box-shadow:0 12px 32px rgba(3,169,244,0.16);";
      em.insertAdjacentElement("afterend", sec);
    }
    window.syncFunnelAndCatHeadersI18n();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
} catch (_gatBlkErr_09) {
  console.error('[GAT Block 09 Runtime Boundary Caught Error]:', _gatBlkErr_09);
}


/* ==================== [GAT ISOLATED BLOCK 10 (L2524..L2550)] ==================== */
try {
// === TAP OUTSIDE DRAWER TO AUTO-CLOSE (MOBILE TOUCH + DESKTOP MOUSE) ===
(function initTapOutsideDrawerAutoClose() {
  function handleOutsideTap(e) {
    const t = e.target;
    if (!t) return;
    const leftBd = document.getElementById("left-drawer");
    const leftPn = document.getElementById("left-drawer-panel");
    const leftHd = document.getElementById("left-edge-handle"); const hamClicked = t.closest && t.closest(".hamburger-btn"); if (hamClicked) return;
    if (leftBd && leftBd.classList.contains("open")) {
      if (leftPn && !leftPn.contains(t) && (!leftHd || !leftHd.contains(t))) {
        if (typeof window.toggleLeftDrawer === "function") window.toggleLeftDrawer(false);
        else leftBd.classList.remove("open");
      }
    }
    const appBd = document.getElementById("app-drawer");
    if (appBd && appBd.classList.contains("open")) {
      const appPn = appBd.querySelector(".drawer-panel");
      const hamBtn = document.querySelector(".hamburger-btn");
      if (appPn && !appPn.contains(t) && (!hamBtn || !hamBtn.contains(t))) {
        if (typeof window.toggleDrawer === "function") window.toggleDrawer(false);
        else appBd.classList.remove("open");
      }
    }
  }
  document.addEventListener("pointerdown", handleOutsideTap, true);
})();
} catch (_gatBlkErr_10) {
  console.error('[GAT Block 10 Runtime Boundary Caught Error]:', _gatBlkErr_10);
}


/* ==================== [GAT ISOLATED BLOCK 11 (L2551..L2569)] ==================== */
try {
(function hookLanguageSwitchersForChat() {
  ["setLang", "setAppLang", "selectLangDirect", "applyLang"].forEach(function(fnName) {
    const orig = window[fnName];
    if (typeof orig === "function" && !orig._gatChatHooked) {
      const wrapped = function() {
        const r = orig.apply(this, arguments);
        setTimeout(function() {
          if (typeof window.refreshGatHelpdeskI18n === "function") window.refreshGatHelpdeskI18n(true);
          if (typeof window.syncFunnelAndCatHeadersI18n === "function") window.syncFunnelAndCatHeadersI18n(); if (typeof window.renderTabSpecificFaqs === "function") window.renderTabSpecificFaqs(); if (typeof window.renderUnifiedHamburgerDrawer === "function") window.renderUnifiedHamburgerDrawer();
        }, 60);
        return r;
      };
      wrapped._gatChatHooked = true;
      window[fnName] = wrapped;
    }
  });
})();
} catch (_gatBlkErr_11) {
  console.error('[GAT Block 11 Runtime Boundary Caught Error]:', _gatBlkErr_11);
}


/* ==================== [GAT ISOLATED BLOCK 12 (L2570..L2664)] ==================== */
try {
// === PERMANENT 1.0x SCALE LOCK + iOS KEYBOARD VISUAL-VIEWPORT GEOMETRY SYNC ===
(function initPermanentViewportAndKeyboardLock() {
  const VP_CONTENT = "width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover, interactive-widget=resizes-content";

  function lockViewportMeta() {
    let vp = document.querySelector('meta[name="viewport"]');
    if (!vp) {
      vp = document.createElement("meta");
      vp.name = "viewport";
      document.head.appendChild(vp);
    }
    if (!document.getElementById("gat-no-hscroll-style")) {
      const st = document.createElement("style");
      st.id = "gat-no-hscroll-style";
      st.textContent = "html, body { width: 100% !important; max-width: 100% !important; min-width: 0 !important; overflow-x: clip !important; overscroll-behavior-x: none !important; } *, *::before, *::after { box-sizing: border-box !important; touch-action: pan-y !important; } .app-viewport, .container, .view, section, details { max-width: 100% !important; overflow-x: clip !important; word-break: break-word; } #left-drawer, #app-drawer, .drawer-backdrop { position: fixed !important; inset: 0 !important; width: 100% !important; max-width: 100% !important; overflow: hidden !important; }";
      document.head.appendChild(st);
    }
    if (vp.getAttribute("content") !== VP_CONTENT) {
      vp.setAttribute("content", VP_CONTENT);
    }
  }
  lockViewportMeta();

  // Keep #gat-hd-drawer pinned inside the exact visible area above the iOS/Android keyboard
  function syncDrawerToVisualViewport() {
    const d = document.getElementById("gat-hd-drawer");
    if (!d || !d.classList.contains("open")) {
      if (d) {
        d.style.top = "";
        d.style.bottom = "";
        d.style.height = "";
      }
      return;
    }
    const vv = window.visualViewport;
    if (!vv) return;

    // Prevent iOS Safari from panning the document when keyboard opens
    if (window.scrollX !== 0) {
      window.scrollTo(0, window.scrollY || window.pageYOffset || 0);
    }

    const availH = Math.round(vv.height);
    const offsetTop = Math.round(vv.offsetTop);
    const isKeyboardOpen = availH < window.innerHeight - 80;

    if (isKeyboardOpen) {
      const targetH = Math.max(240, availH - 12);
      d.style.setProperty("top", (offsetTop + 6) + "px", "important");
      d.style.setProperty("bottom", "auto", "important");
      d.style.setProperty("height", targetH + "px", "important");
    } else {
      d.style.removeProperty("top");
      d.style.setProperty("bottom", "10px", "important");
      d.style.setProperty("height", "min(560px, calc(100dvh - 80px))", "important");
    }
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncDrawerToVisualViewport);
    window.visualViewport.addEventListener("scroll", syncDrawerToVisualViewport);
  }
  window.addEventListener("resize", syncDrawerToVisualViewport);

  document.addEventListener("focusin", function(e) {
    if (e.target && e.target.matches("input, textarea, select")) {
      lockViewportMeta();
      setTimeout(syncDrawerToVisualViewport, 50);
      setTimeout(syncDrawerToVisualViewport, 250);
    }
  });

  document.addEventListener("focusout", function() {
    lockViewportMeta();
    setTimeout(function() {
      if (window.scrollX !== 0) {
        window.scrollTo(0, window.scrollY || window.pageYOffset || 0);
      }
      syncDrawerToVisualViewport();
    }, 80);
  });

  // Block multi-touch pinch zoom & rapid double-tap zoom everywhere
  document.addEventListener("gesturestart", function(e) { e.preventDefault(); }, { passive: false });
  document.addEventListener("gesturechange", function(e) { e.preventDefault(); }, { passive: false });
  document.addEventListener("gestureend", function(e) { e.preventDefault(); }, { passive: false });
  document.addEventListener("touchmove", function(e) {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  // Double-tap zoom is already prevented via touch-action: pan-y in CSS without blocking button clicks
})();
} catch (_gatBlkErr_12) {
  console.error('[GAT Block 12 Runtime Boundary Caught Error]:', _gatBlkErr_12);
}


/* ==================== [GAT ISOLATED BLOCK 13 (L2665..L2837)] ==================== */
try {
// === IN-APP UNIVERSAL GUIDE MODAL & ANTI-DOOM-SCROLL SUB-TABS ===
(function initAppAntiDoomScrollAndModals() {
  const isInsideApp = window.location.pathname.indexOf("/app") === 0;
  if (!isInsideApp) return;

  try {
    const sp = new URLSearchParams(window.location.search);
    const qLang = (sp.get("lang") || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].indexOf(qLang) !== -1) {
      localStorage.setItem("gat_lang", qLang);
      window.appLang = qLang;
      if (typeof window.setAppLang === "function") {
        setTimeout(function() { window.setAppLang(qLang); }, 50);
      } else if (typeof window.setLang === "function") {
        setTimeout(function() { window.setLang(qLang); }, 50);
      }
    }
  } catch (e) {}

  let _appGuideCache = {};
  async function ensureLangDict(lang) {
    if (_appGuideCache[lang]) return _appGuideCache[lang];
    try {
      const r = await fetch("/i18n/" + lang + ".json?v=" + Date.now());
      _appGuideCache[lang] = await r.json();
      return _appGuideCache[lang];
    } catch (e) {
      return {};
    }
  }

  function ensureInAppSheetModal() {
    let sh = document.getElementById("gat-inapp-guide-sheet");
    if (sh) return sh;
    sh = document.createElement("div");
    sh.id = "gat-inapp-guide-sheet"; sh.setAttribute("data-nosnippet", "");
    sh.style.cssText = "position:fixed;inset:0;background:rgba(8,37,72,0.65);backdrop-filter:blur(3px);z-index:2147483644;display:none;align-items:flex-end;justify-content:center;padding:12px;";
    sh.onclick = function(e) { if (e.target === sh) sh.style.display = "none"; };
    sh.innerHTML = `
      <div style="background:#ffffff;width:100%;max-width:640px;max-height:84dvh;border-radius:20px;border:2.5px solid #03A9F4;box-shadow:0 24px 60px rgba(8,37,72,0.45);display:flex;flex-direction:column;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#082548 0%,#0b3b59 100%);color:#fff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span id="gat-ias-tag" style="font-size:0.74rem;font-weight:900;color:#4FC3F7;text-transform:uppercase;letter-spacing:0.03em;"></span>
          <button type="button" onclick="document.getElementById('gat-inapp-guide-sheet').style.display='none'" style="background:rgba(255,255,255,0.16);color:#fff;border:none;width:32px;height:32px;border-radius:8px;font-size:1rem;font-weight:900;cursor:pointer;">✕</button>
        </div>
        <div style="padding:18px 16px;overflow-y:auto;line-height:1.56;color:#1e293b;font-size:0.9rem;">
          <h3 id="gat-ias-title" style="font-size:1.15rem;font-weight:900;color:#082548;margin:0 0 10px 0;line-height:1.3;"></h3>
          <p id="gat-ias-body" style="margin:0 0 14px 0;color:#334155;"></p>
          <div style="background:#ffe4e6;border-left:4px solid #e11d48;padding:12px 14px;border-radius:10px;margin-bottom:12px;">
            <h4 id="gat-ias-bad-t" style="color:#9f1239;font-size:0.88rem;font-weight:900;margin:0 0 4px 0;"></h4>
            <div id="gat-ias-bad-b" style="color:#881337;font-size:0.84rem;"></div>
          </div>
          <div style="background:#e0f2fe;border-left:4px solid #0284c7;padding:12px 14px;border-radius:10px;">
            <h4 id="gat-ias-good-t" style="color:#075985;font-size:0.88rem;font-weight:900;margin:0 0 4px 0;"></h4>
            <div id="gat-ias-good-b" style="color:#0c4a6e;font-size:0.84rem;"></div>
          </div>
        </div>
        <div style="padding:12px 16px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span id="gat-ias-time" style="font-size:0.82rem;font-weight:800;color:#0284c7;"></span>
          <button type="button" onclick="document.getElementById('gat-inapp-guide-sheet').style.display='none'" style="background:#03A9F4;color:#fff;border:none;padding:9px 16px;border-radius:10px;font-weight:900;font-size:0.84rem;cursor:pointer;">✓ OK</button>
        </div>
      </div>
    `;
    document.body.appendChild(sh);
    return sh;
  }

  function renderInAppSheet(item) {
    if (!item) return;
    const sh = ensureInAppSheetModal();
    const l = String(window.appLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
    sh.dir = l === "he" ? "rtl" : "ltr";
    document.getElementById("gat-ias-tag").textContent = item.tag || "";
    document.getElementById("gat-ias-title").textContent = item.title || "";
    document.getElementById("gat-ias-body").textContent = item.body || "";
    document.getElementById("gat-ias-bad-t").textContent = item.badTitle || "";
    document.getElementById("gat-ias-bad-b").innerHTML = item.badText || "";
    document.getElementById("gat-ias-good-t").textContent = item.goodTitle || "";
    document.getElementById("gat-ias-good-b").innerHTML = item.goodText || "";
    document.getElementById("gat-ias-time").textContent = item.time || "";
    sh.style.display = "flex";
  }

  if (typeof window.openObstacle !== "function") {
    window.openObstacle = async function(idx) {
      const l = String(window.appLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
      const d = await ensureLangDict(l);
      const list = d._obstacles || [];
      if (list[idx]) renderInAppSheet(list[idx]);
    };
  }

  if (typeof window.openTerm !== "function") {
    window.openTerm = async function(key) {
      const l = String(window.appLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
      const d = await ensureLangDict(l);
      const terms = d._terms || {};
      if (terms[key]) renderInAppSheet(terms[key]);
    };
  }

  const SUBTAB_I18N = {
    en: ["📝 1. Fill 8 Forms", "📸 2. Snap Letter", "✈️ 3. 180d & Dossier"],
    he: ["📝 1. מילוי 8 טפסים", "📸 2. סריקת מכתב", "✈️ 3. 180 יום ותיק"],
    fr: ["📝 1. 8 Formulaires", "📸 2. Scanner Lettre", "✈️ 3. 180j & Dossier"],
    es: ["📝 1. 8 Formularios", "📸 2. Escanear Carta", "✈️ 3. 180d y Dossier"],
    de: ["📝 1. 8 Formulare", "📸 2. Brief scannen", "✈️ 3. 180T & Dossier"],
    ru: ["📝 1. 8 Анкет МВД", "📸 2. Скан письма", "✈️ 3. 180д и Досье"]
  };

  function setupHebrewEngineSubTabs() {
    const mod = document.getElementById("mod-hebrew-engine");
    if (!mod || document.getElementById("gat-he-subtabs")) return;
    const children = Array.from(mod.children);
    if (children.length < 3) return;

    const l = String(window.appLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
    const lbls = SUBTAB_I18N[l] || SUBTAB_I18N.en;

    const bar = document.createElement("div");
    bar.id = "gat-he-subtabs";
    bar.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#e2e8f0;padding:5px;border-radius:12px;margin:8px 0 14px 0;position:sticky;top:0;z-index:20;";
    const tabs = [
      { id: "forms", label: lbls[0] },
      { id: "scanner", label: lbls[1] },
      { id: "dossier", label: lbls[2] }
    ];
    bar.innerHTML = tabs.map(function(t, i) {
      return '<button type="button" data-he-sub="' + t.id + '" onclick="window.switchHebrewEngineSubTab(\'' + t.id + '\')" style="border:none;padding:9px 6px;border-radius:9px;font-size:0.76rem;font-weight:900;cursor:pointer;background:' + (i === 0 ? '#03A9F4' : 'transparent') + ';color:' + (i === 0 ? '#fff' : '#334155') + ';">' + t.label + '</button>';
    }).join("");

    mod.insertBefore(bar, children[1] || children[0]);

    window.switchHebrewEngineSubTab = function(subKey) {
      const curL = String(window.appLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
      const curLbls = SUBTAB_I18N[curL] || SUBTAB_I18N.en;
      const btns = bar.querySelectorAll("button[data-he-sub]");
      btns.forEach(function(b, idx) {
        const active = b.getAttribute("data-he-sub") === subKey;
        b.style.background = active ? "#03A9F4" : "transparent";
        b.style.color = active ? "#ffffff" : "#334155";
        if (curLbls[idx]) b.textContent = curLbls[idx];
      });

      const allSections = Array.from(mod.children).filter(function(el) {
        return el !== bar && !el.classList.contains("mod-head") && el.tagName !== "H1" && el.tagName !== "H2";
      });

      allSections.forEach(function(el) {
        const txt = (el.id + " " + el.className + " " + (el.innerHTML || "").slice(0, 400)).toLowerCase();
        const isFormFiller = txt.indexOf("piba") !== -1 || txt.indexOf("ash1") !== -1 || txt.indexOf("ash6") !== -1 || txt.indexOf("form-engine") !== -1;
        const isScanner = txt.indexOf("snap") !== -1 || txt.indexOf("camera") !== -1 || txt.indexOf("auditdoc") !== -1 || (txt.indexOf("file") !== -1 && txt.indexOf("upload") !== -1);
        if (subKey === "forms") {
          el.style.display = isFormFiller ? "" : "none";
        } else if (subKey === "scanner") {
          el.style.display = (isScanner && !isFormFiller) ? "" : "none";
        } else {
          el.style.display = (!isFormFiller && !isScanner) ? "" : "none";
        }
      });
      const anyVisible = allSections.some(function(el) { return el.style.display !== "none"; });
      if (!anyVisible) allSections.forEach(function(el) { el.style.display = ""; });
      };

    setTimeout(function() { window.switchHebrewEngineSubTab("forms"); }, 60);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupHebrewEngineSubTabs);
  } else {
    setupHebrewEngineSubTabs();
  }
})();
} catch (_gatBlkErr_13) {
  console.error('[GAT Block 13 Runtime Boundary Caught Error]:', _gatBlkErr_13);
}


/* ==================== [GAT ISOLATED BLOCK 14 (L2838..L2928)] ==================== */
try {
// === REAL HUMAN VISITOR & PAGE DWELL-TIME PULSE TRACKER (FIREBASE) ===
(function initFirebaseHumanVisitorPulse() {
  try {
    const ua = navigator.userAgent || "";
    if (navigator.webdriver || /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|headless|lighthouse|gtmetrix/i.test(ua)) {
      return;
    }
    let vid = localStorage.getItem("gat_human_vid");
    if (!vid) {
      vid = "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem("gat_human_vid", vid);
    }
    let sid = sessionStorage.getItem("gat_human_sid");
    if (!sid) {
      sid = "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
      sessionStorage.setItem("gat_human_sid", sid);
    }

    let unushedSec = 0;
    let totalPageSec = 0;
    let initialSent = false;

    function getActiveLang() {
      const p = (window.location.pathname.split("/")[1] || "").toLowerCase();
      if (["en","he","fr","es","de","ru"].indexOf(p) !== -1) return p;
      const l = String(window.appLang || window.gatLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
      return ["en","he","fr","es","de","ru"].indexOf(l) !== -1 ? l : "en";
    }

    function getCleanPath() {
      const p = window.location.pathname || "/";
      const sp = new URLSearchParams(window.location.search);
      const m = sp.get("module") || sp.get("mod") || "";
      return m ? (p + "?module=" + m) : p;
    }

    function sendPulse(deltaSec, isArrival) {
      if (!isArrival && deltaSec <= 0) return;
      const payload = JSON.stringify({
        ignoreAnalytics: (window.__isGatSafedFamilyDevice ? window.__isGatSafedFamilyDevice() : false), mode: "visitor_pulse",
        vid: vid,
        sid: sid,
        uid: window.gatUid || localStorage.getItem("gat_uid") || "",
        lang: getActiveLang(),
        path: getCleanPath(),
        deltaSec: deltaSec,
        totalPageSec: totalPageSec,
        isArrival: !!isArrival,
        tz: (Intl && Intl.DateTimeFormat) ? (Intl.DateTimeFormat().resolvedOptions().timeZone || "") : "",
        ref: document.referrer ? String(document.referrer).slice(0, 120) : "",
        screen: window.innerWidth + "x" + window.innerHeight
      });
      unushedSec = 0;
      fetch("/api/auditDoc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true
      }).catch(function() {});
    }

    function triggerInitialArrivalIfNeeded(secCredit) {
      if (initialSent) return;
      if (document.visibilityState === "visible") {
        initialSent = true;
        sendPulse(secCredit || 1, true);
      }
    }

    setTimeout(function() {
      triggerInitialArrivalIfNeeded(1);
    }, 900);

    setInterval(function() {
      if (document.visibilityState === "visible") {
        if (!initialSent) {
          triggerInitialArrivalIfNeeded(1);
          return;
        }
        unushedSec += 1;
        totalPageSec += 1;
        if (unushedSec >= 25) {
          sendPulse(unushedSec, false);
        }
      }
    }, 1000);

    document.addEventListener("visibilitychange", function() {
      if (document.visibilityState === "visible" && !initialSent) {
        triggerInitialArrivalIfNeeded(1);
      } else if (document.visibilityState === "hidden" && unushedSec > 0) {
        sendPulse(unushedSec, false);
      }
    });
    window.addEventListener("pagehide", function() {
      if (unushedSec > 0) sendPulse(unushedSec, false);
    });
  } catch (e) {}
})();
} catch (_gatBlkErr_14) {
  console.error('[GAT Block 14 Runtime Boundary Caught Error]:', _gatBlkErr_14);
}


/* ==================== [GAT ISOLATED BLOCK 15 (L2929..L3895)] ==================== */
try {
// === 6-LANGUAGE TAB-SPECIFIC FAQ & LEGAL FOOTER ENGINE ===
(function initTabSpecificMultilingualFaqs() {
  const TAB_FAQS = {
  "en": {
    "kicker_sub": "Statutory & Software Guide",
    "legal_title": "Statutory Legal-Tech & Rabbinic Command Center",
    "tos_t": "📜 Terms of Service & Disclaimer",
    "tos_b": "Giyur Aliyah Track provides statutory software automation, educational preparation vaults, and administrative routing. We are not a law firm or government agency; optional legal representation is provided strictly through independent licensed Israeli attorneys.",
    "ref_t": "💳 Digital Finality & No-Refund Policy",
    "ref_b": "Because digital passes immediately unlock proprietary PDF stampers, system credits, and full study vaults, ALL DIGITAL SOFTWARE SALES ARE FINAL AND NON-REFUNDABLE upon unlock (except for accidental duplicate billing). Human concierge placement fees are non-refundable once translation or professional matching begins (refundable only if we cannot match you in your region within 7 business days).",
    "priv_t": "🔒 Privacy & Zero-Leakage Data Security",
    "priv_b": "All form drafts and 2-phone couples rooms are encrypted and isolated to your personal WhatsApp UID. We never sell or share applicant data with third parties.",
    "tabs": {
      "0": {
        "h2": "❓ Platform, Pricing & Dual-Track FAQ",
        "items": [
          [
            "1. Why is a 15,000₪–40,000₪ lawyer retainer 'just the starting fee'—and how does Giyur Aliyah Track save you from hidden billing?",
            "Our self-serve digital engines stamp all 8 official Hebrew PIBA government forms (Ash/1, Ash/3, Ash/6, Ash/456, MR/14a, MR/14b, Nespach Alef, Security CV), decode Hebrew clerk letters via Smart Scan, train you on 700 Beit Din questions & 56 Shabbat Songs/Prayers, and sync couples on 300 separated-room questions."
          ],
          [
            "2. How does Modular Pricing work (90-Day Sprint vs. Lifetime)?",
            "Zero monthly subscriptions. Unlock only what fits your track: Statutory Hebrew Forms ($89 90-Day / $149 Lifetime), Beit Din 700-Q & 56 Songs Suite ($149 90-Day / $249 Lifetime, or sub-packs from $49), Spousal 300-Q 2-Phone Sync ($129 90-Day / $229 5-Yr Pass), or Full VIP Suites ($249–$649)."
          ],
          [
            "3. Are Human Concierge Services separate from software passes?",
            "Yes. Software passes unlock instant 24/7 digital tools. Optional human services—Red-Ribbon Notary ($249–$799), Vetted Sponsoring Rabbi ($349), Madrichat Kallah ($249), Couple Placement ($499), and 1-Hr Lawyer Branch Escort ($649–$799)—are booked via the Vetted Concierge Desk."
          ]
        ]
      },
      "1": {
        "h2": "❓ Track Rules & Misrad HaPanim Procedure FAQ",
        "items": [
          [
            "1. Why do Private Beit Din conversions (Gush Etzion / Bnei Brak) get blocked for marriage?",
            "The Chief Rabbinate only registers marriages with a State Conversion Certificate (Teudat Giyur from Nativ) or Chief Rabbinate validation (Ishur Giyur). If you have an Israeli partner, run Nohal 5.2.0008 Sec. ג.10 alongside Rabbanut conversion."
          ],
          [
            "2. What is the difference between Nohal 5.2.0008 (Married) and 5.2.0009 (Unmarried)?",
            "Married couples file Form Ash/6 (1 year on B/1 work visa + 4 years on A/5 temporary residency to citizenship). Unmarried common-law couples sign the 13-clause Nespach Alef affidavit before an Israeli lawyer (3 years on B/1 + 4 years on A/5)."
          ],
          [
            "3. What is the 24-Month Sal Klita cliff when making Aliyah inside Israel (Form Ash/456)?",
            "If you have spent more than 24 cumulative months in Israel during the 3 years prior to your Aliyah approval, Misrad HaKlita cancels the ~21,700₪ Sal Klita cash absorption basket."
          ]
        ]
      },
      "2": {
        "h2": "❓ Cost Breakdown, Notary & Wire Savings FAQ",
        "items": [
          [
            "1. Why do 25,000₪ law firm retainers still result in delayed files?",
            "Even if you hire an expensive lawyer, YOU still have to pull the 5 double-Apostilled homeland documents yourself, pass the 300-question separated-room clerk interview yourself, and answer the 700 Beit Din questions yourself."
          ],
          [
            "2. When is an Israeli Red-Ribbon Notary translation mandatory?",
            "Any homeland Birth Certificate, Police Check, Single Status Proof, or Marriage/Divorce Certificate not issued in Hebrew or English (or whenever a branch clerk demands Hebrew) must be sealed with a red ribbon by an Israeli Notary ($249–$799)."
          ],
          [
            "3. How do I transfer money to pay rent in ₪ before I have a Teudat Zehut?",
            "Israeli banks restrict tourist accounts. Using a licensed FX platform (like IsraTransfer) locks institutional exchange rates (saving ~2.5% over wire fees) and can wire NIS (₪) directly to your Israeli landlord."
          ]
        ]
      },
      "3": {
        "h2": "❓ Sponsoring Rabbi, Madrichat Kallah & Beit Din FAQ",
        "items": [
          [
            "1. Does my born-Jewish Israeli spouse also have to attend classes?",
            "Yes! Under Beit Din rules and Nohal 5.2.0008 Sec. ג.10, when a conversion candidate lives with a partner, BOTH partners must study with the Sponsoring Rabbi and Madrichat Kallah and keep Shabbat & Kashrut together."
          ],
          [
            "2. What letters are required to open a Beit Din file or pass Va'adat Charigim?",
            "You need an official Hebrew recommendation letter from a Rabbanut-recognized Sponsoring Rabbi (Rav Melaveh), a Host Family (Mishpacha Melavah) letter, and 5–8+ community letters confirming 9+ months of Shabbat attendance."
          ],
          [
            "3. What is tested at the final Ma'amad Beit Din tribunal?",
            "The 3 Dayanim test your sincere observance of Shabbat (39 Melachot, Muktzeh, Kiddush, Havdalah), Kashrut, Taharat HaMishpacha, Holidays, and ask you to recite Shema, Asher Yatzar, and daily Brachot from memory."
          ]
        ]
      },
      "4": {
        "h2": "❓ 180-Day Apostille Clock & 8 PIBA Forms FAQ",
        "items": [
          [
            "1. Which documents expire after 180 days (6 months)?",
            "Misrad HaPanim strictly enforces a 180-day freshness limit on foreign Police Clearances (FBI, ACRO, RCMP, etc.) and Single Status Proofs (Tamtzit Rishum / Celibacy Affidavit) from the date of issuance."
          ],
          [
            "2. What is the '3-Bucket' Police Check rule?",
            "Clerks require apostilled federal/national police checks from: (1) every country of citizenship, (2) your country of birth, and (3) any country where you resided for 12+ months after age 18."
          ],
          [
            "3. Why must PIBA forms (Ash/1, Ash/3, Ash/6, Ash/456) be stamped in Hebrew?",
            "Misrad HaPanim branch clerks reject handwritten Latin-script forms. Our stamper engine maps your inputs in 6 languages into pixel-accurate Hebrew PDFs alongside a Red-X Signing Guide."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  },
  "he": {
    "kicker_sub": "מדריך נוהלי משרד הפנים ובית הדין",
    "legal_title": "מרכז שליטה משפטי-טכנולוגי לגיור, עלייה והליך מדורג",
    "tos_t": "📜 תנאי שימוש והבהרה משפטית",
    "tos_b": "Giyur Aliyah Track מספקת אוטומציה למילוי טפסים רשמיים, מאגרי הכנה לבית הדין ולשימוע זוגי, והכוונה פרוצדורלית. הפלטפורמה אינה משרד עורכי דין; ליווי משפטי אופציונלי ניתן על ידי עורכי דין ונוטריונים ישראלים מורשים בלבד.",
    "ref_t": "💳 מדיניות סופיות עסקה דיגיטלית (ללא החזרים)",
    "ref_b": "מאחר שפתיחת הגישה חושפת באופן מיידי את מחוללי הטפסים בעברית, קרדיטים של AI ומאגרי השאלות המלאים, כל רכישות התוכנה הדיגיטליות הן סופיות ואינן ניתנות להחזר כספי לאחר הפתיחה.",
    "priv_t": "🔒 פרטיות ואבטחת מידע (Zero-Leakage)",
    "priv_b": "כל טיוטות הטפסים וחדרי הסנכרון הזוגיים מוצפנים ומבודדים למזהה הוואטסאפ האישי שלך. איננו מוכרים או משתפים מידע עם צדדים שלישיים.",
    "tabs": {
      "0": {
        "h2": "❓ שאלות נפוצות: תמחור מודולרי וחיסכון בשכר טרחה",
        "items": [
          [
            "1. מדוע שכר טרחה של 15,000₪–40,000₪ לעו״ד הוא רק 'נקודת ההתחלה'—ואיך המערכת חוסכת זאת?",
            "המנועים הדיגיטליים שלנו ממלאים בעברית תקנית את כל 8 טפסי רשות האוכלוסין (אש/1, אש/3, אש/6, אש/456, מר/14א, מר/14ב, נספח א׳, קורות חיים), מפענחים דרישות מסמכים ב-AI, ומאמנים אתכם על 700 שאלות בית הדין ו-300 שאלות השימוע הזוגי."
          ],
          [
            "2. איך עובד התמחור המודולרי (90 יום מול גישה לכל החיים)?",
            "ללא מנויים חודשיים מתחדשים. פותחים רק את המנוע הדרוש למסלול שלכם: טפסים ומפענח מכתבים ($89 ל-90 יום / $149 לכל החיים), חבילת 700 שאלות בית דין ו-56 שירים ($149 / $249), או סנכרון 300 שאלות זוגיות ($129 / $229)."
          ],
          [
            "3. האם שירותי הקונסיירז׳ האנושיים נפרדים מרישיונות התוכנה?",
            "כן. רישיונות התוכנה פותחים גישה מיידית 24/7 לכלים הדיגיטליים. שירותים אנושיים—תרגום נוטריוני בסרט אדום ($249–$799), רב מלווה ($349), מדריכת כלה ($249), וליווי עו״ד לסניף ($649–$799)—מוזמנים בנפרד."
          ]
        ]
      },
      "1": {
        "h2": "❓ שאלות נפוצות: נהלי משרד הפנים (5.2.0008 / 5.2.0009) וגיור",
        "items": [
          [
            "1. מדוע גיור פרטי (גוש עציון / בני ברק) נחסם ברישום נישואין ברבנות?",
            "הרבנות הראשית רושמת לנישואין רק בעלי תעודת גיור ממלכתית (נתיב) או אישור גיור מהרבנות הראשית. לבני זוג של אזרחים ישראלים מומלץ לשלב הליך מדורג (נוהל 5.2.0008 סעיף ג.10) במקביל לגיור ממלכתי."
          ],
          [
            "2. מה ההבדל בין נוהל 5.2.0008 (נשואים) לנוהל 5.2.0009 (ידועים בציבור)?",
            "זוגות נשואים מגישים טופס אש/6 (שנה ב/1 + 4 שנים א/5 עד אזרחות). ידועים בציבור חותמים על נספח א׳ (13 סעיפים) בפני עו״ד (3 שנים ב/1 + 4 שנים א/5)."
          ],
          [
            "3. מהי מלכודת 24 החודשים של סל קליטה בעלייה מתוך הארץ (טופס אש/456)?",
            "מי ששהה בישראל מעל 24 חודשים במצטבר ב-3 השנים שקדמו לאישור העלייה מאבד את הזכאות למענק סל קליטה כספי (~21,700₪) ממשרד הקליטה."
          ]
        ]
      },
      "2": {
        "h2": "❓ שאלות נפוצות: עלויות, נוטריון בסרט אדום והעברות מט״ח",
        "items": [
          [
            "1. מדוע תיקים מתעכבים גם אחרי תשלום של 25,000₪ לעורך דין?",
            "גם עם עורך דין יקר, אתם אלו שחייבים להשיג את 5 תעודות המקור עם אפוסטיל כפול, לעבור בעצמכם את השימוע הזוגי הנפרד (300 שאלות) ולענות בעצמכם לדייני בית הדין (700 שאלות)."
          ],
          [
            "2. מתי חובה להציג תרגום נוטריוני ישראלי בסרט אדום?",
            "כל תעודת לידה, תעודת יושר, תמצית רישום או תעודת נישואין/גירושין שאינה בעברית או באנגלית חייבת בחותמת סרט אדום של נוטריון ישראלי ($249–$799)."
          ],
          [
            "3. איך מעבירים כסף לתשלום שכר דירה בשקלים לפני קבלת תעודת זהות?",
            "בנקים בישראל מגבילים חשבונות תייר. שימוש בפלטפורמת מט״ח מורשית (כגון IsraTransfer) חוסך כ-2.5% בעמלות המרה ומאפשר העברת שקלים ישירות לבעל הדירה."
          ]
        ]
      },
      "3": {
        "h2": "❓ שאלות נפוצות: רב מלווה, מדריכת כלה ומעמד בית הדין",
        "items": [
          [
            "1. האם גם בן/בת הזוג הישראלי (יהודי מלידה) חייב להשתתף בלימודים?",
            "כן! לפי כללי בית הדין ונוהל 5.2.0008 סעיף ג.10, כאשר מתגייר חי עם בן/בת זוג, שני בני הזוג חייבים ללמוד יחד עם הרב המלווה ומדריכת הכלה ולשמור שבת וכשרות יחד."
          ],
          [
            "2. אילו מכתבי המלצה נדרשים לפתיחת תיק גיור או לוועדת חריגים?",
            "נדרש מכתב רשמי בעברית מרב מלווה מוכר, מכתב ממשפחה מארחת (משפחה מלווה), ו-5–8 מכתבי המלצה מחברי קהילה ובית כנסת עם מספרי ת״ז (9 ספרות)."
          ],
          [
            "3. מה שואלים במעמד בית הדין הסופי (3 דיינים)?",
            "הדיינים בוחנים שמירת שבת (ל״ט מלאכות, מוקצה, קידוש, הבדלה), כשרות, טהרת המשפחה, חגים, ומבקשים לדקלם בעל-פה שמע ישראל, אשר יצר וברכות השחר."
          ]
        ]
      },
      "4": {
        "h2": "❓ שאלות נפוצות: שעון 180 יום לאפוסטיל ו-8 טפסי משרד הפנים",
        "items": [
          [
            "1. אילו מסמכים פגים תוקף אחרי 180 יום (6 חודשים)?",
            "משרד הפנים אוכף תוקף מקסימלי של 180 יום מיום ההנפקה על תעודות יושר מהמולדת (FBI, ACRO וכו׳) ועל תעודות רווקות / תמצית רישום."
          ],
          [
            "2. מהו כלל ׳3 הסלים׳ לתעודת יושר?",
            "הפקידים דורשים תעודת יושר פדרלית עם אפוסטיל מ-(1) כל מדינת אזרחות, (2) מדינת הלידה, ו-(3) כל מדינה שבה התגוררתם 12+ חודשים מגיל 18."
          ],
          [
            "3. מדוע חובה להגיש את טפסי אש/1, אש/3, אש/6 ואש/456 מודפסים בעברית?",
            "פקידי רשות האוכלוסין דוחים טפסים הממולאים באותיות לטיניות. מנוע ההחתמה שלנו ממיר את הנתונים שלכם מ-6 שפות לקובץ PDF רשמי בעברית עם מדריך חתימות מסומן."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  },
  "fr": {
    "kicker_sub": "Guide Statutaire & Logiciel (Misrad HaPanim & Beit Din)",
    "legal_title": "Centre de Commande Legal-Tech & Rabbinique",
    "tos_t": "📜 Conditions d'Utilisation & Clause de Non-Responsabilité",
    "tos_b": "Giyur Aliyah Track fournit une automatisation logicielle des formulaires PIBA, des coffres de préparation au Beit Din et un routage procédural. Nous ne sommes pas un cabinet d'avocats ; l'assistance juridique optionnelle est assurée par des avocats et notaires israéliens agréés.",
    "ref_t": "💳 Politique de Finalité Numérique & Non-Remboursement",
    "ref_b": "L'activation donnant un accès immédiat aux générateurs PDF hébreux, aux crédits IA et aux 700/300 questions, TOUTES LES VENTES LOGICIELLES SONT DÉFINITIVES ET NON REMBOURSABLES dès le déverrouillage.",
    "priv_t": "🔒 Confidentialité & Sécurité Zéro-Fuite",
    "priv_b": "Tous vos brouillons de formulaires et salles de synchronisation à 2 téléphones sont chiffrés et isolés sur votre identifiant WhatsApp personnel.",
    "tabs": {
      "0": {
        "h2": "❓ FAQ : Tarification Modulaire & Économies d'Avocat",
        "items": [
          [
            "1. Pourquoi un forfait d'avocat de 15 000₪–40 000₪ n'est-il qu'un tarif de départ ?",
            "Nos moteurs numériques remplissent en hébreu les 8 formulaires officiels du Misrad HaPanim (Ash/1, Ash/3, Ash/6, Ash/456, MR/14a, MR/14b, Nespach Alef, CV Nativ), traduisent les lettres de rejet par IA Vision et vous entraînent aux 700 questions du Beit Din et aux 300 questions de couple."
          ],
          [
            "2. Comment fonctionne la tarification modulaire (Pass 90 Jours vs Accès à Vie) ?",
            "Aucun abonnement mensuel. Débloquez uniquement votre module : Formulaires Hébreux ($89 90j / $149 à vie), Suite Beit Din 700-Q & 56 Chants ($149 90j / $249 à vie), Synchronisation Couple 300-Q ($129 90j / $229 5 ans) ou Suites VIP ($249–$649)."
          ],
          [
            "3. Les services humains de conciergerie sont-ils séparés des pass logiciels ?",
            "Oui. Les pass logiciels débloquent les outils numériques 24/7. Les services humains (Notaire Ruban Rouge $249–$799, Rabbin Accompagnateur $349, Madrichat Kallah $249, Avocat au guichet $649–$799) se réservent à la carte."
          ]
        ]
      },
      "1": {
        "h2": "❓ FAQ : Règles Misrad HaPanim (Nohal 5.2.0008) & Conversion",
        "items": [
          [
            "1. Pourquoi les conversions privées (Gush Etzion / Bnei Brak) bloquent-elles le mariage au Rabbinat ?",
            "Le Grand Rabbinat n'enregistre les mariages qu'avec un certificat d'État (Teudat Giyur de Nativ) ou un Ishur Giyur. Si votre conjoint est israélien, menez la procédure Nohal 5.2.0008 Sec. ג.10 en parallèle."
          ],
          [
            "2. Quelle est la différence entre Nohal 5.2.0008 (Mariés) et 5.2.0009 (Concubins) ?",
            "Les couples mariés déposent le formulaire Ash/6 (1 an en visa B/1 + 4 ans en résidence A/5). Les couples non mariés signent la déclaration Nespach Alef à 13 clauses devant avocat (3 ans en B/1 + 4 ans en A/5)."
          ],
          [
            "3. Qu'est-ce que le piège des 24 mois pour le Sal Klita (Formulaire Ash/456) ?",
            "Si vous avez séjourné plus de 24 mois cumulés en Israël au cours des 3 années précédant votre Aliyah interne, le Misrad HaKlita annule le panier d'intégration (~21 700₪)."
          ]
        ]
      },
      "2": {
        "h2": "❓ FAQ : Frais de Dossier, Notaire Ruban Rouge & Transferts NIS (₪)",
        "items": [
          [
            "1. Pourquoi les dossiers prennent-ils du retard même avec un avocat à 25 000₪ ?",
            "Même avec un avocat, VOUS devez obtenir vous-même les 5 actes apostillés, réussir l'interrogatoire séparé de 300 questions et répondre aux 700 questions des juges du Beit Din."
          ],
          [
            "2. Quand la traduction par Notaire Israélien au Ruban Rouge est-elle obligatoire ?",
            "Tout acte de naissance, casier judiciaire (Bulletin n°3), certificat de célibat ou acte de mariage en français doit être traduit en hébreu et scellé au ruban rouge par un notaire israélien ($249–$799)."
          ],
          [
            "3. Comment payer un loyer en shekels (₪) avant d'avoir une Teudat Zehut ?",
            "Les banques israéliennes bloquent l'ouverture de compte aux touristes. Une plateforme agréée comme IsraTransfer verrouille le taux interbancaire (économisant ~2,5%) et vire des shekels directement à votre propriétaire."
          ]
        ]
      },
      "3": {
        "h2": "❓ FAQ : Rabbin Accompagnateur, Madrichat Kallah & Tribunal Beit Din",
        "items": [
          [
            "1. Mon conjoint israélien (juif de naissance) doit-il aussi suivre les cours ?",
            "Oui ! Selon le Beit Din et le Nohal 5.2.0008 Sec. ג.10, les deux partenaires doivent étudier avec le Rabbin et la Madrichat Kallah et pratiquer le Chabbat et la Cacherout ensemble."
          ],
          [
            "2. Quelles lettres faut-il pour ouvrir un dossier Beit Din ou Va'adat Charigim ?",
            "Il faut une lettre hébraïque d'un Rabbin Accompagnateur reconnu (Rav Melaveh), d'une famille d'accueil (Mishpacha Melavah) et 5 à 8+ lettres de membres de la synagogue avec leur numéro de Teudat Zehut à 9 chiffres."
          ],
          [
            "3. Sur quoi porte l'examen final devant les 3 Dayanim (Ma'amad Beit Din) ?",
            "Les 3 juges testent le Chabbat (39 Melachot, Mouktzeh, Kiddouch, Havdalah), la Cacherout, Taharat HaMishpacha, les fêtes, et demandent de réciter par cœur le Chema, Acher Yatzar et les Brachot du matin."
          ]
        ]
      },
      "4": {
        "h2": "❓ FAQ : Horloge Apostille de 180 Jours & 8 Formulaires PIBA en Hébreu",
        "items": [
          [
            "1. Quels documents expirent au bout de 180 jours (6 mois) ?",
            "Le Misrad HaPanim applique une validité stricte de 180 jours sur les casiers judiciaires étrangers et les certificats de célibat / non-remariage à compter de leur date d'émission."
          ],
          [
            "2. Qu'est-ce que la règle des « 3 Paniers » pour le casier judiciaire ?",
            "Les agents exigent un casier judiciaire apostillé de : (1) chaque pays de nationalité, (2) votre pays de naissance, et (3) tout pays où vous avez résidé 12+ mois après 18 ans."
          ],
          [
            "3. Pourquoi les formulaires PIBA (Ash/1, Ash/3, Ash/6, Ash/456) doivent-ils être imprimés en hébreu ?",
            "Les guichets du Misrad HaPanim rejettent les formulaires remplis en alphabet latin. Notre moteur saisit vos réponses en français et génère le PDF officiel en hébreu avec un guide de signature."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  },
  "es": {
    "kicker_sub": "Guía Estatutaria y de Software (Misrad HaPanim y Beit Din)",
    "legal_title": "Centro de Comando Legal-Tech y Rabínico",
    "tos_t": "📜 Términos de Servicio y Aviso Legal",
    "tos_b": "Giyur Aliyah Track proporciona automatización de formularios oficiales PIBA, bóvedas de preparación para el Beit Din y orientación procesal. No somos un bufete de abogados; la representación legal opcional es brindada exclusivamente por abogados y notarios israelíes colegiados.",
    "ref_t": "💳 Política de Finalidad Digital y No Reembolso",
    "ref_b": "Dado que los pases digitales desbloquean instantáneamente los selladores PDF en hebreo, créditos de IA y las 700/300 preguntas, TODAS LAS VENTAS DE SOFTWARE DIGITAL SON FINALES Y NO REEMBOLSABLES tras su activación.",
    "priv_t": "🔒 Privacidad y Seguridad de Datos Cero-Fugas",
    "priv_b": "Todos los borradores de formularios y salas de sincronización de 2 teléfonos están cifrados y aislados en su UID personal de WhatsApp.",
    "tabs": {
      "0": {
        "h2": "❓ FAQ: Precios Modulares y Ahorro en Honorarios de Abogados",
        "items": [
          [
            "1. ¿Por qué un anticipo de abogado de 15.000₪–40.000₪ es solo el 'precio inicial'?",
            "Nuestros motores digitales rellenan en hebreo los 8 formularios oficiales de PIBA (Ash/1, Ash/3, Ash/6, Ash/456, MR/14a, MR/14b, Nespaj Alef, CV Nativ), traducen cartas de rechazo con IA y le entrenan en las 700 preguntas del Beit Din y las 300 preguntas de pareja."
          ],
          [
            "2. ¿Cómo funcionan los Precios Modulares (Pase de 90 Días vs. Acceso de por Vida)?",
            "Cero suscripciones mensuales. Desbloquee solo lo que necesita: Formularios Hebreos ($89 90d / $149 Vitalicio), Suite Beit Din 700-Q y 56 Canciones ($149 90d / $249 Vitalicio), Sincronización de Parejas 300-Q ($129 90d / $229 5 años) o Suites VIP ($249–$649)."
          ],
          [
            "3. ¿Los Servicios Humanos de Concierge son independientes de los pases de software?",
            "Sí. Los pases de software desbloquean herramientas digitales 24/7. Los servicios humanos (Notario Cinta Roja $249–$799, Rabino Patrocinador $349, Madrijat Kalá $249, Abogado acompañante $649–$799) se reservan por separado."
          ]
        ]
      },
      "1": {
        "h2": "❓ FAQ: Reglas de Misrad HaPanim (Nohal 5.2.0008) y Conversión",
        "items": [
          [
            "1. ¿Por qué las conversiones privadas (Gush Etzion / Bnei Brak) se bloquean para el matrimonio?",
            "El Gran Rabinato solo registra matrimonios con Certificado Estatal (Teudat Giyur de Nativ) o Ishur Giyur. Si tiene pareja israelí, tramite el Nohal 5.2.0008 Sec. ג.10 en paralelo."
          ],
          [
            "2. ¿Cuál es la diferencia entre Nohal 5.2.0008 (Casados) y 5.2.0009 (Parejas de Hecho)?",
            "Las parejas casadas presentan el Formulario Ash/6 (1 año con visa B/1 + 4 años en residencia A/5). Las parejas no casadas firman la declaración Nespaj Alef de 13 cláusulas ante abogado (3 años en B/1 + 4 años en A/5)."
          ],
          [
            "3. ¿Qué es el límite de 24 meses de Sal Klita al hacer Aliyá dentro de Israel (Ash/456)?",
            "Si ha permanecido más de 24 meses acumulados en Israel durante los 3 años previos a la aprobación de su Aliyá, Misrad HaKlita cancela la cesta económica Sal Klita (~21.700₪)."
          ]
        ]
      },
      "2": {
        "h2": "❓ FAQ: Desglose de Costos, Notario Cinta Roja y Transferencias en ₪",
        "items": [
          [
            "1. ¿Por qué se retrasan los expedientes incluso pagando 25.000₪ a un bufete?",
            "Incluso con un abogado costoso, USTED mismo debe apostillar los 5 documentos de origen, aprobar el interrogatorio en salas separadas de 300 preguntas y responder a las 700 preguntas del Beit Din."
          ],
          [
            "2. ¿Cuándo es obligatoria la traducción por Notario Israelí con Cinta Roja?",
            "Toda partida de nacimiento, antecedentes penales, fe de soltería o acta de matrimonio/divorcio en español debe ser traducida al hebreo y sellada con cinta roja por un notario israelí ($249–$799)."
          ],
          [
            "3. ¿Cómo transfiero dinero para pagar el alquiler en shekels (₪) sin Teudat Zehut?",
            "Los bancos israelíes restringen cuentas de turistas. Usar una plataforma autorizada como IsraTransfer fija tipos de cambio institucionales (ahorrando ~2,5%) y envía NIS (₪) directamente a su arrendador."
          ]
        ]
      },
      "3": {
        "h2": "❓ FAQ: Rabino Patrocinador, Madrijat Kalá y Tribunal Beit Din",
        "items": [
          [
            "1. ¿Mi pareja israelí (judío de nacimiento) también debe asistir a clases?",
            "¡Sí! Bajo las reglas del Beit Din y el Nohal 5.2.0008 Sec. ג.10, ambos miembros de la pareja deben estudiar con el Rabino y la Madrijat Kalá y guardar Shabat y Kashrut juntos."
          ],
          [
            "2. ¿Qué cartas se requieren para abrir un expediente en el Beit Din o Va'adat Jariguim?",
            "Necesita una carta en hebreo de un Rabino Patrocinador reconocido (Rav Melavé), carta de Familia Anfitriona y 5–8+ cartas comunitarias con número de Teudat Zehut de 9 dígitos."
          ],
          [
            "3. ¿Qué evalúan los 3 jueces en el tribunal final Ma'amad Beit Din?",
            "Los 3 Dayanim evalúan Shabat (39 Melajot, Muktzé, Kidush, Havdalá), Kashrut, Taharat HaMishpajá, festividades, y piden recitar de memoria Shemá Yisrael, Asher Yatzar y bendiciones matutinas."
          ]
        ]
      },
      "4": {
        "h2": "❓ FAQ: Reloj de Apostilla de 180 Días y 8 Formularios PIBA en Hebreo",
        "items": [
          [
            "1. ¿Qué documentos caducan a los 180 días (6 meses)?",
            "Misrad HaPanim aplica un límite estricto de 180 días desde su emisión a los Certificados de Antecedentes Penales y Certificados de Soltería."
          ],
          [
            "2. ¿Qué es la regla de las '3 Cubetas' para antecedentes penales?",
            "Los funcionarios exigen antecedentes penales apostillados de: (1) cada país de ciudadanía, (2) país de nacimiento y (3) cualquier país donde haya residido 12+ meses después de los 18 años."
          ],
          [
            "3. ¿Por qué los formularios PIBA (Ash/1, Ash/3, Ash/6, Ash/456) deben imprimirse en hebreo?",
            "Las oficinas de Misrad HaPanim rechazan formularios llenados en alfabeto latino. Nuestro motor toma sus datos en español y estampa el PDF oficial en hebreo con una Guía de Firma."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  },
  "de": {
    "kicker_sub": "Gesetzlicher & Software-Leitfaden (Misrad HaPanim & Beit Din)",
    "legal_title": "Legal-Tech & Rabbinisches Kontrollzentrum",
    "tos_t": "📜 Nutzungsbedingungen & Rechtlicher Hinweis",
    "tos_b": "Giyur Aliyah Track bietet Software-Automatisierung für offizielle PIBA-Formulare, Vorbereitungstrainer für das Beit Din und Verfahrensnavigation. Wir sind keine Anwaltskanzlei; optionale Rechtsberatung erfolgt ausschließlich durch zugelassene israelische Anwälte und Notare.",
    "ref_t": "💳 Richtlinie zur Digitalen Endgültigkeit (Keine Rückerstattung)",
    "ref_b": "Da digitale Pässe sofortigen Zugriff auf hebräische PDF-Stempel, KI-Credits und alle 700/300 Prüfungsfragen gewähren, SIND ALLE DIGITALEN SOFTWAREKÄUFE NACH FREISCHALTUNG ENDGÜLTIG UND NICHT ERSTATTUNGSFÄHIG.",
    "priv_t": "🔒 Datenschutz & Zero-Leakage-Sicherheit",
    "priv_b": "Alle Formularentwürfe und 2-Telefon-Synchronisationsräume sind verschlüsselt und auf Ihre persönliche WhatsApp-UID isoliert.",
    "tabs": {
      "0": {
        "h2": "❓ FAQ: Modulare Preise & Anwaltskosten-Ersparnis",
        "items": [
          [
            "1. Warum ist ein Anwaltshonorar von 15.000₪–40.000₪ oft nur die 'Einstiegsgebühr'?",
            "Unsere digitalen Engines stempeln alle 8 offiziellen hebräischen PIBA-Formulare (Ash/1, Ash/3, Ash/6, Ash/456, MR/14a, MR/14b, Nespach Alef, Nativ-CV), übersetzen behördliche Ablehnungsbriefe per KI und trainieren Sie auf 700 Beit-Din-Fragen sowie 300 Paar-Interviewfragen."
          ],
          [
            "2. Wie funktioniert die modulare Preisgestaltung (90-Tage-Pass vs. Lebenslanger Zugang)?",
            "Keine Monatsabos. Schalten Sie nur frei, was Sie brauchen: Hebräische Formulare ($89 90T / $149 Lebenslang), Beit Din 700-Q & 56 Lieder Suite ($149 90T / $249 Lebenslang), Ehepartner 300-Q 2-Phone-Sync ($129 90T / $229 5 Jahre) oder VIP-Suiten ($249–$649)."
          ],
          [
            "3. Sind menschliche Concierge-Dienste von Software-Pässen getrennt?",
            "Ja. Software-Pässe schalten digitale 24/7-Tools frei. Menschliche Dienste (Rotband-Notar $249–$799, Begleitender Rabbiner $349, Madrichat Kallah $249, Anwaltsbegleitung $649–$799) werden separat über den Concierge-Desk gebucht."
          ]
        ]
      },
      "1": {
        "h2": "❓ FAQ: Misrad HaPanim Verfahren (Nohal 5.2.0008) & Giur-Regeln",
        "items": [
          [
            "1. Warum werden private Giur-Verfahren (Gush Etzion / Bnei Brak) bei der Eheschließung blockiert?",
            "Das Oberrabbinat registriert Ehen nur mit staatlichem Konversionszertifikat (Teudat Giyur von Nativ) oder Ishur Giyur. Bei einem israelischen Partner sollten Sie Nohal 5.2.0008 Abs. ג.10 parallel durchführen."
          ],
          [
            "2. Was ist der Unterschied zwischen Nohal 5.2.0008 (Verheiratet) und 5.2.0009 (Unverheiratet)?",
            "Verheiratete Paare reichen Formular Ash/6 ein (1 Jahr B/1-Visum + 4 Jahre A/5-Aufenthalt). Unverheiratete Lebenspartner unterzeichnen die 13-Klausel-Erklärung Nespach Alef vor einem Anwalt (3 Jahre B/1 + 4 Jahre A/5)."
          ],
          [
            "3. Was ist die 24-Monats-Grenze beim Sal Klita für Inlands-Alija (Formular Ash/456)?",
            "Wer in den 3 Jahren vor der Alija-Genehmigung insgesamt mehr als 24 Monate in Israel verbracht hat, verliert den Anspruch auf den ~21.700₪ Sal Klita Eingliederungszuschuss."
          ]
        ]
      },
      "2": {
        "h2": "❓ FAQ: Kostenübersicht, Rotband-Notar & Überweisungen in ₪",
        "items": [
          [
            "1. Warum verzögern sich Akten selbst bei 25.000₪ Anwaltskosten?",
            "Selbst mit einem teuren Anwalt müssen SIE die 5 doppelt apostillierten Heimatdokumente selbst beschaffen, das 300-Fragen-Interview in getrennten Räumen selbst bestehen und die 700 Beit-Din-Fragen selbst beantworten."
          ],
          [
            "2. Wann ist eine israelische Rotband-Notarübersetzung Pflicht?",
            "Jede Geburtsurkunde, jedes Führungszeugnis, jede Ledigkeitsbescheinigung oder Heiratsurkunde auf Deutsch muss von einem israelischen Notar ins Hebräische übersetzt und mit rotem Band versiegelt werden ($249–$799)."
          ],
          [
            "3. Wie überweise ich Miete in Schekel (₪) ohne Teudat Zehut?",
            "Israelische Banken schränken Touristenkonten ein. Eine lizenzierte FX-Plattform wie IsraTransfer sichert Institutionen-Kurse (~2,5% Ersparnis) und überweist NIS (₪) direkt an Ihren israelischen Vermieter."
          ]
        ]
      },
      "3": {
        "h2": "❓ FAQ: Begleitender Rabbiner, Madrichat Kallah & Beit-Din-Tribunal",
        "items": [
          [
            "1. Muss mein jüdisch geborener israelischer Partner ebenfalls am Unterricht teilnehmen?",
            "Ja! Nach Beit-Din-Regeln und Nohal 5.2.0008 Abs. ג.10 müssen BEIDE Partner gemeinsam beim Rabbiner und der Madrichat Kallah lernen sowie Schabbat und Kaschrut gemeinsam halten."
          ],
          [
            "2. Welche Empfehlungsschreiben werden für das Beit Din oder Va'adat Charigim benötigt?",
            "Sie benötigen ein hebräisches Schreiben eines anerkannten Begleitrabbiners (Rav Melaveh), einer Gastfamilie (Mishpacha Melavah) sowie 5–8+ Gemeindebriefe mit 9-stelliger Teudat-Zehut-Nummer."
          ],
          [
            "3. Was wird beim abschließenden Ma'amad Beit Din vor den 3 Richtern geprüft?",
            "Die 3 Dayanim prüfen Schabbat (39 Melachot, Muktzeh, Kiddusch, Hawdala), Kaschrut, Taharat HaMishpacha, Feiertage und lassen Schema Jisrael, Ascher Jatzar und Morgengebete auswendig vortragen."
          ]
        ]
      },
      "4": {
        "h2": "❓ FAQ: 180-Tage-Apostille-Uhr & 8 Hebräische PIBA-Formulare",
        "items": [
          [
            "1. Welche Dokumente laufen nach 180 Tagen (6 Monaten) ab?",
            "Das Misrad HaPanim setzt eine strikte 180-Tage-Frist ab Ausstellungsdatum für ausländische Führungszeugnisse und Ledigkeits-/Familienstandsbescheinigungen durch."
          ],
          [
            "2. Was bedeutet die '3-Kategorien-Regel' beim Führungszeugnis?",
            "Sachbearbeiter verlangen apostillierte Führungszeugnisse aus: (1) jedem Land der Staatsbürgerschaft, (2) dem Geburtsland und (3) jedem Land, in dem Sie ab 18 Jahren 12+ Monate gelebt haben."
          ],
          [
            "3. Warum müssen PIBA-Formulare (Ash/1, Ash/3, Ash/6, Ash/456) auf Hebräisch ausgefüllt sein?",
            "Misrad-HaPanim-Schalter lehnen Formulare in lateinischer Schrift ab. Unser Stempel-Generator überträgt Ihre deutschen Eingaben punktgenau in offizielle hebräische PDFs inklusive Unterschriften-Guide."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  },
  "ru": {
    "kicker_sub": "Правовой и программный гид (МВД Израиля и Бейт-Дин)",
    "legal_title": "Центр управления: Гиюр, Репатриация и СтуПро",
    "tos_t": "📜 Условия использования и правовая оговорка",
    "tos_b": "Giyur Aliyah Track предоставляет программную автоматизацию официальных бланков МВД (PIBA), тренажеры для подготовки к Бейт-Дину и процедурную навигацию. Мы не являемся юридической фирмой; опциональное адвокатское сопровождение оказывается лицензированными израильскими адвокатами и нотариусами.",
    "ref_t": "💳 Политика окончательности цифровых покупок (Без возврата)",
    "ref_b": "Поскольку цифровые пакеты мгновенно открывают доступ к генераторам ивритских PDF-анкет, ИИ-кредитам и полным базам из 700/300 вопросов, ВСЕ ПРОДАЖИ ЦИФРОВОГО ПО ЯВЛЯЮТСЯ ОКОНЧАТЕЛЬНЫМИ И НЕ ПОДЛЕЖАТ ВОЗВРАТУ после активации.",
    "priv_t": "🔒 Конфиденциальность и защита данных (Zero-Leakage)",
    "priv_b": "Все черновики анкет и комнаты синхронизации для двух телефонов зашифрованы и привязаны исключительно к вашему личному WhatsApp UID.",
    "tabs": {
      "0": {
        "h2": "❓ FAQ: Модульные тарифы и экономия на гонорарах адвокатов",
        "items": [
          [
            "1. Почему гонорар адвоката в 15 000₪–40 000₪ — это только «стартовый платеж»?",
            "Наши цифровые модули заполняют на иврите все 8 официальных анкет МВД (Ash/1, Ash/3, Ash/6, Ash/456, MR/14a, MR/14b, Неспах Алеф, анкета Натив), расшифровывают письма МВД через ИИ и готовят вас по 700 вопросам Бейт-Дина и 300 вопросам перекрестного интервью СтуПро."
          ],
          [
            "2. Как работают модульные тарифы (Доступ на 90 дней против Пожизненного)?",
            "Никаких ежемесячных подписок. Открывайте только нужный модуль: Ивритские анкеты МВД ($89 на 90д / $149 Навсегда), Пакет Бейт-Дин 700 вопросов и 56 песен ($149 90д / $249 Навсегда), Синхронизация пары 300 вопросов ($129 90д / $229 на 5 лет) или VIP-пакеты ($249–$649)."
          ],
          [
            "3. Оплачиваются ли услуги живого консьержа отдельно от программных пакетов?",
            "Да. Программные пакеты открывают доступ к цифровым инструментам 24/7. Живые специалисты (Нотариус с красной лентой $249–$799, Сопровождающий раввин $349, Мадрихат Калла $249, Выезд адвоката в МВД $649–$799) бронируются отдельно."
          ]
        ]
      },
      "1": {
        "h2": "❓ FAQ: Правила МВД Израиля (Ноhаль 5.2.0008 / СтуПро) и Гиюр",
        "items": [
          [
            "1. Почему частный гиюр (Гуш-Эцион / Бней-Брак) блокируют при регистрации брака?",
            "Главный раввинат регистрирует браки только при наличии государственного свидетельства (Теудат Гиюр от Натив) или Ишур Гиюр. Если у вас партнер-израильтянин, ведите СтуПро (Ноhаль 5.2.0008 п. ג.10) параллельно."
          ],
          [
            "2. В чем разница между Ноhаль 5.2.0008 (Брак) и 5.2.0009 (Гражданский союз)?",
            "Официальные супруги подают анкету Ash/6 (1 год виза B/1 + 4 года ВНЖ A/5 до гражданства). Неженатые пары подписывают декларацию Неспах Алеф из 13 пунктов у адвоката (3 года B/1 + 4 года A/5)."
          ],
          [
            "3. Что такое порог 24 месяцев для корзины абсорбции (Саль Клита) при репатриации в Израиле (Ash/456)?",
            "Если вы провели в Израиле более 24 месяцев суммарно за 3 года до получения статуса оле, Министерство абсорбции аннулирует денежную выплату Саль Клита (~21 700₪)."
          ]
        ]
      },
      "2": {
        "h2": "❓ FAQ: Расходы, Нотариус с красной лентой и переводы в шекелях (₪)",
        "items": [
          [
            "1. Почему дела задерживаются даже после оплаты 25 000₪ адвокату?",
            "Даже с дорогим адвокатом ВЫ сами должны собрать 5 документов с двойным апостилем, лично пройти перекрестное интервью из 300 вопросов в разных кабинетах и лично ответить на 700 вопросов судей Бейт-Дина."
          ],
          [
            "2. Когда обязателен перевод израильским нотариусом с красной лентой?",
            "Любое свидетельство о рождении, справка о несудимости, справка о семейном положении или браке/разводе на русском языке должны быть переведены на иврит и сшиты красной лентой израильским нотариусом ($249–$799)."
          ],
          [
            "3. Как перевести деньги за аренду квартиры в шекелях (₪) до получения Теудат-Зеута?",
            "Банки Израиля ограничивают счета туристов. Лицензированная платформа (например, IsraTransfer) фиксирует биржевой курс (экономия ~2,5%) и переводит шекели напрямую вашему арендодателю."
          ]
        ]
      },
      "3": {
        "h2": "❓ FAQ: Сопровождающий раввин, Мадрихат Калла и суд Бейт-Дин",
        "items": [
          [
            "1. Должен ли мой супруг-израильтянин (еврей по рождению) тоже посещать уроки?",
            "Да! По правилам Бейт-Дина и Ноhаль 5.2.0008 п. ג.10 оба партнера обязаны учиться у раввина и мадрихат калла и вместе соблюдать Шаббат и кашрут."
          ],
          [
            "2. Какие рекомендательные письма нужны для Бейт-Дина и Ваадат Харигим?",
            "Требуется письмо на иврите от признанного раввина (Рав Мелаве), письмо от принимающей семьи (Мишпаха Мелава) и 5–8+ писем от членов синагоги с 9-значными номерами Теудат-Зеута."
          ],
          [
            "3. Что проверяют 3 судьи (даяна) на финальном суде Маамад Бейт-Дин?",
            "Судьи проверяют соблюдение Шаббата (39 мелахот, мукце, Кидуш, Авдала), кашрута, законов чистоты семьи, праздников и просят наизусть прочесть Шма Исраэль, Ашер Яцар и утренние благословения."
          ]
        ]
      },
      "4": {
        "h2": "❓ FAQ: Срок апостиля 180 дней и 8 анкет МВД (PIBA) на иврите",
        "items": [
          [
            "1. Какие документы истекают через 180 дней (6 месяцев)?",
            "МВД Израиля строго ограничивает срок годности справок о несудимости и справок о незамужестве / семейном положении 180 днями с даты выдачи."
          ],
          [
            "2. Что означает правило «3 корзин» для справки о несудимости?",
            "Инспекторы требуют апостилированные справки о несудимости из: (1) каждой страны гражданства, (2) страны рождения и (3) любой страны, где вы проживали 12+ месяцев после 18 лет."
          ],
          [
            "3. Почему анкеты МВД (Ash/1, Ash/3, Ash/6, Ash/456) должны быть заполнены на иврите?",
            "Отделения МВД отклоняют анкеты, заполненные латиницей или кириллицей. Наш генератор принимает ваши ответы на русском и печатает официальный PDF на иврите с гидом по подписям."
          ]
        ]
      }
    },
    "mods": {
      "hebrew-engine": "4",
      "beit-din-150": "3",
      "couples-sync": "1",
      "songs-prayers": "3",
      "rabbi-letters": "3",
      "vetted-team": "0"
    }
  }
};

  function getCurLang() {
    var VALID = ["en", "he", "fr", "es", "de", "ru"];
    try {
      // 1. Check URL path prefix (/he/, /fr/, /es/, /de/, /ru/)
      var p = (window.location.pathname || "/").toLowerCase();
      var m = p.match(/^\/(he|fr|es|de|ru)(\/|$)/);
      if (m && VALID.indexOf(m[1]) !== -1) return m[1];

      // 2. Check URL ?lang= query parameter
      var qL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase().slice(0, 2);
      if (VALID.indexOf(qL) !== -1) return qL;

      // 3. Check active window globals set by language switchers
      var globals = [window.appLang, window.curLang, window.gatLang, window.pLang];
      for (var gi = 0; gi < globals.length; gi++) {
        var gv = String(globals[gi] || "").toLowerCase().slice(0, 2);
        if (gv === "iw") gv = "he";
        if (VALID.indexOf(gv) !== -1) return gv;
      }

      // 4. Check all localStorage language keys
      var lsKeys = ["gat_lang", "zehut_lang", "giyur_lang", "lang", "selectedLang", "app_lang", "i18n_lang"];
      for (var li = 0; li < lsKeys.length; li++) {
        var lv = String(localStorage.getItem(lsKeys[li]) || "").toLowerCase().slice(0, 2);
        if (lv === "iw") lv = "he";
        if (VALID.indexOf(lv) !== -1) return lv;
      }

      // 5. Check top-bar Globe badge / active lang pill (#globe-lang-lbl, #lang-btn, .lang-pill.active)
      var gl = document.getElementById("globe-lang-lbl") || document.querySelector(".lang-pill.active");
      if (gl) {
        var gt = (gl.textContent || "").trim().toLowerCase();
        if (gt === "עב" || gt === "he" || gt.indexOf("עברית") !== -1) return "he";
        if (VALID.indexOf(gt) !== -1) return gt;
      }

      // 6. Check <html lang="..."> and dir="rtl"
      var hLang = String(document.documentElement.getAttribute("lang") || "").toLowerCase().slice(0, 2);
      if (hLang === "iw") hLang = "he";
      if (VALID.indexOf(hLang) !== -1 && hLang !== "en") return hLang;
      if (document.documentElement.dir === "rtl" || document.body.dir === "rtl") return "he";
    } catch (e) {}
    return "en";
  }

  function buildFaqSectionHtml(d, tf, includeLegalFooter) {
    const detailsHtml = tf.items.map(function(qa) {
      return '<details style="background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:14px 16px;box-shadow:0 3px 10px rgba(8,37,72,0.04);">' +
        '<summary style="font-weight:900;font-size:0.9rem;color:#082548;cursor:pointer;line-height:1.4;">' + qa[0] + '</summary>' +
        '<p style="margin-top:10px;font-size:0.84rem;color:#334155;line-height:1.58;">' + qa[1] + '</p>' +
      '</details>';
    }).join("");

    const legalFooterHtml = includeLegalFooter ? (
      '<div style="background:#082548;color:#e2e8f0;border-radius:16px;padding:18px 18px;font-size:0.78rem;line-height:1.55;margin-top:18px;box-shadow:0 8px 24px rgba(8,37,72,0.18);">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.15);">' +
          '<div><strong style="color:#ffffff;font-size:0.9rem;">GiyurAliyahTrack.com</strong> • ' + d.legal_title + '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr;gap:12px;margin-top:12px;">' +
          '<details><summary style="color:#38bdf8;font-weight:800;cursor:pointer;">' + d.tos_t + '</summary><p style="margin-top:6px;color:#cbd5e1;font-size:0.74rem;">' + d.tos_b + '</p></details>' +
          '<details><summary style="color:#38bdf8;font-weight:800;cursor:pointer;">' + d.ref_t + '</summary><p style="margin-top:6px;color:#cbd5e1;font-size:0.74rem;">' + d.ref_b + '</p></details>' +
          '<details><summary style="color:#38bdf8;font-weight:800;cursor:pointer;">' + d.priv_t + '</summary><p style="margin-top:6px;color:#cbd5e1;font-size:0.74rem;">' + d.priv_b + '</p></details>' +
        '</div>' +
      '</div>'
    ) : '';

    return '<div class="section-kicker" style="margin-bottom:12px;">' +
        '<h2 style="color:#0b2545 !important;text-shadow:none !important;">' + tf.h2 + '</h2>' +
        '<span style="color:#334155 !important;font-weight:700 !important;opacity:1 !important;text-shadow:none !important;">' + d.kicker_sub + '</span>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px;">' + detailsHtml + '</div>' +
      legalFooterHtml;
  }

  window.renderTabSpecificFaqs = function(forcedMod) {
    const l = getCurLang();
    const d = TAB_FAQS[l] || TAB_FAQS.en;

    // 1. Homepage / Spoke views (#view-0 .. #view-4)
    [0, 1, 2, 3, 4].forEach(function(tabIdx) {
      const viewEl = document.getElementById("view-" + tabIdx);
      if (!viewEl) return;
      let sec = document.getElementById("gat-tab-faq-" + tabIdx);
      if (!sec) {
        sec = document.createElement("section");
        sec.id = "gat-tab-faq-" + tabIdx;
        sec.style.cssText = "margin-top:28px;margin-bottom:18px;padding-top:20px;border-top:2px solid #cbd5e1;";
        viewEl.appendChild(sec);
      }
          const isMainHub = /^\/(?:(he|fr|es|de|ru)\/)?(?:index\.html)?$/i.test(window.location.pathname);
    function getSpokeTopicTab() {
      if (isMainHub) return "0";
      const s = window.location.pathname.toLowerCase();
      if (s.indexOf("forms") !== -1 || s.indexOf("apostil") !== -1 || s.indexOf("180-") !== -1 || s.indexOf("traduct") !== -1 || s.indexOf("uebersetzer") !== -1 || s.indexOf("perevod") !== -1 || s.indexOf("translator") !== -1 || s.indexOf("drishat") !== -1) return "4";
      if (s.indexOf("rabbi") !== -1 || s.indexOf("rabbin") !== -1 || s.indexOf("rabino") !== -1 || s.indexOf("rav-melaveh") !== -1 || s.indexOf("ravvin") !== -1 || s.indexOf("gush-etzion") !== -1 || s.indexOf("ishur-giyur") !== -1 || s.indexOf("dahan") !== -1 || s.indexOf("vaadat") !== -1) return "3";
      if (s.indexOf("spousal") !== -1 || s.indexOf("5-2-0008") !== -1 || s.indexOf("conjoint") !== -1 || s.indexOf("pareja") !== -1 || s.indexOf("ehepartner") !== -1 || s.indexOf("stupro") !== -1 || s.indexOf("sst") !== -1 || s.indexOf("newborn") !== -1 || s.indexOf("nouveau-ne") !== -1 || s.indexOf("recien-nacido") !== -1 || s.indexOf("neugeborenes") !== -1 || s.indexOf("novorozhdennogo") !== -1 || s.indexOf("tinok") !== -1) return "1";
      if (s.indexOf("tourist") !== -1 || s.indexOf("touriste") !== -1 || s.indexOf("turista") !== -1 || s.indexOf("tayar") !== -1 || s.indexOf("turisticheskaya") !== -1 || s.indexOf("emergency") !== -1 || s.indexOf("urgence") !== -1 || s.indexOf("emergencia") !== -1 || s.indexOf("notfall") !== -1 || s.indexOf("ekstrennaya") !== -1 || s.indexOf("cherum") !== -1 || s.indexOf("criminal") !== -1 || s.indexOf("plili") !== -1 || s.indexOf("vorstrafe") !== -1 || s.indexOf("sudimost") !== -1) return "2";
      return "0";
    }
      const effectiveKey = (tabIdx === 0 && !isMainHub) ? getSpokeTopicTab() : String(tabIdx);
      const tf = d.tabs[effectiveKey] || d.tabs["0"];
      sec.dir = (l === "he" ? "rtl" : "ltr"); sec.style.textAlign = (l === "he" ? "right" : "left"); sec.setAttribute("data-faq-lang", l); sec.dir = (l === "he" ? "rtl" : "ltr"); sec.style.textAlign = (l === "he" ? "right" : "left"); sec.innerHTML = buildFaqSectionHtml(d, tf, tabIdx === 0);
    });

    // 2. /app/ Module-Specific FAQ (#gat-faq-pricing-legal)
    const appFaqSec = document.getElementById("gat-faq-pricing-legal");
    if (appFaqSec) {
      let activeMod = forcedMod || window.currentMod || "";
      if (!activeMod) {
        const sp = new URLSearchParams(window.location.search);
        activeMod = sp.get("module") || sp.get("mod") || "";
      }
      if (!activeMod) {
        const visibleMod = document.querySelector('.mod-view[style*="block"], .mod-view.active');
        if (visibleMod && visibleMod.id) activeMod = visibleMod.id.replace(/^mod-/, "");
      }
      const mappedTabKey = (d.mods && d.mods[activeMod]) || "4";
      const tfApp = d.tabs[mappedTabKey] || d.tabs["0"];
      appFaqSec.dir = (l === "he" ? "rtl" : "ltr"); appFaqSec.style.textAlign = (l === "he" ? "right" : "left"); appFaqSec.setAttribute("data-faq-lang", l); appFaqSec.dir = (l === "he" ? "rtl" : "ltr"); appFaqSec.style.textAlign = (l === "he" ? "right" : "left"); appFaqSec.innerHTML = buildFaqSectionHtml(d, tfApp, true);
    }
  };

  // Hook into openMod and language switches so /app/ FAQ updates immediately on tab or language change
  if (!window._gatFaqHooked) {
    window._gatFaqHooked = true;
    document.addEventListener("click", function(e) {
      const modBtn = e.target && e.target.closest && e.target.closest("[data-mod], .mod-tab, .gat-ld-item, .lang-opt, .lang-pill, [data-lang], #lang-btn, [onclick*=\"setAppLang\"], [onclick*=\"switchLang\"]");
      if (modBtn) {
        setTimeout(function() { window.renderTabSpecificFaqs(); }, 60);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.renderTabSpecificFaqs);
  } else {
    window.renderTabSpecificFaqs();
  }
  setTimeout(window.renderTabSpecificFaqs, 250);

  window.GAT_TAB_FAQS_6L = TAB_FAQS;
  if (!window._gatFaqLangObserverInstalled) {
    window._gatFaqLangObserverInstalled = true;
    var _lastRenderedFaqLang = "";
    var _checkAndRerenderFaq = function() {
      try {
        var curL = getCurLang();
        var sec0 = document.getElementById("gat-tab-faq-0") || document.getElementById("gat-tab-faq-4") || document.getElementById("gat-faq-pricing-legal");
        var needsRender = (curL !== _lastRenderedFaqLang) || (sec0 && sec0.getAttribute("data-faq-lang") !== curL);
        if (needsRender && typeof window.renderTabSpecificFaqs === "function") {
          _lastRenderedFaqLang = curL;
          window.renderTabSpecificFaqs();
        }
      } catch (e) {}
    };
    try {
      var htmlObs = new MutationObserver(_checkAndRerenderFaq);
      htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    } catch (e) {}
    document.addEventListener("click", function() {
      setTimeout(_checkAndRerenderFaq, 40);
      setTimeout(_checkAndRerenderFaq, 180);
    }, true);
    setInterval(_checkAndRerenderFaq, 2000);
  }

})();/* === GAT_VIRAL_SHARE_ENGINE_START === */
window.GAT_SHARE_I18N = {
  en: {
    btn_playbook: "📤 Share This Case Playbook with Partner / Friend",
    btn_decoder: "📤 Share Free Clerk Sheet Decoder",
    btn_forms: "📤 Share Official Hebrew PIBA Form Stamper",
    btn_bd: "📤 Share 700-Q Beit Din Simulator",
    btn_couples: "📤 Invite Partner to 300-Q 2-Phone Sync",
    btn_songs: "📤 Share 56 Shabbat Songs & Brachot Trainer",
    btn_drawer: "📤 Share Giyur Aliyah Track",
    copied: "✅ Link & statutory summary copied! Paste it in WhatsApp, Telegram, or Reddit/Facebook groups.",
    modal_title: "📤 Share with Your Partner or Community",
    modal_sub: "Help a partner, friend, or fellow applicant escape the Misrad HaPanim & Rabbanut loop:",
    wa_btn: "💬 Send via WhatsApp",
    copy_btn: "📋 Copy Link & Summary",
    close_btn: "Close",
    msg: {
      playbook: "🕍✈️ Here is our exact Israeli Ministry of Interior (PIBA) & Rabbanut step-by-step case playbook on Giyur Aliyah Track:",
      decoder: "🔍 This free AI Clerk Sheet Decoder translates Misrad HaPanim 'Drishat Mismachim' rejection sheets and checks the 180-day Apostille clock:",
      forms: "📄 Auto-fill all 8 official Hebrew PIBA / Misrad HaPanim forms (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef) in English/French/Spanish/German/Russian -> outputs stamped Hebrew PDFs:",
      bd: "🕍 Practice the 700 real Orthodox Beit Din tribunal questions (Core + Curveballs + Men's/Women's packs) in 6 languages:",
      couples: "💑 Let's practice our 300-Question Misrad HaPanim Separated-Room Couples Interview together on 2 phones:",
      songs: "🎵 Word-by-word karaoke trainer for all 56 Shabbat Songs, Shacharit Morning Prayers & Essential Brachot (Sephardi & Ashkenazi):",
      drawer: "🛡️ Giyur Aliyah Track — The 6-Language Anti-Loop Command Center for Conversion (Giyur), Aliyah & Spousal Visas in Israel:"
    }
  },
  he: {
    btn_playbook: "📤 שתף את תיק המסלול עם בן/בת הזוג או חבר",
    btn_decoder: "📤 שתף את מפענח דרישת המסמכים (חינם)",
    btn_forms: "📤 שתף את ממלא 8 טפסי רשות האוכלוסין בעברית",
    btn_bd: "📤 שתף את סימולטור 700 שאלות בית הדין",
    btn_couples: "📤 הזמן את בן/בת הזוג לסנכרון 300 שאלות השימוע",
    btn_songs: "📤 שתף את מאמן 56 שירי שבת, תפילות וברכות",
    btn_drawer: "📤 שתף את Giyur Aliyah Track",
    copied: "✅ הקישור והתקציר הועתקו! הדביקו בוואטסאפ או בקבוצות.",
    modal_title: "📤 שתף עם בן/בת הזוג או בקהילה",
    modal_sub: "עזרו לבן/בת הזוג או לחברים במסלול לחסוך חודשים של טרטור במשרד הפנים וברבנות:",
    wa_btn: "💬 שלח בוואטסאפ",
    copy_btn: "📋 העתק קישור ותקציר",
    close_btn: "סגור",
    msg: {
      playbook: "🕍✈️ הנה תוכנית הפעולה המדויקת שלנו מול רשות האוכלוסין (PIBA) והרבנות ב-Giyur Aliyah Track:",
      decoder: "🔍 מפענח דרישות המסמכים של משרד הפנים ובודק שעון 180 יום לאפוסטיל:",
      forms: "📄 מילוי אוטומטי של 8 טפסי משרד הפנים הרשמיים בעברית תקנית מכל שפה:",
      bd: "🕍 סימולטור 700 שאלות אמיתיות של בית הדין לגיור ב-6 שפות:",
      couples: "💑 בוא/י נתרגל יחד את 300 שאלות השימוע הזוגי של משרד הפנים ב-2 טלפונים:",
      songs: "🎵 מאמן קריוקי מילה-במילה ל-56 שירי שבת, תפילות שחרית וברכות (ספרדי ואשכנזי):",
      drawer: "🛡️ Giyur Aliyah Track — מרכז השליטה ב-6 שפות לגיור, עלייה והליך מדורג בישראל:"
    }
  },
  fr: {
    btn_playbook: "📤 Partager ce Plan d'Action avec Conjoint / Ami",
    btn_decoder: "📤 Partager le Décodeur de Fiche PIBA",
    btn_forms: "📤 Partager le Générateur des 8 Formulaires PIBA",
    btn_bd: "📤 Partager le Simulateur 700 Questions Beit Din",
    btn_couples: "📤 Inviter mon Conjoint (Synchro 300 Q. sur 2 Tél.)",
    btn_songs: "📤 Partager les 56 Chants de Chabbat & Brakhot",
    btn_drawer: "📤 Partager Giyur Aliyah Track",
    copied: "✅ Lien et résumé copiés ! Collez-les sur WhatsApp ou dans vos groupes.",
    modal_title: "📤 Partager avec votre Conjoint ou Communauté",
    modal_sub: "Aidez votre conjoint ou un ami à éviter les pièges du Misrad HaPanim et du Rabbinat :",
    wa_btn: "💬 Envoyer sur WhatsApp",
    copy_btn: "📋 Copier le Lien",
    close_btn: "Fermer",
    msg: {
      playbook: "🕍✈️ Voici notre plan d'action exact pour le Misrad HaPanim (PIBA) et le Rabbinat sur Giyur Aliyah Track :",
      decoder: "🔍 Ce décodeur gratuit traduit les fiches d'exigences du Misrad HaPanim et vérifie l'horloge des 180 jours d'Apostille :",
      forms: "📄 Remplissez les 8 formulaires officiels PIBA en français -> génère les PDF officiels en hébreu :",
      bd: "🕍 Révisez les 700 vraies questions du Beit Din orthodoxe en 6 langues :",
      couples: "💑 Entraînons-nous ensemble aux 300 questions de l'entretien de couple PIBA sur 2 téléphones :",
      songs: "🎵 Karaoké mot-à-mot des 56 chants de Chabbat, prières du matin et Brakhot (Séfarade & Achkénaze) :",
      drawer: "🛡️ Giyur Aliyah Track — Le Centre de Commande en 6 langues pour Giyur, Aliyah et Visa Conjoint en Israël :"
    }
  },
  es: {
    btn_playbook: "📤 Compartir este Plan de Caso con Pareja / Amigo",
    btn_decoder: "📤 Compartir Decodificador de Hoja PIBA",
    btn_forms: "📤 Compartir Generador de 8 Formularios PIBA",
    btn_bd: "📤 Compartir Simulador 700 Preguntas Beit Din",
    btn_couples: "📤 Invitar a mi Pareja (Sincro 300 P. en 2 Teléfonos)",
    btn_songs: "📤 Compartir 56 Canciones de Shabat y Brajot",
    btn_drawer: "📤 Compartir Giyur Aliyah Track",
    copied: "✅ ¡Enlace y resumen copiados! Pégalo en WhatsApp o en tus grupos.",
    modal_title: "📤 Compartir con tu Pareja o Comunidad",
    modal_sub: "Ayuda a tu pareja o a un amigo a evitar el bucle del Misrad HaPanim y del Rabinato:",
    wa_btn: "💬 Enviar por WhatsApp",
    copy_btn: "📋 Copiar Enlace",
    close_btn: "Cerrar",
    msg: {
      playbook: "🕍✈️ Aquí está nuestro plan paso a paso para el Misrad HaPanim (PIBA) y el Rabinato en Giyur Aliyah Track:",
      decoder: "🔍 Este decodificador gratuito traduce las hojas de requisitos del Misrad HaPanim y verifica el reloj de 180 días de Apostilla:",
      forms: "📄 Completa los 8 formularios oficiales de PIBA en español -> genera los PDF oficiales en hebreo:",
      bd: "🕍 Practica las 700 preguntas reales del Beit Din ortodoxo en 6 idiomas:",
      couples: "💑 Practiquemos juntos las 300 preguntas de la entrevista de pareja en cuartos separados desde 2 teléfonos:",
      songs: "🎵 Karaoke palabra por palabra de las 56 canciones de Shabat, rezos matutinos y Brajot (Sefardí y Ashkenazí):",
      drawer: "🛡️ Giyur Aliyah Track — El Centro de Comando en 6 idiomas para Conversión, Aliyá y Visa de Pareja en Israel:"
    }
  },
  de: {
    btn_playbook: "📤 Diesen Fall-Fahrplan mit Partner / Freund teilen",
    btn_decoder: "📤 Kostenlosen PIBA-Blatt-Decoder teilen",
    btn_forms: "📤 8 Hebräische PIBA-Formular-Generator teilen",
    btn_bd: "📤 700-Fragen Beit-Din-Simulator teilen",
    btn_couples: "📤 Partner einladen (300-Fragen 2-Handy-Sync)",
    btn_songs: "📤 56 Schabbat-Lieder & Brachot Trainer teilen",
    btn_drawer: "📤 Giyur Aliyah Track teilen",
    copied: "✅ Link & Zusammenfassung kopiert! In WhatsApp oder Gruppen einfügen.",
    modal_title: "📤 Mit Partner oder Community teilen",
    modal_sub: "Helfen Sie Ihrem Partner oder Freunden, die Misrad HaPanim & Rabbinat-Schleife zu durchbrechen:",
    wa_btn: "💬 Per WhatsApp senden",
    copy_btn: "📋 Link kopieren",
    close_btn: "Schließen",
    msg: {
      playbook: "🕍✈️ Hier ist unser genauer Schritt-für-Schritt-Fahrplan für Misrad HaPanim (PIBA) & Rabbinat auf Giyur Aliyah Track:",
      decoder: "🔍 Dieser kostenlose Decoder übersetzt Anforderungsblätter des Misrad HaPanim und prüft die 180-Tage-Apostille-Frist:",
      forms: "📄 Alle 8 offiziellen PIBA-Formulare auf Deutsch ausfüllen -> druckfertige hebräische PDFs:",
      bd: "🕍 Alle 700 echten Fragen des orthodoxen Beit Din in 6 Sprachen üben:",
      couples: "💑 Lass uns gemeinsam die 300 Fragen des getrennten Paar-Interviews auf 2 Smartphones üben:",
      songs: "🎵 Wort-für-Wort-Karaoke für alle 56 Schabbat-Lieder, Morgengebete & Brachot (Sephardisch & Aschkenasisch):",
      drawer: "🛡️ Giyur Aliyah Track — Das 6-sprachige Kontrollzentrum für Giur, Alija & Ehepartner-Visum in Israel:"
    }
  },
  ru: {
    btn_playbook: "📤 Поделиться Планом Действий с Партнёром / Другом",
    btn_decoder: "📤 Поделиться Декодером Листа МВД (PIBA)",
    btn_forms: "📤 Поделиться Генератором 8 Бланков МВД на Иврите",
    btn_bd: "📤 Поделиться Симулятором 700 Вопросов Бейт-Дина",
    btn_couples: "📤 Пригласить Партнёра (300 Вопросов Собеседования)",
    btn_songs: "📤 Поделиться Тренажёром 56 Песен Шаббата и Брахот",
    btn_drawer: "📤 Поделиться Giyur Aliyah Track",
    copied: "✅ Ссылка и описание скопированы! Отправьте в WhatsApp, Telegram или группу.",
    modal_title: "📤 Поделиться с Партнёром или Друзьями",
    modal_sub: "Помогите партнёру или друзьям избежать бюрократической петли МВД (PIBA) и Раввината:",
    wa_btn: "💬 Отправить в WhatsApp",
    copy_btn: "📋 Скопировать Ссылку",
    close_btn: "Закрыть",
    msg: {
      playbook: "🕍✈️ Вот наш точный пошаговый план для МВД Израиля (PIBA) и Раввината на Giyur Aliyah Track:",
      decoder: "🔍 Бесплатный Авто-декодер переводит листы требований МВД («Дришат Мисмахим») и проверяет таймер 180 дней для апостиля:",
      forms: "📄 Автозаполнение всех 8 официальных бланков МВД (PIBA) на русском -> готовые PDF на иврите:",
      bd: "🕍 Тренажёр 700 реальных вопросов ортодоксального Бейт-Дина на 6 языках:",
      couples: "💑 Давай вместе потренируем 300 вопросов перекрёстного собеседования МВД (СтуПро) с двух телефонов:",
      songs: "🎵 Пословное караоке для 56 песен Шаббата, утренних молитв и благословений (сефардский и ашкеназский нусах):",
      drawer: "🛡️ Giyur Aliyah Track — Центр управления на 6 языках для гиюра, алии и визы супругов (СтуПро) в Израиле:"
    }
  }
};

window.getGatShareLang = function() {
  const raw = (window.curLang || localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  return window.GAT_SHARE_I18N[raw] ? raw : 'en';
};

window.shareGatRelief = function(contextKey, customUrl) {
  const lang = window.getGatShareLang();
  const pack = window.GAT_SHARE_I18N[lang] || window.GAT_SHARE_I18N.en;
  const baseOrigin = "https://giyuraliyahtrack.com";
  const langPrefix = (lang === 'en') ? '' : ('/' + lang);
  const urlMap = {
    playbook: window.location.href.startsWith('http') ? window.location.href : (baseOrigin + langPrefix + '/'),
    decoder: baseOrigin + "/app/?module=clerk-auditor" + (lang === "en" ? "" : "&lang=" + lang),
    forms: baseOrigin + "/app/?module=hebrew-engine" + (lang === "en" ? "" : "&lang=" + lang),
    bd: baseOrigin + "/app/?module=beit-din-150" + (lang === "en" ? "" : "&lang=" + lang),
    couples: baseOrigin + "/app/?module=couples-sync" + (lang === "en" ? "" : "&lang=" + lang),
    songs: baseOrigin + "/app/?module=songs-prayers" + (lang === "en" ? "" : "&lang=" + lang),
    drawer: baseOrigin + langPrefix + "/"
  };
  const targetUrl = customUrl || urlMap[contextKey] || (baseOrigin + langPrefix + "/");
  const shareText = (pack.msg[contextKey] || pack.msg.drawer) + "\n\n" + targetUrl;

  if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '')) {
    navigator.share({
      title: "Giyur Aliyah Track",
      text: pack.msg[contextKey] || pack.msg.drawer,
      url: targetUrl
    }).catch(function(){});
    return;
  }

  // Show clean 1-tap Share Modal (WhatsApp + Copy Link)
  let modal = document.getElementById('gat-viral-share-modal');
  if (modal) modal.remove();
  modal = document.createElement('div');
  modal.id = 'gat-viral-share-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,25,47,0.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;';
  const waHref = 'https://wa.me/?text=' + encodeURIComponent(shareText);
  modal.innerHTML = `
    <div style="background:#112240;border:1px solid rgba(2,136,232,0.45);border-radius:20px;max-width:440px;width:100%;padding:24px;color:#F8FAFC;box-shadow:0 20px 50px rgba(0,0,0,0.6);text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;" dir="${lang==='he'?'rtl':'ltr'}">
      <div style="font-size:1.2rem;font-weight:800;margin-bottom:8px;color:#FFFFFF;">${pack.modal_title}</div>
      <div style="font-size:0.9rem;color:#94A3B8;line-height:1.45;margin-bottom:16px;">${pack.modal_sub}</div>
      <div style="background:#0A192F;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:12px;font-size:0.82rem;color:#CBD5E1;text-align:${lang==='he'?'right':'left'};margin-bottom:18px;word-break:break-word;">${shareText}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <a href="${waHref}" target="_blank" rel="noopener" style="display:block;background:#25D366;color:#062010;font-weight:800;text-decoration:none;padding:13px 16px;border-radius:12px;font-size:0.95rem;">${pack.wa_btn}</a>
        <button id="gat-viral-copy-btn" style="background:linear-gradient(135deg,#0A96FA 0%,#0277D0 100%);color:#FFFFFF;font-weight:700;border:none;padding:13px 16px;border-radius:12px;font-size:0.95rem;cursor:pointer;">${pack.copy_btn}</button>
        <button onclick="document.getElementById('gat-viral-share-modal').remove()" style="background:transparent;color:#94A3B8;border:1px solid rgba(255,255,255,0.15);padding:10px 16px;border-radius:12px;font-size:0.88rem;cursor:pointer;">${pack.close_btn}</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById('gat-viral-copy-btn').onclick = function() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText);
    }
    this.textContent = pack.copied;
    this.style.background = '#10B981';
  };
};

window.syncGatShareButtonsI18n = function() {
  const lang = window.getGatShareLang ? window.getGatShareLang() : 'en';
  const pack = (window.GAT_SHARE_I18N && window.GAT_SHARE_I18N[lang]) || (window.GAT_SHARE_I18N && window.GAT_SHARE_I18N.en);
  if (!pack) return;
  document.querySelectorAll('.gat-share-ctx-btn').forEach(function(btn) {
    const ctx = btn.getAttribute('data-share-ctx');
    if (ctx && pack['btn_' + ctx]) btn.textContent = pack['btn_' + ctx];
  });
};
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function() { setTimeout(window.syncGatShareButtonsI18n, 150); });
  document.addEventListener('click', function() { setTimeout(window.syncGatShareButtonsI18n, 80); });
}
/* === GAT_VIRAL_SHARE_ENGINE_END === */



// Auto-open Sync Devices Modal when arriving via ?sync=1
} catch (_gatBlkErr_15) {
  console.error('[GAT Block 15 Runtime Boundary Caught Error]:', _gatBlkErr_15);
}


/* ==================== [GAT ISOLATED BLOCK 16 (L3896..L3920)] ==================== */
try {
(function checkSyncUrlParam() {
  try {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get("sync") === "1") {
      var cleanUrl = window.location.pathname + (sp.get("lang") ? "?lang=" + sp.get("lang") : "");
      window.history.replaceState({}, document.title, cleanUrl);
      var tries = 0;
      var tmr = setInterval(function() {
        tries++;
        var m = document.getElementById("device-sync-modal");
        if (m && typeof window.openDeviceSyncModal === "function") {
          clearInterval(tmr);
          window.openDeviceSyncModal();
        } else if (tries > 25) {
          clearInterval(tmr);
        }
      }, 120);
    }
  } catch (e) {}
})();


// ============================================================================
// UNIFIED PROFILE ICON (🟢/🟠), CLOUD DOCUMENT VAULT, 18-ITEM HAMBURGER MENU
// & 5-TAB BOTTOM NAVIGATION BAR ACROSS ALL PAGES
} catch (_gatBlkErr_16) {
  console.error('[GAT Block 16 Runtime Boundary Caught Error]:', _gatBlkErr_16);
}

/* === GAT_BFCACHE_BACK_BUTTON_LANG_SYNC_V1 START === */
(function initGatInstantZeroReloadLangEngineV3() {
  if (window.__gatInstantLangEngineV3) return;
  window.__gatInstantLangEngineV3 = true;

  var VALID_ARR = ["en", "he", "fr", "es", "de", "ru"];
  var VALID_MAP = { en: 1, he: 1, fr: 1, es: 1, de: 1, ru: 1 };
  var LS_KEYS = ["gat_lang", "zehut_lang", "giyur_lang", "lang", "selectedLang", "app_lang", "i18n_lang", "gat_active_lang"];

  // Clear any poisoned sessionStorage lock that previously trapped browsers on /de/
  try { sessionStorage.removeItem("gat_explicit_lang"); } catch (e) {}

  function detectLangFromUrlNow() {
    var qL = "";
    try { qL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase().slice(0, 2); } catch (e) {}
    if (VALID_MAP[qL]) return qL;
    var p = window.location.pathname || "/";
    var pm = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (pm) return pm[1].toLowerCase();
    if (p === "/app" || p.indexOf("/app/") === 0) {
      var saved = "";
      try { saved = (localStorage.getItem("gat_lang") || "").toLowerCase().slice(0, 2); } catch (e) {}
      return VALID_MAP[saved] ? saved : "en";
    }
    return "en";
  }

  function writeAllLangState(lg) {
    window.gatLang = lg;
    window.appLang = lg;
    window.lang = lg;
    window.currentLang = lg;
    window.pLang = lg;
    window.__gatActiveLang = lg;
    try {
      LS_KEYS.forEach(function(k) { localStorage.setItem(k, lg); });
    } catch (e) {}
    if (document.documentElement) {
      document.documentElement.setAttribute("lang", lg);
      document.documentElement.setAttribute("dir", lg === "he" ? "rtl" : "ltr");
    }
    document.querySelectorAll("#globe-lang-btn span, #lang-toggle span, #globe-lang-lbl, #appbar-lang-label, .lang-btn span, [onclick*='toggleLang'] span").forEach(function(el) {
      el.textContent = lg.toUpperCase();
    });
  }

  // Passively sync storage to current URL on initial boot (NEVER redirect away from the loaded URL!)
  writeAllLangState(detectLangFromUrlNow());

  function closeAllLangMenus() {
    ["lang-pop-menu", "gat-floating-lang-menu", "gat-lang-pop", "lang-dropdown"].forEach(function(id) {
      var m = document.getElementById(id);
      if (!m) return;
      m.classList.remove("open");
      if (id === "gat-floating-lang-menu") m.remove();
      else m.style.display = "none";
    });
  }

  function computeTargetUrlForLang(lg) {
    var curPath = window.location.pathname || "/";
    var sp = new URLSearchParams(window.location.search || "");
    if (curPath === "/app" || curPath.indexOf("/app/") === 0) {
      sp.set("lang", lg);
      var qsApp = sp.toString();
      return curPath + (qsApp ? ("?" + qsApp) : "") + (window.location.hash || "");
    }
    sp.delete("lang");
    var cleanQs = sp.toString() ? ("?" + sp.toString()) : "";
    var hash = window.location.hash || "";

    var alt = document.querySelector('link[rel="alternate"][hreflang="' + lg + '"]');
    if (alt && alt.getAttribute("href")) {
      try {
        var u = new URL(alt.getAttribute("href"), window.location.origin);
        var curIsRoot = /^\/(?:(he|fr|es|de|ru)\/)?$/i.test(curPath.replace(/\/index\.html$/i, "/"));
        var altIsRoot = /^\/(?:(he|fr|es|de|ru)\/)?$/i.test(u.pathname.replace(/\/index\.html$/i, "/"));
        // Guard: never let a root hreflang accidentally pull a non-root page back to Home!
        if (curIsRoot || !altIsRoot) {
          return u.pathname + cleanQs + hash;
        }
      } catch (e) {}
    }

    var stripped = curPath.replace(/^\/(he|fr|es|de|ru)(?=\/|$)/i, "");
    if (!stripped || stripped.charAt(0) !== "/") stripped = "/" + stripped;
    var destPath = (lg === "en") ? stripped : ("/" + lg + (stripped === "/" ? "/" : stripped));
    return destPath + cleanQs + hash;
  }

  var _htmlDocCache = {};

  async function patchStaticDomFromPrefetchedHtml(targetUrl, lg, isRootHub, savedTab, savedTrack, savedScroll, vp) {
    var fetchPath = targetUrl.split("#")[0];
    if (!fetchPath || fetchPath.indexOf("/app") === 0) return true;
    try {
      var htmlTxt = _htmlDocCache[fetchPath];
      if (!htmlTxt) {
        var resp = await fetch(fetchPath, { credentials: "same-origin" });
        if (!resp.ok) return false;
        htmlTxt = await resp.text();
        _htmlDocCache[fetchPath] = htmlTxt;
      }
      var doc = new DOMParser().parseFromString(htmlTxt, "text/html");
      if (!doc || !doc.body) return false;

      if (doc.title) document.title = doc.title;
      var newDesc = doc.querySelector('meta[name="description"]');
      var curDesc = document.querySelector('meta[name="description"]');
      if (newDesc && curDesc) curDesc.setAttribute("content", newDesc.getAttribute("content") || "");

      var newCanon = doc.querySelector('link[rel="canonical"]');
      var curCanon = document.querySelector('link[rel="canonical"]');
      if (newCanon && curCanon) curCanon.setAttribute("href", newCanon.getAttribute("href") || "");

      // Sync hreflang links so repeated switches always resolve exact sibling slugs
      var newAlts = doc.querySelectorAll('link[rel="alternate"][hreflang]');
      if (newAlts.length > 0) {
        document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function(a) { a.remove(); });
        newAlts.forEach(function(a) { document.head.appendChild(a.cloneNode(true)); });
      }

      if (isRootHub) {
        var swapList = (window.htmlSwapSelectors || []).concat(["#gat-hub-seo-library-drawer > summary", "#seo-spoke-mesh"]);
        swapList.forEach(function(sel) {
          if (sel === "#left-drawer-panel") return;
          var srcEl = doc.querySelector(sel);
          var dstEl = document.querySelector(sel);
          if (srcEl && dstEl) dstEl.innerHTML = srcEl.innerHTML;
        });
      } else {
        var srcArt = doc.querySelector(".seo-spoke-article, article, main .spoke-wrap, #forms-hub-root, main");
        var dstArt = document.querySelector(".seo-spoke-article, article, main .spoke-wrap, #forms-hub-root, main");
        if (srcArt && dstArt && srcArt.tagName === dstArt.tagName && !document.getElementById("view-1")) {
          dstArt.innerHTML = srcArt.innerHTML;
        }
      }

      // Re-lock active tab & scroll position after static block swap
      if (isRootHub && typeof savedTab === "number") {
        window.gatActiveTab = savedTab;
        window.gatActiveTrack = savedTrack;
        for (var i = 0; i <= 4; i++) {
          var v = document.getElementById("view-" + i);
          if (v) {
            v.classList.toggle("active", i === savedTab);
            v.style.setProperty("display", i === savedTab ? "block" : "none", "important");
          }
        }
      }
      if (vp) vp.scrollTop = savedScroll;
      else window.scrollTo(0, savedScroll);
      return true;
    } catch (err) {
      return false;
    }
  }

  window.gatSwitchLangInstant = async function(rawLg, ev, fromPopState) {
    if (ev) {
      if (ev.preventDefault) ev.preventDefault();
      if (ev.stopPropagation) ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    }
    var lg = String(rawLg || "").toLowerCase().trim().slice(0, 2);
    if (!VALID_MAP[lg]) return false;

    closeAllLangMenus();

    var curPath = window.location.pathname || "/";
    var isApp = (curPath === "/app" || curPath.indexOf("/app/") === 0);
    var isPricing = (curPath.indexOf("/pricing") !== -1 && typeof window.setPricingLang === "function");
    var isRootHub = Boolean(document.getElementById("view-0") && document.getElementById("view-1"));
    var vp = document.getElementById("viewport");
    var savedScroll = (vp && vp.scrollTop) ? vp.scrollTop : (window.scrollY || window.pageYOffset || 0);
    var savedTab = (typeof window.gatActiveTab === "number") ? window.gatActiveTab : 0;
    var savedTrack = (typeof window.gatActiveTrack === "number") ? window.gatActiveTrack : 0;

    // 1. Instant state, <html lang/dir>, and Globe badge update
    writeAllLangState(lg);

    // 2. Instant URL bar update via pushState/replaceState (ZERO full-page reload!)
    var targetUrl = computeTargetUrlForLang(lg);
    if (!fromPopState && targetUrl && targetUrl !== (curPath + window.location.search + window.location.hash)) {
      try {
        if (isApp) window.history.replaceState({ gatLang: lg }, "", targetUrl);
        else window.history.pushState({ gatLang: lg, tab: savedTab, track: savedTrack }, "", targetUrl);
      } catch (e) {}
    }

    // 3. Clear cached language signatures so 9-boxes, 6-tracks, 3-door drawer & Spok finder rebuild immediately
    var box9 = document.getElementById("gat-master-9boxes-container");
    if (box9) box9.removeAttribute("data-gat-sig");
    ["gat-3door-drawer-directory", "gat-spok-instant-finder-box"].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    // 4. Fire all in-memory 6-language renderers in 0ms
    if (isApp) {
      if (typeof window.setAppLang === "function") { try { window.setAppLang(lg); } catch (e) {} }
      else if (typeof window.setLang === "function") { try { window.setLang(lg); } catch (e) {} }
    } else if (isPricing) {
      try { window.setPricingLang(lg); } catch (e) {}
    }

    if (typeof window.applyLang === "function" && !isApp) {
      try { await window.applyLang(lg); } catch (e) {}
    }
    if (typeof window.renderGatOnboardingStage === "function") { try { window.renderGatOnboardingStage(); } catch (e) {} }
    if (typeof window.renderAdaptiveTrackTracker === "function") { try { window.renderAdaptiveTrackTracker(); } catch (e) {} }
    if (typeof window.syncFunnelAndCatHeadersI18n === "function") { try { window.syncFunnelAndCatHeadersI18n(); } catch (e) {} }
    if (typeof window.syncOnboardingAndTrackerLifecycle === "function") { try { window.syncOnboardingAndTrackerLifecycle(); } catch (e) {} }
    if (typeof window.renderTabSpecificFaqs === "function") { try { window.renderTabSpecificFaqs(); } catch (e) {} }
    if (typeof window.renderUnifiedHamburgerDrawer === "function") { try { window.renderUnifiedHamburgerDrawer(); } catch (e) {} }
    if (typeof window.syncHomepageBottomNavEverywhere === "function") { try { window.syncHomepageBottomNavEverywhere(); } catch (e) {} }
    if (typeof window.paintBottomNavDeepNavyInline === "function") { try { window.paintBottomNavDeepNavyInline(); } catch (e) {} }
    if (typeof window.refreshGatHelpdeskI18n === "function") { try { window.refreshGatHelpdeskI18n(true); } catch (e) {} }
    if (typeof window.localizeDeviceSyncModal6Lang === "function") { try { window.localizeDeviceSyncModal6Lang(); } catch (e) {} }
    if (document.getElementById("gat-profile-modal") && typeof window.openGatProfileModal === "function") {
      try { window.openGatProfileModal(); } catch (e) {}
    }

    // 5. Lock exact active tab & scroll position so user NEVER jumps back to Home (#view-0)!
    if (isRootHub) {
      window.gatActiveTab = savedTab;
      window.gatActiveTrack = savedTrack;
      for (var i = 0; i <= 4; i++) {
        var vEl = document.getElementById("view-" + i);
        if (vEl) {
          vEl.classList.toggle("active", i === savedTab);
          vEl.style.setProperty("display", i === savedTab ? "block" : "none", "important");
        }
      }
      document.querySelectorAll(".bottom-nav .nav-tab").forEach(function(t, idx) {
        t.classList.toggle("active", idx === savedTab);
      });
      if (typeof window.enforceCleanOnboardingOnlyOnView0 === "function") window.enforceCleanOnboardingOnlyOnView0();
      if (typeof window.updateBackBarUI === "function") window.updateBackBarUI();
    }
    if (vp) vp.scrollTop = savedScroll;
    else window.scrollTo(0, savedScroll);

    // 6. Silently hot-patch static HTML sections / spoke articles from prefetched HTML cache
    if (!isApp && !isPricing) {
      await patchStaticDomFromPrefetchedHtml(targetUrl, lg, isRootHub, savedTab, savedTrack, savedScroll, vp);
      if (typeof window.renderTabSpecificFaqs === "function") { try { window.renderTabSpecificFaqs(); } catch (e) {} }
    }
    return false;
  };

  // Unify all legacy entrypoints onto gatSwitchLangInstant
  window.selectLangDirect = function(lg, ev) { return window.gatSwitchLangInstant(lg, ev); };
  window.gatNavigateToLang = function(lg, ev) { return window.gatSwitchLangInstant(lg, ev); };
  window.pickAppbarLang = function(lg, ev) { return window.gatSwitchLangInstant(lg, ev); };

  // Top-priority capture listener on window (runs BEFORE document capture listeners in index.html & tp_4!)
  window.addEventListener("click", function(ev) {
    if (!ev.isTrusted) return;
    var el = ev.target && (ev.target.nodeType === 3 ? ev.target.parentElement : ev.target);
    while (el && el !== document.body && el !== document.documentElement) {
      var dl = (el.getAttribute && (el.getAttribute("data-lg") || el.getAttribute("data-lang") || el.getAttribute("data-language") || el.getAttribute("data-set-lang"))) || "";
      var oc = (el.getAttribute && el.getAttribute("onclick")) || "";
      var hit = "";
      if (dl && VALID_MAP[dl.toLowerCase()]) {
        hit = dl.toLowerCase();
      } else if (oc) {
        var m = oc.match(/(?:selectLangDirect|gatNavigateToLang|pickAppbarLang|gatSwitchLangInstant|selectLang|setLanguage|switchLang|changeLang|applyLang|setPricingLang|setAppLang|setLang)\s*\(\s*['"](en|he|fr|es|de|ru)['"]/i);
        if (m) hit = m[1].toLowerCase();
      }
      if (hit && VALID_MAP[hit]) {
        var isGlobeTrigger = (el.id === "globe-lang-btn" || /toggleLang/i.test(oc));
        if (!isGlobeTrigger) {
          window.gatSwitchLangInstant(hit, ev);
          return;
        }
      }
      el = el.parentElement;
    }
  }, true);

  window.addEventListener("popstate", function() {
    var urlLg = detectLangFromUrlNow();
    if (urlLg && urlLg !== (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase()) {
      window.gatSwitchLangInstant(urlLg, null, true);
    }
  });
})();
/* === GAT_BFCACHE_BACK_BUTTON_LANG_SYNC_V1 END === */


// === GAT_TP1_PRIV_BD_UPGRADE_START ===
try {
  var _PW_I18N = {"en": {"q1_title": "🕍 Conversion — Private Orthodox Beit Din (⚠️ Read Aliyah & Rabbanut Warning!)", "q1_sub": "Gush Etzion, Bnei Brak, Chabad, Giyur KeHalacha — NO immediate Aliyah; blocks Rabbanut marriage & future children's status without State Rabbanut conversion", "warn_badge": "🚨 CRITICAL WARNING • READ BEFORE CHOOSING A PRIVATE BEIT DIN", "warn_title": "🛑 The Brick-Wall Reality: Private Beit Din (Gush Etzion / Bnei Brak) = Zero Immediate Aliyah, Years of Limbo & Future Children's Marriage Block", "warn_body": "1. Give Up the Dream of Immediate Aliyah (You Hit a Brick Wall for Years): If you walk into Misrad HaPanim with a Private Beit Din certificate expecting immediate Aliyah, that dream hits a concrete wall. Clerks lock private conversion files into 'Tik Birur' inquiry limbo for 2 to 5+ years—meaning no immediate Aliyah status, no Teudat Zehut, no Sal Klita, and massive financial, time, and relationship damage.\n2. It Comes Back to Bite You AND Your Future Children: Misrad HaPanim and the State Rabbanut operate as a single gatekeeper. Even if you have an Israeli partner, the Chief Rabbinate 100% rejects private conversions for marriage registration in Israel and blocks your future children's Jewish marriage status later in life until you go through the State Rabbanut anyway.\n3. Thinking of Converting? Do NOT Waste a Second on a Private Beit Din (Why State Rabbanut in Israel Beats Chutz La'Aretz): There is no shortcut around the State Rabbanut. In Chutz La'Aretz (overseas), synagogues and rabbis mess people around for years before they even give up the support letters for a non-Jew to qualify for a Rabbanut conversion (plus a 9–12 month post-mikvah wait). In Israel there are hoops, but doing the State Rabbanut conversion ONCE in Israel is far faster and permanently settles your Aliyah, marriage, and children's status.", "silver_badge": "🌤️ THE SILVER LINING • ALREADY CONVERTED PRIVATELY? (~9-MONTH RABBANUT FAST-TRACK)", "silver_title": "✨ Already Converted Privately? How We Fast-Tracked State Rabbanut Conversion #2 in 9 Months (And Why the 3-Hour Screening Rabbi Is the Real Test)", "silver_body": "If you already completed a Private Beit Din conversion, don't despair—here is the silver lining:\n• You Aren't Starting From Zero: You've already converted, you know what to expect, you're Jewish, and you've been living a Jewish life. Often the State Rabbanut streamlines the process if they see you are serious based on their screening questions—which is exactly what our 700 Beit Din questions prep you for.\n• Our Real Experience (Effortless Final Beit Din vs. Two Rough 3-Hour Screening Rabbi Sessions): For us, the final 3-judge Beit Din was easy—they didn't even ask Rachel one question (I actually made them ask her one because it didn't feel right after how hard she prepared!). However, the screening process before the Beit Din with the one screening rabbi was rough: we went 2 times and spent 3 hours each time (6 hours total) getting grilled on Brachot, Kashrut, Shabbat, and everything—right down to: \"What songs do you sing at Beit Knesset on Friday night? Sing some for me right now.\" Rough—but we got it all done in 9 months, fast-tracked!\n• What You Must Have (Whether Conversion #1 or Conversion #2): You need a recognized Rav Melaveh (Sponsoring Rabbi), you need to bone up on the 700 screening & Beit Din questions and answers, and you need to know your Friday-night Shabbat songs, prayers, and Brachot.", "btn_guide": "📖 Open Full In-Depth Guide Page: All Private Beit Din Scenarios, Real-World Traps & 9-Month Fast-Track →", "btn_switch_state": "🏛️ Switch to State Rabbanut Track Instead (Recommended — Do It Once, The Right Way) →", "btn_continue_priv": "🕍 I Already Converted Privately (or Understand the Risks) — Continue to Question 2 →", "btn_bd700": "🕍 Drill 700 Screening Rabbi & Beit Din Q&As →", "btn_songs": "🎵 Practice 56 Friday-Night Songs & Brachot →", "btn_rabbi": "👨‍⚖️ Get Vetted Rav Melaveh Placement →", "table_status": "🚨 NO Immediate Aliyah at Local Branches (2–5+ Year 'Tik Birur' Freeze despite District Court rulings) & ❌ 100% Blocked by Chief Rabbinate for Marriage & Future Children's Status until you complete State Rabbanut Conversion/Validation."}, "he": {"q1_title": "🕍 גיור בבית דין אורתודוקסי פרטי (⚠️ קראו אזהרת עלייה ורבנות!)", "q1_sub": "גוש עציון, בני ברק, חב״ד, גיור כהלכה — אין עלייה מיידית; חוסם נישואין ברבנות ומעמד ילדים עתידיים ללא גיור ממלכתי", "warn_badge": "🚨 אזהרה קריטית • חובה לקרוא לפני בחירה בבית דין פרטי", "warn_title": "🛑 מציאות הקיר האטום: בית דין פרטי (גוש עציון / בני ברק) = אפס עלייה מיידית, שנים של הקפאה וחסימת נישואין לילדיכם", "warn_body": "1. תשכחו מחלום העלייה המיידית (נתקלים בקיר בטון לשנים): מי שמגיע למשרד הפנים עם תעודת גיור פרטית בציפייה לעלייה מיידית חוטף מכה קשה. הפקידים נועלים את התיק ב״תיק בירור״ ל-2 עד 5+ שנים — ללא מעמד עולה, ללא תעודת זהות, ללא סל קליטה, ותוך אובדן עצום של זמן, כסף ושחיקה זוגית.\n2. זה חוזר לפגוע בכם ובילדים העתידיים שלכם: משרד הפנים והרבנות פועלים כשומר סף אחד. גם אם יש לכם בן/בת זוג ישראלי/ת, הרבנות הראשית מסרבת ב-100% לרשום נישואין של מתגיירי בתי דין פרטיים וחוסמת בעתיד את רישום הנישואין של ילדיכם — עד שתעברו גיור ממלכתי ברבנות ממילא.\n3. חושבים להתגייר? אל תבזבזו שנייה על בית דין פרטי (מדוע גיור ממלכתי בישראל עדיף על חו״ל): אין קיצורי דרך עוקפי רבנות. בחו״ל בתי כנסת ורבנים מורחים מועמדים במשך שנים לפני שהם בכלל נותנים מכתבי תמיכה והמלצה לגיור מוכר. בישראל יש בירוקרטיה, אבל לעשות גיור ממלכתי דרך הרבנות בישראל פעם אחת ולתמיד זה מהיר בהרבה ופותר הכל לצמיתות.", "silver_badge": "🌤️ נקודת האור • כבר התגיירתם בפרטי? (מסלול מהיר של כ-9 חודשים ברבנות)", "silver_title": "✨ כבר עברתם גיור פרטי? כך סגרנו גיור שני מזורז ברבנות תוך 9 חודשים (ולמה שני מפגשי הסינון של 3 שעות הם המבחן האמיתי)", "silver_body": "אם כבר התגיירתם בבית דין פרטי, הנה נקודת האור:\n• אתם לא מתחילים מאפס: כבר התגיירתם, אתם יודעים למה לצפות, אתם יהודים וחיים אורח חיים יהודי. לעיתים קרובות הרבנות מקצרת ומזרזת את התהליך כשהם רואים שאתם רציניים על סמך שאלות הסינון — וזה בדיוק מה ש-700 שאלות בית הדין שלנו מכינות אתכם אליו.\n• הניסיון האישי שלנו (בית דין סופי קל מול 2 ראיונות סינון קשים של 3 שעות כל אחד): אצלנו בית הדין הסופי היה קל — הדיינים אפילו לא שאלו את רחל שאלה אחת (אני הכרחתי אותם לשאול אותה שאלה אחת כי זה לא הרגיש נכון אחרי כל ההכנה הקשה שלה!). לעומת זאת, תהליך הסינון לפני בית הדין עם הרב המסנן היה קשוח: באנו פעמיים וישבנו 3 שעות בכל פעם (6 שעות סה״כ!) עם אינספור שאלות על ברכות, כשרות, שבת והכל — כולל: ״אילו שירים אתם שרים בבית הכנסת בליל שבת? תשירו לי עכשיו״. קשוח — אבל סיימנו הכל תוך 9 חודשים במסלול מזורז!\n• מה חייבים (בין אם זה גיור ראשון או שני ברבנות): רב מלווה מוכר, שליטה מלאה ב-700 שאלות ותשובות הסינון ובית הדין, ושליטה ב-56 שירי ליל שבת, תפילות וברכות.", "btn_guide": "📖 פתחו את עמוד המדריך המלא: כל התרחישים, המלכודות והמסלול המהיר (9 חודשים) ברבנות ←", "btn_switch_state": "🏛️ עבור למסלול גיור ממלכתי ברבנות (מומלץ — לעשות זאת נכון פעם אחת) ←", "btn_continue_priv": "🕍 כבר התגיירתי בפרטי (או שאני מבין/ה את הסיכון) — המשך לשאלה 2 ←", "btn_bd700": "🕍 תרגול 700 שאלות הרב המסנן ובית הדין ←", "btn_songs": "🎵 תרגול 56 שירי ליל שבת, תפילות וברכות ←", "btn_rabbi": "👨‍⚖️ שיבוץ רב מלווה מוכר לרבנות ←", "table_status": "🚨 אין עלייה מיידית בלשכות (הקפאה של 2–5+ שנים ב׳תיק בירור׳ למרות פסיקות מחוזי) ו-❌ חסימה מוחלטת ברבנות הראשית לנישואין ולמעמד הילדים עד להשלמת גיור/אימות ממלכתי."}, "fr": {"q1_title": "🕍 Conversion — Beit Din Orthodoxe Privé (⚠️ Avertissement Aliyah & Rabbinat !)", "q1_sub": "Goush Etzion, Bnei Brak, Habad — ZÉRO Aliyah immédiate ; bloque mariage au Rabbinat & statut des futurs enfants sans conversion d'État", "warn_badge": "🚨 AVERTISSEMENT CRITIQUE • À LIRE AVANT DE CHOISIR UN BEIT DIN PRIVÉ", "warn_title": "🛑 La Réalité du Mur : Beit Din Privé (Goush Etzion / Bnei Brak) = Zéro Aliyah Immédiate & Blocage pour Vos Futurs Enfants", "warn_body": "1. Oubliez le rêve d'une Aliyah immédiate : Se présenter au Misrad HaPanim avec un certificat de Beit Din privé bloque votre dossier en 'Tik Birur' pendant 2 à 5+ ans — sans Teoudat Zehout, sans Sal Klita, avec une perte énorme de temps, d'argent et une pression terrible sur votre couple.\n2. Cela se retourne contre vous ET vos futurs enfants : Le Grand Rabbinat refuse à 100 % les conversions privées pour le mariage en Israël et bloque le statut de mariage juif de vos futurs enfants tant que vous n'avez pas refait/validé la conversion par le Rabbinat d'État.\n3. Vous envisagez de vous convertir ? Ne perdez pas une seconde en Beit Din privé : À l'étranger (Houtz La'Aretz), les synagogues et rabbins font traîner les candidats pendant des années avant même de donner les lettres de soutien. En Israël il y a des démarches, mais faire la conversion du Rabbinat d'État UNE SEULE FOIS en Israël est beaucoup plus rapide et définitif.", "silver_badge": "🌤️ LA BONNE NOUVELLE • DÉJÀ CONVERTI(E) AU PRIVÉ ? (VOIE RAPIDE ~9 MOIS)", "silver_title": "✨ Déjà Converti(e) en Privé ? Comment Nous Avons Bouclé le Rabbinat d'État en 9 Mois (Et Pourquoi les 2 Entretiens de 3h Sont le Vrai Test)", "silver_body": "Si vous avez déjà fait une conversion privée, voici le point positif :\n• Vous ne repartez pas de zéro : Vous êtes déjà converti(e), vous êtes juif(ve) et vivez une vie juive. Quand le Rabbinat voit que vous êtes sérieux lors des questions de présélection, le processus est souvent accéléré en ~9 mois.\n• Notre expérience vécue (Beit Din final facile vs deux entretiens de filtrage rudes de 3h chacun) : Pour nous, le Beit Din final fut facile — les juges n'ont même pas posé une seule question à Rachel (j'ai dû insister pour qu'ils lui en posent une tant elle avait travaillé !). En revanche, le filtrage avec le rabbin examinateur fut rude : 2 séances de 3 heures chacune (6h au total) de questions intenses sur les Brakhot, la Cacherout, Chabbat, et : « Quels chants chantez-vous à la synagogue le vendredi soir ? Chantez-m'en maintenant. » Rude — mais bouclé en 9 mois !\n• Ce qu'il vous faut (1re ou 2e conversion) : Un Rav Melaveh reconnu, maîtriser les 700 questions de filtrage/Beit Din et connaître les 56 chants de Chabbat & Brakhot.", "btn_guide": "📖 Ouvrir la Page Guide Complète : Tous les Scénarios Beit Din Privé & Voie Rapide de 9 Mois →", "btn_switch_state": "🏛️ Passer à la Voie du Rabbinat d'État (Recommandé — Le Faire Bien Une Seule Fois) →", "btn_continue_priv": "🕍 Déjà Converti(e) au Privé (ou Conscient(e) des Risques) — Continuer vers la Question 2 →", "btn_bd700": "🕍 S'entraîner aux 700 Questions de Filtrage & Beit Din →", "btn_songs": "🎵 Pratiquer les 56 Chants du Vendredi Soir & Brakhot →", "btn_rabbi": "👨‍⚖️ Obtenir un Rav Melaveh Reconnu →", "table_status": "🚨 ZÉRO Aliyah immédiate au guichet (gel de 2 à 5+ ans en 'Tik Birur') & ❌ Bloqué à 100 % par le Grand Rabbinat pour le mariage et le statut des futurs enfants sans validation d'État."}, "es": {"q1_title": "🕍 Conversión — Beit Din Ortodoxo Privado (⚠️ ¡Leer Advertencia Aliyá y Rabinato!)", "q1_sub": "Gush Etzion, Bnei Brak, Jabad — SIN Aliyá inmediata; bloquea boda en el Rabinato y estatus de futuros hijos sin conversión estatal", "warn_badge": "🚨 ADVERTENCIA CRÍTICA • LEER ANTES DE ELEGIR UN BEIT DIN PRIVADO", "warn_title": "🛑 La Realidad del Muro: Beit Din Privado (Gush Etzion / Bnei Brak) = Cero Aliyá Inmediata y Bloqueo para Tus Futuros Hijos", "warn_body": "1. Olvida el sueño de una Aliyá inmediata: Ir a Misrad HaPanim con un certificado de Beit Din privado esperando Aliyá inmediata es chocar contra un muro. Tu expediente queda congelado en 'Tik Birur' por 2 a 5+ años sin Teudat Zehut ni Sal Klita, destruyendo tu tiempo, dinero y relación.\n2. Te golpea a ti Y a tus futuros hijos: Incluso con pareja israelí, el Gran Rabinato rechaza al 100% las conversiones privadas para casarse en Israel y bloquea el estatus matrimonial judío de tus futuros hijos hasta que hagas la conversión del Rabinato Estatal de todos modos.\n3. ¿Pensando en convertirte? No pierdas ni un segundo en un Beit Din privado: En el extranjero (Jutz La'Aretz) las sinagogas y rabinos dan vueltas durante años antes de soltar las cartas de apoyo. En Israel hay trámites, pero hacer el Rabinato Estatal UNA SOLA VEZ en Israel es mucho más rápido y definitivo.", "silver_badge": "🌤️ EL LADO POSITIVO • ¿YA TE CONVERTISTE EN PRIVADO? (VÍA RÁPIDA ~9 MESES)", "silver_title": "✨ ¿Ya Hiciste Conversión Privada? Cómo Completamos el Rabinato Estatal en 9 Meses (Y Por Qué las 2 Entrevistas Filtro de 3 Horas Son la Verdadera Prueba)", "silver_body": "Si ya te convertiste en un Beit Din privado, aquí está el lado positivo:\n• No empiezas de cero: Ya te convertiste, sabes qué esperar, eres judío/a y vives una vida judía. Cuando el Rabinato ve que vas en serio en las preguntas de filtro, suele agilizar el proceso en ~9 meses.\n• Nuestra experiencia real (Beit Din final fácil vs. dos duras entrevistas filtro de 3 horas): Para nosotros, el Beit Din final fue fácil — ni siquiera le hicieron una pregunta a Rachel (¡yo hice que le preguntaran una porque no parecía justo después de tanto estudio!). Pero el filtro previo con el rabino evaluador fue duro: fuimos 2 veces durante 3 horas cada vez (6 horas en total) con preguntas intensas sobre Brajot, Kashrut, Shabat y: «¿Qué canciones cantan en la sinagoga el viernes por la noche? Cántenme algunas ahora». Duro, ¡pero lo logramos todo en 9 meses!\n• Lo que necesitas (sea tu 1ª o 2ª conversión): Un Rav Melaveh reconocido, dominar las 700 preguntas de filtro/Beit Din y saber las 56 canciones de Shabat y Brajot.", "btn_guide": "📖 Abrir la Página Guía Completa: Todos los Escenarios del Beit Din Privado y Vía Rápida de 9 Meses →", "btn_switch_state": "🏛️ Cambiar a la Vía del Rabinato Estatal (Recomendado — Hacerlo Bien Una Sola Vez) →", "btn_continue_priv": "🕍 Ya Me Convertí en Privado (o Entiendo los Riesgos) — Continuar a la Pregunta 2 →", "btn_bd700": "🕍 Practicar las 700 Preguntas de Filtro y Beit Din →", "btn_songs": "🎵 Practicar los 56 Cantos de Shabat y Brajot →", "btn_rabbi": "👨‍⚖️ Conseguir un Rav Melaveh Reconocido →", "table_status": "🚨 SIN Aliyá inmediata en ventanilla (congelación de 2 a 5+ años en 'Tik Birur') y ❌ 100% Bloqueado por el Gran Rabinato para matrimonio y futuros hijos sin conversión estatal."}, "de": {"q1_title": "🕍 Konversion — Privates Orthodoxes Beit Din (⚠️ Alija- & Rabbinats-Warnung!)", "q1_sub": "Gush Etzion, Bnei Brak, Chabad — KEINE sofortige Alija; blockiert Rabbinats-Heirat & Kinderstatus ohne Staats-Giur", "warn_badge": "🚨 KRITISCHE WARNUNG • VOR DER WAHL EINES PRIVATEN BEIT DIN LESEN", "warn_title": "🛑 Die harte Realität: Privates Beit Din (Gush Etzion / Bnei Brak) = Keine sofortige Alija & Blockade für zukünftige Kinder", "warn_body": "1. Verabschieden Sie sich vom Traum der sofortigen Alija: Wer mit einem privaten Giur-Zertifikat zum Misrad HaPanim geht, prallt gegen eine Mauer. Die Akte wird für 2 bis 5+ Jahre im 'Tik Birur' eingefroren — ohne Teudat Zehut, ohne Sal Klita, mit enormem Zeit-, Geld- und Beziehungsverlust.\n2. Es trifft Sie UND Ihre zukünftigen Kinder: Selbst mit israelischem Partner lehnt das Oberrabbinat private Konversionen für Hochzeiten in Israel zu 100 % ab und blockiert die Heiratsregistrierung Ihrer zukünftigen Kinder, bis Sie den staatlichen Rabbinats-Giur ohnehin nachholen.\n3. Sie denken über Giur nach? Verschwenden Sie keine Sekunde an ein privates Beit Din: Im Ausland (Chutz La'Aretz) halten Gemeinden und Rabbiner Kandidaten jahrelang hin, bevor sie Empfehlungsschreiben ausstellen. In Israel gibt es Hürden, aber den staatlichen Rabbinats-Giur EINMAL in Israel zu machen, ist viel schneller und endgültig.", "silver_badge": "🌤️ DER LICHTBLICK • BEREITS PRIVAT KONVERTIERT? (~9-MONATE-FAST-TRACK)", "silver_title": "✨ Bereits privat konvertiert? Wie wir den Staatsrabbinats-Giur #2 in 9 Monaten geschafft haben (Und warum die zwei 3-Stunden-Screenings der echte Test sind)", "silver_body": "Wenn Sie bereits privat konvertiert sind, ist hier der Lichtblick:\n• Sie fangen nicht bei Null an: Sie sind bereits konvertiert, wissen was Sie erwartet, sind jüdisch und leben jüdisch. Wenn das Staatsrabbinat in den Screening-Fragen Ihren Ernst sieht, wird der Prozess oft auf ~9 Monate verkürzt.\n• Unsere echte Erfahrung (Leichtes finales Beit Din vs. zwei harte 3-stündige Screening-Termine): Für uns war das finale Beit Din leicht — sie stellten Rachel nicht einmal eine einzige Frage (ich bestand darauf, dass sie ihr eine stellen, weil sie sich so intensiv vorbereitet hatte!). Hart war jedoch das Screening beim prüfenden Rabbiner: Wir waren 2-mal je 3 Stunden dort (6 Stunden gesamt!) mit tiefgehenden Fragen zu Brachot, Kaschrut, Schabbat und: ‚Welche Lieder singt ihr am Freitagabend in der Synagoge? Singt mir jetzt welche vor.‘ Hart — aber in 9 Monaten komplett erledigt!\n• Was Sie brauchen (ob 1. oder 2. Giur): Einen anerkannten Rav Melaveh, Training der 700 Screening-/Beit-Din-Fragen und die 56 Schabbat-Lieder & Brachot.", "btn_guide": "📖 Vollständige Leitfaden-Seite öffnen: Alle Privat-Beit-Din-Szenarien & 9-Monate-Fast-Track →", "btn_switch_state": "🏛️ Zum Staatlichen Rabbinats-Track wechseln (Empfohlen — Einmal richtig machen) →", "btn_continue_priv": "🕍 Bereits privat konvertiert (oder Risiken verstanden) — Weiter zu Frage 2 →", "btn_bd700": "🕍 700 Screening- & Beit-Din-Fragen trainieren →", "btn_songs": "🎵 56 Freitagabend-Lieder & Brachot üben →", "btn_rabbi": "👨‍⚖️ Anerkannten Rav Melaveh anfragen →", "table_status": "🚨 KEINE sofortige Alija am Schalter (2–5+ Jahre 'Tik Birur'-Blockade) & ❌ 100 % vom Oberrabbinat für Heirat und zukünftige Kinder blockiert ohne staatlichen Rabbinats-Giur."}, "ru": {"q1_title": "🕍 Гиюр — Частный ортодоксальный Бейт-Дин (⚠️ Важное предупреждение об Алие и Раввинате!)", "q1_sub": "Гуш-Эцион, Бней-Брак, Хабад — НЕТ мгновенной Алии; блокирует брак в Раввинате и статус будущих детей без гос. гиюра", "warn_badge": "🚨 КРИТИЧЕСКОЕ ПРЕДУПРЕЖДЕНИЕ • ПРОЧТИТЕ ПЕРЕД ВЫБОРОМ ЧАСТНОГО БЕЙТ-ДИНА", "warn_title": "🛑 Жесткая реальность: Частный Бейт-Дин (Гуш-Эцион / Бней-Брак) = Ноль мгновенной Алии и проблемы для будущих детей", "warn_body": "1. Забудьте о мечте про мгновенную Алию (бетонная стена на годы): Придя в МВД (Мисрад а-Пним) с сертификатом частного Бейт-Дина в ожидании быстрой Алии, вы упретесь в стену. Дело замораживают в «Тик Бирур» на 2–5+ лет — без Теудат-Зеута и Саль Клиты, с огромной потерей времени, денег и ударом по отношениям.\n2. Это ударит по вам И вашим будущим детям: Даже если у вас есть партнер-израильтянин, Главный раввинат на 100% отвергает частные гиюры для брака в Израиле и блокирует брачный статус ваших будущих детей, пока вы все равно не пройдете государственный гиюр.\n3. Думаете о гиюре? Не тратьте ни секунды на частный Бейт-Дин (почему гос. Раввинат в Израиле быстрее, чем в Хуц ла-Арец): В диаспоре синагоги и раввины годами морочат голову, прежде чем даже дать письма поддержки для допуска к гиюру. В Израиле есть свои круги бюрократии, но пройти гос. гиюр в Раввинате ОДИН РАЗ в Израиле намного быстрее и решает всё навсегда.", "silver_badge": "🌤️ ХОРОШАЯ НОВОСТЬ • УЖЕ ПРОШЛИ ЧАСТНЫЙ ГИЮР? (УСКОРЕННЫЙ ПУТЬ ~9 МЕСЯЦЕВ)", "silver_title": "✨ Уже прошли частный гиюр? Как мы прошли гос. гиюр #2 в Раввинате за 9 месяцев (и почему два 3-часовых отборочных интервью — главный экзамен)", "silver_body": "Если вы уже прошли частный Бейт-Дин, вот хорошая новость:\n• Вы не начинаете с нуля: Вы уже прошли гиюр, знаете чего ожидать, вы еврей/еврейка и живете еврейской жизнью. Часто в Раввинате ускоряют процесс, когда видят вашу серьезность на отборочных вопросах — именно к ним вас готовят наши 700 вопросов Бейт-Дина.\n• Наш личный опыт (Легкий финальный Бейт-Дин против двух жестких 3-часовых интервью с проверяющим раввином): Для нас финальный Бейт-Дин был легким — Рахель даже не задали ни одного вопроса (я сам настоял, чтобы ей задали хотя бы один вопрос, потому что она так много готовилась!). Зато отборочный процесс до Бейт-Дина у проверяющего раввина был реально жестким: мы ходили 2 раза по 3 часа каждый раз (6 часов всего!) — сотни вопросов по брахот, кашруту, Шаббату и просьба: «Какие песни вы поете в синагоге в пятницу вечером? Спойте мне прямо сейчас». Жестко — но мы уложились за 9 месяцев по ускоренному пути!\n• Что необходимо (будь то 1-й или 2-й гиюр в Раввинате): Признанный Рав Мелаве, подготовка по 700 вопросам и знание 56 субботних песен и брахот.", "btn_guide": "📖 Открыть полную страницу-гид: Все сценарии частного Бейт-Дина и быстрый путь за 9 месяцев →", "btn_switch_state": "🏛️ Переключиться на государственный гиюр Раввината (Рекомендуется — сделать один раз правильно) →", "btn_continue_priv": "🕍 Я уже прошел(ла) частный гиюр (или понимаю риски) — Перейти к Вопросу 2 →", "btn_bd700": "🕍 Тренировать 700 вопросов раввина и Бейт-Дина →", "btn_songs": "🎵 Учить 56 песен Шаббата и брахот →", "btn_rabbi": "👨‍⚖️ Подобрать признанного Рава Мелаве →", "table_status": "🚨 НЕТ мгновенной Алии в отделениях МВД (заморозка на 2–5+ лет в «Тик Бирур») и ❌ 100% блокировка брака и статуса будущих детей в Главном раввинате без гос. гиюра."}};
  var _PW_URLS = {"en": "/gush-etzion-private-conversion-aliyah/", "he": "/he/giyur-prati-gush-etzion-bnei-brak-rabbanut-aliyah/", "fr": "/fr/conversion-privee-gush-etzion-bnei-brak-aliyah-rabbinat/", "es": "/es/conversion-privada-gush-etzion-bnei-brak-aliya-rabinato/", "de": "/de/privater-giur-gush-etzion-bnei-brak-alija-rabbinat/", "ru": "/ru/chastnyj-giyur-gush-ecion-bnej-brak-repatriaciya-ravvinat/"};
  if (window.GAT_6LANG_PACK) {
    Object.keys(window.GAT_6LANG_PACK).forEach(function(lg) {
      var pk = window.GAT_6LANG_PACK[lg];
      var pw = _PW_I18N[lg] || _PW_I18N.en;
      var pUrl = _PW_URLS[lg] || _PW_URLS.en;
      if (pk && pk.res && pk.res.priv_bd) {
        pk.res.priv_bd[0] = pw.warn_badge;
        pk.res.priv_bd[1] = pw.warn_title;
        pk.res.priv_bd[2] = pw.warn_body + '\n\n' + pw.silver_title + '\n' + pw.silver_body;
        pk.res.priv_bd[3] = [
          [pw.btn_guide, pUrl],
          [pw.btn_bd700, '/app/?module=beit-din-150&lang=' + lg],
          [pw.btn_songs, '/app/?module=songs-prayers&lang=' + lg],
          [pw.btn_rabbi, '/concierge-booking/?sku=concierge_rabbi_349&lang=' + lg]
        ];
      }
    });
  }
} catch (e) {}
// === GAT_TP1_PRIV_BD_UPGRADE_END ===

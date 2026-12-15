/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_7_spok_drag_seo_search_dir.js
 * Blocks: 54..64 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 54 (L18659..L18672)] ==================== */
try {
// === GAT HIGH-CONTRAST FAQ ANSWER STYLING (ALL 6 LANGUAGES) ===
(function() {
  function injectFaqContrastCss() {
    if (document.getElementById('gat-faq-contrast-css')) return;
    var st = document.createElement('style');
    st.id = 'gat-faq-contrast-css';
    st.textContent = '\n      /* High-Contrast FAQ Answer Lock across all tabs & 6 languages */\n      [id^="gat-tab-faq-"] details,\n      .gat-faq-section details,\n      section.view details:not(#gat-seo-hub-details) {\n        background: #ffffff !important;\n        border: 1.5px solid #94a3b8 !important;\n        border-radius: 14px !important;\n        padding: 10px 12px !important;\n        margin-bottom: 12px !important;\n        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08) !important;\n        opacity: 1 !important;\n      }\n      [id^="gat-tab-faq-"] details summary,\n      .gat-faq-section details summary {\n        background: #0f172a !important;\n        color: #ffffff !important;\n        padding: 12px 14px !important;\n        border-radius: 10px !important;\n        font-weight: 800 !important;\n        opacity: 1 !important;\n      }\n      [id^="gat-tab-faq-"] details > *:not(summary),\n      [id^="gat-tab-faq-"] details p,\n      [id^="gat-tab-faq-"] details div,\n      .gat-faq-section details > *:not(summary),\n      .gat-faq-section details p,\n      .gat-faq-section details div {\n        color: #0f172a !important;\n        background: #f8fafc !important;\n        opacity: 1 !important;\n        -webkit-text-fill-color: #0f172a !important;\n        font-weight: 600 !important;\n        font-size: 14px !important;\n        line-height: 1.55 !important;\n        padding: 12px 14px !important;\n        margin-top: 8px !important;\n        border-radius: 10px !important;\n        border: 1px solid #cbd5e1 !important;\n      }';
    document.head.appendChild(st);
  }
  injectFaqContrastCss();
  document.addEventListener('DOMContentLoaded', injectFaqContrastCss);
  window.addEventListener('load', injectFaqContrastCss);
})();
} catch (_gatBlkErr_54) {
  console.error('[GAT Block 54 Runtime Boundary Caught Error]:', _gatBlkErr_54);
}


/* ==================== [GAT ISOLATED BLOCK 55 (L18673..L18739)] ==================== */
try {
// === GAT WHATSAPP SHARE PREVIEW CACHE-BUSTER (v=w8181) ===
(function() {
  var SHARE_VER = 'w8181';
  function appendShareVersion(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return rawUrl;
    try {
      var u = new URL(rawUrl, window.location.origin);
      if (u.hostname.indexOf('giyuraliyahtrack.com') === -1 && u.hostname.indexOf('localhost') === -1) return rawUrl;
      u.searchParams.set('s', SHARE_VER);
      return u.toString();
    } catch (e) {
      var sep = rawUrl.indexOf('?') === -1 ? '?' : '&';
      return rawUrl.replace(/[?&]s=[^&#]*/, '') + sep + 's=' + SHARE_VER;
    }
  }
  window.__gatAppendShareVer = appendShareVersion;

  if (typeof Navigator !== 'undefined' && Navigator.prototype && typeof Navigator.prototype.share === 'function' && !Navigator.prototype.share.__gatBusted) {
    var origShare = Navigator.prototype.share;
    var wrappedShare = function(data) {
      if (data && typeof data === 'object') {
        var cloned = Object.assign({}, data);
        if (cloned.title && typeof cloned.title === 'string') {
          cloned.title = cloned.title.replace(/[\uD800-\uDFFF\uFFFD]/g, '').trim();
        }
        if (cloned.url) cloned.url = appendShareVersion(cloned.url);
        if (cloned.text && typeof cloned.text === 'string') {
          cloned.text = cloned.text.replace(/[\uD800-\uDFFF\uFFFD]/g, '').trim();
          cloned.text = cloned.text.replace(/https?:\/\/giyuraliyahtrack\.com[^\s]*/g, function(m) {
            return appendShareVersion(m);
          });
        }
        return origShare.call(this, cloned);
      }
      return origShare.call(this, data);
    };
    wrappedShare.__gatBusted = true;
    try {
      Object.defineProperty(Navigator.prototype, 'share', {
        value: wrappedShare,
        configurable: true,
        writable: true
      });
    } catch (e) {}
  }

  if (typeof Clipboard !== 'undefined' && Clipboard.prototype && typeof Clipboard.prototype.writeText === 'function' && !Clipboard.prototype.writeText.__gatBusted) {
    var origClip = Clipboard.prototype.writeText;
    var wrappedClip = function(txt) {
      if (typeof txt === 'string' && txt.indexOf('giyuraliyahtrack.com') !== -1) {
        txt = txt.replace(/https?:\/\/giyuraliyahtrack\.com[^\s]*/g, function(m) {
          return appendShareVersion(m);
        });
      }
      return origClip.call(this, txt);
    };
    wrappedClip.__gatBusted = true;
    try {
      Object.defineProperty(Clipboard.prototype, 'writeText', {
        value: wrappedClip,
        configurable: true,
        writable: true
      });
    } catch (e) {}
  }
})();
} catch (_gatBlkErr_55) {
  console.error('[GAT Block 55 Runtime Boundary Caught Error]:', _gatBlkErr_55);
}


/* ==================== [GAT ISOLATED BLOCK 56 (L18740..L18970)] ==================== */
try {
// === GAT SPOK UNIFIED CONTROLLER: POINTER-CAPTURE DRAG + UNIVERSAL OPEN + INTAKE FORM ===
(function() {
  var fabCss = document.createElement("style");
  fabCss.id = "gat-clean-spok-fab-css";
  fabCss.textContent = [
    "#gat-legacy-noop-fab, #gat-hd-fab, #gat-ask-spok-bottom-pill, #gat-spok-first-time-callout, #gat-v16-ask-spok-pill, #gat-v17-callout-pill, #gat-floating-ask-spok-pill { display: none !important; visibility: hidden !important; pointer-events: none !important; }",
    "#gat-legacy-disabled-spok-fab {",
    "  width: 56px !important;",
    "  height: 56px !important;",
    "  border-radius: 50% !important;",
    "  background: radial-gradient(circle at 65% 72%, #039be5 0%, #0277bd 48%, #0a355c 100%) !important;",
    "  border: 2.5px solid #29b6f6 !important;",
    "  box-shadow: 0 0 0 5px rgba(56, 189, 248, 0.24), 0 8px 20px rgba(2, 119, 189, 0.45) !important;",
    "  color: #ffffff !important;",
    "  align-items: center !important;",
    "  justify-content: center !important;",
    "  cursor: grab !important;",
    "  z-index: 2147483640 !important;",
    "  user-select: none !important;",
    "  -webkit-user-select: none !important;",
    "  touch-action: none !important;",
    "  padding: 0 !important;",
    "  margin: 0 !important;",
    "}",
    "#gat-legacy-disabled-spok-fab:active { cursor: grabbing !important; }",
"#gat-hero-inline-spok-row { max-width: 100% !important; box-sizing: border-box !important; flex-wrap: nowrap !important; padding-left: 0 !important; padding-right: 0 !important; min-height: 56px !important; }",
    "#gat-hero-inline-spok-pill { white-space: nowrap !important; max-width: calc(100% - 68px) !important; overflow: hidden !important; text-overflow: ellipsis !important; transform: none !important; animation: none !important; transition: none !important; }",
    "#gat-spok-first-time-callout {",
    "  position: fixed !important;",
    "  display: inline-flex !important;",
    "  direction: ltr !important;",
    "  align-items: center !important;",
    "  gap: 8px !important;",
    "  background: rgba(255, 255, 255, 0.95) !important;",
    "  border: 2px solid #29b6f6 !important;",
    "  border-radius: 999px !important;",
    "  padding: 6px 14px 6px 10px !important;",
    "  box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.18), 0 6px 18px rgba(8, 37, 72, 0.22) !important;",
    "  z-index: 2147483639 !important;",
    "  cursor: pointer !important;",
    "  user-select: none !important;",
    "  -webkit-user-select: none !important;",
    "  white-space: nowrap !important;",
    "}",
    "#gat-spok-first-time-callout .gat-ft-ai-icon {",
    "  font-size: 26px !important;",
    "  line-height: 1 !important;",
    "  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35)) !important;",
    "}",
    "#gat-spok-first-time-callout .gat-ft-ask-txt {",
    "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;",
    "  font-size: 16px !important;",
    "  font-weight: 900 !important;",
    "  letter-spacing: 0.5px !important;",
    "  text-transform: uppercase !important;",
    "  color: #082548 !important;",
    "  line-height: 1 !important;",
    "}",
    "#gat-spok-first-time-callout .gat-ft-arrow {",
    "  font-size: 20px !important;",
    "  font-weight: 900 !important;",
    "  color: #0284c7 !important;",
    "  line-height: 1 !important;",
    "}"
  ].join("\n");
  (document.head || document.documentElement).appendChild(fabCss);

  return; /* disabled legacy gat_spok_clean_pos_v3 controller */ var POS_KEY = "gat_spok_clean_pos_v3";

  function getSavedCoords() {
    try {
      var raw = localStorage.getItem(POS_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (p && typeof p.left === "number" && typeof p.top === "number") return p;
    } catch (e) {}
    return null;
  }

  function clampToViewport(leftPx, topPx) {
    var vw = window.innerWidth || 375;
    var vh = window.innerHeight || 667;
    return {
      left: Math.max(8, Math.min(vw - 64, Math.round(leftPx))),
      top: Math.max(10, Math.min(vh - 70, Math.round(topPx)))
    };
  }

  var SPOK_OPENED_KEYS = [];
  var i18nCalloutCache = {"en": "ASK SPOK", "he": "שאל את ספוק", "fr": "DEMANDER À SPOK", "es": "PREGUNTAR A SPOK", "de": "SPOK FRAGEN", "ru": "СПРОСИТЬ СПОКА"};

  function getActivePageLang() {
    var p = (window.location.pathname || "/").toLowerCase();
    var m = p.match(/^\/(he|fr|es|de|ru)(\/|$)/);
    if (m) return m[1];
    var hl = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].indexOf(hl) !== -1 && hl !== "en") return hl;
    try {
      var ls = (localStorage.getItem("gat_lang") || localStorage.getItem("zehut_lang") || "").slice(0, 2).toLowerCase();
      if (["en", "he", "fr", "es", "de", "ru"].indexOf(ls) !== -1) return ls;
    } catch (e) {}
    return ["en", "he", "fr", "es", "de", "ru"].indexOf(hl) !== -1 ? hl : "en";
  }

  function fetchI18nCalloutLabel(lang, cb) {
    if (i18nCalloutCache[lang]) {
      cb(i18nCalloutCache[lang]);
      return;
    }
    // Check if page already loaded i18n JSON into window.i18nData / window.dict / DOM data-i18n
    try {
      var dictCand = (window.i18nData && window.i18nData[lang]) || window.currentI18nDict || window.i18nDict || null;
      if (dictCand && dictCand.spok_ask_callout) {
        i18nCalloutCache[lang] = dictCand.spok_ask_callout;
        cb(dictCand.spok_ask_callout);
        return;
      }
    } catch (e) {}
    fetch("/i18n/" + lang + ".json")
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d && d.spok_ask_callout) {
          i18nCalloutCache[lang] = d.spok_ask_callout;
          cb(d.spok_ask_callout);
        }
      })
      .catch(function() {});
  }

    function shouldHideAskSpokForever() {
    return true;
  };

  window.__gatSpokTurnCount = 0;
  window.__gatSpokRecentChat = [];
  var lastUserMsg = "";

  function hookSendHelpdeskMsg() {
    if (typeof window.sendGatHelpdeskMsg === "function" && !window.sendGatHelpdeskMsg.__gatIntakeHooked) {
      var origSend = window.sendGatHelpdeskMsg;
      var wrappedSend = function(presetText) {
        var inp = document.getElementById("gat-hd-input") || document.getElementById("gat-hd-in");
        var msg = (typeof presetText === "string" && presetText.trim()) ? presetText.trim() : (inp && inp.value ? inp.value.trim() : "");
        if (msg) {
          lastUserMsg = msg;
          window.__gatSpokTurnCount += 1;
          window.__gatSpokRecentChat.push("User: " + msg);
        }

        if (msg && window.__gatIsHumanOrProblemQuery(msg)) {
          var msgsBox = document.getElementById("gat-hd-msgs");
          if (msgsBox) {
            if (inp && !presetText) inp.value = "";
            var uDiv = document.createElement("div");
            uDiv.className = "gat-hd-msg user";
            uDiv.style.cssText = "display:flex;justify-content:flex-end;margin:8px 0;";
            uDiv.innerHTML = '<div style="background:#0284c7;color:#fff;padding:10px 14px;border-radius:16px 16px 4px 16px;max-width:85%;font-size:14px;font-weight:600;line-height:1.4;">' +
              msg.replace(/</g, "&lt;").replace(/>/g, "&gt;") + '</div>';
            msgsBox.appendChild(uDiv);

            var bDiv = document.createElement("div");
            bDiv.className = "gat-hd-msg bot";
            bDiv.style.cssText = "margin:10px 0;";
            bDiv.innerHTML = '<div class="gat-hd-bubble" style="background:#ffffff;border:1.5px solid #cbd5e1;border-radius:16px;padding:14px;box-shadow:0 2px 8px rgba(15,23,42,0.06);">' +
              window.__gatBuildSpokIntakeHTML(msg) + '</div>';
            msgsBox.appendChild(bDiv);
            msgsBox.scrollTop = msgsBox.scrollHeight;
            return;
          }
        }
        return origSend.apply(this, arguments);
      };
      wrappedSend.__gatIntakeHooked = true;
      window.sendGatHelpdeskMsg = wrappedSend;
    }
  }
  hookSendHelpdeskMsg();
  setInterval(hookSendHelpdeskMsg, 400);

  var chatObs = new MutationObserver(function(mutations) {
    if (!isSpokDrawerOpen()) return;
    try {
      if (localStorage.getItem("gat_spok_intro_completed_v5") === "1" && !isFirstOpenInThisTab && isSpokDrawerOpen()) {
        var mb = document.getElementById("gat-hd-msgs");
        var fb = mb && mb.querySelector(".gat-hd-bubble");
        if (fb && fb.getAttribute("data-wb-shortened") !== "1") {
          fb.setAttribute("data-wb-shortened", "1");
          applyWelcomeBackToFirstBubble();
        }
      }
    } catch (e) {}
    for (var i = 0; i < mutations.length; i++) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var node = added[j];
        if (!node || node.nodeType !== 1) continue;
        var html = node.innerHTML || "";
        var txt = (node.textContent || "").trim();
        if (html.indexOf("gat-spok-intake-card") !== -1 || html.indexOf("gat-spok-open-intake-btn") !== -1) continue;

        if (txt.indexOf("unmatched peace of mind") !== -1 || (window.__gatIsHumanOrProblemQuery(lastUserMsg) && txt.indexOf("Book Human Dossier Audit") !== -1)) {
          var targetCard = node.querySelector(".gat-hd-bubble") || node;
          targetCard.innerHTML = window.__gatBuildSpokIntakeHTML(lastUserMsg);
          lastUserMsg = "";
          continue;
        }

        var bub = node.classList && node.classList.contains("gat-hd-bubble") ? node : (node.querySelector ? node.querySelector(".gat-hd-bubble") : null);
        if (bub && window.__gatSpokTurnCount >= 1 && txt.length > 60 && bub.getAttribute("data-intake-btn-added") !== "1") {
          bub.setAttribute("data-intake-btn-added", "1");
          var lg = getLang();
          var L = (typeof SPOK_UI_I18N !== 'undefined' && (SPOK_UI_I18N[lg] || SPOK_UI_I18N.en)) || { quickEscBtn: '💬 Need Human Help?' };
          var escWrap = document.createElement("div");
          escWrap.className = "gat-spok-open-intake-btn";
          escWrap.style.marginTop = "10px";
          escWrap.innerHTML =
            '<button type="button" onclick="window.__gatOpenInlineSpokIntake(this)" style="width:100%;padding:9px 12px;border-radius:9px;border:1.5px solid #0284c7;background:#f0f9ff;color:#0369a1;font-size:12.5px;font-weight:800;cursor:pointer;">' +
            L.quickEscBtn + '</button>';
          bub.appendChild(escWrap);
        }
      }
    }
  });

  if (document.body) {
    chatObs.observe(document.body, { childList: true, subtree: true });
  } else {
    window.addEventListener("DOMContentLoaded", function() {
      chatObs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
} catch (_gatBlkErr_56) {
  console.error('[GAT Block 56 Runtime Boundary Caught Error]:', _gatBlkErr_56);
}


/* ==================== [GAT ISOLATED BLOCK 57 (L18971..L18997)] ==================== */
try {
// === END GAT SPOK UNIFIED CONTROLLER ===
// === GAT INSTANT LANGUAGE SWITCH PRE-WARMER (LOADS ONCE, ZERO RE-DOWNLOAD) ===
(function() {
  if (window.__gatLangPrewarmerActive) return;
  window.__gatLangPrewarmerActive = true;
  window.addEventListener("load", function() {
    setTimeout(function() {
      var ua = (navigator && navigator.userAgent) || "";
      if (navigator.webdriver || /bot|crawler|spider|google|bing|yandex|headless/i.test(ua)) return;
      var curPath = window.location.pathname || "/";
      if (curPath.indexOf("/app") === 0) return;
      ["en", "he", "fr", "es", "de", "ru"].forEach(function(lg) {
        var link = document.querySelector('link[rel="alternate"][hreflang="' + lg + '"]');
        if (!link || !link.href) return;
        try {
          var u = new URL(link.href, window.location.origin);
          if (u.pathname === curPath) return;
          var l = document.createElement("link");
          l.rel = "prefetch";
          l.href = u.pathname;
          l.as = "document";
          document.head.appendChild(l);
        } catch (e) {}
      });
    }, 1000);
  }, { once: true });
})();
} catch (_gatBlkErr_57) {
  console.error('[GAT Block 57 Runtime Boundary Caught Error]:', _gatBlkErr_57);
}


/* ==================== [GAT ISOLATED BLOCK 58 (L18998..L19059)] ==================== */
try {
/* === BLOCK 58: RETIRED 7.5MB IDLE /APP/ PRELOADER (KEEPS UPLOAD RATE-LIMIT CLEANUP) === */
(function clearStaleUploadRateLimitsOnBoot() {
  try {
    for (var rk = localStorage.length - 1; rk >= 0; rk--) {
      var kName = localStorage.key(rk) || "";
      if (/rate|cooldown|throttle|lockout|upload_ts|scan_ts|burst/i.test(kName)) {
        localStorage.removeItem(kName);
      }
    }
  } catch (e) {}
})();
} catch (_gatBlkErr_58) {
  console.error('[GAT Block 58 Runtime Boundary Caught Error]:', _gatBlkErr_58);
}


/* ==================== [GAT ISOLATED BLOCK 59 (L19060..L19296)] ==================== */
try {
// === GAT V16: SMALL-SCREEN TOP-ALIGN / LARGE-SCREEN CENTER + GUARANTEED ASK SPOK PILL ===
(function(){ return; /* disabled: static HTML in onboarding_trajectory.js owns Ask Spok text */
  var DRAG_DONE_KEY = 'gat_spok_dragged_once_v1';
  var INTRO_SEEN_KEY = 'gat_spok_intro_completed_v5';

  var DRAG_TIP_I18N = {
    en: '\ud83d\udca1 <strong>Tip:</strong> You can drag this window (by its top bar) or the \ud83d\udd96 icon anywhere on your screen.',
    he: '\ud83d\udca1 <strong>\u05d8\u05d9\u05e4:</strong> \u05e0\u05d9\u05ea\u05df \u05dc\u05d2\u05e8\u05d5\u05e8 \u05d0\u05ea \u05d4\u05d7\u05dc\u05d5\u05df \u05d4\u05d6\u05d4 (\u05de\u05d4\u05e4\u05e1 \u05d4\u05e2\u05dc\u05d9\u05d5\u05df) \u05d0\u05d5 \u05d0\u05ea \u05db\u05e4\u05ea\u05d5\u05e8 \u05d4-\ud83d\udd96 \u05dc\u05db\u05dc \u05de\u05e7\u05d5\u05dd \u05d1\u05de\u05e1\u05da.',
    fr: '\ud83d\udca1 <strong>Astuce :</strong> Vous pouvez d\u00e9placer cette fen\u00eatre (par sa barre sup\u00e9rieure) ou l\u2019ic\u00f4ne \ud83d\udd96 n\u2019importe o\u00f9 sur l\u2019\u00e9cran.',
    es: '\ud83d\udca1 <strong>Consejo:</strong> Puedes arrastrar esta ventana (desde su barra superior) o el icono \ud83d\udd96 a cualquier parte de la pantalla.',
    de: '\ud83d\udca1 <strong>Tipp:</strong> Sie k\u00f6nnen dieses Fenster (an der oberen Leiste) oder das \ud83d\udd96-Symbol frei auf dem Bildschirm verschieben.',
    ru: '\ud83d\udca1 <strong>\u0421\u043e\u0432\u0435\u0442:</strong> \u0412\u044b \u043c\u043e\u0436\u0435\u0442\u0435 \u043f\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u044c \u044d\u0442\u043e \u043e\u043a\u043d\u043e (\u0437\u0430 \u0432\u0435\u0440\u0445\u043d\u044e\u044e \u043f\u0430\u043d\u0435\u043b\u044c) \u0438\u043b\u0438 \u0437\u043d\u0430\u0447\u043e\u043a \ud83d\udd96 \u0432 \u043b\u044e\u0431\u043e\u0435 \u043c\u0435\u0441\u0442\u043e \u044d\u043a\u0440\u0430\u043d\u0430.'
  };

  function getLang(){
    var m=(location.pathname||'/').toLowerCase().match(/^\/(he|fr|es|de|ru)(\/|$)/);
    return m ? m[1] : (localStorage.getItem('gat_lang')||'en').slice(0,2).toLowerCase();
  }

  function isHomeUrl(){
    var p=(location.pathname||'/').replace(/\/index\.html$/i,'/');
    return /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
  }

  function isUnonboardedOnHome(){
    if(!isHomeUrl()) return false;
    var v0=document.getElementById('view-0');
    if(!v0 || getComputedStyle(v0).display==='none') return false;
    var hub=document.getElementById('gat-onboarded-active-hub');
    if(hub && getComputedStyle(hub).display!=='none' && hub.offsetHeight>40) return false;
    if(typeof window.isGatOnboardingComplete==='function' && window.isGatOnboardingComplete()) return false;
    return true;
  }

  function getChatDrawer(){
    return document.getElementById('gat-hd-drawer') || document.getElementById('gat-spok-drawer');
  }

  function isChatDrawerOpen(){
    var d=getChatDrawer();
    if(!d) return false;
    var cs=window.getComputedStyle(d);
    return d.classList.contains('open') && cs.display!=='none' && cs.visibility!=='hidden' && d.offsetHeight>40;
  }

  function injectDragTipIfNeeded(){
    var msgs=document.getElementById('gat-hd-msgs')||document.getElementById('gat-spok-messages');
    if(!msgs || !msgs.firstElementChild) return;
    var firstBub=msgs.firstElementChild;
    var dragged=false;
    try { dragged = localStorage.getItem(DRAG_DONE_KEY)==='1'; } catch(e){}
    if(dragged){
      var oldTips=msgs.querySelectorAll('.gat-spok-drag-tip-banner');
      for(var i=0;i<oldTips.length;i++) oldTips[i].style.display='none';
      return;
    }
    if(!firstBub.querySelector('.gat-spok-drag-tip-banner')){
      var lg=getLang();
      var tipTxt=DRAG_TIP_I18N[lg]||DRAG_TIP_I18N.en;
      var tipEl=document.createElement('div');
      tipEl.className='gat-spok-drag-tip-banner';
      tipEl.style.cssText='margin-top:9px;padding:7px 10px;border-radius:9px;background:rgba(14,165,233,0.12);border:1px dashed #38bdf8;color:#0369a1;font-size:11.8px;line-height:1.38;';
      tipEl.innerHTML=tipTxt;
      firstBub.appendChild(tipEl);
    }
  }

  window.gatOpenSpokDrawerNow = function(){
    if (typeof window.markGatSpokOpenedForever === "function") window.markGatSpokOpenedForever();
    window.__gatSpokOpenedAtMs = Date.now();
    if(typeof window.toggleGatHelpdesk==='function'){
      try { window.toggleGatHelpdesk(true); } catch(e){}
    }
    var d=getChatDrawer();
    if(d){
      d.classList.add('open');
      d.style.setProperty('display','flex','important');
      d.style.setProperty('visibility','visible','important');
      d.style.setProperty('opacity','1','important');
      d.style.setProperty('z-index','2147483645','important');
      d.style.setProperty('pointer-events','auto','important');
      // Guarantee drawer is inside the visible viewport on every page
      var rect = d.getBoundingClientRect();
      if (rect.width < 100 || rect.height < 100 || rect.right < 40 || rect.left > window.innerWidth - 40 || rect.bottom < 40 || rect.top > window.innerHeight - 40) {
        d.style.setProperty('left', window.innerWidth >= 500 ? 'auto' : '8px', 'important');
        d.style.setProperty('right', window.innerWidth >= 500 ? '16px' : '8px', 'important');
        d.style.setProperty('bottom', '14px', 'important');
        d.style.setProperty('top', 'auto', 'important');
      }
    }
    // Permanently retire Ask Spok callout once chat is opened, and hide the 🖖 FAB while chat window is open
    try {
      localStorage.setItem('gat_spok_chat_opened_v1', '1');
      localStorage.setItem('gat_spok_opened_ever', '1');
    } catch(e){}
    ['gat-hero-inline-spok-pill','gat-ask-spok-inline-pill'].forEach(function(id){
      var p=document.getElementById(id);
      if(p) p.style.setProperty('display','none','important');
    });
    var dragFab=document.getElementById('gat-draggable-spok-fab');
    if(dragFab) dragFab.style.setProperty('display','none','important');
    setTimeout(function(){
      injectDragTipIfNeeded();
      try { localStorage.setItem(INTRO_SEEN_KEY, '1'); } catch(e){}
      var inp=document.getElementById('gat-hd-input')||document.getElementById('gat-spok-input');
      if(inp && window.innerWidth >= 768 && !/iPhone|iPad|iPod/i.test(navigator.userAgent || '')) inp.focus();
    }, 60);
  };

  window.gatCloseSpokDrawerNow = function(){
    if (window.__gatSpokOpenedAtMs && Date.now() - window.__gatSpokOpenedAtMs < 350) return;
    if(typeof window.toggleGatHelpdesk==='function'){
      try { window.toggleGatHelpdesk(false); } catch(e){}
    }
    var d=getChatDrawer();
    if(d){
      d.classList.remove('open');
      d.style.setProperty('display','none','important');
    }
    document.body.classList.remove('gat-hd-lock-scroll');
    var dragFab=document.getElementById('gat-draggable-spok-fab');
    if(dragFab) dragFab.style.setProperty('display','inline-flex','important');
  };

  window.gatToggleSpokDrawerNow = function(){
    if(isChatDrawerOpen()) window.gatCloseSpokDrawerNow();
    else window.gatOpenSpokDrawerNow();
  };

  // Hook ALL global opener names checked by triggerSpokOpen() (line 2098) and onboarding_trajectory.js
  window.openSpok = window.gatOpenSpokDrawerNow;
  window.toggleSpok = window.gatToggleSpokDrawerNow;
  window.openSpokModal = window.gatOpenSpokDrawerNow;
  window.openHelpdesk = window.gatOpenSpokDrawerNow;
  window.toggleHelpdesk = window.gatToggleSpokDrawerNow;
  window.openGatHd = window.gatOpenSpokDrawerNow;
  window.toggleGatHd = window.gatToggleSpokDrawerNow;
  window.gatOpenSpokNow = window.gatOpenSpokDrawerNow;

  function wireLauncherButtons(){
    var staleLegacyFab = document.getElementById('gat-legacy-disabled-spok-fab');
    if (staleLegacyFab && staleLegacyFab.parentNode) {
      staleLegacyFab.parentNode.removeChild(staleLegacyFab);
    }
    // 1. Wire #gat-hd-fab so synthetic target.click() opens the drawer WITHOUT closing a drawer just opened 1ms ago by mouseup/touchend!
    var hdFab=document.getElementById('gat-hd-fab');
    if(hdFab){
      if(document.getElementById('gat-draggable-spok-fab')){
        hdFab.style.setProperty('display','none','important');
      }
      if(!hdFab.getAttribute('data-v22-click')){
        hdFab.setAttribute('data-v22-click','1');
        hdFab.addEventListener('click', function(e){
          e.preventDefault();
          if(!isChatDrawerOpen()) window.gatOpenSpokDrawerNow();
        });
      }
    }

    // 2. Wire #gat-spok-fab and #gat-legacy-disabled-spok-fab and inline Ask Spok pills
    ['gat-spok-fab','gat-hero-inline-spok-pill','gat-ask-spok-inline-pill','gat-hero-inline-spok-row','gat-hero-spok-inline-row'].forEach(function(id){
      var el=document.getElementById(id);
      if(!el) return;
      if(isUnonboardedOnHome() && (id.indexOf('pill')!==-1 || id.indexOf('row')!==-1)){
        el.style.setProperty('display', id.indexOf('row')!==-1 ? 'flex' : 'inline-flex', 'important');
        el.style.setProperty('visibility', 'visible', 'important');
        el.style.setProperty('opacity', '1', 'important');
      }
      if(!el.getAttribute('data-v22-wired')){
        el.setAttribute('data-v22-wired','1');
        var sX=0, sY=0;
        el.addEventListener('pointerdown', function(e){
          sX=e.clientX||0; sY=e.clientY||0;
        }, true);
        el.addEventListener('pointerup', function(e){
          var dx=Math.abs((e.clientX||0)-sX), dy=Math.abs((e.clientY||0)-sY);
          if(dx<12 && dy<12){
            e.preventDefault();
            e.stopPropagation();
            setTimeout(function(){
              window.gatOpenSpokDrawerNow();
            }, 10);
          } else {
            try { localStorage.setItem(DRAG_DONE_KEY, '1'); } catch(err){}
            var tips=document.querySelectorAll('.gat-spok-drag-tip-banner');
            for(var i=0;i<tips.length;i++) tips[i].style.display='none';
          }
        }, true);
      }
    });

    // 3. Wire minimize/close button inside #gat-hd-drawer
    var minBtn=document.getElementById('gat-hd-min');
    if(minBtn && !minBtn.getAttribute('data-v22-min')){
      minBtn.setAttribute('data-v22-min','1');
      minBtn.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        window.gatCloseSpokDrawerNow();
      }, true);
    }
  }

  var lastPad=-1;
  function alignCardByScreenHeight(){
    ['gat-v16-ask-spok-pill','gat-v17-callout-pill','gat-floating-ask-spok-pill','gat-ask-spok-bottom-pill','gat-spok-first-time-callout'].forEach(function(id){
      var el=document.getElementById(id);
      if(el) el.remove();
    });
    wireLauncherButtons();

    var v0=document.getElementById('view-0');
    var c=document.getElementById('gat-wiz-step-hero_landing')||document.getElementById('gat-onboarding-stage');
    if(!v0 || !c) return;
    if(!isUnonboardedOnHome()){
      if(lastPad!==-1){ v0.style.removeProperty('padding-top'); lastPad=-1; }
      return;
    }
    var isSmallScreen=(window.innerHeight < 750 || window.innerWidth < 430);
    if(isSmallScreen){
      if(lastPad!==6){ lastPad=6; v0.style.setProperty('padding-top','6px','important'); }
      return;
    }
    var ch=c.getBoundingClientRect().height || c.offsetHeight || 360;
    var avail=window.innerHeight - 134;
    var targetPad=(avail > ch + 28) ? Math.max(16, Math.round((avail - ch) / 2)) : 10;
    if(Math.abs(targetPad - lastPad) > 3){
      lastPad = targetPad;
      v0.style.setProperty('padding-top', targetPad + 'px', 'important');
    }
  }

  window.addEventListener('resize',alignCardByScreenHeight);
  document.addEventListener('DOMContentLoaded',function(){ alignCardByScreenHeight(); setTimeout(alignCardByScreenHeight,200); });
  setTimeout(alignCardByScreenHeight,20);
  setInterval(alignCardByScreenHeight, 1500);
})();
} catch (_gatBlkErr_59) {
  console.error('[GAT Block 59 Runtime Boundary Caught Error]:', _gatBlkErr_59);
}


/* ==================== [GAT ISOLATED BLOCK 60 (L19297..L19319)] ==================== */
try {
// === GAT SEO DATA-NOSNIPPET SHELL GUARD (GOOGLE + BING WRS) ===
(function enforceGatDataNosnippetOnUiShell() {
  function applyNosnippet() {
    var shellSelectors = [
      "#gat-hd-drawer", "#gat-spok-drawer", "#left-drawer", "#app-drawer",
      "#gat-3track-funnel-card", "#gat-onboarding-stage", "#gat-wiz-step-hero_landing",
      "#obstacle-sheet", "#obs-modal", "#device-sync-modal", "#pro-paywall-modal",
      "#gat-profile-modal", "#view-1", "#view-2", "#view-3", "#view-4",
      ".app-header > div", ".bottom-nav > div", ".exodus-alert"
    ];
    shellSelectors.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        if (!el.hasAttribute("data-nosnippet")) {
          el.setAttribute("data-nosnippet", "");
        }
      });
    });
  }
  applyNosnippet();
  document.addEventListener("DOMContentLoaded", applyNosnippet);
  window.addEventListener("load", applyNosnippet);
})();
} catch (_gatBlkErr_60) {
  console.error('[GAT Block 60 Runtime Boundary Caught Error]:', _gatBlkErr_60);
}


/* ==================== [GAT ISOLATED BLOCK 61 (L19320..L19382)] ==================== */
try {
// === GAT ANDROID & STATIC PAGE GLOBAL NAV FALLBACKS V1 ===
(function() {
  if (window._gatGlobalNavFallbacksV1) return;
  window._gatGlobalNavFallbacksV1 = true;

  if (typeof window.handleBrandClick !== "function") {
    window.handleBrandClick = function(ev) {
      var l = (localStorage.getItem("gat_lang") || document.documentElement.lang || "en").toLowerCase().slice(0, 2);
      var dest = (l && l !== "en" && ["he","fr","es","de","ru"].indexOf(l) !== -1) ? ("/" + l + "/") : "/";
      if (ev && ev.preventDefault) ev.preventDefault();
      window.location.href = dest;
      return false;
    };
  }

  if (typeof window.toggleLang !== "function") {
    window.toggleLang = function(ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      var menu = document.getElementById("lang-dropdown") || document.getElementById("gat-floating-lang-menu");
      if (menu && menu.id === "lang-dropdown") {
        menu.classList.toggle("open");
        var isHidden = window.getComputedStyle(menu).display === "none";
        menu.style.display = isHidden ? "block" : "";
        return;
      }
      var existing = document.getElementById("gat-floating-lang-menu");
      if (existing) { existing.remove(); return; }
      var pop = document.createElement("div");
      pop.id = "gat-floating-lang-menu";
      pop.style.cssText = "position:fixed;top:58px;right:14px;z-index:2147483646;background:#082548;border:2px solid #38bdf8;border-radius:12px;padding:6px;box-shadow:0 14px 34px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:4px;min-width:150px;";
      var opts = [
        ["en", "🇬🇧 English"], ["he", "🇮🇱 עברית"], ["fr", "🇫🇷 Français"],
        ["es", "🇪🇸 Español"], ["de", "🇩🇪 Deutsch"], ["ru", "🇷🇺 Русский"]
      ];
      opts.forEach(function(pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("data-lang", pair[0]);
        b.textContent = pair[1];
        b.style.cssText = "background:rgba(255,255,255,0.08);color:#fff;border:none;border-radius:8px;padding:8px 12px;text-align:start;font-size:0.84rem;font-weight:800;cursor:pointer;";
        b.onclick = function() {
          try {
            ["gat_lang", "giyur_lang", "lang", "selectedLang", "app_lang", "i18n_lang"].forEach(function(k) { localStorage.setItem(k, pair[0]); });
          } catch (e) {}
          pop.remove();
          if (typeof window.gatSwitchLangInstant === "function") { window.gatSwitchLangInstant(pair[0]); return; }
          var u = new URL(window.location.href);
          u.searchParams.set("lang", pair[0]);
          window.location.href = u.pathname + u.search + u.hash;
        };
        pop.appendChild(b);
      });
      document.body.appendChild(pop);
      setTimeout(function() {
        document.addEventListener("click", function closeOnce() {
          if (pop.parentNode) pop.remove();
          document.removeEventListener("click", closeOnce);
        });
      }, 40);
    };
  }
})();
} catch (_gatBlkErr_61) {
  console.error('[GAT Block 61 Runtime Boundary Caught Error]:', _gatBlkErr_61);
}


/* ==================== [GAT ISOLATED BLOCK 62 (L19383..L19396)] ==================== */
try {
// === GAT POPUP OPENER DELEGATE FOR REFERENCE GUIDE BUTTONS ===
(function() {
  if (window._gatOpenerDlBridge) return;
  window._gatOpenerDlBridge = true;
  if (typeof window.downloadGatPibaFormPdf !== "function" && window.opener && typeof window.opener.downloadGatPibaFormPdf === "function") {
    window.downloadGatPibaFormPdf = function(fk, mode, ev) {
      return window.opener.downloadGatPibaFormPdf(fk, mode, ev);
    };
  }
})();

/* GAT_EXACT_VID_AND_COOKIE_SHIELD_V6 */
} catch (_gatBlkErr_62) {
  console.error('[GAT Block 62 Runtime Boundary Caught Error]:', _gatBlkErr_62);
}


/* ==================== [GAT ISOLATED BLOCK 63 (L19397..L19468)] ==================== */
try {
(function() {
  try {
    var COOKIE_NAME = "gat_ignore_device=1";
    var KNOWN_HOUSEHOLD_VIDS = new Set(["v_mwwzgapd_lun739", "v_mwy9vohc_4mzz7t", "v_mwxs95jk_iut5di", "v_mwxjys10_5yc9ci", "v_mwx8lm3w_achwhu", "v_mwx6us9r_y093l0", "v_mwwzggi5_al0f5f", "v_mwumg6qe_i9dt89", "v_mwtbfnhz_tpxxkx", "v_mwuev87c_rejw5i", "v_mwubffwm_rrctux", "v_mwu4dkky_7x2b0h", "v_mwu5nqwa_awyw0k", "v_mwttbcca_whfbww", "v_mwtsmpb8_77rx4n", "v_mwto0pfb_ktcl8a", "v_mwto0hh0_hl0tit", "v_mwtn6gqv_ake8zl", "v_mwtmy98b_hjogni", "v_mwtkc924_8sy41y", "v_mwtjdsij_dyjusd", "v_mwtkcyd7_esyj7e", "v_mwtjx7aw_cz3t3p"]);
    var params = new URLSearchParams(window.location.search);

    function lockThisBrowser() {
      document.cookie = COOKIE_NAME + "; max-age=315360000; path=/; SameSite=Lax";
      try { localStorage.setItem("gat_ignore_device", "1"); } catch (_e) {}
      window.__GAT_IGNORE_ANALYTICS__ = true;
    }

    var hasHouseholdVid = false;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        var val = (localStorage.getItem(k) || "").trim();
        if (KNOWN_HOUSEHOLD_VIDS.has(val)) {
          hasHouseholdVid = true;
          break;
        }
      }
    } catch (_e) {}

    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_e) {}
    var ua = navigator.userAgent || "";
    var pth = window.location.pathname || "/";
    var hwMin = Math.min((window.screen && window.screen.width) || 9999, (window.screen && window.screen.height) || 9999);
    var isHouseholdMac = (tz === "Asia/Jerusalem") && (/Macintosh/i.test(ua) && !/iPhone|iPad|iPod|Android|Mobile/i.test(ua));
    var isHousehold375 = (tz === "Asia/Jerusalem") && (/iPhone/i.test(ua) && hwMin === 375);
    var isExactAdminPath = (pth === "/analytics" || pth.indexOf("/analytics/") === 0 || pth === "/concierge" || pth.indexOf("/concierge/") === 0);

    if (hasHouseholdVid || isExactAdminPath || params.get("ignore_me") === "1" || params.get("admin") === "1") {
      try { localStorage.setItem("gat_safed_confirmed_v2", "1"); } catch (_e) {}
    }

    if (params.get("ignore_me") === "1" || params.get("admin") === "1" ||
        isExactAdminPath ||
        localStorage.getItem("gat_safed_confirmed_v2") === "1" ||
        hasHouseholdVid ||
        isHouseholdMac ||
        isHousehold375) {
      lockThisBrowser();
    }

    if (window.__GAT_IGNORE_ANALYTICS__) {
      var origFetch = window.fetch;
      if (typeof origFetch === "function" && !origFetch.__gatV6) {
        var wf = function(input, init) {
          try {
            var bodyStr = (init && typeof init.body === "string") ? init.body : "";
            if (bodyStr && (bodyStr.indexOf("visitor_pulse") !== -1 || bodyStr.indexOf("log_visit") !== -1 || bodyStr.indexOf("track_visit") !== -1)) {
              return Promise.resolve(new Response(JSON.stringify({ ok: true, ignoredHousehold: true }), {
                status: 200,
                headers: { "Content-Type": "application/json" }
              }));
            }
          } catch (_e) {}
          return origFetch.apply(this, arguments);
        };
        wf.__gatV6 = true;
        window.fetch = wf;
      }
      if (navigator.sendBeacon && !navigator.sendBeacon.__gatV6) {
        var ob = navigator.sendBeacon.bind(navigator);
        var wb = function(url, data) {
          try {
            var s = typeof data === "string" ? data : "";
            if (String(url).indexOf("auditDoc") !== -1 || s.indexOf("visitor_pulse") !== -1) return true;
          } catch (_e) {}
          return ob(url, data);
        };
        wb.__gatV6 = true;
        navigator.sendBeacon = wb;
      }
    }
  } catch (_e) {}
})();
} catch (_gatBlkErr_63) {
  console.error('[GAT Block 63 Runtime Boundary Caught Error]:', _gatBlkErr_63);
}


/* ==================== [GAT ISOLATED BLOCK 64 (L19469..L19790)] ==================== */
try {
// === [GAT SITE SEARCH, 3-DOOR DRAWER & JUMP BAR V1 START] ===
(function initGatEventDrivenNavAndSearchV4() {
  if (window.__gatEventDrivenNavV4) return;
  window.__gatEventDrivenNavV4 = true;

  function detectLang() {
    var seg = ((window.location.pathname || "/").split("/")[1] || "").toLowerCase();
    if (seg === "he" || seg === "fr" || seg === "es" || seg === "de" || seg === "ru") return seg;
    var qLang = "";
    try { qLang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase(); } catch (e) {}
    if (qLang === "he" || qLang === "fr" || qLang === "es" || qLang === "de" || qLang === "ru") return qLang;
    var hLang = ((document.documentElement && document.documentElement.lang) || "").toLowerCase().slice(0, 2);
    if (hLang === "he" || hLang === "fr" || hLang === "es" || hLang === "de" || hLang === "ru") return hLang;
    return "en";
  }

  function isRootHomepageLanding() {
    var p = (window.location.pathname || "/").replace(/\/+$/, "");
    var isRootPath = (p === "" || p === "/index.html" || /^\/(he|fr|es|de|ru)(\/index\.html)?$/.test(p));
    if (!isRootPath) return false;
    var v1 = document.getElementById("view-1"), v2 = document.getElementById("view-2"), v3 = document.getElementById("view-3"), v4 = document.getElementById("view-4");
    if ((v1 && v1.classList.contains("active")) || (v2 && v2.classList.contains("active")) || (v3 && v3.classList.contains("active")) || (v4 && v4.classList.contains("active"))) {
      return false;
    }
    var st = window.__gatWizardState || window.__gatWizState;
    if (st && ["q2", "q2b", "q3", "q4", "em1", "em2"].indexOf(st.mode) !== -1) {
      return false;
    }
    return true;
  }

  function syncAppBarHomeVsInnerLayout() {
    if (!document.body) return;
    var isHome = isRootHomepageLanding();
    document.body.setAttribute("data-gat-is-home-root", isHome ? "1" : "0");
    var backBtn = document.getElementById("app-nav-back") || document.querySelector(".app-header .app-nav-back");
    var brandEl = document.querySelector(".app-header .brand");
    if (isHome) {
      if (backBtn) {
        backBtn.classList.remove("visible");
        backBtn.style.setProperty("display", "none", "important");
      }
      if (brandEl) brandEl.style.setProperty("display", "inline-flex", "important");
    } else {
      if (backBtn) {
        backBtn.classList.add("visible");
        backBtn.style.setProperty("display", "inline-flex", "important");
      }
      if (brandEl) brandEl.style.setProperty("display", "none", "important");
    }
  }

  // Hook window.updateBackBarUI and window.renderGatOnboardingStage so AppBar updates immediately on navigation (NO timer needed)
  var _origUpdateBackBar = window.updateBackBarUI;
  window.updateBackBarUI = function() {
    if (typeof _origUpdateBackBar === "function") {
      try { _origUpdateBackBar.apply(this, arguments); } catch (e) {}
    }
    syncAppBarHomeVsInnerLayout();
  };

  var EMERG_PATH = {
    en: "/emergency-aliyah-go-bag-shinui-maamad/",
    he: "/he/aliyat-cherum-tik-mismachim-shinui-maamad/",
    fr: "/fr/comment-faire-aliyah-conversion-giyur-israel-sans-avocat/",
    es: "/es/como-convertirse-al-judaismo-en-israel-guiur-guia/",
    de: "/de/notfall-alija-apostille-dokumente-shinui-maamad/",
    ru: "/ru/ekstrennaya-repatriaciya-dokumenty-shinuj-maamad/"
  };

  var SURV_PATH = {
    en: "/tourist-visa-israel-remote-work-housing-giyur/",
    he: "/he/ashrat-tayar-avoda-merachok-megurim-bituach-refui/",
    fr: "/fr/comment-faire-aliyah-conversion-giyur-israel-sans-avocat/",
    es: "/es/como-convertirse-al-judaismo-en-israel-guiur-guia/",
    de: "/de/notfall-alija-apostille-dokumente-shinui-maamad/",
    ru: "/ru/ekstrennaya-repatriaciya-dokumenty-shinuj-maamad/"
  };

  var GIYUR_PRIVATE_PATH = {
    en: "/gush-etzion-private-conversion-aliyah/",
    he: "/he/giyur-prati-gush-etzion-bnei-brak-rabbanut-aliyah/",
    fr: "/fr/conversion-privee-gush-etzion-bnei-brak-aliyah-rabbinat/",
    es: "/es/conversion-privada-gush-etzion-bnei-brak-aliya-rabinato/",
    de: "/de/privater-giur-gush-etzion-bnei-brak-alija-rabbinat/",
    ru: "/ru/chastnyj-giyur-gush-ecion-bnej-brak-repatriaciya-ravvinat/"
  };

  var SPOUSAL_PATH = {
    en: "/misrad-hapanim-spousal-visa-nohal-5-2-0008/",
    he: "/he/halich-medurag-bnei-zug-nohal-5-2-0008-tofes-ash6/",
    fr: "/fr/visa-conjoint-israel-misrad-hapanim-nohal-5-2-0008-ash6/",
    es: "/es/visa-pareja-conyuge-israel-misrad-hapanim-nohal-5-2-0008-ash6/",
    de: "/de/ehepartner-visum-israel-misrad-hapanim-nohal-5-2-0008-ash6/",
    ru: "/ru/stupenchataya-procedura-sst-mvd-izrailya-nohal-5-2-0008-ash6/"
  };

  var UI_I18N = {
    en: {
      searchBtnTitle: "Search Site & Ask Spok",
      quickBarTitle: "🔍 Instant Site Finder (Type Below or Tap Any Shortcut):",
      door1Title: "🛡️ Emergency & Survival: Emergency Aliyah (Antisemitism), Free *6405 Lawyers, Food & Meuhedet *3833",
      door2Title: "🛠️ Do It Now: 8 Hebrew Forms & Exam Vaults",
      door3Title: "🧭 Core Track Guides",
      items: [
        { cat: "emerg", icon: "🚨", label: "Emergency Aliyah from Outside Israel (Dangerous Antisemitism Go-Bag & Form Ash/456)", url: EMERG_PATH.en, kw: "emergency aliyah outside israel dangerous antisemitism fly first go bag shinui maamad ash456 tourist" },
        { cat: "emerg", icon: "🛡️", label: "Family Survival Hub: Free *6405 State Lawyers • Food & Baby Formula (2HELP / Pitchon Lev) • Milgam Rent Shield • Meuhedet *3833 Tourist Doctors", url: SURV_PATH.en, kw: "survival hub free lawyer 6405 state legal aid food baby formula 2help pitchon lev 5068 milgam rent subsidy permanent disability meuhedet 3833 tourist doctor" },
        { cat: "tool",  icon: "🖨️", label: "Auto-Stamp All 8 Hebrew Misrad HaPanim & Nativ Forms (Ash/1, Ash/3, Ash/6, Ash/456, Nespach Alef)", url: "/forms/", kw: "forms auto stamper ash1 ash3 ash6 ash456 mr14a mr14b nespach alef nativ hebrew pdf" },
        { cat: "tool",  icon: "🕍", label: "700 Beit Din Conversion Exam Flashcards & Halachic Answers", url: "/app/?module=beit-din-150&lang=en", kw: "700 beit din conversion questions answers flashcards rabbinical court exam" },
        { cat: "tool",  icon: "📱", label: "300 Separated-Room Couples Interview Simulator (2-Phone Sync)", url: "/app/?module=couples-sync&lang=en", kw: "300 couples interview questions separated room misrad hapanim shimua zugi" },
        { cat: "tool",  icon: "📸", label: "AI Hebrew Clerk Demand Letter & Protocol Decoder", url: "/app/?module=hebrew-engine&lang=en", kw: "hebrew clerk letter translator decoder 30 day deficiency benny protocol" },
        { cat: "guide", icon: "🕍", label: "Private Orthodox Batei Din (Gush Etzion, Bnei Brak, Giyur KeHalacha, Ahavat HaGer) vs. Rabbanut & PIBA", url: GIYUR_PRIVATE_PATH.en, kw: "gush etzion bnei brak karelitz giyur kehalacha ahavat hager private conversion rabbanut" },
        { cat: "guide", icon: "💍", label: "Married & Unmarried Spousal Visa Guide (Nohal 5.2.0008 Ash/6 & 5.2.0009 Nespach Alef)", url: SPOUSAL_PATH.en, kw: "spousal visa marriage 5.2.0008 5.2.0009 ash6 nespach alef utah zoom" },
        { cat: "guide", icon: "👶", label: "Newborn Baby Teudat Zehut Sefach Registration (Nohal 5.2.0004 — Without DNA Court Order)", url: "/newborn-baby-teudat-zehut-sefach-registration-israel/", kw: "newborn baby child registration sefach teudat zehut dna 5.2.0004 luna" },
        { cat: "guide", icon: "💰", label: "2026 Sal Klita Calculator (₪21,694 Single / ₪41,359 Couple) & 24-Month Tourist Cliff", url: "/aliyah-benefits-sal-klita-24-month-rule-cost-calculator/", kw: "sal klita calculator benefits 2026 24 month tourist rule money" }
      ]
    },
    he: {
      searchBtnTitle: "חיפוש באתר ושיחה עם ספוק",
      quickBarTitle: "🔍 חיפוש מהיר באתר (הקלידו למטה או לחצו על קיצור דרך):",
      door1Title: "🛡️ חירום והישרדות: עליית חירום (אנטישמיות), עו״ד חינם *6405, מזון ומאוחדת *3833",
      door2Title: "🛠️ ביצוע מיידי: 8 טפסי משרד הפנים וסימולטורים",
      door3Title: "🧭 מדריכי המסלולים המלאים",
      items: [
        { cat: "emerg", icon: "🚨", label: "עליית חירום מחו״ל (הימלטות מאנטישמיות מסוכנת — נחיתה ושינוי מעמד בטופס אש/456)", url: EMERG_PATH.he, kw: "עליית חירום אנטישמיות חול שינוי מעמד אש 456 תיק מסמכים אפוסטיל" },
        { cat: "emerg", icon: "🛡️", label: "מרכז הישרדות למשפחות: עו״ד חינם *6405 • מזון ותמ״ל (2HELP / פתחון לב) • מגן שכר דירה מלג״ם • רופא לתיירים מאוחדת *3833", url: SURV_PATH.he, kw: "עורך דין חינם 6405 סיוע משפטי מזון תינוקות תמל 2help פתחון לב מלגם שכר דירה נכות צמיתה מאוחדת 3833" },
        { cat: "tool",  icon: "🖨️", label: "מילוי אוטומטי של כל 8 טפסי משרד הפנים ונתיב (אש/1, אש/3, אש/6, אש/456, נספח א׳)", url: "/he/forms/", kw: "טפסים מילוי אוטומטי אש1 אש3 אש6 אש456 מר14א מר14ב נספח א נתיב" },
        { cat: "tool",  icon: "🕍", label: "700 שאלות ותשובות אמיתיות לבית הדין לגיור", url: "/app/?module=beit-din-150&lang=he", kw: "700 שאלות בית דין לגיור תשובות הלכה מבחן" },
        { cat: "tool",  icon: "📱", label: "300 שאלות שימוע זוגי במשרד הפנים (סימולטור ב-2 טלפונים)", url: "/app/?module=couples-sync&lang=he", kw: "300 שאלות שימוע זוגי משרד הפנים חדרים נפרדים הליך מדורג" },
        { cat: "tool",  icon: "📸", label: "מפענח מכתבי דרישה ופרוטוקולים של משרד הפנים ב-AI", url: "/app/?module=hebrew-engine&lang=he", kw: "מפענח מכתבים משרד הפנים פקיד 30 יום סירוב" },
        { cat: "guide", icon: "🕍", label: "בתי דין פרטיים (גוש עציון, בני ברק, גיור כהלכה, אהבת הגר) מול הרבנות ומשרד הפנים", url: GIYUR_PRIVATE_PATH.he, kw: "גוש עציון בני ברק קרליץ גיור כהלכה אהבת הגר גיור פרטי רבנות" },
        { cat: "guide", icon: "💍", label: "הליך מדורג לבני זוג נשואים וידועים בציבור (נוהל 5.2.0008 ונוהל 5.2.0009)", url: SPOUSAL_PATH.he, kw: "הליך מדורג נשואים ידועים בציבור 5.2.0008 5.2.0009 אש6 יוטה" },
        { cat: "guide", icon: "👶", label: "רישום תינוק שנולד בישראל בספח תעודת הזהות (נוהל 5.2.0004 ללא צו בדיקת רקמות)", url: "/he/rishum-tinok-sefach-teudat-zehut-misrad-hapanim-bdikat-rikmot/", kw: "רישום תינוק בספח תעודת זהות בדיקת רקמות קצבת ילדים 5.2.0004" }
      ]
    }
  };

  ["fr", "es", "de", "ru"].forEach(function(code) {
    var baseItems = UI_I18N.en.items.map(function(it) {
      var copy = { cat: it.cat, icon: it.icon, label: it.label, url: it.url, kw: it.kw };
      if (copy.url === "/forms/") copy.url = "/" + code + "/forms/";
      if (copy.url.indexOf("lang=en") !== -1) copy.url = copy.url.replace("lang=en", "lang=" + code);
      return copy;
    });
    baseItems[0].url = EMERG_PATH[code];
    baseItems[1].url = SURV_PATH[code];
    baseItems[6].url = GIYUR_PRIVATE_PATH[code];
    baseItems[7].url = SPOUSAL_PATH[code];
    UI_I18N[code] = {
      searchBtnTitle: UI_I18N.en.searchBtnTitle,
      quickBarTitle: UI_I18N.en.quickBarTitle,
      door1Title: UI_I18N.en.door1Title,
      door2Title: UI_I18N.en.door2Title,
      door3Title: UI_I18N.en.door3Title,
      items: baseItems
    };
  });

  function getDict() {
    var lg = detectLang();
    return UI_I18N[lg] || UI_I18N.en;
  }

  function ensureTopAppBarSearchButton() {
    if (document.getElementById("gat-top-search-trigger-btn")) return;
    var headerRight = document.querySelector(".app-header .header-right") || document.querySelector("header .header-right");
    if (!headerRight) return;

    var btn = document.createElement("button");
    btn.id = "gat-top-search-trigger-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", getDict().searchBtnTitle);
    btn.title = getDict().searchBtnTitle;
    btn.innerHTML = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.gatOpenSpokDrawerNow === "function") {
        window.gatOpenSpokDrawerNow();
      } else if (typeof window.toggleGatHelpdesk === "function") {
        window.toggleGatHelpdesk(true);
      }
      setTimeout(function() {
        ensureSpokInstantFinder();
        var inp = document.getElementById("gat-hd-input") || document.getElementById("gat-spok-input");
        if (inp) inp.focus();
      }, 50);
    });

    var shareBtn = document.getElementById("appbar-share-btn") || headerRight.firstElementChild;
    if (shareBtn) {
      headerRight.insertBefore(btn, shareBtn);
    } else {
      headerRight.appendChild(btn);
    }
  }

  function renderFinderResults(container, queryStr) {
    var d = getDict();
    var q = (queryStr || "").toLowerCase().trim();
    var matches = [];
    if (!q) {
      matches = d.items.slice(0, 6);
    } else {
      var tokens = q.split(/\s+/);
      matches = d.items.filter(function(it) {
        var hay = (it.label + " " + it.kw).toLowerCase();
        return tokens.every(function(tk) { return hay.indexOf(tk) !== -1; });
      });
      if (matches.length === 0) matches = d.items.slice(0, 5);
    }

    container.innerHTML = matches.slice(0, 6).map(function(it) {
      var bg = it.cat === "emerg" ? "#fff1f2" : (it.cat === "tool" ? "#f0f9ff" : "#f8fafc");
      var bd = it.cat === "emerg" ? "#f43f5e" : (it.cat === "tool" ? "#38bdf8" : "#cbd5e1");
      return (
        "<a href='" + it.url + "' style='display:flex;align-items:center;gap:7px;padding:7px 10px;border-radius:9px;" +
        "background:" + bg + ";border:1.5px solid " + bd + ";color:#082548 !important;-webkit-text-fill-color:#082548 !important;" +
        "font-size:0.76rem;font-weight:800;text-decoration:none;line-height:1.32;'>" +
        "<span style='font-size:0.95rem;flex-shrink:0;'>" + it.icon + "</span>" +
        "<span>" + it.label + "</span></a>"
      );
    }).join("");
  }

  function ensureSpokInstantFinder() {
    var drw = document.getElementById("gat-hd-drawer");
    if (!drw) return;
    var box = document.getElementById("gat-spok-instant-finder-box");
    var d = getDict();
    var lg = detectLang();
    if (!box) {
      box = document.createElement("div");
      box.id = "gat-spok-instant-finder-box";
      box.setAttribute("data-nosnippet", "");
      box.dir = lg === "he" ? "rtl" : "ltr";
      box.style.cssText = "padding:8px 10px;background:#f8fafc;border-top:1.5px solid #cbd5e1;border-bottom:1px solid #e2e8f0;max-height:165px;overflow-y:auto;";
      box.innerHTML =
        "<div id='gat-spok-finder-hdr' style='font-size:0.73rem;font-weight:900;color:#0369a1;margin-bottom:6px;'>" + d.quickBarTitle + "</div>" +
        "<div id='gat-spok-finder-list' style='display:flex;flex-direction:column;gap:5px;'></div>";
      var foot = drw.querySelector(".gat-hd-foot") || drw.lastElementChild;
      if (foot && foot.parentNode === drw) {
        drw.insertBefore(box, foot);
      } else {
        drw.appendChild(box);
      }
      renderFinderResults(box.querySelector("#gat-spok-finder-list"), "");
    }

    var inp = document.getElementById("gat-hd-input") || document.getElementById("gat-spok-input");
    if (inp && !inp.getAttribute("data-gat-finder-wired")) {
      inp.setAttribute("data-gat-finder-wired", "1");
      inp.addEventListener("input", function() {
        var lst = document.getElementById("gat-spok-finder-list");
        if (lst) renderFinderResults(lst, inp.value || "");
      });
    }
  }

  function ensure3DoorHamburgerDirectory() {
    var panel = document.querySelector("#app-drawer .drawer-panel");
    if (!panel) return;
    var existing = document.getElementById("gat-3door-drawer-directory");
    if (existing && panel.contains(existing)) return;
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    var d = getDict();
    var lg = detectLang();
    var wrap = document.createElement("div");
    wrap.id = "gat-3door-drawer-directory";
    wrap.setAttribute("data-nosnippet", "");
    wrap.dir = lg === "he" ? "rtl" : "ltr";
    wrap.style.cssText = "margin:8px 10px 12px 10px;padding:10px;background:#f8fafc;border:2px solid #0284c7;border-radius:14px;";

    function buildSection(title, catKey, borderCol, bgCol) {
      var links = d.items.filter(function(it) { return it.cat === catKey; }).map(function(it) {
        return (
          "<a href='" + it.url + "' onclick='try{toggleDrawer(false);}catch(e){}' style='display:flex;align-items:center;gap:8px;padding:8px 9px;border-radius:9px;" +
          "background:#ffffff !important;border:1.5px solid " + borderCol + ";color:#082548 !important;-webkit-text-fill-color:#082548 !important;" +
          "font-size:0.78rem;font-weight:800;text-decoration:none;line-height:1.34;margin-bottom:6px;box-shadow:0 2px 5px rgba(8,37,72,0.06);'>" +
          "<span style='font-size:1.05rem;flex-shrink:0;'>" + it.icon + "</span>" +
          "<span>" + it.label + "</span></a>"
        );
      }).join("");
      return (
        "<div style='margin-bottom:10px;padding:9px;border-radius:11px;background:" + bgCol + ";border:1.5px solid " + borderCol + ";'>" +
        "<div style='font-size:0.78rem;font-weight:900;color:#082548 !important;-webkit-text-fill-color:#082548 !important;margin-bottom:7px;line-height:1.35;'>" + title + "</div>" +
        links +
        "</div>"
      );
    }

    wrap.innerHTML =
      buildSection(d.door1Title, "emerg", "#e11d48", "#fff1f2") +
      buildSection(d.door2Title, "tool",  "#0284c7", "#f0f9ff") +
      buildSection(d.door3Title, "guide", "#059669", "#ecfdf5");

    var drawerList = panel.querySelector(".drawer-list");
    if (drawerList) {
      panel.insertBefore(wrap, drawerList);
    } else {
      panel.appendChild(wrap);
    }
  }

  function initOnceAndOnEvents() {
    syncAppBarHomeVsInnerLayout();
    ensureTopAppBarSearchButton();
    ensureSpokInstantFinder();
  }

  initOnceAndOnEvents();
  document.addEventListener("DOMContentLoaded", initOnceAndOnEvents);
  window.addEventListener("load", initOnceAndOnEvents);
  window.addEventListener("popstate", syncAppBarHomeVsInnerLayout);
  document.addEventListener("click", function() {
    setTimeout(syncAppBarHomeVsInnerLayout, 20);
  }, true);
})();
// === [GAT SITE SEARCH, 3-DOOR DRAWER & JUMP BAR V1 END] ===
} catch (_gatBlkErr_64) {
  console.error('[GAT Block 64 Runtime Boundary Caught Error]:', _gatBlkErr_64);
}

/* === GAT_ROYAL_AZURE_GRADIENT_INJECTOR_V2 START === */
(function applyRoyalAzureGradientBars(){
  var st = document.getElementById("gat-royal-azure-grad-style");
  if (!st) {
    st = document.createElement("style");
    st.id = "gat-royal-azure-grad-style";
    (document.head || document.documentElement).appendChild(st);
  }
  st.textContent = "\n/* === GAT_ROYAL_AZURE_GRADIENT_FAQS_V6 START === */\ndetails > summary,\n#gat-tab-faq-0 summary, #gat-tab-faq-1 summary, #gat-tab-faq-2 summary,\n#gat-tab-faq-3 summary, #gat-tab-faq-4 summary, #gat-app-faq-section summary,\n#gat-faq-pricing-legal summary, .gat-faq-details > summary,\na.gat-royal-grad-btn, details a.gat-royal-grad-btn,\na[style*=\"linear-gradient(90deg,#052044\"], details a[style*=\"linear-gradient(90deg,#052044\"] {\n  background: linear-gradient(90deg, #052044 0%, #0369a1 52%, #0ea5e9 100%) !important;\n  color: #ffffff !important;\n  -webkit-text-fill-color: #ffffff !important;\n  border: 1.5px solid #38bdf8 !important;\n  border-radius: 12px !important;\n  font-weight: 800 !important;\n  box-shadow: 0 4px 14px rgba(2, 132, 199, 0.22) !important;\n}\ndetails > summary *,\na.gat-royal-grad-btn *, details a.gat-royal-grad-btn *,\na[style*=\"linear-gradient(90deg,#052044\"] *, details a[style*=\"linear-gradient(90deg,#052044\"] * {\n  color: #ffffff !important;\n  -webkit-text-fill-color: #ffffff !important;\n}\n#gat-faq-pricing-legal {\n  background: linear-gradient(135deg, #06224a 0%, #026aa7 58%, #0284c7 100%) !important;\n  border: 1.5px solid #38bdf8 !important;\n}\n#gat-faq-pricing-legal details {\n  background: rgba(255, 255, 255, 0.96) !important;\n  border: 1.5px solid #bae6fd !important;\n  border-radius: 14px !important;\n}\n#gat-faq-pricing-legal details > div {\n  color: #0f172a !important;\n  -webkit-text-fill-color: #0f172a !important;\n}\n\n/* Fix Image 1: Force every statutory table & card inside <details> to 100% width with ZERO right-side cutoff,\n   and color the card headers with the exact Appbar Royal Navy (#0b3162) */\ndetails, details > div, details div[style*=\"overflow-x\"] {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  box-sizing: border-box !important;\n  overflow-x: hidden !important;\n}\n@media (max-width: 780px) {\n  details table, details thead, details tbody, details tr, details th, details td {\n    display: block !important;\n    width: 100% !important;\n    min-width: 0 !important;\n    max-width: 100% !important;\n    box-sizing: border-box !important;\n    white-space: normal !important;\n    overflow-wrap: break-word !important;\n    word-break: break-word !important;\n  }\n  details thead {\n    display: none !important;\n  }\n  details tr {\n    background: #ffffff !important;\n    border: 1.5px solid #cbd5e1 !important;\n    border-radius: 14px !important;\n    margin-bottom: 12px !important;\n    overflow: hidden !important;\n    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.06) !important;\n  }\n  details td {\n    padding: 10px 12px !important;\n    border-bottom: 1px solid #e2e8f0 !important;\n    font-size: 13.2px !important;\n    line-height: 1.48 !important;\n  }\n  details td:first-child {\n    background: #0b3162 !important;\n    color: #ffffff !important;\n    -webkit-text-fill-color: #ffffff !important;\n    font-weight: 900 !important;\n    font-size: 14.2px !important;\n    padding: 11px 14px !important;\n  }\n  details td:first-child * {\n    color: #ffffff !important;\n    -webkit-text-fill-color: #ffffff !important;\n  }\n}\n/* === GAT_ROYAL_AZURE_GRADIENT_FAQS_V6 END === */\n\n/* === GAT_RACHEL_UI_FIXES_V7 START === */\n/* Image 1: Crisp white text on 3-Track Funnel buttons & Category 1/2/3 banners */\n#gat-3track-funnel-card button,\n#gat-3track-funnel-card button *,\n#gat-3track-funnel-card a[style*=\"linear-gradient\"],\n#gat-3track-funnel-card a[style*=\"linear-gradient\"] *,\n.gat-cat-banner,\n.gat-cat-banner span:first-child,\n.gat-cat-banner strong {\n  color: #ffffff !important;\n  -webkit-text-fill-color: #ffffff !important;\n}\n.gat-cat-banner span:last-child {\n  color: #7dd3fc !important;\n  -webkit-text-fill-color: #7dd3fc !important;\n}\n\n/* Image 6: Crisp dark-navy answer body text inside all opened FAQ <details> cards */\n[id^=\"gat-tab-faq\"] details > div,\n[id^=\"gat-tab-faq\"] details > p,\n.gat-faq-section details > div,\n.gat-faq-section details > p,\n#gat-faq-pricing-legal details > div,\ndetails[open] > div:not(.gat-cat-banner) {\n  color: #0f172a !important;\n  -webkit-text-fill-color: #0f172a !important;\n}\n\n/* Image 2: Ensure the 4 Interactive Power Tools Grid (.two-way-bar) under 'Tap to Launch' is ALWAYS visible */\n#view-4 .two-way-bar,\nsection.view .two-way-bar {\n  display: grid !important;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)) !important;\n  gap: 12px !important;\n  visibility: visible !important;\n  opacity: 1 !important;\n  max-height: none !important;\n  overflow: visible !important;\n  pointer-events: auto !important;\n  margin-top: 10px !important;\n}\n.two-way-bar .btn-action-tile {\n  display: flex !important;\n  visibility: visible !important;\n  opacity: 1 !important;\n}\nspan[data-i18n=\"t5_kicker_span\"] {\n  cursor: pointer !important;\n  text-decoration: underline !important;\n}\n/* === GAT_RACHEL_UI_FIXES_V7 END === */\n\n/* === GAT_RACHEL_SIZING_AND_PADDING_V8 START === */\n/* Images 1, 2 & 3: Breathing room below the sticky top appbar on all 5 tabs + proportional h1/h2 sizing */\nsection.view,\n#view-0, #view-1, #view-2, #view-3, #view-4 {\n  padding-top: 18px !important;\n}\nsection.view > .hero:first-child,\nsection.view > .card:first-child,\nsection.view > h1:first-child,\nsection.view > h2:first-child,\n#view-1 .hero, #view-2 .hero, #view-3 .hero, #view-4 .hero {\n  margin-top: 8px !important;\n  padding-top: 10px !important;\n}\n@media (max-width: 760px) {\n  section.view .hero h1,\n  section.view .hero h2,\n  #view-1 h1, #view-1 h2,\n  #view-2 h1, #view-2 h2,\n  #view-3 h1, #view-3 h2 {\n    font-size: clamp(1.32rem, 5.3vw, 1.68rem) !important;\n    line-height: 1.28 !important;\n    margin-top: 6px !important;\n    margin-bottom: 10px !important;\n  }\n}\n\n/* Image 1: FX Savings Card \u2014 Appbar Royal Navy (#0b3162) background + Light Blue (#7dd3fc) proportional numbers */\n#fx-result-box,\n.fx-result-box,\n#view-2 div[style*=\"background:#0f172a\"],\n#view-2 div[style*=\"background: #0f172a\"],\n#view-2 div[style*=\"background:#0b1120\"],\n#view-2 div[style*=\"background:linear-gradient\"] {\n  background: #0b3162 !important;\n  border: 1.5px solid #38bdf8 !important;\n  border-radius: 16px !important;\n  padding: 16px 14px !important;\n  box-shadow: 0 8px 22px rgba(11, 49, 98, 0.24) !important;\n}\n#fx-saved, #fx-saved-nis,\n#view-2 [id*=\"fx-sav\"],\n#view-2 div[style*=\"#10b981\"],\n#view-2 div[style*=\"#22c55e\"],\n#view-2 span[style*=\"#10b981\"],\n#view-2 span[style*=\"#22c55e\"],\n#view-2 div[style*=\"#4ade80\"],\n#view-2 span[style*=\"#4ade80\"] {\n  color: #7dd3fc !important;\n  -webkit-text-fill-color: #7dd3fc !important;\n  font-size: clamp(1.35rem, 5.2vw, 1.85rem) !important;\n  line-height: 1.25 !important;\n  white-space: normal !important;\n  overflow-wrap: break-word !important;\n}\n\n/* Images 4 & 5: Generous internal padding on all blue gradient <summary> & CTA buttons (including drawer & reference library) */\ndetails > summary,\n#gat-seo-hub-details > summary,\n.gat-drawer-cat > summary,\n#left-drawer details > summary,\n#app-drawer details > summary,\na.gat-royal-grad-btn,\n.gat-royal-grad-btn {\n  padding: 13px 18px !important;\n  line-height: 1.42 !important;\n  border-radius: 12px !important;\n  box-sizing: border-box !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 10px !important;\n}\n/* === GAT_RACHEL_SIZING_AND_PADDING_V8 END === */\n";
  function forceWhiteSummariesAndTableWidths() {
    var sums = document.querySelectorAll('details > summary, a.gat-royal-grad-btn, a[style*="linear-gradient(90deg,#052044"], #gat-3track-funnel-card button, .gat-cat-banner');
    for (var i = 0; i < sums.length; i++) {
      var s = sums[i];
      if (s.getAttribute('data-gat-az-v8') === '1') continue;
      s.setAttribute('data-gat-az-v8', '1');
      s.style.setProperty("background", "linear-gradient(90deg, #052044 0%, #0369a1 52%, #0ea5e9 100%)", "important");
      s.style.setProperty("color", "#ffffff", "important");
      s.style.setProperty("-webkit-text-fill-color", "#ffffff", "important");
      s.style.setProperty("border", "1.5px solid #38bdf8", "important");
      s.style.setProperty("border-radius", "12px", "important");
      if (s.tagName === "SUMMARY") {
        s.style.setProperty("padding", "13px 18px", "important");
        s.style.setProperty("line-height", "1.42", "important");
      }
      var kids = s.querySelectorAll("*");
      for (var j = 0; j < kids.length; j++) {
        kids[j].style.setProperty("color", "#ffffff", "important");
        kids[j].style.setProperty("-webkit-text-fill-color", "#ffffff", "important");
      }
    }
    // Image 1: Ensure FX Savings Box uses Appbar #0b3162 & Light Blue #7dd3fc numbers
    var fxSaved = document.getElementById("fx-saved");
    if (fxSaved) {
      fxSaved.style.setProperty("color", "#7dd3fc", "important");
      fxSaved.style.setProperty("-webkit-text-fill-color", "#7dd3fc", "important");
      fxSaved.style.setProperty("font-size", "clamp(1.35rem, 5.2vw, 1.85rem)", "important");
      var fxBox = fxSaved.parentElement;
      if (fxBox) {
        fxBox.style.setProperty("background", "#0b3162", "important");
        fxBox.style.setProperty("border", "1.5px solid #38bdf8", "important");
      }
    }
    var tbls = document.querySelectorAll("details table, details tr, details td, details th, details div[style*='overflow']");
    for (var k = 0; k < tbls.length; k++) {
      if (tbls[k].getAttribute('data-gat-az-t8') === '1') continue;
      tbls[k].setAttribute('data-gat-az-t8', '1');
      tbls[k].style.setProperty("min-width", "0px", "important");
      tbls[k].style.setProperty("max-width", "100%", "important");
      tbls[k].style.setProperty("box-sizing", "border-box", "important");
    }
    if (window.innerWidth <= 780) {
      var fCells = document.querySelectorAll("details tr > td:first-child");
      for (var m = 0; m < fCells.length; m++) {
        fCells[m].style.setProperty("background", "#0b3162", "important");
        fCells[m].style.setProperty("color", "#ffffff", "important");
        fCells[m].style.setProperty("-webkit-text-fill-color", "#ffffff", "important");
      }
    }
  }
  forceWhiteSummariesAndTableWidths();
  document.addEventListener("DOMContentLoaded", forceWhiteSummariesAndTableWidths);
  setTimeout(forceWhiteSummariesAndTableWidths, 250);
  setTimeout(forceWhiteSummariesAndTableWidths, 900);
  var _fwT = null;
  var obs = new MutationObserver(function(){ if (_fwT) return; _fwT = setTimeout(function(){ _fwT = null; forceWhiteSummariesAndTableWidths(); }, 180); });
  if (document.documentElement) obs.observe(document.documentElement, { childList: true, subtree: true });
})();
/* === GAT_ROYAL_AZURE_GRADIENT_INJECTOR_V2 END === */



/* === [GAT SINGLE SCROLLBAR ENFORCER FOR SPOK DRAWER] === */
(function enforceSpokSingleScrollbar() {
  function injectSingleScrollCss() {
    if (document.getElementById("gat-spok-single-scroll-css")) return;
    var st = document.createElement("style");
    st.id = "gat-spok-single-scroll-css";
    st.textContent = [
      "#gat-hd-msgs { flex: 1 1 auto !important; overflow-y: auto !important; overflow-x: hidden !important; max-height: none !important; }",
      "#gat-hd-msgs .gat-hd-bubble, #gat-hd-msgs .gat-hd-bubble.bot, #gat-hd-msgs .gat-v5-prose, #gat-hd-msgs .gat-v5-body { max-height: none !important; overflow: visible !important; overflow-y: visible !important; height: auto !important; }",
      "#gat-spok-quick-finder, #gat-hd-quick-dir, .gat-spok-quick-dir, [id*='quick-finder'], [id*='site-finder'] { max-height: none !important; overflow: visible !important; overflow-y: visible !important; border-top: 1px dashed #cbd5e1 !important; margin-top: 8px !important; padding-top: 10px !important; background: transparent !important; box-shadow: none !important; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function unifySpokScrollContainers() {
    injectSingleScrollCss();
    var drw = document.getElementById('gat-hd-drawer');
    if (!drw || !drw.classList.contains('open')) return;
    var msgs = document.getElementById("gat-hd-msgs");
    if (!msgs || !msgs.parentElement) return;
    var parent = msgs.parentElement;
    // Any sibling element between #gat-hd-msgs and .gat-hd-foot that has overflow-y or Instant Site Finder shortcuts gets moved INSIDE #gat-hd-msgs at the bottom!
    var children = Array.prototype.slice.call(parent.children);
    children.forEach(function(ch) {
      if (ch === msgs) return;
      if (ch.classList && (ch.classList.contains("gat-hd-head") || ch.classList.contains("gat-hd-foot"))) return;
      var idStr = (ch.id || "") + " " + (ch.className || "");
      var txt = (ch.textContent || "");
      if (/quick|finder|search|dir|shortcut/i.test(idStr) || /Instant Site Finder|חיפוש מהיר באתר/i.test(txt)) {
        ch.style.maxHeight = "none";
        ch.style.overflowY = "visible";
        ch.style.overflow = "visible";
        msgs.appendChild(ch);
      }
    });
    // Also keep any inner finder moved to the very bottom of #gat-hd-msgs whenever new bot bubbles arrive
    var finderEl = msgs.querySelector("#gat-spok-quick-finder, #gat-hd-quick-dir, .gat-spok-quick-dir");
    if (finderEl && finderEl !== msgs.lastElementChild) {
      msgs.appendChild(finderEl);
    }
    // Strip any inline max-height / overflow-y:auto on elements inside #gat-hd-msgs
    var innerScrolls = msgs.querySelectorAll("[style*='overflow-y'], [style*='max-height']");
    for (var i = 0; i < innerScrolls.length; i++) {
      var el = innerScrolls[i];
      if (el !== msgs) {
        el.style.setProperty("max-height", "none", "important");
        el.style.setProperty("overflow-y", "visible", "important");
        el.style.setProperty("overflow", "visible", "important");
      }
    }
  }

  // Clear stale pre-v6 chat history once so the old cached "Applying abroad is vastly superior" bubble is purged automatically
  try {
    if (localStorage.getItem("gat_spok_hist_purged_v6") !== "1") {
      localStorage.removeItem("gat_helpdesk_hist_v2");
      localStorage.setItem("gat_spok_hist_purged_v6", "1");
    }
  } catch (e) {}

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", unifySpokScrollContainers);
  } else {
    unifySpokScrollContainers();
  }
  setInterval(unifySpokScrollContainers, 1500);
})();

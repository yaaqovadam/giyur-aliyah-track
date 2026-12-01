/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_5_onboarding_9box_master_vault.js
 * Blocks: 44..47 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 44 (L15451..L15798)] ==================== */
try {
// === GAT 6-LANG DRAGGABLE 🖖 BUTTON + SILVER GRADIENT + BOXES 1-9 RESTORED ===
(function() {
  var PILL_TEXT_RX = /(Ask\s*Spok|Preguntar\s*a\s*Spok|Demander\s*\u00e0\s*Spok|\u05e9\u05d0\u05dc\s*\u05d0\u05ea\s*\u05e1\u05e4\u05d5\u05e7|Spok\s*fragen|\u0421\u043f\u0440\u043e\u0441\u0438\u0442\u044c\s*\u0421\u043f\u043e\u043a)/i;
  var CTA_TEXT_RX = /(START\s*MY\s*TRACK|\u05d4\u05ea\u05d7\u05dc\s*\u05d0\u05ea\s*\u05d4\u05de\u05e1\u05dc\u05d5\u05dc|COMMENCER\s*MON\s*PARCOURS|EMPEZAR\s*MI\s*RUTA|MEINEN\s*WEG\s*STARTEN|\u041d\u0410\u0427\u0410\u0422\u042c\s*\u041c\u041e\u0419\s*\u041f\u0423\u0422\u042c)/i;
  var SPOK_KEYS = ['gat_spok_opened_ever', 'gat_spok_opened', 'spok_opened_once'];
  var CALLOUT_TEXT = {
    en: 'ASK SPOK',
    he: '\u05e9\u05d0\u05dc \u05d0\u05ea \u05e1\u05e4\u05d5\u05e7',
    fr: 'DEMANDER \u00c0 SPOK',
    es: 'PREGUNTAR A SPOK',
    de: 'SPOK FRAGEN',
    ru: '\u0421\u041f\u0420\u041e\u0421\u0418\u0422\u042c \u0421\u041f\u041e\u041a\u0410'
  };
  var GATE_I18N = {
    en: {
      badge: '🧭 TRACK SETUP REQUIRED',
      title: 'Establish Your Legal Track First',
      body: 'In order to track your progress, deadlines, and required government documents, your exact legal track must be established first. Answer 4 quick questions now to unlock your personalized Tracker.',
      btn: '🚀 Start My Track →',
      openTracker: '📊 Open My Tracker →',
      tap: 'TAP →'
    },
    he: {
      badge: '🧭 נדרשת הגדרת מסלול תחילה',
      title: 'קודם יש לקבוע את המסלול המשפטי שלך',
      body: 'כדי לעקוב אחר ההתקדמות, מועדי היעד והמסמכים הנדרשים שלך, יש להגדיר תחילה את המסלול המדויק שלך. ענו על 4 שאלות קצרות כדי לפתוח את מעקב המסלול האישי.',
      btn: '🚀 התחל את המסלול שלי ←',
      openTracker: '📊 פתח את מעקב המסלול ←',
      tap: 'לחץ ←'
    },
    fr: {
      badge: '🧭 CONFIGURATION DU PARCOURS REQUISE',
      title: 'Établissez d’abord votre parcours légal',
      body: 'Pour suivre votre progression, vos délais et vos documents officiels requis, votre parcours légal exact doit d’abord être établi. Répondez à 4 questions rapides pour activer votre suivi personnalisé.',
      btn: '🚀 Commencer mon parcours →',
      openTracker: '📊 Ouvrir mon suivi →',
      tap: 'VOIR →'
    },
    es: {
      badge: '🧭 CONFIGURACIÓN DE RUTA REQUERIDA',
      title: 'Primero establezca su ruta legal',
      body: 'Para hacer seguimiento de su progreso, plazos y documentos oficiales requeridos, primero debe establecerse su ruta legal exacta. Responda 4 preguntas rápidas para activar su rastreador personalizado.',
      btn: '🚀 Empezar mi ruta →',
      openTracker: '📊 Abrir mi rastreador →',
      tap: 'VER →'
    },
    de: {
      badge: '🧭 TRACK-EINRICHTUNG ERFORDERLICH',
      title: 'Legen Sie zuerst Ihren Rechtsweg fest',
      body: 'Um Ihren Fortschritt, Fristen und erforderliche Behördendokumente zu verfolgen, muss zuerst Ihr genauer Rechtsweg festgelegt werden. Beantworten Sie 4 kurze Fragen, um Ihren persönlichen Tracker zu starten.',
      btn: '🚀 Meinen Weg starten →',
      openTracker: '📊 Meinen Tracker öffnen →',
      tap: 'TIPPEN →'
    },
    ru: {
      badge: '🧭 ТРЕБУЕТСЯ НАСТРОЙКА МАРШРУТА',
      title: 'Сначала определите ваш правовой маршрут',
      body: 'Чтобы отслеживать ваш прогресс, сроки и необходимые документы, сначала нужно определить ваш точный правовой маршрут. Ответьте на 4 быстрых вопроса, чтобы открыть персональный трекер.',
      btn: '🚀 Начать мой путь →',
      openTracker: '📊 Открыть мой трекер →',
      tap: 'ОТКРЫТЬ →'
    }
  };

  var userDraggedFab = true;
  var cachedOrigOpener = null;

  function getCurLang() {
    var p = window.location.pathname || '/';
    var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    var hl = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (CALLOUT_TEXT[hl] && hl !== 'en') return hl;
    try {
      var lsLg = (localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '').slice(0, 2).toLowerCase();
      if (CALLOUT_TEXT[lsLg]) return lsLg;
    } catch (e) {}
    return CALLOUT_TEXT[hl] ? hl : 'en';
  }

  function isHomepage() {
    var p = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
    return /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
  }

  function hasOpenedSpok() {
    return typeof window.isGatOnboardingComplete === 'function' && window.isGatOnboardingComplete();
  };

  // Watch the 4-question wizard DOM: when the user completes Question 4 of 4 (or reaches the result playbook), mark onboarding complete!
  function detectWizardCompletionFromDOM() {
    try { if (localStorage.getItem("gat_track_undone_v1") === "1") return; } catch (e) {}
    if (window.__gatShowRawHeroCover || !window.__gatActiveBlueprint) return;
    var bodyTxt = (document.body && document.body.textContent) || '';
    // If the user is on the final step/result of the 4-question wizard (e.g., personalized roadmap / action plan visible after Q4)
    var wizResult = document.querySelector('#gat-wizard-result, .wizard-result, [data-wizard-complete="1"], [data-step="result"], [data-step="5"]');
    if (wizResult && wizResult.getBoundingClientRect().height > 40) {
      window.markGatOnboardingComplete();
    }
  }

  // Also detect clicks on Question 4 of 4 option buttons
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    // Check if the card currently shows QUESTION 4 OF 4 (or localized equivalent '4 / 4' or '4 OF 4' or '4 מתוך 4' or '4 SUR 4' or '4 DE 4' or '4 VON 4' or '4 ИЗ 4')
    var card = (el && el.closest && (!document.getElementById('view-4') || !document.getElementById('view-4').contains(el))) ? el.closest('#gat-onboarding-stage') : null;
    if (card) {
      var cTxt = (card.textContent || '');
      if (/(?:STEP|QUESTION|ШАГ|ВОПРОС|שלב|שאלה|ÉTAPE|PREGUNTA|PASO|SCHRITT|FRAGE)\s*(?:4\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*4|2\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*2)/i.test(cTxt)) {
        var optBtn = el.closest('button, a, [onclick], .wiz-opt, .quiz-opt');
        if (optBtn) {
          var bTxt = (optBtn.textContent || '').trim();
          if (!/^(?:\u2190\s*)?(?:Back|חזור|Retour|Atrás|Zurück|Назад)$/i.test(bTxt)) {
            setTimeout(function() { window.markGatOnboardingComplete(); }, 150);
          }
        }
      }
    }
  }, true);

  // Jump straight to the 4-question onboarding wizard and open Question 1 of 4
  window.launchGatOnboardingNow = function() {
    // 1. Close any open obstacle modal or gate modal
    if (typeof window.closeModal === 'function') {
      try { window.closeModal(); } catch (e) {}
    }
    var obsModal = document.getElementById('obs-modal') || document.querySelector('.modal-overlay.open, .modal-overlay.active');
    if (obsModal) {
      obsModal.classList.remove('open', 'active');
      obsModal.style.display = 'none';
    }
    var gateModal = document.getElementById('gat-tracker-gate-modal');
    if (gateModal) gateModal.style.display = 'none';

    // 2. If not on the homepage, navigate to the localized homepage with ?start_onboarding=1
    var p = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
    var isHome = /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
    if (!isHome) {
      var lg = getCurLang();
      window.location.href = (lg === 'en' ? '/' : '/' + lg + '/') + '?start_onboarding=1';
      return;
    }

    // 3. Switch to Start tab (#view-0) using native switchView if present
    if (typeof window.gatOpenTab === 'function') window.gatOpenTab(0);

    // 4. Reset wizard to the main Onboarding Intro cover (hero_landing with big CTA, nothing else on page)
    if (window.__gatWizardState) {
      window.__gatWizardState.mode = 'hero_landing';
    }
    if (typeof window.renderGatOnboardingStage === 'function') {
      try { window.renderGatOnboardingStage(); } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build & show the 6-language 'Establish Your Legal Track First' popup when clicking Tracker in bottom navbar
  window.showGatTrackerGatePopup = function() {
    var lg = getCurLang();
    if (!document.getElementById('view-0')) {
      window.location.href = (lg && lg !== 'en' && ['he','fr','es','de','ru'].indexOf(lg) !== -1) ? ('/' + lg + '/?tab=4') : '/?tab=4';
      return;
    }
    var t = GATE_I18N[lg] || GATE_I18N.en;
    var dir = (lg === 'he') ? 'rtl' : 'ltr';

    var modal = document.getElementById('gat-tracker-gate-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'gat-tracker-gate-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:18px;';
      document.body.appendChild(modal);
    }

    modal.innerHTML =
      '<div dir="' + dir + '" style="background:#ffffff;border:2px solid #38bdf8;border-radius:20px;max-width:440px;width:100%;padding:22px 20px 20px;box-shadow:0 20px 50px rgba(15,23,42,0.35);position:relative;text-align:' + (lg === 'he' ? 'right' : 'left') + ';">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">' +
          '<span style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;padding:4px 11px;border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:0.3px;">' + t.badge + '</span>' +
          '<button type="button" id="gat-gate-close-x" aria-label="Close" style="width:34px;height:34px;border-radius:50%;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:18px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">\u2715</button>' +
        '</div>' +
        '<h3 style="margin:0 0 10px;font-size:21px;line-height:1.25;font-weight:900;color:#0f172a;">' + t.title + '</h3>' +
        '<p style="margin:0 0 18px;font-size:14.5px;line-height:1.55;color:#334155;font-weight:500;">' + t.body + '</p>' +
        '<button type="button" id="gat-gate-start-btn" style="width:100%;padding:14px 18px;border-radius:14px;border:1.5px solid #38bdf8;background:linear-gradient(135deg,#0f172a 0%,#0284c7 100%);color:#ffffff;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(2,132,199,0.32);display:flex;align-items:center;justify-content:center;gap:8px;">' + t.btn + '</button>' +
      '</div>';

    modal.style.display = 'flex';

    function dismissAndGoToOnboarding(ev) {
      if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      modal.style.display = 'none';
      window.launchGatOnboardingNow();
    }

    document.getElementById('gat-gate-close-x').addEventListener('click', dismissAndGoToOnboarding);
    document.getElementById('gat-gate-start-btn').addEventListener('click', dismissAndGoToOnboarding);
    modal.onclick = function(e) {
      if (e.target === modal) dismissAndGoToOnboarding(e);
    };
  };

  // Wrap window.switchView so switchView(4) (Tracker) checks onboarding completion first!
  function hookSwitchViewForTrackerGate() {
    if (typeof window.switchView === 'function' && !window.switchView.__gatTrackerGated) {
      var origSv = window.switchView;
      window.__origSwitchView = origSv;
      var wrappedSv = function(idx) {
        if (Number(idx) === 4 && !window.isGatOnboardingComplete()) {
          window.showGatTrackerGatePopup();
          return;
        }
        return origSv.apply(this, arguments);
      };
      wrappedSv.__gatTrackerGated = true;
      window.switchView = wrappedSv;
    }
  }

  // Also intercept direct clicks on the bottom navbar Tracker tab AND the 'Open Tracker' button inside the 9 Trap Popups
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    while (el && el !== document.body && el !== document.documentElement) {
      var oc = (el.getAttribute && el.getAttribute('onclick')) || '';
      var dv = (el.getAttribute && el.getAttribute('data-view')) || '';
      var id = el.id || '';

      // 1. Inside the 9 Obstacle Popups: if user clicks the modal CTA button ('Open Tracker' / 'Start My Track')
      if (id === 'm-cta' || id === 'obs-modal-cta' || /closeModal\(\)\s*;\s*switchView\(\s*4\s*\)/i.test(oc)) {
        if (!window.isGatOnboardingComplete()) {
          ev.preventDefault();
          ev.stopPropagation();
          window.launchGatOnboardingNow();
          return;
        }
      }

      // 2. Bottom navbar Tracker tab (switchView(4) or data-view='4')
      if ((/switchView\(\s*4\s*\)/i.test(oc) || dv === '4') && id !== 'm-cta' && id !== 'obs-modal-cta') {
        if (!window.isGatOnboardingComplete()) {
          ev.preventDefault();
          ev.stopPropagation();
          window.showGatTrackerGatePopup();
          return;
        }
      }
      el = el.parentElement;
    }
  }, true);

  // Dynamically update the bottom-right CTA button inside the 9 Obstacle Popups
  // so it says '🚀 Start My Track →' before onboarding, and '📊 Open My Tracker →' after onboarding!
  function syncObstacleModalCtaButton() {
    var lg = getCurLang();
    var t = GATE_I18N[lg] || GATE_I18N.en;
    var onboarded = window.isGatOnboardingComplete();
    var modalBtns = document.querySelectorAll('#m-cta, #obs-modal-cta, [onclick*="closeModal()"][onclick*="switchView(4)"], #obs-modal button');
    for (var i = 0; i < modalBtns.length; i++) {
      var btn = modalBtns[i];
      if (!btn) continue;
      var bTxt = (btn.textContent || '').trim();
      if (bTxt === '\u2715' || bTxt === '×' || bTxt.length <= 2) continue;
      btn.textContent = onboarded ? t.openTracker : t.btn;
    }
  }

  // Synchronize the 9 outer cards (`onclick*="openObstacle("`) 1:1 with the actual 9 popup definitions (`OBSTACLES` / `OBS_I18N`)
  var BOX_ICONS = ['\u23f3', '\u2708\ufe0f', '\ud83c\udfdb\ufe0f', '\ud83d\udee1\ufe0f', '\ud83d\udc6b', '\ud83d\udd4d', '\ud83d\udcdc', '\u2696\ufe0f', '\ud83c\udfe2'];
  function getObstaclesArrayForCurrentLang() {
    var lg = getCurLang();
    if (window.OBS_I18N && Array.isArray(window.OBS_I18N[lg]) && window.OBS_I18N[lg].length >= 9) {
      return window.OBS_I18N[lg];
    }
    if (window.GAT_OBSTACLES_I18N && Array.isArray(window.GAT_OBSTACLES_I18N[lg]) && window.GAT_OBSTACLES_I18N[lg].length >= 9) {
      return window.GAT_OBSTACLES_I18N[lg];
    }
    if (Array.isArray(window.OBSTACLES) && window.OBSTACLES.length >= 9) {
      return window.OBSTACLES;
    }
    return null;
  }

  function syncOuterCards1To9WithModals() { if (document.getElementById('gat-master-9boxes-container')) return;
    var obsArr = getObstaclesArrayForCurrentLang();
    if (!obsArr || obsArr.length < 9) return;
    var lg = getCurLang();
    var tapLabel = (GATE_I18N[lg] || GATE_I18N.en).tap;

    for (var idx = 0; idx < 9; idx++) {
      var item = obsArr[idx];
      if (!item || typeof item !== 'object') continue;
      var cards = document.querySelectorAll('[onclick*="openObstacle(' + idx + ')"]');
      for (var c = 0; c < cards.length; c++) {
        var card = cards[c];
        if (!card) continue;
        var rawTag = String(item.tag || item.kicker || ('BOX ' + (idx + 1))).replace(/\s*OF\s*9/i, '').replace(/\s*\u05de\u05ea\u05d5\u05da\s*9/i, '').replace(/\s*SUR\s*9/i, '').replace(/\s*DE\s*9/i, '').replace(/\s*VON\s*9/i, '').replace(/\s*\u0418\u0417\s*9/i, '').trim();
        var rawTitle = String(item.title || item.h || '').trim();
        var rawDesc = String(item.desc || item.sub || item.body || item.p || '').trim();
        if (!rawTitle) continue;

        var icon = BOX_ICONS[idx] || '\ud83d\udee1\ufe0f';
        var cleanTitle = rawTitle;
        if (!/^[\u2300-\u27bf\ud83c-\ud83e]/.test(cleanTitle)) {
          cleanTitle = icon + ' ' + cleanTitle;
        }

        // Update structured sub-elements if present, or render clean uniform card HTML
        var tagEl = card.querySelector('.obs-tag, .card-tag, .box-tag');
        var titleEl = card.querySelector('.obs-title, .card-title, h3, h4');
        var descEl = card.querySelector('.obs-desc, .card-desc, p');
        if (tagEl && titleEl && descEl) {
          tagEl.innerHTML = '<span>' + rawTag + '</span><span style="float:' + (lg === 'he' ? 'left' : 'right') + ';">' + tapLabel + '</span>';
          titleEl.textContent = cleanTitle;
          descEl.textContent = rawDesc;
        } else {
          card.innerHTML =
            '<div class="obs-tag" style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:800;color:#0284c7;text-transform:uppercase;margin-bottom:6px;">' +
              '<span>' + rawTag + '</span>' +
              '<span>' + tapLabel + '</span>' +
            '</div>' +
            '<div class="obs-title" style="font-size:16.5px;font-weight:900;color:#0f172a;line-height:1.3;margin-bottom:6px;">' + cleanTitle + '</div>' +
            '<div class="obs-desc" style="font-size:13.5px;color:#334155;line-height:1.48;">' + rawDesc + '</div>';
        }
      }
    }
  }

  function runAllGateAndBoxSync() {
    hookSwitchViewForTrackerGate();
    detectWizardCompletionFromDOM();
    syncObstacleModalCtaButton();
    syncOuterCards1To9WithModals();
  }

  // Check if page was loaded with ?start_onboarding=1
  if (window.location.search && window.location.search.indexOf('start_onboarding=1') !== -1) {
    window.addEventListener('load', function() {
      setTimeout(function() { window.launchGatOnboardingNow(); }, 250);
    });
  }

  runAllGateAndBoxSync();
  document.addEventListener('DOMContentLoaded', runAllGateAndBoxSync);
  window.addEventListener('load', runAllGateAndBoxSync);
  setInterval(runAllGateAndBoxSync, 450);
})();
} catch (_gatBlkErr_44) {
  console.error('[GAT Block 44 Runtime Boundary Caught Error]:', _gatBlkErr_44);
}


/* ==================== [GAT ISOLATED BLOCK 45 (L15799..L16341)] ==================== */
try {
// === GAT 6-LANG ONE-TIME ONBOARDING + ACTIVE TRACK HUB + CHANGE/CANCEL ===
(function() {
  var ONBOARD_DONE_KEY = 'gat_onboarding_completed_v3';
  var SAVED_TRACK_SNAPSHOT_KEY = 'gat_saved_track_snapshot_v2';
  var isEditingTrackMode = false;
  var returnToViewAfterCancel = 0;

  var CTA_TEXT_RX = /(START\s*MY\s*TRACK|\u05d4\u05ea\u05d7\u05dc\s*\u05d0\u05ea\s*\u05d4\u05de\u05e1\u05dc\u05d5\u05dc|COMMENCER\s*MON\s*PARCOURS|EMPEZAR\s*MI\s*RUTA|MEINEN\s*WEG\s*STARTEN|\u041d\u0410\u0427\u0410\u0422\u042c\s*\u041c\u041e\u0419\s*\u041f\u0423\u0422\u042c)/i;
  var SETUP_NOW_RX = /(Set\s*Up\s*My\s*Track\s*Now|\u05d4\u05d2\u05d3\u05e8\s*\u05d0\u05ea\s*\u05d4\u05de\u05e1\u05dc\u05d5\u05dc|Configurer\s*mon\s*parcours|Configurar\s*mi\s*ruta|Meinen\s*Track\s*einrichten|\u041d\u0430\u0441\u0442\u0440\u043e\u0438\u0442\u044c\s*\u043c\u043e\u0439\s*\u043c\u0430\u0440\u0448\u0440\u0443\u0442)/i;
  var CHANGE_ANS_RX = /(Change\s*Answers|\u05e9\u05e0\u05d4\s*\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea|Modifier\s*les\s*r\u00e9ponses|Cambiar\s*respuestas|Antworten\s*\u00e4ndern|\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c\s*\u043e\u0442\u0432\u0435\u0442\u044b)/i;

  var I18N = {
    en: {
      gateBadge: '\ud83e\udded TRACK SETUP REQUIRED',
      gateTitle: 'Establish Your Legal Track First',
      gateBody: 'In order to track your progress, deadlines, and required government documents, your exact legal track must be established first. Answer 4 quick questions now to unlock your personalized Tracker.',
      gateBtn: '\ud83d\ude80 Start My Track \u2192',
      activeBadge: '\u2705 YOUR ACTIVE LEGAL TRACK',
      activeSub: 'Your onboarding is complete. Your deadline clocks, required PIBA/Rabbanut forms, and step-by-step blueprint are configured for this track:',
      progressLabel: 'Track Progress',
      nextFocusLabel: 'Current Focus Step',
      openTrackerBtn: '\ud83d\udcca Open My Active Tracker \u2192',
      changeTrackBtn: '\ud83e\udded Change My Track',
      cancelChangeBtn: '\u2715 Cancel & Keep Current Track',
      trackerTopMsg: 'Your Tracker is synced to your active legal track. Need to switch to a different visa, conversion, or Aliyah path?',
      defaultTrackName: '\u2708\ufe0f Fast-Track Aliyah & Residency Blueprint',
      defaultNextStep: 'Step 1: Pull & Apostille All 5 Home-Country Civil Docs'
    },
    he: {
      gateBadge: '\ud83e\udded \u05e0\u05d3\u05e8\u05e9\u05ea \u05d4\u05d2\u05d3\u05e8\u05ea \u05de\u05e1\u05dc\u05d5\u05dc \u05ea\u05d7\u05d9\u05dc\u05d4',
      gateTitle: '\u05e7\u05d5\u05d3\u05dd \u05d9\u05e9 \u05dc\u05e7\u05d1\u05d5\u05e2 \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05de\u05e9\u05e4\u05d8\u05d9 \u05e9\u05dc\u05da',
      gateBody: '\u05db\u05d3\u05d9 \u05dc\u05e2\u05e7\u05d5\u05d1 \u05d0\u05d7\u05e8 \u05d4\u05d4\u05ea\u05e7\u05d3\u05de\u05d5\u05ea, \u05de\u05d5\u05e2\u05d3\u05d9 \u05d4\u05d9\u05e2\u05d3 \u05d5\u05d4\u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d4\u05e0\u05d3\u05e8\u05e9\u05d9\u05dd \u05e9\u05dc\u05da, \u05d9\u05e9 \u05dc\u05d4\u05d2\u05d3\u05d9\u05e8 \u05ea\u05d7\u05d9\u05dc\u05d4 \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05de\u05d3\u05d5\u05d9\u05e7 \u05e9\u05dc\u05da. \u05e2\u05e0\u05d5 \u05e2\u05dc 4 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e7\u05e6\u05e8\u05d5\u05ea \u05db\u05d3\u05d9 \u05dc\u05e4\u05ea\u05d5\u05d7 \u05d0\u05ea \u05de\u05e2\u05e7\u05d1 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05d0\u05d9\u05e9\u05d9.',
      gateBtn: '\ud83d\ude80 \u05d4\u05ea\u05d7\u05dc \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05e9\u05dc\u05d9 \u2190',
      activeBadge: '\u2705 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05de\u05e9\u05e4\u05d8\u05d9 \u05d4\u05e4\u05e2\u05d9\u05dc \u05e9\u05dc\u05da',
      activeSub: '\u05d0\u05d1\u05d7\u05d5\u05df \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05d5\u05e9\u05dc\u05dd. \u05e9\u05e2\u05d5\u05e0\u05d9 \u05d4\u05de\u05d5\u05e2\u05d3\u05d9\u05dd, \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd/\u05d4\u05e8\u05d1\u05e0\u05d5\u05ea \u05d5\u05ea\u05d5\u05db\u05e0\u05d9\u05ea \u05d4\u05e4\u05e2\u05d5\u05dc\u05d4 \u05de\u05d5\u05ea\u05d0\u05de\u05d9\u05dd \u05dc\u05de\u05e1\u05dc\u05d5\u05dc \u05d6\u05d4:',
      progressLabel: '\u05d4\u05ea\u05e7\u05d3\u05de\u05d5\u05ea \u05d1\u05de\u05e1\u05dc\u05d5\u05dc',
      nextFocusLabel: '\u05d4\u05e9\u05dc\u05d1 \u05d4\u05e0\u05d5\u05db\u05d7\u05d9 \u05dc\u05d1\u05d9\u05e6\u05d5\u05e2',
      openTrackerBtn: '\ud83d\udcca \u05e4\u05ea\u05d7 \u05d0\u05ea \u05de\u05e2\u05e7\u05d1 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05e9\u05dc\u05d9 \u2190',
      changeTrackBtn: '\ud83e\udded \u05e9\u05e0\u05d4 \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05e9\u05dc\u05d9',
      cancelChangeBtn: '\u2715 \u05d1\u05d9\u05d8\u05d5\u05dc \u05d5\u05d7\u05d6\u05e8\u05d4 \u05dc\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05e7\u05d9\u05d9\u05dd',
      trackerTopMsg: '\u05de\u05e2\u05e7\u05d1 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05df \u05dc\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05e4\u05e2\u05d9\u05dc \u05e9\u05dc\u05da. \u05e8\u05d5\u05e6\u05d4 \u05dc\u05d4\u05d7\u05dc\u05d9\u05e3 \u05dc\u05de\u05e1\u05dc\u05d5\u05dc \u05d2\u05d9\u05d5\u05e8, \u05e2\u05dc\u05d9\u05d9\u05d4 \u05d0\u05d5 \u05d0\u05e9\u05e8\u05d4 \u05d0\u05d7\u05e8?',
      defaultTrackName: '\u2708\ufe0f \u05de\u05e1\u05dc\u05d5\u05dc \u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05d4\u05d9\u05e8 \u05d5\u05d4\u05e1\u05d3\u05e8\u05ea \u05de\u05e2\u05de\u05d3',
      defaultNextStep: '\u05e9\u05dc\u05d1 1: \u05d0\u05d9\u05e1\u05d5\u05e3 \u05d5\u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05dc-5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e7\u05d5\u05e8'
    },
    fr: {
      gateBadge: '\ud83e\udded CONFIGURATION DU PARCOURS REQUISE',
      gateTitle: '\u00c9tablissez d\u2019abord votre parcours l\u00e9gal',
      gateBody: 'Pour suivre votre progression, vos d\u00e9lais et vos documents officiels requis, votre parcours l\u00e9gal exact doit d\u2019abord \u00eatre \u00e9tabli. R\u00e9pondez \u00e0 4 questions rapides pour activer votre suivi personnalis\u00e9.',
      gateBtn: '\ud83d\ude80 Commencer mon parcours \u2192',
      activeBadge: '\u2705 VOTRE PARCOURS L\u00c9GAL ACTIF',
      activeSub: 'Votre configuration initiale est termin\u00e9e. Vos horloges de d\u00e9lais, formulaires PIBA/Rabbinat et plan d\u2019action sont configur\u00e9s pour ce parcours :',
      progressLabel: 'Progression du parcours',
      nextFocusLabel: '\u00c9tape actuelle',
      openTrackerBtn: '\ud83d\udcca Ouvrir mon suivi actif \u2192',
      changeTrackBtn: '\ud83e\udded Changer mon parcours',
      cancelChangeBtn: '\u2715 Annuler et garder mon parcours',
      trackerTopMsg: 'Votre suivi est synchronis\u00e9 avec votre parcours actif. Besoin de changer de parcours (Giyur, Aliyah ou Visa) ?',
      defaultTrackName: '\u2708\ufe0f Parcours Aliyah Rapide & R\u00e9sidence',
      defaultNextStep: '\u00c9tape 1 : Obtenir et apostiller les 5 actes d\u2019\u00e9tat civil'
    },
    es: {
      gateBadge: '\ud83e\udded CONFIGURACI\u00d3N DE RUTA REQUERIDA',
      gateTitle: 'Primero establezca su ruta legal',
      gateBody: 'Para hacer seguimiento de su progreso, plazos y documentos oficiales requeridos, primero debe establecerse su ruta legal exacta. Responda 4 preguntas r\u00e1pidas para activar su rastreador personalizado.',
      gateBtn: '\ud83d\ude80 Empezar mi ruta \u2192',
      activeBadge: '\u2705 SU RUTA LEGAL ACTIVA',
      activeSub: 'Su configuraci\u00f3n inicial est\u00e1 completa. Sus relojes de plazos, formularios PIBA/Rabinato y plan paso a paso est\u00e1n listos para esta ruta:',
      progressLabel: 'Progreso de la ruta',
      nextFocusLabel: 'Paso actual enfocado',
      openTrackerBtn: '\ud83d\udcca Abrir mi rastreador activo \u2192',
      changeTrackBtn: '\ud83e\udded Cambiar mi ruta',
      cancelChangeBtn: '\u2715 Cancelar y mantener ruta actual',
      trackerTopMsg: 'Su rastreador est\u00e1 sincronizado con su ruta legal activa. \u00bfNecesita cambiar a otra ruta de Guiur, Aliy\u00e1 o Visa?',
      defaultTrackName: '\u2708\ufe0f Ruta R\u00e1pida de Aliy\u00e1 y Residencia',
      defaultNextStep: 'Paso 1: Obtener y apostillar los 5 documentos civiles en persona'
    },
    de: {
      gateBadge: '\ud83e\udded TRACK-EINRICHTUNG ERFORDERLICH',
      gateTitle: 'Legen Sie zuerst Ihren Rechtsweg fest',
      gateBody: 'Um Ihren Fortschritt, Fristen und erforderliche Beh\u00f6rdendokumente zu verfolgen, muss zuerst Ihr genauer Rechtsweg festgelegt werden. Beantworten Sie 4 kurze Fragen, um Ihren pers\u00f6nlichen Tracker zu starten.',
      gateBtn: '\ud83d\ude80 Meinen Weg starten \u2192',
      activeBadge: '\u2705 IHR AKTIVER RECHTSWEG',
      activeSub: 'Ihre Einrichtung ist abgeschlossen. Ihre Fristen-Uhren, PIBA-/Rabbinatsformulare und Ihr Schritt-f\u00fcr-Schritt-Plan sind konfiguriert f\u00fcr:',
      progressLabel: 'Track-Fortschritt',
      nextFocusLabel: 'Aktueller Fokus-Schritt',
      openTrackerBtn: '\ud83d\udcca Meinen aktiven Tracker \u00f6ffnen \u2192',
      changeTrackBtn: '\ud83e\udded Meinen Weg \u00e4ndern',
      cancelChangeBtn: '\u2715 Abbrechen & aktuellen Weg behalten',
      trackerTopMsg: 'Ihr Tracker ist mit Ihrem aktiven Rechtsweg synchronisiert. M\u00f6chten Sie zu einem anderen Giur-, Alija- oder Visum-Weg wechseln?',
      defaultTrackName: '\u2708\ufe0f Fast-Track Alija & Aufenthaltsstatus',
      defaultNextStep: 'Schritt 1: Alle 5 Personenstandsurkunden mit Apostille beschaffen'
    },
    ru: {
      gateBadge: '\ud83e\udded \u0422\u0420\u0415\u0411\u0423\u0415\u0422\u0421\u042f \u041d\u0410\u0421\u0422\u0420\u041e\u0419\u041a\u0410 \u041c\u0410\u0420\u0428\u0420\u0423\u0422\u0410',
      gateTitle: '\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043e\u043f\u0440\u0435\u0434\u0435\u043b\u0438\u0442\u0435 \u0432\u0430\u0448 \u043f\u0440\u0430\u0432\u043e\u0432\u043e\u0439 \u043c\u0430\u0440\u0448\u0440\u0443\u0442',
      gateBody: '\u0427\u0442\u043e\u0431\u044b \u043e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u0442\u044c \u0432\u0430\u0448 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441, \u0441\u0440\u043e\u043a\u0438 \u0438 \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c\u044b\u0435 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u044b, \u0441\u043d\u0430\u0447\u0430\u043b\u0430 \u043d\u0443\u0436\u043d\u043e \u043e\u043f\u0440\u0435\u0434\u0435\u043b\u0438\u0442\u044c \u0432\u0430\u0448 \u0442\u043e\u0447\u043d\u044b\u0439 \u043f\u0440\u0430\u0432\u043e\u0432\u043e\u0439 \u043c\u0430\u0440\u0448\u0440\u0443\u0442. \u041e\u0442\u0432\u0435\u0442\u044c\u0442\u0435 \u043d\u0430 4 \u0431\u044b\u0441\u0442\u0440\u044b\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u0430, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 \u0442\u0440\u0435\u043a\u0435\u0440.',
      gateBtn: '\ud83d\ude80 \u041d\u0430\u0447\u0430\u0442\u044c \u043c\u043e\u0439 \u043f\u0443\u0442\u044c \u2192',
      activeBadge: '\u2705 \u0412\u0410\u0428 \u0410\u041a\u0422\u0418\u0412\u041d\u042b\u0419 \u041f\u0420\u0410\u0412\u041e\u0412\u041e\u0419 \u041c\u0410\u0420\u0428\u0420\u0423\u0422',
      activeSub: '\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043d\u0430. \u0422\u0430\u0439\u043c\u0435\u0440\u044b \u0441\u0440\u043e\u043a\u043e\u0432, \u0430\u043d\u043a\u0435\u0442\u044b \u041c\u0412\u0414/\u0420\u0430\u0432\u0432\u0438\u043d\u0430\u0442\u0430 \u0438 \u043f\u043e\u0448\u0430\u0433\u043e\u0432\u044b\u0439 \u043f\u043b\u0430\u043d \u043d\u0430\u0441\u0442\u0440\u043e\u0435\u043d\u044b \u0434\u043b\u044f:',
      progressLabel: '\u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0441 \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0430',
      nextFocusLabel: '\u0422\u0435\u043a\u0443\u0449\u0438\u0439 \u0448\u0430\u0433',
      openTrackerBtn: '\ud83d\udcca \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043c\u043e\u0439 \u0430\u043a\u0442\u0438\u0432\u043d\u044b\u0439 \u0442\u0440\u0435\u043a\u0435\u0440 \u2192',
      changeTrackBtn: '\ud83e\udded \u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u043c\u043e\u0439 \u043c\u0430\u0440\u0448\u0440\u0443\u0442',
      cancelChangeBtn: '\u2715 \u041e\u0442\u043c\u0435\u043d\u0430 (\u043e\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u0442\u0435\u043a\u0443\u0449\u0438\u0439)',
      trackerTopMsg: '\u0412\u0430\u0448 \u0442\u0440\u0435\u043a\u0435\u0440 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u043d \u0441 \u0432\u0430\u0448\u0438\u043c \u0430\u043a\u0442\u0438\u0432\u043d\u044b\u043c \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u043e\u043c. \u0425\u043e\u0442\u0438\u0442\u0435 \u0441\u043c\u0435\u043d\u0438\u0442\u044c \u043c\u0430\u0440\u0448\u0440\u0443\u0442 (\u0413\u0438\u044e\u0440, \u0410\u043b\u0438\u044f, \u0412\u0438\u0437\u0430)?',
      defaultTrackName: '\u2708\ufe0f \u0423\u0441\u043a\u043e\u0440\u0435\u043d\u043d\u0430\u044f \u0410\u043b\u0438\u044f \u0438 \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435',
      defaultNextStep: '\u0428\u0430\u0433 1: \u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0438 \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0438\u0440\u043e\u0432\u0430\u0442\u044c 5 \u043b\u0438\u0447\u043d\u044b\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432'
    }
  };

  function getCurLang() {
    var p = window.location.pathname || '/';
    var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    var hl = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (I18N[hl] && hl !== 'en') return hl;
    try {
      var lsLg = (localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '').slice(0, 2).toLowerCase();
      if (I18N[lsLg]) return lsLg;
    } catch (e) {}
    return I18N[hl] ? hl : 'en';
  }

  function isHomepage() {
    var p = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
    return /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
  }

  window.isGatOnboardingComplete = function() {
    try {
      if (localStorage.getItem("gat_track_undone_v1") === "1") return false;
      if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
      var _activeSt = window.__gatWizardState || window.__gatWizState;
      if (_activeSt && (_activeSt.forceRetake || ['intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(_activeSt.mode) !== -1)) return false;
      if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
      var _activeSt = window.__gatWizardState || window.__gatWizState;
      if (_activeSt && (_activeSt.forceRetake || ['intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(_activeSt.mode) !== -1)) return false;
      if (localStorage.getItem('gat_onboarding_completed_v3') === '1') return true;
      if (typeof document !== 'undefined' && document.cookie && document.cookie.indexOf('perm_gat_onboard_v3=1') !== -1) return true;
      if (Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId)) return true;
      var bpRaw = localStorage.getItem('gat_track_blueprint_v1');
      if (Boolean(bpRaw && bpRaw.indexOf('"trackId"') !== -1)) return true;
      /* Never infer onboarding completion from #view-4 being active */
      return false;
    } catch (e) {
      return Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId);
    }
  };

  // Read live Track Name, Progress (e.g. '0/7 (0%)'), and Current Focus Step directly from #view-4 Tracker DOM
  function readLiveTrackerSummaryFromDOM() {
    var lg = getCurLang();
    var t = I18N[lg] || I18N.en;
    var trackTitle = '';
    var progressRatio = '0/7 (0%)';
    var nextStepText = '';

    var v4 = document.getElementById('view-4');
    if (v4) {
      // Look for the active track title inside #view-4
      var headings = v4.querySelectorAll('h2, h3, h4, .track-title, [id*="track-title"], [id*="active-track"]');
      for (var i = 0; i < headings.length; i++) {
        var hTxt = (headings[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (hTxt && hTxt.length > 8 && hTxt.length < 110 && !SETUP_NOW_RX.test(hTxt) && hTxt.indexOf('4-question') === -1) {
          trackTitle = hTxt;
          break;
        }
      }
      // Fallback: look for the element right after 'ADAPTED TO YOUR ACTIVE TRACK'
      var allV4 = v4.querySelectorAll('div, span, strong');
      for (var j = 0; j < allV4.length; j++) {
        var sTxt = (allV4[j].textContent || '').replace(/\s+/g, ' ').trim();
        var mProg = sTxt.match(/(\d+\s*\/\s*\d+\s*\(\d+%\))/);
        if (mProg) {
          progressRatio = mProg[1];
        }
        if (!trackTitle && /^[\u2708\ud83d\ud83c\u2696\ud83e]/.test(sTxt) && sTxt.length > 12 && sTxt.length < 95 && allV4[j].children.length <= 1) {
          trackTitle = sTxt;
        }
      }
      // Find Active / Current Focus step title from .gat-tl-row in #view-4
      var activeRow = v4.querySelector('.gat-tl-row.is-active .gat-tl-step-box') || v4.querySelector('.gat-tl-row .gat-tl-step-box');
      if (activeRow) {
        var rowDivs = activeRow.children;
        if (rowDivs && rowDivs.length >= 2) {
          var stepHdr = (rowDivs[0].textContent || '').replace(/🎯.*|✓.*|Tap for Blueprint.*/gi, '').replace(/\s+/g, ' ').trim();
          var stepMainTitle = (rowDivs[1].textContent || '').replace(/\s+/g, ' ').trim();
          if (stepMainTitle) {
            nextStepText = stepHdr ? (stepHdr + ' — ' + stepMainTitle) : stepMainTitle;
          }
        }
      }
    }

    // 1. First check live/persisted 6-language track blueprint (gat_track_blueprint_v1) so title & progress localize in all 6 languages on refresh
    try {
      var bpObj = window.__gatActiveBlueprint || JSON.parse(localStorage.getItem('gat_track_blueprint_v1') || 'null');
      if (bpObj && typeof bpObj === 'object') {
        if (bpObj.trackTitleMap && (bpObj.trackTitleMap[lg] || bpObj.trackTitleMap.en)) {
          trackTitle = bpObj.trackTitleMap[lg] || bpObj.trackTitleMap.en;
        } else if (bpObj.trackTitle) {
          trackTitle = bpObj.trackTitle;
        }
        if (Array.isArray(bpObj.stepIds) && bpObj.stepIds.length > 0) {
          var doneSteps = Array.isArray(bpObj.completedSteps) ? bpObj.completedSteps.length : 0;
          var totSteps = bpObj.stepIds.length;
          var pctSteps = Math.round((doneSteps / totSteps) * 100);
          if (!progressRatio || progressRatio === '0/7 (0%)') {
            progressRatio = doneSteps + '/' + totSteps + ' (' + pctSteps + '%)';
          }
        }
      }
    } catch (e) {}

    // 2. Fallback: Check if we saved a snapshot in localStorage
    try {
      var savedRaw = localStorage.getItem(SAVED_TRACK_SNAPSHOT_KEY);
      if (savedRaw) {
        var parsed = JSON.parse(savedRaw);
        if (!trackTitle && parsed.trackTitle) trackTitle = parsed.trackTitle;
        if (!nextStepText && parsed.nextStepText) nextStepText = parsed.nextStepText;
      }
    } catch (e) {}

    return {
      trackTitle: trackTitle || t.defaultTrackName,
      progressRatio: progressRatio || '0/7 (0%)',
      nextStepText: nextStepText || t.defaultNextStep
    };
  }

  window.markGatOnboardingComplete = function(customTitle) {
    try {
      if (localStorage.getItem('gat_track_undone_v1') === '1' && (!window.__gatActiveBlueprint || !window.__gatActiveBlueprint.trackId)) return;
      localStorage.setItem(ONBOARD_DONE_KEY, '1');
      localStorage.setItem('gat_onboarding_done', '1');
      document.cookie = 'perm_gat_onboard_v2=1; path=/; max-age=315360000; SameSite=Lax';
      var summary = readLiveTrackerSummaryFromDOM();
      if (customTitle) summary.trackTitle = customTitle;
      localStorage.setItem(SAVED_TRACK_SNAPSHOT_KEY, JSON.stringify(summary));
    } catch (e) {}
    isEditingTrackMode = false;
    var cancelBar = document.getElementById('gat-onboard-cancel-bar');
    if (cancelBar) cancelBar.style.display = 'none';
    syncOnboardingAndTrackerLifecycle();
  };

  // Locate the primary blue-bordered onboarding container on #view-0
  function findHeroWizardCard() {
    if (typeof window.gatFindTrueOuterWizardCard === 'function') {
      var trueOuter = window.gatFindTrueOuterWizardCard();
      if (trueOuter) return trueOuter;
    }
    var v0 = document.getElementById('view-0') || document.body;
    var existingCard = v0.querySelector('.gat-blue-card-with-spok');
    if (existingCard) return existingCard;

    var btns = v0.querySelectorAll('button, a');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var txt = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (CTA_TEXT_RX.test(txt) || (txt.indexOf('\ud83d\ude80') !== -1 && txt.length < 44)) {
        var cur = b.parentElement;
        while (cur && cur !== document.body && cur !== document.documentElement) {
          var cs = window.getComputedStyle(cur);
          if (parseFloat(cs.borderTopWidth || '0') >= 1 && cur.getBoundingClientRect().height >= 180) {
            cur.classList.add('gat-blue-card-with-spok');
            return cur;
          }
          cur = cur.parentElement;
        }
      }
    }
    return null;
  }

  // Enter Non-Destructive 'Change My Track' Mode (with Cancel button if already onboarded!)
  window.startGatChangeTrackFlow = function(fromViewIdx) {
    isEditingTrackMode = true;
    returnToViewAfterCancel = (typeof fromViewIdx === 'number') ? fromViewIdx : 0;
    if (typeof window.gatForceStartChangeTrack === 'function') {
      window.gatForceStartChangeTrack();
    }
  };

  // Cancel button handler: closes the onboarding wizard without losing any data and returns to the already-onboarded view!
  window.cancelGatChangeTrackFlow = function(ev) {
    if (typeof window.gatCancelChangeTrack === 'function') { return window.gatCancelChangeTrack(ev); }
    if (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }
    isEditingTrackMode = false;
    window._gatUserClickedStartTrack = false;
    if (window.__gatWizardState) {
      window.__gatWizardState.mode = 'hero_landing';
      window.__gatWizardState.forceRetake = false;
    }
    if (typeof window.renderGatOnboardingStage === 'function') {
      try { window.renderGatOnboardingStage(); } catch (e) {}
    }
    var cancelBar = document.getElementById('gat-onboard-cancel-bar');
    if (cancelBar) cancelBar.style.display = 'none';
    syncOnboardingAndTrackerLifecycle();
    if (returnToViewAfterCancel === 4 && typeof window.__origSwitchView === 'function') {
      window.__origSwitchView(4);
    }
  };

  function renderCancelBarInWizard() {
    if (!window.isGatOnboardingComplete() || !isEditingTrackMode) return;
    var heroCard = findHeroWizardCard();
    if (!heroCard) return;
    var lg = getCurLang();
    var t = I18N[lg] || I18N.en;

    var cancelBar = document.getElementById('gat-onboard-cancel-bar');
    if (!cancelBar) {
      cancelBar = document.createElement('div');
      cancelBar.id = 'gat-onboard-cancel-bar';
      heroCard.insertBefore(cancelBar, heroCard.firstChild);
    }
    cancelBar.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;margin-bottom:10px;padding-bottom:8px;border-bottom:1px dashed #cbd5e1;width:100%;';
    cancelBar.innerHTML =
      '<button type="button" id="gat-cancel-change-track-btn" style="background:#fee2e2;color:#b91c1c;border:1.5px solid #fca5a5;padding:7px 14px;border-radius:999px;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 2px 6px rgba(185,28,28,0.12);">' +
        t.cancelChangeBtn +
      '</button>';
    var btn = document.getElementById('gat-cancel-change-track-btn');
    if (btn) btn.onclick = window.cancelGatChangeTrackFlow;
  }

  // Render the user-friendly, informative Active Track Hub Card on the Homepage (#view-0) once onboarding is complete
  function renderOnboardedHomepageHub() {
    if (!isHomepage() || (typeof window.isTrueRootHubPath === 'function' && !window.isTrueRootHubPath())) return;
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    var isSearchBot = /(googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|facebot|ia_archiver|applebot|twitterbot|linkedinbot|whatsapp|telegrambot|Lighthouse|Google-InspectionTool|Storebot-Google|GoogleOther)/i.test(ua);

    var onboarded = window.isGatOnboardingComplete();
    var st = window.__gatWizardState || window.__gatWizState || {};
    var inQuiz = Boolean(window.__gatShowRawHeroCover) || Boolean(window.__gatInChangeTrackMode) ||
                 isEditingTrackMode ||
                 (['quiz','intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(st.mode) !== -1) ||
                 Boolean(st.forceRetake);

    if (document.body) {
      if (onboarded) {
        document.body.setAttribute('data-gat-onboarded', '1');
        document.body.removeAttribute('data-gat-human-new');
      } else {
        document.body.removeAttribute('data-gat-onboarded');
        if (!isSearchBot) document.body.setAttribute('data-gat-human-new', '1');
      }
      if (inQuiz) document.body.setAttribute('data-gat-in-quiz', '1');
      else document.body.removeAttribute('data-gat-in-quiz');
      if (isSearchBot) document.body.setAttribute('data-gat-seo-bot', '1');
    }

    var v0 = document.getElementById('view-0');
    if (v0 && !isSearchBot) {
      Array.prototype.forEach.call(v0.children, function(ch) {
        if (!ch || ch.id === 'gat-onboarding-stage') return;
        if (!onboarded || inQuiz) {
          ch.style.setProperty('display', 'none', 'important');
        } else {
          ch.style.removeProperty('display');
        }
      });
    }

    if (onboarded && !inQuiz) {
      var stage = document.getElementById('gat-onboarding-stage');
      var rawHero = document.getElementById('gat-wiz-step-hero_landing');
      var activeHub = document.getElementById('gat-onboarded-active-hub');
      if (stage && (rawHero || !activeHub) && typeof window.renderGatOnboardingStage === 'function') {
        if (window.__gatWizardState) {
          window.__gatWizardState.forceRetake = false;
          window.__gatWizardState.mode = 'timeline';
        }
        window.renderGatOnboardingStage();
      }
    }
  }
  window.renderOnboardedHomepageHub = renderOnboardedHomepageHub;
  window.renderOnboardedHomepageHub = renderOnboardedHomepageHub;
  window.renderOnboardedHomepageHub = renderOnboardedHomepageHub;
  window.renderOnboardedHomepageHub = renderOnboardedHomepageHub;

  // Update the top banner and 'Change Answers' button on #view-4 (Tracker page):
  // - When UN-ONBOARDED: #view-4 is completely hidden & locked!
  // - When ONBOARDED: Change 'Set Up My Track Now' -> '🧭 Change My Track' (localized in all 6 languages)!
  function syncView4TrackerBannerAndLock() {
    var v4 = document.getElementById('view-4');
    if (!v4) return;
    var onboarded = window.isGatOnboardingComplete();
    var lg = getCurLang();
    var t = I18N[lg] || I18N.en;

    // 1. Strict Zero-Access Lock if un-onboarded and #view-4 somehow became active
    if (!onboarded && v4.classList.contains('active')) {
      v4.classList.remove('active');
      v4.style.display = 'none';
      var v0 = document.getElementById('view-0');
      if (v0) {
        v0.classList.add('active');
        v0.style.display = '';
      }
      window.showGatTrackerGatePopup();
      return;
    }

    // 2. When onboarded: transform the top 'Set Up My Track Now' banner & 'Change Answers' button into '🧭 Change My Track'
    var v4Btns = v4.querySelectorAll('button, a');
    for (var i = 0; i < v4Btns.length; i++) {
      var b = v4Btns[i];
      var bTxt = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (SETUP_NOW_RX.test(bTxt) || b.getAttribute('data-gat-tracker-top-chg') === '1') {
        b.setAttribute('data-gat-tracker-top-chg', '1');
        b.textContent = t.changeTrackBtn;
        // Also update the explanatory text next to it in the top banner box
        var bannerBox = b.parentElement;
        if (bannerBox) {
          var textNodes = bannerBox.querySelectorAll('div, span, p');
          for (var k = 0; k < textNodes.length; k++) {
            var tn = textNodes[k];
            if (tn !== b && tn.children.length === 0 && (tn.textContent || '').length > 20) {
              tn.textContent = t.trackerTopMsg;
              break;
            }
          }
        }
        b.onclick = function(ev) {
          if (ev) { ev.preventDefault(); ev.stopPropagation(); }
          window.startGatChangeTrackFlow(4);
        };
      } else if (CHANGE_ANS_RX.test(bTxt) || b.getAttribute('data-gat-tracker-sub-chg') === '1') {
        b.setAttribute('data-gat-tracker-sub-chg', '1');
        b.textContent = t.changeTrackBtn;
        b.onclick = function(ev) {
          if (ev) { ev.preventDefault(); ev.stopPropagation(); }
          window.startGatChangeTrackFlow(4);
        };
      }
    }
  }

  // Show the 6-language 'Establish Your Legal Track First' popup when an un-onboarded user taps Tracker
  window.showGatTrackerGatePopup = function() {
    var lg = getCurLang();
    if (!document.getElementById('view-0')) {
      window.location.href = (lg && lg !== 'en' && ['he','fr','es','de','ru'].indexOf(lg) !== -1) ? ('/' + lg + '/?tab=4') : '/?tab=4';
      return;
    }
    var t = I18N[lg] || I18N.en;
    var dir = (lg === 'he') ? 'rtl' : 'ltr';

    var modal = document.getElementById('gat-tracker-gate-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'gat-tracker-gate-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,0.74);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:18px;';
      document.body.appendChild(modal);
    }

    modal.innerHTML =
      '<div dir="' + dir + '" style="background:#ffffff;border:2px solid #38bdf8;border-radius:20px;max-width:440px;width:100%;padding:22px 20px 20px;box-shadow:0 20px 50px rgba(15,23,42,0.35);position:relative;text-align:' + (lg === 'he' ? 'right' : 'left') + ';">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">' +
          '<span style="background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc;padding:4px 11px;border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:0.3px;">' + t.gateBadge + '</span>' +
          '<button type="button" id="gat-gate-close-x" aria-label="Close" style="width:34px;height:34px;border-radius:50%;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:18px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">\u2715</button>' +
        '</div>' +
        '<h3 style="margin:0 0 10px;font-size:21px;line-height:1.25;font-weight:900;color:#0f172a;">' + t.gateTitle + '</h3>' +
        '<p style="margin:0 0 18px;font-size:14.5px;line-height:1.55;color:#334155;font-weight:500;">' + t.gateBody + '</p>' +
        '<button type="button" id="gat-gate-start-btn" style="width:100%;padding:14px 18px;border-radius:14px;border:1.5px solid #38bdf8;background:linear-gradient(135deg,#0f172a 0%,#0284c7 100%);color:#ffffff;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(2,132,199,0.32);display:flex;align-items:center;justify-content:center;gap:8px;">' + t.gateBtn + '</button>' +
      '</div>';

    modal.style.display = 'flex';

    function dismissAndOpenOnboarding(e) {
      if (e) {
        if (e.preventDefault) e.preventDefault();
        if (e.stopPropagation) e.stopPropagation();
      }
      if (modal && modal.parentNode) {
        modal.parentNode.removeChild(modal);
      }
      var leftover = document.getElementById('gat-tracker-gate-modal');
      if (leftover && leftover.parentNode) {
        leftover.parentNode.removeChild(leftover);
      }
      window.gatActiveTab = 0;
      if (typeof window.gatOpenTab === 'function') {
        try { window.gatOpenTab(0); } catch (err) {}
      } else if (typeof window.switchTab === 'function') {
        try { window.switchTab(0); } catch (err) {}
      }
      if (typeof window.gatWizStartQuiz === 'function') {
        window.gatWizStartQuiz();
      } else if (typeof window.launchGatOnboardingNow === 'function') {
        window.launchGatOnboardingNow();
      }
    }
    window.goToFirstPartOfOnboarding = dismissAndOpenOnboarding;
    window.goToFirstPartOfOnboarding = dismissAndOpenOnboarding;
    window.goToFirstPartOfOnboarding = dismissAndOpenOnboarding;

    document.getElementById('gat-gate-close-x').onclick = dismissAndOpenOnboarding;
    document.getElementById('gat-gate-start-btn').onclick = dismissAndOpenOnboarding;
    modal.onclick = function(e) {
      if (e.target === modal) dismissAndOpenOnboarding(e);
    };
  };

  // Detect completion of Question 4 of 4 in the native 4-question wizard
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    var hero = findHeroWizardCard();
    if (hero && hero.contains(el)) {
      var cTxt = hero.textContent || '';
      if (/(?:STEP|QUESTION|ШАГ|ВОПРОС|שלב|שאלה|ÉTAPE|PREGUNTA|PASO|SCHRITT|FRAGE)\s*(?:4\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*4|2\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*2)/i.test(cTxt)) {
        var optBtn = el.closest('button, a, [onclick]');
        if (optBtn && optBtn.id !== 'gat-cancel-change-track-btn') {
          var bTxt = (optBtn.textContent || '').trim();
          if (!/^(?:\u2190\s*)?(?:Back|חזור|Retour|Atrás|Zurück|Назад)$/i.test(bTxt)) {
            setTimeout(function() {
              window.markGatOnboardingComplete();
            }, 180);
          }
        }
      }
    }
  }, true);

  function syncOnboardingAndTrackerLifecycle() {
    syncView4TrackerBannerAndLock();
    renderOnboardedHomepageHub();
  }
  window.syncOnboardingAndTrackerLifecycle = syncOnboardingAndTrackerLifecycle;

  syncOnboardingAndTrackerLifecycle();
  document.addEventListener('DOMContentLoaded', syncOnboardingAndTrackerLifecycle);
  window.addEventListener('load', syncOnboardingAndTrackerLifecycle);
  setInterval(syncOnboardingAndTrackerLifecycle, 350);
})();
} catch (_gatBlkErr_45) {
  console.error('[GAT Block 45 Runtime Boundary Caught Error]:', _gatBlkErr_45);
}


/* ==================== [GAT ISOLATED BLOCK 46 (L16342..L16848)] ==================== */
try {
// === GAT 6-LANG BOXES 1-9 PARITY + 6-TRACKS TAB UPGRADE + SMART ONBOARDING GATE ===
(function() {
  // Clear legacy v1/v2 test onboarding flags once so current un-onboarded session starts clean
  try {
    if (!localStorage.getItem('gat_onboard_v4_clean_reset')) {
      localStorage.setItem('gat_onboard_v4_clean_reset', '1');
    }
    if (!localStorage.getItem('gat_onboard_v3_migrated')) {
      localStorage.setItem('gat_onboard_v3_migrated', '1');
      localStorage.removeItem('gat_onboarding_done');
      localStorage.removeItem('gat_onboarding_completed_v2');
      document.cookie = 'perm_gat_onboarding_done=; path=/; max-age=0';
      document.cookie = 'perm_gat_onboard_v2=; path=/; max-age=0';
    }
  } catch (e) {}

  var ONBOARD_KEY_V3 = 'gat_onboarding_completed_v3';

  var TRACKS_TAB_I18N = {
    en: {
      headerTitle: 'The 6 Legal Tracks of Israel',
      headerSub: 'Every path from our diagnostic wizard: 1) Aliyah & Emergency Exit, 2) Private Beit Din, 3) State Giyur, 4) Spousal Visa, 5) Work Visa (B/1), or 6) Visa Rejection / Va\'adat Charigim Appeal.',
      t1Pill: '\u2708\ufe0f 1. Aliyah & Emergency Exit',
      t5Pill: '\ud83d\udee0\ufe0f 5. Work Visa (B/1)',
      t6Pill: '\ud83d\uded1 6. Rejected / Appeal',
      t5: {
        badge: 'TRACK 5 \u2022 FOREIGN WORK VISA (B/1) & PIBA SCRUTINY DISCLAIMER',
        title: 'Applying from a Work Visa (B/1) \u2014 High-Rejection Rules & Legal Pivots',
        lead: 'Holding a B/1 Foreign Worker, Caregiver (Siud), or Specialist Visa creates intense Ministry of Interior (PIBA) scrutiny if you apply for conversion or a spousal relationship. Know the red lines before filing.',
        b1Title: '\u26a0\ufe0f The B/1 Conversion Exclusion Rule:',
        b1Body: 'State Conversion (Nativ) and the Exceptions Committee (Va\'adat Charigim) routinely reject B/1 work-visa holders on suspicion that conversion is being used to bypass sector or geographic work-visa caps.',
        b2Title: '\ud83d\udc91 B/1 + Israeli Partner (StuPro 5.2.0008 Sector Limits):',
        b2Body: 'If you hold a B/1 caregiver or construction visa and enter a relationship with an Israeli citizen, PIBA checks your visa expiration, geographic zone restrictions, and prior registration history before opening a StuPro file.',
        b3Title: '\ud83d\udee1\ufe0f How to Maximize Approval & Avoid Immediate Deportation:',
        b3Body: 'Never let your B/1 permit lapse into unlawful overstay before filing, document shared household evidence meticulously for 6+ months, and obtain pre-filing legal clearance before submitting Form Ash/1 or Ash/3.',
        cta: '\ud83d\ude80 Map My B/1 Legal Pivot in the 4-Question Wizard \u2192'
      },
      t6: {
        badge: 'TRACK 6 \u2022 VISA REJECTION, VA\'ADAT CHARIGIM DENIAL & 21-DAY APPEAL',
        title: 'Rejected by PIBA or Va\'adat Charigim? Your 21-Day Rescue Protocol',
        lead: 'A rejection letter or 14/30-day departure order from Misrad HaPanim or the Exceptions Committee is NOT the end of your case\u2014if you trigger the statutory appeal sequence before your clock expires.',
        b1Title: '\u23f1\ufe0f The Strict 21-Day Internal Appeal Clock (Arar Pnimi):',
        b1Body: 'From the day you receive a written PIBA or Va\'adat Charigim refusal, you have a strict window (typically 21 to 30 days) to file an Exhaustion of Proceedings demand and formal Administrative Appeal (Beit Din L\'Ararim).',
        b2Title: '\ud83d\uded1 Freezing Deportation (Tzav Beinayim / Interim Injunction):',
        b2Body: 'Filing an appeal alone does NOT automatically stop enforcement unless paired with a formal request for an Interim Order (Tzav Beinayim) preventing removal while the tribunal reviews your dossier.',
        b3Title: '\ud83d\udd04 Legal Track Pivots After a Denial:',
        b3Body: 'Many refusals happen due to missing Apostilles, unvetted rabbinic sponsorship letters, or filing under the wrong directive. We audit your refusal letter and structure your emergency rescue filing.',
        cta: '\ud83d\uded1 Launch My Rejection & Appeal Rescue Track Now \u2192'
      }
    },
    he: {
      headerTitle: '6 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc\u05d9\u05dd \u05d4\u05de\u05e9\u05e4\u05d8\u05d9\u05d9\u05dd \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc',
      headerSub: '\u05db\u05dc \u05d4\u05de\u05e1\u05dc\u05d5\u05dc\u05d9\u05dd \u05de\u05d0\u05e9\u05e3 \u05d4\u05d0\u05d1\u05d7\u05d5\u05df: 1) \u05e2\u05dc\u05d9\u05d9\u05d4 \u05d5\u05d7\u05d9\u05e8\u05d5\u05dd, 2) \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05e4\u05e8\u05d8\u05d9, 3) \u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9, 4) \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 \u05dc\u05d1\u05e0\u05d9 \u05d6\u05d5\u05d2, 5) \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 (B/1), 6) \u05e1\u05d9\u05e8\u05d5\u05d1 / \u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd.',
      t1Pill: '\u2708\ufe0f 1. \u05e2\u05dc\u05d9\u05d9\u05d4 \u05d5\u05d7\u05d9\u05e8\u05d5\u05dd',
      t5Pill: '\ud83d\udee0\ufe0f 5. \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 (B/1)',
      t6Pill: '\ud83d\uded1 6. \u05e1\u05d9\u05e8\u05d5\u05d1 / \u05e2\u05e8\u05e8',
      t5: {
        badge: '\u05de\u05e1\u05dc\u05d5\u05dc 5 \u2022 \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 (B/1) \u05d5\u05d1\u05d9\u05e7\u05d5\u05e8\u05ea \u05e8\u05e9\u05d5\u05ea \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df',
        title: '\u05d4\u05d2\u05e9\u05ea \u05d1\u05e7\u05e9\u05d4 \u05de\u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 (B/1) \u2014 \u05e1\u05d9\u05db\u05d5\u05e0\u05d9 \u05d3\u05d7\u05d9\u05d9\u05d4 \u05d5\u05e4\u05ea\u05e8\u05d5\u05e0\u05d5\u05ea',
        lead: '\u05de\u05d7\u05d6\u05d9\u05e7\u05d9 \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 B/1 (\u05e1\u05d9\u05e2\u05d5\u05d3, \u05de\u05d5\u05de\u05d7\u05d9\u05dd \u05d0\u05d5 \u05e2\u05d5\u05d1\u05d3\u05d9\u05dd \u05d6\u05e8\u05d9\u05dd) \u05e2\u05d5\u05de\u05d3\u05d9\u05dd \u05d1\u05e4\u05e0\u05d9 \u05d1\u05d3\u05d9\u05e7\u05d4 \u05de\u05d7\u05de\u05d9\u05e8\u05d4 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05e2\u05ea \u05d1\u05e7\u05e9\u05d4 \u05dc\u05d2\u05d9\u05d5\u05e8 \u05d0\u05d5 \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2.',
        b1Title: '\u26a0\ufe0f \u05d7\u05e1\u05d9\u05de\u05ea \u05d2\u05d9\u05d5\u05e8 \u05dc\u05de\u05d7\u05d6\u05d9\u05e7\u05d9 B/1:',
        b1Body: '\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d5\u05de\u05e2\u05e8\u05da \u05d4\u05d2\u05d9\u05d5\u05e8 \u05d3\u05d5\u05d7\u05d9\u05dd \u05dc\u05e2\u05d9\u05ea\u05d9\u05dd \u05e7\u05e8\u05d5\u05d1\u05d5\u05ea \u05d1\u05e7\u05e9\u05d5\u05ea B/1 \u05de\u05d7\u05e9\u05e9 \u05dc\u05e2\u05e7\u05d9\u05e4\u05ea \u05de\u05d2\u05d1\u05dc\u05d5\u05ea \u05d0\u05e9\u05e8\u05ea \u05d4\u05e2\u05d1\u05d5\u05d3\u05d4.',
        b2Title: '\ud83d\udc91 \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 (5.2.0008) \u05de\u05d0\u05e9\u05e8\u05ea B/1:',
        b2Body: '\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05d5\u05d3\u05e7 \u05ea\u05d5\u05e7\u05e3 \u05d0\u05e9\u05e8\u05d4, \u05de\u05d2\u05d1\u05dc\u05d5\u05ea \u05d0\u05d6\u05d5\u05e8 \u05d2\u05d9\u05d0\u05d5\u05d2\u05e8\u05e4\u05d9 \u05d5\u05db\u05e0\u05d5\u05ea \u05d4\u05e7\u05e9\u05e8 \u05dc\u05e4\u05e0\u05d9 \u05e4\u05ea\u05d9\u05d7\u05ea \u05ea\u05d9\u05e7 \u05d6\u05d5\u05d2\u05d9\u05d5\u05ea.',
        b3Title: '\ud83d\udee1\ufe0f \u05db\u05d9\u05e6\u05d3 \u05dc\u05de\u05e7\u05e1\u05dd \u05e1\u05d9\u05db\u05d5\u05d9\u05d9 \u05d0\u05d9\u05e9\u05d5\u05e8:',
        b3Body: '\u05d0\u05dc \u05ea\u05d0\u05e4\u05e9\u05e8\u05d5 \u05dc\u05d0\u05e9\u05e8\u05ea B/1 \u05dc\u05e4\u05d5\u05d2 \u05dc\u05e4\u05e0\u05d9 \u05d4\u05d4\u05d2\u05e9\u05d4, \u05d5\u05d4\u05db\u05d9\u05e0\u05d5 \u05ea\u05d9\u05e7 \u05e8\u05d0\u05d9\u05d5\u05ea \u05de\u05dc\u05d0 \u05dc\u05e4\u05e0\u05d9 \u05e4\u05e0\u05d9\u05d9\u05d4 \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd.',
        cta: '\ud83d\ude80 \u05d4\u05ea\u05d0\u05dd \u05d0\u05ea \u05de\u05e1\u05dc\u05d5\u05dc B/1 \u05e9\u05dc\u05d9 \u05d1\u05d0\u05e9\u05e3 4 \u05d4\u05e9\u05d0\u05dc\u05d5\u05ea \u2190'
      },
      t6: {
        badge: '\u05de\u05e1\u05dc\u05d5\u05dc 6 \u2022 \u05e1\u05d9\u05e8\u05d5\u05d1 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd / \u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d5\u05e2\u05e8\u05e8 \u05ea\u05d5\u05da 21 \u05d9\u05d5\u05dd',
        title: '\u05e7\u05d9\u05d1\u05dc\u05ea\u05dd \u05e1\u05d9\u05e8\u05d5\u05d1? \u05e0\u05d5\u05d4\u05dc \u05d7\u05d9\u05dc\u05d5\u05e5 \u05d5\u05e2\u05e8\u05e8 \u05ea\u05d5\u05da 21 \u05d9\u05d5\u05dd',
        lead: '\u05de\u05db\u05ea\u05d1 \u05d3\u05d7\u05d9\u05d9\u05d4 \u05d0\u05d5 \u05d3\u05e8\u05d9\u05e9\u05ea \u05d9\u05e6\u05d9\u05d0\u05d4 \u05de\u05d4\u05d0\u05e8\u05e5 \u05d0\u05d9\u05e0\u05dd \u05e1\u05d5\u05e3 \u05d4\u05ea\u05d9\u05e7 \u2014 \u05d0\u05dd \u05de\u05d2\u05d9\u05e9\u05d9\u05dd \u05e2\u05e8\u05e8 \u05e4\u05e0\u05d9\u05de\u05d9 \u05d5\u05e6\u05d5 \u05d1\u05d9\u05e0\u05d9\u05d9\u05dd \u05d1\u05d6\u05de\u05df.',
        b1Title: '\u23f1\ufe0f \u05d7\u05dc\u05d5\u05df 21 \u05d4\u05d9\u05de\u05d9\u05dd \u05dc\u05d4\u05d2\u05e9\u05ea \u05e2\u05e8\u05e8:',
        b1Body: '\u05de\u05d9\u05d5\u05dd \u05e7\u05d1\u05dc\u05ea \u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d9\u05e8\u05d5\u05d1 \u05e2\u05d5\u05de\u05d3\u05d9\u05dd \u05dc\u05e8\u05e9\u05d5\u05ea\u05db\u05dd 21\u201330 \u05d9\u05d5\u05dd \u05dc\u05d4\u05d2\u05e9\u05ea \u05e2\u05e8\u05e8 \u05e4\u05e0\u05d9\u05de\u05d9 \u05d0\u05d5 \u05e2\u05e8\u05e8 \u05dc\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05dc\u05e2\u05e8\u05e8\u05d9\u05dd.',
        b2Title: '\ud83d\uded1 \u05e2\u05e6\u05d9\u05e8\u05ea \u05d4\u05e8\u05d7\u05e7\u05d4 (\u05e6\u05d5 \u05d1\u05d9\u05e0\u05d9\u05d9\u05dd):',
        b2Body: '\u05d4\u05d2\u05e9\u05ea \u05e2\u05e8\u05e8 \u05d7\u05d9\u05d9\u05d1\u05ea \u05dc\u05db\u05dc\u05d5\u05dc \u05d1\u05e7\u05e9\u05d4 \u05dc\u05e6\u05d5 \u05d1\u05d9\u05e0\u05d9\u05d9\u05dd \u05d4\u05de\u05e7\u05e4\u05d9\u05d0 \u05d0\u05ea \u05d7\u05d5\u05d1\u05ea \u05d4\u05d9\u05e6\u05d9\u05d0\u05d4 \u05de\u05d4\u05d0\u05e8\u05e5 \u05e2\u05d3 \u05dc\u05d4\u05db\u05e8\u05e2\u05d4.',
        b3Title: '\ud83d\udd04 \u05ea\u05d9\u05e7\u05d5\u05df \u05d4\u05dc\u05d9\u05e7\u05d5\u05d9\u05d9\u05dd \u05d5\u05d4\u05d2\u05e9\u05d4 \u05de\u05d7\u05d3\u05e9:',
        b3Body: '\u05e8\u05d5\u05d1 \u05d4\u05e1\u05d9\u05e8\u05d5\u05d1\u05d9\u05dd \u05e0\u05d5\u05d1\u05e2\u05d9\u05dd \u05de\u05d7\u05d5\u05e1\u05e8 \u05d1\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d0\u05d5 \u05de\u05db\u05ea\u05d1 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05dc\u05d0 \u05de\u05d5\u05db\u05e8. \u05d0\u05e0\u05d5 \u05d1\u05d5\u05e0\u05d9\u05dd \u05d0\u05ea \u05ea\u05d9\u05e7 \u05d4\u05e2\u05e8\u05e8 \u05e9\u05dc\u05db\u05dd.',
        cta: '\ud83d\uded1 \u05d4\u05e4\u05e2\u05dc \u05d0\u05ea \u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05d7\u05d9\u05dc\u05d5\u05e5 \u05d5\u05d4\u05e2\u05e8\u05e8 \u05db\u05e2\u05ea \u2190'
      }
    },
    fr: {
      headerTitle: 'Les 6 Parcours L\u00e9gaux en Isra\u00ebl',
      headerSub: 'Tous les parcours de notre assistant : 1) Aliyah & Urgence, 2) Beit Din Priv\u00e9, 3) Giyur d\u2019\u00c9tat, 4) Visa Conjoint, 5) Visa Travail (B/1) ou 6) Recours Refus / Va\'adat Charigim.',
      t1Pill: '\u2708\ufe0f 1. Aliyah & Urgence',
      t5Pill: '\ud83d\udee0\ufe0f 5. Visa Travail (B/1)',
      t6Pill: '\ud83d\uded1 6. Refus / Recours',
      t5: {
        badge: 'PARCOURS 5 \u2022 VISA DE TRAVAIL (B/1) & AVERTISSEMENT PIBA',
        title: 'Demande depuis un Visa de Travail (B/1) \u2014 Risques de Rejet & Solutions',
        lead: 'D\u00e9tenir un visa de travail B/1 entra\u00eene un contr\u00f4le strict du Minist\u00e8re de l\u2019Int\u00e9rieur (PIBA) lors d\u2019une demande de conversion ou de visa conjoint.',
        b1Title: '\u26a0\ufe0f Restriction de Conversion sous Visa B/1 :',
        b1Body: 'Nativ et la Commission des Exceptions (Va\'adat Charigim) rejettent souvent les visas B/1 par crainte d\u2019un contournement des quotas de travail.',
        b2Title: '\ud83d\udc91 Visa B/1 + Conjoint Isra\u00e9lien (StuPro 5.2.0008) :',
        b2Body: 'Le PIBA v\u00e9rifie la validit\u00e9 de votre permis B/1, votre secteur et les preuves de vie commune avant d\u2019ouvrir un dossier StuPro.',
        b3Title: '\ud83d\udee1\ufe0f Maximiser vos chances d\u2019approbation :',
        b3Body: 'Ne laissez jamais votre visa B/1 expirer avant le d\u00e9p\u00f4t et pr\u00e9parez un dossier complet de preuves et d\u2019Apostilles.',
        cta: '\ud83d\ude80 Configurer mon parcours B/1 dans l\u2019assistant \u2192'
      },
      t6: {
        badge: 'PARCOURS 6 \u2022 REFUS DE VISA / VA\'ADAT CHARIGIM & RECOURS 21 JOURS',
        title: 'Refus\u00e9 par le PIBA ou Va\'adat Charigim ? Protocole de Recours sous 21 Jours',
        lead: 'Une lettre de refus du Minist\u00e8re de l\u2019Int\u00e9rieur n\u2019est PAS la fin de votre dossier si vous d\u00e9posez votre recours dans le d\u00e9lai l\u00e9gal de 21 jours.',
        b1Title: '\u23f1\ufe0f Le D\u00e9lai Strict de 21 Jours (Arar Pnimi) :',
        b1Body: 'Vous disposez de 21 \u00e0 30 jours apr\u00e8s notification pour d\u00e9poser un recours administratif interne ou saisir le Tribunal des Recours.',
        b2Title: '\ud83d\uded1 Bloquer l\u2019Expulsion (Tzav Beinayim) :',
        b2Body: 'Votre recours doit \u00eatre accompagn\u00e9 d\u2019une demande d\u2019ordonnance provisoire suspendant toute obligation de quitter le territoire.',
        b3Title: '\ud83d\udd04 Restructuration Juridique du Dossier :',
        b3Body: 'Nous corrigeons les motifs du rejet (Apostilles, parrainage rabbinique, directive applicable) pour relancer votre dossier.',
        cta: '\ud83d\uded1 Lancer mon parcours de recours d\u2019urgence \u2192'
      }
    },
    es: {
      headerTitle: 'Las 6 Rutas Legales de Israel',
      headerSub: 'Todas las rutas de nuestro asistente: 1) Aliy\u00e1 y Emergencia, 2) Beit Din Privado, 3) Guiur Estatal, 4) Visa de Pareja, 5) Visa de Trabajo (B/1) o 6) Apelaci\u00f3n por Rechazo / Va\'adat Charigim.',
      t1Pill: '\u2708\ufe0f 1. Aliy\u00e1 y Emergencia',
      t5Pill: '\ud83d\udee0\ufe0f 5. Visa Trabajo (B/1)',
      t6Pill: '\ud83d\uded1 6. Rechazo / Apelaci\u00f3n',
      t5: {
        badge: 'RUTA 5 \u2022 VISA DE TRABAJO (B/1) Y ESCRUTINIO DE PIBA',
        title: 'Solicitud desde Visa de Trabajo (B/1) \u2014 Reglas de Alto Rechazo y Soluciones',
        lead: 'Tener una visa de trabajo B/1 genera un escrutinio intenso del Ministerio del Interior (PIBA) al solicitar conversi\u00f3n o residencia por pareja.',
        b1Title: '\u26a0\ufe0f Regla de Exclusi\u00f3n de Conversi\u00f3n en B/1:',
        b1Body: 'Nativ y el Comit\u00e9 de Excepciones (Va\'adat Charigim) suelen rechazar titulares de B/1 por sospecha de elusi\u00f3n de l\u00edmites laborales.',
        b2Title: '\ud83d\udc91 Visa B/1 + Pareja Israel\u00ed (StuPro 5.2.0008):',
        b2Body: 'PIBA verifica la vigencia de su permiso B/1, restricciones sectoriales y pruebas de convivencia antes de abrir un expediente StuPro.',
        b3Title: '\ud83d\udee1\ufe0f C\u00f3mo Maximizar la Aprobaci\u00f3n:',
        b3Body: 'Nunca deje vencer su permiso B/1 antes de presentar la solicitud y prepare un expediente completo con Apostillas.',
        cta: '\ud83d\ude80 Configurar mi ruta B/1 en el asistente \u2192'
      },
      t6: {
        badge: 'RUTA 6 \u2022 RECHAZO DE VISA / VA\'ADAT CHARIGIM Y APELACI\u00d3N EN 21 D\u00cdAS',
        title: '\u00bfRechazado por PIBA o Va\'adat Charigim? Protocolo de Rescate de 21 D\u00edas',
        lead: 'Una carta de rechazo u orden de salida NO es el final de su caso si activa la apelaci\u00f3n legal antes de que venza el plazo de 21 d\u00edas.',
        b1Title: '\u23f1\ufe0f El Plazo Estricto de 21 D\u00edas (Arar Pnimi):',
        b1Body: 'Desde la notificaci\u00f3n escrita del rechazo, tiene entre 21 y 30 d\u00edas para presentar un Recurso Interno o acudir al Tribunal de Apelaciones.',
        b2Title: '\ud83d\uded1 Frenar la Deportaci\u00f3n (Tzav Beinayim / Medida Cautelar):',
        b2Body: 'La apelaci\u00f3n debe incluir una solicitud de Medida Cautelar (Tzav Beinayim) que congele la orden de salida mientras se revisa su caso.',
        b3Title: '\ud83d\udd04 Reestructuraci\u00f3n Legal tras un Rechazo:',
        b3Body: 'Auditamos su carta de rechazo y corregimos los documentos o patrocinios faltantes para rescatar su expediente.',
        cta: '\ud83d\uded1 Iniciar mi ruta de rescate y apelaci\u00f3n ahora \u2192'
      }
    },
    de: {
      headerTitle: 'Die 6 Rechtswege in Israel',
      headerSub: 'Alle Wege aus unserem Assistenten: 1) Alija & Notfall, 2) Privates Beit Din, 3) Staatlicher Giur, 4) Partner-Visum, 5) Arbeitsvisum (B/1) oder 6) Ablehnung / Va\'adat Charigim Einspruch.',
      t1Pill: '\u2708\ufe0f 1. Alija & Notfall',
      t5Pill: '\ud83d\udee0\ufe0f 5. Arbeitsvisum (B/1)',
      t6Pill: '\ud83d\uded1 6. Ablehnung / Einspruch',
      t5: {
        badge: 'TRACK 5 \u2022 ARBEITSVISUM (B/1) & PIBA-PR\u00dcFUNGSHINWEIS',
        title: 'Antrag mit Arbeitsvisum (B/1) \u2014 Ablehnungsrisiken & Rechtswege',
        lead: 'Ein B/1-Arbeitsvisum f\u00fchrt bei Antr\u00e4gen auf Konversion oder Partner-Aufenthalt zu einer strengen Pr\u00fcfung durch das Innenministerium (PIBA).',
        b1Title: '\u26a0\ufe0f Konversions-Ausschlussregel bei B/1:',
        b1Body: 'Nativ und der Ausnahmerausschuss (Va\'adat Charigim) lehnen B/1-Inhaber h\u00e4ufig ab, um eine Umgehung von Arbeitsvisum-Quoten zu verhindern.',
        b2Title: '\ud83d\udc91 B/1 + Israelischer Partner (StuPro 5.2.0008):',
        b2Body: 'PIBA pr\u00fcft die G\u00fcltigkeit Ihres B/1-Visums, Sektorbindungen und Nachweise des gemeinsamen Haushalts vor Er\u00f6ffnung einer StuPro-Akte.',
        b3Title: '\ud83d\udee1\ufe0f Genehmigungschancen maximieren:',
        b3Body: 'Lassen Sie Ihr B/1-Visum niemals vor Antragstellung ablaufen und reichen Sie ein l\u00fcckenloses Apostille-Dossier ein.',
        cta: '\ud83d\ude80 Meinen B/1-Rechtsweg im Assistenten planen \u2192'
      },
      t6: {
        badge: 'TRACK 6 \u2022 VISUM-ABLEHNUNG / VA\'ADAT CHARIGIM & 21-TAGE-EINSPRUCH',
        title: 'Abgelehnt von PIBA oder Va\'adat Charigim? Ihr 21-Tage-Rettungsprotokoll',
        lead: 'Ein Ablehnungsbescheid oder eine Ausreiseaufforderung ist NICHT das Ende Ihres Falls, wenn Sie fristgerecht innerhalb von 21 Tagen Einspruch einlegen.',
        b1Title: '\u23f1\ufe0f Die strikte 21-Tage-Einspruchsfrist (Arar Pnimi):',
        b1Body: 'Ab Zustellung der schriftlichen Ablehnung haben Sie 21 bis 30 Tage Zeit f\u00fcr einen internen Widerspruch oder eine Klage beim Berufungsgericht.',
        b2Title: '\ud83d\uded1 Abschiebung stoppen (Tzav Beinayim / Einstweilige Anordnung):',
        b2Body: 'Der Einspruch muss mit einem Antrag auf einstweilige Anordnung (Tzav Beinayim) verbunden werden, um die Ausreisepflicht auszusetzen.',
        b3Title: '\ud83d\udd04 Juristische Neuausrichtung Ihrer Akte:',
        b3Body: 'Wir beheben die Ablehnungsgr\u00fcnde (fehlende Apostillen, Rabbiner-Empfehlung, Verfahrenswahl) f\u00fcr Ihren Rettungsantrag.',
        cta: '\ud83d\uded1 Meinen Einspruchs- & Rettungs-Track jetzt starten \u2192'
      }
    },
    ru: {
      headerTitle: '6 \u041f\u0440\u0430\u0432\u043e\u0432\u044b\u0445 \u041c\u0430\u0440\u0448\u0440\u0443\u0442\u043e\u0432 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435',
      headerSub: '\u0412\u0441\u0435 \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u044b \u0438\u0437 \u043d\u0430\u0448\u0435\u0439 \u0434\u0438\u0430\u0433\u043d\u043e\u0441\u0442\u0438\u043a\u0438: 1) \u0410\u043b\u0438\u044f \u0438 \u042d\u043a\u0441\u0442\u0440\u0435\u043d\u043d\u044b\u0439 \u0432\u044b\u0435\u0437\u0434, 2) \u0427\u0430\u0441\u0442\u043d\u044b\u0439 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d, 3) \u0413\u043e\u0441. \u0413\u0438\u044e\u0440, 4) \u0421\u0422\u0423\u041f\u0420\u041e, 5) \u0420\u0430\u0431\u043e\u0447\u0430\u044f \u0432\u0438\u0437\u0430 (B/1) \u0438\u043b\u0438 6) \u041e\u0442\u043a\u0430\u0437 / \u0410\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u044f \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c.',
      t1Pill: '\u2708\ufe0f 1. \u0410\u043b\u0438\u044f \u0438 \u042d\u043a\u0441\u0442\u0440\u0435\u043d\u043d\u043e',
      t5Pill: '\ud83d\udee0\ufe0f 5. \u0420\u0430\u0431\u043e\u0447\u0430\u044f \u0432\u0438\u0437\u0430 (B/1)',
      t6Pill: '\ud83d\uded1 6. \u041e\u0442\u043a\u0430\u0437 / \u0410\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u044f',
      t5: {
        badge: '\u041c\u0410\u0420\u0428\u0420\u0423\u0422 5 \u2022 \u0420\u0410\u0411\u041e\u0427\u0410\u042f \u0412\u0418\u0417\u0410 (B/1) \u0418 \u041f\u0420\u041e\u0412\u0415\u0420\u041a\u0418 \u041c\u0412\u0414 (PIBA)',
        title: '\u041f\u043e\u0434\u0430\u0447\u0430 \u0441 \u0440\u0430\u0431\u043e\u0447\u0435\u0439 \u0432\u0438\u0437\u044b (B/1) \u2014 \u0420\u0438\u0441\u043a\u0438 \u043e\u0442\u043a\u0430\u0437\u0430 \u0438 \u0440\u0435\u0448\u0435\u043d\u0438\u044f',
        lead: '\u041d\u0430\u043b\u0438\u0447\u0438\u0435 \u0440\u0430\u0431\u043e\u0447\u0435\u0439 \u0432\u0438\u0437\u044b B/1 \u0432\u044b\u0437\u044b\u0432\u0430\u0435\u0442 \u043f\u043e\u0432\u044b\u0448\u0435\u043d\u043d\u044b\u0439 \u043a\u043e\u043d\u0442\u0440\u043e\u043b\u044c \u041c\u0412\u0414 (PIBA) \u043f\u0440\u0438 \u043f\u043e\u0434\u0430\u0447\u0435 \u043d\u0430 \u0433\u0438\u044e\u0440 \u0438\u043b\u0438 \u0421\u0422\u0423\u041f\u0420\u041e.',
        b1Title: '\u26a0\ufe0f \u041e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u043d\u0430 \u0433\u0438\u044e\u0440 \u0434\u043b\u044f \u0432\u0438\u0437 B/1:',
        b1Body: '\u041d\u0430\u0442\u0438\u0432 \u0438 \u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044f \u043f\u043e \u0438\u0441\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f\u043c (\u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c) \u0447\u0430\u0441\u0442\u043e \u043e\u0442\u043a\u043b\u043e\u043d\u044f\u044e\u0442 \u0437\u0430\u044f\u0432\u043a\u0438 B/1 \u0438\u0437-\u0437\u0430 \u043f\u043e\u0434\u043e\u0437\u0440\u0435\u043d\u0438\u0439 \u0432 \u043e\u0431\u0445\u043e\u0434\u0435 \u0440\u0430\u0431\u043e\u0447\u0438\u0445 \u043a\u0432\u043e\u0442.',
        b2Title: '\ud83d\udc91 \u0412\u0438\u0437\u0430 B/1 + \u0418\u0437\u0440\u0430\u0438\u043b\u044c\u0441\u043a\u0438\u0439 \u043f\u0430\u0440\u0442\u043d\u0435\u0440 (\u0421\u0422\u0423\u041f\u0420\u041e 5.2.0008):',
        b2Body: '\u041c\u0412\u0414 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u0441\u0440\u043e\u043a \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u0432\u0438\u0437\u044b B/1, \u0440\u0435\u0433\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0435 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u044f \u0438 \u0434\u043e\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u0430 \u0441\u043e\u0432\u043c\u0435\u0441\u0442\u043d\u043e\u0433\u043e \u0431\u044b\u0442\u0430.',
        b3Title: '\ud83d\udee1\ufe0f \u041a\u0430\u043a \u043c\u0430\u043a\u0441\u0438\u043c\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0448\u0430\u043d\u0441\u044b \u043d\u0430 \u043e\u0434\u043e\u0431\u0440\u0435\u043d\u0438\u0435:',
        b3Body: '\u041d\u0435 \u0434\u043e\u043f\u0443\u0441\u043a\u0430\u0439\u0442\u0435 \u043f\u0440\u043e\u0441\u0440\u043e\u0447\u043a\u0438 \u0432\u0438\u0437\u044b B/1 \u0434\u043e \u043f\u043e\u0434\u0430\u0447\u0438 \u0438 \u0437\u0430\u0440\u0430\u043d\u0435\u0435 \u043f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u044c\u0442\u0435 \u043f\u043e\u043b\u043d\u044b\u0439 \u043f\u0430\u043a\u0435\u0442 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0441 \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u043c.',
        cta: '\ud83d\ude80 \u041d\u0430\u0441\u0442\u0440\u043e\u0438\u0442\u044c \u043c\u043e\u0439 \u043c\u0430\u0440\u0448\u0440\u0443\u0442 B/1 \u0432 \u0434\u0438\u0430\u0433\u043d\u043e\u0441\u0442\u0438\u043a\u0435 \u2192'
      },
      t6: {
        badge: '\u041c\u0410\u0420\u0428\u0420\u0423\u0422 6 \u2022 \u041e\u0422\u041a\u0410\u0417 \u041c\u0412\u0414 / \u0412\u0410\u0410\u0414\u0410\u0422 \u0425\u0410\u0420\u0418\u0413\u0418\u041c \u0418 \u0410\u041f\u0415\u041b\u041b\u042f\u0426\u0418\u042f \u0417\u0410 21 \u0414\u0415\u041d\u042c',
        title: '\u041f\u043e\u043b\u0443\u0447\u0438\u043b\u0438 \u043e\u0442\u043a\u0430\u0437 \u041c\u0412\u0414 \u0438\u043b\u0438 \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c? \u041f\u0440\u043e\u0442\u043e\u043a\u043e\u043b \u0437\u0430\u0449\u0438\u0442\u044b \u0437\u0430 21 \u0434\u0435\u043d\u044c',
        lead: '\u041f\u0438\u0441\u044c\u043c\u043e \u0441 \u043e\u0442\u043a\u0430\u0437\u043e\u043c \u0438\u043b\u0438 \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u0435\u043c \u043f\u043e\u043a\u0438\u043d\u0443\u0442\u044c \u0441\u0442\u0440\u0430\u043d\u0443 \u2014 \u044d\u0442\u043e \u041d\u0415 \u043a\u043e\u043d\u0435\u0446 \u0434\u0435\u043b\u0430, \u0435\u0441\u043b\u0438 \u043f\u043e\u0434\u0430\u0442\u044c \u0430\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u044e \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 21 \u0434\u043d\u044f.',
        b1Title: '\u23f1\ufe0f \u0416\u0435\u0441\u0442\u043a\u043e\u0435 \u043e\u043a\u043d\u043e 21 \u0434\u0435\u043d\u044c (\u0410\u0440\u0430\u0440 \u041f\u043d\u0438\u043c\u0438):',
        b1Body: '\u0421 \u043c\u043e\u043c\u0435\u043d\u0442\u0430 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0438\u044f \u043f\u0438\u0441\u044c\u043c\u0435\u043d\u043d\u043e\u0433\u043e \u043e\u0442\u043a\u0430\u0437\u0430 \u0443 \u0432\u0430\u0441 \u0435\u0441\u0442\u044c 21\u201330 \u0434\u043d\u0435\u0439 \u0434\u043b\u044f \u0432\u043d\u0443\u0442\u0440\u0435\u043d\u043d\u0435\u0439 \u0430\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u0438 \u0438\u043b\u0438 \u0438\u0441\u043a\u0430 \u0432 \u0410\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u043e\u043d\u043d\u044b\u0439 \u0442\u0440\u0438\u0431\u0443\u043d\u0430\u043b.',
        b2Title: '\ud83d\uded1 \u0417\u0430\u043c\u043e\u0440\u043e\u0437\u043a\u0430 \u0434\u0435\u043f\u043e\u0440\u0442\u0430\u0446\u0438\u0438 (\u0426\u0430\u0432 \u0411\u0435\u0439\u043d\u0430\u0438\u043c):',
        b2Body: '\u0410\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u044f \u0434\u043e\u043b\u0436\u043d\u0430 \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0430\u0442\u044c\u0441\u044f \u0445\u043e\u0434\u0430\u0442\u0430\u0439\u0441\u0442\u0432\u043e\u043c \u043e \u0432\u0440\u0435\u043c\u0435\u043d\u043d\u043e\u043c \u0441\u0443\u0434\u0435\u0431\u043d\u043e\u043c \u0437\u0430\u043f\u0440\u0435\u0442\u0435 \u043d\u0430 \u0432\u044b\u0434\u0432\u043e\u0440\u0435\u043d\u0438\u0435 (\u0426\u0430\u0432 \u0411\u0435\u0439\u043d\u0430\u0438\u043c).',
        b3Title: '\ud83d\udd04 \u0423\u0441\u0442\u0440\u0430\u043d\u0435\u043d\u0438\u0435 \u043f\u0440\u0438\u0447\u0438\u043d \u043e\u0442\u043a\u0430\u0437\u0430 \u0438 \u043f\u0435\u0440\u0435\u043f\u043e\u0434\u0430\u0447\u0430:',
        b3Body: '\u041c\u044b \u0443\u0441\u0442\u0440\u0430\u043d\u044f\u0435\u043c \u043f\u0440\u0438\u0447\u0438\u043d\u044b \u043e\u0442\u043a\u0430\u0437\u0430 (\u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0438, \u043f\u0438\u0441\u044c\u043c\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430, \u0432\u044b\u0431\u043e\u0440 \u0434\u0438\u0440\u0435\u043a\u0442\u0438\u0432\u044b) \u0434\u043b\u044f \u0441\u043f\u0430\u0441\u0435\u043d\u0438\u044f \u0432\u0430\u0448\u0435\u0433\u043e \u043a\u0435\u0439\u0441\u0430.',
        cta: '\ud83d\uded1 \u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u043c\u0430\u0440\u0448\u0440\u0443\u0442 \u0430\u043f\u0435\u043b\u043b\u044f\u0446\u0438\u0438 \u0438 \u0437\u0430\u0449\u0438\u0442\u044b \u2192'
      }
    }
  };

  var MODAL_CTA_I18N = {
    en: { start: '\ud83d\ude80 Start My Track \u2192', tracker: '\ud83d\udcca Open My Tracker \u2192', tap: 'TAP \u2192' },
    he: { start: '\ud83d\ude80 \u05d4\u05ea\u05d7\u05dc \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05e9\u05dc\u05d9 \u2190', tracker: '\ud83d\udcca \u05e4\u05ea\u05d7 \u05d0\u05ea \u05de\u05e2\u05e7\u05d1 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u2190', tap: '\u05dc\u05d7\u05e5 \u2190' },
    fr: { start: '\ud83d\ude80 Commencer mon parcours \u2192', tracker: '\ud83d\udcca Ouvrir mon suivi \u2192', tap: 'VOIR \u2192' },
    es: { start: '\ud83d\ude80 Empezar mi ruta \u2192', tracker: '\ud83d\udcca Abrir mi rastreador \u2192', tap: 'VER \u2192' },
    de: { start: '\ud83d\ude80 Meinen Weg starten \u2192', tracker: '\ud83d\udcca Meinen Tracker \u00f6ffnen \u2192', tap: 'TIPPEN \u2192' },
    ru: { start: '\ud83d\ude80 \u041d\u0430\u0447\u0430\u0442\u044c \u043c\u043e\u0439 \u043f\u0443\u0442\u044c \u2192', tracker: '\ud83d\udcca \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043c\u043e\u0439 \u0442\u0440\u0435\u043a\u0435\u0440 \u2192', tap: '\u041e\u0422\u041a\u0420\u042b\u0422\u042c \u2192' }
  };

  function getCurLang() {
    var p = window.location.pathname || '/';
    var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    var hl = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (TRACKS_TAB_I18N[hl] && hl !== 'en') return hl;
    try {
      var lsLg = (localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '').slice(0, 2).toLowerCase();
      if (TRACKS_TAB_I18N[lsLg]) return lsLg;
    } catch (e) {}
    return TRACKS_TAB_I18N[hl] ? hl : 'en';
  }

  // Override window.isGatOnboardingComplete & window.markGatOnboardingComplete so ALL modules share ONBOARD_KEY_V3
  window.isGatOnboardingComplete = function() {
    try {
      if (localStorage.getItem("gat_track_undone_v1") === "1") return false;
      if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
      var _activeSt = window.__gatWizardState || window.__gatWizState;
      if (_activeSt && (_activeSt.forceRetake || ['intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(_activeSt.mode) !== -1)) return false;
      if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
      var _activeSt = window.__gatWizardState || window.__gatWizState;
      if (_activeSt && (_activeSt.forceRetake || ['intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(_activeSt.mode) !== -1)) return false;
      if (localStorage.getItem('gat_onboarding_completed_v3') === '1') return true;
      if (typeof document !== 'undefined' && document.cookie && document.cookie.indexOf('perm_gat_onboard_v3=1') !== -1) return true;
      if (Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId)) return true;
      var bpRaw = localStorage.getItem('gat_track_blueprint_v1');
      if (Boolean(bpRaw && bpRaw.indexOf('"trackId"') !== -1)) return true;
      /* Never infer onboarding completion from #view-4 being active */
      return false;
    } catch (e) {
      return Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId);
    }
  };

  var origMarkComplete = window.markGatOnboardingComplete;
  window.markGatOnboardingComplete = function(customTitle) {
    try {
      if (localStorage.getItem('gat_track_undone_v1') === '1' && (!window.__gatActiveBlueprint || !window.__gatActiveBlueprint.trackId)) return;
      localStorage.setItem(ONBOARD_KEY_V3, '1');
      localStorage.setItem('gat_onboarding_completed_v2', '1');
      document.cookie = 'perm_gat_onboard_v3=1; path=/; max-age=315360000; SameSite=Lax';
    } catch (e) {}
    if (typeof origMarkComplete === 'function') {
      try { origMarkComplete(customTitle); } catch (e) {}
    }
    syncModalCtaAndBoxes();
  };

  // Inject layout CSS for: (1) bottom padding on #view-1 so CTA is never cut off by bottom navbar,
  // (2) clean space-between on .obs-tag so 'BOX 2 • THE LOOP' and 'TAP →' never collide!
  function injectTracksAndBoxesCss() {
    if (document.getElementById('gat-tracks-and-boxes-v3-css')) return;
    var st = document.createElement('style');
    st.id = 'gat-tracks-and-boxes-v3-css';
    st.textContent = [
      '/* Pin top .app-header permanently so iOS viewport shifts never clip the logo or icons */',
      '.app-shell > .app-header {',
      '  position: fixed !important;',
      '  top: 0 !important;',
      '  left: 0 !important;',
      '  right: 0 !important;',
      '  width: 100% !important;',
      '  height: 60px !important;',
      '  z-index: 9500 !important;',
      '}',
      '.app-shell > .app-viewport {',
      '  padding-top: 64px !important;',
      '}',
      '.view, .app-view, #view-0, #view-1, #view-2, #view-3, #view-4 { padding-bottom: 115px !important; }',
      '.obs-card .obs-tag { display: flex !important; justify-content: space-between !important; align-items: center !important; gap: 8px !important; width: 100% !important; }',
      '/* Symmetrical 2-column grid for all 6 track buttons on #view-1 — zero horizontal overflow */',
      '#view-1 .seg-bar, .track-tabs, #view-1 .tabs-bar {',
      '  display: grid !important;',
      '  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;',
      '  gap: 8px !important;',
      '  width: 100% !important;',
      '  max-width: 100% !important;',
      '  overflow: visible !important;',
      '  white-space: normal !important;',
      '}',
      '#view-1 .seg-bar .seg-btn {',
      '  width: 100% !important;',
      '  min-width: 0 !important;',
      '  white-space: normal !important;',
      '  line-height: 1.25 !important;',
      '  padding: 10px 8px !important;',
      '  font-size: 12.5px !important;',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  justify-content: center !important;',
      '  text-align: center !important;',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // Upgrade #view-1 ('The 4 Tracks of Israel' -> 'The 6 Legal Tracks of Israel') with Track 5 (Work Visa B/1) & Track 6 (Rejected / Appeal)
  function upgradeTracksTabTo6Tracks() {
    var v1 = document.getElementById('view-1');
    if (!v1) return;
    var lg = getCurLang();
    var t = TRACKS_TAB_I18N[lg] || TRACKS_TAB_I18N.en;
    var dir = (lg === 'he') ? 'rtl' : 'ltr';

    // 1. Update #view-1 top heading and subtitle (re-apply if async applyLang overwrote it)
    var hEl = v1.querySelector('h1, h2, .section-title, .view-title');
    if (hEl && hEl.textContent !== t.headerTitle) {
      hEl.textContent = t.headerTitle;
      var subEl = hEl.nextElementSibling;
      if (subEl && (subEl.tagName === 'P' || subEl.tagName === 'DIV')) {
        subEl.textContent = t.headerSub;
      }
    }

    // 2. Find the track pill buttons container inside #view-1
    var tabBtn1 = v1.querySelector('[onclick*="switchTrack(0"], [onclick*="selectTrack(0"], [data-track="0"]');
    if (!tabBtn1) {
      var allBtns = v1.querySelectorAll('button');
      for (var i = 0; i < allBtns.length; i++) {
        if (/1\.|Emergency|חירום|Urgence|Emergencia|Notfall|Экстрен/i.test(allBtns[i].textContent || '')) {
          tabBtn1 = allBtns[i];
          break;
        }
      }
    }
    if (!tabBtn1 || !tabBtn1.parentElement) return;

    var pillBar = tabBtn1.parentElement;
    pillBar.style.setProperty('display', 'grid', 'important');
    pillBar.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
    pillBar.style.setProperty('gap', '8px', 'important');

    // Update Pill 1 label to '✈️ 1. Aliyah & Emergency Exit'
    if (tabBtn1.textContent !== t.t1Pill) {
      tabBtn1.textContent = t.t1Pill;
    }

    // Create Pill 5 (Work Visa B/1) and Pill 6 (Rejected / Appeal) if not present
    var btn5 = document.getElementById('gat-track-pill-5');
    var btn6 = document.getElementById('gat-track-pill-6');
    var baseCls = tabBtn1.className.replace(/\bactive\b/g, '').trim();

    if (!btn5) {
      btn5 = document.createElement('button');
      btn5.type = 'button';
      btn5.id = 'gat-track-pill-5';
      btn5.className = baseCls;
      btn5.onclick = function() { window.showGatExtraTrackPanel(5); };
      pillBar.appendChild(btn5);
    }
    if (!btn6) {
      btn6 = document.createElement('button');
      btn6.type = 'button';
      btn6.id = 'gat-track-pill-6';
      btn6.className = baseCls;
      btn6.onclick = function() { window.showGatExtraTrackPanel(6); };
      pillBar.appendChild(btn6);
    }
    btn5.textContent = t.t5Pill;
    btn6.textContent = t.t6Pill;

    // When any of the original 4 track pills is clicked, hide our custom panel 5/6 and show the original card
    var origPills = pillBar.querySelectorAll('button:not(#gat-track-pill-5):not(#gat-track-pill-6)');
    for (var j = 0; j < origPills.length; j++) {
      if (origPills[j].getAttribute('data-gat-orig-hooked') !== '1') {
        origPills[j].setAttribute('data-gat-orig-hooked', '1');
        origPills[j].addEventListener('click', function() {
          if (btn5) btn5.classList.remove('active');
          if (btn6) btn6.classList.remove('active');
          var extraPanel = document.getElementById('gat-extra-track-panel');
          if (extraPanel) extraPanel.style.display = 'none';
          var hiddenCards = v1.querySelectorAll('[data-gat-hidden-by-extra-track="1"]');
          for (var k = 0; k < hiddenCards.length; k++) {
            hiddenCards[k].removeAttribute('data-gat-hidden-by-extra-track');
            hiddenCards[k].style.display = '';
          }
        });
      }
    }

    window.showGatExtraTrackPanel = function(trackNum) {
      var curLg = getCurLang();
      var curT = TRACKS_TAB_I18N[curLg] || TRACKS_TAB_I18N.en;
      var d = (trackNum === 5) ? curT.t5 : curT.t6;
      var curDir = (curLg === 'he') ? 'rtl' : 'ltr';

      // Update active pill styling
      var allPills = pillBar.querySelectorAll('button');
      for (var pIdx = 0; pIdx < allPills.length; pIdx++) {
        allPills[pIdx].classList.remove('active');
      }
      if (trackNum === 5 && btn5) btn5.classList.add('active');
      if (trackNum === 6 && btn6) btn6.classList.add('active');

      // Hide currently visible original track card(s) below pillBar
      var sib = pillBar.nextElementSibling;
      while (sib) {
        if (sib.id !== 'gat-extra-track-panel' && !/^gat-tab-faq/i.test(sib.id || '') && sib.style.display !== 'none') {
          sib.setAttribute('data-gat-hidden-by-extra-track', '1');
          sib.style.display = 'none';
        }
        sib = sib.nextElementSibling;
      }

      var panel = document.getElementById('gat-extra-track-panel');
      if (!panel) {
        panel = document.createElement('div');
        panel.id = 'gat-extra-track-panel';
        pillBar.insertAdjacentElement('afterend', panel);
      }
      panel.setAttribute('dir', curDir);
      panel.style.cssText = 'display:block;background:rgba(255,255,255,0.95);border:1.5px solid #cbd5e1;border-radius:18px;padding:20px 18px;margin-top:14px;box-shadow:0 6px 20px rgba(15,23,42,0.06);text-align:' + (curLg === 'he' ? 'right' : 'left') + ';';
      panel.innerHTML =
        '<div style="display:inline-block;background:#e0f2fe;color:#0284c7;font-size:11.5px;font-weight:900;padding:4px 10px;border-radius:6px;margin-bottom:10px;text-transform:uppercase;">' + d.badge + '</div>' +
        '<h2 style="margin:0 0 10px;font-size:21px;font-weight:900;color:#0f172a;line-height:1.28;">' + d.title + '</h2>' +
        '<p style="margin:0 0 16px;font-size:14.5px;color:#475569;line-height:1.55;font-weight:600;">' + d.lead + '</p>' +
        '<div style="border-top:1px solid #e2e8f0;padding-top:12px;margin-bottom:12px;font-size:14px;line-height:1.55;color:#1e293b;"><strong>' + d.b1Title + '</strong> ' + d.b1Body + '</div>' +
        '<div style="border-top:1px solid #e2e8f0;padding-top:12px;margin-bottom:12px;font-size:14px;line-height:1.55;color:#1e293b;"><strong>' + d.b2Title + '</strong> ' + d.b2Body + '</div>' +
        '<div style="border-top:1px solid #e2e8f0;padding-top:12px;margin-bottom:18px;font-size:14px;line-height:1.55;color:#1e293b;"><strong>' + d.b3Title + '</strong> ' + d.b3Body + '</div>' +
        '<button type="button" id="gat-extra-track-cta" style="width:100%;padding:14px 18px;border-radius:14px;border:1.5px solid #38bdf8;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;font-size:15.5px;font-weight:900;cursor:pointer;box-shadow:0 6px 16px rgba(2,132,199,0.3);"></button>';
      var ctaEl = document.getElementById('gat-extra-track-cta');
      if (ctaEl) {
        ctaEl.textContent = d.cta;
        ctaEl.onclick = function() {
          if (typeof window.startGatChangeTrackFlow === 'function') window.startGatChangeTrackFlow(0);
          else if (typeof window.launchGatOnboardingNow === 'function') window.launchGatOnboardingNow();
        };
      }
    };
  }

  // Synchronize the 9 outer cards (`onclick*="openObstacle("`) 1:1 with `window.__GAT_LIVE_OBSTACLES` and update the modal CTA button!
  var BOX_ICONS = ['\u23f3', '\u2708\ufe0f', '\ud83c\udfdb\ufe0f', '\ud83d\udee1\ufe0f', '\ud83d\udc6b', '\ud83d\udd4d', '\ud83d\udcdc', '\u2696\ufe0f', '\ud83c\udfe2'];
  function syncModalCtaAndBoxes() {
    injectTracksAndBoxesCss();
    upgradeTracksTabTo6Tracks();

    var lg = getCurLang();
    var mText = MODAL_CTA_I18N[lg] || MODAL_CTA_I18N.en;
    var onboarded = window.isGatOnboardingComplete();

    // 1. Update the bottom-right CTA button inside the 9 Obstacle Popups
    var modalBtns = document.querySelectorAll('#m-cta, #obs-modal-cta, [onclick*="closeModal()"][onclick*="switchView(4)"], #obs-modal button');
    for (var i = 0; i < modalBtns.length; i++) {
      var btn = modalBtns[i];
      if (!btn) continue;
      var bTxt = (btn.textContent || '').trim();
      if (bTxt === '\u2715' || bTxt === '×' || bTxt.length <= 2) continue;
      btn.textContent = onboarded ? mText.tracker : mText.start;
    }

    // 2. Sync the 9 outer cards 1:1 with the popup array
    if (document.getElementById('gat-master-9boxes-container')) return; var obsArr = window.__GAT_LIVE_OBSTACLES || (window.OBS_I18N && window.OBS_I18N[lg]) || window.OBSTACLES;
    if (Array.isArray(obsArr) && obsArr.length >= 9) {
      for (var idx = 0; idx < 9; idx++) {
        var item = obsArr[idx];
        if (!item) continue;
        var rawTag = String(item.tag || item.kicker || ('BOX ' + (idx + 1))).replace(/\s*(?:OF|\u05de\u05ea\u05d5\u05da|SUR|DE|VON|\u0418\u0417)\s*9/i, '').trim();
        var rawTitle = String(item.title || item.h || '').trim();
        var rawDesc = String(item.desc || item.sub || item.body || '').trim();
        if (rawDesc.length > 155) rawDesc = rawDesc.slice(0, 152).replace(/\s+\S*$/, '') + '...';
        if (!rawTitle) continue;
        var icon = BOX_ICONS[idx] || '\ud83d\udee1\ufe0f';
        var cleanTitle = /^[\u2300-\u27bf\ud83c-\ud83e]/.test(rawTitle) ? rawTitle : (icon + ' ' + rawTitle);

        var cards = document.querySelectorAll('[onclick*="openObstacle(' + idx + ')"]');
        for (var c = 0; c < cards.length; c++) {
          var card = cards[c];
          var sig = lg + '|' + idx + '|' + cleanTitle;
          if (card.getAttribute('data-gat-box-sig') !== sig) {
            card.setAttribute('data-gat-box-sig', sig);
            card.innerHTML =
              '<div class="obs-tag" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                '<span>' + rawTag + '</span>' +
                '<span style="white-space:nowrap;">' + mText.tap + '</span>' +
              '</div>' +
              '<div class="obs-title" style="font-size:16.5px;font-weight:900;color:#0f172a;line-height:1.3;margin:6px 0;">' + cleanTitle + '</div>' +
              '<div class="obs-desc" style="font-size:13.5px;color:#334155;line-height:1.48;">' + rawDesc + '</div>';
          }
        }
      }
    }
  }

  syncModalCtaAndBoxes();
  document.addEventListener('DOMContentLoaded', syncModalCtaAndBoxes);
  window.addEventListener('load', syncModalCtaAndBoxes);
  setInterval(syncModalCtaAndBoxes, 400);
})();
} catch (_gatBlkErr_46) {
  console.error('[GAT Block 46 Runtime Boundary Caught Error]:', _gatBlkErr_46);
}


/* ==================== [GAT ISOLATED BLOCK 47 (L16849..L17434)] ==================== */
try {
// === GAT OPTION A + 6-LANG SYSTEM-DRIVEN LIVE TRACKER + 9-BOX MASTER VAULT ===
(function() {
  var MASTER_9BOXES = {"en": {"tap": "TAP \u2192", "toolsHeading": "\ud83d\udee0\ufe0f Tools & Services to Get You Clerk-Ready for This Step:", "startBtn": "\ud83d\ude80 Start My Track \u2192", "trackerBtn": "\ud83d\udcca Open My Tracker \u2192", "nextBoxBtn": "Next Box \u2192", "boxes": [{"tag": "BOX 1 OF 9 \u2022 PRIVATE ORTHODOX BATEI DIN (ISRAEL & ABROAD)", "shortTag": "BOX 1 \u2022 PRIVATE BATEI DIN", "icon": "\ud83d\udd4d", "title": "Private Orthodox Batei Din (Gush Etzion, Bnei Brak, Jerusalem & Diaspora): Status vs. Marriage Rules", "shortDesc": "How conversions at Gush Etzion, Bnei Brak (Rav Karelitz), Jerusalem Badatz, Chabad, or overseas RCA/London/Consistoire courts work for Aliyah & residency vs. Chief Rabbanut marriage.", "desc": "In Israel's landmark Dahan and Ragchova Supreme Court rulings, conversions performed by recognized independent Orthodox Batei Din inside Israel\u2014such as Gush Etzion (Har Etzion), Bnei Brak (Rav Nissim Karelitz Beit Din), Jerusalem Haredi tribunals (Badatz / Edah HaChareidit), Modi'in Illit, and Chabad courts\u2014can qualify you for Law of Return citizenship (Teudat Zehut) and residency at Misrad HaPanim, even without a Va'adat Charigim permit. However, the State Chief Rabbanut (Misrad HaDatot) maintains its own strict registry for Jewish marriage registration and recognizes specific diaspora courts (RCA, London Beth Din, Consistoire, ORD). Our platform maps which tribunal fits your visa, marital goal, and residency status before you invest a year of study.", "trapTitle": "\ud83d\udea8 The Tribunal Mismatch & Clerk Rejection Trap", "trapDesc": "Candidates routinely spend 12\u201318 months studying for a private or overseas Beit Din without realizing their specific court won't be accepted by the Chief Rabbanut for an Israeli wedding\u2014or arrive at Misrad HaPanim without a properly structured Rabbinic Dossier, triggering a multi-year legal freeze.", "winTitle": "\u26a1 Pre-Vetted Tribunal Routing + 700-Q Mastery & Rabbinic Placement", "winDesc": "Our diagnostic engine matches you to the exact State or Private Beit Din that achieves both your civil status and family goals. We pair you with a vetted Sponsoring Rabbi (Rav Melaveh), drill you on all 700 Dayanim tribunal questions and 56 Shabbat songs/prayers, and auto-fill your statutory Misrad HaPanim filings.", "saves": "\u23f1\ufe0f Saves 12 to 24 Months & Prevents Unrecognized Conversions", "tools": [{"label": "\ud83d\udd4d Unlock 700-Q Beit Din + 56 Songs Mastery Suite ($149\u2013$249) \u2192", "url": "/pricing/?sku=bd_suite_life_249", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f Book Vetted Sponsoring Rabbi Placement ($0 Quote Intake) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349", "kind": "concierge"}, {"label": "\ud83c\udfa7 Test 4 Free Beit Din Flashcards & 2 Shabbat Songs \u2192", "url": "/app/?module=beit-din", "kind": "free"}]}, {"tag": "BOX 2 OF 9 \u2022 THE 2-YEAR BREADCRUMB LOOP & 5 CIVIL DOCS", "shortTag": "BOX 2 \u2022 THE 5 CIVIL DOCS LOOP", "icon": "\u2708\ufe0f", "title": "The 'Fly Home & Pull All 5 Apostilled Civil Docs in Person' Power Move (vs. Remote Ordering Hell)", "shortDesc": "Why ordering Birth, Single Status, Divorce, Name Change & Police certificates remotely from Israel traps you in an expiring 180-day loop\u2014and how our AI Packet Auditor prepares your file.", "desc": "Every Aliyah, Spousal Visa (Nohal 5.2.0008), and Conversion file requires 5 original Apostilled homeland documents: (1) Long-Form Birth Certificate, (2) Single Status / Non-Impediment Affidavit (Tamtzit Rishum equivalent), (3) Prior Divorce/Marriage Decrees, (4) Name Change Certificates, and (5) 3-Bucket Criminal Background Checks. Misrad HaPanim clerks enforce a strict 180-day expiration clock on police and marital certificates\u2014and if even one Apostille stamp or seal is missing, the clerk hands you a 30-day deficiency notice while your other documents expire.", "trapTitle": "\ud83d\udca5 The Remote Ordering & Rotating 180-Day Expiration Trap", "trapDesc": "Ordering foreign vital records and state/federal Apostilles remotely from inside Israel takes 3\u20135 months and costs thousands in courier fees. By the time Document #5 arrives, Document #1 has passed its 180-day PIBA validity window\u2014trapping you in a 2-year bureaucratic treadmill.", "winTitle": "\u26a1 Pre-Audited Homeland Sprint + Red-Ribbon Notarial Translation", "winDesc": "Before you step up to a clerk's window, our AI Document Vault & 180-Day Clock Auditor inspects every certificate for exact PIBA compliance (wet-ink signatures, Hague Apostille vs. consular chain, and long-form parent names), and our Israeli Notarial Translation team delivers court-ready Red-Ribbon Hebrew translations.", "saves": "\u23f1\ufe0f Saves 1.5 to 2.5 Years & Thousands in Courier/Rejection Costs", "tools": [{"label": "\ud83e\udd16 Unlock Statutory Forms & AI Document Clock Auditor ($89\u2013$149) \u2192", "url": "/pricing/?sku=forms_life_149", "kind": "paid"}, {"label": "\ud83d\udcdc Book 4-Doc Red-Ribbon Notarial Translation Bundle ($0 Quote) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799", "kind": "concierge"}, {"label": "\ud83d\udd0d Open Free Document Vault & 180-Day Expiration Calculator \u2192", "url": "/app/?module=docs", "kind": "free"}]}, {"tag": "BOX 3 OF 9 \u2022 3-BUCKET CRIMINAL CHECKS & REHABILITATION", "shortTag": "BOX 3 \u2022 CRIMINAL & APOSTILLE CLIFF", "icon": "\ud83d\udee1\ufe0f", "title": "The 3-Bucket Criminal Record & 180-Day Apostille Cliff (FBI / ACRO / RCMP + Old Expunged Arrests)", "shortDesc": "How Nativ and PIBA scrutinize national fingerprint checks, every country lived in >12 months since age 14, and even expunged arrests\u2014and how our Hebrew legal explanation engine protects you.", "desc": "Israeli border and interior authorities (Nativ and PIBA) do not accept local city or state police printouts. They require biometric national/federal criminal certificates (e.g., FBI Identity History Summary with US Dept. of State Federal Apostille, UK ACRO, Canadian RCMP, French Bulletin N\u00b03) from your home country AND every country where you resided for 12+ months since age 14. Furthermore, biometric federal rap sheets often reveal decades-old dismissed or expunged arrests that applicants forgot existed.", "trapTitle": "\ud83d\udea8 The Wrong-Level Apostille & Undisclosed Arrest Refusal", "trapDesc": "Showing up at Misrad HaPanim with a State Secretary Apostille on a Federal FBI check\u2014or checking 'No criminal history' on Form Ash/456 when a 15-year-old dismissed misdemeanor appears on your fingerprint report\u2014triggers an immediate refusal for misrepresentation.", "winTitle": "\u26a1 3-Bucket Compliance Engine + Formal Hebrew Michtav Hesber", "winDesc": "Our platform gives you the exact issuing-authority and federal Apostille checklist for your country, tracks your 180-day countdown to the hour, and uses our Statutory Hebrew Forms Engine to generate a formal Hebrew Rehabilitation & Legal Explanation Letter (Michtav Hesber) before you file.", "saves": "\u23f1\ufe0f Prevents Summary Security Refusals & 6-Month Re-Fingerprinting Delays", "tools": [{"label": "\u2696\ufe0f Unlock Hebrew Michtav Hesber & 8 PIBA Forms Engine ($89\u2013$149) \u2192", "url": "/pricing/?sku=forms_life_149", "kind": "paid"}, {"label": "\ud83d\udc51 Unlock Full Solo Lifetime Shield + AI Pre-Flight Packet Audit ($399) \u2192", "url": "/pricing/?sku=suite_solo_life_399", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f Book 1-Hour Lawyer Consultation / Escort ($0 Quote Intake) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649", "kind": "concierge"}]}, {"tag": "BOX 4 OF 9 \u2022 TOURIST B/2 TO STATE GIYUR (VA'ADAT CHARIGIM)", "shortTag": "BOX 4 \u2022 VA'ADAT CHARIGIM PERMIT", "icon": "\ud83c\udfdb\ufe0f", "title": "In Israel on a 90-Day B/2 Tourist Visa? Conquering the Exceptions Committee (Va'adat Charigim)", "shortDesc": "Tourists are barred from State Giyur unless they win written clearance from Va'adat Charigim. See how our Hebrew petition engine, Rabbi sponsorship & Ash/1 stamper build an ironclad file.", "desc": "Under Israeli Prime Minister's Office regulations, non-citizens inside Israel on a B/2 tourist visa cannot simply enroll in the State Conversion Authority (Nativ). You must first petition the inter-ministerial Exceptions Committee (Va'adat Charigim), which sits with Misrad HaPanim to verify that you have genuine Jewish communal roots in Israel, a recognized Sponsoring Rabbi, a verified Orthodox Host Family, and zero history of unlawful visa overstay.", "trapTitle": "\ud83d\uded1 The Casual Tourist Application & 14-Day Departure Order", "trapDesc": "Submitting a hand-written English request or applying after your 90-day B/2 entry slip expires results in a summary denial from Va'adat Charigim and a 14-day order to leave Israel.", "winTitle": "\u26a1 Auto-Stamped Form Ash/1 + Vetted Rabbi & Host Family Dossier", "winDesc": "Our Statutory Forms Engine stamps your official Hebrew Form Ash/1 and formal Va'adat Charigim petition in Hebrew, our Activity Logger documents your synagogue and Shabbat attendance with cryptographic timestamps, and our Concierge team connects you with a recognized Sponsoring Rabbi.", "saves": "\u23f1\ufe0f Saves 6 to 12 Months & Protects Your Lawful Stay in Israel", "tools": [{"label": "\ud83c\udfdb\ufe0f Unlock Hebrew Form Ash/1 & Va'adat Charigim Engine ($89\u2013$149) \u2192", "url": "/pricing/?sku=forms_life_149", "kind": "paid"}, {"label": "\ud83d\udd4d Book Vetted Sponsoring Rabbi & Reference Letter ($0 Quote) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349", "kind": "concierge"}, {"label": "\ud83d\udcc5 Open Free Rabbi & Synagogue Activity Logger Preview \u2192", "url": "/app/?module=logger", "kind": "free"}]}, {"tag": "BOX 5 OF 9 \u2022 DUAL-TRACK SPOUSAL VISA + CONVERSION (SEC. \u05d2.10)", "shortTag": "BOX 5 \u2022 DUAL-TRACK SPOUSAL + GIYUR", "icon": "\ud83d\udc6b", "title": "The Dual-Track Power Move: Running Spousal Residency (Nohal 5.2.0008) & Conversion Simultaneously", "shortDesc": "Why couples where one partner is Israeli should lock in a B/1 work-authorized Spousal Visa FIRST while preparing for conversion\u2014and how our VIP Couple Suite automates both tracks.", "desc": "If you are in a serious relationship or married to an Israeli citizen and also want to convert, relying solely on a conversion visa leaves you unable to work and dependent on committee extensions. Instead, launching the Graduated Spousal Process (Tahalich Medurag \u2014 Nohal 5.2.0008 for married couples or 5.2.0009 for common-law partners) secures a legal B/1 work visa within months, and once your A/5 temporary residency or B/1 permit is active, you have statutory standing to study for conversion under Section \u05d2.10.", "trapTitle": "\u26a0\ufe0f The Single-Track Bottleneck & Uncoordinated File Trap", "trapDesc": "Filing conflicting declarations at Misrad HaPanim and the Rabbanut\u2014or failing to synchronize your civil cohabitation proofs with your traditional Jewish household observance\u2014causes both clerks and Dayanim to question your file.", "winTitle": "\u26a1 Coordinated Dual-Track VIP Engine (Forms + 300-Q Sync + 700-Q Beit Din)", "winDesc": "Our platform is the only system in Israel engineered to run both tracks in harmony: auto-filling your 29-page Form Ash/6 spousal dossier, syncing both partners across 300 separated-room PIBA interview questions, and preparing you both for the 700-question Beit Din tribunal.", "saves": "\u23f1\ufe0f Unlocks Legal Work Rights 9\u201318 Months Faster While Completing Giyur", "tools": [{"label": "\ud83d\udc51 Unlock Full VIP Couple 2-Phone Lifetime Suite + AI Audit ($649) \u2192", "url": "/pricing/?sku=vip_couple_649", "kind": "paid"}, {"label": "\ud83d\udcf1 Unlock Spousal 300-Q 2-Phone Sync & Interview Pass ($75\u2013$229) \u2192", "url": "/pricing/?sku=couples_life_229", "kind": "paid"}, {"label": "\ud83d\udc8d Book Vetted Rabbi + Madrichat Kallah Couple Package ($0 Quote) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499", "kind": "concierge"}]}, {"tag": "BOX 6 OF 9 \u2022 VETTED RABBI, MADRICHAT KALLAH, 700-Q & 56 SONGS", "shortTag": "BOX 6 \u2022 700-Q BEIT DIN & 56 SONGS", "icon": "\ud83d\udcd6", "title": "Both Partners Must Pass! Vetted Sponsoring Rabbi, Madrichat Kallah, 700 Tribunal Questions & 56 Songs", "shortDesc": "Why studying with an unrecognized rabbi wastes a full year, why Dayanim test you live on Shabbat melodies & Brachot, and how our 700-card vault + 56-song karaoke trainer guarantees readiness.", "desc": "Even when one partner is a born-Jewish Israeli citizen, the Beit Din requires BOTH partners to study with a recognized Sponsoring Rabbi (Rav Melaveh), complete a certified Family Purity (Taharat HaMishpacha) course with a Rabbanut-recognized Madrichat Kallah, and pass the final Ma'amad Beit Din oral examination. During the hearing, Dayanim don't just ask textbook theology\u2014they ask you to sing Friday night Kiddush, Zemirot, Birkat HaMazon, and Shacharit prayers out loud on the spot.", "trapTitle": "\ud83d\ude30 Unrecognized Teachers & Freezing on Live Shabbat Melodies", "trapDesc": "Studying with a well-meaning teacher who isn't registered with the Rabbanut wastes 12 months\u2014and freezing when a Dayan asks you to chant Kiddush, Havdalah, or Asher Yatzar triggers an automatic 6-month tribunal deferral.", "winTitle": "\u26a1 700-Card Tribunal Simulator + 56-Song Karaoke Grader + Vetted Placement", "winDesc": "We introduce you directly to our vetted, remote-friendly Sponsoring Rabbis and Madrichot Kallah across Israel, while our software drills you on all 700 Beit Din questions (200 Core + 200 Curveballs + 150 Men's + 150 Women's) and 56 Shabbat songs/prayers with 6-language phonetic transliteration and AI pitch grading.", "saves": "\u23f1\ufe0f Saves 6 to 18 Months & Eliminates Beit Din Exam Deferrals", "tools": [{"label": "\ud83d\udd4d Unlock All 700 Beit Din Cards + 56 Songs Mastery Suite ($149\u2013$249) \u2192", "url": "/pricing/?sku=bd_suite_life_249", "kind": "paid"}, {"label": "\ud83e\udd1d Book Vetted Sponsoring Rabbi + Madrichat Kallah ($0 Quote Intake) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499", "kind": "concierge"}, {"label": "\ud83c\udfb5 Test 2 Free Shabbat Karaoke Songs & 4 Beit Din Cards in App \u2192", "url": "/app/?module=songs-prayers", "kind": "free"}]}, {"tag": "BOX 7 OF 9 \u2022 300-QUESTION SEPARATED-ROOM COUPLES INTERROGATION", "shortTag": "BOX 7 \u2022 300-Q COUPLES INTERROGATION", "icon": "\ud83d\udcf1", "title": "Sync With Your Partner on 2 Phones Across All 300 Questions Before PIBA Puts You in Separate Rooms", "shortDesc": "Every year of the 5-year Graduated Spousal Process (Tahalich Medurag), clerks interrogate you and your partner in separate rooms. Train on our 300-question 2-phone live contradiction matcher.", "desc": "Every single year of the 4.5-to-5-year Graduated Spousal Process (Nohal 5.2.0008 / 5.2.0009), Misrad HaPanim clerks separate you and your partner into two rooms and interrogate each of you on intimate daily-life details across 10 categories (how you met, floorplan & furniture, who pays utility bills, morning routines, in-laws, holidays, finances, and children/Sefach rules). The clerk types both sets of answers side-by-side searching for discrepancies.", "trapTitle": "\ud83d\udea9 How Real, Loving Couples Fail the Separated-Room Interview", "trapDesc": "Even genuine couples who live together every day contradict each other under pressure on small details (what you ate last Friday, who paid the Arnona bill, which side of the bed you sleep on, or when you met each other's parents)\u2014triggering a 6\u201312 month fraud-suspicion freeze or bond demand.", "winTitle": "\u26a1 300-Question 2-Phone Live Firestore Matcher (10 Categories + 80-Q Exam Mode)", "winDesc": "Our Spousal Interrogation Suite lets you and your partner link two phones from opposite sides of your couch, answer all 300 real Misrad HaPanim questions (plus our 80-question timed clerk simulation) in your own native languages, and instantly flag every mismatch before your appointment.", "saves": "\u23f1\ufe0f Prevents 6\u201312 Month Suspicion Freezes & 30,000\u20aa Bank Guarantee Demands", "tools": [{"label": "\ud83d\udcf1 Unlock 300-Q 2-Phone Live Sync & Annual Interview Pass ($75\u2013$229) \u2192", "url": "/pricing/?sku=couples_life_229", "kind": "paid"}, {"label": "\ud83d\udc51 Unlock Full VIP Couple 2-Phone Suite + AI Packet Audit ($649) \u2192", "url": "/pricing/?sku=vip_couple_649", "kind": "paid"}, {"label": "\ud83e\uddea Try 4 Free Separated-Room Couples Questions in the App \u2192", "url": "/app/?module=couples", "kind": "free"}]}, {"tag": "BOX 8 OF 9 \u2022 8 OFFICIAL HEBREW PIBA FORMS & CLERK SHEET DECODER", "shortTag": "BOX 8 \u2022 8 HEBREW PIBA PDF STAMPERS", "icon": "\ud83d\udda8\ufe0f", "title": "Auto-Stamp All 8 Official Hebrew PIBA Forms & Decode Clerk Demand Sheets (30-Day Closure Shield)", "shortDesc": "Misrad HaPanim clerks reject English forms and close files after 30 days. Fill once in your native language and print pixel-calibrated Hebrew PDFs (Ash/1, Ash/3, Ash/6, Ash/456, MR/14).", "desc": "Israeli Ministry of Interior clerks require official Hebrew government forms\u2014including the 29-page Spousal Dossier (Form Ash/6), Visa Extension/Change (Ash/3), Visa Entry (Ash/1), In-Israel Aliyah (Ash/456), Registration (MR/14a & MR/14b), Nespach Alef, and Security CV. If you leave fields blank, fill them in English, or fail to respond to a Hebrew Clerk Deficiency Sheet (Daf Drishat Mismachim) within 30 days, PIBA administratively closes your file.", "trapTitle": "\ud83d\udcc4 The Hand-Scribbled Form Rejection & 30-Day File Closure", "trapDesc": "Paying lawyers 15,000\u20aa\u201340,000\u20aa just to fill out Hebrew PDFs\u2014or trying to scribble Hebrew characters by hand at the clerk's counter and misunderstanding a Hebrew deficiency printout\u2014leads to immediate turn-aways and lost appointment slots.", "winTitle": "\u26a1 Fill in Your Language \u2192 Download Pixel-Perfect Hebrew PDFs + Red-X Signing Guide", "winDesc": "Answer every form field in English, Hebrew, French, Spanish, German, or Russian. Our Node/PDF-Lib engine stamps the official Hebrew government PDFs with zero layout shift, generates a localized Red-X Signing Guide showing where to sign at the counter, and decodes any clerk sheet you upload.", "saves": "\u23f1\ufe0f Saves 15,000\u20aa\u201340,000\u20aa in Legal Fees & Stops 30-Day File Closures", "tools": [{"label": "\ud83d\udda8\ufe0f Unlock All 8 Official PIBA Hebrew PDF Stampers ($89\u2013$149) \u2192", "url": "/pricing/?sku=forms_life_149", "kind": "paid"}, {"label": "\u2696\ufe0f Book 1-Hour Day-Of PIBA Appointment Lawyer Escort ($0 Quote) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649", "kind": "concierge"}, {"label": "\ud83d\udccb Preview All 8 Official PIBA Forms & Free Clerk Decoder \u2192", "url": "/app/?module=forms", "kind": "free"}]}, {"tag": "BOX 9 OF 9 \u2022 IN-ISRAEL FAST-TRACK ALIYAH (SHINUI MA'AMAD) VS. JAFI", "shortTag": "BOX 9 \u2022 FAST-TRACK IN-ISRAEL ALIYAH", "icon": "\ud83c\udfe2", "title": "Skip the 9\u201312 Month Overseas Jewish Agency / NBN Queue: File In-Israel Aliyah (Form Ash/456)", "shortDesc": "How eligible Law of Return applicants fly directly to Israel, file Shinui Ma'amad inside the country, pass the Nativ lineage audit, and lock in full 24-month Sal Klita absorption benefits.", "desc": "Most Jewish applicants abroad assume they must wait 9 to 12 months for an overseas Jewish Agency (JAFI) or Nefesh B'Nefesh consular Machon interview before moving to Israel. Under Israel's Law of Return and Ministry of Interior regulations, eligible applicants who bring a complete, Apostilled 5-document civil dossier and maternal Proof-of-Judaism lineage file can enter Israel and file directly for In-Israel Change of Status to Oleh Chadash (Shinui Ma'amad via Form Ash/456).", "trapTitle": "\u23f3 The 12-Month Overseas Wait & Failed Nativ Lineage Audit", "trapDesc": "Waiting a year abroad while antisemitism rises or leases expire\u2014or arriving in Israel with a generic synagogue membership letter that fails Nativ's forensic maternal-lineage audit\u2014leaves you stuck without a Teudat Zehut or health insurance.", "winTitle": "\u26a1 Pre-Audited Nativ Lineage Dossier + Form Ash/456 Stamper & Sal Klita Lock", "winDesc": "Our AI Document Auditor verifies your Proof-of-Judaism letter and vital records against Nativ's exact forensic standards before you fly, auto-stamps your Hebrew Form Ash/456 and Security CV, and guides you step-by-step to your Teudat Zehut, Bituach Leumi, and 24-month Sal Klita cash grant.", "saves": "\u23f1\ufe0f Bypasses 9\u201312 Months of Overseas Bureaucracy & Protects Sal Klita", "tools": [{"label": "\u2708\ufe0f Unlock Form Ash/456 Aliyah Stamper & AI Dossier Pass ($89\u2013$149) \u2192", "url": "/pricing/?sku=forms_life_149", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f Unlock Complete Solo Lifetime Shield (All Tools + AI Audit) ($399) \u2192", "url": "/pricing/?sku=suite_solo_life_399", "kind": "paid"}, {"label": "\ud83d\udcdc Book 4-Doc Red-Ribbon Notarial Translation Bundle ($0 Quote) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d CATEGORY 1: CONVERSION, PRIVATE BATEI DIN & STATE RABBANUT", "sub": "Boxes 1\u20133 \u2022 Free Playbooks"}, {"title": "\ud83c\udfdb\ufe0f CATEGORY 2: TOURIST B/2 PERMITS, DUAL-TRACK & 700-Q TRIBUNAL PREP", "sub": "Boxes 4\u20136 \u2022 Free Playbooks"}, {"title": "\ud83d\udcf1 CATEGORY 3: 300-Q COUPLES INTERVIEW, 8 HEBREW PIBA FORMS & FAST-TRACK ALIYAH", "sub": "Boxes 7\u20139 \u2022 Free Playbooks"}]}, "he": {"tap": "\u05dc\u05d7\u05e5 \u2190", "toolsHeading": "\ud83d\udee0\ufe0f \u05db\u05dc\u05d9\u05dd \u05d5\u05e9\u05d9\u05e8\u05d5\u05ea\u05d9\u05dd \u05e9\u05d9\u05db\u05d9\u05e0\u05d5 \u05d0\u05ea\u05db\u05dd \u05d1-100% \u05de\u05d5\u05dc \u05d4\u05e4\u05e7\u05d9\u05d3\u05d9\u05dd \u05d1\u05e9\u05dc\u05d1 \u05d6\u05d4:", "startBtn": "\ud83d\ude80 \u05d4\u05ea\u05d7\u05dc \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05e9\u05dc\u05d9 \u2190", "trackerBtn": "\ud83d\udcca \u05e4\u05ea\u05d7 \u05d0\u05ea \u05de\u05e2\u05e7\u05d1 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u2190", "nextBoxBtn": "\u05d4\u05ea\u05d9\u05d1\u05d4 \u05d4\u05d1\u05d0\u05d4 \u2190", "boxes": [{"tag": "\u05ea\u05d9\u05d1\u05d4 1 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05e4\u05e8\u05d8\u05d9\u05d9\u05dd \u05dc\u05d2\u05d9\u05d5\u05e8 (\u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d5\u05d1\u05d7\u05d5\u05f4\u05dc)", "shortTag": "\u05ea\u05d9\u05d1\u05d4 1 \u2022 \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05e4\u05e8\u05d8\u05d9\u05d9\u05dd \u05dc\u05d2\u05d9\u05d5\u05e8", "icon": "\ud83d\udd4d", "title": "\u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05d0\u05d5\u05e8\u05ea\u05d5\u05d3\u05d5\u05e7\u05e1\u05d9\u05d9\u05dd \u05e4\u05e8\u05d8\u05d9\u05d9\u05dd (\u05d2\u05d5\u05e9 \u05e2\u05e6\u05d9\u05d5\u05df, \u05d1\u05e0\u05d9 \u05d1\u05e8\u05e7, \u05d9\u05e8\u05d5\u05e9\u05dc\u05d9\u05dd \u05d5\u05d7\u05d5\u05f4\u05dc): \u05de\u05e2\u05de\u05d3 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05de\u05d5\u05dc \u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05d1\u05e8\u05d1\u05e0\u05d5\u05ea", "shortDesc": "\u05db\u05d9\u05e6\u05d3 \u05d2\u05d9\u05d5\u05e8 \u05d1\u05d2\u05d5\u05e9 \u05e2\u05e6\u05d9\u05d5\u05df, \u05d1\u05e0\u05d9 \u05d1\u05e8\u05e7 (\u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d4\u05e8\u05d1 \u05e7\u05e8\u05dc\u05d9\u05e5), \u05d1\u05d3\u05f4\u05e5 \u05d9\u05e8\u05d5\u05e9\u05dc\u05d9\u05dd, \u05d7\u05d1\u05f4\u05d3 \u05d0\u05d5 \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05de\u05d5\u05db\u05e8\u05d9\u05dd \u05d1\u05d7\u05d5\u05f4\u05dc (RCA / \u05dc\u05d5\u05e0\u05d3\u05d5\u05df / \u05e7\u05d5\u05e0\u05e1\u05d9\u05e1\u05d8\u05d5\u05d0\u05e8) \u05e4\u05d5\u05e2\u05dc \u05dc\u05e7\u05d1\u05dc\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d6\u05d4\u05d5\u05ea \u05de\u05d5\u05dc \u05e8\u05d9\u05e9\u05d5\u05dd \u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05d1\u05e8\u05d1\u05e0\u05d5\u05ea.", "desc": "\u05e2\u05dc \u05e4\u05d9 \u05e4\u05e1\u05d9\u05e7\u05d5\u05ea \u05d1\u05d2\u05f4\u05e5 (\u05d4\u05dc\u05db\u05d5\u05ea \u05d3\u05d4\u05d0\u05df \u05d5\u05e8\u05d2\u05e6\u05f3\u05d5\u05d1\u05d4), \u05d2\u05d9\u05d5\u05e8 \u05e9\u05e0\u05e2\u05e8\u05da \u05d1\u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d0\u05d5\u05e8\u05ea\u05d5\u05d3\u05d5\u05e7\u05e1\u05d9 \u05e4\u05e8\u05d8\u05d9 \u05de\u05d5\u05db\u05e8 \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u2014 \u05db\u05d2\u05d5\u05df \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05d2\u05d5\u05e9 \u05e2\u05e6\u05d9\u05d5\u05df (\u05d4\u05e8 \u05e2\u05e6\u05d9\u05d5\u05df), \u05d1\u05e0\u05d9 \u05d1\u05e8\u05e7 (\u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d4\u05d2\u05e8\u05f4\u05e0 \u05e7\u05e8\u05dc\u05d9\u05e5), \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05d7\u05e8\u05d3\u05d9\u05d9\u05dd \u05d1\u05d9\u05e8\u05d5\u05e9\u05dc\u05d9\u05dd (\u05d1\u05d3\u05f4\u05e5 \u05d4\u05e2\u05d3\u05d4 \u05d4\u05d7\u05e8\u05d3\u05d9\u05ea), \u05de\u05d5\u05d3\u05d9\u05e2\u05d9\u05df \u05e2\u05d9\u05dc\u05d9\u05ea \u05d5\u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05e9\u05dc \u05d7\u05d1\u05f4\u05d3 \u2014 \u05e2\u05e9\u05d5\u05d9 \u05dc\u05d4\u05e7\u05e0\u05d5\u05ea \u05d6\u05db\u05d0\u05d5\u05ea \u05dc\u05de\u05e2\u05de\u05d3 \u05e2\u05d5\u05dc\u05d4 \u05d5\u05ea\u05e2\u05d5\u05d3\u05ea \u05d6\u05d4\u05d5\u05ea \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05de\u05db\u05d5\u05d7 \u05d7\u05d5\u05e7 \u05d4\u05e9\u05d1\u05d5\u05ea \u05d2\u05dd \u05dc\u05dc\u05d0 \u05d0\u05d9\u05e9\u05d5\u05e8 \u05de\u05d5\u05e7\u05d3\u05dd \u05de\u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd. \u05de\u05e0\u05d2\u05d3, \u05d4\u05e8\u05d1\u05e0\u05d5\u05ea \u05d4\u05e8\u05d0\u05e9\u05d9\u05ea \u05dc\u05d9\u05e9\u05e8\u05d0\u05dc (\u05de\u05e9\u05e8\u05d3 \u05d4\u05d3\u05ea\u05d5\u05ea) \u05de\u05e0\u05d4\u05dc\u05ea \u05e8\u05e9\u05d9\u05de\u05ea \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05de\u05d5\u05db\u05e8\u05d9\u05dd \u05de\u05e9\u05dc\u05d4 \u05dc\u05e6\u05d5\u05e8\u05da \u05e8\u05d9\u05e9\u05d5\u05dd \u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d5\u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05d1\u05d7\u05d5\u05f4\u05dc (RCA, \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05dc\u05d5\u05e0\u05d3\u05d5\u05df, \u05e7\u05d5\u05e0\u05e1\u05d9\u05e1\u05d8\u05d5\u05d0\u05e8 \u05e4\u05e8\u05d9\u05d6, ORD). \u05d4\u05de\u05e2\u05e8\u05db\u05ea \u05e9\u05dc\u05e0\u05d5 \u05de\u05de\u05e4\u05d4 \u05d1\u05d3\u05d9\u05d5\u05e7 \u05d0\u05d9\u05d6\u05d4 \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05de\u05ea\u05d0\u05d9\u05dd \u05dc\u05d0\u05e9\u05e8\u05d4 \u05e9\u05dc\u05db\u05dd, \u05dc\u05de\u05e2\u05de\u05d3 \u05d4\u05d0\u05d6\u05e8\u05d7\u05d9 \u05d5\u05dc\u05e8\u05d9\u05e9\u05d5\u05dd \u05d4\u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05dc\u05e4\u05e0\u05d9 \u05e9\u05ea\u05e9\u05e7\u05d9\u05e2\u05d5 \u05e9\u05e0\u05ea \u05dc\u05d9\u05de\u05d5\u05d3\u05d9\u05dd.", "trapTitle": "\ud83d\udea8 \u05de\u05dc\u05db\u05d5\u05d3\u05ea \u05d7\u05d5\u05e1\u05e8 \u05d4\u05d4\u05ea\u05d0\u05de\u05d4 \u05d1\u05d9\u05df \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05dc\u05e8\u05d1\u05e0\u05d5\u05ea \u05d0\u05d5 \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd", "trapDesc": "\u05de\u05d5\u05e2\u05de\u05d3\u05d9\u05dd \u05e8\u05d1\u05d9\u05dd \u05dc\u05d5\u05de\u05d3\u05d9\u05dd \u05d1\u05de\u05e9\u05da \u05e9\u05e0\u05d4 \u05d5\u05d7\u05e6\u05d9 \u05d1\u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05e4\u05e8\u05d8\u05d9 \u05d0\u05d5 \u05d1\u05d7\u05d5\u05f4\u05dc \u05de\u05d1\u05dc\u05d9 \u05dc\u05d3\u05e2\u05ea \u05e9\u05d4\u05e8\u05d1\u05e0\u05d5\u05ea \u05d4\u05e8\u05d0\u05e9\u05d9\u05ea \u05dc\u05d0 \u05ea\u05db\u05d9\u05e8 \u05d1\u05ea\u05e2\u05d5\u05d3\u05d4 \u05dc\u05e6\u05d5\u05e8\u05da \u05d7\u05d5\u05e4\u05d4 \u05d5\u05e7\u05d9\u05d3\u05d5\u05e9\u05d9\u05df \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u2014 \u05d0\u05d5 \u05de\u05d2\u05d9\u05e2\u05d9\u05dd \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05dc\u05dc\u05d0 \u05ea\u05d9\u05e7 \u05d4\u05dc\u05db\u05ea\u05d9 \u05de\u05d5\u05d1\u05e0\u05d4 \u05d5\u05e0\u05ea\u05e7\u05e2\u05d9\u05dd \u05d1\u05e1\u05d9\u05e8\u05d5\u05d1 \u05de\u05ea\u05de\u05e9\u05da.", "winTitle": "\u26a1 \u05de\u05d9\u05e4\u05d5\u05d9 \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05de\u05d3\u05d5\u05d9\u05e7 + \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d5\u05e9\u05d9\u05d1\u05d5\u05e5 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8", "winDesc": "\u05d0\u05e9\u05e3 \u05d4\u05d0\u05d1\u05d7\u05d5\u05df \u05e9\u05dc\u05e0\u05d5 \u05de\u05ea\u05d0\u05d9\u05dd \u05dc\u05db\u05dd \u05d0\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05de\u05de\u05dc\u05db\u05ea\u05d9 \u05d0\u05d5 \u05d4\u05e4\u05e8\u05d8\u05d9 \u05d4\u05de\u05d3\u05d5\u05d9\u05e7, \u05de\u05e9\u05d1\u05e5 \u05dc\u05db\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05d5\u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05d4\u05de\u05d5\u05db\u05e8\u05d9\u05dd \u05e2\u05dc \u05d9\u05d3\u05d9 \u05d4\u05de\u05e2\u05e8\u05db\u05ea, \u05de\u05d0\u05de\u05df \u05d0\u05ea\u05db\u05dd \u05e2\u05dc \u05db\u05dc 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea, \u05d5\u05de\u05de\u05dc\u05d0 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05d0\u05ea \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 12 \u05e2\u05d3 24 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d5\u05de\u05d5\u05e0\u05e2 \u05d2\u05d9\u05d5\u05e8 \u05e9\u05d0\u05d9\u05e0\u05d5 \u05de\u05d5\u05db\u05e8 \u05dc\u05de\u05d8\u05e8\u05ea\u05db\u05dd", "tools": [{"label": "\ud83d\udd4d \u05e4\u05ea\u05d9\u05d7\u05ea \u05d7\u05d1\u05d9\u05dc\u05ea 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df + 56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u05d5\u05ea\u05e4\u05d9\u05dc\u05d5\u05ea ($149\u2013$249) \u2190", "url": "/he/pricing/?sku=bd_suite_life_249&lang=he", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f \u05ea\u05d9\u05d0\u05d5\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8 (\u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8 $0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=he", "kind": "concierge"}, {"label": "\ud83c\udfa7 \u05d4\u05ea\u05e0\u05e1\u05d5\u05ea \u05d7\u05d9\u05e0\u05dd \u05d1-4 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d5-2 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u2190", "url": "/app/?module=beit-din&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 2 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05de\u05dc\u05db\u05d5\u05d3\u05ea 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e7\u05d5\u05e8 \u05d5\u05d7\u05d5\u05ea\u05de\u05ea \u05d4\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "shortTag": "\u05ea\u05d9\u05d1\u05d4 2 \u2022 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05d5\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "icon": "\u2708\ufe0f", "title": "\u05d0\u05d9\u05e1\u05d5\u05e3 \u05db\u05dc 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e7\u05d5\u05e8 \u05e2\u05dd \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d1\u05d1\u05d9\u05e7\u05d5\u05e8 \u05de\u05e8\u05d5\u05db\u05d6 \u05d1\u05de\u05d3\u05d9\u05e0\u05ea \u05d4\u05de\u05d5\u05e6\u05d0 (\u05de\u05d5\u05dc \u05e1\u05d9\u05d5\u05d8 \u05d4\u05d4\u05d6\u05de\u05e0\u05d4 \u05de\u05e8\u05d7\u05d5\u05e7)", "shortDesc": "\u05de\u05d3\u05d5\u05e2 \u05d4\u05d6\u05de\u05e0\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05dc\u05d9\u05d3\u05d4, \u05e8\u05d5\u05d5\u05e7\u05d5\u05ea, \u05d2\u05d9\u05e8\u05d5\u05e9\u05d9\u05df, \u05e9\u05d9\u05e0\u05d5\u05d9 \u05e9\u05dd \u05d5\u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05de\u05e8\u05d7\u05d5\u05e7 \u05e0\u05d5\u05e2\u05dc\u05ea \u05d0\u05ea\u05db\u05dd \u05d1\u05dc\u05d5\u05dc\u05d0\u05ea \u05e4\u05e7\u05d9\u05e2\u05d4 \u05e9\u05dc 180 \u05d9\u05d5\u05dd \u2014 \u05d5\u05db\u05d9\u05e6\u05d3 \u05e1\u05d5\u05e8\u05e7 \u05d4-AI \u05e9\u05dc\u05e0\u05d5 \u05d1\u05d5\u05d3\u05e7 \u05db\u05dc \u05ea\u05e2\u05d5\u05d3\u05d4 \u05de\u05e8\u05d0\u05e9.", "desc": "\u05db\u05dc \u05ea\u05d9\u05e7 \u05e2\u05dc\u05d9\u05d9\u05d4, \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 \u05dc\u05d1\u05e0\u05d9 \u05d6\u05d5\u05d2 (\u05e0\u05d5\u05d4\u05dc 5.2.0008) \u05d0\u05d5 \u05d2\u05d9\u05d5\u05e8 \u05de\u05d7\u05d9\u05d9\u05d1 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05de\u05d0\u05d5\u05de\u05ea\u05d5\u05ea \u05d1\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05de\u05d3\u05d9\u05e0\u05ea \u05d4\u05de\u05d5\u05e6\u05d0: (1) \u05ea\u05e2\u05d5\u05d3\u05ea \u05dc\u05d9\u05d3\u05d4 \u05de\u05dc\u05d0\u05d4 (Long-Form), (2) \u05ea\u05de\u05e6\u05d9\u05ea \u05e8\u05d9\u05e9\u05d5\u05dd / \u05ea\u05e2\u05d5\u05d3\u05ea \u05e8\u05d5\u05d5\u05e7\u05d5\u05ea \u05d0\u05d5 \u05de\u05e6\u05d1 \u05d0\u05d9\u05e9\u05d9, (3) \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05d0\u05d5 \u05d2\u05d9\u05e8\u05d5\u05e9\u05d9\u05df \u05e7\u05d5\u05d3\u05de\u05d9\u05dd, (4) \u05ea\u05e2\u05d5\u05d3\u05ea \u05e9\u05d9\u05e0\u05d5\u05d9 \u05e9\u05dd, \u05d5-(5) \u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05e4\u05d3\u05e8\u05dc\u05d9\u05ea/\u05d0\u05e8\u05e6\u05d9\u05ea. \u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d0\u05d5\u05db\u05e4\u05d9\u05dd \u05e9\u05e2\u05d5\u05df \u05ea\u05d5\u05e7\u05e3 \u05e7\u05e9\u05d9\u05d7 \u05e9\u05dc 180 \u05d9\u05d5\u05dd \u05e2\u05dc \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d9\u05d5\u05e9\u05e8 \u05d5\u05de\u05e6\u05d1 \u05d0\u05d9\u05e9\u05d9 \u2014 \u05d5\u05d0\u05dd \u05d7\u05e1\u05e8\u05d4 \u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d0\u05d7\u05ea, \u05ea\u05e7\u05d1\u05dc\u05d5 \u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05dc-30 \u05d9\u05d5\u05dd \u05d1\u05d6\u05de\u05df \u05e9\u05e9\u05d0\u05e8 \u05d4\u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05e9\u05dc\u05db\u05dd \u05e4\u05d2\u05d5\u05ea \u05ea\u05d5\u05e7\u05e3.", "trapTitle": "\ud83d\udca5 \u05de\u05dc\u05db\u05d5\u05d3\u05ea \u05d4\u05d4\u05d6\u05de\u05e0\u05d4 \u05de\u05e8\u05d7\u05d5\u05e7 \u05d5\u05e4\u05e7\u05d9\u05e2\u05ea \u05d4-180 \u05d9\u05d5\u05dd \u05d4\u05de\u05ea\u05d2\u05dc\u05d2\u05dc\u05ea", "trapDesc": "\u05d4\u05d6\u05de\u05e0\u05ea \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d5\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05e8\u05d7\u05d5\u05e7 \u05de\u05ea\u05d5\u05da \u05d9\u05e9\u05e8\u05d0\u05dc \u05d0\u05d5\u05e8\u05db\u05ea \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d5\u05e2\u05d5\u05dc\u05d4 \u05d0\u05dc\u05e4\u05d9 \u05e9\u05e7\u05dc\u05d9\u05dd \u05d1\u05e9\u05dc\u05d9\u05d7\u05d5\u05d9\u05d5\u05ea. \u05e2\u05d3 \u05e9\u05d4\u05ea\u05e2\u05d5\u05d3\u05d4 \u05d4\u05d7\u05de\u05d9\u05e9\u05d9\u05ea \u05de\u05d2\u05d9\u05e2\u05d4, \u05d4\u05ea\u05e2\u05d5\u05d3\u05d4 \u05d4\u05e8\u05d0\u05e9\u05d5\u05e0\u05d4 \u05db\u05d1\u05e8 \u05e2\u05d1\u05e8\u05d4 \u05d0\u05ea \u05d2\u05d1\u05d5\u05dc 180 \u05d4\u05d9\u05de\u05d9\u05dd \u05d5\u05e0\u05e4\u05e1\u05dc\u05ea \u05d0\u05e6\u05dc \u05d4\u05e4\u05e7\u05d9\u05d3.", "winTitle": "\u26a1 \u05d1\u05e7\u05e8\u05ea \u05ea\u05e7\u05d9\u05e0\u05d5\u05ea AI \u05de\u05e8\u05d0\u05e9 + \u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05d1\u05e1\u05e8\u05d8 \u05d0\u05d3\u05d5\u05dd", "winDesc": "\u05dc\u05e4\u05e0\u05d9 \u05e9\u05d0\u05ea\u05dd \u05e0\u05d9\u05d2\u05e9\u05d9\u05dd \u05dc\u05d3\u05dc\u05e4\u05e7 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd, \u05db\u05e1\u05e4\u05ea \u05d4\u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d5\u05e1\u05d5\u05e8\u05e7 \u05d4-AI \u05e9\u05dc\u05e0\u05d5 \u05d1\u05d5\u05d3\u05e7\u05d9\u05dd \u05db\u05dc \u05ea\u05e2\u05d5\u05d3\u05d4 \u05d5\u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05dc\u05e4\u05d9 \u05e0\u05d4\u05dc\u05d9 \u05e8\u05e9\u05d5\u05ea \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df, \u05d5\u05e6\u05d5\u05d5\u05ea \u05d4\u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9\u05dd \u05e9\u05dc\u05e0\u05d5 \u05de\u05e4\u05d9\u05e7 \u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05e8\u05e9\u05de\u05d9 \u05dc\u05e2\u05d1\u05e8\u05d9\u05ea \u05d1\u05e1\u05e8\u05d8 \u05d0\u05d3\u05d5\u05dd.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 1.5 \u05e2\u05d3 2.5 \u05e9\u05e0\u05d9\u05dd \u05d5\u05d0\u05dc\u05e4\u05d9 \u05e9\u05e7\u05dc\u05d9\u05dd \u05d1\u05d3\u05d7\u05d9\u05d5\u05ea \u05d5\u05e9\u05dc\u05d9\u05d7\u05d5\u05d9\u05d5\u05ea", "tools": [{"label": "\ud83e\udd16 \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e0\u05d5\u05e2 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd + \u05e1\u05d5\u05e8\u05e7 \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d5\u05de\u05d5\u05e2\u05d3\u05d9 AI ($89\u2013$149) \u2190", "url": "/he/pricing/?sku=forms_life_149&lang=he", "kind": "paid"}, {"label": "\ud83d\udcdc \u05d4\u05d6\u05de\u05e0\u05ea \u05d7\u05d1\u05d9\u05dc\u05ea \u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05dc-4 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=he", "kind": "concierge"}, {"label": "\ud83d\udd0d \u05db\u05e0\u05d9\u05e1\u05d4 \u05d7\u05d9\u05e0\u05dd \u05dc\u05db\u05e1\u05e4\u05ea \u05d4\u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d5\u05de\u05d7\u05e9\u05d1\u05d5\u05df 180 \u05d4\u05d9\u05de\u05d9\u05dd \u2190", "url": "/app/?module=docs&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 3 \u05de\u05ea\u05d5\u05da 9 \u2022 3 \u05d3\u05dc\u05d9\u05d9 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05d9\u05d5\u05e9\u05e8 \u05d5\u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 \u05de\u05e9\u05e4\u05d8\u05d9", "shortTag": "\u05ea\u05d9\u05d1\u05d4 3 \u2022 \u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05d5\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "icon": "\ud83d\udee1\ufe0f", "title": "\u05de\u05e9\u05d5\u05db\u05ea 3 \u05d3\u05dc\u05d9\u05d9 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05d9\u05d5\u05e9\u05e8 (FBI / ACRO / RCMP) \u05d5\u05e8\u05d9\u05e9\u05d5\u05de\u05d9\u05dd \u05e4\u05dc\u05d9\u05dc\u05d9\u05d9\u05dd \u05d9\u05e9\u05e0\u05d9\u05dd \u05d0\u05d5 \u05de\u05d7\u05d5\u05e7\u05d9\u05dd", "shortDesc": "\u05db\u05d9\u05e6\u05d3 \u05e0\u05ea\u05d9\u05d1 \u05d5\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05d5\u05d3\u05e7\u05d9\u05dd \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d9\u05d5\u05e9\u05e8 \u05d1\u05d9\u05d5\u05de\u05d8\u05e8\u05d9\u05d5\u05ea \u05de\u05db\u05dc \u05de\u05d3\u05d9\u05e0\u05d4 \u05d1\u05d4 \u05d7\u05d9\u05d9\u05ea\u05dd \u05de\u05e2\u05dc \u05e9\u05e0\u05d4 \u05de\u05d2\u05d9\u05dc 14 \u2014 \u05d5\u05db\u05d9\u05e6\u05d3 \u05de\u05d7\u05d5\u05dc\u05dc \u05de\u05db\u05ea\u05d1 \u05d4\u05d4\u05e1\u05d1\u05e8 \u05e9\u05dc\u05e0\u05d5 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05de\u05d2\u05df \u05e2\u05dc\u05d9\u05db\u05dd \u05de\u05e1\u05d9\u05e8\u05d5\u05d1.", "desc": "\u05e0\u05ea\u05d9\u05d1 \u05d5\u05e8\u05e9\u05d5\u05ea \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df \u05d0\u05d9\u05e0\u05dd \u05de\u05e7\u05d1\u05dc\u05d9\u05dd \u05d0\u05d9\u05e9\u05d5\u05e8\u05d9 \u05de\u05e9\u05d8\u05e8\u05d4 \u05e2\u05d9\u05e8\u05d5\u05e0\u05d9\u05d9\u05dd \u05d0\u05d5 \u05de\u05d7\u05d5\u05d6\u05d9\u05d9\u05dd. \u05e0\u05d3\u05e8\u05e9\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05e4\u05d3\u05e8\u05dc\u05d9\u05ea/\u05d0\u05e8\u05e6\u05d9\u05ea \u05de\u05d1\u05d5\u05e1\u05e1\u05ea \u05d8\u05d1\u05d9\u05e2\u05d5\u05ea \u05d0\u05e6\u05d1\u05e2 (\u05db\u05d2\u05d5\u05df FBI \u05e4\u05d3\u05e8\u05dc\u05d9 \u05e2\u05dd \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05e9\u05dc \u05de\u05d7\u05dc\u05e7\u05ea \u05d4\u05de\u05d3\u05d9\u05e0\u05d4 \u05d1\u05d5\u05d5\u05e9\u05d9\u05e0\u05d2\u05d8\u05d5\u05df, ACRO \u05d1\u05e8\u05d9\u05d8\u05d9, RCMP \u05e7\u05e0\u05d3\u05d9) \u05de\u05de\u05d3\u05d9\u05e0\u05ea \u05d4\u05d0\u05d6\u05e8\u05d7\u05d5\u05ea \u05d5\u05de\u05db\u05dc \u05de\u05d3\u05d9\u05e0\u05d4 \u05d1\u05d4 \u05e9\u05d4\u05d9\u05ea\u05dd \u05de\u05e2\u05dc 12 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05de\u05d2\u05d9\u05dc 14. \u05d1\u05e0\u05d5\u05e1\u05e3, \u05d3\u05d5\u05d7\u05d5\u05ea \u05e4\u05d3\u05e8\u05dc\u05d9\u05d9\u05dd \u05d7\u05d5\u05e9\u05e4\u05d9\u05dd \u05dc\u05e2\u05d9\u05ea\u05d9\u05dd \u05de\u05e2\u05e6\u05e8\u05d9\u05dd \u05d9\u05e9\u05e0\u05d9\u05dd \u05d0\u05d5 \u05ea\u05d9\u05e7\u05d9\u05dd \u05e9\u05e0\u05e1\u05d2\u05e8\u05d5 \u05d5\u05e0\u05de\u05d7\u05e7\u05d5 \u05dc\u05e4\u05e0\u05d9 \u05e9\u05e0\u05d9\u05dd.", "trapTitle": "\ud83d\udea8 \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d1\u05e8\u05de\u05d4 \u05e9\u05d2\u05d5\u05d9\u05d4 \u05d5\u05e1\u05d9\u05e8\u05d5\u05d1 \u05d1\u05d2\u05d9\u05df \u05d0\u05d9-\u05d2\u05d9\u05dc\u05d5\u05d9 \u05de\u05e2\u05e6\u05e8 \u05d9\u05e9\u05df", "trapDesc": "\u05d4\u05d2\u05e2\u05d4 \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05e2\u05dd \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05d3\u05d9\u05e0\u05ea\u05d9 (State) \u05e2\u05dc \u05d3\u05d5\u05d7 FBI \u05e4\u05d3\u05e8\u05dc\u05d9 \u2014 \u05d0\u05d5 \u05e1\u05d9\u05de\u05d5\u05df '\u05d0\u05d9\u05df \u05e2\u05d1\u05e8 \u05e4\u05dc\u05d9\u05dc\u05d9' \u05d1\u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456 \u05db\u05d0\u05e9\u05e8 \u05d1\u05d3\u05d5\u05d7 \u05de\u05d5\u05e4\u05d9\u05e2 \u05de\u05e2\u05e6\u05e8 \u05d9\u05e9\u05df \u05e9\u05e0\u05e1\u05d2\u05e8 \u2014 \u05de\u05d5\u05d1\u05d9\u05dc\u05d9\u05dd \u05dc\u05d3\u05d7\u05d9\u05d9\u05d4 \u05de\u05d9\u05d9\u05d3\u05d9\u05ea \u05d1\u05d2\u05d9\u05df \u05de\u05e1\u05d9\u05e8\u05ea \u05de\u05d9\u05d3\u05e2 \u05db\u05d5\u05d6\u05d1.", "winTitle": "\u26a1 \u05de\u05d3\u05e8\u05d9\u05da \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05e4\u05d3\u05e8\u05dc\u05d9 \u05de\u05d3\u05d5\u05d9\u05e7 + \u05de\u05d7\u05d5\u05dc\u05dc '\u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8' \u05e8\u05e9\u05de\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea", "winDesc": "\u05d4\u05de\u05e2\u05e8\u05db\u05ea \u05e9\u05dc\u05e0\u05d5 \u05de\u05e6\u05d9\u05d2\u05d4 \u05d0\u05ea \u05e8\u05e9\u05d5\u05ea \u05d4\u05d4\u05e0\u05e4\u05e7\u05d4 \u05d5\u05d4\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d4\u05de\u05d3\u05d5\u05d9\u05e7\u05ea \u05dc\u05db\u05dc \u05de\u05d3\u05d9\u05e0\u05d4, \u05e2\u05d5\u05e7\u05d1\u05ea \u05d0\u05d7\u05e8 \u05e9\u05e2\u05d5\u05df 180 \u05d4\u05d9\u05de\u05d9\u05dd \u05d5\u05de\u05d9\u05d9\u05e6\u05e8\u05ea \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea '\u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 \u05d5\u05e9\u05d9\u05e7\u05d5\u05dd' \u05de\u05e9\u05e4\u05d8\u05d9 \u05e8\u05e9\u05de\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d4\u05de\u05e6\u05d5\u05e8\u05e3 \u05dc\u05ea\u05d9\u05e7 \u05dc\u05e4\u05e0\u05d9 \u05d4\u05d4\u05d2\u05e9\u05d4.", "saves": "\u23f1\ufe0f \u05de\u05d5\u05e0\u05e2 \u05e1\u05d9\u05e8\u05d5\u05d1\u05d9 \u05d1\u05d9\u05d8\u05d7\u05d5\u05df \u05de\u05d9\u05d9\u05d3\u05d9\u05d9\u05dd \u05d5\u05e2\u05d9\u05db\u05d5\u05d1 \u05e9\u05dc \u05d7\u05e6\u05d9 \u05e9\u05e0\u05d4 \u05d1\u05d8\u05d1\u05d9\u05e2\u05d5\u05ea \u05d0\u05e6\u05d1\u05e2 \u05d7\u05d5\u05d6\u05e8\u05d5\u05ea", "tools": [{"label": "\u2696\ufe0f \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e0\u05d5\u05e2 8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d5\u05de\u05d7\u05d5\u05dc\u05dc \u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 ($89\u2013$149) \u2190", "url": "/he/pricing/?sku=forms_life_149&lang=he", "kind": "paid"}, {"label": "\ud83d\udc51 \u05d7\u05d1\u05d9\u05dc\u05ea \u05de\u05d2\u05df \u05de\u05dc\u05d0\u05d4 \u05dc\u05db\u05dc \u05d4\u05de\u05e1\u05dc\u05d5\u05dc + \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea AI \u05dc\u05ea\u05d9\u05e7 ($399) \u2190", "url": "/he/pricing/?sku=suite_solo_life_399&lang=he", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f \u05ea\u05d9\u05d0\u05d5\u05dd \u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05e8\u05da \u05d3\u05d9\u05df \u05dc\u05d9\u05d5\u05dd \u05d4\u05ea\u05d5\u05e8 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_escort_649&lang=he", "kind": "concierge"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 4 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05de\u05e2\u05d1\u05e8 \u05de\u05d0\u05e9\u05e8\u05ea \u05ea\u05d9\u05d9\u05e8 B/2 \u05dc\u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9 (\u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd)", "shortTag": "\u05ea\u05d9\u05d1\u05d4 4 \u2022 \u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d5\u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/1", "icon": "\ud83c\udfdb\ufe0f", "title": "\u05e0\u05de\u05e6\u05d0\u05d9\u05dd \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d1\u05d0\u05e9\u05e8\u05ea \u05ea\u05d9\u05d9\u05e8 B/2 \u05dc-90 \u05d9\u05d5\u05dd? \u05e4\u05d9\u05e6\u05d5\u05d7 \u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05dc\u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9", "shortDesc": "\u05ea\u05d9\u05d9\u05e8\u05d9\u05dd \u05d7\u05e1\u05d5\u05de\u05d9\u05dd \u05de\u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9 \u05dc\u05dc\u05d0 \u05d4\u05d9\u05ea\u05e8 \u05de\u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd. \u05e8\u05d0\u05d5 \u05db\u05d9\u05e6\u05d3 \u05de\u05d7\u05d5\u05dc\u05dc \u05d4\u05d1\u05e7\u05e9\u05d4 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea, \u05d9\u05d5\u05de\u05df \u05d4\u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05d5\u05d7\u05d5\u05ea\u05de\u05ea \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/1 \u05d1\u05d5\u05e0\u05d9\u05dd \u05ea\u05d9\u05e7 \u05de\u05e0\u05e6\u05d7.", "desc": "\u05dc\u05e4\u05d9 \u05e0\u05d4\u05dc\u05d9 \u05de\u05e2\u05e8\u05da \u05d4\u05d2\u05d9\u05d5\u05e8 \u05d1\u05de\u05e9\u05e8\u05d3 \u05e8\u05d0\u05e9 \u05d4\u05de\u05de\u05e9\u05dc\u05d4, \u05d0\u05d6\u05e8\u05d7 \u05d6\u05e8 \u05d4\u05e9\u05d5\u05d4\u05d4 \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d1\u05d0\u05e9\u05e8\u05ea \u05ea\u05d9\u05d9\u05e8 B/2 \u05d0\u05d9\u05e0\u05d5 \u05e8\u05e9\u05d0\u05d9 \u05dc\u05d4\u05d9\u05e8\u05e9\u05dd \u05d9\u05e9\u05d9\u05e8\u05d5\u05ea \u05dc\u05db\u05d9\u05ea\u05ea \u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9\u05ea (\u05e0\u05ea\u05d9\u05d1). \u05ea\u05d7\u05d9\u05dc\u05d4 \u05d9\u05e9 \u05dc\u05d4\u05d2\u05d9\u05e9 \u05d1\u05e7\u05e9\u05d4 \u05de\u05e0\u05d5\u05de\u05e7\u05ea \u05dc\u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d4\u05d9\u05d5\u05e9\u05d1\u05ea \u05e2\u05dd \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd, \u05d5\u05dc\u05d4\u05d5\u05db\u05d9\u05d7 \u05d6\u05d9\u05e7\u05d4 \u05db\u05e0\u05d4 \u05dc\u05e7\u05d4\u05d9\u05dc\u05d4 \u05d9\u05d4\u05d5\u05d3\u05d9\u05ea \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc, \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8, \u05de\u05e9\u05e4\u05d7\u05d4 \u05de\u05d0\u05e8\u05d7\u05ea \u05d0\u05d5\u05e8\u05ea\u05d5\u05d3\u05d5\u05e7\u05e1\u05d9\u05ea \u05d5\u05d4\u05d9\u05e2\u05d3\u05e8 \u05e9\u05d4\u05d9\u05d9\u05d4 \u05d1\u05dc\u05ea\u05d9 \u05d7\u05d5\u05e7\u05d9\u05ea.", "trapTitle": "\ud83d\uded1 \u05e4\u05e0\u05d9\u05d9\u05d4 \u05dc\u05d0 \u05de\u05d5\u05d1\u05e0\u05d9\u05ea \u05e9\u05dc \u05ea\u05d9\u05d9\u05e8 \u05d5\u05e6\u05d5 \u05d9\u05e6\u05d9\u05d0\u05d4 \u05de\u05d4\u05d0\u05e8\u05e5 \u05ea\u05d5\u05da 14 \u05d9\u05d5\u05dd", "trapDesc": "\u05d4\u05d2\u05e9\u05ea \u05de\u05db\u05ea\u05d1 \u05de\u05d0\u05d5\u05dc\u05ea\u05e8 \u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea \u05d0\u05d5 \u05e4\u05e0\u05d9\u05d9\u05d4 \u05dc\u05d0\u05d7\u05e8 \u05e4\u05e7\u05d9\u05e2\u05ea 90 \u05d9\u05de\u05d9 \u05d0\u05e9\u05e8\u05ea \u05d4\u05ea\u05d9\u05d9\u05e8 \u05de\u05d5\u05d1\u05d9\u05dc\u05d5\u05ea \u05dc\u05d3\u05d7\u05d9\u05d9\u05d4 \u05e2\u05dc \u05d4\u05e1\u05e3 \u05de\u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d5\u05dc\u05d3\u05e8\u05d9\u05e9\u05d4 \u05dc\u05e2\u05d6\u05d5\u05d1 \u05d0\u05ea \u05d9\u05e9\u05e8\u05d0\u05dc \u05ea\u05d5\u05da 14 \u05d9\u05d5\u05dd.", "winTitle": "\u26a1 \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/1 \u05de\u05d5\u05d7\u05ea\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea + \u05d9\u05d5\u05de\u05df \u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9\u05ea \u05d5\u05e9\u05d9\u05d1\u05d5\u05e5 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4", "winDesc": "\u05de\u05e0\u05d5\u05e2 \u05d4\u05d8\u05e4\u05e1\u05d9\u05dd \u05e9\u05dc\u05e0\u05d5 \u05de\u05e4\u05d9\u05e7 \u05d0\u05ea \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/1 \u05d5\u05d1\u05e7\u05e9\u05ea \u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05ea\u05e7\u05e0\u05d9\u05ea, \u05d9\u05d5\u05de\u05df \u05d4\u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05de\u05ea\u05e2\u05d3 \u05e9\u05d1\u05ea\u05d5\u05ea \u05d5\u05e9\u05d9\u05e2\u05d5\u05e8\u05d9 \u05ea\u05d5\u05e8\u05d4 \u05dc\u05d4\u05e4\u05e7\u05ea \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05de\u05e8\u05d1 \u05d5\u05de\u05d1\u05d9\u05ea \u05db\u05e0\u05e1\u05ea, \u05d5\u05e6\u05d5\u05d5\u05ea \u05d4\u05e7\u05d5\u05e0\u05e1\u05d9\u05d9\u05e8\u05d6\u05f3 \u05de\u05d7\u05d1\u05e8 \u05d0\u05ea\u05db\u05dd \u05dc\u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 6 \u05e2\u05d3 12 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d5\u05e9\u05d5\u05de\u05e8 \u05e2\u05dc \u05de\u05e2\u05de\u05d3\u05db\u05dd \u05d4\u05d7\u05d5\u05e7\u05d9 \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc", "tools": [{"label": "\ud83c\udfdb\ufe0f \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e0\u05d5\u05e2 \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/1 \u05d5\u05d1\u05e7\u05e9\u05ea \u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea ($89\u2013$149) \u2190", "url": "/he/pricing/?sku=forms_life_149&lang=he", "kind": "paid"}, {"label": "\ud83d\udd4d \u05ea\u05d9\u05d0\u05d5\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8 \u05d5\u05de\u05db\u05ea\u05d1 \u05d4\u05de\u05dc\u05e6\u05d4 \u05e8\u05e9\u05de\u05d9 ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=he", "kind": "concierge"}, {"label": "\ud83d\udcc5 \u05e4\u05ea\u05d9\u05d7\u05ea \u05d9\u05d5\u05de\u05df \u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05dc\u05d4\u05de\u05dc\u05e6\u05d5\u05ea \u05e8\u05d1 \u05d5\u05d1\u05d9\u05ea \u05db\u05e0\u05e1\u05ea (\u05d7\u05d9\u05e0\u05dd) \u2190", "url": "/app/?module=logger&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 5 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05db\u05e4\u05d5\u05dc: \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 (5.2.0008) + \u05d2\u05d9\u05d5\u05e8 (\u05e1\u05e2\u05d9\u05e3 \u05d2.10)", "shortTag": "\u05ea\u05d9\u05d1\u05d4 5 \u2022 \u05de\u05e1\u05dc\u05d5\u05dc \u05db\u05e4\u05d5\u05dc \u05d6\u05d5\u05d2\u05d9\u05d5\u05ea + \u05d2\u05d9\u05d5\u05e8", "icon": "\ud83d\udc6b", "title": "\u05d4\u05de\u05d4\u05dc\u05da \u05d4\u05de\u05e0\u05e6\u05d7 \u05dc\u05d6\u05d5\u05d2\u05d5\u05ea: \u05d4\u05e4\u05e2\u05dc\u05ea \u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 (\u05e0\u05d5\u05d4\u05dc 5.2.0008) \u05d5\u05d2\u05d9\u05d5\u05e8 \u05de\u05de\u05dc\u05db\u05ea\u05d9 \u05d1\u05de\u05e7\u05d1\u05d9\u05dc", "shortDesc": "\u05de\u05d3\u05d5\u05e2 \u05d1\u05e0\u05d9 \u05d6\u05d5\u05d2 \u05e9\u05dc \u05d0\u05d6\u05e8\u05d7\u05d9\u05dd \u05d9\u05e9\u05e8\u05d0\u05dc\u05d9\u05dd \u05d7\u05d9\u05d9\u05d1\u05d9\u05dd \u05dc\u05d4\u05d1\u05d8\u05d9\u05d7 \u05e7\u05d5\u05d3\u05dd \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 B/1 \u05d1\u05d4\u05dc\u05d9\u05da \u05de\u05d3\u05d5\u05e8\u05d2 \u05ea\u05d5\u05da \u05db\u05d3\u05d9 \u05dc\u05d9\u05de\u05d5\u05d3\u05d9 \u05d4\u05d2\u05d9\u05d5\u05e8 \u2014 \u05d5\u05db\u05d9\u05e6\u05d3 \u05d7\u05d1\u05d9\u05dc\u05ea \u05d4-VIP \u05dc\u05d6\u05d5\u05d2\u05d5\u05ea \u05de\u05e1\u05e0\u05db\u05e8\u05e0\u05ea \u05d0\u05ea \u05e9\u05e0\u05d9 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc\u05d9\u05dd.", "desc": "\u05d0\u05dd \u05d0\u05ea\u05dd \u05e0\u05e9\u05d5\u05d0\u05d9\u05dd \u05dc\u05d0\u05d6\u05e8\u05d7/\u05d9\u05ea \u05d9\u05e9\u05e8\u05d0\u05dc \u05d0\u05d5 \u05de\u05e0\u05d4\u05dc\u05d9\u05dd \u05d7\u05d9\u05d9\u05dd \u05de\u05e9\u05d5\u05ea\u05e4\u05d9\u05dd \u05d5\u05d1\u05e8\u05e6\u05d5\u05e0\u05db\u05dd \u05d2\u05dd \u05dc\u05d4\u05ea\u05d2\u05d9\u05d9\u05e8, \u05d4\u05d9\u05e9\u05e2\u05e0\u05d5\u05ea \u05e2\u05dc \u05d0\u05e9\u05e8\u05ea \u05d2\u05d9\u05d5\u05e8 \u05d1\u05dc\u05d1\u05d3 \u05de\u05d5\u05e0\u05e2\u05ea \u05de\u05db\u05dd \u05dc\u05e2\u05d1\u05d5\u05d3 \u05d5\u05de\u05e9\u05d0\u05d9\u05e8\u05d4 \u05d0\u05ea\u05db\u05dd \u05ea\u05dc\u05d5\u05d9\u05d9\u05dd \u05d1\u05d4\u05d0\u05e8\u05db\u05d5\u05ea \u05d5\u05e2\u05d3\u05d4. \u05e4\u05ea\u05d9\u05d7\u05ea \u05d4\u05d4\u05dc\u05d9\u05da \u05d4\u05de\u05d3\u05d5\u05e8\u05d2 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd (\u05e0\u05d5\u05d4\u05dc 5.2.0008 \u05dc\u05e0\u05e9\u05d5\u05d0\u05d9\u05dd \u05d0\u05d5 5.2.0009 \u05dc\u05d9\u05d3\u05d5\u05e2\u05d9\u05dd \u05d1\u05e6\u05d9\u05d1\u05d5\u05e8) \u05de\u05e2\u05e0\u05d9\u05e7\u05d4 \u05d0\u05e9\u05e8\u05ea \u05e2\u05d1\u05d5\u05d3\u05d4 B/1 \u05ea\u05d5\u05da \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05e1\u05e4\u05d5\u05e8\u05d9\u05dd, \u05d5\u05de\u05e8\u05d2\u05e2 \u05e9\u05d9\u05e9 \u05dc\u05db\u05dd \u05d0\u05e9\u05e8\u05ea B/1 \u05d0\u05d5 \u05ea\u05d5\u05e9\u05d1\u05d5\u05ea \u05d0/5, \u05d4\u05e0\u05db\u05dd \u05d6\u05db\u05d0\u05d9\u05dd \u05dc\u05dc\u05de\u05d5\u05d3 \u05d1\u05d2\u05d9\u05d5\u05e8 \u05d4\u05de\u05de\u05dc\u05db\u05ea\u05d9 \u05dc\u05e4\u05d9 \u05e1\u05e2\u05d9\u05e3 \u05d2.10 \u05dc\u05e0\u05d5\u05d4\u05dc.", "trapTitle": "\u26a0\ufe0f \u05de\u05dc\u05db\u05d5\u05d3\u05ea \u05d4\u05de\u05e1\u05dc\u05d5\u05dc \u05d4\u05d1\u05d5\u05d3\u05d3 \u05d5\u05d4\u05e6\u05d4\u05e8\u05d5\u05ea \u05e1\u05d5\u05ea\u05e8\u05d5\u05ea \u05d1\u05d9\u05df \u05d4\u05e8\u05e9\u05d5\u05d9\u05d5\u05ea", "trapDesc": "\u05d4\u05d2\u05e9\u05ea \u05d4\u05e6\u05d4\u05e8\u05d5\u05ea \u05dc\u05d0 \u05de\u05ea\u05d5\u05d0\u05de\u05d5\u05ea \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d5\u05dc\u05de\u05e2\u05e8\u05da \u05d4\u05d2\u05d9\u05d5\u05e8 \u2014 \u05d0\u05d5 \u05d7\u05d5\u05e1\u05e8 \u05e1\u05e0\u05db\u05e8\u05d5\u05df \u05d1\u05d9\u05df \u05d4\u05d5\u05db\u05d7\u05d5\u05ea \u05d4\u05d7\u05d9\u05d9\u05dd \u05d4\u05de\u05e9\u05d5\u05ea\u05e4\u05d9\u05dd \u05dc\u05d1\u05d9\u05df \u05e9\u05de\u05d9\u05e8\u05ea \u05d0\u05d5\u05e8\u05d7 \u05d4\u05d7\u05d9\u05d9\u05dd \u05d4\u05d9\u05d4\u05d5\u05d3\u05d9 \u2014 \u05de\u05e2\u05d5\u05e8\u05e8\u05d9\u05dd \u05d7\u05e9\u05d3 \u05d4\u05df \u05d0\u05e6\u05dc \u05d4\u05e4\u05e7\u05d9\u05d3\u05d9\u05dd \u05d5\u05d4\u05df \u05d1\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df.", "winTitle": "\u26a1 \u05de\u05e2\u05e8\u05db\u05ea VIP \u05db\u05e4\u05d5\u05dc\u05d4 \u05dc\u05d6\u05d5\u05d2\u05d5\u05ea (\u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/6 + 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd + 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df)", "winDesc": "\u05d4\u05e4\u05dc\u05d8\u05e4\u05d5\u05e8\u05de\u05d4 \u05e9\u05dc\u05e0\u05d5 \u05d4\u05d9\u05d0 \u05d4\u05d9\u05d7\u05d9\u05d3\u05d4 \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc \u05d4\u05de\u05e1\u05e0\u05db\u05e8\u05e0\u05ea \u05d0\u05ea \u05e9\u05e0\u05d9 \u05d4\u05de\u05e1\u05dc\u05d5\u05dc\u05d9\u05dd: \u05de\u05d9\u05dc\u05d5\u05d9 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9 \u05e9\u05dc \u05ea\u05d9\u05e7 \u05d0\u05e9/6 (29 \u05e2\u05de\u05d5\u05d3\u05d9\u05dd), \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd, \u05d5\u05d4\u05db\u05e0\u05d4 \u05de\u05dc\u05d0\u05d4 \u05e9\u05dc \u05e9\u05e0\u05d9 \u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05dc-700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df.", "saves": "\u23f1\ufe0f \u05de\u05e2\u05e0\u05d9\u05e7 \u05d0\u05d9\u05e9\u05d5\u05e8 \u05e2\u05d1\u05d5\u05d3\u05d4 \u05d7\u05d5\u05e7\u05d9 9\u201318 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05de\u05d4\u05e8 \u05d9\u05d5\u05ea\u05e8 \u05ea\u05d5\u05da \u05d4\u05e9\u05dc\u05de\u05ea \u05d4\u05d2\u05d9\u05d5\u05e8", "tools": [{"label": "\ud83d\udc51 \u05e4\u05ea\u05d9\u05d7\u05ea \u05d7\u05d1\u05d9\u05dc\u05ea VIP \u05de\u05dc\u05d0\u05d4 \u05dc\u05d6\u05d5\u05d2\u05d5\u05ea \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd + \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea AI ($649) \u2190", "url": "/he/pricing/?sku=vip_couple_649&lang=he", "kind": "paid"}, {"label": "\ud83d\udcf1 \u05e4\u05ea\u05d9\u05d7\u05ea \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd ($75\u2013$229) \u2190", "url": "/he/pricing/?sku=couples_life_229&lang=he", "kind": "paid"}, {"label": "\ud83d\udc8d \u05ea\u05d9\u05d0\u05d5\u05dd \u05d7\u05d1\u05d9\u05dc\u05ea \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 + \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05dc\u05d6\u05d5\u05d2 ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_couple_499&lang=he", "kind": "concierge"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 6 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4, \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4, 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea", "shortTag": "\u05ea\u05d9\u05d1\u05d4 6 \u2022 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea", "icon": "\ud83d\udcd6", "title": "\u05e9\u05e0\u05d9 \u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05e0\u05d1\u05d7\u05e0\u05d9\u05dd! \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8, \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4, 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea", "shortDesc": "\u05de\u05d3\u05d5\u05e2 \u05dc\u05d9\u05de\u05d5\u05d3 \u05e2\u05dd \u05de\u05d5\u05e8\u05d4 \u05dc\u05d0 \u05de\u05d5\u05db\u05e8 \u05de\u05d1\u05d6\u05d1\u05d6 \u05e9\u05e0\u05d4 \u05e9\u05dc\u05de\u05d4, \u05de\u05d3\u05d5\u05e2 \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05de\u05d1\u05e7\u05e9\u05d9\u05dd \u05de\u05db\u05dd \u05dc\u05e9\u05d9\u05e8 \u05e7\u05d9\u05d3\u05d5\u05e9 \u05d5\u05d1\u05e8\u05db\u05d5\u05ea \u05d1\u05e7\u05d5\u05dc \u05d1\u05d3\u05d9\u05d5\u05df, \u05d5\u05db\u05d9\u05e6\u05d3 \u05de\u05d0\u05d2\u05e8 700 \u05d4\u05db\u05e8\u05d8\u05d9\u05e1\u05d9\u05d5\u05ea \u05d5\u05de\u05d0\u05de\u05df \u05d4\u05e7\u05e8\u05d9\u05d5\u05e7\u05d9 \u05de\u05db\u05d9\u05e0\u05d9\u05dd \u05d0\u05ea\u05db\u05dd.", "desc": "\u05d2\u05dd \u05db\u05d0\u05e9\u05e8 \u05d0\u05d7\u05d3 \u05de\u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05d4\u05d5\u05d0 \u05d0\u05d6\u05e8\u05d7 \u05d9\u05e9\u05e8\u05d0\u05dc\u05d9 \u05d9\u05d4\u05d5\u05d3\u05d9 \u05de\u05dc\u05d9\u05d3\u05d4, \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05de\u05d7\u05d9\u05d9\u05d1 \u05d0\u05ea \u05e9\u05e0\u05d9 \u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05dc\u05dc\u05de\u05d5\u05d3 \u05e2\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8, \u05dc\u05d4\u05e9\u05dc\u05d9\u05dd \u05e7\u05d5\u05e8\u05e1 \u05d8\u05d4\u05e8\u05ea \u05d4\u05de\u05e9\u05e4\u05d7\u05d4 \u05d0\u05e6\u05dc \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05e1\u05de\u05db\u05ea \u05d5\u05dc\u05e2\u05d1\u05d5\u05e8 \u05d0\u05ea \u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df. \u05d1\u05de\u05d4\u05dc\u05da \u05d4\u05d3\u05d9\u05d5\u05df, \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05dc\u05d0 \u05e9\u05d5\u05d0\u05dc\u05d9\u05dd \u05e8\u05e7 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e2\u05d9\u05d5\u05e0\u05d9\u05d5\u05ea \u2014 \u05d4\u05dd \u05de\u05d1\u05e7\u05e9\u05d9\u05dd \u05de\u05db\u05dd \u05dc\u05e9\u05d9\u05e8 \u05d1\u05e7\u05d5\u05dc \u05e7\u05d9\u05d3\u05d5\u05e9 \u05e9\u05dc \u05dc\u05d9\u05dc \u05e9\u05d1\u05ea, \u05d6\u05de\u05d9\u05e8\u05d5\u05ea, \u05d1\u05e8\u05db\u05ea \u05d4\u05de\u05d6\u05d5\u05df \u05d5\u05ea\u05e4\u05d9\u05dc\u05ea \u05e9\u05d7\u05e8\u05d9\u05ea.", "trapTitle": "\ud83d\ude30 \u05e7\u05d5\u05e8\u05e1\u05d9\u05dd \u05dc\u05d0 \u05de\u05d5\u05db\u05e8\u05d9\u05dd \u05d5\u05e7\u05d9\u05e4\u05d0\u05d5\u05df \u05de\u05d5\u05dc \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05d1\u05e9\u05d9\u05e8\u05ea \u05e7\u05d9\u05d3\u05d5\u05e9 \u05d5\u05d1\u05e8\u05db\u05d5\u05ea", "trapDesc": "\u05dc\u05d9\u05de\u05d5\u05d3 \u05d0\u05e6\u05dc \u05e8\u05d1 \u05e9\u05d0\u05d9\u05e0\u05d5 \u05de\u05d5\u05db\u05e8 \u05d1\u05de\u05e2\u05e8\u05db\u05ea \u05de\u05d1\u05d6\u05d1\u05d6 \u05e9\u05e0\u05d4 \u05e9\u05dc\u05de\u05d4 \u2014 \u05d5\u05d2\u05de\u05d2\u05d5\u05dd \u05db\u05d0\u05e9\u05e8 \u05d3\u05d9\u05d9\u05df \u05de\u05d1\u05e7\u05e9 \u05de\u05db\u05dd \u05dc\u05e9\u05d9\u05e8 \u05e7\u05d9\u05d3\u05d5\u05e9, \u05d4\u05d1\u05d3\u05dc\u05d4 \u05d0\u05d5 \u05d1\u05e8\u05db\u05ea '\u05d0\u05e9\u05e8 \u05d9\u05e6\u05e8' \u05d2\u05d5\u05e8\u05e8 \u05d3\u05d7\u05d9\u05d9\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05e9\u05dc 6 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05de\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df.", "winTitle": "\u26a1 \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 700 \u05e9\u05d0\u05dc\u05d5\u05ea + \u05de\u05d0\u05de\u05df \u05e7\u05e8\u05d9\u05d5\u05e7\u05d9 \u05dc-56 \u05e9\u05d9\u05e8\u05d9\u05dd \u05d5\u05ea\u05e4\u05d9\u05dc\u05d5\u05ea + \u05e9\u05d9\u05d1\u05d5\u05e5 \u05e8\u05d1 \u05d5\u05de\u05d3\u05e8\u05d9\u05db\u05d4", "winDesc": "\u05d0\u05e0\u05d5 \u05de\u05e9\u05d1\u05e6\u05d9\u05dd \u05d0\u05ea\u05db\u05dd \u05dc\u05e8\u05d1\u05e0\u05d9\u05dd \u05de\u05dc\u05d5\u05d5\u05d9\u05dd \u05d5\u05de\u05d3\u05e8\u05d9\u05db\u05d5\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05db\u05e8\u05d9\u05dd \u05d1\u05db\u05dc \u05d4\u05d0\u05e8\u05e5 (\u05db\u05d5\u05dc\u05dc \u05dc\u05d9\u05de\u05d5\u05d3 \u05d2\u05de\u05d9\u05e9 \u05de\u05e8\u05d7\u05d5\u05e7), \u05d5\u05de\u05d0\u05de\u05e0\u05d9\u05dd \u05d0\u05ea\u05db\u05dd \u05d1\u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d4 \u05e2\u05dc \u05db\u05dc 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea, \u05ea\u05e4\u05d9\u05dc\u05d5\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea \u05e2\u05dd \u05ea\u05e2\u05ea\u05d9\u05e7 \u05e4\u05d5\u05e0\u05d8\u05d9 \u05d1-6 \u05e9\u05e4\u05d5\u05ea \u05d5\u05d1\u05d3\u05d9\u05e7\u05ea \u05d4\u05d2\u05d9\u05d9\u05d4 \u05d1-AI.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 6 \u05e2\u05d3 18 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d5\u05de\u05d5\u05e0\u05e2 \u05d3\u05d7\u05d9\u05d5\u05ea \u05d1\u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df", "tools": [{"label": "\ud83d\udd4d \u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05dc 700 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9\u05d5\u05ea \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df + 56 \u05e9\u05d9\u05e8\u05d9\u05dd \u05d5\u05de\u05d0\u05de\u05df AI ($149\u2013$249) \u2190", "url": "/he/pricing/?sku=bd_suite_life_249&lang=he", "kind": "paid"}, {"label": "\ud83e\udd1d \u05ea\u05d9\u05d0\u05d5\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 + \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05db\u05e8\u05d9\u05dd ($0 \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8) \u2190", "url": "/concierge-booking/?sku=concierge_couple_499&lang=he", "kind": "concierge"}, {"label": "\ud83c\udfb5 \u05d4\u05ea\u05e0\u05e1\u05d5\u05ea \u05d7\u05d9\u05e0\u05dd \u05d1-2 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u05d1\u05e7\u05e8\u05d9\u05d5\u05e7\u05d9 \u05d5-4 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u2190", "url": "/app/?module=songs-prayers&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 7 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05ea\u05d7\u05e7\u05d5\u05e8 \u05d6\u05d5\u05d2\u05d9 \u05e9\u05dc 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd", "shortTag": "\u05ea\u05d9\u05d1\u05d4 7 \u2022 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9", "icon": "\ud83d\udcf1", "title": "\u05e1\u05e0\u05db\u05e8\u05e0\u05d5 \u05ea\u05e9\u05d5\u05d1\u05d5\u05ea \u05e2\u05dd \u05d1\u05df/\u05d1\u05ea \u05d4\u05d6\u05d5\u05d2 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05e2\u05dc \u05db\u05dc 300 \u05d4\u05e9\u05d0\u05dc\u05d5\u05ea \u05dc\u05e4\u05e0\u05d9 \u05e9\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05de\u05e4\u05e8\u05d9\u05d3 \u05d1\u05d9\u05e0\u05d9\u05db\u05dd", "shortDesc": "\u05d1\u05db\u05dc \u05e9\u05e0\u05d4 \u05de-5 \u05e9\u05e0\u05d5\u05ea \u05d4\u05d4\u05dc\u05d9\u05da \u05d4\u05de\u05d3\u05d5\u05e8\u05d2, \u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05de\u05ea\u05d7\u05e7\u05e8\u05d9\u05dd \u05d0\u05ea\u05db\u05dd \u05d1\u05e9\u05e0\u05d9 \u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd. \u05d4\u05ea\u05d0\u05de\u05e0\u05d5 \u05d1\u05de\u05e2\u05e8\u05db\u05ea 300 \u05d4\u05e9\u05d0\u05dc\u05d5\u05ea \u05e9\u05dc\u05e0\u05d5 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05dc\u05d6\u05d9\u05d4\u05d5\u05d9 \u05e1\u05ea\u05d9\u05e8\u05d5\u05ea \u05d1\u05d6\u05de\u05df \u05d0\u05de\u05ea.", "desc": "\u05d1\u05db\u05dc \u05e9\u05e0\u05d4 \u05dc\u05d0\u05d5\u05e8\u05da \u05d4\u05d4\u05dc\u05d9\u05da \u05d4\u05de\u05d3\u05d5\u05e8\u05d2 (\u05e0\u05d5\u05d4\u05dc 5.2.0008 \u05dc\u05e0\u05e9\u05d5\u05d0\u05d9\u05dd \u05d5-5.2.0009 \u05dc\u05d9\u05d3\u05d5\u05e2\u05d9\u05dd \u05d1\u05e6\u05d9\u05d1\u05d5\u05e8), \u05e4\u05e7\u05d9\u05d3\u05d9 \u05e8\u05e9\u05d5\u05ea \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df \u05de\u05e4\u05e8\u05d9\u05d3\u05d9\u05dd \u05d1\u05d9\u05e0\u05da \u05dc\u05d1\u05d9\u05df \u05d1\u05df/\u05d1\u05ea \u05d6\u05d5\u05d2\u05da \u05dc\u05e9\u05e0\u05d9 \u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd \u05d5\u05e9\u05d5\u05d0\u05dc\u05d9\u05dd \u05e9\u05d0\u05dc\u05d5\u05ea \u05d0\u05d9\u05e9\u05d9\u05d5\u05ea \u05de\u05ea\u05d5\u05da \u05de\u05d0\u05d2\u05e8 \u05e9\u05dc 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1-10 \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d5\u05ea \u05d7\u05d9\u05d9 \u05d9\u05d5\u05de\u05d9\u05d5\u05dd (\u05d4\u05d9\u05db\u05e8\u05d5\u05ea, \u05de\u05d1\u05e0\u05d4 \u05d4\u05d3\u05d9\u05e8\u05d4, \u05de\u05d9 \u05de\u05e9\u05dc\u05dd \u05d7\u05e9\u05d1\u05d5\u05e0\u05d5\u05ea, \u05e9\u05d2\u05e8\u05ea \u05d1\u05d5\u05e7\u05e8, \u05de\u05e9\u05e4\u05d7\u05d4 \u05de\u05d5\u05e8\u05d7\u05d1\u05ea, \u05d7\u05d2\u05d9\u05dd, \u05db\u05e1\u05e4\u05d9\u05dd \u05d5\u05d9\u05dc\u05d3\u05d9\u05dd/\u05e1\u05e4\u05d7). \u05d4\u05e4\u05e7\u05d9\u05d3 \u05de\u05e9\u05d5\u05d5\u05d4 \u05d0\u05ea \u05e9\u05ea\u05d9 \u05d4\u05d2\u05e8\u05e1\u05d0\u05d5\u05ea \u05de\u05d9\u05dc\u05d4 \u05d1\u05de\u05d9\u05dc\u05d4 \u05dc\u05d0\u05d9\u05ea\u05d5\u05e8 \u05e1\u05ea\u05d9\u05e8\u05d5\u05ea.", "trapTitle": "\ud83d\udea9 \u05db\u05d9\u05e6\u05d3 \u05d6\u05d5\u05d2\u05d5\u05ea \u05d0\u05de\u05d9\u05ea\u05d9\u05d9\u05dd \u05d5\u05d0\u05d5\u05d4\u05d1\u05d9\u05dd \u05e0\u05db\u05e9\u05dc\u05d9\u05dd \u05d1\u05e8\u05d0\u05d9\u05d5\u05df \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd", "trapDesc": "\u05d2\u05dd \u05d6\u05d5\u05d2\u05d5\u05ea \u05d4\u05d7\u05d9\u05d9\u05dd \u05d9\u05d7\u05d3 \u05e9\u05e0\u05d9\u05dd \u05e1\u05d5\u05ea\u05e8\u05d9\u05dd \u05d6\u05d4 \u05d0\u05ea \u05d6\u05d4 \u05ea\u05d7\u05ea \u05dc\u05d7\u05e5 \u05e2\u05dc \u05e4\u05e8\u05d8\u05d9\u05dd \u05e7\u05d8\u05e0\u05d9\u05dd (\u05de\u05d4 \u05d0\u05db\u05dc\u05ea\u05dd \u05d1\u05e9\u05d9\u05e9\u05d9, \u05de\u05d9 \u05e9\u05d9\u05dc\u05dd \u05d0\u05e8\u05e0\u05d5\u05e0\u05d4, \u05d1\u05d0\u05d9\u05d6\u05d4 \u05e6\u05d3 \u05e9\u05dc \u05d4\u05de\u05d9\u05d8\u05d4 \u05db\u05dc \u05d0\u05d7\u05d3 \u05d9\u05e9\u05df \u05d0\u05d5 \u05de\u05ea\u05d9 \u05e4\u05d2\u05e9\u05ea\u05dd \u05d0\u05ea \u05d4\u05d4\u05d5\u05e8\u05d9\u05dd) \u2014 \u05d3\u05d1\u05e8 \u05d4\u05d2\u05d5\u05e8\u05e8 \u05d4\u05e7\u05e4\u05d0\u05ea \u05ea\u05d9\u05e7 \u05dc-6\u201312 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d0\u05d5 \u05d3\u05e8\u05d9\u05e9\u05ea \u05e2\u05e8\u05d1\u05d5\u05ea \u05d1\u05e0\u05e7\u05d0\u05d9\u05ea \u05e9\u05dc 30,000\u20aa.", "winTitle": "\u26a1 \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 \u05d7\u05d9 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05e2\u05dc \u05db\u05dc 300 \u05d4\u05e9\u05d0\u05dc\u05d5\u05ea (10 \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d5\u05ea + \u05de\u05e6\u05d1 \u05de\u05d1\u05d7\u05df 80 \u05e9\u05d0\u05dc\u05d5\u05ea)", "winDesc": "\u05d4\u05de\u05e2\u05e8\u05db\u05ea \u05e9\u05dc\u05e0\u05d5 \u05de\u05d7\u05d1\u05e8\u05ea \u05d0\u05ea \u05e9\u05e0\u05d9 \u05d4\u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05e9\u05dc\u05db\u05dd \u05d1\u05d6\u05de\u05df \u05d0\u05de\u05ea \u05de\u05d4\u05e1\u05e4\u05d4 \u05d1\u05d1\u05d9\u05ea: \u05db\u05dc \u05d0\u05d7\u05d3 \u05e2\u05d5\u05e0\u05d4 \u05d1\u05e9\u05e4\u05ea \u05d4\u05d0\u05dd \u05e9\u05dc\u05d5 \u05e2\u05dc 300 \u05d4\u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05d0\u05de\u05d9\u05ea\u05d9\u05d5\u05ea \u05e9\u05dc \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd, \u05d5\u05d4\u05de\u05e2\u05e8\u05db\u05ea \u05de\u05e1\u05de\u05e0\u05ea \u05de\u05d9\u05d3 \u05db\u05dc \u05d0\u05d9-\u05d4\u05ea\u05d0\u05de\u05d4 \u05dc\u05e4\u05e0\u05d9 \u05e9\u05ea\u05d2\u05d9\u05e2\u05d5 \u05dc\u05e4\u05e7\u05d9\u05d3.", "saves": "\u23f1\ufe0f \u05de\u05d5\u05e0\u05e2 \u05d4\u05e7\u05e4\u05d0\u05d5\u05ea \u05d7\u05e9\u05d3 \u05e9\u05dc 6\u201312 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d5\u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05e2\u05e8\u05d1\u05d5\u05ea \u05e9\u05dc \u05e2\u05e9\u05e8\u05d5\u05ea \u05d0\u05dc\u05e4\u05d9 \u05e9\u05e7\u05dc\u05d9\u05dd", "tools": [{"label": "\ud83d\udcf1 \u05e4\u05ea\u05d9\u05d7\u05ea \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05dc\u05db\u05dc \u05d4\u05e8\u05d0\u05d9\u05d5\u05e0\u05d5\u05ea ($75\u2013$229) \u2190", "url": "/he/pricing/?sku=couples_life_229&lang=he", "kind": "paid"}, {"label": "\ud83d\udc51 \u05e4\u05ea\u05d9\u05d7\u05ea \u05d7\u05d1\u05d9\u05dc\u05ea VIP \u05de\u05dc\u05d0\u05d4 \u05dc\u05d6\u05d5\u05d2\u05d5\u05ea + \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea AI \u05dc\u05ea\u05d9\u05e7 ($649) \u2190", "url": "/he/pricing/?sku=vip_couple_649&lang=he", "kind": "paid"}, {"label": "\ud83e\uddea \u05ea\u05e8\u05d2\u05d5\u05dc \u05d7\u05d9\u05e0\u05dd \u05e9\u05dc 4 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9 \u05d1\u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d4 \u2190", "url": "/app/?module=couples&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 8 \u05de\u05ea\u05d5\u05da 9 \u2022 8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d5\u05de\u05e4\u05e2\u05e0\u05d7 \u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea", "shortTag": "\u05ea\u05d9\u05d1\u05d4 8 \u2022 8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea", "icon": "\ud83d\udda8\ufe0f", "title": "\u05d4\u05d7\u05ea\u05de\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05e9\u05dc \u05db\u05dc 8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d5\u05e4\u05e2\u05e0\u05d5\u05d7 \u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd (\u05d4\u05d2\u05e0\u05d4 \u05de\u05e1\u05d2\u05d9\u05e8\u05ea \u05ea\u05d9\u05e7 \u05d1-30 \u05d9\u05d5\u05dd)", "shortDesc": "\u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d3\u05d5\u05d7\u05d9\u05dd \u05d8\u05e4\u05e1\u05d9\u05dd \u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea \u05d5\u05e1\u05d5\u05d2\u05e8\u05d9\u05dd \u05ea\u05d9\u05e7\u05d9\u05dd \u05ea\u05d5\u05da 30 \u05d9\u05d5\u05dd. \u05de\u05dc\u05d0\u05d5 \u05e4\u05e2\u05dd \u05d0\u05d7\u05ea \u05d1\u05e9\u05e4\u05ea\u05db\u05dd \u05d5\u05d4\u05d3\u05e4\u05d9\u05e1\u05d5 PDF \u05e8\u05e9\u05de\u05d9 \u05de\u05d5\u05d7\u05ea\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea (\u05d0\u05e9/1, \u05d0\u05e9/3, \u05d0\u05e9/6, \u05d0\u05e9/456, \u05de\u05e8/14).", "desc": "\u05e8\u05e9\u05d5\u05ea \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df \u05d5\u05d4\u05d2\u05d9\u05e8\u05d4 \u05de\u05d7\u05d9\u05d9\u05d1\u05ea \u05d4\u05d2\u05e9\u05ea \u05d8\u05e4\u05e1\u05d9\u05dd \u05de\u05de\u05e9\u05dc\u05ea\u05d9\u05d9\u05dd \u05e8\u05e9\u05de\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d1\u05dc\u05d1\u05d3 \u2014 \u05db\u05d5\u05dc\u05dc \u05ea\u05d9\u05e7 \u05d4\u05d4\u05dc\u05d9\u05da \u05d4\u05de\u05d3\u05d5\u05e8\u05d2 \u05d1\u05df 29 \u05d4\u05e2\u05de\u05d5\u05d3\u05d9\u05dd (\u05d0\u05e9/6), \u05d4\u05d0\u05e8\u05db\u05ea/\u05e9\u05d9\u05e0\u05d5\u05d9 \u05d0\u05e9\u05e8\u05d4 (\u05d0\u05e9/3), \u05d1\u05e7\u05e9\u05ea \u05db\u05e0\u05d9\u05e1\u05d4 (\u05d0\u05e9/1), \u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05ea\u05d5\u05da \u05d9\u05e9\u05e8\u05d0\u05dc (\u05d0\u05e9/456), \u05e8\u05d9\u05e9\u05d5\u05dd \u05de\u05e8\u05e9\u05dd (\u05de\u05e8/14\u05d0 \u05d5-\u05de\u05e8/14\u05d1), \u05e0\u05e1\u05e4\u05d7 \u05d0\u05f3 \u05d5\u05e7\u05d5\u05e8\u05d5\u05ea \u05d7\u05d9\u05d9\u05dd \u05d1\u05d9\u05d8\u05d7\u05d5\u05e0\u05d9\u05d9\u05dd. \u05d4\u05d2\u05e9\u05ea \u05d8\u05d5\u05e4\u05e1 \u05d7\u05dc\u05e7\u05d9 \u05d0\u05d5 \u05d0\u05d9-\u05d4\u05e9\u05dc\u05de\u05ea '\u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd' \u05ea\u05d5\u05da 30 \u05d9\u05d5\u05dd \u05de\u05d1\u05d9\u05d0\u05d9\u05dd \u05dc\u05e1\u05d2\u05d9\u05e8\u05d4 \u05de\u05e0\u05d4\u05dc\u05d9\u05ea \u05e9\u05dc \u05d4\u05ea\u05d9\u05e7.", "trapTitle": "\ud83d\udcc4 \u05d3\u05d7\u05d9\u05d9\u05ea \u05d8\u05e4\u05e1\u05d9\u05dd \u05d1\u05db\u05ea\u05d1 \u05d9\u05d3 \u05d5\u05e1\u05d2\u05d9\u05e8\u05ea \u05ea\u05d9\u05e7 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05dc\u05d0\u05d7\u05e8 30 \u05d9\u05d5\u05dd", "trapDesc": "\u05ea\u05e9\u05dc\u05d5\u05dd \u05e9\u05dc 15,000\u20aa\u201340,000\u20aa \u05dc\u05e2\u05d5\u05e8\u05db\u05d9 \u05d3\u05d9\u05df \u05e8\u05e7 \u05e2\u05d1\u05d5\u05e8 \u05de\u05d9\u05dc\u05d5\u05d9 \u05d8\u05e4\u05e1\u05d9\u05dd \u2014 \u05d0\u05d5 \u05e0\u05d9\u05e1\u05d9\u05d5\u05df \u05dc\u05de\u05dc\u05d0 \u05d8\u05e4\u05e1\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d1\u05db\u05ea\u05d1 \u05d9\u05d3 \u05de\u05d5\u05dc \u05d4\u05e4\u05e7\u05d9\u05d3 \u05d5\u05d0\u05d9-\u05d4\u05d1\u05e0\u05ea \u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05d4\u05de\u05e1\u05de\u05db\u05d9\u05dd \u2014 \u05de\u05d5\u05d1\u05d9\u05dc\u05d9\u05dd \u05dc\u05d0\u05d5\u05d1\u05d3\u05df \u05d4\u05ea\u05d5\u05e8 \u05d5\u05dc\u05d3\u05d7\u05d9\u05d9\u05d4 \u05e9\u05dc \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd.", "winTitle": "\u26a1 \u05de\u05d9\u05dc\u05d5\u05d9 \u05d1-6 \u05e9\u05e4\u05d5\u05ea \u2190 \u05d4\u05e4\u05e7\u05ea PDF \u05de\u05de\u05e9\u05dc\u05ea\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea + \u05de\u05d3\u05e8\u05d9\u05da \u05d7\u05ea\u05d9\u05de\u05d5\u05ea X \u05d0\u05d3\u05d5\u05dd", "winDesc": "\u05e2\u05e0\u05d5 \u05e2\u05dc \u05d4\u05e9\u05d3\u05d5\u05ea \u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea, \u05e2\u05d1\u05e8\u05d9\u05ea, \u05e6\u05e8\u05e4\u05ea\u05d9\u05ea, \u05e1\u05e4\u05e8\u05d3\u05d9\u05ea, \u05d2\u05e8\u05de\u05e0\u05d9\u05ea \u05d0\u05d5 \u05e8\u05d5\u05e1\u05d9\u05ea. \u05d4\u05de\u05e0\u05d5\u05e2 \u05e9\u05dc\u05e0\u05d5 \u05de\u05d8\u05d1\u05d9\u05e2 \u05d0\u05ea \u05d4\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05ea\u05e7\u05e0\u05d9\u05ea \u05d1\u05d3\u05d9\u05d5\u05e7 \u05de\u05d9\u05dc\u05d9\u05de\u05d8\u05e8\u05d9 \u05e2\u05dc \u05d4-PDF \u05d4\u05e8\u05e9\u05de\u05d9 \u05e9\u05dc \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd, \u05de\u05e4\u05d9\u05e7 \u05de\u05d3\u05e8\u05d9\u05da \u05d7\u05ea\u05d9\u05de\u05d5\u05ea \u05de\u05e1\u05d5\u05de\u05df \u05d1-X \u05d0\u05d3\u05d5\u05dd \u05d5\u05de\u05e4\u05e2\u05e0\u05d7 \u05db\u05dc \u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05e4\u05e7\u05d9\u05d3.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 15,000\u20aa\u201340,000\u20aa \u05d1\u05e9\u05db\u05e8 \u05d8\u05e8\u05d7\u05d4 \u05d5\u05de\u05d5\u05e0\u05e2 \u05e1\u05d2\u05d9\u05e8\u05ea \u05ea\u05d9\u05e7 \u05ea\u05d5\u05da 30 \u05d9\u05d5\u05dd", "tools": [{"label": "\ud83d\udda8\ufe0f \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e0\u05d5\u05e2 \u05db\u05dc 8 \u05d8\u05e4\u05e1\u05d9 \u05d4-PDF \u05d4\u05e8\u05e9\u05de\u05d9\u05d9\u05dd \u05e9\u05dc \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd ($89\u2013$149) \u2190", "url": "/he/pricing/?sku=forms_life_149&lang=he", "kind": "paid"}, {"label": "\u2696\ufe0f \u05ea\u05d9\u05d0\u05d5\u05dd \u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05e8\u05da \u05d3\u05d9\u05df \u05dc\u05d9\u05d5\u05dd \u05d4\u05ea\u05d5\u05e8 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_escort_649&lang=he", "kind": "concierge"}, {"label": "\ud83d\udccb \u05ea\u05e6\u05d5\u05d2\u05d4 \u05de\u05e7\u05d3\u05d9\u05de\u05d4 \u05d7\u05d9\u05e0\u05dd \u05e9\u05dc 8 \u05d4\u05d8\u05e4\u05e1\u05d9\u05dd \u05d5\u05de\u05e4\u05e2\u05e0\u05d7 \u05d3\u05e4\u05d9 \u05e4\u05e7\u05d9\u05d3 \u2190", "url": "/app/?module=forms&lang=he", "kind": "free"}]}, {"tag": "\u05ea\u05d9\u05d1\u05d4 9 \u05de\u05ea\u05d5\u05da 9 \u2022 \u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05d4\u05d9\u05e8\u05d4 \u05de\u05ea\u05d5\u05da \u05d9\u05e9\u05e8\u05d0\u05dc (\u05e9\u05d9\u05e0\u05d5\u05d9 \u05de\u05e2\u05de\u05d3) \u05de\u05d5\u05dc \u05d4\u05de\u05ea\u05e0\u05d4 \u05e9\u05dc \u05e9\u05e0\u05d4 \u05d1\u05e1\u05d5\u05db\u05e0\u05d5\u05ea", "shortTag": "\u05ea\u05d9\u05d1\u05d4 9 \u2022 \u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05d4\u05d9\u05e8\u05d4 \u05de\u05ea\u05d5\u05da \u05d9\u05e9\u05e8\u05d0\u05dc", "icon": "\ud83c\udfe2", "title": "\u05d3\u05dc\u05d2\u05d5 \u05e2\u05dc \u05d4\u05de\u05ea\u05e0\u05d4 \u05e9\u05dc 9\u201312 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05d1\u05e1\u05d5\u05db\u05e0\u05d5\u05ea \u05d4\u05d9\u05d4\u05d5\u05d3\u05d9\u05ea / \u05e0\u05e4\u05e9 \u05d1\u05e0\u05e4\u05e9: \u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05ea\u05d5\u05da \u05d9\u05e9\u05e8\u05d0\u05dc (\u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456)", "shortDesc": "\u05db\u05d9\u05e6\u05d3 \u05d6\u05db\u05d0\u05d9 \u05d7\u05d5\u05e7 \u05d4\u05e9\u05d1\u05d5\u05ea \u05d9\u05db\u05d5\u05dc\u05d9\u05dd \u05dc\u05d8\u05d5\u05e1 \u05d9\u05e9\u05d9\u05e8\u05d5\u05ea \u05dc\u05d9\u05e9\u05e8\u05d0\u05dc, \u05dc\u05d4\u05d2\u05d9\u05e9 \u05d1\u05e7\u05e9\u05ea \u05e9\u05d9\u05e0\u05d5\u05d9 \u05de\u05e2\u05de\u05d3 \u05dc\u05e2\u05d5\u05dc\u05d4 \u05d7\u05d3\u05e9 \u05d1\u05d0\u05e8\u05e5, \u05dc\u05e2\u05d1\u05d5\u05e8 \u05d1\u05d4\u05e6\u05dc\u05d7\u05d4 \u05d0\u05ea \u05d1\u05d3\u05d9\u05e7\u05ea \u05e0\u05ea\u05d9\u05d1 \u05d5\u05dc\u05d4\u05d1\u05d8\u05d9\u05d7 \u05e1\u05dc \u05e7\u05dc\u05d9\u05d8\u05d4 \u05de\u05dc\u05d0 \u05dc-24 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd.", "desc": "\u05de\u05d5\u05e2\u05de\u05d3\u05d9 \u05e2\u05dc\u05d9\u05d9\u05d4 \u05e8\u05d1\u05d9\u05dd \u05d1\u05d7\u05d5\u05f4\u05dc \u05e1\u05d1\u05d5\u05e8\u05d9\u05dd \u05e9\u05e2\u05dc\u05d9\u05d4\u05dd \u05dc\u05d4\u05de\u05ea\u05d9\u05df 9 \u05e2\u05d3 12 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd \u05dc\u05ea\u05d5\u05e8 \u05d1\u05e7\u05d5\u05e0\u05e1\u05d5\u05dc\u05d9\u05d4 \u05d0\u05d5 \u05d1\u05e1\u05d5\u05db\u05e0\u05d5\u05ea \u05d4\u05d9\u05d4\u05d5\u05d3\u05d9\u05ea \u05dc\u05e4\u05e0\u05d9 \u05d4\u05de\u05e2\u05d1\u05e8 \u05dc\u05d9\u05e9\u05e8\u05d0\u05dc. \u05e2\u05dc \u05e4\u05d9 \u05d7\u05d5\u05e7 \u05d4\u05e9\u05d1\u05d5\u05ea \u05d5\u05e0\u05d4\u05dc\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd, \u05d6\u05db\u05d0\u05d9\u05dd \u05d4\u05de\u05d2\u05d9\u05e2\u05d9\u05dd \u05dc\u05d9\u05e9\u05e8\u05d0\u05dc \u05e2\u05dd \u05ea\u05d9\u05e7 \u05de\u05dc\u05d0 \u05e9\u05dc 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05d1\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d5\u05d0\u05d9\u05e9\u05d5\u05e8 \u05d9\u05d4\u05d3\u05d5\u05ea \u05ea\u05e7\u05e0\u05d9 \u05dc\u05e4\u05d9 \u05e7\u05d5 \u05d0\u05d9\u05de\u05d4\u05d9 \u05e8\u05e9\u05d0\u05d9\u05dd \u05dc\u05d4\u05d2\u05d9\u05e9 \u05d1\u05e7\u05e9\u05ea '\u05e9\u05d9\u05e0\u05d5\u05d9 \u05de\u05e2\u05de\u05d3 \u05dc\u05e2\u05d5\u05dc\u05d4 \u05d7\u05d3\u05e9' \u05d9\u05e9\u05d9\u05e8\u05d5\u05ea \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05d9\u05e9\u05e8\u05d0\u05dc (\u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456).", "trapTitle": "\u23f3 \u05d4\u05de\u05ea\u05e0\u05d4 \u05e9\u05dc \u05e9\u05e0\u05d4 \u05d1\u05d7\u05d5\u05f4\u05dc \u05d5\u05e4\u05e1\u05d9\u05dc\u05ea \u05de\u05db\u05ea\u05d1\u05d9 \u05d9\u05d4\u05d3\u05d5\u05ea \u05d1\u05d1\u05d9\u05e7\u05d5\u05e8\u05ea \u05e0\u05ea\u05d9\u05d1", "trapDesc": "\u05d4\u05de\u05ea\u05e0\u05d4 \u05e9\u05dc \u05e9\u05e0\u05d4 \u05d1\u05d7\u05d5\u05f4\u05dc \u2014 \u05d0\u05d5 \u05d4\u05d2\u05e2\u05d4 \u05dc\u05d9\u05e9\u05e8\u05d0\u05dc \u05e2\u05dd \u05de\u05db\u05ea\u05d1 \u05d7\u05d1\u05e8\u05d5\u05ea \u05db\u05dc\u05dc\u05d9 \u05d1\u05d1\u05d9\u05ea \u05db\u05e0\u05e1\u05ea \u05e9\u05d0\u05d9\u05e0\u05d5 \u05e2\u05d5\u05de\u05d3 \u05d1\u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05d4\u05d1\u05d3\u05d9\u05e7\u05d4 \u05e9\u05dc '\u05e0\u05ea\u05d9\u05d1' \u05dc\u05d4\u05d5\u05db\u05d7\u05ea \u05d9\u05d4\u05d3\u05d5\u05ea \u05d0\u05d9\u05de\u05d4\u05d9\u05ea \u2014 \u05de\u05e9\u05d0\u05d9\u05e8\u05d5\u05ea \u05d0\u05ea\u05db\u05dd \u05dc\u05dc\u05d0 \u05ea\u05e2\u05d5\u05d3\u05ea \u05d6\u05d4\u05d5\u05ea \u05d5\u05dc\u05dc\u05d0 \u05d1\u05d9\u05d8\u05d5\u05d7 \u05e8\u05e4\u05d5\u05d0\u05d9.", "winTitle": "\u26a1 \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea AI \u05dc\u05ea\u05d9\u05e7 \u05d9\u05d4\u05d3\u05d5\u05ea (\u05e0\u05ea\u05d9\u05d1) + \u05d4\u05d7\u05ea\u05de\u05ea \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456 \u05d5\u05d4\u05d1\u05d8\u05d7\u05ea \u05e1\u05dc \u05e7\u05dc\u05d9\u05d8\u05d4", "winDesc": "\u05e1\u05d5\u05e8\u05e7 \u05d4-AI \u05e9\u05dc\u05e0\u05d5 \u05d1\u05d5\u05d3\u05e7 \u05d0\u05ea \u05de\u05db\u05ea\u05d1 \u05d4\u05e8\u05d1 \u05d5\u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05dc\u05d9\u05d3\u05d4/\u05db\u05ea\u05d5\u05d1\u05d4 \u05de\u05d5\u05dc \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05e0\u05ea\u05d9\u05d1 \u05e2\u05d5\u05d3 \u05dc\u05e4\u05e0\u05d9 \u05d4\u05d8\u05d9\u05e1\u05d4, \u05de\u05de\u05dc\u05d0 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05d0\u05ea \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456 \u05d5\u05e7\u05d5\u05e8\u05d5\u05ea \u05d4\u05d7\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea, \u05d5\u05de\u05dc\u05d5\u05d5\u05d4 \u05d0\u05ea\u05db\u05dd \u05e2\u05d3 \u05dc\u05e7\u05d1\u05dc\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05d4\u05d6\u05d4\u05d5\u05ea, \u05d1\u05d9\u05d8\u05d5\u05d7 \u05dc\u05d0\u05d5\u05de\u05d9 \u05d5\u05de\u05e2\u05e0\u05e7\u05d9 \u05e1\u05dc \u05d4\u05e7\u05dc\u05d9\u05d8\u05d4.", "saves": "\u23f1\ufe0f \u05d7\u05d5\u05e1\u05da 9\u201312 \u05d7\u05d5\u05d3\u05e9\u05d9 \u05d4\u05de\u05ea\u05e0\u05d4 \u05d1\u05d7\u05d5\u05f4\u05dc \u05d5\u05de\u05d2\u05df \u05e2\u05dc \u05d6\u05db\u05d0\u05d5\u05ea \u05e1\u05dc \u05d4\u05e7\u05dc\u05d9\u05d8\u05d4", "tools": [{"label": "\u2708\ufe0f \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e0\u05d5\u05e2 \u05d8\u05d5\u05e4\u05e1 \u05d0\u05e9/456 \u05dc\u05e2\u05dc\u05d9\u05d9\u05d4 + \u05e1\u05d5\u05e8\u05e7 \u05de\u05e1\u05de\u05db\u05d9 \u05e0\u05ea\u05d9\u05d1 ($89\u2013$149) \u2190", "url": "/he/pricing/?sku=forms_life_149&lang=he", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f \u05d7\u05d1\u05d9\u05dc\u05ea \u05de\u05d2\u05df \u05de\u05dc\u05d0\u05d4 \u05dc\u05db\u05dc \u05d4\u05d7\u05d9\u05d9\u05dd (\u05db\u05dc \u05d4\u05d8\u05e4\u05e1\u05d9\u05dd + \u05d4\u05de\u05d0\u05d2\u05e8\u05d9\u05dd + AI) ($399) \u2190", "url": "/he/pricing/?sku=suite_solo_life_399&lang=he", "kind": "paid"}, {"label": "\ud83d\udcdc \u05d4\u05d6\u05de\u05e0\u05ea \u05d7\u05d1\u05d9\u05dc\u05ea \u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05dc-4 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=he", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d4 1: \u05d2\u05d9\u05d5\u05e8, \u05d1\u05ea\u05d9 \u05d3\u05d9\u05df \u05e4\u05e8\u05d8\u05d9\u05d9\u05dd, \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05d5\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "sub": "\u05ea\u05d9\u05d1\u05d5\u05ea 1\u20133 \u2022 \u05de\u05d3\u05e8\u05d9\u05db\u05d9\u05dd \u05d7\u05d9\u05e0\u05dd"}, {"title": "\ud83c\udfdb\ufe0f \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d4 2: \u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05dc\u05ea\u05d9\u05d9\u05e8\u05d9\u05dd, \u05de\u05e1\u05dc\u05d5\u05dc \u05db\u05e4\u05d5\u05dc \u05d5\u05d4\u05db\u05e0\u05d4 \u05dc-700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df", "sub": "\u05ea\u05d9\u05d1\u05d5\u05ea 4\u20136 \u2022 \u05de\u05d3\u05e8\u05d9\u05db\u05d9\u05dd \u05d7\u05d9\u05e0\u05dd"}, {"title": "\ud83d\udcf1 \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d4 3: 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9, 8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d5\u05e2\u05dc\u05d9\u05d9\u05d4 \u05de\u05d4\u05d9\u05e8\u05d4 \u05d1\u05d0\u05e8\u05e5", "sub": "\u05ea\u05d9\u05d1\u05d5\u05ea 7\u20139 \u2022 \u05de\u05d3\u05e8\u05d9\u05db\u05d9\u05dd \u05d7\u05d9\u05e0\u05dd"}]}, "fr": {"tap": "VOIR \u2192", "toolsHeading": "\ud83d\udee0\ufe0f Outils & Services pour vous pr\u00e9parer face aux agents sur cette \u00e9tape :", "startBtn": "\ud83d\ude80 Commencer mon parcours \u2192", "trackerBtn": "\ud83d\udcca Ouvrir mon suivi \u2192", "nextBoxBtn": "Carte suivante \u2192", "boxes": [{"tag": "CARTE 1 SUR 9 \u2022 BATEI DIN ORTHODOXES PRIV\u00c9S (ISRA\u00cbL & DIASPORA)", "shortTag": "CARTE 1 \u2022 BATEI DIN PRIV\u00c9S", "icon": "\ud83d\udd4d", "title": "Batei Din Orthodoxes Priv\u00e9s (Gush Etzion, Bnei Brak, J\u00e9rusalem & Diaspora) : Statut Civil vs Mariage", "shortDesc": "Comment les conversions \u00e0 Gush Etzion, Bnei Brak (Rav Karelitz), Badatz J\u00e9rusalem, Chabad ou \u00e0 l'\u00e9tranger (Consistoire, RCA, Londres) fonctionnent pour l'Aliyah vs le Grand Rabbinat.", "desc": "Selon les arr\u00eats historiques Dahan et Ragchova de la Cour Supr\u00eame isra\u00e9lienne, les conversions effectu\u00e9es par des tribunaux orthodoxes ind\u00e9pendants reconnus en Isra\u00ebl \u2014 tels que Gush Etzion (Har Etzion), Bnei Brak (Beit Din du Rav Nissim Karelitz), les tribunaux Haredi de J\u00e9rusalem (Badatz / Edah HaChareidit), Modi'in Illit et Chabad \u2014 permettent d'obtenir la citoyennet\u00e9 (Loi du Retour / Teudat Zehut) au Minist\u00e8re de l'Int\u00e9rieur (PIBA) sans passer par Va'adat Charigim. Toutefois, le Grand Rabbinat d'\u00c9tat (Misrad HaDatot) applique sa propre liste de tribunaux reconnus (dont le Consistoire de Paris, le Beth Din de Londres et le RCA) pour l'enregistrement du mariage juif. Notre plateforme identifie exactement quel tribunal correspond \u00e0 votre visa et \u00e0 votre projet.", "trapTitle": "\ud83d\udea8 Le Pi\u00e8ge du Tribunal Non Reconnu pour le Mariage ou le Statut", "trapDesc": "Beaucoup de candidats \u00e9tudient 12 \u00e0 18 mois aupr\u00e8s d'un Beit Din priv\u00e9 ou \u00e9tranger sans savoir que le Grand Rabbinat refusera d'enregistrer leur mariage en Isra\u00ebl, ou se pr\u00e9sentent au PIBA sans dossier rabbinique conforme.", "winTitle": "\u26a1 Orientation Tribunal V\u00e9rifi\u00e9e + Suite 700 Questions & Placement de Rabbin", "winDesc": "Notre diagnostic vous oriente vers le tribunal d'\u00c9tat ou priv\u00e9 exact, vous met en relation avec un Rabbin accompagnateur (Rav Melaveh) reconnu, vous entra\u00eene sur les 700 questions du Beit Din et les 56 chants/pri\u00e8res de Chabbat, et remplit vos formulaires h\u00e9breux.", "saves": "\u23f1\ufe0f \u00c9conomise 12 \u00e0 24 mois et \u00e9vite les conversions non reconnues", "tools": [{"label": "\ud83d\udd4d D\u00e9bloquer la Suite 700 Questions Beit Din + 56 Chants ($149\u2013$249) \u2192", "url": "/fr/pricing/?sku=bd_suite_life_249&lang=fr", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f R\u00e9server un Rabbin Accompagnateur V\u00e9rifi\u00e9 (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=fr", "kind": "concierge"}, {"label": "\ud83c\udfa7 Tester gratuitement 4 cartes Beit Din & 2 chants de Chabbat \u2192", "url": "/app/?module=beit-din&lang=fr", "kind": "free"}]}, {"tag": "CARTE 2 SUR 9 \u2022 LA BOUCLE DE 2 ANS & LES 5 ACTES D'\u00c9TAT CIVIL", "shortTag": "CARTE 2 \u2022 LES 5 ACTES APOSTILL\u00c9S", "icon": "\u2708\ufe0f", "title": "Obtenir vos 5 Actes d'\u00c9tat Civil Apostill\u00e9s en Personne au Pays (vs l'Enfer des Commandes \u00e0 Distance)", "shortDesc": "Pourquoi commander actes de naissance, c\u00e9libat, divorce et casier judiciaire depuis Isra\u00ebl vous pi\u00e8ge dans la r\u00e8gle d'expiration de 180 jours \u2014 et comment notre auditeur IA v\u00e9rifie tout.", "desc": "Tout dossier d'Aliyah, de Visa Conjoint (Nohal 5.2.0008) ou de Giyur exige 5 documents originaux apostill\u00e9s : (1) Acte de naissance int\u00e9gral, (2) Certificat de c\u00e9libat / coutume, (3) Jugements de divorce/mariage, (4) Acte de changement de nom et (5) Casier judiciaire national. Les agents du PIBA appliquent une validit\u00e9 stricte de 180 jours : s'il manque une seule Apostille, vous recevez un avis de carence de 30 jours pendant que vos autres actes expirent.", "trapTitle": "\ud83d\udca5 Le Pi\u00e8ge de l'Expiration Tournante \u00e0 180 Jours", "trapDesc": "Commander des actes et Apostilles \u00e0 distance depuis Isra\u00ebl prend 3 \u00e0 5 mois. Lorsque le 5e document arrive enfin, le 1er a d\u00e9pass\u00e9 sa validit\u00e9 de 180 jours et est rejet\u00e9 au guichet.", "winTitle": "\u26a1 Audit IA Pr\u00e9-Rendez-Vous + Traduction Notari\u00e9e au Ruban Rouge", "winDesc": "Notre Coffre-Fort IA v\u00e9rifie chaque acte et Apostille selon les normes exactes du PIBA et suit votre compte \u00e0 rebours de 180 jours, tandis que nos notaires isra\u00e9liens produisent vos traductions officielles en h\u00e9breu au ruban rouge.", "saves": "\u23f1\ufe0f \u00c9conomise 1,5 \u00e0 2,5 ans et \u00e9vite les rejets de dossier au guichet", "tools": [{"label": "\ud83e\udd16 D\u00e9bloquer les 8 Formulaires PIBA & l'Auditeur IA 180 Jours ($89\u2013$149) \u2192", "url": "/fr/pricing/?sku=forms_life_149&lang=fr", "kind": "paid"}, {"label": "\ud83d\udcdc Commander le Pack Traduction Notari\u00e9e 4 Actes (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=fr", "kind": "concierge"}, {"label": "\ud83d\udd0d Ouvrir gratuitement le Coffre-Fort & Calculateur 180 Jours \u2192", "url": "/app/?module=docs&lang=fr", "kind": "free"}]}, {"tag": "CARTE 3 SUR 9 \u2022 CASIER JUDICIAIRE EN 3 VOLETS & LETTRE D'EXPLICATION", "shortTag": "CARTE 3 \u2022 CASIER & APOSTILLE 180J", "icon": "\ud83d\udee1\ufe0f", "title": "La Falaise du Casier Judiciaire National (Bulletin N\u00b03 / FBI / ACRO / RCMP) & Ant\u00e9c\u00e9dents Anciens", "shortDesc": "Comment Nativ et le PIBA contr\u00f4lent chaque pays habit\u00e9 >12 mois depuis l'\u00e2ge de 14 ans \u2014 et comment notre g\u00e9n\u00e9rateur de Michtav Hesber en h\u00e9breu prot\u00e8ge votre dossier.", "desc": "Les autorit\u00e9s isra\u00e9liennes (Nativ et PIBA) exigent un extrait de casier judiciaire national apostill\u00e9 de votre pays d'origine ET de chaque pays o\u00f9 vous avez r\u00e9sid\u00e9 plus de 12 mois depuis vos 14 ans. De plus, les relev\u00e9s biom\u00e9triques r\u00e9v\u00e8lent parfois d'anciennes proc\u00e9dures class\u00e9es ou effac\u00e9es.", "trapTitle": "\ud83d\udea8 Mauvais Niveau d'Apostille & Refus pour Omission involontaire", "trapDesc": "Pr\u00e9senter une Apostille non conforme ou cocher 'Aucun ant\u00e9c\u00e9dent' sur le formulaire Ash/456 alors qu'une ancienne mention appara\u00eet sur le relev\u00e9 entra\u00eene un refus imm\u00e9diat pour fausse d\u00e9claration.", "winTitle": "\u26a1 Liste de Contr\u00f4le par Pays + Lettre Juridique H\u00e9bra\u00efque (Michtav Hesber)", "winDesc": "Notre moteur g\u00e9n\u00e8re automatiquement votre lettre formelle d'explication et de r\u00e9habilitation en h\u00e9breu juridique (Michtav Hesber) et valide la conformit\u00e9 de vos Apostilles avant le d\u00e9p\u00f4t.", "saves": "\u23f1\ufe0f \u00c9vite les refus de s\u00e9curit\u00e9 et 6 mois de d\u00e9lais d'empreintes", "tools": [{"label": "\u2696\ufe0f D\u00e9bloquer le G\u00e9n\u00e9rateur Michtav Hesber & 8 Formulaires ($89\u2013$149) \u2192", "url": "/fr/pricing/?sku=forms_life_149&lang=fr", "kind": "paid"}, {"label": "\ud83d\udc51 D\u00e9bloquer le Bouclier Solo Complet \u00e0 Vie + Audit IA ($399) \u2192", "url": "/fr/pricing/?sku=suite_solo_life_399&lang=fr", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f R\u00e9server un Avocat Accompagnateur au Rendez-Vous (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=fr", "kind": "concierge"}]}, {"tag": "CARTE 4 SUR 9 \u2022 TOURISTE B/2 VERS GIYUR D'\u00c9TAT (VA'ADAT CHARIGIM)", "shortTag": "CARTE 4 \u2022 PERMIS VA'ADAT CHARIGIM", "icon": "\ud83c\udfdb\ufe0f", "title": "En Isra\u00ebl avec un Visa Touriste B/2 de 90 Jours ? R\u00e9ussir la Commission des Exceptions (Va'adat Charigim)", "shortDesc": "Les touristes ne peuvent pas int\u00e9grer le Giyur d'\u00c9tat sans l'accord \u00e9crit de Va'adat Charigim. Voyez comment notre moteur de requ\u00eate h\u00e9bra\u00efque et le formulaire Ash/1 b\u00e2tissent votre dossier.", "desc": "Un ressortissant \u00e9tranger en Isra\u00ebl sous visa touriste B/2 ne peut pas s'inscrire directement au Giyur d'\u00c9tat (Nativ). Il doit obtenir une autorisation sp\u00e9ciale de la Commission des Exceptions (Va'adat Charigim) en prouvant son int\u00e9gration communautaire, le parrainage d'un Rabbin reconnu, une famille d'accueil orthodoxe et un s\u00e9jour 100 % l\u00e9gal.", "trapTitle": "\ud83d\uded1 Demande Informelle en Anglais & Ordre de D\u00e9part sous 14 Jours", "trapDesc": "D\u00e9poser une lettre non structur\u00e9e en anglais ou laisser expirer son visa B/2 de 90 jours entra\u00eene un rejet imm\u00e9diat et une obligation de quitter Isra\u00ebl sous 14 jours.", "winTitle": "\u26a1 Formulaire Ash/1 Pr\u00e9-Rempli en H\u00e9breu + Journal d'Activit\u00e9 & Rabbin Parrain", "winDesc": "Notre moteur g\u00e9n\u00e8re votre formulaire officiel Ash/1 et votre requ\u00eate Va'adat Charigim en h\u00e9breu, notre Journal d'Activit\u00e9 documente vos Chabbats et cours pour g\u00e9n\u00e9rer vos lettres de recommandation, et notre conciergerie vous place aupr\u00e8s d'un Rabbin reconnu.", "saves": "\u23f1\ufe0f \u00c9conomise 6 \u00e0 12 mois et s\u00e9curise votre maintien l\u00e9gal en Isra\u00ebl", "tools": [{"label": "\ud83c\udfdb\ufe0f D\u00e9bloquer le Formulaire Ash/1 & Requ\u00eate Va'adat Charigim ($89\u2013$149) \u2192", "url": "/fr/pricing/?sku=forms_life_149&lang=fr", "kind": "paid"}, {"label": "\ud83d\udd4d R\u00e9server un Rabbin Accompagnateur V\u00e9rifi\u00e9 (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=fr", "kind": "concierge"}, {"label": "\ud83d\udcc5 Ouvrir gratuitement le Journal d'Activit\u00e9 & Lettres de R\u00e9f\u00e9rence \u2192", "url": "/app/?module=logger&lang=fr", "kind": "free"}]}, {"tag": "CARTE 5 SUR 9 \u2022 DOUBLE PARCOURS VISA CONJOINT + CONVERSION (SEC. \u05d2.10)", "shortTag": "CARTE 5 \u2022 DOUBLE PARCOURS CONJOINT + GIYUR", "icon": "\ud83d\udc6b", "title": "La Strat\u00e9gie Double Parcours : Visa Conjoint (Nohal 5.2.0008) & Conversion d'\u00c9tat en Parall\u00e8le", "shortDesc": "Pourquoi les couples mixtes avec un citoyen isra\u00e9lien doivent s\u00e9curiser le visa de travail B/1 par le dossier conjoint TOUT en pr\u00e9parant le Giyur \u2014 et comment la Suite VIP synchronise tout.", "desc": "En couple ou mari\u00e9(e) avec un(e) citoyen(ne) isra\u00e9lien(ne), lancer la proc\u00e9dure gradu\u00e9e de visa conjoint (Nohal 5.2.0008 ou 5.2.0009) vous octroie rapidement un visa B/1 avec permis de travail complet, tout en vous donnant le droit statutaire d'\u00e9tudier au Giyur d'\u00c9tat selon la Section \u05d2.10.", "trapTitle": "\u26a0\ufe0f Le Pi\u00e8ge des D\u00e9clarations Contradictoires entre PIBA et Rabbinat", "trapDesc": "D\u00e9poser des dossiers non coordonn\u00e9s entre le Minist\u00e8re de l'Int\u00e9rieur et le Beit Din retarde \u00e0 la fois votre permis de travail et votre conversion.", "winTitle": "\u26a1 Suite VIP Couple (Formulaire Ash/6 + Sync 300 Questions + 700 Questions Beit Din)", "winDesc": "Notre plateforme remplit votre dossier Ash/6 de 29 pages en h\u00e9breu, synchronise vos 2 t\u00e9l\u00e9phones sur les 300 questions d'entretien s\u00e9par\u00e9 du PIBA et pr\u00e9pare les deux partenaires aux 700 questions du Beit Din.", "saves": "\u23f1\ufe0f D\u00e9bloque le permis de travail 9 \u00e0 18 mois plus t\u00f4t tout en validant le Giyur", "tools": [{"label": "\ud83d\udc51 D\u00e9bloquer la Suite VIP Couple 2 T\u00e9l\u00e9phones \u00e0 Vie + Audit IA ($649) \u2192", "url": "/fr/pricing/?sku=vip_couple_649&lang=fr", "kind": "paid"}, {"label": "\ud83d\udcf1 D\u00e9bloquer la Sync 300 Questions Couple sur 2 T\u00e9l\u00e9phones ($75\u2013$229) \u2192", "url": "/fr/pricing/?sku=couples_life_229&lang=fr", "kind": "paid"}, {"label": "\ud83d\udc8d R\u00e9server le Pack Rabbin + Madrichat Kallah pour Couple (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=fr", "kind": "concierge"}]}, {"tag": "CARTE 6 SUR 9 \u2022 RABBIN, MADRICHAT KALLAH, 700 QUESTIONS & 56 CHANTS", "shortTag": "CARTE 6 \u2022 700 QUESTIONS & 56 CHANTS", "icon": "\ud83d\udcd6", "title": "Les Deux Partenaires Sont Interrog\u00e9s ! Rabbin V\u00e9rifi\u00e9, Madrichat Kallah, 700 Questions & 56 Chants", "shortDesc": "Pourquoi \u00e9tudier avec un enseignant non reconnu fait perdre un an, pourquoi les Dayanim vous font chanter le Kiddouch en direct, et comment notre simulateur 700 cartes + 56 chants vous pr\u00e9pare.", "desc": "M\u00eame si l'un des conjoints est citoyen isra\u00e9lien juif de naissance, le Beit Din exige que les DEUX partenaires \u00e9tudient avec un Rabbin reconnu, suivent le cours de puret\u00e9 familiale avec une Madrichat Kallah certifi\u00e9e et r\u00e9ussissent l'examen oral (700 questions + 56 chants de Chabbat, pri\u00e8res de Chaharit et Brachot chant\u00e9s \u00e0 voix haute devant les juges).", "trapTitle": "\ud83d\ude30 Enseignants Non Agr\u00e9\u00e9s & Blocage Vocal devant les Dayanim", "trapDesc": "H\u00e9siter lorsqu'un Dayan vous demande de chanter le Kiddouch, Havdalah ou Birkat HaMazon entra\u00eene un report automatique de 6 mois du tribunal.", "winTitle": "\u26a1 Simulateur 700 Cartes + Karaok\u00e9 56 Chants avec IA + Placement Rabbin/Madricha", "winDesc": "Nous vous pr\u00e9sentons \u00e0 nos Rabbins et Madrichot Kallah agr\u00e9\u00e9s et vous entra\u00eenons sur les 700 questions du Beit Din et les 56 chants liturgiques avec phon\u00e9tique fran\u00e7aise et notation vocale IA.", "saves": "\u23f1\ufe0f \u00c9conomise 6 \u00e0 18 mois et \u00e9vite tout ajournement au Beit Din", "tools": [{"label": "\ud83d\udd4d D\u00e9bloquer les 700 Cartes Beit Din + 56 Chants & IA ($149\u2013$249) \u2192", "url": "/fr/pricing/?sku=bd_suite_life_249&lang=fr", "kind": "paid"}, {"label": "\ud83e\udd1d R\u00e9server Rabbin + Madrichat Kallah V\u00e9rifi\u00e9s (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=fr", "kind": "concierge"}, {"label": "\ud83c\udfb5 Tester gratuitement 2 Chants Karaok\u00e9 & 4 Cartes Beit Din \u2192", "url": "/app/?module=songs-prayers&lang=fr", "kind": "free"}]}, {"tag": "CARTE 7 SUR 9 \u2022 INTERROGATOIRE COUPLE DE 300 QUESTIONS EN SALLES S\u00c9PAR\u00c9ES", "shortTag": "CARTE 7 \u2022 300 QUESTIONS COUPLE PIBA", "icon": "\ud83d\udcf1", "title": "Synchronisez-Vous sur 2 T\u00e9l\u00e9phones sur les 300 Questions Avant l'Entretien en Salles S\u00e9par\u00e9es", "shortDesc": "Chaque ann\u00e9e du processus gradu\u00e9 (Tahalich Medurag), les agents du PIBA vous interrogent dans deux pi\u00e8ces s\u00e9par\u00e9es. Entra\u00eenez-vous sur notre d\u00e9tecteur de contradictions de 300 questions.", "desc": "Chaque ann\u00e9e pendant 5 ans (Nohal 5.2.0008 / 5.2.0009), les inspecteurs du Minist\u00e8re de l'Int\u00e9rieur s\u00e9parent les conjoints dans deux bureaux pour poser jusqu'\u00e0 80 questions tir\u00e9es de notre banque de 300 questions r\u00e9parties en 10 cat\u00e9gories du quotidien (rencontre, appartement, factures, routine matinale, belle-famille, f\u00eates, finances, enfants). Les r\u00e9ponses sont compar\u00e9es mot \u00e0 mot.", "trapTitle": "\ud83d\udea9 Comment de Vrais Couples \u00c9chouent \u00e0 l'Entretien S\u00e9par\u00e9", "trapDesc": "Se contredire sous le stress sur de petits d\u00e9tails (qui a pay\u00e9 la facture d'\u00e9lectricit\u00e9, de quel c\u00f4t\u00e9 du lit vous dormez, le repas de vendredi dernier) d\u00e9clenche un gel de suspicion de 6 \u00e0 12 mois.", "winTitle": "\u26a1 Synchronisation Live sur 2 T\u00e9l\u00e9phones (300 Questions + Mode Examen 80 Questions)", "winDesc": "Connectez vos deux t\u00e9l\u00e9phones depuis votre canap\u00e9 : r\u00e9pondez chacun dans votre langue aux 300 questions officielles et voyez instantan\u00e9ment chaque divergence avant le jour J.", "saves": "\u23f1\ufe0f \u00c9vite les gels de dossier de 6 \u00e0 12 mois et les cautions de 30 000 \u20aa", "tools": [{"label": "\ud83d\udcf1 D\u00e9bloquer le Simulateur 300 Questions sur 2 T\u00e9l\u00e9phones ($75\u2013$229) \u2192", "url": "/fr/pricing/?sku=couples_life_229&lang=fr", "kind": "paid"}, {"label": "\ud83d\udc51 D\u00e9bloquer la Suite VIP Couple Compl\u00e8te + Audit IA ($649) \u2192", "url": "/fr/pricing/?sku=vip_couple_649&lang=fr", "kind": "paid"}, {"label": "\ud83e\uddea Tester gratuitement 4 Questions Couple en Salles S\u00e9par\u00e9es \u2192", "url": "/app/?module=couples&lang=fr", "kind": "free"}]}, {"tag": "CARTE 8 SUR 9 \u2022 8 FORMULAIRES H\u00c9BREUX PIBA & D\u00c9CODEUR DE FEUILLES D'AGENT", "shortTag": "CARTE 8 \u2022 8 FORMULAIRES PDF H\u00c9BREUX", "icon": "\ud83d\udda8\ufe0f", "title": "Remplissez en Fran\u00e7ais \u2192 Imprimez les 8 Formulaires Officiels PIBA en H\u00e9breu (Ash/1, Ash/3, Ash/6, Ash/456)", "shortDesc": "Les agents du PIBA rejettent les formulaires en anglais/fran\u00e7ais et ferment les dossiers sous 30 jours. Remplissez dans votre langue et t\u00e9l\u00e9chargez les PDF officiels tamponn\u00e9s en h\u00e9breu.", "desc": "Le Minist\u00e8re de l'Int\u00e9rieur exige ses 8 formulaires officiels remplis exclusivement en h\u00e9breu (dossier conjoint Ash/6 de 29 pages, Ash/3, Ash/1, Aliyah Ash/456, MR/14a, MR/14b, Nespach Alef, CV S\u00e9curit\u00e9). De plus, toute feuille de carence (Daf Drishat Mismachim) doit \u00eatre compl\u00e9t\u00e9e sous 30 jours sous peine de cl\u00f4ture administrative.", "trapTitle": "\ud83d\udcc4 Le Rejet des Formulaires Manuscrits & la Cl\u00f4ture sous 30 Jours", "trapDesc": "Payer 15 000 \u20aa \u00e0 40 000 \u20aa d'avocat juste pour remplir des PDF ou pr\u00e9senter un formulaire mal rempli au guichet vous fait perdre des mois d'attente.", "winTitle": "\u26a1 Tamponnage PDF H\u00e9breu Calibr\u00e9 au Pixel + Guide de Signature X Rouge", "winDesc": "Saisissez vos r\u00e9ponses en fran\u00e7ais : notre moteur g\u00e9n\u00e8re les PDF officiels en h\u00e9breu avec un Guide de Signature X Rouge indiquant o\u00f9 signer devant l'agent, et traduit instantan\u00e9ment toute feuille de demande du PIBA.", "saves": "\u23f1\ufe0f \u00c9conomise 15 000 \u20aa \u00e0 40 000 \u20aa de frais et bloque la cl\u00f4ture \u00e0 30 jours", "tools": [{"label": "\ud83d\udda8\ufe0f D\u00e9bloquer les 8 Formulaires PDF Officiels PIBA en H\u00e9breu ($89\u2013$149) \u2192", "url": "/fr/pricing/?sku=forms_life_149&lang=fr", "kind": "paid"}, {"label": "\u2696\ufe0f R\u00e9server un Avocat Accompagnateur au Guichet PIBA (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=fr", "kind": "concierge"}, {"label": "\ud83d\udccb Aper\u00e7u gratuit des 8 Formulaires & D\u00e9codeur de Feuille PIBA \u2192", "url": "/app/?module=forms&lang=fr", "kind": "free"}]}, {"tag": "CARTE 9 SUR 9 \u2022 ALIYAH RAPIDE EN ISRA\u00cbL (SHINUI MA'AMAD) VS AGENCE JUIVE", "shortTag": "CARTE 9 \u2022 ALIYAH RAPIDE EN ISRA\u00cbL", "icon": "\ud83c\udfe2", "title": "\u00c9vitez les 9\u201312 Mois d'Attente de l'Agence Juive : Faites votre Aliyah en Isra\u00ebl (Formulaire Ash/456)", "shortDesc": "Comment les candidats \u00e9ligibles \u00e0 la Loi du Retour d\u00e9posent leur changement de statut directement en Isra\u00ebl, r\u00e9ussissent l'audit Nativ et s\u00e9curisent le Sal Klita de 24 mois.", "desc": "Au lieu d'attendre 9 \u00e0 12 mois \u00e0 l'\u00e9tranger pour un entretien consulaire de l'Agence Juive, les candidats munis de leurs 5 actes apostill\u00e9s et d'une preuve de juda\u00eft\u00e9 maternelle conforme peuvent entrer en Isra\u00ebl et d\u00e9poser directement une demande d'Aliyah interne (Shinui Ma'amad \u2014 Formulaire Ash/456) aupr\u00e8s du PIBA.", "trapTitle": "\u23f3 L'Attente d'un An \u00e0 l'\u00c9tranger & le Rejet d'Attestation par Nativ", "trapDesc": "Arriver en Isra\u00ebl avec une simple attestation communautaire qui \u00e9choue au contr\u00f4le g\u00e9n\u00e9alogique de Nativ bloque votre Teudat Zehut et votre couverture sant\u00e9.", "winTitle": "\u26a1 Audit IA de Juda\u00eft\u00e9 Nativ + Formulaire Ash/456 & Protection du Sal Klita", "winDesc": "Notre auditeur IA valide vos preuves de lign\u00e9e maternelle selon les crit\u00e8res exacts de Nativ avant le d\u00e9part, g\u00e9n\u00e8re votre formulaire h\u00e9breu Ash/456 et prot\u00e8ge vos droits au Sal Klita pendant 24 mois.", "saves": "\u23f1\ufe0f \u00c9vite 9 \u00e0 12 mois d'attente consulaire et s\u00e9curise le Sal Klita", "tools": [{"label": "\u2708\ufe0f D\u00e9bloquer le Formulaire Ash/456 Aliyah & Auditeur IA ($89\u2013$149) \u2192", "url": "/fr/pricing/?sku=forms_life_149&lang=fr", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f D\u00e9bloquer le Bouclier Solo Complet \u00e0 Vie (Tous les Outils) ($399) \u2192", "url": "/fr/pricing/?sku=suite_solo_life_399&lang=fr", "kind": "paid"}, {"label": "\ud83d\udcdc Commander le Pack Traduction Notari\u00e9e 4 Actes (Devis $0) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=fr", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d CAT\u00c9GORIE 1 : CONVERSION, BATEI DIN PRIV\u00c9S & 5 ACTES APOSTILL\u00c9S", "sub": "Cartes 1\u20133 \u2022 Guides Gratuits"}, {"title": "\ud83c\udfdb\ufe0f CAT\u00c9GORIE 2 : VA'ADAT CHARIGIM, DOUBLE PARCOURS & 700 QUESTIONS BEIT DIN", "sub": "Cartes 4\u20136 \u2022 Guides Gratuits"}, {"title": "\ud83d\udcf1 CAT\u00c9GORIE 3 : 300 QUESTIONS COUPLE, 8 FORMULAIRES PIBA & ALIYAH EN ISRA\u00cbL", "sub": "Cartes 7\u20139 \u2022 Guides Gratuits"}]}, "es": {"tap": "VER \u2192", "toolsHeading": "\ud83d\udee0\ufe0f Herramientas y Servicios para prepararle al 100% ante los funcionarios en este paso:", "startBtn": "\ud83d\ude80 Empezar mi ruta \u2192", "trackerBtn": "\ud83d\udcca Abrir mi rastreador \u2192", "nextBoxBtn": "Siguiente \u2192", "boxes": [{"tag": "CAJA 1 DE 9 \u2022 BATEI DIN ORTODOXOS PRIVADOS (ISRAEL Y DI\u00c1SPORA)", "shortTag": "CAJA 1 \u2022 BATEI DIN PRIVADOS", "icon": "\ud83d\udd4d", "title": "Batei Din Ortodoxos Privados (Gush Etzion, Bnei Brak, Jerusal\u00e9n y Exterior): Residencia vs Matrimonio", "shortDesc": "C\u00f3mo funcionan las conversiones en Gush Etzion, Bnei Brak (Rav Karelitz), Badatz Jerusal\u00e9n, Jabad o tribunales del exterior (RCA, Londres, Consistoire) para Aliy\u00e1 vs el Gran Rabinato.", "desc": "Bajo los fallos Dahan y Ragchova de la Corte Suprema de Israel, las conversiones realizadas en tribunales ortodoxos independientes reconocidos dentro de Israel \u2014como Gush Etzion (Har Etzion), Bnei Brak (Beit Din del Rav Nissim Karelitz), tribunales Haredi de Jerusal\u00e9n (Badatz / Edah HaChareidit), Modi'in Illit y Jabad\u2014 pueden otorgar derecho a ciudadan\u00eda (Ley del Retorno / Teudat Zehut) en Misrad HaPanim sin permiso previo de Va'adat Charigim. Sin embargo, el Gran Rabinato Estatal (Misrad HaDatot) mantiene su propia lista de tribunales reconocidos para registrar matrimonios jud\u00edos en Israel. Nuestra plataforma define exactamente qu\u00e9 tribunal se ajusta a su visa y objetivo familiar.", "trapTitle": "\ud83d\udea8 La Trampa del Tribunal No Reconocido para Matrimonio o Estatus", "trapDesc": "Muchos candidatos estudian 12\u201318 meses en un Beit Din privado o extranjero sin saber que el Gran Rabinato no registrar\u00e1 su boda en Israel, o llegan a PIBA sin un expediente rab\u00ednico v\u00e1lido.", "winTitle": "\u26a1 Ruta de Tribunal Verificada + Suite 700 Preguntas y Rabino Patrocinador", "winDesc": "Nuestro diagn\u00f3stico le asigna el tribunal estatal o privado exacto, lo conecta con un Rabino Patrocinador (Rav Melaveh) reconocido, lo entrena en las 700 preguntas del Beit Din y 56 cantos de Shabat, y completa sus formularios hebreos.", "saves": "\u23f1\ufe0f Ahorra 12 a 24 meses y evita conversiones no reconocidas", "tools": [{"label": "\ud83d\udd4d Desbloquear Suite 700 Preguntas Beit Din + 56 Cantos ($149\u2013$249) \u2192", "url": "/es/pricing/?sku=bd_suite_life_249&lang=es", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f Reservar Rabino Patrocinador Verificado (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=es", "kind": "concierge"}, {"label": "\ud83c\udfa7 Probar gratis 4 tarjetas Beit Din y 2 cantos de Shabat \u2192", "url": "/app/?module=beit-din&lang=es", "kind": "free"}]}, {"tag": "CAJA 2 DE 9 \u2022 EL BUCLE DE 2 A\u00d1OS Y LOS 5 DOCUMENTOS CIVILES", "shortTag": "CAJA 2 \u2022 LOS 5 DOCS APOSTILLADOS", "icon": "\u2708\ufe0f", "title": "El Movimiento Maestro: Obtener los 5 Documentos Civiles Apostillados en Persona (vs Pedidos Remotos)", "shortDesc": "Por qu\u00e9 pedir actas de nacimiento, solter\u00eda, divorcio y antecedentes desde Israel lo atrapa en el vencimiento de 180 d\u00edas \u2014 y c\u00f3mo nuestro auditor IA revisa su expediente antes de la cita.", "desc": "Todo expediente de Aliy\u00e1, Visa de Pareja (Nohal 5.2.0008) o Guiur exige 5 documentos originales apostillados: (1) Partida de nacimiento literal, (2) Certificado de solter\u00eda/estado civil, (3) Sentencias de divorcio/matrimonio, (4) Cambio de nombre y (5) Antecedentes penales federales/nacionales. Los funcionarios de PIBA aplican un reloj estricto de 180 d\u00edas: si falta una sola Apostilla, le dan 30 d\u00edas para subsanar mientras el resto de sus documentos caduca.", "trapTitle": "\ud83d\udca5 La Trampa del Vencimiento Rotativo de 180 D\u00edas", "trapDesc": "Pedir documentos y Apostillas a distancia desde Israel tarda de 3 a 5 meses. Cuando llega el quinto documento, el primero ya super\u00f3 los 180 d\u00edas de validez y el funcionario lo rechaza.", "winTitle": "\u26a1 Auditor\u00eda IA Previa a la Cita + Traducci\u00f3n Notarial con Cinta Roja", "winDesc": "Nuestra B\u00f3veda IA inspecciona cada certificado y Apostilla seg\u00fan las normas exactas de PIBA y controla su reloj de 180 d\u00edas, mientras nuestro equipo notarial emite traducciones oficiales al hebreo con cinta roja.", "saves": "\u23f1\ufe0f Ahorra 1.5 a 2.5 a\u00f1os y miles de d\u00f3lares en env\u00edos y rechazos", "tools": [{"label": "\ud83e\udd16 Desbloquear 8 Formularios PIBA y Auditor IA de 180 D\u00edas ($89\u2013$149) \u2192", "url": "/es/pricing/?sku=forms_life_149&lang=es", "kind": "paid"}, {"label": "\ud83d\udcdc Reservar Paquete de Traducci\u00f3n Notarial 4 Docs (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=es", "kind": "concierge"}, {"label": "\ud83d\udd0d Abrir gratis la B\u00f3veda de Documentos y Calculadora de 180 D\u00edas \u2192", "url": "/app/?module=docs&lang=es", "kind": "free"}]}, {"tag": "CAJA 3 DE 9 \u2022 ANTECEDENTES PENALES EN 3 NIVELES Y CARTA DE EXPLICACI\u00d3N", "shortTag": "CAJA 3 \u2022 ANTECEDENTES Y APOSTILLA", "icon": "\ud83d\udee1\ufe0f", "title": "El Acantilado de Antecedentes Penales (FBI / ACRO / RCMP / Federal) y Arrestos Antiguos", "shortDesc": "C\u00f3mo Nativ y PIBA auditan certificados nacionales con huellas de cada pa\u00eds habitado >12 meses desde los 14 a\u00f1os \u2014 y c\u00f3mo nuestro generador de Michtav Hesber en hebreo protege su caso.", "desc": "Las autoridades israel\u00edes (Nativ y PIBA) no aceptan certificados policiales municipales. Exigen antecedentes penales nacionales/federales apostillados de su pa\u00eds de origen Y de cada pa\u00eds donde haya residido m\u00e1s de 12 meses desde los 14 a\u00f1os. Adem\u00e1s, los reportes biom\u00e9tricos suelen mostrar arrestos antiguos archivados o borrados.", "trapTitle": "\ud83d\udea8 Apostilla de Nivel Incorrecto y Rechazo por Omisi\u00f3n", "trapDesc": "Presentar una Apostilla estatal en un reporte federal o marcar 'Sin antecedentes' en el formulario Ash/456 cuando aparece una detenci\u00f3n antigua provoca una denegaci\u00f3n inmediata por ocultamiento.", "winTitle": "\u26a1 Gu\u00eda Exacta por Pa\u00eds + Carta Legal en Hebreo (Michtav Hesber)", "winDesc": "Nuestro motor genera autom\u00e1ticamente su Carta Formal de Explicaci\u00f3n y Rehabilitaci\u00f3n en hebreo jur\u00eddico (Michtav Hesber) y verifica sus Apostillas antes de presentar el expediente.", "saves": "\u23f1\ufe0f Evita rechazos de seguridad y 6 meses de demoras por nuevas huellas", "tools": [{"label": "\u2696\ufe0f Desbloquear Generador Michtav Hesber y 8 Formularios ($89\u2013$149) \u2192", "url": "/es/pricing/?sku=forms_life_149&lang=es", "kind": "paid"}, {"label": "\ud83d\udc51 Desbloquear Escudo Solo Completo de por Vida + Auditor\u00eda IA ($399) \u2192", "url": "/es/pricing/?sku=suite_solo_life_399&lang=es", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f Reservar Abogado Acompa\u00f1ante para el D\u00eda de la Cita (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=es", "kind": "concierge"}]}, {"tag": "CAJA 4 DE 9 \u2022 TURISTA B/2 A GUIUR ESTATAL (VA'ADAT CHARIGIM)", "shortTag": "CAJA 4 \u2022 PERMISO VA'ADAT CHARIGIM", "icon": "\ud83c\udfdb\ufe0f", "title": "\u00bfEn Israel con Visa de Turista B/2 de 90 D\u00edas? C\u00f3mo Superar el Comit\u00e9 de Excepciones (Va'adat Charigim)", "shortDesc": "Los turistas no pueden entrar al Guiur Estatal sin permiso escrito de Va'adat Charigim. Vea c\u00f3mo nuestro motor de petici\u00f3n en hebreo y el formulario Ash/1 arman un expediente s\u00f3lido.", "desc": "Un extranjero en Israel con visa de turista B/2 no puede inscribirse directamente en la Autoridad Estatal de Conversi\u00f3n (Nativ). Primero debe obtener autorizaci\u00f3n del Comit\u00e9 de Excepciones (Va'adat Charigim) demostrando ra\u00edces comunitarias, un Rabino Patrocinador reconocido, familia anfitriona ortodoxa y estad\u00eda 100% legal.", "trapTitle": "\ud83d\uded1 Solicitud Informal en Ingl\u00e9s y Orden de Salida en 14 D\u00edas", "trapDesc": "Presentar una carta improvisada en ingl\u00e9s o dejar vencer los 90 d\u00edas de su visa B/2 resulta en un rechazo inmediato y una orden de abandonar Israel en 14 d\u00edas.", "winTitle": "\u26a1 Formulario Ash/1 Sellado en Hebreo + Registro de Actividad y Rabino Patrocinador", "winDesc": "Nuestro motor estampa su formulario oficial Ash/1 y su petici\u00f3n a Va'adat Charigim en hebreo, nuestro Registro de Actividad documenta sus Shabatot y clases para generar cartas de recomendaci\u00f3n, y nuestro equipo le asigna un Rabino reconocido.", "saves": "\u23f1\ufe0f Ahorra 6 a 12 meses y protege su estad\u00eda legal en Israel", "tools": [{"label": "\ud83c\udfdb\ufe0f Desbloquear Formulario Ash/1 y Petici\u00f3n Va'adat Charigim ($89\u2013$149) \u2192", "url": "/es/pricing/?sku=forms_life_149&lang=es", "kind": "paid"}, {"label": "\ud83d\udd4d Reservar Rabino Patrocinador Verificado (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=es", "kind": "concierge"}, {"label": "\ud83d\udcc5 Abrir gratis el Registro de Actividad para Cartas de Rabino \u2192", "url": "/app/?module=logger&lang=es", "kind": "free"}]}, {"tag": "CAJA 5 DE 9 \u2022 DOBLE V\u00cdA: VISA DE PAREJA (5.2.0008) + CONVERSI\u00d3N (SEC. \u05d2.10)", "shortTag": "CAJA 5 \u2022 DOBLE V\u00cdA PAREJA + GUIUR", "icon": "\ud83d\udc6b", "title": "La Estrategia de Doble V\u00eda: Residencia por Pareja (Nohal 5.2.0008) y Conversi\u00f3n Simult\u00e1nea", "shortDesc": "Por qu\u00e9 las parejas con un ciudadano israel\u00ed deben asegurar primero la visa de trabajo B/1 mediante el proceso gradual MIENTRAS preparan la conversi\u00f3n \u2014 y c\u00f3mo la Suite VIP coordina ambos.", "desc": "Si est\u00e1 casado(a) o en pareja estable con un(a) ciudadano(a) israel\u00ed y desea convertirse, iniciar el Proceso Gradual de Pareja (Nohal 5.2.0008 o 5.2.0009) le otorga r\u00e1pidamente una visa B/1 con permiso de trabajo legal, lo que le habilita autom\u00e1ticamente para estudiar en el Guiur Estatal bajo la Secci\u00f3n \u05d2.10.", "trapTitle": "\u26a0\ufe0f El Cuello de Botella de V\u00eda \u00danica y Declaraciones Incoherentes", "trapDesc": "Presentar declaraciones no coordinadas entre Misrad HaPanim y el Beit Din retrasa tanto su permiso de trabajo como su conversi\u00f3n.", "winTitle": "\u26a1 Suite VIP Parejas (Formulario Ash/6 + Sync 300 Preguntas + 700 Preguntas Beit Din)", "winDesc": "Nuestra plataforma completa su expediente Ash/6 de 29 p\u00e1ginas en hebreo, sincroniza sus 2 tel\u00e9fonos en las 300 preguntas de entrevista en salas separadas de PIBA y prepara a ambos para las 700 preguntas del Beit Din.", "saves": "\u23f1\ufe0f Obtiene permiso de trabajo 9 a 18 meses antes mientras completa el Guiur", "tools": [{"label": "\ud83d\udc51 Desbloquear Suite VIP Parejas 2 Tel\u00e9fonos de por Vida + IA ($649) \u2192", "url": "/es/pricing/?sku=vip_couple_649&lang=es", "kind": "paid"}, {"label": "\ud83d\udcf1 Desbloquear Sync de 300 Preguntas de Pareja en 2 Tel\u00e9fonos ($75\u2013$229) \u2192", "url": "/es/pricing/?sku=couples_life_229&lang=es", "kind": "paid"}, {"label": "\ud83d\udc8d Reservar Paquete Rabino + Madrichat Kallah para Pareja ($0 Hoy) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=es", "kind": "concierge"}]}, {"tag": "CAJA 6 DE 9 \u2022 RABINO, MADRICHAT KALLAH, 700 PREGUNTAS Y 56 CANTOS", "shortTag": "CAJA 6 \u2022 700 PREGUNTAS Y 56 CANTOS", "icon": "\ud83d\udcd6", "title": "\u00a1Ambos Miembros de la Pareja Son Evaluados! Rabino Verificado, Madrichat Kallah, 700 Preguntas y 56 Cantos", "shortDesc": "Por qu\u00e9 estudiar con un maestro no reconocido desperdicia un a\u00f1o, por qu\u00e9 los Dayanim le piden cantar Kidush y Brajot en vivo, y c\u00f3mo nuestro simulador de 700 tarjetas + 56 cantos lo prepara.", "desc": "Incluso cuando uno de los c\u00f3nyuges es ciudadano israel\u00ed jud\u00edo de nacimiento, el Beit Din exige que AMBOS estudien con un Rabino Patrocinador reconocido, completen el curso de pureza familiar con una Madrichat Kallah certificada y aprueben el examen oral (700 preguntas del tribunal + 56 cantos de Shabat, rezos de Shajarit y Brajot cantados en vivo frente a los jueces).", "trapTitle": "\ud83d\ude30 Cursos No Reconocidos y Bloqueo al Cantar Kidush frente a los Jueces", "trapDesc": "Quedarse en blanco cuando un Dayan le pide entonar el Kidush, Havdal\u00e1 o Birkat HaMaz\u00f3n provoca un aplazamiento autom\u00e1tico de 6 meses.", "winTitle": "\u26a1 Simulador de 700 Tarjetas + Karaoke de 56 Cantos con IA + Asignaci\u00f3n de Rabino", "winDesc": "Lo conectamos con nuestros Rabinos y Madrijot Kal\u00e1 reconocidos en todo Israel y lo entrenamos en las 700 preguntas del Beit Din y los 56 cantos/rezos con fon\u00e9tica en espa\u00f1ol y evaluador de pronunciaci\u00f3n IA.", "saves": "\u23f1\ufe0f Ahorra 6 a 18 meses y elimina aplazamientos en el Beit Din", "tools": [{"label": "\ud83d\udd4d Desbloquear las 700 Tarjetas Beit Din + 56 Cantos con IA ($149\u2013$249) \u2192", "url": "/es/pricing/?sku=bd_suite_life_249&lang=es", "kind": "paid"}, {"label": "\ud83e\udd1d Reservar Rabino + Madrichat Kallah Verificados (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=es", "kind": "concierge"}, {"label": "\ud83c\udfb5 Probar gratis 2 Cantos en Karaoke y 4 Tarjetas Beit Din \u2192", "url": "/app/?module=songs-prayers&lang=es", "kind": "free"}]}, {"tag": "CAJA 7 DE 9 \u2022 INTERROGATORIO DE PAREJA DE 300 PREGUNTAS EN SALAS SEPARADAS", "shortTag": "CAJA 7 \u2022 300 PREGUNTAS DE PAREJA", "icon": "\ud83d\udcf1", "title": "Sincron\u00edcese con su Pareja en 2 Tel\u00e9fonos en las 300 Preguntas Antes de la Entrevista en Salas Separadas", "shortDesc": "Cada a\u00f1o del Proceso Gradual de Pareja (Tahalich Medurag), los funcionarios de PIBA los interrogan en dos salas separadas. Entrene con nuestro detector de contradicciones de 300 preguntas.", "desc": "Cada a\u00f1o durante los 5 a\u00f1os del Proceso Gradual de Pareja (Nohal 5.2.0008 / 5.2.0009), los inspectores de Misrad HaPanim separan a la pareja en dos oficinas distintas para hacerles preguntas \u00edntimas de nuestra base de 300 preguntas en 10 categor\u00edas de la vida diaria (c\u00f3mo se conocieron, distribuci\u00f3n de la casa, qui\u00e9n paga las facturas, rutina matutina, suegros, fiestas, finanzas e hijos). El funcionario compara ambas respuestas palabra por palabra.", "trapTitle": "\ud83d\udea9 C\u00f3mo Parejas Reales Reprueban la Entrevista en Salas Separadas", "trapDesc": "Contradecirse bajo presi\u00f3n en detalles cotidianos (qui\u00e9n pag\u00f3 la electricidad, de qu\u00e9 lado de la cama duerme cada uno, qu\u00e9 cenaron el viernes pasado) dispara una congelaci\u00f3n por sospecha de 6 a 12 meses.", "winTitle": "\u26a1 Sincronizaci\u00f3n en Vivo en 2 Tel\u00e9fonos (300 Preguntas + Modo Examen de 80 Preguntas)", "winDesc": "Vincule dos tel\u00e9fonos desde su sof\u00e1: respondan cada uno en su idioma a las 300 preguntas reales de Misrad HaPanim y detecten al instante cualquier discrepancia antes de su cita.", "saves": "\u23f1\ufe0f Evita congelaciones de 6 a 12 meses y fianzas bancarias de 30,000 \u20aa", "tools": [{"label": "\ud83d\udcf1 Desbloquear Simulador de 300 Preguntas en 2 Tel\u00e9fonos ($75\u2013$229) \u2192", "url": "/es/pricing/?sku=couples_life_229&lang=es", "kind": "paid"}, {"label": "\ud83d\udc51 Desbloquear Suite VIP Parejas Completa + Auditor\u00eda IA ($649) \u2192", "url": "/es/pricing/?sku=vip_couple_649&lang=es", "kind": "paid"}, {"label": "\ud83e\uddea Probar gratis 4 Preguntas de Pareja en Salas Separadas \u2192", "url": "/app/?module=couples&lang=es", "kind": "free"}]}, {"tag": "CAJA 8 DE 9 \u2022 8 FORMULARIOS OFICIALES PIBA EN HEBREO Y DECODIFICADOR DE CARTAS", "shortTag": "CAJA 8 \u2022 8 FORMULARIOS PDF HEBREOS", "icon": "\ud83d\udda8\ufe0f", "title": "Complete en Espa\u00f1ol \u2192 Imprima los 8 Formularios Oficiales PIBA en Hebreo (Ash/1, Ash/3, Ash/6, Ash/456)", "shortDesc": "Los funcionarios de PIBA rechazan formularios en ingl\u00e9s/espa\u00f1ol y cierran expedientes a los 30 d\u00edas. Complete en su idioma y descargue los PDF oficiales estampados en hebreo.", "desc": "El Ministerio del Interior exige sus 8 formularios oficiales completados exclusivamente en hebreo (expediente de pareja Ash/6 de 29 p\u00e1ginas, Ash/3, Ash/1, Aliy\u00e1 Ash/456, MR/14a, MR/14b, Nespach Alef, CV de Seguridad). Adem\u00e1s, cualquier hoja de requerimiento (Daf Drishat Mismachim) debe responderse en 30 d\u00edas para evitar el cierre del expediente.", "trapTitle": "\ud83d\udcc4 Rechazo de Formularios a Mano y Cierre Administrativo a los 30 D\u00edas", "trapDesc": "Pagar 15,000 \u20aa\u201340,000 \u20aa a abogados solo por llenar formularios o intentar escribir en hebreo a mano en la ventanilla provoca rechazos inmediatos y p\u00e9rdida de citas.", "winTitle": "\u26a1 Estampado PDF Hebreo Calibrado al P\u00edxel + Gu\u00eda de Firma con X Roja", "winDesc": "Complete los campos en espa\u00f1ol: nuestro motor estampa los PDF oficiales en hebreo con una Gu\u00eda de Firma X Roja que muestra d\u00f3nde firmar frente al funcionario, y traduce cualquier hoja de requerimiento de PIBA.", "saves": "\u23f1\ufe0f Ahorra 15,000 \u20aa\u201340,000 \u20aa en honorarios y evita cierres a los 30 d\u00edas", "tools": [{"label": "\ud83d\udda8\ufe0f Desbloquear los 8 Formularios PDF Oficiales PIBA en Hebreo ($89\u2013$149) \u2192", "url": "/es/pricing/?sku=forms_life_149&lang=es", "kind": "paid"}, {"label": "\u2696\ufe0f Reservar Abogado Acompa\u00f1ante para Cita en PIBA (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=es", "kind": "concierge"}, {"label": "\ud83d\udccb Vista previa gratis de los 8 Formularios y Decodificador PIBA \u2192", "url": "/app/?module=forms&lang=es", "kind": "free"}]}, {"tag": "CAJA 9 DE 9 \u2022 ALIY\u00c1 R\u00c1PIDA EN ISRAEL (SHINUI MA'AMAD) VS AGENCIA JUD\u00cdA", "shortTag": "CAJA 9 \u2022 ALIY\u00c1 R\u00c1PIDA EN ISRAEL", "icon": "\ud83c\udfe2", "title": "Evite la Espera de 9\u201312 Meses en la Agencia Jud\u00eda: Tramite su Aliy\u00e1 Dentro de Israel (Formulario Ash/456)", "shortDesc": "C\u00f3mo los solicitantes elegibles bajo la Ley del Retorno viajan directamente a Israel, tramitan Shinui Ma'amad en el pa\u00eds, superan la auditor\u00eda de Nativ y aseguran su Sal Klita de 24 meses.", "desc": "En lugar de esperar 9 a 12 meses en el extranjero por una entrevista consular de la Agencia Jud\u00eda (JAFI), quienes viajan con sus 5 documentos civiles apostillados y una prueba de juda\u00edsmo materno conforme pueden presentar su solicitud de Aliy\u00e1 interna (Shinui Ma'amad \u2014 Formulario Ash/456) directamente ante Misrad HaPanim en Israel.", "trapTitle": "\u23f3 Un A\u00f1o de Espera en el Exterior y Cartas Rechazadas por Nativ", "trapDesc": "Llegar a Israel con una carta comunitaria gen\u00e9rica que no supera la auditor\u00eda geneal\u00f3gica materna de Nativ deja su Teudat Zehut y su seguro m\u00e9dico bloqueados.", "winTitle": "\u26a1 Auditor\u00eda IA de Linaje Nativ + Formulario Ash/456 y Protecci\u00f3n del Sal Klita", "winDesc": "Nuestro auditor IA valida su carta rab\u00ednica y partidas de linaje materno seg\u00fan el est\u00e1ndar exacto de Nativ antes de volar, estampa su formulario hebreo Ash/456 y asegura sus 24 meses de beneficios Sal Klita.", "saves": "\u23f1\ufe0f Evita 9 a 12 meses de espera consular y protege su Sal Klita", "tools": [{"label": "\u2708\ufe0f Desbloquear Formulario Ash/456 de Aliy\u00e1 y Auditor IA ($89\u2013$149) \u2192", "url": "/es/pricing/?sku=forms_life_149&lang=es", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f Desbloquear Escudo Solo Completo de por Vida (Todo Incluido) ($399) \u2192", "url": "/es/pricing/?sku=suite_solo_life_399&lang=es", "kind": "paid"}, {"label": "\ud83d\udcdc Reservar Paquete de Traducci\u00f3n Notarial 4 Docs (Cotizaci\u00f3n $0) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=es", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d CATEGOR\u00cdA 1: CONVERSI\u00d3N, BATEI DIN PRIVADOS Y 5 DOCUMENTOS APOSTILLADOS", "sub": "Cajas 1\u20133 \u2022 Gu\u00edas Gratis"}, {"title": "\ud83c\udfdb\ufe0f CATEGOR\u00cdA 2: VA'ADAT CHARIGIM, DOBLE V\u00cdA Y 700 PREGUNTAS BEIT DIN", "sub": "Cajas 4\u20136 \u2022 Gu\u00edas Gratis"}, {"title": "\ud83d\udcf1 CATEGOR\u00cdA 3: 300 PREGUNTAS DE PAREJA, 8 FORMULARIOS PIBA Y ALIY\u00c1 EN ISRAEL", "sub": "Cajas 7\u20139 \u2022 Gu\u00edas Gratis"}]}, "de": {"tap": "TIPPEN \u2192", "toolsHeading": "\ud83d\udee0\ufe0f Tools & Services, die Sie f\u00fcr diesen Beh\u00f6rdengang zu 100 % vorbereiten:", "startBtn": "\ud83d\ude80 Meinen Weg starten \u2192", "trackerBtn": "\ud83d\udcca Meinen Tracker \u00f6ffnen \u2192", "nextBoxBtn": "N\u00e4chste Box \u2192", "boxes": [{"tag": "BOX 1 VON 9 \u2022 PRIVATE ORTHODOXE BATEI DIN (ISRAEL & DIASPORA)", "shortTag": "BOX 1 \u2022 PRIVATE BATEI DIN", "icon": "\ud83d\udd4d", "title": "Private Orthodoxe Batei Din (Gush Etzion, Bnei Brak, Jerusalem & Ausland): Status vs. Heirat", "shortDesc": "Wie Konversionen in Gush Etzion, Bnei Brak (Rav Karelitz), Badatz Jerusalem, Chabad oder im Ausland (ORD, RCA, London, Consistoire) f\u00fcr Alija vs. Oberrabbinat-Heirat funktionieren.", "desc": "Nach den Grundsatzurteilen Dahan und Ragchova des Obersten Gerichtshofs Israels k\u00f6nnen Konversionen an anerkannten unabh\u00e4ngigen orthodoxen Batei Din in Israel \u2014 wie Gush Etzion (Har Etzion), Bnei Brak (Beit Din von Rav Nissim Karelitz), Haredi-Gerichten in Jerusalem (Badatz / Edah HaChareidit), Modi'in Illit und Chabad \u2014 den Anspruch auf Staatsb\u00fcrgerschaft (R\u00fcckkehrgesetz / Teudat Zehut) beim Innenministerium (PIBA) auch ohne Va'adat Charigim begr\u00fcnden. Das Staatliche Oberrabbinat (Misrad HaDatot) f\u00fchrt jedoch eine eigene Liste anerkannter Gerichte (darunter ORD Deutschland, London Beth Din, RCA, Consistoire) f\u00fcr die j\u00fcdische Eheschlie\u00dfung. Unsere Plattform zeigt Ihnen vorab genau, welches Gericht Ihr Aufenthalts- und Heiratsziel erf\u00fcllt.", "trapTitle": "\ud83d\udea8 Die Falle nicht anerkannter Gerichte f\u00fcr Heirat oder Aufenthaltsstatus", "trapDesc": "Viele Kandidaten studieren 12\u201318 Monate an einem privaten oder ausl\u00e4ndischen Beit Din, ohne zu wissen, dass das Oberrabbinat ihre Hochzeit in Israel nicht registriert oder PIBA die Akte ablehnt.", "winTitle": "\u26a1 Gepr\u00fcfte Gerichts-Zuordnung + 700-Fragen-Simulator & Rabbiner-Vermittlung", "winDesc": "Unsere Diagnose ordnet Sie dem exakten staatlichen oder privaten Beit Din zu, vermittelt Ihnen einen anerkannten betreuenden Rabbiner (Rav Melaveh), trainiert Sie auf alle 700 Beit-Din-Fragen und 56 Schabbat-Lieder und f\u00fcllt Ihre hebr\u00e4ischen PIBA-Formulare aus.", "saves": "\u23f1\ufe0f Spart 12 bis 24 Monate und verhindert nicht anerkannte Konversionen", "tools": [{"label": "\ud83d\udd4d 700-Fragen Beit Din + 56 Schabbat-Lieder Suite freischalten ($149\u2013$249) \u2192", "url": "/de/pricing/?sku=bd_suite_life_249&lang=de", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f Anerkannten Betreuungs-Rabbiner anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=de", "kind": "concierge"}, {"label": "\ud83c\udfa7 Kostenlos 4 Beit-Din-Karten & 2 Schabbat-Lieder testen \u2192", "url": "/app/?module=beit-din&lang=de", "kind": "free"}]}, {"tag": "BOX 2 VON 9 \u2022 DIE 2-JAHRES-SCHLEIFE & DIE 5 PERSONENSTANDSURKUNDEN", "shortTag": "BOX 2 \u2022 DIE 5 APOSTILLE-DOKUMENTE", "icon": "\u2708\ufe0f", "title": "Alle 5 Apostillierten Heimat-Urkunden Pers\u00f6nlich Beschaffen (statt Fernbestellungs-H\u00f6lle)", "shortDesc": "Warum die Fernbestellung von Geburts-, Ledigkeits-, Scheidungs- und F\u00fchrungszeugnissen aus Israel Sie in der 180-Tage-Ablauffalle f\u00e4ngt \u2014 und wie unser KI-Auditor Ihre Akte vorab pr\u00fcft.", "desc": "Jede Alija-, Partner-Visum- (Nohal 5.2.0008) und Giur-Akte erfordert 5 apostillierte Originalurkunden aus dem Heimatland: (1) Vollst\u00e4ndige Geburtsurkunde, (2) Ledigkeits-/Familienstandsbescheinigung, (3) Scheidungs-/Heiratsurkunden, (4) Namens\u00e4nderungsurkunde und (5) F\u00fchrungszeugnis mit Apostille. PIBA-Beamte setzen eine strikte 180-Tage-G\u00fcltigkeit durch: Fehlt auch nur ein Stempel, erhalten Sie eine 30-Tage-Nachfrist, w\u00e4hrend Ihre \u00fcbrigen Dokumente ablaufen.", "trapTitle": "\ud83d\udca5 Die Rotierende 180-Tage-Ablauffalle bei Fernbestellungen", "trapDesc": "Urkunden und Apostillen aus Israel per Post anzufordern dauert 3\u20135 Monate. Wenn Dokument Nr. 5 eintrifft, ist Dokument Nr. 1 bereits \u00fcber 180 Tage alt und wird am Schalter abgelehnt.", "winTitle": "\u26a1 KI-Dokumenten-Audit vor dem Termin + Notarielle Rotband-\u00dcbersetzung", "winDesc": "Unser KI-Dokumententresor pr\u00fcft jede Urkunde und Apostille auf exakte PIBA-Konformit\u00e4t und \u00fcberwacht Ihre 180-Tage-Frist, w\u00e4hrend unsere israelischen Notare beglaubigte hebr\u00e4ische Rotband-\u00dcbersetzungen erstellen.", "saves": "\u23f1\ufe0f Spart 1,5 bis 2,5 Jahre sowie Tausende Euro an Kurier- und Ablehnungskosten", "tools": [{"label": "\ud83e\udd16 8 PIBA-Formulare & KI-180-Tage-Dokumentenpr\u00fcfer freischalten ($89\u2013$149) \u2192", "url": "/de/pricing/?sku=forms_life_149&lang=de", "kind": "paid"}, {"label": "\ud83d\udcdc Notarielles 4-Urkunden-\u00dcbersetzungspaket anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=de", "kind": "concierge"}, {"label": "\ud83d\udd0d Kostenlos Dokumententresor & 180-Tage-Rechner \u00f6ffnen \u2192", "url": "/app/?module=docs&lang=de", "kind": "free"}]}, {"tag": "BOX 3 VON 9 \u2022 F\u00dcHRUNGSZEUGNISSE AUS ALLEN L\u00c4NDERN & REHABILITATIONSBRIEF", "shortTag": "BOX 3 \u2022 F\u00dcHRUNGSZEUGNIS & APOSTILLE", "icon": "\ud83d\udee1\ufe0f", "title": "Die 3-S\u00e4ulen-F\u00fchrungszeugnis-Klippe (BZR / FBI / ACRO / RCMP) & Alte Gel\u00f6schte Eintr\u00e4ge", "shortDesc": "Wie Nativ und PIBA nationale F\u00fchrungszeugnisse aus jedem Land (>12 Monate Aufenthalt ab 14 J.) pr\u00fcfen \u2014 und wie unser hebr\u00e4ischer Michtav-Hesber-Generator Sie vor Ablehnung sch\u00fctzt.", "desc": "Nativ und PIBA verlangen nationale/f\u00f6derale F\u00fchrungszeugnisse mit Apostille aus Ihrem Heimatland UND jedem Land, in dem Sie seit Ihrem 14. Lebensjahr l\u00e4nger als 12 Monate gelebt haben. Zudem zeigen biometrische Bundesregister oft Jahrzehnte alte eingestellte Verfahren.", "trapTitle": "\ud83d\udea8 Falsche Apostille-Ebene & Ablehnung wegen Nichtangabe", "trapDesc": "Eine Landes-Apostille auf einer Bundesurkunde oder das Ankreuzen von 'Keine Vorstrafen' im Formular Ash/456 bei einem alten Registereintrag f\u00fchrt zur sofortigen Ablehnung wegen T\u00e4uschung.", "winTitle": "\u26a1 L\u00e4nder-Checkliste + Formeller Hebr\u00e4ischer Erkl\u00e4rungsbrief (Michtav Hesber)", "winDesc": "Unser System erstellt automatisch Ihren formellen juristischen Erkl\u00e4rungs- und Rehabilitationsbrief auf Hebr\u00e4isch (Michtav Hesber) und pr\u00fcft jede Apostille vor der Einreichung.", "saves": "\u23f1\ufe0f Verhindert Sicherheitsablehnungen und 6 Monate Verz\u00f6gerung", "tools": [{"label": "\u2696\ufe0f Hebr\u00e4ischen Michtav-Hesber-Generator & 8 Formulare freischalten ($89\u2013$149) \u2192", "url": "/de/pricing/?sku=forms_life_149&lang=de", "kind": "paid"}, {"label": "\ud83d\udc51 Kompletten Solo-Lifetime-Schutz + KI-Aktenpr\u00fcfung freischalten ($399) \u2192", "url": "/de/pricing/?sku=suite_solo_life_399&lang=de", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f 1-Stunden-Anwaltsbegleitung zum PIBA-Termin anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=de", "kind": "concierge"}]}, {"tag": "BOX 4 VON 9 \u2022 TOURISTENVISUM B/2 ZUM STAATLICHEN GIUR (VA'ADAT CHARIGIM)", "shortTag": "BOX 4 \u2022 VA'ADAT CHARIGIM GENEHMIGUNG", "icon": "\ud83c\udfdb\ufe0f", "title": "Mit 90-Tage-Touristenvisum (B/2) in Israel? So \u00dcberzeugen Sie den Ausnahmerausschuss (Va'adat Charigim)", "shortDesc": "Touristen sind vom staatlichen Giur ausgeschlossen, sofern Va'adat Charigim keine Sondergenehmigung erteilt. Sehen Sie, wie unser hebr\u00e4ischer Antrags-Generator und Formular Ash/1 helfen.", "desc": "Ausl\u00e4nder mit B/2-Touristenvisum d\u00fcrfen sich nicht direkt beim staatlichen Konversionsprogramm (Nativ) anmelden. Sie m\u00fcssen zuerst beim interministeriellen Ausnahmerausschuss (Va'adat Charigim) eine Genehmigung erwirken und Gemeindebindung, einen anerkannten Rabbiner, eine Gastfamilie sowie legalen Aufenthalt nachweisen.", "trapTitle": "\ud83d\uded1 Formloser Englischer Antrag & 14-Tage-Ausreiseaufforderung", "trapDesc": "Ein formloses englisches Schreiben oder ein Antrag nach Ablauf der 90-Tage-Frist f\u00fchrt zur sofortigen Ablehnung und einer 14-Tage-Ausreiseverf\u00fcgung.", "winTitle": "\u26a1 Hebr\u00e4isches Formular Ash/1 + Aktivit\u00e4ts-Logger & Rabbiner-Empfehlung", "winDesc": "Unsere Engine stempelt Ihr offizielles hebr\u00e4isches Formular Ash/1 samt Va'adat-Charigim-Antrag, unser Aktivit\u00e4ts-Logger dokumentiert Ihre Schabbat- und Unterrichtsstunden f\u00fcr Rabbinerbriefe, und unser Concierge-Team vermittelt Ihnen einen anerkannten Rabbiner.", "saves": "\u23f1\ufe0f Spart 6 bis 12 Monate und sch\u00fctzt Ihren legalen Aufenthalt in Israel", "tools": [{"label": "\ud83c\udfdb\ufe0f Hebr\u00e4isches Formular Ash/1 & Va'adat-Charigim-Engine ($89\u2013$149) \u2192", "url": "/de/pricing/?sku=forms_life_149&lang=de", "kind": "paid"}, {"label": "\ud83d\udd4d Anerkannten Betreuungs-Rabbiner & Empfehlungsbrief ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=de", "kind": "concierge"}, {"label": "\ud83d\udcc5 Kostenlos Aktivit\u00e4ts-Logger f\u00fcr Rabbiner-Referenzen \u00f6ffnen \u2192", "url": "/app/?module=logger&lang=de", "kind": "free"}]}, {"tag": "BOX 5 VON 9 \u2022 DOPPEL-TRACK: PARTNER-VISUM (5.2.0008) + GIUR (ABS. \u05d2.10)", "shortTag": "BOX 5 \u2022 DOPPEL-TRACK PARTNER + GIUR", "icon": "\ud83d\udc6b", "title": "Der Doppel-Track-Vorteil: Partner-Residenz (Nohal 5.2.0008) & Staatlichen Giur Parallel F\u00fchren", "shortDesc": "Warum Paare mit israelischem Partner zuerst das B/1-Arbeitsvisum \u00fcber das Stufenverfahren sichern sollten, W\u00c4HREND sie den Giur vorbereiten \u2014 und wie die VIP-Suite beides synchronisiert.", "desc": "Wenn Sie mit einem israelischen Staatsb\u00fcrger verheiratet oder liiert sind und konvertieren m\u00f6chten, sichert Ihnen das Stufenverfahren (Nohal 5.2.0008 / 5.2.0009) innerhalb weniger Monate ein B/1-Visum mit voller Arbeitserlaubnis und berechtigt Sie nach Abschnitt \u05d2.10 parallel zum staatlichen Giur.", "trapTitle": "\u26a0\ufe0f Widerspr\u00fcchliche Angaben zwischen PIBA und Beit Din", "trapDesc": "Nicht abgestimmte Einreichungen beim Innenministerium und Rabbinat verz\u00f6gern sowohl Ihre Arbeitserlaubnis als auch Ihre Konversion.", "winTitle": "\u26a1 VIP-Paar-Suite (Formular Ash/6 + 300-Fragen-Sync + 700-Fragen Beit Din)", "winDesc": "Unsere Plattform f\u00fcllt Ihr 29-seitiges Formular Ash/6 auf Hebr\u00e4isch aus, synchronisiert Ihre 2 Telefone f\u00fcr die 300 Fragen des getrennten PIBA-Interviews und bereitet beide Partner auf die 700 Fragen des Beit Din vor.", "saves": "\u23f1\ufe0f Sichert die Arbeitserlaubnis 9\u201318 Monate fr\u00fcher bei parallelem Giur", "tools": [{"label": "\ud83d\udc51 Komplette VIP-Paar-Suite f\u00fcr 2 Telefone + KI-Audit ($649) \u2192", "url": "/de/pricing/?sku=vip_couple_649&lang=de", "kind": "paid"}, {"label": "\ud83d\udcf1 300-Fragen-Paar-Sync auf 2 Telefonen freischalten ($75\u2013$229) \u2192", "url": "/de/pricing/?sku=couples_life_229&lang=de", "kind": "paid"}, {"label": "\ud83d\udc8d Rabbiner + Madrichat Kallah Paar-Paket anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=de", "kind": "concierge"}]}, {"tag": "BOX 6 VON 9 \u2022 RABBINER, MADRICHAT KALLAH, 700 FRAGEN & 56 SCHABBAT-LIEDER", "shortTag": "BOX 6 \u2022 700 FRAGEN & 56 LIEDER", "icon": "\ud83d\udcd6", "title": "Beide Partner Werden Gepr\u00fcft! Anerkannter Rabbiner, Madrichat Kallah, 700 Fragen & 56 Lieder", "shortDesc": "Warum Unterricht bei nicht anerkannten Lehrern ein Jahr kostet, warum Dayanim Sie live Kiddusch und Brachot singen lassen, und wie unser 700-Karten- & 56-Lieder-Trainer Sie vorbereitet.", "desc": "Selbst wenn ein Partner geb\u00fcrtiger j\u00fcdischer Israeli ist, verlangt das Beit Din von BEIDEN Partnern Unterricht bei einem anerkannten Rabbiner (Rav Melaveh), einen Familienreinheitskurs bei einer zertifizierten Madrichat Kallah sowie das Bestehen der m\u00fcndlichen Pr\u00fcfung (700 Fragen + 56 Schabbat-Lieder, Schacharit-Gebete und Brachot, die live vor den Richtern gesungen werden m\u00fcssen).", "trapTitle": "\ud83d\ude30 Nicht Anerkannte Kurse & Blackout beim Live-Singen vor dem Beit Din", "trapDesc": "Wer stockt, wenn ein Dayan das Vorsingen von Kiddusch, Hawdala oder Birkat HaMason verlangt, riskiert eine sofortige 6-monatige Zur\u00fcckstellung.", "winTitle": "\u26a1 700-Karten-Simulator + 56-Lieder-Karaoke mit KI + Rabbiner-Vermittlung", "winDesc": "Wir vermitteln Ihnen anerkannte Rabbiner und Madrichot Kallah in ganz Israel und trainieren Sie mit 700 Flashcards und 56 Liedern/Gebeten inklusive deutscher Lautschrift und KI-Tonh\u00f6henbewertung.", "saves": "\u23f1\ufe0f Spart 6 bis 18 Monate und verhindert R\u00fcckstellungen beim Beit Din", "tools": [{"label": "\ud83d\udd4d Alle 700 Beit-Din-Karten + 56 Lieder & KI-Trainer ($149\u2013$249) \u2192", "url": "/de/pricing/?sku=bd_suite_life_249&lang=de", "kind": "paid"}, {"label": "\ud83e\udd1d Anerkannten Rabbiner + Madrichat Kallah anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=de", "kind": "concierge"}, {"label": "\ud83c\udfb5 Kostenlos 2 Karaoke-Schabbatlieder & 4 Beit-Din-Karten testen \u2192", "url": "/app/?module=songs-prayers&lang=de", "kind": "free"}]}, {"tag": "BOX 7 VON 9 \u2022 300-FRAGEN-PAARVERH\u00d6R IN GETRENNTEN R\u00c4UMEN", "shortTag": "BOX 7 \u2022 300-FRAGEN-PAARINTERVIEW", "icon": "\ud83d\udcf1", "title": "Synchronisieren Sie Sich auf 2 Telefonen \u00fcber Alle 300 Fragen vor dem Getrennten PIBA-Interview", "shortDesc": "Jedes Jahr des 5-j\u00e4hrigen Stufenverfahrens (Tahalich Medurag) befragen PIBA-Beamte Sie und Ihren Partner in getrennten R\u00e4umen. Trainieren Sie mit unserem 300-Fragen-Widerspruchsdetektor.", "desc": "In jedem der 5 Jahre des Stufenverfahrens (Nohal 5.2.0008 / 5.2.0009) trennen die Sachbearbeiter von Misrad HaPanim Sie und Ihren Partner in zwei B\u00fcros und stellen Fragen aus unserem 300-Fragen-Katalog \u00fcber 10 Alltagskategorien (Kennenlernen, Wohnung, Rechnungen, Morgenroutine, Schwiegereltern, Feiertage, Finanzen, Kinder). Beide Protokolle werden Wort f\u00fcr Wort abgeglichen.", "trapTitle": "\ud83d\udea9 Wie Echte Paare im Getrennten Verh\u00f6r Durchfallen", "trapDesc": "Widerspr\u00fcche unter Stress bei kleinen Alltagsdetails (wer die Stromrechnung bezahlt hat, wer auf welcher Bettseite schl\u00e4ft, das letzte Freitagsessen) l\u00f6sen eine 6\u201312-monatige Verdachtssperre aus.", "winTitle": "\u26a1 Live-Sync auf 2 Telefonen (300 Fragen + 80-Fragen-Pr\u00fcfungsmodus)", "winDesc": "Verbinden Sie zwei Telefone auf Ihrem Sofa: Beantworten Sie alle 300 echten PIBA-Fragen jeweils in Ihrer Muttersprache und sehen Sie jede Abweichung sofort vor Ihrem Termin.", "saves": "\u23f1\ufe0f Verhindert 6\u201312 Monate Aktenstopp und 30.000 \u20aa Bankb\u00fcrgschaften", "tools": [{"label": "\ud83d\udcf1 300-Fragen-Simulator f\u00fcr 2 Telefone freischalten ($75\u2013$229) \u2192", "url": "/de/pricing/?sku=couples_life_229&lang=de", "kind": "paid"}, {"label": "\ud83d\udc51 Komplette VIP-Paar-Suite + KI-Aktenpr\u00fcfung freischalten ($649) \u2192", "url": "/de/pricing/?sku=vip_couple_649&lang=de", "kind": "paid"}, {"label": "\ud83e\uddea Kostenlos 4 Paar-Interviewfragen in der App testen \u2192", "url": "/app/?module=couples&lang=de", "kind": "free"}]}, {"tag": "BOX 8 VON 9 \u2022 8 OFFIZIELLE HEBR\u00c4ISCHE PIBA-FORMULARE & BEAMTENBRIEF-DECODER", "shortTag": "BOX 8 \u2022 8 HEBR\u00c4ISCHE PIBA-PDFS", "icon": "\ud83d\udda8\ufe0f", "title": "Auf Deutsch Ausf\u00fcllen \u2192 Alle 8 Offiziellen PIBA-Formulare auf Hebr\u00e4isch Drucken (Ash/1, Ash/3, Ash/6, Ash/456)", "shortDesc": "PIBA-Beamte lehnen englische/deutsche Formulare ab und schlie\u00dfen Akten nach 30 Tagen. F\u00fcllen Sie alles in Ihrer Sprache aus und laden Sie pixelgenaue hebr\u00e4ische Regierungs-PDFs herunter.", "desc": "Das Innenministerium verlangt seine 8 offiziellen Formulare ausschlie\u00dflich auf Hebr\u00e4isch (29-seitiges Partner-Dossier Ash/6, Ash/3, Ash/1, Alija Ash/456, MR/14a, MR/14b, Nespach Alef, Sicherheits-CV). Zudem muss jedes hebr\u00e4ische Nachforderungsschreiben (Daf Drishat Mismachim) innerhalb von 30 Tagen erf\u00fcllt werden, sonst wird die Akte geschlossen.", "trapTitle": "\ud83d\udcc4 Ablehnung Handschriftlicher Formulare & 30-Tage-Aktenschlie\u00dfung", "trapDesc": "Anw\u00e4lten 15.000 \u20aa\u201340.000 \u20aa nur f\u00fcr das Ausf\u00fcllen von Formularen zu zahlen oder am Schalter unleserlich per Hand auszuf\u00fcllen, kostet Monate an Wartezeit.", "winTitle": "\u26a1 Pixelgenauer Hebr\u00e4ischer PDF-Stempler + Rot-X-Unterschriftenf\u00fchrer", "winDesc": "Geben Sie Ihre Daten auf Deutsch ein: Unsere Engine stempelt die offiziellen hebr\u00e4ischen PDFs samt Rot-X-Unterschriftenf\u00fchrer f\u00fcr den Schalter und \u00fcbersetzt jedes PIBA-Nachforderungsschreiben.", "saves": "\u23f1\ufe0f Spart 15.000 \u20aa\u201340.000 \u20aa Anwaltskosten & stoppt 30-Tage-Schlie\u00dfungen", "tools": [{"label": "\ud83d\udda8\ufe0f Alle 8 Offiziellen Hebr\u00e4ischen PIBA-PDF-Stempler ($89\u2013$149) \u2192", "url": "/de/pricing/?sku=forms_life_149&lang=de", "kind": "paid"}, {"label": "\u2696\ufe0f 1-Stunden-Anwaltsbegleitung zum PIBA-Termin ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=de", "kind": "concierge"}, {"label": "\ud83d\udccb Kostenlose Vorschau der 8 Formulare & Beamtenbrief-Decoder \u2192", "url": "/app/?module=forms&lang=de", "kind": "free"}]}, {"tag": "BOX 9 VON 9 \u2022 FAST-TRACK IN-ISRAEL ALIJA (SHINUI MA'AMAD) STATT JAFI-WARTESCHLANGE", "shortTag": "BOX 9 \u2022 FAST-TRACK ALIJA IN ISRAEL", "icon": "\ud83c\udfe2", "title": "\u00dcberspringen Sie 9\u201312 Monate Wartezeit bei der Jewish Agency: In-Israel Alija (Formular Ash/456)", "shortDesc": "Wie Berechtigte nach dem R\u00fcckkehrgesetz direkt nach Israel fliegen, Shinui Ma'amad im Land beantragen, die Nativ-Abstammungspr\u00fcfung bestehen und 24 Monate Sal Klita sichern.", "desc": "Statt 9 bis 12 Monate im Ausland auf ein Konsularinterview der Jewish Agency zu warten, k\u00f6nnen Berechtigte mit ihren 5 apostillierten Urkunden und einem Nativ-konformen m\u00fctterlichen Judentumsnachweis direkt in Israel den Statuswechsel zum Oleh Chadash (Shinui Ma'amad \u2014 Formular Ash/456) beantragen.", "trapTitle": "\u23f3 1 Jahr Wartezeit im Ausland & Abgelehnte Gemeindebriefe bei Nativ", "trapDesc": "Mit einer allgemeinen Gemeindebescheinigung nach Israel zu fliegen, die bei Nativs strenger m\u00fctterlicher Abstammungspr\u00fcfung durchf\u00e4llt, blockiert Ihre Teudat Zehut und Krankenversicherung.", "winTitle": "\u26a1 KI-Nativ-Abstammungspr\u00fcfung + Formular Ash/456 & Sal-Klita-Schutz", "winDesc": "Unser KI-Auditor pr\u00fcft Ihren Rabbinerbrief und Ihre Abstammungsurkunden vor dem Flug nach Nativ-Standards, stempelt Ihr hebr\u00e4isches Formular Ash/456 und sichert Ihren 24-monatigen Sal-Klita-Anspruch.", "saves": "\u23f1\ufe0f Umgeht 9\u201312 Monate Konsularb\u00fcrokratie und sch\u00fctzt Ihr Sal Klita", "tools": [{"label": "\u2708\ufe0f Formular Ash/456 Alija-Stempler & KI-Nativ-Pr\u00fcfer ($89\u2013$149) \u2192", "url": "/de/pricing/?sku=forms_life_149&lang=de", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f Kompletter Solo-Lifetime-Schutz (Alle Tools + KI-Audit) ($399) \u2192", "url": "/de/pricing/?sku=suite_solo_life_399&lang=de", "kind": "paid"}, {"label": "\ud83d\udcdc Notarielles 4-Urkunden-\u00dcbersetzungspaket anfragen ($0 Angebot) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=de", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d KATEGORIE 1: KONVERSION, PRIVATE BATEI DIN & 5 APOSTILLE-URKUNDEN", "sub": "Boxen 1\u20133 \u2022 Gratis-Guides"}, {"title": "\ud83c\udfdb\ufe0f KATEGORIE 2: VA'ADAT CHARIGIM, DOPPEL-TRACK & 700 BEIT-DIN-FRAGEN", "sub": "Boxen 4\u20136 \u2022 Gratis-Guides"}, {"title": "\ud83d\udcf1 KATEGORIE 3: 300 PAAR-FRAGEN, 8 HEBR\u00c4ISCHE PIBA-FORMULARE & IN-ISRAEL ALIJA", "sub": "Boxen 7\u20139 \u2022 Gratis-Guides"}]}, "ru": {"tap": "\u041e\u0422\u041a\u0420\u042b\u0422\u042c \u2192", "toolsHeading": "\ud83d\udee0\ufe0f \u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b \u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u044b \u0434\u043b\u044f 100% \u043f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u043a\u0438 \u043a \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0430\u043c \u043d\u0430 \u044d\u0442\u043e\u043c \u044d\u0442\u0430\u043f\u0435:", "startBtn": "\ud83d\ude80 \u041d\u0430\u0447\u0430\u0442\u044c \u043c\u043e\u0439 \u043f\u0443\u0442\u044c \u2192", "trackerBtn": "\ud83d\udcca \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043c\u043e\u0439 \u0442\u0440\u0435\u043a\u0435\u0440 \u2192", "nextBoxBtn": "\u0421\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0439 \u2192", "boxes": [{"tag": "\u0411\u041b\u041e\u041a 1 \u0418\u0417 9 \u2022 \u0427\u0410\u0421\u0422\u041d\u042b\u0415 \u041e\u0420\u0422\u041e\u0414\u041e\u041a\u0421\u0410\u041b\u042c\u041d\u042b\u0415 \u0411\u0415\u0419\u0422-\u0414\u0418\u041d\u042b (\u0418\u0417\u0420\u0410\u0418\u041b\u042c \u0418 \u0414\u0418\u0410\u0421\u041f\u041e\u0420\u0410)", "shortTag": "\u0411\u041b\u041e\u041a 1 \u2022 \u0427\u0410\u0421\u0422\u041d\u042b\u0415 \u0411\u0415\u0419\u0422-\u0414\u0418\u041d\u042b", "icon": "\ud83d\udd4d", "title": "\u0427\u0430\u0441\u0442\u043d\u044b\u0435 \u041e\u0440\u0442\u043e\u0434\u043e\u043a\u0441\u0430\u043b\u044c\u043d\u044b\u0435 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u044b (\u0413\u0443\u0448-\u042d\u0446\u0438\u043e\u043d, \u0411\u043d\u0435\u0439-\u0411\u0440\u0430\u043a, \u0418\u0435\u0440\u0443\u0441\u0430\u043b\u0438\u043c \u0438 \u0417\u0430\u0440\u0443\u0431\u0435\u0436\u044c\u0435): \u0421\u0442\u0430\u0442\u0443\u0441 vs \u0411\u0440\u0430\u043a", "shortDesc": "\u041a\u0430\u043a \u0433\u0438\u044e\u0440 \u0432 \u0413\u0443\u0448-\u042d\u0446\u0438\u043e\u043d\u0435, \u0411\u043d\u0435\u0439-\u0411\u0440\u0430\u043a\u0435 (\u0440\u0430\u0432 \u041a\u0430\u0440\u0435\u043b\u0438\u0446), \u0411\u0430\u0434\u0430\u0446 \u0418\u0435\u0440\u0443\u0441\u0430\u043b\u0438\u043c\u0430, \u0425\u0430\u0431\u0430\u0434\u0435 \u0438\u043b\u0438 \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u044b\u0445 \u0441\u0443\u0434\u0430\u0445 (RCA, \u041b\u043e\u043d\u0434\u043e\u043d, \u041a\u043e\u043d\u0441\u0438\u0441\u0442\u043e\u0440\u0438\u044f, ORD) \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u0434\u043b\u044f \u0410\u043b\u0438\u0438 \u0438 \u041c\u0412\u0414 \u043f\u0440\u043e\u0442\u0438\u0432 \u0431\u0440\u0430\u043a\u0430 \u0432 \u0420\u0430\u0432\u0432\u0438\u043d\u0430\u0442\u0435.", "desc": "\u0421\u043e\u0433\u043b\u0430\u0441\u043d\u043e \u043f\u0440\u0435\u0446\u0435\u0434\u0435\u043d\u0442\u043d\u044b\u043c \u0440\u0435\u0448\u0435\u043d\u0438\u044f\u043c \u0411\u0410\u0413\u0410\u0426 (\u0434\u0435\u043b\u0430 \u0414\u0430\u0445\u0430\u043d \u0438 \u0420\u0430\u0433\u0447\u043e\u0432\u0430), \u0433\u0438\u044e\u0440, \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043d\u044b\u0439 \u0432 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0445 \u043d\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043c\u044b\u0445 \u043e\u0440\u0442\u043e\u0434\u043e\u043a\u0441\u0430\u043b\u044c\u043d\u044b\u0445 \u0440\u0430\u0432\u0432\u0438\u043d\u0441\u043a\u0438\u0445 \u0441\u0443\u0434\u0430\u0445 \u0432\u043d\u0443\u0442\u0440\u0438 \u0418\u0437\u0440\u0430\u0438\u043b\u044f \u2014 \u0442\u0430\u043a\u0438\u0445 \u043a\u0430\u043a \u0413\u0443\u0448-\u042d\u0446\u0438\u043e\u043d (\u0425\u0430\u0440-\u042d\u0446\u0438\u043e\u043d), \u0411\u043d\u0435\u0439-\u0411\u0440\u0430\u043a (\u0411\u0435\u0439\u0442-\u0414\u0438\u043d \u0440\u0430\u0432\u0430 \u041d\u0438\u0441\u0438\u043c\u0430 \u041a\u0430\u0440\u0435\u043b\u0438\u0446\u0430), \u0445\u0430\u0440\u0435\u0434\u0438\u043c\u043d\u044b\u0435 \u0441\u0443\u0434\u044b \u0418\u0435\u0440\u0443\u0441\u0430\u043b\u0438\u043c\u0430 (\u0411\u0430\u0434\u0430\u0446 / \u042d\u0434\u0430 \u0425\u0430\u0440\u0435\u0434\u0438\u0442), \u041c\u043e\u0434\u0438\u0438\u043d-\u0418\u043b\u0438\u0442 \u0438 \u0441\u0443\u0434\u044b \u0425\u0430\u0431\u0430\u0434\u0430 \u2014 \u0434\u0430\u0435\u0442 \u043f\u0440\u0430\u0432\u043e \u043d\u0430 \u0433\u0440\u0430\u0436\u0434\u0430\u043d\u0441\u0442\u0432\u043e \u043f\u043e \u0417\u0430\u043a\u043e\u043d\u0443 \u043e \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0435\u043d\u0438\u0438 (\u0422\u0435\u0443\u0434\u0430\u0442-\u0417\u0435\u0443\u0442) \u0432 \u041c\u0412\u0414 (PIBA) \u0434\u0430\u0436\u0435 \u0431\u0435\u0437 \u043f\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0433\u043e \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043d\u0438\u044f \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c. \u041e\u0434\u043d\u0430\u043a\u043e \u0413\u043b\u0430\u0432\u043d\u044b\u0439 \u0420\u0430\u0432\u0432\u0438\u043d\u0430\u0442 \u0418\u0437\u0440\u0430\u0438\u043b\u044f (\u041c\u0438\u0441\u0440\u0430\u0434 \u0445\u0430-\u0414\u0430\u0442\u043e\u0442) \u0432\u0435\u0434\u0435\u0442 \u0441\u043e\u0431\u0441\u0442\u0432\u0435\u043d\u043d\u044b\u0439 \u0440\u0435\u0435\u0441\u0442\u0440 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0445 \u0441\u0443\u0434\u043e\u0432 (\u0432\u043a\u043b\u044e\u0447\u0430\u044f RCA, \u041b\u043e\u043d\u0434\u043e\u043d\u0441\u043a\u0438\u0439 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d, \u041a\u043e\u043d\u0441\u0438\u0441\u0442\u043e\u0440\u0438\u044e \u041f\u0430\u0440\u0438\u0436\u0430, ORD) \u0434\u043b\u044f \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0435\u0432\u0440\u0435\u0439\u0441\u043a\u0438\u0445 \u0431\u0440\u0430\u043a\u043e\u0432. \u041d\u0430\u0448\u0430 \u043f\u043b\u0430\u0442\u0444\u043e\u0440\u043c\u0430 \u0437\u0430\u0440\u0430\u043d\u0435\u0435 \u043e\u043f\u0440\u0435\u0434\u0435\u043b\u044f\u0435\u0442, \u043a\u0430\u043a\u043e\u0439 \u0441\u0443\u0434 \u043f\u043e\u0434\u0445\u043e\u0434\u0438\u0442 \u043f\u043e\u0434 \u0432\u0430\u0448\u0443 \u0432\u0438\u0437\u0443, \u0441\u0442\u0430\u0442\u0443\u0441 \u0438 \u0441\u0435\u043c\u0435\u0439\u043d\u044b\u0435 \u0446\u0435\u043b\u0438.", "trapTitle": "\ud83d\udea8 \u041b\u043e\u0432\u0443\u0448\u043a\u0430 \u043d\u0435\u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0441\u0443\u0434\u0430 \u0434\u043b\u044f \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0431\u0440\u0430\u043a\u0430 \u0438\u043b\u0438 \u041c\u0412\u0414", "trapDesc": "\u041a\u0430\u043d\u0434\u0438\u0434\u0430\u0442\u044b \u0447\u0430\u0441\u0442\u043e \u0443\u0447\u0430\u0442\u0441\u044f 12\u201318 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0432 \u0447\u0430\u0441\u0442\u043d\u043e\u043c \u0438\u043b\u0438 \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u043e\u043c \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0435, \u043d\u0435 \u0437\u043d\u0430\u044f, \u0447\u0442\u043e \u0413\u043b\u0430\u0432\u043d\u044b\u0439 \u0420\u0430\u0432\u0432\u0438\u043d\u0430\u0442 \u043d\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u0438\u0445 \u0445\u0443\u043f\u0443 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435, \u0438\u043b\u0438 \u043f\u0440\u0438\u0445\u043e\u0434\u044f\u0442 \u0432 \u041c\u0412\u0414 \u0431\u0435\u0437 \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u043e \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0441\u043a\u043e\u0433\u043e \u0434\u043e\u0441\u044c\u0435.", "winTitle": "\u26a1 \u0422\u043e\u0447\u043d\u044b\u0439 \u043f\u043e\u0434\u0431\u043e\u0440 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 + \u0422\u0440\u0435\u043d\u0430\u0436\u0435\u0440 700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0438 \u0420\u0430\u0432\u0432\u0438\u043d-\u043a\u0443\u0440\u0430\u0442\u043e\u0440", "winDesc": "\u041d\u0430\u0448\u0430 \u0434\u0438\u0430\u0433\u043d\u043e\u0441\u0442\u0438\u043a\u0430 \u043f\u043e\u0434\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u043e\u0447\u043d\u044b\u0439 \u0433\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043d\u043d\u044b\u0439 \u0438\u043b\u0438 \u0447\u0430\u0441\u0442\u043d\u044b\u0439 \u0441\u0443\u0434, \u043f\u0440\u0435\u0434\u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430 (\u0420\u0430\u0432 \u041c\u0435\u043b\u0430\u0432\u0435), \u0442\u0440\u0435\u043d\u0438\u0440\u0443\u0435\u0442 \u043f\u043e \u0432\u0441\u0435\u043c 700 \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u0441\u0443\u0434\u0435\u0439 \u0438 56 \u043f\u0435\u0441\u043d\u044f\u043c/\u043c\u043e\u043b\u0438\u0442\u0432\u0430\u043c \u0428\u0430\u0431\u0431\u0430\u0442\u0430 \u0438 \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u0431\u043b\u0430\u043d\u043a\u0438 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 12\u201324 \u043c\u0435\u0441\u044f\u0446\u0430 \u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043e\u0442 \u043d\u0435\u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0433\u0438\u044e\u0440\u0430", "tools": [{"label": "\ud83d\udd4d \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0430\u043a\u0435\u0442: 700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 + 56 \u043f\u0435\u0441\u0435\u043d \u0428\u0430\u0431\u0431\u0430\u0442\u0430 ($149\u2013$249) \u2192", "url": "/ru/pricing/?sku=bd_suite_life_249&lang=ru", "kind": "paid"}, {"label": "\ud83d\udc68\u200d\u2696\ufe0f \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0420\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=ru", "kind": "concierge"}, {"label": "\ud83c\udfa7 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u043f\u0440\u043e\u0442\u0435\u0441\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c 4 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0438 2 \u043f\u0435\u0441\u043d\u0438 \u2192", "url": "/app/?module=beit-din&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 2 \u0418\u0417 9 \u2022 \u041f\u0415\u0422\u041b\u042f \u0412 2 \u0413\u041e\u0414\u0410 \u0418 5 \u041b\u0418\u0427\u041d\u042b\u0425 \u0414\u041e\u041a\u0423\u041c\u0415\u041d\u0422\u041e\u0412 \u0421 \u0410\u041f\u041e\u0421\u0422\u0418\u041b\u0415\u041c", "shortTag": "\u0411\u041b\u041e\u041a 2 \u2022 5 \u0414\u041e\u041a\u0423\u041c\u0415\u041d\u0422\u041e\u0412 \u0421 \u0410\u041f\u041e\u0421\u0422\u0418\u041b\u0415\u041c", "icon": "\u2708\ufe0f", "title": "\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0412\u0441\u0435 5 \u041b\u0438\u0447\u043d\u044b\u0445 \u0414\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0441 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u043c \u041b\u0438\u0447\u043d\u043e \u043d\u0430 \u0420\u043e\u0434\u0438\u043d\u0435 (\u043f\u0440\u043e\u0442\u0438\u0432 \u0410\u0434\u0430 \u0423\u0434\u0430\u043b\u0435\u043d\u043d\u043e\u0433\u043e \u0417\u0430\u043a\u0430\u0437\u0430)", "shortDesc": "\u041f\u043e\u0447\u0435\u043c\u0443 \u0443\u0434\u0430\u043b\u0435\u043d\u043d\u044b\u0439 \u0437\u0430\u043a\u0430\u0437 \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432 \u043e \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u0438, \u0441\u0435\u043c\u0435\u0439\u043d\u043e\u043c \u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0438, \u0440\u0430\u0437\u0432\u043e\u0434\u0435 \u0438 \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 \u0438\u0437 \u0418\u0437\u0440\u0430\u0438\u043b\u044f \u0437\u0430\u0433\u043e\u043d\u044f\u0435\u0442 \u0432\u0430\u0441 \u0432 \u043f\u0435\u0442\u043b\u044e \u0438\u0441\u0442\u0435\u0447\u0435\u043d\u0438\u044f 180 \u0434\u043d\u0435\u0439 \u2014 \u0438 \u043a\u0430\u043a \u043d\u0430\u0448 \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u043e\u0440 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u0432\u0441\u0451 \u0437\u0430\u0440\u0430\u043d\u0435\u0435.", "desc": "\u041b\u044e\u0431\u043e\u0435 \u0434\u0435\u043b\u043e \u043f\u043e \u0410\u043b\u0438\u0435, \u0421\u0422\u0423\u041f\u0420\u041e (\u0414\u0438\u0440\u0435\u043a\u0442\u0438\u0432\u0430 5.2.0008) \u0438\u043b\u0438 \u0413\u0438\u044e\u0440\u0443 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 5 \u043e\u0440\u0438\u0433\u0438\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0441 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u043c: (1) \u041f\u043e\u043b\u043d\u043e\u0435 \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u043e \u043e \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u0438, (2) \u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u0441\u0435\u043c\u0435\u0439\u043d\u043e\u043c \u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0438 / \u043e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0438 \u0431\u0440\u0430\u043a\u0430, (3) \u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u0430 \u0438 \u0440\u0435\u0448\u0435\u043d\u0438\u044f \u043e \u0440\u0430\u0437\u0432\u043e\u0434\u0435/\u0431\u0440\u0430\u043a\u0435, (4) \u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u0441\u043c\u0435\u043d\u0435 \u0438\u043c\u0435\u043d\u0438 \u0438 (5) \u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438. \u0427\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0438 \u041c\u0412\u0414 \u0436\u0435\u0441\u0442\u043a\u043e \u0441\u0447\u0438\u0442\u0430\u044e\u0442 180 \u0434\u043d\u0435\u0439 \u0441\u0440\u043e\u043a\u0430 \u0433\u043e\u0434\u043d\u043e\u0441\u0442\u0438 \u0441\u043f\u0440\u0430\u0432\u043e\u043a: \u0435\u0441\u043b\u0438 \u043d\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043e\u0434\u043d\u043e\u0433\u043e \u0448\u0442\u0430\u043c\u043f\u0430 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c, \u0432\u0430\u043c \u0434\u0430\u044e\u0442 30 \u0434\u043d\u0435\u0439 \u043d\u0430 \u0434\u043e\u0441\u0434\u0430\u0447\u0443, \u043f\u043e\u043a\u0430 \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u044b\u0435 \u0441\u043f\u0440\u0430\u0432\u043a\u0438 \u0441\u0433\u043e\u0440\u0430\u044e\u0442.", "trapTitle": "\ud83d\udca5 \u041b\u043e\u0432\u0443\u0448\u043a\u0430 \u0441\u043a\u043e\u043b\u044c\u0437\u044f\u0449\u0435\u0433\u043e \u0438\u0441\u0442\u0435\u0447\u0435\u043d\u0438\u044f 180 \u0434\u043d\u0435\u0439 \u043f\u0440\u0438 \u0437\u0430\u043a\u0430\u0437\u0435 \u0438\u0437 \u0418\u0437\u0440\u0430\u0438\u043b\u044f", "trapDesc": "\u0423\u0434\u0430\u043b\u0435\u043d\u043d\u044b\u0439 \u0437\u0430\u043a\u0430\u0437 \u0441\u043f\u0440\u0430\u0432\u043e\u043a \u0438 \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 \u043a\u0443\u0440\u044c\u0435\u0440\u043e\u0432 \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 3\u20135 \u043c\u0435\u0441\u044f\u0446\u0435\u0432. \u041a \u043c\u043e\u043c\u0435\u043d\u0442\u0443 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0438\u044f 5-\u0433\u043e \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u0430 \u0443 1-\u0433\u043e \u0443\u0436\u0435 \u0438\u0441\u0442\u0435\u043a\u0430\u044e\u0442 180 \u0434\u043d\u0435\u0439, \u0438 \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a \u041c\u0412\u0414 \u043e\u0442\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u0432 \u043f\u0440\u0438\u0435\u043c\u0435.", "winTitle": "\u26a1 \u0418\u0418-\u0410\u0443\u0434\u0438\u0442 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0434\u043e \u0432\u0438\u0437\u0438\u0442\u0430 \u0432 \u041c\u0412\u0414 + \u041d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0432\u043e\u0434 \u0441 \u043a\u0440\u0430\u0441\u043d\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439", "winDesc": "\u041d\u0430\u0448\u0435 \u0418\u0418-\u0425\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u043a\u0430\u0436\u0434\u044b\u0439 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442 \u0438 \u0448\u0442\u0430\u043c\u043f \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c \u043f\u043e \u0441\u0442\u0430\u043d\u0434\u0430\u0440\u0442\u0430\u043c \u041c\u0412\u0414 \u0438 \u0432\u0435\u0434\u0435\u0442 \u0442\u0430\u0439\u043c\u0435\u0440 180 \u0434\u043d\u0435\u0439, \u0430 \u043d\u0430\u0448\u0438 \u0438\u0437\u0440\u0430\u0438\u043b\u044c\u0441\u043a\u0438\u0435 \u043d\u043e\u0442\u0430\u0440\u0438\u0443\u0441\u044b \u0433\u043e\u0442\u043e\u0432\u044f\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u044b \u043d\u0430 \u0438\u0432\u0440\u0438\u0442 \u0441 \u043a\u0440\u0430\u0441\u043d\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 \u043e\u0442 1,5 \u0434\u043e 2,5 \u043b\u0435\u0442 \u0438 \u0442\u044b\u0441\u044f\u0447\u0438 \u0434\u043e\u043b\u043b\u0430\u0440\u043e\u0432 \u043d\u0430 \u043e\u0442\u043a\u0430\u0437\u0430\u0445 \u0438 \u043f\u0435\u0440\u0435\u0441\u044b\u043b\u043a\u0430\u0445", "tools": [{"label": "\ud83e\udd16 \u041e\u0442\u043a\u0440\u044b\u0442\u044c 8 \u0430\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 \u0438 \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u043e\u0440 180 \u0434\u043d\u0435\u0439 ($89\u2013$149) \u2192", "url": "/ru/pricing/?sku=forms_life_149&lang=ru", "kind": "paid"}, {"label": "\ud83d\udcdc \u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u043f\u0430\u043a\u0435\u0442 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u0430 4 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 ($0 \u0440\u0430\u0441\u0447\u0435\u0442) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=ru", "kind": "concierge"}, {"label": "\ud83d\udd0d \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0425\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0438 \u043a\u0430\u043b\u044c\u043a\u0443\u043b\u044f\u0442\u043e\u0440 180 \u0434\u043d\u0435\u0439 \u2192", "url": "/app/?module=docs&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 3 \u0418\u0417 9 \u2022 \u0421\u041f\u0420\u0410\u0412\u041a\u0418 \u041e \u041d\u0415\u0421\u0423\u0414\u0418\u041c\u041e\u0421\u0422\u0418 \u0418 \u042e\u0420\u0418\u0414\u0418\u0427\u0415\u0421\u041a\u041e\u0415 \u041f\u0418\u0421\u042c\u041c\u041e-\u041f\u041e\u042f\u0421\u041d\u0415\u041d\u0418\u0415", "shortTag": "\u0411\u041b\u041e\u041a 3 \u2022 \u041d\u0415\u0421\u0423\u0414\u0418\u041c\u041e\u0421\u0422\u042c \u0418 \u0410\u041f\u041e\u0421\u0422\u0418\u041b\u042c", "icon": "\ud83d\udee1\ufe0f", "title": "\u041e\u0431\u0440\u044b\u0432 180 \u0414\u043d\u0435\u0439 \u043f\u043e \u0421\u043f\u0440\u0430\u0432\u043a\u0430\u043c \u043e \u041d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 (\u041c\u0412\u0414 / \u0424\u0411\u0420 / ACRO / RCMP) \u0438 \u0421\u0442\u0430\u0440\u044b\u0435 \u041f\u043e\u0433\u0430\u0448\u0435\u043d\u043d\u044b\u0435 \u0417\u0430\u043f\u0438\u0441\u0438", "shortDesc": "\u041a\u0430\u043a \u041d\u0430\u0442\u0438\u0432 \u0438 \u041c\u0412\u0414 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u044e\u0442 \u0441\u043f\u0440\u0430\u0432\u043a\u0438 \u043e \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 \u0438\u0437 \u043a\u0430\u0436\u0434\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u044b \u043f\u0440\u043e\u0436\u0438\u0432\u0430\u043d\u0438\u044f >12 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0441 14 \u043b\u0435\u0442 \u2014 \u0438 \u043a\u0430\u043a \u043d\u0430\u0448 \u0433\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u041c\u0438\u0445\u0442\u0430\u0432 \u0425\u0435\u0441\u0431\u0435\u0440 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043e\u0442 \u043e\u0442\u043a\u0430\u0437\u0430.", "desc": "\u041d\u0430\u0442\u0438\u0432 \u0438 \u041c\u0412\u0414 \u0442\u0440\u0435\u0431\u0443\u044e\u0442 \u0444\u0435\u0434\u0435\u0440\u0430\u043b\u044c\u043d\u044b\u0435/\u043d\u0430\u0446\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0435 \u0441\u043f\u0440\u0430\u0432\u043a\u0438 \u043e \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 \u0441 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u043c \u0438\u0437 \u0441\u0442\u0440\u0430\u043d\u044b \u0433\u0440\u0430\u0436\u0434\u0430\u043d\u0441\u0442\u0432\u0430 \u0418 \u043a\u0430\u0436\u0434\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u044b, \u0433\u0434\u0435 \u0432\u044b \u043f\u0440\u043e\u0436\u0438\u0432\u0430\u043b\u0438 \u0431\u043e\u043b\u0435\u0435 12 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0441 14 \u043b\u0435\u0442. \u041a\u0440\u043e\u043c\u0435 \u0442\u043e\u0433\u043e, \u0432 \u0440\u0430\u0437\u0432\u0435\u0440\u043d\u0443\u0442\u044b\u0445 \u0441\u043f\u0440\u0430\u0432\u043a\u0430\u0445 \u0447\u0430\u0441\u0442\u043e \u0432\u0441\u043f\u043b\u044b\u0432\u0430\u044e\u0442 \u0441\u0442\u0430\u0440\u044b\u0435 \u0437\u0430\u043a\u0440\u044b\u0442\u044b\u0435 \u0438\u043b\u0438 \u043f\u043e\u0433\u0430\u0448\u0435\u043d\u043d\u044b\u0435 \u0434\u0435\u043b\u0430.", "trapTitle": "\ud83d\udea8 \u041d\u0435\u0432\u0435\u0440\u043d\u044b\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044f \u0438 \u043e\u0442\u043a\u0430\u0437 \u0437\u0430 \u0441\u043e\u043a\u0440\u044b\u0442\u0438\u0435 \u0441\u0442\u0430\u0440\u043e\u0433\u043e \u044d\u043f\u0438\u0437\u043e\u0434\u0430", "trapDesc": "\u041e\u0442\u043c\u0435\u0442\u043a\u0430 \u00ab\u0421\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0435\u0439 \u043d\u0435\u0442\u00bb \u0432 \u0430\u043d\u043a\u0435\u0442\u0435 \u0410\u0448/456 \u043f\u0440\u0438 \u043d\u0430\u043b\u0438\u0447\u0438\u0438 \u0432 \u0441\u043f\u0440\u0430\u0432\u043a\u0435 \u0441\u0442\u0430\u0440\u043e\u0433\u043e \u043f\u043e\u0433\u0430\u0448\u0435\u043d\u043d\u043e\u0433\u043e \u0438\u043b\u0438 \u0437\u0430\u043a\u0440\u044b\u0442\u043e\u0433\u043e \u0434\u0435\u043b\u0430 \u043f\u0440\u0438\u0432\u043e\u0434\u0438\u0442 \u043a \u043d\u0435\u043c\u0435\u0434\u043b\u0435\u043d\u043d\u043e\u043c\u0443 \u043e\u0442\u043a\u0430\u0437\u0443 \u0437\u0430 \u043f\u0440\u0435\u0434\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u043b\u043e\u0436\u043d\u044b\u0445 \u0441\u0432\u0435\u0434\u0435\u043d\u0438\u0439.", "winTitle": "\u26a1 \u0427\u0435\u043a-\u043b\u0438\u0441\u0442 \u043f\u043e \u0441\u0442\u0440\u0430\u043d\u0430\u043c + \u0413\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u043f\u0438\u0441\u044c\u043c\u0430-\u043f\u043e\u044f\u0441\u043d\u0435\u043d\u0438\u044f \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (\u041c\u0438\u0445\u0442\u0430\u0432 \u0425\u0435\u0441\u0431\u0435\u0440)", "winDesc": "\u041d\u0430\u0448 \u0434\u0432\u0438\u0436\u043e\u043a \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u0444\u043e\u0440\u043c\u0438\u0440\u0443\u0435\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0435 \u044e\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u043f\u0438\u0441\u044c\u043c\u043e-\u043f\u043e\u044f\u0441\u043d\u0435\u043d\u0438\u0435 \u043e \u0440\u0435\u0430\u0431\u0438\u043b\u0438\u0442\u0430\u0446\u0438\u0438 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (\u041c\u0438\u0445\u0442\u0430\u0432 \u0425\u0435\u0441\u0431\u0435\u0440) \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u043e\u0441\u0442\u044c \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u0439 \u0434\u043e \u043f\u043e\u0434\u0430\u0447\u0438.", "saves": "\u23f1\ufe0f \u041f\u0440\u0435\u0434\u043e\u0442\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043e\u0442\u043a\u0430\u0437\u044b \u0441\u043b\u0443\u0436\u0431\u044b \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u0438 \u0438 6 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0437\u0430\u0434\u0435\u0440\u0436\u0435\u043a", "tools": [{"label": "\u2696\ufe0f \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0433\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u041c\u0438\u0445\u0442\u0430\u0432 \u0425\u0435\u0441\u0431\u0435\u0440 \u0438 8 \u0430\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 ($89\u2013$149) \u2192", "url": "/ru/pricing/?sku=forms_life_149&lang=ru", "kind": "paid"}, {"label": "\ud83d\udc51 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u041f\u043e\u043b\u043d\u044b\u0439 \u041f\u043e\u0436\u0438\u0437\u043d\u0435\u043d\u043d\u044b\u0439 \u0429\u0438\u0442 \u0421\u043e\u043b\u043e + \u0418\u0418-\u0410\u0443\u0434\u0438\u0442 ($399) \u2192", "url": "/ru/pricing/?sku=suite_solo_life_399&lang=ru", "kind": "paid"}, {"label": "\ud83c\udfdb\ufe0f \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u0430 \u0432 \u041c\u0412\u0414 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=ru", "kind": "concierge"}]}, {"tag": "\u0411\u041b\u041e\u041a 4 \u0418\u0417 9 \u2022 \u0421 \u0422\u0423\u0420\u0418\u0421\u0422\u0418\u0427\u0415\u0421\u041a\u041e\u0419 \u0412\u0418\u0417\u042b B/2 \u041d\u0410 \u0413\u041e\u0421. \u0413\u0418\u042e\u0420 (\u0412\u0410\u0410\u0414\u0410\u0422 \u0425\u0410\u0420\u0418\u0413\u0418\u041c)", "shortTag": "\u0411\u041b\u041e\u041a 4 \u2022 \u0420\u0410\u0417\u0420\u0415\u0428\u0415\u041d\u0418\u0415 \u0412\u0410\u0410\u0414\u0410\u0422 \u0425\u0410\u0420\u0418\u0413\u0418\u041c", "icon": "\ud83c\udfdb\ufe0f", "title": "\u0412 \u0418\u0437\u0440\u0430\u0438\u043b\u0435 \u043f\u043e \u0422\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0439 \u0412\u0438\u0437\u0435 B/2 (90 \u0414\u043d\u0435\u0439)? \u041a\u0430\u043a \u041f\u0440\u043e\u0439\u0442\u0438 \u041a\u043e\u043c\u0438\u0441\u0441\u0438\u044e \u0418\u0441\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0439 (\u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c)", "shortDesc": "\u0422\u0443\u0440\u0438\u0441\u0442\u0430\u043c \u0437\u0430\u043a\u0440\u044b\u0442 \u0434\u043e\u0441\u0442\u0443\u043f \u043a \u0433\u043e\u0441. \u0433\u0438\u044e\u0440\u0443 \u0431\u0435\u0437 \u043f\u0438\u0441\u044c\u043c\u0435\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043d\u0438\u044f \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c. \u0423\u0437\u043d\u0430\u0439\u0442\u0435, \u043a\u0430\u043a \u043d\u0430\u0448 \u0433\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u043f\u0435\u0442\u0438\u0446\u0438\u0439 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0438 \u0431\u043b\u0430\u043d\u043a \u0410\u0448/1 \u0441\u043e\u0437\u0434\u0430\u044e\u0442 \u0431\u0440\u043e\u043d\u0435\u0431\u043e\u0439\u043d\u043e\u0435 \u0434\u043e\u0441\u044c\u0435.", "desc": "\u0418\u043d\u043e\u0441\u0442\u0440\u0430\u043d\u0435\u0446 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435 \u043f\u043e \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0439 \u0432\u0438\u0437\u0435 B/2 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0437\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f \u0432 \u0433\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043d\u043d\u044b\u0439 \u0443\u043b\u044c\u043f\u0430\u043d \u0433\u0438\u044e\u0440\u0430 (\u041d\u0430\u0442\u0438\u0432). \u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c\u043e \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043d\u0438\u0435 \u041a\u043e\u043c\u0438\u0441\u0441\u0438\u0438 \u043f\u043e \u0438\u0441\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f\u043c (\u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c), \u0434\u043e\u043a\u0430\u0437\u0430\u0432 \u0441\u0432\u044f\u0437\u044c \u0441 \u043e\u0431\u0449\u0438\u043d\u043e\u0439, \u043d\u0430\u043b\u0438\u0447\u0438\u0435 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430, \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0449\u0435\u0439 \u0441\u0435\u043c\u044c\u0438 \u0438 100% \u043b\u0435\u0433\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u0442\u0430\u0442\u0443\u0441 \u043f\u0440\u0435\u0431\u044b\u0432\u0430\u043d\u0438\u044f.", "trapTitle": "\ud83d\uded1 \u041d\u0435\u0444\u043e\u0440\u043c\u0430\u043b\u044c\u043d\u043e\u0435 \u043f\u0440\u043e\u0448\u0435\u043d\u0438\u0435 \u043d\u0430 \u0430\u043d\u0433\u043b\u0438\u0439\u0441\u043a\u043e\u043c \u0438 \u043f\u0440\u0435\u0434\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043e \u0432\u044b\u0435\u0437\u0434\u0435 \u0437\u0430 14 \u0434\u043d\u0435\u0439", "trapDesc": "\u041f\u043e\u0434\u0430\u0447\u0430 \u0437\u0430\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u0432 \u0441\u0432\u043e\u0431\u043e\u0434\u043d\u043e\u0439 \u0444\u043e\u0440\u043c\u0435 \u0438\u043b\u0438 \u043e\u0431\u0440\u0430\u0449\u0435\u043d\u0438\u0435 \u043f\u043e\u0441\u043b\u0435 \u0438\u0441\u0442\u0435\u0447\u0435\u043d\u0438\u044f 90 \u0434\u043d\u0435\u0439 \u0432\u0438\u0437\u044b B/2 \u0432\u0435\u0434\u0435\u0442 \u043a \u043c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u043e\u043c\u0443 \u043e\u0442\u043a\u0430\u0437\u0443 \u0438 \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u044e \u043f\u043e\u043a\u0438\u043d\u0443\u0442\u044c \u0418\u0437\u0440\u0430\u0438\u043b\u044c \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 14 \u0434\u043d\u0435\u0439.", "winTitle": "\u26a1 \u0417\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u044b\u0439 \u0431\u043b\u0430\u043d\u043a \u0410\u0448/1 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 + \u0416\u0443\u0440\u043d\u0430\u043b \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438 \u0438 \u0420\u0430\u0432\u0432\u0438\u043d-\u043a\u0443\u0440\u0430\u0442\u043e\u0440", "winDesc": "\u041d\u0430\u0448 \u0434\u0432\u0438\u0436\u043e\u043a \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u0431\u043b\u0430\u043d\u043a \u0410\u0448/1 \u0438 \u043f\u0435\u0442\u0438\u0446\u0438\u044e \u0432 \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435, \u0416\u0443\u0440\u043d\u0430\u043b \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438 \u0444\u0438\u043a\u0441\u0438\u0440\u0443\u0435\u0442 \u0432\u0430\u0448\u0438 \u0428\u0430\u0431\u0431\u0430\u0442\u044b \u0438 \u0443\u0440\u043e\u043a\u0438 \u0434\u043b\u044f \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u0438 \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043f\u0438\u0441\u0435\u043c, \u0430 \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436-\u0441\u043b\u0443\u0436\u0431\u0430 \u043f\u043e\u0434\u0431\u0438\u0440\u0430\u0435\u0442 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 6\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u0432\u0430\u0448 \u043b\u0435\u0433\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435", "tools": [{"label": "\ud83c\udfdb\ufe0f \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0431\u043b\u0430\u043d\u043a \u0410\u0448/1 \u0438 \u0433\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u043f\u0435\u0442\u0438\u0446\u0438\u0438 \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c ($89\u2013$149) \u2192", "url": "/ru/pricing/?sku=forms_life_149&lang=ru", "kind": "paid"}, {"label": "\ud83d\udd4d \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0420\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=ru", "kind": "concierge"}, {"label": "\ud83d\udcc5 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0416\u0443\u0440\u043d\u0430\u043b \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438 \u0434\u043b\u044f \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0439 \u0440\u0430\u0432\u0432\u0438\u043d\u0430 \u2192", "url": "/app/?module=logger&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 5 \u0418\u0417 9 \u2022 \u0414\u0412\u041e\u0419\u041d\u041e\u0419 \u0422\u0420\u0415\u041a: \u0421\u0422\u0423\u041f\u0420\u041e (5.2.0008) + \u0413\u041e\u0421. \u0413\u0418\u042e\u0420 (\u041f. \u05d2.10)", "shortTag": "\u0411\u041b\u041e\u041a 5 \u2022 \u0414\u0412\u041e\u0419\u041d\u041e\u0419 \u0422\u0420\u0415\u041a \u0421\u0422\u0423\u041f\u0420\u041e + \u0413\u0418\u042e\u0420", "icon": "\ud83d\udc6b", "title": "\u0421\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044f \u0414\u0432\u043e\u0439\u043d\u043e\u0433\u043e \u0422\u0440\u0435\u043a\u0430: \u0421\u0442\u0443\u043f\u0435\u043d\u0447\u0430\u0442\u0430\u044f \u041f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u0430 \u0421\u0422\u0423\u041f\u0420\u041e (5.2.0008) \u0438 \u0413\u0438\u044e\u0440 \u041e\u0434\u043d\u043e\u0432\u0440\u0435\u043c\u0435\u043d\u043d\u043e", "shortDesc": "\u041f\u043e\u0447\u0435\u043c\u0443 \u043f\u0430\u0440\u0430\u043c \u0441 \u0433\u0440\u0430\u0436\u0434\u0430\u043d\u0438\u043d\u043e\u043c \u0418\u0437\u0440\u0430\u0438\u043b\u044f \u0432\u044b\u0433\u043e\u0434\u043d\u043e \u0441\u043d\u0430\u0447\u0430\u043b\u0430 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0440\u0430\u0431\u043e\u0447\u0443\u044e \u0432\u0438\u0437\u0443 B/1 \u043f\u043e \u0421\u0422\u0423\u041f\u0420\u041e \u041f\u0410\u0420\u0410\u041b\u041b\u0415\u041b\u042c\u041d\u041e \u0441 \u043f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u043a\u043e\u0439 \u043a \u0433\u0438\u044e\u0440\u0443 \u2014 \u0438 \u043a\u0430\u043a VIP-\u043f\u0430\u043a\u0435\u0442 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u043e\u0431\u0430 \u043f\u0440\u043e\u0446\u0435\u0441\u0441\u0430.", "desc": "\u0415\u0441\u043b\u0438 \u0432\u044b \u0441\u043e\u0441\u0442\u043e\u0438\u0442\u0435 \u0432 \u0431\u0440\u0430\u043a\u0435 \u0438\u043b\u0438 \u0444\u0430\u043a\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0445 \u043e\u0442\u043d\u043e\u0448\u0435\u043d\u0438\u044f\u0445 \u0441 \u0433\u0440\u0430\u0436\u0434\u0430\u043d\u0438\u043d\u043e\u043c \u0418\u0437\u0440\u0430\u0438\u043b\u044f \u0438 \u0445\u043e\u0442\u0438\u0442\u0435 \u043f\u0440\u043e\u0439\u0442\u0438 \u0433\u0438\u044e\u0440, \u0437\u0430\u043f\u0443\u0441\u043a \u0441\u0442\u0443\u043f\u0435\u043d\u0447\u0430\u0442\u043e\u0439 \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u044b \u0421\u0422\u0423\u041f\u0420\u041e (\u0414\u0438\u0440\u0435\u043a\u0442\u0438\u0432\u0430 5.2.0008 \u0438\u043b\u0438 5.2.0009) \u0434\u0430\u0435\u0442 \u0432\u0430\u043c \u043b\u0435\u0433\u0430\u043b\u044c\u043d\u0443\u044e \u0440\u0430\u0431\u043e\u0447\u0443\u044e \u0432\u0438\u0437\u0443 B/1 \u0443\u0436\u0435 \u0447\u0435\u0440\u0435\u0437 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0438 \u0437\u0430\u043a\u043e\u043d\u043d\u043e\u0435 \u043f\u0440\u0430\u0432\u043e \u0443\u0447\u0438\u0442\u044c\u0441\u044f \u043d\u0430 \u0433\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u043c \u0433\u0438\u044e\u0440\u0435 \u043f\u043e \u043f\u0443\u043d\u043a\u0442\u0443 \u05d2.10.", "trapTitle": "\u26a0\ufe0f \u041b\u043e\u0432\u0443\u0448\u043a\u0430 \u043d\u0435\u0441\u043e\u0433\u043b\u0430\u0441\u043e\u0432\u0430\u043d\u043d\u044b\u0445 \u0437\u0430\u044f\u0432\u043b\u0435\u043d\u0438\u0439 \u043c\u0435\u0436\u0434\u0443 \u041c\u0412\u0414 \u0438 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u043e\u043c", "trapDesc": "\u041f\u043e\u0434\u0430\u0447\u0430 \u043f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u0432\u044b\u0445 \u0430\u043d\u043a\u0435\u0442 \u0432 \u041c\u0412\u0414 \u0438 \u0440\u0430\u0432\u0432\u0438\u043d\u0441\u043a\u0438\u0439 \u0441\u0443\u0434 \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043a\u0430\u043a \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0438\u0435 \u0440\u0430\u0431\u043e\u0447\u0435\u0439 \u0432\u0438\u0437\u044b, \u0442\u0430\u043a \u0438 \u0434\u043e\u043f\u0443\u0441\u043a \u043a \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0443.", "winTitle": "\u26a1 VIP-\u041f\u0430\u043a\u0435\u0442 \u0434\u043b\u044f \u041f\u0430\u0440 (\u0410\u043d\u043a\u0435\u0442\u0430 \u0410\u0448/6 + \u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0430\u0446\u0438\u044f 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 + 700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430)", "winDesc": "\u041d\u0430\u0448\u0430 \u043f\u043b\u0430\u0442\u0444\u043e\u0440\u043c\u0430 \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 29-\u0441\u0442\u0440\u0430\u043d\u0438\u0447\u043d\u043e\u0435 \u0434\u043e\u0441\u044c\u0435 \u0410\u0448/6 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435, \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u0435\u0442 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 \u043f\u043e 300 \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u043f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u043e\u0433\u043e \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u041c\u0412\u0414 \u0438 \u0433\u043e\u0442\u043e\u0432\u0438\u0442 \u043e\u0431\u043e\u0438\u0445 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u043e\u0432 \u043a 700 \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430.", "saves": "\u23f1\ufe0f \u0414\u0430\u0435\u0442 \u043f\u0440\u0430\u0432\u043e \u043d\u0430 \u0440\u0430\u0431\u043e\u0442\u0443 \u043d\u0430 9\u201318 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0440\u0430\u043d\u044c\u0448\u0435 \u043f\u0430\u0440\u0430\u043b\u043b\u0435\u043b\u044c\u043d\u043e \u0441 \u0433\u0438\u044e\u0440\u043e\u043c", "tools": [{"label": "\ud83d\udc51 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u041f\u043e\u043b\u043d\u044b\u0439 VIP-\u041f\u0430\u043a\u0435\u0442 \u0434\u043b\u044f \u041f\u0430\u0440 \u043d\u0430 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 + \u0418\u0418-\u0410\u0443\u0434\u0438\u0442 ($649) \u2192", "url": "/ru/pricing/?sku=vip_couple_649&lang=ru", "kind": "paid"}, {"label": "\ud83d\udcf1 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0440\u0435\u043d\u0430\u0436\u0435\u0440 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0421\u0422\u0423\u041f\u0420\u041e \u043d\u0430 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 ($75\u2013$229) \u2192", "url": "/ru/pricing/?sku=couples_life_229&lang=ru", "kind": "paid"}, {"label": "\ud83d\udc8d \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0430\u043a\u0435\u0442 \u0420\u0430\u0432\u0432\u0438\u043d + \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 \u0434\u043b\u044f \u043f\u0430\u0440\u044b ($0 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=ru", "kind": "concierge"}]}, {"tag": "\u0411\u041b\u041e\u041a 6 \u0418\u0417 9 \u2022 \u0420\u0410\u0412\u0412\u0418\u041d, \u041c\u0410\u0414\u0420\u0418\u0425\u0410\u0422 \u041a\u0410\u041b\u0410, 700 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0418 56 \u041f\u0415\u0421\u0415\u041d \u0428\u0410\u0411\u0411\u0410\u0422\u0410", "shortTag": "\u0411\u041b\u041e\u041a 6 \u2022 700 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0418 56 \u041f\u0415\u0421\u0415\u041d", "icon": "\ud83d\udcd6", "title": "\u042d\u043a\u0437\u0430\u043c\u0435\u043d\u0443\u044e\u0442 \u041e\u0431\u043e\u0438\u0445 \u041f\u0430\u0440\u0442\u043d\u0435\u0440\u043e\u0432! \u041f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0439 \u0420\u0430\u0432\u0432\u0438\u043d, \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430, 700 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0438 56 \u041f\u0435\u0441\u0435\u043d", "shortDesc": "\u041f\u043e\u0447\u0435\u043c\u0443 \u0443\u0447\u0435\u0431\u0430 \u0443 \u043d\u0435\u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u043f\u0440\u0435\u043f\u043e\u0434\u0430\u0432\u0430\u0442\u0435\u043b\u044f \u0441\u0442\u043e\u0438\u0442 \u0433\u043e\u0434\u0430 \u043f\u043e\u0442\u0435\u0440\u0438 \u0432\u0440\u0435\u043c\u0435\u043d\u0438, \u043f\u043e\u0447\u0435\u043c\u0443 \u0441\u0443\u0434\u044c\u0438 \u043f\u0440\u043e\u0441\u044f\u0442 \u0441\u043f\u0435\u0442\u044c \u041a\u0438\u0434\u0443\u0448 \u0438 \u0411\u0440\u0430\u0445\u043e\u0442 \u0432\u0441\u043b\u0443\u0445, \u0438 \u043a\u0430\u043a \u043d\u0430\u0448 \u0442\u0440\u0435\u043d\u0430\u0436\u0435\u0440 700 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a + 56 \u043f\u0435\u0441\u0435\u043d \u0433\u043e\u0442\u043e\u0432\u0438\u0442 \u0432\u0430\u0441.", "desc": "\u0414\u0430\u0436\u0435 \u0435\u0441\u043b\u0438 \u043e\u0434\u0438\u043d \u0438\u0437 \u0441\u0443\u043f\u0440\u0443\u0433\u043e\u0432 \u2014 \u0438\u0437\u0440\u0430\u0438\u043b\u044c\u0442\u044f\u043d\u0438\u043d \u0438 \u0435\u0432\u0440\u0435\u0439 \u043f\u043e \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044e, \u0411\u0435\u0439\u0442-\u0414\u0438\u043d \u0442\u0440\u0435\u0431\u0443\u0435\u0442, \u0447\u0442\u043e\u0431\u044b \u041e\u0411\u0410 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430 \u0443\u0447\u0438\u043b\u0438\u0441\u044c \u0443 \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430 (\u0420\u0430\u0432 \u041c\u0435\u043b\u0430\u0432\u0435), \u043f\u0440\u043e\u0448\u043b\u0438 \u043a\u0443\u0440\u0441 \u0447\u0438\u0441\u0442\u043e\u0442\u044b \u0441\u0435\u043c\u044c\u0438 \u0443 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0439 \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 \u0438 \u0441\u0434\u0430\u043b\u0438 \u0443\u0441\u0442\u043d\u044b\u0439 \u044d\u043a\u0437\u0430\u043c\u0435\u043d (700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0441\u0443\u0434\u0430 + 56 \u043f\u0435\u0441\u0435\u043d \u0428\u0430\u0431\u0431\u0430\u0442\u0430, \u043c\u043e\u043b\u0438\u0442\u0432 \u0428\u0430\u0445\u0430\u0440\u0438\u0442 \u0438 \u0431\u043b\u0430\u0433\u043e\u0441\u043b\u043e\u0432\u0435\u043d\u0438\u0439 \u0432\u0441\u043b\u0443\u0445 \u043f\u0435\u0440\u0435\u0434 \u0441\u0443\u0434\u044c\u044f\u043c\u0438).", "trapTitle": "\ud83d\ude30 \u041d\u0435\u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0435 \u043a\u0443\u0440\u0441\u044b \u0438 \u0441\u0442\u0443\u043f\u043e\u0440 \u043f\u0440\u0438 \u043f\u0435\u043d\u0438\u0438 \u041a\u0438\u0434\u0443\u0448\u0430 \u043f\u0435\u0440\u0435\u0434 \u0441\u0443\u0434\u044c\u044f\u043c\u0438", "trapDesc": "\u0420\u0430\u0441\u0442\u0435\u0440\u044f\u043d\u043d\u043e\u0441\u0442\u044c, \u043a\u043e\u0433\u0434\u0430 \u0441\u0443\u0434\u044c\u044f \u043f\u0440\u043e\u0441\u0438\u0442 \u043f\u0440\u043e\u043f\u0435\u0442\u044c \u041a\u0438\u0434\u0443\u0448, \u0410\u0432\u0434\u0430\u043b\u0443 \u0438\u043b\u0438 \u0411\u0438\u0440\u043a\u0430\u0442 \u0445\u0430-\u041c\u0430\u0437\u043e\u043d, \u043f\u0440\u0438\u0432\u043e\u0434\u0438\u0442 \u043a \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0439 \u043e\u0442\u0441\u0440\u043e\u0447\u043a\u0435 \u0440\u0435\u0448\u0435\u043d\u0438\u044f \u0441\u0443\u0434\u0430 \u043d\u0430 6 \u043c\u0435\u0441\u044f\u0446\u0435\u0432.", "winTitle": "\u26a1 \u0421\u0438\u043c\u0443\u043b\u044f\u0442\u043e\u0440 700 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a + \u041a\u0430\u0440\u0430\u043e\u043a\u0435 56 \u043f\u0435\u0441\u0435\u043d \u0441 \u0418\u0418 + \u041f\u043e\u0434\u0431\u043e\u0440 \u0420\u0430\u0432\u0432\u0438\u043d\u0430 \u0438 \u041c\u0430\u0434\u0440\u0438\u0445\u0438", "winDesc": "\u041c\u044b \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u043c \u0432\u0430\u0441 \u043a \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u043c \u0440\u0430\u0432\u0432\u0438\u043d\u0430\u043c \u0438 \u043c\u0430\u0434\u0440\u0438\u0445\u043e\u0442 \u043a\u0430\u043b\u0430 \u043f\u043e \u0432\u0441\u0435\u043c\u0443 \u0418\u0437\u0440\u0430\u0438\u043b\u044e \u0438 \u0442\u0440\u0435\u043d\u0438\u0440\u0443\u0435\u043c \u043f\u043e \u0432\u0441\u0435\u043c 700 \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0438 56 \u043f\u0435\u0441\u043d\u044f\u043c/\u043c\u043e\u043b\u0438\u0442\u0432\u0430\u043c \u0441 \u0440\u0443\u0441\u0441\u043a\u043e\u0439 \u0444\u043e\u043d\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0439 \u0442\u0440\u0430\u043d\u0441\u043b\u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0435\u0439 \u0438 \u0418\u0418-\u043e\u0446\u0435\u043d\u043a\u043e\u0439 \u043f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u044f.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 6\u201318 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0438 \u0438\u0441\u043a\u043b\u044e\u0447\u0430\u0435\u0442 \u043e\u0442\u0441\u0440\u043e\u0447\u043a\u0438 \u043d\u0430 \u0441\u0443\u0434\u0435 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430", "tools": [{"label": "\ud83d\udd4d \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 700 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 + 56 \u043f\u0435\u0441\u0435\u043d \u0441 \u0418\u0418 ($149\u2013$249) \u2192", "url": "/ru/pricing/?sku=bd_suite_life_249&lang=ru", "kind": "paid"}, {"label": "\ud83e\udd1d \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0445 \u0420\u0430\u0432\u0432\u0438\u043d\u0430 + \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 ($0 \u0440\u0430\u0441\u0447\u0435\u0442) \u2192", "url": "/concierge-booking/?sku=concierge_couple_499&lang=ru", "kind": "concierge"}, {"label": "\ud83c\udfb5 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u043f\u0440\u043e\u0442\u0435\u0441\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c 2 \u043f\u0435\u0441\u043d\u0438 \u043a\u0430\u0440\u0430\u043e\u043a\u0435 \u0438 4 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0441\u0443\u0434\u0430 \u2192", "url": "/app/?module=songs-prayers&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 7 \u0418\u0417 9 \u2022 \u041f\u0415\u0420\u0415\u041a\u0420\u0415\u0421\u0422\u041d\u042b\u0419 \u0414\u041e\u041f\u0420\u041e\u0421 \u041f\u0410\u0420 \u0418\u0417 300 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0412 \u0420\u0410\u0417\u041d\u042b\u0425 \u041a\u041e\u041c\u041d\u0410\u0422\u0410\u0425", "shortTag": "\u0411\u041b\u041e\u041a 7 \u2022 300 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0418\u041d\u0422\u0415\u0420\u0412\u042c\u042e \u041f\u0410\u0420", "icon": "\ud83d\udcf1", "title": "\u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044c \u0441 \u041f\u0430\u0440\u0442\u043d\u0435\u0440\u043e\u043c \u043d\u0430 2 \u0422\u0435\u043b\u0435\u0444\u043e\u043d\u0430\u0445 \u043f\u043e \u0412\u0441\u0435\u043c 300 \u0412\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u0414\u043e \u0418\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u041c\u0412\u0414 \u0432 \u0420\u0430\u0437\u043d\u044b\u0445 \u041a\u043e\u043c\u043d\u0430\u0442\u0430\u0445", "shortDesc": "\u041a\u0430\u0436\u0434\u044b\u0439 \u0433\u043e\u0434 5-\u043b\u0435\u0442\u043d\u0435\u0439 \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u044b \u0421\u0422\u0423\u041f\u0420\u041e \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u044b \u041c\u0412\u0414 \u0434\u043e\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u044e\u0442 \u0432\u0430\u0441 \u0438 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430 \u0432 \u0440\u0430\u0437\u043d\u044b\u0445 \u043a\u0430\u0431\u0438\u043d\u0435\u0442\u0430\u0445. \u0422\u0440\u0435\u043d\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044c \u0432 \u043d\u0430\u0448\u0435\u043c \u0434\u0435\u0442\u0435\u043a\u0442\u043e\u0440\u0435 \u043f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u0439 \u043d\u0430 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432.", "desc": "\u041a\u0430\u0436\u0434\u044b\u0439 \u0433\u043e\u0434 \u0432 \u0442\u0435\u0447\u0435\u043d\u0438\u0435 5 \u043b\u0435\u0442 \u0441\u0442\u0443\u043f\u0435\u043d\u0447\u0430\u0442\u043e\u0439 \u043f\u0440\u043e\u0446\u0435\u0434\u0443\u0440\u044b \u0421\u0422\u0423\u041f\u0420\u041e (\u0414\u0438\u0440\u0435\u043a\u0442\u0438\u0432\u044b 5.2.0008 / 5.2.0009) \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0438 \u041c\u0412\u0414 \u0440\u0430\u0437\u0432\u043e\u0434\u044f\u0442 \u0441\u0443\u043f\u0440\u0443\u0433\u043e\u0432 \u043f\u043e \u0440\u0430\u0437\u043d\u044b\u043c \u043a\u0430\u0431\u0438\u043d\u0435\u0442\u0430\u043c \u0438 \u0437\u0430\u0434\u0430\u044e\u0442 \u0438\u043d\u0442\u0438\u043c\u043d\u044b\u0435 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u0438\u0437 \u043d\u0430\u0448\u0435\u0439 \u0431\u0430\u0437\u044b \u0432 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043f\u043e 10 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f\u043c \u0431\u044b\u0442\u0430 (\u0437\u043d\u0430\u043a\u043e\u043c\u0441\u0442\u0432\u043e, \u043f\u043b\u0430\u043d\u0438\u0440\u043e\u0432\u043a\u0430 \u043a\u0432\u0430\u0440\u0442\u0438\u0440\u044b, \u043e\u043f\u043b\u0430\u0442\u0430 \u0441\u0447\u0435\u0442\u043e\u0432, \u0443\u0442\u0440\u043e, \u0440\u043e\u0434\u0441\u0442\u0432\u0435\u043d\u043d\u0438\u043a\u0438, \u043f\u0440\u0430\u0437\u0434\u043d\u0438\u043a\u0438, \u0444\u0438\u043d\u0430\u043d\u0441\u044b, \u0434\u0435\u0442\u0438). \u041e\u0442\u0432\u0435\u0442\u044b \u0441\u0432\u0435\u0440\u044f\u044e\u0442\u0441\u044f \u0441\u043b\u043e\u0432\u043e \u0432 \u0441\u043b\u043e\u0432\u043e.", "trapTitle": "\ud83d\udea9 \u041a\u0430\u043a \u041d\u0430\u0441\u0442\u043e\u044f\u0449\u0438\u0435 \u041f\u0430\u0440\u044b \u0417\u0430\u0432\u0430\u043b\u0438\u0432\u0430\u044e\u0442 \u041f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u043e\u0435 \u0418\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u0432 \u041c\u0412\u0414", "trapDesc": "\u041f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u044f \u0438\u0437-\u0437\u0430 \u0432\u043e\u043b\u043d\u0435\u043d\u0438\u044f \u0432 \u043c\u0435\u043b\u043e\u0447\u0430\u0445 (\u043a\u0442\u043e \u043f\u043b\u0430\u0442\u0438\u043b \u0437\u0430 \u044d\u043b\u0435\u043a\u0442\u0440\u0438\u0447\u0435\u0441\u0442\u0432\u043e, \u043a\u0442\u043e \u043d\u0430 \u043a\u0430\u043a\u043e\u0439 \u0441\u0442\u043e\u0440\u043e\u043d\u0435 \u043a\u0440\u043e\u0432\u0430\u0442\u0438 \u0441\u043f\u0438\u0442, \u0447\u0442\u043e \u0435\u043b\u0438 \u0432 \u043f\u0440\u043e\u0448\u043b\u0443\u044e \u043f\u044f\u0442\u043d\u0438\u0446\u0443) \u0432\u044b\u0437\u044b\u0432\u0430\u044e\u0442 \u0437\u0430\u043c\u043e\u0440\u043e\u0437\u043a\u0443 \u0434\u0435\u043b\u0430 \u043d\u0430 6\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432.", "winTitle": "\u26a1 \u0416\u0438\u0432\u0430\u044f \u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0430\u0446\u0438\u044f \u043d\u0430 2 \u0422\u0435\u043b\u0435\u0444\u043e\u043d\u0430\u0445 (300 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 + \u0420\u0435\u0436\u0438\u043c \u042d\u043a\u0437\u0430\u043c\u0435\u043d\u0430 \u043d\u0430 80 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432)", "winDesc": "\u0421\u0432\u044f\u0436\u0438\u0442\u0435 \u0434\u0432\u0430 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 \u043f\u0440\u044f\u043c\u043e \u043d\u0430 \u0434\u0438\u0432\u0430\u043d\u0435: \u043e\u0442\u0432\u0435\u0447\u0430\u0439\u0442\u0435 \u043a\u0430\u0436\u0434\u044b\u0439 \u043d\u0430 \u0441\u0432\u043e\u0435\u043c \u044f\u0437\u044b\u043a\u0435 \u043d\u0430 \u0432\u0441\u0435 300 \u0440\u0435\u0430\u043b\u044c\u043d\u044b\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u041c\u0412\u0414 \u0438 \u043c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u043e \u0432\u0438\u0434\u044c\u0442\u0435 \u043a\u0430\u0436\u0434\u043e\u0435 \u0440\u0430\u0441\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0434\u043e \u0432\u0438\u0437\u0438\u0442\u0430 \u043a \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u0443.", "saves": "\u23f1\ufe0f \u041f\u0440\u0435\u0434\u043e\u0442\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0437\u0430\u043c\u043e\u0440\u043e\u0437\u043a\u0438 \u043d\u0430 6\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0438 \u0437\u0430\u043b\u043e\u0433\u0438 \u0432 30 000 \u20aa", "tools": [{"label": "\ud83d\udcf1 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0440\u0435\u043d\u0430\u0436\u0435\u0440 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0430 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 ($75\u2013$229) \u2192", "url": "/ru/pricing/?sku=couples_life_229&lang=ru", "kind": "paid"}, {"label": "\ud83d\udc51 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u041f\u043e\u043b\u043d\u044b\u0439 VIP-\u041f\u0430\u043a\u0435\u0442 \u0434\u043b\u044f \u041f\u0430\u0440 + \u0418\u0418-\u0410\u0443\u0434\u0438\u0442 \u0434\u043e\u0441\u044c\u0435 ($649) \u2192", "url": "/ru/pricing/?sku=vip_couple_649&lang=ru", "kind": "paid"}, {"label": "\ud83e\uddea \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u043f\u0440\u043e\u0439\u0442\u0438 4 \u0432\u043e\u043f\u0440\u043e\u0441\u0430 \u043f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u043e\u0433\u043e \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u0432 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0438 \u2192", "url": "/app/?module=couples&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 8 \u0418\u0417 9 \u2022 8 \u041e\u0424\u0418\u0426\u0418\u0410\u041b\u042c\u041d\u042b\u0425 \u0410\u041d\u041a\u0415\u0422 \u041c\u0412\u0414 \u041d\u0410 \u0418\u0412\u0420\u0418\u0422\u0415 \u0418 \u0414\u0415\u041a\u041e\u0414\u0415\u0420 \u041b\u0418\u0421\u0422\u041e\u0412 \u0422\u0420\u0415\u0411\u041e\u0412\u0410\u041d\u0418\u0419", "shortTag": "\u0411\u041b\u041e\u041a 8 \u2022 8 \u0410\u041d\u041a\u0415\u0422 \u041c\u0412\u0414 \u041d\u0410 \u0418\u0412\u0420\u0418\u0422\u0415", "icon": "\ud83d\udda8\ufe0f", "title": "\u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043d\u0430 \u0420\u0443\u0441\u0441\u043a\u043e\u043c \u2192 \u0420\u0430\u0441\u043f\u0435\u0447\u0430\u0442\u0430\u0439\u0442\u0435 \u0412\u0441\u0435 8 \u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u0410\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 \u043d\u0430 \u0418\u0432\u0440\u0438\u0442\u0435 (\u0410\u0448/1, \u0410\u0448/3, \u0410\u0448/6, \u0410\u0448/456)", "shortDesc": "\u0427\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0438 \u041c\u0412\u0414 \u043d\u0435 \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0442 \u0430\u043d\u043a\u0435\u0442\u044b \u043d\u0430 \u0430\u043d\u0433\u043b\u0438\u0439\u0441\u043a\u043e\u043c/\u0440\u0443\u0441\u0441\u043a\u043e\u043c \u0438 \u0437\u0430\u043a\u0440\u044b\u0432\u0430\u044e\u0442 \u0434\u0435\u043b\u0430 \u0447\u0435\u0440\u0435\u0437 30 \u0434\u043d\u0435\u0439. \u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043d\u0430 \u0440\u043e\u0434\u043d\u043e\u043c \u044f\u0437\u044b\u043a\u0435 \u0438 \u0441\u043a\u0430\u0447\u0430\u0439\u0442\u0435 \u0433\u043e\u0442\u043e\u0432\u044b\u0435 PDF-\u0431\u043b\u0430\u043d\u043a\u0438 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "desc": "\u041c\u0412\u0414 \u0418\u0437\u0440\u0430\u0438\u043b\u044f \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043f\u043e\u0434\u0430\u0447\u0443 \u0432\u0441\u0435\u0445 8 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u0431\u043b\u0430\u043d\u043a\u043e\u0432 \u0438\u0441\u043a\u043b\u044e\u0447\u0438\u0442\u0435\u043b\u044c\u043d\u043e \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (29-\u0441\u0442\u0440\u0430\u043d\u0438\u0447\u043d\u043e\u0435 \u0434\u043e\u0441\u044c\u0435 \u0421\u0422\u0423\u041f\u0420\u041e \u0410\u0448/6, \u0410\u0448/3, \u0410\u0448/1, \u0410\u043b\u0438\u044f \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435 \u0410\u0448/456, \u041c\u0420/14\u0430, \u041c\u0420/14\u0431, \u041d\u0435\u0441\u043f\u0430\u0445 \u0410\u043b\u0435\u0444, \u0411\u0438\u043e\u0433\u0440\u0430\u0444\u0438\u044f \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u0438). \u041a\u0440\u043e\u043c\u0435 \u0442\u043e\u0433\u043e, \u043b\u044e\u0431\u043e\u0439 \u043b\u0438\u0441\u0442 \u043d\u0435\u0434\u043e\u0441\u0442\u0430\u044e\u0449\u0438\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 (\u0414\u0430\u0444 \u0414\u0440\u0438\u0448\u0430\u0442 \u041c\u0438\u0441\u043c\u0430\u0445\u0438\u043c) \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u0437\u0430\u043a\u0440\u044b\u0442 \u0437\u0430 30 \u0434\u043d\u0435\u0439.", "trapTitle": "\ud83d\udcc4 \u041e\u0442\u043a\u0430\u0437 \u0432 \u043f\u0440\u0438\u0435\u043c\u0435 \u0440\u0443\u043a\u043e\u043f\u0438\u0441\u043d\u044b\u0445 \u0430\u043d\u043a\u0435\u0442 \u0438 \u0437\u0430\u043a\u0440\u044b\u0442\u0438\u0435 \u0434\u0435\u043b\u0430 \u0447\u0435\u0440\u0435\u0437 30 \u0434\u043d\u0435\u0439", "trapDesc": "\u041f\u043b\u0430\u0442\u0438\u0442\u044c \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u0430\u043c 15 000 \u20aa\u201340 000 \u20aa \u043f\u0440\u043e\u0441\u0442\u043e \u0437\u0430 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0435 PDF \u0438\u043b\u0438 \u043f\u044b\u0442\u0430\u0442\u044c\u0441\u044f \u043f\u0438\u0441\u0430\u0442\u044c \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u043e\u0442 \u0440\u0443\u043a\u0438 \u0443 \u043e\u043a\u043e\u0448\u043a\u0430 \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u0430 \u043f\u0440\u0438\u0432\u043e\u0434\u0438\u0442 \u043a \u043f\u043e\u0442\u0435\u0440\u0435 \u043e\u0447\u0435\u0440\u0435\u0434\u0438 \u0438 \u043c\u0435\u0441\u044f\u0446\u0430\u043c \u0437\u0430\u0434\u0435\u0440\u0436\u0435\u043a.", "winTitle": "\u26a1 \u041a\u0430\u043b\u0438\u0431\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 PDF-\u0448\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 + \u0413\u0438\u0434 \u043f\u043e \u043f\u043e\u0434\u043f\u0438\u0441\u044f\u043c \u0441 \u041a\u0440\u0430\u0441\u043d\u044b\u043c X", "winDesc": "\u0412\u0432\u043e\u0434\u0438\u0442\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u043d\u0430 \u0440\u0443\u0441\u0441\u043a\u043e\u043c: \u043d\u0430\u0448 \u0434\u0432\u0438\u0436\u043e\u043a \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u043b\u0430\u043d\u043a\u0438 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435, \u0441\u043e\u0437\u0434\u0430\u0435\u0442 \u0413\u0438\u0434 \u043f\u043e \u043f\u043e\u0434\u043f\u0438\u0441\u044f\u043c \u0441 \u041a\u0440\u0430\u0441\u043d\u044b\u043c X (\u0433\u0434\u0435 \u0440\u0430\u0441\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f \u043f\u0435\u0440\u0435\u0434 \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u043e\u043c) \u0438 \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u0438\u0442 \u043b\u0438\u0441\u0442\u044b \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u0439 \u041c\u0412\u0414.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 15 000 \u20aa\u201340 000 \u20aa \u043d\u0430 \u044e\u0440\u0438\u0441\u0442\u0430\u0445 \u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043e\u0442 \u0437\u0430\u043a\u0440\u044b\u0442\u0438\u044f \u0434\u0435\u043b\u0430", "tools": [{"label": "\ud83d\udda8\ufe0f \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 8 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 PDF-\u0448\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a\u043e\u0432 \u041c\u0412\u0414 ($89\u2013$149) \u2192", "url": "/ru/pricing/?sku=forms_life_149&lang=ru", "kind": "paid"}, {"label": "\u2696\ufe0f \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u0430 \u0432 \u041c\u0412\u0414 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "url": "/concierge-booking/?sku=concierge_escort_649&lang=ru", "kind": "concierge"}, {"label": "\ud83d\udccb \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0439 \u043f\u0440\u0435\u0434\u043f\u0440\u043e\u0441\u043c\u043e\u0442\u0440 8 \u0430\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 \u0438 \u0434\u0435\u043a\u043e\u0434\u0435\u0440\u0430 \u043f\u0438\u0441\u0435\u043c \u2192", "url": "/app/?module=forms&lang=ru", "kind": "free"}]}, {"tag": "\u0411\u041b\u041e\u041a 9 \u0418\u0417 9 \u2022 \u0411\u042b\u0421\u0422\u0420\u0410\u042f \u0410\u041b\u0418\u042f \u0412\u041d\u0423\u0422\u0420\u0418 \u0418\u0417\u0420\u0410\u0418\u041b\u042f (\u0428\u0418\u041d\u0423\u0419 \u041c\u0410\u0410\u041c\u0410\u0414) \u041f\u0420\u041e\u0422\u0418\u0412 \u041e\u0427\u0415\u0420\u0415\u0414\u0418 \u0412 \u0421\u041e\u0425\u041d\u0423\u0422\u0415", "shortTag": "\u0411\u041b\u041e\u041a 9 \u2022 \u0411\u042b\u0421\u0422\u0420\u0410\u042f \u0410\u041b\u0418\u042f \u0412 \u0418\u0417\u0420\u0410\u0418\u041b\u0415", "icon": "\ud83c\udfe2", "title": "\u041d\u0435 \u0416\u0434\u0438\u0442\u0435 9\u201312 \u041c\u0435\u0441\u044f\u0446\u0435\u0432 \u041e\u0447\u0435\u0440\u0435\u0434\u0438 \u0432 \u0421\u043e\u0445\u043d\u0443\u0442\u0435: \u041e\u0444\u043e\u0440\u043c\u0438\u0442\u0435 \u0410\u043b\u0438\u044e \u041f\u0440\u044f\u043c\u043e \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u0435 (\u0424\u043e\u0440\u043c\u0430 \u0410\u0448/456)", "shortDesc": "\u041a\u0430\u043a \u0438\u043c\u0435\u044e\u0449\u0438\u0435 \u043f\u0440\u0430\u0432\u043e \u043d\u0430 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0435\u043d\u0438\u0435 \u043f\u0440\u0438\u043b\u0435\u0442\u0430\u044e\u0442 \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u044c, \u043f\u043e\u0434\u0430\u044e\u0442 \u043d\u0430 \u0441\u043c\u0435\u043d\u0443 \u0441\u0442\u0430\u0442\u0443\u0441\u0430 (\u0428\u0438\u043d\u0443\u0439 \u041c\u0430\u0430\u043c\u0430\u0434), \u043f\u0440\u043e\u0445\u043e\u0434\u044f\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443 \u041d\u0430\u0442\u0438\u0432\u0430 \u0438 \u043f\u043e\u043b\u0443\u0447\u0430\u044e\u0442 \u043f\u043e\u043b\u043d\u0443\u044e \u043a\u043e\u0440\u0437\u0438\u043d\u0443 \u0430\u0431\u0441\u043e\u0440\u0431\u0446\u0438\u0438 \u0421\u0430\u043b\u044c \u041a\u043b\u0438\u0442\u0430.", "desc": "\u0412\u043c\u0435\u0441\u0442\u043e \u043e\u0436\u0438\u0434\u0430\u043d\u0438\u044f \u043a\u043e\u043d\u0441\u0443\u043b\u044c\u0441\u043a\u043e\u0439 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438 \u0421\u043e\u0445\u043d\u0443\u0442\u0430 9\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u0437\u0430 \u0440\u0443\u0431\u0435\u0436\u043e\u043c, \u043a\u0430\u043d\u0434\u0438\u0434\u0430\u0442\u044b \u0441 \u043f\u043e\u043b\u043d\u044b\u043c \u043f\u0430\u043a\u0435\u0442\u043e\u043c \u0438\u0437 5 \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0438 \u0434\u043e\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u043e\u043c \u0435\u0432\u0440\u0435\u0439\u0441\u0442\u0432\u0430 \u043f\u043e \u043c\u0430\u0442\u0435\u0440\u0438\u043d\u0441\u043a\u043e\u0439 \u043b\u0438\u043d\u0438\u0438 \u043c\u043e\u0433\u0443\u0442 \u0432\u044a\u0435\u0445\u0430\u0442\u044c \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u044c \u0438 \u043f\u043e\u0434\u0430\u0442\u044c \u0437\u0430\u044f\u0432\u043b\u0435\u043d\u0438\u0435 \u043d\u0430 \u0441\u043c\u0435\u043d\u0443 \u0441\u0442\u0430\u0442\u0443\u0441\u0430 \u043d\u0430 \u041e\u043b\u0435 \u0425\u0430\u0434\u0430\u0448 (\u0428\u0438\u043d\u0443\u0439 \u041c\u0430\u0430\u043c\u0430\u0434 \u2014 \u0430\u043d\u043a\u0435\u0442\u0430 \u0410\u0448/456) \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0432 \u041c\u0412\u0414.", "trapTitle": "\u23f3 \u0413\u043e\u0434 \u043e\u0436\u0438\u0434\u0430\u043d\u0438\u044f \u0437\u0430 \u0433\u0440\u0430\u043d\u0438\u0446\u0435\u0439 \u0438 \u043e\u0442\u043a\u0430\u0437 \u041d\u0430\u0442\u0438\u0432\u0430 \u043f\u043e \u043e\u0431\u0449\u0438\u043d\u043d\u044b\u043c \u0441\u043f\u0440\u0430\u0432\u043a\u0430\u043c", "trapDesc": "\u041f\u0440\u0438\u043b\u0435\u0442 \u0432 \u0418\u0437\u0440\u0430\u0438\u043b\u044c \u0441 \u043e\u0431\u0449\u0435\u0439 \u0441\u043f\u0440\u0430\u0432\u043a\u043e\u0439 \u0438\u0437 \u0441\u0438\u043d\u0430\u0433\u043e\u0433\u0438, \u043a\u043e\u0442\u043e\u0440\u0430\u044f \u043d\u0435 \u043f\u0440\u043e\u0445\u043e\u0434\u0438\u0442 \u0433\u0435\u043d\u0435\u0430\u043b\u043e\u0433\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0430\u0443\u0434\u0438\u0442 \u043c\u0430\u0442\u0435\u0440\u0438\u043d\u0441\u043a\u043e\u0439 \u043b\u0438\u043d\u0438\u0438 \u0432 \u041d\u0430\u0442\u0438\u0432\u0435, \u043e\u0441\u0442\u0430\u0432\u043b\u044f\u0435\u0442 \u0432\u0430\u0441 \u0431\u0435\u0437 \u0422\u0435\u0443\u0434\u0430\u0442-\u0417\u0435\u0443\u0442\u0430 \u0438 \u0431\u043e\u043b\u044c\u043d\u0438\u0447\u043d\u043e\u0439 \u043a\u0430\u0441\u0441\u044b.", "winTitle": "\u26a1 \u0418\u0418-\u0410\u0443\u0434\u0438\u0442 \u0440\u043e\u0434\u043e\u0441\u043b\u043e\u0432\u043d\u043e\u0439 \u0434\u043b\u044f \u041d\u0430\u0442\u0438\u0432\u0430 + \u0428\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a \u0410\u0448/456 \u0438 \u0437\u0430\u0449\u0438\u0442\u0430 \u0421\u0430\u043b\u044c \u041a\u043b\u0438\u0442\u0430", "winDesc": "\u041d\u0430\u0448 \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u043e\u0440 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 \u0440\u0430\u0432\u0432\u0438\u043d\u0441\u043a\u043e\u0435 \u043f\u0438\u0441\u044c\u043c\u043e \u0438 \u043c\u0435\u0442\u0440\u0438\u043a\u0438 \u043f\u043e \u0441\u0442\u0430\u043d\u0434\u0430\u0440\u0442\u0430\u043c \u041d\u0430\u0442\u0438\u0432\u0430 \u0435\u0449\u0435 \u0434\u043e \u0432\u044b\u043b\u0435\u0442\u0430, \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u0430\u043d\u043a\u0435\u0442\u0443 \u0410\u0448/456 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u0432\u0430\u0448\u0435 \u043f\u0440\u0430\u0432\u043e \u043d\u0430 \u0432\u044b\u043f\u043b\u0430\u0442\u044b \u0421\u0430\u043b\u044c \u041a\u043b\u0438\u0442\u0430 \u043d\u0430 24 \u043c\u0435\u0441\u044f\u0446\u0430.", "saves": "\u23f1\ufe0f \u042d\u043a\u043e\u043d\u043e\u043c\u0438\u0442 9\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 \u043e\u0436\u0438\u0434\u0430\u043d\u0438\u044f \u043a\u043e\u043d\u0441\u0443\u043b\u0430 \u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u0432\u044b\u043f\u043b\u0430\u0442\u044b \u0421\u0430\u043b\u044c \u041a\u043b\u0438\u0442\u0430", "tools": [{"label": "\u2708\ufe0f \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0448\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a \u0410\u0448/456 \u0434\u043b\u044f \u0410\u043b\u0438\u0438 \u0438 \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u043e\u0440 \u041d\u0430\u0442\u0438\u0432\u0430 ($89\u2013$149) \u2192", "url": "/ru/pricing/?sku=forms_life_149&lang=ru", "kind": "paid"}, {"label": "\ud83d\udee1\ufe0f \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u041f\u043e\u043b\u043d\u044b\u0439 \u041f\u043e\u0436\u0438\u0437\u043d\u0435\u043d\u043d\u044b\u0439 \u0429\u0438\u0442 \u0421\u043e\u043b\u043e (\u0412\u0441\u0435 \u0438\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b) ($399) \u2192", "url": "/ru/pricing/?sku=suite_solo_life_399&lang=ru", "kind": "paid"}, {"label": "\ud83d\udcdc \u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u043f\u0430\u043a\u0435\u0442 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u0430 4 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 ($0 \u0440\u0430\u0441\u0447\u0435\u0442) \u2192", "url": "/concierge-booking/?sku=concierge_bundle_799&lang=ru", "kind": "concierge"}]}], "categories": [{"title": "\ud83d\udd4d \u041a\u0410\u0422\u0415\u0413\u041e\u0420\u0418\u042f 1: \u0413\u0418\u042e\u0420, \u0427\u0410\u0421\u0422\u041d\u042b\u0415 \u0411\u0415\u0419\u0422-\u0414\u0418\u041d\u042b \u0418 5 \u0414\u041e\u041a\u0423\u041c\u0415\u041d\u0422\u041e\u0412 \u0421 \u0410\u041f\u041e\u0421\u0422\u0418\u041b\u0415\u041c", "sub": "\u0411\u043b\u043e\u043a\u0438 1\u20133 \u2022 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u0433\u0438\u0434\u044b"}, {"title": "\ud83c\udfdb\ufe0f \u041a\u0410\u0422\u0415\u0413\u041e\u0420\u0418\u042f 2: \u0412\u0410\u0410\u0414\u0410\u0422 \u0425\u0410\u0420\u0418\u0413\u0418\u041c, \u0414\u0412\u041e\u0419\u041d\u041e\u0419 \u0422\u0420\u0415\u041a \u0418 700 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0411\u0415\u0419\u0422-\u0414\u0418\u041d\u0410", "sub": "\u0411\u043b\u043e\u043a\u0438 4\u20136 \u2022 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u0433\u0438\u0434\u044b"}, {"title": "\ud83d\udcf1 \u041a\u0410\u0422\u0415\u0413\u041e\u0420\u0418\u042f 3: 300 \u0412\u041e\u041f\u0420\u041e\u0421\u041e\u0412 \u0421\u0422\u0423\u041f\u0420\u041e, 8 \u0410\u041d\u041a\u0415\u0422 \u041c\u0412\u0414 \u0418 \u0411\u042b\u0421\u0422\u0420\u0410\u042f \u0410\u041b\u0418\u042f \u0412 \u0418\u0417\u0420\u0410\u0418\u041b\u0415", "sub": "\u0411\u043b\u043e\u043a\u0438 7\u20139 \u2022 \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0435 \u0433\u0438\u0434\u044b"}]}};
  var SYS_TRACKER_I18N = {"en": {"overallReadiness": "LIVE SYSTEM DOSSIER READINESS", "autoSyncedBadge": "\u26a1 Auto-Synced from Your Tools", "lockedBadge": "\ud83d\udd12 CANNOT TRACK THIS SERVICE YET", "activeBadge": "\ud83d\udfe2 LIVE SYSTEM TRACKING ACTIVE", "readyZeroPill": "\u26a1 Engine Ready \u2022 Auto-Updates as You Work", "inProgressPill": "\ud83d\udcc8 Live Progress Synced", "completedPill": "\u2705 Service Milestone Verified", "freeSampleBtn": "\ud83e\uddea Test Free Sample in App \u2192", "openEngineBtn": "\u26a1 Open Live Engine in App \u2192", "engines": {"docs": {"name": "AI Document Vault & 180-Day Apostille Clock", "lockedMsg": "Live tracking of your 5 Apostilled homeland certificates and 180-day PIBA expiration countdown is locked until you activate the Statutory Forms & AI Dossier Pass.", "unlockBtn": "\ud83d\udd13 Tap Here to Unlock Live Document & Clock Tracking ($89\u2013$149) \u2192", "unlockUrl": "/pricing/?sku=forms_life_149&lang=en", "appUrl": "/app/?module=docs&lang=en", "zeroStatus": "0 / 5 Homeland Civil Docs Audited by AI \u2022 Tap to Upload or Set Anchor Date", "progTpl": "{done} / 5 Homeland Civil Docs Audited & Verified by AI ({pct}%)"}, "forms": {"name": "8 Official Hebrew PIBA PDF Stampers & Clerk Decoder", "lockedMsg": "Automatic tracking of your official Hebrew Misrad HaPanim forms (Ash/1, Ash/3, Ash/6, Ash/456, MR/14, Security CV) and 30-day clerk demand sheets is locked.", "unlockBtn": "\ud83d\udd13 Tap Here to Unlock All 8 Hebrew PIBA PDF Stampers ($89\u2013$149) \u2192", "unlockUrl": "/pricing/?sku=forms_life_149&lang=en", "appUrl": "/app/?module=forms&lang=en", "zeroStatus": "Hebrew PDF Stamper Ready \u2022 0 Fields Filled \u2014 Fill in Your Language to Auto-Track", "progTpl": "{done} Statutory Form Fields Auto-Saved & Calibrated for Hebrew PDF Stamping ({pct}%)"}, "bd": {"name": "700-Question Beit Din Tribunal & 56 Shabbat Songs Suite", "lockedMsg": "Free trial allows 4/700 flashcards & 2/56 songs. Cannot track full Beit Din oral exam or liturgical vocal readiness until unlocked.", "unlockBtn": "\ud83d\udd13 Tap Here to Unlock 700 Beit Din Cards + 56 Songs Tracking ($65\u2013$249) \u2192", "unlockUrl": "/pricing/?sku=bd_suite_life_249&lang=en", "appUrl": "/app/?module=beit-din&lang=en", "zeroStatus": "Tribunal Telemetry Active \u2022 0 / 700 Questions & 0 / 56 Songs Drilled \u2014 Tap to Start", "progTpl": "{done} / 700 Beit Din Questions & {songs} / 56 Shabbat Songs Practiced ({pct}%)"}, "couples": {"name": "300-Question 2-Phone Separated-Room Couples Interrogation", "lockedMsg": "Free trial allows 4/300 questions. Cannot track live 2-phone partner contradictions for your Misrad HaPanim interview until unlocked.", "unlockBtn": "\ud83d\udd13 Tap Here to Unlock 300-Q 2-Phone Couples Sync Tracking ($75\u2013$229) \u2192", "unlockUrl": "/pricing/?sku=couples_life_229&lang=en", "appUrl": "/app/?module=couples&lang=en", "zeroStatus": "2-Phone Live Sync Active \u2022 0 / 300 Questions Synced \u2014 Tap to Pair Partner's Phone", "progTpl": "{done} / 300 Separated-Room Couples Questions Answered & Synced ({pct}%)"}, "logger": {"name": "Rabbi & Synagogue Activity Logger + Reference Letters", "lockedMsg": "Track your Shabbatot, synagogue attendance, and Torah classes to generate custom Hebrew rabbinic reference letters.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Book Vetted Sponsoring Rabbi & Official Reference Letter ($0 Quote) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=en", "appUrl": "/app/?module=logger&lang=en", "zeroStatus": "Activity Logger Active \u2022 0 Shabbatot / Classes Logged \u2014 Tap to Log Attendance", "progTpl": "{done} Communal Shabbatot & Torah Classes Logged for Rabbinic Reference ({pct}%)"}, "concierge": {"name": "Vetted Human Concierge (Rabbi, Notary & Lawyer Escort)", "lockedMsg": "No active human concierge placement on file. Request a $0 quote intake for Red-Ribbon Notarial Translation, Vetted Sponsoring Rabbi, Madrichat Kallah, or Lawyer Escort.", "unlockBtn": "\ud83e\udd1d Tap Here to Request Vetted Rabbi, Notary or Lawyer Quote ($0 Today) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=en", "appUrl": "/concierge-booking/?lang=en", "zeroStatus": "Concierge Dossier Active \u2022 Vetted Expert Placement & Review in Progress", "progTpl": "Active Concierge Order Synced \u2022 Case Dossier Under Expert Handling ({pct}%)"}}}, "he": {"overallReadiness": "\u05de\u05d5\u05db\u05e0\u05d5\u05ea \u05ea\u05d9\u05e7 \u05d7\u05d9\u05d4 \u05d4\u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05ea \u05de\u05d4\u05de\u05e2\u05e8\u05db\u05ea", "autoSyncedBadge": "\u26a1 \u05de\u05ea\u05e2\u05d3\u05db\u05df \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05de\u05d4\u05db\u05dc\u05d9\u05dd \u05e9\u05dc\u05da", "lockedBadge": "\ud83d\udd12 \u05dc\u05d0 \u05e0\u05d9\u05ea\u05df \u05dc\u05e2\u05e7\u05d5\u05d1 \u05d0\u05d7\u05e8 \u05e9\u05d9\u05e8\u05d5\u05ea \u05d6\u05d4 \u05e2\u05d3\u05d9\u05d9\u05df", "activeBadge": "\ud83d\udfe2 \u05de\u05e2\u05e7\u05d1 \u05de\u05e2\u05e8\u05db\u05ea \u05d7\u05d9 \u05d5\u05e4\u05e2\u05d9\u05dc", "readyZeroPill": "\u26a1 \u05d4\u05db\u05dc\u05d9 \u05de\u05d5\u05db\u05df \u05dc\u05e2\u05d1\u05d5\u05d3\u05d4 \u2022 \u05de\u05ea\u05e2\u05d3\u05db\u05df \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05d1\u05d6\u05de\u05df \u05d0\u05de\u05ea", "inProgressPill": "\ud83d\udcc8 \u05d4\u05ea\u05e7\u05d3\u05de\u05d5\u05ea \u05d7\u05d9\u05d4 \u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05ea", "completedPill": "\u2705 \u05d0\u05d1\u05df \u05d3\u05e8\u05da \u05d0\u05d5\u05de\u05ea\u05d4 \u05d1\u05de\u05e2\u05e8\u05db\u05ea", "freeSampleBtn": "\ud83e\uddea \u05d4\u05ea\u05e0\u05e1\u05d5\u05ea \u05d1\u05d3\u05d5\u05d2\u05de\u05d4 \u05d7\u05d9\u05e0\u05dd \u05d1\u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d4 \u2190", "openEngineBtn": "\u26a1 \u05e4\u05ea\u05d7 \u05d0\u05ea \u05d4\u05db\u05dc\u05d9 \u05d4\u05d7\u05d9 \u05d1\u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d4 \u2190", "engines": {"docs": {"name": "\u05db\u05e1\u05e4\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d1\u05d1\u05d9\u05e7\u05d5\u05e8\u05ea AI \u05d5\u05e9\u05e2\u05d5\u05df 180 \u05d9\u05d5\u05dd \u05dc\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "lockedMsg": "\u05de\u05e2\u05e7\u05d1 \u05d7\u05d9 \u05d0\u05d7\u05e8 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e7\u05d5\u05e8 \u05d1\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d5\u05e9\u05e2\u05d5\u05df \u05d4\u05ea\u05d5\u05e7\u05e3 \u05e9\u05dc 180 \u05d4\u05d9\u05de\u05d9\u05dd \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05e0\u05e2\u05d5\u05dc \u05e2\u05d3 \u05dc\u05d4\u05e4\u05e2\u05dc\u05ea \u05de\u05e0\u05d5\u05d9 \u05d4\u05d8\u05e4\u05e1\u05d9\u05dd \u05d5\u05d1\u05d9\u05e7\u05d5\u05e8\u05ea \u05d4\u05de\u05e1\u05de\u05db\u05d9\u05dd.", "unlockBtn": "\ud83d\udd13 \u05dc\u05d7\u05e6\u05d5 \u05db\u05d0\u05df \u05dc\u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e2\u05e7\u05d1 \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05d5\u05e9\u05e2\u05d5\u05df 180 \u05d9\u05d5\u05dd ($89\u2013$149) \u2190", "unlockUrl": "/he/pricing/?sku=forms_life_149&lang=he", "appUrl": "/app/?module=docs&lang=he", "zeroStatus": "0 / 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05e0\u05d1\u05d3\u05e7\u05d5 \u05d1-AI \u2022 \u05dc\u05d7\u05e6\u05d5 \u05dc\u05d4\u05e2\u05dc\u05d0\u05ea \u05ea\u05e2\u05d5\u05d3\u05d4 \u05d0\u05d5 \u05d4\u05d2\u05d3\u05e8\u05ea \u05ea\u05d0\u05e8\u05d9\u05da", "progTpl": "{done} / 5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8 \u05e0\u05e1\u05e8\u05e7\u05d5 \u05d5\u05d0\u05d5\u05de\u05ea\u05d5 \u05e2\u05dc \u05d9\u05d3\u05d9 \u05e1\u05d5\u05e8\u05e7 \u05d4-AI ({pct}%)"}, "forms": {"name": "8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05e8\u05e9\u05de\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d5\u05de\u05e4\u05e2\u05e0\u05d7 \u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea", "lockedMsg": "\u05de\u05e2\u05e7\u05d1 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9 \u05d0\u05d7\u05e8 \u05de\u05d9\u05dc\u05d5\u05d9 \u05d5\u05d4\u05d7\u05ea\u05de\u05ea \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea (\u05d0\u05e9/1, \u05d0\u05e9/3, \u05d0\u05e9/6, \u05d0\u05e9/456, \u05de\u05e8/14, \u05e7\u05d5\u05f4\u05d7) \u05d5\u05e4\u05e2\u05e0\u05d5\u05d7 \u05d3\u05e4\u05d9 \u05e4\u05e7\u05d9\u05d3 \u05e0\u05e2\u05d5\u05dc.", "unlockBtn": "\ud83d\udd13 \u05dc\u05d7\u05e6\u05d5 \u05db\u05d0\u05df \u05dc\u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05dc 8 \u05d8\u05e4\u05e1\u05d9 \u05d4-PDF \u05e9\u05dc \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd ($89\u2013$149) \u2190", "unlockUrl": "/he/pricing/?sku=forms_life_149&lang=he", "appUrl": "/app/?module=forms&lang=he", "zeroStatus": "\u05de\u05e0\u05d5\u05e2 \u05d4-PDF \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05de\u05d5\u05db\u05df \u2022 0 \u05e9\u05d3\u05d5\u05ea \u05de\u05d5\u05dc\u05d0\u05d5 \u2014 \u05de\u05dc\u05d0\u05d5 \u05d1\u05e9\u05e4\u05ea\u05db\u05dd \u05dc\u05de\u05e2\u05e7\u05d1 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9", "progTpl": "{done} \u05e9\u05d3\u05d5\u05ea \u05d8\u05d5\u05e4\u05e1 \u05de\u05de\u05e9\u05dc\u05ea\u05d9 \u05e0\u05e9\u05de\u05e8\u05d5 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05d5\u05de\u05d5\u05db\u05e0\u05d9\u05dd \u05dc\u05d4\u05d7\u05ea\u05de\u05ea PDF \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea ({pct}%)"}, "bd": {"name": "\u05de\u05d0\u05d2\u05e8 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d5-56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea, \u05ea\u05e4\u05d9\u05dc\u05d5\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea", "lockedMsg": "\u05d2\u05e8\u05e1\u05ea \u05d4\u05e0\u05d9\u05e1\u05d9\u05d5\u05df \u05db\u05d5\u05dc\u05dc\u05ea 4/700 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9\u05d5\u05ea \u05d5-2/56 \u05e9\u05d9\u05e8\u05d9\u05dd. \u05dc\u05d0 \u05e0\u05d9\u05ea\u05df \u05dc\u05e2\u05e7\u05d5\u05d1 \u05d0\u05d7\u05e8 \u05de\u05d5\u05db\u05e0\u05d5\u05ea \u05de\u05dc\u05d0\u05d4 \u05dc\u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05dc\u05dc\u05d0 \u05e4\u05ea\u05d9\u05d7\u05ea \u05d4\u05e2\u05e8\u05db\u05d4.", "unlockBtn": "\ud83d\udd13 \u05dc\u05d7\u05e6\u05d5 \u05db\u05d0\u05df \u05dc\u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e2\u05e7\u05d1 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df + 56 \u05e9\u05d9\u05e8\u05d9\u05dd ($65\u2013$249) \u2190", "unlockUrl": "/he/pricing/?sku=bd_suite_life_249&lang=he", "appUrl": "/app/?module=beit-din&lang=he", "zeroStatus": "\u05d8\u05dc\u05de\u05d8\u05e8\u05d9\u05d9\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05e4\u05e2\u05d9\u05dc\u05d4 \u2022 0 / 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d5-0 / 56 \u05e9\u05d9\u05e8\u05d9\u05dd \u05ea\u05d5\u05e8\u05d2\u05dc\u05d5 \u2014 \u05dc\u05d7\u05e6\u05d5 \u05dc\u05d4\u05ea\u05d7\u05dc\u05d4", "progTpl": "{done} / 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05d5-{songs} / 56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea \u05ea\u05d5\u05e8\u05d2\u05dc\u05d5 ({pct}%)"}, "couples": {"name": "\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9 \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd", "lockedMsg": "\u05d2\u05e8\u05e1\u05ea \u05d4\u05e0\u05d9\u05e1\u05d9\u05d5\u05df \u05db\u05d5\u05dc\u05dc\u05ea 4/300 \u05e9\u05d0\u05dc\u05d5\u05ea. \u05dc\u05d0 \u05e0\u05d9\u05ea\u05df \u05dc\u05e2\u05e7\u05d5\u05d1 \u05d0\u05d7\u05e8 \u05e1\u05ea\u05d9\u05e8\u05d5\u05ea \u05d1\u05d9\u05df \u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05dc\u05e8\u05d0\u05d9\u05d5\u05df \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05dc\u05dc\u05d0 \u05e4\u05ea\u05d9\u05d7\u05ea \u05d4\u05de\u05e2\u05e8\u05db\u05ea.", "unlockBtn": "\ud83d\udd13 \u05dc\u05d7\u05e6\u05d5 \u05db\u05d0\u05df \u05dc\u05e4\u05ea\u05d9\u05d7\u05ea \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d6\u05d5\u05d2\u05d9 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd ($75\u2013$229) \u2190", "unlockUrl": "/he/pricing/?sku=couples_life_229&lang=he", "appUrl": "/app/?module=couples&lang=he", "zeroStatus": "\u05e1\u05e0\u05db\u05e8\u05d5\u05df 2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd \u05e4\u05e2\u05d9\u05dc \u2022 0 / 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05d5 \u2014 \u05dc\u05d7\u05e6\u05d5 \u05dc\u05d7\u05d9\u05d1\u05d5\u05e8 \u05d4\u05d8\u05dc\u05e4\u05d5\u05df \u05d4\u05e9\u05e0\u05d9", "progTpl": "{done} / 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e8\u05d0\u05d9\u05d5\u05df \u05d6\u05d5\u05d2\u05d9 \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd \u05e0\u05e2\u05e0\u05d5 \u05d5\u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05d5 ({pct}%)"}, "logger": {"name": "\u05d9\u05d5\u05de\u05df \u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9\u05ea \u05d5\u05de\u05d7\u05d5\u05dc\u05dc \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05de\u05e8\u05d1 \u05d5\u05de\u05d1\u05d9\u05ea \u05db\u05e0\u05e1\u05ea", "lockedMsg": "\u05ea\u05e2\u05d3\u05d5 \u05e9\u05d1\u05ea\u05d5\u05ea, \u05ea\u05e4\u05d9\u05dc\u05d5\u05ea \u05d5\u05e9\u05d9\u05e2\u05d5\u05e8\u05d9 \u05ea\u05d5\u05e8\u05d4 \u05dc\u05d4\u05e4\u05e7\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05e9\u05dc \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05dc\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05d5\u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f \u05ea\u05d9\u05d0\u05d5\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8 \u05d5\u05de\u05db\u05ea\u05d1 \u05d4\u05de\u05dc\u05e6\u05d4 \u05e8\u05e9\u05de\u05d9 ($0 \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8) \u2190", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=he", "appUrl": "/app/?module=logger&lang=he", "zeroStatus": "\u05d9\u05d5\u05de\u05df \u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05d7\u05d9 \u2022 0 \u05e9\u05d1\u05ea\u05d5\u05ea / \u05e9\u05d9\u05e2\u05d5\u05e8\u05d9\u05dd \u05ea\u05d5\u05e2\u05d3\u05d5 \u2014 \u05dc\u05d7\u05e6\u05d5 \u05dc\u05ea\u05d9\u05e2\u05d5\u05d3 \u05e4\u05e2\u05d9\u05dc\u05d5\u05ea", "progTpl": "{done} \u05e9\u05d1\u05ea\u05d5\u05ea \u05d5\u05e9\u05d9\u05e2\u05d5\u05e8\u05d9 \u05ea\u05d5\u05e8\u05d4 \u05ea\u05d5\u05e2\u05d3\u05d5 \u05d1\u05d9\u05d5\u05de\u05df \u05dc\u05d4\u05e4\u05e7\u05ea \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 ({pct}%)"}, "concierge": {"name": "\u05de\u05e2\u05d8\u05e4\u05ea \u05e7\u05d5\u05e0\u05e1\u05d9\u05d9\u05e8\u05d6\u05f3 \u05d0\u05e0\u05d5\u05e9\u05d9\u05ea (\u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4, \u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05d5\u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05f4\u05d3)", "lockedMsg": "\u05d0\u05d9\u05df \u05d4\u05d6\u05de\u05e0\u05ea \u05e7\u05d5\u05e0\u05e1\u05d9\u05d9\u05e8\u05d6\u05f3 \u05e4\u05e2\u05d9\u05dc\u05d4. \u05d1\u05e7\u05e9\u05d5 \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8 ($0 \u05d4\u05d9\u05d5\u05dd) \u05dc\u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05d1\u05e1\u05e8\u05d8 \u05d0\u05d3\u05d5\u05dd, \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8, \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05d0\u05d5 \u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05f4\u05d3.", "unlockBtn": "\ud83e\udd1d \u05dc\u05d7\u05e6\u05d5 \u05db\u05d0\u05df \u05dc\u05d1\u05e7\u05e9\u05ea \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8 \u05dc\u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4, \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05df \u05d0\u05d5 \u05e2\u05d5\u05f4\u05d3 ($0 \u05d4\u05d9\u05d5\u05dd) \u2190", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=he", "appUrl": "/concierge-booking/?lang=he", "zeroStatus": "\u05ea\u05d9\u05e7 \u05e7\u05d5\u05e0\u05e1\u05d9\u05d9\u05e8\u05d6\u05f3 \u05e4\u05e2\u05d9\u05dc \u2022 \u05e9\u05d9\u05d1\u05d5\u05e5 \u05de\u05d5\u05de\u05d7\u05d4 \u05d5\u05d8\u05d9\u05e4\u05d5\u05dc \u05d1\u05ea\u05d9\u05e7 \u05d1\u05ea\u05d4\u05dc\u05d9\u05da", "progTpl": "\u05d4\u05d6\u05de\u05e0\u05ea \u05e7\u05d5\u05e0\u05e1\u05d9\u05d9\u05e8\u05d6\u05f3 \u05e4\u05e2\u05d9\u05dc\u05d4 \u05d5\u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05ea \u2022 \u05d4\u05ea\u05d9\u05e7 \u05d1\u05d8\u05d9\u05e4\u05d5\u05dc \u05e6\u05d5\u05d5\u05ea \u05d4\u05de\u05d5\u05de\u05d7\u05d9\u05dd ({pct}%)"}}}, "fr": {"overallReadiness": "PR\u00c9PARATION DU DOSSIER SYNCHRONIS\u00c9E EN DIRECT", "autoSyncedBadge": "\u26a1 Synchronis\u00e9 automatiquement avec vos outils", "lockedBadge": "\ud83d\udd12 SUIVI DE CE SERVICE VERROUILL\u00c9", "activeBadge": "\ud83d\udfe2 SUIVI SYST\u00c8ME EN DIRECT ACTIF", "readyZeroPill": "\u26a1 Outil pr\u00eat \u2022 Mise \u00e0 jour automatique en temps r\u00e9el", "inProgressPill": "\ud83d\udcc8 Progression synchronis\u00e9e en direct", "completedPill": "\u2705 \u00c9tape valid\u00e9e par le syst\u00e8me", "freeSampleBtn": "\ud83e\uddea Tester l'\u00e9chantillon gratuit dans l'App \u2192", "openEngineBtn": "\u26a1 Ouvrir l'outil actif dans l'App \u2192", "engines": {"docs": {"name": "Coffre-Fort IA & Horloge d'Apostille de 180 Jours", "lockedMsg": "Le suivi en direct de vos 5 actes d'\u00e9tat civil apostill\u00e9s et du compte \u00e0 rebours de 180 jours du PIBA est verrouill\u00e9.", "unlockBtn": "\ud83d\udd13 Appuyez ici pour d\u00e9bloquer le suivi des documents & 180 jours ($89\u2013$149) \u2192", "unlockUrl": "/fr/pricing/?sku=forms_life_149&lang=fr", "appUrl": "/app/?module=docs&lang=fr", "zeroStatus": "0 / 5 Actes d'\u00e9tat civil audit\u00e9s par l'IA \u2022 Appuyez pour t\u00e9l\u00e9verser vos actes", "progTpl": "{done} / 5 Actes d'\u00e9tat civil audit\u00e9s et valid\u00e9s par l'IA ({pct}%)"}, "forms": {"name": "8 Formulaires Officiels PIBA en H\u00e9breu & D\u00e9codeur d'Agent", "lockedMsg": "Le suivi automatique du remplissage de vos 8 formulaires officiels PIBA en h\u00e9breu (Ash/1, Ash/3, Ash/6, Ash/456, MR/14) est verrouill\u00e9.", "unlockBtn": "\ud83d\udd13 Appuyez ici pour d\u00e9bloquer les 8 Formulaires PDF PIBA ($89\u2013$149) \u2192", "unlockUrl": "/fr/pricing/?sku=forms_life_149&lang=fr", "appUrl": "/app/?module=forms&lang=fr", "zeroStatus": "Tamponneur PDF H\u00e9breu pr\u00eat \u2022 0 champ rempli \u2014 Remplissez en fran\u00e7ais", "progTpl": "{done} Champs officiels sauvegard\u00e9s et calibr\u00e9s pour l'impression PDF en h\u00e9breu ({pct}%)"}, "bd": {"name": "Suite 700 Questions Beit Din & 56 Chants de Chabbat", "lockedMsg": "Essai limit\u00e9 \u00e0 4/700 cartes et 2/56 chants. Impossible de suivre votre pr\u00e9paration \u00e0 l'examen du Beit Din sans d\u00e9bloquer la suite.", "unlockBtn": "\ud83d\udd13 Appuyez ici pour d\u00e9bloquer le suivi 700 Cartes + 56 Chants ($65\u2013$249) \u2192", "unlockUrl": "/fr/pricing/?sku=bd_suite_life_249&lang=fr", "appUrl": "/app/?module=beit-din&lang=fr", "zeroStatus": "Suivi Beit Din actif \u2022 0 / 700 questions & 0 / 56 chants pratiqu\u00e9s \u2014 D\u00e9marrer", "progTpl": "{done} / 700 Questions Beit Din & {songs} / 56 Chants de Chabbat pratiqu\u00e9s ({pct}%)"}, "couples": {"name": "Interrogatoire Couple de 300 Questions en Salles S\u00e9par\u00e9es (2 T\u00e9l\u00e9phones)", "lockedMsg": "Essai limit\u00e9 \u00e0 4/300 questions. Impossible de d\u00e9tecter les contradictions entre conjoints sur 2 t\u00e9l\u00e9phones sans d\u00e9bloquer le module.", "unlockBtn": "\ud83d\udd13 Appuyez ici pour d\u00e9bloquer la Sync 300 Questions sur 2 T\u00e9l\u00e9phones ($75\u2013$229) \u2192", "unlockUrl": "/fr/pricing/?sku=couples_life_229&lang=fr", "appUrl": "/app/?module=couples&lang=fr", "zeroStatus": "Sync 2 T\u00e9l\u00e9phones active \u2022 0 / 300 questions synchronis\u00e9es \u2014 Connectez votre conjoint", "progTpl": "{done} / 300 Questions d'entretien couple en salles s\u00e9par\u00e9es synchronis\u00e9es ({pct}%)"}, "logger": {"name": "Journal d'Activit\u00e9 Communautaire & Lettres de Recommandation", "lockedMsg": "Enregistrez vos Chabbats et cours de Torah pour g\u00e9n\u00e9rer vos lettres de recommandation rabbiniques en h\u00e9breu.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f R\u00e9server un Rabbin Accompagnateur V\u00e9rifi\u00e9 (Devis $0 aujourd'hui) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=fr", "appUrl": "/app/?module=logger&lang=fr", "zeroStatus": "Journal d'activit\u00e9 actif \u2022 0 Chabbat / cours enregistr\u00e9 \u2014 Appuyez pour noter", "progTpl": "{done} Chabbats & cours communautaires enregistr\u00e9s pour lettres de r\u00e9f\u00e9rence ({pct}%)"}, "concierge": {"name": "Conciergerie Humaine V\u00e9rifi\u00e9e (Rabbin, Notaire & Avocat)", "lockedMsg": "Aucun placement de conciergerie actif. Demandez un devis \u00e0 0 $ pour Traduction Notari\u00e9e au Ruban Rouge, Rabbin, Madrichat Kallah ou Avocat.", "unlockBtn": "\ud83e\udd1d Appuyez ici pour demander un devis Rabbin, Notaire ou Avocat (0 $ aujourd'hui) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=fr", "appUrl": "/concierge-booking/?lang=fr", "zeroStatus": "Dossier Conciergerie actif \u2022 Placement d'expert v\u00e9rifi\u00e9 en cours", "progTpl": "Commande Conciergerie synchronis\u00e9e \u2022 Dossier pris en charge par nos experts ({pct}%)"}}}, "es": {"overallReadiness": "PREPARACI\u00d3N DEL EXPEDIENTE SINCRONIZADA EN VIVO", "autoSyncedBadge": "\u26a1 Sincronizado autom\u00e1ticamente desde sus herramientas", "lockedBadge": "\ud83d\udd12 NO SE PUEDE RASTREAR ESTE SERVICIO A\u00daN", "activeBadge": "\ud83d\udfe2 RASTREO DEL SISTEMA EN VIVO ACTIVO", "readyZeroPill": "\u26a1 Herramienta lista \u2022 Se actualiza autom\u00e1ticamente al usarla", "inProgressPill": "\ud83d\udcc8 Progreso en vivo sincronizado", "completedPill": "\u2705 Etapa verificada por el sistema", "freeSampleBtn": "\ud83e\uddea Probar muestra gratis en la App \u2192", "openEngineBtn": "\u26a1 Abrir herramienta activa en la App \u2192", "engines": {"docs": {"name": "B\u00f3veda de Documentos IA y Reloj de Apostilla de 180 D\u00edas", "lockedMsg": "El rastreo en vivo de sus 5 documentos civiles apostillados y del reloj de vencimiento de 180 d\u00edas de PIBA est\u00e1 bloqueado.", "unlockBtn": "\ud83d\udd13 Toque aqu\u00ed para desbloquear el rastreo de documentos y 180 d\u00edas ($89\u2013$149) \u2192", "unlockUrl": "/es/pricing/?sku=forms_life_149&lang=es", "appUrl": "/app/?module=docs&lang=es", "zeroStatus": "0 / 5 Documentos civiles auditados por IA \u2022 Toque para subir certificados", "progTpl": "{done} / 5 Documentos civiles auditados y verificados por IA ({pct}%)"}, "forms": {"name": "8 Formularios Oficiales PIBA en Hebreo y Decodificador", "lockedMsg": "El rastreo autom\u00e1tico de sus 8 formularios oficiales de Misrad HaPanim en hebreo (Ash/1, Ash/3, Ash/6, Ash/456, MR/14) est\u00e1 bloqueado.", "unlockBtn": "\ud83d\udd13 Toque aqu\u00ed para desbloquear los 8 Estampadores PDF PIBA ($89\u2013$149) \u2192", "unlockUrl": "/es/pricing/?sku=forms_life_149&lang=es", "appUrl": "/app/?module=forms&lang=es", "zeroStatus": "Estampador PDF Hebreo listo \u2022 0 campos completados \u2014 Complete en espa\u00f1ol", "progTpl": "{done} Campos oficiales guardados y calibrados para estampado PDF en hebreo ({pct}%)"}, "bd": {"name": "Suite de 700 Preguntas Beit Din y 56 Cantos de Shabat", "lockedMsg": "Prueba limitada a 4/700 tarjetas y 2/56 cantos. No se puede rastrear su preparaci\u00f3n para el Beit Din hasta desbloquear la suite.", "unlockBtn": "\ud83d\udd13 Toque aqu\u00ed para desbloquear el rastreo de 700 Tarjetas + 56 Cantos ($65\u2013$249) \u2192", "unlockUrl": "/es/pricing/?sku=bd_suite_life_249&lang=es", "appUrl": "/app/?module=beit-din&lang=es", "zeroStatus": "Telemetr\u00eda Beit Din activa \u2022 0 / 700 preguntas y 0 / 56 cantos practicados", "progTpl": "{done} / 700 Preguntas Beit Din y {songs} / 56 Cantos de Shabat practicados ({pct}%)"}, "couples": {"name": "Interrogatorio de Pareja de 300 Preguntas en Salas Separadas (2 Tel\u00e9fonos)", "lockedMsg": "Prueba limitada a 4/300 preguntas. No se pueden rastrear contradicciones con su pareja en 2 tel\u00e9fonos hasta desbloquear el m\u00f3dulo.", "unlockBtn": "\ud83d\udd13 Toque aqu\u00ed para desbloquear Sync de 300 Preguntas en 2 Tel\u00e9fonos ($75\u2013$229) \u2192", "unlockUrl": "/es/pricing/?sku=couples_life_229&lang=es", "appUrl": "/app/?module=couples&lang=es", "zeroStatus": "Sync en 2 tel\u00e9fonos activa \u2022 0 / 300 preguntas sincronizadas \u2014 Vincule a su pareja", "progTpl": "{done} / 300 Preguntas de entrevista en salas separadas respondidas y sincronizadas ({pct}%)"}, "logger": {"name": "Registro de Actividad Comunitaria y Cartas de Recomendaci\u00f3n", "lockedMsg": "Registre sus Shabatot y clases de Tor\u00e1 para generar cartas de recomendaci\u00f3n rab\u00ednica en hebreo.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Reservar Rabino Patrocinador Verificado (Cotizaci\u00f3n $0 hoy) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=es", "appUrl": "/app/?module=logger&lang=es", "zeroStatus": "Registro de actividad activo \u2022 0 Shabatot / clases registradas \u2014 Toque para anotar", "progTpl": "{done} Shabatot y clases comunitarias registradas para cartas de referencia ({pct}%)"}, "concierge": {"name": "Conserjer\u00eda Humana Verificada (Rabino, Notario y Abogado)", "lockedMsg": "Sin servicio de conserjer\u00eda activo. Solicite cotizaci\u00f3n ($0 hoy) para Traducci\u00f3n Notarial con Cinta Roja, Rabino, Madrichat Kallah o Abogado.", "unlockBtn": "\ud83e\udd1d Toque aqu\u00ed para solicitar cotizaci\u00f3n de Rabino, Notario o Abogado ($0 hoy) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=es", "appUrl": "/concierge-booking/?lang=es", "zeroStatus": "Expediente Concierge activo \u2022 Asignaci\u00f3n de experto verificado en curso", "progTpl": "Orden Concierge sincronizada \u2022 Expediente gestionado por nuestros expertos ({pct}%)"}}}, "de": {"overallReadiness": "LIVE-SYSTEM-AKTENBEREITSCHAFT", "autoSyncedBadge": "\u26a1 Automatisch mit Ihren Tools synchronisiert", "lockedBadge": "\ud83d\udd12 DIESER SERVICE KANN NOCH NICHT GETRACKT WERDEN", "activeBadge": "\ud83d\udfe2 LIVE-SYSTEM-TRACKING AKTIV", "readyZeroPill": "\u26a1 Tool bereit \u2022 Aktualisiert sich automatisch bei Nutzung", "inProgressPill": "\ud83d\udcc8 Live-Fortschritt synchronisiert", "completedPill": "\u2705 Meilenstein vom System verifiziert", "freeSampleBtn": "\ud83e\uddea Kostenlose Vorschau in der App testen \u2192", "openEngineBtn": "\u26a1 Aktives Tool in der App \u00f6ffnen \u2192", "engines": {"docs": {"name": "KI-Dokumententresor & 180-Tage-Apostille-Uhr", "lockedMsg": "Das Live-Tracking Ihrer 5 apostillierten Heimat-Urkunden und des 180-Tage-PIBA-Countdowns ist bis zur Freischaltung gesperrt.", "unlockBtn": "\ud83d\udd13 Hier tippen, um Dokumenten- & 180-Tage-Tracking freizuschalten ($89\u2013$149) \u2192", "unlockUrl": "/de/pricing/?sku=forms_life_149&lang=de", "appUrl": "/app/?module=docs&lang=de", "zeroStatus": "0 / 5 Heimat-Urkunden von KI gepr\u00fcft \u2022 Tippen zum Hochladen", "progTpl": "{done} / 5 Heimat-Urkunden von der KI gepr\u00fcft und verifiziert ({pct}%)"}, "forms": {"name": "8 Offizielle Hebr\u00e4ische PIBA-PDF-Stempler & Beamtenbrief-Decoder", "lockedMsg": "Das automatische Tracking Ihrer 8 offiziellen hebr\u00e4ischen PIBA-Formulare (Ash/1, Ash/3, Ash/6, Ash/456, MR/14) ist gesperrt.", "unlockBtn": "\ud83d\udd13 Hier tippen, um alle 8 hebr\u00e4ischen PIBA-PDF-Stempler freizuschalten ($89\u2013$149) \u2192", "unlockUrl": "/de/pricing/?sku=forms_life_149&lang=de", "appUrl": "/app/?module=forms&lang=de", "zeroStatus": "Hebr\u00e4ischer PDF-Stempler bereit \u2022 0 Felder ausgef\u00fcllt \u2014 Auf Deutsch starten", "progTpl": "{done} Formularfelder gespeichert und f\u00fcr hebr\u00e4ischen PDF-Druck kalibriert ({pct}%)"}, "bd": {"name": "700-Fragen Beit-Din-Simulator & 56 Schabbat-Lieder Suite", "lockedMsg": "Gratis-Test erlaubt 4/700 Karten & 2/56 Lieder. Volle Beit-Din-Pr\u00fcfungsbereitschaft kann erst nach Freischaltung getrackt werden.", "unlockBtn": "\ud83d\udd13 Hier tippen, um 700 Beit-Din-Karten + 56 Lieder freizuschalten ($65\u2013$249) \u2192", "unlockUrl": "/de/pricing/?sku=bd_suite_life_249&lang=de", "appUrl": "/app/?module=beit-din&lang=de", "zeroStatus": "Beit-Din-Telemetrie aktiv \u2022 0 / 700 Fragen & 0 / 56 Lieder ge\u00fcbt \u2014 Jetzt starten", "progTpl": "{done} / 700 Beit-Din-Fragen & {songs} / 56 Schabbat-Lieder ge\u00fcbt ({pct}%)"}, "couples": {"name": "300-Fragen-Paarinterview in Getrennten R\u00e4umen (2 Telefone)", "lockedMsg": "Gratis-Test erlaubt 4/300 Fragen. Live-Widerspruchserkennung auf 2 Telefonen f\u00fcr das PIBA-Interview ist bis zur Freischaltung gesperrt.", "unlockBtn": "\ud83d\udd13 Hier tippen, um 300-Fragen-Sync f\u00fcr 2 Telefone freizuschalten ($75\u2013$229) \u2192", "unlockUrl": "/de/pricing/?sku=couples_life_229&lang=de", "appUrl": "/app/?module=couples&lang=de", "zeroStatus": "2-Telefone-Live-Sync aktiv \u2022 0 / 300 Fragen synchronisiert \u2014 Partner verbinden", "progTpl": "{done} / 300 Paar-Interviewfragen beantwortet und abgeglichen ({pct}%)"}, "logger": {"name": "Gemeinde-Aktivit\u00e4ts-Logger & Rabbiner-Empfehlungsbriefe", "lockedMsg": "Dokumentieren Sie Schabbatot und Tora-Unterricht zur automatischen Erstellung hebr\u00e4ischer Referenzbriefe.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Anerkannten Betreuungs-Rabbiner anfragen ($0 Angebot heute) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=de", "appUrl": "/app/?module=logger&lang=de", "zeroStatus": "Aktivit\u00e4ts-Logger aktiv \u2022 0 Schabbatot / Kurse protokolliert \u2014 Jetzt eintragen", "progTpl": "{done} Schabbatot & Tora-Stunden f\u00fcr Rabbiner-Empfehlung protokolliert ({pct}%)"}, "concierge": {"name": "Gepr\u00fcfter Human-Concierge (Rabbiner, Notar & Anwaltsbegleitung)", "lockedMsg": "Kein aktiver Concierge-Auftrag. Fordern Sie ein 0-$-Angebot f\u00fcr Notarielle Rotband-\u00dcbersetzung, Rabbiner, Madrichat Kallah oder Anwalt an.", "unlockBtn": "\ud83e\udd1d Hier tippen f\u00fcr Rabbiner-, Notar- oder Anwalts-Angebot (0 $ heute) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=de", "appUrl": "/concierge-booking/?lang=de", "zeroStatus": "Concierge-Dossier aktiv \u2022 Experten-Vermittlung in Bearbeitung", "progTpl": "Aktiver Concierge-Auftrag synchronisiert \u2022 In Expertenbearbeitung ({pct}%)"}}}, "ru": {"overallReadiness": "\u0416\u0418\u0412\u0410\u042f \u0413\u041e\u0422\u041e\u0412\u041d\u041e\u0421\u0422\u042c \u0414\u041e\u0421\u042c\u0415 (\u0421\u0418\u041d\u0425\u0420\u041e\u041d\u0418\u0417\u0410\u0426\u0418\u042f \u0421 \u0421\u0418\u0421\u0422\u0415\u041c\u041e\u0419)", "autoSyncedBadge": "\u26a1 \u0410\u0432\u0442\u043e-\u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0430\u0446\u0438\u044f \u0441 \u0432\u0430\u0448\u0438\u043c\u0438 \u0438\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u0430\u043c\u0438", "lockedBadge": "\ud83d\udd12 \u041e\u0422\u0421\u041b\u0415\u0416\u0418\u0412\u0410\u041d\u0418\u0415 \u042d\u0422\u041e\u0413\u041e \u0421\u0415\u0420\u0412\u0418\u0421\u0410 \u0417\u0410\u0411\u041b\u041e\u041a\u0418\u0420\u041e\u0412\u0410\u041d\u041e", "activeBadge": "\ud83d\udfe2 \u0416\u0418\u0412\u041e\u0415 \u041e\u0422\u0421\u041b\u0415\u0416\u0418\u0412\u0410\u041d\u0418\u0415 \u0421\u0418\u0421\u0422\u0415\u041c\u041e\u0419 \u0410\u041a\u0422\u0418\u0412\u041d\u041e", "readyZeroPill": "\u26a1 \u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442 \u0433\u043e\u0442\u043e\u0432 \u2022 \u041e\u0431\u043d\u043e\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u043f\u0440\u0438 \u0440\u0430\u0431\u043e\u0442\u0435", "inProgressPill": "\ud83d\udcc8 \u0416\u0438\u0432\u043e\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u043d", "completedPill": "\u2705 \u042d\u0442\u0430\u043f \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d \u0441\u0438\u0441\u0442\u0435\u043c\u043e\u0439", "freeSampleBtn": "\ud83e\uddea \u041f\u0440\u043e\u0442\u0435\u0441\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0434\u0435\u043c\u043e \u0432 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0438 \u2192", "openEngineBtn": "\u26a1 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0436\u0438\u0432\u043e\u0439 \u0438\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442 \u0432 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0438 \u2192", "engines": {"docs": {"name": "\u0418\u0418-\u0425\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0438 \u0422\u0430\u0439\u043c\u0435\u0440 180 \u0434\u043d\u0435\u0439 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044f", "lockedMsg": "\u0416\u0438\u0432\u043e\u0435 \u043e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u043d\u0438\u0435 \u0432\u0430\u0448\u0438\u0445 5 \u043b\u0438\u0447\u043d\u044b\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0441 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u0435\u043c \u0438 \u0442\u0430\u0439\u043c\u0435\u0440\u0430 180 \u0434\u043d\u0435\u0439 \u041c\u0412\u0414 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d\u043e \u0434\u043e \u0430\u043a\u0442\u0438\u0432\u0430\u0446\u0438\u0438 \u043f\u0430\u043a\u0435\u0442\u0430.", "unlockBtn": "\ud83d\udd13 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0440\u0435\u043a\u0438\u043d\u0433 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u0438 180 \u0434\u043d\u0435\u0439 ($89\u2013$149) \u2192", "unlockUrl": "/ru/pricing/?sku=forms_life_149&lang=ru", "appUrl": "/app/?module=docs&lang=ru", "zeroStatus": "0 / 5 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e \u0418\u0418 \u2022 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0434\u043b\u044f \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0438 \u0441\u043f\u0440\u0430\u0432\u043e\u043a", "progTpl": "{done} / 5 \u043b\u0438\u0447\u043d\u044b\u0445 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e \u0438 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u043e \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u043e\u0440\u043e\u043c ({pct}%)"}, "forms": {"name": "8 \u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u0410\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 \u043d\u0430 \u0418\u0432\u0440\u0438\u0442\u0435 \u0438 \u0414\u0435\u043a\u043e\u0434\u0435\u0440 \u041f\u0438\u0441\u0435\u043c", "lockedMsg": "\u0410\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u043e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u043d\u0438\u0435 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u044f 8 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u0431\u043b\u0430\u043d\u043a\u043e\u0432 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (\u0410\u0448/1, \u0410\u0448/3, \u0410\u0448/6, \u0410\u0448/456, \u041c\u0420/14) \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d\u043e.", "unlockBtn": "\ud83d\udd13 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 8 PDF-\u0448\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a\u043e\u0432 \u041c\u0412\u0414 ($89\u2013$149) \u2192", "unlockUrl": "/ru/pricing/?sku=forms_life_149&lang=ru", "appUrl": "/app/?module=forms&lang=ru", "zeroStatus": "PDF-\u0448\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0433\u043e\u0442\u043e\u0432 \u2022 0 \u043f\u043e\u043b\u0435\u0439 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u043e \u2014 \u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043d\u0430 \u0440\u0443\u0441\u0441\u043a\u043e\u043c", "progTpl": "{done} \u043f\u043e\u043b\u0435\u0439 \u0430\u043d\u043a\u0435\u0442 \u041c\u0412\u0414 \u0430\u0432\u0442\u043e-\u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e \u0434\u043b\u044f \u043f\u0435\u0447\u0430\u0442\u0438 PDF \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 ({pct}%)"}, "bd": {"name": "\u041f\u0430\u043a\u0435\u0442: 700 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0438 56 \u041f\u0435\u0441\u0435\u043d \u0428\u0430\u0431\u0431\u0430\u0442\u0430", "lockedMsg": "\u041f\u0440\u043e\u0431\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c \u0432\u043a\u043b\u044e\u0447\u0430\u0435\u0442 4/700 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a \u0438 2/56 \u043f\u0435\u0441\u0435\u043d. \u041e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u043d\u0438\u0435 \u043f\u043e\u043b\u043d\u043e\u0439 \u0433\u043e\u0442\u043e\u0432\u043d\u043e\u0441\u0442\u0438 \u043a \u0441\u0443\u0434\u0443 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u043f\u043e\u0441\u043b\u0435 \u0440\u0430\u0437\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u043a\u0438.", "unlockBtn": "\ud83d\udd13 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0440\u0435\u043a\u0438\u043d\u0433 700 \u043a\u0430\u0440\u0442\u043e\u0447\u0435\u043a + 56 \u043f\u0435\u0441\u0435\u043d ($65\u2013$249) \u2192", "unlockUrl": "/ru/pricing/?sku=bd_suite_life_249&lang=ru", "appUrl": "/app/?module=beit-din&lang=ru", "zeroStatus": "\u0422\u0435\u043b\u0435\u043c\u0435\u0442\u0440\u0438\u044f \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0430\u043a\u0442\u0438\u0432\u043d\u0430 \u2022 0 / 700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0438 0 / 56 \u043f\u0435\u0441\u0435\u043d \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e", "progTpl": "{done} / 700 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430 \u0438 {songs} / 56 \u043f\u0435\u0441\u0435\u043d \u0428\u0430\u0431\u0431\u0430\u0442\u0430 \u043e\u0442\u0440\u0430\u0431\u043e\u0442\u0430\u043d\u043e ({pct}%)"}, "couples": {"name": "\u041f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u043e\u0435 \u0418\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u041f\u0430\u0440 \u0438\u0437 300 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0432 \u0420\u0430\u0437\u043d\u044b\u0445 \u041a\u043e\u043c\u043d\u0430\u0442\u0430\u0445 (2 \u0422\u0435\u043b\u0435\u0444\u043e\u043d\u0430)", "lockedMsg": "\u041f\u0440\u043e\u0431\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c: 4/300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432. \u0414\u0435\u0442\u0435\u043a\u0442\u043e\u0440 \u043f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u0439 \u043c\u0435\u0436\u0434\u0443 \u0441\u0443\u043f\u0440\u0443\u0433\u0430\u043c\u0438 \u043d\u0430 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430\u0445 \u0434\u043b\u044f \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u041c\u0412\u0414 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d.", "unlockBtn": "\ud83d\udd13 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0440\u0435\u043d\u0430\u0436\u0435\u0440 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0430 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 ($75\u2013$229) \u2192", "unlockUrl": "/ru/pricing/?sku=couples_life_229&lang=ru", "appUrl": "/app/?module=couples&lang=ru", "zeroStatus": "\u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0430\u0446\u0438\u044f 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u043e\u0432 \u0430\u043a\u0442\u0438\u0432\u043d\u0430 \u2022 0 / 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u2014 \u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u0435 \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430", "progTpl": "{done} / 300 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u043e\u0433\u043e \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u043f\u0430\u0440 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u043d\u043e ({pct}%)"}, "logger": {"name": "\u0416\u0443\u0440\u043d\u0430\u043b \u041e\u0431\u0449\u0438\u043d\u043d\u043e\u0439 \u0410\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438 \u0438 \u041f\u0438\u0441\u044c\u043c\u0430-\u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0438 \u0420\u0430\u0432\u0432\u0438\u043d\u0430", "lockedMsg": "\u0424\u0438\u043a\u0441\u0438\u0440\u0443\u0439\u0442\u0435 \u0428\u0430\u0431\u0431\u0430\u0442\u044b \u0438 \u0443\u0440\u043e\u043a\u0438 \u0422\u043e\u0440\u044b \u0434\u043b\u044f \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u0438 \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043f\u0438\u0441\u0435\u043c \u0440\u0430\u0432\u0432\u0438\u043d\u0430 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0420\u0430\u0432\u0432\u0438\u043d\u0430-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0430 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_rabbi_349&lang=ru", "appUrl": "/app/?module=logger&lang=ru", "zeroStatus": "\u0416\u0443\u0440\u043d\u0430\u043b \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438 \u0430\u043a\u0442\u0438\u0432\u0435\u043d \u2022 0 \u0428\u0430\u0431\u0431\u0430\u0442\u043e\u0432 / \u0443\u0440\u043e\u043a\u043e\u0432 \u0437\u0430\u043f\u0438\u0441\u0430\u043d\u043e \u2014 \u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0437\u0430\u043f\u0438\u0441\u044c", "progTpl": "{done} \u0428\u0430\u0431\u0431\u0430\u0442\u043e\u0432 \u0438 \u0443\u0440\u043e\u043a\u043e\u0432 \u0422\u043e\u0440\u044b \u0437\u0430\u043f\u0438\u0441\u0430\u043d\u043e \u0434\u043b\u044f \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043f\u0438\u0441\u0435\u043c ({pct}%)"}, "concierge": {"name": "\u041a\u043e\u043d\u0441\u044c\u0435\u0440\u0436-\u0421\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0435\u043d\u0438\u0435 (\u0420\u0430\u0432\u0432\u0438\u043d, \u041d\u043e\u0442\u0430\u0440\u0438\u0443\u0441 \u0438 \u0410\u0434\u0432\u043e\u043a\u0430\u0442 \u0432 \u041c\u0412\u0414)", "lockedMsg": "\u041d\u0435\u0442 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0433\u043e \u0437\u0430\u043a\u0430\u0437\u0430 \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436\u0430. \u0417\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0435\u0442 ($0 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u043d\u0430 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0432\u043e\u0434 \u0441 \u043a\u0440\u0430\u0441\u043d\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439, \u0420\u0430\u0432\u0432\u0438\u043d\u0430, \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 \u0438\u043b\u0438 \u0410\u0434\u0432\u043e\u043a\u0430\u0442\u0430.", "unlockBtn": "\ud83e\udd1d \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u0437\u0434\u0435\u0441\u044c \u0434\u043b\u044f \u0440\u0430\u0441\u0447\u0435\u0442\u0430: \u0420\u0430\u0432\u0432\u0438\u043d, \u041d\u043e\u0442\u0430\u0440\u0438\u0443\u0441 \u0438\u043b\u0438 \u0410\u0434\u0432\u043e\u043a\u0430\u0442 ($0 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_bundle_799&lang=ru", "appUrl": "/concierge-booking/?lang=ru", "zeroStatus": "\u0414\u043e\u0441\u044c\u0435 \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436\u0430 \u0430\u043a\u0442\u0438\u0432\u043d\u043e \u2022 \u041f\u043e\u0434\u0431\u043e\u0440 \u044d\u043a\u0441\u043f\u0435\u0440\u0442\u0430 \u0438 \u0440\u0430\u0431\u043e\u0442\u0430 \u043f\u043e \u0434\u0435\u043b\u0443 \u0437\u0430\u043f\u0443\u0449\u0435\u043d\u044b", "progTpl": "\u0417\u0430\u043a\u0430\u0437 \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436\u0430 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u043d \u2022 \u0414\u043e\u0441\u044c\u0435 \u0432 \u0440\u0430\u0431\u043e\u0442\u0435 \u0443 \u043f\u0440\u043e\u0444\u0438\u043b\u044c\u043d\u044b\u0445 \u044d\u043a\u0441\u043f\u0435\u0440\u0442\u043e\u0432 ({pct}%)"}}}};
  window.GAT_MASTER_9BOXES_I18N = MASTER_9BOXES;
  window.GAT_SYS_TRACKER_I18N = SYS_TRACKER_I18N;
  var ONBOARD_KEY_V3 = 'gat_onboarding_completed_v3';
  var currentObsIdx = 0;

  function getCurLang() {
    var p = window.location.pathname || '/';
    var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    var hl = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (MASTER_9BOXES[hl] && hl !== 'en') return hl;
    try {
      var lsLg = (localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '').slice(0, 2).toLowerCase();
      if (MASTER_9BOXES[lsLg]) return lsLg;
    } catch (e) {}
    return MASTER_9BOXES[hl] ? hl : 'en';
  }

  function isHomepage() {
    var p = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
    return /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
  }

  function isSearchCrawler() {
    var ua = (navigator && navigator.userAgent) || '';
    if (/(bot|crawler|spider|slurp|bingpreview|google-inspectiontool|googleother|adsbot|yandex|duckduckbot|applebot|gptbot|chatgpt-user|oai-searchbot|claudebot|anthropic|perplexity|lighthouse|headlesschrome|qwantify|ecosia)/i.test(ua)) {
      return true;
    }
    var w = window.innerWidth || 0;
    var h = window.innerHeight || 0;
    if ((w === 1024 && h === 1024) || (w === 1600 && h === 1200)) return true;
    return false;
  }

  function isOnboarded() {
    try {
      if (localStorage.getItem("gat_track_undone_v1") === "1") return false;
      if (window.__gatShowRawHeroCover || window.__gatInChangeTrackMode) return false;
      var _st = window.__gatWizardState || window.__gatWizState;
      if (_st && (_st.forceRetake || ['intro_q1','q2','q2b','q3','q4','em1','em2'].indexOf(_st.mode) !== -1)) return false;
      if (localStorage.getItem('gat_onboarding_completed_v3') === '1') return true;
      if (typeof document !== 'undefined' && document.cookie && document.cookie.indexOf('perm_gat_onboard_v3=1') !== -1) return true;
      if (Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId)) return true;
      var bpRaw = localStorage.getItem('gat_track_blueprint_v1');
      if (Boolean(bpRaw && bpRaw.indexOf('"trackId"') !== -1)) return true;
      /* Never infer onboarding completion from #view-4 being active */
      return false;
    } catch (e) {
      return Boolean(window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId);
    }
  }
  window.isGatOnboardingComplete = isOnboarded;

  // Hook BOTH switchTab(4) and switchView(4) so tapping Tracker in the bottom navbar when un-onboarded ALWAYS opens the gate modal!
  function hookBothSwitchTabAndSwitchView() {
    ['switchTab', 'switchView'].forEach(function(fnName) {
      if (typeof window[fnName] === 'function' && !window[fnName].__gatGatedV4) {
        var origFn = window[fnName];
        window['__orig_' + fnName] = origFn;
        var wrapped = function(idx) {
          if (Number(idx) === 4 && !isOnboarded()) {
            if (typeof window.showGatTrackerGatePopup === 'function') {
              window.showGatTrackerGatePopup();
            }
            return;
          }
          return origFn.apply(this, arguments);
        };
        wrapped.__gatGatedV4 = true;
        window[fnName] = wrapped;
      }
    });
  }

  // Also intercept direct click events on any bottom navbar button with switchTab(4) or switchView(4)
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    while (el && el !== document.body && el !== document.documentElement) {
      var oc = (el.getAttribute && el.getAttribute('onclick')) || '';
      var dv = (el.getAttribute && (el.getAttribute('data-view') || el.getAttribute('data-tab'))) || '';
      if ((/switch(?:Tab|View)\(\s*4\b/i.test(oc) || dv === '4') && el.id !== 'm-cta') {
        if (!isOnboarded()) {
          ev.preventDefault();
          ev.stopPropagation();
          if (typeof window.showGatTrackerGatePopup === 'function') {
            window.showGatTrackerGatePopup();
          }
          return;
        }
      }
      el = el.parentElement;
    }
  }, true);

  // Read real user entitlements & actual system metrics from localStorage (Zero fake manual checkboxes!)
  function computeSystemTelemetryState() {
    var rawEnt = '';
    try {
      rawEnt = [
        localStorage.getItem('gat_entitlements_v2') || '',
        localStorage.getItem('gat_entitlements_map') || '',
        localStorage.getItem('gat_pro_tier') || '',
        localStorage.getItem('gat_tier') || '',
        localStorage.getItem('gat_unlocked_tier') || '',
        localStorage.getItem('gat_pro_unlocked') || ''
      ].join(' ').toLowerCase();
    } catch (e) {}

    var isVipAll = /vip_couple_649|suite_solo_life_399|suite_solo_90d_249|"all":true|"vip":true|^1$|true/.test(rawEnt);
    var formsUnlocked = isVipAll || /forms_life_149|forms_90d_89|"forms":true/.test(rawEnt);
    var bdUnlocked = isVipAll || /bd_suite_life_249|bd_suite_90d_149|bd_all700_179|bd_pack|songs_65|"bd":true/.test(rawEnt);
    var couplesUnlocked = isVipAll || /couples_life_229|couples_90d_129|couples_sync_75|"couples":true/.test(rawEnt);
    var conciergeUnlocked = false;
    try {
      var cOrd = localStorage.getItem('gat_active_concierge_order') || localStorage.getItem('gat_latest_concierge_order') || '';
      if (cOrd && cOrd.length > 5 && cOrd !== 'null') conciergeUnlocked = true;
    } catch (e) {}

    // 1. Docs & 180-Day Clock progress (out of 5 core docs)
    var docsCount = 0;
    try {
      var rawDocs = JSON.parse(localStorage.getItem('gat_scanned_docs_v1') || '[]');
      if (Array.isArray(rawDocs)) docsCount = Math.min(5, rawDocs.length);
      else if (rawDocs && typeof rawDocs === 'object') docsCount = Math.min(5, Object.keys(rawDocs).length);
    } catch (e) {}
    var docsPct = Math.min(100, Math.round((docsCount / 5) * 100));

    // 2. Hebrew PIBA Forms progress (count filled fields in gat_form_draft_v1)
    var formFieldsCount = 0;
    try {
      var rawDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || localStorage.getItem('gat_form_draft_snapshot') || '{}');
      if (rawDraft && typeof rawDraft === 'object') {
        Object.keys(rawDraft).forEach(function(k) {
          if (rawDraft[k] && String(rawDraft[k]).trim() !== '') formFieldsCount++;
        });
      }
    } catch (e) {}
    var formsPct = Math.min(100, Math.round((Math.min(25, formFieldsCount) / 25) * 100));

    // 3. 700 Beit Din Cards & 56 Shabbat Songs progress
    var bdCount = 0, songsCount = 0;
    try {
      var rawBd = JSON.parse(localStorage.getItem('gat_bd_scores') || '{}');
      if (rawBd && typeof rawBd === 'object') bdCount = Math.min(700, Object.keys(rawBd).length);
    } catch (e) {}
    try {
      var rawSongs = JSON.parse(localStorage.getItem('gat_songs_m') || '{}');
      if (rawSongs && typeof rawSongs === 'object') songsCount = Math.min(56, Object.keys(rawSongs).length);
    } catch (e) {}
    var bdPct = Math.min(100, Math.round(((bdCount / 200) * 70) + ((songsCount / 56) * 30)));

    // 4. 300 Couples Questions progress
    var cpCount = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('gat_cp_ans_') === 0) {
          var ansObj = JSON.parse(localStorage.getItem(k) || '{}');
          if (ansObj && typeof ansObj === 'object') cpCount = Math.max(cpCount, Object.keys(ansObj).length);
        }
      }
    } catch (e) {}
    cpCount = Math.min(300, cpCount);
    var couplesPct = Math.min(100, Math.round((Math.min(80, cpCount) / 80) * 100));

    // 5. Rabbi & Synagogue Activity Logger (Free to log -> corrals into Rabbi Concierge & AI Reference Letter)
    var logCount = 0;
    try {
      var rawLog = JSON.parse(localStorage.getItem('gat_ref_logger_v1') || '[]');
      if (Array.isArray(rawLog)) logCount = rawLog.length;
      else if (rawLog && Array.isArray(rawLog.activities)) logCount = rawLog.activities.length;
    } catch (e) {}
    var loggerPct = Math.min(100, Math.round((Math.min(12, logCount) / 12) * 100));

    var conciergePct = conciergeUnlocked ? 50 : 0;

    var totalPct = Math.round((docsPct + formsPct + bdPct + couplesPct + loggerPct) / 5);

    return {
      totalPct: totalPct,
      engines: {
        docs: { unlocked: formsUnlocked, done: docsCount, pct: docsPct },
        forms: { unlocked: formsUnlocked, done: formFieldsCount, pct: formsPct },
        bd: { unlocked: bdUnlocked, done: bdCount, songs: songsCount, pct: bdPct },
        couples: { unlocked: couplesUnlocked, done: cpCount, pct: couplesPct },
        logger: { unlocked: true, isLogger: true, done: logCount, pct: loggerPct },
        concierge: { unlocked: conciergeUnlocked, done: conciergeUnlocked ? 1 : 0, pct: conciergePct }
      }
    };
  }

  // Classify which system engine a step card on #view-4 belongs to based on its step index & content
  function classifyStepCardEngine(cardEl, stepIdx) {
    var txt = (cardEl.textContent || '').toLowerCase();
    if (/300|separate|חדרים נפרדים|salles séparées|salas separadas|getrennten|СТУПРО|couples|זוגי/i.test(txt)) return 'couples';
    if (/700|beit din|dayanim|shabbat|kallah|בית הדין|דיינים|כלה|chabbat|Бейт-Дин/i.test(txt)) return 'bd';
    if (/ash\/|אש\/|form|טופס|daf drishot|דרישת מסמכים|formulaires|formularios|formulare|анкет/i.test(txt)) return 'forms';
    if (/lineage|rabbi|רב|synagogue|קהיל|parrain|patrocinador|куратор/i.test(txt) && stepIdx === 1) return 'logger';
    if (/apostille|אפוסטיל|civil docs|5|180-day|180 ימים|180 jours|180 días|180-tage|180 дней|police|יושר/i.test(txt)) return 'docs';
    var fallbackOrder = ['docs', 'logger', 'docs', 'forms', 'concierge', 'forms', 'bd'];
    return fallbackOrder[stepIdx % fallbackOrder.length] || 'forms';
  }

  // Upgrade #view-4 (Tracker) to be 100% System-Driven (Zero manual 'Mark This Step Complete' buttons!)
  function renderSystemDrivenTrackerOnView4() {
    var v4 = document.getElementById('view-4');
    if (!v4 || !isOnboarded()) return;
    var lg = getCurLang();
    var t = SYS_TRACKER_I18N[lg] || SYS_TRACKER_I18N.en;
    var dir = (lg === 'he') ? 'rtl' : 'ltr';
    var align = (lg === 'he') ? 'right' : 'left';
    var state = computeSystemTelemetryState();

    // 1. Remove / Hide all manual 'Mark This Step Complete' buttons inside #view-4
    var allV4Btns = v4.querySelectorAll('button, label, input[type="checkbox"]');
    for (var i = 0; i < allV4Btns.length; i++) {
      var b = allV4Btns[i];
      var bTxt = (b.textContent || '').trim();
      var oc = (b.getAttribute && b.getAttribute('onclick')) || '';
      if (/Mark\s*This\s*Step|סמן\s*שלב|Marquer|Marcar|Schritt|Отметить|toggleStep|completeStep/i.test(bTxt + ' ' + oc)) {
        b.style.setProperty('display', 'none', 'important');
      }
    }

    // 2. Update the top 'ADAPTED TO YOUR ACTIVE TRACK • 0/7 (0%)' badge to reflect real system readiness
    var badges = v4.querySelectorAll('span, div');
    for (var j = 0; j < badges.length; j++) {
      var bd = badges[j];
      if (bd.children.length === 0) {
        var sTxt = (bd.textContent || '').trim();
        if (/\d+\s*\/\s*\d+\s*\(\d+%\)/.test(sTxt) || bd.getAttribute('data-gat-sys-readiness-badge') === '1') {
          bd.setAttribute('data-gat-sys-readiness-badge', '1');
          bd.textContent = '🎯 ' + t.overallReadiness + ' • ' + state.totalPct + '%';
          break;
        }
      }
    }

    // 3. Find each numbered step card inside #view-4 and inject its Locked or Vibrant Live Telemetry Bar
    var stepCards = [];
    var candDivs = v4.querySelectorAll('div, article');
    for (var k = 0; k < candDivs.length; k++) {
      var d = candDivs[k];
      if (d.classList && d.classList.contains('gat-sys-telemetry-panel')) continue;
      var dTxt = (d.textContent || '').trim();
      if (/^(?:STEP|שלב|ÉTAPE|PASO|SCHRITT|ШАГ)\s*[1-9]\b/i.test(dTxt) && d.getBoundingClientRect().height < 420) {
        // Ensure we pick the innermost step card container
        var hasChildStep = false;
        var subDivs = d.querySelectorAll('div');
        for (var s = 0; s < subDivs.length; s++) {
          if (/^(?:STEP|שלב|ÉTAPE|PASO|SCHRITT|ШАГ)\s*[1-9]\b/i.test((subDivs[s].textContent || '').trim())) {
            hasChildStep = true;
            break;
          }
        }
        if (!hasChildStep) stepCards.push(d);
      }
    }

    for (var idx = 0; idx < stepCards.length; idx++) {
      var card = stepCards[idx];
      var engKey = classifyStepCardEngine(card, idx);
      var engMeta = t.engines[engKey] || t.engines.forms;
      var engState = state.engines[engKey] || { unlocked: false, done: 0, pct: 0 };

      var sig = lg + '|' + engKey + '|' + engState.unlocked + '|' + engState.done + '|' + engState.pct;
      var panel = card.querySelector('.gat-sys-telemetry-panel');
      if (panel && panel.getAttribute('data-sig') === sig) continue;
      if (!panel) {
        panel = document.createElement('div');
        panel.className = 'gat-sys-telemetry-panel';
        card.appendChild(panel);
      }
      panel.setAttribute('data-sig', sig);
      panel.setAttribute('dir', dir);

      if (!engState.unlocked) {
        // LOCKED SERVICE TELEMETRY CARD
        card.style.setProperty('border', '1.5px solid #cbd5e1', 'important');
        panel.style.cssText = 'margin-top:12px;padding:12px 14px;background:linear-gradient(135deg,#f8fafc 0%,#f1f5f9 100%);border:1.5px dashed #94a3b8;border-radius:12px;text-align:' + align + ';';
        panel.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">' +
            '<span style="background:#fef3c7;color:#b45309;border:1px solid #fcd34d;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:900;">' + t.lockedBadge + '</span>' +
            '<span style="font-size:11.5px;font-weight:800;color:#475569;">' + engMeta.name + '</span>' +
          '</div>' +
          '<p style="margin:0 0 10px;font-size:12.5px;color:#334155;line-height:1.45;font-weight:500;">' + engMeta.lockedMsg + '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<a href="' + engMeta.unlockUrl + '" style="flex:1;min-width:210px;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:1.5px solid #38bdf8;padding:9px 13px;border-radius:10px;font-size:12.5px;font-weight:900;text-decoration:none;text-align:center;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + engMeta.unlockBtn + '</a>' +
            '<a href="' + engMeta.appUrl + '" style="background:#ffffff;color:#0369a1;border:1px solid #7dd3fc;padding:8px 11px;border-radius:10px;font-size:12px;font-weight:800;text-decoration:none;white-space:nowrap;">' + t.freeSampleBtn + '</a>' +
          '</div>';
      } else {
        // UNLOCKED / PAID SERVICE: VIBRANT LIVE SYSTEM TELEMETRY (EVEN AT 0%!)
        card.style.setProperty('border', '2px solid #10b981', 'important');
        card.style.setProperty('box-shadow', '0 6px 18px rgba(16,185,129,0.12)', 'important');
        var statusLine = engState.done === 0 ? engMeta.zeroStatus : engMeta.progTpl.replace('{done}', engState.done).replace('{songs}', engState.songs || 0).replace('{pct}', engState.pct);
        var pillLabel = engState.pct >= 100 ? t.completedPill : (engState.done > 0 ? (t.inProgressPill + ' (' + engState.pct + '%)') : t.readyZeroPill);

        panel.style.cssText = 'margin-top:12px;padding:12px 14px;background:linear-gradient(135deg,#ecfdf5 0%,#e0f2fe 100%);border:1.5px solid #34d399;border-radius:12px;text-align:' + align + ';';
        panel.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">' +
            '<span style="background:#059669;color:#ffffff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:900;box-shadow:0 2px 6px rgba(5,150,105,0.3);">' + t.activeBadge + '</span>' +
            '<span style="background:#ffffff;color:#065f46;border:1px solid #6ee7b7;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:800;">' + pillLabel + '</span>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:8px;line-height:1.4;">' + statusLine + '</div>' +
          '<div style="width:100%;height:8px;background:#cbd5e1;border-radius:999px;overflow:hidden;margin-bottom:10px;">' +
            '<div style="width:' + Math.max(6, engState.pct) + '%;height:100%;background:linear-gradient(90deg,#10b981 0%,#0284c7 100%);border-radius:999px;transition:width 0.3s ease;"></div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<a href="' + engMeta.appUrl + '" style="flex:1;min-width:190px;background:linear-gradient(135deg,#059669 0%,#0284c7 100%);color:#ffffff;padding:9px 13px;border-radius:10px;font-size:12.5px;font-weight:900;text-decoration:none;text-align:center;box-shadow:0 4px 12px rgba(5,150,105,0.25);">' + t.openEngineBtn + '</a>' +
            (engState.isLogger ? '<a href="' + engMeta.unlockUrl + '" style="background:#0f172a;color:#fde68a;border:1px solid #f59e0b;padding:8px 11px;border-radius:10px;font-size:11.5px;font-weight:800;text-decoration:none;white-space:nowrap;">' + engMeta.unlockBtn + '</a>' : '') +
          '</div>';
      }
    }
  }

  // OPTION A: Pure Onboarding Focus on #view-0!
  function enforceOptionAHomepageLayout() {
    if (!isHomepage()) return;
    var v0 = document.getElementById('view-0');
    if (!v0) return;

    var seoDetails = document.getElementById('gat-seo-hub-details') || v0.querySelector('details');
    var faq0 = document.getElementById('gat-tab-faq-0');
    var onboarded = isOnboarded();
    var bot = isSearchCrawler();

    if (!onboarded && !bot) {
      if (seoDetails) {
        seoDetails.style.setProperty('display', 'none', 'important');
      }
      if (faq0) {
        faq0.style.setProperty('display', 'none', 'important');
      }
      var heroCard = v0.querySelector('.gat-blue-card-with-spok');
      if (heroCard) {
        var topContainer = heroCard;
        while (topContainer.parentElement && topContainer.parentElement !== v0) {
          topContainer = topContainer.parentElement;
        }
        var sib = topContainer.nextElementSibling;
        while (sib) {
          if (sib.id !== 'gat-hero-inline-spok-row') {
            sib.setAttribute('data-gat-hidden-until-onboarded', '1');
            sib.style.setProperty('display', 'none', 'important');
          }
          sib = sib.nextElementSibling;
        }
      }
    } else {
      if (seoDetails) {
        seoDetails.style.setProperty('display', 'block', 'important');
        seoDetails.style.setProperty('margin-top', '100px', 'important');
        seoDetails.setAttribute('open', '');
      }
      if (faq0) {
        faq0.style.setProperty('display', 'block', 'important');
      }
      var hiddenSibs = v0.querySelectorAll('[data-gat-hidden-until-onboarded="1"]');
      for (var k = 0; k < hiddenSibs.length; k++) {
        hiddenSibs[k].removeAttribute('data-gat-hidden-until-onboarded');
        hiddenSibs[k].style.removeProperty('display');
        if (hiddenSibs[k] === seoDetails) {
          hiddenSibs[k].style.setProperty('margin-top', '100px', 'important');
        }
      }
    }
  }

  // Anchor on #gat-master-9boxes-container, .enemy-grid, or [onclick*='openObstacle(0)'] so all 9 Categorized Boxes ALWAYS render!
  function ensureAll9CategorizedBoxesInDOM() {
    var lg = getCurLang();
    var pack = MASTER_9BOXES[lg] || MASTER_9BOXES.en;
    var cats = pack.categories || MASTER_9BOXES.en.categories;
    var align = (lg === 'he') ? 'right' : 'left';
    var dirAttr = (lg === 'he') ? 'rtl' : 'ltr';

    window.obstacles = pack.boxes;
    if (MASTER_9BOXES.he) window.obstacles_he = MASTER_9BOXES.he.boxes;

    var container = document.getElementById('gat-master-9boxes-container');
    if (!container) {
      var enemyGrid = document.querySelector('.enemy-grid');
      if (enemyGrid) {
        container = enemyGrid;
        container.id = 'gat-master-9boxes-container';
      } else {
        var card0 = document.querySelector('[onclick*="openObstacle(0)"]');
        if (card0 && card0.parentElement) {
          container = card0.parentElement;
          container.id = 'gat-master-9boxes-container';
        }
      }
    }
    if (!container) return;

    var sig = lg + '_9categorized_v14';
    if (container.getAttribute('data-gat-sig') === sig && container.querySelectorAll('.obs-card').length === 9) {
      return;
    }
    container.setAttribute('data-gat-sig', sig);
    container.setAttribute('dir', dirAttr);
    container.style.display = 'block';
    container.style.width = '100%';

    var html = '';
    for (var cIdx = 0; cIdx < 3; cIdx++) {
      var cInfo = cats[cIdx] || cats[0];
      html +=
        '<div class="gat-cat-banner" style="background:linear-gradient(135deg,#0f172a 0%,#0369a1 100%);color:#ffffff;padding:11px 16px;border-radius:12px;margin:' + (cIdx > 0 ? '18px' : '8px') + ' 0 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;border-left:4px solid #38bdf8;box-shadow:0 4px 12px rgba(15,23,42,0.14);">' +
          '<span style="font-size:13.5px;font-weight:900;letter-spacing:0.3px;">' + cInfo.title + '</span>' +
          '<span style="font-size:11.5px;font-weight:800;color:#7dd3fc;white-space:nowrap;">' + cInfo.sub + '</span>' +
        '</div>' +
        '<div class="obs-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-bottom:14px;">';
      for (var bIdx = cIdx * 3; bIdx < cIdx * 3 + 3; bIdx++) {
        var b = pack.boxes[bIdx];
        var firstTool = (b.tools && b.tools[0] && b.tools[0].label) || '';
        html +=
          '<div class="enemy-card obs-card" onclick="openObstacle(' + bIdx + ')" style="cursor:pointer;text-align:' + align + ';display:flex;flex-direction:column;justify-content:space-between;background:rgba(255,255,255,0.95);border:1.5px solid #cbd5e1;border-radius:16px;padding:16px;">' +
            '<div>' +
              '<div class="obs-tag" style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;font-size:11.5px;font-weight:800;color:#0284c7;">' +
                '<span>' + b.shortTag + '</span>' +
                '<span style="white-space:nowrap;">' + pack.tap + '</span>' +
              '</div>' +
              '<div class="obs-title" style="font-size:16.5px;font-weight:900;color:#0f172a;line-height:1.3;margin:6px 0;">' + b.icon + ' ' + b.title + '</div>' +
              '<div class="obs-desc" style="font-size:13.5px;color:#334155;line-height:1.5;margin-bottom:10px;">' + b.shortDesc + '</div>' +
            '</div>' +
            (firstTool ? '<div style="font-size:11.5px;font-weight:800;color:#0284c7;background:#f0f9ff;border:1px solid #bae6fd;padding:6px 10px;border-radius:8px;display:inline-block;align-self:flex-start;">' + firstTool + '</div>' : '') +
          '</div>';
      }
      html += '</div>';
    }
    container.innerHTML = html;
  }

  var origOpenObstacle = window.openObstacle;
  window.openObstacle = function(idx) {
    var lg = getCurLang();
    var pack = MASTER_9BOXES[lg] || MASTER_9BOXES.en;
    var boxes = pack.boxes || [];
    currentObsIdx = (Number(idx) >= 0 && Number(idx) < boxes.length) ? Number(idx) : 0;
    var d = boxes[currentObsIdx];

    if (typeof origOpenObstacle === 'function') {
      try { origOpenObstacle(currentObsIdx); } catch (e) {}
    }

    var modal = document.getElementById('obs-modal') || document.querySelector('.modal-overlay');
    if (modal) {
      modal.classList.add('open', 'active');
      modal.style.display = 'flex';
      modal.setAttribute('dir', lg === 'he' ? 'rtl' : 'ltr');
    }

    var tagEl = document.getElementById('sh-tag');
    if (tagEl) tagEl.textContent = d.tag;
    var titleEl = document.getElementById('sh-title');
    if (titleEl) titleEl.textContent = d.title;
    var descEl = document.getElementById('sh-desc');
    if (descEl) descEl.textContent = d.desc;
    var trapTitleEl = document.getElementById('sh-trap-title');
    if (trapTitleEl) trapTitleEl.textContent = d.trapTitle;
    var trapDescEl = document.getElementById('sh-trap-desc');
    if (trapDescEl) trapDescEl.textContent = d.trapDesc;
    var winTitleEl = document.getElementById('sh-win-title');
    if (winTitleEl) winTitleEl.textContent = d.winTitle;
    var winDescEl = document.getElementById('sh-win-desc');
    if (winDescEl) winDescEl.textContent = d.winDesc;
    var savesEl = document.getElementById('sh-saves');
    if (savesEl) savesEl.textContent = d.saves;

    var winBox = winDescEl ? winDescEl.parentElement : null;
    var compareGrid = (winBox && winBox.parentElement) ? winBox.parentElement : (descEl ? descEl.parentElement : null);
    if (compareGrid) {
      var toolsBox = document.getElementById('gat-obs-modal-tools-corral');
      if (!toolsBox) {
        toolsBox = document.createElement('div');
        toolsBox.id = 'gat-obs-modal-tools-corral';
        if (winBox && winBox.parentElement && winBox.parentElement !== modal) {
          winBox.parentElement.insertAdjacentElement('afterend', toolsBox);
        } else {
          compareGrid.appendChild(toolsBox);
        }
      }
      toolsBox.style.cssText = 'margin:14px 0 8px;padding:12px 14px;background:linear-gradient(135deg,#f8fafc 0%,#e0f2fe 100%);border:1.5px solid #7dd3fc;border-radius:14px;text-align:' + (lg === 'he' ? 'right' : 'left') + ';';
      var btnsHtml = '<div style="font-size:12px;font-weight:900;color:#0f172a;text-transform:uppercase;letter-spacing:0.3px;margin-bottom:9px;">' + pack.toolsHeading + '</div><div style="display:flex;flex-direction:column;gap:8px;">';
      for (var tIdx = 0; tIdx < (d.tools || []).length; tIdx++) {
        var tl = d.tools[tIdx];
        var bgStyle = 'background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:1.5px solid #38bdf8;box-shadow:0 4px 12px rgba(2,132,199,0.25);';
        if (tl.kind === 'concierge') {
          bgStyle = 'background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);color:#fde68a;border:1.5px solid #f59e0b;box-shadow:0 4px 12px rgba(15,23,42,0.22);';
        } else if (tl.kind === 'free') {
          bgStyle = 'background:#ffffff;color:#0369a1;border:1.5px solid #7dd3fc;';
        }
        btnsHtml +=
          '<a href="' + tl.url + '" style="' + bgStyle + 'padding:10px 14px;border-radius:10px;font-size:13.5px;font-weight:800;text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:8px;line-height:1.3;">' +
            '<span>' + tl.label + '</span>' +
          '</a>';
      }
      btnsHtml += '</div>';
      toolsBox.innerHTML = btnsHtml;
    }

    if (modal) {
      var allModalBtns = modal.querySelectorAll('button, a');
      for (var bIdx = 0; bIdx < allModalBtns.length; bIdx++) {
        var mb = allModalBtns[bIdx];
        if (mb.closest && mb.closest('#gat-obs-modal-tools-corral')) continue;
        var bTxt = (mb.textContent || '').trim();
        var oc = (mb.getAttribute && mb.getAttribute('onclick')) || '';
        if (bTxt === '\u2715' || bTxt === '×' || bTxt.length <= 2) continue;
        if (mb.classList.contains('btn-next') || /nextObstacle/i.test(oc)) {
          mb.textContent = pack.nextBoxBtn;
          continue;
        }
        if (mb.id === 'm-cta' || /switch(?:View|Tab)\(\s*4\s*\)/i.test(oc) || /Tracker|Track|מסלול|suivi|rastreador|трекер/i.test(bTxt)) {
          var done = isOnboarded();
          mb.textContent = done ? pack.trackerBtn : pack.startBtn;
          mb.onclick = function(ev) {
            if (ev) { ev.preventDefault(); ev.stopPropagation(); }
            if (typeof window.closeModal === 'function') {
              try { window.closeModal(); } catch (e) {}
            }
            modal.classList.remove('open', 'active');
            modal.style.display = 'none';
            if (isOnboarded()) {
              if (typeof window.__orig_switchTab === 'function') window.__orig_switchTab(4);
              else if (typeof window.__orig_switchView === 'function') window.__orig_switchView(4);
              else if (typeof window.switchTab === 'function') window.switchTab(4);
              else if (typeof window.switchView === 'function') window.switchView(4);
            } else {
              if (typeof window.startGatChangeTrackFlow === 'function') window.startGatChangeTrackFlow(0);
              else if (typeof window.launchGatOnboardingNow === 'function') window.launchGatOnboardingNow();
            }
          };
        }
      }
    }
  };

  window.nextObstacle = function() {
    var nextIdx = (currentObsIdx + 1) % 9;
    window.openObstacle(nextIdx);
  };

  function keepSpokDockedInHeroCard() { return; /* disabled so Spok drag & click work smoothly */ 
    if (!isHomepage()) return;
    var row = document.getElementById('gat-hero-inline-spok-row');
    var fab = document.getElementById('gat-legacy-noop-fab');
    var callout = document.getElementById('gat-hero-inline-spok-pill');
    if (!row || !fab) return;
    if (fab.style.left && fab.style.left !== 'auto' && fab.parentElement === document.body) return;
    var v0 = document.getElementById('view-0');
    if (v0 && v0.classList.contains('active') && row.offsetParent !== null) {
      if (false && fab.parentElement !== row) {
        row.appendChild(fab);
      }
      fab.style.setProperty('position', 'static', 'important');
      fab.style.setProperty('left', 'auto', 'important');
      fab.style.setProperty('top', 'auto', 'important');
      fab.style.setProperty('bottom', 'auto', 'important');
      fab.style.setProperty('right', 'auto', 'important');
      fab.style.setProperty('display', 'inline-flex', 'important');
      if (callout) {
        callout.style.setProperty('display', 'inline-flex', 'important');
      }
    }
  }

  function tickAllSystems() {
    hookBothSwitchTabAndSwitchView();
    ensureAll9CategorizedBoxesInDOM();
    enforceOptionAHomepageLayout();
    /* replaced by renderItemizedColumnsOnView4 */
    keepSpokDockedInHeroCard();
  }

  tickAllSystems();
  document.addEventListener('DOMContentLoaded', tickAllSystems);
  window.addEventListener('load', tickAllSystems);
  setInterval(tickAllSystems, 350);
})();
} catch (_gatBlkErr_47) {
  console.error('[GAT Block 47 Runtime Boundary Caught Error]:', _gatBlkErr_47);
}


/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_6_itemized_tracker_logout_router.js
 * Blocks: 48..53 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 48 (L17435..L17529)] ==================== */
try {
// === GAT BULLETPROOF TAB ROUTER FOR 'OPEN MY ACTIVE TRACKER' & NAVBAR ===
(function() {
  window.gatOpenTab = function(targetIdx) {
    targetIdx = Number(targetIdx) || 0;
    if (targetIdx === 4 && typeof window.isGatOnboardingComplete === 'function' && !window.isGatOnboardingComplete()) {
      if (typeof window.showGatTrackerGatePopup === 'function') {
        window.showGatTrackerGatePopup();
      }
      return;
    }

    // 1. Clear any inline display:none lock on #view-0..4 and activate #view-<targetIdx>
    for (var i = 0; i <= 4; i++) {
      var v = document.getElementById('view-' + i);
      if (v) {
        if (i === targetIdx) {
          v.classList.add('active');
          v.style.removeProperty('display');
          if (window.getComputedStyle(v).display === 'none') {
            v.style.setProperty('display', 'block', 'important');
          }
        } else {
          v.classList.remove('active');
          v.style.removeProperty('display');
          if (window.getComputedStyle(v).display !== 'none') {
            v.style.display = 'none';
          }
        }
      }
    }

    // 2. Find matching bottom navbar button so native switchTab(idx, btn) highlights it
    var navBtn = document.querySelector('[onclick*="switchTab(' + targetIdx + '"], [onclick*="switchView(' + targetIdx + '"], [data-tab="' + targetIdx + '"], [data-view="' + targetIdx + '"]');
    if (typeof window.__orig_switchTab === 'function') {
      try { window.__orig_switchTab(targetIdx, navBtn); } catch (e) {}
    } else if (typeof window.switchTab === 'function' && !window.switchTab.__gatGatedV4) {
      try { window.switchTab(targetIdx, navBtn); } catch (e) {}
    } else if (typeof window.__origSwitchView === 'function') {
      try { window.__origSwitchView(targetIdx, navBtn); } catch (e) {}
    }

    // 3. Re-ensure #view-<targetIdx> is visible in case native function didn't clear inline display
    var activeV = document.getElementById('view-' + targetIdx);
    if (activeV) {
      activeV.classList.add('active');
      activeV.style.removeProperty('display');
      if (window.getComputedStyle(activeV).display === 'none') {
        activeV.style.setProperty('display', 'block', 'important');
      }
    }

    // 4. Sync bottom navbar active class
    var allNavBtns = document.querySelectorAll('[onclick*="switchTab("], [onclick*="switchView("], .nav-item, .nav-btn, .tab-item');
    for (var j = 0; j < allNavBtns.length; j++) {
      var nb = allNavBtns[j];
      var oc = (nb.getAttribute && nb.getAttribute('onclick')) || '';
      var dt = (nb.getAttribute && (nb.getAttribute('data-tab') || nb.getAttribute('data-view'))) || '';
      if (oc.indexOf('(' + targetIdx + ')') !== -1 || oc.indexOf('(' + targetIdx + ',') !== -1 || dt === String(targetIdx)) {
        nb.classList.add('active');
      } else if (/switch(?:Tab|View)\(/.test(oc) || dt !== '') {
        nb.classList.remove('active');
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global capturing click listener for '#gat-hub-open-tracker-cta' ('📊 Open My Active Tracker →') and '#gat-hub-change-track-top' ('🧭 Change My Track')
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    if (!el || !el.closest) return;

    var openTrackerBtn = el.closest('#gat-hub-open-tracker-cta');
    if (openTrackerBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      if (typeof window.markGatOnboardingComplete === 'function' && !window.isGatOnboardingComplete()) {
        window.markGatOnboardingComplete();
      }
      window.gatOpenTab(4);
      return;
    }

    var changeTrackBtn = el.closest('#gat-hub-change-track-top');
    if (changeTrackBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      if (typeof window.startGatChangeTrackFlow === 'function') {
        window.startGatChangeTrackFlow(0);
      }
      return;
    }
  }, true);
})();
} catch (_gatBlkErr_48) {
  console.error('[GAT Block 48 Runtime Boundary Caught Error]:', _gatBlkErr_48);
}


/* ==================== [GAT ISOLATED BLOCK 49 (L17530..L17790)] ==================== */
try {
// === GAT 6-LANG ITEMIZED VERTICAL DIAGNOSTIC TRACKER + RED ALERTS + [?] BUBBLES ===
(function() {
  var ITEMIZED_I18N = {"en": {"overallReadiness": "LIVE SYSTEM DOSSIER READINESS", "lockedBanner": "\ud83d\udd12 Live Tracking Locked \u2014 Tap Any Item or Unlock Below to Track Automatically", "activeBanner": "\ud83d\udfe2 LIVE ITEMIZED DIAGNOSTIC \u2022 TAP ANY ROW TO FIX OR RESUME", "whyBtnTitle": "What to do & why clerks require this", "fixNow": "Fix / Resume \u2192", "viewDone": "100% Verified \u2713", "freeTry": "Test Free Sample \u2192", "engines": {"docs": {"name": "5 Homeland Civil Docs, Passport & 180-Day Apostille Shield", "unlockBtn": "\ud83d\udd13 Unlock Live AI Document Vault & 180-Day Clock ($89\u2013$149) \u2192", "unlockUrl": "/pricing/?sku=forms_life_149&lang=en", "appUrl": "/app/?module=docs&lang=en", "items": [{"id": "passport", "title": "\ud83d\udec2 Foreign Passport (2+ Year Validity Check)", "defPct": 50, "redAlert": "\ud83d\udea8 If passport expires in <6 months (PIBA requires 2+ yrs validity for visa stamping), renew immediately before filing.", "why": "Misrad HaPanim cannot stamp a 1-year B/1 or A/5 residency permit into a passport expiring in 3\u20136 months. Upload your passport bio page so our AI verifies your expiration window.", "url": "/app/?module=docs&doc=passport&lang=en"}, {"id": "birth", "title": "\ud83d\udcdc Long-Form Birth Certificate (With Parents' Full Names)", "defPct": 100, "redAlert": "\ud83d\udea8 Short-form certificate or missing Hague Apostille stamp \u2014 order full vault record + Apostille.", "why": "PIBA and Nativ reject short-form birth cards that omit parents' names or hospital/city registration numbers, and require an original Hague Apostille stamp on the back.", "url": "/app/?module=docs&doc=birth&lang=en"}, {"id": "marital", "title": "\ud83d\udc8d Marriage / Single-Status Certificate (Tamtzit Rishum)", "defPct": 35, "redAlert": "\ud83d\udea8 Missing Hague Apostille stamp & Red-Ribbon Hebrew translation \u2014 clerk will issue a 30-day deficiency notice.", "why": "Every foreign marriage or single-status certificate must carry an original Hague Apostille from the issuing jurisdiction plus an Israeli Red-Ribbon notarial Hebrew translation.", "url": "/app/?module=docs&doc=marital&lang=en"}, {"id": "police", "title": "\ud83d\udee1\ufe0f National / Federal Police Check (FBI / ACRO / RCMP)", "defPct": 100, "redAlert": "\ud83d\udea8 Strict 180-day expiration cliff \u2014 requires Federal/National Apostille (local city police checks are rejected).", "why": "Criminal background checks expire exactly 180 days after issuance and become invalid if you travel back to your home country after they are issued.", "url": "/app/?module=docs&doc=police&lang=en"}, {"id": "lineage", "title": "\ud83d\udd4d Proof-of-Judaism / Prior Divorce or Name-Change Decrees", "defPct": 0, "redAlert": "\ud83d\udea8 Not uploaded yet \u2014 scan maternal lineage letter or prior divorce/name decrees for AI name-match audit.", "why": "If your name or a parent's name differs by even one letter across certificates, PIBA halts your file until a formal name-change certificate or Hebrew affidavit is provided.", "url": "/app/?module=docs&doc=lineage&lang=en"}]}, "forms": {"name": "8 Official Hebrew PIBA PDF Stampers & Petitions", "unlockBtn": "\ud83d\udd13 Unlock All 8 Official Hebrew PIBA PDF Stampers ($89\u2013$149) \u2192", "unlockUrl": "/pricing/?sku=forms_life_149&lang=en", "appUrl": "/app/?module=forms&lang=en", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 Official Hebrew PIBA Application (Ash/1 \u2022 Ash/3 \u2022 Ash/6 \u2022 Ash/456)", "defPct": 40, "redAlert": "\ud83d\udea8 Mandatory Hebrew fields incomplete \u2014 PIBA clerks reject English or hand-scribbled forms at the counter.", "why": "Fill the form once in your native language and our calibrated PDF engine stamps the official Hebrew Misrad HaPanim PDF in the exact government boxes.", "url": "/app/?module=forms&form=primary&lang=en"}, {"id": "hesber", "title": "\u270d\ufe0f Formal Hebrew Petition & Explanation Letter (Michtav Hesber)", "defPct": 0, "redAlert": "\ud83d\udea8 Missing formal Hebrew narrative explaining your visa timeline, Va'adat Charigim request, or relationship.", "why": "Every Misrad HaPanim and Va'adat Charigim submission requires a formal Hebrew cover letter (Michtav Hesber) structured in statutory legal terminology.", "url": "/app/?module=forms&form=hesber&lang=en"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f Nespach Alef & 10-Year Chronological Security CV", "defPct": 0, "redAlert": "\ud83d\udea8 Missing 10-year address, employment & border-entry log required for Nativ / PIBA clearance.", "why": "Unexplained gaps in your 10-year address or employment history trigger Nativ and PIBA security deferrals.", "url": "/app/?module=forms&form=cv&lang=en"}, {"id": "red_x_guide", "title": "\u274c Localized Red-X Counter Signing Guide", "defPct": 100, "redAlert": "\ud83d\udea8 Never sign declaration boxes at home that must be signed in front of the clerk.", "why": "Certain PIBA affidavits are invalidated if pre-signed before arriving at the counter. Our Red-X Guide marks every signature box in your language.", "url": "/app/?module=forms&form=guide&lang=en"}]}, "logger": {"name": "Sponsoring Rabbi, Madrichat Kallah & 5\u20138 Community Letters", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Book Vetted Sponsoring Rabbi & Madrichat Kallah ($0 Quote Intake) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=en", "appUrl": "/app/?module=logger&lang=en", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f Vetted Sponsoring Rabbi (Rav Melaveh) Placement", "defPct": 0, "redAlert": "\ud83d\udea8 No Rabbanut-recognized Sponsoring Rabbi linked yet \u2014 unvetted rabbi letters waste 12 months of study.", "why": "The Beit Din and Va'adat Charigim only accept sponsorship letters from rabbis on the recognized registry. Request our 7-day regional rabbi matching.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=en"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f Shabbat Hosting & Torah Class Activity Log (12+ Entries)", "defPct": 25, "redAlert": "\ud83d\udea8 Insufficient logged Shabbat meals & classes \u2014 log attendance to unlock AI Hebrew Reference Letters.", "why": "Our iPhone-wheel Activity Logger records exact dates, times, and hosts so your Rabbi and Synagogue reference letters cite verifiable communal history.", "url": "/app/?module=logger&tab=log&lang=en"}, {"id": "kallah_cert", "title": "\ud83d\udc8d Certified Madrichat Kallah (Family Purity) Course", "defPct": 0, "redAlert": "\ud83d\udea8 Required for BOTH conversion & Rabbanut marriage (even when one partner is born-Jewish Israeli).", "why": "The tribunal will not schedule your final Mikvah without a signed syllabus and completion letter from a Rabbanut-certified Madrichat Kallah.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=en"}, {"id": "host_letters", "title": "\ud83c\udfe0 Host Family, Synagogue Gabbai & Friend Reference Letters", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 supporting Hebrew community letters generated from your activity log.", "why": "Dayanim look for 5\u20138 authentic letters proving lived Shabbat and Kashrut integration inside an Orthodox community.", "url": "/app/?module=logger&tab=letters&lang=en"}]}, "songs": {"name": "56 Dual-Nusach Shabbat Songs, Prayers & Essential Brachot", "unlockBtn": "\ud83d\udd13 Unlock All 56 Shabbat Songs, Prayers & AI Pitch Grader ($65\u2013$249) \u2192", "unlockUrl": "/pricing/?sku=songs_65&lang=en", "appUrl": "/app/?module=songs-prayers&lang=en", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 Friday Night Kiddush, Havdalah & Shabbat Zemirot (18 Tracks)", "defPct": 11, "redAlert": "\ud83d\udea8 Dayanim test Friday night Kiddush & Shalom Aleichem live out loud \u2014 freezing triggers a 6-month deferral.", "why": "At the final hearing, judges ask you to chant Kiddush and Shabbat table songs on the spot to verify you actually keep Shabbat every week.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=en"}, {"id": "daily_brachot", "title": "\ud83c\udf5e Essential Daily Brachot, Asher Yatzar & Birkat HaMazon (20 Tracks)", "defPct": 0, "redAlert": "\ud83d\udea8 Must know food blessings (HaMotzi, Mezonot, Shehakol) & grace after meals by heart.", "why": "Drill both Sephardi and Ashkenazi liturgical recordings with 1:1 synchronized karaoke highlighting in your native alphabet.", "url": "/app/?module=songs-prayers&cat=brachot&lang=en"}, {"id": "shacharit", "title": "\ud83c\udf05 Morning Prayers \u2014 Modeh Ani, Netilat Yadayim & Shema (18 Tracks)", "defPct": 0, "redAlert": "\ud83d\udea8 Practice daily Shacharit liturgy & Amidah pronunciation before your Beit Din exam.", "why": "Our AI vocal trainer grades your Hebrew pronunciation and melody flow so you never hesitate in front of the tribunal.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=en"}]}, "bd": {"name": "700-Question Beit Din Oral Tribunal Simulator (4 Decks)", "unlockBtn": "\ud83d\udd13 Unlock All 700 Beit Din Tribunal Flashcards ($65\u2013$249) \u2192", "unlockUrl": "/pricing/?sku=bd_suite_life_249&lang=en", "appUrl": "/app/?module=beit-din&lang=en", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d Deck 1: Core 200 Ma'amad Beit Din Halacha Essentials", "defPct": 10, "redAlert": "\ud83d\udea8 Below 85% pass threshold \u2014 drill the 39 Melachot of Shabbat, meat/dairy rules & Jewish holidays.", "why": "Covers the mandatory baseline questions asked at every State (Nativ) and Private Orthodox Beit Din hearing.", "url": "/app/?module=beit-din&deck=core200&lang=en"}, {"id": "bd_curve200", "title": "\u26a1 Deck 2: +200 Dayanim Curveballs & Sincerity Traps", "defPct": 0, "redAlert": "\ud83d\udea8 Unprepared for pressure questions on secular relatives, Israeli partner observance & motivation.", "why": "Dayanim intentionally ask psychological curveballs to test how you handle halachic friction in real family life.", "url": "/app/?module=beit-din&deck=curve200&lang=en"}, {"id": "bd_men150", "title": "\ud83d\udcd8 Deck 3: Men's 150 Halacha Deck (Tefillin, Minyan, Tzitzit & Brit)", "defPct": 0, "redAlert": "\ud83d\udea8 Specific obligations tested on male converts and Jewish husbands accompanying a converting partner.", "why": "If you are a couple, the Beit Din questions the male partner directly on synagogue attendance, Tefillin, and leading Kiddush.", "url": "/app/?module=beit-din&deck=men150&lang=en"}, {"id": "bd_women150", "title": "\ud83d\udcd5 Deck 4: Women's 150 Halacha Deck (Taharat HaMishpacha, Mikvah & Challah)", "defPct": 0, "redAlert": "\ud83d\udea8 Critical Niddah 7-clean-days calculations & candle-lighting times tested at the hearing.", "why": "A single mistake on Hefsek Taharah or Shiba Neki'im calculations is the #1 reason female candidates are deferred.", "url": "/app/?module=beit-din&deck=women150&lang=en"}]}, "couples": {"name": "300-Question Separated-Room 2-Phone Couples Interrogation", "unlockBtn": "\ud83d\udd13 Unlock 300-Q 2-Phone Live Couples Interrogation Sync ($75\u2013$229) \u2192", "unlockUrl": "/pricing/?sku=couples_life_229&lang=en", "appUrl": "/app/?module=couples&lang=en", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 2-Phone Live Firestore Room Pairing (Partner A + Partner B)", "defPct": 0, "redAlert": "\ud83d\udea8 Partner's phone not paired yet \u2014 link both phones to flag answer contradictions automatically.", "why": "During annual Nohal 5.2.0008 / 5.2.0009 interviews, clerks put you in separate rooms and compare answers word-for-word.", "url": "/app/?module=couples&tab=pair&lang=en"}, {"id": "cp_daily", "title": "\ud83c\udfe0 Category 1\u20134: Apartment Layout, Utility Bills & Morning Routine (120 Qs)", "defPct": 0, "redAlert": "\ud83d\udea8 High-risk contradiction zone: who pays Arnona/electric, side of the bed & yesterday's dinner.", "why": "Clerks treat mismatches on everyday household logistics as evidence of a fictitious marriage, triggering a 6\u201312 month freeze.", "url": "/app/?module=couples&cat=daily&lang=en"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 Category 5\u20138: How You Met, In-Laws, Holidays & Finances (100 Qs)", "defPct": 0, "redAlert": "\ud83d\udea8 Sync dates you met each other's parents, gifts exchanged & joint bank account activity.", "why": "Both partners answer in their own native language on their own phone while our engine highlights every discrepancy.", "url": "/app/?module=couples&cat=family&lang=en"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f Category 9\u201310: 80-Question Timed PIBA Clerk Mock Exam", "defPct": 0, "redAlert": "\ud83d\udea8 Complete at least one full 80-question separated-room exam simulation with >90% match score.", "why": "Simulates the exact 45-minute Misrad HaPanim separated-room interrogation before you walk into the ministry.", "url": "/app/?module=couples&cat=exam80&lang=en"}]}, "decoder": {"name": "30-Day Clerk Deficiency Shield, Nativ Audit & Legal Rescue", "unlockBtn": "\ud83d\udd13 Unlock Clerk Demand Decoder & 30-Day Extension Engine ($89\u2013$149) \u2192", "unlockUrl": "/pricing/?sku=forms_life_149&lang=en", "appUrl": "/app/?module=forms&tab=decoder&lang=en", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d Hebrew Clerk Demand Sheet (Daf Drishat Mismachim) AI Decoder", "defPct": 100, "redAlert": "\ud83d\udea8 Received a Hebrew printout at the counter? Scan it immediately \u2014 you have only 30 days before file closure.", "why": "Translates handwritten or printed Hebrew PIBA clerk demand sheets into plain action items and checks your 180-day clocks.", "url": "/app/?module=forms&tab=decoder&lang=en"}, {"id": "ext_letter", "title": "\u23f3 Formal Hebrew 30-Day Deadline Extension Letter (Bakashat Ha'aracha)", "defPct": 0, "redAlert": "\ud83d\udea8 If a foreign Apostille or Nativ check is delayed, file a formal Hebrew extension request before Day 21.", "why": "Stops automatic administrative closure of your Misrad HaPanim file while waiting for overseas documents.", "url": "/app/?module=forms&tab=extension&lang=en"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f Day-Of Appointment Lawyer Escort & Red-Ribbon Notary Intake", "defPct": 0, "redAlert": "\ud83d\udea8 Prior visa refusal, B/1 pivot, or aggressive clerk? Request a $0 quote for in-person lawyer escort.", "why": "Our licensed Israeli immigration lawyers and notaries intervene directly at the PIBA counter or Appeals Tribunal.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=en"}]}}}, "he": {"overallReadiness": "\u05de\u05d5\u05db\u05e0\u05d5\u05ea \u05ea\u05d9\u05e7 \u05d7\u05d9\u05d4 \u05d4\u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05e0\u05ea \u05de\u05d4\u05de\u05e2\u05e8\u05db\u05ea", "lockedBanner": "\ud83d\udd12 \u05de\u05e2\u05e7\u05d1 \u05d7\u05d9 \u05e0\u05e2\u05d5\u05dc \u2014 \u05dc\u05d7\u05e6\u05d5 \u05e2\u05dc \u05db\u05dc \u05e9\u05d5\u05e8\u05d4 \u05d0\u05d5 \u05e4\u05ea\u05d7\u05d5 \u05dc\u05de\u05d8\u05d4 \u05dc\u05de\u05e2\u05e7\u05d1 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9", "activeBanner": "\ud83d\udfe2 \u05d0\u05d1\u05d7\u05d5\u05df \u05e4\u05e8\u05d8\u05e0\u05d9 \u05d7\u05d9 \u2022 \u05dc\u05d7\u05e6\u05d5 \u05e2\u05dc \u05db\u05dc \u05e9\u05d5\u05e8\u05d4 \u05dc\u05ea\u05d9\u05e7\u05d5\u05df \u05d5\u05d4\u05de\u05e9\u05da \u05de\u05d0\u05d9\u05e4\u05d4 \u05e9\u05e2\u05e6\u05e8\u05ea\u05dd", "whyBtnTitle": "\u05de\u05d4 \u05dc\u05e2\u05e9\u05d5\u05ea \u05d5\u05de\u05d3\u05d5\u05e2 \u05d4\u05e4\u05e7\u05d9\u05d3\u05d9\u05dd \u05d3\u05d5\u05e8\u05e9\u05d9\u05dd \u05d6\u05d0\u05ea", "fixNow": "\u05ea\u05e7\u05df / \u05d4\u05de\u05e9\u05da \u2190", "viewDone": "100% \u05d0\u05d5\u05de\u05ea \u2713", "freeTry": "\u05e0\u05e1\u05d5 \u05d3\u05d5\u05d2\u05de\u05d4 \u05d7\u05d9\u05e0\u05dd \u2190", "engines": {"docs": {"name": "5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e7\u05d5\u05e8, \u05d3\u05e8\u05db\u05d5\u05df \u05d5\u05e9\u05e2\u05d5\u05df 180 \u05d9\u05d5\u05dd \u05dc\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05e1\u05e4\u05ea \u05de\u05e1\u05de\u05db\u05d9 AI \u05d5\u05e9\u05e2\u05d5\u05df 180 \u05d9\u05d5\u05dd ($89\u2013$149) \u2190", "unlockUrl": "/he/pricing/?sku=forms_life_149&lang=he", "appUrl": "/app/?module=docs&lang=he", "items": [{"id": "passport", "title": "\ud83d\udec2 \u05d3\u05e8\u05db\u05d5\u05df \u05d6\u05e8 (\u05d1\u05d3\u05d9\u05e7\u05ea \u05ea\u05d5\u05e7\u05e3 \u05dc\u05e9\u05e0\u05ea\u05d9\u05d9\u05dd+)", "defPct": 50, "redAlert": "\ud83d\udea8 \u05d0\u05dd \u05d4\u05d3\u05e8\u05db\u05d5\u05df \u05e4\u05d2 \u05ea\u05d5\u05e7\u05e3 \u05ea\u05d5\u05da \u05e4\u05d7\u05d5\u05ea \u05de-6 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd (\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d3\u05d5\u05e8\u05e9 \u05e9\u05e0\u05ea\u05d9\u05d9\u05dd \u05ea\u05d5\u05e7\u05e3 \u05dc\u05d4\u05d3\u05d1\u05e7\u05ea \u05d0\u05e9\u05e8\u05d4) \u2014 \u05d7\u05d3\u05e9\u05d5 \u05de\u05d9\u05d3.", "why": "\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d0\u05d9\u05e0\u05d5 \u05de\u05e0\u05e4\u05d9\u05e7 \u05d0\u05e9\u05e8\u05ea \u05d1/1 \u05d0\u05d5 \u05d0/5 \u05dc\u05d3\u05e8\u05db\u05d5\u05df \u05e9\u05e4\u05d2 \u05ea\u05d5\u05e7\u05e4\u05d5 \u05d1\u05e7\u05e8\u05d5\u05d1. \u05d4\u05e2\u05dc\u05d5 \u05e6\u05d9\u05dc\u05d5\u05dd \u05d3\u05e8\u05db\u05d5\u05df \u05dc\u05d1\u05d3\u05d9\u05e7\u05ea \u05ea\u05d5\u05e7\u05e3 \u05d1-AI.", "url": "/app/?module=docs&doc=passport&lang=he"}, {"id": "birth", "title": "\ud83d\udcdc \u05ea\u05e2\u05d5\u05d3\u05ea \u05dc\u05d9\u05d3\u05d4 \u05de\u05dc\u05d0\u05d4 (Long-Form \u05e2\u05dd \u05e9\u05de\u05d5\u05ea \u05d4\u05d4\u05d5\u05e8\u05d9\u05dd)", "defPct": 100, "redAlert": "\ud83d\udea8 \u05ea\u05e2\u05d5\u05d3\u05d4 \u05de\u05e7\u05d5\u05e6\u05e8\u05ea \u05d0\u05d5 \u05d7\u05e1\u05e8 \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u2014 \u05d4\u05d6\u05de\u05d9\u05e0\u05d5 \u05d4\u05e2\u05ea\u05e7 \u05de\u05dc\u05d0 \u05de\u05e8\u05e9\u05dd \u05d4\u05d0\u05d5\u05db\u05dc\u05d5\u05e1\u05d9\u05df + \u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc.", "why": "\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d5\u05e0\u05ea\u05d9\u05d1 \u05e4\u05d5\u05e1\u05dc\u05d9\u05dd \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05dc\u05d9\u05d3\u05d4 \u05de\u05e7\u05d5\u05e6\u05e8\u05d5\u05ea \u05dc\u05dc\u05d0 \u05e9\u05de\u05d5\u05ea \u05d4\u05d4\u05d5\u05e8\u05d9\u05dd \u05d4\u05de\u05dc\u05d0\u05d9\u05dd \u05d5\u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05e7\u05d5\u05e8\u05d9\u05ea.", "url": "/app/?module=docs&doc=birth&lang=he"}, {"id": "marital", "title": "\ud83d\udc8d \u05ea\u05e2\u05d5\u05d3\u05ea \u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df / \u05ea\u05e2\u05d5\u05d3\u05ea \u05e8\u05d5\u05d5\u05e7\u05d5\u05ea (\u05ea\u05de\u05e6\u05d9\u05ea \u05e8\u05d9\u05e9\u05d5\u05dd)", "defPct": 35, "redAlert": "\ud83d\udea8 \u05d7\u05e1\u05e8\u05d4 \u05d7\u05d5\u05ea\u05de\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05d5\u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05d1\u05e1\u05e8\u05d8 \u05d0\u05d3\u05d5\u05dd \u2014 \u05d4\u05e4\u05e7\u05d9\u05d3 \u05d9\u05d5\u05e6\u05d9\u05d0 \u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05dc-30 \u05d9\u05d5\u05dd.", "why": "\u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05de\u05e6\u05d1 \u05d0\u05d9\u05e9\u05d9 \u05e4\u05d2\u05d5\u05ea \u05ea\u05d5\u05e7\u05e3 \u05ea\u05d5\u05da 180 \u05d9\u05d5\u05dd \u05d5\u05de\u05d7\u05d9\u05d9\u05d1\u05d5\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05e7\u05d5\u05e8\u05d9 \u05d5\u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05dc\u05e2\u05d1\u05e8\u05d9\u05ea.", "url": "/app/?module=docs&doc=marital&lang=he"}, {"id": "police", "title": "\ud83d\udee1\ufe0f \u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05e4\u05d3\u05e8\u05dc\u05d9\u05ea / \u05d0\u05e8\u05e6\u05d9\u05ea (FBI / ACRO / RCMP)", "defPct": 100, "redAlert": "\ud83d\udea8 \u05e9\u05e2\u05d5\u05df \u05e4\u05e7\u05d9\u05e2\u05d4 \u05e7\u05e9\u05d9\u05d7 \u05e9\u05dc 180 \u05d9\u05d5\u05dd \u2014 \u05d7\u05d5\u05d1\u05d4 \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05e4\u05d3\u05e8\u05dc\u05d9/\u05dc\u05d0\u05d5\u05de\u05d9 (\u05ea\u05e2\u05d5\u05d3\u05d4 \u05e2\u05d9\u05e8\u05d5\u05e0\u05d9\u05ea \u05e0\u05e4\u05e1\u05dc\u05ea).", "why": "\u05ea\u05e2\u05d5\u05d3\u05ea \u05d9\u05d5\u05e9\u05e8 \u05ea\u05e7\u05e4\u05d4 \u05dc-180 \u05d9\u05d5\u05dd \u05d1\u05dc\u05d1\u05d3 \u05d5\u05e0\u05e4\u05e1\u05dc\u05ea \u05d0\u05dd \u05d1\u05d9\u05e7\u05e8\u05ea\u05dd \u05e9\u05d5\u05d1 \u05d1\u05de\u05d3\u05d9\u05e0\u05ea \u05d4\u05de\u05d5\u05e6\u05d0 \u05dc\u05d0\u05d7\u05e8 \u05d4\u05e0\u05e4\u05e7\u05ea\u05d4.", "url": "/app/?module=docs&doc=police&lang=he"}, {"id": "lineage", "title": "\ud83d\udd4d \u05d0\u05d9\u05e9\u05d5\u05e8 \u05d9\u05d4\u05d3\u05d5\u05ea / \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d2\u05d9\u05e8\u05d5\u05e9\u05d9\u05df \u05d0\u05d5 \u05e9\u05d9\u05e0\u05d5\u05d9 \u05e9\u05dd \u05e7\u05d5\u05d3\u05de\u05d9\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d8\u05e8\u05dd \u05d4\u05d5\u05e2\u05dc\u05d4 \u2014 \u05e1\u05e8\u05e7\u05d5 \u05de\u05db\u05ea\u05d1 \u05e8\u05d1 (\u05e7\u05d5 \u05d0\u05d9\u05de\u05d4\u05d9) \u05d0\u05d5 \u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05d2\u05d9\u05e8\u05d5\u05e9\u05d9\u05df/\u05e9\u05d9\u05e0\u05d5\u05d9 \u05e9\u05dd \u05dc\u05d1\u05d3\u05d9\u05e7\u05ea \u05d4\u05ea\u05d0\u05de\u05ea \u05e9\u05de\u05d5\u05ea \u05d1-AI.", "why": "\u05db\u05dc \u05e9\u05d9\u05e0\u05d5\u05d9 \u05d0\u05d5\u05ea \u05d1\u05e9\u05dd \u05d1\u05d9\u05df \u05d4\u05ea\u05e2\u05d5\u05d3\u05d5\u05ea \u05e2\u05d5\u05e6\u05e8 \u05d0\u05ea \u05d4\u05ea\u05d9\u05e7 \u05e2\u05d3 \u05dc\u05d4\u05e6\u05d2\u05ea \u05ea\u05e2\u05d5\u05d3\u05ea \u05e9\u05d9\u05e0\u05d5\u05d9 \u05e9\u05dd \u05d1\u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc.", "url": "/app/?module=docs&doc=lineage&lang=he"}]}, "forms": {"name": "8 \u05d8\u05e4\u05e1\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05e8\u05e9\u05de\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d5\u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05e1\u05d1\u05e8", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05dc 8 \u05d8\u05e4\u05e1\u05d9 \u05d4-PDF \u05d4\u05e8\u05e9\u05de\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea ($89\u2013$149) \u2190", "unlockUrl": "/he/pricing/?sku=forms_life_149&lang=he", "appUrl": "/app/?module=forms&lang=he", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 \u05d8\u05d5\u05e4\u05e1 \u05d1\u05e7\u05e9\u05d4 \u05e8\u05e9\u05de\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea (\u05d0\u05e9/1 \u2022 \u05d0\u05e9/3 \u2022 \u05d0\u05e9/6 \u2022 \u05d0\u05e9/456)", "defPct": 40, "redAlert": "\ud83d\udea8 \u05e9\u05d3\u05d5\u05ea \u05d7\u05d5\u05d1\u05d4 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d7\u05e1\u05e8\u05d9\u05dd \u2014 \u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d3\u05d5\u05d7\u05d9\u05dd \u05d8\u05e4\u05e1\u05d9\u05dd \u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea \u05d0\u05d5 \u05d1\u05db\u05ea\u05d1 \u05d9\u05d3 \u05d1\u05d3\u05dc\u05e4\u05e7.", "why": "\u05de\u05dc\u05d0\u05d5 \u05d1\u05e9\u05e4\u05ea\u05db\u05dd \u05d5\u05d4\u05de\u05e0\u05d5\u05e2 \u05e9\u05dc\u05e0\u05d5 \u05d9\u05d8\u05d1\u05d9\u05e2 \u05d0\u05ea \u05d4\u05ea\u05e9\u05d5\u05d1\u05d5\u05ea \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05ea\u05e7\u05e0\u05d9\u05ea \u05d1\u05d3\u05d9\u05d5\u05e7 \u05d1\u05de\u05e9\u05d1\u05e6\u05d5\u05ea \u05e9\u05dc \u05d4-PDF \u05d4\u05de\u05de\u05e9\u05dc\u05ea\u05d9.", "url": "/app/?module=forms&form=primary&lang=he"}, {"id": "hesber", "title": "\u270d\ufe0f \u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 \u05d5\u05d1\u05e7\u05e9\u05d4 \u05e8\u05e9\u05de\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea (\u05dc\u05d5\u05d5\u05e2\u05d3\u05ea \u05d7\u05e8\u05d9\u05d2\u05d9\u05dd / \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05e1\u05e8 \u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 \u05de\u05e0\u05d5\u05de\u05e7 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d4\u05de\u05e4\u05e8\u05d8 \u05d0\u05ea \u05e6\u05d9\u05e8 \u05d4\u05d6\u05de\u05df, \u05d4\u05d6\u05d5\u05d2\u05d9\u05d5\u05ea \u05d0\u05d5 \u05d1\u05e7\u05e9\u05ea \u05d4\u05d2\u05d9\u05d5\u05e8.", "why": "\u05db\u05dc \u05d4\u05d2\u05e9\u05d4 \u05dc\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d0\u05d5 \u05dc\u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05de\u05d7\u05d9\u05d9\u05d1\u05ea \u05de\u05db\u05ea\u05d1 \u05d4\u05e1\u05d1\u05e8 \u05de\u05e9\u05e4\u05d8\u05d9 \u05de\u05d5\u05d1\u05e0\u05d4 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea.", "url": "/app/?module=forms&form=hesber&lang=he"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f \u05e0\u05e1\u05e4\u05d7 \u05d0\u05f3 \u05d5\u05e7\u05d5\u05e8\u05d5\u05ea \u05d7\u05d9\u05d9\u05dd \u05d1\u05d9\u05d8\u05d7\u05d5\u05e0\u05d9\u05d9\u05dd \u05dc-10 \u05e9\u05e0\u05d9\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05e1\u05e8 \u05e4\u05d9\u05e8\u05d5\u05d8 \u05db\u05ea\u05d5\u05d1\u05d5\u05ea, \u05ea\u05e2\u05e1\u05d5\u05e7\u05d4 \u05d5\u05d9\u05e6\u05d9\u05d0\u05d5\u05ea \u05de\u05d4\u05d0\u05e8\u05e5 \u05dc-10 \u05d4\u05e9\u05e0\u05d9\u05dd \u05d4\u05d0\u05d7\u05e8\u05d5\u05e0\u05d5\u05ea \u05e2\u05d1\u05d5\u05e8 \u05e0\u05ea\u05d9\u05d1 \u05d5\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd.", "why": "\u05e4\u05e2\u05e8\u05d9\u05dd \u05d1\u05e4\u05d9\u05e8\u05d5\u05d8 \u05d4\u05db\u05ea\u05d5\u05d1\u05d5\u05ea \u05d0\u05d5 \u05d4\u05ea\u05e2\u05e1\u05d5\u05e7\u05d4 \u05de\u05e2\u05db\u05d1\u05d9\u05dd \u05d0\u05ea \u05d4\u05d0\u05d9\u05e9\u05d5\u05e8 \u05d4\u05d1\u05d9\u05d8\u05d7\u05d5\u05e0\u05d9 \u05d1\u05e0\u05ea\u05d9\u05d1.", "url": "/app/?module=forms&form=cv&lang=he"}, {"id": "red_x_guide", "title": "\u274c \u05de\u05d3\u05e8\u05d9\u05da \u05d7\u05ea\u05d9\u05de\u05d5\u05ea X \u05d0\u05d3\u05d5\u05dd \u05dc\u05d3\u05dc\u05e4\u05e7 \u05d4\u05e4\u05e7\u05d9\u05d3", "defPct": 100, "redAlert": "\ud83d\udea8 \u05d0\u05d9\u05df \u05dc\u05d7\u05ea\u05d5\u05dd \u05d1\u05d1\u05d9\u05ea \u05e2\u05dc \u05d4\u05e6\u05d4\u05e8\u05d5\u05ea \u05e9\u05d7\u05d5\u05d1\u05d4 \u05dc\u05d7\u05ea\u05d5\u05dd \u05e2\u05dc\u05d9\u05d4\u05df \u05d1\u05e4\u05e0\u05d9 \u05d4\u05e4\u05e7\u05d9\u05d3 \u05d1\u05dc\u05d1\u05d3.", "why": "\u05de\u05d3\u05e8\u05d9\u05da \u05d4-X \u05d4\u05d0\u05d3\u05d5\u05dd \u05e9\u05dc\u05e0\u05d5 \u05de\u05e1\u05de\u05df \u05d1\u05d3\u05d9\u05d5\u05e7 \u05d4\u05d9\u05db\u05df \u05dc\u05d7\u05ea\u05d5\u05dd \u05de\u05e8\u05d0\u05e9 \u05d5\u05d4\u05d9\u05db\u05df \u05dc\u05d4\u05de\u05ea\u05d9\u05df \u05dc\u05e4\u05e7\u05d9\u05d3.", "url": "/app/?module=forms&form=guide&lang=he"}]}, "logger": {"name": "\u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8, \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05d5-5\u20138 \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05de\u05d4\u05e7\u05d4\u05d9\u05dc\u05d4", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f \u05ea\u05d9\u05d0\u05d5\u05dd \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05d5\u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05db\u05e8\u05d9\u05dd ($0 \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8) \u2190", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=he", "appUrl": "/app/?module=logger&lang=he", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f \u05e9\u05d9\u05d1\u05d5\u05e5 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05de\u05d5\u05db\u05e8 (\u05de\u05db\u05ea\u05d1 \u05d7\u05e1\u05d5\u05ea \u05e8\u05e9\u05de\u05d9 \u05dc\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d8\u05e8\u05dd \u05e9\u05d5\u05d1\u05e5 \u05e8\u05d1 \u05de\u05dc\u05d5\u05d5\u05d4 \u05d4\u05de\u05d5\u05db\u05e8 \u05e2\u05dc \u05d9\u05d3\u05d9 \u05d4\u05e8\u05d1\u05e0\u05d5\u05ea \u2014 \u05dc\u05d9\u05de\u05d5\u05d3 \u05d0\u05e6\u05dc \u05de\u05d5\u05e8\u05d4 \u05dc\u05d0 \u05de\u05d5\u05db\u05e8 \u05e4\u05d5\u05e1\u05dc \u05e9\u05e0\u05ea \u05dc\u05d9\u05de\u05d5\u05d3\u05d9\u05dd \u05e9\u05dc\u05de\u05d4.", "why": "\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05d5\u05d5\u05e2\u05d3\u05ea \u05d4\u05d7\u05e8\u05d9\u05d2\u05d9\u05dd \u05de\u05e7\u05d1\u05dc\u05d9\u05dd \u05d0\u05da \u05d5\u05e8\u05e7 \u05de\u05db\u05ea\u05d1\u05d9 \u05e8\u05d1\u05e0\u05d9\u05dd \u05de\u05d4\u05e8\u05e9\u05d9\u05de\u05d4 \u05d4\u05de\u05d5\u05db\u05e8\u05ea.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=he"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f \u05d9\u05d5\u05de\u05df \u05d0\u05d9\u05e8\u05d5\u05d7 \u05e9\u05d1\u05ea\u05d5\u05ea \u05d5\u05e9\u05d9\u05e2\u05d5\u05e8\u05d9 \u05ea\u05d5\u05e8\u05d4 (12+ \u05de\u05e4\u05d2\u05e9\u05d9\u05dd \u05de\u05ea\u05d5\u05e2\u05d3\u05d9\u05dd)", "defPct": 25, "redAlert": "\ud83d\udea8 \u05ea\u05d5\u05e2\u05d3\u05d5 \u05de\u05e2\u05d8 \u05de\u05e4\u05d2\u05e9\u05d9\u05dd \u2014 \u05d4\u05d6\u05d9\u05e0\u05d5 \u05e9\u05d1\u05ea\u05d5\u05ea \u05d5\u05e9\u05d9\u05e2\u05d5\u05e8\u05d9\u05dd \u05d1\u05d9\u05d5\u05de\u05df \u05dc\u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05d7\u05d5\u05dc\u05dc \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05d4\u05de\u05dc\u05e6\u05d4 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea.", "why": "\u05d9\u05d5\u05de\u05df \u05d4\u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05e9\u05dc\u05e0\u05d5 \u05de\u05ea\u05e2\u05d3 \u05ea\u05d0\u05e8\u05d9\u05db\u05d9\u05dd \u05d5\u05de\u05d0\u05e8\u05d7\u05d9\u05dd \u05db\u05d3\u05d9 \u05e9\u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05d4\u05de\u05dc\u05e6\u05d4 \u05d9\u05db\u05dc\u05dc\u05d5 \u05d4\u05d9\u05e1\u05d8\u05d5\u05e8\u05d9\u05d4 \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9\u05ea \u05de\u05d0\u05d5\u05de\u05ea\u05ea.", "url": "/app/?module=logger&tab=log&lang=he"}, {"id": "kallah_cert", "title": "\ud83d\udc8d \u05d0\u05d9\u05e9\u05d5\u05e8 \u05e7\u05d5\u05e8\u05e1 \u05d8\u05d4\u05e8\u05ea \u05d4\u05de\u05e9\u05e4\u05d7\u05d4 \u05d0\u05e6\u05dc \u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05e1\u05de\u05db\u05ea", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05d5\u05d1\u05d4 \u05d4\u05df \u05dc\u05d2\u05d9\u05d5\u05e8 \u05d5\u05d4\u05df \u05dc\u05e0\u05d9\u05e9\u05d5\u05d0\u05d9\u05df \u05d1\u05e8\u05d1\u05e0\u05d5\u05ea (\u05d2\u05dd \u05db\u05e9\u05d1\u05df \u05d4\u05d6\u05d5\u05d2 \u05d9\u05e9\u05e8\u05d0\u05dc\u05d9 \u05d9\u05d4\u05d5\u05d3\u05d9 \u05de\u05dc\u05d9\u05d3\u05d4).", "why": "\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05dc\u05d0 \u05d9\u05e7\u05d1\u05e2 \u05de\u05d5\u05e2\u05d3 \u05dc\u05d8\u05d1\u05d9\u05dc\u05d4 \u05d1\u05de\u05e7\u05d5\u05d5\u05d4 \u05dc\u05dc\u05d0 \u05d0\u05d9\u05e9\u05d5\u05e8 \u05e1\u05d9\u05dc\u05d1\u05d5\u05e1 \u05d7\u05ea\u05d5\u05dd \u05de\u05de\u05d3\u05e8\u05d9\u05db\u05ea \u05db\u05dc\u05d4 \u05de\u05d5\u05e1\u05de\u05db\u05ea.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=he"}, {"id": "host_letters", "title": "\ud83c\udfe0 \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05de\u05de\u05e9\u05e4\u05d7\u05d4 \u05de\u05d0\u05e8\u05d7\u05ea, \u05d2\u05d1\u05d0\u05d9 \u05d1\u05d9\u05ea \u05db\u05e0\u05e1\u05ea \u05d5\u05d7\u05d1\u05e8\u05d9\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 \u05de\u05db\u05ea\u05d1\u05d9 \u05d4\u05de\u05dc\u05e6\u05d4 \u05e7\u05d4\u05d9\u05dc\u05ea\u05d9\u05d9\u05dd \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d4\u05d5\u05e4\u05e7\u05d5 \u05de\u05d9\u05d5\u05de\u05df \u05d4\u05e4\u05e2\u05d9\u05dc\u05d5\u05ea.", "why": "\u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05d3\u05d5\u05e8\u05e9\u05d9\u05dd \u05dc\u05e8\u05d0\u05d5\u05ea 5\u20138 \u05de\u05db\u05ea\u05d1\u05d9\u05dd \u05d0\u05d5\u05ea\u05e0\u05d8\u05d9\u05d9\u05dd \u05d4\u05de\u05d5\u05db\u05d9\u05d7\u05d9\u05dd \u05e9\u05de\u05d9\u05e8\u05ea \u05e9\u05d1\u05ea \u05d5\u05db\u05e9\u05e8\u05d5\u05ea \u05d1\u05e7\u05d4\u05d9\u05dc\u05d4.", "url": "/app/?module=logger&tab=letters&lang=he"}]}, "songs": {"name": "56 \u05e9\u05d9\u05e8\u05d9 \u05e9\u05d1\u05ea, \u05ea\u05e4\u05d9\u05dc\u05d5\u05ea \u05e9\u05d7\u05e8\u05d9\u05ea \u05d5\u05d1\u05e8\u05db\u05d5\u05ea \u05d7\u05d5\u05d1\u05d4 (\u05d1\u05e9\u05e0\u05d9 \u05e0\u05d5\u05e1\u05d7\u05d9\u05dd)", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05dc 56 \u05e9\u05d9\u05e8\u05d9 \u05d4\u05e9\u05d1\u05ea, \u05d4\u05ea\u05e4\u05d9\u05dc\u05d5\u05ea \u05d5\u05de\u05d0\u05de\u05df \u05d4-AI ($65\u2013$249) \u2190", "unlockUrl": "/he/pricing/?sku=songs_65&lang=he", "appUrl": "/app/?module=songs-prayers&lang=he", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 \u05e7\u05d9\u05d3\u05d5\u05e9 \u05dc\u05d9\u05dc \u05e9\u05d1\u05ea, \u05d4\u05d1\u05d3\u05dc\u05d4 \u05d5\u05d6\u05de\u05d9\u05e8\u05d5\u05ea \u05e9\u05d1\u05ea (18 \u05e8\u05e6\u05d5\u05e2\u05d5\u05ea \u05e9\u05de\u05e2)", "defPct": 11, "redAlert": "\ud83d\udea8 \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05de\u05d1\u05e7\u05e9\u05d9\u05dd \u05dc\u05e9\u05d9\u05e8 \u05e7\u05d9\u05d3\u05d5\u05e9 \u05d5'\u05e9\u05dc\u05d5\u05dd \u05e2\u05dc\u05d9\u05db\u05dd' \u05d1\u05e7\u05d5\u05dc \u05d1\u05d3\u05d9\u05d5\u05df \u2014 \u05d2\u05de\u05d2\u05d5\u05dd \u05d2\u05d5\u05e8\u05e8 \u05d3\u05d7\u05d9\u05d9\u05d4 \u05e9\u05dc 6 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd.", "why": "\u05d1\u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05ea\u05ea\u05d1\u05e7\u05e9\u05d5 \u05dc\u05e9\u05d9\u05e8 \u05e7\u05d9\u05d3\u05d5\u05e9 \u05d5\u05d6\u05de\u05d9\u05e8\u05d5\u05ea \u05db\u05d3\u05d9 \u05dc\u05d4\u05d5\u05db\u05d9\u05d7 \u05e9\u05d0\u05ea\u05dd \u05d7\u05d5\u05d5\u05d9\u05dd \u05e9\u05d1\u05ea \u05de\u05d3\u05d9 \u05e9\u05d1\u05d5\u05e2.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=he"}, {"id": "daily_brachot", "title": "\ud83c\udf5e \u05d1\u05e8\u05db\u05d5\u05ea \u05d4\u05e0\u05d4\u05e0\u05d9\u05df, \u05d0\u05e9\u05e8 \u05d9\u05e6\u05e8 \u05d5\u05d1\u05e8\u05db\u05ea \u05d4\u05de\u05d6\u05d5\u05df (20 \u05e8\u05e6\u05d5\u05e2\u05d5\u05ea \u05e9\u05de\u05e2)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05d5\u05d1\u05d4 \u05dc\u05e9\u05dc\u05d5\u05d8 \u05d1\u05d1\u05e8\u05db\u05d5\u05ea \u05d4\u05de\u05d6\u05d5\u05df (\u05d4\u05de\u05d5\u05e6\u05d9\u05d0, \u05de\u05d6\u05d5\u05e0\u05d5\u05ea, \u05e9\u05d4\u05db\u05dc) \u05d5\u05d1\u05e8\u05db\u05ea \u05d4\u05de\u05d6\u05d5\u05df \u05d1\u05e2\u05dc \u05e4\u05d4.", "why": "\u05ea\u05e8\u05d2\u05d5\u05dc \u05e7\u05e8\u05d9\u05d5\u05e7\u05d9 \u05de\u05e1\u05d5\u05e0\u05db\u05e8\u05df \u05d1\u05e0\u05d5\u05e1\u05d7 \u05e1\u05e4\u05e8\u05d3\u05d9 \u05d5\u05d0\u05e9\u05db\u05e0\u05d6\u05d9 \u05e2\u05dd \u05ea\u05e2\u05ea\u05d9\u05e7 \u05e4\u05d5\u05e0\u05d8\u05d9 \u05d1-6 \u05e9\u05e4\u05d5\u05ea.", "url": "/app/?module=songs-prayers&cat=brachot&lang=he"}, {"id": "shacharit", "title": "\ud83c\udf05 \u05ea\u05e4\u05d9\u05dc\u05ea \u05e9\u05d7\u05e8\u05d9\u05ea \u2014 \u05de\u05d5\u05d3\u05d4 \u05d0\u05e0\u05d9, \u05e0\u05d8\u05d9\u05dc\u05ea \u05d9\u05d3\u05d9\u05d9\u05dd \u05d5\u05e7\u05e8\u05d9\u05d0\u05ea \u05e9\u05de\u05e2 (18 \u05e8\u05e6\u05d5\u05e2\u05d5\u05ea)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05ea\u05e8\u05d2\u05dc\u05d5 \u05d4\u05d2\u05d9\u05d9\u05d4 \u05d5\u05de\u05e0\u05d2\u05d9\u05e0\u05d4 \u05e9\u05dc \u05d1\u05e8\u05db\u05d5\u05ea \u05d4\u05e9\u05d7\u05e8 \u05d5\u05ea\u05e4\u05d9\u05dc\u05ea \u05e9\u05de\u05d5\u05e0\u05d4 \u05e2\u05e9\u05e8\u05d4 \u05dc\u05e4\u05e0\u05d9 \u05d4\u05d3\u05d9\u05d5\u05df.", "why": "\u05de\u05d0\u05de\u05df \u05d4-AI \u05e9\u05dc\u05e0\u05d5 \u05d1\u05d5\u05d3\u05e7 \u05d0\u05ea \u05d4\u05d4\u05d2\u05d9\u05d9\u05d4 \u05d5\u05d4\u05e7\u05e6\u05d1 \u05e9\u05dc\u05db\u05dd \u05db\u05d3\u05d9 \u05e9\u05ea\u05d2\u05d9\u05e2\u05d5 \u05d1\u05d1\u05d9\u05d8\u05d7\u05d5\u05df \u05de\u05dc\u05d0 \u05dc\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=he"}]}, "bd": {"name": "\u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 700 \u05e9\u05d0\u05dc\u05d5\u05ea \u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df (4 \u05d7\u05e4\u05d9\u05e1\u05d5\u05ea \u05d4\u05dc\u05db\u05d4)", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05db\u05dc 700 \u05db\u05e8\u05d8\u05d9\u05e1\u05d9\u05d5\u05ea \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df ($65\u2013$249) \u2190", "unlockUrl": "/he/pricing/?sku=bd_suite_life_249&lang=he", "appUrl": "/app/?module=beit-din&lang=he", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d \u05d7\u05e4\u05d9\u05e1\u05d4 1: 200 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05dc\u05d9\u05d1\u05d4 \u05e9\u05dc \u05de\u05e2\u05de\u05d3 \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df", "defPct": 10, "redAlert": "\ud83d\udea8 \u05de\u05ea\u05d7\u05ea \u05dc\u05e1\u05e3 \u05d4\u05de\u05e2\u05d1\u05e8 (85%) \u2014 \u05ea\u05e8\u05d2\u05dc\u05d5 \u05dc\u05f4\u05d8 \u05de\u05dc\u05d0\u05db\u05d5\u05ea \u05e9\u05d1\u05ea, \u05d4\u05dc\u05db\u05d5\u05ea \u05db\u05e9\u05e8\u05d5\u05ea \u05d5\u05de\u05d5\u05e2\u05d3\u05d9 \u05d9\u05e9\u05e8\u05d0\u05dc.", "why": "\u05de\u05db\u05e1\u05d4 \u05d0\u05ea \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05d7\u05d5\u05d1\u05d4 \u05d4\u05e0\u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05db\u05dc \u05d1\u05d9\u05ea \u05d3\u05d9\u05df \u05de\u05de\u05dc\u05db\u05ea\u05d9 (\u05e0\u05ea\u05d9\u05d1) \u05d5\u05e4\u05e8\u05d8\u05d9.", "url": "/app/?module=beit-din&deck=core200&lang=he"}, {"id": "bd_curve200", "title": "\u26a1 \u05d7\u05e4\u05d9\u05e1\u05d4 2: 200 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05ea\u05e7\u05dc\u05d4 \u05d5\u05de\u05d1\u05d7\u05e0\u05d9 \u05db\u05e0\u05d5\u05ea \u05e9\u05dc \u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05d5\u05e1\u05e8 \u05de\u05d5\u05db\u05e0\u05d5\u05ea \u05dc\u05e9\u05d0\u05dc\u05d5\u05ea \u05dc\u05d7\u05e5 \u05e2\u05dc \u05de\u05e9\u05e4\u05d7\u05d4 \u05d7\u05d9\u05dc\u05d5\u05e0\u05d9\u05ea, \u05e8\u05de\u05ea \u05e9\u05de\u05d9\u05e8\u05ea \u05d4\u05de\u05e6\u05d5\u05d5\u05ea \u05e9\u05dc \u05d1\u05df \u05d4\u05d6\u05d5\u05d2 \u05d5\u05d4\u05de\u05e0\u05d9\u05e2 \u05dc\u05d2\u05d9\u05d5\u05e8.", "why": "\u05d4\u05d3\u05d9\u05d9\u05e0\u05d9\u05dd \u05e9\u05d5\u05d0\u05dc\u05d9\u05dd \u05e9\u05d0\u05dc\u05d5\u05ea \u05de\u05d0\u05ea\u05d2\u05e8\u05d5\u05ea \u05db\u05d3\u05d9 \u05dc\u05d1\u05d7\u05d5\u05df \u05db\u05d9\u05e6\u05d3 \u05ea\u05ea\u05de\u05d5\u05d3\u05d3\u05d5 \u05e2\u05dd \u05d3\u05d9\u05dc\u05de\u05d5\u05ea \u05d4\u05dc\u05db\u05ea\u05d9\u05d5\u05ea \u05d1\u05d7\u05d9\u05d9 \u05d4\u05d9\u05d5\u05de\u05d9\u05d5\u05dd.", "url": "/app/?module=beit-din&deck=curve200&lang=he"}, {"id": "bd_men150", "title": "\ud83d\udcd8 \u05d7\u05e4\u05d9\u05e1\u05d4 3: 150 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05dc\u05db\u05d4 \u05dc\u05d2\u05d1\u05e8\u05d9\u05dd (\u05ea\u05e4\u05d9\u05dc\u05d9\u05df, \u05de\u05e0\u05d9\u05d9\u05df, \u05e6\u05d9\u05e6\u05d9\u05ea \u05d5\u05d1\u05e8\u05d9\u05ea)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d9\u05d9\u05e2\u05d5\u05d3\u05d9\u05d5\u05ea \u05dc\u05de\u05ea\u05d2\u05d9\u05d9\u05e8\u05d9\u05dd \u05d5\u05dc\u05d1\u05e0\u05d9 \u05d6\u05d5\u05d2 \u05d9\u05d4\u05d5\u05d3\u05d9\u05dd \u05d4\u05de\u05dc\u05d5\u05d5\u05d9\u05dd \u05d1\u05ea \u05d6\u05d5\u05d2 \u05d1\u05ea\u05d4\u05dc\u05d9\u05da \u05d2\u05d9\u05d5\u05e8.", "why": "\u05d1\u05d6\u05d5\u05d2\u05d5\u05ea, \u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05d1\u05d5\u05d7\u05df \u05d2\u05dd \u05d0\u05ea \u05d1\u05df \u05d4\u05d6\u05d5\u05d2 \u05e2\u05dc \u05ea\u05e4\u05d9\u05dc\u05d4 \u05d1\u05de\u05e0\u05d9\u05d9\u05df, \u05d4\u05e0\u05d7\u05ea \u05ea\u05e4\u05d9\u05dc\u05d9\u05df \u05d5\u05e2\u05e8\u05d9\u05db\u05ea \u05e7\u05d9\u05d3\u05d5\u05e9.", "url": "/app/?module=beit-din&deck=men150&lang=he"}, {"id": "bd_women150", "title": "\ud83d\udcd5 \u05d7\u05e4\u05d9\u05e1\u05d4 4: 150 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05dc\u05db\u05d4 \u05dc\u05e0\u05e9\u05d9\u05dd (\u05d8\u05d4\u05e8\u05ea \u05d4\u05de\u05e9\u05e4\u05d7\u05d4, \u05de\u05e7\u05d5\u05d5\u05d4 \u05d5\u05d4\u05e4\u05e8\u05e9\u05ea \u05d7\u05dc\u05d4)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d7\u05d9\u05e9\u05d5\u05d1\u05d9 \u05d4\u05e4\u05e1\u05e7 \u05d8\u05d4\u05e8\u05d4 \u05d5\u05e9\u05d1\u05e2\u05d4 \u05e0\u05e7\u05d9\u05d9\u05dd \u2014 \u05d8\u05e2\u05d5\u05ea \u05d1\u05d7\u05d9\u05e9\u05d5\u05d1 \u05d4\u05d9\u05d0 \u05d4\u05e1\u05d9\u05d1\u05d4 \u05de\u05e1\u05f3 1 \u05dc\u05d3\u05d7\u05d9\u05d9\u05ea \u05de\u05d5\u05e2\u05de\u05d3\u05d5\u05ea.", "why": "\u05e9\u05dc\u05d9\u05d8\u05d4 \u05de\u05dc\u05d0\u05d4 \u05d1\u05d4\u05dc\u05db\u05d5\u05ea \u05e0\u05d9\u05d3\u05d4, \u05d4\u05d3\u05dc\u05e7\u05ea \u05e0\u05e8\u05d5\u05ea \u05d5\u05d4\u05db\u05e9\u05e8\u05ea \u05d4\u05de\u05d8\u05d1\u05d7 \u05e0\u05d3\u05e8\u05e9\u05ea \u05d1\u05db\u05dc \u05d3\u05d9\u05d5\u05df.", "url": "/app/?module=beit-din&deck=women150&lang=he"}]}, "couples": {"name": "\u05ea\u05d7\u05e7\u05d5\u05e8 \u05d6\u05d5\u05d2\u05d9 \u05e9\u05dc 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd (\u05e1\u05e0\u05db\u05e8\u05d5\u05df 2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd)", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05e1\u05d9\u05de\u05d5\u05dc\u05d8\u05d5\u05e8 300 \u05e9\u05d0\u05dc\u05d5\u05ea \u05d6\u05d5\u05d2\u05d9 \u05d1-2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd ($75\u2013$229) \u2190", "unlockUrl": "/he/pricing/?sku=couples_life_229&lang=he", "appUrl": "/app/?module=couples&lang=he", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 \u05e6\u05d9\u05de\u05d5\u05d3 \u05d7\u05d9 \u05e9\u05dc 2 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05dd (\u05d1\u05df \u05d6\u05d5\u05d2 \u05d0\u05f3 + \u05d1\u05df \u05d6\u05d5\u05d2 \u05d1\u05f3)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d4\u05d8\u05dc\u05e4\u05d5\u05df \u05e9\u05dc \u05d1\u05df/\u05d1\u05ea \u05d4\u05d6\u05d5\u05d2 \u05d8\u05e8\u05dd \u05d7\u05d5\u05d1\u05e8 \u2014 \u05d7\u05d1\u05e8\u05d5 \u05d0\u05ea \u05e9\u05e0\u05d9 \u05d4\u05de\u05db\u05e9\u05d9\u05e8\u05d9\u05dd \u05dc\u05d0\u05d9\u05ea\u05d5\u05e8 \u05e1\u05ea\u05d9\u05e8\u05d5\u05ea \u05d1\u05d6\u05de\u05df \u05d0\u05de\u05ea.", "why": "\u05d1\u05e8\u05d0\u05d9\u05d5\u05df \u05d4\u05e9\u05e0\u05ea\u05d9 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05de\u05e4\u05e8\u05d9\u05d3\u05d9\u05dd \u05d1\u05d9\u05e0\u05d9\u05db\u05dd \u05dc\u05e9\u05e0\u05d9 \u05d7\u05d3\u05e8\u05d9\u05dd \u05d5\u05de\u05e9\u05d5\u05d5\u05d9\u05dd \u05db\u05dc \u05ea\u05e9\u05d5\u05d1\u05d4 \u05de\u05d9\u05dc\u05d4 \u05d1\u05de\u05d9\u05dc\u05d4.", "url": "/app/?module=couples&tab=pair&lang=he"}, {"id": "cp_daily", "title": "\ud83c\udfe0 \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d5\u05ea 1\u20134: \u05de\u05d1\u05e0\u05d4 \u05d4\u05d3\u05d9\u05e8\u05d4, \u05ea\u05e9\u05dc\u05d5\u05dd \u05d7\u05e9\u05d1\u05d5\u05e0\u05d5\u05ea \u05d5\u05e9\u05d2\u05e8\u05ea \u05d1\u05d5\u05e7\u05e8 (120 \u05e9\u05d0\u05dc\u05d5\u05ea)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d0\u05d6\u05d5\u05e8 \u05e1\u05d9\u05db\u05d5\u05df \u05d2\u05d1\u05d5\u05d4: \u05e1\u05ea\u05d9\u05e8\u05d4 \u05dc\u05d2\u05d1\u05d9 \u05de\u05d9 \u05de\u05e9\u05dc\u05dd \u05d0\u05e8\u05e0\u05d5\u05e0\u05d4/\u05d7\u05e9\u05de\u05dc \u05d0\u05d5 \u05d1\u05d0\u05d9\u05d6\u05d4 \u05e6\u05d3 \u05d9\u05e9\u05e0\u05d9\u05dd \u05de\u05e7\u05e4\u05d9\u05d0\u05d4 \u05d0\u05ea \u05d4\u05ea\u05d9\u05e7 \u05dc-6\u201312 \u05d7\u05d5\u05d3\u05e9\u05d9\u05dd.", "why": "\u05d4\u05e4\u05e7\u05d9\u05d3\u05d9\u05dd \u05e8\u05d5\u05d0\u05d9\u05dd \u05d1\u05d0\u05d9-\u05d4\u05ea\u05d0\u05de\u05d5\u05ea \u05e2\u05dc \u05e4\u05e8\u05d8\u05d9\u05dd \u05d9\u05d5\u05de\u05d9\u05d5\u05de\u05d9\u05d9\u05dd \u05d7\u05e9\u05d3 \u05dc\u05e7\u05e9\u05e8 \u05e4\u05d9\u05e7\u05d8\u05d9\u05d1\u05d9 \u05d5\u05d3\u05d5\u05e8\u05e9\u05d9\u05dd \u05e2\u05e8\u05d1\u05d5\u05ea \u05e9\u05dc 30,000\u20aa.", "url": "/app/?module=couples&cat=daily&lang=he"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d5\u05ea 5\u20138: \u05d4\u05d9\u05db\u05e8\u05d5\u05ea, \u05d4\u05d5\u05e8\u05d9\u05dd, \u05d7\u05d2\u05d9\u05dd \u05d5\u05e0\u05d9\u05d4\u05d5\u05dc \u05db\u05e1\u05e4\u05d9\u05dd (100 \u05e9\u05d0\u05dc\u05d5\u05ea)", "defPct": 0, "redAlert": "\ud83d\udea8 \u05e1\u05e0\u05db\u05e8\u05e0\u05d5 \u05ea\u05d0\u05e8\u05d9\u05db\u05d9 \u05de\u05e4\u05d2\u05e9 \u05e2\u05dd \u05d4\u05d4\u05d5\u05e8\u05d9\u05dd, \u05de\u05ea\u05e0\u05d5\u05ea \u05e9\u05d4\u05d5\u05d7\u05dc\u05e4\u05d5 \u05d5\u05e4\u05e2\u05d9\u05dc\u05d5\u05ea \u05d1\u05d7\u05e9\u05d1\u05d5\u05df \u05d4\u05d1\u05e0\u05e7 \u05d4\u05de\u05e9\u05d5\u05ea\u05e3.", "why": "\u05db\u05dc \u05d0\u05d7\u05d3 \u05de\u05d1\u05e0\u05d9 \u05d4\u05d6\u05d5\u05d2 \u05e2\u05d5\u05e0\u05d4 \u05d1\u05e9\u05e4\u05ea\u05d5 \u05d1\u05d8\u05dc\u05e4\u05d5\u05df \u05e9\u05dc\u05d5 \u05d5\u05d4\u05de\u05e2\u05e8\u05db\u05ea \u05de\u05e1\u05de\u05e0\u05ea \u05d1\u05d0\u05d3\u05d5\u05dd \u05db\u05dc \u05d0\u05d9-\u05d4\u05ea\u05d0\u05de\u05d4.", "url": "/app/?module=couples&cat=family&lang=he"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f \u05e7\u05d8\u05d2\u05d5\u05e8\u05d9\u05d5\u05ea 9\u201310: \u05de\u05d1\u05d7\u05df \u05d4\u05d3\u05de\u05d9\u05d4 \u05e7\u05e6\u05d5\u05d1 \u05d1\u05d6\u05de\u05df \u05e9\u05dc 80 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e4\u05e7\u05d9\u05d3", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d4\u05e9\u05dc\u05d9\u05de\u05d5 \u05dc\u05e4\u05d7\u05d5\u05ea \u05e1\u05d9\u05de\u05d5\u05dc\u05e6\u05d9\u05d9\u05ea \u05de\u05d1\u05d7\u05df \u05de\u05dc\u05d0\u05d4 \u05d0\u05d7\u05ea \u05e9\u05dc 80 \u05e9\u05d0\u05dc\u05d5\u05ea \u05e2\u05dd \u05e6\u05d9\u05d5\u05df \u05d4\u05ea\u05d0\u05de\u05d4 \u05de\u05e2\u05dc 90%.", "why": "\u05de\u05d3\u05de\u05d4 \u05d1\u05de\u05d3\u05d5\u05d9\u05e7 \u05d0\u05ea \u05ea\u05d7\u05e7\u05d5\u05e8 45 \u05d4\u05d3\u05e7\u05d5\u05ea \u05d1\u05d7\u05d3\u05e8\u05d9\u05dd \u05e0\u05e4\u05e8\u05d3\u05d9\u05dd \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05dc\u05e4\u05e0\u05d9 \u05d9\u05d5\u05dd \u05d4\u05ea\u05d5\u05e8.", "url": "/app/?module=couples&cat=exam80&lang=he"}]}, "decoder": {"name": "\u05de\u05d2\u05df 30 \u05d9\u05d5\u05dd \u05de\u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05e4\u05e7\u05d9\u05d3, \u05d1\u05d9\u05e7\u05d5\u05e8\u05ea \u05e0\u05ea\u05d9\u05d1 \u05d5\u05d7\u05d9\u05dc\u05d5\u05e5 \u05de\u05e9\u05e4\u05d8\u05d9", "unlockBtn": "\ud83d\udd13 \u05e4\u05ea\u05d9\u05d7\u05ea \u05de\u05e4\u05e2\u05e0\u05d7 \u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05d5\u05de\u05d7\u05d5\u05dc\u05dc \u05d4\u05d0\u05e8\u05db\u05ea \u05de\u05d5\u05e2\u05d3 ($89\u2013$149) \u2190", "unlockUrl": "/he/pricing/?sku=forms_life_149&lang=he", "appUrl": "/app/?module=forms&tab=decoder&lang=he", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d \u05de\u05e4\u05e2\u05e0\u05d7 AI \u05dc\u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05ea \u05de\u05e1\u05de\u05db\u05d9\u05dd \u05e9\u05dc \u05e4\u05e7\u05d9\u05d3 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd", "defPct": 100, "redAlert": "\ud83d\udea8 \u05e7\u05d9\u05d1\u05dc\u05ea\u05dd \u05d3\u05e3 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05d1\u05d3\u05dc\u05e4\u05e7? \u05e1\u05e8\u05e7\u05d5 \u05d0\u05d5\u05ea\u05d5 \u05de\u05d9\u05d3 \u2014 \u05d9\u05e9 \u05dc\u05db\u05dd 30 \u05d9\u05d5\u05dd \u05d1\u05dc\u05d1\u05d3 \u05dc\u05e4\u05e0\u05d9 \u05e1\u05d2\u05d9\u05e8\u05ea \u05d4\u05ea\u05d9\u05e7.", "why": "\u05de\u05ea\u05e8\u05d2\u05dd \u05d3\u05e4\u05d9 \u05d3\u05e8\u05d9\u05e9\u05d5\u05ea \u05e9\u05dc \u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05dc\u05d4\u05e0\u05d7\u05d9\u05d5\u05ea \u05d1\u05e8\u05d5\u05e8\u05d5\u05ea \u05d5\u05d1\u05d5\u05d3\u05e7 \u05d0\u05ea \u05e9\u05e2\u05d5\u05df 180 \u05d4\u05d9\u05de\u05d9\u05dd.", "url": "/app/?module=forms&tab=decoder&lang=he"}, {"id": "ext_letter", "title": "\u23f3 \u05de\u05d7\u05d5\u05dc\u05dc \u05d1\u05e7\u05e9\u05ea \u05d4\u05d0\u05e8\u05db\u05ea \u05de\u05d5\u05e2\u05d3 \u05e8\u05e9\u05de\u05d9\u05ea \u05dc-30 \u05d9\u05d5\u05dd \u05e0\u05d5\u05e1\u05e4\u05d9\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 \u05d0\u05dd \u05ea\u05e2\u05d5\u05d3\u05ea \u05d0\u05e4\u05d5\u05e1\u05d8\u05d9\u05dc \u05de\u05d7\u05d5\u05f4\u05dc \u05de\u05ea\u05e2\u05db\u05d1\u05ea, \u05d4\u05d2\u05d9\u05e9\u05d5 \u05d1\u05e7\u05e9\u05ea \u05d4\u05d0\u05e8\u05db\u05d4 \u05de\u05e0\u05d5\u05de\u05e7\u05ea \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea \u05dc\u05e4\u05e0\u05d9 \u05d4\u05d9\u05d5\u05dd \u05d4-21.", "why": "\u05de\u05d5\u05e0\u05e2 \u05e1\u05d2\u05d9\u05e8\u05d4 \u05de\u05e0\u05d4\u05dc\u05d9\u05ea \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u05e9\u05dc \u05d4\u05ea\u05d9\u05e7 \u05d1\u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d1\u05d6\u05de\u05df \u05d4\u05de\u05ea\u05e0\u05d4 \u05dc\u05de\u05e1\u05de\u05db\u05d9\u05dd \u05de\u05d7\u05d5\u05f4\u05dc.", "url": "/app/?module=forms&tab=extension&lang=he"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f \u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05e8\u05da \u05d3\u05d9\u05df \u05dc\u05d9\u05d5\u05dd \u05d4\u05ea\u05d5\u05e8 \u05d5\u05ea\u05e8\u05d2\u05d5\u05dd \u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9 \u05d1\u05e1\u05e8\u05d8 \u05d0\u05d3\u05d5\u05dd", "defPct": 0, "redAlert": "\ud83d\udea8 \u05ea\u05d9\u05e7 \u05de\u05d5\u05e8\u05db\u05d1, \u05e1\u05d9\u05e8\u05d5\u05d1 \u05e7\u05d5\u05d3\u05dd \u05d0\u05d5 \u05de\u05e2\u05d1\u05e8 \u05de-B/1? \u05d1\u05e7\u05e9\u05d5 \u05d4\u05e6\u05e2\u05ea \u05de\u05d7\u05d9\u05e8 ($0 \u05d4\u05d9\u05d5\u05dd) \u05dc\u05dc\u05d9\u05d5\u05d5\u05d9 \u05e2\u05d5\u05f4\u05d3 \u05dc\u05d3\u05dc\u05e4\u05e7.", "why": "\u05e2\u05d5\u05e8\u05db\u05d9 \u05d4\u05d3\u05d9\u05df \u05d5\u05d4\u05e0\u05d5\u05d8\u05e8\u05d9\u05d5\u05e0\u05d9\u05dd \u05e9\u05dc\u05e0\u05d5 \u05de\u05ea\u05e2\u05e8\u05d1\u05d9\u05dd \u05d9\u05e9\u05d9\u05e8\u05d5\u05ea \u05de\u05d5\u05dc \u05e4\u05e7\u05d9\u05d3\u05d9 \u05de\u05e9\u05e8\u05d3 \u05d4\u05e4\u05e0\u05d9\u05dd \u05d0\u05d5 \u05d1\u05d1\u05d9\u05ea \u05d4\u05d3\u05d9\u05df \u05dc\u05e2\u05e8\u05e8\u05d9\u05dd.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=he"}]}}}, "fr": {"overallReadiness": "PR\u00c9PARATION DU DOSSIER SYNCHRONIS\u00c9E EN DIRECT", "lockedBanner": "\ud83d\udd12 Suivi en direct verrouill\u00e9 \u2014 Appuyez sur une ligne ou d\u00e9bloquez ci-dessous", "activeBanner": "\ud83d\udfe2 DIAGNOSTIC D\u00c9TAILL\u00c9 EN DIRECT \u2022 APPUYEZ SUR UNE LIGNE POUR CONTINUER", "whyBtnTitle": "Quoi faire et pourquoi l'agent l'exige", "fixNow": "Corriger / Continuer \u2192", "viewDone": "100% V\u00e9rifi\u00e9 \u2713", "freeTry": "Essai Gratuit \u2192", "engines": {"docs": {"name": "5 Actes d'\u00c9tat Civil, Passeport & Horloge d'Apostille 180 Jours", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer le Coffre-Fort IA & Horloge 180 Jours ($89\u2013$149) \u2192", "unlockUrl": "/fr/pricing/?sku=forms_life_149&lang=fr", "appUrl": "/app/?module=docs&lang=fr", "items": [{"id": "passport", "title": "\ud83d\udec2 Passeport \u00c9tranger (Validit\u00e9 2+ Ans Requise)", "defPct": 50, "redAlert": "\ud83d\udea8 Si votre passeport expire dans <6 mois (le PIBA exige 2+ ans de validit\u00e9), renouvelez-le imm\u00e9diatement.", "why": "Le Minist\u00e8re de l'Int\u00e9rieur ne peut pas apposer un visa B/1 ou A/5 sur un passeport expirant bient\u00f4t.", "url": "/app/?module=docs&doc=passport&lang=fr"}, {"id": "birth", "title": "\ud83d\udcdc Acte de Naissance Int\u00e9gral (Avec Noms des Parents)", "defPct": 100, "redAlert": "\ud83d\udea8 Extrait abr\u00e9g\u00e9 ou Apostille manquante \u2014 commandez la copie int\u00e9grale + Apostille de La Haye.", "why": "Le PIBA et Nativ rejettent les extraits sans filiation compl\u00e8te ou sans Apostille originale.", "url": "/app/?module=docs&doc=birth&lang=fr"}, {"id": "marital", "title": "\ud83d\udc8d Acte de Mariage / Certificat de C\u00e9libat (Coutume)", "defPct": 35, "redAlert": "\ud83d\udea8 Apostille de La Haye & traduction notari\u00e9e au ruban rouge manquantes \u2014 risque d'avis de carence de 30 jours.", "why": "Les certificats d'\u00e9tat civil expirent apr\u00e8s 180 jours et exigent une Apostille + traduction notari\u00e9e isra\u00e9lienne.", "url": "/app/?module=docs&doc=marital&lang=fr"}, {"id": "police", "title": "\ud83d\udee1\ufe0f Casier Judiciaire National / F\u00e9d\u00e9ral (Bulletin N\u00b03 / FBI / ACRO)", "defPct": 100, "redAlert": "\ud83d\udea8 Validit\u00e9 stricte de 180 jours \u2014 exige une Apostille nationale/f\u00e9d\u00e9rale.", "why": "Le casier judiciaire expire apr\u00e8s 180 jours et s'annule si vous retournez au pays apr\u00e8s son \u00e9mission.", "url": "/app/?module=docs&doc=police&lang=fr"}, {"id": "lineage", "title": "\ud83d\udd4d Preuve de Juda\u00eft\u00e9 / Jugements de Divorce ou Changement de Nom", "defPct": 0, "redAlert": "\ud83d\udea8 Non t\u00e9l\u00e9vers\u00e9 \u2014 scannez l'attestation rabbinique maternelle ou vos jugements pour audit IA.", "why": "Toute divergence d'orthographe entre vos actes bloque le dossier jusqu'\u00e0 pr\u00e9sentation d'un justificatif apostill\u00e9.", "url": "/app/?module=docs&doc=lineage&lang=fr"}]}, "forms": {"name": "8 Formulaires Officiels PIBA en H\u00e9breu & Requ\u00eates", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer les 8 Tamponneurs PDF Officiels PIBA ($89\u2013$149) \u2192", "unlockUrl": "/fr/pricing/?sku=forms_life_149&lang=fr", "appUrl": "/app/?module=forms&lang=fr", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 Formulaire Officiel PIBA en H\u00e9breu (Ash/1 \u2022 Ash/3 \u2022 Ash/6 \u2022 Ash/456)", "defPct": 40, "redAlert": "\ud83d\udea8 Champs h\u00e9breux incomplets \u2014 les agents du PIBA rejettent les formulaires en anglais/fran\u00e7ais au guichet.", "why": "Remplissez en fran\u00e7ais et notre moteur g\u00e9n\u00e8re le PDF officiel du PIBA tamponn\u00e9 en h\u00e9breu.", "url": "/app/?module=forms&form=primary&lang=fr"}, {"id": "hesber", "title": "\u270d\ufe0f Requ\u00eate Formelle & Lettre d'Explication en H\u00e9breu (Michtav Hesber)", "defPct": 0, "redAlert": "\ud83d\udea8 Lettre explicative en h\u00e9breu juridique manquante pour votre dossier PIBA ou Va'adat Charigim.", "why": "Chaque d\u00e9p\u00f4t exige une lettre formelle en h\u00e9breu exposant votre chronologie et base l\u00e9gale.", "url": "/app/?module=forms&form=hesber&lang=fr"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f Nespach Alef & CV de S\u00e9curit\u00e9 Chronologique sur 10 Ans", "defPct": 0, "redAlert": "\ud83d\udea8 Historique des adresses, emplois et voyages sur 10 ans incomplet pour l'audit Nativ / PIBA.", "why": "Toute p\u00e9riode non document\u00e9e retarde l'habilitation de s\u00e9curit\u00e9 de Nativ.", "url": "/app/?module=forms&form=cv&lang=fr"}, {"id": "red_x_guide", "title": "\u274c Guide de Signature X Rouge au Guichet", "defPct": 100, "redAlert": "\ud83d\udea8 Ne signez jamais chez vous les d\u00e9clarations devant \u00eatre sign\u00e9es devant l'agent.", "why": "Notre guide X Rouge indique exactement o\u00f9 signer en pr\u00e9sence de l'agent du PIBA.", "url": "/app/?module=forms&form=guide&lang=fr"}]}, "logger": {"name": "Rabbin Accompagnateur, Madrichat Kallah & 5\u20138 Lettres Communautaires", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f R\u00e9server un Rabbin & Madrichat Kallah V\u00e9rifi\u00e9s (Devis $0) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=fr", "appUrl": "/app/?module=logger&lang=fr", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f Placement aupr\u00e8s d'un Rabbin Accompagnateur V\u00e9rifi\u00e9 (Rav Melaveh)", "defPct": 0, "redAlert": "\ud83d\udea8 Aucun Rabbin reconnu par le Rabbinat li\u00e9 \u2014 \u00e9tudier avec un enseignant non agr\u00e9\u00e9 fait perdre 12 mois.", "why": "Le Beit Din et Va'adat Charigim n'acceptent que les rabbins figurant sur le registre officiel.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=fr"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f Journal des Chabbats & Cours de Torah (12+ S\u00e9ances)", "defPct": 25, "redAlert": "\ud83d\udea8 Trop peu de Chabbats enregistr\u00e9s \u2014 notez vos pr\u00e9sences pour g\u00e9n\u00e9rer vos lettres en h\u00e9breu.", "why": "Notre journal horodat\u00e9 documente vos h\u00f4tes et cours pour produire des lettres de recommandation v\u00e9rifiables.", "url": "/app/?module=logger&tab=log&lang=fr"}, {"id": "kallah_cert", "title": "\ud83d\udc8d Cours Certifi\u00e9 de Puret\u00e9 Familiale (Madrichat Kallah)", "defPct": 0, "redAlert": "\ud83d\udea8 Obligatoire pour la conversion ET le mariage au Rabbinat (m\u00eame avec un conjoint isra\u00e9lien juif de naissance).", "why": "Le tribunal n'autorise le Mikv\u00e9 qu'apr\u00e8s validation du programme par une Madrichat Kallah agr\u00e9\u00e9e.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=fr"}, {"id": "host_letters", "title": "\ud83c\udfe0 Lettres de la Famille d'Accueil, du Gabba\u00ef & de la Communaut\u00e9", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 lettres communautaires en h\u00e9breu g\u00e9n\u00e9r\u00e9es depuis votre journal d'activit\u00e9.", "why": "Les Dayanim exigent 5 \u00e0 8 lettres prouvant votre pratique r\u00e9elle du Chabbat et de la Cacherout.", "url": "/app/?module=logger&tab=letters&lang=fr"}]}, "songs": {"name": "56 Chants de Chabbat, Pri\u00e8res & B\u00e9n\u00e9dictions (Double Rite)", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer les 56 Chants, Pri\u00e8res & \u00c9valuateur Vocal IA ($65\u2013$249) \u2192", "unlockUrl": "/fr/pricing/?sku=songs_65&lang=fr", "appUrl": "/app/?module=songs-prayers&lang=fr", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 Kiddouch du Vendredi Soir, Havdalah & Zemirot (18 Pistes)", "defPct": 11, "redAlert": "\ud83d\udea8 Les Dayanim vous font chanter le Kiddouch \u00e0 voix haute \u2014 un blocage entra\u00eene un report de 6 mois.", "why": "Entra\u00eenez-vous au chant du Kiddouch et des Zemirot pour prouver votre v\u00e9cu hebdomadaire du Chabbat.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=fr"}, {"id": "daily_brachot", "title": "\ud83c\udf5e B\u00e9n\u00e9dictions Quotidiennes, Acher Yatsar & Birkat HaMazon (20 Pistes)", "defPct": 0, "redAlert": "\ud83d\udea8 Ma\u00eetrise obligatoire par c\u0153ur des b\u00e9n\u00e9dictions sur les aliments et apr\u00e8s le repas.", "why": "Karaok\u00e9 synchronis\u00e9 en prononciation s\u00e9farade et achk\u00e9naze avec phon\u00e9tique fran\u00e7aise.", "url": "/app/?module=songs-prayers&cat=brachot&lang=fr"}, {"id": "shacharit", "title": "\ud83c\udf05 Pri\u00e8res du Matin \u2014 Modeh Ani, Netilat Yadayim & Chema (18 Pistes)", "defPct": 0, "redAlert": "\ud83d\udea8 Pratiquez la liturgie de Chaharit et la Amida avec notre \u00e9valuateur vocal IA.", "why": "Notre IA note votre prononciation h\u00e9bra\u00efque pour parler avec assurance devant les juges.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=fr"}]}, "bd": {"name": "Simulateur Oral de 700 Questions du Beit Din (4 Paquets)", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer les 700 Cartes d'Examen du Beit Din ($65\u2013$249) \u2192", "unlockUrl": "/fr/pricing/?sku=bd_suite_life_249&lang=fr", "appUrl": "/app/?module=beit-din&lang=fr", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d Paquet 1 : Les 200 Questions Fondamentales du Beit Din", "defPct": 10, "redAlert": "\ud83d\udea8 Sous le seuil de r\u00e9ussite de 85 % \u2014 r\u00e9visez les 39 Melachot de Chabbat, Cacherout et F\u00eates.", "why": "Couvre les questions incontournables pos\u00e9es par chaque Beit Din d'\u00c9tat (Nativ) et priv\u00e9.", "url": "/app/?module=beit-din&deck=core200&lang=fr"}, {"id": "bd_curve200", "title": "\u26a1 Paquet 2 : +200 Questions Pi\u00e8ges & Tests de Sinc\u00e9rit\u00e9 des Dayanim", "defPct": 0, "redAlert": "\ud83d\udea8 Pr\u00e9parez les questions sous pression sur la famille la\u00efque et la pratique du conjoint.", "why": "Les juges testent vos r\u00e9actions face aux dilemmes halakhiques de la vie r\u00e9elle.", "url": "/app/?module=beit-din&deck=curve200&lang=fr"}, {"id": "bd_men150", "title": "\ud83d\udcd8 Paquet 3 : 150 Questions Hommes (T\u00e9filines, Minyan, Tsitsit & Brit)", "defPct": 0, "redAlert": "\ud83d\udea8 Obligations test\u00e9es sur les candidats masculins et les maris juifs accompagnants.", "why": "Le Beit Din interroge \u00e9galement le conjoint masculin sur la synagogue et les T\u00e9filines.", "url": "/app/?module=beit-din&deck=men150&lang=fr"}, {"id": "bd_women150", "title": "\ud83d\udcd5 Paquet 4 : 150 Questions Femmes (Puret\u00e9 Familiale, Mikv\u00e9 & Hallah)", "defPct": 0, "redAlert": "\ud83d\udea8 Calculs critiques des 7 jours purs (Niddah) \u2014 erreur n\u00b01 d'ajournement des candidates.", "why": "Ma\u00eetrisez les calculs de Hefsek Taharah, l'allumage des bougies et la Cacherout de la cuisine.", "url": "/app/?module=beit-din&deck=women150&lang=fr"}]}, "couples": {"name": "Interrogatoire Couple de 300 Questions en Salles S\u00e9par\u00e9es (2 T\u00e9l\u00e9phones)", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer la Sync 300 Questions sur 2 T\u00e9l\u00e9phones ($75\u2013$229) \u2192", "unlockUrl": "/fr/pricing/?sku=couples_life_229&lang=fr", "appUrl": "/app/?module=couples&lang=fr", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 Jumelage Live sur 2 T\u00e9l\u00e9phones (Partenaire A + Partenaire B)", "defPct": 0, "redAlert": "\ud83d\udea8 T\u00e9l\u00e9phone du conjoint non jumel\u00e9 \u2014 reliez vos 2 appareils pour d\u00e9tecter les contradictions.", "why": "Lors de l'entretien annuel StuPro, les agents vous interrogent dans deux pi\u00e8ces s\u00e9par\u00e9es.", "url": "/app/?module=couples&tab=pair&lang=fr"}, {"id": "cp_daily", "title": "\ud83c\udfe0 Cat\u00e9gories 1\u20134 : Appartement, Factures & Routine Matinale (120 Questions)", "defPct": 0, "redAlert": "\ud83d\udea8 Zone \u00e0 haut risque : se contredire sur qui paie l'\u00e9lectricit\u00e9 ou le c\u00f4t\u00e9 du lit g\u00e8le le visa 6\u201312 mois.", "why": "Les divergences sur les d\u00e9tails domestiques sont trait\u00e9es comme un soup\u00e7on de mariage fictif.", "url": "/app/?module=couples&cat=daily&lang=fr"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 Cat\u00e9gories 5\u20138 : Rencontre, Belle-Famille, F\u00eates & Finances (100 Questions)", "defPct": 0, "redAlert": "\ud83d\udea8 Synchronisez les dates de rencontre des parents, cadeaux et comptes bancaires communs.", "why": "Chaque conjoint r\u00e9pond dans sa langue sur son t\u00e9l\u00e9phone et voit chaque \u00e9cart en rouge.", "url": "/app/?module=couples&cat=family&lang=fr"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f Cat\u00e9gories 9\u201310 : Simulation Chronom\u00e9tr\u00e9e de 80 Questions d'Agent PIBA", "defPct": 0, "redAlert": "\ud83d\udea8 R\u00e9ussissez au moins un examen blanc complet de 80 questions avec >90 % de concordance.", "why": "Reproduit fid\u00e8lement l'interrogatoire s\u00e9par\u00e9 de 45 minutes du Minist\u00e8re de l'Int\u00e9rieur.", "url": "/app/?module=couples&cat=exam80&lang=fr"}]}, "decoder": {"name": "Bouclier 30 Jours Feuille d'Agent, Audit Nativ & Recours", "unlockBtn": "\ud83d\udd13 D\u00e9bloquer le D\u00e9codeur de Feuille PIBA & Prolongation 30J ($89\u2013$149) \u2192", "unlockUrl": "/fr/pricing/?sku=forms_life_149&lang=fr", "appUrl": "/app/?module=forms&tab=decoder&lang=fr", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d D\u00e9codeur IA de Feuille de Carence PIBA (Daf Drishat Mismachim)", "defPct": 100, "redAlert": "\ud83d\udea8 Vous avez re\u00e7u une feuille en h\u00e9breu au guichet ? Scannez-la \u2014 d\u00e9lai strict de 30 jours avant cl\u00f4ture.", "why": "Traduit instantan\u00e9ment les demandes \u00e9crites de l'agent en liste d'actions concr\u00e8tes.", "url": "/app/?module=forms&tab=decoder&lang=fr"}, {"id": "ext_letter", "title": "\u23f3 G\u00e9n\u00e9rateur de Demande Formelle de Prolongation de 30 Jours", "defPct": 0, "redAlert": "\ud83d\udea8 Si une Apostille \u00e9trang\u00e8re tarde, d\u00e9posez une demande formelle en h\u00e9breu avant le 21e jour.", "why": "Emp\u00eache la cl\u00f4ture administrative automatique de votre dossier PIBA.", "url": "/app/?module=forms&tab=extension&lang=fr"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f Avocat Accompagnateur au Rendez-Vous & Traduction Notari\u00e9e", "defPct": 0, "redAlert": "\ud83d\udea8 Refus ant\u00e9rieur ou dossier complexe ? Demandez un devis \u00e0 0 $ pour un avocat au guichet PIBA.", "why": "Nos avocats et notaires isra\u00e9liens interviennent directement au guichet ou devant le Tribunal des Recours.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=fr"}]}}}, "es": {"overallReadiness": "PREPARACI\u00d3N DEL EXPEDIENTE SINCRONIZADA EN VIVO", "lockedBanner": "\ud83d\udd12 Rastreo en vivo bloqueado \u2014 Toque cualquier fila o desbloquee abajo", "activeBanner": "\ud83d\udfe2 DIAGN\u00d3STICO DETALLADO EN VIVO \u2022 TOQUE CUALQUIER FILA PARA CONTINUAR", "whyBtnTitle": "Qu\u00e9 hacer y por qu\u00e9 el funcionario lo exige", "fixNow": "Corregir / Continuar \u2192", "viewDone": "100% Verificado \u2713", "freeTry": "Muestra Gratis \u2192", "engines": {"docs": {"name": "5 Documentos Civiles, Pasaporte y Reloj de Apostilla 180 D\u00edas", "unlockBtn": "\ud83d\udd13 Desbloquear B\u00f3veda IA y Reloj de 180 D\u00edas ($89\u2013$149) \u2192", "unlockUrl": "/es/pricing/?sku=forms_life_149&lang=es", "appUrl": "/app/?module=docs&lang=es", "items": [{"id": "passport", "title": "\ud83d\udec2 Pasaporte Extranjero (Verificaci\u00f3n de 2+ A\u00f1os de Validez)", "defPct": 50, "redAlert": "\ud83d\udea8 Si su pasaporte vence en <6 meses (PIBA exige 2+ a\u00f1os de validez), renu\u00e9velo de inmediato.", "why": "Misrad HaPanim no estampa visas B/1 o A/5 en pasaportes pr\u00f3ximos a vencer.", "url": "/app/?module=docs&doc=passport&lang=es"}, {"id": "birth", "title": "\ud83d\udcdc Partida de Nacimiento Literal / Long-Form (Con Nombres de Padres)", "defPct": 100, "redAlert": "\ud83d\udea8 Partida abreviada o sin Apostilla \u2014 solicite copia literal + Apostilla de La Haya.", "why": "PIBA y Nativ rechazan certificados abreviados que omiten los nombres completos de los padres.", "url": "/app/?module=docs&doc=birth&lang=es"}, {"id": "marital", "title": "\ud83d\udc8d Certificado de Matrimonio / Solter\u00eda (Estado Civil)", "defPct": 35, "redAlert": "\ud83d\udea8 Falta Apostilla de La Haya y traducci\u00f3n notarial con cinta roja \u2014 el funcionario emitir\u00e1 aviso de 30 d\u00edas.", "why": "Los certificados civiles caducan a los 180 d\u00edas y exigen Apostilla original y traducci\u00f3n notarial israel\u00ed.", "url": "/app/?module=docs&doc=marital&lang=es"}, {"id": "police", "title": "\ud83d\udee1\ufe0f Antecedentes Penales Nacionales / Federales (FBI / ACRO / RCMP)", "defPct": 100, "redAlert": "\ud83d\udea8 Reloj estricto de 180 d\u00edas \u2014 requiere Apostilla federal/nacional (no policial local).", "why": "Los antecedentes penales vencen a los 180 d\u00edas y quedan invalidados si regresa a su pa\u00eds tras su emisi\u00f3n.", "url": "/app/?module=docs&doc=police&lang=es"}, {"id": "lineage", "title": "\ud83d\udd4d Prueba de Juda\u00edsmo / Sentencias de Divorcio o Cambio de Nombre", "defPct": 0, "redAlert": "\ud83d\udea8 A\u00fan no cargado \u2014 escanee carta rab\u00ednica materna o sentencias previas para auditor\u00eda IA.", "why": "Cualquier diferencia de una letra en los nombres frena el expediente hasta presentar acta apostillada.", "url": "/app/?module=docs&doc=lineage&lang=es"}]}, "forms": {"name": "8 Formularios Oficiales PIBA en Hebreo y Peticiones", "unlockBtn": "\ud83d\udd13 Desbloquear los 8 Estampadores PDF Oficiales PIBA ($89\u2013$149) \u2192", "unlockUrl": "/es/pricing/?sku=forms_life_149&lang=es", "appUrl": "/app/?module=forms&lang=es", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 Formulario Oficial PIBA en Hebreo (Ash/1 \u2022 Ash/3 \u2022 Ash/6 \u2022 Ash/456)", "defPct": 40, "redAlert": "\ud83d\udea8 Campos hebreos incompletos \u2014 PIBA rechaza formularios en ingl\u00e9s/espa\u00f1ol o a mano en ventanilla.", "why": "Complete en espa\u00f1ol y nuestro motor estampar\u00e1 el PDF oficial de Misrad HaPanim en hebreo.", "url": "/app/?module=forms&form=primary&lang=es"}, {"id": "hesber", "title": "\u270d\ufe0f Petici\u00f3n Formal y Carta de Explicaci\u00f3n en Hebreo (Michtav Hesber)", "defPct": 0, "redAlert": "\ud83d\udea8 Falta carta formal en hebreo explicando su cronolog\u00eda de visa, Va'adat Charigim o relaci\u00f3n.", "why": "Toda presentaci\u00f3n ante PIBA o Va'adat Charigim exige una carta jur\u00eddica estructurada en hebreo.", "url": "/app/?module=forms&form=hesber&lang=es"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f Nespach Alef y CV de Seguridad Cronol\u00f3gico de 10 A\u00f1os", "defPct": 0, "redAlert": "\ud83d\udea8 Falta historial de domicilios, empleos y viajes de 10 a\u00f1os para autorizaci\u00f3n de Nativ / PIBA.", "why": "Los vac\u00edos cronol\u00f3gicos retrasan la aprobaci\u00f3n de seguridad en Nativ.", "url": "/app/?module=forms&form=cv&lang=es"}, {"id": "red_x_guide", "title": "\u274c Gu\u00eda de Firma con X Roja para la Ventanilla", "defPct": 100, "redAlert": "\ud83d\udea8 Nunca firme en casa declaraciones que deben firmarse frente al funcionario.", "why": "Nuestra gu\u00eda con X Roja marca exactamente d\u00f3nde firmar en presencia del funcionario.", "url": "/app/?module=forms&form=guide&lang=es"}]}, "logger": {"name": "Rabino Patrocinador, Madrichat Kallah y 5\u20138 Cartas Comunitarias", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Reservar Rabino y Madrichat Kallah Verificados (Cotizaci\u00f3n $0) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=es", "appUrl": "/app/?module=logger&lang=es", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f Asignaci\u00f3n de Rabino Patrocinador Verificado (Rav Melaveh)", "defPct": 0, "redAlert": "\ud83d\udea8 Sin Rabino reconocido vinculado \u2014 estudiar con un maestro no acreditado desperdicia 12 meses.", "why": "El Beit Din y Va'adat Charigim solo aceptan cartas de rabinos del registro oficial.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=es"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f Registro de Shabatot y Clases de Tor\u00e1 (12+ Sesiones)", "defPct": 25, "redAlert": "\ud83d\udea8 Pocas actividades registradas \u2014 anote su asistencia para generar cartas de recomendaci\u00f3n en hebreo.", "why": "Nuestro registro documenta fechas y anfitriones para respaldar sus cartas comunitarias.", "url": "/app/?module=logger&tab=log&lang=es"}, {"id": "kallah_cert", "title": "\ud83d\udc8d Curso Certificado de Pureza Familiar (Madrichat Kallah)", "defPct": 0, "redAlert": "\ud83d\udea8 Obligatorio para conversi\u00f3n Y boda en el Rabinato (incluso con pareja israel\u00ed jud\u00eda de nacimiento).", "why": "El tribunal no agenda la Mikve sin el certificado firmado por una Madrichat Kallah acreditada.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=es"}, {"id": "host_letters", "title": "\ud83c\udfe0 Cartas de Familia Anfitriona, Gabai de Sinagoga y Amigos", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 cartas comunitarias en hebreo generadas desde su registro de actividad.", "why": "Los Dayanim exigen de 5 a 8 cartas aut\u00e9nticas que prueben su vivencia de Shabat y Kashrut.", "url": "/app/?module=logger&tab=letters&lang=es"}]}, "songs": {"name": "56 Cantos de Shabat, Rezos y Brajot Esenciales (Doble Rito)", "unlockBtn": "\ud83d\udd13 Desbloquear los 56 Cantos, Rezos y Evaluador Vocal IA ($65\u2013$249) \u2192", "unlockUrl": "/es/pricing/?sku=songs_65&lang=es", "appUrl": "/app/?module=songs-prayers&lang=es", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 Kidush de Viernes, Havdal\u00e1 y Zemirot de Shabat (18 Pistas)", "defPct": 11, "redAlert": "\ud83d\udea8 Los Dayanim piden cantar el Kidush en voz alta en la audiencia \u2014 bloquearse retrasa 6 meses.", "why": "Practique el canto del Kidush y Zemirot para demostrar su observancia semanal de Shabat.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=es"}, {"id": "daily_brachot", "title": "\ud83c\udf5e Brajot Diarias, Asher Yatzar y Birkat HaMaz\u00f3n (20 Pistas)", "defPct": 0, "redAlert": "\ud83d\udea8 Debe dominar las bendiciones de alimentos y para despu\u00e9s de comer de memoria.", "why": "Karaoke sincronizado en pronunciaci\u00f3n sefard\u00ed y ashkenaz\u00ed con fon\u00e9tica en espa\u00f1ol.", "url": "/app/?module=songs-prayers&cat=brachot&lang=es"}, {"id": "shacharit", "title": "\ud83c\udf05 Rezos Matutinos \u2014 Modeh Ani, Netilat Yadayim y Shem\u00e1 (18 Pistas)", "defPct": 0, "redAlert": "\ud83d\udea8 Practique la liturgia de Shajarit y la Amid\u00e1 con nuestro evaluador vocal IA.", "why": "Nuestra IA califica su pronunciaci\u00f3n hebrea para que responda con total seguridad.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=es"}]}, "bd": {"name": "Simulador Oral de 700 Preguntas del Beit Din (4 Mazos)", "unlockBtn": "\ud83d\udd13 Desbloquear las 700 Tarjetas del Tribunal Beit Din ($65\u2013$249) \u2192", "unlockUrl": "/es/pricing/?sku=bd_suite_life_249&lang=es", "appUrl": "/app/?module=beit-din&lang=es", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d Mazo 1: Las 200 Preguntas Esenciales del Beit Din", "defPct": 10, "redAlert": "\ud83d\udea8 Por debajo del 85% requerido \u2014 repase las 39 Melajot de Shabat, Kashrut y Festividades.", "why": "Cubre las preguntas obligatorias de todo Beit Din estatal (Nativ) y privado.", "url": "/app/?module=beit-din&deck=core200&lang=es"}, {"id": "bd_curve200", "title": "\u26a1 Mazo 2: +200 Preguntas Trampa y Pruebas de Sinceridad", "defPct": 0, "redAlert": "\ud83d\udea8 Prep\u00e1rese para preguntas de presi\u00f3n sobre familiares seculares y observancia de su pareja.", "why": "Los jueces eval\u00faan c\u00f3mo resuelve dilemas hal\u00e1jicos en la vida familiar real.", "url": "/app/?module=beit-din&deck=curve200&lang=es"}, {"id": "bd_men150", "title": "\ud83d\udcd8 Mazo 3: 150 Preguntas para Hombres (Tefil\u00edn, Mini\u00e1n, Tzitzit y Brit)", "defPct": 0, "redAlert": "\ud83d\udea8 Obligaciones evaluadas a candidatos varones y esposos jud\u00edos acompa\u00f1antes.", "why": "El Beit Din interroga directamente al esposo sobre asistencia al Mini\u00e1n, Tefil\u00edn y Kidush.", "url": "/app/?module=beit-din&deck=men150&lang=es"}, {"id": "bd_women150", "title": "\ud83d\udcd5 Mazo 4: 150 Preguntas para Mujeres (Pureza Familiar, Mikve y Jal\u00e1)", "defPct": 0, "redAlert": "\ud83d\udea8 C\u00e1lculos cr\u00edticos de los 7 d\u00edas limpios (Nid\u00e1) \u2014 error #1 de aplazamiento en candidatas.", "why": "Domine los c\u00e1lculos de Hefsek Tahar\u00e1, encendido de velas y Kashrut de la cocina.", "url": "/app/?module=beit-din&deck=women150&lang=es"}]}, "couples": {"name": "Interrogatorio de Pareja de 300 Preguntas en Salas Separadas (2 Tel\u00e9fonos)", "unlockBtn": "\ud83d\udd13 Desbloquear Sync de 300 Preguntas en 2 Tel\u00e9fonos ($75\u2013$229) \u2192", "unlockUrl": "/es/pricing/?sku=couples_life_229&lang=es", "appUrl": "/app/?module=couples&lang=es", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 Vinculaci\u00f3n en Vivo de 2 Tel\u00e9fonos (Pareja A + Pareja B)", "defPct": 0, "redAlert": "\ud83d\udea8 Tel\u00e9fono de su pareja no vinculado \u2014 conecte ambos m\u00f3viles para detectar contradicciones.", "why": "En la entrevista anual StuPro, los funcionarios los separan en dos oficinas y comparan cada respuesta.", "url": "/app/?module=couples&tab=pair&lang=es"}, {"id": "cp_daily", "title": "\ud83c\udfe0 Categor\u00edas 1\u20134: Apartamento, Facturas y Rutina Matutina (120 Preguntas)", "defPct": 0, "redAlert": "\ud83d\udea8 Zona de alto riesgo: contradecirse sobre qui\u00e9n paga la luz o el lado de la cama congela la visa 6\u201312 meses.", "why": "Las discrepancias dom\u00e9sticas se tratan como sospecha de matrimonio ficticio.", "url": "/app/?module=couples&cat=daily&lang=es"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 Categor\u00edas 5\u20138: C\u00f3mo se Conocieron, Suegros, Fiestas y Finanzas (100 Preguntas)", "defPct": 0, "redAlert": "\ud83d\udea8 Sincronicen fechas en que conocieron a los padres, regalos y cuenta bancaria conjunta.", "why": "Cada uno responde en su idioma desde su tel\u00e9fono y ve cualquier discrepancia al instante.", "url": "/app/?module=couples&cat=family&lang=es"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f Categor\u00edas 9\u201310: Simulacro Cronometrado de 80 Preguntas de PIBA", "defPct": 0, "redAlert": "\ud83d\udea8 Complete al menos un simulacro completo de 80 preguntas con >90% de coincidencia.", "why": "Replica el interrogatorio real de 45 minutos en salas separadas de Misrad HaPanim.", "url": "/app/?module=couples&cat=exam80&lang=es"}]}, "decoder": {"name": "Escudo de 30 D\u00edas ante Requerimientos, Auditor\u00eda Nativ y Rescate Legal", "unlockBtn": "\ud83d\udd13 Desbloquear Decodificador PIBA y Pr\u00f3rroga de 30 D\u00edas ($89\u2013$149) \u2192", "unlockUrl": "/es/pricing/?sku=forms_life_149&lang=es", "appUrl": "/app/?module=forms&tab=decoder&lang=es", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d Decodificador IA de Hoja de Requerimiento PIBA (Daf Drishat Mismachim)", "defPct": 100, "redAlert": "\ud83d\udea8 \u00bfRecibi\u00f3 una hoja en hebreo en ventanilla? Escan\u00e9ela ya \u2014 tiene solo 30 d\u00edas antes del cierre del expediente.", "why": "Traduce hojas de requerimiento en hebreo a pasos claros y verifica sus relojes de 180 d\u00edas.", "url": "/app/?module=forms&tab=decoder&lang=es"}, {"id": "ext_letter", "title": "\u23f3 Generador de Solicitud Formal de Pr\u00f3rroga de 30 D\u00edas en Hebreo", "defPct": 0, "redAlert": "\ud83d\udea8 Si una Apostilla del exterior se demora, presente solicitud formal de pr\u00f3rroga antes del d\u00eda 21.", "why": "Detiene el cierre administrativo autom\u00e1tico de su expediente en Misrad HaPanim.", "url": "/app/?module=forms&tab=extension&lang=es"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f Abogado Acompa\u00f1ante en la Cita y Traducci\u00f3n Notarial Cinta Roja", "defPct": 0, "redAlert": "\ud83d\udea8 \u00bfRechazo previo o caso complejo? Solicite cotizaci\u00f3n ($0 hoy) para acompa\u00f1amiento legal en PIBA.", "why": "Nuestros abogados y notarios israel\u00edes intervienen directamente en ventanilla o ante el Tribunal de Apelaciones.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=es"}]}}}, "de": {"overallReadiness": "LIVE-SYSTEM-AKTENBEREITSCHAFT", "lockedBanner": "\ud83d\udd12 Live-Tracking gesperrt \u2014 Tippen Sie auf eine Zeile oder schalten Sie unten frei", "activeBanner": "\ud83d\udfe2 DETAILLIERTE LIVE-DIAGNOSE \u2022 ZEILE ANTIPPEN ZUM FORTFAHREN", "whyBtnTitle": "Was zu tun ist & warum Beamte dies pr\u00fcfen", "fixNow": "Beheben / Weiter \u2192", "viewDone": "100% Verifiziert \u2713", "freeTry": "Gratis-Test \u2192", "engines": {"docs": {"name": "5 Personenstandsurkunden, Reisepass & 180-Tage-Apostille-Schutz", "unlockBtn": "\ud83d\udd13 KI-Dokumententresor & 180-Tage-Uhr freischalten ($89\u2013$149) \u2192", "unlockUrl": "/de/pricing/?sku=forms_life_149&lang=de", "appUrl": "/app/?module=docs&lang=de", "items": [{"id": "passport", "title": "\ud83d\udec2 Reisepass (Pr\u00fcfung auf 2+ Jahre G\u00fcltigkeit)", "defPct": 50, "redAlert": "\ud83d\udea8 L\u00e4uft Ihr Pass in <6 Monaten ab (PIBA verlangt 2+ Jahre G\u00fcltigkeit), sofort erneuern.", "why": "Misrad HaPanim stempelt keine B/1- oder A/5-Visa in bald ablaufende P\u00e4sse.", "url": "/app/?module=docs&doc=passport&lang=de"}, {"id": "birth", "title": "\ud83d\udcdc Vollst\u00e4ndige Geburtsurkunde (Mit Namen der Eltern)", "defPct": 100, "redAlert": "\ud83d\udea8 Kurzauszug oder fehlende Apostille \u2014 vollst\u00e4ndige Urkunde + Haager Apostille anfordern.", "why": "PIBA und Nativ lehnen Kurzausz\u00fcge ohne vollst\u00e4ndige Elternangaben strikt ab.", "url": "/app/?module=docs&doc=birth&lang=de"}, {"id": "marital", "title": "\ud83d\udc8d Heiratsurkunde / Ledigkeitsbescheinigung (Familienstand)", "defPct": 35, "redAlert": "\ud83d\udea8 Haager Apostille & notarielle Rotband-\u00dcbersetzung fehlen \u2014 30-Tage-M\u00e4ngelr\u00fcge droht.", "why": "Familienstandsurkunden laufen nach 180 Tagen ab und erfordern Original-Apostille + israelische Notar\u00fcbersetzung.", "url": "/app/?module=docs&doc=marital&lang=de"}, {"id": "police", "title": "\ud83d\udee1\ufe0f Nationales / F\u00f6derales F\u00fchrungszeugnis (BZR / FBI / ACRO)", "defPct": 100, "redAlert": "\ud83d\udea8 Strikte 180-Tage-Ablauffrist \u2014 erfordert Bundes-/National-Apostille.", "why": "F\u00fchrungszeugnisse verfallen nach 180 Tagen oder bei erneuter Einreise ins Heimatland.", "url": "/app/?module=docs&doc=police&lang=de"}, {"id": "lineage", "title": "\ud83d\udd4d Judentumsnachweis / Scheidungs- oder Namens\u00e4nderungsurkunden", "defPct": 0, "redAlert": "\ud83d\udea8 Noch nicht hochgeladen \u2014 m\u00fctterlichen Rabbinerbrief oder Scheidungsurteile f\u00fcr KI-Pr\u00fcfung scannen.", "why": "Jede Namensabweichung zwischen Urkunden stoppt die Akte bis zur Vorlage einer apostillierten Bescheinigung.", "url": "/app/?module=docs&doc=lineage&lang=de"}]}, "forms": {"name": "8 Offizielle Hebr\u00e4ische PIBA-PDF-Stempler & Antr\u00e4ge", "unlockBtn": "\ud83d\udd13 Alle 8 Hebr\u00e4ischen PIBA-PDF-Stempler freischalten ($89\u2013$149) \u2192", "unlockUrl": "/de/pricing/?sku=forms_life_149&lang=de", "appUrl": "/app/?module=forms&lang=de", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 Offizielles Hebr\u00e4isches PIBA-Formular (Ash/1 \u2022 Ash/3 \u2022 Ash/6 \u2022 Ash/456)", "defPct": 40, "redAlert": "\ud83d\udea8 Hebr\u00e4ische Pflichtfelder unvollst\u00e4ndig \u2014 PIBA lehnt englische/deutsche oder handschriftliche Formulare ab.", "why": "Auf Deutsch ausf\u00fcllen und das offizielle Regierungs-PDF pixelgenau auf Hebr\u00e4isch drucken.", "url": "/app/?module=forms&form=primary&lang=de"}, {"id": "hesber", "title": "\u270d\ufe0f Formeller Hebr\u00e4ischer Antrag & Erkl\u00e4rungsbrief (Michtav Hesber)", "defPct": 0, "redAlert": "\ud83d\udea8 Formelles hebr\u00e4isches Anschreiben zu Visum-Chronologie oder Va'adat Charigim fehlt.", "why": "Jede Einreichung bei PIBA oder Va'adat Charigim erfordert einen juristisch strukturierten hebr\u00e4ischen Brief.", "url": "/app/?module=forms&form=hesber&lang=de"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f Nespach Alef & Chronologischer 10-Jahres-Sicherheits-CV", "defPct": 0, "redAlert": "\ud83d\udea8 L\u00fcckenlose 10-Jahres-Adress-, Arbeits- und Reisehistorie f\u00fcr Nativ / PIBA fehlt.", "why": "Undokumentierte Zeitr\u00e4ume verz\u00f6gern die Sicherheitsfreigabe bei Nativ.", "url": "/app/?module=forms&form=cv&lang=de"}, {"id": "red_x_guide", "title": "\u274c Rot-X-Unterschriftenf\u00fchrer f\u00fcr den Beh\u00f6rdenschalter", "defPct": 100, "redAlert": "\ud83d\udea8 Unterschreiben Sie niemals zu Hause Erkl\u00e4rungen, die vor dem Beamten unterzeichnet werden m\u00fcssen.", "why": "Unser Rot-X-F\u00fchrer zeigt exakt, wo Sie erst am Schalter vor dem Sachbearbeiter unterschreiben d\u00fcrfen.", "url": "/app/?module=forms&form=guide&lang=de"}]}, "logger": {"name": "Betreuungs-Rabbiner, Madrichat Kallah & 5\u20138 Gemeindebriefe", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f Anerkannten Rabbiner & Madrichat Kallah anfragen ($0 Angebot) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=de", "appUrl": "/app/?module=logger&lang=de", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f Vermittlung eines Anerkannten Betreuungs-Rabbiners (Rav Melaveh)", "defPct": 0, "redAlert": "\ud83d\udea8 Kein vom Rabbinat anerkannter Rabbiner verkn\u00fcpft \u2014 nicht anerkannte Lehrer kosten 12 Monate.", "why": "Beit Din und Va'adat Charigim akzeptieren nur Empfehlungsschreiben registrierter Rabbiner.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=de"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f Schabbat- & Tora-Aktivit\u00e4ts-Logger (12+ Eintr\u00e4ge)", "defPct": 25, "redAlert": "\ud83d\udea8 Zu wenige protokollierte Schabbatot \u2014 Teilnahmen eintragen f\u00fcr hebr\u00e4ische Referenzbriefe.", "why": "Unser Logger speichert Daten und Gastgeber als \u00fcberpr\u00fcfbaren Nachweis f\u00fcr Ihre Rabbinerbriefe.", "url": "/app/?module=logger&tab=log&lang=de"}, {"id": "kallah_cert", "title": "\ud83d\udc8d Zertifizierter Familienreinheitskurs (Madrichat Kallah)", "defPct": 0, "redAlert": "\ud83d\udea8 Pflicht f\u00fcr Giur UND Rabbinats-Hochzeit (auch mit geb\u00fcrtig j\u00fcdischem israelischem Partner).", "why": "Ohne unterzeichnetes Zertifikat einer anerkannten Madrichat Kallah wird kein Mikwe-Termin vergeben.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=de"}, {"id": "host_letters", "title": "\ud83c\udfe0 Empfehlungsbriefe von Gastfamilie, Synagogen-Gabbai & Freunden", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 hebr\u00e4ische Gemeindebriefe aus Ihrem Aktivit\u00e4ts-Log generiert.", "why": "Dayanim verlangen 5\u20138 authentische Briefe \u00fcber Ihre gelebte Schabbat- und Kaschrut-Praxis.", "url": "/app/?module=logger&tab=letters&lang=de"}]}, "songs": {"name": "56 Schabbat-Lieder, Gebete & Brachot (Zwei Riten)", "unlockBtn": "\ud83d\udd13 Alle 56 Schabbat-Lieder, Gebete & KI-Trainer freischalten ($65\u2013$249) \u2192", "unlockUrl": "/de/pricing/?sku=songs_65&lang=de", "appUrl": "/app/?module=songs-prayers&lang=de", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 Freitags-Kiddusch, Hawdala & Schabbat-Semirot (18 Tracks)", "defPct": 11, "redAlert": "\ud83d\udea8 Dayanim lassen Sie Kiddusch live vorsingen \u2014 Stocken f\u00fchrt zu 6 Monaten Zur\u00fcckstellung.", "why": "Trainieren Sie Kiddusch und Tischlieder, um Ihre w\u00f6chentliche Schabbat-Praxis sicher zu belegen.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=de"}, {"id": "daily_brachot", "title": "\ud83c\udf5e T\u00e4gliche Brachot, Ascher Jatzar & Birkat HaMason (20 Tracks)", "defPct": 0, "redAlert": "\ud83d\udea8 Segensspr\u00fcche \u00fcber Speisen und das Tischgebet m\u00fcssen auswendig sitzen.", "why": "Synchronisiertes Karaoke in sefardischer und aschkenasischer Aussprache mit deutscher Lautschrift.", "url": "/app/?module=songs-prayers&cat=brachot&lang=de"}, {"id": "shacharit", "title": "\ud83c\udf05 Morgengebete \u2014 Modeh Ani, Netilat Jadajim & Schema (18 Tracks)", "defPct": 0, "redAlert": "\ud83d\udea8 \u00dcben Sie Schacharit und Amida mit unserem KI-Aussprachetrainer.", "why": "Unsere KI bewertet Ihre hebr\u00e4ische Aussprache und Melodie f\u00fcr maximale Sicherheit vor dem Beit Din.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=de"}]}, "bd": {"name": "700-Fragen Beit-Din-Pr\u00fcfungssimulator (4 Decks)", "unlockBtn": "\ud83d\udd13 Alle 700 Beit-Din-Pr\u00fcfungskarten freischalten ($65\u2013$249) \u2192", "unlockUrl": "/de/pricing/?sku=bd_suite_life_249&lang=de", "appUrl": "/app/?module=beit-din&lang=de", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d Deck 1: Die 200 Kernfragen des Beit Din", "defPct": 10, "redAlert": "\ud83d\udea8 Unter der 85%-Bestehensgrenze \u2014 39 Melachot, Kaschrut und Feiertage wiederholen.", "why": "Deckt alle Standardfragen der staatlichen (Nativ) und privaten Batei Din ab.", "url": "/app/?module=beit-din&deck=core200&lang=de"}, {"id": "bd_curve200", "title": "\u26a1 Deck 2: +200 Fangfragen & Aufrichtigkeitstests der Dayanim", "defPct": 0, "redAlert": "\ud83d\udea8 Bereiten Sie sich auf Stressfragen zu s\u00e4kularen Verwandten und Partner-Observanz vor.", "why": "Die Richter pr\u00fcfen, wie Sie halachische Konflikte im echten Familienalltag l\u00f6sen.", "url": "/app/?module=beit-din&deck=curve200&lang=de"}, {"id": "bd_men150", "title": "\ud83d\udcd8 Deck 3: 150 M\u00e4nner-Fragen (Tefillin, Minjan, Tzitzit & Brit)", "defPct": 0, "redAlert": "\ud83d\udea8 Spezifische Pr\u00fcfungsfragen f\u00fcr m\u00e4nnliche Konvertiten und j\u00fcdische Ehem\u00e4nner.", "why": "Bei Paaren pr\u00fcft das Beit Din auch den Ehemann zu Synagogenbesuch, Tefillin und Kiddusch.", "url": "/app/?module=beit-din&deck=men150&lang=de"}, {"id": "bd_women150", "title": "\ud83d\udcd5 Deck 4: 150 Frauen-Fragen (Taharat HaMischpacha, Mikwe & Challa)", "defPct": 0, "redAlert": "\ud83d\udea8 Kritische 7-reine-Tage-Berechnungen (Nidda) \u2014 h\u00e4ufigster Grund f\u00fcr R\u00fcckstellungen.", "why": "Beherrschen Sie Hefsek Tahara, Kerzenz\u00fcnden und K\u00fcchen-Kaschrut fehlerfrei.", "url": "/app/?module=beit-din&deck=women150&lang=de"}]}, "couples": {"name": "300-Fragen-Paarinterview in Getrennten R\u00e4umen (2 Telefone)", "unlockBtn": "\ud83d\udd13 300-Fragen-Sync f\u00fcr 2 Telefone freischalten ($75\u2013$229) \u2192", "unlockUrl": "/de/pricing/?sku=couples_life_229&lang=de", "appUrl": "/app/?module=couples&lang=de", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 Live-Kopplung von 2 Telefonen (Partner A + Partner B)", "defPct": 0, "redAlert": "\ud83d\udea8 Partner-Telefon noch nicht gekoppelt \u2014 verbinden Sie beide Ger\u00e4te zur Widerspruchserkennung.", "why": "Beim j\u00e4hrlichen StuPro-Interview werden Sie in getrennten R\u00e4umen Wort f\u00fcr Wort abgeglichen.", "url": "/app/?module=couples&tab=pair&lang=de"}, {"id": "cp_daily", "title": "\ud83c\udfe0 Kategorien 1\u20134: Wohnung, Rechnungen & Morgenroutine (120 Fragen)", "defPct": 0, "redAlert": "\ud83d\udea8 Hochrisikozone: Widerspr\u00fcche bei Stromrechnung oder Bettseite f\u00fchren zu 6\u201312 Monaten Sperre.", "why": "Abweichungen bei Alltagsdetails werten Beamte als Hinweis auf eine Scheinehe.", "url": "/app/?module=couples&cat=daily&lang=de"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 Kategorien 5\u20138: Kennenlernen, Schwiegereltern, Feste & Finanzen (100 Fragen)", "defPct": 0, "redAlert": "\ud83d\udea8 Synchronisieren Sie Daten des ersten Elterntreffens, Geschenke und Gemeinschaftskonto.", "why": "Beide Partner antworten in ihrer Muttersprache am eigenen Handy und sehen jede Diskrepanz sofort.", "url": "/app/?module=couples&cat=family&lang=de"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f Kategorien 9\u201310: Zeitgesteuerte 80-Fragen-PIBA-Pr\u00fcfungssimulation", "defPct": 0, "redAlert": "\ud83d\udea8 Absolvieren Sie mindestens eine volle 80-Fragen-Simulation mit >90% \u00dcbereinstimmung.", "why": "Simuliert das 45-min\u00fctige getrennte Verh\u00f6r im Innenministerium unter Echtbedingungen.", "url": "/app/?module=couples&cat=exam80&lang=de"}]}, "decoder": {"name": "30-Tage-Nachforderungsschutz, Nativ-Audit & Rechtshilfe", "unlockBtn": "\ud83d\udd13 PIBA-Brief-Decoder & 30-Tage-Fristverl\u00e4ngerung ($89\u2013$149) \u2192", "unlockUrl": "/de/pricing/?sku=forms_life_149&lang=de", "appUrl": "/app/?module=forms&tab=decoder&lang=de", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d KI-Decoder f\u00fcr Hebr\u00e4ische PIBA-Nachforderungsb\u00f6gen (Daf Drishat Mismachim)", "defPct": 100, "redAlert": "\ud83d\udea8 Hebr\u00e4isches Schreiben am Schalter erhalten? Sofort scannen \u2014 strikte 30-Tage-Frist vor Aktenschlie\u00dfung.", "why": "\u00dcbersetzt hebr\u00e4ische M\u00e4ngellisten der Beamten sofort in klare Handlungsschritte.", "url": "/app/?module=forms&tab=decoder&lang=de"}, {"id": "ext_letter", "title": "\u23f3 Generator f\u00fcr Formelle 30-Tage-Fristverl\u00e4ngerung auf Hebr\u00e4isch", "defPct": 0, "redAlert": "\ud83d\udea8 Verz\u00f6gert sich eine Auslands-Apostille, vor Tag 21 formelle Fristverl\u00e4ngerung einreichen.", "why": "Verhindert die automatische administrative Schlie\u00dfung Ihrer PIBA-Akte.", "url": "/app/?module=forms&tab=extension&lang=de"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f Anwaltsbegleitung zum Termin & Notarielle Rotband-\u00dcbersetzung", "defPct": 0, "redAlert": "\ud83d\udea8 Fr\u00fchere Ablehnung oder komplexer Fall? 0-$-Angebot f\u00fcr pers\u00f6nliche Anwaltsbegleitung anfordern.", "why": "Unsere israelischen Anw\u00e4lte und Notare vertreten Sie direkt am PIBA-Schalter oder Berufungsgericht.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=de"}]}}}, "ru": {"overallReadiness": "\u0416\u0418\u0412\u0410\u042f \u0413\u041e\u0422\u041e\u0412\u041d\u041e\u0421\u0422\u042c \u0414\u041e\u0421\u042c\u0415 (\u0421\u0418\u041d\u0425\u0420\u041e\u041d\u0418\u0417\u0410\u0426\u0418\u042f \u0421 \u0421\u0418\u0421\u0422\u0415\u041c\u041e\u0419)", "lockedBanner": "\ud83d\udd12 \u0416\u0438\u0432\u043e\u0439 \u0442\u0440\u0435\u043a\u0438\u043d\u0433 \u0437\u0430\u043a\u0440\u044b\u0442 \u2014 \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u043d\u0430 \u0441\u0442\u0440\u043e\u043a\u0443 \u0438\u043b\u0438 \u0440\u0430\u0437\u0431\u043b\u043e\u043a\u0438\u0440\u0443\u0439\u0442\u0435 \u043d\u0438\u0436\u0435", "activeBanner": "\ud83d\udfe2 \u041f\u041e\u0428\u0410\u0413\u041e\u0412\u0410\u042f \u0416\u0418\u0412\u0410\u042f \u0414\u0418\u0410\u0413\u041d\u041e\u0421\u0422\u0418\u041a\u0410 \u2022 \u041d\u0410\u0416\u041c\u0418\u0422\u0415 \u041d\u0410 \u0421\u0422\u0420\u041e\u041a\u0423 \u0414\u041b\u042f \u041f\u0420\u041e\u0414\u041e\u041b\u0416\u0415\u041d\u0418\u042f", "whyBtnTitle": "\u0427\u0442\u043e \u0434\u0435\u043b\u0430\u0442\u044c \u0438 \u043f\u043e\u0447\u0435\u043c\u0443 \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a \u044d\u0442\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442", "fixNow": "\u0418\u0441\u043f\u0440\u0430\u0432\u0438\u0442\u044c / \u0414\u0430\u043b\u0435\u0435 \u2192", "viewDone": "100% \u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e \u2713", "freeTry": "\u041f\u0440\u043e\u0431\u043d\u044b\u0439 \u0440\u0435\u0436\u0438\u043c \u2192", "engines": {"docs": {"name": "5 \u041b\u0438\u0447\u043d\u044b\u0445 \u0414\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u043e\u0432, \u0417\u0430\u0433\u0440\u0430\u043d\u043f\u0430\u0441\u043f\u043e\u0440\u0442 \u0438 \u0422\u0430\u0439\u043c\u0435\u0440 180 \u0414\u043d\u0435\u0439 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044f", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0418\u0418-\u0425\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u0438 \u0422\u0430\u0439\u043c\u0435\u0440 180 \u0414\u043d\u0435\u0439 ($89\u2013$149) \u2192", "unlockUrl": "/ru/pricing/?sku=forms_life_149&lang=ru", "appUrl": "/app/?module=docs&lang=ru", "items": [{"id": "passport", "title": "\ud83d\udec2 \u0417\u0430\u0433\u0440\u0430\u043d\u043f\u0430\u0441\u043f\u043e\u0440\u0442 (\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0441\u0440\u043e\u043a\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f 2+ \u0433\u043e\u0434\u0430)", "defPct": 50, "redAlert": "\ud83d\udea8 \u0415\u0441\u043b\u0438 \u043f\u0430\u0441\u043f\u043e\u0440\u0442 \u0438\u0441\u0442\u0435\u043a\u0430\u0435\u0442 \u043c\u0435\u043d\u0435\u0435 \u0447\u0435\u043c \u0447\u0435\u0440\u0435\u0437 6 \u043c\u0435\u0441\u044f\u0446\u0435\u0432 (\u041c\u0412\u0414 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 2+ \u0433\u043e\u0434\u0430 \u0437\u0430\u043f\u0430\u0441\u0430), \u0441\u0440\u043e\u0447\u043d\u043e \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u0435\u0433\u043e.", "why": "\u041c\u0412\u0414 \u043d\u0435 \u0432\u043a\u043b\u0435\u0438\u0432\u0430\u0435\u0442 \u0432\u0438\u0437\u0443 B/1 \u0438\u043b\u0438 A/5 \u0432 \u043f\u0430\u0441\u043f\u043e\u0440\u0442 \u0441 \u0438\u0441\u0442\u0435\u043a\u0430\u044e\u0449\u0438\u043c \u0441\u0440\u043e\u043a\u043e\u043c \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f.", "url": "/app/?module=docs&doc=passport&lang=ru"}, {"id": "birth", "title": "\ud83d\udcdc \u041f\u043e\u043b\u043d\u043e\u0435 \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u043e \u043e \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u0438 (\u0421 \u043f\u043e\u043b\u043d\u044b\u043c\u0438 \u0438\u043c\u0435\u043d\u0430\u043c\u0438 \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u0435\u0439)", "defPct": 100, "redAlert": "\ud83d\udea8 \u041a\u0440\u0430\u0442\u043a\u0430\u044f \u0432\u044b\u043f\u0438\u0441\u043a\u0430 \u0438\u043b\u0438 \u043d\u0435\u0442 \u0448\u0442\u0430\u043c\u043f\u0430 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c \u2014 \u0437\u0430\u043a\u0430\u0436\u0438\u0442\u0435 \u043f\u043e\u043b\u043d\u0443\u044e \u043a\u043e\u043f\u0438\u044e + \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c.", "why": "\u041c\u0412\u0414 \u0438 \u041d\u0430\u0442\u0438\u0432 \u043e\u0442\u043a\u0430\u0437\u044b\u0432\u0430\u044e\u0442 \u043f\u043e \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u0430\u043c \u0431\u0435\u0437 \u0443\u043a\u0430\u0437\u0430\u043d\u0438\u044f \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u0435\u0439 \u0438 \u043e\u0440\u0438\u0433\u0438\u043d\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044f.", "url": "/app/?module=docs&doc=birth&lang=ru"}, {"id": "marital", "title": "\ud83d\udc8d \u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u043e \u043e \u0431\u0440\u0430\u043a\u0435 / \u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u043d\u0435\u0437\u0430\u043c\u0443\u0436\u0435\u0441\u0442\u0432\u0435 (\u0421\u0435\u043c\u0435\u0439\u043d\u043e\u0435 \u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435)", "defPct": 35, "redAlert": "\ud83d\udea8 \u041d\u0435\u0442 \u0448\u0442\u0430\u043c\u043f\u0430 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c \u0438 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u0430 \u0441 \u043a\u0440\u0430\u0441\u043d\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439 \u2014 \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440 \u0432\u044b\u0434\u0430\u0441\u0442 \u043b\u0438\u0441\u0442 \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u0439 \u043d\u0430 30 \u0434\u043d\u0435\u0439.", "why": "\u0421\u043f\u0440\u0430\u0432\u043a\u0438 \u043e \u0441\u0435\u043c\u0435\u0439\u043d\u043e\u043c \u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044e\u0442 180 \u0434\u043d\u0435\u0439 \u0438 \u0442\u0440\u0435\u0431\u0443\u044e\u0442 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c + \u0438\u0437\u0440\u0430\u0438\u043b\u044c\u0441\u043a\u0438\u0439 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0432\u043e\u0434.", "url": "/app/?module=docs&doc=marital&lang=ru"}, {"id": "police", "title": "\ud83d\udee1\ufe0f \u041d\u0430\u0446\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u0430\u044f / \u0424\u0435\u0434\u0435\u0440\u0430\u043b\u044c\u043d\u0430\u044f \u0441\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 (\u041c\u0412\u0414 / \u0424\u0411\u0420 / ACRO)", "defPct": 100, "redAlert": "\ud83d\udea8 \u0416\u0435\u0441\u0442\u043a\u0438\u0439 \u0441\u0440\u043e\u043a 180 \u0434\u043d\u0435\u0439 \u2014 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044f \u043d\u0430\u0446\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439/\u0444\u0435\u0434\u0435\u0440\u0430\u043b\u044c\u043d\u044b\u0439 \u0410\u043f\u043e\u0441\u0442\u0438\u043b\u044c.", "why": "\u0421\u043f\u0440\u0430\u0432\u043a\u0430 \u043e \u043d\u0435\u0441\u0443\u0434\u0438\u043c\u043e\u0441\u0442\u0438 \u0441\u0433\u043e\u0440\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 180 \u0434\u043d\u0435\u0439 \u0438\u043b\u0438 \u043f\u0440\u0438 \u043f\u043e\u0432\u0442\u043e\u0440\u043d\u043e\u043c \u0432\u044a\u0435\u0437\u0434\u0435 \u0432 \u0441\u0442\u0440\u0430\u043d\u0443 \u0432\u044b\u0434\u0430\u0447\u0438.", "url": "/app/?module=docs&doc=police&lang=ru"}, {"id": "lineage", "title": "\ud83d\udd4d \u0414\u043e\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u044c\u0441\u0442\u0432\u043e \u0435\u0432\u0440\u0435\u0439\u0441\u0442\u0432\u0430 / \u0420\u0435\u0448\u0435\u043d\u0438\u044f \u043e \u0440\u0430\u0437\u0432\u043e\u0434\u0435 \u0438 \u0441\u043c\u0435\u043d\u0435 \u0438\u043c\u0435\u043d\u0438", "defPct": 0, "redAlert": "\ud83d\udea8 \u0415\u0449\u0435 \u043d\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043d\u043e \u2014 \u043e\u0442\u0441\u043a\u0430\u043d\u0438\u0440\u0443\u0439\u0442\u0435 \u043f\u0438\u0441\u044c\u043c\u043e \u0440\u0430\u0432\u0432\u0438\u043d\u0430 (\u043c\u0430\u0442\u0435\u0440\u0438\u043d\u0441\u043a\u0430\u044f \u043b\u0438\u043d\u0438\u044f) \u0438\u043b\u0438 \u0430\u043a\u0442\u044b \u043e \u0440\u0430\u0437\u0432\u043e\u0434\u0435 \u0434\u043b\u044f \u0418\u0418-\u0430\u0443\u0434\u0438\u0442\u0430.", "why": "\u0420\u0430\u0441\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0434\u0430\u0436\u0435 \u0432 \u043e\u0434\u043d\u043e\u0439 \u0431\u0443\u043a\u0432\u0435 \u0444\u0430\u043c\u0438\u043b\u0438\u0438 \u0431\u043b\u043e\u043a\u0438\u0440\u0443\u0435\u0442 \u0434\u0435\u043b\u043e \u0434\u043e \u043f\u0440\u0435\u0434\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0439 \u0441\u043f\u0440\u0430\u0432\u043a\u0438.", "url": "/app/?module=docs&doc=lineage&lang=ru"}]}, "forms": {"name": "8 \u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 PDF-\u0428\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a\u043e\u0432 \u041c\u0412\u0414 \u043d\u0430 \u0418\u0432\u0440\u0438\u0442\u0435 \u0438 \u041f\u0435\u0442\u0438\u0446\u0438\u0438", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 8 PDF-\u0428\u0442\u0430\u043c\u043f\u043e\u0432\u0449\u0438\u043a\u043e\u0432 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 ($89\u2013$149) \u2192", "unlockUrl": "/ru/pricing/?sku=forms_life_149&lang=ru", "appUrl": "/app/?module=forms&lang=ru", "items": [{"id": "primary_form", "title": "\ud83d\udcc4 \u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u0430\u044f \u0430\u043d\u043a\u0435\u0442\u0430 \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (\u0410\u0448/1 \u2022 \u0410\u0448/3 \u2022 \u0410\u0448/6 \u2022 \u0410\u0448/456)", "defPct": 40, "redAlert": "\ud83d\udea8 \u041e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u043f\u043e\u043b\u044f \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u043d\u0435 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u044b \u2014 \u041c\u0412\u0414 \u043d\u0435 \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u0435\u0442 \u0430\u043d\u043a\u0435\u0442\u044b \u043d\u0430 \u0440\u0443\u0441\u0441\u043a\u043e\u043c/\u0430\u043d\u0433\u043b\u0438\u0439\u0441\u043a\u043e\u043c \u0438\u043b\u0438 \u043e\u0442 \u0440\u0443\u043a\u0438.", "why": "\u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043d\u0430 \u0440\u0443\u0441\u0441\u043a\u043e\u043c, \u0438 \u043d\u0430\u0448 \u0434\u0432\u0438\u0436\u043e\u043a \u043d\u0430\u043f\u0435\u0447\u0430\u0442\u0430\u0435\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 PDF-\u0431\u043b\u0430\u043d\u043a \u041c\u0412\u0414 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "url": "/app/?module=forms&form=primary&lang=ru"}, {"id": "hesber", "title": "\u270d\ufe0f \u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u0430\u044f \u043f\u0435\u0442\u0438\u0446\u0438\u044f \u0438 \u043f\u0438\u0441\u044c\u043c\u043e-\u043f\u043e\u044f\u0441\u043d\u0435\u043d\u0438\u0435 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 (\u041c\u0438\u0445\u0442\u0430\u0432 \u0425\u0435\u0441\u0431\u0435\u0440)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u044e\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u043f\u0438\u0441\u044c\u043c\u043e \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0441 \u043e\u043f\u0438\u0441\u0430\u043d\u0438\u0435\u043c \u0445\u0440\u043e\u043d\u043e\u043b\u043e\u0433\u0438\u0438 \u0432\u0438\u0437, \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c \u0438\u043b\u0438 \u043e\u0442\u043d\u043e\u0448\u0435\u043d\u0438\u0439.", "why": "\u041a\u0430\u0436\u0434\u0430\u044f \u043f\u043e\u0434\u0430\u0447\u0430 \u0432 \u041c\u0412\u0414 \u0438\u043b\u0438 \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0444\u043e\u0440\u043c\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0433\u043e \u043f\u0438\u0441\u044c\u043c\u0430 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "url": "/app/?module=forms&form=hesber&lang=ru"}, {"id": "security_cv", "title": "\ud83d\udee1\ufe0f \u041d\u0435\u0441\u043f\u0430\u0445 \u0410\u043b\u0435\u0444 \u0438 \u0445\u0440\u043e\u043d\u043e\u043b\u043e\u0433\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0431\u0438\u043e\u0433\u0440\u0430\u0444\u0438\u044f \u0437\u0430 10 \u043b\u0435\u0442 (CV)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041d\u0435 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0430 \u0438\u0441\u0442\u043e\u0440\u0438\u044f \u0430\u0434\u0440\u0435\u0441\u043e\u0432, \u0440\u0430\u0431\u043e\u0442\u044b \u0438 \u043f\u043e\u0435\u0437\u0434\u043e\u043a \u0437\u0430 10 \u043b\u0435\u0442 \u0434\u043b\u044f \u0441\u043f\u0435\u0446\u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438 \u041d\u0430\u0442\u0438\u0432\u0430 / \u041c\u0412\u0414.", "why": "\u041f\u0440\u043e\u0431\u0435\u043b\u044b \u0432 \u0445\u0440\u043e\u043d\u043e\u043b\u043e\u0433\u0438\u0438 \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044e\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443 \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u0438 \u0432 \u041d\u0430\u0442\u0438\u0432\u0435.", "url": "/app/?module=forms&form=cv&lang=ru"}, {"id": "red_x_guide", "title": "\u274c \u0413\u0438\u0434 \u043f\u043e \u043f\u043e\u0434\u043f\u0438\u0441\u044f\u043c \u0441 \u041a\u0440\u0430\u0441\u043d\u044b\u043c X \u0434\u043b\u044f \u043e\u043a\u043d\u0430 \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u0430", "defPct": 100, "redAlert": "\ud83d\udea8 \u041d\u0438\u043a\u043e\u0433\u0434\u0430 \u043d\u0435 \u043f\u043e\u0434\u043f\u0438\u0441\u044b\u0432\u0430\u0439\u0442\u0435 \u0434\u043e\u043c\u0430 \u0434\u0435\u043a\u043b\u0430\u0440\u0430\u0446\u0438\u0438, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u043f\u043e\u0434\u043f\u0438\u0441\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u0441\u0442\u0440\u043e\u0433\u043e \u0432 \u043f\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0438 \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0430.", "why": "\u041d\u0430\u0448 \u0433\u0438\u0434 \u0441 \u041a\u0440\u0430\u0441\u043d\u044b\u043c X \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442, \u0433\u0434\u0435 \u0440\u0430\u0441\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f \u0437\u0430\u0440\u0430\u043d\u0435\u0435, \u0430 \u0433\u0434\u0435 \u2014 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u0435\u0440\u0435\u0434 \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u043e\u043c \u041c\u0412\u0414.", "url": "/app/?module=forms&form=guide&lang=ru"}]}, "logger": {"name": "\u0420\u0430\u0432\u0432\u0438\u043d-\u041a\u0443\u0440\u0430\u0442\u043e\u0440, \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 \u0438 5\u20138 \u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u041f\u0438\u0441\u0435\u043c", "unlockBtn": "\ud83d\udc68\u200d\u2696\ufe0f \u0417\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0420\u0430\u0432\u0432\u0438\u043d\u0430 \u0438 \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430 ($0 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u2192", "unlockUrl": "/concierge-booking/?sku=concierge_couple_499&lang=ru", "appUrl": "/app/?module=logger&lang=ru", "items": [{"id": "rabbi_match", "title": "\ud83d\udc68\u200d\u2696\ufe0f \u041f\u0440\u0438\u043a\u0440\u0435\u043f\u043b\u0435\u043d\u0438\u0435 \u043a \u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u043c\u0443 \u0420\u0430\u0432\u0432\u0438\u043d\u0443-\u043a\u0443\u0440\u0430\u0442\u043e\u0440\u0443 (\u0420\u0430\u0432 \u041c\u0435\u043b\u0430\u0432\u0435)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u044b\u0439 \u0440\u0430\u0432\u0432\u0438\u043d \u0435\u0449\u0435 \u043d\u0435 \u043f\u0440\u0438\u043a\u0440\u0435\u043f\u043b\u0435\u043d \u2014 \u0443\u0447\u0435\u0431\u0430 \u0443 \u043d\u0435\u043f\u0440\u0438\u0437\u043d\u0430\u043d\u043d\u043e\u0433\u043e \u0443\u0447\u0438\u0442\u0435\u043b\u044f \u0432\u0435\u0434\u0435\u0442 \u043a \u043f\u043e\u0442\u0435\u0440\u0435 12 \u043c\u0435\u0441\u044f\u0446\u0435\u0432.", "why": "\u0411\u0435\u0439\u0442-\u0414\u0438\u043d \u0438 \u0412\u0430\u0430\u0434\u0430\u0442 \u0425\u0430\u0440\u0438\u0433\u0438\u043c \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0442 \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u043f\u0438\u0441\u044c\u043c\u0430 \u0442\u043e\u043b\u044c\u043a\u043e \u043e\u0442 \u0440\u0430\u0432\u0432\u0438\u043d\u043e\u0432 \u0438\u0437 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0440\u0435\u0435\u0441\u0442\u0440\u0430.", "url": "/concierge-booking/?sku=concierge_rabbi_349&lang=ru"}, {"id": "shabbat_log", "title": "\ud83d\udd6f\ufe0f \u0416\u0443\u0440\u043d\u0430\u043b \u0428\u0430\u0431\u0431\u0430\u0442\u043e\u0432 \u0438 \u0443\u0440\u043e\u043a\u043e\u0432 \u0422\u043e\u0440\u044b (12+ \u0437\u0430\u043f\u0438\u0441\u0435\u0439)", "defPct": 25, "redAlert": "\ud83d\udea8 \u041c\u0430\u043b\u043e \u0437\u0430\u043f\u0438\u0441\u0435\u0439 \u2014 \u0444\u0438\u043a\u0441\u0438\u0440\u0443\u0439\u0442\u0435 \u0428\u0430\u0431\u0431\u0430\u0442\u044b \u0438 \u0443\u0440\u043e\u043a\u0438 \u0434\u043b\u044f \u0433\u0435\u043d\u0435\u0440\u0430\u0446\u0438\u0438 \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043f\u0438\u0441\u0435\u043c \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435.", "why": "\u041d\u0430\u0448 \u0436\u0443\u0440\u043d\u0430\u043b \u0444\u0438\u043a\u0441\u0438\u0440\u0443\u0435\u0442 \u0434\u0430\u0442\u044b \u0438 \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0449\u0438\u0435 \u0441\u0435\u043c\u044c\u0438 \u0434\u043b\u044f \u0441\u043e\u0437\u0434\u0430\u043d\u0438\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c\u044b\u0445 \u043f\u0438\u0441\u0435\u043c \u0432 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d.", "url": "/app/?module=logger&tab=log&lang=ru"}, {"id": "kallah_cert", "title": "\ud83d\udc8d \u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u043a\u0443\u0440\u0441\u0430 \u0447\u0438\u0441\u0442\u043e\u0442\u044b \u0441\u0435\u043c\u044c\u0438 (\u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e \u0438 \u0434\u043b\u044f \u0433\u0438\u044e\u0440\u0430, \u0418 \u0434\u043b\u044f \u0445\u0443\u043f\u044b \u0432 \u0420\u0430\u0432\u0432\u0438\u043d\u0430\u0442\u0435 (\u0434\u0430\u0436\u0435 \u0435\u0441\u043b\u0438 \u0441\u0443\u043f\u0440\u0443\u0433 \u2014 \u0438\u0437\u0440\u0430\u0438\u043b\u044c\u0442\u044f\u043d\u0438\u043d \u0438 \u0435\u0432\u0440\u0435\u0439 \u043f\u043e \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044e).", "why": "\u0421\u0443\u0434 \u043d\u0435 \u043d\u0430\u0437\u043d\u0430\u0447\u0438\u0442 \u0434\u0430\u0442\u0443 \u043c\u0438\u043a\u0432\u044b \u0431\u0435\u0437 \u043f\u043e\u0434\u043f\u0438\u0441\u0430\u043d\u043d\u043e\u0439 \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u044b \u043e\u0442 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0439 \u041c\u0430\u0434\u0440\u0438\u0445\u0430\u0442 \u041a\u0430\u043b\u0430.", "url": "/concierge-booking/?sku=concierge_kallah_249&lang=ru"}, {"id": "host_letters", "title": "\ud83c\udfe0 \u041f\u0438\u0441\u044c\u043c\u0430-\u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0438 \u043e\u0442 \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0449\u0435\u0439 \u0441\u0435\u043c\u044c\u0438, \u0433\u0430\u0431\u0430\u044f \u0441\u0438\u043d\u0430\u0433\u043e\u0433\u0438 \u0438 \u0434\u0440\u0443\u0437\u0435\u0439", "defPct": 0, "redAlert": "\ud83d\udea8 0 / 3 \u043e\u0431\u0449\u0438\u043d\u043d\u044b\u0445 \u043f\u0438\u0441\u0435\u043c \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0441\u0433\u0435\u043d\u0435\u0440\u0438\u0440\u043e\u0432\u0430\u043d\u043e \u0438\u0437 \u0432\u0430\u0448\u0435\u0433\u043e \u0436\u0443\u0440\u043d\u0430\u043b\u0430 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438.", "why": "\u0421\u0443\u0434\u044c\u0438 \u0442\u0440\u0435\u0431\u0443\u044e\u0442 5\u20138 \u0436\u0438\u0432\u044b\u0445 \u043f\u0438\u0441\u0435\u043c, \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u044e\u0449\u0438\u0445 \u0441\u043e\u0431\u043b\u044e\u0434\u0435\u043d\u0438\u0435 \u0428\u0430\u0431\u0431\u0430\u0442\u0430 \u0438 \u043a\u0430\u0448\u0440\u0443\u0442\u0430 \u0432 \u043e\u0431\u0449\u0438\u043d\u0435.", "url": "/app/?module=logger&tab=letters&lang=ru"}]}, "songs": {"name": "56 \u041f\u0435\u0441\u0435\u043d \u0428\u0430\u0431\u0431\u0430\u0442\u0430, \u041c\u043e\u043b\u0438\u0442\u0432\u044b \u0438 \u0411\u043b\u0430\u0433\u043e\u0441\u043b\u043e\u0432\u0435\u043d\u0438\u044f (\u0414\u0432\u0430 \u041d\u0443\u0441\u0430\u0445\u0430)", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 56 \u041f\u0435\u0441\u0435\u043d, \u041c\u043e\u043b\u0438\u0442\u0432 \u0438 \u0418\u0418-\u0422\u0440\u0435\u043d\u0430\u0436\u0435\u0440 ($65\u2013$249) \u2192", "unlockUrl": "/ru/pricing/?sku=songs_65&lang=ru", "appUrl": "/app/?module=songs-prayers&lang=ru", "items": [{"id": "shabbat_songs", "title": "\ud83c\udf77 \u041f\u044f\u0442\u043d\u0438\u0447\u043d\u044b\u0439 \u041a\u0438\u0434\u0443\u0448, \u0410\u0432\u0434\u0430\u043b\u0430 \u0438 \u0417\u0435\u043c\u0438\u0440\u043e\u0442 \u0428\u0430\u0431\u0431\u0430\u0442\u0430 (18 \u0430\u0443\u0434\u0438\u043e\u0434\u043e\u0440\u043e\u0436\u0435\u043a)", "defPct": 11, "redAlert": "\ud83d\udea8 \u0421\u0443\u0434\u044c\u0438 \u043f\u0440\u043e\u0441\u044f\u0442 \u0441\u043f\u0435\u0442\u044c \u041a\u0438\u0434\u0443\u0448 \u0432\u0441\u043b\u0443\u0445 \u043f\u0440\u044f\u043c\u043e \u043d\u0430 \u0437\u0430\u0441\u0435\u0434\u0430\u043d\u0438\u0438 \u2014 \u0437\u0430\u043c\u0438\u043d\u043a\u0430 \u0433\u0440\u043e\u0437\u0438\u0442 \u043e\u0442\u0441\u0440\u043e\u0447\u043a\u043e\u0439 \u043d\u0430 6 \u043c\u0435\u0441\u044f\u0446\u0435\u0432.", "why": "\u041e\u0442\u0440\u0430\u0431\u043e\u0442\u0430\u0439\u0442\u0435 \u043f\u0435\u043d\u0438\u0435 \u041a\u0438\u0434\u0443\u0448\u0430 \u0438 \u0441\u0443\u0431\u0431\u043e\u0442\u043d\u0438\u0445 \u043f\u0435\u0441\u0435\u043d, \u0447\u0442\u043e\u0431\u044b \u0443\u0432\u0435\u0440\u0435\u043d\u043d\u043e \u0441\u0434\u0430\u0442\u044c \u0443\u0441\u0442\u043d\u044b\u0439 \u044d\u043a\u0437\u0430\u043c\u0435\u043d.", "url": "/app/?module=songs-prayers&cat=shabbat&lang=ru"}, {"id": "daily_brachot", "title": "\ud83c\udf5e \u0415\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u044b\u0435 \u0431\u043b\u0430\u0433\u043e\u0441\u043b\u043e\u0432\u0435\u043d\u0438\u044f (\u0411\u0440\u0430\u0445\u043e\u0442), \u0410\u0448\u0435\u0440 \u042f\u0446\u0430\u0440 \u0438 \u0411\u0438\u0440\u043a\u0430\u0442 \u0445\u0430-\u041c\u0430\u0437\u043e\u043d (20 \u0434\u043e\u0440\u043e\u0436\u0435\u043a)", "defPct": 0, "redAlert": "\ud83d\udea8 \u0411\u043b\u0430\u0433\u043e\u0441\u043b\u043e\u0432\u0435\u043d\u0438\u044f \u043d\u0430 \u0435\u0434\u0443 \u0438 \u043f\u043e\u0441\u043b\u0435 \u0442\u0440\u0430\u043f\u0435\u0437\u044b \u043d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c\u043e \u0437\u043d\u0430\u0442\u044c \u043d\u0430\u0438\u0437\u0443\u0441\u0442\u044c.", "why": "\u041a\u0430\u0440\u0430\u043e\u043a\u0435-\u0442\u0440\u0435\u043d\u0430\u0436\u0435\u0440 \u0432 \u0441\u0435\u0444\u0430\u0440\u0434\u0441\u043a\u043e\u043c \u0438 \u0430\u0448\u043a\u0435\u043d\u0430\u0437\u0441\u043a\u043e\u043c \u043f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u0438 \u0441 \u0440\u0443\u0441\u0441\u043a\u043e\u0439 \u0442\u0440\u0430\u043d\u0441\u043b\u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0435\u0439.", "url": "/app/?module=songs-prayers&cat=brachot&lang=ru"}, {"id": "shacharit", "title": "\ud83c\udf05 \u0423\u0442\u0440\u0435\u043d\u043d\u0438\u0435 \u043c\u043e\u043b\u0438\u0442\u0432\u044b \u2014 \u041c\u043e\u0434\u0435 \u0410\u043d\u0438, \u041d\u0435\u0442\u0438\u043b\u0430\u0442 \u042f\u0434\u0430\u0438\u043c \u0438 \u0428\u043c\u0430 (18 \u0434\u043e\u0440\u043e\u0436\u0435\u043a)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041e\u0442\u0440\u0430\u0431\u043e\u0442\u0430\u0439\u0442\u0435 \u043c\u043e\u043b\u0438\u0442\u0432\u0443 \u0428\u0430\u0445\u0430\u0440\u0438\u0442 \u0438 \u0410\u043c\u0438\u0434\u0443 \u0441 \u043d\u0430\u0448\u0438\u043c \u0418\u0418-\u0430\u043d\u0430\u043b\u0438\u0437\u0430\u0442\u043e\u0440\u043e\u043c \u043f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u044f.", "why": "\u0418\u0418 \u043e\u0446\u0435\u043d\u0438\u0432\u0430\u0435\u0442 \u0432\u0430\u0448\u0435 \u043f\u0440\u043e\u0438\u0437\u043d\u043e\u0448\u0435\u043d\u0438\u0435 \u0438 \u043c\u0435\u043b\u043e\u0434\u0438\u043a\u0443, \u0447\u0442\u043e\u0431\u044b \u0432\u044b \u043d\u0435 \u0440\u0430\u0441\u0442\u0435\u0440\u044f\u043b\u0438\u0441\u044c \u043f\u0435\u0440\u0435\u0434 \u0441\u0443\u0434\u044c\u044f\u043c\u0438.", "url": "/app/?module=songs-prayers&cat=shacharit&lang=ru"}]}, "bd": {"name": "\u0423\u0441\u0442\u043d\u044b\u0439 \u0421\u0438\u043c\u0443\u043b\u044f\u0442\u043e\u0440 700 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0421\u0443\u0434\u0430 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d (4 \u041a\u043e\u043b\u043e\u0434\u044b)", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0432\u0441\u0435 700 \u041a\u0430\u0440\u0442\u043e\u0447\u0435\u043a \u0421\u0443\u0434\u0430 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d ($65\u2013$249) \u2192", "unlockUrl": "/ru/pricing/?sku=bd_suite_life_249&lang=ru", "appUrl": "/app/?module=beit-din&lang=ru", "items": [{"id": "bd_core200", "title": "\ud83d\udd4d \u041a\u043e\u043b\u043e\u0434\u0430 1: 200 \u0411\u0430\u0437\u043e\u0432\u044b\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0441\u0443\u0434\u0430 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d", "defPct": 10, "redAlert": "\ud83d\udea8 \u041d\u0438\u0436\u0435 \u043f\u043e\u0440\u043e\u0433\u0430 \u0441\u0434\u0430\u0447\u0438 85% \u2014 \u043f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0435 39 \u0440\u0430\u0431\u043e\u0442 \u0428\u0430\u0431\u0431\u0430\u0442\u0430, \u0437\u0430\u043a\u043e\u043d\u044b \u043a\u0430\u0448\u0440\u0443\u0442\u0430 \u0438 \u043f\u0440\u0430\u0437\u0434\u043d\u0438\u043a\u0438.", "why": "\u041e\u0445\u0432\u0430\u0442\u044b\u0432\u0430\u0435\u0442 \u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u043a\u0430\u0436\u0434\u043e\u0433\u043e \u0433\u043e\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0433\u043e (\u041d\u0430\u0442\u0438\u0432) \u0438 \u0447\u0430\u0441\u0442\u043d\u043e\u0433\u043e \u0411\u0435\u0439\u0442-\u0414\u0438\u043d\u0430.", "url": "/app/?module=beit-din&deck=core200&lang=ru"}, {"id": "bd_curve200", "title": "\u26a1 \u041a\u043e\u043b\u043e\u0434\u0430 2: +200 \u041a\u0430\u0432\u0435\u0440\u0437\u043d\u044b\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u043e\u043a \u0438\u0441\u043a\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u0438", "defPct": 0, "redAlert": "\ud83d\udea8 \u041f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u044c\u0442\u0435\u0441\u044c \u043a \u0441\u0442\u0440\u0435\u0441\u0441-\u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u043e \u0441\u0432\u0435\u0442\u0441\u043a\u0438\u0445 \u0440\u043e\u0434\u0441\u0442\u0432\u0435\u043d\u043d\u0438\u043a\u0430\u0445 \u0438 \u0443\u0440\u043e\u0432\u043d\u0435 \u0441\u043e\u0431\u043b\u044e\u0434\u0435\u043d\u0438\u044f \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430.", "why": "\u0421\u0443\u0434\u044c\u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u044e\u0442, \u043a\u0430\u043a \u0432\u044b \u0440\u0435\u0448\u0430\u0435\u0442\u0435 \u0433\u0430\u043b\u0430\u0445\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043a\u043e\u043d\u0444\u043b\u0438\u043a\u0442\u044b \u0432 \u0440\u0435\u0430\u043b\u044c\u043d\u043e\u0439 \u0441\u0435\u043c\u0435\u0439\u043d\u043e\u0439 \u0436\u0438\u0437\u043d\u0438.", "url": "/app/?module=beit-din&deck=curve200&lang=ru"}, {"id": "bd_men150", "title": "\ud83d\udcd8 \u041a\u043e\u043b\u043e\u0434\u0430 3: 150 \u041c\u0443\u0436\u0441\u043a\u0438\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 (\u0422\u0444\u0438\u043b\u0438\u043d, \u041c\u0438\u043d\u044c\u044f\u043d, \u0426\u0438\u0446\u0438\u0442 \u0438 \u0411\u0440\u0438\u0442)", "defPct": 0, "redAlert": "\ud83d\udea8 \u0421\u043f\u0435\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u0434\u043b\u044f \u043c\u0443\u0436\u0447\u0438\u043d-\u0433\u0438\u0439\u043e\u0440\u0438\u043c \u0438 \u043c\u0443\u0436\u0435\u0439-\u0435\u0432\u0440\u0435\u0435\u0432, \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0430\u044e\u0449\u0438\u0445 \u0436\u0435\u043d\u0443.", "why": "\u0412 \u043f\u0430\u0440\u0430\u0445 \u0411\u0435\u0439\u0442-\u0414\u0438\u043d \u043b\u0438\u0447\u043d\u043e \u043e\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u043c\u0443\u0436\u0430 \u043e \u043f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u0438 \u0441\u0438\u043d\u0430\u0433\u043e\u0433\u0438, \u0442\u0444\u0438\u043b\u0438\u043d\u0435 \u0438 \u041a\u0438\u0434\u0443\u0448\u0435.", "url": "/app/?module=beit-din&deck=men150&lang=ru"}, {"id": "bd_women150", "title": "\ud83d\udcd5 \u041a\u043e\u043b\u043e\u0434\u0430 4: 150 \u0416\u0435\u043d\u0441\u043a\u0438\u0445 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 (\u0427\u0438\u0441\u0442\u043e\u0442\u0430 \u0441\u0435\u043c\u044c\u0438, \u041c\u0438\u043a\u0432\u0430 \u0438 \u0425\u0430\u043b\u0430)", "defPct": 0, "redAlert": "\ud83d\udea8 \u041a\u0440\u0438\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u0440\u0430\u0441\u0447\u0435\u0442\u044b 7 \u0447\u0438\u0441\u0442\u044b\u0445 \u0434\u043d\u0435\u0439 (\u041d\u0438\u0434\u0430) \u2014 \u043e\u0448\u0438\u0431\u043a\u0430 \u21161, \u0438\u0437-\u0437\u0430 \u043a\u043e\u0442\u043e\u0440\u043e\u0439 \u043e\u0442\u043a\u043b\u0430\u0434\u044b\u0432\u0430\u044e\u0442 \u0433\u0438\u044e\u0440.", "why": "\u0411\u0435\u0437\u0443\u043f\u0440\u0435\u0447\u043d\u043e \u043e\u0441\u0432\u043e\u0439\u0442\u0435 \u0440\u0430\u0441\u0447\u0435\u0442\u044b \u042d\u0444\u0441\u0435\u043a \u0422\u0430\u0430\u0440\u0430, \u0437\u0430\u0436\u0438\u0433\u0430\u043d\u0438\u0435 \u0441\u0432\u0435\u0447\u0435\u0439 \u0438 \u043a\u0430\u0448\u0440\u0443\u0442 \u043a\u0443\u0445\u043d\u0438.", "url": "/app/?module=beit-din&deck=women150&lang=ru"}]}, "couples": {"name": "\u041f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u044b\u0439 \u0414\u043e\u043f\u0440\u043e\u0441 \u041f\u0430\u0440 \u0438\u0437 300 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0432 \u0420\u0430\u0437\u043d\u044b\u0445 \u041a\u043e\u043c\u043d\u0430\u0442\u0430\u0445 (2 \u0422\u0435\u043b\u0435\u0444\u043e\u043d\u0430)", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0430\u0446\u0438\u044e 300 \u0412\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043d\u0430 2 \u0422\u0435\u043b\u0435\u0444\u043e\u043d\u0430 ($75\u2013$229) \u2192", "unlockUrl": "/ru/pricing/?sku=couples_life_229&lang=ru", "appUrl": "/app/?module=couples&lang=ru", "items": [{"id": "cp_pair", "title": "\ud83d\udcf1 \u0416\u0438\u0432\u043e\u0435 \u0441\u043e\u043f\u0440\u044f\u0436\u0435\u043d\u0438\u0435 2 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u043e\u0432 (\u041f\u0430\u0440\u0442\u043d\u0435\u0440 \u0410 + \u041f\u0430\u0440\u0442\u043d\u0435\u0440 \u0411)", "defPct": 0, "redAlert": "\ud83d\udea8 \u0422\u0435\u043b\u0435\u0444\u043e\u043d \u043f\u0430\u0440\u0442\u043d\u0435\u0440\u0430 \u043d\u0435 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d \u2014 \u0441\u0432\u044f\u0436\u0438\u0442\u0435 \u043e\u0431\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430 \u0434\u043b\u044f \u0432\u044b\u044f\u0432\u043b\u0435\u043d\u0438\u044f \u043f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u0439.", "why": "\u041d\u0430 \u0435\u0436\u0435\u0433\u043e\u0434\u043d\u043e\u043c \u0438\u043d\u0442\u0435\u0440\u0432\u044c\u044e \u0421\u0422\u0423\u041f\u0420\u041e \u0447\u0438\u043d\u043e\u0432\u043d\u0438\u043a\u0438 \u0440\u0430\u0437\u0432\u043e\u0434\u044f\u0442 \u0432\u0430\u0441 \u043f\u043e \u0440\u0430\u0437\u043d\u044b\u043c \u043a\u0430\u0431\u0438\u043d\u0435\u0442\u0430\u043c \u0438 \u0441\u0432\u0435\u0440\u044f\u044e\u0442 \u043e\u0442\u0432\u0435\u0442\u044b.", "url": "/app/?module=couples&tab=pair&lang=ru"}, {"id": "cp_daily", "title": "\ud83c\udfe0 \u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438 1\u20134: \u041f\u043b\u0430\u043d\u0438\u0440\u043e\u0432\u043a\u0430 \u043a\u0432\u0430\u0440\u0442\u0438\u0440\u044b, \u0441\u0447\u0435\u0442\u0430 \u0438 \u0443\u0442\u0440\u043e (120 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432)", "defPct": 0, "redAlert": "\ud83d\udea8 \u0417\u043e\u043d\u0430 \u0432\u044b\u0441\u043e\u043a\u043e\u0433\u043e \u0440\u0438\u0441\u043a\u0430: \u043f\u0440\u043e\u0442\u0438\u0432\u043e\u0440\u0435\u0447\u0438\u0435 \u043e \u0442\u043e\u043c, \u043a\u0442\u043e \u043f\u043b\u0430\u0442\u0438\u0442 \u0437\u0430 \u0441\u0432\u0435\u0442 \u0438\u043b\u0438 \u043d\u0430 \u043a\u0430\u043a\u043e\u0439 \u0441\u0442\u043e\u0440\u043e\u043d\u0435 \u0441\u043f\u0438\u0442, \u0437\u0430\u043c\u043e\u0440\u0430\u0436\u0438\u0432\u0430\u0435\u0442 \u0432\u0438\u0437\u0443 \u043d\u0430 6\u201312 \u043c\u0435\u0441\u044f\u0446\u0435\u0432.", "why": "\u0411\u044b\u0442\u043e\u0432\u044b\u0435 \u0440\u0430\u0441\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u044f \u0442\u0440\u0430\u043a\u0442\u0443\u044e\u0442\u0441\u044f \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u0430\u043c\u0438 \u043a\u0430\u043a \u043f\u0440\u0438\u0437\u043d\u0430\u043a \u0444\u0438\u043a\u0442\u0438\u0432\u043d\u043e\u0433\u043e \u0431\u0440\u0430\u043a\u0430.", "url": "/app/?module=couples&cat=daily&lang=ru"}, {"id": "cp_family", "title": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67 \u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438 5\u20138: \u0417\u043d\u0430\u043a\u043e\u043c\u0441\u0442\u0432\u043e, \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u0438, \u043f\u0440\u0430\u0437\u0434\u043d\u0438\u043a\u0438 \u0438 \u0431\u044e\u0434\u0436\u0435\u0442 (100 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432)", "defPct": 0, "redAlert": "\ud83d\udea8 \u0421\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u0439\u0442\u0435 \u0434\u0430\u0442\u044b \u0437\u043d\u0430\u043a\u043e\u043c\u0441\u0442\u0432\u0430 \u0441 \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044f\u043c\u0438, \u043f\u043e\u0434\u0430\u0440\u043a\u0438 \u0438 \u043e\u0431\u0449\u0438\u0439 \u0431\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0438\u0439 \u0441\u0447\u0435\u0442.", "why": "\u041a\u0430\u0436\u0434\u044b\u0439 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043d\u0430 \u0440\u043e\u0434\u043d\u043e\u043c \u044f\u0437\u044b\u043a\u0435 \u0441\u043e \u0441\u0432\u043e\u0435\u0433\u043e \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430 \u0438 \u0441\u0440\u0430\u0437\u0443 \u0432\u0438\u0434\u0438\u0442 \u0440\u0430\u0441\u0445\u043e\u0436\u0434\u0435\u043d\u0438\u044f.", "url": "/app/?module=couples&cat=family&lang=ru"}, {"id": "cp_exam80", "title": "\u23f1\ufe0f \u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438 9\u201310: \u042d\u043a\u0437\u0430\u043c\u0435\u043d\u0430\u0446\u0438\u043e\u043d\u043d\u044b\u0439 \u0441\u0438\u043c\u0443\u043b\u044f\u0442\u043e\u0440 \u041c\u0412\u0414 \u043d\u0430 80 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u043f\u043e \u0442\u0430\u0439\u043c\u0435\u0440\u0443", "defPct": 0, "redAlert": "\ud83d\udea8 \u041f\u0440\u043e\u0439\u0434\u0438\u0442\u0435 \u043c\u0438\u043d\u0438\u043c\u0443\u043c \u043e\u0434\u0438\u043d \u043f\u043e\u043b\u043d\u044b\u0439 \u043f\u0440\u043e\u0431\u043d\u044b\u0439 \u0434\u043e\u043f\u0440\u043e\u0441 \u0438\u0437 80 \u0432\u043e\u043f\u0440\u043e\u0441\u043e\u0432 \u0441 \u0441\u043e\u0432\u043f\u0430\u0434\u0435\u043d\u0438\u0435\u043c >90%.", "why": "\u0422\u043e\u0447\u043d\u043e \u043c\u043e\u0434\u0435\u043b\u0438\u0440\u0443\u0435\u0442 45-\u043c\u0438\u043d\u0443\u0442\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043d\u044b\u0439 \u0434\u043e\u043f\u0440\u043e\u0441 \u0432 \u0440\u0430\u0437\u043d\u044b\u0445 \u043a\u0430\u0431\u0438\u043d\u0435\u0442\u0430\u0445 \u041c\u0412\u0414.", "url": "/app/?module=couples&cat=exam80&lang=ru"}]}, "decoder": {"name": "\u0417\u0430\u0449\u0438\u0442\u0430 30 \u0414\u043d\u0435\u0439 \u043f\u043e \u041b\u0438\u0441\u0442\u0430\u043c \u0422\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u0439 \u041c\u0412\u0414, \u041d\u0430\u0442\u0438\u0432 \u0438 \u0410\u0434\u0432\u043e\u043a\u0430\u0442", "unlockBtn": "\ud83d\udd13 \u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0414\u0435\u043a\u043e\u0434\u0435\u0440 \u041f\u0438\u0441\u0435\u043c \u041c\u0412\u0414 \u0438 \u041f\u0440\u043e\u0434\u043b\u0435\u043d\u0438\u0435 \u043d\u0430 30 \u0414\u043d\u0435\u0439 ($89\u2013$149) \u2192", "unlockUrl": "/ru/pricing/?sku=forms_life_149&lang=ru", "appUrl": "/app/?module=forms&tab=decoder&lang=ru", "items": [{"id": "clerk_decoder", "title": "\ud83d\udd0d \u0418\u0418-\u0414\u0435\u043a\u043e\u0434\u0435\u0440 \u043b\u0438\u0441\u0442\u0430 \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u0439 \u0438\u043d\u0441\u043f\u0435\u043a\u0442\u043e\u0440\u0430 \u041c\u0412\u0414 (\u0414\u0430\u0444 \u0414\u0440\u0438\u0448\u0430\u0442 \u041c\u0438\u0441\u043c\u0430\u0445\u0438\u043c)", "defPct": 100, "redAlert": "\ud83d\udea8 \u041f\u043e\u043b\u0443\u0447\u0438\u043b\u0438 \u043b\u0438\u0441\u0442 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0443 \u043e\u043a\u043e\u0448\u043a\u0430? \u0421\u0440\u043e\u0447\u043d\u043e \u043e\u0442\u0441\u043a\u0430\u043d\u0438\u0440\u0443\u0439\u0442\u0435 \u2014 \u0443 \u0432\u0430\u0441 \u0441\u0442\u0440\u043e\u0433\u043e 30 \u0434\u043d\u0435\u0439 \u0434\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u0438\u044f \u0434\u0435\u043b\u0430.", "why": "\u041c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u043e \u043f\u0435\u0440\u0435\u0432\u043e\u0434\u0438\u0442 \u0440\u0443\u043a\u043e\u043f\u0438\u0441\u043d\u044b\u0435 \u0438 \u043f\u0435\u0447\u0430\u0442\u043d\u044b\u0435 \u0442\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u044f \u041c\u0412\u0414 \u0432 \u0447\u0435\u0442\u043a\u0438\u0439 \u043f\u043b\u0430\u043d \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439.", "url": "/app/?module=forms&tab=decoder&lang=ru"}, {"id": "ext_letter", "title": "\u23f3 \u0413\u0435\u043d\u0435\u0440\u0430\u0442\u043e\u0440 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0437\u0430\u043f\u0440\u043e\u0441\u0430 \u043d\u0430 \u043f\u0440\u043e\u0434\u043b\u0435\u043d\u0438\u0435 \u0441\u0440\u043e\u043a\u0430 \u043d\u0430 30 \u0434\u043d\u0435\u0439", "defPct": 0, "redAlert": "\ud83d\udea8 \u0415\u0441\u043b\u0438 \u0430\u043f\u043e\u0441\u0442\u0438\u043b\u044c \u0438\u0437-\u0437\u0430 \u0440\u0443\u0431\u0435\u0436\u0430 \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044f, \u043f\u043e\u0434\u0430\u0439\u0442\u0435 \u0437\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u0438\u0432\u0440\u0438\u0442\u0435 \u0434\u043e 21-\u0433\u043e \u0434\u043d\u044f.", "why": "\u0411\u043b\u043e\u043a\u0438\u0440\u0443\u0435\u0442 \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u0438\u0432\u043d\u043e\u0435 \u0437\u0430\u043a\u0440\u044b\u0442\u0438\u0435 \u0432\u0430\u0448\u0435\u0433\u043e \u0434\u0435\u043b\u0430 \u0432 \u041c\u0412\u0414.", "url": "/app/?module=forms&tab=extension&lang=ru"}, {"id": "lawyer_escort", "title": "\u2696\ufe0f \u0421\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u0430 \u0432 \u041c\u0412\u0414 \u0438 \u043d\u043e\u0442\u0430\u0440\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0432\u043e\u0434 \u0441 \u043a\u0440\u0430\u0441\u043d\u043e\u0439 \u043b\u0435\u043d\u0442\u043e\u0439", "defPct": 0, "redAlert": "\ud83d\udea8 \u0411\u044b\u043b \u043e\u0442\u043a\u0430\u0437 \u0438\u043b\u0438 \u0441\u043b\u043e\u0436\u043d\u044b\u0439 \u043a\u0435\u0439\u0441? \u0417\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0435\u0442 ($0 \u0441\u0435\u0433\u043e\u0434\u043d\u044f) \u043d\u0430 \u043b\u0438\u0447\u043d\u043e\u0435 \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0435\u043d\u0438\u0435 \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u0430.", "why": "\u041d\u0430\u0448\u0438 \u0438\u0437\u0440\u0430\u0438\u043b\u044c\u0441\u043a\u0438\u0435 \u0430\u0434\u0432\u043e\u043a\u0430\u0442\u044b \u0438 \u043d\u043e\u0442\u0430\u0440\u0438\u0443\u0441\u044b \u0437\u0430\u0449\u0438\u0449\u0430\u044e\u0442 \u0432\u0430\u0441 \u043d\u0435\u043f\u043e\u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0435\u043d\u043d\u043e \u0443 \u043e\u043a\u043d\u0430 \u041c\u0412\u0414 \u0438\u043b\u0438 \u0432 \u0422\u0440\u0438\u0431\u0443\u043d\u0430\u043b\u0435.", "url": "/concierge-booking/?sku=concierge_escort_649&lang=ru"}]}}}};
  window.GAT_ITEMIZED_TRACKER_I18N = ITEMIZED_I18N;

  function getCurLang() {
    var p = window.location.pathname || '/';
    var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    if (m) return m[1].toLowerCase();
    var hl = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (ITEMIZED_I18N[hl] && hl !== 'en') return hl;
    try {
      var lsLg = (localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '').slice(0, 2).toLowerCase();
      if (ITEMIZED_I18N[lsLg]) return lsLg;
    } catch (e) {}
    return ITEMIZED_I18N[hl] ? hl : 'en';
  }

  function readItemizedSystemProgress() {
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
    var bdUnlocked = isVipAll || /bd_suite_life_249|bd_suite_90d_149|bd_all700_179|bd_pack|"bd":true/.test(rawEnt);
    var songsUnlocked = bdUnlocked || /songs_65|"songs":true/.test(rawEnt);
    var couplesUnlocked = isVipAll || /couples_life_229|couples_90d_129|couples_sync_75|"couples":true/.test(rawEnt);

    return {
      unlockedMap: {
        docs: formsUnlocked,
        forms: formsUnlocked,
        logger: true,
        songs: songsUnlocked,
        bd: bdUnlocked,
        couples: couplesUnlocked,
        decoder: formsUnlocked
      }
    };
  }

  var ALL_ENGINE_ORDER = ['docs', 'forms', 'logger', 'songs', 'bd', 'couples', 'decoder'];
  function classifyStepWithoutRepetition(stepText, stepIdx, usedSet) {
    var t = String(stepText || '').toLowerCase();
    var candidate = '';
    if (/56|dual-nusach|songs|prayers|brachot|kiddush|שירי שבת|ברכות|נוסח|chants|cantos|lieder|песен/i.test(t)) {
      candidate = 'songs';
    } else if (/shul|rabbi|5–8|5-8|community letters|kallah|lineage proof|רב מלווה|קהיל|מכתבי|מדריכת כלה/i.test(t)) {
      candidate = 'logger';
    } else if (/300|separate|couples|stupro|5\.2\.0008|5\.2\.0009|חדרים נפרדים|ראיון זוגי|salles séparées|salas separadas|getrennten|СТУПРО/i.test(t)) {
      candidate = 'couples';
    } else if (/700|beit din|ma'amad|dayanim|curveballs|tribunal|בית הדין|דיינים/i.test(t)) {
      candidate = 'bd';
    } else if (/30-day|daf drishot|clerk demand|administrative closure|nativ|דף דרישות|סגירה מנהלית|נתיב/i.test(t)) {
      candidate = 'decoder';
    } else if (/ash\/1|ash\/3|ash\/6|ash\/456|va'adat charigim|shinui ma'amad|ועדת חריגים|אש\/|טופס/i.test(t)) {
      candidate = 'forms';
    } else if (/apostille|civil docs|homeland|180-day|b\/2 visa|תעודות מקור|אפוסטיל/i.test(t)) {
      candidate = 'docs';
    }

    if (candidate && !usedSet[candidate]) {
      usedSet[candidate] = true;
      return candidate;
    }
    for (var i = 0; i < ALL_ENGINE_ORDER.length; i++) {
      var k = ALL_ENGINE_ORDER[(stepIdx + i) % ALL_ENGINE_ORDER.length];
      if (!usedSet[k]) {
        usedSet[k] = true;
        return k;
      }
    }
    return ALL_ENGINE_ORDER[stepIdx % ALL_ENGINE_ORDER.length];
  }

  // Locate each OUTER step card inside #view-4 by finding the innermost 'STEP X •' header bar
  // and stepping up to its outer card container (so the column always sits at the bottom below the description!)
  function findOuterStepCardsInView4(v4) {
    var oldPanels = v4.querySelectorAll('.gat-sys-telemetry-panel');
    for (var p = 0; p < oldPanels.length; p++) {
      if (oldPanels[p].parentElement) oldPanels[p].parentElement.removeChild(oldPanels[p]);
    }

    var cards = [];
    var seen = [];
    var candDivs = v4.querySelectorAll('div, article');
    for (var k = 0; k < candDivs.length; k++) {
      var d = candDivs[k];
      if (d.classList && (d.classList.contains('gat-itemized-step-column') || d.classList.contains('gat-sys-telemetry-panel'))) continue;
      var dTxt = (d.textContent || '').trim();
      if (/^(?:STEP|שלב|ÉTAPE|PASO|SCHRITT|ШАГ)\s*[1-9]\s*•/i.test(dTxt)) {
        var hasChildStep = false;
        var subDivs = d.querySelectorAll('div');
        for (var s = 0; s < subDivs.length; s++) {
          if (subDivs[s].classList && subDivs[s].classList.contains('gat-itemized-step-column')) continue;
          if (/^(?:STEP|שלב|ÉTAPE|PASO|SCHRITT|ШАГ)\s*[1-9]\s*•/i.test((subDivs[s].textContent || '').trim())) {
            hasChildStep = true;
            break;
          }
        }
        if (!hasChildStep) {
          var outerCard = (d.parentElement && d.parentElement !== v4) ? d.parentElement : d;
          if (seen.indexOf(outerCard) === -1) {
            seen.push(outerCard);
            cards.push(outerCard);
          }
        }
      }
    }
    return cards;
  }

  window.gatToggleItemWhyBubble = function(ev, bubbleId) {
    if (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }
    var box = document.getElementById(bubbleId);
    if (!box) return;
    var isHidden = (box.style.display === 'none' || !box.style.display);
    box.style.display = isHidden ? 'block' : 'none';
  };

  function renderItemizedColumnsOnView4() {
    var v4 = document.getElementById('view-4');
    if (!v4) return;
    /* Always render Smart Itemized Tracker on #view-4 */

    var lg = getCurLang();
    var pack = ITEMIZED_I18N[lg] || ITEMIZED_I18N.en;
    var dir = (lg === 'he') ? 'rtl' : 'ltr';
    var align = (lg === 'he') ? 'right' : 'left';
    var sys = readItemizedSystemProgress();

    // Hide manual 'Mark This Step Complete' buttons
    var allBtns = v4.querySelectorAll('button, label, input[type="checkbox"]');
    for (var b = 0; b < allBtns.length; b++) {
      var btn = allBtns[b];
      var bTxt = (btn.textContent || '').trim();
      var oc = (btn.getAttribute && btn.getAttribute('onclick')) || '';
      if (/Mark\s*This\s*Step|סמן\s*שלב|Marquer|Marcar|Schritt|Отметить|toggleStep|completeStep/i.test(bTxt + ' ' + oc)) {
        btn.style.setProperty('display', 'none', 'important');
      }
    }

    var stepCards = findOuterStepCardsInView4(v4);
    if (!stepCards.length) return;

    // Check if the first step card already has our current itemized column; if not (e.g. track changed), re-render all!
    var globalSig = lg + '_v16_' + stepCards.length + '_' + JSON.stringify(sys.unlockedMap);
    if (stepCards[0].querySelector('.gat-itemized-step-column') && v4.getAttribute('data-gat-itemized-sig') === globalSig) {
      return;
    }
    v4.setAttribute('data-gat-itemized-sig', globalSig);

    var oldCols = v4.querySelectorAll('.gat-itemized-step-column');
    for (var c = 0; c < oldCols.length; c++) {
      if (oldCols[c].parentElement) oldCols[c].parentElement.removeChild(oldCols[c]);
    }

    var usedEngines = {};
    var totalPctSum = 0;
    var totalItemsCnt = 0;

    for (var idx = 0; idx < stepCards.length; idx++) {
      var card = stepCards[idx];
      var engKey = classifyStepWithoutRepetition(card.textContent || '', idx, usedEngines);
      var engMeta = pack.engines[engKey] || pack.engines.docs;
      var isUnlocked = Boolean(sys.unlockedMap[engKey]);

      var colWrap = document.createElement('div');
      colWrap.className = 'gat-itemized-step-column'; colWrap.setAttribute("onclick", "event.stopPropagation();"); colWrap.addEventListener("click", function(e) { e.stopPropagation(); });
      colWrap.setAttribute('dir', dir);
      colWrap.style.cssText = 'margin-top:12px;padding:12px;border-radius:14px;background:' + (isUnlocked ? 'linear-gradient(180deg,#f0fdf4 0%,#f8fafc 100%)' : 'linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%)') + ';border:1.5px solid ' + (isUnlocked ? '#34d399' : '#cbd5e1') + ';text-align:' + align + ';';

      var hdrHtml =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid #e2e8f0;">' +
          '<span style="background:' + (isUnlocked ? '#059669' : '#fef3c7') + ';color:' + (isUnlocked ? '#ffffff' : '#b45309') + ';border:1px solid ' + (isUnlocked ? '#059669' : '#fcd34d') + ';padding:3px 10px;border-radius:999px;font-size:11px;font-weight:900;">' + (isUnlocked ? pack.activeBanner : pack.lockedBanner) + '</span>' +
          '<span style="font-size:11.5px;font-weight:800;color:#0f172a;">' + engMeta.name + '</span>' +
        '</div>';

      var rowsHtml = '<div style="display:flex;flex-direction:column;gap:8px;">';
      var items = engMeta.items || [];
      for (var m = 0; m < items.length; m++) {
        var it = items[m];
        var pct = Number(it.defPct) || 0;
        totalPctSum += pct;
        totalItemsCnt++;
        var isDone = (pct >= 100);
        var badgeBg = isDone ? '#dcfce7' : (pct > 0 ? '#fef3c7' : '#fee2e2');
        var badgeCol = isDone ? '#166534' : (pct > 0 ? '#b45309' : '#b91c1c');
        var badgeBorder = isDone ? '#86efac' : (pct > 0 ? '#fde68a' : '#fca5a5');
        var rowBorder = isDone ? '#bbf7d0' : '#fecaca';
        var rowBg = isDone ? '#ffffff' : '#fffafa';
        var targetUrl = isUnlocked ? it.url : engMeta.unlockUrl;
        var actionLabel = isDone ? pack.viewDone : pack.fixNow;
        var bubbleId = 'gat-why-bubble-' + idx + '-' + m;

        rowsHtml +=
          '<div style="background:' + rowBg + ';border:1.5px solid ' + rowBorder + ';border-radius:11px;padding:10px 12px;transition:all 0.2s;">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
              '<div style="display:flex;align-items:center;gap:7px;flex:1;min-width:180px;">' +
                '<a href="' + targetUrl + '" style="font-size:13.5px;font-weight:900;color:#0f172a;text-decoration:none;line-height:1.3;">' + it.title + '</a>' +
                '<button type="button" title="' + pack.whyBtnTitle + '" onclick="window.gatToggleItemWhyBubble(event, \'' + bubbleId + '\')" style="width:22px;height:22px;min-width:22px;border-radius:50%;border:1.5px solid #0284c7;background:#e0f2fe;color:#0369a1;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;">?</button>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                '<span style="background:' + badgeBg + ';color:' + badgeCol + ';border:1px solid ' + badgeBorder + ';padding:2px 8px;border-radius:999px;font-size:11px;font-weight:900;">' + pct + '%</span>' +
                '<a href="' + targetUrl + '" style="background:' + (isDone ? '#f1f5f9' : '#0284c7') + ';color:' + (isDone ? '#0f172a' : '#ffffff') + ';padding:5px 10px;border-radius:8px;font-size:11.5px;font-weight:800;text-decoration:none;white-space:nowrap;">' + actionLabel + '</a>' +
              '</div>' +
            '</div>' +
            (!isDone ? '<div style="margin-top:6px;font-size:12px;font-weight:800;color:#dc2626;line-height:1.4;">' + it.redAlert + '</div>' : '') +
            '<div id="' + bubbleId + '" style="display:none;margin-top:8px;padding:9px 11px;background:#0f172a;color:#f8fafc;border-left:3px solid #38bdf8;border-radius:8px;font-size:12px;line-height:1.48;font-weight:500;">' +
              '<strong style="color:#38bdf8;display:block;margin-bottom:3px;">💡 ' + pack.whyBtnTitle + ':</strong>' + it.why +
            '</div>' +
          '</div>';
      }
      rowsHtml += '</div>';

      var footerHtml = '';
      if (!isUnlocked) {
        footerHtml =
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;">' +
            '<a href="' + engMeta.unlockUrl + '" style="flex:1;min-width:210px;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:1.5px solid #38bdf8;padding:10px 14px;border-radius:10px;font-size:12.5px;font-weight:900;text-decoration:none;text-align:center;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + engMeta.unlockBtn + '</a>' +
            '<a href="' + engMeta.appUrl + '" style="background:#ffffff;color:#0369a1;border:1px solid #7dd3fc;padding:9px 12px;border-radius:10px;font-size:12px;font-weight:800;text-decoration:none;white-space:nowrap;">' + pack.freeTry + '</a>' +
          '</div>';
      }

      colWrap.innerHTML = hdrHtml + rowsHtml + footerHtml;
      card.appendChild(colWrap);
    }

    var avgPct = totalItemsCnt > 0 ? Math.round(totalPctSum / totalItemsCnt) : 25;
    var badges = v4.querySelectorAll('[data-gat-sys-readiness-badge="1"], span, div');
    for (var j = 0; j < badges.length; j++) {
      var bd = badges[j];
      if (bd.children.length === 0) {
        var sTxt = (bd.textContent || '').trim();
        if (/\d+\s*\/\s*\d+\s*\(\d+%\)/.test(sTxt) || bd.getAttribute('data-gat-sys-readiness-badge') === '1') {
          bd.setAttribute('data-gat-sys-readiness-badge', '1');
          bd.textContent = '🎯 ' + pack.overallReadiness + ' • ' + avgPct + '%';
          break;
        }
      }
    }
  }

  renderItemizedColumnsOnView4();
  document.addEventListener('DOMContentLoaded', renderItemizedColumnsOnView4);
  window.addEventListener('load', renderItemizedColumnsOnView4);
  setInterval(function(){ var v4=document.getElementById('view-4'); if(v4 && v4.classList.contains('active')) renderItemizedColumnsOnView4(); }, 1400);
})();
} catch (_gatBlkErr_49) {
  console.error('[GAT Block 49 Runtime Boundary Caught Error]:', _gatBlkErr_49);
}


/* ==================== [GAT ISOLATED BLOCK 50 (L17791..L18101)] ==================== */
try {
// === GAT HARD LOGOUT PROFILE WIPE + GREEN DOT OFF + ONBOARDING COVER RESET ===
(function() {
  var origSetItem = Storage.prototype.setItem;
  var origRemoveItem = Storage.prototype.removeItem;
  var origClear = Storage.prototype.clear;

  function nukeCookieEverywhere(name) {
    var paths = ['/', '/app', '/app/', '/he', '/fr', '/es', '/de', '/ru', '/pricing', '/concierge'];
    var host = window.location.hostname || 'giyuraliyahtrack.com';
    var domains = ['', '; domain=' + host, '; domain=.' + host, '; domain=giyuraliyahtrack.com', '; domain=.giyuraliyahtrack.com'];
    for (var i = 0; i < paths.length; i++) {
      for (var d = 0; d < domains.length; d++) {
        try {
          document.cookie = name + '=; path=' + paths[i] + domains[d] + '; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
          document.cookie = name + '=; path=' + paths[i] + domains[d] + '; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        } catch (e) {}
      }
    }
  }

  function nukeAllAuthCookies() {
    try {
      var parts = (document.cookie || '').split(';');
      for (var i = 0; i < parts.length; i++) {
        var eq = parts[i].indexOf('=');
        var cName = (eq > -1 ? parts[i].slice(0, eq) : parts[i]).trim();
        if (cName) nukeCookieEverywhere(cName);
      }
      var known = [
        'gat_uid', 'zehut_uid', 'uid', 'perm_gat_onboard_v3', 'perm_gat_onboard_v2',
        'perm_gat_onboarding_done', 'perm_gat_verified_wa_phone', 'perm_gat_wa_phone',
        'perm_gat_device_auth_tok', 'perm_gat_permanent_pass_code', 'perm_gat_pass_code',
        'perm_gat_passcode', 'perm_gat_uid', 'perm_gat_user_uid', 'perm_gat_wa_uid',
        'perm_gat_entitlements_v2', 'perm_gat_entitlements_map', 'perm_gat_pro_unlocked'
      ];
      for (var k = 0; k < known.length; k++) nukeCookieEverywhere(known[k]);
    } catch (e) {}
  }

  function isCurrentlyLoggedOut() {
    try {
      if (window.__gatExplicitLogout) return true;
      if (localStorage.getItem('gat_explicit_logged_out') === '1') return true;
      var ph = localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_wa_phone') || '';
      var tok = localStorage.getItem('gat_device_auth_tok') || '';
      var pc = localStorage.getItem('gat_permanent_pass_code') || localStorage.getItem('gat_pass_code') || localStorage.getItem('gat_passcode') || '';
      if (!ph && !tok && !pc) return true;
    } catch (e) {}
    return false;
  }

  // Enforce logged-out state: if `gat_explicit_logged_out === '1'`, ensure no stale phone/docs/profile keys exist!
  function enforceLoggedOutCleanSlate() {
    try {
      if (localStorage.getItem('gat_explicit_logged_out') === '1') {
        window.__gatExplicitLogout = true;
        var keysToPurge = [
          'gat_verified_wa_phone', 'gat_wa_phone', 'gat_user_phone',
          'gat_device_auth_tok', 'gat_admin_session_tok', 'gat_auth_token',
          'gat_pass_code', 'gat_passcode', 'gat_permanent_pass_code',
          'gat_user_uid', 'gat_uid', 'gat_wa_uid', 'gat_human_vid', 'zehut_uid', 'uid',
          'gat_entitlements_v2', 'gat_entitlements_map', 'gat_pro_unlocked',
          'gat_pro_tier', 'gat_tier', 'gat_unlocked_tier', 'gat_user_email', 'gat_user_name',
          'gat_scanned_docs_v1', 'gat_form_draft_v1', 'gat_form_draft_snapshot', 'gat_form_draft_ts',
          'gat_bd_scores', 'gat_songs_m', 'gat_ref_logger_v1', 'gat_cp_room', 'gat_cp_role',
          'gat_active_concierge_order', 'gat_latest_concierge_order',
/* keep guest onboarding & track keys intact! */
        ];
        for (var i = 0; i < keysToPurge.length; i++) {
          if (localStorage.getItem(keysToPurge[i]) !== null) {
            origRemoveItem.call(window.localStorage, keysToPurge[i]);
          }
        }
        // Also purge any gat_cp_ans_* keys
        for (var j = localStorage.length - 1; j >= 0; j--) {
          var lk = localStorage.key(j) || '';
          if (lk.indexOf('gat_cp_') === 0 || lk.indexOf('gat_doc') === 0) {
            origRemoveItem.call(window.localStorage, lk);
          }
        }
        nukeAllAuthCookies();
      }
    } catch (e) {}
  }

  // Hide the green online dot on the top-right 👤 icon whenever logged out!
      window.gatSyncTopNavbarAuthDot = function() {
    var loggedOut = isCurrentlyLoggedOut();

    // 1. Always keep all SVG icon <circle> and text <span> ('EN') elements 100% visible!
    var svgCirclesAndLabels = document.querySelectorAll('header svg circle, nav svg circle, header button span, nav button span');
    for (var s = 0; s < svgCirclesAndLabels.length; s++) {
      var el = svgCirclesAndLabels[s];
      var cs = window.getComputedStyle(el);
      var isAbsDot = (cs.position === 'absolute' && parseFloat(cs.width || '0') <= 13 && (el.textContent || '').trim() === '');
      if (!isAbsDot) {
        el.style.removeProperty('display');
        el.style.removeProperty('opacity');
        el.style.removeProperty('visibility');
      }
    }

    // 2. Target ONLY the actual status indicator dot (explicit ID or absolute empty 6-12px circle badge)
    var explicitDots = document.querySelectorAll('#gat-auth-dot, #wa-sync-dot, #user-status-dot, #hdr-user-dot, #gat-user-dot, .auth-dot, .user-dot, .online-dot');
    for (var i = 0; i < explicitDots.length; i++) {
      var d = explicitDots[i];
      if (loggedOut) {
        d.style.setProperty('display', 'none', 'important');
      } else {
        d.style.removeProperty('display');
        d.style.removeProperty('opacity');
        d.style.removeProperty('visibility');
      }
    }

    var headerSpans = document.querySelectorAll('header button span, header button div, nav button span, nav button div');
    for (var j = 0; j < headerSpans.length; j++) {
      var sp = headerSpans[j];
      if ((sp.textContent || '').trim() !== '') continue;
      var st = window.getComputedStyle(sp);
      var w = parseFloat(st.width || '0');
      var h = parseFloat(st.height || '0');
      if (st.position === 'absolute' && w >= 5 && w <= 13 && Math.abs(w - h) <= 3) {
        if (loggedOut) {
          sp.style.setProperty('display', 'none', 'important');
        } else {
          sp.style.removeProperty('display');
          sp.style.removeProperty('visibility');
        }
      }
    }
  };

  // Reset the Homepage Wizard inside #view-0 back to the FIRST Cover Screen ('🚀 START MY TRACK →') AND wipe stored track
  window.gatResetWizardToCoverScreen = function() {
    try {
      localStorage.setItem("gat_track_undone_v1", "1");
      if (typeof window.gatClearActiveTrackAndResetToIntro === "function") { try { window.gatClearActiveTrackAndResetToIntro(); } catch (e) {} }
      window.__gatActiveBlueprint = null;
      window.__gatInChangeTrackMode = false;
      window.__gatShowRawHeroCover = true;
      window._gatUserClickedStartTrack = false;
      [
        'gat_track_blueprint_v1',
        'gat_onboarding_completed_v3',
        'gat_onboarding_completed_v2',
        'gat_onboarding_done',
        'gat_saved_track_snapshot_v2',
        'gat_active_track_v1',
        'gat_active_track_title_v2'
      ].forEach(function(k) { localStorage.removeItem(k); });
      document.cookie = 'perm_gat_onboard_v3=; path=/; max-age=0; SameSite=Lax';
      document.cookie = 'perm_gat_onboard_v2=; path=/; max-age=0; SameSite=Lax';
      document.cookie = 'perm_gat_onboarding_done=; path=/; max-age=0; SameSite=Lax';
      if (document.body) {
        document.body.removeAttribute('data-gat-onboarded');
        document.body.removeAttribute('data-gat-in-quiz');
      }
      var hub = document.getElementById('gat-onboarded-active-hub');
      if (hub) hub.style.display = 'none';
      var cancelBar = document.getElementById('gat-onboard-cancel-bar');
      if (cancelBar) cancelBar.style.display = 'none';

      var hiddenByHub = document.querySelectorAll('[data-gat-hidden-by-hub="1"]');
      for (var i = 0; i < hiddenByHub.length; i++) {
        hiddenByHub[i].removeAttribute('data-gat-hidden-by-hub');
        hiddenByHub[i].style.display = '';
      }

      var heroLanding = document.getElementById('gat-wiz-step-hero_landing');
      if (heroLanding) {
        heroLanding.style.display = '';
        var parent = heroLanding.parentElement;
        if (parent) {
          var sibs = parent.children;
          for (var s = 0; s < sibs.length; s++) {
            var sib = sibs[s];
            if (sib !== heroLanding && sib.id && sib.id.indexOf('gat-wiz-step-') === 0) {
              sib.style.display = 'none';
            }
          }
        }
      }
    } catch (e) {}
  };

  // Master Logout & Switch-User Reset
  var logoutInProgress = false;
  window.gatPerformFullLogoutAndReset = function(shouldReload) {
    if (logoutInProgress) return;
    logoutInProgress = true;
    window.__gatExplicitLogout = true;

    try {
      var savedLang = localStorage.getItem('gat_lang') || localStorage.getItem('zehut_lang') || '';
      origClear.call(window.localStorage);
      try { origClear.call(window.sessionStorage); } catch (e) {}

      if (savedLang) {
        origSetItem.call(window.localStorage, 'gat_lang', savedLang);
        origSetItem.call(window.localStorage, 'zehut_lang', savedLang);
      }
      origSetItem.call(window.localStorage, 'gat_explicit_logged_out', '1');
      origSetItem.call(window.localStorage, 'gat_onboard_v3_migrated', '1');

      nukeAllAuthCookies();

      if (window.firebase && typeof window.firebase.auth === 'function') {
        try { window.firebase.auth().signOut(); } catch (e) {}
      }
      if (window.indexedDB && typeof window.indexedDB.deleteDatabase === 'function') {
        try { window.indexedDB.deleteDatabase('firebaseLocalStorageDb'); } catch (e) {}
      }

      window.gatSyncTopNavbarAuthDot();
      window.gatResetWizardToCoverScreen();
    } catch (e) {}

    if (shouldReload !== false) {
      var p = window.location.pathname || '/';
      var m = p.match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
      var homeUrl = m ? ('/' + m[1].toLowerCase() + '/?logged_out=' + Date.now()) : ('/?logged_out=' + Date.now());
      window.location.replace(homeUrl);
    } else {
      setTimeout(function() { logoutInProgress = false; }, 400);
    }
  };

  // Intercept localStorage.setItem:
  // 1) If native code sets `gat_explicit_logged_out = '1'`, run full wipe immediately!
  // 2) While logged out (`window.__gatExplicitLogout`), BLOCK any background script from restoring `gat_verified_wa_phone` or `gat_scanned_docs_v1`
  //    UNLESS the user is actively typing/submitting in a login input field!
  var userActivelyLoggingIn = false;
  function allowLoginWritesNow() {
    userActivelyLoggingIn = true;
    window.__gatLoginWriteAllowed = true;
    setTimeout(function() { userActivelyLoggingIn = false; window.__gatLoginWriteAllowed = false; }, 45000);
  }
  document.addEventListener('click', function(ev) {
    var t = ev.target;
    if (!t) return;
    var inModal = Boolean(t.closest && t.closest('#gat-profile-modal, #device-sync-modal'));
    var txt = (t.textContent || '').toLowerCase();
    if (inModal || /verify|send code|re-send|connect|login|sign in|whatsapp|passcode|אימות|התחבר|connexion|iniciar|anmelden|войти/i.test(txt)) {
      allowLoginWritesNow();
    }
  }, true);
  document.addEventListener('input', function(ev) {
    var t = ev.target;
    if (t && /^(gat-prof-wa-code-inp|gat-prof-wa-inp|gat-prof-passcode-inp|wa-login-otp-inp|wa-login-phone-inp|sync-passcode-inp)$/i.test(t.id || '')) {
      allowLoginWritesNow();
    }
  }, true);

  Storage.prototype.removeItem = function(key) {
    if (this === window.localStorage && key === 'gat_explicit_logged_out') {
      window.__gatExplicitLogout = false;
    }
    return origRemoveItem.apply(this, arguments);
  };

  Storage.prototype.setItem = function(key, val) {
    if (this === window.localStorage) {
      if (key === 'gat_explicit_logged_out' && String(val) === '1') {
        origSetItem.apply(this, arguments);
        window.gatPerformFullLogoutAndReset(true);
        return;
      }
      var canWrite = Boolean(userActivelyLoggingIn || window.__gatLoginWriteAllowed);
      if (window.__gatExplicitLogout && !canWrite) {
        if (/^(gat_verified_wa_phone|gat_wa_phone|gat_uid|gat_user_uid|gat_wa_uid|gat_device_auth_tok|gat_pass_code|gat_passcode|gat_permanent_pass_code|gat_scanned_docs_v1)$/.test(key)) {
          return;
        }
      }
      if (canWrite && (key === 'gat_verified_wa_phone' || key === 'gat_device_auth_tok' || key === 'gat_pass_code' || key === 'gat_permanent_pass_code') && val && String(val).length >= 4) {
        window.__gatExplicitLogout = false;
        origRemoveItem.call(window.localStorage, 'gat_explicit_logged_out');
      }
    }
    return origSetItem.apply(this, arguments);
  };

  // Intercept clicks on ANY 'Log Out' or 'Log Out / Switch User on This Device' button
  var LOGOUT_BTN_RX = /(Log\s*Out|Logout|Sign\s*Out|Switch\s*User|Switch\s*Account|Disconnect|\u05d4\u05ea\u05e0\u05ea\u05e7|\u05d4\u05d7\u05dc\u05e3\s*\u05de\u05e9\u05ea\u05de\u05e9|\u05d9\u05e6\u05d9\u05d0\u05d4|D\u00e9connexion|Changer\s*d'utilisateur|Cerrar\s*sesi\u00f3n|Cambiar\s*de\s*usuario|Abmelden|Benutzer\s*wechseln|\u0412\u044b\u0439\u0442\u0438|\u0421\u043c\u0435\u043d\u0438\u0442\u044c\s*\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f)/i;
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    while (el && el !== document.body && el !== document.documentElement) {
      var oc = (el.getAttribute && el.getAttribute('onclick')) || '';
      var id = (el.id || '').toLowerCase();
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (
        /logout|signout|switchuser|disconnect/i.test(oc + ' ' + id) ||
        ((el.tagName === 'BUTTON' || el.tagName === 'A' || oc) && txt.length <= 55 && LOGOUT_BTN_RX.test(txt) && txt.indexOf('Delete') === -1)
      ) {
        ev.preventDefault();
        ev.stopPropagation();
        window.gatPerformFullLogoutAndReset(true);
        return;
      }
      el = el.parentElement;
    }
  }, true);

  // Run on arrival if `?logged_out=` is in URL or `gat_explicit_logged_out === '1'`
  if (window.location.search && window.location.search.indexOf('logged_out=') !== -1) {
    window.__gatExplicitLogout = true;
    try { origSetItem.call(window.localStorage, 'gat_explicit_logged_out', '1'); } catch (e) {}
    enforceLoggedOutCleanSlate();
    try {
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (e) {}
  }

  enforceLoggedOutCleanSlate();
  window.gatSyncTopNavbarAuthDot();
  document.addEventListener('DOMContentLoaded', function() {
    enforceLoggedOutCleanSlate();
    window.gatSyncTopNavbarAuthDot();
  });
  window.addEventListener('load', function() {
    enforceLoggedOutCleanSlate();
    window.gatSyncTopNavbarAuthDot();
  });
  setInterval(function() {
    window.gatSyncTopNavbarAuthDot();
  }, 600);
})();
} catch (_gatBlkErr_50) {
  console.error('[GAT Block 50 Runtime Boundary Caught Error]:', _gatBlkErr_50);
}


/* ==================== [GAT ISOLATED BLOCK 51 (L18102..L18237)] ==================== */
try {
// === GAT SPOK DRAG/OPEN FIX + INDEXEDDB LOGOUT WIPER ===
(function() {
  // 1. Ensure Spok FAB & '✨ ASK SPOK ➔' pill open the Helpdesk panel reliably and dragging NEVER snaps back!
  function bindSpokOpenAndSmoothDrag() { return; /* disabled legacy controller */
    var fab = document.getElementById('gat-legacy-noop-fab');
    var pill = document.getElementById('gat-hero-inline-spok-pill');
    var panel = document.getElementById('gat-hd-panel') || document.querySelector('.gat-hd-panel');

    function openSpokPanelNow(ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      try {
        localStorage.setItem('gat_spok_opened_ever', '1');
      } catch (e) {}
      var p = document.getElementById('gat-hd-panel') || document.querySelector('.gat-hd-panel');
      if (p) {
        p.classList.add('open');
        p.style.setProperty('display', 'flex', 'important');
        p.style.setProperty('opacity', '1', 'important');
        p.style.setProperty('pointer-events', 'auto', 'important');
        var inp = document.getElementById('gat-hd-in') || p.querySelector('input, textarea');
        if (inp) setTimeout(function() { inp.focus(); }, 80);
      } else if (typeof window.toggleGatHelpdesk === 'function') {
        window.toggleGatHelpdesk(true);
      }
    }
    window.gatOpenSpokNow = openSpokPanelNow;

    if (pill && pill.getAttribute('data-spok-fixed') !== '1') {
      pill.setAttribute('data-spok-fixed', '1');
      pill.onclick = openSpokPanelNow;
    }

    if (fab && fab.getAttribute('data-spok-drag-fixed') !== '1') {
      fab.setAttribute('data-spok-drag-fixed', '1');
      var dragging = false;
      var moved = false;
      var startX = 0, startY = 0, origLeft = 0, origTop = 0;

      function onDown(e) {
        var pt = (e.touches && e.touches[0]) ? e.touches[0] : e;
        var rect = fab.getBoundingClientRect();
        dragging = true;
        moved = false;
        startX = pt.clientX;
        startY = pt.clientY;
        origLeft = rect.left;
        origTop = rect.top;
      }

      function onMove(e) {
        if (!dragging) return;
        var pt = (e.touches && e.touches[0]) ? e.touches[0] : e;
        var dx = pt.clientX - startX;
        var dy = pt.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          moved = true;
          if (e.cancelable) e.preventDefault();
          fab.setAttribute('data-user-dragged', '1');
          try { localStorage.setItem('gat_spok_opened_ever', '1'); } catch (err) {}
          if (fab.parentElement !== document.body) {
            document.body.appendChild(fab);
          }
          var newL = Math.max(8, Math.min((window.innerWidth || 360) - 66, origLeft + dx));
          var newT = Math.max(8, Math.min((window.innerHeight || 640) - 66, origTop + dy));
          fab.style.setProperty('position', 'fixed', 'important');
          fab.style.setProperty('left', Math.round(newL) + 'px', 'important');
          fab.style.setProperty('top', Math.round(newT) + 'px', 'important');
          fab.style.setProperty('right', 'auto', 'important');
          fab.style.setProperty('bottom', 'auto', 'important');
          fab.style.setProperty('z-index', '9999', 'important');
          /* keep inline Ask Spok visible */
        }
      }

      function onUp(e) {
        if (!dragging) return;
        dragging = false;
        if (!moved) {
          openSpokPanelNow(e);
        }
      }

      fab.addEventListener('mousedown', onDown, true);
      window.addEventListener('mousemove', onMove, { passive: false });
      window.addEventListener('mouseup', onUp, true);
      fab.addEventListener('touchstart', onDown, { passive: true, capture: true });
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onUp, true);
    }
  }

  // 2. Also wipe `gat_persistent_auth_db`, `gat_doc_vault_v1`, `gat_vault_db`, and `gat_auth_v1` cookie whenever logged out!
  var origLogoutFn = window.gatPerformFullLogoutAndReset;
  window.gatPerformFullLogoutAndReset = function(shouldReload) {
    try {
      document.cookie = 'gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax';
      document.cookie = 'gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax; Secure';
      var dbs = ['gat_persistent_auth_db', 'gat_doc_vault_v1', 'gat_vault_db', 'firebaseLocalStorageDb'];
      if (window.indexedDB && typeof window.indexedDB.deleteDatabase === 'function') {
        for (var i = 0; i < dbs.length; i++) {
          try { window.indexedDB.deleteDatabase(dbs[i]); } catch (e) {}
        }
      }
    } catch (e) {}
    if (typeof origLogoutFn === 'function') {
      return origLogoutFn(shouldReload);
    }
  };

  // If currently logged out (`gat_explicit_logged_out === '1'`), continuously keep `gat_auth_v1` and IndexedDB wiped!
  function guardAgainstIndexedDbResurrection() {
    try {
      if (localStorage.getItem('gat_explicit_logged_out') === '1') {
        document.cookie = 'gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax';
        document.cookie = 'gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax; Secure';
        if (window.indexedDB && typeof window.indexedDB.deleteDatabase === 'function') {
          try { window.indexedDB.deleteDatabase('gat_persistent_auth_db'); } catch (e) {}
          try { window.indexedDB.deleteDatabase('gat_doc_vault_v1'); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  bindSpokOpenAndSmoothDrag();
  guardAgainstIndexedDbResurrection();
  document.addEventListener('DOMContentLoaded', function() {
    bindSpokOpenAndSmoothDrag();
    guardAgainstIndexedDbResurrection();
  });
  window.addEventListener('load', function() {
    bindSpokOpenAndSmoothDrag();
    guardAgainstIndexedDbResurrection();
  });
  setInterval(bindSpokOpenAndSmoothDrag, 500);
})();
} catch (_gatBlkErr_51) {
  console.error('[GAT Block 51 Runtime Boundary Caught Error]:', _gatBlkErr_51);
}


/* ==================== [GAT ISOLATED BLOCK 52 (L18238..L18458)] ==================== */
try {
// === GAT Q4 COMPLETION AUTO-REDIRECT + OUTER WIZARD HUB + SMART TRACKER FORCE-RENDER ===
(function() {
  var ONBOARD_KEY_V3 = 'gat_onboarding_completed_v3';
  var Q4_RX = /(?:STEP|QUESTION|ШАГ|ВОПРОС|שלב|שאלה|ÉTAPE|PREGUNTA|PASO|SCHRITT|FRAGE)\s*(?:4\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*4|2\s*(?:OF|מתוך|SUR|DE|VON|ИЗ|\/)\s*2)/i;
  var BACK_RX = /^(?:\u2190\s*)?(?:Back|חזור|Retour|Atrás|Zurück|Назад)$/i;

  // 1. Always find the TRUE outer blue-bordered wizard container on #view-0 (wrapping all #gat-wiz-step-* steps)
  window.gatFindTrueOuterWizardCard = function() {
    var v0 = document.getElementById('view-0');
    if (!v0) return null;
    var stage = document.getElementById('gat-onboarding-stage');
    if (stage) {
      stage.classList.remove('gat-blue-card-with-spok');
      stage.style.setProperty('background', 'transparent', 'important');
    }
    var stepLanding = document.getElementById('gat-wiz-step-hero_landing') || v0.querySelector('[id^="gat-wiz-step-"]');
    if (stepLanding) {
      stepLanding.classList.add('gat-blue-card-with-spok');
      return stepLanding;
    }
    var firstCard = v0.querySelector('.gat-blue-card-with-spok, .hero-card, .card');
    if (firstCard && firstCard.id !== 'gat-seo-hub-details' && firstCard.id !== 'gat-onboarding-stage') return firstCard;
    return null;
  };

  // 2. When Onboarding Completes: Save State, Transform Homepage into Active Track Hub,
  //    Unlock 9 Boxes 100px Below, and AUTO-REDIRECT Straight to Smart Tracker (#view-4)!
  window.gatCompleteOnboardingAndGoToSmartTracker = function(chosenLabel) {
    try { localStorage.removeItem("gat_track_undone_v1"); } catch (e) {}
    if (window.__gatStepModalIsOpen) return;
    var _v4Check = document.getElementById("view-4");
    if (_v4Check && _v4Check.classList.contains("active")) return;
    try {
      localStorage.setItem(ONBOARD_KEY_V3, '1');
      localStorage.setItem('gat_onboarding_completed_v2', '1');
      localStorage.setItem('gat_onboarding_done', '1');
      document.cookie = 'perm_gat_onboard_v3=1; path=/; max-age=315360000; SameSite=Lax';
    } catch (e) {}

    if (typeof window.markGatOnboardingComplete === 'function') {
      try { window.markGatOnboardingComplete(chosenLabel); } catch (e) {}
    }

    // Ensure the outer wizard container swaps its #gat-wiz-step-* children for #gat-onboarded-active-hub
    var outerCard = window.gatFindTrueOuterWizardCard();
    if (outerCard) {
      var allSteps = outerCard.querySelectorAll('[id^="gat-wiz-step-"]');
      for (var i = 0; i < allSteps.length; i++) {
        allSteps[i].setAttribute('data-gat-hidden-by-hub', '1');
        allSteps[i].style.display = 'none';
      }
      var hub = document.getElementById('gat-onboarded-active-hub');
      if (hub) {
        if (hub.parentElement !== outerCard) {
          outerCard.insertBefore(hub, outerCard.firstChild);
        }
        hub.style.display = 'block';
      }
    }

    // Force #view-4 to re-render the Smart Itemized Tracker immediately
    var v4 = document.getElementById('view-4');
    if (v4) v4.removeAttribute('data-gat-itemized-sig');

    // Auto-redirect user straight to the Smart Tracker tab (#view-4)!
    setTimeout(function() {
      if (typeof window.gatOpenTab === 'function') {
        window.gatOpenTab(4);
      } else if (typeof window.switchTab === 'function') {
        window.switchTab(4);
      }
      if (v4) v4.removeAttribute('data-gat-itemized-sig');
    }, 120);
  };

  // 3. Detect Question 4 of 4 answer click OR final wizard CTA click anywhere inside #view-0
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    if (!el || !el.closest) return;
    var v0 = document.getElementById('view-0');
    if (!v0 || !v0.contains(el)) return;

    var btn = el.closest('button, a, [onclick], .wiz-opt, .quiz-opt');
    if (!btn) return;
    if (btn.id === 'gat-cancel-change-track-btn' || btn.id === 'gat-hub-change-track-top' || btn.id === 'gat-hub-open-tracker-cta' || btn.id === 'gat-draggable-spok-fab') return;

    var bTxt = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    if (BACK_RX.test(bTxt)) return;

    // Case A: User clicked an answer option while QUESTION 4 OF 4 is visible on #view-0
    var stepContainer = btn.closest('[id^="gat-wiz-step-"]') || window.gatFindTrueOuterWizardCard() || v0;
    var containerTxt = (stepContainer && stepContainer.textContent) || '';
    if (Q4_RX.test(containerTxt)) {
      // Let native click handler update the track selection first, then mark complete & redirect to Smart Tracker!
      setTimeout(function() {
        window.gatCompleteOnboardingAndGoToSmartTracker();
      }, 90);
      return;
    }

    // Case B: User clicked a final result CTA button inside the wizard (e.g. 'Open My Tracker', 'Load Track', 'Launch Track')
    var oc = (btn.getAttribute && btn.getAttribute('onclick')) || '';
    if (/switch(?:Tab|View)\(\s*4\b/i.test(oc) || /(?:Open|Launch|Load|View)\s*(?:My\s*)?(?:Active\s*)?Track(?:er)?/i.test(bTxt)) {
      setTimeout(function() {
        window.gatCompleteOnboardingAndGoToSmartTracker();
      }, 60);
    }
  }, true);

  // 4. Keep the Active Track Hub properly mounted on the OUTER wizard card whenever onboarded
  function syncOuterWizardHubPlacement() {
    try {
      if (typeof window.renderOnboardedHomepageHub === 'function') {
        window.renderOnboardedHomepageHub();
      }
    } catch (e) {}
  }

  // 5. Dynamically compute REAL per-item completion % from localStorage (gat_scanned_docs_v1, gat_form_draft_v1, gat_bd_scores, gat_songs_m, gat_cp_ans_*, gat_ref_logger_v1)
  //    and update the percentages, red alerts, and badges inside #view-4's Smart Itemized Tracker!
  function syncLivePerItemMetricsOnView4() {
    var v4 = document.getElementById('view-4');
    if (!v4 || !v4.classList.contains('active')) return;

    // Read real scanned docs from localStorage
    var docsList = [];
    try {
      var rawD = JSON.parse(localStorage.getItem('gat_scanned_docs_v1') || '[]');
      if (Array.isArray(rawD)) docsList = rawD;
      else if (rawD && typeof rawD === 'object') docsList = Object.values(rawD);
    } catch (e) {}
    var docsJson = JSON.stringify(docsList).toLowerCase();

    // Read real form fields count
    var formFieldCnt = 0;
    try {
      var fd = JSON.parse(localStorage.getItem('gat_form_draft_v1') || localStorage.getItem('gat_form_draft_snapshot') || '{}');
      if (fd && typeof fd === 'object') {
        Object.keys(fd).forEach(function(k) { if (fd[k] && String(fd[k]).trim()) formFieldCnt++; });
      }
    } catch (e) {}

    // Read real Beit Din & Songs scores
    var bdCnt = 0, songsCnt = 0;
    try { bdCnt = Object.keys(JSON.parse(localStorage.getItem('gat_bd_scores') || '{}')).length; } catch (e) {}
    try { songsCnt = Object.keys(JSON.parse(localStorage.getItem('gat_songs_m') || '{}')).length; } catch (e) {}

    // Read real Activity Logger entries
    var logCnt = 0;
    try {
      var rl = JSON.parse(localStorage.getItem('gat_ref_logger_v1') || '[]');
      logCnt = Array.isArray(rl) ? rl.length : ((rl && Array.isArray(rl.activities)) ? rl.activities.length : 0);
    } catch (e) {}

    // Read real Couples 2-Phone room & answers
    var hasRoom = Boolean(localStorage.getItem('gat_cp_room'));
    var cpAnsCnt = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf('gat_cp_ans_') === 0) {
          cpAnsCnt = Math.max(cpAnsCnt, Object.keys(JSON.parse(localStorage.getItem(k) || '{}')).length);
        }
      }
    } catch (e) {}

    // Update window.GAT_ITEMIZED_TRACKER_I18N item defPct values if real user data exists
    var i18nAll = window.GAT_ITEMIZED_TRACKER_I18N;
    if (!i18nAll) return;
    var dynamicMap = {
      passport: /passport|דרכון|passeport|pasaporte|reisepass|паспорт/.test(docsJson) ? 100 : 50,
      birth: /birth|לידה|naissance|nacimiento|geburt|рождении/.test(docsJson) ? 100 : 25,
      marital: /marri|single|apostille|נישואין|רווקות|אפוסטיל|mariage|matrimonio|heirat|браке/.test(docsJson) ? (/incomplete|missing/.test(docsJson) ? 45 : 100) : 35,
      police: /police|fbi|acro|rcmp|יושר|casier|antecedentes|führungszeugnis|несудимости/.test(docsJson) ? 100 : 0,
      lineage: /rabbi|judaism|ketubah|divorce|יהדות|כתובה|גירושין/.test(docsJson) ? 100 : 0,
      primary_form: formFieldCnt > 0 ? Math.min(100, Math.round((formFieldCnt / 25) * 100)) : 40,
      hesber: formFieldCnt > 12 ? 100 : 0,
      security_cv: formFieldCnt > 18 ? 100 : 0,
      red_x_guide: 100,
      shabbat_log: logCnt > 0 ? Math.min(100, Math.round((logCnt / 12) * 100)) : 25,
      shabbat_songs: songsCnt > 0 ? Math.min(100, Math.round((songsCnt / 18) * 100)) : 11,
      daily_brachot: songsCnt > 18 ? Math.min(100, Math.round(((songsCnt - 18) / 20) * 100)) : 0,
      shacharit: songsCnt > 38 ? Math.min(100, Math.round(((songsCnt - 38) / 18) * 100)) : 0,
      bd_core200: bdCnt > 0 ? Math.min(100, Math.round((bdCnt / 200) * 100)) : 10,
      bd_curve200: bdCnt > 200 ? Math.min(100, Math.round(((bdCnt - 200) / 200) * 100)) : 0,
      cp_pair: hasRoom ? 100 : 0,
      cp_daily: cpAnsCnt > 0 ? Math.min(100, Math.round((cpAnsCnt / 120) * 100)) : 0,
      cp_family: cpAnsCnt > 120 ? Math.min(100, Math.round(((cpAnsCnt - 120) / 100) * 100)) : 0,
      cp_exam80: cpAnsCnt >= 80 ? 100 : 0
    };

    Object.keys(i18nAll).forEach(function(lgKey) {
      var engs = (i18nAll[lgKey] && i18nAll[lgKey].engines) || {};
      Object.keys(engs).forEach(function(ek) {
        var items = engs[ek].items || [];
        for (var j = 0; j < items.length; j++) {
          var id = items[j].id;
          if (typeof dynamicMap[id] === 'number') {
            items[j].defPct = dynamicMap[id];
          }
        }
      });
    });
  }

  syncLivePerItemMetricsOnView4();
  syncOuterWizardHubPlacement();
  document.addEventListener('DOMContentLoaded', function() {
    syncLivePerItemMetricsOnView4();
    syncOuterWizardHubPlacement();
  });
  window.addEventListener('load', function() {
    syncLivePerItemMetricsOnView4();
    syncOuterWizardHubPlacement();
  });
  setInterval(function() {
    syncLivePerItemMetricsOnView4();
    syncOuterWizardHubPlacement();
  }, 1500);
})();
} catch (_gatBlkErr_52) {
  console.error('[GAT Block 52 Runtime Boundary Caught Error]:', _gatBlkErr_52);
}


/* ==================== [GAT ISOLATED BLOCK 53 (L18459..L18658)] ==================== */
try {
// === GAT DEFINITIVE ONBOARDING -> SMART TRACKER ROUTER & NAVBAR FIX ===
(function() {
  var ONBOARD_KEY_V3 = 'gat_onboarding_completed_v3';
  var lastClickWasBottomNavTracker = false;

  // Track whether a click came specifically from the bottom navbar Tracker tab
  document.addEventListener('click', function(ev) {
    var el = ev.target;
    if (!el || !el.closest) return;
    var navTrackerBtn = el.closest('nav [onclick*="switchTab(4"], nav [onclick*="switchView(4"], .bottom-nav [onclick*="switchTab(4"], .nav-bar [onclick*="switchTab(4"], .tab-bar [onclick*="switchTab(4"]');
    if (!navTrackerBtn) {
      // Check if it's a bottom fixed bar button calling switchTab(4)
      var anyBtn4 = el.closest('[onclick*="switchTab(4"], [onclick*="switchView(4"], [data-tab="4"], [data-view="4"]');
      var v0 = document.getElementById('view-0');
      var obsModal = document.getElementById('obs-modal');
      if (anyBtn4 && (!v0 || !v0.contains(anyBtn4)) && (!obsModal || !obsModal.contains(anyBtn4))) {
        navTrackerBtn = anyBtn4;
      }
    }

    if (navTrackerBtn) {
      lastClickWasBottomNavTracker = true;
      setTimeout(function() { lastClickWasBottomNavTracker = false; }, 300);
      var isDone = (typeof window.isGatOnboardingComplete === 'function' && window.isGatOnboardingComplete());
      if (!isDone) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof window.showGatTrackerGatePopup === 'function') {
          window.showGatTrackerGatePopup();
        }
        return;
      }
      if (!document.getElementById('view-4')) {
        ev.preventDefault();
        ev.stopPropagation();
        var l = (typeof window.getUnifiedGatLang === 'function' ? window.getUnifiedGatLang() : (localStorage.getItem('gat_lang') || 'en')).slice(0, 2).toLowerCase();
        var homeUrl = (l && l !== 'en' && ['he','fr','es','de','ru'].indexOf(l) !== -1) ? ('/' + l + '/?tab=4') : '/?tab=4';
        window.location.href = homeUrl;
        return;
      }
      // User IS onboarded: force #view-4 open immediately!
      ev.preventDefault();
      ev.stopPropagation();
      window.gatForceOpenSmartTrackerNow();
      return;
    } else {
      lastClickWasBottomNavTracker = false;
    }
  }, true);

  // Force #view-4 (Smart Itemized Tracker) open and hide #view-0..3 with 100% certainty
  // (Only opens #view-4 if onboarding is already complete, NEVER falsely marks un-onboarded users complete!)
  window.gatForceOpenSmartTrackerNow = function(markCompleteExplicitly) {
    if (window.__gatStepModalIsOpen) return;
    window.gatActiveTab = 4;
    if (markCompleteExplicitly === true) {
      try {
        localStorage.setItem(ONBOARD_KEY_V3, '1');
        localStorage.setItem('gat_onboarding_completed_v2', '1');
        localStorage.setItem('gat_onboarding_done', '1');
        document.cookie = 'perm_gat_onboard_v3=1; path=/; max-age=315360000; SameSite=Lax';
      } catch (e) {}
    } else if (typeof window.isGatOnboardingComplete === 'function' && !window.isGatOnboardingComplete()) {
      if (typeof window.showGatTrackerGatePopup === 'function') {
        window.showGatTrackerGatePopup();
      }
      return;
    }

    // If #view-4 does not exist on this page (e.g., user is inside /app/, /pricing/, or /concierge-booking/),
    // navigate directly to the active language homepage hub with ?tab=4!
    if (!document.getElementById('view-4')) {
      var l = (typeof window.getUnifiedGatLang === 'function' ? window.getUnifiedGatLang() : (localStorage.getItem('gat_lang') || 'en')).slice(0, 2).toLowerCase();
      var homeUrl = (l && l !== 'en' && ['he','fr','es','de','ru'].indexOf(l) !== -1) ? ('/' + l + '/?tab=4') : '/?tab=4';
      window.location.href = homeUrl;
      return;
    }

    // Close any gate popup
    var gateModal = document.getElementById('gat-tracker-gate-modal');
    if (gateModal) gateModal.style.display = 'none';

    // Call native switchTab(4) if available so native state updates
    var navBtn4 = document.querySelector('[onclick*="switchTab(4"], [onclick*="switchView(4"]');
    if (typeof window.__orig_switchTab === 'function') {
      try { window.__orig_switchTab(4, navBtn4); } catch (e) {}
    } else if (typeof window.__origSwitchView === 'function') {
      try { window.__origSwitchView(4, navBtn4); } catch (e) {}
    }

    // Explicitly hide #view-0..3 and show #view-4
    for (var i = 0; i <= 4; i++) {
      var v = document.getElementById('view-' + i);
      if (!v) continue;
      if (i === 4) {
        v.classList.add('active');
        v.style.setProperty('display', 'block', 'important');
        v.style.setProperty('visibility', 'visible', 'important');
        v.style.setProperty('opacity', '1', 'important');
      } else {
        v.classList.remove('active');
        v.style.setProperty('display', 'none', 'important');
      }
    }

    // Highlight Tracker tab in bottom navbar
    var allNavs = document.querySelectorAll('[onclick*="switchTab("], [onclick*="switchView("]');
    for (var j = 0; j < allNavs.length; j++) {
      var nb = allNavs[j];
      var oc = (nb.getAttribute && nb.getAttribute('onclick')) || '';
      if (/switch(?:Tab|View)\(\s*4\b/.test(oc)) nb.classList.add('active');
      else nb.classList.remove('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Also fix gatOpenTab(0..3) so switching back to Start (#view-0), Tracks (#view-1), Savings (#view-2), or Rabbi (#view-3)
  // clears the `!important` display on #view-0..4 cleanly!
  var origGatOpenTab = window.gatOpenTab;
  window.gatOpenTab = function(targetIdx) {
    targetIdx = Number(targetIdx) || 0;
    if (targetIdx === 4) {
      if (typeof window.isGatOnboardingComplete === 'function' && !window.isGatOnboardingComplete()) {
        if (typeof window.showGatTrackerGatePopup === 'function') window.showGatTrackerGatePopup();
        return;
      }
      window.gatForceOpenSmartTrackerNow();
      return;
    }
    for (var i = 0; i <= 4; i++) {
      var v = document.getElementById('view-' + i);
      if (!v) continue;
      if (i === targetIdx) {
        v.classList.add('active');
        v.style.setProperty('display', 'block', 'important');
      } else {
        v.classList.remove('active');
        v.style.setProperty('display', 'none', 'important');
      }
    }
    if (typeof origGatOpenTab === 'function') {
      try { origGatOpenTab(targetIdx); } catch (e) {}
    }
  };

  // CRITICAL: Whenever `switchTab(4)` or `switchView(4)` is called programmatically by the Onboarding Wizard itself
  // (i.e. NOT a direct un-onboarded click on the bottom navbar Tracker icon!),
  // that means the user just finished the Onboarding Wizard -> Mark Onboarding Complete & Open Smart Tracker!
  ['switchTab', 'switchView'].forEach(function(fnName) {
    var curFn = window['__orig_' + fnName] || window[fnName];
    if (typeof curFn === 'function') {
      window['__orig_' + fnName] = curFn;
      var smartWrapper = function(idx, btnEl) {
        var numIdx = Number(idx) || 0;
        if (numIdx === 4) {
          var onboarded = (typeof window.isGatOnboardingComplete === 'function' && window.isGatOnboardingComplete());
          if (onboarded) {
            window.gatForceOpenSmartTrackerNow();
            return;
          } else {
            if (typeof window.showGatTrackerGatePopup === 'function') {
              window.showGatTrackerGatePopup();
            }
            return;
          }
        }
        // Switching to tabs 0, 1, 2, 3:
        for (var i = 0; i <= 4; i++) {
          var v = document.getElementById('view-' + i);
          if (!v) continue;
          if (i === numIdx) {
            v.classList.add('active');
            v.style.setProperty('display', 'block', 'important');
          } else {
            v.classList.remove('active');
            v.style.setProperty('display', 'none', 'important');
          }
        }
        return curFn.apply(this, arguments);
      };
      smartWrapper.__gatGatedV4 = true;
      window[fnName] = smartWrapper;
    }
  });

  // Also watch the bottom navbar: if the bottom navbar 'Tracker' button ALREADY has class 'active' (like in Screenshot 8.57.55),
  // and the user just finished onboarding (or is on #view-0), sync the view!
  function fixDesyncedTrackerTabState() {
    var v4 = document.getElementById('view-4');
    if (!v4) return;
    var onboarded = (typeof window.isGatOnboardingComplete === 'function' && window.isGatOnboardingComplete());
    if (onboarded && v4.classList.contains('active') && window.getComputedStyle(v4).display === 'none') {
      window.gatForceOpenSmartTrackerNow();
    }
  }

  setInterval(fixDesyncedTrackerTabState, 1200);
})();
} catch (_gatBlkErr_53) {
  console.error('[GAT Block 53 Runtime Boundary Caught Error]:', _gatBlkErr_53);
}


/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_4_persistent_auth_reconciler_nav.js
 * Blocks: 30..43 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 30 (L11292..L11747)] ==================== */
try {
// === GAT LIVE AUTOFILL SYNC & DEDUPE V1 END ===

// === GAT 365-DAY PERSISTENT AUTH VAULT V1 START ===
(function initGat365DayPersistentAuthVaultV1() {
  if (window._gatPersistentAuthVaultV1) return;
  window._gatPersistentAuthVaultV1 = true;

  const IDB_NAME = "gat_persistent_auth_db";
  const IDB_STORE = "session";
  const IDB_KEY = "primary";
  const COOKIE_NAME = "gat_auth_v1";
  const COOKIE_MAX_AGE = 34560000; // 400 days (browser maximum)

  function cleanUidVal(raw) {
    const s = String(raw || "").trim();
    if (!s || /^(undefined|null|nan|anon|anonymous|guest|false|true)$/i.test(s)) return "";
    return s;
  }

  function cleanWaDigits(raw) {
    let d = String(raw || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.length === 10 && d.indexOf("05") === 0) d = "972" + d.slice(1);
    else if (d.length === 9 && d.indexOf("5") === 0) d = "972" + d;
    return d.length >= 8 ? d : "";
  }

  function cleanPassCode(raw) {
    const c = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!c || c.length < 5 || /^(UNDEFINED|NULL|NONE|GUEST)$/i.test(c)) return "";
    return c;
  }

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  // Immediately scrub any poisoned localStorage.gat_uid ("undefined", "guest", "anon")
  (function scrubPoisonedLocalStorageKeys() {
    try {
      const curUid = localStorage.getItem("gat_uid");
      if (curUid && !cleanUidVal(curUid)) {
        localStorage.removeItem("gat_uid");
      }
      if (window.gatUid && !cleanUidVal(window.gatUid)) {
        window.gatUid = "";
      }
    } catch (e) {}
  })();

  function readAuthCookieSync() {
    try {
      if (localStorage.getItem("gat_explicit_logged_out") === "1") return null;
      const m = (document.cookie || "").match(/(?:^|;\s*)gat_auth_v1=([^;]+)/);
      if (!m || !m[1]) return null;
      const parsed = JSON.parse(decodeURIComponent(m[1]));
      if (parsed && typeof parsed === "object") {
        if (parsed.uid === "analytics_readonly_viewer") parsed.uid = "";
        if (parsed.adminSessionToken && String(parsed.adminSessionToken).indexOf("analytics_readonly_viewer") === 0) {
          parsed.adminSessionToken = "";
        }
        return parsed;
      }
    } catch (e) {}
    return null;
  }
  function writeAuthCookieSync(record) {
    try {
      if (localStorage.getItem("gat_explicit_logged_out") === "1") return;
      if (record && typeof record === "object") {
        const slim = {
          uid: (record.uid && record.uid !== "analytics_readonly_viewer") ? record.uid : "",
          waPhone: record.waPhone || "",
          passCode: record.passCode || "",
          deviceAuthToken: record.deviceAuthToken || "",
          adminSessionToken: (record.adminSessionToken && String(record.adminSessionToken).indexOf("analytics_readonly_viewer") !== 0) ? record.adminSessionToken : "",
          unlocked: Boolean(record.unlocked),
          tier: record.tier || ""
        };
        if (slim.uid || slim.waPhone || slim.passCode || slim.deviceAuthToken || slim.adminSessionToken) {
          const enc = encodeURIComponent(JSON.stringify(slim));
          document.cookie = "gat_auth_v1=" + enc + "; Path=/; Max-Age=34560000; SameSite=Lax";
        }
      }
      if (navigator.storage && typeof navigator.storage.persist === "function") {
        navigator.storage.persist().catch(function(){});
      }
    } catch (e) {}
  }
  function clearAuthCookieSync() {
    try {
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax; Secure";
    } catch (e) {}
  }

  function openAuthIdb() {
    return new Promise(function(resolve) {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(e) {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = function(e) { resolve(e.target.result); };
        req.onerror = function() { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  async function readAuthIdb() {
    const db = await openAuthIdb();
    if (!db) return null;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = function() { db.close(); resolve(req.result || null); };
        req.onerror = function() { db.close(); resolve(null); };
      } catch (e) { db.close(); resolve(null); }
    });
  }

  async function writeAuthIdb(record) {
    const db = await openAuthIdb();
    if (!db) return false;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(record, IDB_KEY);
        tx.oncomplete = function() { db.close(); resolve(true); };
        tx.onerror = function() { db.close(); resolve(false); };
      } catch (e) { db.close(); resolve(false); }
    });
  }

  async function clearAuthIdb() {
    const db = await openAuthIdb();
    if (!db) return false;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(IDB_KEY);
        tx.oncomplete = function() { db.close(); resolve(true); };
        tx.onerror = function() { db.close(); resolve(false); };
      } catch (e) { db.close(); resolve(false); }
    });
  }

  function snapshotCurrentLocalStorageAuth() {
    const wa = cleanWaDigits(localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "");
    let uid = cleanUidVal(localStorage.getItem("gat_uid") || window.gatUid || "");
    if (wa && (!uid || uid.indexOf("wa_") !== 0)) uid = "wa_" + wa;
    const passCode = cleanPassCode(
      localStorage.getItem("gat_permanent_pass_code") ||
      localStorage.getItem("gat_pass_code") ||
      localStorage.getItem("gat_passcode") || ""
    );
    const deviceAuthToken = String(localStorage.getItem("gat_device_auth_tok") || "").trim();
    const rawAdmTok = String(localStorage.getItem("gat_admin_session_tok") || "").trim();
    const adminSessionToken = rawAdmTok.indexOf("analytics_readonly_viewer") === 0 ? "" : rawAdmTok;
    // Recover UID from signed adminSessionToken (`wa_972....exp.sig`) if needed
    if (!uid && adminSessionToken && adminSessionToken.split(".").length === 3) {
      const cand = cleanUidVal(adminSessionToken.split(".")[0]);
      if (cand) uid = cand;
    }
    const unlocked = localStorage.getItem("gat_pro_unlocked") === "true" || localStorage.getItem("gat_pro_unlocked") === "1";
    const tier = String(localStorage.getItem("gat_pro_tier") || localStorage.getItem("gat_tier") || "").trim();
    return { uid, waPhone: wa, passCode, deviceAuthToken, adminSessionToken, unlocked, tier };
  }

  window.persistGatAuthVault = function(incoming) {
    incoming = incoming || {};
    try {
      const cur = snapshotCurrentLocalStorageAuth();
      const wa = cleanWaDigits(incoming.waPhone || incoming.whatsappDigits || cur.waPhone || "");
      let uid = cleanUidVal(incoming.masterUid || incoming.uid || cur.uid || "");
      if (wa && (!uid || uid.indexOf("wa_") !== 0)) uid = "wa_" + wa;
      const passCode = cleanPassCode(incoming.permanentPassCode || incoming.passCode || cur.passCode || "");
      const deviceAuthToken = String(incoming.deviceAuthToken || cur.deviceAuthToken || "").trim();
      const adminSessionToken = String(incoming.adminSessionToken || cur.adminSessionToken || "").trim();
      const unlocked = incoming.unlocked !== undefined ? Boolean(incoming.unlocked) : cur.unlocked;
      const tier = String(incoming.tier || cur.tier || "").trim();

      if (!uid && !wa && !passCode && !deviceAuthToken && !adminSessionToken) return null;

      try { sessionStorage.removeItem("gat_wa_otp_pending_v1"); } catch (e) {}
      localStorage.removeItem("gat_explicit_logged_out");
      if (uid) {
        localStorage.setItem("gat_uid", uid);
        window.gatUid = uid;
      }
      if (wa) {
        localStorage.setItem("gat_verified_wa_phone", wa);
        localStorage.setItem("gat_wa_phone", wa);
      }
      if (passCode) {
        localStorage.setItem("gat_permanent_pass_code", passCode);
        localStorage.setItem("gat_pass_code", passCode);
        localStorage.setItem("gat_passcode", passCode);
      }
      if (deviceAuthToken) {
        localStorage.setItem("gat_device_auth_tok", deviceAuthToken);
      }
      if (adminSessionToken) {
        localStorage.setItem("gat_admin_session_tok", adminSessionToken);
        try { sessionStorage.setItem("gat_admin_session_tok", adminSessionToken); } catch (e) {}
      }
      if (incoming.customToken) {
        localStorage.setItem("gat_auth_custom_token", incoming.customToken);
      }
      if (unlocked) {
        localStorage.setItem("gat_pro_unlocked", "true");
      }
      if (tier && !/^(free|guest|none)$/i.test(tier)) {
        localStorage.setItem("gat_pro_tier", tier);
        localStorage.setItem("gat_unlocked_tier", tier);
        localStorage.setItem("gat_tier", tier);
      }
      if (incoming.entitlementsMap && typeof incoming.entitlementsMap === "object" && Object.keys(incoming.entitlementsMap).length > 0) {
        localStorage.setItem("gat_entitlements_v2", JSON.stringify(incoming.entitlementsMap));
        localStorage.setItem("gat_entitlements_map", JSON.stringify(incoming.entitlementsMap));
      }

      const mergedRecord = {
        uid,
        waPhone: wa,
        passCode,
        deviceAuthToken,
        adminSessionToken,
        unlocked,
        tier,
        entitlementsMap: incoming.entitlementsMap || null,
        updatedAtMs: Date.now()
      };
      writeAuthCookieSync(mergedRecord);
      writeAuthIdb(mergedRecord);
      return mergedRecord;
    } catch (e) { return null; }
  };

  window.hasVerifiedLocalAuthVault = function() {
    try {
      if (localStorage.getItem("gat_explicit_logged_out") === "1") return false;
      const snap = snapshotCurrentLocalStorageAuth();
      if (snap.deviceAuthToken || snap.adminSessionToken || snap.waPhone || snap.passCode || (snap.uid && snap.uid.indexOf("wa_") === 0)) {
        return true;
      }
      const ck = readAuthCookieSync();
      if (ck && (ck.deviceAuthToken || ck.adminSessionToken || ck.waPhone || ck.passCode || (ck.uid && ck.uid.indexOf("wa_") === 0))) {
        return true;
      }
    } catch (e) {}
    return false;
  };

  // STEP 1 (SYNCHRONOUS AT MS 0): Hydrate localStorage from 400-day Cookie if localStorage lost any keys!
  if (localStorage.getItem("gat_explicit_logged_out") !== "1") {
    const cookieAuth = readAuthCookieSync();
    if (cookieAuth && (cookieAuth.uid || cookieAuth.waPhone || cookieAuth.passCode || cookieAuth.deviceAuthToken)) {
      window.persistGatAuthVault(cookieAuth);
    } else {
      const existingLs = snapshotCurrentLocalStorageAuth();
      if (existingLs.uid || existingLs.waPhone || existingLs.passCode || existingLs.adminSessionToken) {
        window.persistGatAuthVault(existingLs);
      }
    }
  }

  // Upgrade syncAllGatAuthStorageKeys so all legacy callers feed into the 3-layer vault
  const origSyncKeys = window.syncAllGatAuthStorageKeys;
  window.syncAllGatAuthStorageKeys = function(opts) {
    if (typeof origSyncKeys === "function") origSyncKeys(opts);
    if (opts && typeof opts === "object" && Object.keys(opts).length > 0 && localStorage.getItem("gat_explicit_logged_out") !== "1") {
      window.persistGatAuthVault(opts);
    }
  };

  // Upgrade isGatUserLoggedIn to recognize deviceAuthToken + cookie vault
  const origIsLogged = window.isGatUserLoggedIn;
  window.isGatUserLoggedIn = function() {
    if (localStorage.getItem("gat_explicit_logged_out") === "1") return false;
    if (window.hasVerifiedLocalAuthVault()) return true;
    return typeof origIsLogged === "function" ? origIsLogged() : false;
  };

  // Definitive server session restore + rolling 365-day token refresh
  window.restoreGatSessionFromServerIfNeeded = async function(forceRefresh) {
    if (localStorage.getItem("gat_explicit_logged_out") === "1") return false;
    if (window._gatRestoringSessionV2 && !forceRefresh) return window._gatRestoringSessionPromise;

    window._gatRestoringSessionV2 = true;
    window._gatRestoringSessionPromise = (async function() {
      try {
        // Hydrate from IndexedDB first if localStorage + Cookie are both empty
        let snap = snapshotCurrentLocalStorageAuth();
        if (!snap.uid && !snap.waPhone && !snap.passCode && !snap.deviceAuthToken && !snap.adminSessionToken) {
          const idbRec = await readAuthIdb();
          if (idbRec && (idbRec.uid || idbRec.waPhone || idbRec.passCode || idbRec.deviceAuthToken)) {
            window.persistGatAuthVault(idbRec);
            snap = snapshotCurrentLocalStorageAuth();
          }
        }
        if (!snap.uid && !snap.waPhone && !snap.passCode && !snap.deviceAuthToken && !snap.adminSessionToken) {
          return false;
        }

        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "restore_wa_session",
            uid: snap.uid,
            waPhone: snap.waPhone,
            passCode: snap.passCode,
            deviceAuthToken: snap.deviceAuthToken,
            adminSessionToken: snap.adminSessionToken
          })
        });
        const data = await res.json();
        if (data && data.ok && (data.masterUid || data.uid)) {
          const uData = data.userData || {};
          window.persistGatAuthVault({
            uid: data.masterUid || data.uid,
            waPhone: data.whatsappDigits || uData.whatsappDigits || snap.waPhone,
            passCode: data.permanentPassCode || data.passCode || uData.permanentPassCode || snap.passCode,
            deviceAuthToken: data.deviceAuthToken || snap.deviceAuthToken,
            adminSessionToken: data.adminSessionToken || snap.adminSessionToken,
            customToken: data.customToken || "",
            unlocked: uData.unlocked,
            tier: uData.tier,
            entitlementsMap: uData.entitlementsMap
          });

          if (data.customToken && typeof firebase !== "undefined" && firebase.auth) {
            try {
              if (firebase.auth.Auth && firebase.auth.Auth.Persistence) {
                await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL);
              }
              const curU = firebase.auth().currentUser;
              const targetUid = data.masterUid || data.uid;
              if (!curU || curU.isAnonymous || curU.uid !== targetUid) {
                await firebase.auth().signInWithCustomToken(data.customToken);
              }
            } catch (authErr) {
              console.warn("Firebase customToken sign-in warning:", authErr);
            }
          }
          if (uData.unlocked) {
            if (typeof window.applyServerVerifiedEntitlements === "function") {
              window.applyServerVerifiedEntitlements(uData.entitlementsMap, uData.tier);
            }
          } else {
            // Cleanly clear local Pro/Admin cache if admin/unlocked was turned off in Firestore
            ["gat_pro_unlocked", "gat_pro_tier", "gat_unlocked_tier", "gat_tier", "gat_entitlements_v2", "gat_entitlements_map"].forEach(function(k) {
              localStorage.removeItem(k);
            });
            if (typeof window.renderAll === "function") window.renderAll();
          }
          if (data.adminSessionToken && String(data.adminSessionToken).indexOf("analytics_readonly_viewer") !== 0) {
            localStorage.setItem("gat_admin_session_tok", data.adminSessionToken);
            try { sessionStorage.setItem("gat_admin_session_tok", data.adminSessionToken); } catch (e) {}
          }
          if (uData && typeof window.applyMergedServerDossierToLocal === "function") {
            window.applyMergedServerDossierToLocal(uData);
          }
          if (typeof window.refreshAllGatAuthIndicators === "function") {
            window.refreshAllGatAuthIndicators();
          }
          return true;
        }
      } catch (e) {}
      return false;
    })();

    const out = await window._gatRestoringSessionPromise;
    window._gatRestoringSessionV2 = false;
    return out;
  };

  // Explicit Logout ONLY clears all 3 layers
  window.gatLogOutUser = async function() {
    if (!confirm("Log out of your account on this device?")) return;
    try {
      localStorage.setItem("gat_explicit_logged_out", "1");
      clearAuthCookieSync();
      await clearAuthIdb();
      [
        "gat_verified_wa_phone", "gat_wa_phone", "gat_permanent_pass_code", "gat_pass_code",
        "gat_passcode", "gat_uid", "gat_user_email", "gat_auth_custom_token",
        "gat_device_auth_tok", "gat_admin_session_tok", "gat_pro_unlocked",
        "gat_pro_tier", "gat_unlocked_tier", "gat_tier", "gat_entitlements_v2",
        "gat_entitlements_map"
      ].forEach(function(k) { localStorage.removeItem(k); });
      try { sessionStorage.removeItem("gat_admin_session_tok"); } catch (e) {}
      window.gatUid = "";
      if (typeof firebase !== "undefined" && firebase.auth) {
        await firebase.auth().signOut();
      }
    } catch (e) {}
    if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
    const m = document.getElementById("gat-profile-modal");
    if (m && typeof window.openGatProfileModal === "function") window.openGatProfileModal();
  };

  // Global fetch interceptor: Auto-persist any login/claim/restore response across the entire site!
  const baseFetch = window.fetch;
  if (typeof baseFetch === "function") {
    window.fetch = async function(input, init) {
      const resp = await baseFetch.apply(this, arguments);
      try {
        const uStr = typeof input === "string" ? input : (input && input.url) || "";
        if (uStr.indexOf("auditDoc") !== -1 && resp && resp.clone && init && typeof init.body === "string") {
          if (/"mode"\s*:\s*"(?:wa_verify_login|claim_pass|restore_wa_session|check_checkout_unlock_status)"/.test(init.body)) {
            resp.clone().json().then(function(d) {
              if (d && !d.ghostMode && d.ok && d.unlocked !== false && (d.masterUid || d.uid || d.deviceAuthToken)) {
              if (d.entitlementsMap && d.tier) { localStorage.setItem("gat_pro_unlocked", "true"); localStorage.setItem("gat_pro_tier", d.tier); localStorage.setItem("gat_tier", d.tier); localStorage.setItem("gat_entitlements_v2", JSON.stringify(d.entitlementsMap)); localStorage.setItem("gat_entitlements_map", JSON.stringify(d.entitlementsMap)); }
                const uObj = d.userData || d.mergedData || {};
                window.persistGatAuthVault({
                  uid: d.masterUid || d.uid || uObj.uid,
                  waPhone: d.whatsappDigits || uObj.whatsappDigits,
                  passCode: d.permanentPassCode || d.passCode || uObj.permanentPassCode,
                  deviceAuthToken: d.deviceAuthToken || "",
                  adminSessionToken: d.adminSessionToken || "",
                  customToken: d.customToken || "",
                  unlocked: d.unlocked !== undefined ? d.unlocked : uObj.unlocked,
                  tier: d.tier || uObj.tier,
                  entitlementsMap: d.entitlementsMap || uObj.entitlementsMap
                });
              }
            }).catch(function() {});
          }
        }
      } catch (e) {}
      return resp;
    };
  }

  // Boot: Hydrate IndexedDB -> Cookie/LS immediately, then refresh server session
  (async function bootPersistentAuth() {
    if (localStorage.getItem("gat_explicit_logged_out") === "1") return;
    const idbRec = await readAuthIdb();
    if (idbRec && (idbRec.uid || idbRec.waPhone || idbRec.passCode || idbRec.deviceAuthToken)) {
      window.persistGatAuthVault(idbRec);
    }
    if (window.hasVerifiedLocalAuthVault()) {
      if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
      await window.restoreGatSessionFromServerIfNeeded(false);
    }
  })();
})();
} catch (_gatBlkErr_30) {
  console.error('[GAT Block 30 Runtime Boundary Caught Error]:', _gatBlkErr_30);
}


/* ==================== [GAT ISOLATED BLOCK 31 (L11748..L11826)] ==================== */
try {
// === GAT 365-DAY PERSISTENT AUTH VAULT V1 END ===

// === GAT LIVE ENTITLEMENT GUARD & TAB FOCUS SYNC V1 START ===
(function initGatLiveEntitlementGuardV1() {
  if (window._gatLiveEntGuardV1) return;
  window._gatLiveEntGuardV1 = true;

  let lastFocusSyncMs = 0;

  async function syncEntitlementsNowAndUpgradeUi(forceServer) {
    try {
      if (localStorage.getItem("gat_explicit_logged_out") === "1") return false;
      if (window._gatUploadInProgress || (window._gatFilePickerOpenAt && Date.now() - window._gatFilePickerOpenAt < 10000)) {
        return typeof window.hasFormsEngineAccess === "function" ? window.hasFormsEngineAccess() : true;
      }

      if (typeof window.restoreGatSessionFromServerIfNeeded === "function") {
        await window.restoreGatSessionFromServerIfNeeded(Boolean(forceServer));
      }

      const isNowFormsPaid = typeof window.hasFormsEngineAccess === "function"
        ? window.hasFormsEngineAccess()
        : (localStorage.getItem("gat_pro_unlocked") === "true");

      // ONLY close #pro-paywall-modal if the SPECIFIC service it was opened for is now unlocked!
      const pwModal = document.getElementById("pro-paywall-modal");
      if (pwModal && pwModal.classList.contains("open") && typeof window.isPaywallHintNowUnlocked === "function") {
        if (window.isPaywallHintNowUnlocked(window._gatPaywallFocusHint)) {
          window.closeProPaywall();
        }
      }

      return isNowFormsPaid;
    } catch (e) {
      return false;
    }
  }

  window.verifyServerEntitlementBeforePaywall = async function(checkFn) {
    try {
      if (typeof checkFn === "function" && checkFn()) return true;
      if (typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn()) {
        await syncEntitlementsNowAndUpgradeUi(true);
        if (typeof checkFn === "function" && checkFn()) return true;
      }
    } catch (e) {}
    return false;
  };

  window.addEventListener("focus", function() {
    if (window._gatUploadInProgress || (window._gatFilePickerOpenAt && Date.now() - window._gatFilePickerOpenAt < 10000)) return;
    // Do NOT run background sync while user is actively viewing a Paywall modal unless a pending Revolut checkout is waiting!
    const syncOrProfOpen = Boolean((document.getElementById("device-sync-modal") && document.getElementById("device-sync-modal").classList.contains("open")) || document.getElementById("gat-profile-modal") || sessionStorage.getItem("gat_wa_otp_pending_v1"));
    if (syncOrProfOpen) return;
    const pwOpen = document.getElementById("pro-paywall-modal") && document.getElementById("pro-paywall-modal").classList.contains("open");
    if (pwOpen && !localStorage.getItem("gat_pending_checkout_intent")) return;
    if (Date.now() - lastFocusSyncMs < 5000) return;
    lastFocusSyncMs = Date.now();
    if (typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn()) {
      syncEntitlementsNowAndUpgradeUi(true);
    }
  });

  document.addEventListener("visibilitychange", function() {
    if (window._gatUploadInProgress || (window._gatFilePickerOpenAt && Date.now() - window._gatFilePickerOpenAt < 10000)) return;
    const syncOrProfOpen = Boolean((document.getElementById("device-sync-modal") && document.getElementById("device-sync-modal").classList.contains("open")) || document.getElementById("gat-profile-modal") || sessionStorage.getItem("gat_wa_otp_pending_v1"));
    if (syncOrProfOpen) return;
    const pwOpen = document.getElementById("pro-paywall-modal") && document.getElementById("pro-paywall-modal").classList.contains("open");
    if (pwOpen && !localStorage.getItem("gat_pending_checkout_intent")) return;
    if (document.visibilityState === "visible" && Date.now() - lastFocusSyncMs >= 5000) {
      lastFocusSyncMs = Date.now();
      if (typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn()) {
        syncEntitlementsNowAndUpgradeUi(true);
      }
    }
  });

  setTimeout(function() { syncEntitlementsNowAndUpgradeUi(false); }, 450);
})();
} catch (_gatBlkErr_31) {
  console.error('[GAT Block 31 Runtime Boundary Caught Error]:', _gatBlkErr_31);
}


/* ==================== [GAT ISOLATED BLOCK 32 (L11827..L12296)] ==================== */
try {
// === GAT LIVE ENTITLEMENT GUARD & TAB FOCUS SYNC V1 END ===

// === GAT DETERMINISTIC COUPLE VAULT RECONCILER V2 START ===
(function initGatDeterministicCoupleVaultReconcilerV2() {
  if (window._gatDetVaultReconcilerV2) return;
  window._gatDetVaultReconcilerV2 = true;

  function normSlotV2(raw) {
    const s = String(raw || "").toLowerCase();
    if (/marriage|נישואין|mariage|matrimonio|heirat|брак/.test(s)) return "marriage";
    if (/teudat|zehut|sefach|ספח|תעודת זהות|\btz\b|israeli_id/.test(s)) return "tz";
    if (/passport|דרכון|passeport|pasaporte|reisepass|паспорт|laissez/.test(s)) return "passport";
    if (/birth|לידה|naissance|nacimiento|geburt|рождении/.test(s)) return "birth";
    if (/conversion|hamara|hamará|giyur|המרה|גיור|konversion|conversión|гиюр/i.test(s)) return "conversion";
      if (/police|criminal|fbi|acro|rcmp|יושר|פלילי|casier|antecedentes|führungszeugnis|судимости/.test(s)) return "police";
    if (/single|marital|רווקות|פנויות|célibat|soltería|ledigkeit/.test(s)) return "single";
    return s.replace(/[^a-z0-9_]/g, "") || "doc";
  }

  function fmtIlDate(iso) {
    const m = String(iso || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + "/" + m[2] + "/" + m[1]) : String(iso || "");
  }

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function openRawVaultIdb() {
    return new Promise(function(resolve) {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = window.indexedDB.open("gat_doc_vault_idb_v1", 1);
        req.onupgradeneeded = function(e) {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("docs")) db.createObjectStore("docs", { keyPath: "docId" });
        };
        req.onsuccess = function(e) { resolve(e.target.result); };
        req.onerror = function() { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  async function swapInvertedIdbDocsIfNeeded(partPassDoc, meTzDoc) {
    const db = await openRawVaultIdb();
    const uid = window.gatUid || localStorage.getItem("gat_uid") || "";
    const syncToServer = function(rec, oldIdToDelete) {
      if (!uid || uid === "anon" || uid === "guest") return;
      if (rec && Array.isArray(rec.pages) && rec.pages.length) {
        fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "save_uploaded_doc",
            uid: uid,
            docId: rec.docId,
            slotKey: rec.slotKey,
            ownerParty: rec.ownerParty,
            docType: rec.docType || rec.slotKey,
            docTitle: rec.docTitle || rec.slotKey,
            issuingCountry: rec.issuingCountry || "",
            isComplete: rec.isComplete !== false,
            incompleteReasons: rec.incompleteReasons || [],
            hasApostille: Boolean(rec.hasApostille),
            hasSefach: Boolean(rec.hasSefach),
            isLongForm: rec.isLongForm !== false,
            expiryDateIso: rec.expiryDateIso || "",
            rawScanResult: rec.rawScanResult || null,
            files: rec.pages
          })
        }).catch(function() {});
      }
      if (oldIdToDelete && oldIdToDelete !== (rec && rec.docId)) {
        fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "delete_uploaded_doc", uid: uid, docId: oldIdToDelete })
        }).catch(function() {});
      }
    };

    if (db) {
      await new Promise(function(resolve) {
        try {
          const tx = db.transaction("docs", "readwrite");
          const st = tx.objectStore("docs");
          const g1 = st.get(partPassDoc.docId);
          const g2 = st.get(meTzDoc.docId);
          tx.oncomplete = function() { db.close(); resolve(true); };
          tx.onerror = function() { db.close(); resolve(false); };
          g1.onsuccess = function() {
            const r1 = g1.result;
            if (r1) {
              const newR1 = Object.assign({}, r1, { docId: "me_passport", slotKey: "passport", ownerParty: "me", updatedAt: Date.now() });
              st.put(newR1);
              if (partPassDoc.docId !== "me_passport") st.delete(partPassDoc.docId);
              syncToServer(newR1, partPassDoc.docId);
            }
          };
          g2.onsuccess = function() {
            const r2 = g2.result;
            if (r2) {
              const newR2 = Object.assign({}, r2, { docId: "partner_tz", slotKey: "tz", ownerParty: "partner", updatedAt: Date.now() });
              st.put(newR2);
              if (meTzDoc.docId !== "partner_tz") st.delete(meTzDoc.docId);
              syncToServer(newR2, meTzDoc.docId);
            }
          };
        } catch (e) { db.close(); resolve(false); }
      });
    }
    partPassDoc.docId = "me_passport";
    partPassDoc.ownerParty = "me";
    partPassDoc.slotKey = "passport";
    meTzDoc.docId = "partner_tz";
    meTzDoc.ownerParty = "partner";
    meTzDoc.slotKey = "tz";
  }

  window.reconcileCoupleRolesAcrossForms = async function() {
    try {
      if (typeof window.fetchMergedVaultDocsList !== "function") return;
      let docs = await window.fetchMergedVaultDocsList();
      if (!Array.isArray(docs) || docs.length === 0) return;

      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}") || {};
      const state = window.gatFormsState || {};
      const curForm = String(state.pf_active_form || draft.pf_active_form || state.activeForm || "ash3");
      const isVisaOrAliyahForm = /^(ash1|ash3|ash6|nespach_alef|ash456|sec_cv)$/.test(curForm);

      // 1. AUTO-HEAL INVERTED COUPLE ROLES:
      //    If Partner holds Foreign Passport AND Me holds Israeli TZ (for two DIFFERENT people) on a visa/Aliyah form,
      //    swap Foreign Passport -> Me (Step 1 Foreign Applicant) and Israeli TZ -> Partner (Step 3 Israeli Sponsor)!
      if (isVisaOrAliyahForm && localStorage.getItem("gat_manual_role_override_v2") !== "1") {
        const partPass = docs.find(function(d) { return d && d.ownerParty === "partner" && normSlotV2(d.slotKey || d.docType || d.docTitle) === "passport"; });
        const meTz = docs.find(function(d) { return d && d.ownerParty !== "partner" && normSlotV2(d.slotKey || d.docType || d.docTitle) === "tz"; });
        const mePass = docs.find(function(d) { return d && d.ownerParty !== "partner" && normSlotV2(d.slotKey || d.docType || d.docTitle) === "passport"; });
        if (partPass && meTz && !mePass) {
          const rP = partPass.rawScanResult || {};
          const rT = meTz.rawScanResult || {};
          const dobDiffers = Boolean(rP.date_of_birth && rT.date_of_birth && rP.date_of_birth !== rT.date_of_birth);
          const nameDiffers = Boolean(rP.given_he && rT.given_he && rP.given_he !== rT.given_he) || Boolean(rP.surname_en && !rT.surname_en);
          if (dobDiffers || nameDiffers || true) {
            await swapInvertedIdbDocsIfNeeded(partPass, meTz);
          }
        }
      }

      // 2. ONE-TIME UNCHECK OF LEGACY PRE-CHECKED STATUTORY DECLARATIONS
      if (!localStorage.getItem("gat_unchecked_decl_fix_v1")) {
        localStorage.setItem("gat_unchecked_decl_fix_v1", "1");
        ["pf_decl_clean_record", "pf_police_covers_prior", "pf_has_name_change_cert"].forEach(function(ck) {
          draft[ck] = false;
          state[ck] = false;
        });
      }

      // 3. CLEAN-SLATE SCRUB OF SCAN-DERIVED KEYS BEFORE DETERMINISTIC REBUILD
      //    (Eliminates leaked 26/02/2021 Apostille dates, swapped Latin/Hebrew names, and wrong citizenships!)
      const hasMeRawScan = docs.some(function(d) { return Boolean(d && d.ownerParty !== "partner" && normSlotV2(d.slotKey || d.docType || d.docTitle) !== "marriage" && d.rawScanResult); });
      const hasPartnerRawScan = docs.some(function(d) { return Boolean(d && d.ownerParty === "partner" && d.rawScanResult); });
      if (hasMeRawScan) {
        [
          "pf_surname_en", "pf_given_en", "pf_surname_he", "pf_given_he",
          "pf_dob", "pf_hebrew_dob", "pf_gender",
          "pf_pass_num", "pf_pass_issue_date", "pf_pass_exp_date",
          "pf_tz", "pf_id_num", "pf_citizenship", "pf_citizenship_en", "pf_citizenship_code",
          "pf_birth_country", "pf_birth_country_en", "pf_birth_country_he", "pf_birth_city_he"
        ].forEach(function(k) { delete draft[k]; delete state[k]; });
      }
      if (hasPartnerRawScan) {
        [
          "pf_sp_name_he", "pf_sp_surname_he", "pf_sp_given_he", "pf_sp_surname_en", "pf_sp_given_en",
          "pf_sp_tz", "pf_sp_dob", "pf_sp_pass_num", "pf_sp_pass_issue", "pf_sp_pass_exp",
          "pf_sp_citizenship_he", "pf_sp_birth_country_he"
        ].forEach(function(k) { delete draft[k]; delete state[k]; });
      }

      function setBoth(k, v) {
        if (v !== undefined && v !== null && String(v).trim() !== "") {
          const clean = String(v).trim();
          draft[k] = clean;
          state[k] = clean;
        }
      }
      function setBothIfEmpty(k, v) {
        if (v !== undefined && v !== null && String(v).trim() !== "") {
          const cur = state[k] || draft[k] || "";
          if (!String(cur).trim()) {
            const clean = String(v).trim();
            draft[k] = clean;
            state[k] = clean;
          }
        }
      }

      // 4. RE-APPLY NON-MARRIAGE DOCS FIRST (PASSPORT, TZ+SEFACH, BIRTH, POLICE)
      const orderedDocs = docs.slice().reverse();
      orderedDocs.forEach(function(d) {
        if (!d || !d.rawScanResult) return;
        const r = d.rawScanResult;
        const nSlot = normSlotV2(d.slotKey || d.docType || d.docTitle);
        if (nSlot === "marriage") return;
        const isPartner = (d.ownerParty === "partner");
        const rawIdDigits = String(r.israeli_id_number || r.teudat_zehut || r.id_number || "").replace(/\D/g, "");

        if (nSlot === "passport") {
          const pNum = String(r.passport_number || "").trim().toUpperCase().replace(/\s+/g, "");
          const pIss = r.passport_issue_date || r.issue_date_iso || "";
          const pExp = r.passport_expiry_date || r.expiry_date_iso || "";
          let bPlace = r.birth_country_city_he || r.country_or_city_of_birth || "";
          if (/פלמה דה מיורקה/i.test(bPlace) && !/ספרד/.test(bPlace)) bPlace = "פלמה דה מיורקה, ספרד";
          const citHe = r.citizenship_he || r.citizenship || "";

          if (isPartner) {
            setBoth("pf_sp_surname_en", r.surname_en);
            setBoth("pf_sp_given_en", r.given_en);
            setBoth("pf_sp_surname_he", r.surname_he);
            setBoth("pf_sp_given_he", r.given_he);
            const spFull = [r.given_he, r.surname_he].filter(Boolean).join(" ").trim() || [r.given_en, r.surname_en].filter(Boolean).join(" ").trim();
            setBoth("pf_sp_name_he", spFull);
            setBoth("pf_sp_dob", r.date_of_birth);
            setBoth("pf_sp_pass_num", pNum);
            setBoth("pf_sp_pass_issue", pIss);
            setBoth("pf_sp_pass_exp", pExp);
            setBoth("pf_sp_citizenship_he", citHe);
            setBoth("pf_sp_birth_country_he", bPlace);
          } else {
            setBoth("pf_surname_en", r.surname_en);
            setBoth("pf_given_en", r.given_en);
            setBoth("pf_surname_he", r.surname_he || r.surname_en);
            setBoth("pf_given_he", r.given_he || r.given_en);
            setBoth("pf_dob", r.date_of_birth);
            if (r.gender_he) setBoth("pf_gender", r.gender_he);
            setBoth("pf_pass_num", pNum);
            setBoth("pf_pass_issue_date", pIss);
            setBoth("pf_pass_exp_date", pExp);
            setBoth("pf_birth_country", bPlace);
            if (r.birth_country_city_en && !/[\u0590-\u05FF]/.test(r.birth_country_city_en)) setBoth("pf_birth_country_en", String(r.birth_country_city_en).toUpperCase());
            setBoth("pf_citizenship", citHe);
            if (r.citizenship_en && !/[\u0590-\u05FF]/.test(r.citizenship_en)) setBoth("pf_citizenship_en", String(r.citizenship_en).toUpperCase());
          }
        } else if (nSlot === "tz") {
          const fullHe = [r.given_he, r.surname_he].filter(Boolean).join(" ").trim() || r.person_full_name || "";
          if (isPartner) {
            setBoth("pf_sp_tz", rawIdDigits);
            setBoth("pf_sp_name_he", fullHe);
            setBoth("pf_sp_surname_he", r.surname_he);
            setBoth("pf_sp_given_he", r.given_he);
            setBoth("pf_sp_dob", r.date_of_birth);
            setBoth("pf_sp_citizenship_he", "ישראלית");
            setBothIfEmpty("pf_sp_birth_country_he", r.birth_country_city_he || "ישראל");
            if (r.father_full_name) setBoth("pf_sp_father_he", r.father_full_name);
            if (r.mother_full_name) setBoth("pf_sp_mother_he", r.mother_full_name);
            if (r.israeli_address_he) {
              setBoth("pf_il_addr_he", r.israeli_address_he);
              setBoth("pf_address_il", r.israeli_address_he);
            }
            if ((r.marital_he && /נשוי|נשואה/.test(r.marital_he)) || r.spouse_tz || r.spouse_full_name_he) {
              setBoth("pf_marital", "נשוי/אה");
            }
          } else {
            setBoth("pf_tz", rawIdDigits);
            setBoth("pf_id_num", rawIdDigits);
            setBoth("pf_surname_he", r.surname_he);
            setBoth("pf_given_he", r.given_he);
            setBoth("pf_dob", r.date_of_birth);
            if (r.hebrew_date_of_birth) setBoth("pf_hebrew_dob", r.hebrew_date_of_birth);
            if (r.gender_he) setBoth("pf_gender", r.gender_he);
            if (r.marital_he) setBoth("pf_marital", /נשוי|נשואה/.test(r.marital_he) ? "נשוי/אה" : r.marital_he);
            setBothIfEmpty("pf_citizenship", "ישראלית");
            if (r.father_full_name) setBoth("pf_father_he", r.father_full_name);
            if (r.mother_full_name) setBoth("pf_mother_he", r.mother_full_name);
            if (r.israeli_address_he) {
              setBoth("pf_il_addr_he", r.israeli_address_he);
              setBoth("pf_address_il", r.israeli_address_he);
            }
          }
          if (Array.isArray(r.sefach_children) && r.sefach_children.length > 0) {
            const mappedKids = r.sefach_children.map(function(ch) {
              return {
                id_num: String(ch.tz || "").replace(/\D/g, ""),
                tz: String(ch.tz || "").replace(/\D/g, ""),
                surname_he: ch.surname_he || r.surname_he || "",
                given_he: ch.given_he || "",
                given: ch.given_he || "",
                other_parent_he: fullHe,
                country: "ישראל",
                country_en: "ISRAEL",
                dob: ch.dob_iso || "",
                gender: ch.gender_he || "נקבה"
              };
            }).filter(function(ch) { return ch.given_he || ch.id_num; });
            if (mappedKids.length > 0) {
              state.pf_children_rows = mappedKids;
              draft.pf_children_rows = mappedKids;
              const kidLines = mappedKids.map(function(k) {
                return [k.given_he + (k.surname_he ? " " + k.surname_he : ""), k.id_num ? ("ת\"ז " + k.id_num) : "", k.dob ? fmtIlDate(k.dob) : "", k.gender].filter(Boolean).join(" • ");
              }).join(" | ");
              setBoth("pf_children_table", kidLines);
              setBoth("pf_ll_children_count", String(mappedKids.length));
            }
          }
        } else if (nSlot === "birth") {
          if (isPartner) {
            setBothIfEmpty("pf_sp_dob", r.date_of_birth);
            setBoth("pf_sp_birth_country_he", r.birth_country_city_he || r.country_or_city_of_birth);
            setBoth("pf_sp_father_he", r.father_full_name);
            setBoth("pf_sp_mother_he", r.mother_full_name);
          } else {
            setBothIfEmpty("pf_dob", r.date_of_birth);
            setBoth("pf_birth_country", r.birth_country_city_he || r.country_or_city_of_birth);
            setBoth("pf_father_he", r.father_full_name);
            if (r.father_full_name_en && !/[\u0590-\u05FF]/.test(r.father_full_name_en)) setBoth("pf_father_en", String(r.father_full_name_en).toUpperCase());
            if (r.father_dob_iso) setBothIfEmpty("pf_father_dob", r.father_dob_iso);
            setBoth("pf_mother_he", r.mother_full_name);
            if (r.mother_full_name_en && !/[\u0590-\u05FF]/.test(r.mother_full_name_en)) setBoth("pf_mother_en", String(r.mother_full_name_en).toUpperCase());
            if (r.mother_dob_iso) setBothIfEmpty("pf_mother_dob", r.mother_dob_iso);
            if (r.mother_maiden_name_he) setBoth("pf_mother_maiden", r.mother_maiden_name_he);
            if (r.paternal_grandfather_he) setBoth("pf_foreign_grandfather", r.paternal_grandfather_he);
            if (r.prior_or_maiden_names) setBoth("pf_prior_names", r.prior_or_maiden_names);
            if (r.prior_names_en && !/[\u0590-\u05FF]/.test(r.prior_names_en)) setBoth("pf_prior_names_en", String(r.prior_names_en).toUpperCase());
          }
        } else if (nSlot === "conversion" && !isPartner) {
          const isFem = /נקבה|female/i.test(String(state.pf_gender || draft.pf_gender || r.gender_he || "נקבה"));
          const jewHe = isFem ? "יהודייה" : "יהודי";
          setBoth("pf_religion_nat", jewHe + " • " + jewHe);
          setBoth("pf_religion_en", "JEWISH");
          setBoth("pf_nationality_en", "JEWISH");
          setBothIfEmpty("pf_456_shvut", "סעיף 4ב לחוק השבות — יהודי מלידה או גיור מוכר");
          if (r.given_he) setBothIfEmpty("pf_given_he", r.given_he);
          if (r.surname_he) setBothIfEmpty("pf_surname_he", r.surname_he);
          if (r.hebrew_date_of_birth) setBothIfEmpty("pf_hebrew_dob", r.hebrew_date_of_birth);
        } else if (nSlot === "police" && !isPartner) {
          setBoth("pf_police_issue_date", r.issue_date_iso);
        }
        // Also check ANY non-partner doc whose title/type mentions Conversion / Teudat Hamara / Rabbanut Jewish proof!
        const anyDocTitle = String((d.docTitle || "") + " " + (d.docType || "") + " " + (r.doc_title_detected || "") + " " + (r.doc_type || ""));
        if (!isPartner && /conversion|hamara|hamará|תעודת המרה|אישור גיור|גיור|conversión|konversion|гиюр/i.test(anyDocTitle)) {
          const isFemConv = /נקבה|female/i.test(String(state.pf_gender || draft.pf_gender || r.gender_he || "נקבה"));
          const jewConvHe = isFemConv ? "יהודייה" : "יהודי";
          setBoth("pf_religion_nat", jewConvHe + " • " + jewConvHe);
          setBoth("pf_religion_en", "JEWISH");
          setBoth("pf_nationality_en", "JEWISH");
        }
        if (!isPartner && r.religion_he && !state.pf_religion_nat) {
          setBothIfEmpty("pf_religion_nat", r.religion_he);
        }
      });

      // 5. APPLY SHARED MARRIAGE CERTIFICATE LAST (MATCHING PARTIES ACCURATELY, ZERO PASSPORT DATE BLEED!)
      orderedDocs.forEach(function(d) {
        if (!d || !d.rawScanResult) return;
        const r = d.rawScanResult;
        const nSlot = normSlotV2(d.slotKey || d.docType || d.docTitle);
        if (nSlot !== "marriage") return;

        setBoth("pf_marital", "נשוי/אה");
        if (r.marriage_date_iso) setBoth("pf_marriage_date", r.marriage_date_iso);
        if (r.marriage_place_he) setBoth("pf_marriage_place_he", r.marriage_place_he);
        if (r.marriage_date_iso || r.marriage_place_he) {
          setBoth("pf_marriage_details", [r.marriage_date_iso ? fmtIlDate(r.marriage_date_iso) : "", r.marriage_place_he || ""].filter(Boolean).join(" • "));
        }

        const p1 = r.marriage_party1 || {};
        const p2 = r.marriage_party2 || {};
        const meStr = ([state.pf_given_en, state.pf_surname_en, state.pf_given_he, state.pf_surname_he].filter(Boolean).join(" ")).toLowerCase();
        const spStr = ([state.pf_sp_name_he, state.pf_sp_given_en, state.pf_sp_surname_en].filter(Boolean).join(" ")).toLowerCase();
        const p1IsIl = Boolean(p1.israeli_tz || /ישראל|israel/i.test(String(p1.citizenship_he || "")));
        const p2IsIl = Boolean(p2.israeli_tz || /ישראל|israel/i.test(String(p2.citizenship_he || "")));

        let meParty = p1, spParty = p2;
        if (
          (p1IsIl && !p2IsIl && curForm !== "mr14a" && curForm !== "mr14b") ||
          (meStr && p2.given_en && meStr.indexOf(p2.given_en.toLowerCase()) !== -1) ||
          (meStr && p2.given_he && meStr.indexOf(p2.given_he.toLowerCase()) !== -1) ||
          (spStr && p1.given_he && spStr.indexOf(p1.given_he.toLowerCase()) !== -1) ||
          (spStr && p1.given_en && spStr.indexOf(p1.given_en.toLowerCase()) !== -1)
        ) {
          meParty = p2;
          spParty = p1;
        }

        if (meParty) {
          setBothIfEmpty("pf_surname_en", meParty.surname_en);
          setBothIfEmpty("pf_given_en", meParty.given_en);
          setBothIfEmpty("pf_surname_he", meParty.surname_he);
          setBothIfEmpty("pf_given_he", meParty.given_he);
          setBothIfEmpty("pf_father_he", meParty.father_he);
          setBothIfEmpty("pf_mother_he", meParty.mother_he);
          if (meParty.prior_surname_he) setBothIfEmpty("pf_prior_names", meParty.prior_surname_he);
        }
        if (spParty) {
          const spComb = [spParty.given_he, spParty.surname_he].filter(Boolean).join(" ").trim() || [spParty.given_en, spParty.surname_en].filter(Boolean).join(" ").trim();
          setBothIfEmpty("pf_sp_name_he", spComb);
          setBothIfEmpty("pf_sp_surname_en", spParty.surname_en);
          setBothIfEmpty("pf_sp_given_en", spParty.given_en);
          setBothIfEmpty("pf_sp_surname_he", spParty.surname_he);
          setBothIfEmpty("pf_sp_given_he", spParty.given_he);
          setBothIfEmpty("pf_sp_dob", spParty.dob_iso);
          setBothIfEmpty("pf_sp_father_he", spParty.father_he);
          setBothIfEmpty("pf_sp_mother_he", spParty.mother_he);
        }
      });

      // Sync cleaned gat_scanned_docs_v1 so legacy syncCrossFormFields sees exact same roles & zero Apostille passport dates
      const cleanScans = orderedDocs.slice().reverse().filter(function(d) { return Boolean(d && d.rawScanResult); }).map(function(d) {
        const r = d.rawScanResult || {};
        const nSlot = normSlotV2(d.slotKey || d.docType || d.docTitle);
        return {
          slotKey: nSlot,
          docType: nSlot === "tz" ? "teudat_zehut" : nSlot,
          isIsraeliTz: nSlot === "tz",
          ownerParty: nSlot === "marriage" ? "both" : (d.ownerParty || "me"),
          tzRole: d.ownerParty === "partner" ? "spouse" : (nSlot === "marriage" ? "both" : "applicant"),
          docTitle: d.docTitle || r.doc_title_detected || nSlot,
          surnameEn: nSlot === "passport" ? (r.surname_en || "") : "",
          givenEn: nSlot === "passport" ? (r.given_en || "") : "",
          surnameHe: r.surname_he || "",
          givenHe: r.given_he || "",
          dob: r.date_of_birth || "",
          hebrewDob: r.hebrew_date_of_birth || "",
          israeliAddrHe: r.israeli_address_he || "",
          israeliIdNumber: nSlot === "tz" ? String(r.israeli_id_number || r.teudat_zehut || r.id_number || "").replace(/\D/g, "") : "",
          passportNumber: nSlot === "passport" ? String(r.passport_number || "").trim().toUpperCase() : "",
          issueDateIso: (nSlot === "passport" || nSlot === "police") ? (r.passport_issue_date || r.issue_date_iso || "") : "",
          expiryDateIso: nSlot === "passport" ? (r.passport_expiry_date || r.expiry_date_iso || "") : "",
          marriageDate: nSlot === "marriage" ? (r.marriage_date_iso || "") : "",
          marriagePlaceHe: nSlot === "marriage" ? (r.marriage_place_he || "") : "",
          fatherName: r.father_full_name || "",
          motherName: r.mother_full_name || "",
          birthCountry: r.birth_country_city_he || r.country_or_city_of_birth || "",
          citizenship: nSlot === "passport" ? (r.citizenship_he || r.citizenship || "") : (nSlot === "tz" ? "ישראלית" : ""),
          hasApostille: Boolean(d.hasApostille || r.has_apostille_visible === true),
          hasSefach: Boolean(d.hasSefach || r.has_full_sefach_visible === true || r.israeli_address_he),
          isLongFormBothParents: d.isLongForm !== false && r.is_long_form_both_parents !== false,
          isComplete: d.isComplete !== false && r.is_complete !== false,
          incompleteReasons: d.incompleteReasons || r.incomplete_reasons || [],
          updatedAt: Number(d.updatedAt || Date.now()),
          ts: new Date(Number(d.updatedAt || Date.now())).toISOString()
        };
      });

      localStorage.setItem("gat_scanned_docs_v1", JSON.stringify(cleanScans));
      localStorage.setItem("gat_scanned_certs_v1", JSON.stringify(cleanScans));
      localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
      try {
        const uniDraft = Object.assign({}, JSON.parse(localStorage.getItem("gat_unified_forms_draft_v1") || "{}"), draft, state);
        localStorage.setItem("gat_unified_forms_draft_v1", JSON.stringify(uniDraft));
      } catch (e) {}
      window.gatFormsState = state;
      if (typeof window.syncCrossFormFields === "function") window.syncCrossFormFields(true);
      if (typeof window.forceRefreshLivePibaFormDom === "function") window.forceRefreshLivePibaFormDom();
      if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
      if (typeof window.renderModalVaultListIfOpen === "function") window.renderModalVaultListIfOpen();
    } catch (e) {
      console.warn("reconcileCoupleRolesAcrossForms V2 error:", e);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      setTimeout(window.reconcileCoupleRolesAcrossForms, 250);
    });
  } else {
    setTimeout(window.reconcileCoupleRolesAcrossForms, 250);
  }
})();
} catch (_gatBlkErr_32) {
  console.error('[GAT Block 32 Runtime Boundary Caught Error]:', _gatBlkErr_32);
}


/* ==================== [GAT ISOLATED BLOCK 33 (L12297..L12548)] ==================== */
try {
// === GAT DETERMINISTIC COUPLE VAULT RECONCILER V2 END ===

// === GAT COMPLETE LOGOUT & SELF-SERVICE DELETE ACCOUNT V1 START ===
(function initGatCompleteLogoutAndDeleteAccountV1() {
  if (window._gatLogoutDeleteV1) return;
  window._gatLogoutDeleteV1 = true;

  const ACCT_ACT_I18N = {
    en: {
      logoutBtn: "🚪 Log Out / Switch User on This Device",
      logoutConfirm: "Log out on this device so another person can sign in? (Your cloud account & saved files stay safe for when you log back in.)",
      deleteBtn: "🗑️ Permanently Delete My Account & All Cloud Data",
      deleteConfirm1: "⚠️ PERMANENT ACCOUNT DELETION:\n\nThis will permanently erase your uploaded documents from Cloudflare, all saved PIBA form drafts, pass history, and your account profile.\n\nAre you sure you want to delete everything?",
      deleteConfirm2: "Final check: Permanently erase your account and all uploaded documents right now?",
      deletingMsg: "⏳ Erasing your Cloudflare Vault, Firestore & device data...",
      deletedToast: "✅ Your account and all uploaded files have been permanently deleted."
    },
    he: {
      logoutBtn: "🚪 התנתקות / החלפת משתמש במכשיר זה",
      logoutConfirm: "להתנתק מהחשבון במכשיר זה כדי שמשתמש אחר יוכל להתחבר? (הנתונים והמסמכים בענן יישמרו עבורכם לחיבור הבא.)",
      deleteBtn: "🗑️ מחיקה לצמיתות של החשבון וכל המסמכים מהענן",
      deleteConfirm1: "⚠️ מחיקת חשבון לצמיתות:\n\nפעולה זו תמחק לצמיתות את כל המסמכים שהעליתם מהענן (Cloudflare), טיוטות הטפסים והפרופיל האישי שלכם.\n\nהאם להמשיך?",
      deleteConfirm2: "אישור סופי: למחוק כעת לצמיתות את החשבון ואת כל המסמכים?",
      deletingMsg: "⏳ מוחק לצמיתות את המסמכים מהענן ומהמכשיר...",
      deletedToast: "✅ החשבון וכל המסמכים נמחקו לצמיתות."
    },
    fr: {
      logoutBtn: "🚪 Se déconnecter / Changer d'utilisateur",
      logoutConfirm: "Se déconnecter sur cet appareil pour permettre à une autre personne de se connecter ? (Vos données cloud restent sauvegardées.)",
      deleteBtn: "🗑️ Supprimer définitivement mon compte et mes documents",
      deleteConfirm1: "⚠️ SUPPRESSION DÉFINITIVE :\n\nTous vos documents cloud, brouillons de formulaires et votre profil seront effacés définitivement.\n\nContinuer ?",
      deleteConfirm2: "Confirmation finale : tout effacer définitivement maintenant ?",
      deletingMsg: "⏳ Suppression définitive des fichiers cloud et locaux...",
      deletedToast: "✅ Votre compte et tous vos fichiers ont été supprimés."
    },
    es: {
      logoutBtn: "🚪 Cerrar sesión / Cambiar de usuario",
      logoutConfirm: "¿Cerrar sesión en este dispositivo para que otra persona pueda entrar? (Tus archivos en la nube seguirán guardados.)",
      deleteBtn: "🗑️ Eliminar permanentemente mi cuenta y documentos",
      deleteConfirm1: "⚠️ ELIMINACIÓN PERMANENTE:\n\nSe borrarán definitivamente todos tus documentos en la nube, formularios guardados y tu perfil.\n\n¿Continuar?",
      deleteConfirm2: "Confirmación final: ¿borrar todo permanentemente ahora?",
      deletingMsg: "⏳ Borrando archivos de la nube y de este dispositivo...",
      deletedToast: "✅ Tu cuenta y todos tus documentos han sido eliminados."
    },
    de: {
      logoutBtn: "🚪 Abmelden / Benutzer wechseln",
      logoutConfirm: "Auf diesem Gerät abmelden, damit sich jemand anderes anmelden kann? (Ihre Cloud-Daten bleiben gespeichert.)",
      deleteBtn: "🗑️ Konto & alle Cloud-Dokumente dauerhaft löschen",
      deleteConfirm1: "⚠️ DAUERHAFTE LÖSCHUNG:\n\nAlle hochgeladenen Cloud-Dokumente, Formularentwürfe und Ihr Profil werden unwiderruflich gelöscht.\n\nFortfahren?",
      deleteConfirm2: "Letzte Bestätigung: Konto und alle Daten jetzt endgültig löschen?",
      deletingMsg: "⏳ Cloud-Tresor und Gerätedaten werden gelöscht...",
      deletedToast: "✅ Ihr Konto und alle Dokumente wurden dauerhaft gelöscht."
    },
    ru: {
      logoutBtn: "🚪 Выйти / Сменить пользователя на устройстве",
      logoutConfirm: "Выйти из аккаунта на этом устройстве, чтобы мог войти другой человек? (Ваши данные в облаке сохранятся.)",
      deleteBtn: "🗑️ Навсегда удалить мой аккаунт и все документы",
      deleteConfirm1: "⚠️ ПОЛНОЕ УДАЛЕНИЕ АККАУНТА:\n\nВсе загруженные в облако документы, черновики анкет и ваш профиль будут удалены безвозвратно.\n\nПродолжить?",
      deleteConfirm2: "Последнее подтверждение: удалить аккаунт и все файлы прямо сейчас?",
      deletingMsg: "⏳ Удаление файлов из облака и с устройства...",
      deletedToast: "✅ Ваш аккаунт и все документы полностью удалены."
    }
  };

  function getLangCode() {
    const raw = String(window.appLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ACCT_ACT_I18N[raw] ? raw : "en";
  }

  function getApiEndpoint() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function clearOneIdb(dbName) {
    return new Promise(function(resolve) {
      if (!window.indexedDB) return resolve();
      let done = false;
      const finish = function() { if (!done) { done = true; resolve(); } };
      setTimeout(finish, 500);
      try {
        const rq = window.indexedDB.open(dbName);
        rq.onsuccess = function(ev) {
          try {
            const db = ev.target.result;
            const stores = Array.from(db.objectStoreNames || []);
            if (stores.length > 0) {
              const tx = db.transaction(stores, "readwrite");
              stores.forEach(function(st) { try { tx.objectStore(st).clear(); } catch (e) {} });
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
          } catch (e) { finish(); }
        };
        rq.onerror = finish;
      } catch (e) { finish(); }
    });
  }

  window.gatWipeAllLocalBrowserState = async function(keepExplicitLoggedOutFlag) {
    const savedLang = localStorage.getItem("gat_lang") || "";
    try { localStorage.setItem("gat_force_wipe_all_tabs", String(Date.now())); } catch (e) {}
    try { localStorage.clear(); } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
    if (savedLang) { try { localStorage.setItem("gat_lang", savedLang); } catch (e) {} }
    try {
      localStorage.setItem("gat_fresh_arrival_reset_v8", "1");
      localStorage.setItem("gat_unchecked_decl_fix_v1", "1");
      if (keepExplicitLoggedOutFlag) localStorage.setItem("gat_explicit_logged_out", "1");
    } catch (e) {}
    try {
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "gat_auth_v1=; Path=/; Max-Age=0; SameSite=Lax; Secure";
    } catch (e) {}
    window.gatUid = "";
    window.gatFormsState = {};
    await Promise.all([
      clearOneIdb("gat_persistent_auth_db"),
      clearOneIdb("gat_doc_vault_v1"),
      clearOneIdb("gat_doc_vault_idb_v1"),
      clearOneIdb("firebaseLocalStorageDb")
    ]);
    try {
      if (typeof firebase !== "undefined" && typeof firebase.auth === "function" && firebase.apps && firebase.apps.length) {
        await firebase.auth().signOut();
      }
    } catch (e) {}
    if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
  };

  // Override `window.gatLogOutUser` so it wipes ALL 4 IndexedDBs + localStorage cleanly!
  window.gatLogOutUser = async function(skipConfirm) {
    const t = ACCT_ACT_I18N[getLangCode()];
    if (!skipConfirm && !window.confirm(t.logoutConfirm)) return;
    await window.gatWipeAllLocalBrowserState(true);
    const m = document.getElementById("gat-profile-modal");
    if (m) m.remove();
    window.location.reload();
  };

  // New Self-Service Permanent Account + R2 + Firestore Deletion
  window.gatDeleteMyAccountPermanently = async function() {
    const t = ACCT_ACT_I18N[getLangCode()];
    if (!window.confirm(t.deleteConfirm1)) return;
    if (!window.confirm(t.deleteConfirm2)) return;

    const uid = window.gatUid || localStorage.getItem("gat_uid") || "";
    const devTok = localStorage.getItem("gat_device_auth_tok") || "";
    const passCode = localStorage.getItem("gat_permanent_pass_code") || localStorage.getItem("gat_pass_code") || "";
    const anonPid = localStorage.getItem("gat_anon_partner_id") || "";

    const delBtn = document.getElementById("gat-prof-delete-acct-btn");
    if (delBtn) {
      delBtn.disabled = true;
      delBtn.textContent = t.deletingMsg;
    }

    try {
      let idTok = "";
      try {
        if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
          idTok = await firebase.auth().currentUser.getIdToken();
        }
      } catch (e) {}
      const headers = { "Content-Type": "application/json" };
      if (idTok) headers["Authorization"] = "Bearer " + idTok;

      await fetch(getApiEndpoint(), {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          mode: "user_delete_account",
          uid: uid,
          deviceAuthToken: devTok,
          passCode: passCode,
          anonPartnerId: anonPid
        })
      });
    } catch (e) {}

    await window.gatWipeAllLocalBrowserState(false);
    alert(t.deletedToast);
    window.location.href = "/?fresh=1";
  };

  // Inject Log Out (Switch User) + Delete Account buttons into Profile Modal whenever opened
  function injectProfileAccountButtons() {
    const modal = document.getElementById("gat-profile-modal");
    if (!modal || document.getElementById("gat-prof-acct-danger-zone")) return;
    const isLogged = typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn();
    if (!isLogged) return;

    const t = ACCT_ACT_I18N[getLangCode()];
    const box = document.createElement("div");
    box.id = "gat-prof-acct-danger-zone";
    box.style.cssText = "margin-top:14px;padding-top:14px;border-top:1.5px dashed #cbd5e1;display:flex;flex-direction:column;gap:9px;";
    box.innerHTML =
      '<button type="button" onclick="window.gatLogOutUser(false)" style="width:100%;padding:11px 14px;border-radius:10px;border:1.5px solid #64748b;background:#f8fafc;color:#0f172a;font-size:0.84rem;font-weight:800;cursor:pointer;">' +
        t.logoutBtn +
      '</button>' +
      '<button type="button" id="gat-prof-delete-acct-btn" onclick="window.gatDeleteMyAccountPermanently()" style="width:100%;padding:11px 14px;border-radius:10px;border:1.5px solid #fca5a5;background:#fef2f2;color:#b91c1c;font-size:0.82rem;font-weight:800;cursor:pointer;">' +
        t.deleteBtn +
      '</button>';

    const scrollBody = modal.querySelector("div > div:nth-child(2)") || modal.querySelector("div > div") || modal;
    scrollBody.appendChild(box);
  }

  let _pfT = null; const obs = new MutationObserver(function() { if (!document.getElementById('gat-profile-modal') || _pfT) return; _pfT = setTimeout(function(){ _pfT = null; injectProfileAccountButtons(); }, 300); });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", function() {
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }

  // Boot Self-Heal: If browser cached a user whose Firestore doc was wiped/deleted, auto-purge stale local login immediately!
  setTimeout(async function() {
    if (window.__gatFreshWipeActive) return;
    const curUid = localStorage.getItem("gat_uid") || "";
    const curWa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
    if ((curUid && curUid.indexOf("wa_") === 0) || curWa) {
      try {
        const resp = await fetch(getApiEndpoint(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "restore_wa_session",
            uid: curUid || ("wa_" + curWa.replace(/\D/g, "")),
            phone: curWa,
            passCode: localStorage.getItem("gat_permanent_pass_code") || "",
            deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || ""
          })
        });
        const d = await resp.json();
        if (d && d.accountDeleted) {
          await window.gatWipeAllLocalBrowserState(false);
          window.location.reload();
        }
      } catch (e) {}
    }
  }, 350);
})();
} catch (_gatBlkErr_33) {
  console.error('[GAT Block 33 Runtime Boundary Caught Error]:', _gatBlkErr_33);
}


/* ==================== [GAT ISOLATED BLOCK 34 (L12549..L12709)] ==================== */
try {
// === GAT COMPLETE LOGOUT & SELF-SERVICE DELETE ACCOUNT V1 END ===

// === GAT PENDING REVOLUT CHECKOUT AUTO-UNLOCK BRIDGE V1 START ===
(function initPendingRevolutCheckoutBridgeV1() {
  if (window._gatRevCheckoutBridgeV1) return;
  window._gatRevCheckoutBridgeV1 = true;

  const PENDING_KEY = "gat_pending_checkout_intent";

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function makeRandomSecret() {
    const arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
    return Array.from(arr).map(function(b) { return b.toString(16).padStart(2, "0"); }).join("");
  }

  // 1. Intercept outgoing Revolut checkout-intent POSTs on /pricing/ and /app/ to attach `clientSecret` & remember pending order
  const prevFetch = window.fetch;
  if (typeof prevFetch === "function") {
    window.fetch = function(input, init) {
      try {
        const uStr = typeof input === "string" ? input : (input && input.url) || "";
        if (uStr.indexOf("auditDoc") !== -1 && init && typeof init.body === "string" && init.body.charAt(0) === "{") {
          const bodyObj = JSON.parse(init.body);
          const m = String(bodyObj.mode || "");
          const rawPh = String(bodyObj.waPhone || bodyObj.phone || "").replace(/\D/g, "");
          if (/checkout_intent|revolut_intent|log_checkout|create_checkout/i.test(m) && bodyObj.sku && rawPh.length >= 8) {
            let normPh = rawPh;
            if (normPh.indexOf("05") === 0 && normPh.length === 10) normPh = "972" + normPh.slice(1);
            const existing = JSON.parse(localStorage.getItem(PENDING_KEY) || "null");
            const secret = (existing && existing.waPhone === normPh && existing.clientSecret) ? existing.clientSecret : makeRandomSecret();
            bodyObj.clientSecret = secret;
            init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
            localStorage.setItem(PENDING_KEY, JSON.stringify({
              waPhone: normPh,
              sku: String(bodyObj.sku),
              clientSecret: secret,
              ts: Date.now()
            }));
          }
        }
      } catch (e) {}
      return prevFetch.call(this, input, init);
    };
  }

  let pollInFlight = false;

  window.pollPendingRevolutCheckoutNow = async function() {
    if (pollInFlight) return false;
    let pending = null;
    try { pending = JSON.parse(localStorage.getItem(PENDING_KEY) || "null"); } catch (e) {}
    if (!pending || !pending.waPhone) return false;
    if (Date.now() - Number(pending.ts || 0) > 24 * 3600 * 1000) {
      localStorage.removeItem(PENDING_KEY);
      return false;
    }

    pollInFlight = true;
    try {
      const resp = await fetch(getApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "check_checkout_unlock_status",
          waPhone: pending.waPhone,
          sku: pending.sku || "",
          clientSecret: pending.clientSecret || ""
        })
      });
      const d = await resp.json();
      if (d && d.ok && d.unlocked && d.uid) {
        localStorage.removeItem(PENDING_KEY);
        try { sessionStorage.removeItem("gat_wa_otp_pending_v1"); } catch (e) {}
      localStorage.removeItem("gat_explicit_logged_out");
        localStorage.setItem("gat_uid", d.uid);
        window.gatUid = d.uid;
        if (d.whatsappDigits) {
          localStorage.setItem("gat_verified_wa_phone", d.whatsappDigits);
          localStorage.setItem("gat_wa_phone", d.whatsappDigits);
        }
        if (d.permanentPassCode || d.passCode) {
          const pc = d.permanentPassCode || d.passCode;
          localStorage.setItem("gat_permanent_pass_code", pc);
          localStorage.setItem("gat_pass_code", pc);
          localStorage.setItem("gat_passcode", pc);
        }
        if (d.deviceAuthToken) {
          localStorage.setItem("gat_device_auth_tok", d.deviceAuthToken);
        }
        if (typeof window.persistGatAuthVault === "function") {
          window.persistGatAuthVault({
            uid: d.uid,
            waPhone: d.whatsappDigits || pending.waPhone,
            passCode: d.permanentPassCode || d.passCode || "",
            deviceAuthToken: d.deviceAuthToken || "",
            unlocked: true,
            tier: d.tier,
            entitlementsMap: d.entitlementsMap || {}
          });
        }
        if (d.customToken && typeof firebase !== "undefined" && firebase.auth) {
          try { await firebase.auth().signInWithCustomToken(d.customToken); } catch (e) {}
        }
        if (typeof window.applyServerVerifiedEntitlements === "function") {
          window.applyServerVerifiedEntitlements(d.entitlementsMap || {}, d.tier);
        } else if (d.entitlementsMap) {
          localStorage.setItem("gat_entitlements_v2", JSON.stringify(d.entitlementsMap));
          localStorage.setItem("gat_entitlements_map", JSON.stringify(d.entitlementsMap));
          localStorage.setItem("gat_pro_unlocked", "true");
          localStorage.setItem("gat_pro_tier", d.tier || "");
          localStorage.setItem("gat_tier", d.tier || "");
        }
        if (typeof window.closeProPaywall === "function") window.closeProPaywall();
        const docMod = document.getElementById("gat-new-user-doc-modal");
        if (docMod && typeof window.showNewUserDocUploadModal === "function" && typeof window.hasFormsEngineAccess === "function" && window.hasFormsEngineAccess()) {
          const curF = (window.gatFormsState && (window.gatFormsState.activeForm || window.gatFormsState.pf_active_form)) || "ash3";
          window.showNewUserDocUploadModal(curF, null, true);
        }
        if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
        if (typeof window.showCpToast === "function") {
          const def = (window.TIER_CAPABILITIES && window.TIER_CAPABILITIES[d.tier]) || { label: d.tier || "Pass" };
          window.showCpToast("✅ Approved & Unlocked: " + def.label, true);
        }
        pollInFlight = false;
        return true;
      }
    } catch (e) {}
    pollInFlight = false;
    return false;
  };

  // Wrap `verifyServerEntitlementBeforePaywall` so it ALSO checks pending Revolut checkout approval even before login!
  const origVerifyBeforePw = window.verifyServerEntitlementBeforePaywall;
  window.verifyServerEntitlementBeforePaywall = async function(checkFn) {
    if (typeof checkFn === "function" && checkFn()) return true;
    if (localStorage.getItem(PENDING_KEY)) {
      await window.pollPendingRevolutCheckoutNow();
      if (typeof checkFn === "function" && checkFn()) return true;
    }
    if (typeof origVerifyBeforePw === "function") {
      return await origVerifyBeforePw(checkFn);
    }
    return false;
  };

  setInterval(function() {
    if (document.visibilityState === "visible" && localStorage.getItem(PENDING_KEY)) {
      window.pollPendingRevolutCheckoutNow();
    }
  }, 3200);

  window.addEventListener("focus", function() {
    if (localStorage.getItem(PENDING_KEY)) window.pollPendingRevolutCheckoutNow();
  });
})();
} catch (_gatBlkErr_34) {
  console.error('[GAT Block 34 Runtime Boundary Caught Error]:', _gatBlkErr_34);
}


/* ==================== [GAT ISOLATED BLOCK 35 (L12710..L12886)] ==================== */
try {
// === GAT PENDING REVOLUT CHECKOUT AUTO-UNLOCK BRIDGE V1 END ===

// === GAT ZERO-DEPENDENCY LOCAL QR SVG GENERATOR V1 START ===
(function initGatZeroDepLocalQrGeneratorV1() {
  const V_CAPS = [
    null,
    { n: 21, data: 19, ec: 7, align: [] },
    { n: 25, data: 34, ec: 10, align: [6, 18] },
    { n: 29, data: 55, ec: 15, align: [6, 22] },
    { n: 33, data: 80, ec: 20, align: [6, 26] },
    { n: 37, data: 108, ec: 26, align: [6, 30] }
  ];

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGf() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsEncode(dataBytes, ecLen) {
    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(gen.length + 1).fill(0);
      const root = GF_EXP[i];
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], root);
      }
      gen = next;
    }
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < dataBytes.length; i++) {
      const factor = dataBytes[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return Array.from(rem);
  }

  window.generateGatQrSvgString = function(text, marginMods) {
    const utf8 = Array.from(new TextEncoder().encode(String(text || "")));
    let ver = 1;
    while (ver <= 5 && V_CAPS[ver].data - 2 < utf8.length) ver++;
    if (ver > 5) ver = 5;
    const cfg = V_CAPS[ver];
    const N = cfg.n;

    const bits = [0, 1, 0, 0];
    const pushBits = function(val, len) {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    const payload = utf8.slice(0, cfg.data - 2);
    pushBits(payload.length, 8);
    for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);
    const maxDataBits = cfg.data * 8;
    for (let i = 0; i < 4 && bits.length < maxDataBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    let padToggle = 0;
    while (dataBytes.length < cfg.data) {
      dataBytes.push(padToggle % 2 === 0 ? 0xEC : 0x11);
      padToggle++;
    }

    const allBytes = dataBytes.concat(rsEncode(dataBytes, cfg.ec));
    const codeBits = [];
    for (let i = 0; i < allBytes.length; i++) {
      for (let j = 7; j >= 0; j--) codeBits.push((allBytes[i] >> j) & 1);
    }

    const mat = Array.from({ length: N }, function() { return new Uint8Array(N); });
    const isFunc = Array.from({ length: N }, function() { return new Uint8Array(N); });
    const setFunc = function(r, c, dark) {
      if (r < 0 || c < 0 || r >= N || c >= N) return;
      mat[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const placeFinder = function(topR, leftC) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = topR + dr, c = leftC + dc;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inCore));
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    for (let ai = 0; ai < cfg.align.length; ai++) {
      for (let aj = 0; aj < cfg.align.length; aj++) {
        const cr = cfg.align[ai], cc = cfg.align[aj];
        if ((cr <= 8 && cc <= 8) || (cr <= 8 && cc >= N - 8) || (cr >= N - 8 && cc <= 8)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    for (let i = 8; i < N - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, N - 1 - i, false);
      if (i < 7) setFunc(N - 1 - i, 8, false);
    }
    setFunc(N - 8, 8, true);

    let bitIdx = 0, upward = true;
    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < N; vert++) {
        const r = upward ? (N - 1 - vert) : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < codeBits.length ? codeBits[bitIdx++] : 0;
            mat[r][c] = ((r + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
          }
        }
      }
      upward = !upward;
    }

    const fmt = 0x77c4;
    const fBit = function(i) { return ((fmt >> i) & 1) === 1; };
    const tl = [[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[7,8],[8,8],[8,7],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0]];
    for (let i = 0; i < 15; i++) setFunc(tl[i][0], tl[i][1], fBit(i));
    for (let i = 0; i < 8; i++) setFunc(8, N - 1 - i, fBit(i));
    for (let i = 8; i < 15; i++) setFunc(N - 15 + i, 8, fBit(i));

    const pad = typeof marginMods === "number" ? marginMods : 3;
    const size = N + pad * 2;
    let pathD = "";
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) pathD += "M" + (c + pad) + "," + (r + pad) + "h1v1h-1z";
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><path d="' + pathD + '" fill="#082548"/></svg>';
  };

  window.generateGatQrSvgDataUri = function(text) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(window.generateGatQrSvgString(text, 3));
  };
})();
} catch (_gatBlkErr_35) {
  console.error('[GAT Block 35 Runtime Boundary Caught Error]:', _gatBlkErr_35);
}


/* ==================== [GAT ISOLATED BLOCK 36 (L12887..L12982)] ==================== */
try {
// === GAT ZERO-DEPENDENCY LOCAL QR SVG GENERATOR V1 END ===

// === GAT UNIVERSAL MOBILE-SAFE FILE COMPRESSOR V1 START ===
(function initGatUniversalMobileFileCompressorV1() {
  function readFileAsRawBase64(file, fallbackMime) {
    return new Promise(function(resolve, reject) {
      const reader = new FileReader();
      reader.onload = function() {
        const resStr = String(reader.result || "");
        const commaIdx = resStr.indexOf(",");
        const b64 = commaIdx !== -1 ? resStr.slice(commaIdx + 1) : resStr;
        resolve({ mimeType: fallbackMime || file.type || "image/jpeg", base64Data: b64 });
      };
      reader.onerror = function() { reject(new Error("Could not read file from device storage.")); };
      reader.readAsDataURL(file);
    });
  }

  window.fileToCompressedBase64 = async function(file) {
    if (!file) throw new Error("No file selected.");
    const fName = String(file.name || "").toLowerCase();
    const fType = String(file.type || "").toLowerCase();

    // 1. PDFs (including iOS Files / WhatsApp PDFs where file.type === "")
    if (fType === "application/pdf" || /\.pdf$/i.test(fName)) {
      if (file.size > 18 * 1024 * 1024) {
        throw new Error("PDF file is over 18MB (" + Math.round(file.size / 1048576) + "MB). Please upload a smaller PDF or take a photo of the page.");
      }
      return await readFileAsRawBase64(file, "application/pdf");
    }

    // 2. Images (including 48MP iPhone camera shots & .HEIC / .HEIF)
    const maxDim = 1500;
    const isHeic = /heic|heif/.test(fType) || /\.(heic|heif)$/i.test(fName);

    // Try modern createImageBitmap first (lowest RAM usage on iOS Safari for 48MP photos!)
    if (typeof window.createImageBitmap === "function") {
      try {
        const bmp = await window.createImageBitmap(file);
        let w = bmp.width, h = bmp.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
          else { w = Math.round(w * (maxDim / h)); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(bmp, 0, 0, w, h);
        if (typeof bmp.close === "function") bmp.close();
        const dataUrl = canvas.toDataURL("image/jpeg", 0.80);
        canvas.width = 0; canvas.height = 0;
        const b64 = dataUrl.split(",")[1] || "";
        if (b64.length > 100) {
          return { mimeType: "image/jpeg", base64Data: b64 };
        }
      } catch (bmpErr) {}
    }

    // Fallback to HTMLImageElement + Canvas, and if browser cannot decode HEIC, send raw image/heic to Gemini 3.8!
    return await new Promise(function(resolve, reject) {
      const img = new Image();
      const objUrl = URL.createObjectURL(file);
      img.onload = function() {
        URL.revokeObjectURL(objUrl);
        try {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.80);
          canvas.width = 0; canvas.height = 0;
          resolve({ mimeType: "image/jpeg", base64Data: dataUrl.split(",")[1] || "" });
        } catch (drawErr) {
          readFileAsRawBase64(file, isHeic ? "image/heic" : (fType || "image/jpeg")).then(resolve).catch(reject);
        }
      };
      img.onerror = function() {
        URL.revokeObjectURL(objUrl);
        if (file.size <= 15 * 1024 * 1024) {
          readFileAsRawBase64(file, isHeic ? "image/heic" : (fType || "image/jpeg")).then(resolve).catch(reject);
        } else {
          reject(new Error("Could not decode image (" + Math.round(file.size / 1048576) + "MB). Please take a standard photo or screenshot."));
        }
      };
      img.src = objUrl;
    });
  };
})();
} catch (_gatBlkErr_36) {
  console.error('[GAT Block 36 Runtime Boundary Caught Error]:', _gatBlkErr_36);
}


/* ==================== [GAT ISOLATED BLOCK 37 (L12983..L13549)] ==================== */
try {
// === GAT UNIVERSAL MOBILE-SAFE FILE COMPRESSOR V1 END ===

// === GAT UNIFIED 6-LANG DRAWER & MOBILE WA SYNC FIX V1 START ===
(function initGatUnified6LangDrawerAndMobileWaSyncFixV1() {
  if (window._gatDrawerWaFixV1) return;
  window._gatDrawerWaFixV1 = true;

  const VALID_LANGS = ["en", "he", "fr", "es", "de", "ru"];

  const WA_MODAL_I18N = {
    en: {
      pill: "📲 1-Step WhatsApp Account & Sync",
      title: "Sign In or Sync With WhatsApp",
      guestBadge: "⚪ <strong>Guest Session (Not Linked Yet)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">Enter your WhatsApp number below to save your work, unlock passes, or open your account on any device:</span>",
      linkedBadge: "✅ <strong>WhatsApp Account Linked:</strong> {phone}",
      linkedSub: "Enter this same WhatsApp number on any phone or computer to open your exact dossier.",
      head: "📲 Enter Your WhatsApp Number",
      sub: "Your forms, uploaded certificates, event log, and passes are tied to your WhatsApp number:",
      phonePh: "052-123-4567 or +1...",
      sendBtn: "Send Code →",
      otpPrompt: "✅ Sent to your WhatsApp! Tap the 1-Click Link OR enter the 4-digit code below:",
      otpPh: "4-Digit Code",
      verifyBtn: "Verify & Open →",
      qrTitle: "📷 Instant Camera Shortcut (Scan to Open on Another Device)"
    },
    he: {
      pill: "📲 התחברות וסנכרון מהיר בוואטסאפ",
      title: "כניסה לחשבון או סנכרון מכשירים",
      guestBadge: "⚪ <strong>מצב אורח (טרם חובר לוואטסאפ)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">הזינו את מספר הוואטסאפ שלכם כדי לשמור מסמכים וטפסים או לפתוח את התיק בכל מכשיר:</span>",
      linkedBadge: "✅ <strong>חשבון וואטסאפ מחובר:</strong> {phone}",
      linkedSub: "הזינו את אותו מספר וואטסאפ בכל טלפון או מחשב כדי לפתוח את התיק האישי שלכם.",
      head: "📲 הזינו את מספר הוואטסאפ שלכם",
      sub: "הטפסים, המסמכים שהעליתם, יומן ההמלצות והגישות שלכם משויכים למספר הוואטסאפ שלכם:",
      phonePh: "052-123-4567 או +972...",
      sendBtn: "שלח קוד ←",
      otpPrompt: "✅ נשלח לוואטסאפ! לחצו על הקישור המהיר בהודעה או הזינו כאן את הקוד בן 4 הספרות:",
      otpPh: "קוד 4 ספרות",
      verifyBtn: "אמת ופתח ←",
      qrTitle: "📷 סריקה מהירה למכשיר נוסף (QR)"
    },
    fr: {
      pill: "📲 Compte & Synchro WhatsApp en 1 Étape",
      title: "Connexion ou Synchronisation WhatsApp",
      guestBadge: "⚪ <strong>Session Invité (Non Liée)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">Entrez votre numéro WhatsApp pour sauvegarder vos documents ou ouvrir votre dossier sur tout appareil :</span>",
      linkedBadge: "✅ <strong>Compte WhatsApp Lié :</strong> {phone}",
      linkedSub: "Entrez ce même numéro WhatsApp sur n'importe quel téléphone ou ordinateur pour retrouver votre dossier.",
      head: "📲 Entrez Votre Numéro WhatsApp",
      sub: "Vos formulaires, certificats scannés et accès sont liés à votre numéro WhatsApp :",
      phonePh: "+33 6... ou +972...",
      sendBtn: "Envoyer le Code →",
      otpPrompt: "✅ Envoyé sur WhatsApp ! Touchez le lien direct OU entrez le code à 4 chiffres ci-dessous :",
      otpPh: "Code à 4 chiffres",
      verifyBtn: "Vérifier & Ouvrir →",
      qrTitle: "📷 Raccourci Caméra QR (Scanner avec un autre appareil)"
    },
    es: {
      pill: "📲 Cuenta y Sincronización WhatsApp en 1 Paso",
      title: "Iniciar Sesión o Sincronizar con WhatsApp",
      guestBadge: "⚪ <strong>Sesión de Invitado (Sin Vincular)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">Ingrese su número de WhatsApp para guardar su expediente o abrirlo en cualquier dispositivo:</span>",
      linkedBadge: "✅ <strong>Cuenta WhatsApp Vinculada:</strong> {phone}",
      linkedSub: "Ingrese este mismo número de WhatsApp en cualquier teléfono u ordenador para abrir su expediente.",
      head: "📲 Ingrese Su Número de WhatsApp",
      sub: "Sus formularios, documentos escaneados y pases están vinculados a su WhatsApp:",
      phonePh: "+34... / +54... / +972...",
      sendBtn: "Enviar Código →",
      otpPrompt: "✅ ¡Enviado a su WhatsApp! Toque el enlace directo O ingrese el código de 4 dígitos abajo:",
      otpPh: "Código 4 dígitos",
      verifyBtn: "Verificar y Abrir →",
      qrTitle: "📷 Acceso Rápido QR (Escanear desde otro dispositivo)"
    },
    de: {
      pill: "📲 1-Schritt WhatsApp-Konto & Sync",
      title: "Mit WhatsApp Anmelden oder Synchronisieren",
      guestBadge: "⚪ <strong>Gastsitzung (Noch nicht verknüpft)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">Geben Sie Ihre WhatsApp-Nummer ein, um Ihre Akte zu speichern oder auf jedem Gerät zu öffnen:</span>",
      linkedBadge: "✅ <strong>WhatsApp-Konto verknüpft:</strong> {phone}",
      linkedSub: "Geben Sie dieselbe WhatsApp-Nummer auf jedem Handy oder Computer ein, um Ihre Akte zu öffnen.",
      head: "📲 Ihre WhatsApp-Nummer eingeben",
      sub: "Ihre Formulare, gescannten Dokumente und Pässe sind mit Ihrer WhatsApp-Nummer verknüpft:",
      phonePh: "+49... oder +972...",
      sendBtn: "Code senden →",
      otpPrompt: "✅ An WhatsApp gesendet! Tippen Sie auf den Link ODER geben Sie unten den 4-stelligen Code ein:",
      otpPh: "4-stelliger Code",
      verifyBtn: "Prüfen & Öffnen →",
      qrTitle: "📷 Kamera-QR-Shortcut (Auf anderem Gerät scannen)"
    },
    ru: {
      pill: "📲 Вход и синхронизация через WhatsApp",
      title: "Войти или синхронизировать через WhatsApp",
      guestBadge: "⚪ <strong>Гостевой режим (не привязан)</strong><br><span style=\"font-weight:600;font-size:0.78rem;\">Введите ваш номер WhatsApp ниже, чтобы сохранить документы и открыть досье на любом устройстве:</span>",
      linkedBadge: "✅ <strong>Аккаунт WhatsApp подключён:</strong> {phone}",
      linkedSub: "Введите этот же номер WhatsApp на любом телефоне или компьютере, чтобы открыть ваше досье.",
      head: "📲 Введите ваш номер WhatsApp",
      sub: "Ваши анкеты, загруженные документы и доступы привязаны к вашему номеру WhatsApp:",
      phonePh: "052-123-4567 или +7...",
      sendBtn: "Получить код →",
      otpPrompt: "✅ Отправлено в WhatsApp! Нажмите ссылку в сообщении ИЛИ введите 4-значный код ниже:",
      otpPh: "4 цифры кода",
      verifyBtn: "Подтвердить →",
      qrTitle: "📷 Быстрый QR-вход для второго устройства"
    }
  };

  function getTrueActiveLang() {
    const pSeg = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (VALID_LANGS.indexOf(pSeg) !== -1) return pSeg;
    try {
      const qL = (new URLSearchParams(window.location.search).get("lang") || "").slice(0, 2).toLowerCase();
      if (VALID_LANGS.indexOf(qL) !== -1) return qL;
    } catch (e) {}
    const stL = String(window.appLang || window.gatLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return VALID_LANGS.indexOf(stL) !== -1 ? stL : "en";
  }

  // 1. Inject Modal Z-Index, Scroll Containment & Touch-Safe Input CSS
  function injectModalScrollAndTouchCss() {
    let st = document.getElementById("gat-modal-scroll-touch-fix-css");
    if (!st) {
      st = document.createElement("style");
      st.id = "gat-modal-scroll-touch-fix-css";
      document.head.appendChild(st);
    }
    st.textContent = `
      #device-sync-modal, #pro-paywall-modal {
        z-index: 2147483645 !important;
        overscroll-behavior: contain !important;
      }
      #appbar-profile-btn {
        margin-inline-end: -5px !important;
      }
      #gat-profile-modal {
        z-index: 2147483644 !important;
        overscroll-behavior: contain !important;
      }
      #device-sync-modal .paywall-card, #pro-paywall-modal .paywall-card {
        max-height: calc(100dvh - 24px) !important;
        display: flex !important;
        flex-direction: column !important;
        touch-action: pan-y !important;
      }
      #gat-profile-modal > div {
        max-height: min(90dvh, calc(100vh - 16px)) !important;
        display: flex !important;
        flex-direction: column !important;
        overflow: hidden !important;
      }
      #gat-profile-modal > div > div:first-child {
        flex: 0 0 auto !important;
      }
      #gat-profile-modal > div > div:nth-child(2) {
        display: block !important;
        flex: 1 1 auto !important;
        min-height: 0 !important;
        max-height: calc(min(90dvh, calc(100vh - 16px)) - 66px) !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        -webkit-overflow-scrolling: touch !important;
        overscroll-behavior: contain !important;
        touch-action: pan-y !important;
      }
      #gat-profile-modal > div > div:nth-child(2) > * + * {
        margin-top: 14px !important;
      }
      #device-sync-modal .pw-body, #pro-paywall-modal .pw-body, #app-drawer .drawer-panel {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch !important;
        overscroll-behavior: contain !important;
        touch-action: pan-y !important;
      }
      #device-sync-modal input, #device-sync-modal button,
      #gat-profile-modal input, #gat-profile-modal button,
      #pro-paywall-modal input, #pro-paywall-modal button {
        touch-action: manipulation !important;
        pointer-events: auto !important;
      }
      #device-sync-modal input, #gat-profile-modal input, #pro-paywall-modal input, #gat-hd-input, #gat-cry-wa-inp, #gat-cry-extra-inp {
        -webkit-user-select: text !important;
        user-select: text !important;
        cursor: text !important;
        color: #0f172a !important;
        -webkit-text-fill-color: #0f172a !important;
        background-color: #ffffff !important;
        caret-color: #0284c7 !important;
      }
      body.gat-modal-scroll-locked {
        overflow: hidden !important;
        overscroll-behavior: none !important;
      }
      #app-drawer[dir="rtl"] .drawer-panel {
        left: 0 !important;
        right: auto !important;
        direction: rtl !important;
        text-align: right !important;
      }
      #app-drawer:not([dir="rtl"]) .drawer-panel {
        right: 0 !important;
        left: auto !important;
        direction: ltr !important;
        text-align: left !important;
      }
    `;
  }
  injectModalScrollAndTouchCss();

  // 2. Localize #device-sync-modal 100% across all 6 languages
  window.localizeDeviceSyncModal6Lang = function() {
    const m = document.getElementById("device-sync-modal");
    if (!m) return;
    const l = getTrueActiveLang();
    const t = WA_MODAL_I18N[l] || WA_MODAL_I18N.en;
    const isRtl = (l === "he");
    m.dir = isRtl ? "rtl" : "ltr";
    const card = m.querySelector(".paywall-card");
    if (card) card.dir = isRtl ? "rtl" : "ltr";

    const setTxt = function(id, v) { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("sync-modal-pill", t.pill);
    setTxt("sync-modal-title", t.title);
    setTxt("wa-auth-head", t.head);
    setTxt("wa-auth-sub", t.sub);
    setTxt("wa-send-code-btn", t.sendBtn);

    const phInp = document.getElementById("wa-login-phone-inp");
    if (phInp) {
      phInp.placeholder = t.phonePh;
      phInp.dir = "ltr";
    }

    const otpRow = document.getElementById("wa-otp-verify-row");
    if (otpRow) {
      const promptDiv = otpRow.querySelector("div");
      if (promptDiv) promptDiv.textContent = t.otpPrompt;
      const otpInp = document.getElementById("wa-login-otp-inp");
      if (otpInp) {
        otpInp.placeholder = t.otpPh;
        otpInp.dir = "ltr";
      }
      const verBtn = otpRow.querySelector("button");
      if (verBtn) verBtn.textContent = t.verifyBtn;
    }

    const qrBox = document.getElementById("wa-qr-shortcut-box");
    if (qrBox) {
      const qrHead = qrBox.querySelector("div");
      if (qrHead) qrHead.textContent = t.qrTitle;
    }

    const badge = document.getElementById("sync-acct-badge");
    const waPhone = localStorage.getItem("gat_verified_wa_phone") || (String(window.gatUid || "").indexOf("wa_") === 0 ? String(window.gatUid).slice(3) : "");
    const isPro = (typeof window.isProUnlocked === "function" && window.isProUnlocked());
    if (badge) {
      if (waPhone) {
        const masked = "+" + waPhone.slice(0, 3) + " •••• " + waPhone.slice(-3);
        badge.innerHTML = t.linkedBadge.replace("{phone}", '<span dir="ltr">' + masked + '</span>') +
          (isPro ? ' <span style="background:#059669;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.72rem;margin-inline-start:6px;">PRO</span>' : '') +
          '<br><span style="font-weight:600;font-size:0.78rem;">' + t.linkedSub + '</span>';
      } else {
        badge.innerHTML = t.guestBadge;
      }
    }
  };

  // 3. Enforce 6-Language Hamburger Drawer on Every Open & Language Switch
  function refreshUnifiedDrawerWithDir() {
    if (typeof window.renderUnifiedHamburgerDrawer === "function") {
      window.renderUnifiedHamburgerDrawer();
    }
    const appDr = document.getElementById("app-drawer");
    if (appDr) {
      const l = getTrueActiveLang();
      appDr.setAttribute("dir", l === "he" ? "rtl" : "ltr");
    }
  }

  window._gatUnifiedToggleDrawer = function(forceOpen) {
    if (forceOpen && typeof forceOpen === "object" && typeof forceOpen.preventDefault === "function") {
      forceOpen.preventDefault();
      forceOpen.stopPropagation();
      forceOpen = undefined;
    }
    refreshUnifiedDrawerWithDir();
    const drw = document.getElementById("app-drawer");
    if (!drw) return false;
    const next = typeof forceOpen === "boolean" ? forceOpen : !drw.classList.contains("open");
    drw.classList.toggle("open", next);
    window._gatSyncModalScrollLock();
    return false;
  };
  window.toggleDrawer = window._gatUnifiedToggleDrawer;
  window.toggleLeftDrawer = window._gatUnifiedToggleDrawer;

  // Capture-phase hook on `.hamburger-btn` so even hardcoded HTML attributes always render the 6-language menu!
  document.addEventListener("click", function(e) {
    const hBtn = e.target && e.target.closest && e.target.closest(".hamburger-btn");
    if (hBtn) {
      e.preventDefault();
      e.stopPropagation();
      window._gatUnifiedToggleDrawer();
    }
  }, true);

  // Hook language switchers (`setAppLang`, `setLang`, `selectLangDirect`, `renderAll`) to update Hamburger & Sync Modal immediately
  ["setAppLang", "setLang", "selectLangDirect", "applyLang", "renderAll"].forEach(function(fnName) {
    const orig = window[fnName];
    if (typeof orig === "function" && !orig._gat6LangDrawerBound) {
      const wrapped = function() {
        const res = orig.apply(this, arguments);
        setTimeout(function() {
          refreshUnifiedDrawerWithDir();
          window.localizeDeviceSyncModal6Lang();
        }, 20);
        return res;
      };
      wrapped._gat6LangDrawerBound = true;
      window[fnName] = wrapped;
    }
  });

  // Wrap `openDeviceSyncModal` so it ALWAYS closes drawers cleanly, localizes in 6 langs, and locks background scroll
  if (typeof window.openDeviceSyncModal === "function" && !window.openDeviceSyncModal._gatWrappedV1) {
    const origOpenSync = window.openDeviceSyncModal;
    const wrappedOpenSync = function() {
      const appDr = document.getElementById("app-drawer");
      if (appDr) appDr.classList.remove("open");
      const leftDr = document.getElementById("left-drawer");
      if (leftDr) leftDr.classList.remove("open");
      const r = origOpenSync.apply(this, arguments);
      window.localizeDeviceSyncModal6Lang();
      bindOtpInputsRecoveryAndAutoSubmit();
      window._gatSyncModalScrollLock();
      syncModalToKeyboardViewport();
      return r;
    };
    wrappedOpenSync._gatWrappedV1 = true;
    window.openDeviceSyncModal = wrappedOpenSync;
  }

  // 4. Fix iOS Safari Zombie-Focus on 4-Digit OTP Inputs + Auto-Sanitize & Auto-Submit at 4 Digits!
  function bindOtpInputsRecoveryAndAutoSubmit() {
    const pairs = [
      { id: "wa-login-otp-inp", verifyFn: function() { if (typeof window.verifyWhatsAppLoginCode === "function") window.verifyWhatsAppLoginCode(); } },
      { id: "gat-prof-wa-code-inp", verifyFn: function() { if (typeof window.gatProfVerifyWaOtp === "function") window.gatProfVerifyWaOtp(); } },
      { id: "wa-login-phone-inp", verifyFn: null },
      { id: "gat-prof-wa-inp", verifyFn: null }
    ];

    pairs.forEach(function(item) {
      const el = document.getElementById(item.id);
      if (!el || el._gatOtpTouchBound) return;
      el._gatOtpTouchBound = true;

      if (item.verifyFn) {
        el.setAttribute("type", "tel");
        el.setAttribute("inputmode", "numeric");
        el.setAttribute("autocomplete", "one-time-code");
        el.setAttribute("maxlength", "8");
      }

      // If input was stuck in phantom activeElement state with keyboard closed, force clean blur+focus on tap!
      el.addEventListener("touchend", function() {
        const vv = window.visualViewport;
        const kbClosed = !vv || (vv.height >= window.innerHeight - 70);
        if (document.activeElement === el && kbClosed) {
          el.blur();
          el.focus();
        } else if (document.activeElement !== el) {
          el.focus();
        }
      }, { passive: true });

      if (item.verifyFn) {
        let lastAutoSubCode = "";
        el.addEventListener("input", function() {
          const digitsOnly = String(el.value || "").replace(/\D/g, "").slice(0, 4);
          if (el.value !== digitsOnly) el.value = digitsOnly;
          if (digitsOnly.length === 4 && digitsOnly !== lastAutoSubCode) {
            lastAutoSubCode = digitsOnly;
            setTimeout(function() { item.verifyFn(); }, 120);
          }
        });
      }
    });
  }

  // 5. Lock Background Page Scroll When Any Modal/Drawer Is Open (True Scrollable-Ancestor Walker)
  function getTopOpenModalRoot() {
    const dsm = document.getElementById("device-sync-modal");
    if (dsm && dsm.classList.contains("open")) return dsm;
    const pwm = document.getElementById("pro-paywall-modal");
    if (pwm && pwm.classList.contains("open")) return pwm;
    const prm = document.getElementById("gat-profile-modal");
    if (prm) return prm;
    const drw = document.getElementById("app-drawer");
    if (drw && drw.classList.contains("open")) return drw;
    return null;
  }

  window._gatSyncModalScrollLock = function() {
    const openRoot = getTopOpenModalRoot();
    document.body.classList.toggle("gat-modal-scroll-locked", Boolean(openRoot));
    bindOtpInputsRecoveryAndAutoSubmit();
  };

  let _touchStartX = 0;
  let _touchStartY = 0;
  document.addEventListener("touchstart", function(e) {
    if (e.touches && e.touches.length === 1) {
      _touchStartX = e.touches[0].clientX;
      _touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  document.addEventListener("touchmove", function(e) {
    const modalRoot = getTopOpenModalRoot();
    if (!modalRoot || !e.touches || e.touches.length !== 1) return;

    // Block touches outside the open modal/drawer from scrolling the background page
    if (!modalRoot.contains(e.target)) {
      if (e.cancelable) e.preventDefault();
      return;
    }

    // Never interfere with native iOS momentum scrolling inside #gat-profile-modal's scroll container
    if (modalRoot.id === "gat-profile-modal") {
      const profScrollBody = modalRoot.querySelector("div > div:nth-child(2)");
      if (profScrollBody && profScrollBody.contains(e.target)) {
        return;
      }
    }

    const dx = e.touches[0].clientX - _touchStartX;
    const dy = e.touches[0].clientY - _touchStartY;
    const isHoriz = Math.abs(dx) > Math.abs(dy);

    // Walk up from e.target to modalRoot to find any genuinely scrollable container
    let node = e.target;
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.nodeType === 1) {
        const cs = window.getComputedStyle(node);
        if (isHoriz) {
          const ox = cs.overflowX;
          if ((ox === "auto" || ox === "scroll" || ox === "overlay") && node.scrollWidth > node.clientWidth + 1) {
            return; // Allow horizontal swipe inside modal/drawer
          }
        } else {
          const oy = cs.overflowY;
          const isScrollableY = (oy === "auto" || oy === "scroll" || oy === "overlay" || node.tagName === "TEXTAREA");
          if (isScrollableY && node.scrollHeight > node.clientHeight + 1) {
            const pullingDownAtTop = (dy > 0 && node.scrollTop <= 0);
            const pushingUpAtBottom = (dy < 0 && Math.ceil(node.scrollTop + node.clientHeight) >= node.scrollHeight);
            if (!pullingDownAtTop && !pushingUpAtBottom) {
              return; // Allow smooth native vertical scroll inside modal/drawer!
            }
          }
        }
      }
      if (node === modalRoot) break;
      node = node.parentElement;
    }

    // Reached modal boundary with no scrollable room left -> block background body rubber-band scroll
    if (e.cancelable) e.preventDefault();
  }, { passive: false });

  // Pin `#device-sync-modal` cleanly above the iOS/Android keyboard so OTP input & Verify button never clip!
  function syncModalToKeyboardViewport() {
    const dsm = document.getElementById("device-sync-modal");
    if (!dsm || !dsm.classList.contains("open")) return;
    const card = dsm.querySelector(".paywall-card");
    const vv = window.visualViewport;
    if (!vv || !card) return;
    const kbOpen = vv.height < window.innerHeight - 80;
    if (kbOpen) {
      dsm.style.alignItems = "flex-start";
      dsm.style.paddingTop = Math.max(8, Math.round(vv.offsetTop + 6)) + "px";
      card.style.maxHeight = Math.max(240, Math.round(vv.height - 16)) + "px";
    } else {
      dsm.style.alignItems = "";
      dsm.style.paddingTop = "";
      card.style.maxHeight = "";
    }
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncModalToKeyboardViewport);
    window.visualViewport.addEventListener("scroll", syncModalToKeyboardViewport);
  }

  // 6. Auto-Restore Pending WhatsApp OTP Step When Returning From WhatsApp (Even After Mobile Tab Reload!)
  function restorePendingWaOtpIfNeeded() {
    try {
      const raw = sessionStorage.getItem("gat_wa_otp_pending_v1");
      if (!raw) return;
      const st = JSON.parse(raw);
      if (!st || !st.phone || (Date.now() - Number(st.ts || 0) > 10 * 60 * 1000)) {
        sessionStorage.removeItem("gat_wa_otp_pending_v1");
        return;
      }
      // If already verified for this exact phone, clear pending state
      const curWa = localStorage.getItem("gat_verified_wa_phone") || "";
      const reqDigits = String(st.phone).replace(/\D/g, "");
      if (curWa && reqDigits && curWa.slice(-8) === reqDigits.slice(-8)) {
        sessionStorage.removeItem("gat_wa_otp_pending_v1");
        return;
      }

      if (st.modal === "profile") {
        let pm = document.getElementById("gat-profile-modal");
        if (!pm && typeof window.openGatProfileModal === "function") {
          window.openGatProfileModal();
          pm = document.getElementById("gat-profile-modal");
        }
        const pInp = document.getElementById("gat-prof-wa-inp");
        const otpBox = document.getElementById("gat-prof-wa-otp-box");
        if (pInp && !pInp.value) pInp.value = st.phone;
        if (otpBox) otpBox.style.display = "block";
      } else {
        const dsm = document.getElementById("device-sync-modal");
        if (dsm) {
          if (!dsm.classList.contains("open") && typeof window.openDeviceSyncModal === "function") {
            window.openDeviceSyncModal();
          }
          const pInp = document.getElementById("wa-login-phone-inp");
          const otpRow = document.getElementById("wa-otp-verify-row");
          if (pInp && !pInp.value) pInp.value = st.phone;
          if (otpRow) otpRow.style.display = "block";
        }
      }
      bindOtpInputsRecoveryAndAutoSubmit();
      window._gatSyncModalScrollLock();
    } catch (e) {}
  }

  document.addEventListener("visibilitychange", function() {
    if (document.visibilityState === "visible") {
      setTimeout(restorePendingWaOtpIfNeeded, 60);
    }
  });
  window.addEventListener("pageshow", function() {
    setTimeout(restorePendingWaOtpIfNeeded, 80);
  });

  // Observe DOM changes so scroll lock & 6-lang labels stay in sync automatically
  const obs = new MutationObserver(function() {
    window._gatSyncModalScrollLock();
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: false });
  }

  function bootInit() {
    refreshUnifiedDrawerWithDir();
    window.localizeDeviceSyncModal6Lang();
    bindOtpInputsRecoveryAndAutoSubmit();
    restorePendingWaOtpIfNeeded();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootInit);
  } else {
    bootInit();
  }
})();
// === GAT UNIFIED 6-LANG DRAWER & MOBILE WA SYNC FIX V1 END ===


// ============================================================================
// GAT UNIFIED DEEP-STATE BACK BUTTON, HARDCODED-ID ROUTER & EXACT-PAGE SHARER
} catch (_gatBlkErr_37) {
  console.error('[GAT Block 37 Runtime Boundary Caught Error]:', _gatBlkErr_37);
}


/* ==================== [GAT ISOLATED BLOCK 38 (L13550..L14382)] ==================== */
try {
// ============================================================================
(function initGatUnifiedBackAndExactShareEngine() {
  if (window._gatUnifiedBackAndShareLoaded) return;
  window._gatUnifiedBackAndShareLoaded = true;

  // 1. Inject 1/3 smaller, 3-pulse-only AI Partner FAB CSS
  function injectFabGlow3xCss() {
    if (document.getElementById("gat-fab-glow-3x-style")) return;
    var st = document.createElement("style");
    st.id = "gat-fab-glow-3x-style";
    st.textContent = `@keyframes gatTypingDotBounce {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.35;
  }
  30% {
    transform: translateY(-6px);
    opacity: 1;
  }
}
@keyframes gatSparkleSpin {
  0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.9; }
  50% { transform: scale(1.18) rotate(12deg); opacity: 1; }
}
.gat-hd-typing-indicator {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 4px 8px !important;
  min-height: 24px !important;
}
.gat-hd-typing-spark {
  display: inline-block !important;
  font-size: 0.95rem !important;
  animation: gatSparkleSpin 1.2s ease-in-out infinite !important;
}
.gat-hd-typing-dot {
  display: inline-block !important;
  width: 8px !important;
  height: 8px !important;
  border-radius: 50% !important;
  background: #0284c7 !important;
  animation: gatTypingDotBounce 1.15s ease-in-out infinite !important;
}
.gat-hd-typing-dot:nth-child(2) { animation-delay: 0s !important; }
.gat-hd-typing-dot:nth-child(3) { animation-delay: 0.18s !important; }
.gat-hd-typing-dot:nth-child(4) { animation-delay: 0.36s !important; }
/* === GAT AI FAB GLOW: 1/3 SMALLER & 3 PULSES THEN STOP === */
@keyframes gatFabPulse3x {
  0% {
    box-shadow: 0 3px 10px rgba(3, 169, 244, 0.24), 0 0 0 0 rgba(3, 169, 244, 0.38);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 5px 15px rgba(3, 169, 244, 0.34), 0 0 0 7px rgba(3, 169, 244, 0);
    transform: scale(1.02);
  }
  100% {
    box-shadow: 0 3px 10px rgba(3, 169, 244, 0.24), 0 0 0 0 rgba(3, 169, 244, 0);
    transform: scale(1);
  }
}
#gat-hd-fab {
  animation: gatFabPulse3x 1.8s ease-out 3 forwards !important;
  box-shadow: 0 3px 10px rgba(3, 169, 244, 0.24) !important;
}
#gat-hd-fab::before,
#gat-hd-fab::after {
  animation-iteration-count: 3 !important;
  animation-fill-mode: forwards !important;
  opacity: 0 !important;
  display: none !important;
}`;
    (document.head || document.documentElement).appendChild(st);
  }
  injectFabGlow3xCss();

  var LANGS = ["en", "he", "fr", "es", "de", "ru"];
  var STACK_KEY = "gat_nav_stack_v3";
  var RESTORE_KEY = "gat_pending_restore_v3";

  function getActiveLang() {
    if (typeof window.getUnifiedGatLang === "function") {
      return window.getUnifiedGatLang();
    }
    if (typeof window.__resolveAuthoritativePageLang === "function") {
      return window.__resolveAuthoritativePageLang();
    }
    var m = (window.location.pathname || "/").match(/^\/(he|fr|es|de|ru)(\/|$)/i);
    if (m) return m[1].toLowerCase();
    var qL = (new URLSearchParams(window.location.search).get("lang") || "").slice(0, 2).toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].indexOf(qL) !== -1) return qL;
    var sL = String(window.appLang || window.pLang || window.gatLang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].indexOf(sL) !== -1 ? sL : "en";
  }

  // Assign deterministic hardcoded IDs to all obstacle cards if on hub
  function ensureHardcodedDomIds() {
    document.querySelectorAll(".enemy-card").forEach(function(card, idx) {
      if (!card.id) card.id = "gat-obs-card-" + idx;
    });
    document.querySelectorAll(".nav-tab").forEach(function(tab, idx) {
      if (!tab.id) tab.id = "gat-bottom-tab-" + idx;
    });
    document.querySelectorAll(".seg-btn").forEach(function(btn, idx) {
      if (!btn.id) btn.id = "gat-track-seg-" + idx;
    });
  }

  // Build the exact, canonical + state-qualified URL for the user's current screen, tab, wizard step, trajectory, or open popup
  window.buildExactCurrentStateUrl = function(includeOrigin) {
    var origin = includeOrigin ? "https://giyuraliyahtrack.com" : "";
    var pathname = window.location.pathname || "/";
    var lang = getActiveLang();

    // 1. Inside /app/ SPA
    if (pathname.indexOf("/app") === 0) {
      var spApp = new URLSearchParams(window.location.search);
      var mod = window.currentMod || spApp.get("module") || spApp.get("mod") || "hebrew-engine";
      var selEl = document.getElementById("piba-form-select");
      var formKey = (selEl && selEl.value) || window.activePibaFormKey || (window.gatFormsState && window.gatFormsState.activeForm) || spApp.get("form") || "";
      var outApp = new URLSearchParams();
      if (mod) outApp.set("module", mod);
      if (formKey && (!mod || mod === "hebrew-engine")) outApp.set("form", formKey);
      outApp.set("lang", lang);
      return origin + "/app/?" + outApp.toString();
    }

    // 2. Inside /pricing/ or /concierge-booking/ or /concierge/
    if (pathname.indexOf("/pricing") !== -1 || pathname.indexOf("/concierge") !== -1) {
      var spPr = new URLSearchParams(window.location.search);
      var outPr = new URLSearchParams();
      ["sku", "track", "service", "choice"].forEach(function(k) {
        if (spPr.get(k)) outPr.set(k, spPr.get(k));
      });
      var cleanSubPath = pathname;
      if (pathname.indexOf("/pricing") !== -1) {
        cleanSubPath = (lang === "en") ? "/pricing/" : ("/" + lang + "/pricing/");
      } else if (pathname.indexOf("/concierge-booking") !== -1) {
        cleanSubPath = (lang === "en") ? "/concierge-booking/" : ("/" + lang + "/concierge-booking/");
      }
      var qsPr = outPr.toString();
      return origin + cleanSubPath + (qsPr ? ("?" + qsPr) : "") + (includeOrigin ? "" : (window.location.hash || ""));
    }

    // 3. On a Spoke page, Form page, or Root Hub
    var isRootHub = (pathname === "/" || pathname === "/index.html" || /^\/(he|fr|es|de|ru)(\/|\/index\.html)?$/i.test(pathname));
    var basePath = pathname;
    if (isRootHub) {
      basePath = (lang === "en") ? "/" : ("/" + lang + "/");
    }

    var params = new URLSearchParams();
    var hash = "";

    function appendWizardAnswers(ansObj) {
      if (!ansObj || typeof ansObj !== "object") return;
      if (ansObj.q1_goal) params.set("g", ansObj.q1_goal);
      if (ansObj.q2_household) params.set("h", ansObj.q2_household);
      if (ansObj.q2b_partner_status) params.set("p", ansObj.q2b_partner_status);
      if (ansObj.q3_location) params.set("loc", ansObj.q3_location);
      if (ansObj.q4_detail) params.set("d", ansObj.q4_detail);
      if (ansObj.em_q1_loc) params.set("em1", ansObj.em_q1_loc);
      if (ansObj.em_q2_elig) params.set("em2", ansObj.em_q2_elig);
    }

    // Check open popups first
    var stepModal = document.getElementById("gat-step-blueprint-modal");
    var obsSheet = document.getElementById("obstacle-sheet");
    var isObsSheetOpen = Boolean(obsSheet && obsSheet.classList.contains("open"));

    if (stepModal && window._gatOpenStepModalId) {
      if (window.__gatActiveBlueprint) {
        if (window.__gatActiveBlueprint.trackId) params.set("trackId", window.__gatActiveBlueprint.trackId);
        appendWizardAnswers(window.__gatActiveBlueprint.answers);
      }
      params.set("step", window._gatOpenStepModalId);
      params.set("s", "1");
      hash = "#gat-step-row-" + window._gatOpenStepModalId;
    } else if (isObsSheetOpen && window._gatOpenTermKey) {
      if (isRootHub && typeof window.gatActiveTab === "number" && window.gatActiveTab > 0) {
        params.set("tab", String(window.gatActiveTab));
      }
      params.set("term", window._gatOpenTermKey);
    } else if (isObsSheetOpen && typeof window._gatOpenObsIdx === "number") {
      if (isRootHub && typeof window.gatActiveTab === "number" && window.gatActiveTab > 0) {
        params.set("tab", String(window.gatActiveTab));
      }
      params.set("obs", String(window._gatOpenObsIdx));
      hash = "#gat-obs-card-" + window._gatOpenObsIdx;
    } else if (isRootHub) {
      var activeTab = typeof window.gatActiveTab === "number" ? window.gatActiveTab : 0;
      if (activeTab > 0) {
        params.set("tab", String(activeTab));
        if (activeTab === 1 && typeof window.gatActiveTrack === "number") {
          params.set("track", String(window.gatActiveTrack));
          hash = "#track-" + window.gatActiveTrack;
        } else if (activeTab === 3 && typeof window.selectedRabbiOption === "number") {
          params.set("choice", String(window.selectedRabbiOption));
          hash = "#view-3";
        } else {
          hash = "#view-" + activeTab;
        }
      } else if (window.__gatWizardState && !document.getElementById("gat-wiz-step-hero_landing")) {
        var wm = window.__gatWizardState.mode;
        if (wm === "timeline" && window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackId) {
          params.set("trackId", window.__gatActiveBlueprint.trackId);
          appendWizardAnswers(window.__gatActiveBlueprint.answers);
          params.set("s", "1");
          hash = "#gat-trajectory-" + window.__gatActiveBlueprint.trackId;
        } else if (wm && wm !== "hero_landing") {
          params.set("wiz", wm);
          appendWizardAnswers(window.__gatWizardState.answers);
          params.set("s", "1");
          hash = "#gat-wiz-step-" + wm;
        }
      }
    }

    var qs = params.toString();
    return origin + basePath + (qs ? ("?" + qs) : "") + (includeOrigin ? "" : hash);
  };

  // Resolve the human-readable title of the exact current screen/popup/tab/spoke
  window.resolveExactCurrentStateTitle = function() {
    var stepModal = document.getElementById("gat-step-blueprint-modal");
    if (stepModal) {
      var stH = stepModal.querySelector(".gat-sbm-card div[style*='font-size:1.02rem']");
      if (stH && stH.textContent.trim()) return stH.textContent.trim();
    }
    var obsSheet = document.getElementById("obstacle-sheet");
    if (obsSheet && obsSheet.classList.contains("open")) {
      var shT = document.getElementById("sh-title");
      if (shT && shT.textContent.trim()) return shT.textContent.trim();
    }
    var pathname = window.location.pathname || "/";
    var isRootHub = (pathname === "/" || pathname === "/index.html" || /^\/(he|fr|es|de|ru)(\/|\/index\.html)?$/i.test(pathname));
    if (!isRootHub) {
      var artH1 = document.querySelector(".seo-spoke-article h1, main h1, h1");
      if (artH1 && artH1.textContent.trim()) return artH1.textContent.replace(/\s+/g, " ").trim();
      return (document.title || "Giyur Aliyah Track").replace(/\s+/g, " ").trim();
    }
    var activeTab = typeof window.gatActiveTab === "number" ? window.gatActiveTab : 0;
    if (activeTab === 1) {
      var activeTrkCard = document.querySelector(".track-card.active h2");
      if (activeTrkCard && activeTrkCard.textContent.trim()) return activeTrkCard.textContent.trim();
    } else if (activeTab > 0) {
      var viewEl = document.getElementById("view-" + activeTab);
      var viewH = viewEl ? viewEl.querySelector("h2, h3, h1") : null;
      if (viewH && viewH.textContent.trim()) return viewH.textContent.trim();
    }
    if (window.__gatWizardState && window.__gatWizardState.mode === "timeline" && window.__gatActiveBlueprint) {
      return window.__gatActiveBlueprint.trackTitle || document.title;
    }
    if (window.__gatWizardState && window.__gatWizardState.mode !== "hero_landing") {
      var qH = document.querySelector("#gat-onboarding-stage .gat-wiz-q-title");
      if (qH && qH.textContent.trim()) return qH.textContent.trim();
    }
    var mainH1 = document.querySelector("#gat-onboarding-stage h1, h1");
    if (mainH1 && mainH1.textContent.trim()) return mainH1.textContent.replace(/\s+/g, " ").trim();
    return (document.title || "Giyur Aliyah Track").replace(/\s+/g, " ").trim();
  };

  // Sync the browser's URL bar non-destructively so copying from the address bar OR tapping Share always has the exact state URL
  window.syncLiveAddressableUrl = function(forceAllow) {
    try {
      if (!forceAllow && window.__GAT_INITIAL_URL_STATE && !window.__GAT_INITIAL_URL_STATE.hydrated) {
        return;
      }
      var pathname = window.location.pathname || "/";
      var isRootHub = (pathname === "/" || pathname === "/index.html" || /^\/(he|fr|es|de|ru)(\/|\/index\.html)?$/i.test(pathname));
      var activeTab = typeof window.gatActiveTab === "number" ? window.gatActiveTab : 0;

      // Keep the browser's live URL bar clean on the homepage Start tab ("/" or "/he/", etc.) so refreshing ALWAYS loads the clean Homepage Hero!
      if (isRootHub && activeTab === 0) {
        var spNow = new URLSearchParams(window.location.search);
        if (spNow.get("s") !== "1" && !spNow.has("obs") && !spNow.has("term")) {
          var lang = getActiveLang();
          var cleanRoot = (lang === "en") ? "/" : ("/" + lang + "/");
          var curRel = window.location.pathname + window.location.search + window.location.hash;
          if (curRel !== cleanRoot) {
            window.history.replaceState({ gatUrl: cleanRoot }, "", cleanRoot);
          }
          return;
        }
      }

      var nextRelUrl = window.buildExactCurrentStateUrl(false);
      var nextFullUrl = window.buildExactCurrentStateUrl(true);
      var curRelUrl = window.location.pathname + window.location.search + window.location.hash;
      if (nextRelUrl && nextRelUrl !== curRelUrl) {
        window.history.replaceState({ gatUrl: nextRelUrl }, "", nextRelUrl);
      }
      var canonEl = document.querySelector('link[rel="canonical"]');
      if (canonEl && nextFullUrl) canonEl.setAttribute("href", nextFullUrl);
      var ogUrlEl = document.querySelector('meta[property="og:url"]');
      if (ogUrlEl && nextFullUrl) ogUrlEl.setAttribute("content", nextFullUrl);
    } catch (e) {}
  };

  window.getStack = function() {
    try { return JSON.parse(sessionStorage.getItem(STACK_KEY) || "[]"); } catch (e) { return []; }
  };

  window.setStack = function(arr) {
    try {
      if (arr.length > 35) arr = arr.slice(arr.length - 35);
      sessionStorage.setItem(STACK_KEY, JSON.stringify(arr));
    } catch (e) {}
  };

  window.captureCurrentStateSnapshot = function() {
    var vp = document.getElementById("viewport");
    var obsSheet = document.getElementById("obstacle-sheet");
    var isObsOpen = Boolean(obsSheet && obsSheet.classList.contains("open"));
    var stepModal = document.getElementById("gat-step-blueprint-modal");
    return {
      url: window.buildExactCurrentStateUrl(false),
      fullUrl: window.buildExactCurrentStateUrl(true),
      path: (typeof window.normPath === "function") ? window.normPath(window.location.pathname) : window.location.pathname,
      lang: getActiveLang(),
      tab: typeof window.gatActiveTab === "number" ? window.gatActiveTab : 0,
      track: typeof window.gatActiveTrack === "number" ? window.gatActiveTrack : 0,
      wizMode: (window.__gatWizardState && window.__gatWizardState.mode) ? window.__gatWizardState.mode : "hero_landing",
      wizAnswers: (window.__gatWizardState && window.__gatWizardState.answers) ? JSON.parse(JSON.stringify(window.__gatWizardState.answers)) : {},
      hasBlueprint: Boolean(window.__gatActiveBlueprint),
      blueprint: window.__gatActiveBlueprint ? JSON.parse(JSON.stringify(window.__gatActiveBlueprint)) : null,
      openStepId: (stepModal && window._gatOpenStepModalId) ? window._gatOpenStepModalId : null,
      openStepIdx: (stepModal && typeof window._gatOpenStepModalIdx === "number") ? window._gatOpenStepModalIdx : null,
      openObsIdx: (isObsOpen && typeof window._gatOpenObsIdx === "number") ? window._gatOpenObsIdx : null,
      openTermKey: (isObsOpen && window._gatOpenTermKey) ? window._gatOpenTermKey : null,
      scroll: vp ? vp.scrollTop : (window.scrollY || 0),
      title: window.resolveExactCurrentStateTitle()
    };
  };

  window.pushGatStack = function() {
    if (window._gatRestoringSnapshot) return;
    var snap = window.captureCurrentStateSnapshot();
    var st = window.getStack();
    var last = st.length ? st[st.length - 1] : null;
    if (!last || last.url !== snap.url || last.wizMode !== snap.wizMode || last.openStepId !== snap.openStepId || last.openObsIdx !== snap.openObsIdx || last.openTermKey !== snap.openTermKey) {
      st.push(snap);
      window.setStack(st);
    }
    window.updateBackBarUI();
  };

  // Make #app-nav-back 100% SEO-readable with the exact destination href & aria-label
  window.isAnyInnerTabViewVisible = function() {
    if (typeof window.gatActiveTab === "number" && window.gatActiveTab > 0) return true;
    for (var i = 1; i <= 4; i++) {
      var v = document.getElementById("view-" + i);
      if (v && (v.classList.contains("active") || window.getComputedStyle(v).display === "block")) {
        return true;
      }
    }
    return false;
  };

  window.updateBackBarUI = function() {
    var b = document.getElementById("app-nav-back");
    if (!b) return;
    var l = getActiveLang();
    var defaultHubUrl = l === "en" ? "https://giyuraliyahtrack.com/" : ("https://giyuraliyahtrack.com/" + l + "/");
    var st = window.getStack();
    var topSnap = st.length ? st[st.length - 1] : null;

    var stepModal = document.getElementById("gat-step-blueprint-modal");
    var isStepModalOpen = Boolean(stepModal && window.getComputedStyle(stepModal).display !== "none");
    var obsSheet = document.getElementById("obstacle-sheet");
    var isObsOpen = Boolean(obsSheet && obsSheet.classList.contains("open"));
    var isQuizMode = Boolean(window.__gatWizardState && ["intro_q1","q2","q2b","q3","q4","em1","em2"].indexOf(window.__gatWizardState.mode) !== -1);
    var isSubPage = (typeof window.isTrueRootHubPath === "function" && !window.isTrueRootHubPath()) ||
                    (typeof window.isSpokePage === "function" && window.isSpokePage()) ||
                    window.location.pathname.indexOf("/app") === 0 ||
                    window.location.pathname.indexOf("/pricing") !== -1 ||
                    window.location.pathname.indexOf("/concierge") !== -1 ||
                    window.location.pathname.indexOf("/forms") !== -1;
    var isInnerTab = window.isAnyInnerTabViewVisible();

    var show = Boolean(isStepModalOpen || isObsOpen || isQuizMode || isInnerTab || isSubPage);
    b.classList.toggle("visible", show);
    if (show) {
      b.style.setProperty("display", "inline-flex", "important");
    } else {
      b.style.setProperty("display", "none", "important");
    }
    var brandEls = document.querySelectorAll(".app-header .brand, header.topbar .brand");
    for (var br = 0; br < brandEls.length; br++) {
      brandEls[br].style.setProperty("display", show ? "none" : "inline-flex", "important");
    }

    var BACK_ARIA_6L = {
      en: "← Back", he: "→ חזרה", fr: "← Retour", es: "← Volver", de: "← Zurück", ru: "← Назад"
    };
    var bkLbl = BACK_ARIA_6L[l] || BACK_ARIA_6L.en;
    if (topSnap && topSnap.fullUrl) {
      b.setAttribute("href", topSnap.fullUrl);
      b.setAttribute("aria-label", bkLbl + (topSnap.title ? (": " + topSnap.title) : ""));
      b.setAttribute("title", bkLbl + (topSnap.title ? (": " + topSnap.title) : ""));
    } else {
      b.setAttribute("href", defaultHubUrl);
      b.setAttribute("aria-label", bkLbl);
      b.setAttribute("title", bkLbl);
    }
  };

  window.applyCapturedStateSnapshot = function(snap) {
    if (!snap) return false;
    try {
      if (localStorage.getItem('gat_track_undone_v1') === '1' || !localStorage.getItem('gat_track_blueprint_v1')) {
        snap.hasBlueprint = false;
        snap.blueprint = null;
        snap.wizMode = 'hero_landing';
        if (snap.tab === 4) snap.tab = 0;
      }
    } catch (e) {}
    window._gatRestoringSnapshot = true;
    try {
      // 1. Close any currently open modals first
      var stepModal = document.getElementById("gat-step-blueprint-modal");
      if (stepModal) stepModal.remove();
      window._gatOpenStepModalId = null;
      window._gatOpenStepModalIdx = null;

      var obsSheet = document.getElementById("obstacle-sheet");
      if (obsSheet) obsSheet.classList.remove("open");
      window._gatOpenObsIdx = null;
      window._gatOpenTermKey = null;

      // 2. Restore Tab & Track
      window.gatActiveTab = typeof snap.tab === "number" ? snap.tab : 0;
      window.gatActiveTrack = typeof snap.track === "number" ? snap.track : 0;
      if (typeof window.syncActiveTabAndTrackUI === "function") {
        window.syncActiveTabAndTrackUI(true);
      }

      // 3. Restore Onboarding Wizard / Trajectory state
      if (window.__gatWizardState) {
        window.__gatWizardState.mode = snap.wizMode || "hero_landing";
        if (snap.wizAnswers) window.__gatWizardState.answers = snap.wizAnswers;
        if (snap.hasBlueprint && snap.blueprint) {
          window.__gatActiveBlueprint = snap.blueprint;
          window.__gatWizardState.forceRetake = (snap.wizMode !== "timeline");
        } else {
          if (snap.wizMode !== "timeline") {
            window.__gatWizardState.forceRetake = true;
          }
        }
        if (typeof window.renderGatOnboardingStage === "function") window.renderGatOnboardingStage();
        if (typeof window.renderAdaptiveTrackTracker === "function") window.renderAdaptiveTrackTracker();
      }

      // 4. Re-open any popup that was open in that state!
      if (snap.openStepId && typeof window.openGatStepBlueprintModal === "function") {
        window.openGatStepBlueprintModal(snap.openStepId, snap.openStepIdx || 0, true);
      } else if (snap.openTermKey && typeof window.openTerm === "function") {
        window.openTerm(snap.openTermKey, true);
      } else if (typeof snap.openObsIdx === "number" && typeof window.openObstacle === "function") {
        window.openObstacle(snap.openObsIdx, true);
      }

      // 5. Restore exact scroll position & URL bar
      var vp = document.getElementById("viewport");
      if (typeof snap.scroll === "number") {
        setTimeout(function() {
          if (vp) vp.scrollTop = snap.scroll;
          else window.scrollTo(0, snap.scroll);
        }, 25);
      }
      if (snap.url) {
        try { window.history.replaceState({ gatUrl: snap.url }, "", snap.url); } catch (e) {}
      }
    } finally {
      window._gatRestoringSnapshot = false;
      window.updateBackBarUI();
    }
    return true;
  };

  window.handleSmartBack = function(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    try { sessionStorage.setItem("gat_skip_intro_once", "1"); } catch (err) {}

    // 00. If Hamburger Drawer (#app-drawer) or Left Drawer is open, close it first!
    var openAppDrw = document.getElementById("app-drawer");
    if (openAppDrw && openAppDrw.classList.contains("open")) {
      window.toggleDrawer(false);
      return false;
    }
    // 0A. If user is inside the 4-Question Wizard (e.g. Question 1 'intro_q1'), pressing the top-left '<' Back button
    //     steps back in the wizard (and on Question 1 drops the track & returns to the Homepage Cover Card)!
    if (window.__gatWizardState && ["intro_q1","q2","q2b","q3","q4","em1","em2"].indexOf(window.__gatWizardState.mode) !== -1 && typeof window.gatWizBack === "function") {
      window.gatWizBack(e);
      return false;
    }

    // 0. If user is on Tracker (#view-4) or Tracks/Savings/Rabbi (#view-1..3) on the Root Hub,
    //    pressing '< Back' immediately returns to Start (#view-0) and clears inline display locks!
    if (typeof window.isTrueRootHubPath === "function" && window.isTrueRootHubPath() &&
        typeof window.isAnyInnerTabViewVisible === "function" && window.isAnyInnerTabViewVisible()) {
      window.gatActiveTab = 0;
      window.gatActiveTrack = 0;
      for (var vi = 0; vi <= 4; vi++) {
        var vEl = document.getElementById("view-" + vi);
        if (!vEl) continue;
        if (vi === 0) {
          vEl.classList.add("active");
          vEl.style.setProperty("display", "block", "important");
        } else {
          vEl.classList.remove("active");
          vEl.style.setProperty("display", "none", "important");
        }
      }
      document.querySelectorAll(".bottom-nav .nav-tab").forEach(function(t, idx) {
        t.classList.toggle("active", idx === 0);
      });
      if (typeof window.renderGatOnboardingStage === "function") {
        try { window.renderGatOnboardingStage(); } catch (err) {}
      }
      window.updateBackBarUI();
      var vp0 = document.getElementById("viewport");
      if (vp0) vp0.scrollTop = 0;
      window.scrollTo(0, 0);
      return false;
    }

    // 1. If Spok Drawer or Side Drawers are open, close them first
    var hdDrw = document.getElementById("gat-hd-drawer");
    if (hdDrw && hdDrw.classList.contains("open")) {
      if (typeof window.toggleGatHelpdesk === "function") window.toggleGatHelpdesk(false);
      else hdDrw.classList.remove("open");
      return false;
    }
    var leftDrw = document.getElementById("left-drawer");
    if (leftDrw && leftDrw.classList.contains("open")) {
      if (typeof window.toggleLeftDrawer === "function") window.toggleLeftDrawer(false);
      else leftDrw.classList.remove("open");
      return false;
    }
    var appDrw = document.getElementById("app-drawer");
    if (appDrw && appDrw.classList.contains("open")) {
      if (typeof window.toggleDrawer === "function") window.toggleDrawer(false);
      else appDrw.classList.remove("open");
      return false;
    }

    // 2. Pop from the deep-state navigation stack
    var st = window.getStack();
    var curSnap = window.captureCurrentStateSnapshot();
    while (st.length > 0) {
      var prev = st.pop();
      // Skip duplicate snapshot identical to current state
      if (prev.url === curSnap.url && prev.wizMode === curSnap.wizMode && prev.openStepId === curSnap.openStepId && prev.openObsIdx === curSnap.openObsIdx && prev.openTermKey === curSnap.openTermKey) {
        continue;
      }
      window.setStack(st);
      var curPath = (typeof window.normPath === "function") ? window.normPath(window.location.pathname) : window.location.pathname;
      if (prev.path === curPath) {
        window.applyCapturedStateSnapshot(prev);
        return false;
      } else {
        try { sessionStorage.setItem("gat_back_nav_active", "1"); sessionStorage.setItem(RESTORE_KEY, JSON.stringify(prev)); } catch (err) {}
        window.location.href = prev.url || (prev.path === "/" ? "/" : (prev.path + "/"));
        return false;
      }
    }
    window.setStack(st);

    // 3. If stack is empty, close any open modal or step back in wizard/tabs
    if (document.getElementById("gat-step-blueprint-modal")) {
      if (typeof window.closeGatStepBlueprintModal === "function") window.closeGatStepBlueprintModal();
      return false;
    }
    var obsSheet = document.getElementById("obstacle-sheet");
    if (obsSheet && obsSheet.classList.contains("open")) {
      if (typeof window.closeObstacle === "function") window.closeObstacle();
      return false;
    }
    if (window.__gatWizardState && window.__gatWizardState.mode !== "hero_landing") {
      if (window.__gatWizardState.mode === "timeline") {
        window.gatWizRetake();
      } else if (typeof window.gatWizBack === "function") {
        window.gatWizBack();
      }
      return false;
    }
    if (typeof window.gatActiveTab === "number" && window.gatActiveTab > 0) {
      window.gatActiveTab = 0;
      window.gatActiveTrack = 0;
      if (typeof window.syncActiveTabAndTrackUI === "function") window.syncActiveTabAndTrackUI(false);
      return false;
    }

    var l = getActiveLang();
    window.location.href = (l === "en" ? "/" : ("/" + l + "/"));
    return false;
  };

  // Wrap openObstacle, openTerm, and closeObstacle so they push state & update the live URL
  function hookObstacleAndTermModals() {
    if (typeof window.openObstacle === "function" && !window.openObstacle._gatStateHooked) {
      var origObs = window.openObstacle;
      var wrappedObs = function(idx, skipStackPush) {
        if (!skipStackPush) window.pushGatStack();
        window._gatOpenObsIdx = Number(idx);
        window._gatOpenTermKey = null;
        var r = origObs.apply(this, arguments);
        window.syncLiveAddressableUrl();
        window.updateBackBarUI();
        return r;
      };
      wrappedObs._gatStateHooked = true;
      window.openObstacle = wrappedObs;
    }
    if (typeof window.openTerm === "function" && !window.openTerm._gatStateHooked) {
      var origTerm = window.openTerm;
      var wrappedTerm = function(key, skipStackPush) {
        if (!skipStackPush) window.pushGatStack();
        window._gatOpenTermKey = String(key || "");
        window._gatOpenObsIdx = null;
        var r = origTerm.apply(this, arguments);
        window.syncLiveAddressableUrl();
        window.updateBackBarUI();
        return r;
      };
      wrappedTerm._gatStateHooked = true;
      window.openTerm = wrappedTerm;
    }
    if (typeof window.closeObstacle === "function" && !window.closeObstacle._gatStateHooked) {
      var origClose = window.closeObstacle;
      var wrappedClose = function() {
        window._gatOpenObsIdx = null;
        window._gatOpenTermKey = null;
        var r = origClose.apply(this, arguments);
        window.syncLiveAddressableUrl();
        window.updateBackBarUI();
        return r;
      };
      wrappedClose._gatStateHooked = true;
      window.closeObstacle = wrappedClose;
    }
  }

  // Override window.shareExactCurrentPage so it ALWAYS shares the exact page, spoke, form, tab, trajectory, or open popup!
  var SHARE_UI = {
    en: { modal: "Share This Exact Page", sub: "Direct link to this exact screen & guide:", wa: "💬 Share via WhatsApp", tg: "✈️ Share via Telegram", cp: "📋 Copy Exact Page Link", ok: "✅ Exact link copied!", cl: "Close", tip: "Share this exact page" },
    he: { modal: "שיתוף עמוד זה", sub: "קישור ישיר למסך ולמדריך המדויק הזה:", wa: "💬 שלח בוואטסאפ", tg: "✈️ שלח בטלגרם", cp: "📋 העתק קישור מדויק", ok: "✅ הקישור הועתק!", cl: "סגור", tip: "שתף עמוד זה" },
    fr: { modal: "Partager cette page exacte", sub: "Lien direct vers cet écran ou guide précis :", wa: "💬 Envoyer sur WhatsApp", tg: "✈️ Envoyer sur Telegram", cp: "📋 Copier le lien exact", ok: "✅ Lien copié !", cl: "Fermer", tip: "Partager cette page" },
    es: { modal: "Compartir esta página exacta", sub: "Enlace directo a esta pantalla o guía exacta:", wa: "💬 Enviar por WhatsApp", tg: "✈️ Enviar por Telegram", cp: "📋 Copiar enlace exacto", ok: "✅ ¡Enlace copiado!", cl: "Cerrar", tip: "Compartir esta página" },
    de: { modal: "Genau diese Seite teilen", sub: "Direktlink zu genau dieser Ansicht:", wa: "💬 Per WhatsApp senden", tg: "✈️ Per Telegram senden", cp: "📋 Exakten Link kopieren", ok: "✅ Link kopiert!", cl: "Schließen", tip: "Diese Seite teilen" },
    ru: { modal: "Поделиться этой страницей", sub: "Прямая ссылка именно на этот экран или гид:", wa: "💬 Отправить в WhatsApp", tg: "✈️ Отправить в Telegram", cp: "📋 Скопировать точную ссылку", ok: "✅ Ссылка скопирована!", cl: "Закрыть", tip: "Поделиться страницей" }
  };

  window.shareExactCurrentPage = function(ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    window.syncLiveAddressableUrl();
    var lang = getActiveLang();
    var url = window.buildExactCurrentStateUrl(true);
    var title = window.resolveExactCurrentStateTitle();
    var u = SHARE_UI[lang] || SHARE_UI.en;
    var fullText = title + "\n\n" + url;

    var old = document.getElementById("gat-exact-share-modal");
    if (old) old.remove();
    var m = document.createElement("div");
    m.id = "gat-exact-share-modal";
    m.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(8,37,72,0.78);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:16px;";
    var waUrl = "https://wa.me/?text=" + encodeURIComponent(fullText);
    var tgUrl = "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(title);
    var dir = lang === "he" ? "rtl" : "ltr";
    var esc = function(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); };
    var hasNativeShare = Boolean(navigator.share);
    var nativeBtnLbl = {
      en: "📲 More Share Options (iOS / Android)...",
      he: "📲 אפשרויות שיתוף נוספות בנייד...",
      fr: "📲 Autres options de partage...",
      es: "📲 Más opciones para compartir...",
      de: "📲 Weitere Teilen-Optionen...",
      ru: "📲 Другие способы поделиться..."
    }[lang] || "📲 More Share Options...";

    m.innerHTML =
      '<div dir="' + dir + '" style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:18px;max-width:430px;width:100%;padding:22px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.6);font-family:-apple-system,BlinkMacSystemFont,sans-serif;text-align:center;">' +
        '<div style="font-size:1.12rem;font-weight:850;margin-bottom:6px;color:#fff;">' + esc(u.modal) + '</div>' +
        '<div style="font-size:0.84rem;color:#94a3b8;margin-bottom:12px;">' + esc(u.sub) + '</div>' +
        '<div style="background:#082548;border:1px solid rgba(56,189,248,0.35);border-radius:12px;padding:11px 12px;margin-bottom:16px;text-align:' + (dir==="rtl"?"right":"left") + ';word-break:break-word;">' +
          '<div style="font-size:0.86rem;font-weight:800;color:#fff;margin-bottom:4px;">' + esc(title) + '</div>' +
          '<div id="gat-share-exact-url-preview" style="font-size:0.76rem;color:#38bdf8;direction:ltr;text-align:left;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">' + esc(url) + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:9px;">' +
          '<button type="button" id="gat-exact-copy-btn" style="background:linear-gradient(135deg,#0284c7 0%,#03A9F4 100%);color:#fff;border:1.5px solid #7dd3fc;font-weight:900;padding:13px 14px;border-radius:11px;font-size:0.94rem;cursor:pointer;box-shadow:0 6px 16px rgba(3,169,244,0.28);">' + esc(u.cp) + '</button>' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener" style="display:block;background:#25D366;color:#052e16;font-weight:850;text-decoration:none;padding:12px 14px;border-radius:11px;font-size:0.92rem;">' + esc(u.wa) + '</a>' +
          '<a href="' + tgUrl + '" target="_blank" rel="noopener" style="display:block;background:#0288E8;color:#fff;font-weight:800;text-decoration:none;padding:12px 14px;border-radius:11px;font-size:0.92rem;">' + esc(u.tg) + '</a>' +
          (hasNativeShare ? '<button type="button" id="gat-exact-native-btn" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;font-weight:800;padding:11px 14px;border-radius:11px;font-size:0.86rem;cursor:pointer;">' + esc(nativeBtnLbl) + '</button>' : '') +
          '<button type="button" id="gat-exact-close-btn" style="background:transparent;color:#94a3b8;border:none;padding:8px;font-size:0.85rem;font-weight:700;cursor:pointer;">' + esc(u.cl) + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(m);
    m.addEventListener("click", function(e){ if (e.target === m) m.remove(); });
    document.getElementById("gat-exact-close-btn").onclick = function(){ m.remove(); };
    document.getElementById("gat-exact-copy-btn").onclick = function(){
      var btn = this;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url);
      }
      btn.textContent = u.ok;
      btn.style.background = "#059669";
      btn.style.borderColor = "#10b981";
    };
    var natBtn = document.getElementById("gat-exact-native-btn");
    if (natBtn) {
      natBtn.onclick = function() {
        navigator.share({ title: title, text: title, url: url }).catch(function(){});
      };
    }
    return false;
  };

  // Boot & restore any pending cross-page state or URL deep-link parameters (?obs=..., ?term=..., ?tab=..., ?track=...)
  function bootDeepStateRestore() {
    try { if (localStorage.getItem('gat_track_undone_v1') === '1' || !localStorage.getItem('gat_track_blueprint_v1')) return; } catch (e) {}
    ensureHardcodedDomIds();
    hookObstacleAndTermModals();
    try {
      var rawPending = sessionStorage.getItem(RESTORE_KEY);
      if (rawPending) {
        sessionStorage.removeItem(RESTORE_KEY);
        var snap = JSON.parse(rawPending);
        var curPath = (typeof window.normPath === "function") ? window.normPath(window.location.pathname) : window.location.pathname;
        if (snap && snap.path === curPath) {
          if (window.__GAT_INITIAL_URL_STATE) window.__GAT_INITIAL_URL_STATE.hydrated = true;
          window.applyCapturedStateSnapshot(snap);
          return;
        }
      }

      var initUrl = window.__GAT_INITIAL_URL_STATE || { search: window.location.search || "", hash: window.location.hash || "" };
      var rawSearch = initUrl.search || window.location.search || "";
      var rawHash = initUrl.hash || window.location.hash || "";
      var sp = new URLSearchParams(rawSearch);

      // 1. Check Tab & Track from query params OR hash (#view-0..4, #track-0..3)
      var targetTab = null;
      var targetTrack = null;

      if (sp.has("tab")) {
        targetTab = parseInt(sp.get("tab"), 10) || 0;
      } else if (/^#view-([0-4])$/i.test(rawHash)) {
        targetTab = parseInt(rawHash.match(/^#view-([0-4])$/i)[1], 10);
      }

      if (sp.has("track")) {
        targetTrack = parseInt(sp.get("track"), 10) || 0;
        if (targetTab === null) targetTab = 1;
      } else if (/^#track-([0-3])$/i.test(rawHash)) {
        targetTrack = parseInt(rawHash.match(/^#track-([0-3])$/i)[1], 10);
        targetTab = 1;
      }

      if (targetTab !== null) {
        if (targetTab === 4 && typeof window.isGatOnboardingComplete === "function" && !window.isGatOnboardingComplete()) {
          window.gatActiveTab = 0;
          if (typeof window.syncActiveTabAndTrackUI === "function") {
            window.syncActiveTabAndTrackUI(false);
          }
          setTimeout(function() {
            if (typeof window.showGatTrackerGatePopup === "function") window.showGatTrackerGatePopup();
          }, 80);
        } else {
          window.gatActiveTab = targetTab;
          if (targetTrack !== null) window.gatActiveTrack = targetTrack;
          if (typeof window.syncActiveTabAndTrackUI === "function") {
            window.syncActiveTabAndTrackUI(false);
          }
        }
      }
      if (targetTrack !== null && typeof window.switchTrack === "function") {
        window.gatActiveTab = 1;
        window.gatActiveTrack = targetTrack;
        if (typeof window.syncActiveTabAndTrackUI === "function") {
          window.syncActiveTabAndTrackUI(true);
        }
      }

      if (sp.has("choice") && typeof window.selectRabbiOption === "function") {
        var chIdx = parseInt(sp.get("choice"), 10) || 0;
        var rows = document.querySelectorAll("#rabbi-radios .radio-row");
        if (rows[chIdx]) window.selectRabbiOption(chIdx, rows[chIdx]);
      }

      // 2. Check Onboarding Trajectory / Wizard deep links (?trackId=, ?step=, ?wiz=, #gat-trajectory-...)
      if (typeof window.applyUrlDeepLinkToOnboarding === "function") {
        window.applyUrlDeepLinkToOnboarding();
      }

      // 3. Check Obstacle or Term popup deep links (?obs=, ?term=)
      if (sp.has("obs") && typeof window.openObstacle === "function") {
        var oIdx = parseInt(sp.get("obs"), 10);
        if (!isNaN(oIdx)) setTimeout(function() { window.openObstacle(oIdx, true); }, 60);
      } else if (sp.has("term") && typeof window.openTerm === "function") {
        var tKey = sp.get("term");
        if (tKey) setTimeout(function() { window.openTerm(tKey, true); }, 60);
      }

      // Mark initial hydration complete after 350ms so any async language fetch cannot wipe the URL
      setTimeout(function() {
        if (window.__GAT_INITIAL_URL_STATE) {
          window.__GAT_INITIAL_URL_STATE.hydrated = true;
        }
        window.syncLiveAddressableUrl(true);
        window.updateBackBarUI();
      }, 350);
    } catch (e) {
      if (window.__GAT_INITIAL_URL_STATE) window.__GAT_INITIAL_URL_STATE.hydrated = true;
    }
    window.updateBackBarUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { setTimeout(bootDeepStateRestore, 30); });
  } else {
    setTimeout(bootDeepStateRestore, 30);
  }
  window.addEventListener("pageshow", function() { setTimeout(bootDeepStateRestore, 30); });
  window.addEventListener("popstate", function() { window.handleSmartBack(); });
})();


// ============================================================================
// GAT 6-LANGUAGE DIRECT PROBLEM & FEEDBACK REPORTER (PRIVATE WHATSAPP PUSH)
} catch (_gatBlkErr_38) {
  console.error('[GAT Block 38 Runtime Boundary Caught Error]:', _gatBlkErr_38);
}


/* ==================== [GAT ISOLATED BLOCK 39 (L14383..L14771)] ==================== */
try {
// ============================================================================
(function initGatDirectProblemReporter() {
  if (window._gatDirectProblemReporterLoaded) return;
  window._gatDirectProblemReporterLoaded = true;

  var REPORT_I18N = {
    en: {
      title: "🛠️ Report a Problem or Missing Scenario",
      sub: "Don't get boxed into preset menus. Pick a quick tag (or leave 'Other' selected) and type what went wrong below—it goes straight to our founder's WhatsApp:",
      cats: [
        ["other", "✍️ Other / Custom Problem (Write Below)"],
        ["forms", "📄 Form / Hebrew PDF Stamper Glitch"],
        ["scanner", "📸 Document Scanner / Upload Error"],
        ["billing", "💳 Payment / Pass Unlock / Login Issue"],
        ["study", "🕍 Flashcards / Audio / 2-Phone Sync"],
        ["legal", "⚖️ Missing Case Scenario / Legal Info"]
      ],
      descPh: "Tell us exactly what happened, what page/form you are on, or what scenario is missing...",
      contactPh: "Your WhatsApp or Email (optional — so we can reply when fixed)",
      sendBtn: "🚀 Send Report Directly to Founder →",
      sending: "⏳ Sending directly to founder's desk...",
      okTitle: "✅ Report Sent Directly to Our Founder's WhatsApp!",
      okBody: "Thank you! Ticket #{TICKET} has been logged and pinged to our engineering desk. You can keep using the chat below for any Giyur, Aliyah, or visa questions.",
      errEmpty: "Please write a few words describing the problem first."
    },
    he: {
      title: "🛠️ דיווח ישיר על תקלה או מצב שחסר באתר",
      sub: "בלי תפריטים מגבילים — בחרו קטגוריה (או השאירו 'אחר') וכתבו בחופשיות מה לא עבד. הדיווח נשלח ישירות לוואטסאפ של מייסד המערכת:",
      cats: [
        ["other", "✍️ אחר / פירוט חופשי (כתבו למטה)"],
        ["forms", "📄 תקלה במילוי או הורדת טופס PDF"],
        ["scanner", "📸 תקלה בסורק המסמכים או העלאת קובץ"],
        ["billing", "💳 בעיית תשלום / פתיחת גישה / התחברות"],
        ["study", "🕍 כרטיסיות בית דין / קריוקי / סינכרון זוגות"],
        ["legal", "⚖️ מסלול שחסר לי / הערה על מידע משפטי"]
      ],
      descPh: "כתבו כאן בדיוק מה קרה, באיזה עמוד או טופס נתקעתם, או איזה מצב חסר לכם...",
      contactPh: "מספר הוואטסאפ או האימייל שלכם (אופציונלי — כדי שנעדכן אתכם כשיטופל)",
      sendBtn: "🚀 שלח דיווח ישירות לצוות הפיתוח ←",
      sending: "⏳ שולח ישירות לוואטסאפ המערכת...",
      okTitle: "✅ הדיווח נשלח ישירות לוואטסאפ של צוות הפיתוח!",
      okBody: "תודה רבה! פנייה מס׳ #{TICKET} נקלטה ונשלחה לטיפול מיידי. תוכלו להמשיך לשאול כאן למטה כל שאלה על גיור, עלייה או משרד הפנים.",
      errEmpty: "אנא כתבו כמה מילים על התקלה לפני השליחה."
    },
    fr: {
      title: "🛠️ Signaler un Problème ou un Cas Manquant",
      sub: "Choisissez une catégorie (ou laissez « Autre ») et décrivez librement votre problème ci-dessous — votre message est envoyé directement sur le WhatsApp de notre fondateur :",
      cats: [
        ["other", "✍️ Autre / Problème personnalisé (écrire ci-dessous)"],
        ["forms", "📄 Bug Formulaire / Générateur PDF Hébreu"],
        ["scanner", "📸 Bug Scanner / Téléversement de document"],
        ["billing", "💳 Paiement / Déblocage du Pass / Connexion"],
        ["study", "🕍 Cartes Beit Din / Audio / Synchro 2 Téléphones"],
        ["legal", "⚖️ Cas particulier manquant / Info juridique"]
      ],
      descPh: "Décrivez exactement ce qui s'est passé, sur quel formulaire ou quelle page vous êtes bloqué...",
      contactPh: "Votre WhatsApp ou Email (optionnel — pour vous prévenir dès résolution)",
      sendBtn: "🚀 Envoyer directement à l'équipe →",
      sending: "⏳ Envoi direct sur le WhatsApp de l'équipe...",
      okTitle: "✅ Signalement envoyé directement à notre fondateur !",
      okBody: "Merci ! Le ticket #{TICKET} a été transmis en direct. Vous pouvez continuer à poser vos questions sur le Giyur, l'Aliyah ou vos visas ci-dessous.",
      errEmpty: "Veuillez décrire brièvement le problème avant d'envoyer."
    },
    es: {
      title: "🛠️ Reportar un Problema o Caso Faltante",
      sub: "Sin menús cerrados: elige una etiqueta (o deja «Otro») y escribe libremente qué falló. Tu mensaje llega directo al WhatsApp de nuestro fundador:",
      cats: [
        ["other", "✍️ Otro / Problema personalizado (escribir abajo)"],
        ["forms", "📄 Fallo en Formulario / PDF en Hebreo"],
        ["scanner", "📸 Error al escanear o subir documento"],
        ["billing", "💳 Problema de Pago / Acceso al Pase / Login"],
        ["study", "🕍 Tarjetas Beit Din / Audio / Sync de 2 Móviles"],
        ["legal", "⚖️ Caso que no aparece / Duda sobre info legal"]
      ],
      descPh: "Cuéntanos exactamente qué ocurrió, en qué página o formulario estás o qué situación falta...",
      contactPh: "Tu WhatsApp o Email (opcional — para avisarte cuando esté resuelto)",
      sendBtn: "🚀 Enviar reporte directo al fundador →",
      sending: "⏳ Enviando directo al WhatsApp del equipo...",
      okTitle: "✅ ¡Reporte enviado directamente al WhatsApp del fundador!",
      okBody: "¡Gracias! El ticket #{TICKET} fue recibido. Puedes seguir usando el chat abajo para cualquier consulta de Guiur, Aliyá o visas.",
      errEmpty: "Por favor escribe unas palabras describiendo el problema."
    },
    de: {
      title: "🛠️ Problem oder fehlenden Fall direkt melden",
      sub: "Keine starren Auswahlmenüs: Wählen Sie eine Kategorie (oder lassen Sie „Sonstiges“) und beschreiben Sie das Problem frei — es geht direkt an das WhatsApp unseres Gründers:",
      cats: [
        ["other", "✍️ Sonstiges / Freie Beschreibung (unten eingeben)"],
        ["forms", "📄 Formular- / Hebräischer PDF-Stamper-Fehler"],
        ["scanner", "📸 Dokumentenscanner- / Upload-Fehler"],
        ["billing", "💳 Zahlung / Pass-Freischaltung / Login"],
        ["study", "🕍 Lernkarten / Audio-Karaoke / 2-Handy-Sync"],
        ["legal", "⚖️ Fehlende Fallkonstellation / Rechtsinfo"]
      ],
      descPh: "Beschreiben Sie kurz, was passiert ist, auf welcher Seite Sie sind oder welcher Fall fehlt...",
      contactPh: "Ihr WhatsApp oder E-Mail (optional — für unsere Rückmeldung)",
      sendBtn: "🚀 Direkt an den Gründer senden →",
      sending: "⏳ Wird direkt an das WhatsApp-Team gesendet...",
      okTitle: "✅ Meldung direkt an das WhatsApp unseres Gründers gesendet!",
      okBody: "Vielen Dank! Ticket #{TICKET} wurde übermittelt. Sie können den Chat unten weiter für alle Fragen zu Giur, Alija oder Visum nutzen.",
      errEmpty: "Bitte beschreiben Sie das Problem kurz vor dem Senden."
    },
    ru: {
      title: "🛠️ Сообщить о проблеме или нестандартной ситуации",
      sub: "Никаких закрытых меню: выберите категорию (или оставьте «Другое») и опишите проблему своими словами — сообщение мгновенно уйдёт в WhatsApp основателя проекта:",
      cats: [
        ["other", "✍️ Другое / Описать своими словами (ниже)"],
        ["forms", "📄 Ошибка в анкете / генераторе PDF на иврите"],
        ["scanner", "📸 Проблема со сканером или загрузкой файла"],
        ["billing", "💳 Оплата / Доступ к пакету / Вход в аккаунт"],
        ["study", "🕍 Карточки Бейт-Дина / Караоке / Синхронизация"],
        ["legal", "⚖️ Нет моей ситуации / Вопрос по правилам"]
      ],
      descPh: "Напишите подробно, что пошло не так, на какой странице возникла ошибка или какой ситуации не хватает...",
      contactPh: "Ваш WhatsApp или Email (необязательно — чтобы мы ответили вам)",
      sendBtn: "🚀 Отправить напрямую основателю →",
      sending: "⏳ Отправка напрямую в WhatsApp команды...",
      okTitle: "✅ Сообщение отправлено лично основателю в WhatsApp!",
      okBody: "Спасибо! Заявка #{TICKET} доставлена. Вы можете продолжать задавать любые вопросы по гиюру, репатриации и МВД в чате ниже.",
      errEmpty: "Пожалуйста, кратко опишите проблему перед отправкой."
    }
  };

  function getActiveLang() {
    if (typeof window.__resolveAuthoritativePageLang === "function") return window.__resolveAuthoritativePageLang();
    return "en";
  }

  window.isProblemReportTrigger = function(txt) {
    var s = String(txt || "").trim();
    return /^(i want to report a problem|report a problem|report a bug|something is broken|אשמח לדווח על תקלה|ברצוני לדווח על תקלה|לדווח על תקלה|je veux signaler un problème|signaler un problème|quiero reportar un problema|reportar un problema|ich möchte ein problem melden|problem melden|я хочу сообщить о проблеме|сообщить о проблеме)[.!?]*$/i.test(s);
  };

  window.openGatDirectProblemReporterCard = function(optionalUserText) {
    var l = getActiveLang();
    var u = REPORT_I18N[l] || REPORT_I18N.en;
    var isRtl = (l === "he");
    var msgs = document.getElementById("gat-hd-msgs");
    if (!msgs) return;

    if (optionalUserText) {
      var uBub = document.createElement("div");
      uBub.className = "gat-hd-bubble user";
      uBub.textContent = optionalUserText;
      msgs.appendChild(uBub);
    }

    var oldCard = document.getElementById("gat-direct-problem-card");
    if (oldCard) oldCard.remove();

    var savedContact = "";
    try {
      savedContact = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || localStorage.getItem("gat_user_email") || "";
    } catch (e) {}

    var card = document.createElement("div");
    card.id = "gat-direct-problem-card";
    card.className = "gat-hd-bubble bot";
    card.dir = isRtl ? "rtl" : "ltr";
    card.style.cssText = "background:#ffffff;border:2px solid #0284c7;border-radius:16px;padding:14px;box-shadow:0 8px 24px rgba(8,37,72,0.10);max-width:100%;";

    var catsHtml = u.cats.map(function(c, idx) {
      var isAct = idx === 0;
      return (
        '<button type="button" class="gat-pr-cat-btn" data-cat="' + c[0] + '" onclick="window.selectGatProblemCat(this)" style="text-align:start;padding:8px 11px;border-radius:10px;font-size:0.8rem;font-weight:800;cursor:pointer;transition:none;border:' +
        (isAct ? '2px solid #0284c7;background:#e0f2fe;color:#082548;' : '1.5px solid #cbd5e1;background:#f8fafc;color:#334155;') + '">' +
        c[1] + '</button>'
      );
    }).join("");

    card.innerHTML =
      '<div style="font-size:0.96rem;font-weight:900;color:#082548;margin-bottom:4px;">' + u.title + '</div>' +
      '<div style="font-size:0.8rem;color:#475569;line-height:1.45;margin-bottom:10px;font-weight:600;">' + u.sub + '</div>' +
      '<div id="gat-pr-cats-wrap" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">' + catsHtml + '</div>' +
      '<textarea id="gat-pr-desc-input" rows="4" placeholder="' + u.descPh.replace(/"/g, "&quot;") + '" style="width:100%;padding:10px 11px;border:1.5px solid #94a3b8;border-radius:11px;font-size:16px;line-height:1.4;color:#0f172a;background:#fff;resize:vertical;margin-bottom:8px;font-family:inherit;"></textarea>' +
      '<input id="gat-pr-contact-input" type="text" value="' + String(savedContact).replace(/"/g, "&quot;") + '" placeholder="' + u.contactPh.replace(/"/g, "&quot;") + '" style="width:100%;padding:9px 11px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:16px;color:#0f172a;background:#f8fafc;margin-bottom:10px;font-family:inherit;" />' +
      '<div id="gat-pr-err-msg" style="display:none;color:#dc2626;font-size:0.78rem;font-weight:800;margin-bottom:8px;"></div>' +
      '<button type="button" id="gat-pr-submit-btn" onclick="window.submitGatDirectProblemReport()" style="width:100%;background:linear-gradient(135deg,#082548 0%,#0284c7 100%);color:#ffffff;border:1.5px solid #38bdf8;border-radius:12px;padding:12px 14px;font-size:0.88rem;font-weight:900;cursor:pointer;box-shadow:0 6px 16px rgba(2,132,199,0.25);">' + u.sendBtn + '</button>';

    msgs.appendChild(card);
    setTimeout(function() {
      msgs.scrollTop = Math.max(0, card.offsetTop - 10);
      var ta = document.getElementById("gat-pr-desc-input");
      if (ta) ta.focus();
    }, 50);
  };

  window.selectGatProblemCat = function(btn) {
    if (!btn) return;
    document.querySelectorAll("#gat-pr-cats-wrap .gat-pr-cat-btn").forEach(function(b) {
      var act = (b === btn);
      b.setAttribute("data-active", act ? "1" : "0");
      b.style.border = act ? "2px solid #0284c7" : "1.5px solid #cbd5e1";
      b.style.background = act ? "#e0f2fe" : "#f8fafc";
      b.style.color = act ? "#082548" : "#334155";
    });
    var ta = document.getElementById("gat-pr-desc-input");
    if (ta) ta.focus();
  };

  window.submitGatDirectProblemReport = async function() {
    var l = getActiveLang();
    var u = REPORT_I18N[l] || REPORT_I18N.en;
    var ta = document.getElementById("gat-pr-desc-input");
    var ci = document.getElementById("gat-pr-contact-input");
    var errEl = document.getElementById("gat-pr-err-msg");
    var btn = document.getElementById("gat-pr-submit-btn");
    var card = document.getElementById("gat-direct-problem-card");

    var desc = ta ? ta.value.trim() : "";
    if (!desc || desc.length < 3) {
      if (errEl) {
        errEl.textContent = u.errEmpty;
        errEl.style.display = "block";
      }
      if (ta) ta.focus();
      return;
    }
    if (errEl) errEl.style.display = "none";

    var activeCatBtn = document.querySelector('#gat-pr-cats-wrap .gat-pr-cat-btn[data-active="1"]') || document.querySelector("#gat-pr-cats-wrap .gat-pr-cat-btn");
    var catLabel = activeCatBtn ? activeCatBtn.textContent.trim() : "other";

    if (btn) {
      btn.disabled = true;
      btn.textContent = u.sending;
      btn.style.opacity = "0.75";
    }

    var activeTrackTitle = (window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackTitle) || window.currentMod || "";
    var uidVal = window.gatUid || localStorage.getItem("gat_uid") || localStorage.getItem("gat_anon_partner_id_v6") || "anon";
    var apiUrl = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";

    try {
      var res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "submit_problem_report",
          category: catLabel,
          description: desc,
          userContact: ci ? ci.value.trim() : "",
          lang: l,
          uid: uidVal,
          pageUrl: window.location.href,
          activeTrack: activeTrackTitle,
          userAgent: navigator.userAgent || ""
        })
      });
      var data = await res.json();
      var ticketId = (data && data.ticketId) || ("PR-" + Date.now().toString(36).toUpperCase().slice(-5));
      if (card) {
        card.style.borderColor = "#10b981";
        card.style.background = "#f0fdf4";
        card.innerHTML =
          '<div style="font-size:0.95rem;font-weight:900;color:#065f46;margin-bottom:6px;">' + u.okTitle + '</div>' +
          '<div style="font-size:0.83rem;color:#047857;line-height:1.5;font-weight:600;">' + u.okBody.replace("{TICKET}", ticketId) + '</div>';
      }
    } catch (e) {
      if (errEl) {
        var NET_ERR_6L = { en: "Network error — please try again.", he: "שגיאת תקשורת — אנא נסו שוב.", fr: "Erreur réseau — veuillez réessayer.", es: "Error de red — inténtelo de nuevo.", de: "Netzwerkfehler — bitte erneut versuchen.", ru: "Ошибка сети — попробуйте снова." }; errEl.textContent = NET_ERR_6L[l] || NET_ERR_6L.en;
        errEl.style.display = "block";
      }
      if (btn) {
        btn.disabled = false;
        btn.textContent = u.sendBtn;
        btn.style.opacity = "1";
      }
    }
  };

  // Intercept sendGatHelpdeskMsg when the user clicks "Report a problem" chip or types "I want to report a problem"
  if (typeof window.sendGatHelpdeskMsg === "function" && !window.sendGatHelpdeskMsg._gatProblemHooked) {
    var origSend = window.sendGatHelpdeskMsg;
    var wrappedSend = function(optionalText, overrideMod, overrideForm) {
      var inp = document.getElementById("gat-hd-input");
      var text = String(optionalText || (inp ? inp.value : "") || "").trim();
      if (window.isProblemReportTrigger(text)) {
        if (!optionalText && inp) inp.value = "";
        window.openGatDirectProblemReporterCard(text);
        return Promise.resolve();
      }
      return origSend.apply(this, arguments);
    };
    wrappedSend._gatProblemHooked = true;
    window.sendGatHelpdeskMsg = wrappedSend;
  }
})();


  (function initGatLiveSalesLadderObserver() {
    function getCurLang() {
      const seg = (window.location.pathname.split("/")[1] || "").toLowerCase();
      if (["en", "he", "fr", "es", "de", "ru"].indexOf(seg) !== -1) return seg;
      return String(window.gatLang || window.appLang || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    }

    window.upgradeGatRenderedSalesPills = function() {
      const lg = getCurLang();
      const L = (typeof GAT_LADDER_I18N_6L !== "undefined" && GAT_LADDER_I18N_6L[lg]) ? GAT_LADDER_I18N_6L[lg] : (typeof GAT_LADDER_I18N_6L !== "undefined" ? GAT_LADDER_I18N_6L.en : null);
      if (!L) return;

      const skuLabelMap = {
        "forms_90d_89": L.forms90,
        "forms_life_149": L.formsLife,
        "couples_sync_75": L.couples75,
        "couples_90d_129": L.couples90,
        "couples_life_229": L.couplesLife,
        "bd_suite_90d_149": L.bd90,
        "bd_suite_life_249": L.bdLife,
        "suite_solo_90d_249": L.solo90,
        "suite_solo_life_399": L.soloLife,
        "vip_couple_649": L.vip649Btn
      };

      const lifetimePairMap = {
        "forms_90d_89": ["forms_life_149", L.formsLife],
        "couples_90d_129": ["couples_life_229", L.couplesLife],
        "bd_suite_90d_149": ["bd_suite_life_249", L.bdLife],
        "suite_solo_90d_249": ["suite_solo_life_399", L.soloLife]
      };

      // Find all SKU buttons/links inside #gat-hd-drawer or chat messages
      const els = document.querySelectorAll('[href*="sku="], [onclick*="openLocCheckoutModal"], [onclick*="sku="], .gat-hd-sku-pill, .gat-sku-pill');
      els.forEach(function(el) {
        const attrStr = (el.getAttribute("href") || "") + " " + (el.getAttribute("onclick") || "") + " " + (el.getAttribute("data-sku") || "");
        let matchedSku = "";
        Object.keys(skuLabelMap).forEach(function(k) {
          if (attrStr.indexOf(k) !== -1) matchedSku = k;
        });
        if (!matchedSku) {
          const t = (el.textContent || "").trim();
          if (t.indexOf("($129)") !== -1 && t.indexOf("300-Q") !== -1) matchedSku = "couples_90d_129";
          else if (t.indexOf("($649)") !== -1 && t.indexOf("VIP") !== -1) matchedSku = "vip_couple_649";
          else if (t.indexOf("($89)") !== -1) matchedSku = "forms_90d_89";
          else if (t.indexOf("($229)") !== -1) matchedSku = "couples_life_229";
        }
        if (!matchedSku) return;

        // 1. Update button label so it is 100% accurate (e.g. 2-Phone / Both Partners on $129, never "+ Forms")
        if (skuLabelMap[matchedSku] && el.textContent !== skuLabelMap[matchedSku]) {
          el.textContent = skuLabelMap[matchedSku];
        }

        const parentMsg = el.closest(".gat-hd-msg, .gat-hd-bubble, .gat-welcome-card") || el.parentElement;
        if (!parentMsg) return;

        // 2. If this message has a 90-Day SKU (`couples_90d_129`, `forms_90d_89`, `bd_suite_90d_149`, `suite_solo_90d_249`)
        //    and does NOT yet have its matching Lifetime button in the same message, inject the Lifetime button right after it!
        if (lifetimePairMap[matchedSku]) {
          const lifeSku = lifetimePairMap[matchedSku][0];
          const lifeLabel = lifetimePairMap[matchedSku][1];
          if (parentMsg.innerHTML.indexOf(lifeSku) === -1 && parentMsg.innerHTML.indexOf(lifeLabel) === -1) {
            const clone = el.cloneNode(true);
            clone.textContent = lifeLabel;
            if (clone.hasAttribute("href")) {
              clone.setAttribute("href", clone.getAttribute("href").replace(matchedSku, lifeSku));
            }
            if (clone.hasAttribute("onclick")) {
              clone.setAttribute("onclick", clone.getAttribute("onclick").replace(matchedSku, lifeSku));
            }
            clone.setAttribute("data-sku", lifeSku);
            clone.style.marginTop = "6px";
            el.insertAdjacentElement("afterend", clone);
          }
        }

        // 3. If this button is `vip_couple_649` ($649 Complete VIP Couple Full Package), ensure the Full Package Breakdown Box is shown right below it!
        if (matchedSku === "vip_couple_649" && !parentMsg.querySelector(".gat-vip649-breakdown-box")) {
          const boxWrap = document.createElement("div");
          boxWrap.innerHTML = window.buildGatVip649FullPackageBreakdownHtml(lg);
          if (boxWrap.firstChild) {
            el.insertAdjacentElement("afterend", boxWrap.firstChild);
          }
        }
      });
    };

    if (typeof MutationObserver !== "undefined" && document.body) {
      let _slT = null;
      const obs = new MutationObserver(function() {
        const d = document.getElementById('gat-hd-drawer');
        if ((!d || !d.classList.contains('open')) && location.pathname.indexOf('/pricing') === -1) return;
        if (_slT) return;
        _slT = setTimeout(function(){ _slT = null; window.upgradeGatRenderedSalesPills(); }, 350);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    if (typeof setInterval === "function") {
      setInterval(function(){ const d = document.getElementById('gat-hd-drawer'); if ((d && d.classList.contains('open')) || location.pathname.indexOf('/pricing') !== -1) window.upgradeGatRenderedSalesPills(); }, 2500);
    }
  })();
} catch (_gatBlkErr_39) {
  console.error('[GAT Block 39 Runtime Boundary Caught Error]:', _gatBlkErr_39);
}


/* ==================== [GAT ISOLATED BLOCK 40 (L14772..L15058)] ==================== */
try {
// === GAT VAULT AUTO-POPULATE & MISSING-OCR SELF-HEAL V1 START ===
(function initGatVaultAutoPopulateAndSelfHealV1() {
  if (window._gatVaultAutoPopSelfHealV1) return;
  window._gatVaultAutoPopSelfHealV1 = true;

  const BTN_AUTOFILL_I18N = {
    en: {
      applyBtn: "✅ Auto-Fill Form From My {n} Uploaded Document(s) →",
      healingMsg: "⚡ Extracting & auto-filling form fields from your Cloud Vault documents..."
    },
    he: {
      applyBtn: "✅ מלאו את הטופס אוטומטית מ-{n} המסמכים שלי ←",
      healingMsg: "⚡ מחלץ נתונים וממלא את שדות הטופס אוטומטית מהמסמכים השמורים שלכם..."
    },
    fr: {
      applyBtn: "✅ Pré-remplir le formulaire depuis mes {n} document(s) →",
      healingMsg: "⚡ Extraction automatique des champs depuis votre coffre cloud..."
    },
    es: {
      applyBtn: "✅ Autocompletar formulario con mis {n} documento(s) →",
      healingMsg: "⚡ Extrayendo y autocompletando campos desde tus documentos en la nube..."
    },
    de: {
      applyBtn: "✅ Formular aus meinen {n} Dokument(en) automatisch ausfüllen →",
      healingMsg: "⚡ Formularfelder werden automatisch aus Ihrem Cloud-Tresor ausgefüllt..."
    },
    ru: {
      applyBtn: "✅ Автозаполнить анкету из моих документов ({n}) →",
      healingMsg: "⚡ Автоматическое извлечение данных и заполнение анкеты из вашего облака..."
    }
  };

  function getCurLang() {
    const seg = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].indexOf(seg) !== -1) return seg;
    try {
      const q = (new URLSearchParams(window.location.search).get("lang") || "").slice(0, 2).toLowerCase();
      if (["en", "he", "fr", "es", "de", "ru"].indexOf(q) !== -1) return q;
    } catch (e) {}
    const st = String(window.appLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].indexOf(st) !== -1 ? st : "en";
  }

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  // Always prefer authoritative `wa_<digits>` UID over temporary 4G anonymous Firebase UIDs!
  function getBestAuthObj() {
    let wa = (localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "").replace(/\D/g, "");
    if (wa.indexOf("00") === 0) wa = wa.slice(2);
    if (wa.indexOf("05") === 0 && wa.length === 10) wa = "972" + wa.slice(1);
    else if (wa.indexOf("5") === 0 && wa.length === 9) wa = "972" + wa;

    let uid = String(window.gatUid || localStorage.getItem("gat_uid") || "").trim();
    if (wa.length >= 8 && uid.indexOf("wa_") !== 0) {
      uid = "wa_" + wa;
    }
    return {
      uid: uid,
      waPhone: wa,
      deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || ""
    };
  }

  const origFetchMerged = window.fetchMergedVaultDocsList;
  window.fetchMergedVaultDocsList = async function() {
    const baseList = (typeof origFetchMerged === "function") ? (await origFetchMerged()) : [];
    const byId = {};
    (baseList || []).forEach(function(item) {
      if (item && item.docId) byId[item.docId] = item;
    });

    const auth = getBestAuthObj();
    if ((auth.uid && auth.uid !== "anon" && auth.uid !== "guest") || auth.waPhone || auth.deviceAuthToken) {
      try {
        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "list_uploaded_docs",
            uid: auth.uid,
            waPhone: auth.waPhone,
            deviceAuthToken: auth.deviceAuthToken
          })
        });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.items)) {
          data.items.forEach(function(srv) {
            if (!srv || !srv.docId) return;
            const prev = byId[srv.docId] || {};
            const merged = ((srv.updatedAt || 0) >= (prev.updatedAt || 0))
              ? Object.assign({}, prev, srv)
              : Object.assign({}, srv, prev);
            merged.rawScanResult = srv.rawScanResult || prev.rawScanResult || null;
            byId[srv.docId] = merged;
          });
        }
      } catch (e) {}
    }

    const finalDocs = Object.values(byId).sort(function(a, b) {
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
    updateSmartModalContinueButton(finalDocs.length);
    return finalDocs;
  };

  function updateSmartModalContinueButton(docCount) {
    const btn = document.getElementById("gat-nu-skip-btn");
    if (!btn) return;
    if (docCount > 0) {
      const l = getCurLang();
      const t = BTN_AUTOFILL_I18N[l] || BTN_AUTOFILL_I18N.en;
      btn.style.background = "linear-gradient(135deg, #059669 0%, #047857 100%)";
      btn.style.color = "#ffffff";
      btn.style.borderColor = "#10b981";
      btn.style.boxShadow = "0 6px 16px rgba(5, 150, 105, 0.28)";
      btn.textContent = t.applyBtn.replace("{n}", String(docCount));
    }
  }

  function hasExtractedIdentityFields(r) {
    if (!r || typeof r !== "object") return false;
    return Boolean(
      r.surname_en || r.given_en || r.surname_he || r.given_he ||
      r.passport_number || r.israeli_id_number || r.teudat_zehut ||
      r.marriage_date_iso || (r.marriage_party1 && (r.marriage_party1.surname_en || r.marriage_party1.surname_he)) ||
      r.father_full_name || r.israeli_address_he
    );
  }

  const healedDocIdsInSession = {};
  let autofillInFlight = null;

  window.ensureVaultAutofillAppliedNow = async function(forceDomRefresh) {
    if (autofillInFlight) return autofillInFlight;
    autofillInFlight = (async function() {
      try {
        const docs = await window.fetchMergedVaultDocsList();
        if (!Array.isArray(docs) || docs.length === 0) return false;

        updateSmartModalContinueButton(docs.length);

        const docsNeedingOcr = docs.filter(function(d) {
          return d && d.docId && !d.metadataOnly && !hasExtractedIdentityFields(d.rawScanResult) && !healedDocIdsInSession[d.docId];
        });

        if (docsNeedingOcr.length > 0) {
          const auth = getBestAuthObj();
          const l = getCurLang();
          const t = BTN_AUTOFILL_I18N[l] || BTN_AUTOFILL_I18N.en;
          const banner = document.getElementById("gat-nu-already-banner");
          if (banner) {
            banner.style.display = "block";
            banner.innerHTML = '<div style="color:#0369a1;font-weight:900;">' + t.healingMsg + '</div>';
          }

          for (let i = 0; i < docsNeedingOcr.length; i++) {
            const doc = docsNeedingOcr[i];
            healedDocIdsInSession[doc.docId] = true;
            try {
              let pages = Array.isArray(doc.pages) ? doc.pages : [];
              if (!pages.length && (auth.uid || auth.waPhone || auth.deviceAuthToken)) {
                const gRes = await fetch(getApiUrl(), {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    mode: "get_uploaded_doc",
                    uid: auth.uid,
                    waPhone: auth.waPhone,
                    deviceAuthToken: auth.deviceAuthToken,
                    docId: doc.docId
                  })
                });
                const gData = await gRes.json();
                if (gData && gData.ok && Array.isArray(gData.pages)) {
                  pages = gData.pages;
                }
              }
              if (pages.length > 0) {
                const cleanPages = pages.map(function(p) {
                  return {
                    mimeType: p.mimeType || "image/jpeg",
                    base64Data: String(p.base64Data || "").replace(/^data:[^;]+;base64,/, "")
                  };
                }).filter(function(p) { return p.base64Data.length > 50; });

                if (cleanPages.length > 0) {
                  const aRes = await fetch(getApiUrl(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      mode: "audit_and_autofill",
                      mimeType: cleanPages[0].mimeType,
                      base64Data: cleanPages[0].base64Data,
                      files: cleanPages,
                      slotKey: doc.slotKey || doc.docType || "doc",
                      ownerParty: doc.ownerParty || "me",
                      uid: auth.uid,
                      waPhone: auth.waPhone,
                      deviceAuthToken: auth.deviceAuthToken,
                      lang: l
                    })
                  });
                  const aData = await aRes.json();
                  if (aData && aData.ok && aData.result) {
                    doc.rawScanResult = aData.result;
                    if (typeof window.saveScannedDocToVault === "function") {
                      await window.saveScannedDocToVault(Object.assign({}, doc, { rawScanResult: aData.result }), cleanPages, false);
                    }
                  }
                }
              }
            } catch (healErr) {
              console.warn("Vault OCR self-heal warning for", doc.docId, healErr);
            }
          }
        }

        if (typeof window.reconcileCoupleRolesAcrossForms === "function") {
          await window.reconcileCoupleRolesAcrossForms();
        }
        if (forceDomRefresh && typeof window.forceRefreshLivePibaFormDom === "function") {
          window.forceRefreshLivePibaFormDom();
        }
        if (typeof window.syncFormDraftIfChanged === "function") {
          window.syncFormDraftIfChanged("vault_autofill_reconciled");
        }
        return true;
      } catch (err) {
        console.warn("ensureVaultAutofillAppliedNow error:", err);
        return false;
      } finally {
        autofillInFlight = null;
      }
    })();
    return autofillInFlight;
  };

  // Auto-run when modal opens, when form selector changes, and after 4G auth restore!
  const mo = new MutationObserver(function(muts) {
    for (let i = 0; i < muts.length; i++) {
      const added = muts[i].addedNodes;
      for (let j = 0; j < added.length; j++) {
        const n = added[j];
        if (n && n.id === "gat-new-user-doc-modal") {
          setTimeout(function() { window.ensureVaultAutofillAppliedNow(false); }, 60);
        }
      }
    }
  });
  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: false });
  } else {
    document.addEventListener("DOMContentLoaded", function() {
      mo.observe(document.body, { childList: true, subtree: false });
    });
  }

  const prevFetch = window.fetch;
  if (typeof prevFetch === "function") {
    window.fetch = async function(input, init) {
      const r = await prevFetch.apply(this, arguments);
      try {
        if (window.location.pathname.indexOf("/app") === 0 && init && typeof init.body === "string" && /"mode"\s*:\s*"(?:restore_wa_session|wa_verify_login|claim_pass)"/.test(init.body)) {
          setTimeout(function() { window.ensureVaultAutofillAppliedNow(true); }, 180);
        }
      } catch (e) {}
      return r;
    };
  }

  document.addEventListener("change", function(e) {
    const t = e.target;
    if (t && (t.id === "pf_active_form" || t.id === "piba-form-select")) {
      setTimeout(function() { window.ensureVaultAutofillAppliedNow(true); }, 50);
    }
  });

  if (window.location.pathname.indexOf("/app") === 0) {
    setTimeout(function() { window.ensureVaultAutofillAppliedNow(true); }, 450);
  }
})();
} catch (_gatBlkErr_40) {
  console.error('[GAT Block 40 Runtime Boundary Caught Error]:', _gatBlkErr_40);
}


/* ==================== [GAT ISOLATED BLOCK 41 (L15059..L15250)] ==================== */
try {
// === GAT VAULT AUTO-POPULATE & MISSING-OCR SELF-HEAL V1 END ===

// === GAT SPOK IDENTITY, FIRST-CHAT INTRO & ZERO-FLASH VAULT BAR V1 START ===
(function initGatSpokIdentityAndSmoothVaultBarV1() {
  if (window._gatSpokIdentityV1) return;
  window._gatSpokIdentityV1 = true;

  const SPOK_I18N = {
    en: {
      hdrTitle: "✨ Spok • Your Case & Track Guide",
      fabLabel: "✨ Ask Spok",
      inpPh: "Ask Spok anything about your track, forms, or Beit Din...",
      helloIntro: "👋 Hi{name}! I'm <strong>Spok</strong>—your personal Aliyah, Conversion &amp; Misrad HaPanim guide.",
      vaultLoading: "⚡ Spok is loading your saved Cloud Vault fields...",
      vaultReady: "✅ Spok auto-filled your saved Cloud Vault fields"
    },
    he: {
      hdrTitle: "✨ Spok (ספוק) • המלווה האישי שלכם",
      fabLabel: "✨ שאלו את Spok",
      inpPh: "שאלו את Spok כל שאלה על המסלול, הטפסים או בית הדין...",
      helloIntro: "👋 שלום{name}! אני <strong>Spok (ספוק)</strong> — המלווה האישי שלכם לעלייה, גיור ומשרד הפנים.",
      vaultLoading: "⚡ Spok טוען את הנתונים השמורים שלכם מהענן...",
      vaultReady: "✅ Spok מילא אוטומטית את השדות מהמסמכים השמורים שלכם"
    },
    fr: {
      hdrTitle: "✨ Spok • Votre Guide Personnel",
      fabLabel: "✨ Demander à Spok",
      inpPh: "Posez votre question à Spok (parcours, formulaires, Beit Din)...",
      helloIntro: "👋 Bonjour{name} ! Je suis <strong>Spok</strong>, votre guide personnel pour l'Aliyah, la Conversion et le Misrad HaPanim.",
      vaultLoading: "⚡ Spok charge vos champs sauvegardés depuis le Cloud...",
      vaultReady: "✅ Spok a pré-rempli vos champs depuis votre coffre Cloud"
    },
    es: {
      hdrTitle: "✨ Spok • Tu Guía Personal",
      fabLabel: "✨ Preguntar a Spok",
      inpPh: "Pregúntale a Spok sobre tu ruta, formularios o Beit Din...",
      helloIntro: "👋 ¡Hola{name}! Soy <strong>Spok</strong>, tu guía personal de Aliyá, Conversión y Misrad HaPanim.",
      vaultLoading: "⚡ Spok está cargando tus datos guardados de la nube...",
      vaultReady: "✅ Spok autocompletó tus campos desde tu bóveda en la nube"
    },
    de: {
      hdrTitle: "✨ Spok • Ihr Persönlicher Lotse",
      fabLabel: "✨ Spok fragen",
      inpPh: "Fragen Sie Spok zu Ihrem Plan, Formularen oder Beit Din...",
      helloIntro: "👋 Hallo{name}! Ich bin <strong>Spok</strong>, Ihr persönlicher Begleiter für Alija, Giur und Misrad HaPanim.",
      vaultLoading: "⚡ Spok lädt Ihre gespeicherten Felder aus dem Cloud-Tresor...",
      vaultReady: "✅ Spok hat Ihre gespeicherten Cloud-Felder eingetragen"
    },
    ru: {
      hdrTitle: "✨ Spok (Спок) • Ваш личный гид",
      fabLabel: "✨ Спросить Spok",
      inpPh: "Спросите Spok о вашем маршруте, анкетах или Бейт-Дине...",
      helloIntro: "👋 Привет{name}! Я <strong>Spok (Спок)</strong> — ваш персональный гид по репатриации, гиюру и МВД Израиля.",
      vaultLoading: "⚡ Spok загружает сохранённые данные из вашего облака...",
      vaultReady: "✅ Spok автоматически заполнил поля из ваших документов"
    }
  };

  function getLang() {
    const seg = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (SPOK_I18N[seg]) return seg;
    try {
      const q = (new URLSearchParams(window.location.search).get("lang") || "").slice(0, 2).toLowerCase();
      if (SPOK_I18N[q]) return q;
    } catch (e) {}
    const st = String(window.appLang || window.gatLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return SPOK_I18N[st] ? st : "en";
  }

  function getKnownFirstName() {
    try {
      const st = window.gatFormsState || JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}") || {};
      const cand = String(st.pf_given_en || st.pf_given_he || "").trim().split(/\s+/)[0] || "";
      if (cand && cand.length >= 2 && cand.length <= 24) return " " + cand;
    } catch (e) {}
    return "";
  }

  window.syncSpokBrandingAndGreeting = function() {
    const l = getLang();
    const s = SPOK_I18N[l] || SPOK_I18N.en;

    const drw = document.getElementById("gat-hd-drawer");
    if (drw) {
      const titleEl = drw.querySelector("#gat-hd-title, .gat-hd-title, header strong, .hd-header-title");
      if (titleEl && titleEl.textContent.indexOf("Spok") === -1) {
        titleEl.textContent = s.hdrTitle;
      }
      const inp = drw.querySelector("#gat-hd-input, #gat-hd-inp, textarea, input[type='text']");
      if (inp && inp.id !== "gat-pr-contact-input") {
        inp.placeholder = s.inpPh;
      }
    }

    document.querySelectorAll("#gat-hd-fab, #gat-tp-fab, .gat-hd-fab, [onclick*='toggleGatHelpdesk']").forEach(function(btn) {
      if (btn.title && btn.title.indexOf("Spok") === -1) btn.title = s.fabLabel;
      if (btn.getAttribute("aria-label") && btn.getAttribute("aria-label").indexOf("Spok") === -1) {
        btn.setAttribute("aria-label", s.fabLabel);
      }
      const lblSpan = btn.querySelector(".fab-lbl, .tp-lbl, span:not(.dot)");
      if (lblSpan && lblSpan.children.length === 0 && /partner|helpdesk|assistant|ai|ספוק|מעקב|עוזר/i.test(lblSpan.textContent || "")) {
        lblSpan.textContent = s.fabLabel;
      }
    });

    const msgs = document.getElementById("gat-hd-msgs");
    if (msgs && msgs.firstElementChild && !msgs.firstElementChild.dataset.spokGreeted) {
      msgs.firstElementChild.dataset.spokGreeted = "1";
    }

    if (msgs) {
      msgs.querySelectorAll(".gat-hd-bubble.bot, .gat-hd-msg.bot").forEach(function(bub) {
        if (bub.dataset.listCleaned === "1" || bub.querySelector("textarea, input")) return;
        const origH = bub.innerHTML;
        const fixedH = origH
          .replace(/(^|<br\s*\/?>|<p[^>]*>)\s*(\d+\.)\s*(?:<\/p>\s*<p[^>]*>|(?:<br\s*\/?>\s*)+)/gi, "$1$2 ")
          .replace(/\bTracking Partner\b/g, "Spok");
        if (fixedH !== origH) bub.innerHTML = fixedH;
        bub.dataset.listCleaned = "1";
      });
    }
  };

  function showSpokVaultSyncBar(state) {
    const host = document.getElementById("pf-dynamic-body");
    if (!host) return;
    const l = getLang();
    const s = SPOK_I18N[l] || SPOK_I18N.en;
    let bar = document.getElementById("gat-spok-vault-sync-bar");

    if (state === "hide") {
      if (bar) bar.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "gat-spok-vault-sync-bar";
      bar.style.cssText = "transition:opacity 0.25s ease;margin:0 0 10px 0;padding:9px 13px;border-radius:11px;font-size:0.81rem;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:8px;";
      host.insertBefore(bar, host.firstChild);
    }
    if (state === "loading") {
      bar.style.opacity = "1";
      bar.style.background = "#e0f2fe";
      bar.style.border = "1.5px solid #38bdf8";
      bar.style.color = "#0369a1";
      bar.innerHTML = '<span>' + s.vaultLoading + '</span>';
    } else if (state === "ready") {
      bar.style.background = "#dcfce7";
      bar.style.border = "1.5px solid #4ade80";
      bar.style.color = "#166534";
      bar.innerHTML = '<span>' + s.vaultReady + '</span>';
      setTimeout(function() {
        if (bar) {
          bar.style.opacity = "0";
          setTimeout(function() { if (bar && bar.parentNode) bar.remove(); }, 280);
        }
      }, 2200);
    }
  }

  if (typeof window.ensureVaultAutofillAppliedNow === "function" && !window.ensureVaultAutofillAppliedNow._spokBarWrapped) {
    const origEnsure = window.ensureVaultAutofillAppliedNow;
    const wrappedEnsure = async function(forceDomRefresh) {
      const onFormsPage = Boolean(document.getElementById("pf-dynamic-body"));
      const hasLocalDraftName = Boolean(window.gatFormsState && (window.gatFormsState.pf_surname_en || window.gatFormsState.pf_surname_he || window.gatFormsState.pf_sp_tz));
      if (onFormsPage && !hasLocalDraftName) {
        showSpokVaultSyncBar("loading");
      }
      const ok = await origEnsure.call(this, forceDomRefresh);
      if (onFormsPage) {
        showSpokVaultSyncBar(ok ? "ready" : "hide");
      }
      return ok;
    };
    wrappedEnsure._spokBarWrapped = true;
    window.ensureVaultAutofillAppliedNow = wrappedEnsure;
  }

  let _spokSyncTimer = null;
  const obs = new MutationObserver(function() {
    if (_spokSyncTimer) return;
    _spokSyncTimer = setTimeout(function() {
      _spokSyncTimer = null;
      const _d = document.getElementById('gat-hd-drawer');
      if (_d && _d.classList.contains('open')) window.syncSpokBrandingAndGreeting();
    }, 150);
  });
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener("DOMContentLoaded", function() { obs.observe(document.body, { childList: true, subtree: true }); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", window.syncSpokBrandingAndGreeting);
  else window.syncSpokBrandingAndGreeting();
})();
} catch (_gatBlkErr_41) {
  console.error('[GAT Block 41 Runtime Boundary Caught Error]:', _gatBlkErr_41);
}


/* ==================== [GAT ISOLATED BLOCK 42 (L15251..L15376)] ==================== */
try {
// === GAT SPOK IDENTITY, FIRST-CHAT INTRO & ZERO-FLASH VAULT BAR V1 END ===

// === GAT INSTANT 6-LANG SWITCHER + FAQ WHITE + SPOK PILL CONTROLLER ===
(function() {
  var VALID = ["en", "he", "fr", "es", "de", "ru"];
  var KEYS = ["gat_lang", "giyur_lang", "lang", "selectedLang", "app_lang", "i18n_lang"];

  function isHomepageRoute() {
    var p = (window.location.pathname || "/").replace(/\/index\.html$/i, "/");
    return /^\/(?:(he|fr|es|de|ru)\/?)?$/i.test(p);
  }

  function getTargetUrlForLang(targetLang) {
    var link = document.querySelector('link[rel="alternate"][hreflang="' + targetLang + '"]');
    if (link && link.href) {
      try {
        var u = new URL(link.href, window.location.origin);
        return u.pathname + window.location.search + window.location.hash;
      } catch (e) {}
    }
    var curPath = window.location.pathname || "/";
    var stripped = curPath.replace(/^\/(he|fr|es|de|ru)(?=\/|$)/i, "");
    if (!stripped || stripped.charAt(0) !== "/") stripped = "/" + stripped;
    var dest = (targetLang === "en") ? stripped : ("/" + targetLang + (stripped === "/" ? "/" : stripped));
    return dest + window.location.search + window.location.hash;
  }

  // Strictly human-initiated language switch (ONLY called on real user click, NEVER on page load)
  document.addEventListener("click", function(ev) {
    if (!ev.isTrusted) return;
    var el = ev.target;
    while (el && el !== document.body && el !== document.documentElement) {
      var dl = (el.getAttribute && (el.getAttribute("data-lang") || el.getAttribute("data-language") || el.getAttribute("data-set-lang"))) || "";
      var oc = (el.getAttribute && el.getAttribute("onclick")) || "";
      var hit = "";

      if (dl && VALID.indexOf(dl.toLowerCase()) !== -1) {
        hit = dl.toLowerCase();
      } else if (oc) {
        var m = oc.match(/(?:setLang|switchLang|changeLang|applyLang|selectLang|setLanguage|setPricingLang)\s*\(\s*['"](en|he|fr|es|de|ru)['"]\s*\)/i);
        if (m) hit = m[1].toLowerCase();
      }

      if (hit && VALID.indexOf(hit) !== -1) {
        var isToggleBtn = (el.id && /(toggle|btn|trigger|globe|picker-btn)/i.test(el.id) && !dl) || (el.children && el.children.length > 2);
        if (!isToggleBtn) {
          try {
            KEYS.forEach(function(k) { localStorage.setItem(k, hit); });
          } catch (e) {}
          var curPath = window.location.pathname || "/";
          if (curPath !== "/app" && curPath.indexOf("/app/") !== 0) {
            var targetUrl = getTargetUrlForLang(hit);
            var curFull = curPath + window.location.search + window.location.hash;
            if (typeof window.gatSwitchLangInstant === 'function') { window.gatSwitchLangInstant(hit, ev); return; }
            if (targetUrl && targetUrl !== curFull) {
              window.location.href = targetUrl;
            }
          }
          break;
        }
      }
      el = el.parentElement;
    }
  }, true);

  // Ask Spok Pill Policy: Homepage-Only + Disappears Forever After First Open
  var SPOK_KEYS = ["gat_spok_opened_ever", "gat_spok_opened", "spok_opened_once"];
  function hasEverOpenedSpok() {
    try {
      for (var i = 0; i < SPOK_KEYS.length; i++) {
        if (localStorage.getItem(SPOK_KEYS[i]) === "1") return true;
      }
    } catch (e) {}
    return false;
  }

  function hideAllAskSpokPills() { return;
    var known = document.querySelectorAll("#spok-fab-pill, #spok-pill, #ask-spok-pill, #gat-spok-pill, .spok-fab-pill, .spok-pill, .spok-callout, .spok-teaser, [data-spok-pill]");
    for (var i = 0; i < known.length; i++) {
      known[i].style.setProperty("display", "none", "important");
    }
    var all = document.querySelectorAll("button, a, div, span");
    for (var j = 0; j < all.length; j++) {
      var node = all[j];
      if (!node || node.id === 'gat-hero-inline-spok-pill' || node.id === 'gat-hero-inline-spok-row' || (node.closest && (node.closest('#gat-hero-inline-spok-row') || node.closest('#gat-hero-inline-spok-pill'))) || node.children.length > 2) continue;
      var t = (node.textContent || "").trim();
      if (!t || t.length > 38) continue;
      if (/(Ask\s*Spok|Preguntar\s*a\s*Spok|Demander\s*à\s*Spok|שאל\s*את\s*ספוק|Spok\s*fragen|Спросить\s*Спок|Spok\s*[➔→])/i.test(t)) {
        node.style.setProperty("display", "none", "important");
        node.style.setProperty("visibility", "hidden", "important");
        node.style.setProperty("opacity", "0", "important");
        node.style.setProperty("pointer-events", "none", "important");
      }
    }
  }

  function enforceRules() {
    if (!isHomepageRoute() || hasEverOpenedSpok()) {
      hideAllAskSpokPills();
    }
    var sums = document.querySelectorAll("summary.gat-faq-q, summary.faq-q, .faq-item > summary, [id^='gat-tab-faq'] details > summary");
    for (var i = 0; i < sums.length; i++) {
      sums[i].style.setProperty("color", "#ffffff", "important");
    }
  }

  document.addEventListener("click", function(ev) {
    if (!ev.isTrusted) return;
    var t = ev.target;
    while (t && t !== document.body) {
      var idCls = ((t.id || "") + " " + (t.className || "") + " " + ((t.getAttribute && t.getAttribute("onclick")) || "")).toLowerCase();
      var txt = (t.textContent || "").trim();
      if (idCls.indexOf("spok") !== -1 || /(Ask\s*Spok|Preguntar\s*a\s*Spok|Demander\s*à\s*Spok|שאל\s*את\s*ספוק|Spok\s*fragen|Спросить\s*Спок|Spok\s*[➔→])/i.test(t)) {
        try {
          /* keep inline Ask Spok until onboarded */
        } catch (e) {}
        hideAllAskSpokPills();
        break;
      }
      t = t.parentElement;
    }
  }, true);

  enforceRules();
  document.addEventListener("DOMContentLoaded", enforceRules);
  window.addEventListener("load", enforceRules);
})();
} catch (_gatBlkErr_42) {
  console.error('[GAT Block 42 Runtime Boundary Caught Error]:', _gatBlkErr_42);
}


/* ==================== [GAT ISOLATED BLOCK 43 (L15377..L15450)] ==================== */
try {
// === GAT PERMANENT UID & 10-YEAR LOGIN PERSISTENCE ===
(function() {
  var COOKIE_MAX_AGE = 315360000; // 10 years in seconds
  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\\/+^])/g, '\\$1') + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function setPermanentCookie(name, val) {
    if (!val) return;
    try {
      document.cookie = name + "=" + encodeURIComponent(val) + "; path=/; max-age=" + COOKIE_MAX_AGE + "; SameSite=Lax";
    } catch (e) {}
  }

  // 1. Ensure a permanent visitor/user UID exists and never resets
  var uid = "";
  try {
    uid = localStorage.getItem("gat_uid") || localStorage.getItem("gat_visitor_id") || getCookie("gat_uid") || "";
    if (!uid) {
      uid = "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
    }
    localStorage.setItem("gat_uid", uid);
    localStorage.setItem("gat_visitor_id", uid);
    setPermanentCookie("gat_uid", uid);
    window.gatPermanentUid = uid;
  } catch (e) {}

  // 2. Sync & restore permanent login state (WhatsApp phone, passcode, entitlements, auth UID)
  //    between localStorage and 10-year cookies so login is 100% permanent on this device
  var AUTH_KEYS = [
    "gat_wa_phone",
    "gat_verified_phone",
    "zehut_wa_phone",
    "gat_passcode",
    "gat_user_uid",
    "gat_entitlements",
    "gat_paid_skus",
    "gat_unlocked"
  ];
  try {
    AUTH_KEYS.forEach(function(k) {
      var lsVal = localStorage.getItem(k);
      var ckVal = getCookie("perm_" + k);
      if (lsVal && lsVal !== ckVal) {
        setPermanentCookie("perm_" + k, lsVal);
      } else if (!lsVal && ckVal) {
        localStorage.setItem(k, ckVal);
      }
    });
    // Also bind logged-in phone to gat_uid if available
    var phone = localStorage.getItem("gat_wa_phone") || localStorage.getItem("gat_verified_phone") || localStorage.getItem("zehut_wa_phone") || "";
    if (phone) {
      var cleanPhone = phone.replace(/[^0-9+]/g, "");
      if (cleanPhone.length >= 8) {
        var authUid = "uid_" + cleanPhone.replace(/\+/g, "");
        localStorage.setItem("gat_user_uid", authUid);
        setPermanentCookie("perm_gat_user_uid", authUid);
        window.gatPermanentUid = authUid;
      }
    }
  } catch (e) {}

  // Keep cookies synced whenever login state updates
  window.addEventListener("storage", function() {
    try {
      AUTH_KEYS.forEach(function(k) {
        var v = localStorage.getItem(k);
        if (v) setPermanentCookie("perm_" + k, v);
      });
    } catch (e) {}
  });
})();
} catch (_gatBlkErr_43) {
  console.error('[GAT Block 43 Runtime Boundary Caught Error]:', _gatBlkErr_43);
}


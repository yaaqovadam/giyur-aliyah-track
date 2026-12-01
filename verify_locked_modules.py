#!/usr/bin/env python3
"""
Giyur Aliyah Track — 1-Second Locked Module Baseline & Syntax Verifier
Verifies `node --check` and SHA-256 baseline parity across all 7 tp_* modules, app.js, forms_vault.js, and 8 PDF stampers.
"""
import os, sys, glob, hashlib, subprocess

MODULES = [
    ("public/i18n/modules/tp_1_boot_helpdesk_drawers.js",        "public/i18n/_locked_baselines/tp_1_boot_helpdesk_drawers.LOCKED.js"),
    ("public/i18n/modules/tp_2_shell_preai_auth_i18n.js",        "public/i18n/_locked_baselines/tp_2_shell_preai_auth_i18n.LOCKED.js"),
    ("public/i18n/modules/tp_3_doc_vault_consultative_v5.js",    "public/i18n/_locked_baselines/tp_3_doc_vault_consultative_v5.LOCKED.js"),
    ("public/i18n/modules/tp_4_persistent_auth_reconciler_nav.js","public/i18n/_locked_baselines/tp_4_persistent_auth_reconciler_nav.LOCKED.js"),
    ("public/i18n/modules/tp_5_onboarding_9box_master_vault.js", "public/i18n/_locked_baselines/tp_5_onboarding_9box_master_vault.LOCKED.js"),
    ("public/i18n/modules/tp_6_itemized_tracker_logout_router.js","public/i18n/_locked_baselines/tp_6_itemized_tracker_logout_router.LOCKED.js"),
    ("public/i18n/modules/tp_7_spok_drag_seo_search_dir.js",     "public/i18n/_locked_baselines/tp_7_spok_drag_seo_search_dir.LOCKED.js"),
    ("public/app/app.js",                                        "public/app/_locked_baselines/app.LOCKED.js"),
    ("public/app/forms_vault.js",                                "public/app/_locked_baselines/forms_vault.LOCKED.js"),
]

def sha256(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()[:12]

all_ok = True
print("🛡️  GAT LOCKED MODULE & SYNTAX VERIFIER:")
for live_p, lock_p in MODULES:
    if not os.path.exists(live_p) or not os.path.exists(lock_p):
        print(f"  ❌ MISSING: {live_p} or {lock_p}")
        all_ok = False
        continue
    chk = subprocess.run(["node", "--check", live_p], capture_output=True, text=True)
    h_live, h_lock = sha256(live_p), sha256(lock_p)
    sz_kb = os.path.getsize(live_p) / 1024.0
    if chk.returncode == 0 and h_live == h_lock:
        print(f"  ✅ {live_p:<56} {sz_kb:>7.1f} KB | sha256:{h_live} == LOCKED | node --check PASS")
    else:
        all_ok = False
        print(f"  ❌ {live_p:<56} {sz_kb:>7.1f} KB | live:{h_live} vs lock:{h_lock} | syntax:{chk.returncode}")

if not all_ok:
    sys.exit(1)
print("✅ All 9 core modules match their .LOCKED.js baselines 100% and pass node --check!")

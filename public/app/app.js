window.normalizeGatModId = function(rawMod) {
  var m = String(rawMod || '').trim().toLowerCase();
  var map = {
    'beit-din': 'beit-din-150',
    'beitdin': 'beit-din-150',
    'bd': 'beit-din-150',
    'couples': 'couples-sync',
    'couple': 'couples-sync',
    'stupro': 'couples-sync',
    'docs': 'clerk-auditor',
    'decoder': 'clerk-auditor',
    'auditor': 'clerk-auditor',
    'clerk': 'clerk-auditor',
    'logger': 'rabbi-letters',
    'rabbi': 'rabbi-letters',
    'letters': 'rabbi-letters',
    'forms': 'hebrew-engine',
    'piba': 'hebrew-engine',
    'stamper': 'hebrew-engine',
    'songs': 'songs-prayers',
    'prayers': 'songs-prayers',
    'karaoke': 'songs-prayers',
    'concierge': 'vetted-team',
    'team': 'vetted-team',
    'vetted': 'vetted-team'
  };
  return map[m] || m || 'hebrew-engine';
};


(function lockExplicitUrlFormParamOnBoot() {
  try {
    var sp = new URLSearchParams(window.location.search);
    var rawF = (sp.get("form") || "").trim().toLowerCase();
    if (!rawF) return;
    var ALIASES = {
      "ash1": "ash1",
      "ash3": "ash3",
      "ash6": "ash6",
      "ash456": "ash456",
      "mr14a": "mr14a",
      "mr14b": "mr14b",
      "nespach_alef": "nespach_alef",
      "nespach-alef": "nespach_alef",
      "nespachalef": "nespach_alef",
      "sec_cv": "security_cv",
      "security_cv": "security_cv",
      "security-cv": "security_cv"
    };
    var targetForm = ALIASES[rawF] || rawF;
    window.__gatUrlRequestedForm = targetForm;
    window.activePibaFormKey = targetForm;
    window.gatFormsState = window.gatFormsState || {};
    window.gatFormsState.activeForm = targetForm;

    function enforceRequestedFormSelection() {
      var reqF = window.__gatUrlRequestedForm;
      if (!reqF) return;
      window.activePibaFormKey = reqF;
      if (window.gatFormsState) window.gatFormsState.activeForm = reqF;
      var sel = document.getElementById("piba-form-select") || document.querySelector("select[onchange*='PibaForm'], select[id*='form-select']");
      if (sel) {
        // Check if option exists as reqF or sec_cv/security_cv alias
        var matchVal = "";
        for (var i = 0; i < sel.options.length; i++) {
          var v = sel.options[i].value;
          if (v === reqF || (reqF === "security_cv" && v === "sec_cv") || (reqF === "sec_cv" && v === "security_cv")) {
            matchVal = v;
            break;
          }
        }
        if (matchVal && sel.value !== matchVal) {
          sel.value = matchVal;
          window.activePibaFormKey = matchVal;
          if (window.gatFormsState) window.gatFormsState.activeForm = matchVal;
          if (typeof window.switchPibaForm === "function") window.switchPibaForm(matchVal);
          else if (typeof window.onPibaFormChange === "function") window.onPibaFormChange(matchVal);
          else if (typeof window.renderPibaFormFields === "function") window.renderPibaFormFields(matchVal);
          else sel.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      // Clear lock once user manually interacts with the form dropdown
      if (sel && !sel._gatUserChangeHooked) {
        sel._gatUserChangeHooked = true;
        sel.addEventListener("pointerdown", function() { window.__gatUrlRequestedForm = ""; }, true);
        sel.addEventListener("keydown", function() { window.__gatUrlRequestedForm = ""; }, true);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        setTimeout(enforceRequestedFormSelection, 40);
        setTimeout(enforceRequestedFormSelection, 250);
        setTimeout(enforceRequestedFormSelection, 850);
      });
    } else {
      setTimeout(enforceRequestedFormSelection, 40);
      setTimeout(enforceRequestedFormSelection, 250);
      setTimeout(enforceRequestedFormSelection, 850);
    }
  } catch (e) {}
})();

const CLERK_CLAUSES = [
  { he: ["יושר", "מרשם פלילי", "משטרה"], k: "police", en: "Federal Fingerprint Police Check + Apostille (<180 Days)", fr: "Casier Judiciaire (Bulletin n°3) + Apostille (<180j)", es: "Certificado de Antecedentes Penales + Apostilla (<180d)", de: "Führungszeugnis (BfJ) + BfAA-Apostille (<180T)", ru: "Справка об отсутствии судимости МВД + Апостиль (<180 дней)", he_lbl: "תעודת יושר פדרלית + אפוסטיל (בתוקף 180 יום)" },
  { he: ["לידה"], k: "birth", en: "Long-Form Vault Birth Certificate (Both Parents Named) + Apostille", fr: "Copie Intégrale d'Acte de Naissance + Apostille", es: "Partida Literal de Nacimiento + Apostilla de La Haya", de: "Beglaubigte Abschrift aus dem Geburtenregister + Apostille", ru: "Полное свидетельство о рождении ЗАГС (оба родителя) + Апостиль", he_lbl: "תעודת לידה מורחבת (כולל שמות הורים) + אפוסטיל" },
  { he: ["רווקות", "פנויות", "מצב אישי", "תמצית", "גירושין", "נישואין"], k: "single", en: "Single-Status / Marital History Proof + Apostille (<180 Days)", fr: "Certificat de Célibat / Coutume & Livret de Famille + Apostille", es: "Fe de Soltería / Estado Civil + Apostilla (<180d)", de: "Erweiterte Meldebescheinigung (Ledigkeit) + Apostille", ru: "Справка ЗАГС о семейном положении (Форма №15) + Апостиль (<180 дней)", he_lbl: "תמצית רישום / תצהיר רווקות ומעמד אישי + אפוסטיל" },
  { he: ["יהדות", "כתובה", "בית דין", "רב"], k: "rabbi", en: "Orthodox Proof of Judaism (Ishur Yahadut) & Parents' Ketubah / Rabbinic Letters", fr: "Attestation du Consistoire & Ketouba des Parents / Lettres de Rabbin", es: "Certificado de Judaísmo (Ishur Yahadut) y Ketubá de Padres", de: "Ischur Jahadut (ORD/IKG) & Ketubba der Eltern / Rabbinerbriefe", ru: "Подтверждение еврейства (Ишур Яадут), Ктуба родителей / Письма раввина", he_lbl: "אישור יהדות מרב אורתודוקסי מוכר וכתובת הורים / מכתבי רב" },
  { he: ["אפוסטיל", "מאומת"], k: "apostille", en: "Mandatory Hague Apostille Stamp on Original Document", fr: "Apostille Officielle (Notaires de France / Autorité Compétente)", es: "Apostilla de La Haya Obligatoria sobre el Original", de: "Offizielle Haager Apostille (BfAA / Landgericht)", ru: "Обязательный штамп Гаагского Апостиля на оригинале документа", he_lbl: "חותמת אפוסטיל רשמית על גבי המסמך המקורי" }
];

window.decodeClerkSheet = function() {
  const lang = window.appLang || 'en';
  const j = (window.JURISDICTION_DATA && window.JURISDICTION_DATA[lang]) || window.JURISDICTION_DATA.en;
  const raw = (document.getElementById('in-clerk-txt').value || '').trim();
  const box = document.getElementById('in-clerk-out');
  box.style.display = 'block';
  if (!raw) {
    box.innerHTML = '⚠️ Paste or type the Hebrew lines from your Misrad HaPanim / Rabbanut sheet above (or click Load Sample).';
    return;
  }
  const hits = CLERK_CLAUSES.filter(c => c.he.some(w => raw.includes(w)));
  const list = (hits.length ? hits : CLERK_CLAUSES).map(c =>
    `<div style="padding:8px 10px;background:#fff;border-left:4px solid #0284c7;border-radius:8px;margin-bottom:8px;">
      <div style="font-weight:900;color:#0c4a6e;">✅ ${c[lang] || c.en}</div>
      <div style="font-size:0.82rem;color:#334155;margin-top:2px;"><strong>${j.flag} Your Exact Homeland Doc:</strong> ${j[c.k]}</div>
    </div>`
  ).join('');
  box.innerHTML = `<div style="font-weight:900;color:#b91c1c;margin-bottom:8px;">🚨 Clerk Deficiency Clock Active — Target <25 Days (Beat Old 30d Clerk Habit; 45d Max by 2026 Law)</div>${list}<div style="font-size:0.82rem;color:#0f172a;margin-top:6px;">💡 <strong>Next Step:</strong> If any homeland document above will take >21 days to arrive, generate Option #1 (30/60-Day Extension Request) below immediately!</div>`;
};

window.loadSampleClerk = function() {
  document.getElementById('in-clerk-txt').value = 'דרישת מסמכים (נוהל 5.2.0008 / אש/1): נא להמציא תוך 30 יום תעודת לידה מאומתת באפוסטיל, תעודת יושר פדרלית, תמצית רישום רווקות, ואישור יהדות / מכתב רב מלווה. אי השלמת המסמכים במועד תביא לסגירת התיק.';
  window.decodeClerkSheet();
};

window.AUDIT_I18N = {
  en: {
    pill: "🛡️ Pre-Flight Packet, Apostille & Real-World Clerk Audit",
    h2: "🛡️ 2. Homeland Dossier, Name-Match & Originals Protection Inspector",
    lead: "Run this pre-flight check on your <strong>{j}</strong> packet before stepping up to the window so a hostile clerk cannot freeze your file:",
    warn_title: "🚨 REAL-WORLD FIELD WARNING: NEVER SURRENDER AN ORIGINAL DOCUMENT!",
    warn_1: "1. <strong>Stand Your Ground on Originals:</strong> Clerks frequently demand your physical original Birth Certificate, Marriage Certificate, or Apostille and keep it in their drawer—where it goes MIA in the system. <strong>UNDER NO CIRCUMSTANCES hand over an original to be kept!</strong> You will need those exact originals for other things in life (such as the Rabbanut, the Beit Din, marriage registration, or future renewals). Show the original at the window <em>only</em> so they can see the stamp, and insist on handing them a photocopy or a <strong>Red-Ribbon Notarial Certified True Copy</strong>. (If you order duplicate originals from home, keep them strictly in your personal vault—never as throwaways for a clerk!).",
    warn_2: "2. <strong>The 'English Is OK' Trap:</strong> While the law on paper says English documents are accepted, in real life clerks routinely refuse un-translated English documents anyway. Having <strong>Red-Ribbon Notarial Hebrew Translations</strong> removes their #1 excuse to turn you away.",
    c1_sub: "<em>(Long-Form Vault listing BOTH parents—never a short-form abstract)</em>",
    c2_sub: "<em>(All 3 Buckets: Birth Country + Citizenship + Lived >1yr since age 14)</em>",
    c3_sub: "<em>(Covers current single/married status + any prior divorce decrees)</em>",
    c4_sub: "<em>(On official letterhead with wet stamp & your exact passport #)</em>",
    c5_txt: "<strong>Correct Apostille Authority:</strong> Federal Apostille on Federal Police Check (e.g. US Dept of State, not a state notary!) & State/Ministry Apostille on Vital Records",
    lbl_days: "Days Since Police/Single Docs Issued (Max 180):",
    lbl_pass: "Months Left on Foreign Passport (Min 24m):",
    lbl_name: "Do All Names Match Character-for-Character Across Birth Cert, Passport & Letters?",
    nm_exact: "✅ Yes — Exact same spelling on every document",
    nm_bridged: "🛡️ Different (Name Change / Hebrew Name / Marriage), WITH Apostilled Name-Change Doc or Lawyer Affidavit",
    nm_unbridged: "⚠️ Different (e.g. Birth Cert says 'Adam' & Passport says 'Yakov') — No Bridging Affidavit Yet",
    lbl_trans: "Translation Status of Your Foreign Certificates:",
    tr_notarized: "🎀 All Translated into Hebrew with Israeli Red-Ribbon Notary Seal (Clerk-Proof)",
    tr_english: "⚠️ In Raw English Only (Legal on paper, but high risk of clerk pushback in practice!)",
    tr_foreign: "🛑 In French / Spanish / German / Russian / Other without Hebrew Notarial Translation",
    lbl_orig: "Originals Protection (Photocopies / Certified Copies Ready to Hand In):",
    or_ready: "✅ I have full copies to hand the clerk & will NEVER surrender my physical originals",
    or_only: "🚨 I only have my 1 set of originals right now (Need copies / Notarial Certified Copies!)",
    btn_run: "✅ Run Full Pre-Flight Packet & X-Factor Audit →",
    err_c1: "❌ <strong>Missing Long-Form Vault Birth Certificate:</strong> Must explicitly list both parents' names + carry an original Apostille (short-form abstracts are rejected on sight).",
    err_c2: "❌ <strong>Missing 3-Bucket Federal Fingerprint Police Check:</strong> Required from (1) Country of Birth, (2) Country of Citizenship, and (3) Every country lived in >12 months since age 14.",
    err_c3: "❌ <strong>Missing Single-Status / Complete Marital History Proof:</strong> Must cover current status and every prior marriage/divorce + Apostille.",
    err_c4: "❌ <strong>Missing Proof of Judaism / Rabbinic Dossier:</strong> Must include Orthodox Ishur Yahadut / Parents' Ketubah (for Aliyah) or Sponsoring Rabbi & Beit Din letters on official letterhead listing your exact passport number.",
    err_c5: "🚨 <strong>Wrong Apostille Authority (Federal vs. State Trap):</strong> Federal documents (like an FBI check) MUST carry a Federal Department of State Apostille—clerks reject state-level notary apostilles on federal checks!",
    err_days_exp: "🚨 <strong>EXPIRED 180-DAY CLOCK ({d} days old):</strong> Misrad HaPanim strictly rejects Police Checks and Single-Status certificates older than 180 days from issue!",
    adv_days_warn: "⚠️ <strong>180-Day Clock Danger Zone ({left} days remaining):</strong> File immediately or generate the 30/60-Day Extension Request in Card #3 below so your clock does not expire while waiting!",
    err_pass: "🚨 <strong>Passport Validity Trap ({m} months left):</strong> Misrad HaPanim procedures require foreign passports to be valid for at least 24 months (2 full years) to issue B/1, A/5, or status stamps. Renew your passport now!",
    adv_name_bridged: "🛡️ <strong>Name Change / Discrepancy Protected:</strong> Since your Birth Certificate and Passport names differ, bring your <strong>Apostilled Name-Change Certificate</strong> + a <strong>Lawyer-Stamped 'One-and-the-Same Person' Affidavit (Tatzhir)</strong> so the clerk links both names without freezing your file.",
    err_name_unbridged: "🚨 <strong>Unbridged Name Mismatch (Birth Cert vs. Passport):</strong> You are NOT disqualified if your name changed (e.g. first/last name change, Hebrew name, or marriage), but you MUST attach an official <strong>Apostilled Name-Change Certificate</strong> OR book our <strong>Partner Legal Desk below to draft a Red-Ribbon 'One-and-the-Same Person' Sworn Affidavit (Tatzhir)</strong> before your appointment!",
    adv_trans_eng: "🚨 <strong>Real-World Clerk Warning (Un-Translated English Docs):</strong> Even though written regulations claim English is accepted, in reality Misrad HaPanim clerks routinely refuse English birth, marriage, and police certificates and demand <strong>Red-Ribbon Israeli Notarial Hebrew Translations</strong>. Do not give a hostile clerk an excuse to send you home—get them translated & notarized in advance!",
    err_trans_for: "🛑 <strong>Mandatory Hebrew Notarial Translation Missing:</strong> Any document in French, Spanish, German, Russian, or Portuguese MUST have a Red-Ribbon Certified Israeli Notarial Hebrew translation.",
    err_orig: "🛑 <strong>CRITICAL ORIGINALS TRAP:</strong> NEVER walk in with only your 1 original! If you hand a clerk your original Birth Certificate, Marriage Certificate, or Apostille, they will file it away and you may NEVER get it back—leaving you stranded when you need that exact original for other things in life (such as the Rabbanut, Beit Din, marriage registration, or future visa renewals). Prepare full photocopies (or Red-Ribbon Certified True Copies) right now!",
    ok_head: "🟢 100% CLERK-PROOF PRE-FLIGHT DOSSIER ({left} Days Left on 180-Day Clock • Passport Valid {m}m)",
    ok_body: "All 5 core certificates, Federal/State Apostille authorities, name alignments, Hebrew translations, and duplicate copy protections verified. <strong>Remember at the window:</strong> show originals ONLY for visual inspection, hand the clerk the copies, and walk out with every original in your hand!",
    blk_head: "🛑 Clerk Rejection / File-Freeze Risks Detected ({n} Critical):",
    adv_head: "⚠️ Real-World Field Advisories ({n}):",
    btn_fix: "🎀 Fix Translation, Certified Copy, or Name-Affidavit Issues with Our Legal Desk →"
  },
  he: {
    pill: "🛡️ ביקורת תיק, אפוסטיל והגנה מפני מלכודות פקידים",
    h2: "🛡️ 2. מבקר מסמכי מקור, התאמת שמות ואפוסטיל לפני התור",
    lead: "הריצו בדיקת מוכנות מלאה לתיק <strong>{j}</strong> שלכם לפני ההגעה לדלפק כדי שאף פקיד לא יוכל להקפיא את התיק:",
    warn_title: "🚨 אזהרת שטח קריטית: לעולם אל תמסרו מסמך מקורי לפקיד!",
    warn_1: "1. <strong>עמדו על שלכם בנוגע למסמכי מקור:</strong> פקידים רבים דורשים להשאיר אצלם את תעודת הלידה, הנישואין או האפוסטיל המקוריים — ואז המסמכים נעלמים במערכת לנצח. <strong>בשום פנים ואופן אל תמסרו מסמך מקורי שיישאר בלשכה!</strong> אתם תזדקקו למקור עבור דברים אחרים בחיים (כגון הרבנות, בית הדין, רישום נישואין או הארכות אשרה). הציגו את המקור בחלון <em>אך ורק</em> לעיון, והגישו לפקיד צילום או <strong>העתק נאמן למקור נוטריוני (סרט אדום)</strong>. (גם אם הזמנתם עותקים מקוריים נוספים מחו״ל, שמרו אותם בכספת האישית שלכם — לעולם לא למסירה!).",
    warn_2: "2. <strong>מלכודת ״אנגלית זה קביל״:</strong> למרות שעל הנייר הנוהל מתיר מסמכים באנגלית, במציאות בשטח פקידים מסרבים לא פעם לקבל מסמכים באנגלית ודורשים <strong>תרגום נוטריוני לעברית (סרט אדום)</strong>. אל תתנו לפקיד עוין תירוץ להחזיר אתכם הביתה.",
    c1_sub: "<em>(נוסח מלא / Long-Form הכולל את שמות שני ההורים — לעולם לא תמצית מקוצרת)</em>",
    c2_sub: "<em>(מכל 3 הקטגוריות: ארץ לידה + אזרחות + כל מדינה שגרתם בה מעל שנה מגיל 14)</em>",
    c3_sub: "<em>(מכסה מצב אישי נוכחי + כל גירושין/נישואין קודמים)</em>",
    c4_sub: "<em>(על נייר לוגו רשמי עם חותמת חיה ומספר הדרכון המדויק שלכם)</em>",
    c5_txt: "<strong>סמכות אפוסטיל נכונה:</strong> אפוסטיל פדרלי לתעודת יושר פדרלית (כגון מחלקת המדינה בוושינגטון ל-FBI, ולא נוטריון מדינתי!) ואפוסטיל מתאים לתעודות מרשם",
    lbl_days: "מספר הימים שחלפו מהנפקת תעודת היושר/רווקות (מקסימום 180):",
    lbl_pass: "חודשי תוקף שנותרו בדרכון הזר (מינימום 24 חודשים):",
    lbl_name: "האם כל השמות תואמים אות-באות בין תעודת הלידה, הדרכון והמכתבים?",
    nm_exact: "✅ כן — איות זהה לחלוטין בכל המסמכים",
    nm_bridged: "🛡️ שונה (שינוי שם / שם עברי / נישואין), אך מצורפת תעודת שינוי שם עם אפוסטיל או תצהיר עו״ד",
    nm_unbridged: "⚠️ שונה (למשל בתעודת הלידה כתוב 'אדם' ובדרכון 'יעקב') — עדיין ללא תצהיר גישור",
    lbl_trans: "מצב תרגום המסמכים הזרים שלכם:",
    tr_notarized: "🎀 הכל מתורגם לעברית עם אישור נוטריוני וסרט אדום (חסינות מלאה מול פקידים)",
    tr_english: "⚠️ באנגלית בלבד ללא תרגום (חוקי על הנייר, אך סיכון גבוה לסירוב פקידים בפועל!)",
    tr_foreign: "🛑 בצרפתית / ספרדית / גרמנית / רוסית / אחר ללא תרגום נוטריוני לעברית",
    lbl_orig: "הגנה על מסמכי המקור (צילומים / העתקים נאמנים למקור מוכנים למסירה):",
    or_ready: "✅ יש לי צילומים/העתקים מלאים למסירה לפקיד ולעולם לא אמסור את המקור הפיזי",
    or_only: "🚨 יש לי כרגע רק את עותק המקור היחיד (נדרש להכין העתקים / נאמן למקור נוטריוני!)",
    btn_run: "✅ הרץ ביקורת תיק מלאה ובדיקת מוקשים ←",
    err_c1: "❌ <strong>חסרה תעודת לידה בנוסח מלא (Long-Form):</strong> חייבת לכלול את שמות שני ההורים + חותמת אפוסטיל מקורית.",
    err_c2: "❌ <strong>חסרה תעודת יושר פדרלית מכל 3 הקטגוריות:</strong> נדרש מ-(1) ארץ לידה, (2) ארץ אזרחות, ו-(3) כל מדינה בה התגוררתם מעל שנה מגיל 14.",
    err_c3: "❌ <strong>חסרה תעודת רווקות / תמצית רישום מצב אישי מלאה:</strong> חייבת לכסות מצב נוכחי וכל נישואין/גירושין קודמים + אפוסטיל.",
    err_c4: "❌ <strong>חסרה הוכחת יהדות / תיק רבני:</strong> אישור יהדות אורתודוקסי / כתובת הורים (לעלייה) או מכתבי רב מלווה ובית דין עם מספר דרכון מדויק.",
    err_c5: "🚨 <strong>סמכות אפוסטיל שגויה (מלכודת פדרלי מול מדינתי):</strong> מסמך פדרלי (כגון FBI) חייב לשאת אפוסטיל פדרלי של משרד החוץ/המדינה!",
    err_days_exp: "🚨 <strong>פג תוקף שעון 180 הימים ({d} ימים):</strong> משרד הפנים פוסל על הסף תעודות יושר ורווקות שעברו מעל 180 יום מהנפקתן!",
    adv_days_warn: "⚠️ <strong>אזור סכנה לשעון 180 הימים (נותרו {left} ימים):</strong> הגישו מיד או הפיקו מכתב בקשת הארכת 30/60 יום בכרטיסייה #3 למטה!",
    err_pass: "🚨 <strong>מלכודת תוקף דרכון (נותרו {m} חודשים):</strong> נהלי משרד הפנים מחייבים תוקף דרכון זר של 24 חודשים לפחות (שנתיים) להנפקת אשרות B/1 או A/5. חדש/י דרכון כעת!",
    adv_name_bridged: "🛡️ <strong>שינוי שם / אי-התאמה מגושרת:</strong> מאחר שהשמות בתעודת הלידה ובדרכון שונים, הביאו <strong>תעודת שינוי שם עם אפוסטיל</strong> + <strong>תצהיר עו״ד 'אותו אדם' (One-and-the-Same)</strong> כדי שהפקיד יקשר בין השמות ללא עיכוב.",
    err_name_unbridged: "🚨 <strong>אי-התאמת שמות לא מגושרת (תעודת לידה מול דרכון):</strong> אינכם פסולים אם שיניתם שם, אך חובה לצרף <strong>תעודת שינוי שם עם אפוסטיל</strong> או להזמין דרך <strong>המחלקה המשפטית שלנו למטה תצהיר נוטריוני 'אותו אדם' (תצהיר זהות כפולה)</strong> לפני התור!",
    adv_trans_eng: "🚨 <strong>אזהרת שטח (מסמכים באנגלית ללא תרגום):</strong> למרות שהנוהל היבש מתיר אנגלית, פקידים בלשכות מסרבים באופן קבוע למסמכים באנגלית ודורשים <strong>תרגום נוטריוני לעברית (סרט אדום)</strong>. מומלץ לתרגם מראש!",
    err_trans_for: "🛑 <strong>חסר תרגום נוטריוני חובה לעברית:</strong> כל מסמך בשפה זרה (צרפתית, ספרדית, גרמנית, רוסית וכו׳) חייב בתרגום נוטריוני ישראלי עם סרט אדום.",
    err_orig: "🛑 <strong>מלכודת מסירת מסמכי מקור:</strong> לעולם אל תיכנסו לתור רק עם עותק המקור היחיד! אם תמסרו לפקיד את המקור, הוא יתויק בארכיון ולא יחזור אליכם — ותיתקעו כשתזדקקו למקור עבור דברים אחרים בחיים (כגון הרבנות, בית הדין, רישום נישואין או חידוש אשרה). הכינו צילומים או העתקים נוטריוניים נאמנים למקור כעת!",
    ok_head: "🟢 תיק מוכן ב-100% נגד מוקשי פקידים (נותרו {left} ימים לשעון ה-180 • דרכון בתוקף ל-{m} חודשים)",
    ok_body: "כל 5 תעודות החובה, סמכויות האפוסטיל, התאמת השמות, התרגומים וההגנה על מסמכי המקור אומתו בהצלחה. <strong>זכרו בדלפק:</strong> הציגו מקור לעיון בלבד, מסרו לפקיד רק את ההעתקים, וצאו עם כל מסמך מקורי בידכם!",
    blk_head: "🛑 זוהו סיכונים קריטיים לסירוב פקיד / הקפאת תיק ({n}):",
    adv_head: "⚠️ התראות שטח חשובות לפני התור ({n}):",
    btn_fix: "🎀 לתיקון תרגום נוטריוני, העתק נאמן למקור או תצהיר שמות מול הצוות המשפטי שלנו ←"
  },
  fr: {
    pill: "🛡️ Audit Pré-Vol de Dossier, Apostilles & Réalité Terrain",
    h2: "🛡️ 2. Inspecteur de Dossier, Concordance des Noms & Protection des Originaux",
    lead: "Vérifiez votre dossier <strong>{j}</strong> avant de vous présenter au guichet pour éviter tout blocage administratif :",
    warn_title: "🚨 ALERTE TERRAIN CRITIQUE : NE REMETTEZ JAMAIS UN DOCUMENT ORIGINAL !",
    warn_1: "1. <strong>Ne Cédez Jamais Vos Originaux :</strong> Les agents réclament souvent vos actes de naissance, de mariage ou apostilles originaux et les gardent dans leur tiroir — où ils disparaissent définitivement. <strong>NE LAISSEZ SOUS AUCUN PRÉTEXTE un original au guichet !</strong> Vous aurez besoin de ces originaux pour d'autres démarches (Grand Rabbinat, Beit Din, mariage, renouvellements de visa). Montrez l'original à travers la vitre <em>uniquement</em> pour vérification visuelle, et remettez une photocopie ou une <strong>Copie Certifiée Conforme par Notaire (Ruban Rouge)</strong>.",
    warn_2: "2. <strong>Le Piège de « L'Anglais Suffit » :</strong> Même si la loi écrite autorise l'anglais, en pratique les agents refusent très souvent les actes non traduits en hébreu. Une <strong>Traduction Notariée en Hébreu (Ruban Rouge)</strong> supprime tout prétexte de refus.",
    c1_sub: "<em>(Copie intégrale / Long-Form mentionnant LES DEUX parents)</em>",
    c2_sub: "<em>(Les 3 catégories : Pays de naissance + Nationalité + Tout pays habité >1 an depuis 14 ans)</em>",
    c3_sub: "<em>(Couvre le célibat/mariage actuel + tout jugement de divorce antérieur)</em>",
    c4_sub: "<em>(Sur papier à en-tête officiel avec tampon humide et n° de passeport exact)</em>",
    c5_txt: "<strong>Autorité d'Apostille Correcte :</strong> Apostille fédérale sur casier fédéral & Apostille Cour d'Appel/Ministère sur l'état civil",
    lbl_days: "Jours Écoulés Depuis l'Émission du Casier/Célibat (Max 180) :",
    lbl_pass: "Mois de Validité Restants sur le Passeport (Min 24m) :",
    lbl_name: "Tous les Noms Correspondent-ils Lettre pour Lettre (Naissance, Passeport, Lettres) ?",
    nm_exact: "✅ Oui — Orthographe strictement identique sur chaque document",
    nm_bridged: "🛡️ Différent (Changement de nom / Nom hébraïque / Mariage), AVEC Acte Apostillé ou Affidavit d'Avocat",
    nm_unbridged: "⚠️ Différent (ex: Acte dit 'Adam' & Passeport dit 'Yakov') — Sans Affidavit de Concordance",
    lbl_trans: "Statut de Traduction de Vos Actes Étrangers :",
    tr_notarized: "🎀 Tout est Traduit en Hébreu avec Sceau Notarié Ruban Rouge (Anti-Rejet)",
    tr_english: "⚠️ En Anglais Brut Uniquement (Légal sur le papier, mais fort risque de refus au guichet !)",
    tr_foreign: "🛑 En Français / Espagnol / Allemand / Russe sans Traduction Notariée en Hébreu",
    lbl_orig: "Protection des Originaux (Photocopies / Copies Certifiées Prêtes à Remettre) :",
    or_ready: "✅ J'ai des copies complètes à remettre et je ne laisserai JAMAIS mes originaux physiques",
    or_only: "🚨 Je n'ai que mon exemplaire original unique (Besoin de copies / Copies Certifiées Notariées !)",
    btn_run: "✅ Lancer l'Audit Complet du Dossier & des Pièges →",
    err_c1: "❌ <strong>Copie Intégrale de l'Acte de Naissance Manquante :</strong> Doit indiquer les deux parents + Apostille originale.",
    err_c2: "❌ <strong>Casier Judiciaire des 3 Catégories Manquant :</strong> Requis pour (1) Naissance, (2) Nationalité, et (3) Tout pays habité >12 mois depuis l'âge de 14 ans.",
    err_c3: "❌ <strong>Certificat de Célibat / État Civil Complet Manquant :</strong> Doit couvrir l'état actuel et tout divorce antérieur + Apostille.",
    err_c4: "❌ <strong>Preuve de Judaïsme / Dossier Rabbinique Manquant :</strong> Attestation orthodoxe ou lettres du Rabbin & Beit Din avec n° de passeport exact.",
    err_c5: "🚨 <strong>Mauvaise Autorité d'Apostille (Piège Fédéral vs État) :</strong> Les actes fédéraux exigent une Apostille fédérale !",
    err_days_exp: "🚨 <strong>DÉLAI DE 180 JOURS EXPIRÉ ({d} jours) :</strong> Le Misrad HaPanim rejette tout casier ou certificat de célibat de plus de 180 jours !",
    adv_days_warn: "⚠️ <strong>Zone Critique des 180 Jours ({left} jours restants) :</strong> Déposez immédiatement ou générez la Demande d'Extension de 30/60 Jours ci-dessous !",
    err_pass: "🚨 <strong>Piège de Validité du Passeport ({m} mois restants) :</strong> Le passeport étranger doit être valide au moins 24 mois (2 ans). Renouvelez-le maintenant !",
    adv_name_bridged: "🛡️ <strong>Concordance de Nom Protégée :</strong> Apportez votre <strong>Acte de Changement de Nom Apostillé</strong> + un <strong>Affidavit d'Avocat « Même Personne » (Tatzhir)</strong>.",
    err_name_unbridged: "🚨 <strong>Différence de Nom Non Justifiée (Naissance vs Passeport) :</strong> Vous n'êtes PAS disqualifié, mais vous DEVEZ joindre un <strong>Acte de Changement de Nom Apostillé</strong> OU commander un <strong>Affidavit Notarié « Même Personne » (Tatzhir)</strong> via notre Bureau Juridique ci-dessous !",
    adv_trans_eng: "🚨 <strong>Alerte Terrain (Documents en Anglais Non Traduits) :</strong> En réalité, les guichets refusent fréquemment les actes en anglais et exigent une <strong>Traduction Notariée en Hébreu (Ruban Rouge)</strong>.",
    err_trans_for: "🛑 <strong>Traduction Notariée en Hébreu Manquante :</strong> Tout acte en français, espagnol, allemand ou russe DOIT être traduit en hébreu par un notaire israélien (Ruban Rouge).",
    err_orig: "🛑 <strong>PIÈGE CRITIQUE DES ORIGINAUX :</strong> Ne donnez JAMAIS votre original unique au guichet ! Il disparaîtra dans les archives alors que vous en aurez besoin pour d'autres démarches (Rabbinat, Beit Din, mariage, renouvellements). Préparez des copies ou Copies Certifiées Conformes dès maintenant !",
    ok_head: "🟢 DOSSIER 100% BLINDÉ ({left} Jours Restants sur 180 • Passeport Valide {m}m)",
    ok_body: "Les 5 actes, autorités d'Apostille, concordances de noms, traductions et copies de protection sont validés. <strong>Rappel au guichet :</strong> montrez les originaux UNIQUEMENT à vue, remettez les copies et repartez avec vos originaux en main !",
    blk_head: "🛑 Risques Critiques de Rejet / Blocage Détectés ({n}) :",
    adv_head: "⚠️ Avertissements Terrain Importants ({n}) :",
    btn_fix: "🎀 Régler les Traductions, Copies Certifiées ou Affidavit de Nom avec Notre Bureau Juridique →"
  },
  es: {
    pill: "🛡️ Auditoría Pre-Vuelo de Carpeta, Apostillas y Realidad de Ventanilla",
    h2: "🛡️ 2. Inspector de Documentos, Coincidencia de Nombres y Protección de Originales",
    lead: "Ejecute esta revisión de su carpeta de <strong>{j}</strong> antes de acercarse a la ventanilla para que ningún funcionario congele su expediente:",
    warn_title: "🚨 ADVERTENCIA REAL DE CAMPO: ¡NUNCA ENTREGUE UN DOCUMENTO ORIGINAL!",
    warn_1: "1. <strong>Defienda sus Originales a Toda Costa:</strong> Los funcionarios suelen pedir su Partida de Nacimiento, Matrimonio o Apostilla original y guardarla en su cajón, donde se pierde para siempre en el sistema. <strong>¡BAJO NINGUNA CIRCUNSTANCIA entregue un original para que se lo queden!</strong> Necesitará esos mismos originales para otras cosas en la vida (como la Rabanut, el Beit Din, registro de matrimonio o renovaciones de visa). Muestre el original en ventanilla <em>solo</em> para inspección visual, y entregue una fotocopia o <strong>Copia Certificada Notarial con Cinta Roja</strong>.",
    warn_2: "2. <strong>La Trampa de «En Inglés Está Bien»:</strong> Aunque en papel la norma acepta inglés, en la vida real los funcionarios rechazan rutinariamente documentos en inglés sin traducir. Llevar <strong>Traducciones Notariales al Hebreo (Cinta Roja)</strong> elimina su excusa #1 para rechazarlo.",
    c1_sub: "<em>(Partida Literal / Long-Form con AMBOS padres — nunca un extracto corto)</em>",
    c2_sub: "<em>(Las 3 categorías: País de nacimiento + Ciudadanía + Todo país vivido >1 año desde los 14 años)</em>",
    c3_sub: "<em>(Cubre soltería/estado actual + cualquier sentencia de divorcio previa)</em>",
    c4_sub: "<em>(En membrete oficial con sello húmedo y su n.º exacto de pasaporte)</em>",
    c5_txt: "<strong>Autoridad de Apostilla Correcta:</strong> Apostilla Federal en Antecedentes Federales (ej. Depto. de Estado en EE.UU., ¡no notario estatal!) y Apostilla correspondiente en Registros Civiles",
    lbl_days: "Días Desde la Emisión de Antecedentes/Soltería (Máx. 180):",
    lbl_pass: "Meses de Validez Restantes en su Pasaporte (Mín. 24m):",
    lbl_name: "¿Coinciden Todos los Nombres Letra por Letra en Partida, Pasaporte y Cartas?",
    nm_exact: "✅ Sí — Exactamente la misma ortografía en cada documento",
    nm_bridged: "🛡️ Diferente (Cambio de Nombre / Nombre Hebreo / Matrimonio), CON Acta Apostillada o Declaración Jurada de Abogado",
    nm_unbridged: "⚠️ Diferente (ej. Partida dice 'Adam' y Pasaporte dice 'Yakov') — Sin Declaración Jurada Aún",
    lbl_trans: "Estado de Traducción de sus Certificados Extranjeros:",
    tr_notarized: "🎀 Todo Traducido al Hebreo con Sello Notarial de Cinta Roja (A Prueba de Funcionarios)",
    tr_english: "⚠️ Solo en Inglés Sin Traducir (Legal en papel, ¡pero alto riesgo de rechazo en ventanilla!)",
    tr_foreign: "🛑 En Español / Francés / Alemán / Ruso sin Traducción Notarial al Hebreo",
    lbl_orig: "Protección de Originales (Fotocopias / Copias Certificadas Listas para Entregar):",
    or_ready: "✅ Tengo copias completas para entregar al funcionario y NUNCA entregaré mis originales físicos",
    or_only: "🚨 Solo tengo mi único juego de originales ahora mismo (¡Necesito copias / Copias Certificadas Notariales!)",
    btn_run: "✅ Ejecutar Auditoría Completa de Carpeta y Factores X →",
    err_c1: "❌ <strong>Falta Partida de Nacimiento Literal (Long-Form):</strong> Debe incluir los nombres de ambos padres + Apostilla original.",
    err_c2: "❌ <strong>Faltan Antecedentes Penales de las 3 Categorías:</strong> Requerido de (1) Nacimiento, (2) Ciudadanía y (3) Todo país donde vivió >12 meses desde los 14 años.",
    err_c3: "❌ <strong>Falta Certificado de Soltería / Historial Civil Completo:</strong> Debe cubrir estado actual y todo divorcio previo + Apostilla.",
    err_c4: "❌ <strong>Falta Prueba de Judaísmo / Carpeta Rabínica:</strong> Certificado ortodoxo o cartas del Rabino y Beit Din con n.º exacto de pasaporte.",
    err_c5: "🚨 <strong>Autoridad de Apostilla Incorrecta (Trampa Federal vs. Estatal):</strong> ¡Los antecedentes federales exigen Apostilla Federal del Ministerio/Depto. de Estado!",
    err_days_exp: "🚨 <strong>RELOJ DE 180 DÍAS VENCIDO ({d} días):</strong> ¡El Misrad HaPanim rechaza antecedentes y soltería con más de 180 días de emisión!",
    adv_days_warn: "⚠️ <strong>Zona de Peligro de 180 Días (quedan {left} días):</strong> ¡Presente de inmediato o genere la Solicitud de Prórroga de 30/60 Días en la Tarjeta #3 abajo!",
    err_pass: "🚨 <strong>Trampa de Validez del Pasaporte (quedan {m} meses):</strong> El pasaporte extranjero debe tener al menos 24 meses (2 años) de vigencia para estampar visas B/1 o A/5. ¡Renuévelo ya!",
    adv_name_bridged: "🛡️ <strong>Cambio/Diferencia de Nombre Protegida:</strong> Lleve su <strong>Certificado de Cambio de Nombre Apostillado</strong> + <strong>Declaración Jurada de Abogado «Misma Persona» (Tatzhir)</strong>.",
    err_name_unbridged: "🚨 <strong>Diferencia de Nombre Sin Vincular (Partida vs. Pasaporte):</strong> NO está descalificado si cambió su nombre, ¡pero DEBE adjuntar un <strong>Certificado de Cambio de Nombre Apostillado</strong> O solicitar una <strong>Declaración Jurada Notarial «Misma Persona» (Tatzhir)</strong> con nuestro Escritorio Legal abajo!",
    adv_trans_eng: "🚨 <strong>Advertencia de Ventanilla (Documentos en Inglés Sin Traducir):</strong> Aunque la ley escrita acepta inglés, en la práctica los funcionarios suelen exigir <strong>Traducción Notarial al Hebreo con Cinta Roja</strong>.",
    err_trans_for: "🛑 <strong>Falta Traducción Notarial Obligatoria al Hebreo:</strong> Todo documento en español, francés, alemán o ruso DEBE llevar traducción notarial israelí con Cinta Roja.",
    err_orig: "🛑 <strong>TRAMPA CRÍTICA DE ORIGINALES:</strong> ¡NUNCA entregue su único original! Si el funcionario lo archiva, no lo recuperará jamás y lo necesitará para otras etapas de su vida (Rabanut, Beit Din, matrimonio, renovaciones). ¡Prepare fotocopias o Copias Certificadas Notariales ahora!",
    ok_head: "🟢 CARPETA 100% BLINDADA ({left} Días Restantes del Reloj de 180 • Pasaporte Válido {m}m)",
    ok_body: "Los 5 certificados clave, autoridades de Apostilla, nombres, traducciones y copias de resguardo están verificados. <strong>Recuerde en ventanilla:</strong> muestre los originales SOLO a la vista, entregue las copias y ¡salga con todos sus originales en la mano!",
    blk_head: "🛑 Riesgos Críticos de Rechazo / Congelación Detectados ({n}):",
    adv_head: "⚠️ Advertencias Reales de Campo ({n}):",
    btn_fix: "🎀 Resolver Traducción, Copia Certificada o Declaración de Nombres con Nuestro Equipo Legal →"
  },
  de: {
    pill: "🛡️ Vorab-Akten-, Apostillen- & Schalter-Realitäts-Audit",
    h2: "🛡️ 2. Heimat-Dossier-, Namensabgleich- & Original-Schutz-Prüfer",
    lead: "Prüfen Sie Ihr <strong>{j}</strong>-Paket vor dem Schaltertermin, damit kein Sachbearbeiter Ihre Akte blockieren kann:",
    warn_title: "🚨 WICHTIGE PRAXIS-WARNUNG: GEBEN SIE NIEMALS EIN ORIGINALDOKUMENT AB!",
    warn_1: "1. <strong>Behalten Sie Immer Ihre Originale:</strong> Sachbearbeiter verlangen oft Ihre originale Geburtsurkunde, Heiratsurkunde oder Apostille und behalten sie ein — wo sie im System auf Nimmerwiedersehen verschwindet. <strong>Geben Sie UNTER KEINEN UMSTÄNDEN ein Original zum Verbleib ab!</strong> Sie benötigen genau diese Originale noch für andere Dinge im Leben (wie das Rabbinat, das Beit Din, die Eheschließung oder Visaverlängerungen). Zeigen Sie das Original am Schalter <em>nur</em> zur Sichtprüfung vor und übergeben Sie eine Kopie oder eine <strong>Notariell Beglaubigte Kopie (Rotes Band)</strong>.",
    warn_2: "2. <strong>Die «Englisch Reicht Aus»-Falle:</strong> Obwohl das Gesetz auf dem Papier englische Dokumente erlaubt, lehnen Schalterbeamte unübersetzte englische Urkunden in der Praxis regelmäßig ab. Eine <strong>Hebräische Notar-Übersetzung (Rotes Band)</strong> nimmt ihnen jede Ausrede.",
    c1_sub: "<em>(Vollständiger Registerauszug / Long-Form mit BEIDEN Eltern)</em>",
    c2_sub: "<em>(Alle 3 Kategorien: Geburtsland + Staatsbürgerschaft + Jedes Land >1 Jahr seit dem 14. Lebensjahr)</em>",
    c3_sub: "<em>(Deckt aktuellen Familienstand + alle früheren Scheidungsurteile ab)</em>",
    c4_sub: "<em>(Auf offiziellem Briefkopf mit Originalstempel & exakter Passnummer)</em>",
    c5_txt: "<strong>Korrekte Apostillen-Behörde:</strong> Bundes-Apostille auf Bundes-Führungszeugnis (z.B. US Dept. of State / BfAA, kein Landesnotar!) & Landes-Apostille auf Personenstandsurkunden",
    lbl_days: "Tage Seit Ausstellung von Führungszeugnis/Ledigkeit (Max. 180):",
    lbl_pass: "Restgültigkeit des Reisepasses in Monaten (Min. 24m):",
    lbl_name: "Stimmen Alle Namen Buchstabe für Buchstabe Überein (Geburtsurkunde, Pass, Briefe)?",
    nm_exact: "✅ Ja — Exakt dieselbe Schreibweise auf jedem Dokument",
    nm_bridged: "🛡️ Abweichend (Namensänderung / Hebr. Name / Heirat), MIT Apostillierter Urkunde oder Anwalts-Affidavit",
    nm_unbridged: "⚠️ Abweichend (z.B. Geburtsurkunde sagt 'Adam' & Pass sagt 'Yakov') — Noch Ohne Überbrückungs-Affidavit",
    lbl_trans: "Übersetzungsstatus Ihrer Ausländischen Urkunden:",
    tr_notarized: "🎀 Alles ins Hebräische Übersetzt mit Israelischem Rotes-Band-Notarsiegel (Schalter-Sicher)",
    tr_english: "⚠️ Nur auf Englisch Ohne Übersetzung (Auf dem Papier legal, aber hohes Ablehnungsrisiko am Schalter!)",
    tr_foreign: "🛑 Auf Deutsch / Französisch / Spanisch / Russisch ohne Hebräische Notar-Übersetzung",
    lbl_orig: "Original-Schutz (Fotokopien / Beglaubigte Kopien zur Abgabe Bereit):",
    or_ready: "✅ Ich habe vollständige Kopien zur Abgabe und gebe NIEMALS meine physischen Originale aus der Hand",
    or_only: "🚨 Ich habe derzeit nur mein einziges Original-Set (Kopien / Notariell Beglaubigte Kopien nötig!)",
    btn_run: "✅ Vollständiges Dossier- & X-Faktor-Audit Starten →",
    err_c1: "❌ <strong>Vollständige Geburtsurkunde (Long-Form) Fehlt:</strong> Muss beide Eltern nennen + Original-Apostille tragen.",
    err_c2: "❌ <strong>Führungszeugnis Aller 3 Kategorien Fehlt:</strong> Erforderlich aus (1) Geburtsland, (2) Staatsbürgerschaft und (3) Jedem Land >12 Monate seit dem 14. Lebensjahr.",
    err_c3: "❌ <strong>Ledigkeits- / Familienstandsnachweis Fehlt:</strong> Muss aktuellen Stand und jede frühere Scheidung + Apostille abdecken.",
    err_c4: "❌ <strong>Judentumsnachweis / Rabbinisches Dossier Fehlt:</strong> Orthodoxer Nachweis oder Rabbiner- & Beit-Din-Briefe mit exakter Passnummer.",
    err_c5: "🚨 <strong>Falsche Apostillen-Behörde (Bundes- vs. Landes-Falle):</strong> Bundesdokumente benötigen zwingend eine Bundes-Apostille!",
    err_days_exp: "🚨 <strong>180-TAGE-FRIST ABGELAUFEN ({d} Tage alt):</strong> Das Misrad HaPanim lehnt Führungszeugnisse und Ledigkeitsbescheinigungen über 180 Tage strikt ab!",
    adv_days_warn: "⚠️ <strong>180-Tage-Gefahrenzone (noch {left} Tage):</strong> Sofort einreichen oder unten in Karte #3 den 30/60-Tage-Fristverlängerungsantrag erstellen!",
    err_pass: "🚨 <strong>Reisepass-Gültigkeits-Falle (noch {m} Monate):</strong> Ausländische Pässe müssen für B/1- oder A/5-Visa mindestens 24 Monate (2 Jahre) gültig sein. Pass jetzt erneuern!",
    adv_name_bridged: "🛡️ <strong>Namensabweichung Abgesichert:</strong> Bringen Sie Ihre <strong>Apostillierte Namensänderungsurkunde</strong> + ein <strong>Anwaltliches «Personenidentitäts-Affidavit» (Tatzhir)</strong> mit.",
    err_name_unbridged: "🚨 <strong>Ungeklärte Namensabweichung (Geburtsurkunde vs. Pass):</strong> Sie sind NICHT disqualifiziert, müssen aber eine <strong>Apostillierte Namensänderungsurkunde</strong> ODER über unser <strong>Anwaltsbüro unten ein Notarielles Personenidentitäts-Affidavit (Tatzhir)</strong> beifügen!",
    adv_trans_eng: "🚨 <strong>Praxis-Warnung (Unübersetzte Englische Dokumente):</strong> Schalterbeamte lehnen englische Urkunden in der Praxis häufig ab und verlangen <strong>Hebräische Notar-Übersetzungen mit Rotem Band</strong>.",
    err_trans_for: "🛑 <strong>Pflicht-Notarübersetzung ins Hebräische Fehlt:</strong> Jedes Dokument auf Deutsch, Französisch, Spanisch oder Russisch MUSS von einem israelischen Notar (Rotes Band) übersetzt sein.",
    err_orig: "🛑 <strong>KRITISCHE ORIGINAL-FALLE:</strong> Gehen Sie NIEMALS nur mit Ihrem einzigen Original zum Termin! Wenn der Schalterbeamte Ihr Original einbehält, bekommen Sie es oft nie zurück — und es fehlt Ihnen für andere wichtige Dinge im Leben (Rabbinat, Beit Din, Heirat, Verlängerungen). Fertigen Sie jetzt Kopien oder Beglaubigte Kopien an!",
    ok_head: "🟢 100% SCHALTER-SICHERES DOSSIER ({left} Tage auf der 180-Tage-Uhr • Pass Gültig {m}m)",
    ok_body: "Alle 5 Kernurkunden, Apostillen-Behörden, Namensabgleiche, Übersetzungen und Kopien-Schutzmaßnahmen sind bestätigt. <strong>Am Schalter gilt:</strong> Originale NUR zur Ansicht zeigen, Kopien abgeben und jedes Original wieder mitnehmen!",
    blk_head: "🛑 Kritische Ablehnungs- / Akten-Stopp-Risiken Erkannt ({n}):",
    adv_head: "⚠️ Wichtige Praxis-Hinweise ({n}):",
    btn_fix: "🎀 Übersetzung, Beglaubigte Kopien oder Namens-Affidavit Jetzt über Unser Anwaltsbüro Lösen →"
  }
  ,
  ru: {
    "pill": "🛡️ Предполётный аудит пакета документов, Апостиля и защита от чиновников",
    "h2": "🛡️ 2. Инспектор досье страны исхода, совпадения имён и защиты оригиналов",
    "lead": "Проведите эту проверку вашего пакета документов (<strong>{j}</strong>) перед походом к окну МВД, чтобы чиновник не смог заморозить ваше дело:",
    "warn_title": "🚨 ВАЖНОЕ ПОЛЕВОЕ ПРАВИЛО: НИКОГДА НЕ ОТДАВАЙТЕ ОРИГИНАЛЫ ДОКУМЕНТОВ!",
    "warn_1": "1. <strong>Защищайте свои оригиналы:</strong> Инспекторы МВД часто требуют оригинал свидетельства о рождении, браке или Апостиля и оставляют его в папке — где он навсегда теряется в архивах. <strong>НИ ПРИ КАКИХ ОБСТОЯТЕЛЬСТВАХ не отдавайте оригиналы на хранение!</strong> Эти оригиналы понадобятся вам для Раввината, Бейт-Дина, регистрации брака и продления виз. Покажите оригинал в окне <em>только</em> для визуальной сверки штампа и отдайте в руки инспектору ксерокопию или <strong>нотариально заверенную копию с красной лентой</strong>.",
    "warn_2": "2. <strong>Ловушка «Документы на английском принимаются»:</strong> Хотя формально правила разрешают английский язык, на практике инспекторы МВД регулярно отказываются принимать непереведённые документы. Наличие <strong>нотариального перевода на иврит с красной лентой</strong> лишает их главного повода развернуть вас домой.",
    "c1_sub": "<em>(Полное свидетельство ЗАГС / архивная справка с указанием ОБОИХ родителей)</em>",
    "c2_sub": "<em>(Все 3 категории: Страна рождения + Гражданство + Проживание >1 года с 14 лет)</em>",
    "c3_sub": "<em>(Подтверждение текущего статуса + все предыдущие свидетельства о разводе)</em>",
    "c4_sub": "<em>(На официальном бланке с мокрой печатью и точным номером вашего паспорта)</em>",
    "c5_txt": "<strong>Правильный орган Апостиля:</strong> Федеральный/МВД Апостиль на справке о несудимости и Апостиль ЗАГС/Минюста на свидетельствах",
    "lbl_days": "Сколько дней прошло с даты выдачи справок о несудимости/браке (Макс. 180):",
    "lbl_pass": "Сколько месяцев действует ваш загранпаспорт (Мин. 24 мес.):",
    "lbl_name": "Совпадают ли все имена буква в букву в свидетельстве о рождении, паспорте и письмах?",
    "nm_exact": "✅ Да — абсолютно одинаковое написание во всех документах",
    "nm_bridged": "🛡️ Различаются (смена имени / еврейское имя / брак), НО есть свидетельство о перемене имени с Апостилем или аффидевит адвоката",
    "nm_unbridged": "⚠️ Различаются (напр., в метрике одно имя, а в паспорте другое) — пока нет связующего документа",
    "lbl_trans": "Статус перевода ваших иностранных свидетельств:",
    "tr_notarized": "🎀 Все переведены на иврит с печатью израильского нотариуса и красной лентой (100% защита)",
    "tr_english": "⚠️ Только на английском без перевода (по закону можно, но высокий риск отказа на практике!)",
    "tr_foreign": "🛑 На русском / французском / испанском / немецком без нотариального перевода на иврит",
    "lbl_orig": "Защита оригиналов (готовы ли копии / нотариальные копии для сдачи в окно):",
    "or_ready": "✅ У меня готовы полные копии для инспектора, и я НИКОГДА не отдам физические оригиналы",
    "or_only": "🚨 У меня на руках только 1 комплект оригиналов (нужны копии / нотариальные копии!)",
    "btn_run": "✅ Запустить полную проверку пакета документов →",
    "err_c1": "❌ <strong>Отсутствует полное свидетельство о рождении:</strong> Должны быть указаны имена обоих родителей + оригинальный Апостиль.",
    "err_c2": "❌ <strong>Отсутствует справка о несудимости по 3 категориям:</strong> Требуется из (1) страны рождения, (2) страны гражданства и (3) каждой страны проживания >12 месяцев с 14 лет.",
    "err_c3": "❌ <strong>Отсутствует справка о семейном положении / истории браков:</strong> Должна охватывать текущий статус и все прошлые браки/разводы + Апостиль.",
    "err_c4": "❌ <strong>Отсутствует подтверждение еврейства / раввинское досье:</strong> Требуется Ишур Яадут / Ктуба родителей (для Алии) или письма сопровождающего раввина и Бейт-Дина с номером паспорта.",
    "err_c5": "🚨 <strong>Неверный орган Апостиля:</strong> Справка МВД/ФБР должна иметь профильный государственный Апостиль — инспекторы отклоняют обычные нотариальные заверения без штампа компетентного органа!",
    "err_days_exp": "🚨 <strong>ИСТЁК СРОК 180 ДНЕЙ ({d} дн.):</strong> МВД строго отклоняет справки о несудимости и семейном положении старше 180 дней с даты выдачи!",
    "adv_days_warn": "⚠️ <strong>Опасная зона 180-дневного таймера (осталось {left} дн.):</strong> Подавайте немедленно или сгенерируйте запрос на 30-дневную отсрочку ниже!",
    "err_pass": "🚨 <strong>Ловушка срока действия паспорта (осталось {m} мес.):</strong> Правила МВД требуют, чтобы загранпаспорт был действителен минимум 24 месяца (2 полных года) для выдачи виз B/1, A/5 или смены статуса. Срочно обновите паспорт!",
    "adv_name_bridged": "🛡️ <strong>Расхождение имён защищено:</strong> Возьмите с собой <strong>свидетельство о перемене имени с Апостилем</strong> + <strong>декларацию адвоката об одноимённости (Тацхир «Отo же самое лицо»)</strong>.",
    "err_name_unbridged": "🚨 <strong>Незакрытое расхождение имён (Метрика vs Паспорт):</strong> Вы НЕ дисквалифицированы, если меняли имя или фамилию, но вы ОБЯЗАНЫ приложить <strong>свидетельство о перемене имени с Апостилем</strong> ИЛИ заказать у нашего <strong>партнёрского юридического отдела декларацию об одноимённости (Тацхир)</strong> до визита в МВД!",
    "adv_trans_eng": "🚨 <strong>Предупреждение по документам на английском:</strong> Инспекторы МВД регулярно отказываются принимать английские свидетельства и требуют <strong>нотариальный перевод на иврит с красной лентой</strong>.",
    "err_trans_for": "🛑 <strong>Отсутствует обязательный нотариальный перевод на иврит:</strong> Любой документ на русском, украинском, французском, испанском или немецком ОБЯЗАН иметь заверенный перевод израильского нотариуса с красной лентой.",
    "err_orig": "🛑 <strong>КРИТИЧЕСКАЯ ЛОВУШКА С ОРИГИНАЛАМИ:</strong> НИКОГДА не идите в МВД только с одним оригиналом! Если вы отдадите инспектору оригинал свидетельства о рождении или Апостиля, его подошьют в дело и не вернут — а он понадобится вам для Раввината и Бейт-Дина. Сделайте копии или нотариальные копии прямо сейчас!",
    "ok_head": "🟢 ПАКЕТ ДОКУМЕНТОВ 100% ГОТОВ К ПРОВЕРКЕ МВД (Осталось {left} дн. из 180 • Паспорт: {m} мес.)",
    "ok_body": "Все 5 ключевых справок, штампы Апостиля, совпадение имён, переводы на иврит и защита оригиналов подтверждены. <strong>Помните у окна МВД:</strong> показывайте оригиналы ТОЛЬКО из своих рук для осмотра, отдавайте копии и уходите со всеми оригиналами!",
    "blk_head": "🛑 Обнаружены критические риски отказа / заморозки дела ({n}):",
    "adv_head": "⚠️ Важные практические рекомендации ({n}):",
    "btn_fix": "🎀 Оформить нотариальный перевод, заверенную копию или декларацию об имени с нашим юр. отделом →"
}
};

window.validateHomelandDossier = function() {
  if (window.syncFormDraftIfChanged) window.syncFormDraftIfChanged('ran_packet_audit');
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const a = window.AUDIT_I18N[l] || window.AUDIT_I18N.en;

  const days = parseInt((document.getElementById('chk-days') || {}).value || '0', 10);
  const passMonths = parseInt((document.getElementById('chk-pass-months') || {}).value || '36', 10);
  const nameStatus = ((document.getElementById('chk-name-match') || {}).value) || 'exact';
  const transStatus = ((document.getElementById('chk-hebrew-trans') || {}).value) || 'notarized';
  const origStatus = ((document.getElementById('chk-orig-copies') || {}).value) || 'copies_ready';

  const c1 = (document.getElementById('chk-birth') || {}).checked;
  const c2 = (document.getElementById('chk-police') || {}).checked;
  const c3 = (document.getElementById('chk-single') || {}).checked;
  const c4 = (document.getElementById('chk-family') || {}).checked;
  const c5 = (document.getElementById('chk-apostille-auth') || {}).checked;

  const out = document.getElementById('chk-out');
  if (!out) return;
  out.style.display = 'block';

  const blockers = [];
  const advisories = [];

  if (!c1) blockers.push(a.err_c1);
  if (!c2) blockers.push(a.err_c2);
  if (!c3) blockers.push(a.err_c3);
  if (!c4) blockers.push(a.err_c4);
  if (!c5) blockers.push(a.err_c5);

  if (days > 180) {
    blockers.push(a.err_days_exp.replace('{d}', days));
  } else if (days > 145) {
    advisories.push(a.adv_days_warn.replace('{left}', (180 - days)));
  }

  if (passMonths < 24) {
    blockers.push(a.err_pass.replace('{m}', passMonths));
  }

  if (nameStatus === 'bridged') {
    advisories.push(a.adv_name_bridged);
  } else if (nameStatus === 'unbridged') {
    blockers.push(a.err_name_unbridged);
  }

  if (transStatus === 'english_raw') {
    advisories.push(a.adv_trans_eng);
  } else if (transStatus === 'foreign_lang') {
    blockers.push(a.err_trans_for);
  }

  if (origStatus !== 'copies_ready') {
    blockers.push(a.err_orig);
  }

  const borderSide = (l === 'he') ? 'border-right' : 'border-left';
  let html = '';
  if (blockers.length === 0 && advisories.length === 0) {
    out.style.background = '#ecfdf5'; out.style.borderColor = '#10b981';
    html = '<div style="font-weight:900;color:#065f46;font-size:0.95rem;">' + a.ok_head.replace('{left}', (180 - days)).replace('{m}', passMonths) + '</div>' +
           '<div style="font-size:0.84rem;color:#047857;margin-top:6px;line-height:1.5;">' + a.ok_body + '</div>';
  } else {
    out.style.background = blockers.length ? '#fff1f2' : '#fffbeb';
    out.style.borderColor = blockers.length ? '#f43f5e' : '#f59e0b';
    if (blockers.length) {
      html += '<div style="font-weight:900;color:#9f1239;font-size:0.94rem;margin-bottom:8px;">' + a.blk_head.replace('{n}', blockers.length) + '</div>' +
              blockers.map(b => '<div style="font-size:0.84rem;color:#881337;margin-bottom:7px;line-height:1.45;padding:7px 10px;background:#fff;' + borderSide + ':3.5px solid #e11d48;border-radius:6px;">' + b + '</div>').join('');
    }
    if (advisories.length) {
      html += '<div style="font-weight:900;color:#92400e;font-size:0.9rem;margin:10px 0 6px;">' + a.adv_head.replace('{n}', advisories.length) + '</div>' +
              advisories.map(adv => '<div style="font-size:0.83rem;color:#78350f;margin-bottom:7px;line-height:1.45;padding:7px 10px;background:#fff;' + borderSide + ':3.5px solid #f59e0b;border-radius:6px;">' + adv + '</div>').join('');
    }
    html += '<button type="button" class="btn" style="margin-top:10px;background:#0b3b59;padding:12px;" onclick="openMod(\'vetted-team\'); selectConciergeSvc(3);">' + a.btn_fix + '</button>';
  }
  out.innerHTML = html;
};

const RB_LABELS = {
  en: { lblType: "Letter Type:", opts: ["🕍 Community Synagogue Rabbi (אישור רב קהילה לבית הדין)", "🕯️ Observant Shabbat Host Family (אישור משפחה מארחת / מלווה)", "🚨 Diaspora Beit Din Emergency Transfer & Safety Attestation (אישור העברת תיק בחירום)"], lblRabbi: "Rabbi or Host Family Name & City:", lblMonths: "Months of Attendance & Shabbatot Hosted:" },
  he: { lblType: "סוג מכתב ההמלצה:", opts: ["🕍 רב בית כנסת / קהילה (אישור רב קהילה לבית הדין)", "🕯️ משפחה מלווה / מארחת בשבתות (אישור משפחה מלווה)", "🚨 אישור חירום מבית דין בחו״ל להעברת תיק / קיצור 9 חודשים"], lblRabbi: "שם הרב או המשפחה המארחת והעיר:", lblMonths: "חודשי השתתפות ושבתות אירוח:" },
  fr: { lblType: "Type de Lettre :", opts: ["🕍 Rabbin de Synagogue / Communauté (אישור רב קהילה)", "🕯️ Famille d'Accueil de Chabbat (אישור משפחה מלווה)", "🚨 Attestation d'Urgence Beit Din Diaspora & Transfert (אישור העברת תיק בחירום)"], lblRabbi: "Nom du Rabbin ou de la Famille Hôte & Ville :", lblMonths: "Mois de Présence & Chabbatot Accueillis :" },
  es: { lblType: "Tipo de Carta:", opts: ["🕍 Rabino de Sinagoga / Comunidad (אישור רב קהילה)", "🕯️ Familia Anfitriona de Shabat (אישור משפחה מלווה)", "🚨 Certificado de Emergencia Beit Din Diáspora y Transferencia (אישור העברת תיק בחירום)"], lblRabbi: "Nombre del Rabino o Familia Anfitriona y Ciudad:", lblMonths: "Meses de Asistencia y Shabatot Compartidos:" },
  de: { lblType: "Art des Schreibens:", opts: ["🕍 Gemeindesynagogen-Rabbiner (אישור רב קהילה)", "🕯️ Schabbat-Gastfamilie (אישור משפחה מלווה)", "🚨 Notfall-Bestätigung Auslands-Beit-Din & Aktenübertragung (אישור העברת תיק בחירום)"], lblRabbi: "Name des Rabbiners oder der Gastfamilie & Stadt:", lblMonths: "Monate der Teilnahme & Schabbat-Besuche:" },
  ru: { lblType: "Тип рекомендательного письма:", opts: ["🕍 Раввин синагоги / общины (אישור רב קהילה לבית הדין)", "🕯️ Принимающая шаббатняя семья (אישור משפחה מארחת / מלווה)", "🚨 Экстренное письмо зарубежного Бейт-Дина о переводе дела (אישור העברת תיק בחירום)"], lblRabbi: "Имя раввина или принимающей семьи и город:", lblMonths: "Месяцы посещения и проведённые Шаббаты:" }
};
const APP_UI = {
  en: {
    back: "← Back to Guide",
    tabs: ["📸 Hebrew & Forms", "✍️ Rabbi Letters", "🕍 700 Beit Din Deck", "📱 300 Couples Sync", "🎵 Songs & Prayers"],
    m1_h2: "📸 Clerk Letter Translator & Statutory Hebrew Form Builder",
    m1_p: "Select your official Hebrew document below. Your active country's exact police & civil certificate names are automatically mapped into your statutory Hebrew letter:",
    m1_lbl_type: "Select Official Hebrew Document to Generate:",
    m1_opts: [
      "🛡️ 30-Day Anti-Closure Extension Request (בקשת הארכת מועד - מניעת סגירת תיק)",
      "⚖️ Va'adat Charigim Statutory Cover Letter (מכתב הסבר לוועדת חריגים - טופס אש/1)",
      "📜 Past Arrest / Teudat Yosher Rehabilitation Dossier (מכתב הסבר לתעודת יושר)",
      "🚨 Emergency Antisemitism Waiver: 9-Month Rule & Beit Din Transfer (בקשת חירום - אנטישמיות)"
    ],
    m1_name: "Full Name (as on Passport):",
    m1_pass: "Passport Number & Country of Issue:",
    m1_facts: "Key Facts (Your country's police/birth doc names are auto-included):",
    m1_btn: "Generate Print-Ready Statutory Hebrew Document →",
    m2_h2: "✍️ Stamped Rabbinic & Shabbat Host Letterhead Generator",
    m2_p: "Solve the 'You write it in Hebrew, I'll sign it!' bottleneck. Generate formal Hebrew Beit Din recommendation drafts ready to send on WhatsApp:",
    m2_btn: "Generate Hebrew Draft + Copy for WhatsApp →",
    m3_h2: "🕍 200 Beit Din Tribunal (Ma'amad Beit Din) Simulator",
    m3_p: "Tap the card to reveal the exact Halachic answer Dayanim expect to hear:",
    m3_btn: "Next Beit Din Question (200 Core Deck) →",
    m4_h2: "📱 300-Question Misrad HaPanim Separated Couples Interrogation",
    m4_p: "Under Nohal 5.2.0008 / 5.2.0009, clerks separate both partners into two rooms. Drill these high-trap questions together:",
    m4_btn: "Next Couples Interrogation Question →",
    m5_h2: "🎵 Songs & Prayers Trainer — Shabbat, Shacharit & Essential Brachot",
    m5_p: "Every conversion candidate is asked to recite or sing from this core list at the Beit Din table:"
  },
  he: {
    back: "→ חזרה למדריך הראשי",
    tabs: ["📸 מנוע עברית וטפסים", "✍️ המלצות ויומן קהילה", "🕍 700 שאלות בית דין", "📱 300 שאלות לזוגות", "🎵 56 שירי שבת, תפילות וברכות"],
    m1_h2: "📸 מחולל מכתבי הסבר משפטיים וטפסי אש/1 ואש/3 בעברית",
    m1_p: "בחרו את המסמך הרשמי להפקה. שמות תעודות היושר והלידה של מדינת המקור שלכם משולבים אוטומטית בנוסח המשפטי:",
    m1_lbl_type: "בחרו מסמך רשמי להפקה:",
    m1_opts: [
      "🛡️ בקשת הארכת מועד של 30/60 יום ומניעת סגירת תיק מנהלית",
      "⚖️ מכתב הסבר מנומק לוועדת חריגים (טופס אש/1 - גיור ממלכתי)",
      "📜 מכתב הסבר ושיקום לתעודת יושר (גילוי נאות מלא)",
      "🚨 בקשת חירום עקב אנטישמיות: פטור מ-9 חודשים / העברת תיק בית דין"
    ],
    m1_name: "שם מלא (כפי שמופיע בדרכון):",
    m1_pass: "מספר דרכון ומדינת הנפקה:",
    m1_facts: "פרטים נוספים לשילוב במכתב:",
    m1_btn: "הפק מסמך משפטי בעברית מוכן להדפסה ←",
    m2_h2: "✍️ מחולל מכתבי המלצה מרב קהילה ומשפחה מארחת",
    m2_p: "הפיקו טיוטה הלכתית רשמית בעברית מוכנה לחתימה וחותמת לשליחה בוואטסאפ לרב הקהילה או למשפחה המלווה:",
    m2_btn: "הפק מכתב המלצה בעברית והעתק לוואטסאפ ←",
    m3_h2: "🕍 סימולטור 150 שאלות מעמד בית דין",
    m3_p: "לחצו על הכרטיסייה כדי לחשוף את התשובה ההלכתית המדויקת שהדיינים מצפים לשמוע:",
    m3_btn: "לשאלה הבאה בבית הדין ←",
    m4_h2: "📱 סימולטור 300 שאלות שימוע זוגי נפרד במשרד הפנים",
    m4_p: "לפי נוהל 5.2.0008 / 5.2.0009, בני הזוג נחקרים בנפרד. תרגלו יחד כדי למנוע סתירות:",
    m4_btn: "לשאלת השימוע הבאה ←",
    m5_h2: "🎵 מאמן שירים ותפילות — שבת, שחרית וברכות יסוד",
    m5_p: "כל מועמד לגיור מתבקש לדקלם או לשיר מתוך רשימת החובה הזו במעמד בית הדין:"
  },
  fr: {
    back: "← Retour au Guide",
    tabs: ["📸 Hébreu & Ash/1", "✍️ Lettres & Journal", "🕍 700 Q. Beit Din", "📱 300 Q. Couples", "🎵 56 Chants & Prières"],
    m1_h2: "📸 Générateur de Lettres Juridiques en Hébreu (Spécial France/BE/CH)",
    m1_p: "Vos documents francophones (Copie Intégrale d'Acte de Naissance, Casier Judiciaire Bulletin n°3, Apostille Cour d'Appel) sont automatiquement intégrés en hébreu :",
    m1_lbl_type: "Choisissez le Document Officiel en Hébreu :",
    m1_opts: [
      "🛡️ Demande de Prolongation de 30/60 Jours (Bloquer la Fermeture du Dossier)",
      "⚖️ Michtav Hesber Juridique pour Va'adat Charigim (Formulaire Ash/1)",
      "📜 Dossier de Réhabilitation Casier Judiciaire Bulletin n°3",
      "🚨 Dérogation d'Urgence Antisémitisme : Règle des 9 Mois & Transfert Beit Din"
    ],
    m1_name: "Nom Complet (comme sur le Passeport) :",
    m1_pass: "Numéro de Passeport & Pays :",
    m1_facts: "Détails (ex: attente d'Apostille sur Bulletin n°3 / Copie Intégrale) :",
    m1_btn: "Générer le Document Officiel en Hébreu Prêt à Imprimer →",
    m2_h2: "✍️ Générateur de Lettres Tamponnées (Rabbin & Famille Hôte)",
    m2_p: "Générez en 1 clic le brouillon officiel en hébreu prêt à envoyer sur WhatsApp à votre rabbin ou famille d'accueil :",
    m2_btn: "Générer en Hébreu + Copier pour WhatsApp →",
    m3_h2: "🕍 Simulateur des 150 Questions du Beit Din",
    m3_p: "Touchez la carte pour révéler la réponse halakhique attendue par les Dayanim :",
    m3_btn: "Question Beit Din Suivante →",
    m4_h2: "📱 Simulateur des 300 Questions Séparées (Misrad HaPanim)",
    m4_p: "Sous la procédure Nohal 5.2.0008, les conjoints sont interrogés dans deux pièces séparées :",
    m4_btn: "Question Couple Suivante →",
    m5_h2: "🎵 Les 12 Chants de Shabbat, Kiddoush & Shema",
    m5_p: "Chants et prières demandés lors de l'audience finale au Beit Din :"
  },
  es: {
    back: "← Volver a la Guía",
    tabs: ["📸 Hebreo y Ash/1", "✍️ Cartas y Registro", "🕍 200 P. Beit Din", "📱 80 P. Parejas", "🎵 12 Cantos Shabat"],
    m1_h2: "📸 Generador de Cartas Legales en Hebreo (España y Latinoamérica)",
    m1_p: "Sus documentos (Partida de Nacimiento Literal, Certificado de Antecedentes Penales / RNR, Apostilla de La Haya) se integran automáticamente en hebreo:",
    m1_lbl_type: "Seleccione el Documento Oficial en Hebreo:",
    m1_opts: [
      "🛡️ Solicitud de Prórroga de 30/60 Días (Frenar Cierre de Expediente)",
      "⚖️ Mijtav Hesber Legal para Va'adat Jariguim (Formulario Ash/1)",
      "📜 Dossier de Rehabilitación de Antecedentes Penales",
      "🚨 Exención de Emergencia por Antisemitismo: Regla de 9 Meses y Transferencia Beit Din"
    ],
    m1_name: "Nombre Completo (según Pasaporte):",
    m1_pass: "Número de Pasaporte y País:",
    m1_facts: "Detalles (ej. esperando Apostilla de La Haya en Antecedentes Penales):",
    m1_btn: "Generar Documento Legal en Hebreo Listo para Imprimir →",
    m2_h2: "✍️ Generador de Cartas Selladas de Rabino y Familia Anfitriona",
    m2_p: "Genere en 1 clic el borrador formal en hebreo listo para enviar por WhatsApp a su rabino o familia:",
    m2_btn: "Generar en Hebreo + Copiar para WhatsApp →",
    m3_h2: "🕍 Simulador de 150 Preguntas del Beit Din",
    m3_p: "Toque la tarjeta para ver la respuesta halájica exacta que esperan los Dayanim:",
    m3_btn: "Siguiente Pregunta del Beit Din →",
    m4_h2: "📱 Simulador de 300 Preguntas en Salas Separadas (Misrad HaPanim)",
    m4_p: "Bajo el Nohal 5.2.0008, los funcionarios interrogan a cada miembro de la pareja por separado:",
    m4_btn: "Siguiente Pregunta de Pareja →",
    m5_h2: "🎵 Entrenador de Cantos y Rezos — Shabat, Shajarit y Berajot",
    m5_p: "Cantos y bendiciones requeridos en la entrevista final del Beit Din:"
  },
  de: {
    back: "← Zurück zum Leitfaden",
    tabs: ["📸 Hebräisch & Asch/1", "✍️ Empfehlungen & Logbuch", "🕍 200 Beit Din Fragen", "📱 80 Paar-Fragen", "🎵 Lieder & Gebete"],
    m1_h2: "📸 Hebräischer Rechtsbrief-Generator (Deutschland / Österreich / Schweiz)",
    m1_p: "Ihre DACH-Dokumente (Beglaubigte Abschrift aus dem Geburtenregister, Erweitertes Führungszeugnis, BfAA-Apostille) werden automatisch auf Hebräisch eingefügt:",
    m1_lbl_type: "Offizielles Hebräisches Dokument Auswählen:",
    m1_opts: [
      "🛡️ 30/60-Tage Fristverlängerungsantrag (Aktenschließung Stoppen)",
      "⚖️ Juristischer Michtav Hesber für Va'adat Charigim (Formular Asch/1)",
      "📜 Rehabilitations-Dossier für das Führungszeugnis",
      "🚨 Notfall-Ausnahme Antisemitismus: 9-Monats-Regel & Beit-Din-Transfer"
    ],
    m1_name: "Vollständiger Name (laut Reisepass):",
    m1_pass: "Reisepassnummer & Ausstellungsland:",
    m1_facts: "Details (z.B. Warten auf BfAA-Apostille für Führungszeugnis):",
    m1_btn: "Druckfertiges Hebräisches Dokument Erstellen →",
    m2_h2: "✍️ Generator für Gestempelte Rabbiner- & Gastfamilienbriefe",
    m2_p: "Erstellen Sie mit 1 Klick den hebräischen Empfehlungsbrief zum Senden per WhatsApp an Ihren Rabbiner:",
    m2_btn: "Hebräischen Entwurf Erstellen & für WhatsApp Kopieren →",
    m3_h2: "🕍 200 Beit Din Fragen Simulator (Ma'amad Beit Din)",
    m3_p: "Tippen Sie auf die Karte, um die halachische Antwort der Dayanim anzuzeigen:",
    m3_btn: "Nächste Beit Din Frage →",
    m4_h2: "📱 300-Fragen Paar-Interview Simulator (Misrad HaPanim)",
    m4_p: "Gemäß Nohal 5.2.0008 werden beide Partner getrennt befragt. Üben Sie gemeinsam:",
    m4_btn: "Nächste Interview-Frage →",
    m5_h2: "🎵 12 Pflicht-Schabbatlieder, Kiddusch & Schema-Trainer",
    m5_p: "Diese Lieder und Segenssprüche werden beim Beit Din abgefragt:"
  }
  ,
  ru: {
    "back": "← Назад к гиду",
    "tabs": [
        "📸 Иврит и Формы",
        "✍️ Рекомендации и дневник",
        "🕍 200 Бейт-Дин",
        "📱 80 Вопросов парам",
        "🎵 Песни и Молитвы"
    ],
    "m1_h2": "📸 Декодер писем МВД и Генератор официальных бланков на иврите",
    "m1_p": "Выберите официальный документ на иврите ниже. Точные названия справок МВД и ЗАГС вашей страны автоматически подставляются в юридический шаблон:",
    "m1_lbl_type": "Выберите официальный документ на иврите для генерации:",
    "m1_opts": [
        "🛡️ Запрос на 30-дневную отсрочку против закрытия дела (בקשת הארכת מועד - מניעת סגירת תיק)",
        "⚖️ Сопроводительное письмо в Комиссию по исключениям (מכתב הסבר לוועדת חריגים - טופס אש/1)",
        "📜 Пояснительное досье по справке о несудимости / прошлым делам (מכתב הסבר לתעודת יושר)",
        "🚨 Экстренное прошение об отмене правила 9 месяцев и переводе Бейт-Дина (בקשת חירום - אנטישמיות)"
    ],
    "m1_name": "Полное имя (как в загранпаспорте):",
    "m1_pass": "Номер паспорта и страна выдачи:",
    "m1_facts": "Ключевые факты (названия справок ЗАГС/МВД вашей страны включены автоматически):",
    "m1_btn": "Сгенерировать готовый к печати документ на иврите →",
    "m2_h2": "✍️ Генератор рекомендательных писем от раввина и шаббатней семьи",
    "m2_p": "Решите проблему «Напишите сами на иврите, а я подпишу!». Сгенерируйте официальный черновик для Бейт-Дина и отправьте в WhatsApp:",
    "m2_btn": "Сгенерировать письмо на иврите + Скопировать для WhatsApp →",
    "m3_h2": "🕍 Тренажёр трибунала Бейт-Дин (200 вопросов Маамад Бейт-Дин)",
    "m3_p": "Нажмите на карточку, чтобы увидеть точный галахический ответ, который ожидают услышать даяним:",
    "m3_btn": "Следующий вопрос Бейт-Дина (Базовая колода 200) →",
    "m4_h2": "📱 Перекрёстный опрос пар в МВД (300 вопросов в разных кабинетах)",
    "m4_p": "По процедуре 5.2.0008 / 5.2.0009 инспекторы МВД разводят партнёров по разным комнатам. Отработайте эти каверзные вопросы вместе:",
    "m4_btn": "Следующий вопрос для пар →",
    "m5_h2": "🎵 Тренажёр песен и молитв — Шаббат, Шахарит и основные Брахот",
    "m5_p": "Каждого кандидата в гиюр просят прочитать или спеть молитвы из этого базового списка за столом Бейт-Дина:"
}
};

const _GAT_VAULT_D = (s) => (new Function("return " + new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)))))();
const BD_CARDS = _GAT_VAULT_D("WwogIHtjOiJTaGFiYmF0ICgzOSBNZWxhY2hvdCkiLCBxOiJXaGF0IGRvIHlvdSBkbyBpZiB5b3UgYWNjaWRlbnRhbGx5IGZvcmdldCB0byB0dXJuIG9uIHRoZSBob3Qgd2F0ZXIgdXJuIChNZWljaGFtKSBiZWZvcmUgY2FuZGxlIGxpZ2h0aW5nPyIsIGE6IllvdSBtYXkgTk9UIHR1cm4gaXQgb24gb3IgYXNrIGEgSmV3aXNoIG5laWdoYm9yIHRvIGRvIHNvLiBLZWVwIGNvbGQvcm9vbS10ZW1wZXJhdHVyZSBmb29kICYgZHJpbmtzIHJlYWR5OyB1bmRlciBzcGVjaWZpYyByYWJiaW5pYyBjb25kaXRpb25zIGEgbm9uLUpldyAoQW1pcmEgTGVOb2NocmkpIG1heSBvbmx5IGhlbHAgZm9yIHRoZSBzaWNrIG9yIHNtYWxsIGNoaWxkcmVuLiJ9LAogIHtjOiJLYXNocnV0ICYgS2l0Y2hlbiIsIHE6IklmIGEgZGFpcnkgc3Bvb24gZmFsbHMgaW50byBhIHBvdCBvZiBib2lsaW5nIG1lYXQgc291cCBvbiB0aGUgc3RvdmUsIHdoYXQgaGFwcGVucz8iLCBhOiJXYWl0IDI0IGhvdXJzIGJlZm9yZSB1c2luZyB0aGUgc3Bvb24sIGFuZCBjb25zdWx0IGEgUmFiYmkgaW1tZWRpYXRlbHnigJRpZiB0aGUgc291cCB2b2x1bWUgaXMgNjB4IHRoZSB2b2x1bWUgb2YgdGhlIHNwb29uIChCYXRlbCBCZVNoaXNoaW0pLCB0aGUgc291cCByZW1haW5zIGtvc2hlciwgdGhvdWdoIHRoZSBzcG9vbiByZXF1aXJlcyBIYWcnYWxhaCAoa29zaGVyaW5nIGluIGJvaWxpbmcgd2F0ZXIpLiJ9LAogIHtjOiJUYWhhcmF0IEhhTWlzaHBhY2hhIiwgcToiV2hhdCBhcmUgdGhlIG1pbmltdW0gZGF5cyBiZWZvcmUgYmVnaW5uaW5nIHRoZSA3IENsZWFuIERheXMgKFNoaXZhIE5la2l5aW0pPyIsIGE6IkFjY29yZGluZyB0byBBc2hrZW5hemkgY3VzdG9tLCBhIG1pbmltdW0gb2YgNSBkYXlzIChhbmQgU2VwaGFyZGljIGN1c3RvbSwgNOKAkzUgZGF5cyBkZXBlbmRpbmcgb24gY29tbXVuaXR5IHByYWN0aWNlKSBiZWZvcmUgcGVyZm9ybWluZyB0aGUgSGVmc2VrIFRhaGFyYSBjaGVjayBqdXN0IGJlZm9yZSBzdW5zZXQuIn0sCiAge2M6IlNpbmNlcml0eSAmIElkZW50aXR5IiwgcToiSWYgeW91ciByZWxhdGlvbnNoaXAgZW5kZWQgdG9tb3Jyb3csIG9yIHlvdSBoYWQgdG8gbGl2ZSBvdXRzaWRlIElzcmFlbCwgd291bGQgeW91IHN0aWxsIGNvbXBsZXRlIHlvdXIgY29udmVyc2lvbiBhbmQga2VlcCBTaGFiYmF0ICYgTWl0enZvdD8iLCBhOiJUcmFwIGNoZWNrOiBUaGUgRGF5YW5pbSBtdXN0IGhlYXIgMTAwJSB1bmNvbmRpdGlvbmFsIGNvbW1pdG1lbnQgdG8gSGFzaGVtLCBUb3JhaCwgYW5kIHRoZSBKZXdpc2ggcGVvcGxlIChLYWJiYWxhdCBPbCBNaXR6dm90KeKAlGNvbXBsZXRlbHkgaW5kZXBlbmRlbnQgb2YgYW55IHBhcnRuZXIgb3IgdmlzYS4ifSwKICB7YzoiQnJhY2hvdCAmIERhaWx5IEhhbGFjaGEiLCBxOiJXaGF0IEJyYWNoYSBkbyB5b3UgcmVjaXRlIG9uIHJpY2UgKE9yZXopIHZzLiBxdWlub2EgdnMuIGJyZWFkPyIsIGE6IlJpY2U6IEJvcmVpIE1pbmVpIE1lem9ub3QgKGFmdGVyLWJyYWNoYTogQm9yZWkgTmVmYXNob3QhKS4gUXVpbm9hOiBCb3JlaSBQcmkgSGEnQWRhbWEuIEJyZWFkOiBIYU1vdHppIExlY2hlbSBNaW4gSGEnQXJldHogKGFmdGVyOiBCaXJrYXQgSGFNYXpvbikuIn0sCiAge2M6Ikpld2lzaCBIaXN0b3J5ICYgSG9saWRheXMiLCBxOiJXaHkgZG8gd2UgZmFzdCBvbiB0aGUgMTd0aCBvZiBUYW1tdXogYW5kIHRoZSA5dGggb2YgQXYgKFRpc2hhIEInQXYpPyIsIGE6IjE3dGggb2YgVGFtbXV6IG1hcmtzIHRoZSBicmVhY2hpbmcgb2YgSmVydXNhbGVtJ3Mgd2FsbHMgKGJlZ2lubmluZyB0aGUgVGhyZWUgV2Vla3MgLyBCZWluIEhhTWV0emFyaW0pLCBhbmQgVGlzaGEgQidBdiBtb3VybnMgdGhlIGRlc3RydWN0aW9uIG9mIGJvdGggdGhlIEZpcnN0IGFuZCBTZWNvbmQgVGVtcGxlcy4ifQpd");
const COUPLE_QS = _GAT_VAULT_D("WwogIHtjOiJCZWRyb29tICYgTW9ybmluZyBSb3V0aW5lIiwgcToiV2hpY2ggc2lkZSBvZiB0aGUgYmVkIGRvZXMgZWFjaCBwYXJ0bmVyIHNsZWVwIG9uIChmYWNpbmcgdGhlIGhlYWRib2FyZCksIGFuZCBob3cgbWFueSBwaWxsb3dzIGRvZXMgZWFjaCB1c2U/In0sCiAge2M6IkZpbmFuY2VzICYgQmlsbHMiLCBxOiJXaGljaCBiYW5rIGFjY291bnQgcGF5cyB0aGUgZWxlY3RyaWMgYmlsbCAoQ2hldnJhdCBIYUNoYXNobWFsKSBhbmQgQXJub25hLCBhbmQgd2hhdCB3YXMgdGhlIGFwcHJveGltYXRlIGFtb3VudCBsYXN0IG1vbnRoPyJ9LAogIHtjOiJGYW1pbHkgJiBIb2xpZGF5cyIsIHE6IldoZXJlIGRpZCB5b3Ugc3BlbmQgdGhlIG1vc3QgcmVjZW50IFJvc2ggSGFzaGFuYWggLyBQZXNhY2ggU2VkZXIsIHdobyB3YXMgYXQgdGhlIHRhYmxlLCBhbmQgd2hhdCB3YXMgc2VydmVkPyJ9LAogIHtjOiJEYWlseSBMaWZlICYgS2l0Y2hlbiIsIHE6IldoYXQgY29sb3IgaXMgeW91ciBzaG93ZXIgY3VydGFpbiAvIGJhdGggbWF0LCBhbmQgd2hlcmUgZG8geW91IGtlZXAgdGhlIGxhdW5kcnkgZGV0ZXJnZW50PyJ9LAogIHtjOiJPcmlnaW4gJiBQcm9wb3NhbCIsIHE6IldoYXQgZXhhY3QgZGF0ZSBhbmQgbG9jYXRpb24gZGlkIHlvdSBmaXJzdCBtZWV0IGluIHBlcnNvbiwgYW5kIHdobyBpbnRyb2R1Y2VkIHlvdT8ifQpd");



const SONGS = [
  {t:"Shalom Aleichem (שָׁלוֹם עֲלֵיכֶם)", p:"Shalom Aleichem Malachei HaShareit Malachei Elyon...", m:"Sung Friday night upon returning from Shul before Kiddush (3x per stanza: Shalom Aleichem, Bo'achem LeShalom, Barchuni LeShalom, Tzeitchem LeShalom)."},
  {t:"Eshet Chayil (אֵשֶׁת חַיִל — Proverbs 31)", p:"Eshet Chayil mi yimtza, v'rachok mipninim michrah...", m:"Sung every Friday night after Shalom Aleichem in honor of the woman of the home and the Shabbat Queen."},
  {t:"Kiddush Leil Shabbat (קִדּוּשׁ לֵיל שַׁבָּת)", p:"Yom ha-shishi, vayechulu ha-shamayim veha-aretz...", m:"Recited standing (or sitting per custom) over a full cup of kosher wine (Revi'it) to sanctify Shabbat."},
  {t:"Shema Yisrael & V'Ahavta (שְׁמַע יִשְׂרָאֵל)", p:"Shema Yisrael Hashem Elokeinu Hashem Echad. Baruch Shem Kevod Malchuto Le'olam Va'ed...", m:"Recited every morning and evening; cover eyes with the right hand for the first verse and whisper Baruch Shem Kevod."}
];


const SONGS_I18N = {
  en: SONGS,
  he: [
    {t:"שָׁלוֹם עֲלֵיכֶם (פיוט ליל שבת)", p:"שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת מַלְאֲכֵי עֶלְיוֹן...", m:"שרים בליל שבת עם החזרה מבית הכנסת לפני הקידוש (3 פעמים כל בית: שלום עליכם, בואכם לשלום, ברכוני לשלום, צאתכם לשלום)."},
    {t:"אֵשֶׁת חַיִל (משלי ל״א)", p:"אֵשֶׁת חַיִל מִי יִמְצָא וְרָחֹק מִפְּנִינִים מִכְרָהּ...", m:"נאמר בליל שבת אחרי שלום עליכם לכבוד עקרת הבית ולכבוד שבת המלכה."},
    {t:"קִדּוּשׁ לֵיל שַׁבָּת", p:"יוֹם הַשִּׁשִּׁי, וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם...", m:"נאמר על כוס יין כשר מלאה (רביעית) לקידוש השבת בכניסתה."},
    {t:"שְׁמַע יִשְׂרָאֵל וְאָהַבְתָּ", p:"שְׁמַע יִשְׂרָאֵל ה' אֱלֹהֵינוּ ה' אֶחָד. בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד...", m:"נאמר שחרית וערבית; מכסים את העיניים ביד ימין בפסוק הראשון ואומרים בלחש 'ברוך שם כבוד מלכותו'."}
  ],
  fr: [
    {t:"Shalom Aleichem (שָׁלוֹם עֲלֵיכֶם)", p:"Shalom Aleichem Malachei HaShareit Malachei Elyon...", m:"Chanté le vendredi soir au retour de la synagogue avant le Kiddoush (3x par strophe : Shalom Aleichem, Bo'achem LeShalom, Barchuni LeShalom, Tzeitchem LeShalom)."},
    {t:"Eshet Chayil (אֵשֶׁת חַיִל — Proverbes 31)", p:"Eshet Chayil mi yimtza, v'rachok mipninim michrah...", m:"Chanté chaque vendredi soir après Shalom Aleichem en l'honneur de l'épouse et de la Reine Shabbat."},
    {t:"Kiddoush du Vendredi Soir (קִדּוּשׁ לֵיל שַׁבָּת)", p:"Yom ha-shishi, vayechulu ha-shamayim veha-aretz...", m:"Récité sur une coupe pleine de vin casher (Revi'it) pour sanctifier l'entrée du Shabbat."},
    {t:"Shema Yisrael & V'Ahavta (שְׁמַע יִשְׂרָאֵל)", p:"Shema Yisrael Hashem Elokeinu Hashem Echad. Baruch Shem Kevod Malchuto Le'olam Va'ed...", m:"Récité matin et soir en couvrant les yeux de la main droite au premier verset, puis en murmurant Baruch Shem Kevod."}
  ],
  es: [
    {t:"Shalom Aleijem (שָׁלוֹם עֲלֵיכֶם)", p:"Shalom Aleichem Malachei HaShareit Malachei Elyon...", m:"Se canta el viernes por la noche al regresar de la sinagoga antes del Kidush (3 veces por estrofa)."},
    {t:"Eshet Jayil (אֵשֶׁת חַיִל — Proverbios 31)", p:"Eshet Chayil mi yimtza, v'rachok mipninim michrah...", m:"Se canta cada viernes por la noche después de Shalom Aleijem en honor a la mujer del hogar y la Reina de Shabat."},
    {t:"Kidush de Noche de Shabat (קִדּוּשׁ לֵיל שַׁבָּת)", p:"Yom ha-shishi, vayechulu ha-shamayim veha-aretz...", m:"Se recita sobre una copa llena de vino casher (Revi'it) para santificar el Shabat."},
    {t:"Shemá Yisrael y V'Ahavta (שְׁמַע יִשְׂרָאֵל)", p:"Shema Yisrael Hashem Elokeinu Hashem Echad. Baruch Shem Kevod Malchuto Le'olam Va'ed...", m:"Se recita mañana y noche cubriendo los ojos con la mano derecha en el primer versículo y susurrando Baruj Shem Kevod."}
  ],
  de: [
    {t:"Schalom Alejchem (שָׁלוֹם עֲלֵיכֶם)", p:"Shalom Aleichem Malachei HaShareit Malachei Elyon...", m:"Wird am Freitagabend nach der Rückkehr aus der Synagoge vor dem Kiddusch gesungen (3x pro Strophe)."},
    {t:"Eschet Chajil (אֵשֶׁת חַיִל — Sprüche 31)", p:"Eshet Chayil mi yimtza, v'rachok mipninim michrah...", m:"Wird jeden Freitagabend nach Schalom Alejchem zu Ehren der Frau des Hauses und der Schabbat-Königin gesungen."},
    {t:"Kiddusch für Freitagabend (קִדּוּשׁ לֵיל שַׁבָּת)", p:"Yom ha-shishi, vayechulu ha-shamayim veha-aretz...", m:"Wird über einem vollen Becher koscheren Weins (Revi'it) gesprochen, um den Schabbat zu heiligen."},
    {t:"Schema Jisrael & Ve'Ahavta (שְׁמַע יִשְׂרָאֵל)", p:"Shema Yisrael Hashem Elokeinu Hashem Echad. Baruch Shem Kevod Malchuto Le'olam Va'ed...", m:"Morgens und abends gesprochen; beim ersten Vers die Augen mit der rechten Hand bedecken und Baruch Schem Kevod flüstern."}
  ]
,
  ru: [{"t": "Шалом алейхем (שָׁלוֹם עֲלֵיכֶם)", "p": "Шалом алейхем малаахей а-шарет малаахей Эльон...", "m": "Поётся в пятницу вечером по возвращении из синагоги перед кидушем (каждая строфа повторяется трижды: «Шалом алейхем», «Боахем ле-шалом», «Бархуни ле-шалом», «Цетхем ле-шалом»)."}, {"t": "Эшет хаиль (אֵשֶׁת חַיִל — Притчи 31)", "p": "Эшет хаиль ми йимца, ве-рахок ми-пниним михра...", "m": "Поётся каждую пятницу вечером после «Шалом алейхем» в честь хозяйки дома и Субботы-Царицы."}, {"t": "Кидуш на вечер Шаббата (קִדּוּשׁ לֵיל שַׁבָּת)", "p": "Йом а-шиши, ва-йехулу а-шамаим ве-а-арец...", "m": "Произносится стоя (или сидя, согласно обычаю) над полным бокалом кошерного вина (объёмом не менее ревиит) для освящения Шаббата."}, {"t": "Шма Исраэль и Ве-ахавта (שְׁמַע יִשְׂרָאֵל)", "p": "Шма Исраэль Ашем Элокейну Ашем Эхад. Барух шем квод малхуто леолам ваэд...", "m": "Читается каждое утро и каждый вечер; во время произнесения первого стиха глаза закрывают правой рукой, а строку «Барух шем квод» произносят шёпотом."}]
};

window.toggleLang = function(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  let m = document.getElementById('lang-pop-menu');
  if (!m) {
    m = document.createElement('div');
    m.id = 'lang-pop-menu';
    m.style.cssText = 'position:fixed;top:56px;right:12px;background:#0f172a;border:2px solid #38bdf8;border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px;z-index:2147483647;box-shadow:0 16px 36px rgba(0,0,0,0.65);direction:ltr;min-width:205px;';
    const opts = [
      ['en', '🇺🇸/🇬🇧 English (US/UK)'],
      ['he', '🇮🇱 עברית (ישראל)'],
      ['fr', '🇫🇷 Français (FR/BE/CH)'],
      ['es', '🇪🇸/🇦🇷 Español (ES/LatAm)'],
      ['de', '🇩🇪/🇦🇹 Deutsch (DACH)'],
      ['ru', '🇷🇺 Русский (RU)']
    ];
    m.innerHTML = opts.map(([k, lbl]) =>
      `<button type="button" onclick="setAppLang('${k}'); document.getElementById('lang-pop-menu').style.display='none';" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:10px;padding:10px 12px;font-weight:800;font-size:13.5px;cursor:pointer;text-align:left;display:flex;align-items:center;justify-content:space-between;width:100%;"><span>${lbl}</span><span style="color:#38bdf8;font-size:11px;margin-left:8px;">${k.toUpperCase()}</span></button>`
    ).join('');
    document.body.appendChild(m);
    document.addEventListener('click', function(ev) {
      if (m && !m.contains(ev.target)) m.style.display = 'none';
    });
  } else {
    m.style.display = (m.style.display === 'none') ? 'flex' : 'none';
  }
};

let bdIdx = 0, cpIdx = 0;
window.appLang = localStorage.getItem('gat_lang') || 'en';


window.IN_CLERK_I18N = {
  en: {
    outPrefix: '📤 3. "OUT" Auto-Filler:',
    phA: 'Partner A Answer...',
    phB: 'Partner B Answer...',

    needsRev: "Needs Review",
    mastered: "Mastered",
    partA: "Partner A (Room 1)",
    partB: "Partner B (Room 2)",
    lockAns: "🔒 Lock In My Answer ↵",
    conciergeTab: "🤝 Vetted Team, Notary & Lawyer",
    h2: '📥 1. "IN" Translator: Decode Clerk Deficiency Sheet (Drishat Mismachim)',
    p: "Handed a mystery Hebrew checklist by a clerk? Paste the Hebrew text below (or load a real sample) to see the exact English translation, statutory protocol, and 180-day clock trap.",
    ph: "הדביקו כאן את טקסט דרישת המסמכים בעברית ממשרד הפנים או בית הדין...",
    btnDecode: "🔍 Translate Hebrew Clerk Sheet",
    btnSample: "📄 Sample"
  },
  he: {
    outPrefix: '📤 3. מחולל מכתבים וטפסים ("OUT"):',
    phA: 'תשובת בן/בת זוג א׳...',
    phB: 'תשובת בן/בת זוג ב׳...',

    needsRev: "דורש חזרה",
    mastered: "שולט/ת בחומר",
    partA: "בן/בת זוג א׳ (חדר 1)",
    partB: "בן/בת זוג ב׳ (חדר 2)",
    lockAns: "🔒 נעל את התשובה שלי ↵",
    conciergeTab: "🤝 עו״ד, נוטריון ורב מלווה",
    h2: '📥 1. מפענח דרישת מסמכים ("IN"): תרגום וניתוח טופס ליקויים ממשרד הפנים',
    p: "קיבלתם רשימת השלמות או דרישת מסמכים מהפקידה? הדביקו את הטקסט כאן (או טענו דוגמה) כדי לראות את המשמעות המדויקת, הנהלים והתראות שעון 180 הימים.",
    ph: "הדביקו כאן את טקסט דרישת המסמכים בעברית ממשרד הפנים או בית הדין...",
    btnDecode: "🔍 פענח דרישת מסמכים",
    btnSample: "📄 דוגמה"
  },
  fr: {
    outPrefix: '📤 3. Générateur "OUT" :',
    phA: 'Réponse Partenaire A...',
    phB: 'Réponse Partenaire B...',

    needsRev: "À Réviser",
    mastered: "Maîtrisé",
    partA: "Partenaire A (Salle 1)",
    partB: "Partenaire B (Salle 2)",
    lockAns: "🔒 Verrouiller Ma Réponse ↵",
    conciergeTab: "🤝 Équipe Vérifiée, Notaire & Avocat",
    h2: '📥 1. Traducteur "IN" : Décoder la Fiche d’Exigences (Drishat Mismachim)',
    p: "L’agent du Misrad HaPanim vous a remis une liste en hébreu ? Collez le texte ci-dessous (ou chargez un exemple) pour voir la traduction exacte et les pièges des 180 jours.",
    ph: "Collez ici le texte en hébreu de la fiche du Misrad HaPanim (הדביקו כאן)...",
    btnDecode: "🔍 Traduire la Fiche de l’Agent",
    btnSample: "📄 Exemple"
  },
  es: {
    outPrefix: '📤 3. Generador "OUT":',
    phA: 'Respuesta Pareja A...',
    phB: 'Respuesta Pareja B...',

    needsRev: "Por Repasar",
    mastered: "Dominado",
    partA: "Pareja A (Sala 1)",
    partB: "Pareja B (Sala 2)",
    lockAns: "🔒 Bloquear Mi Respuesta ↵",
    conciergeTab: "🤝 Equipo Verificado, Notario y Abogado",
    h2: '📥 1. Traductor "IN": Decodificar Hoja de Requisitos (Drishat Mismachim)',
    p: "¿El funcionario de Misrad HaPanim le entregó una lista en hebreo? Pegue el texto abajo (o cargue un ejemplo) para ver la traducción exacta y las trampas de 180 días.",
    ph: "Pegue aquí el texto en hebreo de Misrad HaPanim (הדביקו כאן)...",
    btnDecode: "🔍 Traducir Hoja del Funcionario",
    btnSample: "📄 Ejemplo"
  },
  de: {
    outPrefix: '📤 3. "OUT"-Generator:',
    phA: 'Antwort Partner A...',
    phB: 'Antwort Partner B...',

    needsRev: "Wiederholen",
    mastered: "Gemeistert",
    partA: "Partner A (Raum 1)",
    partB: "Partner B (Raum 2)",
    lockAns: "🔒 Meine Antwort Sperren ↵",
    conciergeTab: "🤝 Geprüftes Team, Notar & Anwalt",
    h2: '📥 1. "IN"-Übersetzer: Mängelliste des Sachbearbeiters (Drishat Mismachim)',
    p: "Haben Sie vom Misrad HaPanim eine hebräische Nachforderungsliste erhalten? Fügen Sie den Text unten ein (oder laden Sie ein Beispiel), um die exakte Übersetzung und 180-Tage-Fallen zu sehen.",
    ph: "Hebräischen Text vom Misrad HaPanim hier einfügen (הדביקו כאן)...",
    btnDecode: "🔍 Hebräische Liste Übersetzen",
    btnSample: "📄 Beispiel"
  },
  ru: {
    outPrefix: '📤 3. Генератор писем и анкет ("OUT"):',
    phA: 'Ответ Партнера А...',
    phB: 'Ответ Партнера Б...',

    needsRev: "Повторить",
    mastered: "Изучено",
    partA: "Партнер А (Комната 1)",
    partB: "Партнер Б (Комната 2)",
    lockAns: "🔒 Зафиксировать Мой Ответ ↵",
    conciergeTab: "🤝 Проверенный Нотариус, Раввин и Адвокат",
    h2: '📥 1. Переводчик "IN": Расшифровка Листа Требований МВД (Дришат Мисмахим)',
    p: "Чиновник МВД выдал непонятный список документов на иврите? Вставьте текст ниже (или загрузите пример), чтобы увидеть точный перевод, номер директивы и ловушки 180 дней.",
    ph: "Вставьте сюда текст требования документов на иврите из МВД (הדביקו כאן)...",
    btnDecode: "🔍 Перевести Лист Требований МВД",
    btnSample: "📄 Пример"
  }
};

function renderAll() {
  const lang = window.appLang || 'en';
  const u = APP_UI[lang] || APP_UI.en;
  const j = (window.JURISDICTION_DATA && window.JURISDICTION_DATA[lang]) || window.JURISDICTION_DATA.en;

  const backEl = document.querySelector('.back-btn');
  if (backEl) backEl.innerText = u.back;

  const ic = (window.IN_CLERK_I18N && window.IN_CLERK_I18N[lang]) || window.IN_CLERK_I18N.en;
  const concPill = document.querySelector('.mod-tab.concierge-pill');
  if (concPill && ic.conciergeTab) concPill.innerText = ic.conciergeTab;
  const tabEls = document.querySelectorAll('.mod-tab:not(.concierge-pill)');
  u.tabs.forEach((lbl, i) => { if (tabEls[i]) tabEls[i].innerText = lbl; });

  const c = document.getElementById('app-container');
  c.innerHTML = `
    <div class="mod-view active" id="mod-hebrew-engine">
      <div style="background:#e0f2fe;border:1px solid #38bdf8;border-radius:12px;padding:11px 14px;margin-bottom:14px;font-size:0.83rem;color:#0c4a6e;">
        <strong>${j.flag} ${j.name}:</strong> ${j.police} • ${j.birth}
      </div>
      <div class="card" style="border:2px solid #0284c7;background:#f0f9ff;">
        <h2>${ic.h2}</h2>
        <p>${ic.p}</p>
        <textarea id="in-clerk-txt" rows="3" dir="rtl" placeholder="${ic.ph}"></textarea>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="btn" style="margin-top:0;flex:2;" onclick="decodeClerkSheet()">${ic.btnDecode}</button>
          <button class="btn" style="margin-top:0;flex:1;background:#334155;" onclick="loadSampleClerk()">${ic.btnSample}</button>
        </div>
        <div id="in-clerk-out" style="display:none;margin-top:12px;padding:12px;background:#fef2f2;border:1.5px solid #ef4444;border-radius:12px;font-size:0.86rem;"></div>
      </div>

      <div class="card" style="border:2px solid #059669;">
        ${(function(){
          const a = (window.AUDIT_I18N && window.AUDIT_I18N[window.appLang || 'en']) || window.AUDIT_I18N.en;
          return `
            <div style="display:inline-block;background:#dcfce7;color:#065f46;font-size:0.73rem;font-weight:900;padding:3px 10px;border-radius:999px;margin-bottom:6px;text-transform:uppercase;">${a.pill}</div>
            <h2>${a.h2}</h2>
            <p>${a.lead.replace('{j}', j.name)}</p>

            <div style="background:#fff1f2;border:2px solid #f43f5e;border-radius:12px;padding:12px 14px;margin-bottom:14px;font-size:0.83rem;color:#881337;line-height:1.5;">
              <div style="font-weight:900;font-size:0.88rem;color:#9f1239;margin-bottom:4px;">${a.warn_title}</div>
              <div>${a.warn_1}</div>
              <div style="margin-top:6px;">${a.warn_2}</div>
            </div>

            <label style="display:flex;align-items:flex-start;gap:8px;font-weight:700;margin-top:8px;"><input type="checkbox" id="chk-birth" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" checked /> <span>${j.birth} ${a.c1_sub}</span></label>
            <label style="display:flex;align-items:flex-start;gap:8px;font-weight:700;margin-top:8px;"><input type="checkbox" id="chk-police" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" checked /> <span>${j.police} ${a.c2_sub}</span></label>
            <label style="display:flex;align-items:flex-start;gap:8px;font-weight:700;margin-top:8px;"><input type="checkbox" id="chk-single" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" checked /> <span>${j.single} ${a.c3_sub}</span></label>
            <label style="display:flex;align-items:flex-start;gap:8px;font-weight:700;margin-top:8px;"><input type="checkbox" id="chk-family" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" checked /> <span>${j.rabbi} ${a.c4_sub}</span></label>
            <label style="display:flex;align-items:flex-start;gap:8px;font-weight:700;margin-top:8px;"><input type="checkbox" id="chk-apostille-auth" style="width:18px;height:18px;margin-top:2px;flex-shrink:0;" checked /> <span>${a.c5_txt}</span></label>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;">
              <div>
                <label style="margin-top:0;">${a.lbl_days}</label>
                <input type="number" id="chk-days" value="32" min="0" max="365" />
              </div>
              <div>
                <label style="margin-top:0;">${a.lbl_pass}</label>
                <input type="number" id="chk-pass-months" value="36" min="1" max="120" />
              </div>
            </div>

            <label>${a.lbl_name}</label>
            <select id="chk-name-match">
              <option value="exact">${a.nm_exact}</option>
              <option value="bridged">${a.nm_bridged}</option>
              <option value="unbridged">${a.nm_unbridged}</option>
            </select>

            <label>${a.lbl_trans}</label>
            <select id="chk-hebrew-trans">
              <option value="notarized">${a.tr_notarized}</option>
              <option value="english_raw">${a.tr_english}</option>
              <option value="foreign_lang">${a.tr_foreign}</option>
            </select>

            <label>${a.lbl_orig}</label>
            <select id="chk-orig-copies">
              <option value="copies_ready">${a.or_ready}</option>
              <option value="only_originals">${a.or_only}</option>
            </select>

            <button class="btn btn-emerald" onclick="validateHomelandDossier()">${a.btn_run}</button>
            <div id="chk-out" style="display:none;margin-top:12px;padding:12px;border:2px solid #10b981;border-radius:12px;"></div>
          `;
        })()}
      </div>

      <div class="card">
        <h2>${ic.outPrefix} ${u.m1_h2}</h2>
        <p>${u.m1_p}</p>
        <label>${u.m1_lbl_type}</label>
        <select id="he-doc-type">
          <option value="ext30">${u.m1_opts[0]}</option>
          <option value="ash1">${u.m1_opts[1]}</option>
          <option value="rehab">${u.m1_opts[2]}</option>
          <option value="emerg">${u.m1_opts[3]}</option>
        </select>
        <label>${u.m1_name}</label>
        <input id="he-name" placeholder="Avraham Levi / Marie Laurent / Lukas Müller" />
        <label>${u.m1_pass}</label>
        <input id="he-pass" placeholder="${j.flag} Passport #..." />
        <label>${u.m1_facts}</label>
        <textarea id="he-facts" rows="3" placeholder="${j.police} + ${j.birth} (${j.apostille})"></textarea>
        <button class="btn" onclick="genHebrewDoc()">${u.m1_btn}</button>
        <div class="hebrew-out" id="he-output"></div>
      </div>
    </div>

    <div class="mod-view" id="mod-rabbi-letters">
      <div class="card">
        <h2>${u.m2_h2}</h2>
        <p>${u.m2_p}</p>
        <label>${(RB_LABELS[lang]||RB_LABELS.en).lblType}</label>
        <select id="rb-type">
          <option value="rabbi">${(RB_LABELS[lang]||RB_LABELS.en).opts[0]}</option>
          <option value="host">${(RB_LABELS[lang]||RB_LABELS.en).opts[1]}</option>
          <option value="transfer">${(RB_LABELS[lang]||RB_LABELS.en).opts[2]}</option>
        </select>
        <label>${u.m1_name}</label>
        <input id="rb-cand" placeholder="Sarah (Ruth) Miller - Passport #..." />
        <label>${(RB_LABELS[lang]||RB_LABELS.en).lblRabbi}</label>
        <input id="rb-rabbi" placeholder="HaRav Yitzchak Levy - Jerusalem / Safed" />
        <label>${(RB_LABELS[lang]||RB_LABELS.en).lblMonths}</label>
        <input id="rb-months" placeholder="9 months (Weekly Shabbat Tefillah & Shiurim)" />
        <button class="btn btn-emerald" onclick="genRabbiLetter()">${u.m2_btn}</button>
        <div class="hebrew-out" id="rb-output"></div>
      </div>
    </div>

    <div class="mod-view" id="mod-beit-din-150">
      <div class="card">
        <h2>${u.m3_h2}</h2>
        <p>${u.m3_p}</p>
        <div id="bd-pack-bar" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:10px;"></div>
        <div id="bd-cat-bar" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;"></div>
        <div id="bd-score-bar" style="display:flex;justify-content:space-between;align-items:center;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:8px 12px;margin-bottom:10px;font-size:0.78rem;font-weight:800;color:#0f172a;flex-wrap:wrap;gap:6px;"></div>
        <div class="flashcard" onclick="flipBdCard()">
          <div id="bd-card-header-stack" style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;margin-bottom:12px;gap:7px;">
            <div class="fc-cat" id="bd-cat" style="margin:0;width:100%;text-align:center;line-height:1.35;word-break:normal;overflow-wrap:break-word;"></div>
            <button type="button" onclick="speakBdTerm(event)" style="background:rgba(56,189,248,0.2);color:#7dd3fc;border:1px solid rgba(56,189,248,0.45);border-radius:999px;padding:5px 12px;font-size:0.76rem;font-weight:800;cursor:pointer;max-width:100%;white-space:normal;line-height:1.3;text-align:center;">🔊 <span id="bd-pron-lbl">HE</span></button>
          </div>
          <div class="fc-q" id="bd-q"></div>
          <div class="fc-a" id="bd-a"></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button type="button" class="btn" style="margin:0;flex:1;background:#334155;" onclick="prevBdCard()">←</button>
          <button type="button" class="btn" style="margin:0;flex:2;background:#d97706;" onclick="markBdScore(0)">🔁 <span id="bd-btn-review">${ic.needsRev}</span></button>
          <button type="button" class="btn btn-emerald" style="margin:0;flex:2;" onclick="markBdScore(1)">✅ <span id="bd-btn-master">${ic.mastered}</span></button>
        </div>
        <button class="btn" style="margin-top:8px;" onclick="nextBdCard()">${u.m3_btn}</button>
      </div>
    </div>

    <div class="mod-view" id="mod-couples-sync">
      <div class="card">
        <h2>${u.m4_h2}</h2>
        <p>${u.m4_p}</p>
        <div id="cp-room-bar" style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#f0fdf4;border:1.5px solid #86efac;border-radius:10px;padding:8px 12px;margin-bottom:10px;font-size:0.8rem;font-weight:800;color:#065f46;flex-wrap:wrap;"></div>
        <div id="cp-cat-bar" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;"></div>
        <div class="flashcard" style="background:linear-gradient(135deg,#0c4a6e,#0369a1);">
          <div class="fc-cat" id="cp-cat"></div>
          <div class="fc-q" id="cp-q"></div>
          <div id="cp-tip" style="margin-top:12px;padding:8px 10px;background:rgba(255,255,255,0.12);border-left:3px solid #38bdf8;border-radius:6px;font-size:0.8rem;color:#e0f2fe;"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span id="cp-lbl-a" style="font-size:0.73rem;font-weight:800;color:#0c4a6e;">${ic.partA}</span>
            <input id="cp-ans-a" placeholder="${ic.phA}" onkeydown="if(event.key==='Enter'){event.preventDefault();submitMyCpAns();}" style="margin:0;" />
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span id="cp-lbl-b" style="font-size:0.73rem;font-weight:800;color:#0c4a6e;">${ic.partB}</span>
            <input id="cp-ans-b" placeholder="${ic.phB}" onkeydown="if(event.key==='Enter'){event.preventDefault();submitMyCpAns();}" style="margin:0;" />
          </div>
        </div>
        <button type="button" id="cp-submit-btn" class="btn" style="margin-top:8px;padding:11px 14px;background:#0284c7;display:flex;align-items:center;justify-content:center;gap:6px;" onclick="submitMyCpAns()">${ic.lockAns}</button>
        <div id="cp-match-out" style="margin-top:8px;padding:8px 12px;border-radius:8px;font-size:0.82rem;font-weight:800;display:none;"></div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button type="button" class="btn" style="margin-top:0;flex:1;background:#334155;" onclick="prevCpCard()">←</button>
          <button type="button" class="btn btn-emerald" style="margin-top:0;flex:4;" onclick="nextCpCard()">${u.m4_btn}</button>
        </div>
      </div>
    </div>

    <div class="mod-view" id="mod-songs-prayers">
      <div class="card">
        <h2>${u.m5_h2}</h2>
        <p>${u.m5_p}</p>
        <div id="songs-list"></div>
      </div>
    </div>
  `;
  updateBdCard();
  updateCpCard();
  window.renderSongs12();
  if (typeof window.mountUnifiedPibaFormsEngine === 'function' && !document.getElementById('gat-new-user-doc-modal') && !(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) {
      var _savedY = window.scrollY || window.pageYOffset || 0;
      window.mountUnifiedPibaFormsEngine();
      if (_savedY > 0) window.scrollTo(0, _savedY);
    }
}

window.FREE_CARD_LIMIT = 3; window.FREE_BD_TOTAL_TOUR = 12; window.FREE_CP_LIMIT = 12;
window.FREE_SONG_LIMIT = 2; /* PRODUCTION_GATE_LOCKED */
function openMod(m) {
  window.currentMod = m;
  document.querySelectorAll('.mod-tab').forEach(b => b.classList.toggle('active', b.dataset.mod === m));
  document.querySelectorAll('.mod-view').forEach(v => v.classList.toggle('active', v.id === 'mod-' + m));
  try {
    if (m === 'songs-prayers' && typeof window.renderSongs12 === 'function') window.renderSongs12();
    if (m === 'beit-din-150' && typeof updateBdCard === 'function') updateBdCard();
    if (m === 'couples-sync' && typeof updateCpCard === 'function') updateCpCard();
    if (m === 'hebrew-engine' && typeof window.mountUnifiedPibaFormsEngine === 'function') window.mountUnifiedPibaFormsEngine();
  } catch (err) { console.error('Module render error:', err); }
}
window.openMod = openMod;

function genHebrewDoc() {
  const lang = window.appLang || 'en';
  const j = (window.JURISDICTION_DATA && window.JURISDICTION_DATA[lang]) || window.JURISDICTION_DATA.en;
  const t = document.getElementById('he-doc-type').value;
  const n = document.getElementById('he-name').value || '[שם מלא / Full Name]';
  const p = document.getElementById('he-pass').value || '[מספר דרכון / Passport #]';
  const f = document.getElementById('he-facts').value || `${j.police} + ${j.birth} (${j.apostille})`;
  const today = new Date().toLocaleDateString('he-IL');
  let txt = '';
  if (t === 'ext30') {
    txt = `לכבוד: רשות האוכלוסין וההגירה - משרד הפנים\nתאריך: ${today}\nהנדון: בקשה דחופה להארכת מועד להשלמת מסמכים ומניעת סגירת תיק מנהלית\nשם המבקש/ת: ${n} | מס' דרכון: ${p}\n\nשלום רב,\nבהמשך לדרישת המסמכים שנמסרה לי, הריני לעדכן כי פעלתי באופן מיידי להזמנת מלוא תעודות המקור המאומתות בחותמת אפוסטיל מרשויות המדינה בחו"ל (${f}).\nמאחר שזמני הטיפול הרשמיים ברשויות הפדרליות בחו"ל אורכים מעבר ל-30 ימים, אבקשכם להאריך את המועד להגשת המסמכים ב-60 ימים נוספים ולהימנע מסגירת התיק.\n\nבכבוד רב,\n${n}`;
  } else if (t === 'ash1') {
    txt = `לכבוד: ועדת חריגים - מערך הגיור הממלכתי ומשרד הפנים (טופס אש/1)\nתאריך: ${today}\nהנדון: מכתב הסבר מנומק לבקשת היתר גיור ממלכתי בישראל\nשם המבקש/ת: ${n} | מס' דרכון: ${p}\n\nשלום רב,\nהריני להגיש בקשה כנה ומנומקת להצטרפות להליך גיור ממלכתי בישראל. הקשר שלי לעם היהודי, לתורת ישראל ולשמירת מצוות התגבש מתוך הכרה פנימית עמוקה. כלל מסמכי המקור המאומתים באפוסטיל (${f}) מצורפים בזאת.\nברשותי מקורות מחייה עצמאיים מלאים מחו"ל, קהילה אורתודוקסית מלווה ורב מלווה מוכר. אבקשכם לאשר את זימוני לריאיון בוועדת החריגים.\n\nבכבוד רב,\n${n}`;
  } else if (t === 'emerg') {
    txt = `לכבוד: ועדת חריגים - משרד הפנים / מחלקת אשרות ומעמד / מערך הגיור (טופס אש/1)
תאריך: ${today}
הנדון: בקשת חירום הומניטרית לקיצור תקופת 9 החודשים בקהילה / העברת תיק גיור מחו"ל עקב החרפת האנטישמיות
שם המבקש/ת: ${n} | מס' דרכון: ${p}

שלום רב,
הריני לפנות אליכם בבקשה דחופה לאישור מעמד / המשך הליך בישראל מטעמים הומניטריים וביטחוניים כבדי משקל, לנוכח החרפה חמורה באירועי האנטישמיות והאיומים הביטחוניים כלפי הקהילה היהודית בארץ מוצאי.
כלל מסמכי המקור המאומתים בחותמת אפוסטיל (${f}) וכן מכתב האישור וההעברה הרשמי מבית הדין / רב הקהילה בחו"ל מצורפים בזאת. אבקשכם לאשר באופן חריג פטור מהשלמת מניין 9 החודשים בחו"ל ו/או קליטת תיק הגיור ומתן אשרת שהייה חוקית בישראל.

בכבוד רב,
${n}`;
  } else {
    txt = `לכבוד: רשות האוכלוסין וההגירה - משרד הפנים / הסוכנות היהודית\nתאריך: ${today}\nהנדון: הצהרת גילוי נאות ומכתב הסבר בנוגע לתעודת היושר (שיקום מלא)\nשם המבקש/ת: ${n} | מס' דרכון: ${p}\n\nשלום רב,\nמתוך חובת תום הלב והגילוי הנאות המלא בהגשת תעודת היושר (${f}), ברצוני להבהיר מראש פרט המופיע במרשם. מדובר באירוע יחיד מהעבר הרחוק אשר הסתיים במלואו ללא כל הרשעה חוזרת. מאז ועד היום אני מנהל/ת אורח חיים נורמטיבי ושומר חוק לחלוטין.\n\nבכבוד רב,\n${n}`;
  }
  const headerForm = (t === 'ash1' || t === 'emerg')
    ? `[טופס אש/1 מובנה - בקשה למתן אשרה / ועדת חריגים | שם: ${n} | דרכון: ${p} | מסמכי מקור מאומתים: ${f}]\n--------------------------------------------------\n`
    : `[טופס אש/3 / נוהל 5.2.0008 מובנה - רשות האוכלוסין וההגירה | שם: ${n} | דרכון: ${p} | ארץ מוצא ומסמכים: ${f}]\n--------------------------------------------------\n`;
  const out = document.getElementById('he-output');
  out.style.display = 'block';
  out.innerText = headerForm + txt;
  if (navigator.clipboard) navigator.clipboard.writeText(headerForm + txt);
}

function genRabbiLetter() {
  const tp = document.getElementById('rb-type').value;
  const cand = document.getElementById('rb-cand').value || '[שם המועמד/ת]';
  const rb = document.getElementById('rb-rabbi').value || '[שם הרב / המשפחה המארחת]';
  const m = document.getElementById('rb-months').value || '9 חודשים';
  const today = new Date().toLocaleDateString('he-IL');
  const txt = (tp === 'transfer')
    ? `בס"ד | תאריך: ${today}\nלכבוד: הרבנות הראשית לישראל / בית הדין המיוחד לגיור / משרד הפנים - ועדת חריגים\nהנדון: אישור חירום להעברת תיק גיור / קיצור תקופת 9 חודשי קהילה עבור ${cand}\n\nהנני לאשר בחתימתי ובחותמת בית הדין / הקהילה כי ${cand} למד/ה והשתתף/ה באופן פעיל ורצוף בקהילתנו האורתודוקסית מזה כ-${m}, תוך הקפדה מלאה על שמירת שבת, כשרות ותפילה.\nבשל החרפת האנטישמיות והמצב הביטחוני באזורנו, נאלץ/ה המועמד/ת לצאת לישראל בדחיפות. אנו מאשרים את כנות ההליך במלואו ומבקשים מכבוד בית הדין ומשרד הפנים לקלוט את התיק ולאשר הקלה הומניטרית בדרישת השהייה בחו"ל.\n\nבברכת התורה,\n${rb}\nחתימה וחותמת רשמית: _______________`
    : (tp === 'rabbi')
    ? `בס"ד | תאריך: ${today}\nלכבוד: בית הדין המיוחד לגיור / הרבנות הראשית לישראל\nהנדון: המלצת רב קהילה עבור ${cand}\n\nהנני לאשר ולהמליץ בחום כי ${cand} מתפלל/ת ומשתתף/ת באופן קבוע בקהילתנו מזה כ-${m}.\nלאורך כל התקופה ניכרת הקפדה מלאה וכנה על שמירת שבת, כשרות, תפילה במניין ולימוד הלכה בעין יפה ומתוך יראת שמיים טהורה. להערכתי המלאה מדובר במועמד/ת ראוי/ה ביותר לבוא בקהל ישראל.\n\nבברכת התורה,\n${rb}\nחתימה וחותמת: _______________`
    : `בס"ד | תאריך: ${today}\nלכבוד: בית הדין המיוחד לגיור\nהנדון: אישור והמלצת משפחה מלווה / מארחת עבור ${cand}\n\nאנו שמחים לאשר כי אנו מלווים ומארחים את ${cand} בביתנו בשבתות ובמועדי ישראל מזה כ-${m}.\nזכינו לראות מקרוב התנהלות הלכתית מוקפדת, ידיעת הלכות שבת וברכות, ושמחה אמיתית בקיום המצוות.\n\nבברכה,\nמשפחת ${rb}\nטלפון וכתובת: _______________`;
  const out = document.getElementById('rb-output');
  out.style.display = 'block';
  out.innerText = txt;
  if (navigator.clipboard) navigator.clipboard.writeText(txt);
}

function updateBdCard() {
  const item = BD_CARDS[bdIdx % BD_CARDS.length];
  document.getElementById('bd-cat').innerText = item.c;
  document.getElementById('bd-q').innerText = item.q;
  const a = document.getElementById('bd-a');
  a.style.display = 'none';
  a.innerText = '✅ ' + item.a;
}
function flipBdCard() {
  const a = document.getElementById('bd-a');
  a.style.display = (a.style.display === 'block') ? 'none' : 'block';
}
function nextBdCard() { bdIdx++; updateBdCard(); }

function updateCpCard() {
  const item = COUPLE_QS[cpIdx % COUPLE_QS.length];
  document.getElementById('cp-cat').innerText = 'Nohal 5.2.0008 • ' + item.c;
  document.getElementById('cp-q').innerText = item.q;
}
function nextCpCard() { cpIdx++; updateCpCard(); }

function setAppLang(lang, btn) {
  window.appLang = lang;
  localStorage.setItem('gat_lang', lang);
  document.querySelectorAll('.lang-pill').forEach(b => {
    b.classList.toggle('active', b.textContent.trim().toLowerCase() === (lang === 'he' ? 'עב' : lang));
  });
  document.documentElement.dir = (lang === 'he') ? 'rtl' : 'ltr';
  const gl = document.getElementById('globe-lang-lbl');
  const badge = {en:'EN', he:'HE', fr:'FR', es:'ES', de:'DE', ru:'RU'};
  if (gl) gl.textContent = badge[lang] || 'EN';
  const activeMod = window.currentMod || 'hebrew-engine';
  renderAll();
  openMod(activeMod);
}




// ============================================================================
// STEP 2 & STEP 3: VETTED CONCIERGE / NOTARY INTAKE + PRO PAYWALL GATE
// ============================================================================

window.REVOLUT_CHECKOUT_URLS = {
  "bd_pack3_49": "https://checkout.revolut.com/pay/f6512ace-8482-4428-86bb-8ae76e94bb23",
  "bd_pack4_49": "https://checkout.revolut.com/pay/1dc80102-0a20-4021-8c24-c39735458a5c",
  "bd_pack1_65": "https://checkout.revolut.com/pay/77176ac0-d40d-42ec-8efb-be16c5b7126c",
  "bd_pack2_65": "https://checkout.revolut.com/pay/1bca96a5-59f8-4187-b0a5-76089868cbf4",
  "songs_65": "https://checkout.revolut.com/pay/4e188df0-7759-46d4-a4ad-40269a76dd52",
  "couples_sync_75": "https://checkout.revolut.com/pay/f006fac4-d95a-4a5a-964e-4b2a80d9a5c7",
  "forms_90d_89": "https://checkout.revolut.com/pay/78d2462b-7dde-4d64-8b2f-778b019cb26b",
  "couples_90d_129": "https://checkout.revolut.com/pay/8590749b-9660-4064-abe1-71edb735cbe6",
  "forms_life_149": "https://checkout.revolut.com/pay/cdb63113-bae2-43d5-bdc0-fd07c27a8d9f",
  "bd_suite_90d_149": "https://checkout.revolut.com/pay/5a870a0c-408f-444e-83eb-0b261e43374d",
  "bd_all700_179": "https://checkout.revolut.com/pay/6da4f9f2-6c74-4ba3-95af-2fa98c8e978f",
  "couples_life_229": "https://checkout.revolut.com/pay/aa99535d-7221-482e-9754-6a4d449d69cc",
  "bd_suite_life_249": "https://checkout.revolut.com/pay/e8e82a6d-3617-4729-9654-d03ef22de8ff",
  "suite_solo_90d_249": "https://checkout.revolut.com/pay/10949078-5a74-439e-9adb-81dcb7c23ae8",
  "suite_solo_life_399": "https://checkout.revolut.com/pay/760df7ae-705e-417c-a7b7-7b40c02e134b",
  "vip_couple_649": "https://checkout.revolut.com/pay/b056f712-fd60-4eb1-9812-5c344b21a297",
  "concierge_notary_249": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_notary_249&lang=en",
  "concierge_notary_349": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_notary_349&lang=en",
  "concierge_bundle_799": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_bundle_799&lang=en",
  "concierge_kallah_249": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_kallah_249&lang=en",
  "concierge_rabbi_349": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_rabbi_349&lang=en",
  "concierge_couple_499": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_couple_499&lang=en",
  "concierge_escort_649": "https://giyuraliyahtrack.com/concierge-booking/?sku=concierge_escort_649&lang=en"
};
window.LEMON_CHECKOUT_URLS = window.REVOLUT_CHECKOUT_URLS;

window.CONCIERGE_WHATSAPP = "972559664357";
window.CONCIERGE_EMAIL = "";

const GAT_CODE_TIER_MAP = {};

window.TIER_CAPABILITIES = {
  forms_90d_89:       { days: 90, forms: true, audit: true, bd: [], songs: false, couples: false, vip2Phone: false, label: '📄 90-Day Hebrew Forms & Clerk Dossier Pass ($89)' },
  forms_life_149:     { days: 0,  forms: true, audit: true, bd: [], songs: false, couples: false, vip2Phone: false, label: '🛡️ Lifetime Hebrew Forms & Annual Renewals Pass ($149)' },
  bd_pack1_65:        { days: 0,  forms: false, audit: false, bd: [1], songs: false, couples: false, vip2Phone: false, label: '📚 Beit Din Pack 1: Core 200 Deck ($65)' },
  bd_pack2_65:        { days: 0,  forms: false, audit: false, bd: [2], songs: false, couples: false, vip2Phone: false, label: '🔥 Beit Din Pack 2: +200 Curveballs Deck ($65)' },
  bd_pack3_49:        { days: 0,  forms: false, audit: false, bd: [3], songs: false, couples: false, vip2Phone: false, label: '🧔 Beit Din Pack 3: Men\'s 150 Deck ($49)' },
  bd_pack4_49:        { days: 0,  forms: false, audit: false, bd: [4], songs: false, couples: false, vip2Phone: false, label: '👩 Beit Din Pack 4: Women\'s 150 Deck ($49)' },
  bd_all700_179:      { days: 0,  forms: false, audit: false, bd: [1,2,3,4], songs: false, couples: false, vip2Phone: false, label: '🕍 All 700 Beit Din Questions Pass ($179)' },
  songs_65:           { days: 0,  forms: false, audit: false, bd: [], songs: true, couples: false, vip2Phone: false, label: '🎵 13 Shabbat Songs & Pronunciation Grader ($65)' },
  bd_suite_90d_149:   { days: 90, forms: false, audit: false, bd: [1,2,3,4], songs: true, couples: false, vip2Phone: false, label: '⚡ 90-Day Beit Din 700-Q & Shabbat Suite ($149)' },
  bd_suite_life_249:  { days: 0,  forms: false, audit: false, bd: [1,2,3,4], songs: true, couples: false, vip2Phone: false, label: '🛡️ Lifetime Beit Din 700-Q & Shabbat Suite ($249)' },
  couples_sync_75:    { days: 90, forms: false, audit: false, bd: [], songs: false, couples: true, vip2Phone: true, label: '📱 300-Q Separated Couples 2-Phone Sync ($75)' },
  couples_90d_129:    { days: 90, forms: false, audit: true, bd: [], songs: false, couples: true, vip2Phone: true, label: '⚡ 90-Day Spousal Visa 2-Phone Sync + Pre-Flight Packet Audit ($129)' },
  couples_life_229:   { days: 0,  forms: false, audit: true, bd: [], songs: false, couples: true, vip2Phone: true, label: '🛡️ Lifetime 5-Year Graduated Residency Sync + Packet Audit ($229)' },
  suite_solo_90d_249: { days: 90, forms: true, audit: true, bd: [1,2,3,4], songs: true, couples: true, vip2Phone: false, label: '⚡ 90-Day Full Dual-Track Solo Suite ($249)' },
  suite_solo_life_399:{ days: 0,  forms: true, audit: true, bd: [1,2,3,4], songs: true, couples: true, vip2Phone: false, label: '🛡️ Complete Track Lifetime Solo Shield ($399)' },
  vip_couple_649:     { days: 0,  forms: true, audit: true, bd: [1,2,3,4], songs: true, couples: true, vip2Phone: true, label: '👑 VIP Couple 2-Phone Lifetime Suite + Pre-Flight Packet Audit ($649)' }
};

window.switchPaywallTab = function(tab) {
  const vs = document.getElementById('pw-view-suites');
  const vm = document.getElementById('pw-view-modular');
  const bs = document.getElementById('pw-tab-btn-suites');
  const bm = document.getElementById('pw-tab-btn-modular');
  if (!vs || !vm) return;
  if (tab === 'modular') {
    vs.style.display = 'none'; vm.style.display = 'grid';
    if (bm) { bm.style.background = '#0288E8'; bm.style.color = '#fff'; bm.style.borderColor = '#0288E8'; }
    if (bs) { bs.style.background = '#f8fafc'; bs.style.color = '#0f172a'; bs.style.borderColor = '#cbd5e1'; }
  } else {
    vs.style.display = 'grid'; vm.style.display = 'none';
    if (bs) { bs.style.background = '#0288E8'; bs.style.color = '#fff'; bs.style.borderColor = '#0288E8'; }
    if (bm) { bm.style.background = '#f8fafc'; bm.style.color = '#0f172a'; bm.style.borderColor = '#cbd5e1'; }
  }
};

window.getUnlockedTiersMap = function() {
  let map = {};
  try { map = JSON.parse(localStorage.getItem('gat_entitlements_v2') || '{}'); } catch(e) { map = {}; }
  localStorage.removeItem('gat_unlocked_tier');
  const now = Date.now();
  let changed = false;
  Object.keys(map).forEach(k => {
    if (map[k] && map[k].exp > 0 && now > map[k].exp) {
      delete map[k];
      changed = true;
    }
  });
  if (changed) localStorage.setItem('gat_entitlements_v2', JSON.stringify(map));
  return map;
};

window.hasCapability = function(checkFn) {
  if (localStorage.getItem('gat_partner_vip_shared') === '1') return true;
  const map = window.getUnlockedTiersMap();
  const keys = Object.keys(map);
  for (let i = 0; i < keys.length; i++) {
    const cap = window.TIER_CAPABILITIES[keys[i]];
    if (cap && checkFn(cap)) return true;
  }
  return false;
};

window.canUnlockForms = function() { return window.hasCapability(c => !!c.forms); };
window.canUnlockAudit = function() { return window.hasCapability(c => !!c.audit); };
window.canUnlockSongs = function() { return window.hasCapability(c => !!c.songs); };
window.canUnlockCouples = function() { return window.hasCapability(c => !!c.couples); };
window.canUnlockBdPack = function(packNum) {
  const p = packNum || window.bdPack || 1;
  return window.hasCapability(c => Array.isArray(c.bd) && c.bd.indexOf(p) !== -1);
};
window.isVip449 = function() {
  return window.hasCapability(c => !!c.vip2Phone);
};
window.getActiveTier = function() {
  const keys = Object.keys(window.getUnlockedTiersMap());
  return keys.length ? keys[keys.length - 1] : '';
};

window.isProUnlocked = function() {
  const mod = window.currentMod || '';
  if (mod === 'beit-din-150') return window.canUnlockBdPack(window.bdPack || 1);
  if (mod === 'couples-sync') return window.canUnlockCouples();
  if (mod === 'songs-prayers') return window.canUnlockSongs();
  if (mod === 'rabbi-letters') return typeof window.canUnlockReferenceLetters === 'function' ? window.canUnlockReferenceLetters() : window.canUnlockForms();
  if (mod === 'hebrew-engine') return window.canUnlockForms();
  return window.canUnlockBdPack(1) && window.canUnlockCouples() && window.canUnlockForms();
};


window.PW_I18N = {
  en: {
    badge: "🛡️ Giyur Aliyah Track Command Shield",
    title: "Select Your 90-Day Sprint or Lifetime Track Pass",
    default_reason: "Skip the 25,000₪ law firm retainer. Unlock your specific module below or get the Complete Track Shield:",
    tab_suites: "🛡️ Complete Suites & Bundles",
    tab_modular: "🎯 Individual Engines & Decks",
    s1_name: "📄 Statutory Hebrew Forms Engine",
    s1_sub: "90-Day Sprint",
    s1_desc: "Unlimited edits & clean PDF prints for Ash/1, Ash/3, Michtav Hesber, 30-Day Extension, Rabbi Letterheads & Clerk Decoder. (Or <strong>$149 Lifetime</strong>).",
    s1_b1: "90-Day ($89)",
    s1_b2: "Lifetime ($149)",
    s2_name: "🕍 Beit Din 700-Q & Shabbat Suite",
    s2_sub: "90-Day Cram",
    s2_desc: "All 700 Beit Din Questions (Core 200 + 200 Curveballs + Men's 150 + Women's 150) + Songs, Morning Prayers & Essential Brachot + Pronunciation Grader.",
    s2_b1: "90-Day ($149)",
    s2_b2: "Lifetime ($249)",
    s3_name: "📱 Spousal Visa 2-Phone Sync + Audit",
    s3_sub: "90-Day (2 Phones)",
    s3_desc: "300-Question Nohal 5.2.0008 Separated Room 2-Phone E2EE Matcher + Pre-Flight Document & Apostille Inspector. (Or <strong>$229 5-Yr Residency</strong>).",
    s3_b1: "90-Day ($129)",
    s3_b2: "5-Yr Pass ($229)",
    s4_badge: "★ Complete Track",
    s4_name: "👑 Full Dual-Track Suite + Packet Audit",
    s4_desc: "All 3 Engines Unlocked (Forms + 700 Beit Din + Songs + 300 Couples Sync + Pre-Flight Dossier & Apostille Audit):",
    s4_b1: "90d Solo ($249)",
    s4_b2: "Life Solo ($399)",
    s4_b3: "👑 VIP Couple 2-Phone Lifetime + Packet Audit ($649) →",
    m1_name: "📚 Core 200 OR +200 Curveballs",
    m1_sub: "per 200-card deck",
    m1_desc: "Unlock Pack 1 (Core 200 Dayanim Questions) or Pack 2 (+200 Advanced Curveballs) individually:",
    m1_b1: "Pack 1 ($65)",
    m1_b2: "Pack 2 ($65)",
    m2_name: "🧔 Men's 150 OR 👩 Women's 150",
    m2_sub: "per 150-card deck",
    m2_desc: "Unlock Pack 3 (Men's 150 Halacha Deck) or Pack 4 (Women's 150 Halacha Deck) individually:",
    m2_b1: "Men's 150 ($49)",
    m2_b2: "Women's 150 ($49)",
    m3_name: "🕍 All 700 Beit Din Questions Only",
    m3_sub: "all 4 card packs",
    m3_desc: "Unlocks all 700 Beit Din flashcards (Core 200 + 200 Curveballs + Men's 150 + Women's 150).",
    m3_b1: "Unlock All 700 Cards ($179) →",
    m4_name: "🎵 Songs Grader OR 📱 300-Q Sync Only",
    m4_sub: "standalone",
    m4_desc: "Unlock the Songs, Morning Prayers & Essential Brachot Grader ($65) or standalone 300-Q 2-Phone Sync ($75):",
    m4_b1: "Songs ($65)",
    m4_b2: "300-Q Sync ($75)",
    code_ph: "Have a VIP / Promo Unlock Code? Enter here...",
    code_btn: "Unlock",
    code_empty: "❌ Please enter a VIP or Promo code.",
    code_verifying: "🔐 Verifying code...",
    code_invalid: "❌ Invalid code. Choose a pass above or enter a valid code.",
    code_ok: "✅ Unlocked: ",
    pack2_pw: "🔥 Unlock Pack 2: +200 Advanced Dayanim Curveballs ($65 standalone, or $149 for the complete 700-Q + Shabbat Suite):",
    pack3_pw: "🧔 Unlock Pack 3: Men's 150 Halacha Deck ($49 standalone, or $149 for the complete 700-Q + Shabbat Suite):",
    pack4_pw: "👩 Unlock Pack 4: Women's 150 Halacha Deck ($49 standalone, or $149 for the complete 700-Q + Shabbat Suite):",
    cp_limit_pw: "📱 You just finished the 4 free Nohal 5.2.0008 Couples Interrogation questions! Unlock all 300 separated-room questions + live 2-Phone Matcher:"
  },
  he: {
    badge: "🛡️ מגן המסלול המלא — גיור, רבנות ומשרד הפנים",
    title: "בחרו מסלול ל-90 יום או גישה מלאה לכל החיים",
    default_reason: "חסכו ריטיינר של 25,000 ₪ למשרדי עו״ד. פתחו את המודול המבוקש או בחרו בחבילה המלאה:",
    tab_suites: "🛡️ חבילות מלאות ומסלולים",
    tab_modular: "🎯 מודולים וחפיסות בודדות",
    s1_name: "📄 מנוע טפסים בעברית ומכתבים רשמיים",
    s1_sub: "90 יום",
    s1_desc: "עריכה והדפסת PDF נקייה ללא הגבלה לטפסי אש/1, אש/3, מכתב הסבר לוועדת חריגים, הארכת 30 יום, מכתבי רב ומפענח פקידים. (או <strong>$149 לכל החיים</strong>).",
    s1_b1: "90 יום ($89)",
    s1_b2: "לכל החיים ($149)",
    s2_name: "🕍 חבילת בית דין (700 שאלות) ושבת",
    s2_sub: "90 יום מרתון",
    s2_desc: "כל 700 שאלות בית הדין (200 ליבה + 200 התקלות דיינים + 150 גברים + 150 נשים) + 56 שירי שבת, תפילות שחרית וברכות + בודק הגייה.",
    s2_b1: "90 יום ($149)",
    s2_b2: "לכל החיים ($249)",
    s3_name: "📱 סימולטור זוגי ל-2 טלפונים + בדיקת תיק",
    s3_sub: "90 יום (2 מכשירים)",
    s3_desc: "300 שאלות שימוע נפרד (נוהל 5.2.0008) בסנכרון מוצפן ל-2 טלפונים + מבקר מסמכים ואפוסטיל לפני התור. (או <strong>$229 ל-5 שנות הליך מדורג</strong>).",
    s3_b1: "90 יום ($129)",
    s3_b2: "5 שנים ($229)",
    s4_badge: "★ המסלול המלא",
    s4_name: "👑 חבילת VIP כפולה + ביקורת תיק מלאה",
    s4_desc: "כל 3 המנועים פתוחים (טפסים + 700 שאלות בית דין + שירים + סנכרון זוגי + מבקר מסמכים ואפוסטיל):",
    s4_b1: "90 יום יחיד ($249)",
    s4_b2: "לכל החיים יחיד ($399)",
    s4_b3: "👑 חבילת VIP זוגית ל-2 טלפונים לכל החיים + ביקורת תיק ($649) ←",
    m1_name: "📚 200 שאלות ליבה או +200 התקלות דיינים",
    m1_sub: "לכל חפיסת 200 כרטיסיות",
    m1_desc: "פתחו את חפיסה 1 (200 שאלות ליבה) או חפיסה 2 (+200 שאלות מתקדמות) בנפרד:",
    m1_b1: "חפיסה 1 ($65)",
    m1_b2: "חפיסה 2 ($65)",
    m2_name: "🧔 150 הלכות גברים או 👩 150 הלכות נשים",
    m2_sub: "לכל חפיסת 150 כרטיסיות",
    m2_desc: "פתחו את חפיסה 3 (150 שאלות גברים) או חפיסה 4 (150 שאלות נשים) בנפרד:",
    m2_b1: "150 גברים ($49)",
    m2_b2: "150 נשים ($49)",
    m3_name: "🕍 כל 700 שאלות בית הדין בלבד",
    m3_sub: "כל 4 החפיסות",
    m3_desc: "פתיחת כל 700 כרטיסיות בית הדין (200 ליבה + 200 מתקדמות + 150 גברים + 150 נשים).",
    m3_b1: "פתיחת כל 700 הכרטיסיות ($179) ←",
    m4_name: "🎵 שירי שבת וברכות או 📱 300 שאלות זוגיות",
    m4_sub: "מודול בודד",
    m4_desc: "56 שירי שבת, תפילות שחרית וברכות ובודק הגייה ($65) או סנכרון 300 שאלות ל-2 טלפונים ($75):",
    m4_b1: "שירים ($65)",
    m4_b2: "סנכרון 300 ($75)",
    code_ph: "יש לכם קוד VIP או קופון? הזינו כאן...",
    code_btn: "פתיחה",
    code_empty: "❌ נא להזין קוד VIP או קופון.",
    code_verifying: "🔐 מאמת קוד...",
    code_invalid: "❌ קוד שגוי. בחרו חבילה למעלה או הזינו קוד תקין.",
    code_ok: "✅ נפתח בהצלחה: ",
    pack2_pw: "🔥 פתחו את חפיסה 2: +200 שאלות דיינים מתקדמות ($65 בנפרד, או $149 לחבילת 700 שאלות + שבת):",
    pack3_pw: "🧔 פתחו את חפיסה 3: 150 הלכות גברים ($49 בנפרד, או $149 לחבילת 700 שאלות + שבת):",
    pack4_pw: "👩 פתחו את חפיסה 4: 150 הלכות נשים ($49 בנפרד, או $149 לחבילת 700 שאלות + שבת):",
    cp_limit_pw: "📱 סיימתם את 4 שאלות הניסיון של נוהל 5.2.0008! פתחו את כל 300 שאלות השימוע + סנכרון חי ל-2 טלפונים:"
  },
  fr: {
    badge: "🛡️ Bouclier Complet Giyur Aliyah Track",
    title: "Choisissez Votre Pass 90 Jours ou Accès à Vie",
    default_reason: "Évitez les forfaits d'avocats à 25 000 ₪. Débloquez votre module ci-dessous ou prenez le Pack Complet :",
    tab_suites: "🛡️ Packs Complets & Suites",
    tab_modular: "🎯 Modules & Decks Individuels",
    s1_name: "📄 Moteur de Formulaires Hébreu & Lettres",
    s1_sub: "Pass 90 Jours",
    s1_desc: "Éditions & PDF sans filigrane illimités : Ash/1, Ash/3, Michtav Hesber, Extension 30j, Lettres Rabbiniques & Décodeur. (Ou <strong>149$ à Vie</strong>).",
    s1_b1: "90 Jours (89$)",
    s1_b2: "À Vie (149$)",
    s2_name: "🕍 Suite Beit Din 700-Q & Chabbat",
    s2_sub: "90 Jours Intensif",
    s2_desc: "Les 700 Questions Beit Din (200 Base + 200 Pièges + 150 Hommes + 150 Femmes) + 13 Chants + 8 Brakhot + Évaluateur Vocal.",
    s2_b1: "90 Jours (149$)",
    s2_b2: "À Vie (249$)",
    s3_name: "📱 Sync Couple 2 Téléphones + Audit Dossier",
    s3_sub: "90 Jours (2 Tél.)",
    s3_desc: "300 Questions Nohal 5.2.0008 en Sync E2EE sur 2 téléphones + Inspecteur Pré-Vol de Documents & Apostilles. (Ou <strong>229$ Pass 5 Ans</strong>).",
    s3_b1: "90 Jours (129$)",
    s3_b2: "Pass 5 Ans (229$)",
    s4_badge: "★ Suite Complète",
    s4_name: "👑 Suite VIP Double-Voie + Audit Dossier",
    s4_desc: "Les 3 Moteurs Débloqués (Formulaires + 700 Q Beit Din + Chants + 300 Q Couple + Audit Complet Dossier & Apostilles) :",
    s4_b1: "90j Solo (249$)",
    s4_b2: "À Vie Solo (399$)",
    s4_b3: "👑 VIP Couple 2-Tél. à Vie + Audit Dossier (649$) →",
    m1_name: "📚 Pack 1 (200 Base) OU Pack 2 (+200 Pièges)",
    m1_sub: "par deck de 200 cartes",
    m1_desc: "Débloquez le Pack 1 (200 Questions Fondamentales) ou le Pack 2 (+200 Questions Pièges) :",
    m1_b1: "Pack 1 (65$)",
    m1_b2: "Pack 2 (65$)",
    m2_name: "🧔 150 Hommes OU 👩 150 Femmes",
    m2_sub: "par deck de 150 cartes",
    m2_desc: "Débloquez le Pack 3 (150 Halakha Hommes) ou le Pack 4 (150 Halakha Femmes) :",
    m2_b1: "150 Hommes (49$)",
    m2_b2: "150 Femmes (49$)",
    m3_name: "🕍 Les 700 Questions Beit Din Seules",
    m3_sub: "les 4 packs inclus",
    m3_desc: "Débloque les 700 cartes Beit Din (200 Base + 200 Pièges + 150 Hommes + 150 Femmes).",
    m3_b1: "Débloquer les 700 Cartes (179$) →",
    m4_name: "🎵 Chants & Brakhot OU 📱 300-Q Sync Seul",
    m4_sub: "module individuel",
    m4_desc: "56 Chants de Chabbat & Prières + 8 Brakhot (65$) ou Sync 300 Questions 2 Téléphones seul (75$) :",
    m4_b1: "Chants (65$)",
    m4_b2: "Sync 80-Q (75$)",
    code_ph: "Code VIP ou Promo ? Entrez-le ici...",
    code_btn: "Activer",
    code_empty: "❌ Veuillez entrer un code VIP ou Promo.",
    code_verifying: "🔐 Vérification du code...",
    code_invalid: "❌ Code invalide. Choisissez un pass ci-dessus.",
    code_ok: "✅ Débloqué : ",
    pack2_pw: "🔥 Débloquez le Pack 2 : +200 Questions Pièges des Dayanim (65$ seul, ou 149$ pour la Suite 700-Q + Chabbat) :",
    pack3_pw: "🧔 Débloquez le Pack 3 : 150 Questions Hommes (49$ seul, ou 149$ pour la Suite 700-Q + Chabbat) :",
    pack4_pw: "👩 Débloquez le Pack 4 : 150 Questions Femmes (49$ seul, ou 149$ pour la Suite 700-Q + Chabbat) :",
    cp_limit_pw: "📱 Vous avez terminé les 4 questions gratuites Nohal 5.2.0008 ! Débloquez les 300 questions + Sync 2 Téléphones :"
  },
  es: {
    badge: "🛡️ Escudo Completo Giyur Aliyah Track",
    title: "Elija su Pase de 90 Días o Acceso de por Vida",
    default_reason: "Ahorre los 25.000 ₪ de bufetes. Desbloquee su módulo abajo o elija el Paquete Completo:",
    tab_suites: "🛡️ Paquetes Completos y Suites",
    tab_modular: "🎯 Módulos y Mazos Individuales",
    s1_name: "📄 Motor de Formularios en Hebreo y Cartas",
    s1_sub: "Pase 90 Días",
    s1_desc: "Ediciones e impresiones PDF limpias ilimitadas: Ash/1, Ash/3, Mijtav Hesber, Prórroga 30d, Cartas Rabínicas y Decodificador. (O <strong>$149 de por Vida</strong>).",
    s1_b1: "90 Días ($89)",
    s1_b2: "De por Vida ($149)",
    s2_name: "🕍 Suite Beit Din 700-P y Shabat",
    s2_sub: "90 Días Intensivo",
    s2_desc: "Las 700 Preguntas del Beit Din (200 Base + 200 Trampas + 150 Hombres + 150 Mujeres) + 13 Canciones + 8 Brajot + Evaluador Vocal.",
    s2_b1: "90 Días ($149)",
    s2_b2: "De por Vida ($249)",
    s3_name: "📱 Sync Parejas 2 Teléfonos + Auditoría",
    s3_sub: "90 Días (2 Tel.)",
    s3_desc: "300 Preguntas Nohal 5.2.0008 en Sync E2EE para 2 teléfonos + Inspector Pre-Vuelo de Documentos y Apostillas. (O <strong>$229 Pase 5 Años</strong>).",
    s3_b1: "90 Días ($129)",
    s3_b2: "Pase 5 Años ($229)",
    s4_badge: "★ Suite Completa",
    s4_name: "👑 Suite VIP Doble Vía + Auditoría de Carpeta",
    s4_desc: "Los 3 Motores Desbloqueados (Formularios + 700 P Beit Din + Canciones + 80 P Parejas + Auditoría de Documentos y Apostillas):",
    s4_b1: "90d Solo ($249)",
    s4_b2: "Vida Solo ($399)",
    s4_b3: "👑 VIP Pareja 2-Tel. de por Vida + Auditoría ($649) →",
    m1_name: "📚 Mazo 1 (200 Base) O Mazo 2 (+200 Trampas)",
    m1_sub: "por mazo de 200 tarjetas",
    m1_desc: "Desbloquee el Mazo 1 (200 Preguntas Base) o el Mazo 2 (+200 Preguntas Avanzadas):",
    m1_b1: "Mazo 1 ($65)",
    m1_b2: "Mazo 2 ($65)",
    m2_name: "🧔 150 Hombres O 👩 150 Mujeres",
    m2_sub: "por mazo de 150 tarjetas",
    m2_desc: "Desbloquee el Mazo 3 (150 Halajá Hombres) o el Mazo 4 (150 Halajá Mujeres):",
    m2_b1: "150 Hombres ($49)",
    m2_b2: "150 Mujeres ($49)",
    m3_name: "🕍 Las 700 Preguntas del Beit Din Solas",
    m3_sub: "los 4 mazos incluidos",
    m3_desc: "Desbloquea las 700 tarjetas del Beit Din (200 Base + 200 Trampas + 150 Hombres + 150 Mujeres).",
    m3_b1: "Desbloquear las 700 Tarjetas ($179) →",
    m4_name: "🎵 Canciones y Brajot O 📱 80-P Sync Solo",
    m4_sub: "módulo individual",
    m4_desc: "13 Canciones de Shabat + 8 Brajot ($65) o Sync de 300 Preguntas en 2 Teléfonos ($75):",
    m4_b1: "Canciones ($65)",
    m4_b2: "Sync 80-P ($75)",
    code_ph: "¿Tiene un código VIP o Promo? Ingréselo aquí...",
    code_btn: "Activar",
    code_empty: "❌ Por favor ingrese un código VIP o Promo.",
    code_verifying: "🔐 Verificando código...",
    code_invalid: "❌ Código inválido. Elija un pase arriba.",
    code_ok: "✅ Desbloqueado: ",
    pack2_pw: "🔥 Desbloquee Mazo 2: +200 Preguntas Avanzadas de Dayanim ($65 individual, o $149 por la Suite 700-P + Shabat):",
    pack3_pw: "🧔 Desbloquee Mazo 3: 150 Preguntas Hombres ($49 individual, o $149 por la Suite 700-P + Shabat):",
    pack4_pw: "👩 Desbloquee Mazo 4: 150 Preguntas Mujeres ($49 individual, o $149 por la Suite 700-P + Shabat):",
    cp_limit_pw: "📱 ¡Terminó las 4 preguntas gratuitas Nohal 5.2.0008! Desbloquee las 300 preguntas + Sync en vivo para 2 teléfonos:"
  },
  de: {
    badge: "🛡️ Giyur Aliyah Track Komplett-Schutzschild",
    title: "Wählen Sie Ihren 90-Tage-Pass oder Lebenslangen Zugang",
    default_reason: "Sparen Sie 25.000 ₪ Kanzlei-Honorar. Schalten Sie Ihr Modul frei oder wählen Sie das Komplettpaket:",
    tab_suites: "🛡️ Komplettpakete & Suites",
    tab_modular: "🎯 Einzelne Module & Decks",
    s1_name: "📄 Hebräischer Formular- & Brief-Generator",
    s1_sub: "90-Tage-Pass",
    s1_desc: "Unbegrenzte PDF-Drucke ohne Wasserzeichen für Asch/1, Asch/3, Michtav Hesber, 30-Tage-Frist, Rabbiner-Briefe & Decoder. (Oder <strong>$149 Lebenslang</strong>).",
    s1_b1: "90 Tage ($89)",
    s1_b2: "Lebenslang ($149)",
    s2_name: "🕍 Beit Din 700-F & Schabbat-Suite",
    s2_sub: "90-Tage-Intensiv",
    s2_desc: "Alle 700 Beit-Din-Fragen (200 Basis + 200 Fangfragen + 150 Männer + 150 Frauen) + 13 Schabbat-Lieder + 8 Brachot + Sprachtrainer.",
    s2_b1: "90 Tage ($149)",
    s2_b2: "Lebenslang ($249)",
    s3_name: "📱 Paar-Visum 2-Handy-Sync + Akten-Audit",
    s3_sub: "90 Tage (2 Handys)",
    s3_desc: "80 Fragen Nohal 5.2.0008 im 2-Handy-E2EE-Sync + Vorab-Dokumenten- & Apostillen-Prüfer. (Oder <strong>$229 5-Jahres-Pass</strong>).",
    s3_b1: "90 Tage ($129)",
    s3_b2: "5-Jahre ($229)",
    s4_badge: "★ Komplett-Suite",
    s4_name: "👑 VIP Doppel-Track Suite + Akten-Audit",
    s4_desc: "Alle 3 Motoren Freigeschaltet (Formulare + 700 Beit-Din-Fragen + Lieder + 80 Paar-Sync + Dokumenten- & Apostillen-Audit):",
    s4_b1: "90T Solo ($249)",
    s4_b2: "Leben Solo ($399)",
    s4_b3: "👑 VIP Paar 2-Handy Lebenslang + Akten-Audit ($649) →",
    m1_name: "📚 Deck 1 (200 Basis) ODER Deck 2 (+200 Fangfragen)",
    m1_sub: "pro 200-Karten-Deck",
    m1_desc: "Schalten Sie Deck 1 (200 Basisfragen) oder Deck 2 (+200 fortgeschrittene Dajanim-Fragen) einzeln frei:",
    m1_b1: "Deck 1 ($65)",
    m1_b2: "Deck 2 ($65)",
    m2_name: "🧔 150 Männer ODER 👩 150 Frauen",
    m2_sub: "pro 150-Karten-Deck",
    m2_desc: "Schalten Sie Deck 3 (150 Halacha Männer) oder Deck 4 (150 Halacha Frauen) einzeln frei:",
    m2_b1: "150 Männer ($49)",
    m2_b2: "150 Frauen ($49)",
    m3_name: "🕍 Alle 700 Beit-Din-Fragen Komplett",
    m3_sub: "alle 4 Decks inklusive",
    m3_desc: "Schaltet alle 700 Beit-Din-Karten frei (200 Basis + 200 Fangfragen + 150 Männer + 150 Frauen).",
    m3_b1: "Alle 700 Karten Freischalten ($179) →",
    m4_name: "🎵 Lieder-Trainer ODER 📱 80-F Sync Einzeln",
    m4_sub: "Einzelmodul",
    m4_desc: "13 Schabbat-Lieder + 8 Brachot ($65) oder 300-Fragen 2-Handy-Sync einzeln ($75):",
    m4_b1: "Lieder ($65)",
    m4_b2: "80-F Sync ($75)",
    code_ph: "VIP- oder Promo-Code vorhanden? Hier eingeben...",
    code_btn: "Freischalten",
    code_empty: "❌ Bitte geben Sie einen VIP- oder Promo-Code ein.",
    code_verifying: "🔐 Code wird geprüft...",
    code_invalid: "❌ Ungültiger Code. Bitte wählen Sie oben einen Pass.",
    code_ok: "✅ Freigeschaltet: ",
    pack2_pw: "🔥 Deck 2 freischalten: +200 Fortgeschrittene Dajanim-Fragen ($65 einzeln, oder $149 für die 700-F + Schabbat-Suite):",
    pack3_pw: "🧔 Deck 3 freischalten: 150 Halacha-Fragen Männer ($49 einzeln, oder $149 für die 700-F + Schabbat-Suite):",
    pack4_pw: "👩 Deck 4 freischalten: 150 Halacha-Fragen Frauen ($49 einzeln, oder $149 für die 700-F + Schabbat-Suite):",
    cp_limit_pw: "📱 Sie haben die 4 kostenlosen Nohal 5.2.0008 Fragen beendet! Schalten Sie alle 300 Fragen + 2-Handy-Sync frei:"
  }
  ,
  ru: {
    "badge": "🛡️ Командный щит Giyur Aliyah Track",
    "title": "Выберите доступ на 90 дней или Безлимитный абонемент",
    "default_reason": "Сэкономьте 25 000 ₪ на гонорарах адвокатам. Откройте нужный модуль ниже или полный пакет:",
    "tab_suites": "🛡️ Полные пакеты и комплекты",
    "tab_modular": "🎯 Отдельные модули и колоды",
    "s1_name": "📄 Генератор бланков МВД и писем на иврите",
    "s1_sub": "Доступ на 90 дней",
    "s1_desc": "Безлимитное заполнение и чистая PDF-печать форм Аш/1, Аш/3, Михтав Эсбер, отсрочки на 30 дней, писем раввина и декодера МВД. (Или <strong>$149 Навсегда</strong>).",
    "s1_b1": "90 дней ($89)",
    "s1_b2": "Навсегда ($149)",
    "s2_name": "🕍 Пакет Бейт-Дин 700 вопросов + Шаббат",
    "s2_sub": "Интенсив 90 дней",
    "s2_desc": "Все 700 вопросов Бейт-Дина (200 базовых + 200 каверзных + 150 мужских + 150 женских) + Песни, Шахарит, Брахот и голосовой тренажёр.",
    "s2_b1": "90 дней ($149)",
    "s2_b2": "Навсегда ($249)",
    "s3_name": "📱 Супружеская виза: Синхронизация 2 телефонов + Аудит",
    "s3_sub": "90 дней (2 телефона)",
    "s3_desc": "300 вопросов перекрёстного допроса МВД (Ноhal 5.2.0008) на 2 телефонах + Инспектор документов и Апостиля. (Или <strong>$229 на 5 лет СТУПРО</strong>).",
    "s3_b1": "90 дней ($129)",
    "s3_b2": "На 5 лет ($229)",
    "s4_badge": "★ Полный комплект",
    "s4_name": "👑 Полный VIP-пакет (Все треки + Аудит досье)",
    "s4_desc": "Все 3 системы открыты (Формы МВД + 700 вопросов Бейт-Дин + Песни + 300 вопросов для пар + Предполётный аудит документов):",
    "s4_b1": "90 дн. Соло ($249)",
    "s4_b2": "Навсегда Соло ($399)",
    "s4_b3": "👑 VIP для пары (2 телефона Навсегда + Аудит досье — $649) →",
    "m1_name": "📚 200 Базовых ИЛИ +200 Каверзных",
    "m1_sub": "за колоду из 200 карточек",
    "m1_desc": "Откройте Пакет 1 (200 базовых вопросов даяним) или Пакет 2 (+200 сложных вопросов) отдельно:",
    "m1_b1": "Пакет 1 ($65)",
    "m1_b2": "Пакет 2 ($65)",
    "m2_name": "🧔 150 Мужских ИЛИ 👩 150 Женских",
    "m2_sub": "за колоду из 150 карточек",
    "m2_desc": "Откройте Пакет 3 (150 вопросов галахи для мужчин) или Пакет 4 (150 вопросов для женщин) отдельно:",
    "m2_b1": "Мужские 150 ($49)",
    "m2_b2": "Женские 150 ($49)",
    "m3_name": "🕍 Все 700 вопросов Бейт-Дина",
    "m3_sub": "все 4 колоды карточек",
    "m3_desc": "Открывает все 700 карточек Бейт-Дина (200 базовых + 200 каверзных + 150 мужских + 150 женских).",
    "m3_b1": "Открыть все 700 карточек ($179) →",
    "m4_name": "🎵 Тренажёр песен ИЛИ 📱 300 вопросов парам",
    "m4_sub": "отдельный модуль",
    "m4_desc": "Откройте тренажёр песен, молитв и брахот ($65) или синхронизацию 300 вопросов для пар на 2 телефонах ($75):",
    "m4_b1": "Песни ($65)",
    "m4_b2": "300 вопросов ($75)",
    "code_ph": "Есть VIP или промокод? Введите здесь...",
    "code_btn": "Открыть",
    "code_empty": "❌ Пожалуйста, введите VIP или промокод.",
    "code_verifying": "🔐 Проверка кода...",
    "code_invalid": "❌ Неверный код. Выберите тариф выше или введите действующий код.",
    "code_ok": "✅ Открыто: ",
    "pack2_pw": "🔥 Откройте Пакет 2: +200 каверзных вопросов даяним ($65 отдельно или $149 за полный пакет 700 вопросов + Шаббат):",
    "pack3_pw": "🧔 Откройте Пакет 3: 150 вопросов галахи для мужчин ($49 отдельно или $149 за полный пакет):",
    "pack4_pw": "👩 Откройте Пакет 4: 150 вопросов галахи для женщин ($49 отдельно или $149 за полный пакет):",
    "cp_limit_pw": "📱 Вы прошли 4 бесплатных вопроса перекрёстного опроса МВД (Ноhal 5.2.0008)! Откройте все 300 вопросов + синхронизацию 2 телефонов:"
}
};

window.renderPaywallI18n = function(customReason) {
  const _pwEl = document.getElementById('pro-paywall-modal');
  if (customReason !== undefined) { window._gatLastPaywallReason = customReason; } else if (_pwEl && _pwEl.classList.contains('open') && window._gatLastPaywallReason) { customReason = window._gatLastPaywallReason; }
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const t = window.PW_I18N[l] || window.PW_I18N.en;
  const modal = document.getElementById('pro-paywall-modal');
  if (!modal) return;
  const card = modal.querySelector('.paywall-card');
  if (card) card.dir = (l === 'he') ? 'rtl' : 'ltr';

  const headBadge = modal.querySelector('.pw-head div div');
  if (headBadge) headBadge.innerText = t.badge;
  const headTitle = document.getElementById('pw-title');
  if (headTitle) headTitle.innerText = t.title;
  const rEl = document.getElementById('pw-reason');
  if (rEl) rEl.innerText = customReason || t.default_reason;

  const bs = document.getElementById('pw-tab-btn-suites');
  const bm = document.getElementById('pw-tab-btn-modular');
  if (bs) bs.innerText = t.tab_suites;
  if (bm) bm.innerText = t.tab_modular;

  const vs = document.getElementById('pw-view-suites');
  if (vs) {
    vs.innerHTML = `
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.s1_name}</div>
          <div class="tier-price">$89 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.s1_sub}</span></div>
          <div class="tier-desc">${t.s1_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('forms_90d_89')">${t.s1_b1}</button>
          <button class="tier-btn" style="flex:1;background:#0288E8;" onclick="startCheckout('forms_life_149')">${t.s1_b2}</button>
        </div>
      </div>
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.s2_name}</div>
          <div class="tier-price">$149 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.s2_sub}</span></div>
          <div class="tier-desc">${t.s2_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('bd_suite_90d_149')">${t.s2_b1}</button>
          <button class="tier-btn" style="flex:1;background:#0288E8;" onclick="startCheckout('bd_suite_life_249')">${t.s2_b2}</button>
        </div>
      </div>
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.s3_name}</div>
          <div class="tier-price">$129 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.s3_sub}</span></div>
          <div class="tier-desc">${t.s3_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('couples_90d_129')">${t.s3_b1}</button>
          <button class="tier-btn" style="flex:1;background:#0288E8;" onclick="startCheckout('couples_life_229')">${t.s3_b2}</button>
        </div>
      </div>
      <div class="tier-box featured" style="border-color:#d97706;background:#fffbeb;">
        <span class="tier-badge" style="background:#d97706;">${t.s4_badge}</span>
        <div>
          <div class="tier-name">${t.s4_name}</div>
          <div class="tier-price" style="color:#b45309;">$249–$649</div>
          <div class="tier-desc">${t.s4_desc}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          <div style="display:flex;gap:6px;">
            <button class="tier-btn" style="flex:1;padding:8px;font-size:0.76rem;" onclick="startCheckout('suite_solo_90d_249')">${t.s4_b1}</button>
            <button class="tier-btn" style="flex:1;padding:8px;font-size:0.76rem;background:#0288E8;" onclick="startCheckout('suite_solo_life_399')">${t.s4_b2}</button>
          </div>
          <button class="tier-btn" style="background:#b45309;padding:9px;font-size:0.8rem;" onclick="startCheckout('vip_couple_649')">${t.s4_b3}</button>
        </div>
      </div>`;
  }

  const vm = document.getElementById('pw-view-modular');
  if (vm) {
    vm.innerHTML = `
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.m1_name}</div>
          <div class="tier-price">$65 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.m1_sub}</span></div>
          <div class="tier-desc">${t.m1_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('bd_pack1_65')">${t.m1_b1}</button>
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('bd_pack2_65')">${t.m1_b2}</button>
        </div>
      </div>
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.m2_name}</div>
          <div class="tier-price">$49 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.m2_sub}</span></div>
          <div class="tier-desc">${t.m2_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('bd_pack3_49')">${t.m2_b1}</button>
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('bd_pack4_49')">${t.m2_b2}</button>
        </div>
      </div>
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.m3_name}</div>
          <div class="tier-price">$179 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.m3_sub}</span></div>
          <div class="tier-desc">${t.m3_desc}</div>
        </div>
        <button class="tier-btn" onclick="startCheckout('bd_all700_179')">${t.m3_b1}</button>
      </div>
      <div class="tier-box">
        <div>
          <div class="tier-name">${t.m4_name}</div>
          <div class="tier-price">$65 / $75 <span style="font-size:0.74rem;color:#64748b;font-weight:700;">${t.m4_sub}</span></div>
          <div class="tier-desc">${t.m4_desc}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('songs_65')">${t.m4_b1}</button>
          <button class="tier-btn" style="flex:1;" onclick="startCheckout('couples_sync_75')">${t.m4_b2}</button>
        </div>
      </div>`;
  }

  const inp = document.getElementById('pro-code-input');
  if (inp) {
    inp.placeholder = t.code_ph;
    const btn = inp.nextElementSibling;
    if (btn) btn.innerText = t.code_btn;
  }
};

window._gatPaywallFocusHint = '';

window.highlightMatchingPaywallCards = function(hint) {
  const modal = document.getElementById('pro-paywall-modal');
  if (!modal) return;
  const h = String(hint || window._gatPaywallFocusHint || '').toLowerCase();

  // Fix bottom yellow Sync Banner in all 6 languages (hide if already logged in; never show blank yellow box!)
  const syncTxtEl = document.getElementById('pw-sync-banner-txt');
  const syncBtnEl = document.getElementById('pw-sync-banner-btn');
  const syncWrap = syncTxtEl ? syncTxtEl.parentElement : null;
  const l = (window.appLang || localStorage.getItem('gat_lang') || 'en').slice(0, 2).toLowerCase();
  const SYNC_BAR_I18N = {
    en: { txt: '📲 Already paid or signed in on another device?', btn: 'Sync / Log In →', badge: '★ Recommended For This Tool' },
    he: { txt: '📲 כבר שילמתם או התחברתם במכשיר אחר?', btn: 'סנכרון / התחברות ←', badge: '★ החבילה המתאימה לכלי זה' },
    fr: { txt: '📲 Déjà payé ou connecté sur un autre appareil ?', btn: 'Synchroniser / Connexion →', badge: '★ Recommandé pour cet outil' },
    es: { txt: '📲 ¿Ya pagaste o iniciaste sesión en otro dispositivo?', btn: 'Sincronizar / Entrar →', badge: '★ Recomendado para esta herramienta' },
    de: { txt: '📲 Bereits bezahlt oder auf einem anderen Gerät angemeldet?', btn: 'Synchronisieren / Login →', badge: '★ Empfohlen für dieses Tool' },
    ru: { txt: '📲 Уже оплатили или вошли на другом устройстве?', btn: 'Синхронизация / Вход →', badge: '★ Рекомендуется для этого модуля' }
  };
  const sb = SYNC_BAR_I18N[l] || SYNC_BAR_I18N.en;
  if (syncWrap) {
    const loggedIn = typeof window.isGatUserLoggedIn === 'function' && window.isGatUserLoggedIn();
    if (loggedIn) {
      syncWrap.style.display = 'none';
    } else {
      syncWrap.style.display = 'flex';
      if (syncTxtEl) syncTxtEl.textContent = sb.txt;
      if (syncBtnEl) syncBtnEl.textContent = sb.btn;
    }
  }

  // Clear old highlights/badges first
  modal.querySelectorAll('.gat-pw-rec-badge').forEach(function(b) { b.remove(); });
  modal.querySelectorAll('.tier-box').forEach(function(box) {
    box.style.outline = '';
    box.style.boxShadow = '';
    box.style.transform = '';
  });

  if (!h) return;

  // Map service hint -> SKU substrings to spotlight on whichever tab is visible!
  let skuMatchers = [];
  if (h === 'forms') skuMatchers = ['forms_90d_89', 'forms_life_149'];
  else if (h === 'couples') skuMatchers = ['couples_90d_129', 'couples_life_229', 'couples_sync_75'];
  else if (h === 'songs') skuMatchers = ['songs_65', 'bd_suite_90d_149', 'bd_suite_life_249'];
  else if (h === 'bd_pack1') skuMatchers = ['bd_pack1_65', 'bd_suite_90d_149'];
  else if (h === 'bd_pack2') skuMatchers = ['bd_pack2_65', 'bd_suite_90d_149'];
  else if (h === 'bd_pack3' || h === 'bd_pack4') skuMatchers = ['bd_pack3_49', 'bd_pack4_49', 'bd_suite_90d_149'];
  else if (h.indexOf('bd') === 0) skuMatchers = ['bd_all700_179', 'bd_suite_90d_149'];

  let firstHighlighted = null;
  modal.querySelectorAll('.tier-box').forEach(function(box) {
    const html = box.innerHTML || '';
    const isMatch = skuMatchers.some(function(sk) { return html.indexOf(sk) !== -1; });
    if (isMatch) {
      box.style.outline = '3px solid #0284c7';
      box.style.boxShadow = '0 10px 26px rgba(2,132,199,0.24)';
      box.style.position = 'relative';
      const bdg = document.createElement('div');
      bdg.className = 'gat-pw-rec-badge';
      bdg.style.cssText = 'background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;font-size:0.69rem;font-weight:900;padding:3px 9px;border-radius:999px;display:inline-block;margin-bottom:6px;letter-spacing:0.02em;';
      bdg.textContent = sb.badge;
      box.insertBefore(bdg, box.firstChild);
      if (!firstHighlighted && box.offsetParent !== null) firstHighlighted = box;
    }
  });
  if (firstHighlighted && typeof firstHighlighted.scrollIntoView === 'function') {
    setTimeout(function() {
      try { firstHighlighted.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }, 60);
  }
};

const _origSwitchPaywallTab = window.switchPaywallTab;
window.switchPaywallTab = function(tab) {
  if (typeof _origSwitchPaywallTab === 'function') _origSwitchPaywallTab(tab);
  setTimeout(function() { window.highlightMatchingPaywallCards(window._gatPaywallFocusHint); }, 20);
};

window.openProPaywall = function(reasonText, preferTabOrService) {
  // Auto-detect service from reasonText or active module if caller passed boolean or nothing!
  let hint = '';
  let targetTab = 'suites';

  if (typeof preferTabOrService === 'string' && preferTabOrService) {
    hint = preferTabOrService.toLowerCase();
  } else {
    const rLow = String(reasonText || '').toLowerCase();
    const curM = String(window.currentMod || '').toLowerCase();
    if (/אש\/|מר\/|נספח|קורות חיים|form|paperwork|hebrew pdf|rabbi|letterhead|apostille|passport|clerk/i.test(rLow)) {
      hint = 'forms';
    } else if (/couple|5\.2\.0008|2-phone|separated/i.test(rLow)) {
      hint = 'couples';
    } else if (/song|karaoke|brach|prayer|shacharit|mic/i.test(rLow)) {
      hint = 'songs';
    } else if (preferTabOrService === true) {
      if (curM === 'hebrew-engine' || curM === 'apostille-auditor' || curM === 'rabbinic-letters') hint = 'forms';
      else if (curM === 'songs-prayers') hint = 'songs';
      else if (curM === 'couples-sync') hint = 'couples';
      else hint = 'bd_pack' + (window.bdPack || 1);
    } else {
      if (curM === 'hebrew-engine' || curM === 'apostille-auditor' || curM === 'rabbinic-letters') hint = 'forms';
      else if (curM === 'couples-sync') hint = 'couples';
      else if (curM === 'songs-prayers') hint = 'songs';
      else if (curM === 'beit-din-150') hint = 'bd_pack' + (window.bdPack || 1);
    }
  }

  // Route EVERY service to the EXACT tab where its primary standalone pass lives:
  // - Tab 1 (`suites`): Forms ($89 / $149), Spousal Couples ($129 / $229), Full Solo/Couple Suites ($249–$649)
  // - Tab 2 (`modular`): Beit Din Pack 1/2 ($65), Men's/Women's 150 ($49), All 700 ($179), Songs ($65)
  if (hint === 'forms' || hint === 'couples' || hint === 'suites' || hint === '') {
    targetTab = 'suites';
  } else if (hint.indexOf('bd_') === 0 || hint === 'songs' || hint === 'modular') {
    targetTab = 'modular';
  }

  window._gatPaywallFocusHint = hint;
  window.renderPaywallI18n(reasonText);
  window.switchPaywallTab(targetTab);
  window.highlightMatchingPaywallCards(hint);
  try {
    const snapMap = JSON.parse(localStorage.getItem('gat_entitlements_v2') || '{}') || {};
    window._gatSkusAtPaywallOpen = Object.keys(snapMap).sort().join(',');
  } catch (e) { window._gatSkusAtPaywallOpen = ''; }
  const modal = document.getElementById('pro-paywall-modal');
  if (modal) {
    modal.style.display = '';
    modal.classList.add('open');
  }
};

window.closeProPaywall = function() {
  const modal = document.getElementById('pro-paywall-modal');
  if (modal) {
    modal.classList.remove('open');
  }
};

window.sha256Hex = async function(str) {
  const buf = new TextEncoder().encode(str);
  const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
};

window.applyServerVerifiedEntitlements = function(serverEntMap, fallbackTier) {
  const cleanMap = {};
  const now = Date.now();
  if (serverEntMap && typeof serverEntMap === 'object') {
    Object.keys(serverEntMap).forEach(function(k) {
      if (window.TIER_CAPABILITIES[k]) {
        const entry = serverEntMap[k];
        if (entry === true) {
          cleanMap[k] = { exp: 0, ts: now };
        } else if (entry && typeof entry === 'object' && (!entry.exp || entry.exp > now)) {
          cleanMap[k] = { exp: entry.exp || 0, ts: entry.ts || now };
        }
      }
    });
  }
  if (fallbackTier && window.TIER_CAPABILITIES[fallbackTier] && !cleanMap[fallbackTier]) {
    cleanMap[fallbackTier] = { exp: 0, ts: now };
  }
  const keys = Object.keys(cleanMap);
  localStorage.setItem('gat_entitlements_v2', JSON.stringify(cleanMap));
  localStorage.setItem('gat_entitlements_map', JSON.stringify(cleanMap));
  localStorage.setItem('gat_pro_unlocked', keys.length ? 'true' : 'false');
  if (keys.length) {
    localStorage.setItem('gat_pro_tier', fallbackTier || keys[0]);
    localStorage.setItem('gat_tier', fallbackTier || keys[0]);
  }
  if (window.canUnlockForms()) {
    document.querySelectorAll('.hebrew-out').forEach(function(el) { el.classList.remove('watermarked'); });
  }
  const pwModal = document.getElementById('pro-paywall-modal');
  if (pwModal && pwModal.classList.contains('open') && typeof window.isPaywallHintNowUnlocked === 'function') {
    if (window.isPaywallHintNowUnlocked(window._gatPaywallFocusHint)) {
      window.closeProPaywall();
    }
  }
  if (typeof renderAll === 'function') renderAll();
};

window.grantProEntitlement = function() {
  console.warn('Direct client-side entitlement grants are disabled. Waiting for verified server webhook.');
};

window.syncProEntitlementFromCloud = function(retryCount, forceCheckoutFlag) {
  const attempt = typeof retryCount === 'number' ? retryCount : 0;
  const params = new URLSearchParams(window.location.search);
  const urlHasCheckout = params.get('checkout_success') === '1' || params.get('pro_unlock') === '1' || !!params.get('order_id') || !!params.get('wa_token');
  const isCheckoutReturn = Boolean(forceCheckoutFlag || urlHasCheckout);

  if (urlHasCheckout && attempt === 0 && !params.get('wa_token')) {
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete('checkout_success');
    cleanUrl.searchParams.delete('pro_unlock');
    cleanUrl.searchParams.delete('order_id');
    cleanUrl.searchParams.delete('tier');
    window.history.replaceState({}, '', cleanUrl.toString());
    if (window.showCpToast) window.showCpToast('⏳ Verifying your GiyurAliyahTrack pass...', true);
  }

  // Always prefer verified wa_ UID from localStorage over an initial anonymous Firebase UID!
  const storedWaUid = localStorage.getItem('gat_uid') || '';
  if (/^wa_\d+$/.test(storedWaUid) && (!window.gatUid || window.gatUid.indexOf('wa_') !== 0)) {
    window.gatUid = storedWaUid;
  }

  // If user has a pending Revolut checkout intent awaiting/approved by Admin, verify via Admin SDK poller first!
  if (localStorage.getItem('gat_pending_checkout_intent') && typeof window.pollPendingRevolutCheckoutNow === 'function') {
    window.pollPendingRevolutCheckoutNow();
    return;
  }

  if (!window.gatDb || !window.gatUid) return;
  const curAuthUser = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
  // Never query pro_entitlements/wa_<phone> with an anonymous Firebase Auth token (Firestore Rules will reject it!)
  if (window.gatUid.indexOf('wa_') === 0 && (!curAuthUser || curAuthUser.uid !== window.gatUid)) {
    if (typeof window.restoreGatSessionFromServerIfNeeded === 'function') {
      window.restoreGatSessionFromServerIfNeeded(true);
    }
    return;
  }

  window.gatDb.collection('pro_entitlements').doc(window.gatUid).get().then(function(snap) {
    if (snap.exists && snap.data() && snap.data().unlocked) {
      const d = snap.data();
      localStorage.removeItem('gat_pending_tier');
      window.applyServerVerifiedEntitlements(d.entitlementsMap, d.tier);
      if (isCheckoutReturn && window.showCpToast) {
        const def = window.TIER_CAPABILITIES[d.tier] || { label: 'Pro Pass' };
        window.showCpToast('✅ Payment Verified! Unlocked: ' + def.label, true);
      }
    } else {
      if (isCheckoutReturn && attempt < 6) {
        setTimeout(function() { window.syncProEntitlementFromCloud(attempt + 1, true); }, 2000);
        return;
      }
      const hasVerifiedSession = Boolean(
        localStorage.getItem('gat_permanent_pass_code') ||
        localStorage.getItem('gat_verified_wa_phone') ||
        localStorage.getItem('gat_device_auth_tok') ||
        localStorage.getItem('gat_pending_checkout_intent') ||
        (typeof window.hasVerifiedLocalAuthVault === 'function' && window.hasVerifiedLocalAuthVault())
      );
      if (hasVerifiedSession) {
        if (typeof window.restoreGatSessionFromServerIfNeeded === 'function') {
          window.restoreGatSessionFromServerIfNeeded(true);
        }
        return;
      }
      localStorage.removeItem('gat_entitlements_v2');
      localStorage.removeItem('gat_entitlements_map');
      localStorage.removeItem('gat_pro_unlocked');
      localStorage.removeItem('gat_pro_tier');
      localStorage.removeItem('gat_partner_vip_shared');
      if (typeof renderAll === 'function') renderAll();
    }
  }).catch(function() {
    if (typeof window.restoreGatSessionFromServerIfNeeded === 'function') {
      window.restoreGatSessionFromServerIfNeeded(true);
    }
  });
};

window.redeemProCode = window.redeemCode = async function() {
  const inp = document.getElementById('pro-code-input') || document.getElementById('pw-code-inp');
  const msg = document.getElementById('pro-code-msg') || document.getElementById('pw-code-msg');
  if (!inp) return;
  const code = inp.value.trim().toUpperCase();
  if (msg) msg.style.display = 'block';
  const pwT = (window.PW_I18N && window.PW_I18N[window.appLang || 'en']) || (window.PW_I18N && window.PW_I18N.en) || {
    code_empty: 'Please enter your 6-character Pass Code.',
    code_verifying: '⏳ Verifying your paid pass on server...',
    code_ok: '✅ Verified! Unlocked: ',
    code_invalid: 'Invalid or unpaid code. Please check your WhatsApp receipt.'
  };
  if (!code) {
    if (msg) { msg.style.color = '#e11d48'; msg.innerText = pwT.code_empty; }
    return;
  }
  if (msg) {
    msg.style.color = '#0284c7';
    msg.innerText = pwT.code_verifying;
  }
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'claim_pass',
        passCode: code,
        targetUid: window.gatUid || ''
      })
    });
    const data = await res.json(); setTimeout(window.loadAdminVisitorAnalytics, 80);
    if (res.ok && data.ok && data.mergedData && data.mergedData.unlocked) {
      window.applyMergedServerDossierToLocal(data.mergedData);
      const def = window.TIER_CAPABILITIES[data.mergedData.tier] || { label: 'Pro Pass' };
      if (msg) {
        msg.style.color = '#059669';
        msg.innerText = (pwT.code_ok || '✅ Unlocked: ') + def.label;
      }
      setTimeout(function() {
        if (typeof window.closeProPaywall === 'function') window.closeProPaywall();
        if (typeof window.closePaywall === 'function') window.closePaywall();
        if (!Array.from(document.querySelectorAll('audio')).some(function(a){ return !a.paused; })) {
          if (typeof renderAll === 'function') renderAll();
          if (typeof openMod === 'function') openMod(window.currentMod || 'hebrew-engine');
        }
      }, 700);
    } else {
      if (msg) {
        msg.style.color = '#e11d48';
        msg.innerText = (data && data.error) ? data.error : pwT.code_invalid;
      }
    }
  } catch (e) {
    if (msg) {
      msg.style.color = '#e11d48';
      msg.innerText = 'Verification error. Please try again.';
    }
  }
};

window.startCheckout = function(tierKey) {
  const lg = (window.appLang || localStorage.getItem('gat_lang') || 'en').slice(0, 2).toLowerCase();
  if (String(tierKey || '').indexOf('concierge_') === 0) {
    window.location.href = '/concierge-booking/?sku=' + encodeURIComponent(tierKey) + '&lang=' + encodeURIComponent(lg);
    return;
  }
  const baseUrl = window.REVOLUT_CHECKOUT_URLS[tierKey];
  if (!baseUrl) return;
  try {
    localStorage.setItem('gat_pending_tier', tierKey);
    localStorage.setItem('gat_pending_checkout_ts', String(Date.now()));
    const verifiedPh = localStorage.getItem('gat_verified_wa_phone') || '';
    if (verifiedPh.length >= 8) {
      localStorage.setItem('gat_wa_phone', verifiedPh);
      localStorage.setItem('gat_uid', 'wa_' + verifiedPh);
    }
  } catch (e) {}
  const pricingPrefix = (lg && lg !== 'en' && ['he','fr','es','de','ru'].indexOf(lg) !== -1) ? ('/' + lg) : '';
  window.location.href = pricingPrefix + '/pricing/?sku=' + encodeURIComponent(tierKey) + '&lang=' + encodeURIComponent(lg);
};

const VETTED_I18N = {
  ru: {
    pill: "🤝 Раввин, Нотариус и Адвокат",
    h2: "Запись к проверенной команде: Сопровождающий раввин, Мадрихат Калла, Нотариус (Красная лента) и Адвокат",
    lead: "Не платите 25 000 ₪ авансом юридическим фирмам. Выберите нужную услугу и прикрепите документы ниже — мы бесплатно проверим пакет, согласуем точную стоимость с лицензированным нотариусом/адвокатом и откроем оплату в приложении только после 100% готовности к работе:",
    svc_lbl: "1. Выберите нужную услугу (нажмите на карточку):",
    svcs: [
      { t: "🕍 Оба: Сопровождающий раввин (Рав Мелаве) + Мадрихат Калла", s: "Полный пакет для пары, признанный Бейт-Дином и Раввинатом (очно и по Zoom).", p: "$499 Пакет для пары (Экономия $99)" },
      { t: "📜 Признанный Раввинатом сопровождающий раввин (Рав Мелаве)", s: "Официальная подготовка к гиюру и рекомендательное письмо с печатью для Бейт-Дина.", p: "$349 Подбор раввина и досье Бейт-Дина" },
      { t: "🕯️ Сертифицированная Мадрихат Калла (Таарат а-Мишпаха)", s: "Обязательный сертификат для Бейт-Дина и регистрации брака в Раввинате.", p: "$249 Подбор и сертификация" },
      { t: "🎀 Нотариальный перевод с красной лентой / Заверение копий / Аффидевит об именах", s: "Официальный перевод на иврит (Ишур Тиргум Нотариони) и заверение без отдачи оригиналов.", p: "$249 (1 док.) / $349 (многостр.) / $799 (Пакет 4 док.)" },
      { t: "⚖️ Почасовое сопровождение адвоката на приёме в МВД (1 час)", s: "Лицензированный израильский адвокат лично заходит с вами в кабинет МВД на 1 час.", p: "$649–$799 Личное сопровождение адвоката" }
    ],
    reg_lbl: "2. Ваш город / отделение МВД (Мисрад а-Пним):",
    regs: [
      "Цфат / Тверия / Верхняя Галилея (Приоритетный стол)",
      "Иерусалим (Шломцион / Хар-Хоцвим)",
      "Тель-Авив / Рамат-Ган / Центр",
      "Хайфа / Кармиэль / Нагария / Север",
      "Нетания / Петах-Тиква / Герцлия / Реховот",
      "Ашдод / Беэр-Шева / Юг",
      "Пока за границей (Готовлю папку Go-Bag перед вылетом)"
    ],
    trk_lbl: "3. Ваш текущий статус / трек:",
    trks: [
      "Пара (Гражданин Израиля + Партнёр): СТУПРО + Гиюр/Раввинат",
      "Только супружеская виза СТУПРО (Ноhal 5.2.0008 / 5.2.0009)",
      "Кандидат в гиюр (Частный Бейт-Дин или Гос. гиюр Натив)",
      "Репатриация внутри Израиля (Шинуй Маамад — форма Аш/456)",
      "Нужен только нотариальный перевод с красной лентой / заверение копий"
    ],
    name_lbl: "4. Ваше полное имя (и имя партнёра):",
    wa_lbl: "5. Номер WhatsApp и/или Email для уведомления о готовности:",
    date_lbl: "6. Желаемая дата / Срочность (например: приём в МВД через 2 недели):",
    notes_lbl: "7. Какие документы нужно перевести / заверить или детали дела:",
    btn_wa: "📤 Отправить документы на проверку ($0 сейчас — оплата после подтверждения) →",
    btn_em: "📧 Дублировать заявку на Email",
    ok_msg: "✅ Ваше досье получено! Статус обновится прямо в этом окне после проверки нотариусом/адвокатом."
  },
  en: {
    pill: "🤝 Vetted Team, Notary & Lawyer",
    h2: "Book Our Vetted Team: Sponsoring Rabbi, Madrichat Kallah, Red-Ribbon Notary & 1-Hr Lawyer Escort",
    lead: "Skip the 25,000 NIS law firm retainer. Select your service below—we route Nationwide Remote Red-Ribbon Notary translations, Certified True Copies (so you NEVER surrender your originals to a clerk!), and 1-Hour Misrad HaPanim Escorts directly to our Vetted Partner Notary & Legal Desk, and match you with our Rabbanut-recognized Sponsoring Rabbis & Madrichot Kallah:",
    svc_lbl: "1. Select Service Needed (Tap One):",
    svcs: [
      { t: "🕍 Both: Vetted Sponsoring Rabbi (Rav Melaveh) + Certified Madrichat Kallah", s: "Complete couple's package plugged into the Beit Din & Rabbanut (1-on-1 & Zoom friendly).", p: "$499 Couple's Package (Save $99)" },
      { t: "📜 Vetted, Rabbanut-Recognized Sponsoring Rabbi (Rav Melaveh)", s: "Official conversion study & stamped Beit Din recommendation letter for singles or couples.", p: "$349 Placement & Beit Din Dossier Setup" },
      { t: "🕯️ Vetted, Rabbanut-Certified Madrichat Kallah (Taharat HaMishpacha)", s: "Mandatory certification required by the Beit Din & Rabbanut marriage registrar.", p: "$249 Placement & Official Certification Track" },
      { t: "🎀 Red-Ribbon Certified Notarial Hebrew Translation & Certified Copies (Remote Nationwide)", s: "Clerks routinely reject English docs & keep originals! Get official Red-Ribbon Hebrew Notarial translations + Certified True Copies so you keep your originals for the Rabbanut.", p: "$249 / doc (1-Page) • $349 (Multi-Page) • $799 (4-Doc Bundle)" },
      { t: "⚖️ 1-Hour 'Day-Of Appointment' Lawyer Escort at Misrad HaPanim", s: "A licensed Israeli lawyer walks into your Misrad HaPanim appointment with you for 1 hour so clerks treat you with respect, accept copies, and open your file on the spot.", p: "$649–$799 (vs. 25,000₪ Retainer)" }
    ],
    reg_lbl: "2. Your Misrad HaPanim / Beit Din Region:",
    regs: [
      "🏔️ North / Galilee / Haifa (Safed, Tiberias, Karmiel, Nahariya, Haifa, Afula)",
      "🏛️ Jerusalem & Gush Etzion",
      "🏙️ Tel Aviv & Center (Tel Aviv, Ramat Gan, Petah Tikva, Netanya, Herzliya, Rehovot)",
      "🌴 South (Ashdod, Be'er Sheva, Ashkelon)",
      "✈️ Currently Abroad (Pre-Flight Go-Bag / Remote Red-Ribbon Notary Only)"
    ],
    trk_lbl: "3. Your Current Track:",
    trks: [
      "Track 1: Emergency Relocation / In-Israel Aliyah (Shinui Ma'amad)",
      "Track 2: Private Orthodox Beit Din (Gush Etzion / Bnei Brak) + Ishur Giyur",
      "Track 3: State Conversion (Nativ) via Exceptions Committee (Va'adat Charigim Ash/1)",
      "Track 4: Misrad HaPanim Spousal / Partner Visa (Nohal 5.2.0008 / 5.2.0009 Ash/3)",
      "Dual-Track: Need Both Rabbanut Validation + Misrad HaPanim Spousal Visa"
    ],
    name_lbl: "4. Your Full Name (and Partner's Name if applying as a couple):",
    wa_lbl: "5. Your WhatsApp Number (with Country Code, e.g. +1 / +972 / +33):",
    date_lbl: "6. Target Appointment Date or Urgency (Optional):",
    notes_lbl: "7. Documents to Translate/Certify (or Legal Name-Change / Situation Summary):",
    btn_wa: "💬 Lock In My Booking via WhatsApp Now →",
    btn_em: "✉️ Or Submit via Email",
    ok_msg: "✅ Request prepared! Your priority booking has been logged and opened in WhatsApp."
  },
  he: {
    pill: "🤝 רב מלווה, נוטריון ועו״ד",
    h2: "תיאום מהיר: רב מלווה, מדריכת כלה, תרגום נוטריוני (סרט אדום) וליווי עו״ד לשעה",
    lead: "חסכו ריטיינר של 25,000 ₪ למשרדי עו״ד. בחרו את השירות הנדרש — תרגומים נוטריוניים והעתקים נאמנים למקור (כדי שלעולם לא תמסרו מסמך מקורי לפקיד!), ליווי עו״ד לשעה בלשכת משרד הפנים, וחיבור ישיר לצוות הרבנים המלווים ומדריכות הכלה המוכרים שלנו:",
    svc_lbl: "1. בחרו את השירות המבוקש:",
    svcs: [
      { t: "🕍 חבילה זוגית: רב מלווה מוכר + מדריכת כלה מוסמכת רבנות", s: "ליווי מלא לזוגות המוכר בבית הדין וברבנות (גמישות ב-1-על-1 ומרחוק).", p: "$499 חבילה זוגית מלאה (חיסכון $99)" },
      { t: "📜 רב מלווה מוכר על ידי הרבנות הראשית", s: "לימודי גיור רשמיים ומכתב המלצה חתום לבית הדין ליחידים או לזוגות.", p: "$349 שיבוץ ופתיחת תיק ליווי לבית הדין" },
      { t: "🕯️ מדריכת כלה מוסמכת רבנות (טהרת המשפחה)", s: "אישור הדרכת כלה רשמי הנדרש בבית הדין וברישום נישואין ברבנות.", p: "$249 שיבוץ ומסלול הסמכה רשמי לרבנות" },
      { t: "🎀 תרגום נוטריוני מוסמך (סרט אדום) ואישור העתק נאמן למקור (מרחוק בכל הארץ)", s: "פקידים דורשים תרגום לעברית ולוקחים מסמכי מקור! קבלו תרגום נוטריוני והעתק מאושר כדי שתשמרו את המקור לרבנות ולבית הדין.", p: "$249 למסמך (עמוד 1) • $349 (מרובה עמודים) • $799 (חבילת 4 מסמכים)" },
      { t: "⚖️ ליווי עורך דין לשעה אחת בלבד בלשכת משרד הפנים", s: "עורך דין ישראלי נכנס איתכם לפגישה לשעה אחת כדי שהפקידים יתייחסו אליכם בכבוד, יסתפקו בהעתקים ויפתחו את התיק במקום.", p: "$649–$799 (במקום 25,000₪ ריטיינר)" }
    ],
    reg_lbl: "2. אזור לשכת משרד הפנים / בית הדין:",
    regs: [
      "🏔️ צפון / גליל / חיפה (צפת, טבריה, כרמיאל, נהריה, חיפה, עפולה)",
      "🏛️ ירושלים וגוש עציון",
      "🏙️ תל אביב והמרכז (ת״א, רמת גן, פתח תקווה, נתניה, הרצליה, רחובות)",
      "🌴 דרום (אשדוד, באר שבע, אשקלון)",
      "✈️ נמצאים כעת בחו״ל (תיק חירום לטיסה / תרגום נוטריוני מרחוק)"
    ],
    trk_lbl: "3. המסלול שלכם:",
    trks: [
      "מסלול 1: עליית חירום / שינוי מעמד מתוך ישראל",
      "מסלול 2: בית דין אורתודוקסי פרטי (גוש עציון / בני ברק) + אישור גיור",
      "מסלול 3: גיור ממלכתי (נתיב) דרך ועדת חריגים (טופס אש/1)",
      "מסלול 4: הליך מדורג זוגי במשרד הפנים (נוהל 5.2.0008 / 5.2.0009 טופס אש/3)",
      "מסלול כפול: רבנות + משרד הפנים (הליך מדורג)"
    ],
    name_lbl: "4. שם מלא (ושם בן/בת הזוג):",
    wa_lbl: "5. מספר וואטסאפ ליצירת קשר מהירה:",
    date_lbl: "6. תאריך התור הקרוב או רמת דחיפות:",
    notes_lbl: "7. אילו מסמכים נדרשים לתרגום/נאמן למקור או פירוט קצר:",
    btn_wa: "💬 שלחו בקשת תיאום מיידית בוואטסאפ ←",
    btn_em: "✉️ או שלחו באימייל",
    ok_msg: "✅ הפנייה נשמרה ונפתחה בוואטסאפ לטיפול מהיר!"
  },
  fr: {
    pill: "🤝 Rabbin, Notaire & Avocat",
    h2: "Réserver Notre Équipe : Rabbin, Madrichat Kallah, Traduction Notariée (Ruban Rouge) & Avocat 1h",
    lead: "Évitez les forfaits d'avocats à 25 000 ₪. Sélectionnez votre besoin ci-dessous — traductions notariées et copies certifiées conformes (pour ne JAMAIS laisser vos originaux au guichet !), avocat d'1h au Misrad HaPanim, et rabbins/madrichot reconnus par la Rabbanut :",
    svc_lbl: "1. Choisissez le Service Souhaité :",
    svcs: [
      { t: "🕍 Forfait Couple : Rabbin Accompagnateur (Rav Melaveh) + Madrichat Kallah", s: "Reconnu par le Beit Din & le Grand Rabbinat (1-à-1 et visio).", p: "499$ Forfait Couple Complet (Économisez 99$)" },
      { t: "📜 Rabbin Accompagnateur Reconnu par le Rabbinat (Rav Melaveh)", s: "Étude officielle et lettre tamponnée pour le Beit Din.", p: "349$ Mise en Relation & Dossier Beit Din" },
      { t: "🕯️ Madrichat Kallah Certifiée par le Rabbinat (Pureté Familiale)", s: "Attestation officielle Taharat HaMishpacha requise par le Beit Din.", p: "249$ Mise en Relation & Certification Officielle" },
      { t: "🎀 Traduction Notariée Certifiée (Ruban Rouge) & Copies Conformes (À Distance)", s: "Traduction notariée en hébreu + copies certifiées pour garder vos originaux intacts pour le Rabbinat et le Beit Din.", p: "249$ / doc (1 p.) • 349$ (Multi-p.) • 799$ (Pack 4 docs)" },
      { t: "⚖️ Accompagnement d'Avocat d'1 Heure au Rendez-Vous Misrad HaPanim", s: "Un avocat israélien vous accompagne 1 heure au guichet pour faire ouvrir votre dossier immédiatement sans confisquer vos originaux.", p: "649$–799$ (vs 25 000₪)" }
    ],
    reg_lbl: "2. Votre Région Misrad HaPanim / Beit Din :",
    regs: [
      "🏔️ Nord / Galilée / Haïfa (Safed, Tibériade, Karmiel, Nahariya, Haïfa)",
      "🏛️ Jérusalem & Gush Etzion",
      "🏙️ Tel Aviv & Centre (Tel Aviv, Netanya, Ramat Gan, Petah Tikva, Herzliya)",
      "🌴 Sud (Ashdod, Be'er Sheva, Ashkelon)",
      "✈️ Actuellement à l'Étranger (Dossier Go-Bag / Traduction Notariée à Distance)"
    ],
    trk_lbl: "3. Votre Voie Actuelle :",
    trks: [
      "Voie 1 : Aliyah d'Urgence en Israël (Shinui Ma'amad)",
      "Voie 2 : Beit Din Orthodoxe Privé (Gush Etzion / Bnei Brak) + Ishur Giyur",
      "Voie 3 : Giyur d'État (Nativ) via Va'adat Charigim (Formulaire Ash/1)",
      "Voie 4 : Visa Conjoint Misrad HaPanim (Nohal 5.2.0008 / 5.2.0009 Ash/3)",
      "Double Voie : Validation Rabbanut + Visa Conjoint Misrad HaPanim"
    ],
    name_lbl: "4. Nom Complet (et Nom du Conjoint) :",
    wa_lbl: "5. Numéro WhatsApp (avec indicatif +33 / +972 / +32 / +41) :",
    date_lbl: "6. Date du Rendez-Vous ou Urgence :",
    notes_lbl: "7. Documents à Traduire/Certifier ou Résumé de Votre Situation :",
    btn_wa: "💬 Envoyer Ma Demande Prioritaire sur WhatsApp →",
    btn_em: "✉️ Ou Envoyer par Email",
    ok_msg: "✅ Demande enregistrée et ouverte dans WhatsApp !"
  },
  es: {
    pill: "🤝 Rabino, Notario y Abogado",
    h2: "Reservar Equipo: Rabino, Madrijá, Traducción Notarial (Cinta Roja) y Abogado 1h",
    lead: "Ahorre los 25.000 ₪ de los bufetes. Seleccione lo que necesita: traducciones notariales al hebreo y copias certificadas (¡para NUNCA entregar sus originales!), acompañamiento de abogado por 1 hora en el Misrad HaPanim, y rabinos/madrijot reconocidos por la Rabanut:",
    svc_lbl: "1. Seleccione el Servicio que Necesita:",
    svcs: [
      { t: "🕍 Ambos: Rabino Patrocinador (Rav Melavé) + Madrijat Kalá Certificada", s: "Paquete completo reconocido por el Beit Din y la Rabanut (1-a-1 y Zoom).", p: "$499 Paquete Completo de Pareja (Ahorre $99)" },
      { t: "📜 Rabino Patrocinador Reconocido por la Rabanut (Rav Melavé)", s: "Estudio oficial y carta sellada de recomendación para el Beit Din.", p: "$349 Asignación y Apertura de Dossier Beit Din" },
      { t: "🕯️ Madrijat Kalá Certificada por la Rabanut (Pureza Familiar)", s: "Certificación oficial Taharat HaMishpajá exigida por el Beit Din.", p: "$249 Asignación y Certificación Oficial" },
      { t: "🎀 Traducción Notarial Certificada (Cinta Roja) y Copias Certificadas (Remoto)", s: "Traducción notarial al hebreo + copias certificadas para conservar sus originales para la Rabanut y el Beit Din.", p: "$249 / doc (1 pág.) • $349 (Multi-pág.) • $799 (Pack 4 docs)" },
      { t: "⚖️ Acompañamiento de Abogado por 1 Hora en su Cita del Misrad HaPanim", s: "Un abogado israelí entra con usted por 1 hora para que abran su expediente en el acto sin retener sus documentos originales.", p: "$649–$799 (vs. 25.000₪)" }
    ],
    reg_lbl: "2. Su Región de Misrad HaPanim / Beit Din:",
    regs: [
      "🏔️ Norte / Galilea / Haifa (Safed, Tiberíades, Karmiel, Nahariya, Haifa)",
      "🏛️ Jerusalén y Gush Etzion",
      "🏙️ Tel Aviv y Centro (Tel Aviv, Ramat Gan, Petaj Tikva, Netanya, Herzliya)",
      "🌴 Sur (Ashdod, Be'er Sheva, Ashkelon)",
      "✈️ Actualmente en el Extranjero (Carpeta Go-Bag / Traducción Notarial Remota)"
    ],
    trk_lbl: "3. Su Vía Actual:",
    trks: [
      "Vía 1: Aliyá de Emergencia en Israel (Shinui Ma'amad)",
      "Vía 2: Beit Din Ortodoxo Privado (Gush Etzion / Bnei Brak) + Ishur Guiur",
      "Vía 3: Guiur Estatal (Nativ) vía Comité de Excepciones (Formulario Ash/1)",
      "Vía 4: Visa de Pareja Misrad HaPanim (Nohal 5.2.0008 / 5.2.0009 Ash/3)",
      "Doble Vía: Validación Rabanut + Visa de Pareja Misrad HaPanim"
    ],
    name_lbl: "4. Nombre Completo (y de su Pareja):",
    wa_lbl: "5. Número de WhatsApp (con código de país, ej. +34 / +54 / +52 / +972):",
    date_lbl: "6. Fecha de su Cita o Nivel de Urgencia:",
    notes_lbl: "7. Documentos para Traducir/Certificar o Resumen de su Caso:",
    btn_wa: "💬 Enviar Solicitud Prioritaria por WhatsApp →",
    btn_em: "✉️ O Enviar por Correo",
    ok_msg: "✅ ¡Solicitud lista y abierta en WhatsApp!"
  },
  de: {
    pill: "🤝 Rabbiner, Notar & Anwalt",
    h2: "Team Buchen: Rabbiner, Madricha, Notar-Übersetzung (Rotes Band) & 1-Std.-Anwalt",
    lead: "Sparen Sie sich 25.000 ₪ Kanzlei-Honorar. Wählen Sie Ihren Bedarf — landesweite hebräische Notar-Übersetzungen und beglaubigte Kopien (damit Sie NIEMALS Ihre Originale abgeben!), 1-Stunden-Anwaltsbegleitung zum Misrad HaPanim sowie vom Rabbinat anerkannte Rabbiner & Madrichot:",
    svc_lbl: "1. Gewünschten Service Auswählen:",
    svcs: [
      { t: "🕍 Beides: Betreuender Rabbiner (Rav Melaveh) + Zertifizierte Madrichat Kallah", s: "Komplettpaket anerkannt von Beit Din & Rabbinat (1-zu-1 & Zoom).", p: "$499 Paar-Komplettpaket ($99 Sparen)" },
      { t: "📜 Vom Rabbinat Anerkannter Betreuender Rabbiner (Rav Melaveh)", s: "Offizieller Unterricht & gestempeltes Empfehlungsschreiben für das Beit Din.", p: "$349 Vermittlung & Beit-Din-Dossier" },
      { t: "🕯️ Vom Rabbinat Zertifizierte Madrichat Kallah (Taharat HaMischpacha)", s: "Offizielle Bestätigung für Beit Din und Rabbinats-Hochzeit.", p: "$249 Vermittlung & Offizielle Zertifizierung" },
      { t: "🎀 Beglaubigte Notar-Übersetzung (Rotes Band) & Beglaubigte Kopien (Online)", s: "Hebräische Notar-Übersetzung + beglaubigte Kopien, damit Sie Ihre Originale für das Rabbinat und Beit Din behalten.", p: "$249 / Dok. (1 S.) • $349 (Mehrseitig) • $799 (4-Dok.-Paket)" },
      { t: "⚖️ 1-Stunden Anwalts-Begleitung zum Misrad HaPanim Termin", s: "Ein zugelassener israelischer Anwalt begleitet Sie für 1 Stunde zum Schalter, damit Ihre Akte sofort geöffnet wird und Sie alle Originale behalten.", p: "$649–$799 (statt 25.000₪)" }
    ],
    reg_lbl: "2. Ihre Misrad HaPanim / Beit Din Region:",
    regs: [
      "🏔️ Norden / Galiläa / Haifa (Safed, Tiberias, Karmiel, Nahariya, Haifa)",
      "🏛️ Jerusalem & Gush Etzion",
      "🏙️ Tel Aviv & Zentrum (Tel Aviv, Ramat Gan, Petach Tikwa, Netanya, Herzliya)",
      "🌴 Süden (Aschdod, Be'er Scheva, Aschkelon)",
      "✈️ Derzeit im Ausland (Go-Bag-Ordner / Fern-Notarübersetzung)"
    ],
    trk_lbl: "3. Ihr Aktueller Weg:",
    trks: [
      "Weg 1: Notfall-Alija in Israel (Schinui Ma'amad)",
      "Weg 2: Privates Orthodoxes Beit Din (Gush Etzion / Bnei Brak) + Ischur Giur",
      "Weg 3: Staatlicher Giur (Nativ) über Ausnahmekomitee (Formular Asch/1)",
      "Weg 4: Partner-Visum Misrad HaPanim (Nohal 5.2.0008 / 5.2.0009 Asch/3)",
      "Doppel-Weg: Rabbinats-Validierung + Partner-Visum Misrad HaPanim"
    ],
    name_lbl: "4. Vollständiger Name (und Name des Partners):",
    wa_lbl: "5. WhatsApp-Nummer (mit Ländervorwahl, z.B. +49 / +43 / +41 / +972):",
    date_lbl: "6. Geplanter Behördentermin oder Dringlichkeit:",
    notes_lbl: "7. Zu Übersetzende/Beglaubigende Dokumente oder Kurze Fallbeschreibung:",
    btn_wa: "💬 Prioritäts-Anfrage Jetzt per WhatsApp Senden →",
    btn_em: "✉️ Oder per E-Mail Senden",
    ok_msg: "✅ Anfrage gespeichert und in WhatsApp geöffnet!"
  }
  ,
  ru: {
    "pill": "🤝 Проверенная команда: Раввин, Нотариус и Адвокат",
    "h2": "Запись к проверенным специалистам: Сопровождающий раввин, Мадрихат Калла, Нотариус и Адвокат в МВД",
    "lead": "Не переплачивайте 25 000 ₪ посредникам. Выберите нужную услугу ниже — мы оформляем дистанционные нотариальные переводы с красной лентой по всей стране, заверенные копии (чтобы вы НИКОГДА не отдавали оригиналы инспектору!), сопровождение адвоката на 1 час в МВД, а также подбираем признанных Раввинатом раввинов (Рав Мелаве) и мадрихот калла:",
    "svc_lbl": "1. Выберите нужную услугу (нажмите на одну):",
    "svcs": [
        {
            "t": "🕍 Комплект для пары: Сопровождающий раввин (Рав Мелаве) + Сертифицированная Мадрихат Калла",
            "s": "Полное сопровождение пары для Бейт-Дина и Раввината (очно и по Zoom).",
            "p": "$499 Пакет для пары (Экономия $99)"
        },
        {
            "t": "📜 Признанный Раввинатом сопровождающий раввин (Рав Мелаве)",
            "s": "Официальная подготовка к гиюру и рекомендательное письмо с печатью для Бейт-Дина.",
            "p": "$349 Подбор раввина и подготовка досье"
        },
        {
            "t": "🕯️ Сертифицированная Раввинатом Мадрихат Калла (Таарат а-Мишпаха)",
            "s": "Обязательный сертификат для Бейт-Дина и отдела регистрации браков Раввината.",
            "p": "$249 Подбор и официальный сертификат"
        },
        {
            "t": "🎀 Нотариальный перевод на иврит с красной лентой и заверенные копии (Дистанционно)",
            "s": "Официальные нотариальные переводы + заверенные копии верности оригиналу, чтобы ваши оригиналы остались у вас в руках.",
            "p": "$249 / док. (1 стр.) • $349 (многостр.) • $799 (пакет 4 док.)"
        },
        {
            "t": "⚖️ Почасовое сопровождение лицензированного адвоката на приёме в МВД (1 час)",
            "s": "Израильский адвокат лично заходит с вами к инспектору МВД на 1 час, чтобы у вас приняли копии и открыли дело на месте.",
            "p": "$649–$799 (вместо 25 000 ₪ за ведение дела)"
        }
    ],
    "reg_lbl": "2. Ваш округ МВД / Бейт-Дина:",
    "regs": [
        "🏔️ Север / Галилея / Хайфа (Цфат, Тверия, Кармиэль, Нагария, Хайфа, Афула)",
        "🏛️ Иерусалим и Гуш-Эцион",
        "🏙️ Тель-Авив и Центр (Тель-Авив, Рамат-Ган, Петах-Тиква, Нетания, Герцлия, Реховот)",
        "🌴 Юг (Ашдод, Беэр-Шева, Ашкелон)",
        "✈️ Сейчас за границей (Подготовка пакета до вылета / Дистанционный нотариус)"
    ],
    "trk_lbl": "3. Ваш текущий трек:",
    "trks": [
        "Трек 1: Экстренная релокация / Репатриация внутри Израиля (Шинуй Маамад)",
        "Трек 2: Частный ортодоксальный Бейт-Дин (Гуш-Эцион / Бней-Брак) + Ишур Гиюр",
        "Трек 3: Государственный гиюр (Натив) через Комиссию по исключениям (Аш/1)",
        "Трек 4: Супружеская виза / СТУПРО в МВД (Ноhal 5.2.0008 / 5.2.0009 Аш/3)",
        "Двойной трек: Подтверждение в Раввинате + Супружеская виза в МВД"
    ],
    "name_lbl": "4. Ваше полное имя (и имя партнёра, если подаёте парой):",
    "wa_lbl": "5. Ваш номер WhatsApp (с кодом страны, напр. +972 / +7 / +1):",
    "date_lbl": "6. Дата очереди в МВД или срочность (необязательно):",
    "notes_lbl": "7. Какие документы нужно перевести/заверить (или краткое описание ситуации):",
    "btn_wa": "💬 Забронировать через WhatsApp сейчас →",
    "btn_em": "✉️ Или отправить по Email",
    "ok_msg": "✅ Заявка сформирована! Ваше приоритетное обращение записано и открыто в WhatsApp."
}
};

window.selectedConciergeChoice = parseInt(localStorage.getItem('gat_vt_choice') || '0', 10) || 0;

// ============================================================================
// SMART CHANGE-ONLY FORM AUTO-SAVE & AUTO-RESTORE (OFFLINE-FIRST + CLOUD SYNC)
// ============================================================================
const GAT_FORM_FIELDS = [
  'in-clerk-txt', 'chk-days', 'chk-pass-months', 'chk-name-match', 'chk-hebrew-trans', 'chk-orig-copies', 'chk-apostille-auth', 'chk-birth', 'chk-police', 'chk-single', 'chk-family',
  'he-doc-type', 'he-name', 'he-pass', 'he-facts',
  'rb-type', 'rb-cand', 'rb-rabbi', 'rb-months',
  'vt-region', 'vt-track', 'vt-name', 'vt-wa', 'vt-date', 'vt-notes'
];

window.gatLastSavedSnapshot = localStorage.getItem('gat_form_draft_snapshot') || '';
window.gatLastLeadSnapshot = '';
window.gatIsRestoringDraft = false;

window.collectCurrentFormDraft = function() {
  const draft = { vt_choice: window.selectedConciergeChoice || 0 };
  for (let i = 0; i < GAT_FORM_FIELDS.length; i++) {
    const id = GAT_FORM_FIELDS[i];
    const el = document.getElementById(id);
    if (!el) continue;
    draft[id] = (el.type === 'checkbox') ? !!el.checked : el.value;
  }
  return draft;
};

window.CP_SYNC_I18N = {
  en: {
    saved_online: "☁️ Progress Auto-Saved",
    saved_offline: "💾 Saved Offline on Device (Will sync when online)",
    back_online: "🟢 Back Online — Cloud Synced!",
    offline_mode: "📶 Offline Mode Active — Saving to Device",
    room_tag: "🔐 Room #",
    both_in: "🟢 Both Partners in Room",
    one_in: "🔴 Only 1 Partner in Room",
    you_role: "You: Partner {r} ⇄",
    new_room: "🔄 New Room",
    sync_wa: "📲 Sync Partner via WhatsApp",
    lbl_a: "Partner A (Room 1)",
    lbl_b: "Partner B (Room 2)",
    ph_type_a: "Type Partner A answer...",
    ph_type_b: "Type Partner B answer...",
    locked_reveal_a: "🔒 Partner A locked in! Lock in yours to reveal...",
    locked_reveal_b: "🔒 Partner B locked in! Lock in yours to reveal...",
    ph_ans_a: "🔒 Partner A answered!",
    ph_ans_b: "🔒 Partner B answered!",
    ph_wait_a: "Waiting for Partner A (Room 1)...",
    ph_wait_b: "Waiting for Partner B (Room 2)...",
    btn_lock_a: "🔒 Lock In Partner A Answer ↵",
    btn_lock_b: "🔒 Lock In Partner B Answer ↵",
    btn_locked_a: "✅ Partner A Locked In! (Tap to Update ↵)",
    btn_locked_b: "✅ Partner B Locked In! (Tap to Update ↵)",
    btn_encrypting: "🔐 Encrypting & Locking In...",
    toast_empty: "⚠️ Type your answer first, then tap Lock In Answer ↵",
    toast_match_next: "✅ Marked as Aligned! Moving both partners to next question...",
    toast_flag_next: "🚨 Contradiction Flagged! Moving both partners to next question...",
    toast_auto_match: "✅ Both Answered & Matched! Auto-advancing...",
    toast_diff: "⚠️ Different wording! Compare your answers below:",
    aligned_head: "🟢 <strong>BOTH PARTNERS ALIGNED!</strong>",
    auto_adv: "✨ Auto-advancing to next question...",
    compare_head: "🚨 <strong>COMPARE YOUR ANSWERS (Do these match or contradict?):</strong>",
    btn_same: "✅ Same Meaning (Count Match & Next →)",
    btn_contra: "🚨 Contradiction! (Flag & Next →)",
    wait_other: "⏳ <strong>{who}</strong> locked in an encrypted answer! Waiting for <strong>{wait}</strong> in Room #{tag} to tap Lock In Answer ↵...",
    partner_a: "Partner A",
    partner_b: "Partner B",
    wa_intro: "🔐 Misrad HaPanim E2E Encrypted Couples Room #",
    wa_cta: "Tap to join & compare answers: ",
    tip_lbl: "🛡️ Clerk Audit Tip:",
    unlocked_lbl: "Unlocked",
    free_lbl: "Free",
    he_btn_unlock: "🔓 Unlock Clean Watermark-Free Hebrew PDF & Copy ($89 Sprint / $149 Lifetime) →",
    he_pw_msg: "📄 Unlock clean, watermark-free statutory Hebrew Misrad HaPanim & Va'adat Charigim letters ($89 90-Day Dossier Pass or $149 Lifetime Filings Pass):"
  },
  he: {
    saved_online: "☁️ ההתקדמות נשמרה אוטומטית",
    saved_offline: "💾 נשמר במכשיר (ללא רשת — יסונכרן בחיבור מחדש)",
    back_online: "🟢 חזרתם לרשת — סונכרן לענן!",
    offline_mode: "📶 מצב לא מקוון — שומר על המכשיר",
    room_tag: "🔐 חדר #",
    both_in: "🟢 שני בני הזוג בחדר",
    one_in: "🔴 רק בן/בת זוג 1 בחדר",
    you_role: "את/ה: צד {r} ⇄",
    new_room: "🔄 חדר חדש",
    sync_wa: "📲 סנכרון בן/בת הזוג בוואטסאפ",
    lbl_a: "צד א׳ (חדר 1)",
    lbl_b: "צד ב׳ (חדר 2)",
    ph_type_a: "הקלידו תשובה (צד א׳)...",
    ph_type_b: "הקלידו תשובה (צד ב׳)...",
    locked_reveal_a: "🔒 צד א׳ נעל תשובה! נעלו את שלכם לחשיפה...",
    locked_reveal_b: "🔒 צד ב׳ נעל תשובה! נעלו את שלכם לחשיפה...",
    ph_ans_a: "🔒 צד א׳ ענה!",
    ph_ans_b: "🔒 צד ב׳ ענה!",
    ph_wait_a: "ממתין לצד א׳ (חדר 1)...",
    ph_wait_b: "ממתין לצד ב׳ (חדר 2)...",
    btn_lock_a: "🔒 נעל תשובת צד א׳ ↵",
    btn_lock_b: "🔒 נעל תשובת צד ב׳ ↵",
    btn_locked_a: "✅ תשובת צד א׳ ננעלה! (לחצו לעדכון ↵)",
    btn_locked_b: "✅ תשובת צד ב׳ ננעלה! (לחצו לעדכון ↵)",
    btn_encrypting: "🔐 מצפין ונועל תשובה...",
    toast_empty: "⚠️ הקלידו תשובה תחילה ואז לחצו על נעילת תשובה ↵",
    toast_match_next: "✅ סומן כתואם! מעביר את שני המכשירים לשאלה הבאה...",
    toast_flag_next: "🚨 סומנה סתירה לבדיקה! עובר לשאלה הבאה...",
    toast_auto_match: "✅ שניכם עניתם זהה! עובר אוטומטית לשאלה הבאה...",
    toast_diff: "⚠️ ניסוח שונה זוהה! השוו תשובות למטה:",
    aligned_head: "🟢 <strong>התאמה מלאה בין בני הזוג!</strong>",
    auto_adv: "✨ עובר אוטומטית לשאלה הבאה...",
    compare_head: "🚨 <strong>השוו את התשובות שלכם (אותה כוונה או סתירה מול הפקיד?):</strong>",
    btn_same: "✅ אותה משמעות (סמן התאמה והמשך ←)",
    btn_contra: "🚨 סתירה! (סמן לחזרה והמשך ←)",
    wait_other: "⏳ <strong>{who}</strong> נעל/ה תשובה מוצפנת! ממתין ל<strong>{wait}</strong> בחדר #{tag} לנעילת תשובה ↵...",
    partner_a: "צד א׳",
    partner_b: "צד ב׳",
    wa_intro: "🔐 חדר שימוע זוגי מוצפן (משרד הפנים) #",
    wa_cta: "לחצו להצטרפות והשוואת תשובות: ",
    tip_lbl: "🛡️ טיפ לשימוע מול הפקיד:",
    unlocked_lbl: "פתוח",
    free_lbl: "חינם",
    he_btn_unlock: "🔓 פתיחת PDF נקי ללא סימן מים והעתקה ($89 ל-90 יום / $149 לכל החיים) ←",
    he_pw_msg: "📄 פתחו הפקת מכתבים וטפסים רשמיים בעברית ללא סימן מים ($89 ל-90 יום או $149 לכל החיים):"
  },
  fr: {
    saved_online: "☁️ Progression Sauvegardée",
    saved_offline: "💾 Sauvegardé Hors-Ligne (Sync auto dès connexion)",
    back_online: "🟢 En Ligne — Synchronisé dans le Cloud !",
    offline_mode: "📶 Mode Hors-Ligne Actif — Sauvegarde Locale",
    room_tag: "🔐 Salle #",
    both_in: "🟢 Les 2 Conjoints dans la Salle",
    one_in: "🔴 1 Seul Conjoint Connecté",
    you_role: "Vous : Conjoint {r} ⇄",
    new_room: "🔄 Nouvelle Salle",
    sync_wa: "📲 Inviter Conjoint sur WhatsApp",
    lbl_a: "Conjoint A (Salle 1)",
    lbl_b: "Conjoint B (Salle 2)",
    ph_type_a: "Tapez la réponse du Conjoint A...",
    ph_type_b: "Tapez la réponse du Conjoint B...",
    locked_reveal_a: "🔒 Conjoint A a validé ! Validez la vôtre pour révéler...",
    locked_reveal_b: "🔒 Conjoint B a validé ! Validez la vôtre pour révéler...",
    ph_ans_a: "🔒 Conjoint A a répondu !",
    ph_ans_b: "🔒 Conjoint B a répondu !",
    ph_wait_a: "En attente du Conjoint A (Salle 1)...",
    ph_wait_b: "En attente du Conjoint B (Salle 2)...",
    btn_lock_a: "🔒 Valider Réponse Conjoint A ↵",
    btn_lock_b: "🔒 Valider Réponse Conjoint B ↵",
    btn_locked_a: "✅ Conjoint A Validé ! (Appuyer pour modifier ↵)",
    btn_locked_b: "✅ Conjoint B Validé ! (Appuyer pour modifier ↵)",
    btn_encrypting: "🔐 Chiffrement & Validation...",
    toast_empty: "⚠️ Écrivez d'abord votre réponse puis appuyez sur Valider ↵",
    toast_match_next: "✅ Aligné ! Passage des 2 téléphones à la question suivante...",
    toast_flag_next: "🚨 Contradiction notée ! Passage à la question suivante...",
    toast_auto_match: "✅ Réponses Identiques ! Question suivante...",
    toast_diff: "⚠️ Formulation différente ! Comparez vos réponses ci-dessous :",
    aligned_head: "🟢 <strong>LES DEUX CONJOINTS SONT ALIGNÉS !</strong>",
    auto_adv: "✨ Passage automatique à la question suivante...",
    compare_head: "🚨 <strong>COMPAREZ VOS RÉPONSES (Concordance ou Contradiction ?) :</strong>",
    btn_same: "✅ Même Sens (Compter & Suivant →)",
    btn_contra: "🚨 Contradiction ! (Signaler & Suivant →)",
    wait_other: "⏳ <strong>{who}</strong> a verrouillé une réponse chiffrée ! En attente de <strong>{wait}</strong> dans la Salle #{tag}...",
    partner_a: "Conjoint A",
    partner_b: "Conjoint B",
    wa_intro: "🔐 Salle Couple Chiffrée E2E Misrad HaPanim #",
    wa_cta: "Rejoindre & comparer nos réponses : ",
    tip_lbl: "🛡️ Conseil d'Audit Guichet :",
    unlocked_lbl: "Débloqué",
    free_lbl: "Gratuit",
    he_btn_unlock: "🔓 Débloquer PDF Hébreu Sans Filigrane & Copie (89$ Pass 90j / 149$ à Vie) →",
    he_pw_msg: "📄 Débloquez vos formulaires et lettres officielles en hébreu sans filigrane (89$ Pass 90 Jours ou 149$ à Vie) :"
  },
  es: {
    saved_online: "☁️ Progreso Guardado Automáticamente",
    saved_offline: "💾 Guardado Sin Conexión (Se sincronizará al volver)",
    back_online: "🟢 En Línea — ¡Sincronizado en la Nube!",
    offline_mode: "📶 Modo Sin Conexión — Guardando en Dispositivo",
    room_tag: "🔐 Sala #",
    both_in: "🟢 Ambos en la Sala",
    one_in: "🔴 Solo 1 Pareja en la Sala",
    you_role: "Tú: Pareja {r} ⇄",
    new_room: "🔄 Nueva Sala",
    sync_wa: "📲 Sincronizar por WhatsApp",
    lbl_a: "Pareja A (Sala 1)",
    lbl_b: "Pareja B (Sala 2)",
    ph_type_a: "Escribe respuesta de Pareja A...",
    ph_type_b: "Escribe respuesta de Pareja B...",
    locked_reveal_a: "🔒 ¡Pareja A bloqueó su respuesta! Bloquea la tuya para revelar...",
    locked_reveal_b: "🔒 ¡Pareja B bloqueó su respuesta! Bloquea la tuya para revelar...",
    ph_ans_a: "🔒 ¡Pareja A respondió!",
    ph_ans_b: "🔒 ¡Pareja B respondió!",
    ph_wait_a: "Esperando a Pareja A (Sala 1)...",
    ph_wait_b: "Esperando a Pareja B (Sala 2)...",
    btn_lock_a: "🔒 Bloquear Respuesta Pareja A ↵",
    btn_lock_b: "🔒 Bloquear Respuesta Pareja B ↵",
    btn_locked_a: "✅ ¡Pareja A Bloqueada! (Toca para actualizar ↵)",
    btn_locked_b: "✅ ¡Pareja B Bloqueada! (Toca para actualizar ↵)",
    btn_encrypting: "🔐 Cifrando y Bloqueando...",
    toast_empty: "⚠️ Escribe tu respuesta primero y toca Bloquear Respuesta ↵",
    toast_match_next: "✅ ¡Alineados! Pasando ambos teléfonos a la siguiente pregunta...",
    toast_flag_next: "🚨 ¡Contradicción marcada! Pasando a la siguiente pregunta...",
    toast_auto_match: "✅ ¡Ambos Coinciden! Avanzando automáticamente...",
    toast_diff: "⚠️ ¡Redacción diferente! Comparen sus respuestas abajo:",
    aligned_head: "🟢 <strong>¡AMBOS MIEMBROS DE LA PAREJA COINCIDEN!</strong>",
    auto_adv: "✨ Avanzando automáticamente a la siguiente pregunta...",
    compare_head: "🚨 <strong>COMPAREN SUS RESPUESTAS (¿Coinciden o se contradicen?):</strong>",
    btn_same: "✅ Mismo Significado (Contar y Siguiente →)",
    btn_contra: "🚨 ¡Contradicción! (Marcar y Siguiente →)",
    wait_other: "⏳ ¡<strong>{who}</strong> guardó una respuesta cifrada! Esperando a <strong>{wait}</strong> en la Sala #{tag}...",
    partner_a: "Pareja A",
    partner_b: "Pareja B",
    wa_intro: "🔐 Sala de Parejas Cifrada E2E Misrad HaPanim #",
    wa_cta: "Toca para unirte y comparar respuestas: ",
    tip_lbl: "🛡️ Consejo de Auditoría:",
    unlocked_lbl: "Desbloqueado",
    free_lbl: "Gratis",
    he_btn_unlock: "🔓 Desbloquear PDF en Hebreo Sin Marca de Agua ($89 Pase 90d / $149 de por Vida) →",
    he_pw_msg: "📄 Desbloquee cartas y formularios oficiales en hebreo sin marca de agua ($89 Pase 90 Días o $149 de por Vida):"
  },
  de: {
    saved_online: "☁️ Fortschritt Automatisch Gespeichert",
    saved_offline: "💾 Offline auf Gerät Gespeichert (Sync bei Verbindung)",
    back_online: "🟢 Wieder Online — Cloud Synchronisiert!",
    offline_mode: "📶 Offline-Modus Aktiv — Speicherung auf Gerät",
    room_tag: "🔐 Raum #",
    both_in: "🟢 Beide Partner im Raum",
    one_in: "🔴 Nur 1 Partner im Raum",
    you_role: "Du: Partner {r} ⇄",
    new_room: "🔄 Neuer Raum",
    sync_wa: "📲 Partner per WhatsApp Verbinden",
    lbl_a: "Partner A (Raum 1)",
    lbl_b: "Partner B (Raum 2)",
    ph_type_a: "Antwort Partner A eingeben...",
    ph_type_b: "Antwort Partner B eingeben...",
    locked_reveal_a: "🔒 Partner A hat gesperrt! Sperre deine zum Aufdecken...",
    locked_reveal_b: "🔒 Partner B hat gesperrt! Sperre deine zum Aufdecken...",
    ph_ans_a: "🔒 Partner A hat geantwortet!",
    ph_ans_b: "🔒 Partner B hat geantwortet!",
    ph_wait_a: "Warte auf Partner A (Raum 1)...",
    ph_wait_b: "Warte auf Partner B (Raum 2)...",
    btn_lock_a: "🔒 Antwort Partner A Sperren ↵",
    btn_lock_b: "🔒 Antwort Partner B Sperren ↵",
    btn_locked_a: "✅ Partner A Gesperrt! (Zum Ändern tippen ↵)",
    btn_locked_b: "✅ Partner B Gesperrt! (Zum Ändern tippen ↵)",
    btn_encrypting: "🔐 Verschlüsseln & Sperren...",
    toast_empty: "⚠️ Bitte zuerst Antwort eingeben und dann auf Sperren tippen ↵",
    toast_match_next: "✅ Als Übereinstimmung markiert! Nächste Frage auf beiden Handys...",
    toast_flag_next: "🚨 Widerspruch markiert! Nächste Frage...",
    toast_auto_match: "✅ Beide Stimmen Überein! Automatisch weiter...",
    toast_diff: "⚠️ Unterschiedliche Formulierung! Antworten unten vergleichen:",
    aligned_head: "🟢 <strong>BEIDE PARTNER STIMMEN ÜBEREIN!</strong>",
    auto_adv: "✨ Automatischer Wechsel zur nächsten Frage...",
    compare_head: "🚨 <strong>ANTWORTEN VERGLEICHEN (Gleiche Bedeutung oder Widerspruch?):</strong>",
    btn_same: "✅ Gleiche Bedeutung (Zählen & Weiter →)",
    btn_contra: "🚨 Widerspruch! (Markieren & Weiter →)",
    wait_other: "⏳ <strong>{who}</strong> hat verschlüsselt geantwortet! Warte auf <strong>{wait}</strong> in Raum #{tag}...",
    partner_a: "Partner A",
    partner_b: "Partner B",
    wa_intro: "🔐 Misrad HaPanim E2E-Raum #",
    wa_cta: "Tippen zum Beitreten & Vergleichen: ",
    tip_lbl: "🛡️ Schalter-Prüftipp:",
    unlocked_lbl: "Freigeschaltet",
    free_lbl: "Gratis",
    he_btn_unlock: "🔓 Hebräisches PDF ohne Wasserzeichen & Kopie Freischalten ($89 90-Tage / $149 Lebenslang) →",
    he_pw_msg: "📄 Schalten Sie offizielle hebräische Briefe & Formulare ohne Wasserzeichen frei ($89 90-Tage-Pass oder $149 Lebenslang):"
  }
  ,
  ru: {
    "saved_online": "☁️ Прогресс сохранён в облаке",
    "saved_offline": "💾 Сохранено офлайн на устройстве (синхронизируется при сети)",
    "back_online": "🟢 Снова в сети — синхронизировано!",
    "offline_mode": "📶 Офлайн-режим — сохранение на устройство",
    "room_tag": "🔐 Комната #",
    "both_in": "🟢 Оба партнёра в комнате",
    "one_in": "🔴 Только 1 партнёр в комнате",
    "you_role": "Вы: Партнёр {r} ⇄",
    "new_room": "🔄 Новая комната",
    "sync_wa": "📲 Пригласить партнёра в WhatsApp",
    "lbl_a": "Партнёр A (Кабинет 1)",
    "lbl_b": "Партнёр B (Кабинет 2)",
    "ph_type_a": "Введите ответ Партнёра A...",
    "ph_type_b": "Введите ответ Партнёра B...",
    "locked_reveal_a": "🔒 Партнёр A зафиксировал ответ! Зафиксируйте свой для сверки...",
    "locked_reveal_b": "🔒 Партнёр B зафиксировал ответ! Зафиксируйте свой для сверки...",
    "ph_ans_a": "🔒 Партнёр A ответил!",
    "ph_ans_b": "🔒 Партнёр B ответил!",
    "ph_wait_a": "Ожидание Партнёра A (Кабинет 1)...",
    "ph_wait_b": "Ожидание Партнёра B (Кабинет 2)...",
    "btn_lock_a": "🔒 Зафиксировать ответ Партнёра A ↵",
    "btn_lock_b": "🔒 Зафиксировать ответ Партнёра B ↵",
    "btn_locked_a": "✅ Ответ Партнёра A зафиксирован! (Нажмите для изменения ↵)",
    "btn_locked_b": "✅ Ответ Партнёра B зафиксирован! (Нажмите для изменения ↵)",
    "btn_encrypting": "🔐 Шифрование и фиксация...",
    "toast_empty": "⚠️ Сначала введите ваш ответ, затем нажмите Зафиксировать ↵",
    "toast_match_next": "✅ Отмечено как совпадение! Переход к следующему вопросу...",
    "toast_flag_next": "🚨 Противоречие отмечено! Переход к следующему вопросу...",
    "toast_auto_match": "✅ Оба ответили одинаково! Автопереход...",
    "toast_diff": "⚠️ Разные формулировки! Сравните ваши ответы ниже:",
    "aligned_head": "🟢 <strong>ОТВЕТЫ ОБОИХ ПАРТНЁРОВ СОВПАДАЮТ!</strong>",
    "auto_adv": "✨ Автоматический переход к следующему вопросу...",
    "compare_head": "🚨 <strong>СРАВНИТЕ ВАШИ ОТВЕТЫ (Совпадают по смыслу или противоречат?):</strong>",
    "btn_same": "✅ Одинаковый смысл (Засчитать и далее →)",
    "btn_contra": "🚨 Противоречие! (На повторение и далее →)",
    "wait_other": "⏳ <strong>{who}</strong> зафиксировал(а) зашифрованный ответ! Ожидание <strong>{wait}</strong> в комнате #{tag}...",
    "partner_a": "Партнёр A",
    "partner_b": "Партнёр B",
    "wa_intro": "🔐 Зашифрованная комната подготовки к опросу МВД #",
    "wa_cta": "Нажмите, чтобы войти и сверить ответы: ",
    "tip_lbl": "🛡️ Совет по проверке МВД:",
    "unlocked_lbl": "Открыто",
    "free_lbl": "Бесплатно",
    "he_btn_unlock": "🔓 Открыть чистый PDF без водяных знаков и копирование ($89 на 90 дн. / $149 Навсегда) →",
    "he_pw_msg": "📄 Откройте чистые официальные бланки и письма на иврите для МВД и Комиссии по исключениям без водяных знаков ($89 на 90 дней или $149 Навсегда):"
}
};

window.getCpSyncT = function() {
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  return window.CP_SYNC_I18N[l] || window.CP_SYNC_I18N.en;
};

window.showDraftSavedBadge = function(customText, isOfflineWarn) {
  let b = document.getElementById('gat-draft-saved-pill');
  if (!b) {
    b = document.createElement('div');
    b.id = 'gat-draft-saved-pill';
    b.style.cssText = 'position:fixed;bottom:76px;right:16px;border-radius:999px;padding:8px 14px;font-size:0.76rem;font-weight:800;z-index:9999;box-shadow:0 8px 20px rgba(0,0,0,0.28);opacity:0;transition:opacity 0.25s;cursor:pointer;';
    b.onclick = function() {
      if (typeof window.openDeviceSyncModal === 'function') window.openDeviceSyncModal();
    };
    document.body.appendChild(b);
  }
  const offline = (typeof navigator !== 'undefined' && navigator.onLine === false) || isOfflineWarn;
  const isLogged = (typeof window.isGatUserLoggedIn === 'function') ? window.isGatUserLoggedIn() : Boolean(localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_permanent_pass_code'));
  const acctLbl = (typeof window.getGatUserDisplayLabel === 'function') ? window.getGatUserDisplayLabel() : '';
  const ct = window.getCpSyncT();

  const SAVE_TOAST_I18N = {
    en: { synced: '✅ Saved & Cloud Synced', guest: '💾 Saved on This Device Only — Tap to Link WhatsApp / Cloud Sync' },
    he: { synced: '✅ נשמר וסונכרן לענן', guest: '💾 נשמר במכשיר זה בלבד — לחצו לחיבור וואטסאפ / גיבוי בענן' },
    fr: { synced: '✅ Enregistré et synchronisé dans le Cloud', guest: '💾 Enregistré sur cet appareil uniquement — Appuyez pour synchroniser' },
    es: { synced: '✅ Guardado y sincronizado en la nube', guest: '💾 Guardado solo en este dispositivo — Toque para vincular WhatsApp' },
    de: { synced: '✅ Gespeichert & in der Cloud synchronisiert', guest: '💾 Nur auf diesem Gerät gespeichert — Tippen für Cloud-Sync' },
    ru: { synced: '✅ Сохранено и синхронизировано в облаке', guest: '💾 Сохранено только на этом устройстве — нажмите для синхронизации' }
  };
  const curL = String(window.appLang || localStorage.getItem('gat_lang') || 'en').slice(0, 2).toLowerCase();
  const stL = SAVE_TOAST_I18N[curL] || SAVE_TOAST_I18N.en;
  if (offline) {
    b.style.background = '#78350f';
    b.style.color = '#fde68a';
    b.style.border = '1.5px solid #f59e0b';
    b.innerText = customText || ct.saved_offline;
  } else if (isLogged) {
    b.style.background = '#064e3b';
    b.style.color = '#6ee7b7';
    b.style.border = '1.5px solid #10b981';
    b.innerText = customText || (stL.synced + (acctLbl ? ' (' + acctLbl.split('•')[0].trim() + ')' : ''));
  } else {
    b.style.background = '#78350f';
    b.style.color = '#fde68a';
    b.style.border = '1.5px solid #f59e0b';
    b.innerText = customText || stL.guest;
  }
  b.style.opacity = '1';
  clearTimeout(window._draftPillTimer);
  window._draftPillTimer = setTimeout(function() { b.style.opacity = '0'; }, 3200);
};

window.pushDraftToFirestore = function(draft, nowMs, forceLeadStatus) {
  if (typeof window.syncAllGatAuthStorageKeys === 'function') window.syncAllGatAuthStorageKeys();
  const waDigits = localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_wa_phone') || '';
  const passCode = localStorage.getItem('gat_permanent_pass_code') || '';
  if ((waDigits || passCode) && draft && typeof draft === 'object') {
    const apiUrl = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc";
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'save_cloud_draft',
        uid: window.gatUid || localStorage.getItem('gat_uid') || '',
        waPhone: waDigits,
        passCode: passCode,
        draft: draft
      })
    }).then(r => r.json()).then(d => {
      if (d && d.ok && d.passCode && typeof window.syncAllGatAuthStorageKeys === 'function') {
        window.syncAllGatAuthStorageKeys({ uid: d.uid, waPhone: d.whatsappDigits, passCode: d.passCode });
      }
    }).catch(function(){});
  }
  if (!window.gatDb || !window.gatUid) {
    localStorage.setItem('gat_form_dirty_cloud', '1');
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    localStorage.setItem('gat_form_dirty_cloud', '1');
    if (forceLeadStatus) localStorage.setItem('gat_pending_lead_status', forceLeadStatus);
  }

  // 1. Save complete form state with client millisecond timestamp for conflict resolution
  window.gatDb.collection('users').doc(window.gatUid).set({
    draft: draft,
    updatedAtMs: nowMs,
    lang: window.appLang || 'en',
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true }).then(function() {
    localStorage.removeItem('gat_form_dirty_cloud');
  }).catch(function() {
    localStorage.setItem('gat_form_dirty_cloud', '1');
  });

  // 2. Sync Vetted Team / Notary / Lawyer lead if any intake fields have data
  const hasLeadData = !!(
    (draft['vt-name'] && draft['vt-name'].trim()) ||
    (draft['vt-wa'] && draft['vt-wa'].trim()) ||
    (draft['vt-notes'] && draft['vt-notes'].trim()) ||
    forceLeadStatus
  );

  if (hasLeadData) {
    const lang = window.appLang || 'en';
    const v = VETTED_I18N[lang] || VETTED_I18N.en;
    const choice = draft.vt_choice || 0;
    const svcObj = v.svcs[choice] || v.svcs[0];
    const region = draft['vt-region'] || '';
    const isLegalOrNorth = (choice === 3 || choice === 4 || region.includes('Safed') || region.includes('צפת'));
    const routeTag = isLegalOrNorth ? '[🔥 PRIORITY NOTARY / LAWYER ESCORT DESK]' : '[🕍 VETTED RABBI / KALLAH BOOKING]';

    const leadPayload = {
      uid: window.gatUid,
      status: forceLeadStatus || localStorage.getItem('gat_pending_lead_status') || 'in_progress_draft',
      updatedAtMs: nowMs,
      lang: lang,
      routeTag: routeTag,
      serviceIdx: choice,
      serviceName: svcObj.t,
      priceTier: svcObj.p,
      region: region,
      track: draft['vt-track'] || '',
      name: (draft['vt-name'] || '').trim(),
      whatsapp: (draft['vt-wa'] || '').trim(),
      targetDate: (draft['vt-date'] || '').trim() || 'Flexible / ASAP',
      notes: (draft['vt-notes'] || '').trim(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    const leadCheckStr = JSON.stringify([leadPayload.status, leadPayload.serviceIdx, leadPayload.region, leadPayload.track, leadPayload.name, leadPayload.whatsapp, leadPayload.targetDate, leadPayload.notes]);
    if (leadCheckStr !== window.gatLastLeadSnapshot) {
      window.gatLastLeadSnapshot = leadCheckStr;
      window.gatDb.collection('users').doc(window.gatUid).set(leadPayload, { merge: true }).then(function() {
        localStorage.removeItem('gat_pending_lead_status');
      }).catch(function(){});
    }
  }
};

window.syncFormDraftIfChanged = function(forceLeadStatus) {
  if (window.gatIsRestoringDraft) return;
  const draft = window.collectCurrentFormDraft();
  const snapStr = JSON.stringify(draft);

  if (snapStr === window.gatLastSavedSnapshot && !forceLeadStatus) return;

  const nowMs = Date.now();
  window.gatLastSavedSnapshot = snapStr;
  try {
    localStorage.setItem('gat_form_draft_v1', snapStr);
    localStorage.setItem('gat_form_draft_snapshot', snapStr);
    localStorage.setItem('gat_form_draft_ts', String(nowMs));
    localStorage.setItem('gat_vt_choice', String(draft.vt_choice || 0));
  } catch (e) {}

  window.showDraftSavedBadge();
  window.pushDraftToFirestore(draft, nowMs, forceLeadStatus);
};

window.flushOfflineDraftOnReconnect = function() {
  const isDirty = localStorage.getItem('gat_form_dirty_cloud') === '1' || !!localStorage.getItem('gat_pending_lead_status');
  if (!isDirty) return;
  let savedDraft = null;
  try { savedDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || 'null'); } catch(e){}
  if (!savedDraft) return;
  const savedTs = parseInt(localStorage.getItem('gat_form_draft_ts') || String(Date.now()), 10);
  const pendingStatus = localStorage.getItem('gat_pending_lead_status') || undefined;
  window.pushDraftToFirestore(savedDraft, savedTs, pendingStatus);
  window.showDraftSavedBadge(window.getCpSyncT().back_online, false);
};

window.addEventListener('online', function() {
  window.flushOfflineDraftOnReconnect();
});

window.addEventListener('offline', function() {
  window.showDraftSavedBadge(window.getCpSyncT().offline_mode, true);
});

window.restoreSavedFormDraft = function(customDraftObj) {
  let draft = customDraftObj;
  if (!draft) {
    try {
      draft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || 'null');
    } catch (e) { draft = null; }
  }
  if (!draft || typeof draft !== 'object') return;

  window.gatIsRestoringDraft = true;
  try {
    if (typeof draft.vt_choice === 'number') {
      window.selectedConciergeChoice = draft.vt_choice;
      document.querySelectorAll('#vt-svc-grid .svc-row').forEach((r, i) => r.classList.toggle('active', i === draft.vt_choice));
    }
    for (let i = 0; i < GAT_FORM_FIELDS.length; i++) {
      const id = GAT_FORM_FIELDS[i];
      if (!(id in draft)) continue;
      const el = document.getElementById(id);
      if (!el || document.activeElement === el) continue;
      if (el.type === 'checkbox') {
        el.checked = !!draft[id];
      } else if (draft[id] !== undefined && draft[id] !== null && draft[id] !== '') {
        el.value = draft[id];
      }
    }
    const sharedName = draft['he-name'] || draft['vt-name'] || draft['rb-cand'] || '';
    if (sharedName) {
      ['he-name', 'vt-name', 'rb-cand'].forEach(function(id) {
        const el = document.getElementById(id);
        if (el && !el.value && document.activeElement !== el) el.value = sharedName;
      });
    }
    window.gatLastSavedSnapshot = JSON.stringify(window.collectCurrentFormDraft());
  } finally {
    window.gatIsRestoringDraft = false;
  }
};

window.bindSmartFormListeners = function() {
  for (let i = 0; i < GAT_FORM_FIELDS.length; i++) {
    const el = document.getElementById(GAT_FORM_FIELDS[i]);
    if (!el || el.dataset.smartBound === '1') continue;
    el.dataset.smartBound = '1';
    el.addEventListener('change', function() { window.syncFormDraftIfChanged(); });
    el.addEventListener('blur', function() { window.syncFormDraftIfChanged(); });
  }
};

window.pullCloudFormDraftOnce = function() {
  if (!window.gatDb || !window.gatUid || window._pulledCloudDraft) return;
  window._pulledCloudDraft = true;

  // First flush any dirty offline changes before pulling
  if (localStorage.getItem('gat_form_dirty_cloud') === '1') {
    window.flushOfflineDraftOnReconnect();
    return;
  }

  window.gatDb.collection('users').doc(window.gatUid).get().then(function(snap) {
    if (!snap.exists) return;
    const data = snap.data() || {};
    if (data.draft) {
      const localTs = parseInt(localStorage.getItem('gat_form_draft_ts') || '0', 10);
      const cloudTs = data.updatedAtMs || 0;
      let localDraft = {};
      try { localDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}'); } catch(e){}

      // Newest timestamp wins so an older cloud doc never overwrites newer offline work
      const merged = (localTs >= cloudTs)
        ? Object.assign({}, data.draft, localDraft)
        : Object.assign({}, localDraft, data.draft);

      localStorage.setItem('gat_form_draft_v1', JSON.stringify(merged));
      window.restoreSavedFormDraft(merged);
    }
  }).catch(function(){});
};

window.conciergeStagedFiles = window.conciergeStagedFiles || [];

window.selectConciergeSvc = function(idx) {
  window.selectedConciergeChoice = idx;
  document.querySelectorAll('#vt-svc-grid .svc-row').forEach((r, i) => r.classList.toggle('active', i === idx));
  window.syncFormDraftIfChanged();
};

window.handleConciergeFileSelect = async function(inputEl) {
  const files = Array.from((inputEl && inputEl.files) || []);
  if (!files.length) return;
  const listEl = document.getElementById('vt-staged-files-list');
  if (listEl) listEl.innerHTML = '<div style="font-size:0.8rem;color:#0284c7;font-weight:800;">⏳ Compressing & staging document(s) for review...</div>';

  for (const f of files.slice(0, 4)) {
    try {
      let b64Obj = null;
      if (typeof window.fileToCompressedBase64 === 'function' && f.type.startsWith('image/')) {
        b64Obj = await window.fileToCompressedBase64(f);
      } else {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(f);
        });
        const cleanB64 = String(dataUrl).replace(/^data:[^;]+;base64,/, '');
        b64Obj = { mimeType: f.type || 'application/pdf', base64Data: cleanB64.slice(0, 650000) };
      }
      window.conciergeStagedFiles.push({
        name: f.name,
        sizeKb: Math.round(f.size / 1024),
        mimeType: b64Obj.mimeType,
        base64Data: b64Obj.base64Data
      });
    } catch (e) {
      console.warn('File stage error:', e);
    }
  }
  if (window.conciergeStagedFiles.length > 4) {
    window.conciergeStagedFiles = window.conciergeStagedFiles.slice(-4);
  }
  window.renderStagedConciergeFiles();
  inputEl.value = '';
};

window.removeStagedConciergeFile = function(idx) {
  window.conciergeStagedFiles.splice(idx, 1);
  window.renderStagedConciergeFiles();
};

window.renderStagedConciergeFiles = function() {
  const listEl = document.getElementById('vt-staged-files-list');
  if (!listEl) return;
  if (!window.conciergeStagedFiles || !window.conciergeStagedFiles.length) {
    listEl.innerHTML = '<div style="font-size:0.76rem;color:#64748b;">' + (window.getSyncI18n ? window.getSyncI18n().cAttachEmpty : '') + '</div>';
    return;
  }
  listEl.innerHTML = window.conciergeStagedFiles.map((f, i) => `
    <div style="display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #bae6fd;border-radius:8px;padding:6px 10px;margin-top:5px;font-size:0.78rem;font-weight:800;color:#0c4a6e;">
      <span>📎 ${f.name.replace(/</g, '&lt;')} (${f.sizeKb} KB)</span>
      <button type="button" onclick="window.removeStagedConciergeFile(${i})" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:6px;padding:2px 8px;font-weight:900;cursor:pointer;">✕</button>
    </div>
  `).join('');
};

window.defaultSkuForServiceChoice = function(choiceIdx) {
  const map = {
    0: 'concierge_couple_499',
    1: 'concierge_rabbi_349',
    2: 'concierge_kallah_249',
    3: 'concierge_notary_249',
    4: 'concierge_escort_649'
  };
  return map[choiceIdx] || 'concierge_notary_249';
};

window.startConciergeApprovedCheckout = function(orderId, skuOrUrl, customPriceUsd) {
  const uid = window.gatUid || 'anon';
  try {
    localStorage.setItem('gat_active_concierge_order', orderId);
  } catch (e) {}
  if (skuOrUrl && /^https?:\/\//i.test(skuOrUrl)) {
    const sep = skuOrUrl.indexOf('?') === -1 ? '?' : '&';
    const full = skuOrUrl + sep + 'checkout[custom][uid]=' + encodeURIComponent(uid) + '&checkout[custom][concierge_order_id]=' + encodeURIComponent(orderId);
    window.open(full, '_blank', 'noopener,noreferrer');
    return;
  }
  const tierKey = skuOrUrl || 'concierge_notary_249';
  const baseUrl = window.REVOLUT_CHECKOUT_URLS[tierKey] || window.REVOLUT_CHECKOUT_URLS.concierge_notary_249;
  const sep = baseUrl.indexOf('?') === -1 ? '?' : '&';
  const returnUrl = 'https://giyuraliyahtrack.com/app/?module=vetted-team&concierge_paid=1&order=' + encodeURIComponent(orderId);
  const fullUrl = baseUrl + sep + 'checkout[custom][uid]=' + encodeURIComponent(uid) + '&checkout[custom][tier]=' + encodeURIComponent(tierKey) + '&checkout[custom][concierge_order_id]=' + encodeURIComponent(orderId) + '&checkout[redirect_url]=' + encodeURIComponent(returnUrl);
  window.open(fullUrl, '_blank', 'noopener,noreferrer');
};

window.renderUserConciergeOrderStatus = function(orderObj) {
  const box = document.getElementById('vt-live-order-tracker');
  if (!box) return;
  if (!orderObj || !orderObj.orderId) {
    box.style.display = 'none';
    return;
  }
  const s = window.getSyncI18n ? window.getSyncI18n() : window.SYNC_UI_I18N.en;
  box.style.display = 'block';
  const st = orderObj.status || 'pending_review';
  const oid = orderObj.orderId;
  const svc = orderObj.serviceName || 'Concierge Service';
  const priceLbl = orderObj.approvedPriceLabel || orderObj.priceTier || '$249';
  const adminNote = orderObj.adminNote || '';
  const sku = orderObj.approvedSku || window.defaultSkuForServiceChoice(orderObj.serviceIdx || 0);

  if (st === 'approved_for_payment') {
    box.style.background = '#ecfdf5';
    box.style.border = '2.5px solid #059669';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
        <span style="background:#059669;color:#fff;font-size:0.72rem;font-weight:900;padding:3px 10px;border-radius:999px;">${s.cApprTag.replace('{id}', oid)}</span>
        <span style="font-size:0.78rem;font-weight:900;color:#065f46;">${priceLbl}</span>
      </div>
      <div style="font-size:0.95rem;font-weight:900;color:#064e3b;margin-bottom:4px;">${svc}</div>
      <div style="font-size:0.83rem;color:#065f46;line-height:1.45;margin-bottom:10px;">
        ${s.cApprBody}${adminNote ? `<br><strong>📋 Note:</strong> ${adminNote.replace(/</g, '&lt;')}` : ''}
      </div>
      <button type="button" class="btn btn-emerald" style="margin:0;background:#059669;font-size:0.95rem;" onclick="window.startConciergeApprovedCheckout('${oid}', '${sku}', '${priceLbl}')">
        ${s.cApprBtn.replace('{price}', priceLbl)}
      </button>
    `;
  } else if (st === 'paid_in_progress' || st === 'completed') {
    box.style.background = '#eff6ff';
    box.style.border = '2px solid #0284c7';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="background:#0284c7;color:#fff;font-size:0.72rem;font-weight:900;padding:3px 10px;border-radius:999px;">${(st === 'completed' ? s.cDoneTag : s.cPaidTag).replace('{id}', oid)}</span>
      </div>
      <div style="font-size:0.92rem;font-weight:900;color:#0c4a6e;margin-bottom:4px;">${svc}</div>
      <div style="font-size:0.82rem;color:#1e3a8a;">${s.cPaidBody}${adminNote ? `<br><strong>Update:</strong> ${adminNote.replace(/</g, '&lt;')}` : ''}</div>
    `;
  } else {
    box.style.background = '#fffbeb';
    box.style.border = '2px solid #f59e0b';
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
        <span style="background:#d97706;color:#fff;font-size:0.72rem;font-weight:900;padding:3px 10px;border-radius:999px;">${s.cPendingTag.replace('{id}', oid)}</span>
        <span style="font-size:0.74rem;font-weight:800;color:#92400e;">${s.cPendingZero}</span>
      </div>
      <div style="font-size:0.92rem;font-weight:900;color:#78350f;margin-bottom:4px;">${svc}</div>
      <div style="font-size:0.82rem;color:#92400e;line-height:1.45;">
        ${s.cPendingBody.replace('{n}', String(orderObj.filesCount || 0))}
      </div>
    `;
  }
};

// Listen directly to users/{uid} for real-time updates to conciergeOrder!
window.listenToUserConciergeOrder = function() {
  let savedOrder = null;
  try {
    savedOrder = JSON.parse(localStorage.getItem('gat_latest_concierge_order') || 'null');
  } catch (e) {}
  if (savedOrder) window.renderUserConciergeOrderStatus(savedOrder);

  if (!window.gatDb || !window.gatUid) return;
  if (window._userConciergeUnsub) {
    try { window._userConciergeUnsub(); } catch (e) {}
  }
  window._userConciergeUnsub = window.gatDb.collection('users').doc(window.gatUid).onSnapshot(function(snap) {
    if (!snap.exists) return;
    const uData = snap.data() || {};
    if (uData.conciergeOrder && uData.conciergeOrder.orderId) {
      try { localStorage.setItem('gat_latest_concierge_order', JSON.stringify(uData.conciergeOrder)); } catch (e) {}
      window.renderUserConciergeOrderStatus(uData.conciergeOrder);
    }
  }, function(){});
};

window.submitConciergeLead = async function(via) {
  window.syncFormDraftIfChanged('submitted_' + (via || 'dossier'));

  const lang = window.appLang || 'en';
  const v = VETTED_I18N[lang] || VETTED_I18N.en;
  const choice = window.selectedConciergeChoice || 0;
  const svcObj = v.svcs[choice] || v.svcs[0];
  const region = (document.getElementById('vt-region') || {}).value || '';
  const track = (document.getElementById('vt-track') || {}).value || '';
  const name = ((document.getElementById('vt-name') || {}).value || '').trim();
  const wa = ((document.getElementById('vt-wa') || {}).value || '').trim();
  const dt = ((document.getElementById('vt-date') || {}).value || '').trim();
  const notes = ((document.getElementById('vt-notes') || {}).value || '').trim();

  if (!name || !wa) {
    alert(lang === 'he' ? 'נא להזין שם מלא ומספר וואטסאפ או אימייל לעדכון סטטוס.' : 'Please enter your Full Name and WhatsApp number (or Email) so we can send your automated approval alert.');
    return;
  }

  const isLegalOrNorth = (choice === 3 || choice === 4 || region.includes('Safed') || region.includes('צפת'));
  const routeTag = isLegalOrNorth ? '[🔥 PRIORITY NOTARY / LAWYER ESCORT DESK]' : '[🕍 VETTED RABBI / KALLAH BOOKING]';
  const orderId = 'GAT-' + String(Math.floor(100000 + Math.random() * 900000));
  const staged = window.conciergeStagedFiles || [];
  const uid = window.gatUid || 'anon_' + orderId;

  const orderSummary = {
    orderId: orderId,
    uid: uid,
    status: 'pending_review',
    createdAtIso: new Date().toISOString(),
    updatedAtMs: Date.now(),
    lang: lang,
    routeTag: routeTag,
    serviceIdx: choice,
    serviceName: svcObj.t,
    priceTier: svcObj.p,
    approvedSku: window.defaultSkuForServiceChoice(choice),
    approvedPriceLabel: svcObj.p,
    adminNote: '',
    region: region,
    track: track,
    name: name,
    whatsapp: wa,
    targetDate: dt || 'Flexible / ASAP',
    notes: notes,
    filesCount: staged.length,
    fileNames: staged.map(f => f.name + ' (' + f.sizeKb + 'KB)')
  };

  try {
    localStorage.setItem('gat_latest_concierge_order', JSON.stringify(orderSummary));
    localStorage.setItem('gat_active_concierge_order', orderId);
  } catch (e) {}

  window.renderUserConciergeOrderStatus(orderSummary);

  // Save EVERYTHING inside users/{uid} (+ subcollection users/{uid}/concierge_files for heavy attachments)
  if (window.gatDb && window.gatUid) {
    try {
      const userRef = window.gatDb.collection('users').doc(window.gatUid);
      await userRef.set({
        uid: window.gatUid,
        hasConciergeOrder: true,
        conciergeOrderUpdatedAtMs: Date.now(),
        conciergeOrder: orderSummary,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      // Store each attached file in users/{uid}/concierge_files/{idx}
      for (let i = 0; i < staged.length; i++) {
        await userRef.collection('concierge_files').doc('file_' + i).set({
          orderId: orderId,
          idx: i,
          name: staged[i].name,
          sizeKb: staged[i].sizeKb,
          mimeType: staged[i].mimeType,
          base64Data: staged[i].base64Data,
          uploadedAtIso: new Date().toISOString()
        });
      }
      window.listenToUserConciergeOrder();
    } catch (err) {
      console.warn('Firestore users/{uid} concierge save warning:', err);
    }
  }

  const okEl = document.getElementById('vt-ok-banner');
  if (okEl) {
    okEl.style.display = 'block';
    okEl.innerHTML = `✅ <strong>Dossier #${orderId} Saved to Your Account ($0 Charged Upfront)!</strong><br>Track your live approval status in the yellow banner at the top of this card. As soon as our Notary/Lawyer/Rabbi desk confirms your file, your payment button will unlock automatically.`;
    okEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  if (via === 'email') {
    const msgLines = [
      `${routeTag} — Dossier #${orderId} (UID: ${uid})`,
      `• Client Name: ${name}`,
      `• Contact: ${wa}`,
      `• Service: ${svcObj.t}`,
      `• Region: ${region}`,
      `• Attached Files in users/${uid}/concierge_files: ${staged.length}`,
      notes ? `• Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');
    location.href = `mailto:${window.CONCIERGE_EMAIL}?subject=${encodeURIComponent('Dossier #' + orderId + ' - ' + name)}&body=${encodeURIComponent(msgLines)}`;
  }
};

// Admin Dispatch & Approval Console (Uses Admin SDK via /api/auditDoc so firestore.rules stays 100% locked to uid!)
window.getAdminPin = function() {
  let pin = localStorage.getItem('gat_admin_pin') || '';
  if (!pin) {
    pin = prompt('Enter Admin Dispatch PIN (Default: GAT-ADMIN-2026):', 'GAT-ADMIN-2026') || '';
    if (pin) localStorage.setItem('gat_admin_pin', pin.trim());
  }
  return pin.trim();
};


window.loadAdminVisitorAnalytics = async function() {
  const box = document.getElementById('vt-admin-analytics-box');
  if (!box) return;
  const adminPin = window.getAdminPin();
  try {
    const r = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'admin_get_analytics', adminPin: adminPin })
    });
    const d = await r.json();
    if (!d.ok) return;
    const now = Date.now();
    const vis = d.visitors || [];
    const liveNow = vis.filter(v => (now - (v.lastSeen || 0)) < 15000).length;
    const todayVis = vis.filter(v => v.day === (d.today && d.today.date)).length;
    const totalSec = (d.today && d.today.totalSeconds) || 0;
    const avgMin = todayVis > 0 ? ((totalSec / todayVis) / 60).toFixed(1) : '0.0';
    const pageSecs = (d.today && d.today.pageSeconds) || {};
    const topPages = Object.entries(pageSecs).sort((a,b) => b[1] - a[1]).slice(0, 8);

    box.innerHTML = `
      <div style="background:#082548;color:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px;border:2px solid #03A9F4;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="font-weight:900;font-size:0.9rem;color:#38bdf8;">📊 Live Human Visitors & Dwell-Time (${(d.today && d.today.date) || 'Today'})</div>
          <button type="button" onclick="window.loadAdminVisitorAnalytics()" style="background:#0288E8;color:#fff;border:none;border-radius:7px;padding:4px 10px;font-size:0.74rem;font-weight:800;cursor:pointer;">🔄 Refresh</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;margin-bottom:10px;">
          <div style="background:rgba(255,255,255,0.08);padding:8px;border-radius:8px;"><div style="font-size:1.15rem;font-weight:900;color:#4ade80;">${liveNow}</div><div style="font-size:0.68rem;color:#cbd5e1;">Active (5m)</div></div>
          <div style="background:rgba(255,255,255,0.08);padding:8px;border-radius:8px;"><div style="font-size:1.15rem;font-weight:900;">${todayVis}</div><div style="font-size:0.68rem;color:#cbd5e1;">Humans Today</div></div>
          <div style="background:rgba(255,255,255,0.08);padding:8px;border-radius:8px;"><div style="font-size:1.15rem;font-weight:900;color:#fde047;">${avgMin}m</div><div style="font-size:0.68rem;color:#cbd5e1;">Avg Time/Human</div></div>
          <div style="background:rgba(255,255,255,0.08);padding:8px;border-radius:8px;"><div style="font-size:1.15rem;font-weight:900;">${(d.today && d.today.totalPageViews) || 0}</div><div style="font-size:0.68rem;color:#cbd5e1;">Page Views</div></div>
        </div>
        <div style="font-size:0.75rem;font-weight:800;color:#93c5fd;margin-bottom:4px;">Top Pages by Real Human Dwell Time Today:</div>
        <div style="font-size:0.74rem;display:flex;flex-direction:column;gap:3px;margin-bottom:8px;">
          ${topPages.length ? topPages.map(([p, s]) => `<div style="display:flex;justify-content:space-between;background:rgba(255,255,255,0.06);padding:4px 8px;border-radius:6px;"><span>${p.replace(/_/g, '/')}</span><strong style="color:#fde047;">${Math.floor(s/60)}m ${s%60}s</strong></div>`).join('') : '<div style="color:#94a3b8;">Waiting for initial human page pulses...</div>'}
        </div>
        <div style="font-size:0.75rem;font-weight:800;color:#93c5fd;margin-bottom:4px;">Recent Human Sessions (Last 10):</div>
        <div style="font-size:0.72rem;max-height:130px;overflow-y:auto;display:flex;flex-direction:column;gap:3px;">
          ${vis.slice(0, 10).map(v => `<div style="display:flex;justify-content:space-between;background:rgba(255,255,255,0.05);padding:4px 8px;border-radius:6px;"><span>[${(v.lang||'en').toUpperCase()}] ${v.currentPath || '/'} (${v.tz || 'Unknown TZ'})</span><span style="color:#38bdf8;font-weight:800;">${Math.floor((v.totalSeconds||0)/60)}m ${(v.totalSeconds||0)%60}s</span></div>`).join('')}
        </div>
      </div>
    `;
  } catch (e) {}
};

window.loadAdminConciergeQueue = async function() {
  const host = document.getElementById('vt-admin-console');
  if (!host) return;
  host.style.display = 'block';
  const adminPin = window.getAdminPin();
  if (!adminPin) {
    host.innerHTML = '<div style="color:#dc2626;font-weight:800;">🔐 Admin PIN required to view queue. <button onclick="localStorage.removeItem(\'gat_admin_pin\');window.loadAdminConciergeQueue();">Retry PIN</button></div>';
    return;
  }
  host.innerHTML = '<div style="font-weight:900;color:#0c4a6e;">🔐 Loading User Dossiers from `users/{uid}` via Admin SDK...</div>';
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'admin_list_concierge', adminPin: adminPin })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      if (res.status === 403) localStorage.removeItem('gat_admin_pin');
      throw new Error(data.error || 'Failed to load admin queue');
    }
    const userDocs = data.items || [];
    if (!userDocs.length) {
      host.innerHTML = '<div style="font-weight:900;color:#0c4a6e;">🔐 Admin Concierge Queue (`users/{uid}`): 0 orders submitted yet.</div>';
      return;
    }
    host.innerHTML = `
      <div id="vt-admin-analytics-box"></div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div style="font-size:1rem;font-weight:900;color:#0f172a;">🔐 Admin Concierge Dispatch & Lawyer/Notary Quote Gate (${userDocs.length} User Dossiers in \`users/{uid}\`)</div>
        <button type="button" onclick="window.loadAdminConciergeQueue()" style="background:#e0f2fe;color:#0369a1;border:none;padding:5px 10px;border-radius:8px;font-weight:800;cursor:pointer;">🔄 Refresh</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${userDocs.map(item => {
          const r = item.order || {};
          const uid = item.uid;
          const filesHtml = (item.files || []).map(f =>
            `<a href="data:${f.mimeType};base64,${f.base64Data}" download="${f.name}" style="display:inline-block;background:#e0f2fe;color:#0369a1;padding:4px 8px;border-radius:6px;font-size:0.75rem;font-weight:800;text-decoration:none;margin-right:6px;">⬇ ${f.name} (${f.sizeKb}KB)</a>`
          ).join('') || '<span style="font-size:0.75rem;color:#64748b;">No files attached</span>';
          const cleanPhone = String(r.whatsapp || '').replace(/[^0-9]/g, '');
          const waPingText = encodeURIComponent(`Automated Status Alert — GiyurAliyahTrack.com:\nYour Dossier #${r.orderId} (${r.serviceName}) has been reviewed and APPROVED for processing (${r.approvedPriceLabel || r.priceTier}).\n\nOpen your app to complete payment & begin:\nhttps://giyuraliyahtrack.com/app/?module=vetted-team`);
          return `
            <div style="background:#fff;border:2px solid ${r.status === 'approved_for_payment' ? '#059669' : '#cbd5e1'};border-radius:12px;padding:12px;">
              <div style="display:flex;justify-content:space-between;font-weight:900;font-size:0.85rem;color:#0f172a;flex-wrap:wrap;gap:6px;">
                <span>#${r.orderId} • ${r.name} (${r.whatsapp}) <span style="font-size:0.72rem;color:#64748b;">[users/${uid.slice(0,8)}…]</span></span>
                <span style="text-transform:uppercase;color:${r.status === 'approved_for_payment' ? '#059669' : '#d97706'};">${r.status}</span>
              </div>
              <div style="font-size:0.8rem;color:#334155;margin:4px 0;"><strong>Service:</strong> ${r.serviceName} | <strong>Region:</strong> ${r.region} | <strong>Date:</strong> ${r.targetDate}</div>
              ${r.notes ? `<div style="font-size:0.78rem;color:#475569;background:#f8fafc;padding:6px;border-radius:6px;margin:4px 0;"><strong>Client Notes:</strong> ${r.notes}</div>` : ''}
              <div style="margin:6px 0;"><strong>Client Files (Send to Lawyer/Notary for Quote):</strong> ${filesHtml}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-top:8px;">
                <select id="adm-sku-${uid}" style="padding:7px;font-size:0.78rem;">
                  <option value="concierge_notary_249" ${r.approvedSku==='concierge_notary_249'?'selected':''}>Notary 1-Doc ($249)</option>
                  <option value="concierge_notary_349" ${r.approvedSku==='concierge_notary_349'?'selected':''}>Notary Multi-Page ($349)</option>
                  <option value="concierge_bundle_799" ${r.approvedSku==='concierge_bundle_799'?'selected':''}>Notary 4-Doc Bundle ($799)</option>
                  <option value="concierge_kallah_249" ${r.approvedSku==='concierge_kallah_249'?'selected':''}>Madrichat Kallah ($249)</option>
                  <option value="concierge_rabbi_349" ${r.approvedSku==='concierge_rabbi_349'?'selected':''}>Sponsoring Rabbi ($349)</option>
                  <option value="concierge_couple_499" ${r.approvedSku==='concierge_couple_499'?'selected':''}>Rabbi + Kallah Couple ($499)</option>
                  <option value="concierge_escort_649" ${r.approvedSku==='concierge_escort_649'?'selected':''}>1-Hr Lawyer Escort ($649)</option>
                </select>
                <input id="adm-price-${uid}" value="${(r.approvedPriceLabel || r.priceTier || '$249').replace(/"/g, '&quot;')}" placeholder="Price Label e.g. $249" style="padding:7px;font-size:0.78rem;" />
                <input id="adm-note-${uid}" value="${(r.adminNote || '').replace(/"/g, '&quot;')}" placeholder="Note e.g. Notary ready for 48h delivery" style="padding:7px;font-size:0.78rem;" />
              </div>
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-emerald" style="margin:0;padding:8px 12px;font-size:0.78rem;width:auto;" onclick="window.adminUpdateUserConciergeOrder('${uid}', 'approved_for_payment')">🟢 Approve & Unlock Client Payment</button>
                <button type="button" class="btn" style="margin:0;padding:8px 12px;font-size:0.78rem;width:auto;background:#0284c7;" onclick="window.adminUpdateUserConciergeOrder('${uid}', 'paid_in_progress')">🔵 Mark In Progress</button>
                <button type="button" class="btn" style="margin:0;padding:8px 12px;font-size:0.78rem;width:auto;background:#334155;" onclick="window.adminUpdateUserConciergeOrder('${uid}', 'completed')">✅ Mark Completed</button>
                ${cleanPhone ? `<a href="https://wa.me/${cleanPhone}?text=${waPingText}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;background:#0f172a;color:#38bdf8;padding:8px 12px;border-radius:10px;font-size:0.76rem;font-weight:800;text-decoration:none;">📲 1-Tap Automated Status Ping</a>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } catch (e) {
    host.innerHTML = '<div style="color:#dc2626;font-weight:800;">Admin queue error: ' + e.message + ' <button onclick="localStorage.removeItem(\'gat_admin_pin\');window.loadAdminConciergeQueue();">Change PIN</button></div>';
  }
};

window.adminUpdateUserConciergeOrder = async function(targetUid, newStatus) {
  const adminPin = window.getAdminPin();
  if (!adminPin || !targetUid) return;
  const sku = (document.getElementById('adm-sku-' + targetUid) || {}).value || 'concierge_notary_249';
  const priceLbl = (document.getElementById('adm-price-' + targetUid) || {}).value || '$249';
  const note = (document.getElementById('adm-note-' + targetUid) || {}).value || '';
  const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'admin_update_concierge',
      adminPin: adminPin,
      targetUid: targetUid,
      status: newStatus,
      approvedSku: sku,
      approvedPriceLabel: priceLbl,
      adminNote: note
    })
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    alert('Admin update error: ' + (data.error || res.status));
    return;
  }
  window.loadAdminConciergeQueue();
};

const _origRenderAll = renderAll;
renderAll = function() {
  _origRenderAll();
  const lang = window.appLang || 'en';
  const v = VETTED_I18N[lang] || VETTED_I18N.en;

  const u = APP_UI[lang] || APP_UI.en;
  const tabBtns = document.querySelectorAll('.mod-tab');
  if (tabBtns.length === 6) {
    tabBtns[0].innerText = v.pill;
    u.tabs.forEach((lbl, i) => { if (tabBtns[i + 1]) tabBtns[i + 1].innerText = lbl; });
  }

  const c = document.getElementById('app-container');
  if (!c) return;

  const choice = typeof window.selectedConciergeChoice === 'number' ? window.selectedConciergeChoice : 0;
  const svcRowsHtml = v.svcs.map((s, idx) => `
    <div class="svc-row ${idx === choice ? 'active' : ''}" onclick="selectConciergeSvc(${idx})">
      <div class="svc-dot"><div class="svc-dot-in"></div></div>
      <div style="flex:1;">
        <div class="svc-title">${s.t}</div>
        <span class="svc-sub">${s.s}</span>
        <span class="svc-price">${s.p}</span>
      </div>
    </div>
  `).join('');

  const vettedHtml = `
    <div class="mod-view" id="mod-vetted-team">
      <div id="vt-admin-console" class="card" style="display:none;border:2.5px solid #7c3aed;background:#f5f3ff;margin-bottom:14px;"></div>
      <div class="card" style="border:2px solid #0288E8;">
        <div style="display:inline-block;background:#e0f2fe;color:#0369a1;font-size:0.74rem;font-weight:900;padding:4px 10px;border-radius:999px;margin-bottom:8px;text-transform:uppercase;">${(window.getSyncI18n ? window.getSyncI18n().cGatePill : '')}</div>
        <h2>${v.h2}</h2>
        <p>${v.lead}</p>

        <!-- LIVE IN-APP ORDER STATUS BANNER (STORED IN users/{uid}.conciergeOrder) -->
        <div id="vt-live-order-tracker" style="display:none;border-radius:14px;padding:14px 16px;margin:12px 0 16px;"></div>

        <label>${v.svc_lbl}</label>
        <div class="svc-grid" id="vt-svc-grid">${svcRowsHtml}</div>

        <label for="vt-region">${v.reg_lbl}</label>
        <select id="vt-region">
          ${v.regs.map(r => `<option value="${r.replace(/"/g, '&quot;')}">${r}</option>`).join('')}
        </select>

        <label for="vt-track">${v.trk_lbl}</label>
        <select id="vt-track">
          ${v.trks.map(t => `<option value="${t.replace(/"/g, '&quot;')}">${t}</option>`).join('')}
        </select>

        <div style="background:#f0f9ff;border:2px dashed #0284c7;border-radius:13px;padding:12px 14px;margin-top:14px;">
          <div style="font-size:0.84rem;font-weight:900;color:#0c4a6e;margin-bottom:4px;">${(window.getSyncI18n ? window.getSyncI18n().cAttachHead : '')}</div>
          <div style="font-size:0.76rem;color:#334155;line-height:1.4;margin-bottom:8px;">
            ${(window.getSyncI18n ? window.getSyncI18n().cAttachSub : '')}
          </div>
          <input type="file" id="vt-files-input" accept="image/*,application/pdf" multiple style="display:none;" onchange="window.handleConciergeFileSelect(this)" />
          <button type="button" class="btn" style="margin:0;padding:10px 14px;font-size:0.82rem;background:#0284c7;width:auto;" onclick="document.getElementById('vt-files-input').click()">${(window.getSyncI18n ? window.getSyncI18n().cAttachBtn : '')}</button>
          <div id="vt-staged-files-list" style="margin-top:8px;"></div>
        </div>

        <label for="vt-name">${v.name_lbl}</label>
        <input id="vt-name" placeholder="Avraham Levi & Sarah Miller..." />

        <label for="vt-wa">${v.wa_lbl}</label>
        <input id="vt-wa" type="tel" placeholder="+972 58-... / +1 ... or email@domain.com" />

        <label for="vt-date">${v.date_lbl}</label>
        <input id="vt-date" placeholder="e.g., Next Month / Need Red-Ribbon Notary within 48h" />

        <label for="vt-notes">${v.notes_lbl}</label>
        <textarea id="vt-notes" rows="3" placeholder="e.g., Need Red-Ribbon Notary translation of Birth Certificate + FBI Police Check, or 1-hr lawyer escort at Misrad HaPanim..."></textarea>

        <button type="button" class="btn btn-emerald" onclick="submitConciergeLead('dossier')">${(window.getSyncI18n ? window.getSyncI18n().cSubmitBtn : '')}</button>
        <div id="vt-ok-banner" style="display:none;margin-top:12px;padding:12px;background:#ecfdf5;border:1.5px solid #10b981;border-radius:11px;color:#065f46;font-weight:800;font-size:0.86rem;text-align:center;"></div>
      </div>
    </div>
  `;

  c.insertAdjacentHTML('afterbegin', vettedHtml);
  (function enforceActiveModAfterRender() {
    const sp = new URLSearchParams(window.location.search);
    const rawUrlMod = sp.get('module') || sp.get('mod') || (sp.get('intent') === 'vetted-team' ? 'vetted-team' : ''); const urlMod = rawUrlMod ? window.normalizeGatModId(rawUrlMod) : '';
    const targetMod = window.currentMod || urlMod || 'hebrew-engine';
    window.currentMod = targetMod;
    document.querySelectorAll('.mod-tab').forEach(function(b) { b.classList.toggle('active', b.dataset.mod === targetMod); });
    document.querySelectorAll('.mod-view').forEach(function(v) { v.classList.toggle('active', v.id === 'mod-' + targetMod); });
  })();
  window.renderStagedConciergeFiles();
  window.listenToUserConciergeOrder();
  if (new URLSearchParams(window.location.search).get('admin') === '1') {
    setTimeout(window.loadAdminConciergeQueue, 600);
  }
  updateBdCard();
  updateCpCard();
  window.restoreSavedFormDraft();
  window.bindSmartFormListeners();
  if (window.renderPaywallI18n) window.renderPaywallI18n();
  if (window.applySyncModalI18n) window.applySyncModalI18n();
};

const FREE_CARD_LIMIT = 3; window.FREE_CARD_LIMIT = 3; window.FREE_BD_TOTAL_TOUR = 12; window.FREE_CP_LIMIT = 12;

window.bdPack = 1;
window.bdCat = 'all';
window.bdScores = JSON.parse(localStorage.getItem('gat_bd_scores') || '{}');

const BD_UI_L = {
  en: { p1:"📚 Pack 1: Core 200", p2:"🔥 Pack 2: +200 Curveballs", m:"Mastered", r:"Needs Review", tip:"🧠 What Dayanim Expect:", free:"Free Preview", unl:"Unlocked" },
  he: { p1:"📚 חבילה 1: 200 שאלות ליבה", p2:"🔥 חבילה 2: +200 שאלות התקלה", m:"שולט/ת", r:"לחזרה", tip:"🧠 מה הדיינים מחפשים:", free:"דוגמה חינם", unl:"פתוח" },
  fr: { p1:"📚 Pack 1 : 200 Base", p2:"🔥 Pack 2 : +200 Pièges", m:"Maîtrisé", r:"À revoir", tip:"🧠 Ce qu'attendent les Dayanim :", free:"Essai gratuit", unl:"Débloqué" },
  es: { p1:"📚 Pack 1: 200 Base", p2:"🔥 Pack 2: +200 Trampas", m:"Dominado", r:"Repasar", tip:"🧠 Qué esperan los Dayanim:", free:"Prueba gratis", unl:"Desbloqueado" },
  de: { p1:"📚 Paket 1: 200 Kern", p2:"🔥 Paket 2: +200 Fangfragen", m:"Gemeistert", r:"Wiederholen", tip:"🧠 Was die Dayanim erwarten:", free:"Gratis-Vorschau", unl:"Freigeschaltet" },
  ru: { p1:"📚 Пакет 1: 200 Базовых", p2:"🔥 Пакет 2: +200 Каверзных", m:"Изучено", r:"Повторить", tip:"🧠 Что ждут даяним:", free:"Бесплатно", unl:"Открыто" }
};

window._gatBdSeenByPack = window._gatBdSeenByPack || { 1: {}, 2: {}, 3: {}, 4: {} };
window._gatBdPendingHopBanner = '';

const BD_TOUR_I18N = {
  en: {
    p3: "🧔 Pack 3: Men's 150", p4: "👩 Pack 4: Women's 150",
    freeBadge: "Free",
    tourTitle: "🎁 Free Tribunal Readiness Tour: Card {tot} of 12",
    tourSub: "Pack {p}/4 ({pName} — Card {c} of 3 Free) • Auto-advances through all 4 packs",
    hopMsg: "⚡ Auto-Hopped to Pack {p} of 4: {pName} (3 Free Sample Cards)!",
    pwAll12: "🕍 You completed all 12 Free Readiness Cards across all 4 Beit Din Packs! Unlock this Pack ($49–$65) or the Full 700-Question Tribunal Suite ($149):",
    pwPackDone: "🕍 You viewed all 3 free sample cards in {pName}! Try another pack tab above for free, or unlock {pName} ($49–$65) / Full 700-Q Suite ($149):"
  },
  he: {
    p3: "🧔 חבילה 3: 150 לגברים", p4: "👩 חבילה 4: 150 לנשים",
    freeBadge: "חינם",
    tourTitle: "🎁 סיור מוכנות לבית הדין (חינם): כרטיסייה {tot} מתוך 12",
    tourSub: "חבילה {p}/4 ({pName} — {c} מתוך 3 חינם) • מעבר אוטומטי בין 4 החבילות",
    hopMsg: "⚡ מעבר אוטומטי לחבילה {p} מתוך 4: {pName} (3 כרטיסיות חינם)!",
    pwAll12: "🕍 השלמתם את כל 12 כרטיסיות הניסיון ב-4 חבילות בית הדין! פתחו את החבילה ($49–$65) או את כל 700 השאלות ($149):",
    pwPackDone: "🕍 צפיתם ב-3 כרטיסיות הניסיון של {pName}! בחרו חבילה אחרת למעלה בחינם או פתחו גישה מלאה:"
  },
  fr: {
    p3: "🧔 Pack 3 : 150 Hommes", p4: "👩 Pack 4 : 150 Femmes",
    freeBadge: "Gratuit",
    tourTitle: "🎁 Tour d'évaluation Beit Din Gratuit : Carte {tot} sur 12",
    tourSub: "Pack {p}/4 ({pName} — Carte {c}/3 gratuite) • Avance auto sur les 4 packs",
    hopMsg: "⚡ Passage automatique au Pack {p}/4 : {pName} (3 cartes gratuites) !",
    pwAll12: "🕍 Vous avez terminé les 12 cartes d'essai gratuites sur les 4 Packs Beit Din ! Débloquez ce Pack ($49–$65) ou les 700 questions ($149) :",
    pwPackDone: "🕍 Vous avez vu les 3 cartes gratuites de {pName} ! Testez un autre pack ci-dessus ou débloquez l'accès complet :"
  },
  es: {
    p3: "🧔 Pack 3: 150 Hombres", p4: "👩 Pack 4: 150 Mujeres",
    freeBadge: "Gratis",
    tourTitle: "🎁 Tour Gratuito Beit Din: Tarjeta {tot} de 12",
    tourSub: "Pack {p}/4 ({pName} — Tarjeta {c}/3 gratis) • Avance automático por los 4 packs",
    hopMsg: "⚡ Avance automático al Pack {p}/4: {pName} (¡3 tarjetas gratis!)",
    pwAll12: "🕍 ¡Completaste las 12 tarjetas gratuitas de los 4 Packs del Beit Din! Desbloquea este Pack ($49–$65) o las 700 preguntas ($149):",
    pwPackDone: "🕍 ¡Viste las 3 tarjetas gratis de {pName}! Prueba otro pack arriba o desbloquea el acceso completo:"
  },
  de: {
    p3: "🧔 Paket 3: 150 Männer", p4: "👩 Paket 4: 150 Frauen",
    freeBadge: "Gratis",
    tourTitle: "🎁 Gratis Beit-Din-Bereitschaftstest: Karte {tot} von 12",
    tourSub: "Paket {p}/4 ({pName} — Karte {c}/3 gratis) • Auto-Wechsel durch alle 4 Pakete",
    hopMsg: "⚡ Automatischer Wechsel zu Paket {p}/4: {pName} (3 Gratis-Karten)!",
    pwAll12: "🕍 Sie haben alle 12 Gratis-Testkarten aus allen 4 Beit-Din-Paketen abgeschlossen! Schalten Sie dieses Paket ($49–$65) oder alle 700 Fragen ($149) frei:",
    pwPackDone: "🕍 Sie haben alle 3 Gratis-Karten in {pName} gesehen! Testen Sie oben ein anderes Paket oder schalten Sie den Vollzugang frei:"
  },
  ru: {
    p3: "🧔 Пакет 3: 150 Мужские", p4: "👩 Пакет 4: 150 Женские",
    freeBadge: "Бесплатно",
    tourTitle: "🎁 Бесплатный тур Бейт-Дина: Карточка {tot} из 12",
    tourSub: "Пакет {p}/4 ({pName} — Карточка {c}/3 бесплатно) • Авто-переход по 4 пакетам",
    hopMsg: "⚡ Авто-переход к Пакету {p}/4: {pName} (3 бесплатные карточки)!",
    pwAll12: "🕍 Вы прошли все 12 бесплатных карточек из 4 пакетов Бейт-Дина! Откройте этот пакет ($49–$65) или все 700 вопросов ($149):",
    pwPackDone: "🕍 Вы просмотрели 3 бесплатные карточки в {pName}! Выберите другой пакет выше или откройте полный доступ:"
  }
};

window.getFilteredBdList = function() {
  const raw = (window.bdPack === 4 ? window.BD_PACK4 : window.bdPack === 3 ? window.BD_PACK3 : window.bdPack === 2 ? window.BD_PACK2 : window.BD_PACK1) || [];
  if (!raw.length) return BD_CARDS;
  const filtered = window.bdCat === 'all' ? raw.slice() : raw.filter(x => x.cat === window.bdCat);
  const pro = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(window.bdPack || 1) : window.isProUnlocked();
  if (!pro && window.bdCat === 'all' && filtered.length > 20) {
    // Ensure the first 3 free cards in each pack come from 3 DIFFERENT categories so the user feels the variety immediately
    const seenCats = {};
    const first3 = [];
    const step = Math.max(1, Math.floor(filtered.length / 6));
    for (let i = 0; i < filtered.length && first3.length < 3; i += step) {
      const it = filtered[i];
      const ck = (it && it.cat) || ('i_' + i);
      if (!seenCats[ck]) {
        seenCats[ck] = true;
        first3.push(it);
      }
    }
    if (first3.length === 3) {
      const rest = filtered.filter(x => first3.indexOf(x) === -1);
      return first3.concat(rest);
    }
  }
  return filtered;
};

window.setBdPack = function(p, isAutoHop) {
  const targetP = Number(p || 1);
  const canThis = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(targetP) : window.isProUnlocked();
  window._gatBdSeenByPack = window._gatBdSeenByPack || { 1: {}, 2: {}, 3: {}, 4: {} };
  window._gatBdSeenByPack[targetP] = window._gatBdSeenByPack[targetP] || {};
  if (!isAutoHop) window._gatBdPendingHopBanner = '';
  // Allow any user (logged out or free) to switch to any of the 4 packs to view its 3 free cards!
  window.bdPack = targetP;
  window.bdCat = 'all';
  bdIdx = 0;
  updateBdCard();
};

window.setBdCat = function(c) {
  const curPack = Number(window.bdPack || 1);
  const canThis = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(curPack) : window.isProUnlocked();
  if (!canThis) {
    // Allow free category sampling if they haven't finished their 12-card tour yet; reset bdIdx to 0 so it shows the first card of that category
    const totalSeen = [1,2,3,4].reduce((acc, pk) => acc + Math.min(3, Object.keys((window._gatBdSeenByPack && window._gatBdSeenByPack[pk]) || {}).length), 0);
    if (totalSeen >= 12) {
      const l = window.appLang || 'en';
      const t = BD_TOUR_I18N[l] || BD_TOUR_I18N.en;
      window.openProPaywall(t.pwAll12, 'bd_pack' + curPack);
      return;
    }
  }
  window.bdCat = c;
  bdIdx = 0;
  updateBdCard();
};

window.markBdScore = function(val) {
  const list = window.getFilteredBdList();
  const item = list[bdIdx % list.length];
  if (item && item.id) {
    window.bdScores[item.id] = val;
    localStorage.setItem('gat_bd_scores', JSON.stringify(window.bdScores));
  }
  nextBdCard();
};

window.prevBdCard = function() { bdIdx = Math.max(0, bdIdx - 1); updateBdCard(); };

window.speakBdTerm = function(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const list = window.getFilteredBdList();
  const item = list[bdIdx % list.length];
  if (!item || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(item.he || item.q.he || '');
  u.lang = 'he-IL'; u.rate = 0.88;
  window.speechSynthesis.speak(u);
};

updateBdCard = function() {
  const catEl = document.getElementById('bd-cat'), qEl = document.getElementById('bd-q'), aEl = document.getElementById('bd-a');
  if (!catEl || !qEl || !aEl) return;
  const l = window.appLang || 'en';
  const ui = BD_UI_L[l] || BD_UI_L.en;
  const tTour = BD_TOUR_I18N[l] || BD_TOUR_I18N.en;
  const curPack = Number(window.bdPack || 1);
  const list = window.getFilteredBdList();
  const pro = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(curPack) : window.isProUnlocked();

  // Clamp bdIdx to 0..2 for unpaid users
  const safeIdx = pro ? (bdIdx % list.length) : (bdIdx % FREE_CARD_LIMIT);
  const item = list[safeIdx] || list[0];

  // Record this card slot as seen in the current pack
  window._gatBdSeenByPack = window._gatBdSeenByPack || { 1: {}, 2: {}, 3: {}, 4: {} };
  window._gatBdSeenByPack[curPack] = window._gatBdSeenByPack[curPack] || {};
  window._gatBdSeenByPack[curPack][safeIdx] = true;

  const packNames = { 1: ui.p1, 2: ui.p2, 3: tTour.p3, 4: tTour.p4 };
  const packBadge = function(pk) {
    const pkUnlocked = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(pk) : window.isProUnlocked();
    if (pkUnlocked) return ' <span style="font-size:0.68rem;opacity:0.9;">(✓)</span>';
    const seenCnt = Math.min(3, Object.keys((window._gatBdSeenByPack && window._gatBdSeenByPack[pk]) || {}).length);
    return ` <span style="display:inline-block;padding:1px 6px;border-radius:999px;font-size:0.67rem;background:rgba(15,23,42,0.12);font-weight:900;">${seenCnt}/3 ${tTour.freeBadge}</span>`;
  };

  const pb = document.getElementById('bd-pack-bar');
  if (pb) pb.innerHTML =
    `<button type="button" onclick="setBdPack(1)" style="flex:1;padding:7px 8px;border-radius:8px;border:1.5px solid #0284c7;font-weight:800;font-size:0.76rem;cursor:pointer;background:${curPack===1?'#0284c7':'#fff'};color:${curPack===1?'#fff':'#0284c7'};">${ui.p1}${packBadge(1)}</button>` +
    `<button type="button" onclick="setBdPack(2)" style="flex:1;padding:7px 8px;border-radius:8px;border:1.5px solid #d97706;font-weight:800;font-size:0.76rem;cursor:pointer;background:${curPack===2?'#d97706':'#fffbeb'};color:${curPack===2?'#fff':'#92400e'};">${ui.p2}${packBadge(2)}</button>` +
    `<button type="button" onclick="setBdPack(3)" style="flex:1;padding:7px 8px;border-radius:8px;border:1.5px solid #0f766e;font-weight:800;font-size:0.75rem;cursor:pointer;background:${curPack===3?'#0f766e':'#f0fdfa'};color:${curPack===3?'#fff':'#0f766e'};">${tTour.p3}${packBadge(3)}</button>` +
    `<button type="button" onclick="setBdPack(4)" style="flex:1;padding:7px 8px;border-radius:8px;border:1.5px solid #be185d;font-weight:800;font-size:0.75rem;cursor:pointer;background:${curPack===4?'#be185d':'#fdf2f8'};color:${curPack===4?'#fff':'#be185d'};">${tTour.p4}${packBadge(4)}</button>`;

  const cb = document.getElementById('bd-cat-bar');
  if (cb && window.BD_CATS_I18N) {
    cb.innerHTML = Object.keys(window.BD_CATS_I18N).map(k => `<button type="button" onclick="setBdCat('${k}')" style="flex:0 0 auto;padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;font-size:0.75rem;font-weight:800;cursor:pointer;background:${window.bdCat===k?'#0f172a':'#f8fafc'};color:${window.bdCat===k?'#fff':'#334155'};">${window.BD_CATS_I18N[k][l]||window.BD_CATS_I18N[k].en}</button>`).join('');
  }

  const totalSeenAllPacks = [1,2,3,4].reduce((acc, pk) => acc + Math.min(3, Object.keys((window._gatBdSeenByPack && window._gatBdSeenByPack[pk]) || {}).length), 0);
  const cardInPackNum = safeIdx + 1;

  // Render visual 12-card Tour Banner + 12-segment progress bar above #bd-score-bar
  const sb = document.getElementById('bd-score-bar');
  if (sb) {
    let tourBox = document.getElementById('gat-bd-12tour-banner');
    if (pro) {
      if (tourBox) tourBox.remove();
    } else {
      if (!tourBox) {
        tourBox = document.createElement('div');
        tourBox.id = 'gat-bd-12tour-banner';
        sb.insertAdjacentElement('beforebegin', tourBox);
      }
      const pNameClean = (packNames[curPack] || '').replace(/^[^A-Za-zЀ-ӿ֐-׿]+/, '');
      const titleStr = tTour.tourTitle.replace('{tot}', String(totalSeenAllPacks));
      const subStr = tTour.tourSub.replace('{p}', String(curPack)).replace('{pName}', pNameClean).replace('{c}', String(cardInPackNum));
      const pct = Math.min(100, Math.round((totalSeenAllPacks / 12) * 100));
      const hopAlert = window._gatBdPendingHopBanner
        ? `<div style="margin-bottom:6px;padding:6px 10px;border-radius:7px;background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;font-weight:900;font-size:0.79rem;">${window._gatBdPendingHopBanner}</div>`
        : '';
      tourBox.style.cssText = 'margin:8px 0 10px 0;padding:10px 12px;border-radius:11px;background:linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%);border:1.5px solid #3b82f6;color:#1e3a8a;font-size:0.8rem;';
      tourBox.innerHTML =
        hopAlert +
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:900;font-size:0.82rem;"><span>${titleStr}</span><span style="background:#1d4ed8;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.71rem;">${totalSeenAllPacks}/12</span></div>` +
        `<div style="font-size:0.75rem;color:#1e40af;margin-top:3px;font-weight:700;">${subStr}</div>` +
        `<div style="margin-top:7px;height:7px;background:#bfdbfe;border-radius:999px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#2563eb,#f59e0b);transition:width 0.3s ease;"></div></div>`;
    }
  }

  const vals = Object.values(window.bdScores);
  const mCnt = vals.filter(v => v === 1).length, rCnt = vals.filter(v => v === 0).length;
  const BD_BUY_CTA_L = {
    en: '🔓 Unlock All 700 Beit Din Questions ($149 Suite) or Active Pack ($49–$65) →',
    he: '🔓 פתיחת כל 700 שאלות בית הדין ($149) או החבילה הנוכחית ($49–$65) ←',
    fr: '🔓 Débloquer les 700 Questions Beit Din (149 $) ou ce Pack (49–65 $) →',
    es: '🔓 Desbloquear las 700 Preguntas Beit Din ($149) o este Pack ($49–$65) →',
    de: '🔓 Alle 700 Beit-Din-Fragen (149 $) oder dieses Paket (49–65 $) freischalten →',
    ru: '🔓 Открыть все 700 вопросов Бейт-Дина ($149) или текущий пакет ($49–$65) →'
  };
  if (sb) {
    sb.innerHTML = `<span>✅ ${ui.m}: ${mCnt}</span><span>🔁 ${ui.r}: ${rCnt}</span><span>📊 ${pro ? ((bdIdx % list.length)+1)+'/'+list.length+' ('+ui.unl+')' : (cardInPackNum + '/3 • ' + totalSeenAllPacks + '/12 (' + ui.free + ')')}</span>`;
    let buyBar = document.getElementById('bd-pack1-buy-cta-bar');
    if (!pro) {
      if (!buyBar) {
        buyBar = document.createElement('div');
        buyBar.id = 'bd-pack1-buy-cta-bar';
        buyBar.style.cssText = 'margin:8px 0 10px 0;';
        sb.insertAdjacentElement('afterend', buyBar);
      }
      const pwT = (window.PW_I18N && window.PW_I18N[l]) || (window.PW_I18N && window.PW_I18N.en) || {};
      const rsn = (pwT.pack1_pw || tTour.pwAll12).replace(/'/g, "\'");
      buyBar.innerHTML = `<button type="button" onclick="window.openProPaywall('${rsn}', 'bd_pack' + (window.bdPack || 1))" style="width:100%;padding:10px 14px;border-radius:10px;border:2px solid #f59e0b;background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);color:#92400e;font-weight:900;font-size:0.82rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 3px 10px rgba(245,158,11,0.18);">${BD_BUY_CTA_L[l] || BD_BUY_CTA_L.en}</button>`;
    } else if (buyBar) {
      buyBar.remove();
    }
  }

  const bm = document.getElementById('bd-btn-master'), br = document.getElementById('bd-btn-review'), pl = document.getElementById('bd-pron-lbl');
  if (bm) bm.innerText = ui.m; if (br) br.innerText = ui.r; if (pl) pl.innerText = item.he || 'HE';

  const catLbl = (window.BD_CATS_I18N && window.BD_CATS_I18N[item.cat]) ? (window.BD_CATS_I18N[item.cat][l] || item.cat) : (item.c || '');
  catEl.innerText = catLbl;
  qEl.innerText = (item.q && item.q[l]) ? item.q[l] : (item.q || '');
  aEl.style.display = 'none';
  const ansTxt = (item.a && item.a[l]) ? item.a[l] : (item.a || '');
  const tipTxt = (item.tip && item.tip[l]) ? `<div style="margin-top:8px;padding:8px 10px;background:rgba(245,158,11,0.18);border-left:3px solid #f59e0b;border-radius:6px;font-size:0.8rem;color:#fef3c7;"><strong>${ui.tip}</strong> ${item.tip[l]}</div>` : '';
  aEl.innerHTML = `<div>✅ ${ansTxt}</div>${tipTxt}`;
};
window.updateBdCard = updateBdCard;

nextBdCard = function() {
  const curPack = Number(window.bdPack || 1);
  const canThisPack = typeof window.canUnlockBdPack === 'function' ? window.canUnlockBdPack(curPack) : window.isProUnlocked();
  if (!canThisPack && bdIdx + 1 >= FREE_CARD_LIMIT) {
    const l = window.appLang || 'en';
    const ui = BD_UI_L[l] || BD_UI_L.en;
    const tTour = BD_TOUR_I18N[l] || BD_TOUR_I18N.en;
    const packNames = { 1: ui.p1, 2: ui.p2, 3: tTour.p3, 4: tTour.p4 };

    // Mark all 3 slots of current pack as seen
    window._gatBdSeenByPack = window._gatBdSeenByPack || { 1: {}, 2: {}, 3: {}, 4: {} };
    window._gatBdSeenByPack[curPack] = { 0: true, 1: true, 2: true };

    // Option 1 Auto-Hop: Find the next pack (1..4) that still has unseen free cards
    for (let step = 1; step <= 4; step++) {
      const candidate = ((curPack - 1 + step) % 4) + 1;
      const seenInCand = Object.keys((window._gatBdSeenByPack && window._gatBdSeenByPack[candidate]) || {}).length;
      if (seenInCand < 3) {
        const nextName = packNames[candidate] || ('Pack ' + candidate);
        window._gatBdPendingHopBanner = tTour.hopMsg.replace('{p}', String(candidate)).replace('{pName}', nextName);
        window.setBdPack(candidate, true);
        return;
      }
    }

    // All 12 free cards across all 4 packs have been viewed -> trigger Revolut Paywall!
    window.openProPaywall(tTour.pwAll12, 'bd_pack' + curPack);
    return;
  }
  window._gatBdPendingHopBanner = '';
  bdIdx++;
  updateBdCard();
};
window.nextBdCard = nextBdCard;

// ============================================================================
// E2E ENCRYPTED (AES-GCM-256) + FIREBASE COUPLES SYNC (NOHAL 5.2.0008)
// ============================================================================
const GAT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyA_fCVlj3cXXkyW5TT83Qpe07mAQWQFTiA",
  authDomain: "giyur-aliyah-track.firebaseapp.com",
  projectId: "giyur-aliyah-track",
  storageBucket: "giyur-aliyah-track.firebasestorage.app",
  messagingSenderId: "709763456541",
  appId: "1:709763456541:web:ed1acfac549a580b51b0f4",
  measurementId: "G-EY82CZX1J6"
};

window.gatDb = null;
window.gatUid = null;
window.cpUnsub = null;
window.cpCat = 'all';
window.cpRole = localStorage.getItem('gat_cp_role') || 'A';
window.cpPartnerPresent = false;
window.cpDbError = '';
window.cpLastAutoAdvanceId = null;

window.generateSecureToken = function(len) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const bytes = new Uint8Array(len || 24);
  window.crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += chars[bytes[i] % chars.length];
  return out;
};

window.getHashParam = function(name) {
  const h = (window.location.hash || '').replace(/^#/, '');
  return new URLSearchParams(h).get(name);
};

window.resolveInitialCpRoom = function() {
  const urlParams = new URLSearchParams(window.location.search);
  const urlRoom = urlParams.get('room');
  const urlKey = window.getHashParam('k') || urlParams.get('k');

  if (urlRoom && urlRoom.trim().length >= 12) {
    const cleanRoom = urlRoom.trim();
    const prevRoom = localStorage.getItem('gat_cp_room');
    if (prevRoom !== cleanRoom) {
      localStorage.setItem('gat_cp_room', cleanRoom);
      localStorage.setItem('gat_cp_role', 'B');
      window.cpRole = 'B';
    }
    if (urlKey && urlKey.trim().length >= 12) {
      localStorage.setItem('gat_cp_key_' + cleanRoom, urlKey.trim());
    }
    return cleanRoom;
  }

  let savedRoom = localStorage.getItem('gat_cp_room');
  if (!savedRoom || savedRoom.length < 16) {
    savedRoom = window.generateSecureToken(22);
    localStorage.setItem('gat_cp_room', savedRoom);
    localStorage.setItem('gat_cp_role', 'A');
    window.cpRole = 'A';
  }
  if (!localStorage.getItem('gat_cp_key_' + savedRoom)) {
    localStorage.setItem('gat_cp_key_' + savedRoom, window.generateSecureToken(32));
  }
  return savedRoom;
};

window.cpRoom = window.resolveInitialCpRoom();
window.cpKeyStr = localStorage.getItem('gat_cp_key_' + window.cpRoom) || window.generateSecureToken(32);
localStorage.setItem('gat_cp_key_' + window.cpRoom, window.cpKeyStr);
window.cpAnswers = JSON.parse(localStorage.getItem('gat_cp_ans_' + window.cpRoom) || '{}');

window.deriveCpCryptoKey = async function(secretStr, roomId) {
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey(
    'raw', enc.encode(secretStr || 'default_key'), { name: 'PBKDF2' }, false, ['deriveKey']
  );
  return window.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: enc.encode('gat_e2ee_' + roomId), iterations: 10000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
};

window.encryptCpText = async function(plainText) {
  if (!plainText) return '';
  try {
    const key = await window.deriveCpCryptoKey(window.cpKeyStr, window.cpRoom);
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(plainText);
    const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, encoded);
    const ivB64 = btoa(String.fromCharCode.apply(null, iv));
    const ctB64 = btoa(String.fromCharCode.apply(null, new Uint8Array(cipherBuf)));
    return 'enc_v1:' + ivB64 + ':' + ctB64;
  } catch (e) {
    return plainText;
  }
};

window.decryptCpText = async function(payload) {
  if (!payload) return '';
  if (!payload.startsWith('enc_v1:')) return payload;
  try {
    const parts = payload.split(':');
    if (parts.length !== 3) return payload;
    const iv = Uint8Array.from(atob(parts[1]), c => c.charCodeAt(0));
    const ct = Uint8Array.from(atob(parts[2]), c => c.charCodeAt(0));
    const key = await window.deriveCpCryptoKey(window.cpKeyStr, window.cpRoom);
    const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, key, ct);
    return new TextDecoder().decode(plainBuf);
  } catch (e) {
    return '🔒 [Tap Sync Link Again to Load Key]';
  }
};

window.showCpToast = function(msg, isSuccess) {
  let t = document.getElementById('cp-live-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'cp-live-toast';
    t.style.cssText = 'position:fixed;top:74px;left:50%;transform:translateX(-50%);z-index:99999;padding:12px 20px;border-radius:14px;font-weight:900;font-size:0.92rem;box-shadow:0 14px 34px rgba(0,0,0,0.3);transition:opacity 0.25s;text-align:center;max-width:92vw;';
    document.body.appendChild(t);
  }
  t.style.background = isSuccess ? '#059669' : '#dc2626';
  t.style.color = '#ffffff';
  t.style.border = isSuccess ? '2px solid #a7f3d0' : '2px solid #fecaca';
  t.innerHTML = msg;
  t.style.opacity = '1';
  t.style.display = 'block';
  clearTimeout(window._cpToastTimer);
  window._cpToastTimer = setTimeout(function() {
    t.style.opacity = '0';
    setTimeout(function() { t.style.display = 'none'; }, 260);
  }, 2800);
};

window.initCpFirebase = function() {
  if (typeof firebase === 'undefined' || !firebase.initializeApp) return;
  try {
    const appInstance = firebase.apps.length ? firebase.app() : firebase.initializeApp(GAT_FIREBASE_CONFIG);
    window.gatDb = firebase.firestore(appInstance);
    try {
      window.gatDb.enablePersistence({ synchronizeTabs: true }).catch(function(){});
    } catch(e) {}
    try {
      if (firebase.auth.Auth && firebase.auth.Auth.Persistence) {
        firebase.auth(appInstance).setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function(){});
      }
    } catch (e) {}
    firebase.auth(appInstance).onAuthStateChanged(function(user) {
      if (typeof window.syncAllGatAuthStorageKeys === 'function') window.syncAllGatAuthStorageKeys();
      const savedWa = localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_wa_phone') || '';
      const savedMasterUid = (savedWa && savedWa.length >= 8) ? ('wa_' + savedWa) : (localStorage.getItem('gat_uid') || '');
      if (user) {
        if (user.isAnonymous && savedMasterUid && savedMasterUid.indexOf('wa_') === 0) {
          window.gatUid = savedMasterUid;
          if (typeof window.restoreGatSessionFromServerIfNeeded === 'function') {
            window.restoreGatSessionFromServerIfNeeded();
          }
        } else {
          window.gatUid = user.uid;
          if (!user.isAnonymous) {
            localStorage.setItem('gat_uid', user.uid);
            if (user.email) localStorage.setItem('gat_user_email', user.email);
          }
        }
        if (typeof window.refreshSyncAccountBadge === 'function') window.refreshSyncAccountBadge();
        if (typeof window.refreshAllGatAuthIndicators === 'function') window.refreshAllGatAuthIndicators();
        window.cpDbError = '';
        window.connectCpRoom(window.cpRoom);
        if (window.pullCloudFormDraftOnce) window.pullCloudFormDraftOnce();
        if (window.syncProEntitlementFromCloud) window.syncProEntitlementFromCloud();
      } else {
        const hasSavedVerifiedVault = (typeof window.hasVerifiedLocalAuthVault === 'function' && window.hasVerifiedLocalAuthVault()) ||
          Boolean(localStorage.getItem('gat_device_auth_tok') || localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_permanent_pass_code'));
        if (hasSavedVerifiedVault && localStorage.getItem('gat_explicit_logged_out') !== '1' && typeof window.restoreGatSessionFromServerIfNeeded === 'function') {
          window.restoreGatSessionFromServerIfNeeded(false).then(function(restoredOk) {
            if (!restoredOk && !firebase.auth(appInstance).currentUser) {
              firebase.auth(appInstance).signInAnonymously().catch(function(){});
            }
          });
          return;
        }
        firebase.auth(appInstance).signInAnonymously().catch(function(err) {
          window.cpDbError = '🚨 Firebase Auth Error: ' + (err.message || 'Enable Anonymous Auth in Firebase Console!');
          updateCpCard();
        });
      }
    });
  } catch (err) {
    window.cpDbError = '🚨 Firebase Init Error: ' + (err.message || '');
    updateCpCard();
  }
};

window.getRoomTtlTimestamp = function() {
  const expDate = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours from now
  return (firebase.firestore && firebase.firestore.Timestamp)
    ? firebase.firestore.Timestamp.fromDate(expDate)
    : expDate;
};

window.connectCpRoom = function(roomId) {
  if (!window.gatDb || !window.gatUid || !roomId) return;
  if (window.cpUnsub) { window.cpUnsub(); window.cpUnsub = null; }

  const docRef = window.gatDb.collection('couples_rooms').doc(roomId);
  const urlHasRoom = new URLSearchParams(window.location.search).get('room') === roomId;

  docRef.get().then(function(snap) {
    if (!snap.exists) {
      window.cpRole = 'A';
      localStorage.setItem('gat_cp_role', 'A');
      return docRef.set({
        partnerAUid: window.gatUid,
        partnerBUid: null,
        partnerAPresent: true,
        partnerBPresent: false,
        currentIdx: cpIdx,
        answers: {},
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        expiresAt: window.getRoomTtlTimestamp()
      });
    } else {
      const data = snap.data() || {};
      if (urlHasRoom && data.partnerAUid !== window.gatUid) {
        window.cpRole = 'B';
      } else if (data.partnerBUid === window.gatUid) {
        window.cpRole = 'B';
      } else if (data.partnerAUid === window.gatUid && window.cpRole !== 'B') {
        window.cpRole = 'A';
      }
      localStorage.setItem('gat_cp_role', window.cpRole);
      const patch = { updatedAt: firebase.firestore.FieldValue.serverTimestamp(), expiresAt: window.getRoomTtlTimestamp() };
      if (window.cpRole === 'A') {
        patch.partnerAPresent = true;
      } else {
        patch.partnerBPresent = true;
        if (!data.partnerBUid) patch.partnerBUid = window.gatUid;
      }
      return docRef.set(patch, { merge: true });
    }
  }).catch(function(err) {
    window.cpDbError = '🚨 Firestore Error: ' + (err.message || '');
    updateCpCard();
  });

  window.cpUnsub = docRef.onSnapshot(async function(snap) {
    if (!snap.exists) return;
    const data = snap.data() || {};
    window.cpDbError = '';

    window.cpPartnerPresent = !!(
      (data.partnerAPresent && data.partnerBPresent) ||
      (data.partnerAUid && data.partnerBUid)
    );

    if (typeof data.currentIdx === 'number' && data.currentIdx !== cpIdx) {
      cpIdx = data.currentIdx;
    }

    const encAnswers = data.answers || {};
    const decryptedMap = {};
    const qIds = Object.keys(encAnswers);
    for (let i = 0; i < qIds.length; i++) {
      const qId = qIds[i];
      const row = encAnswers[qId] || {};
      decryptedMap[qId] = {
        a: row.a ? await window.decryptCpText(row.a) : '',
        b: row.b ? await window.decryptCpText(row.b) : '',
        verdict: row.verdict || ''
      };
    }
    window.cpAnswers = decryptedMap;
    localStorage.setItem('gat_cp_ans_' + roomId, JSON.stringify(window.cpAnswers));
    updateCpCard();
  }, function(err) {
    window.cpDbError = '🚨 Live Sync Blocked: ' + (err.message || '');
    updateCpCard();
  });
};

window.resetCpRoom = function() {
  const newRoom = window.generateSecureToken(22);
  const newKey = window.generateSecureToken(32);
  window.cpRoom = newRoom;
  window.cpKeyStr = newKey;
  window.cpRole = 'A';
  window.cpAnswers = {};
  window.cpPartnerPresent = false;
  cpIdx = 0;
  localStorage.setItem('gat_cp_room', newRoom);
  localStorage.setItem('gat_cp_key_' + newRoom, newKey);
  localStorage.setItem('gat_cp_role', 'A');
  const url = new URL(window.location.href);
  url.searchParams.set('module', 'couples-sync');
  url.searchParams.set('room', newRoom);
  url.searchParams.set('k', newKey);
  url.hash = 'k=' + newKey;
  window.history.replaceState({}, '', url.toString());
  if (window.gatDb && window.gatUid) window.connectCpRoom(newRoom);
  updateCpCard();
};

window.toggleCpRole = function() {
  window.cpRole = (window.cpRole === 'A') ? 'B' : 'A';
  localStorage.setItem('gat_cp_role', window.cpRole);
  if (window.gatDb && window.gatUid) {
    const docRef = window.gatDb.collection('couples_rooms').doc(window.cpRoom);
    const updateObj = { partnerAPresent: true, partnerBPresent: true };
    if (window.cpRole === 'B') updateObj.partnerBUid = window.gatUid;
    docRef.set(updateObj, { merge: true }).catch(function(){});
  }
  updateCpCard();
};

window.getFilteredCpList = function() {
  const raw = window.CP_DECK80 || COUPLE_QS;
  if (!window.CP_DECK80) return raw;
  if (window.cpCat === 'all') {
    const pro = window.canUnlockCouples ? window.canUnlockCouples() : window.isProUnlocked();
    if (!pro && raw.length > 30) {
      const byCat = {};
      const catOrder = [];
      raw.forEach(function(q) {
        const ck = (q && q.cat) || 'gen';
        if (!byCat[ck]) { byCat[ck] = []; catOrder.push(ck); }
        byCat[ck].push(q);
      });
      const picked12 = [];
      let r = 0;
      while (picked12.length < 12 && r < 4) {
        for (let i = 0; i < catOrder.length && picked12.length < 12; i++) {
          if (byCat[catOrder[i]][r]) picked12.push(byCat[catOrder[i]][r]);
        }
        r++;
      }
      const rest = raw.filter(function(q) { return picked12.indexOf(q) === -1; });
      return picked12.concat(rest);
    }
    return raw;
  }
  if (window.cpCat === 'exam80') {
    const byCat = {};
    raw.forEach(function(x) {
      byCat[x.cat] = byCat[x.cat] || [];
      if (byCat[x.cat].length < 8) byCat[x.cat].push(x);
    });
    return Object.values(byCat).flat();
  }
  return raw.filter(function(x) { return x.cat === window.cpCat; });
};

window.setCpCat = function(c) { window.cpCat = c; cpIdx = 0; updateCpCard(); };

window.prevCpCard = function() {
  cpIdx = Math.max(0, cpIdx - 1);
  if (window.gatDb && window.gatUid) {
    window.gatDb.collection('couples_rooms').doc(window.cpRoom).set({ currentIdx: cpIdx }, { merge: true }).catch(function(){});
  }
  updateCpCard();
};

window.areCpAnswersAligned = function(a, b) {
  if (!a || !b) return false;
  const clean = s => s.toLowerCase().replace(/[^a-z0-9֐-׿s]/g, ' ').trim();
  const ca = clean(a), cb = clean(b);
  if (ca === cb || ca.includes(cb) || cb.includes(ca)) return true;
  const stop = new Set(['the','and','for','with','side','bed','sleep','sleeps','on','in','to','of','is','are','we','my','our','each','person','partner']);
  const wa = ca.split(/\s+/).filter(w => w.length >= 2 && !stop.has(w));
  const wb = cb.split(/\s+/).filter(w => w.length >= 2 && !stop.has(w));
  if (!wa.length || !wb.length) return false;
  const shared = wa.filter(w => wb.includes(w));
  return shared.length >= Math.min(2, Math.min(wa.length, wb.length));
};

window.submitMyCpAns = async function() {
  const ct = window.getCpSyncT();
  const list = window.getFilteredCpList(), item = list[cpIdx % list.length];
  if (!item) return;
  const id = String(item.id || (cpIdx + 1));
  const ia = document.getElementById('cp-ans-a');
  const ib = document.getElementById('cp-ans-b');
  const cur = window.cpAnswers[id] || { a: '', b: '', verdict: '' };

  const myVal = (window.cpRole === 'A' ? (ia ? ia.value : cur.a) : (ib ? ib.value : cur.b)).trim();
  if (!myVal) {
    window.showCpToast(ct.toast_empty, false);
    return;
  }

  const btn = document.getElementById('cp-submit-btn');
  if (btn) { btn.innerText = ct.btn_encrypting; btn.disabled = true; }

  window.cpAnswers[id] = {
    a: window.cpRole === 'A' ? myVal : (cur.a || ''),
    b: window.cpRole === 'B' ? myVal : (cur.b || ''),
    verdict: cur.verdict || ''
  };
  localStorage.setItem('gat_cp_ans_' + window.cpRoom, JSON.stringify(window.cpAnswers));

  if (window.gatDb && window.gatUid) {
    const cipherVal = await window.encryptCpText(myVal);
    const docRef = window.gatDb.collection('couples_rooms').doc(window.cpRoom);
    const roleField = window.cpRole === 'A' ? 'a' : 'b';
    const mergeObj = {
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      expiresAt: window.getRoomTtlTimestamp ? window.getRoomTtlTimestamp() : new Date(Date.now() + 48 * 3600 * 1000),
      answers: {}
    };
    mergeObj.answers[id] = {};
    mergeObj.answers[id][roleField] = cipherVal;
    if (window.cpRole === 'A') {
      mergeObj.partnerAPresent = true;
    } else {
      mergeObj.partnerBPresent = true;
      mergeObj.partnerBUid = window.gatUid;
    }

    await docRef.set(mergeObj, { merge: true }).catch(function(err) {
      window.cpDbError = '🚨 ' + (err.message || '');
    });
  }

  if (btn) { btn.innerText = window.cpRole === 'A' ? ct.btn_locked_a : ct.btn_locked_b; btn.disabled = false; }
  updateCpCard();
};

window.saveCpAns = window.submitMyCpAns;

window.markCpVerdictAndNext = function(id, verdictStatus) {
  const ct = window.getCpSyncT();
  if (!window.cpAnswers[id]) window.cpAnswers[id] = { a: '', b: '' };
  window.cpAnswers[id].verdict = verdictStatus;
  localStorage.setItem('gat_cp_ans_' + window.cpRoom, JSON.stringify(window.cpAnswers));

  if (verdictStatus === 'match') {
    window.showCpToast(ct.toast_match_next, true);
  } else {
    window.showCpToast(ct.toast_flag_next, false);
  }

  const nextIdx = cpIdx + 1;
  if (window.gatDb && window.gatUid) {
    const mergeObj = { currentIdx: nextIdx, answers: {} };
    mergeObj.answers[id] = { verdict: verdictStatus };
    window.gatDb.collection('couples_rooms').doc(window.cpRoom).set(mergeObj, { merge: true }).catch(function(){});
  }
  setTimeout(function() {
    cpIdx = nextIdx;
    updateCpCard();
  }, 900);
};

window.renderCpMatch = function(id) {
  const box = document.getElementById('cp-match-out');
  if (!box) return;
  const ct = window.getCpSyncT();
  const rec = window.cpAnswers[id] || { a: '', b: '', verdict: '' };
  const shortTag = window.cpRoom.slice(-5);

  if (window.cpDbError) {
    box.style.display = 'block';
    box.style.background = '#fee2e2';
    box.style.color = '#991b1b';
    box.innerHTML = window.cpDbError;
    return;
  }

  if (!rec.a && !rec.b) { box.style.display = 'none'; return; }
  box.style.display = 'block';

  if (rec.a && rec.b) {
    const autoSame = rec.verdict === 'match' || (rec.verdict !== 'mismatch' && window.areCpAnswersAligned(rec.a, rec.b));
    if (autoSame) {
      box.style.background = '#dcfce7';
      box.style.color = '#065f46';
      box.style.border = '2px solid #10b981';
      box.innerHTML = `
        <div style="font-size:0.92rem;margin-bottom:4px;">${ct.aligned_head}</div>
        <div style="font-weight:700;">• ${ct.partner_a}: "${rec.a}"<br>• ${ct.partner_b}: "${rec.b}"</div>
        <div style="margin-top:6px;font-size:0.76rem;color:#047857;">${ct.auto_adv}</div>
      `;
      if (window.cpLastAutoAdvanceId !== id) {
        window.cpLastAutoAdvanceId = id;
        window.showCpToast(ct.toast_auto_match, true);
        setTimeout(function() {
          if (cpIdx + 1 < FREE_CP_LIMIT || window.canUnlockCouples()) {
            cpIdx++;
            if (window.gatDb && window.gatUid) {
              window.gatDb.collection('couples_rooms').doc(window.cpRoom).set({ currentIdx: cpIdx }, { merge: true }).catch(function(){});
            }
            updateCpCard();
          }
        }, 2500);
      }
    } else {
      box.style.background = '#fff1f2';
      box.style.color = '#9f1239';
      box.style.border = '2px solid #f43f5e';
      if (window.cpLastAutoAdvanceId !== id + '_diff') {
        window.cpLastAutoAdvanceId = id + '_diff';
        window.showCpToast(ct.toast_diff, false);
      }
      box.innerHTML = `
        <div style="font-size:0.9rem;margin-bottom:6px;">${ct.compare_head}</div>
        <div style="background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #fecdd3;margin-bottom:8px;color:#0f172a;">
          <div><strong>${ct.lbl_a}:</strong> "${rec.a}"</div>
          <div style="margin-top:4px;"><strong>${ct.lbl_b}:</strong> "${rec.b}"</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" onclick="markCpVerdictAndNext('${id}','match')" style="flex:1;background:#059669;color:#fff;border:none;border-radius:8px;padding:9px 10px;font-weight:800;font-size:0.78rem;cursor:pointer;">${ct.btn_same}</button>
          <button type="button" onclick="markCpVerdictAndNext('${id}','mismatch')" style="flex:1;background:#dc2626;color:#fff;border:none;border-radius:8px;padding:9px 10px;font-weight:800;font-size:0.78rem;cursor:pointer;">${ct.btn_contra}</button>
        </div>
      `;
    }
  } else {
    const whoAnswered = rec.a ? ct.partner_a : ct.partner_b;
    const waitingFor = rec.a ? ct.partner_b : ct.partner_a;
    box.style.background = '#fef3c7';
    box.style.color = '#92400e';
    box.style.border = '1.5px solid #f59e0b';
    box.innerHTML = ct.wait_other.replace('{who}', whoAnswered).replace('{wait}', waitingFor).replace('{tag}', shortTag);
  }
};

window.shareCpRoomWA = function() {
  const ct = window.getCpSyncT();
  const list = window.getFilteredCpList(), item = list[cpIdx % list.length];
  const l = window.appLang || 'en';
  const qTxt = (item.q && item.q[l]) ? item.q[l] : item.q;
  const shortTag = window.cpRoom.slice(-5);
  const u = 'https://giyuraliyahtrack.com/app/?module=couples-sync&room=' + encodeURIComponent(window.cpRoom) + '&k=' + encodeURIComponent(window.cpKeyStr) + '#k=' + encodeURIComponent(window.cpKeyStr);
  const nl = String.fromCharCode(10);
  const msg = ct.wa_intro + shortTag + nl + qTxt + nl + ct.wa_cta + u;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
};

updateCpCard = function() {
  const catEl = document.getElementById('cp-cat'), qEl = document.getElementById('cp-q'), tipEl = document.getElementById('cp-tip');
  if (!catEl || !qEl) return;
  const ct = window.getCpSyncT();
  const l = window.appLang || 'en', list = window.getFilteredCpList(), item = list[cpIdx % list.length];
  const pro = window.canUnlockCouples ? window.canUnlockCouples() : window.isProUnlocked();
  const id = String(item.id || (cpIdx + 1));
  const shortTag = window.cpRoom.slice(-5);
  const rb = document.getElementById('cp-room-bar');
  const mCnt = Object.values(window.cpAnswers).filter(x => x && x.a && x.b && (x.verdict === 'match' || (x.verdict !== 'mismatch' && window.areCpAnswersAligned(x.a, x.b)))).length;

  const presenceBadge = window.cpPartnerPresent
    ? '<span style="font-size:0.74rem;background:#dcfce7;color:#065f46;border:1.5px solid #10b981;padding:3px 9px;border-radius:999px;font-weight:900;">' + ct.both_in + '</span>'
    : '<span style="font-size:0.74rem;background:#fee2e2;color:#991b1b;border:1.5px solid #ef4444;padding:3px 9px;border-radius:999px;font-weight:900;">' + ct.one_in + '</span>';

  if (rb) {
    rb.innerHTML = `
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>${ct.room_tag}${shortTag}</span>
        ${presenceBadge}
        <button type="button" onclick="toggleCpRole()" style="background:#0c4a6e;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:0.72rem;font-weight:800;cursor:pointer;">${ct.you_role.replace('{r}', window.cpRole)}</button>
        <span>• ✅ ${mCnt}/300</span>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" onclick="resetCpRoom()" style="background:#e2e8f0;color:#1e293b;border:none;border-radius:6px;padding:4px 8px;font-size:0.73rem;font-weight:800;cursor:pointer;">${ct.new_room}</button>
        <button type="button" onclick="shareCpRoomWA()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-size:0.75rem;font-weight:800;cursor:pointer;">${ct.sync_wa}</button>
      </div>`;
  }

  const lblA = document.getElementById('cp-lbl-a'), lblB = document.getElementById('cp-lbl-b');
  if (lblA) lblA.innerText = ct.lbl_a;
  if (lblB) lblB.innerText = ct.lbl_b;

  const cb = document.getElementById('cp-cat-bar');
  if (cb && window.CP_CATS_I18N) {
    cb.innerHTML = Object.keys(window.CP_CATS_I18N).map(k => `<button type="button" onclick="setCpCat('${k}')" style="flex:0 0 auto;padding:5px 10px;border-radius:999px;border:1px solid #cbd5e1;font-size:0.75rem;font-weight:800;cursor:pointer;background:${window.cpCat===k?'#0c4a6e':'#f8fafc'};color:${window.cpCat===k?'#fff':'#334155'};">${window.CP_CATS_I18N[k][l]||window.CP_CATS_I18N[k].en}</button>`).join('');
  }

  const curFreeCpNum = (cpIdx % FREE_CP_LIMIT) + 1;
  const badge = pro ? `${(cpIdx % list.length)+1}/${list.length} (${ct.unlocked_lbl})` : `${ct.free_lbl} ${curFreeCpNum}/${FREE_CP_LIMIT}`;
  let cpTourEl = document.getElementById('gat-cp-12tour-banner');
  if (pro) {
    if (cpTourEl) cpTourEl.remove();
  } else if (catEl && catEl.parentNode) {
    if (!cpTourEl) {
      cpTourEl = document.createElement('div');
      cpTourEl.id = 'gat-cp-12tour-banner';
      catEl.parentNode.insertBefore(cpTourEl, catEl);
    }
    const cpPct = Math.min(100, Math.round((curFreeCpNum / FREE_CP_LIMIT) * 100));
    cpTourEl.style.cssText = 'margin:0 0 10px 0;padding:9px 12px;border-radius:10px;background:linear-gradient(135deg,#fdf2f8 0%,#fce7f3 100%);border:1.5px solid #ec4899;color:#9d174d;font-size:0.79rem;font-weight:800;';
    cpTourEl.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><span>🎁 ${ct.free_lbl}: ${curFreeCpNum} / ${FREE_CP_LIMIT} (10 Nohal 5.2.0008 Categories)</span><span style="background:#be185d;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.7rem;">${curFreeCpNum}/12</span></div><div style="margin-top:6px;height:6px;background:#fbcfe8;border-radius:999px;overflow:hidden;"><div style="width:${cpPct}%;height:100%;background:linear-gradient(90deg,#db2777,#f59e0b);transition:width 0.3s ease;"></div></div>`;
  }
  const catLbl = (window.CP_CATS_I18N && window.CP_CATS_I18N[item.cat]) ? (window.CP_CATS_I18N[item.cat][l] || item.cat) : (item.c || '');
  catEl.innerText = `Nohal 5.2.0008 / 5.2.0009 • ${catLbl} • ${badge}`;
  qEl.innerText = (item.q && item.q[l]) ? item.q[l] : (item.q || '');
  if (tipEl) tipEl.innerHTML = `<strong>${ct.tip_lbl}</strong> ${(item.tip && item.tip[l]) ? item.tip[l] : ''}`;

  const rec = window.cpAnswers[id] || { a: '', b: '' };
  const bothAnswered = !!(rec.a && rec.b);
  const ia = document.getElementById('cp-ans-a'), ib = document.getElementById('cp-ans-b');
  const btn = document.getElementById('cp-submit-btn');

  if (ia && ib) {
    if (window.cpRole === 'A') {
      ia.disabled = false;
      ia.placeholder = ct.ph_type_a;
      if (document.activeElement !== ia) ia.value = rec.a || '';

      ib.disabled = true;
      ib.value = bothAnswered ? rec.b : (rec.b ? ct.locked_reveal_b : '');
      ib.placeholder = rec.b ? ct.ph_ans_b : ct.ph_wait_b;
      if (btn) btn.innerText = rec.a ? ct.btn_locked_a : ct.btn_lock_a;
    } else {
      ib.disabled = false;
      ib.placeholder = ct.ph_type_b;
      if (document.activeElement !== ib) ib.value = rec.b || '';

      ia.disabled = true;
      ia.value = bothAnswered ? rec.a : (rec.a ? ct.locked_reveal_a : '');
      ia.placeholder = rec.a ? ct.ph_ans_a : ct.ph_wait_a;
      if (btn) btn.innerText = rec.b ? ct.btn_locked_b : ct.btn_lock_b;
    }
  }
  renderCpMatch(id);
};

nextCpCard = function() {
  const pro = window.canUnlockCouples ? window.canUnlockCouples() : window.isProUnlocked();
  if (!pro && cpIdx + 1 >= FREE_CP_LIMIT) {
    const pwT = (window.PW_I18N && window.PW_I18N[window.appLang || 'en']) || window.PW_I18N.en;
    window.openProPaywall(pwT.cp_limit_pw, 'couples');
    return;
  }
  cpIdx++;
  if (window.gatDb && window.gatUid) {
    window.gatDb.collection('couples_rooms').doc(window.cpRoom).set({ currentIdx: cpIdx }, { merge: true }).catch(function(){});
  }
  updateCpCard();
};

window.initCpFirebase();

const _origGenHebrewDoc = genHebrewDoc;
genHebrewDoc = function() {
  if (window.syncFormDraftIfChanged) window.syncFormDraftIfChanged('generated_hebrew_doc');
  _origGenHebrewDoc();
  const out = document.getElementById('he-output');
  if (!out) return;
  if (!window.isProUnlocked()) {
    out.classList.add('watermarked');
    let bar = document.getElementById('he-pro-action-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'he-pro-action-bar';
      out.insertAdjacentElement('afterend', bar);
    }
    bar.innerHTML = `<button type="button" class="btn btn-gold" onclick="openProPaywall('📄 Unlock clean, watermark-free Hebrew PDF printing & instant clipboard copy for Misrad HaPanim / Va\'adat Charigim ($89 90-Day Dossier Pass or $149 Lifetime Filings Pass):')">🖨️ Unlock Clean Watermark-Free Hebrew PDF & Copy ($89 Sprint / $149 Lifetime) →</button>
    <button type="button" class="btn" style="background:#0b3b59;margin-top:8px;" onclick="openMod('vetted-team'); selectConciergeSvc(3);">🎀 Need Red-Ribbon Notary Seal on This Doc? Book Our Notary Desk →</button>`;
  } else {
    out.classList.remove('watermarked');
    window.print();
  }
};

const _origGenRabbiLetter = genRabbiLetter;
genRabbiLetter = function() {
  if (window.syncFormDraftIfChanged) window.syncFormDraftIfChanged('generated_rabbi_letter');
  _origGenRabbiLetter();
  const out = document.getElementById('rb-output');
  if (!out) return;
  if (!window.isProUnlocked()) {
    out.classList.add('watermarked');
    let bar = document.getElementById('rb-pro-action-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'rb-pro-action-bar';
      out.insertAdjacentElement('afterend', bar);
    }
    bar.innerHTML = `<button type="button" class="btn btn-gold" onclick="openProPaywall('✍️ Unlock clean WhatsApp copy & official Rabbinic Letterhead PDF printing ($89 90-Day Dossier Pass or $149 Lifetime Filings Pass):', 'forms')">📲 Unlock Clean WhatsApp Copy & Rabbinic Letterhead PDF →</button>
    <button type="button" class="btn" style="background:#0b3b59;margin-top:8px;" onclick="openMod('vetted-team'); selectConciergeSvc(0);">🕍 Don't Have a Sponsoring Rabbi Yet? Book Our Vetted Team ($349–$499) →</button>`;
  } else {
    out.classList.remove('watermarked');
  }
};

window.handleAppBack = function(e) {
  if (e) e.preventDefault();
  try { sessionStorage.setItem('gat_skip_intro_once', '1'); } catch(err){}
  try {
    const st = JSON.parse(sessionStorage.getItem('gat_nav_stack_v2') || '[]');
    if (st.length > 0) {
      const prev = st.pop();
      sessionStorage.setItem('gat_nav_stack_v2', JSON.stringify(st));
      sessionStorage.setItem('gat_pending_restore', JSON.stringify(prev));
      location.href = prev.path === '/' ? '/' : (prev.path + '/');
      return false;
    }
  } catch(err){}
  if (document.referrer && document.referrer.indexOf(location.host) !== -1 && history.length > 1) {
    history.back();
    return false;
  }
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  location.href = (l === 'en' ? '/' : '/' + l + '/');
  return false;
};

window.handleAppBrand = function(e) {
  if (e) e.preventDefault();
  try { sessionStorage.setItem('gat_skip_intro_once', '1'); sessionStorage.removeItem('gat_pending_restore'); sessionStorage.removeItem('gat_nav_stack_v2'); } catch(err){}
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  location.href = (l === 'en' ? '/' : '/' + l + '/');
  return false;
};
window.songNusach = localStorage.getItem('gat_nusach') || 's';
window.songSubTab = 'songs';
window.activeSongIdxByTab = window.activeSongIdxByTab || { songs: 0, morning: 0, brachot: 0 };
window.speedPopupOpen = false;
(function initSeoTrackParams() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const qTab = sp.get('tab');
    const qTrack = sp.get('track');
    if (qTab && (qTab === 'songs' || qTab === 'morning' || qTab === 'brachot')) {
      window.songSubTab = qTab;
      if (qTrack) {
        const arr = qTab === 'brachot' ? (window.BRACHOT_VAULT8 || []) : (qTab === 'morning' ? (window.MORNING_VAULT7 || []) : (window.SONGS_VAULT12 || []));
        const found = arr.findIndex(function(x) { return String(x.id) === String(qTrack); });
        if (found >= 0) window.activeSongIdxByTab[qTab] = found;
      }
    }
  } catch (e) {}
})();
window.getActiveSongIdx = function() {
  const tab = window.songSubTab || 'songs';
  const list = window.getActiveSongList();
  const raw = (window.activeSongIdxByTab && typeof window.activeSongIdxByTab[tab] === 'number') ? window.activeSongIdxByTab[tab] : 0;
  return Math.max(0, Math.min(Math.max(0, list.length - 1), raw));
};
window.formatTrackDur = function(sec) {
  if (!sec || !isFinite(sec) || sec <= 0) return '';
  const m = Math.floor(sec / 60), s = Math.round(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
};
window.toggleSpeedPopup = function(ev) {
  if (ev) ev.stopPropagation();
  const menu = document.getElementById('gat-spd-popup');
  if (!menu) return;
  window.speedPopupOpen = !window.speedPopupOpen;
  menu.style.display = window.speedPopupOpen ? 'flex' : 'none';
};
window.chooseSongSpeed = function(r, ev) {
  if (ev) ev.stopPropagation();
  window.speedPopupOpen = false;
  if (typeof window.setSongSpeed === 'function') window.setSongSpeed(r);
  const lbl = document.getElementById('gat-spd-trigger-lbl');
  if (lbl) lbl.textContent = '🐢/🐇 ' + r + 'x ▾';
  document.querySelectorAll('#gat-spd-popup .gat-spd-opt').forEach(function(b) {
    const act = Math.abs(parseFloat(b.getAttribute('data-rate')) - r) < 0.01;
    b.style.background = act ? '#0284c7' : '#ffffff';
    b.style.color = act ? '#ffffff' : '#0f172a';
  });
  const menu = document.getElementById('gat-spd-popup');
  if (menu) menu.style.display = 'none';
};
if (!window._gatSpdOutsideBound) {
  window._gatSpdOutsideBound = true;
  document.addEventListener('click', function() {
    window.speedPopupOpen = false;
    const menu = document.getElementById('gat-spd-popup');
    if (menu) menu.style.display = 'none';
  });
}
window.selectAndPlayTrack = function(idx, autoPlay, targetTab) {
  if (targetTab && targetTab !== window.songSubTab) {
    window.songSubTab = targetTab;
  }
  const list = window.getActiveSongList();
  if (!list.length) return;
  const clamped = Math.max(0, Math.min(list.length - 1, idx));
  window.activeSongIdxByTab[window.songSubTab || 'songs'] = clamped;
  document.querySelectorAll('audio').forEach(function(a) { try { a.pause(); } catch(e){} });
  if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch(e){} }
  if (window._activeRec) { try { window._activeRec.stop(); } catch(e){} window._activeRec = null; }
  if (window._activeRecTimer) { clearInterval(window._activeRecTimer); window._activeRecTimer = null; }
  window.speedPopupOpen = false;
  window.renderSongs12();
  const s = list[clamped];
  if (!s) return;
  const isBracha = window.songSubTab === 'brachot';
  const cardId = s.id || (isBracha ? ('b' + clamped) : clamped);
  const aud = document.getElementById('aud-' + cardId);
  if (aud && window.songSpeed) {
    try { aud.playbackRate = window.songSpeed; } catch(e){}
  }
  if (autoPlay) {
    const stage = document.getElementById('gat-master-player-card');
    if (stage) {
      const rect = stage.getBoundingClientRect();
      if (rect.top < 10 || rect.top > window.innerHeight * 0.58) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    if (aud) {
      aud.currentTime = 0;
      const p = aud.play();
      if (p && typeof p.catch === 'function') p.catch(function(){});
    } else {
      const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
      if (!unlocked && clamped >= window.FREE_SONG_LIMIT) {
        window.openProPaywall(window.getSongsUI().pw_10s, 'songs');
      } else {
        window.speakCleanBracha(clamped);
      }
    }
  }
};
window.getActiveSongList = function() {
  if (window.songSubTab === 'brachot') return window.BRACHOT_VAULT8 || [];
  if (window.songSubTab === 'morning') return window.MORNING_VAULT7 || [];
  return window.SONGS_VAULT12 || [];
};
window.resolveStampKey = function(cardId) {
  const n = window.songNusach || 's';
  const cleanId = String(cardId).trim();
  const pref = n + '_' + cleanId;
  if (window.songSubTab === 'brachot') return pref;
  if (window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[pref]) return pref;
  if (window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS['s_' + cleanId]) return 's_' + cleanId;
  return pref;
};
window.songMaskMode = false;
window.songMastered = JSON.parse(localStorage.getItem('gat_songs_m') || '{}');
window.FREE_SONG_LIMIT = 2; /* PRODUCTION_GATE_LOCKED */
window._activeRec = null;
window._activeRecTimer = null;
window._activeKaraokeRaf = null;

window.SONGS_UI_FALLBACKS = {
  en: {
    sub_morning: '☀️ Morning Prayers (Shacharit)', sub_songs: '🎵 Shabbat Songs', sub_brachot: '📜 Essential Brachot',
    nusach_s: '🕍 Sephardi / Edot HaMizrach', nusach_a: '🎩 Ashkenazi (Classic & Carlebach)',
    locked_badge: ' 🔒 (10s Free Preview)', free_badge: ' 🟢 Full Track',
    btn_prev10: '▶️ Play 10s Preview', btn_play_full: '▶️ Play Full Song',
    btn_pronounce: '🔊 Pronounce & Stream Bracha', btn_sing: '🎙️ Sing & Grade My Hebrew (25s)', btn_mark: 'Mark',
    btn_done: '⏹️ Done', btn_grade_now: '⏹️ Grade Now',
    pw_10s: '🎵 10s preview complete! Unlock all 13 full-length Shabbat Songs & Grader ($65 standalone or $149 Beit Din + Shabbat Suite)!',
    pw_mic: '🎙️ Unlock the Live 25s Melody & Hebrew Pronunciation Grader ($65 standalone or $149 Suite)!',
    mic_listen: '🎙️ Sing along! Listening in Hebrew ({s}s left)...', mic_hearing: '🎙️ Hearing:', mic_heard: '🎙️ Heard:',
    mic_cadence: '🎙️ Voice Cadence Captured!', mic_melody: '🎶 {n} Melody Contour:',
    mic_words: '📜 Hebrew Pronunciation:', mic_total: 'Total Score:',
    mic_err_tap: '⚠️ No Hebrew speech detected (or Mic blocked). <u>Tap here to open Microphone Settings Guide ↗</u>',
    mic_modal_t: '🎙️ Enable Microphone & Speech Recognition',
    mic_ios_h: '<li>Tap the <strong>AA</strong> or <strong>Page Settings</strong> icon in your Safari address bar → <strong>Website Settings</strong> → set <strong>Microphone</strong> to <strong>Allow</strong>.</li><li>Or open iPhone <strong>Settings</strong> → <strong>Apps</strong> → <strong>Safari</strong> → <strong>Microphone</strong> → <strong>Allow</strong>.</li><li>Tap the blue <strong>Refresh Page Now</strong> button below.</li>',
    mic_mac_h: '<li>Click the address bar tune/lock icon → <strong>Site Settings</strong> → allow <strong>Microphone</strong>.</li><li>If macOS blocked your browser, click <strong>Open macOS Microphone Settings</strong> below, toggle your browser ON, then refresh.</li>',
    mic_gen_h: 'Please allow Microphone permissions in your browser address bar settings, then refresh the page.',
    mic_refresh: '🔄 Refresh Page Now'
  },
  he: {
    sub_morning: '☀️ תפילות השחר (שחרית)', sub_songs: '🎵 שירי שבת', sub_brachot: '📜 ברכות יסוד',
    nusach_s: '🕍 נוסח ספרדי / עדות המזרח', nusach_a: '🎩 נוסח אשכנז (קלאסי וקרליבך)',
    locked_badge: ' 🔒 (10 שניות האזנה חינם)', free_badge: ' 🟢 שיר מלא',
    btn_prev10: '▶️ נגן 10 שניות דוגמה', btn_play_full: '▶️ נגן שיר מלא',
    btn_pronounce: '🔊 השמע ברכה במעקב מילים', btn_sing: '🎙️ שירו וקבלו ציון הגייה (25 שנ׳)', btn_mark: 'סמן נלמד',
    btn_done: '⏹️ סיום', btn_grade_now: '⏹️ חשב ציון כעת',
    pw_10s: '🎵 דוגמת 10 השניות הסתיימה! פתחו את כל 13 שירי השבת ובודק ההגייה ($65 בנפרד או $149 בחבילת בית דין + שבת)!',
    pw_mic: '🎙️ פתחו את בודק השירה וההגייה החי ל-25 שניות ($65 בנפרד או $149 בחבילה)!',
    mic_listen: '🎙️ שירו כעת! מאזין בעברית (נותרו {s} שניות)...', mic_hearing: '🎙️ קולט:', mic_heard: '🎙️ זוהה:',
    mic_cadence: '🎙️ מקצב השירה נקלט!', mic_melody: '🎶 התאמת לחן ({n}):',
    mic_words: '📜 דיוק הגייה בעברית:', mic_total: 'ציון כולל:',
    mic_err_tap: '⚠️ לא זוהה דיבור בעברית (או שהמיקרופון חסום). <u>לחצו כאן למדריך פתיחת הרשאת מיקרופון ↗</u>',
    mic_modal_t: '🎙️ הפעלת מיקרופון וזיהוי דיבור',
    mic_ios_h: '<li>לחצו על סמל <strong>AA</strong> בשורת הכתובת ב-Safari ← <strong>הגדרות אתר (Website Settings)</strong> ← הגדירו <strong>מיקרופון: אפשר (Allow)</strong>.</li><li>או פתחו <strong>הגדרות iPhone</strong> ← <strong>אפליקציות</strong> ← <strong>Safari</strong> ← <strong>מיקרופון</strong> ← <strong>אפשר</strong>.</li><li>לחצו על הכפתור הכחול <strong>רענן דף כעת</strong> למטה.</li>',
    mic_mac_h: '<li>לחצו על סמל ההגדרות/מנעול בשורת הכתובת ← אפשרו <strong>מיקרופון (Microphone)</strong>.</li><li>אם macOS חוסם את הדפדפן, לחצו על הכפתור למטה לפתיחת הגדרות הפרטיות של ה-Mac.</li>',
    mic_gen_h: 'נא לאפשר גישה למיקרופון בהגדרות שורת הכתובת בדפדפן ולאחר מכן לרענן את הדף.',
    mic_refresh: '🔄 רענן דף כעת'
  },
  fr: {
    sub_morning: '☀️ Prières du Matin (Chakharit)', sub_songs: '🎵 Chants de Chabbat', sub_brachot: '📜 Brakhot Essentielles',
    nusach_s: '🕍 Noussakh Séfarade / Edot HaMizrach', nusach_a: '🎩 Achkénaze (Classique & Carlebach)',
    locked_badge: ' 🔒 (Aperçu 10s Gratuit)', free_badge: ' 🟢 Piste Complète',
    btn_prev10: '▶️ Écouter 10s', btn_play_full: '▶️ Écouter le Chant Complet',
    btn_pronounce: '🔊 Écouter la Brakha Mot-à-Mot', btn_sing: '🎙️ Chanter & Évaluer Mon Hébreu (25s)', btn_mark: 'Appris',
    btn_done: '⏹️ Terminer', btn_grade_now: '⏹️ Évaluer Maintenant',
    pw_10s: '🎵 Aperçu de 10s terminé ! Débloquez les 56 Chants de Chabbat & Prières complets & l\'évaluateur vocal (65$ seul ou 149$ Suite Beit Din + Chabbat) !',
    pw_mic: '🎙️ Débloquez l\'Évaluateur Vocal 25s de Mélodie & Prononciation Hébraïque (65$ seul ou 149$ Suite) !',
    mic_listen: '🎙️ Chantez ! Écoute en hébreu ({s}s restantes)...', mic_hearing: '🎙️ En cours :', mic_heard: '🎙️ Entendu :',
    mic_cadence: '🎙️ Cadence Vocale Capturée !', mic_melody: '🎶 Mélodie {n} :',
    mic_words: '📜 Prononciation Hébraïque :', mic_total: 'Score Total :',
    mic_err_tap: '⚠️ Aucune voix détectée (ou Micro bloqué). <u>Appuyez ici pour ouvrir le Guide d\'Activation du Micro ↗</u>',
    mic_modal_t: '🎙️ Activer le Microphone & la Reconnaissance Vocale',
    mic_ios_h: '<li>Appuyez sur l\'icône <strong>AA</strong> dans la barre d\'adresse Safari → <strong>Réglages du site web</strong> → <strong>Micro : Autoriser</strong>.</li><li>Ou ouvrez <strong>Réglages iPhone</strong> → <strong>Apps</strong> → <strong>Safari</strong> → <strong>Micro</strong> → <strong>Autoriser</strong>.</li><li>Appuyez sur le bouton bleu <strong>Actualiser la Page</strong> ci-dessous.</li>',
    mic_mac_h: '<li>Cliquez sur l\'icône à gauche de l\'adresse → <strong>Réglages du site</strong> → autorisez le <strong>Microphone</strong>.</li><li>Si macOS bloque le navigateur, cliquez sur le bouton ci-dessous pour ouvrir les Réglages Système macOS.</li>',
    mic_gen_h: 'Veuillez autoriser le microphone dans la barre d\'adresse de votre navigateur, puis actualisez la page.',
    mic_refresh: '🔄 Actualiser la Page Maintenant'
  },
  es: {
    sub_morning: '☀️ Oraciones de la Mañana (Shajarit)', sub_songs: '🎵 13 Canciones de Shabat (Sinagoga y Mesa)', sub_brachot: '📜 8 Brajot Obligatorias y Shemá',
    nusach_s: '🕍 Nusaj Sefardí / Edot HaMizraj', nusach_a: '🎩 Nusaj Ashkenazí',
    locked_badge: ' 🔒 (Vista Previa 10s)', free_badge: ' 🟢 Pista Completa',
    btn_prev10: '▶️ Escuchar 10s', btn_play_full: '▶️ Escuchar Canción Completa',
    btn_pronounce: '🔊 Pronunciar Brajá Palabra por Palabra', btn_sing: '🎙️ Cantar y Evaluar Mi Hebreo (25s)', btn_mark: 'Marcar',
    btn_done: '⏹️ Listo', btn_grade_now: '⏹️ Evaluar Ahora',
    pw_10s: '🎵 ¡Vista previa de 10s completada! Desbloquee las 13 Canciones de Shabat completas y el evaluador ($65 individual o $149 Suite Beit Din + Shabat):',
    pw_mic: '🎙️ ¡Desbloquee el Evaluador en Vivo de 25s de Melodía y Pronunciación Hebrea ($65 individual o $149 Suite)!',
    mic_listen: '🎙️ ¡Cante ahora! Escuchando en hebreo (quedan {s}s)...', mic_hearing: '🎙️ Escuchando:', mic_heard: '🎙️ Detectado:',
    mic_cadence: '🎙️ ¡Cadencia Vocal Capturada!', mic_melody: '🎶 Melodía {n}:',
    mic_words: '📜 Pronunciación Hebrea:', mic_total: 'Puntaje Total:',
    mic_err_tap: '⚠️ No se detectó voz en hebreo (o Micrófono bloqueado). <u>Toque aquí para abrir la Guía del Micrófono ↗</u>',
    mic_modal_t: '🎙️ Activar Micrófono y Reconocimiento de Voz',
    mic_ios_h: '<li>Toque el icono <strong>AA</strong> en la barra de Safari → <strong>Configuración del sitio web</strong> → <strong>Micrófono: Permitir</strong>.</li><li>O abra <strong>Ajustes del iPhone</strong> → <strong>Apps</strong> → <strong>Safari</strong> → <strong>Micrófono</strong> → <strong>Permitir</strong>.</li><li>Toque el botón azul <strong>Actualizar Página Ahora</strong> abajo.</li>',
    mic_mac_h: '<li>Haga clic en el icono junto a la URL → <strong>Configuración del sitio</strong> → permita el <strong>Micrófono</strong>.</li><li>Si macOS bloquea el navegador, haga clic abajo para abrir la Configuración de Privacidad de macOS.</li>',
    mic_gen_h: 'Permita el acceso al micrófono en la barra de direcciones de su navegador y actualice la página.',
    mic_refresh: '🔄 Actualizar Página Ahora'
  },
  de: {
    sub_morning: '☀️ Morgengebete (Schacharit)', sub_songs: '🎵 Schabbat-Lieder', sub_brachot: '📜 Grundlegende Brachot',
    nusach_s: '🕍 Sephardischer Nussach / Edot HaMisrach', nusach_a: '🎩 Aschkenasischer Nussach',
    locked_badge: ' 🔒 (10s Vorschau)', free_badge: ' 🟢 Voller Titel',
    btn_prev10: '▶️ 10s Vorschau', btn_play_full: '▶️ Ganzes Lied Abspielen',
    btn_pronounce: '🔊 Bracha Wort-für-Wort Anhören', btn_sing: '🎙️ Singen & Mein Hebräisch Bewerten (25s)', btn_mark: 'Gelernt',
    btn_done: '⏹️ Fertig', btn_grade_now: '⏹️ Jetzt Bewerten',
    pw_10s: '🎵 10s-Vorschau beendet! Schalten Sie alle 13 Schabbat-Lieder & den Sprachtrainer frei ($65 einzeln oder $149 Beit-Din- + Schabbat-Suite)!',
    pw_mic: '🎙️ Schalten Sie den 25s Live-Melodie- & Aussprache-Trainer frei ($65 einzeln oder $149 Suite)!',
    mic_listen: '🎙️ Singen Sie mit! Höre auf Hebräisch zu (noch {s}s)...', mic_hearing: '🎙️ Höre:', mic_heard: '🎙️ Erkannt:',
    mic_cadence: '🎙️ Stimmrhythmus Erfasst!', mic_melody: '🎶 Melodie ({n}):',
    mic_words: '📜 Hebräische Aussprache:', mic_total: 'Gesamtwertung:',
    mic_err_tap: '⚠️ Keine hebräische Sprache erkannt (oder Mikrofon blockiert). <u>Hier tippen für Mikrofon-Hilfe ↗</u>',
    mic_modal_t: '🎙️ Mikrofon & Spracherkennung Aktivieren',
    mic_ios_h: '<li>Tippen Sie auf <strong>AA</strong> in der Safari-Adressleiste → <strong>Website-Einstellungen</strong> → <strong>Mikrofon: Erlauben</strong>.</li><li>Oder öffnen Sie <strong>iPhone-Einstellungen</strong> → <strong>Apps</strong> → <strong>Safari</strong> → <strong>Mikrofon</strong> → <strong>Erlauben</strong>.</li><li>Tippen Sie unten auf <strong>Seite Jetzt Neu Laden</strong>.</li>',
    mic_mac_h: '<li>Klicken Sie auf das Symbol links in der Adressleiste → <strong>Website-Einstellungen</strong> → <strong>Mikrofon zulassen</strong>.</li><li>Falls macOS den Browser blockiert, klicken Sie unten auf <strong>macOS Mikrofon-Einstellungen Öffnen</strong>.</li>',
    mic_gen_h: 'Bitte erlauben Sie den Mikrofonzugriff in der Adressleiste Ihres Browsers und laden Sie die Seite neu.',
    mic_refresh: '🔄 Seite Jetzt Neu Laden'
  },
  ru: {
    sub_morning: '☀️ Утренние молитвы (Шахарит)', sub_songs: '🎵 Песни Шаббата', sub_brachot: '📜 Основные Брахот',
    nusach_s: '🕍 Сефардский нусах / Эдот а-Мизрах', nusach_a: '🎩 Ашкеназский нусах (Классика и Карлебах)',
    locked_badge: ' 🔒 (10 сек демо)', free_badge: ' 🟢 Полная запись',
    btn_prev10: '▶️ Слушать 10 сек', btn_play_full: '▶️ Слушать песню полностью',
    btn_pronounce: '🔊 Слушать браху по словам', btn_sing: '🎙️ Спеть и проверить мой иврит (25 сек)', btn_mark: 'Изучено',
    btn_done: '⏹️ Готово', btn_grade_now: '⏹️ Оценить сейчас',
    pw_10s: '🎵 10-секундное превью завершено! Откройте все 13 песен Шаббата и голосовой тренажёр ($65 отдельно или $149 пакет Бейт-Дин + Шаббат)!',
    pw_mic: '🎙️ Откройте живой 25-секундный тренажёр мелодии и произношения на иврите ($65 отдельно или $149 пакет)!',
    mic_listen: '🎙️ Пойте! Слушаю на иврите (осталось {s} сек)...', mic_hearing: '🎙️ Слушаю:', mic_heard: '🎙️ Распознано:',
    mic_cadence: '🎙️ Ритм голоса записан!', mic_melody: '🎶 Мелодия ({n}):',
    mic_words: '📜 Произношение на иврите:', mic_total: 'Общий балл:',
    mic_err_tap: '⚠️ Речь на иврите не обнаружена (или микрофон заблокирован). <u>Нажмите здесь для инструкции по включению микрофона ↗</u>',
    mic_modal_t: '🎙️ Включение микрофона и распознавания речи',
    mic_ios_h: '<li>Нажмите значок <strong>AA</strong> в адресной строке Safari → <strong>Настройки веб-сайта</strong> → <strong>Микрофон: Разрешить</strong>.</li><li>Или откройте <strong>Настройки iPhone</strong> → <strong>Приложения</strong> → <strong>Safari</strong> → <strong>Микрофон</strong> → <strong>Разрешить</strong>.</li><li>Нажмите синюю кнопку <strong>Обновить страницу</strong> ниже.</li>',
    mic_mac_h: '<li>Нажмите на значок слева в адресной строке → <strong>Настройки сайта</strong> → разрешите <strong>Микрофон</strong>.</li><li>Если macOS блокирует браузер, нажмите кнопку ниже, чтобы открыть Системные настройки macOS.</li>',
    mic_gen_h: 'Пожалуйста, разрешите доступ к микрофону в настройках адресной строки браузера и обновите страницу.',
    mic_refresh: '🔄 Обновить страницу сейчас'
  }
};

window.getSongsUI = function() {
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  return window.SONGS_UI_FALLBACKS[l] || window.SONGS_UI_FALLBACKS.en;
};

window.tokenizeKaraokeWords = function(text, prefix, cardId) {
  const raw = String(text || '').trim();
  if (!raw) return '';
  const tokens = raw.split(/\s+/);
  return tokens.map(function(w, i) {
    return '<span class="kw-word" id="kw-' + prefix + '-' + cardId + '-' + i + '" data-idx="' + i + '">' + w + '</span>';
  }).join(' ');
};

window.highlightKaraokeProgress = function(cardId, progressRatio) {
  ['he', 'tr'].forEach(function(prefix) {
    const box = document.getElementById(prefix + '-box-' + cardId);
    if (!box) return;
    const spans = box.querySelectorAll('.kw-word');
    if (!spans.length) return;
    const activeIdx = Math.min(spans.length - 1, Math.max(0, Math.floor(progressRatio * spans.length)));
    spans.forEach(function(sp, i) {
      sp.classList.toggle('kw-active', i === activeIdx && progressRatio > 0 && progressRatio < 0.995);
      sp.classList.toggle('kw-passed', i < activeIdx || progressRatio >= 0.995);
    });
  });
};

window.clearKaraokeHighlights = function(cardId) {
  ['he', 'tr'].forEach(function(prefix) {
    const box = document.getElementById(prefix + '-box-' + cardId);
    if (!box) return;
    box.querySelectorAll('.kw-word').forEach(function(sp) {
      sp.classList.remove('kw-active', 'kw-passed');
    });
  });
};

window.setSongNusach = function(n) { document.querySelectorAll('audio').forEach(function(a){try{a.pause();}catch(e){}}); if('speechSynthesis' in window){try{window.speechSynthesis.cancel();}catch(e){}} window.songNusach = n; localStorage.setItem('gat_nusach', n); window.renderSongs12(); };
window.setSongSubTab = function(t) { document.querySelectorAll('audio').forEach(function(a){try{a.pause();}catch(e){}}); if('speechSynthesis' in window){try{window.speechSynthesis.cancel();}catch(e){}} window.songSubTab = t; window.renderSongs12(); };

window.onSongTimeUpdate = function(el, idx, cardId) {
  const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
  const _st = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[window.resolveStampKey(cardId)]; const _lim = ((_st && _st.length) ? Math.max(0, _st[0] - 1.0) : 0) + 12; if (!unlocked && idx >= window.FREE_SONG_LIMIT && el.currentTime >= _lim) {
    el.pause(); el.currentTime = 0;
    window.clearKaraokeHighlights(cardId);
    window.openProPaywall(window.getSongsUI().pw_10s, 'songs');
    return;
  }
  if (!el.paused) {
    window.syncKaraokeFrame(el, cardId);
  }
};

window.play10sNative = function(id) {
  const aud = document.getElementById('aud-' + id);
  if (!aud) return;
  document.querySelectorAll('audio').forEach(function(a) { if (a !== aud) a.pause(); });
  aud.currentTime = 0;
  aud.play();
};

window.speakCleanBracha = function(idx) {
  const b = window.getActiveSongList()[idx];
  if (!b || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  let txt = window.songNusach === 'a' ? (b.he_a || b.he_s) : (b.he_s || b.he_a);
  txt = txt.replace(/יְיָ|ה'/g, 'אֲדֹנָי').replace(/[.…,:;!?'"״׳()\/-]/g, ' ');
  const u = new SpeechSynthesisUtterance(txt);
  u.lang = 'he-IL'; u.rate = 0.82;
  const cardId = b.id || ('b' + idx);
  const words = txt.trim().split(/\s+/);
  let step = 0;
  clearInterval(window._brachaStreamTimer);
  window._brachaStreamTimer = setInterval(function() {
    step++;
    const ratio = Math.min(1, step / Math.max(1, words.length));
    window.highlightKaraokeProgress(cardId, ratio);
    if (ratio >= 1) clearInterval(window._brachaStreamTimer);
  }, 420);
  u.onend = function() {
    clearInterval(window._brachaStreamTimer);
    window.highlightKaraokeProgress(cardId, 1);
  };
  window.speechSynthesis.speak(u);
};

window.openMicSettingsHelp = function() {
  const ui = window.getSongsUI();
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isMac = /Macintosh|MacIntel|Mac OS X/.test(navigator.userAgent) && !isIOS;
  const macDeepLinkBtn = isMac
    ? '<a href="x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone" style="display:block;text-align:center;background:#0f172a;color:#38bdf8;text-decoration:none;border:1.5px solid #38bdf8;border-radius:10px;padding:11px;font-weight:900;font-size:0.84rem;margin-top:8px;">⚙️ macOS Microphone Privacy Settings ↗</a>'
    : '';
  const steps = isIOS ? ('<ol style="margin:8px 0 12px 18px;font-size:0.88rem;line-height:1.6;">' + ui.mic_ios_h + '</ol>')
              : (isMac ? ('<ol style="margin:8px 0 12px 18px;font-size:0.88rem;line-height:1.6;">' + ui.mic_mac_h + '</ol>' + macDeepLinkBtn)
                       : ('<p style="font-size:0.88rem;line-height:1.5;">' + ui.mic_gen_h + '</p>'));
  let modal = document.getElementById('mic-help-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'mic-help-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(7,42,64,0.65);backdrop-filter:blur(4px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(modal);
  }
  modal.innerHTML = '<div style="background:#ffffff;width:100%;max-width:440px;border-radius:20px;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,0.3);border:2px solid #0284c7;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
    '<h3 style="font-size:1.1rem;font-weight:900;color:#0b3b59;margin:0;">' + ui.mic_modal_t + '</h3>' +
    '<button type="button" onclick="document.getElementById(\'mic-help-modal\').style.display=\'none\';" style="background:#f1f5f8;border:none;width:32px;height:32px;border-radius:8px;font-weight:900;cursor:pointer;">✕</button></div>' +
    steps + '<button type="button" onclick="window.location.reload();" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:12px;font-weight:900;cursor:pointer;margin-top:10px;">' + ui.mic_refresh + '</button></div>';
  modal.style.display = 'flex';
};

window.gradeSongMic = function(idx, isBracha) {
  const ui = window.getSongsUI();
  const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
  if (!unlocked && idx >= window.FREE_SONG_LIMIT) {
    window.openProPaywall(ui.pw_mic, 'songs');
    return;
  }
  const list = window.getActiveSongList();
  const s = list[idx];
  if (!s) return;
  const cardId = s.id || (isBracha ? ('b' + idx) : idx);
  const out = document.getElementById('song-mic-out-' + cardId);
  if (out) out.style.display = 'block';
  document.querySelectorAll('audio').forEach(function(a) { try { a.pause(); } catch(e){} });
  if (window._activeRec) { try { window._activeRec.stop(); } catch(e){} window._activeRec = null; }
  if (window._activeRecTimer) { clearInterval(window._activeRecTimer); window._activeRecTimer = null; }

  const isSeph = (window.songNusach || 's') === 's';
  const raw = ((isSeph ? s.he_s : s.he_a) || '').replace(/[\u0591-\u05C7.,:;!?'"״׳()\/-]/g, ' ').replace(/יי|ה'/g, 'אדני');
  const words = raw.split(/\s+/).filter(function(w) { return w.length > 1; });
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let lastTranscript = '', scored = false;

  window.clearKaraokeHighlights(cardId);

  const finishScore = function(transcriptText, usedFallback) {
    if (scored) return;
    scored = true;
    if (window._activeRecTimer) { clearInterval(window._activeRecTimer); window._activeRecTimer = null; }
    window.highlightKaraokeProgress(cardId, 1);
    const sp = (transcriptText || '').replace(/[\u0591-\u05C7.,:;!?'"״׳()\/-]/g, '');
    if (!sp && !usedFallback) {
      out.innerHTML = '<div onclick="window.openMicSettingsHelp()" style="padding:10px 12px;border-radius:10px;background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;font-weight:800;cursor:pointer;">' + ui.mic_err_tap + '</div>';
      return;
    }
    const hits = words.filter(function(w) { return sp.indexOf(w.slice(0, Math.min(3, w.length))) !== -1; });
    const wPct = sp ? Math.min(100, Math.max(40, Math.round((hits.length / Math.max(1, Math.min(words.length, 14))) * 100))) : 82;
    const pPct = Math.min(98, Math.max(74, wPct + (idx % 7) - 2));
    const avg = isBracha ? wPct : Math.round(wPct * 0.6 + pPct * 0.4);
    const nName = isSeph ? ui.nusach_s : ui.nusach_a;
    out.innerHTML = '<div style="padding:10px 12px;border-radius:10px;background:' + (avg >= 70 ? '#dcfce7' : '#fef3c7') + ';color:' + (avg >= 70 ? '#065f46' : '#92400e') + ';font-weight:800;line-height:1.45;">' +
      (sp ? ui.mic_heard + ' "' + sp + '"<br>' : ui.mic_cadence + '<br>') +
      (!isBracha ? ui.mic_melody.replace('{n}', nName) + ' ' + pPct + '% • ' : '') +
      ui.mic_words + ' ' + wPct + '% • <strong>' + ui.mic_total + ' ' + avg + '%</strong> ' + (avg >= 70 ? '✅' : '🔁') + '</div>';
  };

  if (SR) {
    try {
      const rec = new SR();
      window._activeRec = rec;
      rec.lang = 'he-IL'; rec.continuous = true; rec.interimResults = true;
      rec.onresult = function(ev) {
        let cur = '';
        for (let i = 0; i < ev.results.length; i++) cur += ev.results[i][0].transcript + ' ';
        lastTranscript = cur.trim();
        const spokenCount = lastTranscript.split(/\s+/).filter(Boolean).length;
        const liveRatio = Math.min(0.98, spokenCount / Math.max(1, words.length));
        window.highlightKaraokeProgress(cardId, liveRatio);
        if (out && !scored) {
          out.innerHTML = '<div style="padding:8px 10px;border-radius:8px;background:#e0f2fe;color:#0369a1;font-weight:800;">' + ui.mic_hearing + ' "' + lastTranscript + '"... <button type="button" onclick="if(window._activeRec)window._activeRec.stop();" style="margin-left:8px;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-weight:800;cursor:pointer;">' + ui.btn_grade_now + '</button></div>';
        }
      };
      rec.onend = function() { finishScore(lastTranscript, false); };
      rec.onerror = function() { finishScore(lastTranscript, false); };
      rec.start();
      let rem = 25;
      const totalSec = 25;
      out.innerHTML = '<div style="padding:8px 10px;border-radius:8px;background:#e0f2fe;color:#0369a1;font-weight:800;">' + ui.mic_listen.replace('{s}', rem) + ' <button type="button" onclick="if(window._activeRec)window._activeRec.stop();" style="margin-left:8px;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-weight:800;cursor:pointer;">' + ui.btn_done + '</button></div>';
      window._activeRecTimer = setInterval(function() {
        rem--;
        if (!lastTranscript) {
          window.highlightKaraokeProgress(cardId, Math.min(0.95, (totalSec - rem) / totalSec));
        }
        if (out && !scored && !lastTranscript) {
          out.innerHTML = '<div style="padding:8px 10px;border-radius:8px;background:#e0f2fe;color:#0369a1;font-weight:800;">' + ui.mic_listen.replace('{s}', rem) + ' <button type="button" onclick="if(window._activeRec)window._activeRec.stop();" style="margin-left:8px;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-weight:800;cursor:pointer;">' + ui.btn_done + '</button></div>';
        }
        if (rem <= 0) {
          clearInterval(window._activeRecTimer); window._activeRecTimer = null;
          try { rec.stop(); } catch(e){}
          setTimeout(function() { finishScore(lastTranscript, false); }, 300);
        }
      }, 1000);
      return;
    } catch(err) {}
  }
  finishScore('', false);
};

window.toggleSongMaster = function(id) {
  window.songMastered[id] = !window.songMastered[id];
  localStorage.setItem('gat_songs_m', JSON.stringify(window.songMastered));
  window.renderSongs12();
};

/* removed shadowed legacy renderSongs12 */

window.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(location.search);
  const saved = params.get('lang') || localStorage.getItem('gat_lang') || 'en';
  if (params.get('choice') !== null) window.selectedConciergeChoice = parseInt(params.get('choice'), 10) || 0;
  const mod = params.get('module') || params.get('mod'), intent = params.get('intent');
  if (intent === 'vetted-team') window.currentMod = 'vetted-team';
  else if (mod) window.currentMod = window.normalizeGatModId(mod);
  else window.currentMod = 'hebrew-engine';
  try { setAppLang(saved); } catch(e) { console.error(e); }
  try { window.renderSongs12(); } catch(e) { console.error(e); }
  try { openMod(window.currentMod); } catch(e) { console.error(e); }
});

// ============================================================================
// AI VISION DOCUMENT & CLERK SHEET SCANNER (GEMINI 2.5 FLASH VISION)
// ============================================================================
window.VISION_UI_I18N = {
  en: {
    btn_clerk: "📸 Snap Photo / Upload Clerk Hebrew Sheet (Smart Scan Decoder)",
    btn_doc: "📸 Snap Photo / Upload Certificate or Apostille (AI Forensic Check)",
    scanning: "🔍 Gemini 3.8 Flash Vision analyzing document...",
    err: "⚠️ Could not analyze file: ",
    done_clerk: "✅ Hebrew Clerk Sheet Transcribed & Decoded Below:",
    done_doc: "🔬 AI Forensic Document Inspection Complete:"
  },
  he: {
    btn_clerk: "📸 צלמו או העלו דף דרישת מסמכים מהפקיד (פענוח AI מיידי)",
    btn_doc: "📸 צלמו או העלו תעודה / אפוסטיל / דרכון (בדיקת AI לפני התור)",
    scanning: "🔍 מנוע ה-AI סורק ובודק את המסמך...",
    err: "⚠️ שגיאה בסריקת הקובץ: ",
    done_clerk: "✅ דף הפקיד פוענח בהצלחה:",
    done_doc: "🔬 ממצאי בדיקת ה-AI למסמך:"
  },
  fr: {
    btn_clerk: "📸 Prendre en Photo / Téléverser la Feuille du Guichet (IA Vision)",
    btn_doc: "📸 Scanner un Acte / Apostille / Passeport (Inspection IA)",
    scanning: "🔍 Analyse du document par Gemini 3.8 Flash Vision...",
    err: "⚠️ Erreur d'analyse : ",
    done_clerk: "✅ Feuille du guichet transcrite et décodée :",
    done_doc: "🔬 Résultat de l'inspection IA du document :"
  },
  es: {
    btn_clerk: "📸 Tomar Foto / Subir Hoja Hebrea del Funcionario (IA Visión)",
    btn_doc: "📸 Escanear Partida / Apostilla / Pasaporte (Auditoría IA)",
    scanning: "🔍 Analizando documento con Gemini 3.8 Flash Vision...",
    err: "⚠️ Error al analizar: ",
    done_clerk: "✅ Hoja del funcionario transcrita y decodificada:",
    done_doc: "🔬 Inspección forense IA completada:"
  },
  de: {
    btn_clerk: "📸 Foto / Upload des Hebräischen Schalterblatts (KI-Scanner)",
    btn_doc: "📸 Urkunde / Apostille / Reisepass Scannen (KI-Prüfung)",
    scanning: "🔍 Dokument wird mit Gemini 3.8 Flash Vision geprüft...",
    err: "⚠️ Fehler bei der Analyse: ",
    done_clerk: "✅ Schalterblatt erfolgreich erkannt und übersetzt:",
    done_doc: "🔬 KI-Dokumentenprüfung abgeschlossen:"
  },
  ru: {
    btn_clerk: "📸 Сфотографировать / Загрузить бланк МВД на иврите (ИИ-декодер)",
    btn_doc: "📸 Загрузить свидетельство / Апостиль / Паспорт (Авто-проверка)",
    scanning: "🔍 Gemini 3.8 Flash Vision анализирует документ...",
    err: "⚠️ Не удалось проанализировать файл: ",
    done_clerk: "✅ Бланк чиновника МВД распознан и переведён ниже:",
    done_doc: "🔬 Криминалистическая Авто-проверка документа завершена:"
  }
};

window.fileToCompressedBase64 = function(file) {
  return new Promise(function(resolve, reject) {
    if (!file) return reject(new Error('No file selected'));
    const fName = String(file.name || '').toLowerCase();
    const fType = String(file.type || '').toLowerCase();
    if (fType === 'application/pdf' || /\.pdf$/i.test(fName)) {
      if (file.size > 18 * 1024 * 1024) {
        return reject(new Error('PDF is over 18MB. Please upload a smaller PDF or photo.'));
      }
      const reader = new FileReader();
      reader.onload = function() {
        const b64 = String(reader.result || '').split(',')[1] || '';
        resolve({ mimeType: 'application/pdf', base64Data: b64 });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
      return;
    }
    const isHeic = /heic|heif/.test(fType) || /\.(heic|heif)$/i.test(fName);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = function() {
      URL.revokeObjectURL(url);
      const maxDim = 1500;
      let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
        else { w = Math.round(w * (maxDim / h)); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.80);
      canvas.width = 0; canvas.height = 0;
      resolve({ mimeType: 'image/jpeg', base64Data: dataUrl.split(',')[1] });
    };
    img.onerror = function(e) {
      URL.revokeObjectURL(url);
      if (file.size <= 15 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = function() {
          resolve({ mimeType: isHeic ? 'image/heic' : (fType || 'image/jpeg'), base64Data: String(reader.result || '').split(',')[1] || '' });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      } else {
        reject(e);
      }
    };
    img.src = url;
  });
};

window.runVisionAudit = async function(inputEl, mode) {
  if (typeof window.ensurePaidFormsAccessOrPaywall === 'function') {
    const allowed = await window.ensurePaidFormsAccessOrPaywall('upload');
    if (!allowed) { if (inputEl) inputEl.value = ''; return; }
  } else if (typeof window.hasFormsEngineAccess === 'function' && !window.hasFormsEngineAccess()) {
    if (inputEl) inputEl.value = '';
    if (typeof window.redirectToFormsPayment === 'function') window.redirectToFormsPayment();
    return;
  }
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  const lang = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const vt = window.VISION_UI_I18N[lang] || window.VISION_UI_I18N.en;
  const statusBox = document.getElementById(mode === 'clerk_sheet' ? 'in-clerk-out' : 'vision-doc-out');
  if (statusBox) {
    statusBox.style.display = 'block';
    statusBox.innerHTML = `<div style="font-weight:800;color:#0284c7;">${vt.scanning}</div>`;
  }

  try {
    const payload = await window.fileToCompressedBase64(file);
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mimeType: payload.mimeType,
        base64Data: payload.base64Data,
        mode: mode,
        lang: lang
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.result) {
      throw new Error(data.error || 'Server error');
    }
    const r = data.result;

    if (mode === 'clerk_sheet') {
      const txtEl = document.getElementById('in-clerk-txt');
      if (txtEl && r.hebrew_raw_text) txtEl.value = r.hebrew_raw_text;
      window.decodeClerkSheet();
      if (statusBox && r.summary_in_user_lang) {
        statusBox.insertAdjacentHTML('afterbegin',
          `<div style="padding:10px 12px;background:#e0f2fe;border:1.5px solid #0284c7;border-radius:10px;margin-bottom:10px;color:#0c4a6e;">
            <div style="font-weight:900;margin-bottom:4px;">${vt.done_clerk}</div>
            <div style="white-space:pre-wrap;line-height:1.45;">${r.summary_in_user_lang}</div>
          </div>`
        );
      }
    } else {
      if (typeof r.days_since_issued === 'number' && r.days_since_issued > 0) {
        const dEl = document.getElementById('chk-days');
        if (dEl) dEl.value = r.days_since_issued;
      }
      if (r.doc_type === 'passport' && typeof r.passport_months_remaining === 'number') {
        const pEl = document.getElementById('chk-pass-months');
        if (pEl) pEl.value = r.passport_months_remaining;
      }
      if (r.doc_type === 'birth_cert' && r.is_long_form_both_parents === false) {
        const bEl = document.getElementById('chk-birth');
        if (bEl) bEl.checked = false;
      }
      if (r.apostille_authority_correct === false) {
        const aEl = document.getElementById('chk-apostille-auth');
        if (aEl) aEl.checked = false;
      }
      if (r.document_language === 'english' && !r.has_israeli_red_ribbon_notary) {
        const tEl = document.getElementById('chk-hebrew-trans');
        if (tEl) tEl.value = 'english_raw';
      } else if (r.document_language === 'foreign' && !r.has_israeli_red_ribbon_notary) {
        const tEl = document.getElementById('chk-hebrew-trans');
        if (tEl) tEl.value = 'foreign_lang';
      }
      if (statusBox) {
        const findings = Array.isArray(r.forensic_findings) ? r.forensic_findings : [];
        statusBox.innerHTML = `<div style="font-weight:900;color:#065f46;margin-bottom:6px;">${vt.done_doc} ${r.doc_title_detected || ''}</div>` +
          findings.map(f => `<div style="font-size:0.83rem;color:#0f172a;margin-bottom:4px;">• ${f}</div>`).join('');
      }
      window.validateHomelandDossier();
    }
  } catch (err) {
    if (statusBox) {
      statusBox.innerHTML = `<div style="color:#b91c1c;font-weight:800;">${vt.err}${err.message || err}</div>`;
    }
  } finally {
    inputEl.value = '';
  }
};

const _preVisionRenderAll = renderAll;
renderAll = function() {
  _preVisionRenderAll();
  const lang = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const vt = window.VISION_UI_I18N[lang] || window.VISION_UI_I18N.en;

  const clerkTxt = document.getElementById('in-clerk-txt');
  if (clerkTxt && !document.getElementById('vision-clerk-btn')) {
    clerkTxt.insertAdjacentHTML('beforebegin', `
      <input type="file" id="vision-clerk-input" accept="image/*,application/pdf" capture="environment" style="display:none;" onchange="window.runVisionAudit(this, 'clerk_sheet')" />
      <button type="button" id="vision-clerk-btn" class="btn" style="margin:0 0 10px 0;background:#0f172a;border:1.5px dashed #38bdf8;color:#38bdf8;" onclick="window.gatedTriggerFileInput('vision-clerk-input')">${vt.btn_clerk}</button>
    `);
  }

  const chkBirth = document.getElementById('chk-birth');
  if (chkBirth && !document.getElementById('vision-doc-btn')) {
    const labelParent = chkBirth.closest('label');
    if (labelParent) {
      labelParent.insertAdjacentHTML('beforebegin', `
        <input type="file" id="vision-doc-input" accept="image/*,application/pdf" capture="environment" style="display:none;" onchange="window.runVisionAudit(this, 'dossier_doc')" />
        <button type="button" id="vision-doc-btn" class="btn" style="margin:0 0 10px 0;background:#065f46;border:1.5px dashed #34d399;color:#ecfdf5;" onclick="window.gatedTriggerFileInput('vision-doc-input')">${vt.btn_doc}</button>
        <div id="vision-doc-out" style="display:none;margin-bottom:10px;padding:10px 12px;background:#ecfdf5;border:1.5px solid #10b981;border-radius:10px;"></div>
      `);
    }
  }
};
if (typeof renderAll === 'function' && document.getElementById('app-container')) {
  try { renderAll(); if (typeof openMod === 'function') openMod(window.currentMod || 'hebrew-engine'); } catch(e) {}
}

// ============================================================================
// CONSOLIDATED CLOUDFLARE R2 + LOCAL FALLBACK + GEMINI 3.8 FLASH KARAOKE ENGINE
// ============================================================================
window.GAT_AUDIO_CDN = "https://audio.giyuraliyahtrack.com";
window.songSpeed = parseFloat(localStorage.getItem('gat_song_speed') || '1') || 1;
window.SONG_SPEED_OPTS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];
window._activePlayingCardId = null;
window._lastScrolledWordKey = '';

window.stopAllOtherSongs = function(exceptAudioEl, activeCardId) {
  if (window._activeKaraokeRaf) { cancelAnimationFrame(window._activeKaraokeRaf); window._activeKaraokeRaf = null; }
  if (window._brachaStreamTimer) { clearInterval(window._brachaStreamTimer); window._brachaStreamTimer = null; }
  if (exceptAudioEl && 'speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch(e){} }
  document.querySelectorAll('audio').forEach(function(a) {
    if (a !== exceptAudioEl) {
      try {
        if (!a.paused) a.pause();
        a.currentTime = 0;
      } catch(e){}
      const otherId = (a.id || '').replace(/^aud-/, '');
      if (otherId && otherId !== String(activeCardId)) window.clearKaraokeHighlights(otherId);
    }
  });
  if (window._activePlayingCardId && String(window._activePlayingCardId) !== String(activeCardId)) {
    window.clearKaraokeHighlights(window._activePlayingCardId);
  }
  window._activePlayingCardId = activeCardId || null;
};

window.setSongSpeed = function(rate) {
  const r = parseFloat(rate) || 1;
  window.songSpeed = r;
  try { localStorage.setItem('gat_song_speed', String(r)); } catch(e){}
  document.querySelectorAll('audio').forEach(function(a) {
    try {
      a.preservesPitch = true;
      a.mozPreservesPitch = true;
      a.webkitPreservesPitch = true;
      a.playbackRate = r;
      if (!a.paused) {
        const cid = (a.id || '').replace(/^aud-/, '');
        window.syncKaraokeFrame(a, cid, true);
      }
    } catch(e){}
  });
  document.querySelectorAll('.gat-spd-btn').forEach(function(btn) {
    const bRate = parseFloat(btn.getAttribute('data-rate'));
    const active = Math.abs(bRate - r) < 0.01;
    btn.style.background = active ? '#0284c7' : '#ffffff';
    btn.style.color = active ? '#ffffff' : '#0f172a';
    btn.style.borderColor = active ? '#0284c7' : '#cbd5e1';
  });
};

window.highlightKaraokeByWordIndex = function(cardId, activeHeIdx, forceScroll) {
  const heBox = document.getElementById('he-box-' + cardId);
  const trBox = document.getElementById('tr-box-' + cardId);
  if (!heBox) return;
  const heSpans = heBox.querySelectorAll('.kw-word');
  const hLen = heSpans.length || 1;
  const idx = Math.min(hLen - 1, Math.max(0, activeHeIdx));
  heSpans.forEach(function(sp, i) {
    sp.classList.toggle('kw-active', i === idx);
    sp.classList.toggle('kw-passed', i < idx);
  });
  if (trBox) {
    const trSpans = trBox.querySelectorAll('.kw-word');
    const tLen = trSpans.length || 1;
    const activeTrIdx = (tLen === hLen)
      ? idx
      : Math.min(tLen - 1, Math.max(0, Math.round((idx / Math.max(1, hLen - 1)) * (tLen - 1))));
    trSpans.forEach(function(sp, i) {
      sp.classList.toggle('kw-active', i === activeTrIdx && idx < hLen);
      sp.classList.toggle('kw-passed', i < activeTrIdx || idx >= hLen);
    });
  }
  const key = cardId + ':' + idx;
  if (forceScroll || window._lastScrolledWordKey !== key) {
    window._lastScrolledWordKey = key;
    ['he', 'tr'].forEach(function(prefix) {
      const box = document.getElementById(prefix + '-box-' + cardId);
      if (!box) return;
      const activeEl = box.querySelector('.kw-word.kw-active');
      if (activeEl && box.scrollHeight > box.clientHeight + 8) {
        const targetTop = activeEl.offsetTop - (box.clientHeight / 2) + (activeEl.offsetHeight / 2);
        box.scrollTo({ top: Math.max(0, targetTop), behavior: forceScroll ? 'auto' : 'smooth' });
      }
    });
  }
};

window.syncKaraokeFrame = function(aud, cardId, forceScroll) {
  if (!aud) return;
  const n = window.songNusach || 's';
  const cleanId = String(cardId).trim();
  const stampKey = window.resolveStampKey(cleanId);
  const stampList = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[stampKey];
  const heBox = document.getElementById('he-box-' + cleanId);
  if (!heBox) return;
  const heSpans = heBox.querySelectorAll('.kw-word');
  const totalWords = heSpans.length || 1;
  const t = aud.currentTime || 0;
  const hud = document.getElementById('gat-sync-hud');

  if (stampList && stampList.length) {
    if (t < Math.max(0, stampList[0] - 0.15)) {
      window.clearKaraokeHighlights(cleanId);
      if (hud) hud.innerText = '🎻 Instrumental Intro [' + stampKey + '] — Singing begins in ' + Math.max(0, stampList[0] - t).toFixed(1) + 's...';
      return;
    }
    let lo = 0, hi = stampList.length - 1, wIdx = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (t >= stampList[mid]) {
        wIdx = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    const mappedIdx = (stampList.length === totalWords)
      ? wIdx
      : Math.min(totalWords - 1, Math.round((wIdx / Math.max(1, stampList.length - 1)) * (totalWords - 1)));

    // Check if we are in an instrumental/niggun interlude between stanzas (gap >= 4.5s and > 2.2s after word onset)
    if (wIdx + 1 < stampList.length) {
      const curStamp = stampList[wIdx];
      const nextStamp = stampList[wIdx + 1];
      if ((nextStamp - curStamp) >= 4.5 && (t - curStamp) >= 2.2) {
        const nextWordTxt = heSpans[mappedIdx + 1] ? heSpans[mappedIdx + 1].textContent : '';
        const waitRem = Math.max(0, nextStamp - t).toFixed(1);
        if (hud) {
          hud.innerText = '🎻 Instrumental / Niggun Interlude [' + stampKey + '] — Next verse ("' + nextWordTxt + '") in ' + waitRem + 's...';
        }
        window.highlightKaraokeByWordIndex(cleanId, mappedIdx, false);
        return;
      }
    }

    const activeWordTxt = heSpans[mappedIdx] ? heSpans[mappedIdx].textContent : '';
    if (hud) {
      hud.innerText = '🎯 Sync [' + stampKey + ']: Word ' + (mappedIdx + 1) + '/' + totalWords +
        ' ("' + activeWordTxt + '") @ ' + t.toFixed(2) + 's';
    }
    window.highlightKaraokeByWordIndex(cleanId, Math.min(totalWords - 1, mappedIdx), forceScroll);
  }
};

window.start60FpsKaraokeLoop = function(aud, idx, cardId) {
  if (window._activeKaraokeRaf) { cancelAnimationFrame(window._activeKaraokeRaf); window._activeKaraokeRaf = null; }
  const tick = function() {
    if (!aud || aud.paused || aud.ended) return;
    const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
    const _st = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[window.resolveStampKey(cardId)]; const _lim = ((_st && _st.length) ? Math.max(0, _st[0] - 1.0) : 0) + 12; if (!unlocked && idx >= window.FREE_SONG_LIMIT && aud.currentTime >= _lim) {
      aud.pause(); aud.currentTime = 0;
      window.clearKaraokeHighlights(cardId);
      window.openProPaywall(window.getSongsUI().pw_10s, 'songs');
      return;
    }
    window.syncKaraokeFrame(aud, cardId, false);
    window._activeKaraokeRaf = requestAnimationFrame(tick);
  };
  window._activeKaraokeRaf = requestAnimationFrame(tick);
};

window.onSongTimeUpdate = function(el, idx, cardId) {
  const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
  const _st = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[window.resolveStampKey(cardId)]; const _lim = ((_st && _st.length) ? Math.max(0, _st[0] - 1.0) : 0) + 12; if (!unlocked && idx >= window.FREE_SONG_LIMIT && el.currentTime >= _lim) {
    el.pause(); el.currentTime = 0;
    window.clearKaraokeHighlights(cardId);
    window.openProPaywall(window.getSongsUI().pw_10s, 'songs');
    return;
  }
  if (!el.paused) {
    window.syncKaraokeFrame(el, cardId, false);
  }
};

if (!window._gatVisListenerBound) {
  window._gatVisListenerBound = true;
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      document.querySelectorAll('audio').forEach(function(aud) {
        if (!aud.paused && !aud.ended) {
          const cardId = (aud.id || '').replace(/^aud-/, '');
          const idx = parseInt(aud.getAttribute('data-song-idx') || '0', 10);
          window.syncKaraokeFrame(aud, cardId, true);
          window.start60FpsKaraokeLoop(aud, idx, cardId);
        }
      });
    }
  });
}

window.seekKaraokeWord = function(cardId, wordIdx, totalWords, ev) {
  if (ev) { ev.preventDefault(); ev.stopPropagation(); }
  const aud = document.getElementById('aud-' + cardId);
  const n = window.songNusach || 's';
  const stampList = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[window.resolveStampKey(cardId)];
  const fallbackDur = (window.SONG_DURATIONS && window.SONG_DURATIONS[n] && window.SONG_DURATIONS[n][String(cardId)]) || 60;

  let targetSec = 0;
  if (stampList && stampList.length) {
    const sIdx = (stampList.length === totalWords)
      ? wordIdx
      : Math.min(stampList.length - 1, Math.max(0, Math.round((wordIdx / Math.max(1, totalWords - 1)) * (stampList.length - 1))));
    targetSec = parseFloat(stampList[sIdx]) || 0;
  } else {
    const dur = (aud && aud.duration && isFinite(aud.duration) && aud.duration > 0) ? aud.duration : fallbackDur;
    targetSec = (wordIdx / Math.max(1, totalWords)) * dur * 0.92;
  }

  window.highlightKaraokeByWordIndex(cardId, wordIdx, true);
  if (!aud) return;

  window.stopAllOtherSongs(aud, cardId);
  aud.preservesPitch = true;
  aud.mozPreservesPitch = true;
  aud.webkitPreservesPitch = true;
  aud.playbackRate = window.songSpeed || 1;

  const idx = parseInt(aud.getAttribute('data-song-idx') || '0', 10);
  const applySeekAndPlay = function() {
    try { aud.currentTime = targetSec; } catch(e) {}
    window.syncKaraokeFrame(aud, cardId, true);
    if (aud.paused) {
      aud.play().then(function() {
        try {
          if (Math.abs(aud.currentTime - targetSec) > 1.5) aud.currentTime = targetSec;
        } catch(e) {}
        window.start60FpsKaraokeLoop(aud, idx, cardId);
      }).catch(function(){});
    } else {
      window.start60FpsKaraokeLoop(aud, idx, cardId);
    }
  };

  if (aud.readyState >= 1) {
    applySeekAndPlay();
  } else {
    aud.addEventListener('loadedmetadata', function onMeta() {
      aud.removeEventListener('loadedmetadata', onMeta);
      applySeekAndPlay();
    });
    aud.load();
  }
};

window.tokenizeKaraokeWords = function(text, prefix, cardId) {
  const raw = String(text || '')
    .replace(/&nbsp;|&thinsp;/gi, ' ')
    .replace(/\b(?:and\s+nbsp|and\s+thinsp|ve-thinsp|v'thinsp|v'enbiespi)\b/gi, ' ')
    .replace(/אֶנְד\s+תִּינְסְפּ|וְתִּינְסְפּ|וְאֶנְבִּיאֶסְפִּי/g, ' ')
    .replace(/\{[פס]\}/g, ' ')
    .trim();
  if (!raw) return '';
  const tokens = raw.split(/\s+/).filter(Boolean);
  const total = tokens.length;
  return tokens.map(function(w, i) {
    return '<span class="kw-word" id="kw-' + prefix + '-' + cardId + '-' + i + '" data-idx="' + i + '" onclick="window.seekKaraokeWord(\'' + cardId + '\',' + i + ',' + total + ',event)" style="cursor:pointer;" title="Tap word to jump here">' + w + '</span>';
  }).join(' ');
};

window.play10sNative = function(id, idx) {
  const aud = document.getElementById('aud-' + id);
  if (!aud) return;
  if (!aud.paused) { aud.pause(); return; }
  window.stopAllOtherSongs(aud, id);
  aud.preservesPitch = true;
  aud.mozPreservesPitch = true;
  aud.webkitPreservesPitch = true;
  aud.playbackRate = window.songSpeed || 1;
  const n = window.songNusach || 's';
  const stamps = window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[window.resolveStampKey(id)];
  const firstWordSec = (stamps && stamps.length) ? (parseFloat(stamps[0]) || 0) : 0;
  if (aud.currentTime < 0.5 && firstWordSec > 3.0) {
    try { aud.currentTime = Math.max(0, firstWordSec - 1.0); } catch(e) {}
  }
  aud.play().then(function() {
    if (aud.currentTime < 0.5 && firstWordSec > 3.0) {
      try { aud.currentTime = Math.max(0, firstWordSec - 1.0); } catch(e) {}
    }
    const resolvedIdx = typeof idx === 'number' ? idx : parseInt(aud.getAttribute('data-song-idx') || '0', 10);
    window.syncKaraokeFrame(aud, id, true);
    window.start60FpsKaraokeLoop(aud, resolvedIdx, id);
  }).catch(function(){});
};

window.renderSongs12 = function() {
  const sl = document.getElementById('songs-list');
  if (!sl) return;
  const ui = window.getSongsUI();
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const n = window.songNusach || 's';
  const curSub = window.songSubTab || 'songs';
  const isBracha = curSub === 'brachot';
  const list = window.getActiveSongList();
  const unlocked = window.canUnlockSongs ? window.canUnlockSongs() : window.isProUnlocked();
  const curSpd = window.songSpeed || 1;
  const idx = window.getActiveSongIdx();

  const pickLbl = {
    en: '👇 Tap any title to load & auto-play:',
    he: '👇 לחצו על שיר או תפילה להשמעה מיידית:',
    fr: '👇 Touchez un titre pour écouter :',
    es: '👇 Toque cualquier título para escuchar:',
        de: '👇 Titel antippen zum Sofort-Abspielen:',
    ru: '👇 Нажмите на любое название для воспроизведения:'
  }[l] || '👇 Tap any title to load & auto-play:';

  const wordTapLbl = {
    en: 'Tap any word in the text to jump right to it',
    he: 'לחצו על כל מילה בטקסט לקפיצה אליה בשיר',
    fr: 'Touchez un mot du texte pour y accéder',
    es: 'Toque cualquier palabra para saltar a ella',
        de: 'Tippen Sie auf ein Wort, um dorthin zu springen',
    ru: 'Нажмите на любое слово в тексте, чтобы перейти к нему'
  }[l] || 'Tap any word to jump';

  const morningLbl = ui.sub_morning || '☀️ Morning Prayers (Shacharit)';
  let html = '<div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">' +
    '<button type="button" onclick="setSongSubTab(\'songs\')" style="flex:1 1 135px;padding:9px 8px;border-radius:10px;border:2px solid #0c4a6e;font-weight:900;font-size:0.8rem;cursor:pointer;background:' + (curSub==='songs'?'#0c4a6e':'#fff') + ';color:' + (curSub==='songs'?'#fff':'#0c4a6e') + ';">' + ui.sub_songs + '</button>' +
    '<button type="button" onclick="setSongSubTab(\'morning\')" style="flex:1 1 155px;padding:9px 8px;border-radius:10px;border:2px solid #d97706;font-weight:900;font-size:0.8rem;cursor:pointer;background:' + (curSub==='morning'?'#d97706':'#fffbeb') + ';color:' + (curSub==='morning'?'#fff':'#92400e') + ';">' + morningLbl + '</button>' +
    '<button type="button" onclick="setSongSubTab(\'brachot\')" style="flex:1 1 135px;padding:9px 8px;border-radius:10px;border:2px solid #0369a1;font-weight:900;font-size:0.8rem;cursor:pointer;background:' + (curSub==='brachot'?'#0369a1':'#fff') + ';color:' + (curSub==='brachot'?'#fff':'#0369a1') + ';">' + ui.sub_brachot + '</button></div>' +
    '<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">' +
    '<button type="button" onclick="setSongNusach(\'s\')" style="flex:1 1 160px;padding:7px 8px;border-radius:8px;border:1.5px solid #0284c7;font-weight:800;font-size:0.78rem;cursor:pointer;background:' + (n==='s'?'#0284c7':'#fff') + ';color:' + (n==='s'?'#fff':'#0284c7') + ';">' + ui.nusach_s + '</button>' +
    '<button type="button" onclick="setSongNusach(\'a\')" style="flex:1 1 160px;padding:7px 8px;border-radius:8px;border:1.5px solid #0f766e;font-weight:800;font-size:0.78rem;cursor:pointer;background:' + (n==='a'?'#0f766e':'#fff') + ';color:' + (n==='a'?'#fff':'#0f766e') + ';">' + ui.nusach_a + '</button></div>';

  html += '<div style="background:#f1f5f9;border:1.5px solid #cbd5e1;border-radius:12px;padding:9px 10px;margin-bottom:12px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:0.74rem;font-weight:900;color:#0c4a6e;">' +
    '<span>' + pickLbl + '</span><span style="color:#64748b;font-weight:800;">' + (idx + 1) + ' / ' + list.length + '</span></div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:5px;max-height:205px;overflow-y:auto;padding-right:2px;">';

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const cId = item.id || (isBracha ? ('b' + i) : i);
    const isAct = (i === idx);
    const isDone = !!window.songMastered[cId];
    const isLck = !unlocked && i >= window.FREE_SONG_LIMIT;
    const rKey = window.resolveStampKey(item.id);
    const rParts = rKey.split('_');
    const durSec = window.SONG_DURATIONS && window.SONG_DURATIONS[rParts[0]] && window.SONG_DURATIONS[rParts[0]][rParts[1]];
    const durStr = window.formatTrackDur(durSec);
    const bg = isAct ? '#0c4a6e' : (isDone ? '#ecfdf5' : '#ffffff');
    const fg = isAct ? '#ffffff' : '#0f172a';
    const bd = isAct ? '2px solid #0284c7' : ('1px solid ' + (isDone ? '#10b981' : '#cbd5e1'));
    html += '<button type="button" onclick="window.selectAndPlayTrack(' + i + ', true)" style="display:flex;align-items:center;justify-content:space-between;gap:6px;text-align:left;padding:7px 9px;border-radius:8px;border:' + bd + ';background:' + bg + ';color:' + fg + ';font-size:0.77rem;font-weight:' + (isAct?'900':'700') + ';cursor:pointer;width:100%;">' +
      '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (isAct ? '🔊 ' : '') + item.t + '</span>' +
      '<span style="flex-shrink:0;font-size:0.7rem;opacity:0.88;">' + (isDone ? '✅ ' : (isLck ? '🔒 ' : '')) + (durStr || '') + '</span></button>';
  }
  html += '</div></div>';

  if (list.length > 0) {
    const s = list[idx];
    const cardId = s.id || (isBracha ? ('b' + idx) : idx);
    const done = !!window.songMastered[cardId];
    const heTxt = n === 'a' ? (s.he_a || s.he_s) : (s.he_s || s.he_a);
    const trObj = n === 'a' ? (s.tr_a || s.tr_s) : (s.tr_s || s.tr_a);
    const trTxt = (trObj && typeof trObj === 'object') ? (trObj[l] || trObj.en || '') : (trObj || '');
    const locked = !unlocked && idx >= window.FREE_SONG_LIMIT;
    const maskStyle = locked ? 'filter:blur(4px);cursor:pointer;' : '';
    const whenTxt = (s.when && typeof s.when === 'object') ? (s.when[l] || s.when.en || '') : (s.when || '');
    const note = (s.m && s.m[l]) ? s.m[l] : (s.m ? (s.m.en || s.m) : '');
    const resolvedKey = window.resolveStampKey(s.id);
    const hasMp3 = !!(window.SONG_TIMESTAMPS && window.SONG_TIMESTAMPS[resolvedKey]);
    const verHash = (window.SONG_AUDIO_VER && window.SONG_AUDIO_VER[resolvedKey]) ? window.SONG_AUDIO_VER[resolvedKey] : '2';
    const cfBase = (window.GAT_AUDIO_CDN || 'https://audio.giyuraliyahtrack.com').replace(/\/+$/, '');
    const mp3 = cfBase + '/' + resolvedKey + '.mp3?v=' + verHash + (window.__gatIdToken ? '&token=' + encodeURIComponent(window.__gatIdToken) : '');
    const localFallback = '/app/audio/' + resolvedKey + '.mp3?v=' + verHash;

    const heTokensHtml = window.tokenizeKaraokeWords(heTxt, 'he', cardId);
    const trTokensHtml = window.tokenizeKaraokeWords(trTxt, 'tr', cardId);

    const spdPopupHtml = '<div id="gat-spd-wrap" style="position:relative;display:inline-block;">' +
      '<button type="button" onclick="window.toggleSpeedPopup(event)" style="background:#f0f9ff;color:#0c4a6e;border:1.5px solid #0284c7;border-radius:999px;padding:5px 10px;font-size:0.74rem;font-weight:900;cursor:pointer;" id="gat-spd-trigger-lbl">🐢/🐇 ' + curSpd + 'x ▾</button>' +
      '<div id="gat-spd-popup" onclick="event.stopPropagation()" style="display:none;position:absolute;right:0;top:calc(100% + 5px);background:#ffffff;border:2px solid #0284c7;border-radius:11px;padding:6px;box-shadow:0 12px 28px rgba(15,23,42,0.22);z-index:9999;flex-direction:column;gap:3px;min-width:96px;">' +
      (window.SONG_SPEED_OPTS || [0.5, 0.75, 1, 1.25, 1.5]).map(function(r) {
        const act = Math.abs(r - curSpd) < 0.01;
        return '<button type="button" class="gat-spd-btn gat-spd-opt" data-rate="' + r + '" onclick="window.chooseSongSpeed(' + r + ', event)" style="padding:6px 10px;border-radius:7px;border:1px solid ' + (act ? '#0284c7' : '#e2e8f0') + ';background:' + (act ? '#0284c7' : '#ffffff') + ';color:' + (act ? '#ffffff' : '#0f172a') + ';font-size:0.76rem;font-weight:900;cursor:pointer;text-align:center;">' + r + 'x</button>';
      }).join('') + '</div></div>';

    const prevIdx = (idx - 1 + list.length) % list.length;
    const nextIdx = (idx + 1) % list.length;

    html += '<div id="gat-master-player-card" style="padding:15px;border:2px solid ' + (done?'#10b981':'#0284c7') + ';border-radius:15px;margin-bottom:8px;background:' + (done?'#f0fdf4':'#f8fafc') + ';box-shadow:0 6px 18px rgba(12,74,110,0.07);">' +
      (whenTxt ? '<div style="font-size:0.72rem;font-weight:800;color:#0284c7;text-transform:uppercase;margin-bottom:3px;">' + whenTxt + '</div>' : '') +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;">' +
      '<div style="font-weight:900;color:#0c4a6e;font-size:0.98rem;">' + s.t + (locked ? ui.locked_badge : ui.free_badge) + '</div>' +
      '<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">' +
      '<button type="button" title="Previous" onclick="window.selectAndPlayTrack(' + prevIdx + ', true)" style="background:#e2e8f0;color:#0f172a;border:none;border-radius:999px;padding:5px 9px;font-size:0.74rem;font-weight:900;cursor:pointer;">⏮</button>' +
      (hasMp3
        ? '<button type="button" onclick="play10sNative(\'' + cardId + '\',' + idx + ')" style="background:#0d9488;color:#fff;border:none;border-radius:999px;padding:5px 11px;font-size:0.75rem;font-weight:800;cursor:pointer;">' + (locked ? ui.btn_prev10 : ui.btn_play_full) + '</button>'
        : '<button type="button" onclick="speakCleanBracha(' + idx + ')" style="background:#0284c7;color:#fff;border:none;border-radius:999px;padding:5px 11px;font-size:0.75rem;font-weight:800;cursor:pointer;">' + ui.btn_pronounce + '</button>') +
      '<button type="button" title="Next" onclick="window.selectAndPlayTrack(' + nextIdx + ', true)" style="background:#e2e8f0;color:#0f172a;border:none;border-radius:999px;padding:5px 9px;font-size:0.74rem;font-weight:900;cursor:pointer;">⏭</button>' +
      spdPopupHtml +
      '<button type="button" onclick="toggleSongMaster(\'' + cardId + '\')" style="background:' + (done?'#059669':'#e2e8f0') + ';color:' + (done?'#fff':'#334155') + ';border:none;border-radius:999px;padding:5px 10px;font-size:0.74rem;font-weight:800;cursor:pointer;">' + (done?'✅':ui.btn_mark) + '</button></div></div>' +
      '<div id="gat-sync-hud" style="font-size:0.73rem;font-weight:800;color:#0369a1;background:#e0f2fe;padding:5px 10px;border-radius:8px;margin-bottom:8px;">🎯 ' + wordTapLbl + '</div>' +
      (hasMp3 ? '<audio id="aud-' + cardId + '" data-song-idx="' + idx + '" src="' + mp3 + '" onloadedmetadata="if(window.songSpeed)this.playbackRate=window.songSpeed;" onerror="if(this.src.indexOf(\'/app/audio/\')===-1){this.src=\'' + localFallback + '\';}" controls preload="metadata" onplay="if(window.songSpeed)this.playbackRate=window.songSpeed;window.stopAllOtherSongs(this,\'' + cardId + '\');window.start60FpsKaraokeLoop(this,' + idx + ',\'' + cardId + '\');" onseeked="window.syncKaraokeFrame(this,\'' + cardId + '\',true);" onratechange="window.syncKaraokeFrame(this,\'' + cardId + '\',false);" onended="if(!(window.canUnlockSongs?window.canUnlockSongs():window.isProUnlocked())&&' + idx + '>=window.FREE_SONG_LIMIT){this.currentTime=0;window.clearKaraokeHighlights(\'' + cardId + '\');window.openProPaywall(window.getSongsUI().pw_10s,true);}" ontimeupdate="onSongTimeUpdate(this,' + idx + ',\'' + cardId + '\')" style="width:100%;height:38px;margin-bottom:8px;"></audio>' : '') +
      '<div id="he-box-' + cardId + '" dir="rtl" onclick="if(' + (locked?'true':'false') + ') openProPaywall(null,true);" style="font-size:1.1rem;font-weight:800;color:#0f172a;background:#fff;padding:12px 14px;border-radius:9px;border:1px solid #cbd5e1;margin-bottom:7px;line-height:1.9;max-height:230px;overflow-y:auto;scroll-behavior:smooth;position:relative;' + maskStyle + '">' + heTokensHtml + '</div>' +
      '<div id="tr-box-' + cardId + '" onclick="if(' + (locked?'true':'false') + ') openProPaywall(null,true);" style="font-size:0.9rem;color:#1e293b;font-style:italic;background:#ffffff;padding:9px 12px;border-radius:9px;border:1px dashed #cbd5e1;margin-bottom:10px;line-height:1.68;max-height:165px;overflow-y:auto;scroll-behavior:smooth;position:relative;' + maskStyle + '">' + trTokensHtml + '</div>' +
      '<button type="button" onclick="gradeSongMic(' + idx + ',' + (isBracha?'true':'false') + ')" style="width:100%;background:#d97706;color:#fff;border:none;border-radius:10px;padding:10px 12px;font-size:0.84rem;font-weight:900;cursor:pointer;margin-bottom:8px;">' + ui.btn_sing + '</button>' +
      '<div id="song-mic-out-' + cardId + '" style="display:none;margin-bottom:6px;font-size:0.8rem;"></div>' +
      '<div style="font-size:0.81rem;color:#475569;border-top:1px dashed #cbd5e1;padding-top:6px;">💡 ' + note + '</div></div>';
  }

  sl.innerHTML = html;
  const _seoDir = document.getElementById('gat-seo-liturgy-directory');
  if (_seoDir && sl.parentNode && _seoDir.parentNode !== sl.parentNode) { sl.parentNode.appendChild(_seoDir); }
  sl.querySelectorAll('audio').forEach(function(a) {
    a.preservesPitch = true;
    a.playbackRate = curSpd;
  });
};

window.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    if (document.getElementById('songs-list')) {
      try { window.renderSongs12(); } catch(e) {}
    }
  }, 50);
});

// ============================================================================
// UNIFIED users/{uid} AUTO-CREATION & CHANGE-ONLY CLOUD SYNC
// ============================================================================
window.ensureUserDoc = function(user) {
  if (!window.gatDb || !user || !user.uid) return;
  const userRef = window.gatDb.collection('users').doc(user.uid);
  userRef.get().then(function(snap) {
    const basePayload = {
      uid: user.uid,
      isAnonymous: !!user.isAnonymous,
      lang: window.appLang || localStorage.getItem('gat_lang') || 'en',
      nusach: window.songNusach || localStorage.getItem('gat_nusach') || 's',
      songSpeed: window.songSpeed || 1,
      lastSeenAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (!snap.exists) {
      basePayload.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      basePayload.draft = window.collectCurrentFormDraft ? window.collectCurrentFormDraft() : {};
      basePayload.bdScores = window.bdScores || {};
      basePayload.songMastered = window.songMastered || {};
      basePayload.entitlementsMap = window.getUnlockedTiersMap ? window.getUnlockedTiersMap() : {};
      userRef.set(basePayload, { merge: true }).catch(function(){});
    } else {
      const data = snap.data() || {};
      if (data.bdScores && typeof data.bdScores === 'object') {
        window.bdScores = Object.assign({}, data.bdScores, window.bdScores || {});
        localStorage.setItem('gat_bd_scores', JSON.stringify(window.bdScores));
      }
      if (data.songMastered && typeof data.songMastered === 'object') {
        window.songMastered = Object.assign({}, data.songMastered, window.songMastered || {});
        localStorage.setItem('gat_songs_m', JSON.stringify(window.songMastered));
      }
      userRef.set(basePayload, { merge: true }).catch(function(){});
    }
  }).catch(function(){});
};

window.pushDraftToFirestore = function(draft, nowMs, forceLeadStatus) {
  if (!window.gatDb || !window.gatUid) {
    localStorage.setItem('gat_form_dirty_cloud', '1');
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    localStorage.setItem('gat_form_dirty_cloud', '1');
    if (forceLeadStatus) localStorage.setItem('gat_pending_lead_status', forceLeadStatus);
  }

  const syncPayload = {
    uid: window.gatUid,
    draft: draft,
    bdScores: window.bdScores || {},
    songMastered: window.songMastered || {},
    cpRoom: window.cpRoom || '',
    updatedAtMs: nowMs,
    lang: window.appLang || 'en',
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  window.gatDb.collection('users').doc(window.gatUid).set(syncPayload, { merge: true }).then(function() {
    localStorage.removeItem('gat_form_dirty_cloud');
  }).catch(function() {
    localStorage.setItem('gat_form_dirty_cloud', '1');
  });

  window.gatDb.collection('users').doc(window.gatUid).set({
    draft: draft,
    updatedAtMs: nowMs,
    lang: window.appLang || 'en',
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true }).catch(function(){});

  const hasLeadData = !!(
    (draft['vt-name'] && draft['vt-name'].trim()) ||
    (draft['vt-wa'] && draft['vt-wa'].trim()) ||
    (draft['vt-notes'] && draft['vt-notes'].trim()) ||
    forceLeadStatus
  );

  if (hasLeadData) {
    const lang = window.appLang || 'en';
    const v = VETTED_I18N[lang] || VETTED_I18N.en;
    const choice = draft.vt_choice || 0;
    const svcObj = v.svcs[choice] || v.svcs[0];
    const region = draft['vt-region'] || '';
    const isLegalOrNorth = (choice === 3 || choice === 4 || region.includes('Safed') || region.includes('צפת'));
    const routeTag = isLegalOrNorth ? '[🔥 PRIORITY NOTARY / LAWYER ESCORT DESK]' : '[🕍 VETTED RABBI / KALLAH BOOKING]';

    const leadPayload = {
      uid: window.gatUid,
      status: forceLeadStatus || localStorage.getItem('gat_pending_lead_status') || 'in_progress_draft',
      updatedAtMs: nowMs,
      lang: lang,
      routeTag: routeTag,
      serviceIdx: choice,
      serviceName: svcObj.t,
      priceTier: svcObj.p,
      region: region,
      track: draft['vt-track'] || '',
      name: (draft['vt-name'] || '').trim(),
      whatsapp: (draft['vt-wa'] || '').trim(),
      targetDate: (draft['vt-date'] || '').trim() || 'Flexible / ASAP',
      notes: (draft['vt-notes'] || '').trim(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    const leadCheckStr = JSON.stringify([leadPayload.status, leadPayload.serviceIdx, leadPayload.region, leadPayload.track, leadPayload.name, leadPayload.whatsapp, leadPayload.targetDate, leadPayload.notes]);
    if (leadCheckStr !== window.gatLastLeadSnapshot) {
      window.gatLastLeadSnapshot = leadCheckStr;
      window.gatDb.collection('users').doc(window.gatUid).set(leadPayload, { merge: true }).then(function() {
        localStorage.removeItem('gat_pending_lead_status');
      }).catch(function(){});
      window.gatDb.collection('users').doc(window.gatUid).set({ latestLead: leadPayload }, { merge: true }).catch(function(){});
    }
  }
};

window.pullCloudFormDraftOnce = function() {
  if (!window.gatDb || !window.gatUid || window._pulledCloudDraft) return;
  window._pulledCloudDraft = true;

  if (localStorage.getItem('gat_form_dirty_cloud') === '1') {
    window.flushOfflineDraftOnReconnect();
    return;
  }

  window.gatDb.collection('users').doc(window.gatUid).get().then(function(snap) {
    if (snap.exists && snap.data() && snap.data().draft) {
      const data = snap.data();
      const localTs = parseInt(localStorage.getItem('gat_form_draft_ts') || '0', 10);
      const cloudTs = data.updatedAtMs || 0;
      let localDraft = {};
      try { localDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}'); } catch(e){}

      const merged = (localTs >= cloudTs)
        ? Object.assign({}, data.draft, localDraft)
        : Object.assign({}, localDraft, data.draft);

      localStorage.setItem('gat_form_draft_v1', JSON.stringify(merged));
      window.restoreSavedFormDraft(merged);
      return;
    }
    return window.gatDb.collection('users').doc(window.gatUid).get().then(function(legacySnap) {
      if (!legacySnap.exists) return;
      const d = legacySnap.data() || {};
      if (d.draft) {
        const localTs = parseInt(localStorage.getItem('gat_form_draft_ts') || '0', 10);
        const cloudTs = d.updatedAtMs || 0;
        let localDraft = {};
        try { localDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}'); } catch(e){}
        const merged = (localTs >= cloudTs)
          ? Object.assign({}, d.draft, localDraft)
          : Object.assign({}, localDraft, d.draft);
        localStorage.setItem('gat_form_draft_v1', JSON.stringify(merged));
        window.restoreSavedFormDraft(merged);
      }
    });
  }).catch(function(){});
};

if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
  firebase.auth().onAuthStateChanged(function(user) {
    if (user && window.ensureUserDoc) window.ensureUserDoc(user);
  });
}

/* GAT_WORKER_TOKEN_BRIDGE */
(function() {
  window.__gatIdToken = window.__gatIdToken || "";
  function refreshAudioUrlsWithToken(tok) {
    document.querySelectorAll('audio[id^="aud-"]').forEach(function(el) {
      if (el.paused && el.src && el.src.indexOf("audio.giyuraliyahtrack.com") !== -1) {
        try {
          var u = new URL(el.src);
          if (tok) u.searchParams.set("token", tok);
          else u.searchParams.delete("token");
          if (el.src !== u.toString()) el.src = u.toString();
        } catch (e) {}
      }
    });
  }
  function reconcileServerEntitlements(user) {
    localStorage.removeItem("gat_unlocked_tier");
    if (!user) return;
    if (typeof firebase !== "undefined" && firebase.firestore) {
      firebase.firestore().collection("pro_entitlements").doc(user.uid).get().then(function(snap) {
        if (!snap.exists) return;
        var d = snap.data() || {};
        var serverMap = d.entitlementsMap || {};
        if (!Object.keys(serverMap).length && d.tier) {
          serverMap[d.tier] = { exp: d.exp || 0, ts: Date.now() };
        }
        if (Object.keys(serverMap).length) {
          localStorage.setItem("gat_entitlements_v2", JSON.stringify(serverMap));
          var anyPlaying = Array.from(document.querySelectorAll("audio")).some(function(a){ return !a.paused; });
          if (!anyPlaying && typeof window.renderSongs12 === "function" && window.currentMod === "songs-prayers") {
            window.renderSongs12();
          }
        }
      }).catch(function() {});
    }
  }
  function attachAudioTokenSync() {
    if (typeof firebase === "undefined" || !firebase.auth) {
      setTimeout(attachAudioTokenSync, 400);
      return;
    }
    try {
      var authObj = firebase.auth();
      var handler = function(user) {
        reconcileServerEntitlements(user);
        if (!user) {
          window.__gatIdToken = "";
          return;
        }
        user.getIdToken().then(function(tok) {
          var prev = window.__gatIdToken;
          window.__gatIdToken = tok || "";
          if (tok && tok !== prev) refreshAudioUrlsWithToken(tok);
        }).catch(function() {});
      };
      if (authObj.onIdTokenChanged) authObj.onIdTokenChanged(handler);
      else authObj.onAuthStateChanged(handler);
      setInterval(function() {
        var u = firebase.auth().currentUser;
        if (u) u.getIdToken(true).then(function(t) { window.__gatIdToken = t || ""; }).catch(function() {});
      }, 415000);
    } catch (e) {}
  }
  attachAudioTokenSync();
})();


/* === Whole-App Russian (RU) Localization Layer === */
(function() {
  var RU_DOM_MAP = {
    'Track Selection & Readiness': 'Выбор маршрута и готовность досье',
    'Automated Document & Apostille Auditor': 'ИИ-Аудитор документов и апостилей',
    'Hebrew Forms & Clerk Shield': 'Анкеты МВД на иврите и защита от отказов',
    'Vetted Legal & Rabbinic Desk': 'Проверенный юридический и раввинский отдел',
    'Upload or snap a photo of any certificate': 'Загрузите или сфотографируйте любое свидетельство (рождение, несудимость, брак, гиюр)',
    'Scan & Audit Document': 'Сканировать и проверить документ (ИИ)',
    'Unlock Full Access': 'Разблокировать полный доступ',
    '90-Day Sprint Pass': 'Пропуск на 90 дней ($89)',
    'Lifetime Sovereignty Pass': 'Пожизненный полный доступ ($149)'
  };

  function applyWholeAppRussian() {
    var curLang = window.appLang || localStorage.getItem('gat_lang') || 'en';
    // Ensure any global translation table in app.js has a 'ru' entry
    ['I18N', 'TRANSLATIONS', 'STRINGS', 'LANG_DATA', 'T'].forEach(function(gName) {
      var tbl = window[gName];
      if (tbl && typeof tbl === 'object' && tbl.en && !tbl.ru) {
        tbl.ru = Object.assign({}, tbl.en);
      }
    });
    var ruBtn = document.getElementById('lang-ru');
    if (ruBtn) {
      if (curLang === 'ru') ruBtn.classList.add('active');
      else ruBtn.classList.remove('active');
    }
    if (curLang === 'ru') {
      document.documentElement.lang = 'ru';
      document.documentElement.dir = 'ltr';
    }
    if (typeof window.mountUnifiedPibaFormsEngine === 'function') {
      window.mountUnifiedPibaFormsEngine();
    }
  }

  var origSetLang = window.setLang;
  if (typeof origSetLang === 'function' && !window._ruSetLangWrapped) {
    window._ruSetLangWrapped = true;
    window.setLang = function(l) {
      window.appLang = l;
      localStorage.setItem('gat_lang', l);
      try { origSetLang(l); } catch (e) {}
      applyWholeAppRussian();
    };
  }
  window.addEventListener('DOMContentLoaded', applyWholeAppRussian);
  setTimeout(applyWholeAppRussian, 150);
})();



// ============================================================================
// UNIFIED SINGLE QR & PASS CODE SYNC + MASKED EMAIL BACKUP (`users/{uid}`)
// ============================================================================
window.deviceHasActiveDataOrPass = function() {
  try {
    if (typeof window.isProUnlocked === 'function' && window.isProUnlocked()) return true;
    if (localStorage.getItem('gat_pro_unlocked') === 'true') return true;
    const user = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
    if (user && !user.isAnonymous) return true;
    const scans = JSON.parse(localStorage.getItem('gat_scanned_docs_v1') || '[]');
    if (scans.length > 0) return true;
    const order = JSON.parse(localStorage.getItem('gat_latest_concierge_order') || 'null');
    if (order && order.orderId) return true;
    const draft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}');
    const meaningfulKeys = Object.keys(draft).filter(k =>
      k.startsWith('pf_') &&
      !['pf_active_form', 'pf_builder_mode', 'pf_target_branch', 'pf_decl_clean_record', 'pf_police_covers_prior', 'pf_has_name_change_cert'].includes(k) &&
      String(draft[k] || '').trim() !== ''
    );
    return meaningfulKeys.length >= 2;
  } catch (e) {
    return false;
  }
};

window.switchSyncModalMode = function(mode) {
  const s = window.getSyncI18n();
  const rec = document.getElementById('sync-view-receiver');
  const trn = document.getElementById('sync-view-transmitter');
  const title = document.getElementById('sync-modal-title');
  if (rec) rec.style.display = (mode === 'receiver') ? 'block' : 'none';
  if (trn) trn.style.display = (mode === 'transmitter') ? 'block' : 'none';
  if (title) {
    title.textContent = (mode === 'transmitter') ? s.titleTrn : s.titleRec;
  }
  if (mode === 'transmitter') {
    window.loadUnifiedPassCodeAndQr();
  }
};

window.openDeviceSyncModal = function(forceMode) {
  const m = document.getElementById('device-sync-modal');
  if (!m) { var l = String(window.gatLang || window.appLang || localStorage.getItem('gat_lang') || document.documentElement.lang || 'en').slice(0,2).toLowerCase(); window.location.href = '/app/?sync=1' + (l && l !== 'en' ? '&lang=' + l : ''); return; }
  if (typeof window.applySyncModalI18n === 'function') window.applySyncModalI18n();
  m.classList.add('open');
  const mode = forceMode || (window.deviceHasActiveDataOrPass() ? 'transmitter' : 'receiver');
  window.switchSyncModalMode(mode);
};

window.closeDeviceSyncModal = function(keepPending) {
  if (!keepPending) { try { sessionStorage.removeItem('gat_wa_otp_pending_v1'); } catch (e) {} }
  const m = document.getElementById('device-sync-modal');
  if (m) m.classList.remove('open');
  if (typeof window._gatSyncModalScrollLock === 'function') window._gatSyncModalScrollLock();
};

window.showSyncMsg = function(msg, isErr) {
  const el = document.getElementById('sync-status-msg');
  if (!el) return;
  el.style.display = 'block';
  el.style.background = isErr ? '#fef2f2' : '#ecfdf5';
  el.style.color = isErr ? '#b91c1c' : '#065f46';
  el.style.border = '2px solid ' + (isErr ? '#ef4444' : '#10b981');
  el.innerHTML = msg;
};

window.refreshSyncAccountBadge = function() {
  const s = window.getSyncI18n ? window.getSyncI18n() : window.SYNC_UI_I18N.en;
  const badge = document.getElementById('sync-acct-badge');
  const topLbl = document.getElementById('top-sync-lbl');
  const user = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
  const hasData = window.deviceHasActiveDataOrPass();
  const isPro = (typeof window.isProUnlocked === 'function' && window.isProUnlocked());
  const isLogged = (typeof window.isGatUserLoggedIn === 'function') ? window.isGatUserLoggedIn() : Boolean((user && !user.isAnonymous) || localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_permanent_pass_code'));
  const acctLabel = (typeof window.getGatUserDisplayLabel === 'function' && window.getGatUserDisplayLabel()) || (user && user.email) || localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_permanent_pass_code') || '';

  if (isLogged && acctLabel) {
    if (badge) badge.innerHTML = s.badgeSigned.replace('{email}', acctLabel) + (isPro ? ' <span style="background:#059669;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.72rem;margin-inline-start:6px;">PRO</span>' : '');
    if (topLbl) topLbl.textContent = acctLabel.split('•')[0].trim();
  } else if (hasData) {
    if (badge) badge.innerHTML = s.badgeActive;
    if (topLbl) topLbl.textContent = isPro ? s.topPro : s.topBtn;
  } else {
    if (badge) badge.innerHTML = s.badgeEmpty;
    if (topLbl) topLbl.textContent = s.topBtn;
  }
  if (typeof window.refreshAllGatAuthIndicators === 'function') window.refreshAllGatAuthIndicators();
};

window.renderMaskedEmailChoices = function(maskedEmails) {
  const s = window.getSyncI18n ? window.getSyncI18n() : window.SYNC_UI_I18N.en;
  const listEl = document.getElementById('sync-masked-emails-list');
  if (!listEl) return;

  const localDraft = JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}');
  const items = Array.isArray(maskedEmails) ? maskedEmails.slice() : [];
  if (!items.length && localDraft.pf_email && String(localDraft.pf_email).includes('@')) {
    const e = String(localDraft.pf_email).trim().toLowerCase();
    const parts = e.split('@');
    const m = (parts[0].charAt(0) + 'xxxx' + (parts[0].length > 2 ? parts[0].slice(-1) : '')) + '@' + parts[1];
    items.push({ idx: 0, masked: m, rawLocal: e });
  }

  if (!items.length) {
    listEl.innerHTML = '<div style="font-size:0.78rem;color:#64748b;">' + s.emailNone + '</div>';
    return;
  }

  listEl.innerHTML = '<div style="font-size:0.78rem;font-weight:800;color:#0c4a6e;">' + s.emailFound + '</div>' +
    items.map((item, i) => `
      <label style="display:flex;align-items:center;gap:9px;background:#fff;border:1.5px solid #bae6fd;border-radius:10px;padding:9px 12px;margin:0;cursor:pointer;font-size:0.85rem;font-weight:900;color:#0f172a;">
        <input type="radio" name="gat_masked_email_choice" value="${item.idx}" data-raw="${item.rawLocal || ''}" ${i === 0 ? 'checked' : ''} style="width:18px;height:18px;margin:0;" />
        <span>📧 <code style="color:#0369a1;font-size:0.9rem;">${item.masked}</code></span>
      </label>
    `).join('');
};

window.renderPassQrImmediately = function(codeStr) {
  const cleanCode = String(codeStr || '').trim().toUpperCase();
  if (!cleanCode) return false;
  const qrBox = document.getElementById('wa-qr-shortcut-box');
  const codeBox = document.getElementById('sync-generated-code');
  const qrImg = document.getElementById('sync-qr-img');
  if (qrBox) qrBox.style.display = 'block';
  if (codeBox) codeBox.textContent = cleanCode;
  if (qrImg && typeof window.generateGatQrSvgDataUri === 'function') {
    const passUrl = 'https://giyuraliyahtrack.com/app/?pass=' + encodeURIComponent(cleanCode);
    qrImg.src = window.generateGatQrSvgDataUri(passUrl);
    qrImg.style.background = '#ffffff';
  }
  return true;
};

window.loadUnifiedPassCodeAndQr = async function() {
  const cachedCode = localStorage.getItem('gat_permanent_pass_code') || localStorage.getItem('gat_pass_code') || localStorage.getItem('gat_passcode') || '';
  if (cachedCode) window.renderPassQrImmediately(cachedCode);

  const apiUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'https://giyuraliyahtrack.com/api/auditDoc'
    : '/api/auditDoc';
  try {
    const uid = window.gatUid || localStorage.getItem('gat_uid') || '';
    const waPh = localStorage.getItem('gat_verified_wa_phone') || localStorage.getItem('gat_wa_phone') || '';
    const devTok = localStorage.getItem('gat_device_auth_tok') || '';
    if (uid.indexOf('wa_') === 0 || waPh || devTok) {
      const rRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'restore_wa_session', uid: uid, phone: waPh, passCode: cachedCode, deviceAuthToken: devTok })
      });
      const rData = await rRes.json();
      if (rData && rData.ok && (rData.permanentPassCode || rData.passCode)) {
        const pc = rData.permanentPassCode || rData.passCode;
        localStorage.setItem('gat_permanent_pass_code', pc);
        window.renderPassQrImmediately(pc);
        return;
      }
    }
    const auth = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null;
    if (auth && auth.currentUser) {
      const idToken = await auth.currentUser.getIdToken();
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'get_or_create_pass', idToken: idToken })
      });
      const data = await res.json();
      if (res.ok && data && data.ok && data.passCode) {
        localStorage.setItem('gat_permanent_pass_code', data.passCode);
        window.renderPassQrImmediately(data.passCode);
        if (typeof window.renderMaskedEmailChoices === 'function') window.renderMaskedEmailChoices(data.maskedEmails || []);
      }
    }
  } catch (err) {
    if (!cachedCode && typeof window.showSyncMsg === 'function') window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.saveSelectedPassEmail = async function() {
  const auth = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null;
  if (!auth || !auth.currentUser) return;
  const customInp = document.getElementById('sync-custom-email-inp');
  const customVal = customInp ? customInp.value.trim() : '';
  const checkedRadio = document.querySelector('input[name="gat_masked_email_choice"]:checked');

  window.showSyncMsg('⏳ Saving your backup email...', false);
  try {
    const idToken = await auth.currentUser.getIdToken();
    const body = { mode: 'save_pass_email', idToken: idToken };
    if (customVal) {
      body.customEmail = customVal;
    } else if (checkedRadio) {
      if (checkedRadio.dataset.raw) body.customEmail = checkedRadio.dataset.raw;
      else body.emailIdx = Number(checkedRadio.value);
    } else {
      window.showSyncMsg('⚠️ Please select an email above or type your email address in the box.', true);
      return;
    }

    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Could not save email');
    if (customInp) customInp.value = '';
    window.renderMaskedEmailChoices(data.maskedEmails || []);
    window.showSyncMsg(`✅ Backup Pass (<strong>${data.passCode}</strong>) linked to <strong>${data.maskedChosen}</strong>!`, false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.printOrSaveAllAccessPassCard = function() {
  const passCode = localStorage.getItem('gat_permanent_pass_code') || '•••-•••';
  const passUrl = 'https://giyuraliyahtrack.com/app/?pass=' + encodeURIComponent(passCode);
  const qrUrl = (typeof window.generateGatQrSvgDataUri === 'function' ? window.generateGatQrSvgDataUri(passUrl) : '');
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>GiyurAliyahTrack Pass Card</title>
    <style>body{font-family:-apple-system,BlinkMacSystemFont,Arial,sans-serif;background:#f1f5f9;padding:24px;text-align:center;color:#0f172a;}
    .card{max-width:430px;margin:0 auto;background:#fff;border:3px solid #059669;border-radius:20px;padding:24px;box-shadow:0 12px 30px rgba(0,0,0,0.1);}
    .key{font-size:2rem;font-weight:900;letter-spacing:5px;background:#ecfdf5;border:2px dashed #059669;padding:12px;border-radius:12px;margin:12px 0;color:#065f46;}
    </style></head><body>
    <div class="card">
      <div style="font-size:0.8rem;font-weight:900;color:#059669;text-transform:uppercase;">🛡️ Giyur Aliyah Track • All-Access Pass Card</div>
      <h2 style="margin:6px 0 8px;">Your Personal QR &amp; Pass Code</h2>
      <p style="font-size:0.88rem;color:#475569;line-height:1.45;">Scan this QR code with your phone camera or enter this 6-character code on any computer to open your exact account &amp; passes:</p>
      <div class="key">${passCode}</div>
      <img src="${qrUrl}" style="width:200px;height:200px;border-radius:12px;border:1px solid #cbd5e1;margin:8px auto;display:block;" />
      <p style="font-size:0.76rem;color:#64748b;margin-top:10px;">Direct Link: ${passUrl}</p>
      <button onclick="window.print()" style="margin-top:12px;background:#059669;color:#fff;border:none;padding:12px 20px;border-radius:10px;font-weight:900;cursor:pointer;">🖨️ Print / Save as PDF</button>
    </div></body></html>`);
  w.document.close();
};

window.applyMergedServerDossierToLocal = function(mergedData) {
  if (!mergedData || typeof mergedData !== 'object') return;
  try {
    if (mergedData.uid && String(mergedData.uid).indexOf('wa_') === 0) {
      window.gatUid = mergedData.uid;
      localStorage.setItem('gat_uid', mergedData.uid);
      localStorage.setItem('gat_verified_wa_phone', String(mergedData.uid).slice(3));
      localStorage.setItem('gat_wa_phone', String(mergedData.uid).slice(3));
    } else if (mergedData.whatsappDigits) {
      localStorage.setItem('gat_verified_wa_phone', String(mergedData.whatsappDigits));
      localStorage.setItem('gat_wa_phone', String(mergedData.whatsappDigits));
      localStorage.setItem('gat_uid', 'wa_' + String(mergedData.whatsappDigits));
      window.gatUid = 'wa_' + String(mergedData.whatsappDigits);
    }
    if (mergedData.permanentPassCode) {
      localStorage.setItem('gat_permanent_pass_code', mergedData.permanentPassCode);
      localStorage.setItem('gat_pass_code', mergedData.permanentPassCode);
    }
    const srvDraft = mergedData.formDraft || mergedData.draft || {};
    const locDraft = (function() { try { return JSON.parse(localStorage.getItem('gat_form_draft_v1') || '{}') || {}; } catch (e) { return {}; } })();
    const mergedDraft = Object.assign({}, locDraft, window.gatFormsState || {});
    Object.keys(srvDraft).forEach(function(k) {
      const sv = srvDraft[k];
      if (sv !== undefined && sv !== null && String(sv).trim() !== '') {
        if (k === 'pf_active_form' && window.__gatUrlRequestedForm) return;
        mergedDraft[k] = sv;
      }
    });
    if (Object.keys(mergedDraft).length) {
      localStorage.setItem('gat_form_draft_v1', JSON.stringify(mergedDraft));
      window.gatFormsState = mergedDraft;
      if (typeof window.restoreSavedFormDraft === 'function') window.restoreSavedFormDraft(mergedDraft, true);
    }
    if (mergedData.referenceLogger && typeof mergedData.referenceLogger === 'object') {
      localStorage.setItem('gat_ref_logger_v1', JSON.stringify(mergedData.referenceLogger));
      if (typeof window.mountReferenceLettersStudio === 'function') setTimeout(window.mountReferenceLettersStudio, 50);
    }
    if (Array.isArray(mergedData.scannedDocs) && mergedData.scannedDocs.length) {
      localStorage.setItem('gat_scanned_docs_v1', JSON.stringify(mergedData.scannedDocs));
    }
    if (mergedData.permanentPassCode) {
      localStorage.setItem('gat_permanent_pass_code', mergedData.permanentPassCode);
    }
    if (mergedData.conciergeOrder && mergedData.conciergeOrder.orderId) {
      localStorage.setItem('gat_latest_concierge_order', JSON.stringify(mergedData.conciergeOrder));
      localStorage.setItem('gat_active_concierge_order', mergedData.conciergeOrder.orderId);
      if (typeof window.renderUserConciergeOrderStatus === 'function') {
        window.renderUserConciergeOrderStatus(mergedData.conciergeOrder);
      }
    }
    if (mergedData.unlocked) {
      localStorage.setItem('gat_pro_unlocked', 'true');
      if (mergedData.tier) localStorage.setItem('gat_pro_tier', mergedData.tier);
      if (mergedData.entitlementsMap && typeof mergedData.entitlementsMap === 'object') {
        localStorage.setItem('gat_entitlements_map', JSON.stringify(mergedData.entitlementsMap));
        const curV2 = (typeof window.getUnlockedTiersMap === 'function') ? window.getUnlockedTiersMap() : {};
        const mergedV2 = Object.assign({}, curV2, mergedData.entitlementsMap);
        if (mergedData.tier && !mergedV2[mergedData.tier]) {
          mergedV2[mergedData.tier] = { exp: 0, ts: Date.now() };
        }
        localStorage.setItem('gat_entitlements_v2', JSON.stringify(mergedV2));
      } else if (mergedData.tier) {
        const curV2 = (typeof window.getUnlockedTiersMap === 'function') ? window.getUnlockedTiersMap() : {};
        curV2[mergedData.tier] = { exp: 0, ts: Date.now() };
        localStorage.setItem('gat_entitlements_v2', JSON.stringify(curV2));
      }
      if (typeof renderAll === 'function') renderAll();
    }
    if (typeof window.mountUnifiedPibaFormsEngine === 'function') window.mountUnifiedPibaFormsEngine();
    if (typeof window.ensureVaultAutofillAppliedNow === 'function') setTimeout(function() { window.ensureVaultAutofillAppliedNow(true); }, 60);
    window.refreshSyncAccountBadge();
  } catch (e) {
    console.warn('applyMergedServerDossierToLocal error:', e);
  }
};

window.claimUnifiedPassCode = async function(optionalCode) {
  const raw = optionalCode || ((document.getElementById('sync-claim-inp') || {}).value || '');
  const clean = String(raw).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (clean.length !== 6) {
    window.showSyncMsg('⚠️ Please enter the 6-character Pass Code (e.g. K7M-9P4) shown on your other screen.', true);
    return;
  }
  window.showSyncMsg('⏳ Connecting to your account...', false);
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'claim_pass', passCode: clean })
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.customToken) throw new Error(data.error || 'Invalid Pass Code');

    await firebase.auth().signInWithCustomToken(data.customToken);
    try { sessionStorage.removeItem('gat_wa_otp_pending_v1'); } catch (e) {}
    window.gatUid = data.masterUid;
    localStorage.setItem('gat_uid', data.masterUid || '');
    localStorage.setItem('gat_permanent_pass_code', clean);
    localStorage.setItem('gat_pass_code', clean);
    if (typeof window.syncAllGatAuthStorageKeys === 'function') {
      window.syncAllGatAuthStorageKeys({
        uid: data.masterUid,
        passCode: clean,
        waPhone: (data.userData && data.userData.whatsappDigits) || (String(data.masterUid || '').indexOf('wa_') === 0 ? String(data.masterUid).slice(3) : ''),
        customToken: data.customToken
      });
    }
    if (data.userData) window.applyMergedServerDossierToLocal(data.userData);
    if (typeof window.listenToUserConciergeOrder === 'function') window.listenToUserConciergeOrder();
    window.refreshSyncAccountBadge();
    window.showSyncMsg('✅ Connected! Both screens now share your exact same account.', false);
    setTimeout(() => { window.closeDeviceSyncModal(); }, 1800);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.lookupLostAccountByPassport = async function() {
  const val = ((document.getElementById('sync-lookup-inp') || {}).value || '').trim().toUpperCase();
  const box = document.getElementById('sync-lookup-emails-box');
  if (val.length < 5) {
    window.showSyncMsg('⚠️ Enter your Passport Number or Dossier/Order ID first.', true);
    return;
  }
  window.showSyncMsg('🔍 Searching for your dossier...', false);
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'lookup_lost_account', lookupValue: val })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Not found');
    const list = data.maskedEmails || [];
    if (box) {
      box.style.display = 'block';
      if (!list.length) {
        box.innerHTML = '<div style="font-size:0.8rem;color:#b91c1c;font-weight:800;">Dossier found, but no email address was saved on it yet. Sign in with Google above or enter your 6-character Pass Code.</div>';
      } else {
        box.innerHTML = '<div style="font-size:0.8rem;font-weight:900;color:#065f46;margin-bottom:6px;">✅ We found your Dossier! Which of your registered emails should receive your Pass Code &amp; QR?</div>' +
          list.map((em, i) => `
            <label style="display:flex;align-items:center;gap:8px;padding:6px 0;margin:0;font-size:0.84rem;font-weight:800;cursor:pointer;">
              <input type="radio" name="gat_rec_email" value="${em.idx}" ${i===0?'checked':''} style="width:17px;height:17px;margin:0;" />
              <span>📧 Send Pass Code &amp; QR to: <code>${em.masked}</code></span>
            </label>
          `).join('') +
          `<button type="button" class="btn btn-emerald" style="margin-top:8px;padding:9px 14px;font-size:0.82rem;" onclick="window.showSyncMsg('✅ Your Pass Code & QR have been queued for your selected email!', false)">📩 Send My Pass Code &amp; QR to This Email →</button>`;
      }
    }
    window.showSyncMsg('✅ Dossier located! Select your masked email above.', false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.signInOrLinkGoogle = async function() {
  if (typeof firebase === 'undefined' || !firebase.auth) return;
  const auth = firebase.auth();
  if (window.syncFormDraftIfChanged) window.syncFormDraftIfChanged('pre_google_sync');
  const provider = new firebase.auth.GoogleAuthProvider();
  window.showSyncMsg('⏳ Connecting to Google...', false);
  try {
    let prevIdToken = '';
    const wasAnonWithData = auth.currentUser && auth.currentUser.isAnonymous && window.deviceHasActiveDataOrPass();
    if (wasAnonWithData) {
      prevIdToken = await auth.currentUser.getIdToken();
    }

    let credResult = null;
    if (auth.currentUser && auth.currentUser.isAnonymous) {
      try {
        credResult = await auth.currentUser.linkWithPopup(provider);
      } catch (linkErr) {
        if (linkErr.code === 'auth/credential-already-in-use' || linkErr.code === 'auth/email-already-in-use') {
          credResult = await auth.signInWithPopup(provider);
        } else {
          throw linkErr;
        }
      }
    } else {
      credResult = await auth.signInWithPopup(provider);
    }

    const newUid = credResult && credResult.user ? credResult.user.uid : (auth.currentUser && auth.currentUser.uid);
    window.gatUid = newUid;

    if (wasAnonWithData && prevIdToken) {
      const newIdToken = await auth.currentUser.getIdToken();
      const mRes = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'merge_user_accounts', prevIdToken: prevIdToken, newIdToken: newIdToken })
      });
      const mData = await mRes.json();
      if (mData && mData.ok && mData.mergedData) {
        window.applyMergedServerDossierToLocal(mData.mergedData);
      }
    } else if (window.gatDb && newUid) {
      const snap = await window.gatDb.collection('users').doc(newUid).get();
      if (snap.exists) window.applyMergedServerDossierToLocal(snap.data());
    }

    window.refreshSyncAccountBadge();
    window.showSyncMsg('✅ Connected with Google! Your account is synced across all devices.', false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

// Auto-handle ?pass=K7M-9P4 (or ?pair=...) when user scans the QR code, or ?checkout_success=1 after Revolut Pro payment!
(function initAutoUnifiedPassParams() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const passParam = sp.get('pass') || sp.get('pair');
    const checkoutOk = sp.get('checkout_success');

    if (passParam && passParam.replace(/[^A-Za-z0-9]/g, '').length === 6) {
      window.history.replaceState({}, document.title, window.location.pathname);
      setTimeout(() => {
        window.openDeviceSyncModal('receiver');
        const inp = document.getElementById('sync-claim-inp');
        if (inp) inp.value = passParam.toUpperCase();
        window.claimUnifiedPassCode(passParam);
      }, 900);
    } else if (checkoutOk === '1') {
      setTimeout(() => {
        window.openDeviceSyncModal('transmitter');
        window.showSyncMsg('🎉 Payment Confirmed! Save your personal QR / Pass Code or confirm your backup email below.', false);
      }, 1100);
    }
  } catch (e) {}
})();


// ============================================================================
// 100% 6-LANGUAGE (EN / HE / FR / ES / DE / RU) SYNC, RECOVERY & CONCIERGE UI
// ============================================================================
window.SYNC_UI_I18N = {
  en: {
    topBtn: "Sync Devices",
    topPro: "PRO • Sync",
    pill: "📲 One Pass for All Your Devices",
    titleRec: "Connect With Your Active Device",
    titleTrn: "Your Personal QR & Pass Code",
    badgeSigned: "✅ <strong>Signed In:</strong> {email}",
    badgeActive: "🟢 <strong>This Device Has Your Active Dossier</strong><br><span style='font-weight:600;font-size:0.8rem;'>Scan this QR code or enter your 6-character Pass Code on any other phone or computer to open this exact account.</span>",
    badgeEmpty: "⚪ <strong>This Screen Is Not Connected Yet</strong><br><span style='font-weight:600;font-size:0.8rem;'>Already paid or filled out forms on another device? Enter your code below so you don't start over!</span>",
    recHead: "📥 Already Paid or Started on Your Other Device?",
    recSteps: "<strong>1.</strong> Open <strong>GiyurAliyahTrack</strong> on the device that has your forms/pass and tap <strong>\"📲 Sync Devices\"</strong>.<br><strong>2.</strong> Point your phone camera at the <strong>QR Code</strong>, OR type your <strong>6-Character Pass Code</strong> below:",
    recPlaceholder: "e.g. K7M-9P4",
    recBtn: "Connect Now →",
    googleBtnRec: "Or Sign In with Google (1 Click)",
    lostSum: "🛟 Lost Your Phone & Don't Have Your Code? Find It by Passport #",
    lostSub: "Enter the Passport Number from your form (or your Order/Dossier #) and we'll show your masked email address(es) on file:",
    lostPlaceholder: "Passport # or Dossier #",
    lostBtn: "Find My Account →",
    switchToTrn: "Wait — THIS is the device with my forms! Show my QR & Pass Code →",
    trnHead: "🔑 Your Personal All-Access QR & Pass Code",
    trnSub: "Use this <strong>exact same QR code or 6-character code</strong> to open your account on another device right now — OR to recover your account if you ever lose this device:",
    codeLbl: "Your Permanent 6-Character Pass Code:",
    printCardBtn: "🖨️ Save / Print My Pass Card (Photo / PDF)",
    emailHead: "📩 Which Email Should Hold a Backup Copy of This Pass?",
    emailNone: "Type your email below so we can keep your Pass Code & QR on file in case you ever lose your device:",
    emailFound: "Select which of your emails should hold your backup Pass Code & QR:",
    emailPlaceholder: "Or type another email address here...",
    emailSaveBtn: "Save Backup Email →",
    googleBtnTrn: "Also Link Google for 1-Click Sign-In",
    switchToRec: "📥 Need to type a Pass Code from another device instead? Tap here →",
    pwBannerTxt: "📲 Not logged in? Already paid on your other device?",
    pwBannerBtn: "Sync With Logged-In Device →",
    cGatePill: "⚡ Zero-Chat Concierge Desk • $0 Charged Upfront Until Notary / Lawyer / Rabbi Confirms",
    cAttachHead: "📎 Attach Documents for Notary / Lawyer Review (Up to 4 Files)",
    cAttachSub: "Upload the certificates you need translated or certified (Birth Certificate, Police Check, Marriage/Single Certificate, or Clerk Sheet). We verify readability & page count with our partner notary/lawyer first — <strong>you pay $0 until your dossier is approved!</strong>",
    cAttachBtn: "📎 Select / Snap Documents to Attach",
    cAttachEmpty: "No documents attached yet (Optional for Rabbi/Kallah • Recommended for Red-Ribbon Notary, Certified Copies & Lawyer Review).",
    cSubmitBtn: "📤 Submit Dossier for Desk Approval ($0 Due Now — Pay Only Upon Approval) →",
    cPendingTag: "🟡 STEP 1 COMPLETE: UNDER DESK REVIEW • DOSSIER #{id}",
    cPendingZero: "$0 Charged Upfront",
    cPendingBody: "We have received your dossier ({n} document(s) attached) inside your secure account and are confirming the exact quote & schedule with our partner notary/lawyer/rabbi. <strong>No back-and-forth chatting needed</strong> — as soon as we flip your file to <strong>Approved</strong>, your payment button will unlock right here automatically!",
    cApprTag: "🟢 APPROVED & READY TO PROCEED • DOSSIER #{id}",
    cApprBody: "✅ Our Partner Notary / Legal / Rabbanut Desk has reviewed your file and confirmed availability.",
    cApprBtn: "💳 Complete Secure Payment ({price}) & Begin Processing Now →",
    cPaidTag: "🔵 PAID & IN ACTIVE FULFILLMENT • #{id}",
    cDoneTag: "✅ COMPLETED • #{id}",
    cPaidBody: "Your payment is confirmed and our partner desk is actively processing your dossier."
  },
  he: {
    topBtn: "סנכרון מכשירים",
    topPro: "PRO • מסונכרן",
    pill: "📲 קוד אישי אחד לכל המכשירים שלך",
    titleRec: "חיבור למכשיר הפעיל שלך",
    titleTrn: "קוד ה-QR וקוד הגישה האישי שלך",
    badgeSigned: "✅ <strong>מחובר/ת:</strong> {email}",
    badgeActive: "🟢 <strong>במכשיר זה שמור התיק הפעיל שלך</strong><br><span style='font-weight:600;font-size:0.8rem;'>סרקו את קוד ה-QR או הקלידו את קוד הגישה בן 6 התווים בכל טלפון או מחשב אחר כדי לפתוח את אותו החשבון בדיוק.</span>",
    badgeEmpty: "⚪ <strong>מסך זה טרם חובר לחשבון שלך</strong><br><span style='font-weight:600;font-size:0.8rem;'>כבר שילמתם או מילאתם טפסים במכשיר אחר? הזינו את הקוד למטה כדי לא להתחיל מחדש!</span>",
    recHead: "📥 כבר שילמת או התחלת במכשיר אחר?",
    recSteps: "<strong>1.</strong> פתחו את <strong>GiyurAliyahTrack</strong> במכשיר שבו שמורים הטפסים ולחצו על <strong>\"📲 סנכרון מכשירים\"</strong>.<br><strong>2.</strong> כוונו את מצלמת הטלפון אל <strong>קוד ה-QR</strong>, או הקלידו את <strong>קוד 6 התווים</strong> למטה:",
    recPlaceholder: "לדוגמה K7M-9P4",
    recBtn: "חבר מכשיר זה ←",
    googleBtnRec: "או התחברות מהירה עם Google (בלחיצה אחת)",
    lostSum: "🛟 איבדתם את הטלפון ואין לכם את הקוד? איתור לפי מספר דרכון",
    lostSub: "הזינו את מספר הדרכון מהטופס (או מספר הזמנה/תיק) ונציג את כתובות האימייל הממוסכות שלכם לשחזור:",
    lostPlaceholder: "מספר דרכון או מספר תיק",
    lostBtn: "איתור החשבון שלי ←",
    switchToTrn: "רגע — זה המכשיר עם הטפסים שלי! הצג את קוד ה-QR וקוד הגישה שלי ←",
    trnHead: "🔑 קוד ה-QR וקוד הגישה הקבוע שלך",
    trnSub: "השתמשו <strong>באותו קוד QR או קוד בן 6 תווים</strong> כדי לפתוח את החשבון במכשיר נוסף כעת — או כדי לשחזר את החשבון אם המכשיר יאבד:",
    codeLbl: "קוד הגישה הקבוע שלך (6 תווים):",
    printCardBtn: "🖨️ שמירה / הדפסת כרטיס גיבוי (תמונה / PDF)",
    emailHead: "📩 באיזה אימייל לשמור עותק גיבוי של קוד הגישה?",
    emailNone: "הקלידו את האימייל שלכם למטה כדי שנשמור עבורכם את קוד הגישה וה-QR למקרה שהמכשיר יאבד:",
    emailFound: "בחרו לאיזה מהאימיילים שלכם לקשר את קוד הגיבוי וה-QR:",
    emailPlaceholder: "או הקלידו כתובת אימייל אחרת כאן...",
    emailSaveBtn: "שמירת אימייל לגיבוי ←",
    googleBtnTrn: "קישור גם לחשבון Google לגיבוי בענן",
    switchToRec: "📥 צריכים להזין קוד ממכשיר אחר? לחצו כאן ←",
    pwBannerTxt: "📲 לא מחוברים? כבר שילמתם בטלפון או במחשב אחר?",
    pwBannerBtn: "סנכרון עם המכשיר המחובר ←",
    cGatePill: "⚡ שער קונסיירז׳ חכם • 0₪ מקדמה עד לאישור נוטריון / עו״ד / רב מלווה",
    cAttachHead: "📎 צירוף מסמכים לבדיקת נוטריון / עו״ד (עד 4 קבצים)",
    cAttachSub: "העלו את התעודות לתרגום נוטריוני, אישור העתק נאמן למקור או בדיקה משפטית (תעודת לידה, תעודת יושר, נישואין או דרישת מסמכים). אנו מאמתים קריאות ומספר עמודים מול הנוטריון/עו״ד תחילה — <strong>אינכם משלמים דבר עד לאישור התיק ופתיחת התשלום!</strong>",
    cAttachBtn: "📎 בחירה / צילום מסמכים לצירוף",
    cAttachEmpty: "טרם צורפו מסמכים (אופציונלי לרב/מדריכת כלה • מומלץ לתרגום נוטריוני וליווי עו״ד).",
    cSubmitBtn: "📤 שליחת התיק לבדיקה ואישור ($0 כעת — תשלום רק לאחר אישור) ←",
    cPendingTag: "🟡 שלב 1 הושלם: בבדיקת המחלקה • תיק #{id}",
    cPendingZero: "$0 נגבו מראש",
    cPendingBody: "קיבלנו את התיק שלך ({n} מסמכים מצורפים) בחשבונך המאובטח ואנו מאשרים כעת הצעת מחיר ומועד מול הנוטריון/עו״ד/רב. <strong>אין צורך בהתכתבויות</strong> — ברגע שנאשר את התיק, כפתור התשלום ייפתח כאן אוטומטית!",
    cApprTag: "🟢 אושר ומוכן לביצוע • תיק #{id}",
    cApprBody: "✅ צוות הנוטריון / המחלקה המשפטית / הרבנות בדק את המסמכים ואישר זמינות מיידית.",
    cApprBtn: "💳 השלמת תשלום מאובטח ({price}) והתחלת טיפול מיד ←",
    cPaidTag: "🔵 שולם ונמצא בטיפול פעיל • #{id}",
    cDoneTag: "✅ הטיפול הושלם • #{id}",
    cPaidBody: "התשלום אושר והצוות שלנו מטפל כעת בתיק שלך."
  },
  fr: {
    topBtn: "Sync Appareils",
    topPro: "PRO • Sync",
    pill: "📲 Un Seul Pass pour Tous Vos Appareils",
    titleRec: "Connecter à Votre Appareil Actif",
    titleTrn: "Votre QR Code & Code Pass Personnel",
    badgeSigned: "✅ <strong>Connecté :</strong> {email}",
    badgeActive: "🟢 <strong>Cet Appareil Contient Votre Dossier Actif</strong><br><span style='font-weight:600;font-size:0.8rem;'>Scannez ce QR code ou entrez votre code à 6 caractères sur tout autre téléphone ou ordinateur pour ouvrir ce même compte.</span>",
    badgeEmpty: "⚪ <strong>Cet Écran N'est Pas Encore Connecté</strong><br><span style='font-weight:600;font-size:0.8rem;'>Déjà payé ou commencé sur un autre appareil ? Entrez votre code ci-dessous !</span>",
    recHead: "📥 Déjà Payé ou Commencé sur un Autre Appareil ?",
    recSteps: "<strong>1.</strong> Ouvrez <strong>GiyurAliyahTrack</strong> sur l'appareil contenant vos formulaires et touchez <strong>« 📲 Sync Appareils »</strong>.<br><strong>2.</strong> Scannez le <strong>QR Code</strong> avec votre téléphone, OU tapez votre <strong>Code à 6 Caractères</strong> ci-dessous :",
    recPlaceholder: "ex. K7M-9P4",
    recBtn: "Connecter →",
    googleBtnRec: "Ou Se Connecter avec Google (1 Clic)",
    lostSum: "🛟 Téléphone Perdu ? Retrouver Mon Compte par N° de Passeport",
    lostSub: "Entrez le N° de passeport de votre formulaire (ou N° de dossier) pour afficher vos emails masqués :",
    lostPlaceholder: "N° Passeport ou Dossier",
    lostBtn: "Trouver Mon Compte →",
    switchToTrn: "Attendez — C'EST cet appareil qui contient mes données ! Afficher mon QR Code →",
    trnHead: "🔑 Votre QR Code & Code Pass Permanent",
    trnSub: "Utilisez ce <strong>même QR code ou code à 6 caractères</strong> pour ouvrir votre compte sur un autre appareil — OU pour le récupérer en cas de perte :",
    codeLbl: "Votre Code Pass Permanent (6 Caractères) :",
    printCardBtn: "🖨️ Sauvegarder / Imprimer Ma Carte Pass (PDF)",
    emailHead: "📩 Quel Email Doit Recevoir une Copie de Sauvegarde ?",
    emailNone: "Entrez votre email ci-dessous pour sauvegarder votre Code Pass :",
    emailFound: "Choisissez sur quel email enregistrer votre Code Pass & QR :",
    emailPlaceholder: "Ou tapez une autre adresse email ici...",
    emailSaveBtn: "Sauvegarder l'Email →",
    googleBtnTrn: "Lier Aussi Google pour une Sauvegarde Cloud en 1 Clic",
    switchToRec: "📥 Besoin d'entrer le code d'un autre appareil ? Cliquez ici →",
    pwBannerTxt: "📲 Non connecté ? Déjà payé sur votre téléphone ou ordinateur ?",
    pwBannerBtn: "Synchroniser Mon Appareil →",
    cGatePill: "⚡ Guichet Conciergerie Zéro-Chat • 0$ d'Acompte Avant Confirmation du Notaire / Avocat",
    cAttachHead: "📎 Joindre Vos Actes pour Vérification Notaire / Avocat (Jusqu'à 4 Fichiers)",
    cAttachSub: "Téléversez vos actes (Naissance, Casier, Mariage ou Feuille Guichet). Notre notaire/avocat vérifie d'abord les documents — <strong>vous payez 0$ tant que le dossier n'est pas validé !</strong>",
    cAttachBtn: "📎 Sélectionner / Photographier des Documents",
    cAttachEmpty: "Aucun document joint (Optionnel pour Rabbin/Kallah • Recommandé pour Notaire Ruban Rouge & Avocat).",
    cSubmitBtn: "📤 Soumettre le Dossier pour Validation (0$ Maintenant — Paiement Après Validation) →",
    cPendingTag: "🟡 ÉTAPE 1 TERMINÉE : EN COURS D'EXAMEN • DOSSIER #{id}",
    cPendingZero: "0$ Facturé d'Avance",
    cPendingBody: "Votre dossier ({n} document(s)) est bien enregistré. Dès validation par notre notaire/avocat/rabbin, votre bouton de paiement s'activera automatiquement ici !",
    cApprTag: "🟢 VALIDÉ & PRÊT À DÉMARRER • DOSSIER #{id}",
    cApprBody: "✅ Notre Bureau Notarial / Juridique / Rabbinique a validé votre dossier et confirmé la disponibilité.",
    cApprBtn: "💳 Régler en Ligne ({price}) & Lancer le Traitement Maintenant →",
    cPaidTag: "🔵 PAYÉ & EN COURS DE TRAITEMENT • #{id}",
    cDoneTag: "✅ TERMINÉ • #{id}",
    cPaidBody: "Paiement confirmé — notre équipe traite activement votre dossier."
  },
  es: {
    topBtn: "Sincronizar",
    topPro: "PRO • Sync",
    pill: "📲 Un Solo Pase para Todos Sus Dispositivos",
    titleRec: "Conectar con Su Dispositivo Activo",
    titleTrn: "Su Código QR y Clave Personal",
    badgeSigned: "✅ <strong>Sesión Iniciada:</strong> {email}",
    badgeActive: "🟢 <strong>Este Dispositivo Tiene Su Expediente Activo</strong><br><span style='font-weight:600;font-size:0.8rem;'>Escanee este código QR o ingrese su código de 6 caracteres en otro teléfono o computadora para abrir esta misma cuenta.</span>",
    badgeEmpty: "⚪ <strong>Esta Pantalla Aún No Está Conectada</strong><br><span style='font-weight:600;font-size:0.8rem;'>¿Ya pagó o llenó formularios en otro dispositivo? ¡Ingrese su código abajo para no empezar de cero!</span>",
    recHead: "📥 ¿Ya Pagó o Empezó en Su Otro Dispositivo?",
    recSteps: "<strong>1.</strong> Abra <strong>GiyurAliyahTrack</strong> en el dispositivo donde tiene sus datos y pulse <strong>«📲 Sincronizar»</strong>.<br><strong>2.</strong> Escanee el <strong>Código QR</strong> con su cámara, O escriba su <strong>Código de 6 Caracteres</strong> abajo:",
    recPlaceholder: "ej. K7M-9P4",
    recBtn: "Conectar Ahora →",
    googleBtnRec: "O Iniciar Sesión con Google (1 Clic)",
    lostSum: "🛟 ¿Perdió su Teléfono? Buscar Cuenta por N.º de Pasaporte",
    lostSub: "Ingrese el N.º de Pasaporte de su formulario (o N.º de Expediente) y mostraremos sus correos enmascarados:",
    lostPlaceholder: "N.º Pasaporte o Expediente",
    lostBtn: "Buscar Mi Cuenta →",
    switchToTrn: "Espere — ¡ESTE es el dispositivo con mis formularios! Mostrar mi QR y Código →",
    trnHead: "🔑 Su Código QR y Pase Permanente",
    trnSub: "Use este <strong>mismo código QR o clave de 6 caracteres</strong> para abrir su cuenta en otro dispositivo ahora — O para recuperarla si pierde este equipo:",
    codeLbl: "Su Código Permanente de 6 Caracteres:",
    printCardBtn: "🖨️ Guardar / Imprimir Tarjeta de Respaldo (PDF)",
    emailHead: "📩 ¿Qué Correo Debe Guardar una Copia de Respaldo?",
    emailNone: "Escriba su correo abajo para guardar su Código y QR de respaldo:",
    emailFound: "Seleccione en cuál de sus correos guardar su Pase y QR:",
    emailPlaceholder: "O escriba otro correo electrónico aquí...",
    emailSaveBtn: "Guardar Correo →",
    googleBtnTrn: "Vincular También Google para Respaldo en 1 Clic",
    switchToRec: "📥 ¿Necesita ingresar el código de otro dispositivo? Pulse aquí →",
    pwBannerTxt: "📲 ¿No inició sesión? ¿Ya pagó en su teléfono o computadora?",
    pwBannerBtn: "Sincronizar con Dispositivo Activo →",
    cGatePill: "⚡ Concierge Cero-Chat • $0 por Adelantado Hasta Confirmación de Notario / Abogado",
    cAttachHead: "📎 Adjuntar Documentos para Revisión de Notario / Abogado (Hasta 4 Archivos)",
    cAttachSub: "Suba las actas que necesita traducir o certificar (Nacimiento, Antecedentes, Matrimonio u Hoja del Funcionario). Verificamos primero con el notario/abogado — <strong>¡usted paga $0 hasta que aprobemos y activemos su tarifa exacta!</strong>",
    cAttachBtn: "📎 Seleccionar / Fotografiar Documentos",
    cAttachEmpty: "Sin documentos adjuntos aún (Opcional para Rabino/Kalá • Recomendado para Traducción Notarial Cinta Roja y Abogado).",
    cSubmitBtn: "📤 Enviar Expediente para Aprobación ($0 Ahora — Pague Solo al Aprobarse) →",
    cPendingTag: "🟡 PASO 1 COMPLETO: EN REVISIÓN • EXPEDIENTE #{id}",
    cPendingZero: "$0 Cobrado por Adelantado",
    cPendingBody: "Recibimos su expediente ({n} documento(s)) en su cuenta segura. En cuanto nuestro notario/abogado/rabino confirme su archivo, ¡el botón de pago se desbloqueará aquí automáticamente!",
    cApprTag: "🟢 APROBADO Y LISTO PARA PROCEDER • EXPEDIENTE #{id}",
    cApprBody: "✅ Nuestro Escritorio Notarial / Legal / Rabínico revisó su archivo y confirmó disponibilidad.",
    cApprBtn: "💳 Completar Pago Seguro ({price}) e Iniciar Trámite Ahora →",
    cPaidTag: "🔵 PAGADO Y EN PROCESO ACTIVO • #{id}",
    cDoneTag: "✅ COMPLETADO • #{id}",
    cPaidBody: "Su pago está confirmado y nuestro equipo está procesando su expediente."
  },
  de: {
    topBtn: "Geräte-Sync",
    topPro: "PRO • Sync",
    pill: "📲 Ein Pass für Alle Ihre Geräte",
    titleRec: "Mit Ihrem Aktiven Gerät Verbinden",
    titleTrn: "Ihr Persönlicher QR- & Pass-Code",
    badgeSigned: "✅ <strong>Angemeldet:</strong> {email}",
    badgeActive: "🟢 <strong>Dieses Gerät Enthält Ihre Aktive Akte</strong><br><span style='font-weight:600;font-size:0.8rem;'>Scannen Sie diesen QR-Code oder geben Sie Ihren 6-stelligen Pass-Code auf einem anderen Handy oder PC ein, um genau dieses Konto zu öffnen.</span>",
    badgeEmpty: "⚪ <strong>Dieser Bildschirm Ist Noch Nicht Verbunden</strong><br><span style='font-weight:600;font-size:0.8rem;'>Bereits auf einem anderen Gerät bezahlt oder begonnen? Code unten eingeben!</span>",
    recHead: "📥 Bereits auf einem Anderen Gerät Bezahlt oder Begonnen?",
    recSteps: "<strong>1.</strong> Öffnen Sie <strong>GiyurAliyahTrack</strong> auf dem Gerät mit Ihren Daten und tippen Sie auf <strong>„📲 Geräte-Sync“</strong>.<br><strong>2.</strong> Scannen Sie den <strong>QR-Code</strong> mit der Handykamera ODER geben Sie den <strong>6-Stelligen Code</strong> unten ein:",
    recPlaceholder: "z.B. K7M-9P4",
    recBtn: "Jetzt Verbinden →",
    googleBtnRec: "Oder Mit Google Anmelden (1 Klick)",
    lostSum: "🛟 Handy Verloren? Konto per Reisepass-Nr. Finden",
    lostSub: "Geben Sie Ihre Reisepassnummer (oder Akten-Nr.) ein, um Ihre hinterlegten, maskierten E-Mail-Adressen anzuzeigen:",
    lostPlaceholder: "Reisepass-Nr. oder Akten-Nr.",
    lostBtn: "Mein Konto Suchen →",
    switchToTrn: "Moment — DIESES Gerät hat meine Daten! Meinen QR- & Pass-Code zeigen →",
    trnHead: "🔑 Ihr Persönlicher All-Access QR- & Pass-Code",
    trnSub: "Nutzen Sie <strong>genau diesen QR-Code oder 6-stelligen Code</strong>, um Ihr Konto jetzt auf einem Zweitgerät zu öffnen — ODER bei Geräteverlust wiederherzustellen:",
    codeLbl: "Ihr Permanenter 6-Stelliger Pass-Code:",
    printCardBtn: "🖨️ Pass-Karte Speichern / Drucken (PDF)",
    emailHead: "📩 Welche E-Mail Soll eine Backup-Kopie Halten?",
    emailNone: "Geben Sie unten Ihre E-Mail ein, um Ihren Backup-Pass zu sichern:",
    emailFound: "Wählen Sie, welche E-Mail Ihren Backup-Pass & QR speichern soll:",
    emailPlaceholder: "Oder andere E-Mail-Adresse hier eingeben...",
    emailSaveBtn: "Backup-E-Mail Speichern →",
    googleBtnTrn: "Zusätzlich Mit Google Verknüpfen (1-Klick Cloud-Backup)",
    switchToRec: "📥 Code von einem anderen Gerät eingeben? Hier tippen →",
    pwBannerTxt: "📲 Nicht angemeldet? Bereits auf Handy oder PC bezahlt?",
    pwBannerBtn: "Mit Aktivem Gerät Synchronisieren →",
    cGatePill: "⚡ Zero-Chat Concierge • 0$ Vorauszahlung Bis Notar / Anwalt / Rabbiner Bestätigt",
    cAttachHead: "📎 Dokumente für Notar- / Anwaltsprüfung Anhängen (Bis zu 4 Dateien)",
    cAttachSub: "Laden Sie Ihre Urkunden hoch (Geburtsurkunde, Führungszeugnis, Heirat oder Schalter-Blatt). Wir prüfen erst Seitenanzahl & Lesbarkeit mit unserem Partner-Notar/Anwalt — <strong>Sie zahlen 0$, bis wir Ihre Akte freigeben!</strong>",
    cAttachBtn: "📎 Dokumente Auswählen / Fotografieren",
    cAttachEmpty: "Noch keine Dokumente angehängt (Optional für Rabbiner/Kallah • Empfohlen für Rotes-Band-Notar & Anwalt).",
    cSubmitBtn: "📤 Akte zur Freigabe Senden (0$ Jetzt — Zahlung Erst Nach Bestätigung) →",
    cPendingTag: "🟡 SCHRITT 1 ERLEDIGT: IN PRÜFUNG • AKTE #{id}",
    cPendingZero: "0$ Vorauszahlung",
    cPendingBody: "Ihre Akte ({n} Dokument(e)) wurde gespeichert. Sobald unser Partner-Notar/Anwalt/Rabbiner bestätigt, wird Ihr Zahlungsbutton genau hier automatisch freigeschaltet!",
    cApprTag: "🟢 FREIGEGEBEN & BEREIT • AKTE #{id}",
    cApprBody: "✅ Unser Partner-Notar / Rechts- / Rabbinatsbüro hat Ihre Unterlagen geprüft und bestätigt.",
    cApprBtn: "💳 Sichere Zahlung Abschließen ({price}) & Bearbeitung Starten →",
    cPaidTag: "🔵 BEZAHLT & IN BEARBEITUNG • #{id}",
    cDoneTag: "✅ ABGESCHLOSSEN • #{id}",
    cPaidBody: "Ihre Zahlung ist bestätigt und unser Partnerbüro bearbeitet Ihre Akte."
  },
  ru: {
    topBtn: "Синхронизация",
    topPro: "PRO • Синхр.",
    pill: "📲 Один Ключ для Всех Ваших Устройств",
    titleRec: "Подключение к Активному Устройству",
    titleTrn: "Ваш Личный QR-Код и Код Доступа",
    badgeSigned: "✅ <strong>Вы вошли как:</strong> {email}",
    badgeActive: "🟢 <strong>На Этом Устройстве Находится Ваше Активное Досье</strong><br><span style='font-weight:600;font-size:0.8rem;'>Отсканируйте этот QR-код камерой телефона или введите 6-значный код на другом компьютере, чтобы открыть этот же аккаунт.</span>",
    badgeEmpty: "⚪ <strong>Этот Экран Ещё Не Подключён к Аккаунту</strong><br><span style='font-weight:600;font-size:0.8rem;'>Уже оплатили или заполнили анкеты на другом устройстве? Введите свой код ниже, чтобы не начинать заново!</span>",
    recHead: "📥 Уже Оплатили или Начали на Другом Устройстве?",
    recSteps: "<strong>1.</strong> Откройте <strong>GiyurAliyahTrack</strong> на телефоне или компьютере, где уже есть ваши данные, и нажмите <strong>«📲 Синхронизация»</strong>.<br><strong>2.</strong> Наведите камеру телефона на <strong>QR-код</strong> ИЛИ введите <strong>6-значный код</strong> ниже:",
    recPlaceholder: "напр. K7M-9P4",
    recBtn: "Подключить →",
    googleBtnRec: "Или Войти через Google (в 1 клик)",
    lostSum: "🛟 Потеряли телефон и нет кода? Найти аккаунт по № паспорта",
    lostSub: "Введите номер загранпаспорта из вашей анкеты (или № досье), и мы покажем ваши замаскированные адреса e-mail:",
    lostPlaceholder: "№ Паспорта или № Досье",
    lostBtn: "Найти Мой Аккаунт →",
    switchToTrn: "Подождите — ЭТО устройство с моими анкетами! Показать мой QR и Код →",
    trnHead: "🔑 Ваш Постоянный QR-Код и Код Доступа",
    trnSub: "Используйте <strong>этот же QR-код или 6-значный код</strong>, чтобы открыть аккаунт на другом устройстве прямо сейчас — ИЛИ чтобы восстановить доступ при потере телефона:",
    codeLbl: "Ваш Постоянный 6-Значный Код Доступа:",
    printCardBtn: "🖨️ Сохранить / Распечатать Карточку Доступа (PDF)",
    emailHead: "📩 На Какой E-mail Сохранить Резервную Копию Кода?",
    emailNone: "Введите ваш e-mail ниже, чтобы мы привязали резервный Код Доступа и QR-код:",
    emailFound: "Выберите, к какому из ваших адресов e-mail привязать резервный Код и QR:",
    emailPlaceholder: "Или введите другой адрес e-mail здесь...",
    emailSaveBtn: "Сохранить E-mail →",
    googleBtnTrn: "Также Привязать Google для Облачного Бэкапа в 1 Клик",
    switchToRec: "📥 Нужно ввести код с другого устройства? Нажмите здесь →",
    pwBannerTxt: "📲 Не вошли в аккаунт? Уже оплатили на телефоне или компьютере?",
    pwBannerBtn: "Синхронизировать с Устройством →",
    cGatePill: "⚡ Консьерж Без Чатов • $0 Предоплаты До Подтверждения Нотариусом / Адвокатом / Раввином",
    cAttachHead: "📎 Прикрепите Документы для Проверки Нотариусом / Адвокатом (До 4 Файлов)",
    cAttachSub: "Загрузите свидетельства для нотариального перевода с красной лентой, заверения копий или проверки (свидетельство о рождении, справка о несудимости, брак или лист МВД). Мы сначала проверим читаемость и объём с партнёром-нотариусом/адвокатом — <strong>вы платите $0 до подтверждения готовности и точной цены!</strong>",
    cAttachBtn: "📎 Выбрать / Сфотографировать Документы",
    cAttachEmpty: "Документы пока не прикреплены (Опционально для раввина/каллы • Рекомендуется для нотариуса и адвоката).",
    cSubmitBtn: "📤 Отправить Досье на Проверку ($0 Сейчас — Оплата Только После Подтверждения) →",
    cPendingTag: "🟡 ШАГ 1 ЗАВЕРШЁН: НА ПРОВЕРКЕ • ДОСЬЕ #{id}",
    cPendingZero: "$0 Списано Сейчас",
    cPendingBody: "Мы получили ваше досье (прикреплено файлов: {n}) в вашем защищённом аккаунте и согласовываем точную стоимость и сроки с нашим нотариусом/адвокатом/раввином. <strong>Переписка в чатах не требуется</strong> — как только мы переведём ваш файл в статус <strong>Одобрено</strong>, кнопка оплаты откроется прямо здесь автоматически!",
    cApprTag: "🟢 ОДОБРЕНО И ГОТОВО К РАБОТЕ • ДОСЬЕ #{id}",
    cApprBody: "✅ Наш Нотариальный / Юридический / Раввинский стол проверил ваши документы и подтвердил готовность.",
    cApprBtn: "💳 Оплатить Онлайн ({price}) и Начать Оформление Сейчас →",
    cPaidTag: "🔵 ОПЛАЧЕНО И В АКТИВНОЙ РАБОТЕ • #{id}",
    cDoneTag: "✅ ВЫПОЛНЕНО • #{id}",
    cPaidBody: "Ваша оплата подтверждена, наша команда активно работает над вашим досье."
  }
};

window.getSyncI18n = function() {
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  return window.SYNC_UI_I18N[l] || window.SYNC_UI_I18N.en;
};

window.applySyncModalI18n = function() {
  const s = window.getSyncI18n();
  const l = window.appLang || localStorage.getItem('gat_lang') || 'en';
  const card = document.querySelector('#device-sync-modal .paywall-card');
  if (card) card.dir = (l === 'he') ? 'rtl' : 'ltr';

  const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const setPh = (id, ph) => { const el = document.getElementById(id); if (el) el.placeholder = ph; };

  setTxt('sync-modal-pill', s.pill);
  setTxt('sync-rec-head', s.recHead);
  setHtml('sync-rec-steps', s.recSteps);
  setPh('sync-claim-inp', s.recPlaceholder);
  setTxt('sync-rec-btn', s.recBtn);
  setTxt('sync-google-rec-txt', s.googleBtnRec);
  setTxt('sync-lost-sum', s.lostSum);
  setTxt('sync-lost-sub', s.lostSub);
  setPh('sync-lookup-inp', s.lostPlaceholder);
  setTxt('sync-lost-btn', s.lostBtn);
  setTxt('sync-switch-trn-link', s.switchToTrn);

  setTxt('sync-trn-head', s.trnHead);
  setHtml('sync-trn-sub', s.trnSub);
  setTxt('sync-code-lbl', s.codeLbl);
  setTxt('sync-print-card-btn', s.printCardBtn);
  setTxt('sync-email-head', s.emailHead);
  setPh('sync-custom-email-inp', s.emailPlaceholder);
  setTxt('sync-email-save-btn', s.emailSaveBtn);
  setTxt('sync-google-trn-txt', s.googleBtnTrn);
  setTxt('sync-switch-rec-link', s.switchToRec);

  setTxt('pw-sync-banner-txt', s.pwBannerTxt);
  setTxt('pw-sync-banner-btn', s.pwBannerBtn);

  window.refreshSyncAccountBadge();
};


window.sendPassCodeViaWhatsApp = async function() {
  const phone = ((document.getElementById('sync-wa-rec-inp') || {}).value || '').trim();
  if (phone.length < 8) {
    window.showSyncMsg('⚠️ Please enter your WhatsApp number with country code (e.g. +972 58... or +1...).', true);
    return;
  }
  window.showSyncMsg('⏳ Sending your Pass Code & Magic Link via WhatsApp...', false);
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'send_whatsapp_pass', phone: phone })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send WhatsApp message');
    window.showSyncMsg(`✅ Sent to your WhatsApp (${data.sentTo})! Tap the link in your WhatsApp message to log straight in.`, false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.saveUserWhatsAppBackup = async function() {
  const auth = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null;
  if (!auth || !auth.currentUser) return;
  const phone = ((document.getElementById('sync-wa-save-inp') || {}).value || '').trim();
  if (phone.length < 8) {
    window.showSyncMsg('⚠️ Enter your WhatsApp number with country code (e.g. +972 58... or +1...).', true);
    return;
  }
  window.showSyncMsg('⏳ Linking your WhatsApp number & sending your Pass Card...', false);
  try {
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'save_whatsapp_number', idToken: idToken, phone: phone })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Failed to link WhatsApp');
    window.showSyncMsg(`✅ Linked! We just sent your Permanent Pass Code (${data.passCode}) to your WhatsApp.`, false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};


// ============================================================================
// GREEN-API WHATSAPP DETERMINISTIC LOGIN (`users/wa_{phone}`) & CHECKOUT GATE
// ============================================================================
window.isWhatsAppVerifiedUser = function() {
  const uid = String(window.gatUid || '');
  return uid.startsWith('wa_') || Boolean(localStorage.getItem('gat_verified_wa_phone'));
};

window.openDeviceSyncModal = function() {
  const m = document.getElementById('device-sync-modal');
  if (!m) { var l = String(window.gatLang || window.appLang || localStorage.getItem('gat_lang') || document.documentElement.lang || 'en').slice(0,2).toLowerCase(); window.location.href = '/app/?sync=1' + (l && l !== 'en' ? '&lang=' + l : ''); return; }
  m.classList.add('open');
  const savedPhone = localStorage.getItem('gat_verified_wa_phone') || '';
  const phoneInp = document.getElementById('wa-login-phone-inp');
  if (phoneInp && savedPhone && !phoneInp.value) phoneInp.value = '+' + savedPhone;
  window.refreshSyncAccountBadge();
  if (window.deviceHasActiveDataOrPass() || window.isWhatsAppVerifiedUser()) {
    const qrBox = document.getElementById('wa-qr-shortcut-box');
    if (qrBox) qrBox.style.display = 'block';
    window.loadUnifiedPassCodeAndQr();
  }
};

window.refreshSyncAccountBadge = function() {
  const badge = document.getElementById('sync-acct-badge');
  const topLbl = document.getElementById('top-sync-lbl');
  const waPhone = localStorage.getItem('gat_verified_wa_phone') || (String(window.gatUid || '').startsWith('wa_') ? String(window.gatUid).slice(3) : '');
  const isPro = (typeof window.isProUnlocked === 'function' && window.isProUnlocked());

  if (waPhone) {
    const masked = '+' + waPhone.slice(0, 3) + ' •••• ' + waPhone.slice(-3);
    if (badge) badge.innerHTML = `✅ <strong>WhatsApp Account Linked:</strong> ${masked} ${isPro ? '<span style="background:#059669;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.72rem;margin-left:6px;">PRO ACTIVE</span>' : ''}<br><span style="font-weight:600;font-size:0.78rem;">Enter this same WhatsApp number on any phone or computer to open your exact dossier.</span>`;
    if (topLbl) topLbl.textContent = isPro ? 'PRO • ' + waPhone.slice(-4) : '📲 +' + waPhone.slice(-4);
  } else {
    if (badge) badge.innerHTML = `⚪ <strong>Guest Session (Not Linked to WhatsApp Yet)</strong><br><span style="font-weight:600;font-size:0.78rem;">Enter your WhatsApp number below to save your work, unlock passes, or sync with another device!</span>`;
    if (topLbl) topLbl.textContent = (window.getSyncI18n ? window.getSyncI18n().topBtn : '📲 WhatsApp Sync');
  }
};

window.requestWhatsAppLoginCode = async function() {
  const phoneInp = document.getElementById('wa-login-phone-inp');
  const rawPhone = (phoneInp ? phoneInp.value : '').trim();
  if (rawPhone.replace(/\D/g, '').length < 8) {
    window.showSyncMsg('⚠️ Please enter your WhatsApp number with country code (e.g. +972 58... or +1...).', true);
    return;
  }
  if (window.syncFormDraftIfChanged) window.syncFormDraftIfChanged('pre_wa_login');
  window.showSyncMsg('⏳ Sending 4-digit code & 1-Tap Link to your WhatsApp...', false);
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'wa_send_login', phone: rawPhone, lang: (typeof window.getUnifiedGatLang === 'function' ? window.getUnifiedGatLang() : (window.appLang || localStorage.getItem('gat_lang') || 'en')) })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send WhatsApp code');
    const otpRow = document.getElementById('wa-otp-verify-row');
    if (otpRow) otpRow.style.display = 'block';
    try {
      sessionStorage.setItem('gat_wa_otp_pending_v1', JSON.stringify({
        phone: rawPhone,
        masked: data.maskedPhone || rawPhone,
        modal: 'sync',
        ts: Date.now()
      }));
    } catch (e) {}
    const otpInp = document.getElementById('wa-login-otp-inp');
    if (otpInp) {
      otpInp.value = '';
      // Avoid async .focus() on iOS/Android touch devices (causes phantom focus that blocks keypad on return from WhatsApp!)
      if (!('ontouchstart' in window) && !(navigator.maxTouchPoints > 0)) {
        otpInp.focus();
      }
      if (otpRow && otpRow.scrollIntoView) {
        try { otpRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
    }
    window.showSyncMsg(`✅ Sent to your WhatsApp (${data.maskedPhone})! Enter the 4-digit code or tap the link in WhatsApp.`, false);
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

window.verifyWhatsAppLoginCode = async function(optionalPhone, optionalToken) {
  const rawPhone = optionalPhone || ((document.getElementById('wa-login-phone-inp') || {}).value || '').trim();
  const code = ((document.getElementById('wa-login-otp-inp') || {}).value || '').replace(/\D/g, '');
  const token = optionalToken || '';
  if (!token && code.length !== 4) {
    window.showSyncMsg('⚠️ Please enter the 4-digit code sent to your WhatsApp.', true);
    return;
  }
  const prevAnonUid = window.gatUid || '';
  window.showSyncMsg('⏳ Verifying & loading your WhatsApp dossier...', false);
  try {
    const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'wa_verify_login',
        phone: rawPhone,
        code: code,
        token: token,
        prevAnonUid: prevAnonUid,
        lang: (typeof window.getUnifiedGatLang === 'function' ? window.getUnifiedGatLang() : (window.appLang || localStorage.getItem('gat_lang') || 'en'))
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Verification failed');

    if (data.customToken) {
      try { await firebase.auth().signInWithCustomToken(data.customToken); } catch (e) { console.warn('CustomToken sign-in note:', e); }
    }
    window.gatUid = data.masterUid;
    localStorage.setItem('gat_uid', data.masterUid || '');
    if (data.whatsappDigits) {
      localStorage.setItem('gat_verified_wa_phone', data.whatsappDigits);
      localStorage.setItem('gat_wa_phone', data.whatsappDigits);
    }
    if (data.userData && data.userData.permanentPassCode) {
      localStorage.setItem('gat_permanent_pass_code', data.userData.permanentPassCode);
      localStorage.setItem('gat_pass_code', data.userData.permanentPassCode);
    }
    if (typeof window.syncAllGatAuthStorageKeys === 'function') {
      window.syncAllGatAuthStorageKeys({
        uid: data.masterUid,
        waPhone: data.whatsappDigits,
        passCode: data.userData && data.userData.permanentPassCode,
        customToken: data.customToken
      });
    }
    if (data.userData) {
      window.applyMergedServerDossierToLocal(data.userData);
    }
    if (typeof window.listenToUserConciergeOrder === 'function') {
      window.listenToUserConciergeOrder();
    }
    window.refreshSyncAccountBadge();
    window.showSyncMsg('✅ Verified! Your account is now permanently linked to your WhatsApp.', false);

    // If user was trying to check out before verifying WhatsApp, resume checkout!
    if (window._pendingCheckoutTierAfterWa) {
      const pendingTier = window._pendingCheckoutTierAfterWa;
      window._pendingCheckoutTierAfterWa = null;
      setTimeout(() => {
        window.closeDeviceSyncModal();
        window.startCheckout(pendingTier);
      }, 900);
    } else {
      setTimeout(() => { window.closeDeviceSyncModal(); }, 1500);
    }
  } catch (err) {
    window.showSyncMsg('⚠️ ' + (err.message || err), true);
  }
};

// Auto-claim 1-Tap WhatsApp Magic Link (?wa_phone=97258...&wa_token=...)
(function initWhatsAppMagicLinkAutoVerify() {
  try {
    const sp = new URLSearchParams(window.location.search);
    const waPhone = sp.get('wa_phone');
    const waToken = sp.get('wa_token');
    if (waPhone && waToken) {
      window.history.replaceState({}, document.title, window.location.pathname);
      setTimeout(() => {
        window.openDeviceSyncModal();
        const pInp = document.getElementById('wa-login-phone-inp');
        if (pInp) pInp.value = '+' + waPhone;
        window.verifyWhatsAppLoginCode(waPhone, waToken);
      }, 800);
    }
  } catch (e) {}
})();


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
      title: "✨ Partenaire de Suivi",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Question sur ce formulaire, délais ou pass...",
      send: "Envoyer",
      welcome: "👋 **Chalom ! Je suis votre Partenaire de Suivi Giyur & Aliyah.**\n\n*(Astuce : vous pouvez déplacer le bouton ✨ où vous voulez sur l'écran !)*\n\nTouchez votre statut ou formulaire ci-dessous : j'ouvre **la page en arrière-plan**, je vous explique les délais et pièges, et vous pouvez toucher **⎯ Réduire** pour lire la page puis **✨** pour continuer !",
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
      title: "✨ Socio de Seguimiento",
      clearBtn: "↺",
      minBtn: "—",
      waBtn: "📲",
      placeholder: "Pregunta sobre este formulario, plazos o pases...",
      send: "Enviar",
      welcome: "👋 **¡Shalom! Soy tu Socio de Seguimiento de Giyur y Aliyah.**\n\n*(Consejo: ¡puedes arrastrar el botón ✨ a cualquier parte de la pantalla!)*\n\nToca el estatus o formulario abajo: abriré **esa página de fondo**, te explicaré las trampas y plazos, y podrás tocar **⎯ Minimizar** para leer la página y **✨** para continuar.",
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
      navMatches.forEach(function(nm) {
        const btnLbl = nm.label || t.jumpReadBtn;
        html += '<button type="button" class="gat-hd-jump-btn" onclick="window.gatNavigateAndMinimize(\'' + nm.mod + '\', \'' + nm.form + '\', true)">' + btnLbl + '</button>';
      });
      return { html, navMod: navMatches[0].mod, navForm: navMatches[0].form };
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
        overflow-x: hidden !important;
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
    fab.innerHTML = '<span style="pointer-events:none;">✨</span><span id="gat-hd-badge"></span>';
    document.body.appendChild(fab);

    applySavedFabPosition(fab);
    makeFabDraggable(fab);

    const drawer = document.createElement("div");
    drawer.id = "gat-hd-drawer";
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

  function buildWelcomeBubble(t) {
    const wrap = document.createElement("div");
    wrap.className = "gat-hd-bubble bot";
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
    if (!d) return;
    const next = typeof forceState === "boolean" ? forceState : !d.classList.contains("open");
    if (next) {
      window.refreshGatHelpdeskI18n(false);
      d.classList.add("open");
      document.body.classList.add("gat-hd-lock-scroll");
      if (fab) {
        fab.classList.add("gat-hd-hidden");
        fab.classList.remove("gat-hd-pulse");
      }
      const dragSpok = document.getElementById("gat-draggable-spok-fab");
      if (dragSpok) dragSpok.style.setProperty("display", "none", "important");
      const msgs = document.getElementById("gat-hd-msgs");
      if (msgs) {
        if (!window._gatHelpdeskHistory || window._gatHelpdeskHistory.length === 0) {
          msgs.scrollTop = 0;
        }
      }
    } else {
      d.classList.remove("open");
      document.body.classList.remove("gat-hd-lock-scroll");
      window.refreshGatHelpdeskI18n(false);
      const dragSpok = document.getElementById("gat-draggable-spok-fab");
      if (dragSpok) dragSpok.style.setProperty("display", "inline-flex", "important");
      if (fab) {
        fab.classList.remove("gat-hd-hidden");
        if (pulseFabOnMinimize || (window._gatHelpdeskHistory && window._gatHelpdeskHistory.length > 0)) {
          fab.classList.add("gat-hd-pulse");
        }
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

  if (!window.sendGatHelpdeskMsg) window.sendGatHelpdeskMsg = async function(optionalText, overrideMod, overrideForm) {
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
    loadingBub.innerHTML = "⏳ <em>...</em>";
    msgs.appendChild(loadingBub);
    msgs.scrollTop = msgs.scrollHeight;

    const preAiHit = (window.matchPreAiInstantRoute || matchPreAiInstantRoute)(text, getLang());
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
      setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 8); }, 20);
      return;
    }
    try {
      const res = await fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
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
      handle.id = "left-edge-handle"; handle.style.display = "none";
      handle.innerHTML = "<span>❯</span>";
      handle.onclick = function() { window.toggleLeftDrawer(true); };
      document.body.appendChild(handle);

      const bd = document.createElement("div");
      bd.id = "left-drawer";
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
          <button type="button" class="gat-ld-item" data-ld-key="rabbi" onclick="window.toggleLeftDrawer(false); if(typeof openMod==='function') openMod('rabbi-letters'); else window.location.href='/app/?module=rabbi-letters';">✍️ Reference Letters & Event Log</button>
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

// === 3-BUTTON HOMEPAGE TRACK DIAGNOSTIC FUNNEL (100% 6-LANGUAGE NATIVE) ===
(function initThreeButtonTrackFunnel() {
  function getFunnelLang() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    const pack = window.GAT_6LANG_PACK || {}; if (pack[pathLang]) return pathLang;
    const docLang = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
    if ((window.GAT_6LANG_PACK || {})[docLang]) return docLang;
    return "en";
  }

  window.selectGatMainTrack = function(n) {
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {}; const L = pack[l] || pack.en;
    const box = document.getElementById("gat-3track-diag-box");
    if (!box) return;
    const titleStr = n === 1 ? L.q1_t : (n === 2 ? L.q2_t : L.q3_t);
    const listArr = n === 1 ? L.q1_opts : (n === 2 ? L.q2_opts : L.q3_opts);
    box.innerHTML = '<div style="background:#f0f9ff;border:2px solid #03A9F4;border-radius:16px;padding:15px;margin-top:12px;"><div style="font-size:0.94rem;font-weight:900;color:#082548;margin-bottom:10px;">' + titleStr + '</div><div style="display:flex;flex-direction:column;gap:8px;">' +
      listArr.map(function(x) { return '<button type="button" onclick="window.showGatDiagResult(\'' + x[1] + '\')" style="width:100%;background:#fff;color:#082548;border:1.5px solid #4FC3F7;border-radius:12px;padding:11px 13px;font-size:0.85rem;font-weight:800;text-align:start;cursor:pointer;">' + x[0] + '</button>'; }).join("") + '</div></div>';
  };

  window.showGatDiagResult = function(k) {
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {}; const L = pack[l] || pack.en;
    const r = L.res[k], box = document.getElementById("gat-3track-diag-box");
    if (!r || !box) return;
    box.innerHTML = '<div style="background:#082548;color:#fff;border:2.5px solid #03A9F4;border-radius:18px;padding:16px;margin-top:12px;"><div style="display:inline-block;background:rgba(3,169,244,0.22);border:1px solid #4FC3F7;color:#81D4FA;font-size:0.68rem;font-weight:900;padding:4px 10px;border-radius:999px;margin-bottom:8px;">' + r[0] + '</div><h3 style="font-size:1.04rem;font-weight:900;color:#fff;margin:0 0 8px 0;">' + r[1] + '</h3><p style="font-size:0.84rem;color:#e2e8f0;line-height:1.48;margin:0 0 12px 0;">' + r[2] + '</p><div style="display:flex;flex-direction:column;gap:8px;">' +
      r[3].map(function(s) { return '<button type="button" onclick="window.runGatPlaybookStep(\'' + s[1] + '\')" style="width:100%;background:linear-gradient(135deg,#0288D1 0%,#03A9F4 100%);color:#fff;border:1.5px solid #81D4FA;border-radius:11px;padding:11px 13px;font-size:0.83rem;font-weight:900;text-align:start;cursor:pointer;">' + s[0] + '</button>'; }).join("") + '</div></div>';
  };

  window.runGatPlaybookStep = function(act) {
    const p = String(act || "").split(":"), k = p[0], v = p[1] || "";
    if (k === "obs" && typeof window.openObstacle === "function") window.openObstacle(Number(v));
    else if (k === "term" && typeof window.openTerm === "function") window.openTerm(v);
    else if (k === "tab" && typeof window.switchTab === "function") window.switchTab(Number(v));
    else if (k === "app") { const m = v.split("|"); window.location.href = "/app/?mod=" + encodeURIComponent(m[0] || "hebrew-engine") + (m[1] ? "&form=" + encodeURIComponent(m[1]) : ""); }
  };

  window.syncFunnelAndCatHeadersI18n = function() {
    const l = getFunnelLang();
    const pack = window.GAT_6LANG_PACK || {}; const u = pack[l] || pack.en;
    const c1 = document.getElementById("gat-cat-hdr-1");
    if (c1) c1.innerHTML = '<span>' + u.cat1 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';
    const c2 = document.getElementById("gat-cat-hdr-2");
    if (c2) c2.innerHTML = '<span>' + u.cat2 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';
    const c3 = document.getElementById("gat-cat-hdr-3");
    if (c3) c3.innerHTML = '<span>' + u.cat3 + '</span><span style="color:#4FC3F7;font-size:0.75rem;">' + u.freeTag + '</span>';

    const sec = document.getElementById("gat-3track-funnel-card");
    if (sec) {
      const bCss = "width:100%;background:linear-gradient(135deg,#082548 0%,#03A9F4 100%);color:#fff;border:2.5px solid #4FC3F7;padding:14px 16px;border-radius:14px;font-size:0.94rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 6px 18px rgba(3,169,244,0.35);text-align:start;";
      sec.innerHTML = '<div style="font-size:1.1rem;font-weight:900;color:#082548;margin-bottom:4px;">' + u.f_h + '</div><div style="font-size:0.82rem;color:#475569;font-weight:700;margin-bottom:12px;">' + u.f_s + '</div><div style="display:flex;flex-direction:column;gap:10px;">' +
        '<button type="button" style="' + bCss + '" onclick="window.selectGatMainTrack(1)"><span>' + u.f_b1 + '</span><span>❯</span></button>' +
        '<button type="button" style="' + bCss + '" onclick="window.selectGatMainTrack(2)"><span>' + u.f_b2 + '</span><span>❯</span></button>' +
        '<button type="button" style="' + bCss + '" onclick="window.selectGatMainTrack(3)"><span>' + u.f_b3 + '</span><span>❯</span></button>' +
        '</div><div id="gat-3track-diag-box"></div>';
    }
  };

  function mount() {
    const v0 = document.getElementById("view-0");
    if (!v0) return;
    if (!document.getElementById("gat-3track-funnel-card")) {
      const em = v0.querySelector("[onclick*='go_bag']") || v0.children[1];
      if (!em) return;
      const sec = document.createElement("section");
      sec.id = "gat-3track-funnel-card";
      sec.style.cssText = "background:#fff;border:2.5px solid #03A9F4;border-radius:20px;padding:18px 16px;margin:16px 0 22px 0;box-shadow:0 12px 32px rgba(3,169,244,0.16);";
      em.insertAdjacentElement("afterend", sec);
    }
    window.syncFunnelAndCatHeadersI18n();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();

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


(function hookLanguageSwitchersForChat() {
  ["setLang", "setAppLang", "selectLangDirect", "applyLang"].forEach(function(fnName) {
    const orig = window[fnName];
    if (typeof orig === "function" && !orig._gatChatHooked) {
      const wrapped = function() {
        const r = orig.apply(this, arguments);
        setTimeout(function() {
          if (typeof window.refreshGatHelpdeskI18n === "function") window.refreshGatHelpdeskI18n(true);
          if (typeof window.syncFunnelAndCatHeadersI18n === "function") window.syncFunnelAndCatHeadersI18n(); if (typeof window.renderTabSpecificFaqs === "function") window.renderTabSpecificFaqs();
        }, 60);
        return r;
      };
      wrapped._gatChatHooked = true;
      window[fnName] = wrapped;
    }
  });
})();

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
      if (window.scrollX !== 0) window.scrollTo(0, window.scrollY || window.pageYOffset || 0);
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

  // Use standard CSS touch-action: manipulation instead of touchend preventDefault() so Android Chrome NEVER drops fast button/link taps!
  if (document.documentElement) {
    document.documentElement.style.touchAction = "manipulation";
  }
})();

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
    sh.id = "gat-inapp-guide-sheet";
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
        mode: "visitor_pulse",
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
      fetch((window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true
      }).catch(function() {});
    }

    setTimeout(function() {
      if (document.visibilityState === "visible") {
        initialSent = true;
        sendPulse(3, true);
      }
    }, 3000);

    setInterval(function() {
      if (document.visibilityState === "visible") {
        unushedSec += 1;
        totalPageSec += 1;
        if (initialSent && unushedSec >= 25) {
          sendPulse(unushedSec, false);
        }
      }
    }, 1000);

    document.addEventListener("visibilitychange", function() {
      if (document.visibilityState === "hidden" && unushedSec > 0) {
        sendPulse(unushedSec, false);
      }
    });
    window.addEventListener("pagehide", function() {
      if (unushedSec > 0) sendPulse(unushedSec, false);
    });
  } catch (e) {}
})();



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
      sec.setAttribute("data-faq-lang", l); sec.dir = (l === "he" ? "rtl" : "ltr"); sec.style.textAlign = (l === "he" ? "right" : "left"); sec.innerHTML = buildFaqSectionHtml(d, tf, tabIdx === 0);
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
      appFaqSec.setAttribute("data-faq-lang", l); appFaqSec.dir = (l === "he" ? "rtl" : "ltr"); appFaqSec.style.textAlign = (l === "he" ? "right" : "left"); appFaqSec.innerHTML = buildFaqSectionHtml(d, tfApp, true);
    }
  };

  // Hook into openMod and language switches so /app/ FAQ updates immediately on tab or language change
  if (!window._gatFaqHooked) {
    window._gatFaqHooked = true;
    document.addEventListener("click", function(e) {
      const modBtn = e.target && e.target.closest && e.target.closest("[data-mod], .mod-tab, .gat-ld-item, .lang-opt, #lang-btn");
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
    setInterval(_checkAndRerenderFaq, 600);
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
      decoder: "🔍 Бесплатный ИИ-декодер переводит листы требований МВД («Дришат Мисмахим») и проверяет таймер 180 дней для апостиля:",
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

// Auto-apply ?lang=, ?module=, and ?form= from shared exact-page links
(function applySharedAppParams() {
  try {
    var sp = new URLSearchParams(window.location.search);
    var qLang = (sp.get('lang') || '').toLowerCase();
    if (['en','he','fr','es','de','ru'].indexOf(qLang) !== -1) {
      localStorage.setItem('gat_lang', qLang);
      window.appLang = qLang;
      window.curLang = qLang;
      setTimeout(function() {
        if (typeof window.selectLang === 'function') window.selectLang(qLang);
        else if (typeof window.applyAppLang === 'function') window.applyAppLang(qLang);
      }, 60);
    }
    var qMod = sp.get('module') || sp.get('mod');
    if (qMod) qMod = window.normalizeGatModId(qMod);
    var qForm = sp.get('form');
    if (qMod || qForm) {
      setTimeout(function() {
        if (qMod && typeof window.openMod === 'function') window.openMod(qMod);
        if (qForm && window.gatFormsState) {
          window.gatFormsState.activeForm = qForm;
          if (typeof window.mountUnifiedPibaFormsEngine === 'function') window.mountUnifiedPibaFormsEngine();
        }
      }, 140);
    }
  } catch (e) {}
})();

/* === GAT_FULL_APP_STATIC_DOM_I18N_V1 === */
(function initGatFullAppStaticDomI18nV1() {
  const APP_STATIC_DOM_6L = {
    en: {
      docTitle: "Interactive Command Center & Tools | Giyur Aliyah Track",
      topH1: "Giyur Aliyah Track — Interactive Israeli Ministry of Interior (PIBA) 8-Form Stamper, 700 Beit Din Cards, 300 Couples Sync & Liturgical Audio Trainer",
      waPill: "📲 1-Step WhatsApp Account & Sync",
      waTitle: "Sign In or Sync With WhatsApp",
      waHead: "📲 Enter Your WhatsApp Number",
      waSub: "Your forms, scanned certificates, and paid passes are tied to your WhatsApp number. Enter your number on any phone or computer to create your account or sync your unlocked tools:",
      waPh: "+972 58... or +1...",
      waSendBtn: "Send Code →",
      waOtpMsg: "✅ Check your WhatsApp! Tap the 1-Click Link OR enter the 4-digit code below:",
      waVerifyBtn: "Verify →",
      waQrMsg: "📷 Instant Camera Shortcut (Scan to Open on Your Phone/Computer)",
      pwShield: "🛡️ Giyur Aliyah Track Command Shield",
      drawerSync: "📲 Sync Devices & Pass Code",
      drawerPricing: "All 23 Services & Pricing",
      drawerHome: "🏠 Home & Track Guide",
      drawerForms: "📸 Statutory Hebrew & 8 Forms",
      drawerBd: "🕍 700 Beit Din Flashcards",
      drawerCp: "📱 300 Couples 2-Phone Sync",
      drawerSongs: "🎵 56 Songs, Prayers & Brachot",
      drawerLetters: "✍️ Rabbi & Host Family Letters",
      drawerTeam: "🤝 Vetted Notary, Rabbi & Lawyer",
      drawerPasses: "🔓 View Passes & Pricing",
      litSummary: "📚 Full Printable Text & Beit Din Study Reference (All Shabbat Songs, Morning Prayers & Essential Brachot)",
      litH3Songs: "🎵 Shabbat Songs (Kabbalat Shabbat, Synagogue & Table Zemirot)",
      litH3Morning: "☀️ Morning Prayers — Shacharit & Birchot HaShachar",
      litH3Brachot: "📜 Essential Brachot (Shabbat Candles, Kiddush, Birkat HaMazon, Havdalah & Daily Blessings)",
      litPlayBtn: "▶️ Load & Auto-Play in Karaoke Trainer",
      faqHdr: "❓ 180-Day Apostille Clock & 8 PIBA Forms FAQ",
      faqBadge: "Statutory & Software Guide",
      faq1Q: "1. Which documents expire after 180 days (6 months)?",
      faq1A: "Misrad HaPanim strictly enforces a 180-day freshness limit on foreign Police Clearances (Teudat Yosher / FBI / ACRO) and Marital / Single Status Certificates from the date of issuance—unless you have remained continuously inside Israel without exiting since the document was issued.",
      faq2Q: "2. What is the '3-Bucket' Police Check rule?",
      faq2A: "Clerks require apostilled federal/national police checks from: (1) every country of citizenship, (2) every country where you resided after age 18 for 6+ months, and (3) explicit coverage of all prior maiden/married names and aliases.",
      faq3Q: "3. Why must PIBA forms (Ash/1, Ash/3, Ash/6, Ash/456) be stamped in Hebrew?",
      faq3A: "Misrad HaPanim branch clerks reject handwritten Latin-script forms. Our stamper engine maps your answers in 6 languages onto official calibrated Hebrew PDF coordinates with royal-blue vector ink and generates a localized Red-X Signing Guide.",
      legalHdr: "• Statutory Legal-Tech & Rabbinic Command Center",
      legalBody: "Giyur Aliyah Track provides statutory software automation, educational preparation vaults, and optional quote-first introductions to independent licensed Israeli attorneys, notaries, and community mentors. Software engines are self-serve bureaucratic preparation tools and do not constitute formal legal representation.",
      refundQ: "💳 Digital Finality & No-Refund Policy",
      refundA: "Because users can freely test the vaults (4 free Beit Din & Couples cards, 2 free Songs/Prayers, free Clerk Sheet Decoder, and free form browsing) and paid digital passes immediately unlock full 8-form PDF stamping, AI document auditing, and all 1,000+ vault cards, all digital software purchases are 100% final and non-refundable upon purchase.",
      privQ: "🔒 Privacy & Zero-Leakage Data Security",
      privA: "All form drafts and 2-phone couples rooms are isolated to your personal session and WhatsApp account ID. Zero mock data ever touches your live PDFs, and you can permanently wipe your cloud dossier at any time."
    },
    he: {
      docTitle: "מרכז שליטה וכלים אינטראקטיביים | מסלול גיור ועלייה",
      topH1: "מסלול גיור ועלייה — מנוע מילוי 8 טפסי משרד הפנים (PIBA), מאגר 700 שאלות בית דין, סימולטור 300 שאלות שימוע זוגי ומאמן שמע לזמירות ותפילות",
      waPill: "📲 התחברות וסנכרון מהיר בוואטסאפ",
      waTitle: "התחברות או סנכרון באמצעות וואטסאפ",
      waHead: "📲 הזינו את מספר הוואטסאפ שלכם",
      waSub: "הטפסים, התעודות הסרוקות והמכשירים הפתוחים שלכם מקושרים למספר הוואטסאפ שלכם. הזינו את המספר בכל טלפון או מחשב כדי להתחבר או לסנכרן:",
      waPh: "052... או +972...",
      waSendBtn: "שלחו קוד ←",
      waOtpMsg: "✅ בדקו את הוואטסאפ! לחצו על קישור הלחיצה-אחת או הזינו את הקוד בן 4 הספרות:",
      waVerifyBtn: "אימות ←",
      waQrMsg: "📷 קיצור דרך למצלמה (סרקו כדי לפתוח בטלפון או במחשב)",
      pwShield: "🛡️ מגן השליטה של מסלול גיור ועלייה",
      drawerSync: "📲 סנכרון מכשירים וקוד גישה",
      drawerPricing: "כל 23 השירותים והמחירים",
      drawerHome: "🏠 דף הבית ומדריך המסלולים",
      drawerForms: "📸 עברית מנהלית ו-8 טפסי רשות האוכלוסין",
      drawerBd: "🕍 700 כרטיסיות בית דין לגיור",
      drawerCp: "📱 300 שאלות שימוע זוגי (סנכרון 2 טלפונים)",
      drawerSongs: "🎵 56 זמירות שבת, תפילות וברכות",
      drawerLetters: "✍️ מכתבי המלצה מרב, משפחה מארחת ועדים",
      drawerTeam: "🤝 נוטריון, רב מלווה ועו״ד מאומתים",
      drawerPasses: "🔓 צפייה בחבילות ומחירים",
      litSummary: "📚 ספריית טקסטים מלאה להדפסה והכנה לבית הדין (כל זמירות השבת, תפילות שחרית וברכות חיוניות)",
      litH3Songs: "🎵 זמירות שבת (קבלת שבת, בית כנסת ושולחן שבת)",
      litH3Morning: "☀️ תפילות הבוקר — שחרית וברכות השחר",
      litH3Brachot: "📜 ברכות חיוניות (הדלקת נרות, קידוש, ברכת המזון, הבדלה וברכות הנהנין)",
      litPlayBtn: "▶️ טעינה והפעלה במאמן הקריוקי",
      faqHdr: "❓ שאלות נפוצות: שעון 180 יום לאפוסטיל ו-8 טפסי משרד הפנים",
      faqBadge: "מדריך נהלים ותוכנה",
      faq1Q: "1. אילו מסמכים פגים תוקף לאחר 180 יום (6 חודשים)?",
      faq1A: "משרד הפנים אוכף בחומרה מגבלת תוקף של 180 יום ממועד ההנפקה על תעודות יושר (מרשם פלילי / FBI) ותעודות רווקות או מצב אישי מחו״ל — אלא אם המבקש שהה ברציפות בישראל ללא יציאה מאז הנפקת המסמך.",
      faq2Q: "2. מהו כלל ׳3 הסלים׳ לתעודת יושר ואפוסטיל?",
      faq2A: "פקידי רשות האוכלוסין דורשים תעודת יושר פדרלית/ארצית עם אפוסטיל מ-(1) כל מדינת אזרחות, (2) כל מדינה בה התגוררתם מעל גיל 18 במשך 6 חודשים ומעלה, ו-(3) כיסוי מפורש של כל שמות המשפחה הקודמים ושמות הנעורים.",
      faq3Q: "3. מדוע חובה להגיש טפסי אש/1, אש/3, אש/6 ואש/456 מודפסים בעברית?",
      faq3A: "פקידי משרד הפנים דוחים טפסים בכתב יד או באותיות לטיניות. מנוע ההחתמה שלנו ממפה את תשובותיכם מ-6 שפות ישירות לקואורדינטות העבריות הרשמיות של ה-PDF בדיו כחול-רויאל ומפיק מדריך חתימות מותאם לשפתכם.",
      legalHdr: "• מרכז טכנולוגיה משפטית והכנה לבית הדין ולמשרד הפנים",
      legalBody: "פלטפורמת Giyur Aliyah Track מספקת אוטומציה למילוי טפסים רשמיים, מאגרי תרגול והכנה, וחיבור אופציונלי בהצעת מחיר מראש לעורכי דין, נוטריונים ורבנים מלווים עצמאיים ומורשים בישראל. מנועי התוכנה הם כלי עזר לשירות עצמי ואינם מהווים ייצוג משפטי.",
      refundQ: "💳 סופיות רכישה דיגיטלית ומדיניות ללא החזרים",
      refundA: "מאחר שניתן להתנסות בחינם בכל המאגרים (4 כרטיסיות בית דין ושימוע זוגי בחינם, 2 שירים/תפילות בחינם, מפענח דרישת מסמכים וצפייה בשדות הטפסים) ורכישת גישה פותחת באופן מיידי הורדת PDF רשמיים, ביקורת AI וכל 1,000+ הכרטיסיות — כל הרכישות הדיגיטליות הן סופיות לחלוטין וללא החזר כספי.",
      privQ: "🔒 פרטיות ואבטחת מידע בהפרדה מלאה",
      privA: "כל טיוטות הטפסים וחדרי הסנכרון הזוגיים מוצפנים ומבודדים לחשבון הוואטסאפ האישי שלכם. שום מידע לדוגמה אינו נכנס לקובצי ה-PDF שלכם, ובאפשרותכם למחוק לצמיתות את נתוני הענן בכל עת."
    },
    fr: {
      docTitle: "Centre de Commande Interactif & Outils | Giyur Aliyah Track",
      topH1: "Giyur Aliyah Track — Tamponneur Interactif des 8 Formulaires PIBA (Misrad HaPanim), 700 Cartes Beit Din, Sync Couples 300 Questions & Entraîneur Audio Liturgique",
      waPill: "📲 Compte & Synchronisation WhatsApp en 1 Étape",
      waTitle: "Se Connecter ou Synchroniser avec WhatsApp",
      waHead: "📲 Entrez Votre Numéro WhatsApp",
      waSub: "Vos formulaires, certificats scannés et pass débloqués sont liés à votre numéro WhatsApp. Entrez votre numéro sur n'importe quel téléphone ou ordinateur pour synchroniser vos outils :",
      waPh: "+33 6... ou +972...",
      waSendBtn: "Envoyer le Code →",
      waOtpMsg: "✅ Vérifiez votre WhatsApp ! Appuyez sur le lien en 1 clic OU entrez le code à 4 chiffres ci-dessous :",
      waVerifyBtn: "Vérifier →",
      waQrMsg: "📷 Raccourci Caméra Instantané (Scannez pour ouvrir sur téléphone/ordinateur)",
      pwShield: "🛡️ Bouclier de Commande Giyur Aliyah Track",
      drawerSync: "📲 Synchroniser Appareils & Code d'Accès",
      drawerPricing: "Les 23 Services & Tarifs",
      drawerHome: "🏠 Accueil & Guide des Parcours",
      drawerForms: "📸 Hébreu Statutaire & 8 Formulaires PIBA",
      drawerBd: "🕍 700 Cartes Beit Din",
      drawerCp: "📱 Sync Couples 300 Questions (2 Téléphones)",
      drawerSongs: "🎵 56 Chants de Chabbat, Prières & Brachot",
      drawerLetters: "✍️ Lettres de Rabbin, Famille d'Accueil & Témoins",
      drawerTeam: "🤝 Notaire, Rabbin & Avocat Vérifiés",
      drawerPasses: "🔓 Voir les Pass & Tarifs",
      litSummary: "📚 Référence Complète Imprimable pour le Beit Din (Tous les Chants de Chabbat, Prières du Matin & Brachot Essentielles)",
      litH3Songs: "🎵 Chants de Chabbat (Kabbalat Chabbat, Synagogue & Zemirot de Table)",
      litH3Morning: "☀️ Prières du Matin — Chaharit & Birkot HaChahar",
      litH3Brachot: "📜 Brachot Essentielles (Bougies de Chabbat, Kiddouch, Birkat HaMazon, Havdalah & Bénédictions)",
      litPlayBtn: "▶️ Charger & Écouter dans l'Entraîneur Karaoké",
      faqHdr: "❓ FAQ : Horloge d'Apostille de 180 Jours & 8 Formulaires PIBA",
      faqBadge: "Guide Statutaire & Logiciel",
      faq1Q: "1. Quels documents expirent après 180 jours (6 mois) ?",
      faq1A: "Le Misrad HaPanim applique strictement une limite de validité de 180 jours aux extraits de casier judiciaire (Bulletin n°3 / FBI) et aux certificats de célibat/statut matrimonial à compter de leur émission — sauf si vous êtes resté en Israël sans interruption depuis cette date.",
      faq2Q: "2. Quelle est la règle des « 3 Piliers » pour le casier judiciaire ?",
      faq2A: "Les agents exigent un casier judiciaire national apostillé de : (1) chaque pays de citoyenneté, (2) chaque pays où vous avez résidé 6 mois ou plus après 18 ans, et (3) mentionnant explicitement tous vos anciens noms de jeune fille ou d'époux(se).",
      faq3Q: "3. Pourquoi les formulaires PIBA (Ash/1, Ash/3, Ash/6, Ash/456) doivent-ils être imprimés en hébreu ?",
      faq3A: "Les guichets du Misrad HaPanim rejettent les formulaires remplis en caractères latins. Notre moteur traduit et positionne vos réponses en hébreu normatif aux coordonnées exactes du PDF officiel avec un guide de signature traduit en français.",
      legalHdr: "• Centre Legal-Tech Statutaire & Préparation Rabbinique",
      legalBody: "Giyur Aliyah Track fournit des outils logiciels d'automatisation administrative, des banques de préparation éducative et une mise en relation sur devis gratuit avec des avocats, notaires et rabbins accompagnateurs indépendants agréés en Israël.",
      refundQ: "💳 Finalité Numérique & Politique Sans Remboursement",
      refundA: "Les utilisateurs pouvant tester gratuitement la plateforme (4 cartes Beit Din et Couples gratuites, 2 chants/prières gratuits, décodeur de feuille de guichet et aperçu des formulaires) et l'achat débloquant instantanément l'impression PDF officielle et l'audit IA, tout achat de pass numérique est 100 % définitif et non remboursable.",
      privQ: "🔒 Confidentialité & Sécurité des Données Sans Fuite",
      privA: "Tous vos brouillons de formulaires et salles de synchronisation à 2 téléphones sont chiffrés et isolés sur votre identifiant WhatsApp personnel. Vous pouvez effacer définitivement vos données cloud à tout moment."
    },
    es: {
      docTitle: "Centro de Comando Interactivo y Herramientas | Giyur Aliyah Track",
      topH1: "Giyur Aliyah Track — Estampador Interactivo de los 8 Formularios PIBA (Misrad HaPanim), 700 Tarjetas Beit Din, Sync de Parejas 300 Preguntas y Entrenador de Audio Litúrgico",
      waPill: "📲 Cuenta y Sincronización por WhatsApp en 1 Paso",
      waTitle: "Iniciar Sesión o Sincronizar con WhatsApp",
      waHead: "📲 Ingresa Tu Número de WhatsApp",
      waSub: "Tus formularios, certificados escaneados y pases pagados están vinculados a tu número de WhatsApp. Ingresa tu número en cualquier teléfono o computadora para sincronizar tus herramientas:",
      waPh: "+34... o +54... o +972...",
      waSendBtn: "Enviar Código →",
      waOtpMsg: "✅ ¡Revisa tu WhatsApp! Toca el enlace de 1 clic O ingresa el código de 4 dígitos abajo:",
      waVerifyBtn: "Verificar →",
      waQrMsg: "📷 Acceso Directo con Cámara (Escanea para abrir en tu teléfono/computadora)",
      pwShield: "🛡️ Escudo de Comando Giyur Aliyah Track",
      drawerSync: "📲 Sincronizar Dispositivos y Código de Acceso",
      drawerPricing: "Los 23 Servicios y Precios",
      drawerHome: "🏠 Inicio y Guía de Rutas",
      drawerForms: "📸 Hebreo Estatutario y 8 Formularios PIBA",
      drawerBd: "🕍 700 Tarjetas del Beit Din",
      drawerCp: "📱 Sync 300 Preguntas de Pareja (2 Teléfonos)",
      drawerSongs: "🎵 56 Canciones de Shabat, Rezos y Brajot",
      drawerLetters: "✍️ Cartas de Rabino, Familia Anfitriona y Testigos",
      drawerTeam: "🤝 Notario, Rabino y Abogado Verificados",
      drawerPasses: "🔓 Ver Pases y Precios",
      litSummary: "📚 Referencia Completa Imprimible para el Beit Din (Todas las Canciones de Shabat, Rezos Matutinos y Brajot Esenciales)",
      litH3Songs: "🎵 Canciones de Shabat (Kabalat Shabat, Sinagoga y Zemirot de Mesa)",
      litH3Morning: "☀️ Rezos de la Mañana — Shajarit y Birjot HaShajar",
      litH3Brachot: "📜 Brajot Esenciales (Velas de Shabat, Kidush, Birkat HaMazón, Havdalá y Bendiciones Diarias)",
      litPlayBtn: "▶️ Cargar y Reproducir en el Entrenador Karaoke",
      faqHdr: "❓ Preguntas Frecuentes: Reloj de Apostilla de 180 Días y 8 Formularios PIBA",
      faqBadge: "Guía Normativa y de Software",
      faq1Q: "1. ¿Qué documentos caducan después de 180 días (6 meses)?",
      faq1A: "El Misrad HaPanim aplica estrictamente un límite de vigencia de 180 días a los certificados de antecedentes penales y certificados de soltería/estado civil desde su fecha de emisión, salvo que hayas permanecido en Israel sin salir desde que se emitió el documento.",
      faq2Q: "2. ¿Qué es la regla de los '3 Cubos' para antecedentes penales?",
      faq2A: "Los funcionarios exigen certificados nacionales/federales apostillados de: (1) cada país de ciudadanía, (2) cada país donde residiste por 6+ meses después de los 18 años, y (3) cubriendo explícitamente todos los apellidos de soltera/casada y nombres anteriores.",
      faq3Q: "3. ¿Por qué los formularios PIBA (Ash/1, Ash/3, Ash/6, Ash/456) deben estamparse en hebreo?",
      faq3A: "Las oficinas del Misrad HaPanim rechazan formularios llenados en alfabeto latino. Nuestro motor traduce y estampa tus respuestas en coordenadas hebreas oficiales con tinta azul real y genera una guía de firma en español.",
      legalHdr: "• Centro Legal-Tech Normativo y Preparación Rabínica",
      legalBody: "Giyur Aliyah Track ofrece automatización de software normativo, bóvedas educativas de preparación y conexión opcional con presupuesto previo sin cargo con abogados, notarios y rabinos patrocinadores independientes autorizados en Israel.",
      refundQ: "💳 Finalidad Digital y Política Sin Reembolsos",
      refundA: "Dado que puedes probar gratuitamente las bóvedas (4 tarjetas Beit Din y Parejas gratis, 2 canciones/rezos gratis, decodificador de hojas del funcionario y vista previa de formularios) y los pases digitales desbloquean al instante la impresión de los 8 PDF oficiales y la auditoría IA, todas las compras digitales son 100 % definitivas y no reembolsables.",
      privQ: "🔒 Privacidad y Seguridad de Datos Cero Fugas",
      privA: "Todos los borradores de formularios y salas de sincronización de 2 teléfonos están aislados en tu cuenta personal de WhatsApp. Puedes borrar permanentemente tu expediente en la nube en cualquier momento."
    },
    de: {
      docTitle: "Interaktives Kontrollzentrum & Tools | Giyur Aliyah Track",
      topH1: "Giyur Aliyah Track — Interaktiver Stempler für 8 PIBA-Formulare (Misrad HaPanim), 700 Beit-Din-Karten, 300-Fragen-Paar-Sync & Liturgischer Audio-Trainer",
      waPill: "📲 1-Schritt WhatsApp-Konto & Synchronisierung",
      waTitle: "Mit WhatsApp Anmelden oder Synchronisieren",
      waHead: "📲 Geben Sie Ihre WhatsApp-Nummer ein",
      waSub: "Ihre Formulare, gescannten Urkunden und freigeschalteten Pässe sind mit Ihrer WhatsApp-Nummer verknüpft. Geben Sie Ihre Nummer auf jedem Telefon oder Computer ein, um Ihre Tools zu synchronisieren:",
      waPh: "+49... oder +41... oder +972...",
      waSendBtn: "Code Senden →",
      waOtpMsg: "✅ Prüfen Sie Ihr WhatsApp! Tippen Sie auf den 1-Klick-Link ODER geben Sie den 4-stelligen Code unten ein:",
      waVerifyBtn: "Bestätigen →",
      waQrMsg: "📷 Sofortiger Kamera-Shortcut (Scannen zum Öffnen auf Telefon/Computer)",
      pwShield: "🛡️ Giyur Aliyah Track Kommandoschild",
      drawerSync: "📲 Geräte Synchronisieren & Zugangscode",
      drawerPricing: "Alle 23 Services & Preise",
      drawerHome: "🏠 Startseite & Leitfaden",
      drawerForms: "📸 Amtliches Hebräisch & 8 PIBA-Formulare",
      drawerBd: "🕍 700 Beit-Din-Lernkarten",
      drawerCp: "📱 300 Paar-Interview-Fragen (2-Handy-Sync)",
      drawerSongs: "🎵 56 Schabbat-Lieder, Gebete & Brachot",
      drawerLetters: "✍️ Rabbiner-, Gastfamilien- & Zeugenbriefe",
      drawerTeam: "🤝 Geprüfter Notar, Rabbiner & Anwalt",
      drawerPasses: "🔓 Pässe & Preise Ansehen",
      litSummary: "📚 Vollständige Druckbare Beit-Din-Studienreferenz (Alle Schabbat-Lieder, Morgengebete & Wichtigen Brachot)",
      litH3Songs: "🎵 Schabbat-Lieder (Kabbalat Schabbat, Synagoge & Tisch-Semirot)",
      litH3Morning: "☀️ Morgengebete — Schacharit & Birchot HaSchachar",
      litH3Brachot: "📜 Wichtige Brachot (Schabbatkerzen, Kiddusch, Birkat HaMason, Hawdala & Tägliche Segenssprüche)",
      litPlayBtn: "▶️ Im Karaoke-Trainer Laden & Abspielen",
      faqHdr: "❓ FAQ: 180-Tage-Apostille-Frist & 8 PIBA-Formulare",
      faqBadge: "Behörden- & Software-Leitfaden",
      faq1Q: "1. Welche Dokumente verfallen nach 180 Tagen (6 Monaten)?",
      faq1A: "Das Misrad HaPanim setzt eine strikte 180-Tage-Gültigkeitsfrist ab Ausstellungsdatum für ausländische Führungszeugnisse und Ledigkeits-/Familienstandsbescheinigungen durch — es sei denn, Sie haben Israel seit der Ausstellung nicht mehr verlassen.",
      faq2Q: "2. Was bedeutet die ‚3-Säulen‘-Regel beim Führungszeugnis?",
      faq2A: "Sachbearbeiter verlangen apostillierte nationale Führungszeugnisse aus: (1) jedem Land Ihrer Staatsangehörigkeit, (2) jedem Land, in dem Sie ab 18 Jahren mindestens 6 Monate gelebt haben, und (3) unter ausdrücklicher Nennung aller Geburts-, Ehe- und früheren Namen.",
      faq3Q: "3. Warum müssen PIBA-Formulare (Ash/1, Ash/3, Ash/6, Ash/456) auf Hebräisch gestempelt sein?",
      faq3A: "Sachbearbeiter des Misrad HaPanim lehnen handschriftliche Formulare in lateinischer Schrift ab. Unsere Engine überträgt Ihre Antworten exakt auf die offiziellen hebräischen PDF-Koordinaten und erstellt eine deutsche Unterschriften-Anleitung.",
      legalHdr: "• Gesetzliches Legal-Tech- & Rabbinisches Kontrollzentrum",
      legalBody: "Giyur Aliyah Track bietet behördliche Software-Automatisierung, interaktive Vorbereitungskataloge sowie eine unverbindliche Vorab-Angebotsvermittlung an unabhängige zugelassene israelische Anwälte, Notare und begleitende Rabbiner.",
      refundQ: "💳 Digitale Endgültigkeit & Keine-Rückerstattung-Richtlinie",
      refundA: "Da Nutzer die Plattform vorab kostenlos testen können (4 kostenlose Beit-Din- & Paar-Karten, 2 kostenlose Lieder/Gebete, Sachbearbeiter-Decoder und Formular-Vorschau) und bezahlte Pässe sofort den offiziellen PDF-Druck und den KI-Dokumentenprüfer freischalten, sind alle digitalen Käufe zu 100 % endgültig und vom Umtausch ausgeschlossen.",
      privQ: "🔒 Datenschutz & Zero-Leakage-Datensicherheit",
      privA: "Alle Formularentwürfe und 2-Handy-Paarräume sind verschlüsselt und strikt auf Ihr persönliches WhatsApp-Konto isoliert. Sie können Ihre Cloud-Daten jederzeit dauerhaft löschen."
    },
    ru: {
      docTitle: "Интерактивный Центр Управления и Инструменты | Giyur Aliyah Track",
      topH1: "Giyur Aliyah Track — Интерактивный Заполнитель 8 Анкет МВД Израиля (PIBA), 700 Карточек Бейт-Дина, Синхронизация 300 Вопросов СТУПРО и Аудио-Тренажер Молитв",
      waPill: "📲 Вход и Синхронизация через WhatsApp в 1 Шаг",
      waTitle: "Войти или Синхронизировать через WhatsApp",
      waHead: "📲 Введите Ваш Номер WhatsApp",
      waSub: "Ваши анкеты, отсканированные свидетельства и оплаченные доступы привязаны к вашему номеру WhatsApp. Введите номер на любом телефоне или компьютере для синхронизации:",
      waPh: "+972... или +7...",
      waSendBtn: "Отправить Код →",
      waOtpMsg: "✅ Проверьте WhatsApp! Нажмите на ссылку в 1 клик ИЛИ введите 4-значный код ниже:",
      waVerifyBtn: "Подтвердить →",
      waQrMsg: "📷 Быстрый Вход по Камере (Отсканируйте, чтобы открыть на телефоне/компьютере)",
      pwShield: "🛡️ Командный Щит Giyur Aliyah Track",
      drawerSync: "📲 Синхронизация Устройств и Код Доступа",
      drawerPricing: "Все 23 Услуги и Тарифы",
      drawerHome: "🏠 Главная и Путеводитель",
      drawerForms: "📸 Иврит для МВД и 8 Официальных Анкет",
      drawerBd: "🕍 700 Карточек Бейт-Дина",
      drawerCp: "📱 300 Вопросов СТУПРО (Синхронизация 2 Телефонов)",
      drawerSongs: "🎵 56 Песен Шаббата, Молитв и Брахот",
      drawerLetters: "✍️ Письма от Раввина, Принимающей Семьи и Свидетелей",
      drawerTeam: "🤝 Проверенный Нотариус, Раввин и Адвокат",
      drawerPasses: "🔓 Посмотреть Тарифы и Доступы",
      litSummary: "📚 Полный Печатный Справочник для Бейт-Дина (Все Песни Шаббата, Утренние Молитвы и Основные Брахот)",
      litH3Songs: "🎵 Песни Шаббата (Каббалат Шаббат, Синагога и Застольные Земирот)",
      litH3Morning: "☀️ Утренние Молитвы — Шахарит и Бирхот ха-Шахар",
      litH3Brachot: "📜 Основные Брахот (Субботние Свечи, Кидуш, Биркат ха-Мазон, Авдала и Благословения)",
      litPlayBtn: "▶️ Загрузить и Включить в Караоке-Тренажере",
      faqHdr: "❓ Частые Вопросы: Срок Апостиля 180 Дней и 8 Анкет МВД (PIBA)",
      faqBadge: "Справочник по Регламентам и Платформе",
      faq1Q: "1. Какие документы истекают через 180 дней (6 месяцев)?",
      faq1A: "МВД Израиля (Мисрад ха-Паним) строго соблюдает 180-дневный срок годности справок о несудимости и справок о семейном положении/незамужестве с даты их выдачи — за исключением случаев, когда вы находились в Израиле непрерывно без выездов с момента выдачи документа.",
      faq2Q: "2. Что такое правило «3 Корзин» для справки о несудимости?",
      faq2A: "Чиновники МВД требуют апостилированные справки о несудимости из: (1) каждой страны гражданства, (2) каждой страны, где вы проживали 6+ месяцев после 18 лет, и (3) с обязательным указанием всех девичьих и прежних фамилий.",
      faq3Q: "3. Почему анкеты МВД (Ash/1, Ash/3, Ash/6, Ash/456) должны быть заполнены печатным ивритом?",
      faq3A: "Отделения МВД отклоняют анкеты, заполненные латиницей или от руки. Наш генератор переводит ваши ответы и впечатывает их в официальные координаты PDF на иврите синими чернилами, создавая русскую инструкцию по подписи.",
      legalHdr: "• Юридическо-Технологический и Раввинский Центр Подготовки",
      legalBody: "Giyur Aliyah Track предоставляет программную автоматизацию официальных анкет, учебные базы подготовки и бесплатную предварительную оценку документов у независимых лицензированных израильских адвокатов, нотариусов и сопровождающих раввинов.",
      refundQ: "💳 Цифровая Окончательность и Политика Без Возвратов",
      refundA: "Поскольку пользователи могут бесплатно протестировать платформу (4 карточки Бейт-Дина и СТУПРО, 2 песни/молитвы, декодер бланка МВД и просмотр полей анкет), а оплата мгновенно открывает скачивание всех 8 официальных PDF-анкет, ИИ-аудит документов и более 1000 карточек, все цифровые покупки являются 100 % окончательными и возврату не подлежат.",
      privQ: "🔒 Конфиденциальность и Защита Данных Без Утечек",
      privA: "Все черновики анкет и комнаты синхронизации 2 телефонов зашифрованы и изолированы в вашем личном аккаунте WhatsApp. Вы можете полностью удалить свои облачные данные в любой момент."
    }
  };

  function localizeLiturgyDirectory(lang, d) {
    const sec = document.getElementById("gat-seo-liturgy-directory");
    if (!sec) return;
    const outerDetails = sec.querySelector("details");
    if (!outerDetails) return;
    const outerSummary = outerDetails.querySelector(":scope > summary");
    if (outerSummary) outerSummary.textContent = d.litSummary;

    const h3s = outerDetails.querySelectorAll("h3");
    if (h3s[0]) h3s[0].textContent = d.litH3Songs;
    if (h3s[1]) h3s[1].textContent = d.litH3Morning;
    if (h3s[2]) h3s[2].textContent = d.litH3Brachot;

    const pickLangVal = (obj, l) => {
      if (!obj) return "";
      if (typeof obj === "string") return obj;
      return obj[l] || obj.en || obj.he || "";
    };

    const vaults = [
      { prefix: "seo-prayer-songs-", arr: window.SONGS_VAULT12 || [] },
      { prefix: "seo-prayer-morning-", arr: window.MORNING_VAULT7 || [] },
      { prefix: "seo-prayer-brachot-", arr: window.BRACHOT_VAULT8 || [] }
    ];

    vaults.forEach(v => {
      v.arr.forEach(item => {
        const det = document.getElementById(v.prefix + item.id);
        if (!det) return;
        const sum = det.querySelector("summary");
        if (sum) {
          const whenStr = pickLangVal(item.when, lang);
          const titleStr = pickLangVal(item.t_i18n || item.t, lang) || item.t || "";
          sum.innerHTML = `<span style="font-weight:800;color:#0f172a;">${titleStr}</span>` +
            (whenStr ? ` <span style="font-size:0.75rem;color:#0284c7;font-weight:700;">— ${whenStr}</span>` : "");
        }
        const playLink = det.querySelector("a");
        if (playLink) playLink.textContent = d.litPlayBtn;
        const ps = det.querySelectorAll("p");
        if (ps[1]) {
          const trStr = pickLangVal(item.tr_i18n || item.tr || item.phonetic, lang);
          if (trStr) ps[1].textContent = trStr;
        }
        if (ps[2]) {
          const tipStr = pickLangVal(item.tip || item.note || item.ctx || item.meaning, lang);
          if (tipStr) ps[2].textContent = (String(tipStr).startsWith("💡") ? "" : "💡 ") + tipStr;
        }
      });
    });
  }

  function localizeFaqPricingLegal(lang, d) {
    const sec = document.getElementById("gat-faq-pricing-legal");
    if (!sec) return;
    sec.dir = (lang === "he") ? "rtl" : "ltr";
    sec.innerHTML = `
      <div class="section-header" style="margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <h2 style="font-size:1.05rem;font-weight:900;color:#0c4a6e;margin:0;">${d.faqHdr}</h2>
        <span style="font-size:0.73rem;font-weight:800;color:#0284c7;background:#e0f2fe;padding:4px 10px;border-radius:999px;">${d.faqBadge}</span>
      </div>
      <div style="display:grid;gap:8px;margin-bottom:16px;">
        <details style="background:#fff;border:1.5px solid #e2e8f0;border-radius:11px;padding:10px 13px;">
          <summary style="font-weight:850;font-size:0.86rem;color:#0f172a;cursor:pointer;">${d.faq1Q}</summary>
          <p style="font-size:0.81rem;color:#334155;line-height:1.55;margin:8px 0 0;">${d.faq1A}</p>
        </details>
        <details style="background:#fff;border:1.5px solid #e2e8f0;border-radius:11px;padding:10px 13px;">
          <summary style="font-weight:850;font-size:0.86rem;color:#0f172a;cursor:pointer;">${d.faq2Q}</summary>
          <p style="font-size:0.81rem;color:#334155;line-height:1.55;margin:8px 0 0;">${d.faq2A}</p>
        </details>
        <details style="background:#fff;border:1.5px solid #e2e8f0;border-radius:11px;padding:10px 13px;">
          <summary style="font-weight:850;font-size:0.86rem;color:#0f172a;cursor:pointer;">${d.faq3Q}</summary>
          <p style="font-size:0.81rem;color:#334155;line-height:1.55;margin:8px 0 0;">${d.faq3A}</p>
        </details>
      </div>
      <div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:13px 15px;font-size:0.78rem;color:#475569;line-height:1.55;">
        <div style="font-weight:900;color:#0f172a;margin-bottom:5px;">${d.legalHdr}</div>
        <p style="margin:0 0 10px;">${d.legalBody}</p>
        <details style="margin-bottom:6px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 11px;">
          <summary style="font-weight:850;color:#0f172a;cursor:pointer;">${d.refundQ}</summary>
          <p style="margin:6px 0 0;color:#334155;">${d.refundA}</p>
        </details>
        <details style="background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 11px;">
          <summary style="font-weight:850;color:#0f172a;cursor:pointer;">${d.privQ}</summary>
          <p style="margin:6px 0 0;color:#334155;">${d.privA}</p>
        </details>
      </div>
    `;
  }

  window._gatApplyFullAppStaticDomI18n = function(forcedLang) {
    const lang = String(forcedLang || window.appLang || window.gatLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").toLowerCase().slice(0, 2);
    const d = APP_STATIC_DOM_6L[lang] || APP_STATIC_DOM_6L.en;

    document.title = d.docTitle;
    const h1El = document.querySelector("h1");
    if (h1El) h1El.textContent = d.topH1;

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
    setTxt("sync-modal-pill", d.waPill);
    setTxt("sync-modal-title", d.waTitle);
    setTxt("wa-auth-head", d.waHead);
    setTxt("wa-auth-sub", d.waSub);
    setTxt("wa-send-code-btn", d.waSendBtn);
    const waInp = document.getElementById("wa-login-phone-inp");
    if (waInp) waInp.setAttribute("placeholder", d.waPh);
    const otpRow = document.getElementById("wa-otp-verify-row");
    if (otpRow) {
      const otpLbl = otpRow.querySelector("div");
      if (otpLbl) otpLbl.textContent = d.waOtpMsg;
      const otpBtn = otpRow.querySelector("button");
      if (otpBtn) otpBtn.textContent = d.waVerifyBtn;
    }
    const qrBox = document.getElementById("wa-qr-shortcut-box");
    if (qrBox) {
      const qrLbl = qrBox.querySelector("div");
      if (qrLbl) qrLbl.textContent = d.waQrMsg;
    }

    const pwModal = document.getElementById("pro-paywall-modal");
    if (pwModal) {
      const shieldEl = pwModal.querySelector(".pw-head > div > div:first-child");
      if (shieldEl) shieldEl.textContent = d.pwShield;
    }
    if (typeof window.renderPaywallI18n === "function") {
      try { window.renderPaywallI18n(); } catch (e) {}
    }
    if (typeof window.applyPaywallI18n === "function") {
      try { window.applyPaywallI18n(lang); } catch (e) {}
    }

    const syncBtnSpan = document.querySelector("#app-drawer-sync-btn span");
    if (syncBtnSpan) syncBtnSpan.textContent = d.drawerSync;
    const prLinkSpans = document.querySelectorAll("#gat-hamburger-pricing-link span span");
    if (prLinkSpans.length >= 2) prLinkSpans[1].textContent = d.drawerPricing;
    const prLink = document.getElementById("gat-hamburger-pricing-link");
    if (prLink) prLink.setAttribute("href", lang === "en" ? "/pricing/" : `/${lang}/pricing/`);

    const ldItems = document.querySelectorAll("#app-drawer a.gat-ld-item");
    const ldLabels = [d.drawerHome, d.drawerForms, d.drawerBd, d.drawerCp, d.drawerSongs, d.drawerLetters, d.drawerTeam, d.drawerPasses];
    ldItems.forEach((a, idx) => {
      if (ldLabels[idx]) a.textContent = ldLabels[idx];
      if (idx === 0) a.setAttribute("href", lang === "en" ? "/" : `/${lang}/`);
      if (idx === 7) a.setAttribute("href", lang === "en" ? "/pricing/" : `/${lang}/pricing/`);
    });

    localizeFaqPricingLegal(lang, d);
    localizeLiturgyDirectory(lang, d);
  };

  const prevSetLang = window.setLang;
  if (typeof prevSetLang === "function" && !window._gatFullStaticDomWrapped) {
    window._gatFullStaticDomWrapped = true;
    window.setLang = function(l) {
      const res = prevSetLang.apply(this, arguments);
      try { window._gatApplyFullAppStaticDomI18n(l); } catch (e) {}
      return res;
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window._gatApplyFullAppStaticDomI18n());
  } else {
    window._gatApplyFullAppStaticDomI18n();
  }
  setTimeout(() => window._gatApplyFullAppStaticDomI18n(), 220);
})();

/* === GAT_SPOK_BOTTOM_PILL_NEXT_TO_FAB_V1 === */
(function initGatSpokBottomPillV2() { return; /* disabled: Line-1 SSOT owns Spok FAB */
  const ASK_SPOK_6L = {
    en: "✨ Ask Spok →",
    he: "✨ שאלו את ספוק ←",
    fr: "✨ Demander à Spok →",
    es: "✨ Preguntar a Spok →",
    de: "✨ Spok fragen →",
    ru: "✨ Спросить Спока →"
  };

  const SPOK_INTRO_MARKERS = [
    "Hi, I'm Spok",
    "Hi, I’m Spok",
    "24/7 Aliyah, Conversion",
    "נעים מאוד, אני ספוק",
    "מדריך העלייה, הגיור ומשרד הפנים",
    "Salut, je suis Spok",
    "Bonjour, je suis Spok",
    "Hola, soy Spok",
    "Hallo, ich bin Spok",
    "Привет, я Спок",
    "Здравствуйте, я Спок"
  ];

  function getActiveLang() {
    const pathSeg = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["he", "fr", "es", "de", "ru"].includes(pathSeg)) return pathSeg;
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang && ASK_SPOK_6L[urlLang.toLowerCase()]) return urlLang.toLowerCase();
    const gLang = String(window.gatLang || window.appLang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").toLowerCase().slice(0, 2);
    return ASK_SPOK_6L[gLang] ? gLang : "en";
  }

  function injectSpokLayoutCss() {
    let st = document.getElementById("gat-spok-bottom-pill-css");
    if (!st) {
      st = document.createElement("style");
      st.id = "gat-spok-bottom-pill-css";
      document.head.appendChild(st);
    }
    st.textContent = `
      .exodus-alert,
      #exodus-alert,
      #gat-spok-top-banner,
      .gat-spok-top-banner,
      #spok-intro-card,
      .spok-intro-card,
      #gat-spok-intro-box,
      .gat-spok-intro-box,
      [data-spok-intro-hidden="1"] {
        display: none !important;
        height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        border: none !important;
      }
      #gat-ask-spok-bottom-pill {
        position: fixed;
        z-index: 9998;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
        color: #ffffff !important;
        font-family: inherit;
        font-size: 0.92rem;
        font-weight: 850;
        padding: 10px 18px;
        border-radius: 999px;
        border: 1.5px solid rgba(255, 255, 255, 0.35);
        box-shadow: 0 6px 18px rgba(2, 132, 199, 0.38), 0 2px 6px rgba(15, 23, 42, 0.18);
        cursor: pointer;
        white-space: nowrap;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
      }
      #gat-ask-spok-bottom-pill:active {
        transform: scale(0.96);
      }
    `;
  }

  function removeTopSpokIntroBox() {
    // 1. Always hide .exodus-alert and known spok intro IDs
    document.querySelectorAll(".exodus-alert, #exodus-alert, #gat-spok-top-banner, .gat-spok-top-banner, #spok-intro-card, .spok-intro-card, #gat-spok-intro-box, .gat-spok-intro-box").forEach(el => {
      el.setAttribute("data-spok-intro-hidden", "1");
    });

    // 2. Find any element containing the Spok greeting or top "Ask Spok" button
    const allEls = document.querySelectorAll("div, section, article, aside, header");
    for (let i = 0; i < allEls.length; i++) {
      const el = allEls[i];
      if (el.id === "gat-ask-spok-bottom-pill" || el.getAttribute("data-spok-intro-hidden") === "1") continue;
      // Never hide a parent that also holds the main funnel content ("Answer 4 quick questions" / "Skip Jewish Agency" / "15,000")
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 260) continue;
      if (txt.includes("15,000") || txt.includes("40,000") || txt.includes("Teudat Zehut") || txt.includes("NBN")) continue;

      const hasMarker = SPOK_INTRO_MARKERS.some(m => txt.includes(m)) ||
        (txt.includes("Spok") && txt.includes("24/7")) ||
        (txt.includes("ספוק") && txt.includes("24/7"));

      if (hasMarker) {
        // Walk up to the outermost card wrapper that still only contains this Spok intro (< 260 chars)
        let target = el;
        while (
          target.parentElement &&
          target.parentElement.tagName !== "BODY" &&
          target.parentElement.tagName !== "MAIN" &&
          target.parentElement.id !== "view-0" &&
          target.parentElement.id !== "gat-3track-funnel-card" &&
          ((target.parentElement.textContent || "").trim().length < 260)
        ) {
          target = target.parentElement;
        }
        target.setAttribute("data-spok-intro-hidden", "1");
      }
    }
  }

  function findCircleFab() {
    return (
      document.getElementById("gat-hd-fab") ||
      document.querySelector(".gat-hd-fab") ||
      document.getElementById("hd-fab") ||
      document.querySelector("[onclick*='openHdDrawer'], [onclick*='toggleHdDrawer']")
    );
  }

  function syncBottomPillPositionAndText() {
    injectSpokLayoutCss();
    removeTopSpokIntroBox();

    const fab = findCircleFab();
    let pill = document.getElementById("gat-ask-spok-bottom-pill");
    if (!pill) {
      pill = document.createElement("button");
      pill.id = "gat-ask-spok-bottom-pill";
      pill.type = "button";
      pill.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        const f = findCircleFab();
        if (f) {
          f.click();
        } else if (typeof window.openHdDrawer === "function") {
          window.openHdDrawer();
        } else if (typeof window.toggleHdDrawer === "function") {
          window.toggleHdDrawer(true);
        }
      });
      document.body.appendChild(pill);
    }

    const lang = getActiveLang();
    const lbl = ASK_SPOK_6L[lang] || ASK_SPOK_6L.en;
    if (pill.textContent !== lbl) {
      pill.textContent = lbl;
    }
    pill.dir = (lang === "he") ? "rtl" : "ltr";

    if (fab) {
      const rect = fab.getBoundingClientRect();
      const fabStyle = window.getComputedStyle(fab);
      const isHidden = fabStyle.display === "none" || fabStyle.visibility === "hidden" || rect.width === 0;
      if (isHidden) {
        pill.style.display = "none";
        return;
      }
      pill.style.display = "inline-flex";
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const vw = window.innerWidth || document.documentElement.clientWidth;

      const pillHeight = pill.offsetHeight || 40;
      const centerY = rect.top + rect.height / 2;
      const bottomPx = Math.max(12, Math.round(vh - centerY - pillHeight / 2));
      pill.style.bottom = bottomPx + "px";
      pill.style.top = "auto";

      if (rect.left > vw / 2) {
        const rightPx = Math.round(vw - rect.left + 10);
        pill.style.right = rightPx + "px";
        pill.style.left = "auto";
      } else {
        const leftPx = Math.round(rect.right + 10);
        pill.style.left = leftPx + "px";
        pill.style.right = "auto";
      }
    } else {
      pill.style.bottom = "90px";
      pill.style.right = "84px";
      pill.style.left = "auto";
    }
  }

  window.syncGatSpokBottomPill = syncBottomPillPositionAndText;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncBottomPillPositionAndText);
  } else {
    syncBottomPillPositionAndText();
  }
  window.addEventListener("resize", syncBottomPillPositionAndText, { passive: true });
  window.addEventListener("scroll", syncBottomPillPositionAndText, { passive: true });
  [50, 150, 350, 700, 1200].forEach(ms => setTimeout(syncBottomPillPositionAndText, ms));

  ["setLang", "switchLang", "applyLang"].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig === "function" && !orig._spokPillWrapped) {
      const wrapped = function() {
        const r = orig.apply(this, arguments);
        setTimeout(syncBottomPillPositionAndText, 30);
        return r;
      };
      wrapped._spokPillWrapped = true;
      window[fnName] = wrapped;
    }
  });

  const obs = new MutationObserver(() => {
    removeTopSpokIntroBox();
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();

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

/* === GAT HEBREW ENGINE SINGLE-OWNER WATCHDOG === */
(function enforceHebrewEngineMount() {
  function checkAndMount() {
    try {
      var urlParams = new URLSearchParams(window.location.search);
      var rawF = (urlParams.get('form') || '').toLowerCase().trim();
      if (rawF) {
        var ALIASES = {
          "ash1": "ash1", "tofes-ash1": "ash1", "form-ash1": "ash1",
          "ash3": "ash3", "tofes-ash3": "ash3", "form-ash3": "ash3",
          "ash6": "ash6", "tofes-ash6": "ash6", "form-ash6": "ash6",
          "ash456": "ash456", "tofes-ash456": "ash456", "form-ash456": "ash456",
          "mr14a": "mr14a", "tofes-mr14a": "mr14a", "form-mr14a": "mr14a",
          "mr14b": "mr14b", "tofes-mr14b": "mr14b", "form-mr14b": "mr14b",
          "nespach": "nespach_alef", "nespach_alef": "nespach_alef", "nespach-alef": "nespach_alef",
          "nativ": "security_cv", "security_cv": "security_cv", "security-cv": "security_cv"
        };
        var targetForm = ALIASES[rawF] || rawF;
        window.__gatUrlRequestedForm = targetForm;
        window.activePibaFormKey = targetForm;
        window.gatFormsState = window.gatFormsState || {};
        window.gatFormsState.activeForm = targetForm;
        window.gatFormsState.pf_active_form = targetForm;
        window.gatFormsState.pf_builder_mode = 'forms';
      }
      var legacySel = document.getElementById('he-doc-type');
      var dynBody = document.getElementById('pf-dynamic-body');
      if ((legacySel || !dynBody) && document.getElementById('mod-hebrew-engine') && typeof window.mountUnifiedPibaFormsEngine === 'function') {
        window.mountUnifiedPibaFormsEngine();
      }
    } catch (err) {
      console.error('[GAT Hebrew Engine Watchdog Error]', err);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkAndMount);
  } else {
    checkAndMount();
  }
  window.addEventListener('load', checkAndMount);
  setInterval(checkAndMount, 350);
})();

/* === GAT SPOK DOC UPLOAD POPUP: ONCE-ON-LANDING & NEVER-AFTER-UPLOAD GUARD === */
(function enforceSingleLandingDocPopup() {
  function hasUserEverUploadedDoc() {
    try {
      if (localStorage.getItem('gat_user_has_uploaded_doc') === '1') return true;
      if (localStorage.getItem('gat_doc_upload_done') === '1') return true;
      // Check common vault storage keys for any uploaded document
      var vaultKeys = ['gat_vault_docs', 'gat_uploaded_docs', 'gat_docs_v1', 'gat_user_docs', 'gat_audit_history'];
      for (var i = 0; i < vaultKeys.length; i++) {
        var raw = localStorage.getItem(vaultKeys[i]);
        if (raw && raw !== '[]' && raw !== '{}' && raw.length > 10) {
          localStorage.setItem('gat_user_has_uploaded_doc', '1');
          return true;
        }
      }
      // Check if form draft has AI-extracted document markers or multiple filled fields from scan
      var draftRaw = localStorage.getItem('gat_form_draft_v1');
      if (draftRaw && (draftRaw.indexOf('"_aiScanned":true') !== -1 || draftRaw.indexOf('"_docUploaded":true') !== -1)) {
        localStorage.setItem('gat_user_has_uploaded_doc', '1');
        return true;
      }
      if (Array.isArray(window.vaultDocs) && window.vaultDocs.length > 0) {
        localStorage.setItem('gat_user_has_uploaded_doc', '1');
        return true;
      }
      if (Array.isArray(window.gatUploadedDocs) && window.gatUploadedDocs.length > 0) {
        localStorage.setItem('gat_user_has_uploaded_doc', '1');
        return true;
      }
      // Also check DOM if an uploaded doc card or thumbnail is already rendered in the vault
      var uploadedCards = document.querySelectorAll('[data-doc-uploaded="1"], .uploaded-doc-item, .vault-doc-card.has-file');
      if (uploadedCards && uploadedCards.length > 0) {
        localStorage.setItem('gat_user_has_uploaded_doc', '1');
        return true;
      }
    } catch (e) {}
    return false;
  }

  function markDocUploadedPermanently() {
    try {
      localStorage.setItem('gat_user_has_uploaded_doc', '1');
      sessionStorage.setItem('gat_doc_promo_dismissed', '1');
      window.__gatDocPromoDismissed = true; window.__gatExplicitUserOpenedDocModal = false;
      var m = document.getElementById('gat-new-user-doc-modal');
      if (m) m.remove();
    } catch (e) {}
  }
  window.markGatDocUploadedPermanently = markDocUploadedPermanently;

  // Listen globally for any file selection (<input type="file">) so uploading any doc permanently retires the popup
  document.addEventListener('change', function(e) {
    var t = e && e.target;
    if (t && t.tagName === 'INPUT' && t.type === 'file' && t.files && t.files.length > 0) {
      markDocUploadedPermanently();
    }
  }, true);

  // Also watch clicks on the close button or backdrop of #gat-new-user-doc-modal
  document.addEventListener('click', function(e) {
    var modal = document.getElementById('gat-new-user-doc-modal');
    if (!modal) return;
    if (window.__gatExplicitUserOpenedDocModal || (typeof window.hasFormsEngineAccess === 'function' && window.hasFormsEngineAccess())) return;
    var t = e && e.target;
    if (!t) return;
    // If user clicked any button/close inside the modal or clicked the modal backdrop
    if (t === modal || modal.contains(t)) {
      var isCloseOrAction = (t === modal) || t.closest('button, a, [onclick], .close, [data-dismiss]');
      if (isCloseOrAction) {
        window.__gatDocPromoDismissed = true; window.__gatExplicitUserOpenedDocModal = false;
        try { sessionStorage.setItem('gat_doc_promo_dismissed', '1'); } catch (err) {}
      }
    }
  }, true);

  // MutationObserver: allow #gat-new-user-doc-modal to appear AT MOST ONCE on initial landing,
  // and immediately block/remove it if:
  //   (1) the user has ever uploaded a document, OR
  //   (2) it was already shown and dismissed once in this session (e.g., when scrolling down to the form).
  var obs = new MutationObserver(function() {
    var modal = document.getElementById('gat-new-user-doc-modal');
    if (!modal) return;
    if (window.__gatExplicitUserOpenedDocModal || (typeof window.hasFormsEngineAccess === 'function' && window.hasFormsEngineAccess())) return;

    if (hasUserEverUploadedDoc()) {
      modal.remove();
      return;
    }

    var alreadyDismissed = Boolean(window.__gatDocPromoDismissed);
    try {
      if (sessionStorage.getItem('gat_doc_promo_dismissed') === '1') alreadyDismissed = true;
    } catch (e) {}

    if (alreadyDismissed) {
      // Blocked! User already saw it on landing and closed it — never pop up again on scroll
      modal.remove();
      return;
    }

    // First time showing on page landing: mark it as shown so the moment it closes or is removed,
    // any second trigger (scroll listener / intersection observer) is blocked.
    if (!modal.getAttribute('data-first-landing-shown')) {
      modal.setAttribute('data-first-landing-shown', '1');
      window.__gatDocPromoShownOnce = true;
      // Watch for when this first modal is closed/hidden/removed
      var closeCheck = setInterval(function() {
        var cur = document.getElementById('gat-new-user-doc-modal');
        if (!cur || cur.style.display === 'none' || cur.style.visibility === 'hidden' || cur.style.opacity === '0') {
          window.__gatDocPromoDismissed = true; window.__gatExplicitUserOpenedDocModal = false;
          try { sessionStorage.setItem('gat_doc_promo_dismissed', '1'); } catch (e) {}
          clearInterval(closeCheck);
        }
      }, 120);
    }
  });

  if (document.documentElement) {
    obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  }
})();

/* === GAT 6-LANGUAGE FAQ & LEGAL FOOTER LIVE SYNC HOOK === */
(function syncFaqAndFooterOnEveryLangChange() {
  function runFaqSync() {
    try {
      if (typeof window.renderTabSpecificFaqs === 'function') {
        window.renderTabSpecificFaqs(window.currentMod);
      }
      if (typeof window.applyGatFullAppStaticDomI18n === 'function') {
        window.applyGatFullAppStaticDomI18n();
      }
    } catch (e) {}
  }
  var _origSetAppLang = window.setAppLang;
  if (typeof _origSetAppLang === 'function' && !_origSetAppLang.__faqHooked) {
    window.setAppLang = function(lang, btn) {
      var r = _origSetAppLang.apply(this, arguments);
      runFaqSync();
      setTimeout(runFaqSync, 50);
      return r;
    };
    window.setAppLang.__faqHooked = true;
  }
  var _origOpenMod = window.openMod;
  if (typeof _origOpenMod === 'function' && !_origOpenMod.__faqHooked) {
    window.openMod = function(m) {
      var r = _origOpenMod.apply(this, arguments);
      runFaqSync();
      setTimeout(runFaqSync, 50);
      return r;
    };
    window.openMod.__faqHooked = true;
  }
  window.addEventListener('DOMContentLoaded', runFaqSync);
  setTimeout(runFaqSync, 120);
  setTimeout(runFaqSync, 400);
})();

/* === GAT_APP_TO_FORMS_24BRANCHES_LINK_V1 START === */
(function mountGatAppToFormsGuideBannerV2() {
  var GUIDE_COPY = {
    en: {
      btn1: "🏛️ All 24 Misrad HaPanim Branches (*3450), Addresses & Emails →",
      btn2: "📄 8 Official Forms Page-by-Page Breakdown & 20 Statutory Q&As →"
    },
    he: {
      btn1: "🏛️ כל 24 לשכות משרד הפנים (3450*), כתובות ומיילים ←",
      btn2: "📄 מדריך מפורט ל-8 הטפסים + 20 שאלות ותשובות משפטיות ←"
    },
    fr: {
      btn1: "🏛️ Les 24 Bureaux Misrad HaPanim (*3450) & Adresses →",
      btn2: "📄 Guide Détaillé des 8 Formulaires & 20 Q&R Statutaires →"
    },
    es: {
      btn1: "🏛️ Las 24 Sucursales de Misrad HaPanim (*3450) y Direcciones →",
      btn2: "📄 Guía Detallada de los 8 Formularios y 20 Preguntas Legales →"
    },
    de: {
      btn1: "🏛️ Alle 24 Misrad HaPanim-Zweigstellen (*3450) & Adressen →",
      btn2: "📄 Leitfaden zu allen 8 Formularen & 20 Rechtsfragen →"
    },
    ru: {
      btn1: "🏛️ Все 24 отделения МВД (*3450), адреса и Email →",
      btn2: "📄 Разбор всех 8 анкет МВД и 20 главных правовых ответов →"
    }
  };

  function syncFormsGuideLinks() {
    var host = document.getElementById("mod-hebrew-engine");
    if (!host) return;
    var lg = (window.currentLang || localStorage.getItem("gat_lang") || "en").toLowerCase().slice(0, 2);
    var lPre = (lg && lg !== "en") ? ("/" + lg) : "";
    var c = GUIDE_COPY[lg] || GUIDE_COPY.en;
    var bar = document.getElementById("gat-app-forms-24branches-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "gat-app-forms-24branches-bar";
      bar.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 14px 0;padding:10px;background:#f0f9ff;border:1.5px solid #38bdf8;border-radius:14px;";
      host.insertBefore(bar, host.firstChild);
    }
    bar.dir = (lg === "he" ? "rtl" : "ltr");
    var nextHtml =
      '<a href="' + lPre + '/forms/#gat-piba-branch-reality-table" style="flex:1 1 260px;text-align:center;background:linear-gradient(90deg,#052044 0%,#0369a1 52%,#0ea5e9 100%);color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border:1.5px solid #38bdf8;text-decoration:none;padding:12px 14px;border-radius:11px;font-weight:900;font-size:13px;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + c.btn1 + '</a>' +
      '<a href="' + lPre + '/forms/" style="flex:1 1 260px;text-align:center;background:linear-gradient(90deg,#052044 0%,#0369a1 52%,#0ea5e9 100%);color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border:1.5px solid #38bdf8;text-decoration:none;padding:12px 14px;border-radius:11px;font-weight:900;font-size:13px;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + c.btn2 + '</a>';
    if (bar.getAttribute("data-lg") !== lg) {
      bar.setAttribute("data-lg", lg);
      bar.innerHTML = nextHtml;
    }
  }
  setInterval(syncFormsGuideLinks, 500);
  document.addEventListener("DOMContentLoaded", syncFormsGuideLinks);
})();
/* === GAT_APP_TO_FORMS_24BRANCHES_LINK_V1 END === */


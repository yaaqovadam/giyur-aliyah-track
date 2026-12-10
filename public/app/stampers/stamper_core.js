'use strict';

function buildRandomStressPersona() {
  var pick = function(arr) { return arr[Math.floor(Math.random() * arr.length)]; };
  var sur1 = [
    ['אלכסנדרוביץ-מונטפיורי', 'ALEXANDROVICH-MONTEFIORE'],
    ['רוזנצוייג-שטרנברג', 'ROSENZWEIG-STERNBERG'],
    ['ליכטנשטיין-מנדלסון', 'LIECHTENSTEIN-MENDELSSOHN'],
    ['גולדשמיט-ברנשטיין', 'GOLDSCHMIDT-BERNSTEIN']
  ];
  var sur2 = [
    ['אברמוביץ', 'ABRAMOVICH'],
    ['רבינוביץ', 'RABINOWITZ'],
    ['שפירא', 'SHAPIRO'],
    ['הורוביץ', 'HOROWITZ']
  ];
  var femGiven = [
    ['חנה אלישבע גבריאלה', 'CHANAH ELISHEVA GABRIELLA'],
    ['אביגיל רבקה מרגלית', 'AVIGAIL RIVKA MARGALIT'],
    ['דבורה לאה עמנואלה', 'DEVORAH LEAH EMMANUELLA'],
    ['שושנה תמר ויקטוריה', 'SHOSHANA TAMAR VICTORIA']
  ];
  var fatherGiven = [
    ['שמואל בנימין אלכסנדר', 'SHMUEL BENJAMIN ALEXANDER'],
    ['מתתיהו יחזקאל נתנאל', 'MATITYAHU YECHEZKEL NETANEL'],
    ['ירמיהו זכריה שלמה', 'YERMIYAHU ZECHARIAH SHLOMO']
  ];
  var motherGiven = [
    ['מרים אסתר ויקטוריה', 'MIRIAM ESTHER VICTORIA'],
    ['ברכה צפורה אלישבע', 'BRACHA TZIPORAH ELISHEVA'],
    ['נעמי יהודית גבריאלה', 'NAOMI YEHUDIT GABRIELLA']
  ];
  var spouseGiven = [
    'יונתן מתתיהו רפאל',
    'עמנואל אברהם ישעיהו',
    'בנימין אלעזר נחמיה'
  ];
  var spouseSur = [
    'לוי-צדק ירושלמי',
    'לוי-אפשטיין אשכנזי',
    'מזרחי-טולידאנו'
  ];

  var s1 = pick(sur1), s2 = pick(sur2);
  var fg = pick(femGiven), fa = pick(fatherGiven), mo = pick(motherGiven);
  var spG = pick(spouseGiven), spS = pick(spouseSur);

  
  // Universal split-date helper for app/AI-scanned dates (DD/MM/YYYY, YYYY-MM-DD, Date, or {d,m,y})
  function parseAnyDateParts(raw, fallbackObj) {
    if (raw && typeof raw === "object" && (raw.d || raw.day || raw.full)) {
      if (raw.d && raw.m && raw.y) return { dd: String(raw.d).padStart(2,"0"), mm: String(raw.m).padStart(2,"0"), yyyy: String(raw.y) };
      raw = raw.full || "";
    }
    var sVal = String(raw || (fallbackObj && fallbackObj.full) || "23/11/1994").trim();
    var mIso = sVal.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
    if (mIso) return { dd: mIso[3].padStart(2,"0"), mm: mIso[2].padStart(2,"0"), yyyy: mIso[1] };
    var mIl = sVal.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/);
    if (mIl) {
      var yr = mIl[3].length === 2 ? ("20" + mIl[3]) : mIl[3];
      return { dd: mIl[1].padStart(2,"0"), mm: mIl[2].padStart(2,"0"), yyyy: yr };
    }
    return {
      dd: (fallbackObj && fallbackObj.d) || "23",
      mm: (fallbackObj && fallbackObj.m) || "11",
      yyyy: (fallbackObj && fallbackObj.y) || "1994"
    };
  }

  return {
    parseAnyDateParts: parseAnyDateParts,
    pf_ash3_action: 'הארכה ל-12 חודשים • החלפה לאשרת א/2 לימודי גיור',
    pf_ash3_months: '12',
    pf_ash3_target_visa_he: 'א/2',
    pf_ash3_target_visa_en: 'A/2',
    pf_surname_he: s1[0] + ' ' + s2[0],
    pf_surname_en: s1[1] + ' ' + s2[1],
    pf_given_he: fg[0],
    pf_given_en: fg[1],
    pf_prior_names: 'גולדשטיין-לוי שלזינגר',
    pf_prior_names_en: 'GOLDSTEIN-LEVY SCHLESINGER',
    pf_marital: 'נשוי/אה',
    pf_dob: '1994-11-23',
    pf_hebrew_dob: 'כ״ו בכסלו תשנ״ה',
    pf_gender: 'נקבה',
    pf_birth_country: 'ליון, צרפת',
    pf_birth_country_en: 'LYON, FRANCE',
    pf_citizenship: 'צרפתית',
    pf_citizenship_en: 'FRENCH',
    pf_religion_nat: 'יהודית • יהודייה',
    pf_religion_en: 'JEWISH',
    pf_nationality_en: 'JEWISH',
    pf_occupation_he: 'אדריכלית נוף בכירה',
    pf_edu_years: '16',
    pf_father_he: fa[0] + ' ' + s2[0],
    pf_father_en: fa[1] + ' ' + s2[1],
    pf_father_dob: '1962-04-19',
    pf_mother_he: mo[0] + ' ' + s2[0],
    pf_mother_en: mo[1] + ' ' + s2[1],
    pf_mother_maiden: 'רוטשילד-לוי הלפרין',
    pf_mother_maiden_en: 'ROTHSCHILD-LEVY HALPERIN',
    pf_mother_dob: '1965-09-08',
    pf_foreign_grandfather: 'אליעזר מנחם מונטפיורי',
    pf_pass_num: 'FR98765432',
    pf_pass_issue_date: '2024-03-10',
    pf_pass_exp_date: '2034-03-09',
    pf_police_issue_date: '2026-09-20',
    pf_countries_over_1yr: 'צרפת, שווייץ',
    pf_entry_date_port: '01/09/2026 • נתב״ג • ב/2 • 01/12/2026',
    pf_abroad_addr: '25 Rue de la Republique, Lyon, France',
    pf_abroad_addr_he: 'רחוב דה לה רפובליק 25, ליון, צרפת',
    pf_il_addr_he: 'רחוב הרצל 42, דירה 9, חיפה, 3321400',
    pf_il_city_en: 'HAIFA',
    pf_il_street_en: '42 HERZL ST, APT 9',
    pf_phone_il: '058-765-4321',
    pf_email: 'chanah.montefiore@example.com',
    pf_inst_details: 'מכון גיור חיפה • 580998877 • הרב דוד אלעזר • 054-111-2233',
    pf_inst_name_en: 'UNIVERSITY OF MASSACHUSETTS',
    pf_inst_addr_en: '42 HERZL ST, HAIFA',
    pf_inst_contact_en: 'RABBI DAVID LEVY',
    pf_sp_name_he: spG + ' ' + spS,
    pf_sp_surname_he: spS,
    pf_sp_given_he: spG,
    pf_sp_tz: '012345674',
    pf_sp_citizenship_he: 'ישראלית',
    pf_sp_birth_country_he: 'ישראל',
    pf_sp_prior_he: 'ללא',
    pf_sp_parents_grand: '15/07/1991 • אב: אברהם משה • אם: לאה רבקה • סב: יעקב שלמה',
    pf_marriage_details: '14/06/2026 ליון, צרפת • מהנדס מערכות מידע',
    pf_ash6_refs: 'דוד אלעזר לוי | 023456782 | חבר קהילה | רח׳ האר״י 10 חיפה | 052-765-4321\nנועה אביגיל מזרחי | 034567891 | שכנה ומכרה | רח׳ הרצל 44 חיפה | 050-987-6543',
    pf_ll_affidavit: 'משה אהרן אלון | 045678909 | רח׳ הרצל 42 חיפה | 84 | 2 | 3.5 | העברה בנקאית חודשית',
    pf_456_shvut: 'סעיף 4ב לחוק השבות — יהודי מלידה או גיור מוכר',
    pf_456_settlement: 'שהות 2025–2026 באשרת ב/2 • אדריכלית נוף בכירה • סיימתי עבודה בחו״ל • דירה שכורה בחיפה • חשבון בנק לאומי פעיל • קהילת חיפה • 16 שנות לימוד',
    pf_ash1_consulate: 'איחוד משפחות ולימודי גיור • פריז',
    pf_children_table: 'ללא',
    pf_children_rows: [
      { id_num: "FR1122334", surname_he: "גולדשמיט", given: "ARIEL ALEXANDER BENJAMIN", given_he: "אריאל אלכסנדר בנימין", other_parent_he: "עמנואל אברהם לוי", country: "ליון, צרפת", country_en: "LYON, FRANCE", dob: "14/05/2018", gender: "זכר", entry_date: "01/09/2026" },
      { id_num: "FR2233445", surname_he: "גולדשמיט", given: "NOA GABRIELLA ESTHER", given_he: "נועה גבריאלה אסתר", other_parent_he: "עמנואל אברהם לוי", country: "פריז, צרפת", country_en: "PARIS, FRANCE", dob: "22/09/2020", gender: "נקבה", entry_date: "01/09/2026" },
      { id_num: "FR3344556", surname_he: "גולדשמיט", given: "DANIEL MATITYAHU SHLOMO", given_he: "דניאל מתתיהו שלמה", other_parent_he: "עמנואל אברהם לוי", country: "ז׳נבה, שווייץ", country_en: "GENEVA, SWITZERLAND", dob: "03/11/2023", gender: "זכר", entry_date: "01/09/2026" }
    ],
    pf_ash6_minor_consent_reason: "אפוטרופסות משותפת של שני ההורים המבקשים",
    pf_ash6_decl_exception_he: "ללא הסתייגויות — כל סעיפי ההצהרה לעיל מתקיימים במלואם וללא יוצא מן הכלל.",
    pf_ll_marital: "נשוי",
    pf_ll_children_count: "3",
    pf_ll_occupation: "מהנדס אזרחי ובעל נכסים",
    pf_ll_floor_a_rows: [
      { name: "עמנואל ואביגיל לוי-גולדשמיט", father: "מתתיהו", id: "012345674", rel: "שוכרים ראשיים", date: "01/09/2026", paid_by: "העברה בנקאית" },
      { name: "אריאל אלכסנדר גולדשמיט", father: "עמנואל", id: "FR1122334", rel: "בן השוכרת", date: "01/09/2026", paid_by: "כלול בשכ״ד" },
      { name: "נועה גבריאלה גולדשמיט", father: "עמנואל", id: "FR2233445", rel: "בת השוכרת", date: "01/09/2026", paid_by: "כלול בשכ״ד" }
    ],
    pf_ll_floor_b_rows: [
      { name: "משה ושרה אהרן אלון", father: "אהרן", id: "045678909", rel: "בעלי הנכס", date: "01/01/2015", paid_by: "בעלים" },
      { name: "יוסף חיים אהרן אלון", father: "משה", id: "312456780", rel: "בן המשכיר", date: "01/01/2015", paid_by: "סמוך על שולחנו" },
      { name: "ללא דיירים נוספים", father: "ללא", id: "000000000", rel: "ללא", date: "01/09/2026", paid_by: "ללא" }
    ],
    pf_target_branch: 'חיפה והצפון',
    pf_phone_abroad: "+33-4-7890-1234",
    pf_sp_phone_home: "04-812-3456",
    pf_sp_prior_given_he: "עמנואל",
    pf_sp_entry_date: "15/07/1991",
    pf_sp_status_date: "15/07/1991",
    pf_sp_pass_num: "IL9988776",
    pf_sp_pass_exp: "14/07/2031",
    pf_sp_area_id: "3321400",
    pf_ash6_refs: "דוד אלעזר לוי | 023456782 | חבר קהילה | רח׳ האר״י 10 חיפה | 052-765-4321\nנועה אביגיל מזרחי | 034567891 | שכנה ומכרה | רח׳ הרצל 44 חיפה | 050-987-6543\nשמואל בנימין שפירא | 045678912 | עמית לעבודה | רח׳ החלוץ 18 חיפה | 054-321-9876\nמרים אסתר הורוביץ | 056789123 | קרובת משפחה | רח׳ הנשיא 55 חיפה | 053-246-8135",
    pf_decl_clean_record: true,
    pf_police_covers_prior: true,
    pf_has_name_change_cert: true,
    _stressAllCheckboxes: true,
    pf_tz: "345678912",
    pf_id_num: "345678912",
    pf_req_num: "2026-98412",
    pf_visa_num: "2026-98412",
    pf_area_id: "033214009",
    pf_ash1_cat_he: "א/2",
    pf_ash1_cat_en: "A/2",
    pf_company_name_he: "מכון גיור חיפה (ע״ר)",
    pf_sp_relation_he: "בן/בת זוג",
    pf_prev_il_id: "ללא",
    pf_prev_pass_num: "FR1122334",
    pf_status_cancelled_reason: "לא — מעולם לא בוטל מעמד בישראל",
    pf_prev_rejected_details: "ללא — מעולם לא נדחתה בקשה",
    pf_prev_rejected_details_en: "N/A - Never rejected",
    pf_parallel_req_details: "ללא — אין בקשה במקביל",
    pf_parallel_req_details_en: "N/A - No parallel request",
    pf_inst_addr_he: "רחוב הרצל 42 דירה 9 חיפה",
    pf_laissez_passer: "no",
    pf_sp_in_israel: "yes",
    pf_sp_status: "permanent",
    pf_sp_given_en: "BINYAMIN ELAZAR NECHEMIA",
    pf_sp_surname_en: "LEVY-EPSTEIN ASHKENAZI",
    pf_sp_dob: "15/07/1991",
    pf_sp_occupation_he: "מהנדס מערכות מידע",
    pf_sp_foreign_cit_details_he: "צרפתית • מלידה",
    pf_marital_other_he: "נישואי אמת כדת וכדין",
    pf_family_accompanying_other_he: "ללא נוספים",
    pf_arrival_purpose_other_he: "איחוד משפחות",
    pf_mail_recipient_he: "בנימין אלעזר נחמיה לוי-אפשטיין אשכנזי",
    pf_mail_city_he: "חיפה",
    pf_mail_street_he: "רחוב הרצל 42, דירה 9",
    pf_mail_proxy_he: "עו״ד דוד כהן, חיפה",
    pf_marriage_date: "14/06/2025",
    pf_marriage_place_he: "ליון, צרפת",
    pf_entry_date: "01/09/2025",
    pf_reg_date: "15/11/2026",
    pf_border_station_he: "נתב״ג",
    pf_status_reason_he: "גיור / איחוד משפחות",
    pf_maiden_he: "גולדשטיין-לוי",
    pf_maiden_surname_he: "כהן-צדיק",
    pf_prev_surname_he: "כהן-צדיק",
    pf_prev_given_he: "ללא",
    pf_birth_city_he: "ליון",
    pf_birth_country_he: "צרפת",
    pf_dob_heb_day: "כ״ו",
    pf_dob_heb_mon: "בכסלו",
    pf_dob_heb_yr: "תשנ״ה",
    pf_father_hebrew_dob: "ט״ו בניסן תשכ״ב",
    pf_mother_hebrew_dob: "י״א באלול תשכ״ה",
    pf_shvut_clause_he: "סעיף 1 (גיור)",
    pf_shvut_rel_he: "עצמי (זכאי)",
    pf_prev_status_il_he: "ב/2 תייר",
    pf_requested_status_he: "עולה / א/5",
    pf_citizenship_code: "314",
    pf_father_tz: "012345674",
    pf_mother_tz: "023456782",
    pf_456_add_cit_he: "שווייצרית",
    pf_456_add_cit_date: "01/01/2020",
    pf_456_prev_aliyah_req_he: "בקשה קודמת לאשרת לימודים א/2 בחיפה",
    pf_456_prev_stay_years: "2025-2026",
    pf_456_prev_stay_status_he: "תייר ב/2",
    pf_456_sp_stay_years: "1991-2026",
    pf_456_sp_stay_status_he: "אזרח ישראלי",
    pf_456_self_emp_field_he: "תכנון נוף",
    pf_456_work_ended_details_he: "סיימתי עבודה בחו״ל והתפטרתי כדין",
    pf_456_abroad_ties_ended_he: "סגירת חשבונות בנק ומכירת רכוש בצרפת",
    pf_456_property_brought_he: "מכולת תכולת בית מלאה ומטלטלין אישיים",
    pf_456_housing_details_he: "דירה שכורה בחוזה ארוך טווח ברחוב הרצל 42 חיפה",
    pf_456_kids_schools_he: "בתי ספר וגני ילדים בחיפה",
    pf_456_il_employer_he: "משרד אדריכלים חיפה בע״מ",
    pf_456_il_bank_he: "בנק לאומי סניף חיפה 802 חשבון משותף פעיל",
    pf_456_medical_details_he: "ללא צורך בטיפול רפואי מיוחד — מבוטחת קופ״ח מכבי",
    pf_456_community_ties_he: "קהילת בית הכנסת המרכזי נווה שאנן חיפה ומכון הגיור",
    pf_456_extra_settlement_he: "מגורים משותפים בחיפה, לימודי גיור סדירים, ותמיכה משפחתית וקהילתית מלאה בישראל",
    pf_456_shvut_rel_other_he: "נשואה לישראלי"
  };
}

function normalizeHebrewQuotes(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/([\u0590-\u05FF])"([\u0590-\u05FF])/g, '$1\u05F4$2')
    .replace(/([\u0590-\u05FF])'/g, '$1\u05F3')
    .replace(/\s+/g, ' ')
    .trim();
}

var MIRROR_PARENS = { '(': ')', ')': '(', '[': ']', ']': '[' };

function buildVisualRuns(rawText, fontHeb, fontLat) {
  var clean = normalizeHebrewQuotes(rawText);
  if (!clean) return [];
  if (!/[\u0590-\u05FF]/.test(clean)) {
    return [{ text: clean, font: /[^\x00-\x7F]/.test(clean) ? fontHeb : fontLat }];
  }

  var tokenRe = /[אב][\/][1-5]|4[אב][׳']?|[\u0590-\u05FF\u05F3\u05F4]+(?:-[\u0590-\u05FF\u05F3\u05F4]+)+|[\u0590-\u05FF\u05F3\u05F4]+|\d+(?:[\/\.\-:]\d+)+|[A-Za-z]+[0-9A-Za-z\-]*|[A-Za-z\u00C0-\u024F]+(?:\s+[A-Za-z\u00C0-\u024F\-]+)*|\d+|\s+|[^\s]/g;
  var rawTokens = clean.match(tokenRe) || [];
  var runs = [];

  for (var i = rawTokens.length - 1; i >= 0; i--) {
    var tok = rawTokens[i];
    var mVisa = tok.match(/^([אב])([\/][1-5])$/);
    var mLaw = tok.match(/^(4)([אב][׳']?)$/);
    if (mVisa) {
      runs.push({ text: mVisa[2].slice(1), font: fontLat });
      runs.push({ text: '/', font: fontLat });
      runs.push({ text: mVisa[1], font: fontHeb });
    } else if (mLaw) {
      runs.push({ text: mLaw[2], font: fontHeb });
      runs.push({ text: mLaw[1], font: fontLat });
    } else if (/^[\u0590-\u05FF\u05F3\u05F4]+(?:-[\u0590-\u05FF\u05F3\u05F4]+)+$/.test(tok)) {
      var hParts = tok.split('-');
      for (var hp = hParts.length - 1; hp >= 0; hp--) {
        runs.push({ text: hParts[hp], font: fontHeb });
        if (hp > 0) runs.push({ text: '-', font: fontLat });
      }
    } else if (/^[\u0590-\u05FF\u05F3\u05F4]+$/.test(tok)) {
      runs.push({ text: tok, font: fontHeb });
    } else {
      var outTok = tok.length === 1 && MIRROR_PARENS[tok] ? MIRROR_PARENS[tok] : tok;
      runs.push({ text: outTok, font: fontLat });
    }
  }
  return runs;
}

function measureRunsWidth(runs, size) {
  var total = 0;
  for (var i = 0; i < runs.length; i++) {
    total += runs[i].font.widthOfTextAtSize(runs[i].text, size);
  }
  return total;
}

function splitTextIntoTwoBalancedLines(str) {
  var normalized = String(str || '').trim().replace(/([A-Za-z\u0590-\u05FF]{7,})-/g, '$1- ');
  var words = normalized.split(/\s+/);
  if (words.length < 2) return null;
  var bestIdx = 1, bestDiff = 9999;
  var totalLen = str.length;
  var running = 0;
  for (var i = 0; i < words.length - 1; i++) {
    running += words[i].length + (i > 0 ? 1 : 0);
    var diff = Math.abs((totalLen / 2) - running);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i + 1;
    }
  }
  return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
}

function numToGematria(n) {
  n = parseInt(n, 10);
  if (!n || n <= 0) return "";
  if (n >= 5000) n -= 5000;
  var ones = ["","א","ב","ג","ד","ה","ו","ז","ח","ט"];
  var tens = ["","י","כ","ל","מ","נ","ס","ע","פ","צ"];
  var hundreds = ["","ק","ר","ש","ת","תק","תר","תש","תת","תתק"];
  var out = "";
  if (n >= 100) { out += hundreds[Math.floor(n / 100)] || ""; n %= 100; }
  if (n === 15) out += "טו";
  else if (n === 16) out += "טז";
  else {
    if (n >= 10) { out += tens[Math.floor(n / 10)] || ""; n %= 10; }
    if (n > 0) out += ones[n] || "";
  }
  if (out.length === 1) return out + "׳";
  return out.slice(0, -1) + "״" + out.slice(-1);
}

function toHebrewDateStr(y, m, d) {
  try {
    var dt = new Date(Date.UTC(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10), 12, 0, 0));
    if (isNaN(dt.getTime())) return "";
    var parts = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).formatToParts(dt);
    var hd = "", hm = "", hy = "";
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].type === "day") hd = parts[i].value;
      if (parts[i].type === "month") hm = parts[i].value;
      if (parts[i].type === "year") hy = parts[i].value;
    }
    if (!hd || !hm || !hy) return "";
    var prefixM = /^ב/.test(hm) ? hm : ("ב" + hm);
    return numToGematria(hd) + " " + prefixM + " " + numToGematria(hy);
  } catch (e) { return ""; }
}

function translitHebToLatin(str) {
  var raw = String(str || "").replace(/[\u0591-\u05C7]/g, "").trim();
  if (!raw) return "";
  if (!/[\u0590-\u05FF]/.test(raw)) return raw.toUpperCase();
  var words = raw.split(/\s+/).map(function(w) {
    var out = "";
    for (var i = 0; i < w.length; i++) {
      var ch = w.charAt(i);
      var isFirst = (i === 0);
      var isLast = (i === w.length - 1);
      if (ch === "א" || ch === "ע") {
        if (isFirst && w.length > 1 && (w.charAt(1) === "ו" || w.charAt(1) === "י")) continue;
        out += "A";
      } else if (ch === "ב") out += "B";
      else if (ch === "ג") out += "G";
      else if (ch === "ד") out += "D";
      else if (ch === "ה") out += isLast ? "A" : "H";
      else if (ch === "ו") out += isFirst ? "V" : "U";
      else if (ch === "ז") out += "Z";
      else if (ch === "ח") out += "CH";
      else if (ch === "ט" || ch === "ת") out += "T";
      else if (ch === "י") out += isFirst ? "Y" : "I";
      else if (ch === "כ" || ch === "ך" || ch === "ק") out += "K";
      else if (ch === "ל") out += "L";
      else if (ch === "מ" || ch === "ם") out += "M";
      else if (ch === "נ" || ch === "ן") out += "N";
      else if (ch === "ס") out += "S";
      else if (ch === "פ") out += "P";
      else if (ch === "ף") out += "F";
      else if (ch === "צ" || ch === "ץ") out += "TZ";
      else if (ch === "ר") out += "R";
      else if (ch === "ש") out += "SH";
      else out += ch;
    }
    return out;
  });
  return words.join(" ").toUpperCase();
}

function splitIsoDate(val, explicitHeb) {
  var cleanHeb = String(explicitHeb || "").trim();
  var m = String(val || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return { d: m[3], m: m[2], y: m[1], full: m[3] + "/" + m[2] + "/" + m[1], heb: cleanHeb || toHebrewDateStr(m[1], m[2], m[3]) };
  var m2 = String(val || "").trim().match(/^(\d{1,2})[\/\.\-](\d{1,2})[\/\.\-](\d{4})$/);
  if (m2) {
    var dd = m2[1].padStart(2, "0"), mm = m2[2].padStart(2, "0"), yy = m2[3];
    return { d: dd, m: mm, y: yy, full: dd + "/" + mm + "/" + yy, heb: cleanHeb || toHebrewDateStr(yy, mm, dd) };
  }
  var now = new Date();
  var td = String(now.getDate()).padStart(2, "0"), tm = String(now.getMonth() + 1).padStart(2, "0"), ty = String(now.getFullYear());
  return { d: "", m: "", y: "", full: String(val || "").trim(), heb: cleanHeb || "", todayD: td, todayM: tm, todayY: ty, todayFull: td + "/" + tm + "/" + ty, todayHeb: toHebrewDateStr(ty, tm, td) };
}

function parseCityStreet(ilAddr) {
  var s = normalizeHebrewQuotes(ilAddr);
  if (!s) return { city: '', street: '', streetWithNum: '', house: '', apt: '', zip: '' };
  var zipM = s.match(/\b(\d{7}|\d{5})\b/);
  var zip = zipM ? zipM[1] : '';
  var parts = s.replace(/\b(\d{7}|\d{5})\b/g, '').split(',').map(function(p) { return p.trim(); }).filter(Boolean);
  var city = parts.length >= 2 ? parts[parts.length - 1] : '';
  var streetPart = parts[0] || s;
  var aptM = s.match(/דירה\s*(\d+)/);
  var apt = aptM ? aptM[1] : '';
  var cleanStreetPart = streetPart.replace(/דירה\s*\d+/g, '').trim();
  var numM = cleanStreetPart.match(/(\d+)/);
  var house = numM ? numM[1] : '';
  var streetOnly = cleanStreetPart.replace(/\s*\d+\s*$/, '').trim();
  return {
    city: city,
    street: streetOnly || cleanStreetPart,
    streetWithNum: (streetOnly || cleanStreetPart) + (house ? ' ' + house : '') + (apt ? ', דירה ' + apt : ''),
    house: house,
    houseNum: house,
    entrance: '',
    apt: apt,
    zip: zip
  };
}

function parseAbroadAddr(abroad) {
  var parts = String(abroad || '').split(',').map(function(p) { return p.trim(); }).filter(Boolean);
  if (parts.length >= 3) return { street: parts.slice(0, -2).join(', '), city: parts[parts.length - 2], country: parts[parts.length - 1] };
  if (parts.length === 2) return { street: parts[0], city: parts[1], country: '' };
  return { street: parts[0] || '', city: '', country: '' };
}

function splitSpouseFullName(s) {
  if (s.pf_sp_surname_he || s.pf_sp_given_he) {
    return {
      full: String(s.pf_sp_name_he || ((s.pf_sp_given_he || '') + ' ' + (s.pf_sp_surname_he || ''))).trim(),
      given: String(s.pf_sp_given_he || '').trim(),
      surname: String(s.pf_sp_surname_he || '').trim()
    };
  }
  var full = String(s.pf_sp_name_he || '').trim();
  if (!full) return { full: '', given: '', surname: '' };
  var p = full.split(/\s+/);
  if (p.length <= 2) return { full: full, given: p[0] || '', surname: p.slice(1).join(' ') };
  var splitAt = p.length >= 4 ? p.length - 2 : p.length - 1;
  return { full: full, given: p.slice(0, splitAt).join(' '), surname: p.slice(splitAt).join(' ') };
}

async function createStamperContext(pdfFilename, rawState, loaderOpts) {
  var PDFLib = loaderOpts.PDFLib;
  var fontkit = loaderOpts.fontkit;
  var s = (rawState && rawState._isRealUser) ? rawState : Object.assign({}, rawState || {});

  var pdfBytes = await loaderOpts.loadPdfBytes(pdfFilename);
  var regFontBytes = await loaderOpts.loadFontBytes('NotoSansHebrew-Regular.ttf');
  var boldFontBytes = await loaderOpts.loadFontBytes('NotoSansHebrew-Bold.ttf');

  var pdfDoc = await PDFLib.PDFDocument.load(pdfBytes, { ignoreEncryption: true });
  pdfDoc.registerFontkit(fontkit);
  var fontHebReg = await pdfDoc.embedFont(regFontBytes, { subset: false });
  var fontHebBold = await pdfDoc.embedFont(boldFontBytes, { subset: false });
  var fontLatReg = await pdfDoc.embedStandardFont(PDFLib.StandardFonts.Helvetica);
  var fontLatBold = await pdfDoc.embedStandardFont(PDFLib.StandardFonts.HelveticaBold);

  var ink = PDFLib.rgb(0.0, 0.28, 0.76);

  function drawSingleLineRuns(pg, runs, x0, x1, y, sz, isHeb, align) {
    var availW = Math.max(8, (x1 - x0) - 4);
    var w = measureRunsWidth(runs, sz);
    if (w > availW) {
      sz = Math.max(3.8, sz * (availW / w));
      w = measureRunsWidth(runs, sz);
    }
    var startX = x0 + 2.0;
    if (align === 'center') startX = x0 + ((x1 - x0) - w) / 2;
    else if (isHeb || align === 'right') startX = Math.max(x0 + 1.5, x1 - 2.5 - w);

    var curX = startX;
    for (var ri = 0; ri < runs.length; ri++) {
      var r = runs[ri];
      var rw = r.font.widthOfTextAtSize(r.text, sz);
      pg.drawText(r.text, { x: curX, y: y, size: sz, font: r.font, color: ink });
      curX += rw;
    }
  }

  function put(pageIdx, text, x0, x1, y, opts) {
    var raw = normalizeHebrewQuotes(text);
    if (!raw || raw === '—') return;
    var pages = pdfDoc.getPages();
    if (pageIdx < 0 || pageIdx >= pages.length) return;
    var pg = pages[pageIdx];
    var o = opts || {};
    var isHeb = /[\u0590-\u05FF]/.test(raw);
    var fHeb = (o.bold !== false) ? fontHebBold : fontHebReg;
    var fLat = (o.bold !== false) ? fontLatBold : fontLatReg;

    var runs = buildVisualRuns(raw, fHeb, fLat);
    if (!runs.length) return;

    var availW = Math.max(10, (x1 - x0) - 4.0);
    var sz = Math.min(o.size || 8.6, 12.0);
    var minSingleLineSz = o.minSize || (sz - 0.3);
    var w = measureRunsWidth(runs, sz);

    if (w > availW) {
      var fullCellW = Math.max(10, (x1 - x0) - 1.5);
      var scaledSz = sz * (availW / w);
      var twoLines = (o.noWrap !== true) ? splitTextIntoTwoBalancedLines(raw) : null;
      if (twoLines && scaledSz < minSingleLineSz) {
        var baseWrapSz = Math.max(o.wrapSize || 7.6, 7.2);
        var runs1 = buildVisualRuns(twoLines[0], fHeb, fLat);
        var runs2 = buildVisualRuns(twoLines[1], fHeb, fLat);
        var maxW = Math.max(measureRunsWidth(runs1, baseWrapSz), measureRunsWidth(runs2, baseWrapSz));
        var lineSz = maxW > fullCellW ? (baseWrapSz * (fullCellW / maxW)) : baseWrapSz;

        var normWords = String(raw || '').trim().replace(/([A-Za-z\u0590-\u05FF]{6,})-/g, '$1- ').split(/\s+/);
        if (lineSz < 6.8 && normWords.length >= 3 && (o.allowThreeLines !== false)) {
          var l1 = normWords[0];
          var l2 = normWords.slice(1, -1).join(' ');
          var l3 = normWords[normWords.length - 1];
          var r1 = buildVisualRuns(l1, fHeb, fLat), r2 = buildVisualRuns(l2, fHeb, fLat), r3 = buildVisualRuns(l3, fHeb, fLat);
          var m3 = Math.max(measureRunsWidth(r1, baseWrapSz), measureRunsWidth(r2, baseWrapSz), measureRunsWidth(r3, baseWrapSz));
          var sz3 = m3 > fullCellW ? Math.max(6.8, baseWrapSz * (fullCellW / m3)) : baseWrapSz;
          var yc3 = (o.yWrapCenter !== undefined) ? o.yWrapCenter : (y + 1.5);
          drawSingleLineRuns(pg, r1, x0, x1, yc3 + 6.2, sz3, isHeb, o.align);
          drawSingleLineRuns(pg, r2, x0, x1, yc3,       sz3, isHeb, o.align);
          drawSingleLineRuns(pg, r3, x0, x1, yc3 - 6.2, sz3, isHeb, o.align);
          return;
        }

        lineSz = Math.max(6.8, lineSz);
        var vShift = o.lineShift || 4.0;
        var yCenter = (o.yWrapCenter !== undefined) ? o.yWrapCenter : (y + 1.5);
        drawSingleLineRuns(pg, runs1, x0, x1, yCenter + vShift, lineSz, isHeb, o.align);
        drawSingleLineRuns(pg, runs2, x0, x1, yCenter - vShift, lineSz, isHeb, o.align);
        return;
      }
      sz = Math.max(o.noWrap ? 5.8 : 6.5, scaledSz);
    }

    drawSingleLineRuns(pg, runs, x0, x1, y, sz, isHeb, o.align);
  }

  function check(pageIdx, xLeft, yBase, boxW, boxH, colorMode) {
    var pages = pdfDoc.getPages();
    if (pageIdx < 0 || pageIdx >= pages.length) return;
    var pg = pages[pageIdx];
    var bw = boxW || 7.1;
    var bh = boxH || 7.1;
    var cx = xLeft + (bw / 2) + 1.2;
    var cy = yBase + (bh / 2);
    var c = PDFLib.rgb(0.0, 0.28, 0.76); // Default ALL checks to Royal Blue
    if (colorMode === 'red' || colorMode === false) c = PDFLib.rgb(0.62, 0.04, 0.04); // Red ONLY for NO / לא
    else if (colorMode === 'temp_green') c = PDFLib.rgb(0.0, 0.65, 0.18); // Temporary Green for newly added check calibration
    pg.drawLine({ start: { x: cx - 5.1, y: cy + 0.6 }, end: { x: cx - 0.9, y: cy - 4.0 }, thickness: 3.2, color: c });
    pg.drawLine({ start: { x: cx - 0.9, y: cy - 4.0 }, end: { x: cx + 6.6, y: cy + 5.7 }, thickness: 3.2, color: c });
  }

  function putComb(pageIdx, strVal, xStart, stepW, y, numCells, padNine) {
    var raw = padNine
      ? String(strVal || '').replace(/\D/g, '').padStart(9, '0').slice(0, 9)
      : String(strVal || '').replace(/[^A-Za-z0-9]/g, '').slice(0, numCells || 9);
    if (!raw) return;
    for (var i = 0; i < raw.length; i++) {
      var cx0 = xStart + i * stepW;
      put(pageIdx, raw.charAt(i), cx0 - 2, cx0 + stepW + 2, y, { align: 'center', size: 8.2, bold: true, noWrap: true });
    }
  }

  var dob = splitIsoDate(s.pf_dob, s.pf_hebrew_dob);
  var fDob = splitIsoDate(s.pf_father_dob, s.pf_father_hebrew_dob);
  var mDob = splitIsoDate(s.pf_mother_dob, s.pf_mother_hebrew_dob);
  var pIss = splitIsoDate(s.pf_pass_issue_date || s.pf_pass_issue || s.pf_passport_issue_date);
  var pExp = splitIsoDate(s.pf_pass_exp_date || s.pf_pass_expiry || s.pf_passport_expiry_date);
  var today = splitIsoDate('');
  var il = parseCityStreet(s.pf_il_addr_he);
  var abr = parseAbroadAddr(s.pf_abroad_addr);
  var branchCity = String(s.pf_target_branch || '').split('/')[0].trim();
  var isFemale = /נקבה|Female/i.test(String(s.pf_gender || ''));
  var mar = String(s.pf_marital || '');
  var isMarried = /נשוי|Married/i.test(mar);
  var isDiv = /גרוש|Divorced/i.test(mar);
  var isWid = /אלמן|Widowed/i.test(mar);
  var relParts = String(s.pf_religion_nat || '').split(/[•\/,]/).map(function(x){ return x.trim(); });
  var relHe = relParts[0] || s.pf_religion_he || '';
  var natHe = relParts[1] || s.pf_nationality_he || relParts[0] || s.pf_religion_he || '';
  var sp = splitSpouseFullName(s);

  var bcPartsHe = String(s.pf_birth_country || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  var abrHePartsCore = String(s.pf_abroad_addr_he || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  var abrCityHe = (abrHePartsCore.length >= 2 ? abrHePartsCore[abrHePartsCore.length - 2] : '') || (!s._isRealUser ? (bcPartsHe[0] || '') : '');
  var abrCountryHe = (abrHePartsCore.length >= 2 ? abrHePartsCore[abrHePartsCore.length - 1] : (abrHePartsCore[0] || '')) || (!s._isRealUser ? (bcPartsHe[bcPartsHe.length - 1] || '') : '');

  var spPG = String(s.pf_sp_parents_grand || '');
  var spDobParsed = splitIsoDate(s.pf_sp_dob);
  var spDobM = spPG.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (!spDobM && spDobParsed && spDobParsed.d && spDobParsed.m && spDobParsed.y) {
    spDobM = [spDobParsed.full, spDobParsed.d, spDobParsed.m, spDobParsed.y];
  }
  var spDobFull = spDobM ? spDobM[0] : (spDobParsed.full || s.pf_sp_dob || '');
  var spAb = (((spPG.match(/אב:\s*([^•|]+)/) || [])[1] || s.pf_sp_father_he || '')).trim();
  var spIm = (((spPG.match(/אם:\s*([^•|]+)/) || [])[1] || s.pf_sp_mother_he || '')).trim();
  var spSb = (((spPG.match(/סב:\s*([^•|]+)/) || [])[1] || s.pf_sp_grandfather_he || '')).trim();

  return {
    pdfDoc: pdfDoc,
    s: s,
    put: put,
    check: check,
    putComb: putComb,
    dob: dob,
    fDob: fDob,
    mDob: mDob,
    pIss: pIss,
    pExp: pExp,
    today: today,
    il: il,
    abr: abr,
    branchCity: branchCity,
    isFemale: isFemale,
    mar: mar,
    isMarried: isMarried,
    isDiv: isDiv,
    isWid: isWid,
    relHe: relHe,
    natHe: natHe,
    spFullHe: sp.full,
    spGivenHe: sp.given,
    spSurHe: sp.surname,
    abrCityHe: abrCityHe,
    abrCountryHe: abrCountryHe,
    spDobM: spDobM,
    spDobFull: spDobFull,
    spAb: spAb,
    spIm: spIm,
    spSb: spSb,
    kids: Array.isArray(s.pf_children_rows) ? s.pf_children_rows : []
  };
}

module.exports = {
  buildRandomStressPersona: buildRandomStressPersona,
  createStamperContext: createStamperContext,
  splitIsoDate: splitIsoDate,
  translitHebToLatin: translitHebToLatin
};




// === REAL-USER EXPORT INTERCEPTOR START ===
(function() {
  var STRESS_DEMO_STRINGS = new Set([
    '314',     'העברה בנקאית חודשית',     'חיפה',     'שדרות הרצל',     'רחוב הרצל',     'מהנדס מערכות מידע ותוכנה',     'מהנדס אזרחי ובעל נכסים',     'תכנון נוף',     '14/06/2026',     '14/06/2025',     '09/03/2034',     '10/03/2024',     '23/11/1994',     '14/08/2022',     '01/01/2020',     '01/09/2025',     'נתב״ג טרמינל 3',     'נתב״ג',     'נתב"ג',     '3321400',     'Lyon',     'France',     'צרפתית מלידה',     'צרפתית ושוויצרית',     'שווייצרית',     'צרפת',     'הרצל 42',     'רחוב הרצל 42',     'שווייץ',     'ליון',     'רחוב דה לה רפובליק 25',     '20/09/2026',     '01/12/2026',     '01/09/2026',     '15/07/1991',     '14/07/2031',     '012345674', '023456782', '034567890', '034567891', '045678909', '345678912', '*345678912*',
    '033214009', 'FR9876543', 'FR98765432', 'FR1122334', 'FR2233445', '2026-98412',
    'לוי-אפשטיין אשכנזי ירושלמי', 'יונתן מתתיהו רפאל שלמה', 'אברהם משה בנימין אלעזר',
    'יעקב שלמה יצחק מנחם', 'לאה רבקה שרה רחל', 'כהן-שוורצמן אלכסנדרוני', 'עמנואל יהונתן אלעזר',
    'רוזנצוייג-שטרנברג אברמוביץ', 'אביגיל רבקה מרגלית', 'ירמיהו זכריה שלמה אברמוביץ',
    'אליעזר מנחם מונטפיורי', 'ברכה צפורה אלישבע אברמוביץ', 'ליכטנשטיין-מנדלסון הורוביץ',
    'LIECHTENSTEIN-MENDELSSOHN', 'מתתיהו יחזקאל נתנאל הורוביץ', 'דבורה לאה עמנואלה',
    'DEVORAH LEAH EMMANUELLA', 'ברכה צפורה אלישבע הורוביץ', 'כהן-צדיק', 'לוי-אפשטיין',
    'יונתן מתתיהו', 'בנימין אלעזר', 'לוי-צדק', 'דבורה לאה', 'גולדשמיט-ברנשטיין',
    'גולדשמיט-ברנשטיין רבינוביץ', 'GOLDSCHMIDT-BERNSTEIN', 'שמואל בנימין אלכסנדר',
    'מרים אסתר ויקטוריה', 'גולדשטיין-לוי', 'בנימין אלעזר נחמיה', 'לוי-אפשטיין אשכנזי',
    'משה אהרן אלון', 'עו״ד דוד כהן, חיפה', 'עו״ד רותם אברהמי', 'רותם אברהמי',
    'מכון גיור חיפה (ע״ר)', 'CONVERSION INST.', 'RABBI DAVID LEVY', '42 HERZL ST, APT 9',
    '42 HERZL ST, HAIFA', 'Rue de la Republique', '+33-4-7890-1234', '04-812-3456',
    '058-765-4321', 'devorah.applicant@example.com', 'binyamin.inviter@example.co.il',
    'facebook.com/binyamin.inviter', 'אלביט מערכות בע״מ — פארק מת״מ חיפה',
    'אזור תעשייה עתירת מדע מת״מ דרום חיפה', 'hr.haifa@elbitsystems.co.il'
  ]);

  var origCreate = module.exports.createStamperContext;
  module.exports.createStamperContext = async function(pdfFile, rawState, loaderOpts) {
    var isReal = Boolean(rawState && rawState._isRealUser);
    var userProvidedValues = new Set();
    var hasAnyUserField = false;

    if (isReal && rawState) {
      // === UNIVERSAL REAL-USER KEY ALIAS NORMALIZATION ===
      var aliasPairs = [
        ['pf_pass_num', 'pf_passport_num'],
        ['pf_pass_issue', 'pf_passport_issue_date'],
        ['pf_pass_issue_date', 'pf_pass_issue'],
        ['pf_pass_issue_date', 'pf_passport_issue_date'],
        ['pf_pass_expiry', 'pf_passport_expiry_date'],
        ['pf_pass_exp_date', 'pf_pass_expiry'],
        ['pf_pass_exp_date', 'pf_passport_expiry_date'],
        ['pf_sp_tz', 'pf_spouse_id'],
        ['pf_sp_tz', 'pf_israeli_id'],
        ['pf_sp_given_he', 'pf_spouse_given_he'],
        ['pf_sp_surname_he', 'pf_spouse_surname_he'],
        ['pf_sp_dob', 'pf_spouse_dob'],
        ['pf_sp_father_he', 'pf_spouse_father_he'],
        ['pf_sp_mother_he', 'pf_spouse_mother_he'],
        ['pf_sp_grandfather_he', 'pf_spouse_grandfather_he'],
        ['pf_sp_citizenship_he', 'pf_spouse_citizenship_he'],
        ['pf_sp_occupation_he', 'pf_spouse_occupation_he'],
        ['pf_sp_birth_country_he', 'pf_spouse_birth_country_he'],
        ['pf_sp_birth_city_he', 'pf_spouse_birth_city_he'],
        ['pf_sp_prior_he', 'pf_spouse_prev_surname_he'],
        ['pf_sp_prior_given_he', 'pf_spouse_prev_given_he'],
        ['pf_sp_relation_he', 'pf_inviter_relation_he'],
        ['pf_sp_phone_home', 'pf_spouse_phone_home'],
        ['pf_sp_email', 'pf_spouse_email'],
        ['pf_phone_il', 'pf_israeli_phone'],
        ['pf_phone_il', 'pf_phone'],
        ['pf_phone_il', 'pf_mobile'],
        ['pf_phone_abroad', 'pf_abroad_phone'],
        ['pf_citizenship', 'pf_citizenship_he'],
        ['pf_mother_maiden', 'pf_mother_maiden_en'],
        ['pf_mother_maiden', 'pf_mother_maiden_he'],
        ['pf_prior_names', 'pf_prev_surname_he'],
        ['pf_prior_names_en', 'pf_prev_surname_en'],
        ['pf_prev_pass_num', 'pf_prev_passport_num'],
        ['pf_maiden_he', 'pf_maiden_name_he']
      ];
      aliasPairs.forEach(function(pair) {
        var k1 = pair[0], k2 = pair[1];
        if (!rawState[k1] && rawState[k2]) rawState[k1] = rawState[k2];
        if (!rawState[k2] && rawState[k1]) rawState[k2] = rawState[k1];
      });
      if (!rawState.pf_birth_country && (rawState.pf_birth_city_he || rawState.pf_birth_country_he)) {
        rawState.pf_birth_country = [rawState.pf_birth_city_he, rawState.pf_birth_country_he].filter(Boolean).join(', ');
      }
      if (!rawState.pf_il_addr_he && (rawState.pf_street_he || rawState.pf_city_he)) {
        var stPart = String(rawState.pf_street_he || '').trim();
        if (rawState.pf_house_num && stPart.indexOf(String(rawState.pf_house_num)) === -1) stPart += ' ' + rawState.pf_house_num;
        if (rawState.pf_apt_num && stPart.indexOf('דירה') === -1) stPart += ' דירה ' + rawState.pf_apt_num;
        rawState.pf_il_addr_he = [stPart, rawState.pf_city_he, rawState.pf_zip].filter(Boolean).join(', ');
      }
      if (!rawState.pf_abroad_addr && (rawState.pf_abroad_city_en || rawState.pf_abroad_country_en)) {
        rawState.pf_abroad_addr = [rawState.pf_abroad_street_en, rawState.pf_abroad_city_en, rawState.pf_abroad_country_en].filter(Boolean).join(', ');
      }
      if (!rawState.pf_abroad_addr_he && (rawState.pf_abroad_city_he || rawState.pf_abroad_country_he)) {
        rawState.pf_abroad_addr_he = [rawState.pf_abroad_city_he, rawState.pf_abroad_country_he].filter(Boolean).join(', ');
      }
      if (!rawState.pf_entry_date_port && rawState.pf_entry_date) {
        var eDateFmt = splitIsoDate(rawState.pf_entry_date).full || rawState.pf_entry_date;
        var vExpFmt  = splitIsoDate(rawState.pf_visa_expiry_date).full || rawState.pf_visa_expiry_date || '';
        rawState.pf_entry_date_port = [eDateFmt, rawState.pf_entry_port_he || 'נתב"ג', rawState.pf_current_visa_type || 'ב/2 תייר', vExpFmt].filter(Boolean).join(' • ');
      }
      if (!Array.isArray(rawState.pf_children_rows) && rawState.pf_child1_given_he) {
        rawState.pf_children_rows = [{
          id_num: rawState.pf_child1_id || '',
          surname_he: rawState.pf_child1_surname_he || rawState.pf_sp_surname_he || rawState.pf_surname_he || '',
          given_he: rawState.pf_child1_given_he,
          given: rawState.pf_child1_given_he,
          given_en: rawState.pf_child1_given_en || '',
          other_parent_he: [rawState.pf_sp_given_he, rawState.pf_sp_surname_he].filter(Boolean).join(' '),
          country: rawState.pf_child1_birth_country_he || 'ישראל',
          dob: splitIsoDate(rawState.pf_child1_dob).full || rawState.pf_child1_dob || '',
          gender: rawState.pf_child1_gender || 'נקבה',
          entry_date: 'לידה בישראל'
        }];
      }

      // Auto-sync pf_id_num <-> pf_tz so MR/14a, MR/14b, Nespach Alef, Security CV all receive the TZ
            // Generic guard: if pf_abroad_addr overlaps the user's Israeli address (pf_il_addr_he), do not stamp Israeli home street as Abroad Address
      var ilNormCore = String(rawState.pf_il_addr_he || '').replace(/[,.\-]/g, ' ').trim();
      if (ilNormCore && rawState.pf_abroad_addr && /[\u0590-\u05FF]/.test(String(rawState.pf_abroad_addr))) {
        var abrToksCore = String(rawState.pf_abroad_addr).replace(/[,.\-]/g, ' ').trim().split(/\s+/).filter(function(t) { return t.length >= 3; });
        var ovCore = abrToksCore.filter(function(t) { return ilNormCore.indexOf(t) !== -1; }).length;
        if (abrToksCore.length > 0 && ovCore >= Math.ceil(abrToksCore.length / 2)) {
          rawState.pf_abroad_addr = '';
          if (rawState.pf_abroad_addr_he) {
            var heToksCore = String(rawState.pf_abroad_addr_he).replace(/[,.\-]/g, ' ').trim().split(/\s+/).filter(function(t) { return t.length >= 3; });
            var heOvCore = heToksCore.filter(function(t) { return ilNormCore.indexOf(t) !== -1; }).length;
            if (heOvCore > 0) rawState.pf_abroad_addr_he = '';
          }
        }
      }
      if (rawState.pf_tz && !rawState.pf_id_num) rawState.pf_id_num = rawState.pf_tz;
      if (rawState.pf_id_num && !rawState.pf_tz) rawState.pf_tz = rawState.pf_id_num;
      if (rawState.pf_prior_names && !rawState.pf_maiden_he) rawState.pf_maiden_he = rawState.pf_prior_names;
      if (rawState.pf_prior_names && !rawState.pf_maiden_surname_he) rawState.pf_maiden_surname_he = rawState.pf_prior_names;
      if (rawState.pf_prior_names && !rawState.pf_prev_surname_he) rawState.pf_prev_surname_he = rawState.pf_prior_names;
      if (rawState.pf_birth_country && (!rawState.pf_birth_city_he || !rawState.pf_birth_country_he)) {
        var bParts = String(rawState.pf_birth_country).split(',').map(function(x){ return x.trim(); }).filter(Boolean);
        if (bParts.length >= 2) {
          if (!rawState.pf_birth_city_he) rawState.pf_birth_city_he = bParts[0];
          if (!rawState.pf_birth_country_he) rawState.pf_birth_country_he = bParts[bParts.length - 1];
        } else if (bParts.length === 1) {
          if (!rawState.pf_birth_country_he) rawState.pf_birth_country_he = bParts[0];
        }
      }
      if (rawState.pf_entry_date_port && !rawState.pf_entry_date) {
        var ep = String(rawState.pf_entry_date_port).split(/[•|]/).map(function(x){ return x.trim(); });
        if (ep[0]) rawState.pf_entry_date = ep[0];
        if (ep[1] && !rawState.pf_border_station_he) rawState.pf_border_station_he = ep[1];
      }

      var IGNORED_DEFAULT_KEYS = { pf_active_form: 1, pf_target_branch: 1, pf_gender: 1, pf_marital: 1, pf_religion_nat: 1, pf_456_shvut: 1, pf_ash3_months: 1, pf_ash3_target_visa_he: 1, pf_ash3_target_visa_en: 1 };
      Object.keys(rawState).forEach(function(k) {
        if (k.indexOf('pf_') === 0) {
          var v = rawState[k];
          if (typeof v === 'string' && v.trim().length > 0) {
            userProvidedValues.add(v.trim());
            if (!IGNORED_DEFAULT_KEYS[k]) hasAnyUserField = true;
          } else if (Array.isArray(v) && v.length > 0) {
            hasAnyUserField = true;
          }
        }
      });
    }

    var ctx = await origCreate.call(this, pdfFile, rawState, loaderOpts);
    if (!isReal) return ctx;

    var origPut = ctx.put;
    ctx.put = function(pageIdx, text, x1, x2, y, opts) {
      if (!hasAnyUserField) return;
      var sVal = String(text === undefined || text === null ? '' : text).trim();
      if (!sVal) return;
      if (STRESS_DEMO_STRINGS.has(sVal) && !userProvidedValues.has(sVal)) return;
      return origPut(pageIdx, text, x1, x2, y, opts);
    };

    if (ctx.putComb) {
      var origPutComb = ctx.putComb;
      ctx.putComb = function(pageIdx, text, x1, x2, y, numCells, padNine) {
        if (!hasAnyUserField) return;
        var sVal = String(text === undefined || text === null ? '' : text).trim();
        if (!sVal) return;
        if (STRESS_DEMO_STRINGS.has(sVal) && !userProvidedValues.has(sVal)) return;
        return origPutComb(pageIdx, text, x1, x2, y, numCells, padNine);
      };
    }

    var origCheck = ctx.check;
    ctx.check = function(pageIdx, x, y, w, h, color) {
      if (!hasAnyUserField) return;
      return origCheck(pageIdx, x, y, w, h, color);
    };

    return ctx;
  };
})();
// === REAL-USER EXPORT INTERCEPTOR END ===

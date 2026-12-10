'use strict';
var core = require('./stamper_core.js');

async function stampMr14a(rawState, loaderOpts) {
  var ctx = await core.createStamperContext('mr14a_registry.pdf', rawState, loaderOpts);
  var s = ctx.s, put = ctx.put, check = ctx.check;
  var dob = ctx.dob, pIss = ctx.pIss, pExp = ctx.pExp, today = ctx.today;
  var il = ctx.il, abr = ctx.abr;

  function putIdGrid9(pageIdx, strVal, v10, y) {
    var digits = String(strVal || '').replace(/\D/g, '');
    if (!digits) return;
    var clean = digits.padStart(9, '0').slice(-9);
    for (var i = 0; i < 9; i++) {
      put(pageIdx, clean.charAt(i), v10[i] - 1.5, v10[i + 1] + 1.5, y, {
        align: 'center',
        size: 8.5,
        bold: true,
        noWrap: true
      });
    }
  }

  function putDateYMD_RTL(pageIdx, rawDate, fallbackStr, xLeft0, xDayMon, xMonYear, xRight1, y) {
    var candidate = '';
    if (rawDate && typeof rawDate === 'object') {
      candidate = String(rawDate.full || rawDate.todayFull || '').trim();
    } else {
      candidate = String(rawDate || '').trim();
    }
    if (!candidate && !s._isRealUser) {
      candidate = String(fallbackStr || '23/11/1994').trim();
    }
    if (!candidate) return;
    var parsed = core.splitIsoDate(candidate);
    var dd = parsed.d, mm = parsed.m, yyyy = parsed.y;
    if (!dd || !mm || !yyyy) {
      if (s._isRealUser) return;
      dd = '23'; mm = '11'; yyyy = '1994';
    }
    put(pageIdx, dd,   xLeft0,   xDayMon,  y, { align: 'center', size: 9.6, bold: true, noWrap: true });
    put(pageIdx, mm,   xDayMon,  xMonYear, y, { align: 'center', size: 9.6, bold: true, noWrap: true });
    put(pageIdx, yyyy, xMonYear, xRight1,  y, { align: 'center', size: 9.6, bold: true, noWrap: true });
  }

  var COL_RIGHT_9 = [380.75, 397.71, 414.67, 431.11, 448.15, 465.22, 482.14, 499.18, 515.74, 534.50];
  var COL_MID_9   = [207.93, 224.89, 241.85, 258.41, 275.33, 292.37, 309.41, 326.33, 342.91, 361.60];
  var COL_LEFT_9  = [34.74,  51.70,  68.66,  85.22,  102.26, 119.18, 136.22, 153.26, 169.70, 188.40];

  if (!s._isRealUser) {
    put(0, '*345678912*', 22.9, 163.1, 780.5, { align: 'center', size: 8.5, bold: true, noWrap: true });
  }
  put(0, s._isRealUser ? String(s.pf_id_num || s.pf_tz || '').trim() : (s.pf_id_num || '345678912'), 22.9, 163.1, 734.1, { align: 'center', size: 8.8, bold: true, noWrap: true });

  put(0, s._isRealUser ? String(s.pf_entry_date || '').trim() : (s.pf_entry_date || '01/09/2025'), 408.7, 544.1, 705.8, { align: 'center', size: 8.4, bold: true, noWrap: true });
  put(0, today.todayFull || '12/11/2026', 282.8, 408.7, 705.8, { align: 'center', size: 8.4, bold: true, noWrap: true });
  put(0, String(s.pf_status_reason_he || '').trim() || (s._isRealUser ? 'חוק השבות' : 'גיור / איחוד משפחות'), 163.1, 282.8, 705.8, { align: 'center', size: 7.5, wrapSize: 6.8, yWrapCenter: 711.0, lineShift: 3.6 });
  put(0, s._isRealUser ? String(s.pf_border_station_he || '').trim() : (s.pf_border_station_he || 'נתב"ג'), 22.9, 163.1, 705.8, { align: 'center', size: 8.2, noWrap: true });

  put(0, s.pf_surname_he || 'ליכטנשטיין-מנדלסון הורוביץ', 371.5, 544.1, 677.4, { align: 'center', size: 7.5, wrapSize: 6.8, yWrapCenter: 682.5, lineShift: 3.6 });
  put(0, s.pf_surname_en || 'LIECHTENSTEIN-MENDELSSOHN', 198.3, 371.5, 677.4, { align: 'center', size: 7.2, wrapSize: 6.5, yWrapCenter: 682.5, lineShift: 3.6 });
  put(0, s.pf_father_he  || 'מתתיהו יחזקאל נתנאל הורוביץ', 22.9, 198.3, 677.4, { align: 'center', size: 7.5, wrapSize: 6.8, yWrapCenter: 682.5, lineShift: 3.6 });

  put(0, s.pf_given_he  || 'דבורה לאה עמנואלה', 371.5, 544.1, 649.1, { align: 'center', size: 7.6, wrapSize: 6.8, yWrapCenter: 654.0, lineShift: 3.6 });
  put(0, s.pf_given_en  || 'DEVORAH LEAH EMMANUELLA', 198.3, 371.5, 649.1, { align: 'center', size: 7.2, wrapSize: 6.5, yWrapCenter: 654.0, lineShift: 3.6 });
  put(0, s.pf_mother_he || 'ברכה צפורה אלישבע הורוביץ', 22.9, 198.3, 649.1, { align: 'center', size: 7.5, wrapSize: 6.8, yWrapCenter: 654.0, lineShift: 3.6 });

  var maidenSur = String(s.pf_maiden_surname_he || s.pf_prior_names || '').trim();
  if (/^(none|n\/a|-)$/i.test(maidenSur)) maidenSur = 'ללא';
  var prevSur = String(s.pf_prev_surname_he || s.pf_prior_names || '').trim();
  if (/^(none|n\/a|-)$/i.test(prevSur)) prevSur = 'ללא';
  var prevGiv = String(s.pf_prev_given_he || '').trim();

  put(0, maidenSur || (!s._isRealUser ? 'כהן-צדיק' : 'ללא'), 371.5, 544.1, 620.7, { align: 'center', size: 7.8, noWrap: true });
  put(0, prevSur   || (!s._isRealUser ? 'כהן-צדיק' : 'ללא'), 198.3, 371.5, 620.7, { align: 'center', size: 7.8, noWrap: true });
  put(0, prevGiv   || 'ללא',                                 22.9,  198.3, 620.7, { align: 'center', size: 7.8, noWrap: true });

  var mrAbrPtsHe = String(s.pf_abroad_addr_he || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  var mrAbrCityHe = (mrAbrPtsHe.length >= 2 ? mrAbrPtsHe[mrAbrPtsHe.length - 2] : '') || ctx.abrCityHe || '';
  var mrAbrCtryHe = (mrAbrPtsHe.length >= 1 ? mrAbrPtsHe[mrAbrPtsHe.length - 1] : '') || ctx.abrCountryHe || '';
  var mrAbrComboHe = [mrAbrCityHe, mrAbrCtryHe].filter(Boolean).join(' - ') || (s._stressAllCheckboxes ? 'ליון - צרפת' : '');
  var originCtryHe = mrAbrCtryHe || String(s.pf_origin_country_he || '').trim() || (s._stressAllCheckboxes ? 'צרפת' : '');

  put(0, originCtryHe.replace(/,/g, ''), 371.5, 544.1, 592.4, { align: 'center', size: 8.0, noWrap: true });
  put(0, String(s.pf_citizenship || (!s._isRealUser ? 'צרפתית' : '')).replace(/,/g, ''), 198.3, 371.5, 592.4, { align: 'center', size: 8.0, noWrap: true });
  put(0, s.pf_pass_num || 'FR9876543', 22.9, 198.3, 592.4, { align: 'center', size: 8.5, bold: true, noWrap: true });

  putDateYMD_RTL(0, s.pf_dob || (dob && dob.full), '23/11/1994', 415.0, 447.0, 482.0, 532.0, 561.5);

  var hebStrFull = String((dob && dob.heb) || (!s._isRealUser ? 'כ״ז בכסלו תשנ״ה' : '')).trim();
  var hebParts = hebStrFull ? hebStrFull.split(/\s+/) : [];
  var hDay = String(s.pf_dob_heb_day || '').trim() || hebParts[0] || (!s._isRealUser ? 'כ״ז' : '');
  var hMon = String(s.pf_dob_heb_mon || '').trim() || hebParts[1] || (!s._isRealUser ? 'בכסלו' : '');
  var hYr  = String(s.pf_dob_heb_yr  || '').trim() || hebParts.slice(2).join(' ') || (!s._isRealUser ? 'תשנ״ה' : '');

  put(0, hDay, 356.0, 390.0, 561.5, { align: 'center', size: 8.8, bold: true, noWrap: true });
  put(0, hMon, 319.0, 356.0, 561.5, { align: 'center', size: 8.8, bold: true, noWrap: true });
  put(0, hYr,  276.0, 319.0, 561.5, { align: 'center', size: 8.8, bold: true, noWrap: true });

  var bPartsFallback = String(s.pf_birth_country || '').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
  var bCityHe = String(s.pf_birth_city_he || '').trim() || (bPartsFallback.length >= 2 ? bPartsFallback[0] : '') || (s._stressAllCheckboxes ? 'ליון' : '');
  var bCtryHe = String(s.pf_birth_country_he || '').trim() || (bPartsFallback.length >= 1 ? bPartsFallback[bPartsFallback.length - 1] : '') || (s._stressAllCheckboxes ? 'צרפת' : '');

  put(0, bCityHe.replace(/,/g, ''), 145.0, 248.0, 562.5, { align: 'center', size: 8.0, noWrap: true });
  put(0, bCtryHe.replace(/,/g, ''), 28.0,  132.0, 562.5, { align: 'center', size: 8.0, noWrap: true });

  put(0, ctx.natHe || (!s._isRealUser ? 'יהודייה' : ''), 364.9, 544.1, 524.4, { align: 'center', size: 8.0, noWrap: true });
  put(0, ctx.relHe || (!s._isRealUser ? 'יהודית' : ''), 212.0, 364.9, 524.4, { align: 'center', size: 8.0, noWrap: true });
  var shvutClause = String(s.pf_shvut_clause_he || '').trim() || (/4א|4A/i.test(String(s.pf_456_shvut || '')) ? 'סעיף 4א' : 'סעיף 4ב לחוק השבות');
  var shvutRel    = String(s.pf_shvut_rel_he || '').trim() || (!s._isRealUser ? 'עצמי (זכאי)' : '');
  put(0, shvutClause, 112.0, 212.0, 524.4, { align: 'center', size: 7.4, noWrap: true });
  put(0, shvutRel,    22.9,  112.0, 524.4, { align: 'center', size: 7.4, noWrap: true });

  put(0, (il.city || (!s._isRealUser ? 'חיפה' : '')).replace(/,/g, ''), 420.2, 544.1, 484.0, { align: 'center', size: 8.0, noWrap: true });
  put(0, (il.street || (!s._isRealUser ? 'רחוב הרצל' : '')).replace(/,/g, ''), 250.6, 420.2, 484.0, { align: 'center', size: 8.0, noWrap: true });
  put(0, il.houseNum || (!s._isRealUser ? '42' : ''), 198.3, 250.6, 484.0, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, il.entrance || (!s._isRealUser ? 'א' : ''),  145.6, 198.3, 484.0, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, il.apt || (!s._isRealUser ? '9' : ''),       88.0,  145.6, 484.0, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, il.zip || (!s._isRealUser ? '3321400' : ''), 22.9,  88.0,  484.0, { align: 'center', size: 8.0, bold: true, noWrap: true });

  if (s._stressAllCheckboxes) {
    check(0, 528.9, 458.2, 7.1, 7.1, 'blue');
    check(0, 528.9, 446.5, 7.1, 7.1, 'blue');
    check(0, 481.7, 458.2, 7.1, 7.1, 'blue');
    check(0, 481.7, 446.1, 7.1, 7.1, 'blue');
    check(0, 434.5, 458.2, 7.1, 7.1, 'blue');
    check(0, 434.5, 446.1, 7.1, 7.1, 'blue');
    check(0, 376.9, 469.6, 7.1, 7.1, 'blue');
    check(0, 376.9, 458.7, 7.1, 7.1, 'blue');
    check(0, 376.9, 447.8, 7.1, 7.1, 'blue');
  } else {
    check(0, 528.9, ctx.isFemale ? 446.5 : 458.2, 7.1, 7.1, 'blue');
    if (ctx.isMarried) check(0, 481.7, 446.1, 7.1, 7.1, 'blue');
    else if (ctx.isDiv) check(0, 434.5, 458.2, 7.1, 7.1, 'blue');
    else if (ctx.isWid) check(0, 434.5, 446.1, 7.1, 7.1, 'blue');
    else check(0, 481.7, 458.2, 7.1, 7.1, 'blue');
    check(0, 376.9, ctx.isMarried ? 469.6 : 447.8, 7.1, 7.1, 'blue');
  }

  put(0, s._isRealUser ? String(s.pf_edu_years || '').trim() : (s.pf_edu_years || '16'), 250.6, 311.6, 449.4, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, s._isRealUser ? String(s.pf_occupation_he || '').trim() : (s.pf_occupation_he || 'אדריכלית נוף בכירה'), 145.6, 250.6, 449.4, { align: 'center', size: 7.5, wrapSize: 6.8, yWrapCenter: 454.5, lineShift: 3.6 });
  put(0, s._isRealUser ? String(s.pf_foreign_grandfather || '').trim() : (s.pf_foreign_grandfather || 'אליעזר מנחם מונטפיורי'), 22.9, 145.6, 449.4, { align: 'center', size: 7.4, wrapSize: 6.6, yWrapCenter: 454.5, lineShift: 3.6 });

  putDateYMD_RTL(0, s.pf_marriage_date, '14/08/2022', 430.0, 464.0, 500.0, 538.0, 423.5);
  put(0, (String(s.pf_marriage_place_he || '').trim() || (s._stressAllCheckboxes ? 'ליון - צרפת' : '')).replace(/,/g, ''), 297.1, 420.2, 412.5, { align: 'center', size: 7.8, noWrap: true });
  put(0, String(s.pf_prev_status_il_he || '').trim() || 'ב/2 תייר', 120.9, 297.1, 412.5, { align: 'center', size: 8.0, noWrap: true });

  if (s._stressAllCheckboxes) {
    check(0, 105.9, 422.8, 7.1, 7.1, 'blue');
    check(0, 105.9, 411.1, 7.1, 7.1, 'blue');
  }

  put(0, mrAbrComboHe.replace(/,/g, ''), 399.3, 544.1, 385.6, { align: 'center', size: 7.8, noWrap: true });
  put(0, String(s.pf_requested_status_he || '').trim() || 'עולה (לפי חוק השבות)', 268.0, 399.3, 385.6, { align: 'center', size: 7.6, noWrap: true });
  put(0, s._isRealUser ? String(s.pf_req_num || '').trim() : (s.pf_req_num || '2026-98412'), 94.7, 268.0, 385.6, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, s._isRealUser ? '' : (s.pf_citizenship_code || '314'), 22.9, 94.7, 385.6, { align: 'center', size: 8.2, bold: true, noWrap: true });

  putIdGrid9(0, s._isRealUser ? String(s.pf_father_tz || '').trim() : (s.pf_father_tz || '012345674'), COL_RIGHT_9, 354.2);
  putIdGrid9(0, s._isRealUser ? String(s.pf_mother_tz || '').trim() : (s.pf_mother_tz || '023456782'), COL_MID_9,   354.2);
  putIdGrid9(0, s._isRealUser ? String(s.pf_sp_tz     || '').trim() : (s.pf_sp_tz     || '034567890'), COL_LEFT_9,  354.2);

  var kidCoords = [
    { col: COL_RIGHT_9, y: 314.1, fallback: '301111119' },
    { col: COL_MID_9,   y: 314.1, fallback: '302222227' },
    { col: COL_LEFT_9,  y: 314.1, fallback: '303333335' },
    { col: COL_RIGHT_9, y: 284.9, fallback: '304444443' },
    { col: COL_MID_9,   y: 284.9, fallback: '305555550' },
    { col: COL_LEFT_9,  y: 284.9, fallback: '306666668' },
    { col: COL_RIGHT_9, y: 256.6, fallback: '307777776' },
    { col: COL_MID_9,   y: 256.6, fallback: '308888884' },
    { col: COL_LEFT_9,  y: 256.6, fallback: '309999992' }
  ];
  var kids = Array.isArray(ctx.kids) ? ctx.kids : [];
  for (var k = 0; k < 9; k++) {
    var kId = (kids[k] && (kids[k].tz || kids[k].id || kids[k].id_num || kids[k].pass_num)) || (s._stressAllCheckboxes ? kidCoords[k].fallback : '');
    if (kId && /^\d+$/.test(String(kId).trim())) putIdGrid9(0, kId, kidCoords[k].col, kidCoords[k].y);
  }

  put(0, s._isRealUser ? String(s.pf_border_station_he || '').trim() : (s.pf_border_station_he || 'נתב"ג'), 399.3, 544.1, 230.7, { align: 'center', size: 8.0, noWrap: true });
  put(0, s.pf_pass_num || 'FR9876543', 399.3, 544.1, 204.4, { align: 'center', size: 8.2, bold: true, noWrap: true });
  put(0, mrAbrComboHe.replace(/,/g, ''), 399.3, 544.1, 178.1, { align: 'center', size: 7.8, noWrap: true });
  put(0, pIss.full || (!s._isRealUser ? '10/03/2024' : ''), 399.3, 544.1, 151.8, { align: 'center', size: 8.0, noWrap: true });
  put(0, pExp.full || (!s._isRealUser ? '09/03/2034' : ''), 399.3, 544.1, 125.7, { align: 'center', size: 8.0, noWrap: true });

  put(0, s._isRealUser ? String(s.pf_visa_num || s.pf_req_num || '').trim() : (s.pf_visa_num || s.pf_req_num || '2026-98412'), 250.6, 399.3, 230.7, { align: 'center', size: 8.0, noWrap: true });
  put(0, 'ב/2 תייר', 250.6, 399.3, 204.4, { align: 'center', size: 8.0, noWrap: true });
  put(0, (ctx.branchCity || il.city || (!s._isRealUser ? 'חיפה' : '')).replace(/,/g, ''), 250.6, 399.3, 178.1, { align: 'center', size: 8.0, noWrap: true });
  put(0, s._isRealUser ? String(s.pf_entry_date || '').trim() : (s.pf_entry_date || '01/09/2025'), 250.6, 399.3, 151.8, { align: 'center', size: 8.0, noWrap: true });
  put(0, s._isRealUser ? '' : (today.todayFull || '12/11/2026'), 250.6, 399.3, 125.7, { align: 'center', size: 8.0, noWrap: true });

  if (s._stressAllCheckboxes) {
    put(0, 'ללא הסתייגויות — כל הפרטים לעיל נכונים ומדויקים.', 22.9, 250.6, 215.5, { align: 'center', size: 7.4, noWrap: true });
    put(0, 'נבדקו מסמכי מקור בלשכת רשות האוכלוסין.', 22.9, 250.6, 196.5, { align: 'center', size: 7.4, noWrap: true });
    put(0, 'תיק גיור / מעמד אושר לרישום.', 22.9, 250.6, 181.0, { align: 'center', size: 7.4, noWrap: true });
    put(0, 'לשכת חיפה — רשות האוכלוסין', 22.9, 250.6, 118.0, { align: 'center', size: 7.8, bold: true, noWrap: true });
    put(0, s.pf_sp_tz || '034567890', 22.9, 145.6, 82.0, { align: 'center', size: 8.4, bold: true, noWrap: true });
  }

  putDateYMD_RTL(0, (s.pf_reg_date && String(s.pf_reg_date).trim()) || (today && today.todayFull), '12/11/2026', 415.0, 449.0, 484.0, 528.0, 51.0);
  if (s._stressAllCheckboxes) {
    put(0, 'אביגיל גולדשמיט', 270.5, 393.6, 43.0, { align: 'center', size: 8.0, bold: true, noWrap: true });
    put(0, 'שמואל גולדשמיט', 145.6, 270.5, 43.0, { align: 'center', size: 8.0, bold: true, noWrap: true });
    put(0, 'פקידי מרשם — חיפה', 22.9, 145.6, 43.0, { align: 'center', size: 7.8, bold: true, noWrap: true });
  }

  return await ctx.pdfDoc.save();
}

module.exports = { stampMr14a: stampMr14a, stampAuto: stampMr14a };

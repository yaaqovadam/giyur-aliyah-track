window.normalizeGatSkuCode = function(rawSku) {
  var s = String(rawSku || '').trim();
  var map = {
    'forms_90d_89': 'forms_90d_89',
    'forms_89': 'forms_90d_89',
    'forms_life_149': 'forms_life_149',
    'forms_149': 'forms_life_149',
    'bd_suite_90d_149': 'bd_suite_90d_149',
    'bd_suite_life_249': 'bd_suite_life_249',
    'couples_90d_129': 'couples_90d_129',
    'couples_life_229': 'couples_life_229',
    'suite_solo_90d_249': 'suite_solo_90d_249',
    'suite_solo_life_399': 'suite_solo_life_399',
    'suite_solo': 'suite_solo_life_399',
    'vip_couple_649': 'vip_couple_649',
    'concierge_notary_249': 'concierge_notary_249',
    'concierge_notary_349': 'concierge_notary_349',
    'concierge_escort_649': 'concierge_escort_649',
    'concierge_audit_249': 'concierge_notary_249'
  };
  return map[s] || s;
};
/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_3_doc_vault_consultative_v5.js
 * Blocks: 27..29 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 27 (L8088..L9885)] ==================== */
try {
// ============================================================================
(function initUnifiedDocumentVaultBridge() {
  const IDB_NAME = "gat_doc_vault_idb_v1";
  const LEGACY_IDB_NAMES = ["gat_doc_vault_v1", "gat_vault_idb", "gat_docs_vault"];
  const STORE_NAME = "docs";
  const TOMBSTONE_KEY = "gat_deleted_vault_slots_v1";
  window._gatProfileUploadOwner = window._gatProfileUploadOwner || "me";

  const LOCK_I18N = {
    en: {
      lockedSuffix: "🔒 Already Uploaded (Delete in Vault First to Re-Upload)",
      lockedAlertTitle: "🔒 Document Already Uploaded",
      lockedAlertBody: "You already uploaded this document. To replace it with a new file, please delete the existing document (🗑️) in your Vault above or in your Profile (👤) first, then re-upload.",
      openProfileBtn: "👤 Open My Profile Vault to Delete",
      cancelBtn: "Close",
      incWarn: "⚠️ FLAGGED INCOMPLETE (Clerk Rejection Risk)",
      seeWhyBtn: "🔎 See Why",
      addPageBtn: "➕ Add Missing Page",
      meOpt: "🌍 Foreign Applicant",
      partnerOpt: "🇮🇱 Israeli Spouse / Sponsor",
      bothOpt: "💑 Both (Couple)",
      profPartyLbl: "1. Select Who You Are Uploading For:",
      profUploadBtn: "➕ Upload / Scan New Document to Vault",
      tapSwitchHint: "Step 1 = 🌍 Foreign Applicant • Step 3 = 🇮🇱 Israeli Spouse/Sponsor (tap badge to switch)",
      spinTitle: "🤖 AI Forensic Scanner Analyzing Document...",
      spinSub: "Extracting Hebrew/Latin fields & checking Misrad HaPanim rules",
      spinRem: "⏱️ {s}s remaining...",
      vaultBannerHdr: "📂 Uploaded Documents in Your Vault ({n}) — View, Download or Delete:",
      profVaultHdr: "📂 Uploaded Documents ({n}):",
      delAllBtn: "🗑️ Delete All ({n}) & Reset",
      emptyVaultMsg: "No documents uploaded yet. Select who you are uploading for below and tap Upload:",
      incBadgeBtn: "⚠️ INCOMPLETE — Tap Why",
      compBadge: "✅ Complete",
      viewBtn: "👁️ View",
      saveBtn: "📥 Save",
      pageBtn: "➕ Page",
      delToReup: "Delete (🗑️) to Re-Upload",
      whyModalTitle: "⚠️ Why This Document Is Flagged Incomplete",
      upMissingBtn: "➕ Upload Missing Page / Unfolded Sefach",
      viewScanBtn: "👁️ View Scan",
      confirmDelOne: "Delete this uploaded document from your Vault?",
      confirmDelAll: "Delete ALL uploaded documents from your Vault and clear auto-filled form fields?",
      legacyReupAlert: "This document was scanned before Vault file storage was enabled. Delete it (🗑️) and re-upload once to store its full pages in your Vault.",
      pageOf: "Page {i} of {n}",
      rsnSefach: "Folded or Partial Sefach (ספח): Misrad HaPanim requires the ENTIRE unfolded 6–8 square paper Sefach (showing Registered Address, Marital Status, Spouse Name/ID, and the unfolded Children grid) + the main ID card.",
      rsnMarBody: "Standalone Apostille Cover Page Only — Actual Marriage Certificate Missing: You uploaded the Hague Apostille page (e.g. Page 1), but the underlying Marriage Certificate page itself (showing both spouses' names and the marriage date) is missing! Misrad HaPanim requires BOTH the Certificate page AND the Apostille page. Tap '+ Page' to attach the Marriage Certificate page(s).",
      rsnMarApos: "Missing Hague Apostille Page: Foreign marriage certificates require an attached 10-point Hague Apostille ('Convention de La Haye du 5 octobre 1961') page (a county/state seal alone is rejected by Misrad HaPanim). Tap '+ Page' to attach the Apostille.",
      rsnBirthShort: "Short-Form Birth Certificate Rejected: Must be an unabridged Long-Form Birth Certificate listing BOTH Father's and Mother's full names.",
      rsnBirthApos: "Missing Hague Apostille on Birth Certificate: Foreign birth certificates require an attached Hague Apostille."
    },
    he: {
      lockedSuffix: "🔒 כבר הועלה (כדי להעלות מחדש יש למחוק תחילה בכספת 🗑️)",
      lockedAlertTitle: "🔒 מסמך זה כבר הועלה למערכת",
      lockedAlertBody: "כבר העליתם מסמך זה. כדי להחליף אותו בקובץ חדש, יש למחוק את המסמך הקיים (🗑️) בכספת המסמכים למעלה או בפרופיל האישי (👤) ואז להעלות מחדש.",
      openProfileBtn: "👤 פתיחת כספת המסמכים בפרופיל למחיקה",
      cancelBtn: "סגור",
      incWarn: "⚠️ סומן כחלקי / חסר (סיכון לדחייה בלשכה)",
      seeWhyBtn: "🔎 למה סומן כחסר?",
      addPageBtn: "➕ הוספת עמוד חסר / ספח פתוח",
      meOpt: "👤 אני (מבקש/ת)",
      partnerOpt: "🇮🇱 בן/בת הזוג הישראלי/ת (שלב 3)",
      bothOpt: "💑 שני בני הזוג",
      profPartyLbl: "1. בחרו עבור מי אתם מעלים את המסמך:",
      profUploadBtn: "➕ העלאה / סריקת מסמך חדש לכספת",
      tapSwitchHint: "לחצו על 👤 אני / 👥 בן זוג בכל כרטיס כדי לשנות שיוך",
      spinTitle: "🤖 סורק ה-AI בודק ומחלץ נתונים מהמסמך...",
      spinSub: "מחלץ שדות בעברית ובאנגלית ובודק תקינות מול נהלי משרד הפנים",
      spinRem: "⏱️ נותרו {s} שניות...",
      vaultBannerHdr: "📂 מסמכים שהועלו לכספת ({n}) — צפייה, הורדה או מחיקה:",
      profVaultHdr: "📂 מסמכים שמורים בכספת ({n}):",
      delAllBtn: "🗑️ מחיקת הכל ({n}) ואיפוס",
      emptyVaultMsg: "טרם הועלו מסמכים לכספת. בחרו עבור מי המסמך למטה ולחצו על העלאה:",
      incBadgeBtn: "⚠️ חסר / חלקי — לחצו לפירוט",
      compBadge: "✅ תקין ומלא",
      viewBtn: "👁️ צפייה",
      saveBtn: "📥 שמירה",
      pageBtn: "➕ עמוד",
      delToReup: "מחקו (🗑️) להעלאה מחדש",
      whyModalTitle: "⚠️ מדוע מסמך זה סומן כחסר / חלקי",
      upMissingBtn: "➕ העלאת עמוד חסר / ספח פתוח",
      viewScanBtn: "👁️ צפייה בקובץ",
      confirmDelOne: "האם למחוק מסמך זה מכספת המסמכים?",
      confirmDelAll: "האם למחוק את כל המסמכים מהכספת ולאפס את השדות שמולאו אוטומטית?",
      legacyReupAlert: "מסמך זה נסרק לפני הפעלת שמירת הקבצים המלאה. מחקו אותו (🗑️) והעלו מחדש כדי לשמור את כל העמודים בכספת.",
      pageOf: "עמוד {i} מתוך {n}",
      rsnSefach: "ספח תעודת זהות מקופל או חלקי: משרד הפנים דורש צילום של הספח פתוח לחלוטין (כל 6–8 המשבצות: כתובת, מצב אישי, בן/בת זוג וילדים) יחד עם תעודת הזהות.",
      rsnMarBody: "הועלה דף אפוסטיל בלבד — תעודת הנישואין עצמה חסרה: העליתם את דף האפוסטיל (למשל עמוד 1), אך דף תעודת הנישואין עצמו (עם שמות שני בני הזוג ותאריך הנישואין) חסר! לחצו על '+ עמוד' לצירוף התעודה.",
      rsnMarApos: "חסר דף אפוסטיל (Hague Apostille): תעודת נישואין זרה חייבת לכלול דף אפוסטיל רשמי לפי אמנת האג 1961 (חותמת מחוז/רשם בלבד נדחית במשרד הפנים). לחצו על '+ עמוד' להוספת האפוסטיל.",
      rsnBirthShort: "תעודת לידה מקוצרת נדחית: חובה לצרף תעודת לידה מלאה (Long-Form) המציינת את שם האב המלא ושם האם המלא.",
      rsnBirthApos: "חסר אפוסטיל על תעודת הלידה: תעודת לידה זרה חייבת לשאת חותמת אפוסטיל."
    },
    fr: {
      lockedSuffix: "🔒 Déjà Téléversé (Supprimez d'abord 🗑️ pour remplacer)",
      lockedAlertTitle: "🔒 Document Déjà Téléversé",
      lockedAlertBody: "Vous avez déjà téléversé ce document. Pour le remplacer, supprimez-le d'abord (🗑️) dans votre Coffre, puis téléversez le nouveau fichier.",
      openProfileBtn: "👤 Ouvrir Mon Coffre Profil pour Supprimer",
      cancelBtn: "Fermer",
      incWarn: "⚠️ DOCUMENT INCOMPLET (Risque de Rejet)",
      seeWhyBtn: "🔎 Voir Pourquoi",
      addPageBtn: "➕ Ajouter Page Manquante",
      meOpt: "👤 Moi",
      partnerOpt: "👥 Conjoint(e)",
      bothOpt: "💑 Couple",
      profPartyLbl: "1. Sélectionnez pour qui vous téléversez :",
      profUploadBtn: "➕ Téléverser / Scanner un Document",
      tapSwitchHint: "Touchez 👤 Moi / 👥 Conjoint pour réattribuer",
      spinTitle: "🤖 Analyse IA du document en cours...",
      spinSub: "Extraction des champs et vérification des règles PIBA",
      spinRem: "⏱️ {s}s restantes...",
      vaultBannerHdr: "📂 Documents dans votre Coffre ({n}) — Voir, Télécharger ou Supprimer :",
      profVaultHdr: "📂 Documents Téléversés ({n}) :",
      delAllBtn: "🗑️ Tout Supprimer ({n}) & Réinitialiser",
      emptyVaultMsg: "Aucun document téléversé. Sélectionnez la personne ci-dessous et cliquez sur Téléverser :",
      incBadgeBtn: "⚠️ INCOMPLET — Voir Pourquoi",
      compBadge: "✅ Complet",
      viewBtn: "👁️ Voir",
      saveBtn: "📥 Enregistrer",
      pageBtn: "➕ Page",
      delToReup: "Supprimer (🗑️) pour remplacer",
      whyModalTitle: "⚠️ Pourquoi ce document est signalé incomplet",
      upMissingBtn: "➕ Ajouter la Page Manquante / Sefach Déplié",
      viewScanBtn: "👁️ Voir le Scan",
      confirmDelOne: "Supprimer ce document de votre Coffre ?",
      confirmDelAll: "Supprimer TOUS les documents de votre Coffre et réinitialiser les champs pré-remplis ?",
      legacyReupAlert: "Supprimez ce document (🗑️) et téléversez-le à nouveau pour stocker toutes ses pages dans votre Coffre.",
      pageOf: "Page {i} sur {n}",
      rsnSefach: "Sefach plié ou partiel (ספח) : Le Misrad HaPanim exige le Sefach entièrement déplié (les 6 à 8 cases : adresse, statut marital, conjoint et enfants) + la carte d'identité.",
      rsnMarBody: "Page d'Apostille seule — Acte de Mariage manquant : Vous avez téléversé la page d'Apostille, mais l'acte de mariage lui-même (avec les noms des deux époux et la date) est manquant ! Touchez '+ Page' pour l'ajouter.",
      rsnMarApos: "Apostille de La Haye manquante : Les actes de mariage étrangers exigent une Apostille officielle ('Convention de La Haye du 5 octobre 1961'). Touchez '+ Page' pour ajouter l'Apostille.",
      rsnBirthShort: "Extrait de naissance abrégé rejeté : Doit être une copie intégrale (Long-Form) mentionnant les noms complets du père ET de la mère.",
      rsnBirthApos: "Apostille de La Haye manquante sur l'acte de naissance."
    },
    es: {
      lockedSuffix: "🔒 Ya Subido (Elimínelo primero 🗑️ para reemplazar)",
      lockedAlertTitle: "🔒 Documento Ya Subido",
      lockedAlertBody: "Ya subió este documento. Para reemplazarlo, elimínelo primero (🗑️) en su Bóveda y luego vuelva a subirlo.",
      openProfileBtn: "👤 Abrir Bóveda de Perfil para Eliminar",
      cancelBtn: "Cerrar",
      incWarn: "⚠️ MARCADO INCOMPLETO (Riesgo de Rechazo)",
      seeWhyBtn: "🔎 Ver Por Qué",
      addPageBtn: "➕ Añadir Página Faltante",
      meOpt: "👤 Yo",
      partnerOpt: "🇮🇱 Cónyuge / Garante Israelí",
      bothOpt: "💑 Ambos (Pareja)",
      profPartyLbl: "1. Seleccione para quién sube el documento:",
      profUploadBtn: "➕ Subir / Escanear Nuevo Documento",
      tapSwitchHint: "Toque 👤 Yo / 👥 Pareja para cambiar titular",
      spinTitle: "🤖 Escáner IA analizando documento...",
      spinSub: "Extrayendo campos y verificando requisitos de Misrad HaPanim",
      spinRem: "⏱️ {s}s restantes...",
      vaultBannerHdr: "📂 Documentos en su Bóveda ({n}) — Ver, Descargar o Eliminar:",
      profVaultHdr: "📂 Documentos Subidos ({n}):",
      delAllBtn: "🗑️ Eliminar Todo ({n}) y Reiniciar",
      emptyVaultMsg: "Aún no hay documentos subidos. Seleccione para quién sube abajo y toque Subir:",
      incBadgeBtn: "⚠️ INCOMPLETO — Ver Por Qué",
      compBadge: "✅ Completo",
      viewBtn: "👁️ Ver",
      saveBtn: "📥 Guardar",
      pageBtn: "➕ Pág.",
      delToReup: "Eliminar (🗑️) para resubir",
      whyModalTitle: "⚠️ Por qué este documento está marcado como incompleto",
      upMissingBtn: "➕ Subir Página Faltante / Sefaj Desplegado",
      viewScanBtn: "👁️ Ver Escaneo",
      confirmDelOne: "¿Eliminar este documento de su Bóveda?",
      confirmDelAll: "¿Eliminar TODOS los documentos de su Bóveda y limpiar los campos autocompletados?",
      legacyReupAlert: "Elimine este documento (🗑️) y vuelva a subirlo una vez para guardar todas sus páginas en su Bóveda.",
      pageOf: "Página {i} de {n}",
      rsnSefach: "Sefaj doblado o parcial (ספח): Misrad HaPanim exige el Sefaj completamente desplegado (las 6–8 casillas: dirección, estado civil, cónyuge e hijos) + la tarjeta de identidad.",
      rsnMarBody: "Solo portada de Apostilla — Falta el Certificado de Matrimonio: Subió la hoja de Apostilla, pero falta la página del Certificado de Matrimonio (con los nombres de ambos cónyuges y la fecha). Toque '+ Pág.' para adjuntarlo.",
      rsnMarApos: "Falta la página de Apostilla de La Haya: Los certificados de matrimonio extranjeros requieren una Apostilla oficial ('Convention de La Haye du 5 octobre 1961'). Toque '+ Pág.' para añadir la Apostilla.",
      rsnBirthShort: "Certificado de nacimiento abreviado rechazado: Debe ser una copia literal completa (Long-Form) con los nombres completos del padre Y de la madre.",
      rsnBirthApos: "Falta la Apostilla de La Haya en el Certificado de Nacimiento."
    },
    de: {
      lockedSuffix: "🔒 Bereits Hochgeladen (Zum Ersetzen erst löschen 🗑️)",
      lockedAlertTitle: "🔒 Dokument Bereits Hochgeladen",
      lockedAlertBody: "Sie haben dieses Dokument bereits hochgeladen. Um es zu ersetzen, löschen Sie es bitte zuerst (🗑️) im Dokumenten-Tresor.",
      openProfileBtn: "👤 Profil-Tresor zum Löschen Öffnen",
      cancelBtn: "Schließen",
      incWarn: "⚠️ UNVOLLSTÄNDIG (Ablehnungsrisiko)",
      seeWhyBtn: "🔎 Warum?",
      addPageBtn: "➕ Fehlende Seite Hinzufügen",
      meOpt: "👤 Ich",
      partnerOpt: "🇮🇱 Israelischer Partner",
      bothOpt: "💑 Beide (Paar)",
      profPartyLbl: "1. Wählen Sie, für wen Sie hochladen:",
      profUploadBtn: "➕ Neues Dokument Hochladen / Scannen",
      tapSwitchHint: "Tippen Sie auf 👤 Ich / 👥 Partner zum Ändern",
      spinTitle: "🤖 KI-Scanner analysiert Dokument...",
      spinSub: "Felder werden extrahiert & PIBA-Vorgaben geprüft",
      spinRem: "⏱️ Noch {s}s...",
      vaultBannerHdr: "📂 Dokumente in Ihrem Tresor ({n}) — Ansehen, Speichern oder Löschen:",
      profVaultHdr: "📂 Hochgeladene Dokumente ({n}):",
      delAllBtn: "🗑️ Alle Löschen ({n}) & Zurücksetzen",
      emptyVaultMsg: "Noch keine Dokumente hochgeladen. Wählen Sie unten die Person aus und tippen Sie auf Hochladen:",
      incBadgeBtn: "⚠️ UNVOLLSTÄNDIG — Warum?",
      compBadge: "✅ Vollständig",
      viewBtn: "👁️ Ansehen",
      saveBtn: "📥 Speichern",
      pageBtn: "➕ Seite",
      delToReup: "Löschen (🗑️) zum Neu-Hochladen",
      whyModalTitle: "⚠️ Warum dieses Dokument als unvollständig markiert ist",
      upMissingBtn: "➕ Fehlende Seite / Aufgeklappten Sefach Hochladen",
      viewScanBtn: "👁️ Scan Ansehen",
      confirmDelOne: "Dieses Dokument aus Ihrem Tresor löschen?",
      confirmDelAll: "ALLE Dokumente aus Ihrem Tresor löschen und automatisch ausgefüllte Formularfelder zurücksetzen?",
      legacyReupAlert: "Bitte löschen Sie dieses Dokument (🗑️) und laden Sie es erneut hoch, um alle Seiten im Tresor zu speichern.",
      pageOf: "Seite {i} von {n}",
      rsnSefach: "Gefalteter oder unvollständiger Sefach (ספח): Misrad HaPanim verlangt den komplett aufgeklappten Papier-Sefach (alle 6–8 Felder: Adresse, Familienstand, Ehepartner und Kinder) + den Hauptausweis.",
      rsnMarBody: "Nur Apostille-Deckblatt — Heiratsurkunde fehlt: Sie haben das Apostille-Blatt hochgeladen, aber die eigentliche Heiratsurkunde (mit beiden Namen und Hochzeitsdatum) fehlt! Tippen Sie auf '+ Seite', um die Urkunde hinzuzufügen.",
      rsnMarApos: "Haager Apostille fehlt: Ausländische Heiratsurkunden benötigen eine offizielle 10-Punkte Haager Apostille ('Convention de La Haye du 5 octobre 1961'). Tippen Sie auf '+ Seite', um die Apostille hinzuzufügen.",
      rsnBirthShort: "Kurzform-Geburtsurkunde abgelehnt: Muss eine vollständige Geburtsurkunde (Long-Form) mit den Namen von Vater UND Mutter sein.",
      rsnBirthApos: "Haager Apostille auf der Geburtsurkunde fehlt."
    },
    ru: {
      lockedSuffix: "🔒 Уже загружено (Сначала удалите 🗑️ для замены)",
      lockedAlertTitle: "🔒 Документ уже загружен",
      lockedAlertBody: "Вы уже загрузили этот документ. Чтобы заменить его, сначала удалите текущий документ (🗑️) в Хранилище.",
      openProfileBtn: "👤 Открыть Профиль для удаления",
      cancelBtn: "Закрыть",
      incWarn: "⚠️ ДОКУМЕНТ НЕПОЛНЫЙ (Риск отказа в МВД)",
      seeWhyBtn: "🔎 Подробнее",
      addPageBtn: "➕ Добавить страницу",
      meOpt: "🌍 Иностранный заявитель",
      partnerOpt: "👥 Супруг(а) / Партнёр",
      bothOpt: "💑 Оба супруга",
      profPartyLbl: "1. Выберите, чей документ вы загружаете:",
      profUploadBtn: "➕ Загрузить / Сканировать документ",
      tapSwitchHint: "Нажмите 👤 Я / 👥 Партнёр на карточке для смены",
      spinTitle: "🤖 ИИ-сканер проверяет документ...",
      spinSub: "Извлечение данных и проверка требований МВД Израиля",
      spinRem: "⏱️ Осталось {s} сек...",
      vaultBannerHdr: "📂 Документы в Хранилище ({n}) — Просмотр, Скачивание или Удаление:",
      profVaultHdr: "📂 Загруженные документы ({n}):",
      delAllBtn: "🗑️ Удалить все ({n}) и сбросить",
      emptyVaultMsg: "Документы еще не загружены. Выберите получателя ниже и нажмите Загрузить:",
      incBadgeBtn: "⚠️ НЕПОЛНЫЙ — Почему?",
      compBadge: "✅ Полный",
      viewBtn: "👁️ Вид",
      saveBtn: "📥 Скачать",
      pageBtn: "➕ Стр.",
      delToReup: "Удалите (🗑️) для перезагрузки",
      whyModalTitle: "⚠️ Почему документ помечен как неполный",
      upMissingBtn: "➕ Добавить страницу / развернутый Сефах",
      viewScanBtn: "👁️ Посмотреть скан",
      confirmDelOne: "Удалить этот документ из вашего Хранилища?",
      confirmDelAll: "Удалить ВСЕ документы из Хранилища и очистить заполненные поля анкет?",
      legacyReupAlert: "Удалите этот документ (🗑️) и загрузите заново, чтобы сохранить все его страницы в Хранилище.",
      pageOf: "Стр. {i} из {n}",
      rsnSefach: "Сложенный или неполный Сефах (ספח): МВД Израиля требует полностью развернутый бумажный Сефах (все 6–8 секций: адрес, семейное положение, супруг и дети) + основное удостоверение.",
      rsnMarBody: "Загружен только лист Апостиля — само Свидетельство о браке отсутствует: Вы загрузили страницу Апостиля, но само Свидетельство о браке (с именами супругов и датой брака) отсутствует! Нажмите '+ Стр.', чтобы добавить свидетельство.",
      rsnMarApos: "Отсутствует страница Гаагского Апостиля: Иностранные свидетельства о браке требуют официальный 10-пунктный Апостиль ('Convention de La Haye du 5 octobre 1961'). Нажмите '+ Стр.', чтобы добавить Апостиль.",
      rsnBirthShort: "Краткая форма свидетельства о рождении отклонена: Требуется полное свидетельство (Long-Form) с полными именами ОТЦА и МАТЕРИ.",
      rsnBirthApos: "Отсутствует Гаагский Апостиль на свидетельстве о рождении."
    }
  };

  function getCurLang() {
    if (typeof window.getUnifiedGatLang === "function") return window.getUnifiedGatLang();
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  const PROG_STAGE_I18N = {
    en: [
      "Preparing & optimizing document...",
      "Uploading encrypted scan...",
      "AI reading Hebrew & Latin fields...",
      "Checking Apostille, Sefach & Misrad HaPanim rules...",
      "Auto-filling form & saving to Vault..."
    ],
    he: [
      "מכין וממטב את המסמך...",
      "מעלה סריקה מוצפנת...",
      "ה-AI קורא שדות בעברית ובאנגלית...",
      "בודק אפוסטיל, ספח ונהלי משרד הפנים...",
      "ממלא את הטופס ושומר בכספת..."
    ],
    fr: [
      "Préparation du document...",
      "Envoi sécurisé du scan...",
      "Lecture IA des champs hébreux et latins...",
      "Vérification Apostille, Sefach et règles PIBA...",
      "Pré-remplissage et sauvegarde..."
    ],
    es: [
      "Preparando documento...",
      "Subiendo escaneo cifrado...",
      "IA leyendo campos en hebreo y latín...",
      "Verificando Apostilla, Sefaj y reglas PIBA...",
      "Rellenando formulario y guardando..."
    ],
    de: [
      "Dokument wird vorbereitet...",
      "Verschlüsselter Upload läuft...",
      "KI liest hebräische & lateinische Felder...",
      "Prüfung von Apostille, Sefach & PIBA-Regeln...",
      "Formular ausfüllen & speichern..."
    ],
    ru: [
      "Подготовка документа...",
      "Загрузка зашифрованного скана...",
      "ИИ считывает поля на иврите и латинице...",
      "Проверка апостиля, Сефаха и правил МВД...",
      "Заполнение анкеты и сохранение..."
    ]
  };

  let _spinInterval = null;
  let _spinAutoHide = null;
  let _spinCurPct = 10;
  let _spinFloorPct = 10;

  function renderSpinPctAndStage(pct) {
    const clamped = Math.max(10, Math.min(100, Math.round(pct)));
    _spinCurPct = clamped;
    const l = getCurLang();
    const stages = PROG_STAGE_I18N[l] || PROG_STAGE_I18N.en;
    const barEl = document.getElementById("gat-spin-prog-bar");
    const pctEl = document.getElementById("gat-spin-pct-txt");
    const stgEl = document.getElementById("gat-spin-stage-txt");
    if (barEl) barEl.style.width = clamped + "%";
    if (pctEl) pctEl.textContent = clamped + "%";
    if (stgEl) {
      const sIdx = clamped < 22 ? 0 : (clamped < 36 ? 1 : (clamped < 72 ? 2 : (clamped < 95 ? 3 : 4)));
      stgEl.textContent = stages[sIdx];
    }
  }

  window.updateGatUploadProgress = function(minPct) {
    const p = Math.max(10, Math.min(99, Math.round(Number(minPct) || 10)));
    if (p > _spinFloorPct) _spinFloorPct = p;
    if (p > _spinCurPct) renderSpinPctAndStage(p);
  };

  window.showGatUploadSpinner = function(customTitle, maxSeconds) {
    window.hideGatUploadSpinner(true);
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const stages = PROG_STAGE_I18N[l] || PROG_STAGE_I18N.en;
    const hardTimeoutMs = (Number(maxSeconds) || 120) * 1000;
    // Calibrate visual curve to real ~24s Gemini 3.8 Flash completion (never counts down seconds!)
    const expectedAiMs = 24000;
    const startedMs = Date.now();
    _spinCurPct = 10;
    _spinFloorPct = 10;

    if (!document.getElementById("gat-topmost-spin-keyframes")) {
      const st = document.createElement("style");
      st.id = "gat-topmost-spin-keyframes";
      st.textContent = "@keyframes gatTopSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }";
      document.head.appendChild(st);
    }

    const ov = document.createElement("div");
    ov.id = "gat-upload-spinner-overlay";
    ov.dir = l === "he" ? "rtl" : "ltr";
    ov.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(4,18,38,0.86);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;pointer-events:all;user-select:none;";
    ov.innerHTML =
      '<div style="background:#ffffff;border:3px solid #0284c7;border-radius:18px;max-width:430px;width:100%;padding:24px 22px;text-align:center;box-shadow:0 25px 60px rgba(0,0,0,0.55);color:#0f172a;">' +
        '<div style="width:52px;height:52px;border:5px solid #e0f2fe;border-top-color:#0284c7;border-radius:50%;margin:0 auto 14px;animation:gatTopSpin 0.85s linear infinite;"></div>' +
        '<div id="gat-spin-title-txt" style="font-size:0.98rem;font-weight:900;color:#082548;margin-bottom:5px;line-height:1.35;">' + (customTitle || lt.spinTitle) + '</div>' +
        '<div id="gat-spin-stage-txt" style="font-size:0.81rem;font-weight:800;color:#0369a1;margin-bottom:14px;line-height:1.4;min-height:1.4em;">' + stages[0] + '</div>' +
        '<div style="width:100%;height:15px;background:#e2e8f0;border-radius:999px;overflow:hidden;border:1px solid #cbd5e1;box-shadow:inset 0 1px 3px rgba(0,0,0,0.08);margin-bottom:10px;">' +
          '<div id="gat-spin-prog-bar" style="width:10%;height:100%;border-radius:999px;background:linear-gradient(90deg,#0284c7 0%,#0ea5e9 55%,#10b981 100%);transition:width 0.28s ease-out;"></div>' +
        '</div>' +
        '<div id="gat-spin-pct-txt" style="font-size:0.88rem;font-weight:900;color:#0284c7;background:#f0f9ff;border:1.5px solid #bae6fd;display:inline-block;padding:4px 16px;border-radius:999px;font-variant-numeric:tabular-nums;">10%</div>' +
      '</div>';
    document.body.appendChild(ov);

    _spinInterval = setInterval(function() {
      const elapsed = Date.now() - startedMs;
      let targetPct;
      if (elapsed <= expectedAiMs) {
        // Smooth 10% -> 88% across the typical ~24s scan window
        const r = elapsed / expectedAiMs;
        targetPct = 10 + Math.round((1 - Math.pow(1 - r, 1.85)) * 78);
      } else {
        // If multi-page PDF takes >24s, glide slowly 88% -> 96% up to the silent 90s ceiling
        const extraRatio = Math.min(1, (elapsed - expectedAiMs) / Math.max(10000, hardTimeoutMs - expectedAiMs));
        targetPct = 88 + Math.round(extraRatio * 8);
      }
      const nextPct = Math.min(96, Math.max(_spinCurPct, _spinFloorPct, targetPct));
      renderSpinPctAndStage(nextPct);
    }, 220);

    _spinAutoHide = setTimeout(function() {
      window.hideGatUploadSpinner(true);
    }, hardTimeoutMs + 2000);
  };

  window.hideGatUploadSpinner = function(immediate) {
    if (_spinInterval) { clearInterval(_spinInterval); _spinInterval = null; }
    if (_spinAutoHide) { clearTimeout(_spinAutoHide); _spinAutoHide = null; }
    const existing = document.getElementById("gat-upload-spinner-overlay");
    const existingFv = document.getElementById("gat-fullscreen-upload-spinner");
    if (immediate) {
      if (existing) existing.remove();
      if (existingFv) existingFv.remove();
      return;
    }
    renderSpinPctAndStage(100);
    setTimeout(function() {
      if (existing && existing.parentNode) existing.remove();
      if (existingFv && existingFv.parentNode) existingFv.remove();
    }, 260);
  };

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "https://giyuraliyahtrack.com/api/auditDoc" : "/api/auditDoc";
  }
  function getAllActiveUids() {
    if (typeof window.syncAllGatAuthStorageKeys === "function") window.syncAllGatAuthStorageKeys();
    const set = new Set();
    const wa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
    if (wa && wa.length >= 8) set.add("wa_" + wa.replace(/\D/g, ""));
    const guid = localStorage.getItem("gat_uid") || window.gatUid || "";
    if (guid && guid !== "anon") set.add(guid);
    return Array.from(set);
  }
  function getActiveUid() {
    const arr = getAllActiveUids();
    return arr.length ? arr[0] : "anon";
  }

  function normalizeSlotKey(rawSlotOrType) {
    const s = String(rawSlotOrType || "").toLowerCase().replace(/^(me|partner)_/, "");
    if (/single|רווקות|פנויות/.test(s)) return "single";
    if (/marriage|נישואין|mariage|matrimonio|heirat|брак|divorce|גירושין|ketubah|כתובה/.test(s)) return "marriage";
    if (/tz|zehut|israeli_id|תעודת זהות|ספח|biometric/.test(s)) return "tz";
    if (/birth|לידה|naissance|nacimiento|geburt/.test(s)) return "birth";
    if (/police|יושר|criminal/.test(s)) return "police";
    if (/passport|דרכון|passeport|pasaporte|reisepass|netherlands/.test(s)) return "passport";
    return s || "doc";
  }

  function canonicalSlotId(ownerParty, slotOrType) {
    const nSlot = normalizeSlotKey(slotOrType);
    if (nSlot === "marriage") return "me_marriage";
    const owner = (String(ownerParty || "").toLowerCase() === "partner") ? "partner" : "me";
    return owner + "_" + nSlot;
  }

  function computeDocumentIncompleteState(d) {
    if (!d) return { isInc: false, reasons: [] };
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const slot = normalizeSlotKey(d.slotKey || d.docType || d.docTitle || d.docId);
    const r = d.rawScanResult || {};
    const titleStr = String(r.doc_title_detected || d.docTitle || d.docType || "");
    const titleLower = titleStr.toLowerCase();
    const isIl = /israel|ישראל|רבנות/i.test(String(d.issuingCountry || r.issuing_country || "") + " " + titleLower);

    const titleSaysFolded = /\bfolded\b|partial|מקופל|חלקי|without sefach|missing sefach/i.test(titleLower);
    const titleSaysFullUnfolded = !titleSaysFolded && (/\bunfolded\b|full sefach|full appendix|ספח פתוח|ספח מלא/i.test(titleLower) || Number(d.pageCount || 1) >= 2);
    const titleSaysMarriage = /marriage|נישואין|mariage|matrimonio|heirat|брак/i.test(titleLower);
    const titleSaysApostille = /apostille|אפוסטיל|апостил/i.test(titleLower);

    if (slot === "tz") {
      const hasSefachProof = Boolean(
        !titleSaysFolded && (
          titleSaysFullUnfolded ||
          d.hasSefach === true ||
          (r.israeli_address_he && ((Array.isArray(r.sefach_children) && r.sefach_children.length > 0) || r.has_full_sefach_visible === true))
        )
      );
      if (hasSefachProof) {
        d.hasSefach = true;
        d.isComplete = true;
        d.incompleteReasons = [];
        return { isInc: false, reasons: [] };
      }
      return { isInc: true, reasons: [lt.rsnSefach] };
    }

    if (slot === "marriage") {
      if (r.doc_title_detected && (!d.docTitle || /apostille certificate - state of utah/i.test(d.docTitle))) {
        d.docTitle = r.doc_title_detected;
      }
      const hasBodyProof = Boolean(
        titleSaysMarriage ||
        r.marriage_date_iso ||
        (r.marriage_party1 && (r.marriage_party1.surname_en || r.marriage_party1.surname_he)) ||
        r.spouse_full_name_he ||
        r.spouse_surname_en
      );
      const hasAposProof = Boolean(isIl || titleSaysApostille || d.hasApostille === true || r.has_apostille_visible === true);

      if (hasBodyProof && hasAposProof) {
        d.hasUnderlyingBody = true;
        d.hasApostille = true;
        d.isComplete = true;
        d.incompleteReasons = [];
        return { isInc: false, reasons: [] };
      }
      if (!hasBodyProof) {
        return { isInc: true, reasons: [lt.rsnMarBody] };
      }
      return { isInc: true, reasons: [lt.rsnMarApos] };
    }

    if (slot === "birth") {
      const reasons = [];
      if (d.isLongForm === false && !(r.father_full_name && r.mother_full_name)) reasons.push(lt.rsnBirthShort);
      if (!isIl && d.hasApostille === false && !titleSaysApostille && r.has_apostille_visible !== true) reasons.push(lt.rsnBirthApos);
      return { isInc: reasons.length > 0, reasons: reasons };
    }

    const fallbackReasons = Array.isArray(d.incompleteReasons) ? d.incompleteReasons.filter(Boolean) : [];
    return {
      isInc: (d.isComplete === false) && fallbackReasons.length > 0,
      reasons: fallbackReasons
    };
  }

  function getTombstones() {
    try { return JSON.parse(localStorage.getItem(TOMBSTONE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function addTombstone(ownerParty, slotOrType, docId) {
    const t = getTombstones();
    const cid = canonicalSlotId(ownerParty, slotOrType || docId);
    t[cid] = Date.now();
    if (docId) t[String(docId)] = Date.now();
    try { localStorage.setItem(TOMBSTONE_KEY, JSON.stringify(t)); } catch (e) {}
  }
  function clearTombstone(ownerParty, slotOrType, docId) {
    const t = getTombstones();
    delete t.__all_deleted_at;
    const cid = canonicalSlotId(ownerParty, slotOrType || docId);
    delete t[cid];
    if (docId) delete t[String(docId)];
    try { localStorage.setItem(TOMBSTONE_KEY, JSON.stringify(t)); } catch (e) {}
  }
  function clearAllTombstonesMarkAllDeleted() {
    const t = { __all_deleted_at: Date.now() };
    ["me_passport", "partner_passport", "me_tz", "partner_tz", "me_birth", "partner_birth", "me_marriage", "me_police", "partner_police"].forEach(function(k) {
      t[k] = Date.now();
    });
    try { localStorage.setItem(TOMBSTONE_KEY, JSON.stringify(t)); } catch (e) {}
  }

  function openVaultIdb() {
    return new Promise(function(resolve) {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(e) {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "docId" });
        };
        req.onsuccess = function(e) { resolve(e.target.result); };
        req.onerror = function() { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }
  async function idbGetDoc(docId) {
    const db = await openVaultIdb();
    if (!db) return null;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(docId);
        req.onsuccess = function() { db.close(); resolve(req.result || null); };
        req.onerror = function() { db.close(); resolve(null); };
      } catch (e) { db.close(); resolve(null); }
    });
  }
  async function idbGetAllDocs() {
    const db = await openVaultIdb();
    if (!db) return [];
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = function() { db.close(); resolve(req.result || []); };
        req.onerror = function() { db.close(); resolve([]); };
      } catch (e) { db.close(); resolve([]); }
    });
  }
  async function idbPutDoc(record) {
    const db = await openVaultIdb();
    if (!db) return false;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = function() { db.close(); resolve(true); };
        tx.onerror = function() { db.close(); resolve(false); };
      } catch (e) { db.close(); resolve(false); }
    });
  }
  async function idbDeleteMatchingSlot(docId, targetOwner, targetSlot, deleteAll) {
    const db = await openVaultIdb();
    if (db) {
      await new Promise(function(resolve) {
        try {
          const tx = db.transaction(STORE_NAME, "readwrite");
          const st = tx.objectStore(STORE_NAME);
          if (deleteAll) {
            st.clear();
          } else {
            const getAllReq = st.getAll();
            getAllReq.onsuccess = function() {
              const items = getAllReq.result || [];
              items.forEach(function(item) {
                if (!item) return;
                const iSlot = normalizeSlotKey(item.slotKey || item.docType || item.docTitle || item.docId);
                const iOwner = (String(item.ownerParty || "").toLowerCase() === "partner" || String(item.docId || "").startsWith("partner_")) ? "partner" : "me";
                if (item.docId === docId || (targetSlot === "marriage" && iSlot === "marriage") || (targetSlot && iSlot === targetSlot && iOwner === targetOwner)) {
                  st.delete(item.docId);
                }
              });
            };
          }
          tx.oncomplete = function() { db.close(); resolve(true); };
          tx.onerror = function() { db.close(); resolve(false); };
        } catch (e) { db.close(); resolve(false); }
      });
    }
    if (window.indexedDB) {
      for (let i = 0; i < LEGACY_IDB_NAMES.length; i++) {
        try { window.indexedDB.deleteDatabase(LEGACY_IDB_NAMES[i]); } catch (e) {}
      }
    }
  }

  // Helper for `handleDocUpload` in `forms_vault.js`:
  // When adding a page (`isAppend`) or uploading to a slot that is currently Incomplete,
  // return existing pages from IndexedDB so `/api/auditDoc` scans ALL pages together!
  window.getExistingVaultPagesForSlot = async function(ownerParty, slotKey, isAppend) {
    try {
      const cid = canonicalSlotId(ownerParty, slotKey);
      const existing = await idbGetDoc(cid);
      if (!existing || !Array.isArray(existing.pages) || !existing.pages.length) return [];
      const incState = computeDocumentIncompleteState(existing);
      if (isAppend || incState.isInc) {
        return existing.pages.map(function(p) {
          return { mimeType: p.mimeType || "image/jpeg", base64Data: p.base64Data };
        });
      }
    } catch (e) {}
    return [];
  };

  window.reconcileCoupleRolesAcrossForms = async function() {
    try {
      const docs = await window.fetchMergedVaultDocsList();
      const scans = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || "[]");
      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}");
      const state = window.gatFormsState || {};

      function setBoth(k, v) {
        if (v !== undefined && v !== null && String(v).trim() !== "") {
          const clean = String(v).trim();
          draft[k] = clean;
          state[k] = clean;
        }
      }
      function delBoth(k) {
        delete draft[k];
        delete state[k];
      }

      const hasMePassport = docs.some(function(d) { return d && d.ownerParty !== "partner" && normalizeSlotKey(d.slotKey || d.docType || d.docTitle) === "passport"; });
      const hasPartnerPassport = docs.some(function(d) { return d && d.ownerParty === "partner" && normalizeSlotKey(d.slotKey || d.docType || d.docTitle) === "passport"; });

      if (!hasMePassport) {
        if (state.pf_pass_num || draft.pf_pass_num) {
          const leakedPass = state.pf_pass_num || draft.pf_pass_num;
          if (hasPartnerPassport && !state.pf_sp_pass_num && !draft.pf_sp_pass_num) {
            setBoth("pf_sp_pass_num", leakedPass);
          }
          delBoth("pf_pass_num");
          delBoth("pf_pass_issue_date");
          delBoth("pf_pass_exp_date");
        }
      }

      const ownerSetBySlot = {};
      docs.forEach(function(d) {
        if (!d) return;
        const nSlot = normalizeSlotKey(d.slotKey || d.docType || d.docTitle);
        ownerSetBySlot[nSlot] = ownerSetBySlot[nSlot] || new Set();
        ownerSetBySlot[nSlot].add(d.ownerParty || "me");
      });

      // Iterate OLDEST -> NEWEST (reverse) so the latest scan at index 0 ALWAYS wins!
      scans.slice().reverse().forEach(function(sc) {
        if (!sc) return;
        const nSlot = normalizeSlotKey(sc.slotKey || sc.docType || sc.docTitle);
        if (ownerSetBySlot[nSlot] && ownerSetBySlot[nSlot].size === 1 && nSlot !== "marriage") {
          sc.ownerParty = Array.from(ownerSetBySlot[nSlot])[0];
          sc.tzRole = sc.ownerParty === "partner" ? "spouse" : "applicant";
        }
        const isPartner = (sc.ownerParty === "partner");
        const fullHe = [sc.givenHe, sc.surnameHe].filter(Boolean).join(" ").trim() || sc.fullName || "";

        if (nSlot === "passport") {
          if (isPartner) {
            setBoth("pf_sp_surname_en", sc.surnameEn);
            setBoth("pf_sp_given_en", sc.givenEn);
            if (sc.surnameHe) setBoth("pf_sp_surname_he", sc.surnameHe);
            if (sc.givenHe) setBoth("pf_sp_given_he", sc.givenHe);
            if (fullHe) setBoth("pf_sp_name_he", fullHe);
            setBoth("pf_sp_dob", sc.dob);
            setBoth("pf_sp_pass_num", sc.passportNumber);
            setBoth("pf_sp_pass_issue", sc.issueDateIso);
            setBoth("pf_sp_pass_exp", sc.expiryDateIso);
            setBoth("pf_sp_citizenship_he", sc.citizenship);
            setBoth("pf_sp_birth_country_he", sc.birthCountry);
            if (sc.passportNumber && (state.pf_pass_num === sc.passportNumber || draft.pf_pass_num === sc.passportNumber)) {
              delBoth("pf_pass_num");
              delBoth("pf_pass_issue_date");
              delBoth("pf_pass_exp_date");
            }
          } else {
            setBoth("pf_surname_en", sc.surnameEn);
            setBoth("pf_given_en", sc.givenEn);
            if (sc.surnameHe) setBoth("pf_surname_he", sc.surnameHe);
            if (sc.givenHe) setBoth("pf_given_he", sc.givenHe);
            setBoth("pf_dob", sc.dob);
            setBoth("pf_pass_num", sc.passportNumber);
            setBoth("pf_pass_issue_date", sc.issueDateIso);
            setBoth("pf_pass_exp_date", sc.expiryDateIso);
            setBoth("pf_birth_country", sc.birthCountry);
            setBoth("pf_citizenship", sc.citizenship);
            if (sc.passportNumber && (state.pf_sp_pass_num === sc.passportNumber || draft.pf_sp_pass_num === sc.passportNumber)) {
              delBoth("pf_sp_pass_num");
              delBoth("pf_sp_pass_issue");
              delBoth("pf_sp_pass_exp");
            }
          }
        } else if (nSlot === "tz") {
          if (isPartner) {
            setBoth("pf_sp_tz", sc.israeliIdNumber);
            if (fullHe) setBoth("pf_sp_name_he", fullHe);
            setBoth("pf_sp_surname_he", sc.surnameHe);
            setBoth("pf_sp_given_he", sc.givenHe);
            setBoth("pf_sp_dob", sc.dob);
            setBoth("pf_sp_citizenship_he", "ישראלית");
            if (sc.israeliAddrHe) setBoth("pf_il_addr_he", sc.israeliAddrHe);
            if (sc.israeliIdNumber && (state.pf_tz === sc.israeliIdNumber || draft.pf_tz === sc.israeliIdNumber)) {
              delBoth("pf_tz");
              delBoth("pf_id_num");
            }
          } else {
            setBoth("pf_tz", sc.israeliIdNumber);
            setBoth("pf_id_num", sc.israeliIdNumber);
            setBoth("pf_surname_he", sc.surnameHe);
            setBoth("pf_given_he", sc.givenHe);
            setBoth("pf_dob", sc.dob);
            if (sc.hebrewDob) setBoth("pf_hebrew_dob", sc.hebrewDob);
            if (sc.israeliAddrHe) setBoth("pf_il_addr_he", sc.israeliAddrHe);
          }
        } else if (nSlot === "marriage") {
          if (sc.marriageDate) {
            setBoth("pf_marriage_date", sc.marriageDate);
            setBoth("pf_marital", "נשוי/אה");
          }
          if (sc.marriagePlaceHe) setBoth("pf_marriage_place_he", sc.marriagePlaceHe);
        }
      });

      docs.slice().reverse().forEach(function(d) {
        if (!d || !d.rawScanResult) return;
        const r = d.rawScanResult;
        const nSlot = normalizeSlotKey(d.slotKey || d.docType || d.docTitle);
        const isPartner = (d.ownerParty === "partner");
        const rawIdDigits = String(r.israeli_id_number || r.teudat_zehut || r.id_number || "").replace(/\D/g, "");

        if (nSlot === "passport") {
          if (isPartner) {
            setBoth("pf_sp_surname_en", r.surname_en);
            setBoth("pf_sp_given_en", r.given_en);
            setBoth("pf_sp_surname_he", r.surname_he);
            setBoth("pf_sp_given_he", r.given_he);
            const spFull = [r.given_he, r.surname_he].filter(Boolean).join(" ").trim() || [r.given_en, r.surname_en].filter(Boolean).join(" ").trim();
            if (spFull) setBoth("pf_sp_name_he", spFull);
            setBoth("pf_sp_dob", r.date_of_birth);
            setBoth("pf_sp_pass_num", r.passport_number);
            setBoth("pf_sp_pass_issue", r.passport_issue_date || r.issue_date_iso);
            setBoth("pf_sp_pass_exp", r.passport_expiry_date || r.expiry_date_iso);
            setBoth("pf_sp_citizenship_he", r.citizenship_he || r.citizenship);
            setBoth("pf_sp_birth_country_he", r.birth_country_city_he || r.country_or_city_of_birth);
            if (r.passport_number && (state.pf_pass_num === r.passport_number || draft.pf_pass_num === r.passport_number)) {
              delBoth("pf_pass_num");
              delBoth("pf_pass_issue_date");
              delBoth("pf_pass_exp_date");
            }
          } else {
            setBoth("pf_surname_en", r.surname_en);
            setBoth("pf_given_en", r.given_en);
            setBoth("pf_surname_he", r.surname_he || r.surname_en);
            setBoth("pf_given_he", r.given_he || r.given_en);
            setBoth("pf_dob", r.date_of_birth);
            setBoth("pf_pass_num", r.passport_number);
            setBoth("pf_pass_issue_date", r.passport_issue_date || r.issue_date_iso);
            setBoth("pf_pass_exp_date", r.passport_expiry_date || r.expiry_date_iso);
            setBoth("pf_birth_country", r.birth_country_city_he || r.country_or_city_of_birth);
            setBoth("pf_citizenship", r.citizenship_he || r.citizenship);
          }
        } else if (nSlot === "tz") {
          const fullHe = [r.given_he, r.surname_he].filter(Boolean).join(" ").trim() || r.person_full_name || "";
          if (isPartner) {
            if (rawIdDigits) setBoth("pf_sp_tz", rawIdDigits);
            if (fullHe) setBoth("pf_sp_name_he", fullHe);
            setBoth("pf_sp_surname_he", r.surname_he);
            setBoth("pf_sp_given_he", r.given_he);
            setBoth("pf_sp_dob", r.date_of_birth);
            setBoth("pf_sp_citizenship_he", "ישראלית");
            if (r.father_full_name) setBoth("pf_sp_father_he", r.father_full_name);
            if (r.mother_full_name) setBoth("pf_sp_mother_he", r.mother_full_name);
            if (r.israeli_address_he) {
              setBoth("pf_il_addr_he", r.israeli_address_he);
              setBoth("pf_address_il", r.israeli_address_he);
            }
          } else {
            if (rawIdDigits) {
              setBoth("pf_tz", rawIdDigits);
              setBoth("pf_id_num", rawIdDigits);
            }
            setBoth("pf_surname_he", r.surname_he);
            setBoth("pf_given_he", r.given_he);
            setBoth("pf_dob", r.date_of_birth);
            if (r.hebrew_date_of_birth) setBoth("pf_hebrew_dob", r.hebrew_date_of_birth);
            if (r.gender_he) setBoth("pf_gender", r.gender_he);
            if (r.marital_he) setBoth("pf_marital", r.marital_he);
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
                given: (ch.given_en && !/[\u0590-\u05FF]/.test(ch.given_en)) ? String(ch.given_en).toUpperCase().trim() : "",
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
              setBoth("pf_ll_children_count", String(mappedKids.length));
            }
          }
        } else if (nSlot === "marriage") {
          if (r.marriage_date_iso) {
            setBoth("pf_marriage_date", r.marriage_date_iso);
            setBoth("pf_marital", "נשוי/אה");
          }
          if (r.marriage_place_he) setBoth("pf_marriage_place_he", r.marriage_place_he);
          if (r.marriage_date_iso || r.marriage_place_he) {
            setBoth("pf_marriage_details", [r.marriage_date_iso || "", r.marriage_place_he || ""].filter(Boolean).join(" • "));
          }
          const p1 = r.marriage_party1 || {};
          const p2 = r.marriage_party2 || {};
          const curMeSurnameEn = String(state.pf_surname_en || draft.pf_surname_en || "").toLowerCase();
          const curMeSurnameHe = String(state.pf_surname_he || draft.pf_surname_he || "");
          let meParty = p1, spParty = p2;
          if ((curMeSurnameEn && String(p2.surname_en || "").toLowerCase() === curMeSurnameEn) || (curMeSurnameHe && p2.surname_he === curMeSurnameHe)) {
            meParty = p2;
            spParty = p1;
          }
          if (meParty) {
            if (meParty.father_he && !state.pf_father_he) setBoth("pf_father_he", meParty.father_he);
            if (meParty.mother_he && !state.pf_mother_he) setBoth("pf_mother_he", meParty.mother_he);
            if (meParty.prior_surname_he) setBoth("pf_prior_names", meParty.prior_surname_he);
          }
          if (spParty) {
            const spComb = [spParty.given_he, spParty.surname_he].filter(Boolean).join(" ").trim() || r.spouse_full_name_he || [spParty.given_en, spParty.surname_en].filter(Boolean).join(" ").trim();
            if (spComb && !state.pf_sp_name_he) setBoth("pf_sp_name_he", spComb);
            if (spParty.surname_en && !state.pf_sp_surname_en) setBoth("pf_sp_surname_en", spParty.surname_en);
            if (spParty.given_en && !state.pf_sp_given_en) setBoth("pf_sp_given_en", spParty.given_en);
            if (spParty.surname_he && !state.pf_sp_surname_he) setBoth("pf_sp_surname_he", spParty.surname_he);
            if (spParty.given_he && !state.pf_sp_given_he) setBoth("pf_sp_given_he", spParty.given_he);
            if (spParty.dob_iso && !state.pf_sp_dob) setBoth("pf_sp_dob", spParty.dob_iso);
            if (spParty.father_he && !state.pf_sp_father_he) setBoth("pf_sp_father_he", spParty.father_he);
            if (spParty.mother_he && !state.pf_sp_mother_he) setBoth("pf_sp_mother_he", spParty.mother_he);
          }
        }
      });

      localStorage.setItem("gat_scanned_docs_v1", JSON.stringify(scans));
      localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
      window.gatFormsState = state;
      if (typeof window.syncCrossFormFields === "function") window.syncCrossFormFields(true);
    } catch (e) {
      console.warn("reconcileCoupleRolesAcrossForms error:", e);
    }
  };

  window.changeVaultDocOwner = async function(oldDocId, newOwnerParty) {
    try { localStorage.setItem('gat_manual_role_override_v2', '1'); } catch (e) {}
    const newOwner = (String(newOwnerParty || "").toLowerCase() === "partner") ? "partner" : "me";
    const docs = await window.fetchMergedVaultDocsList();
    const targetDoc = docs.find(function(x) { return x && x.docId === oldDocId; });
    if (!targetDoc) return;

    const slot = normalizeSlotKey(targetDoc.slotKey || targetDoc.docType || targetDoc.docTitle || oldDocId);
    const newDocId = canonicalSlotId(newOwner, slot);
    if (newDocId === oldDocId && targetDoc.ownerParty === newOwner) return;

    const oldIdbRec = await idbGetDoc(oldDocId);
    try {
      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}");
      const state = window.gatFormsState || {};
      if (oldIdbRec && oldIdbRec.contributedFields) {
        Object.keys(oldIdbRec.contributedFields).forEach(function(fk) {
          delete draft[fk];
          delete state[fk];
        });
      }
      if (slot === "passport" && newOwner === "partner") {
        ["pf_pass_num", "pf_pass_issue_date", "pf_pass_exp_date"].forEach(function(fk) {
          delete draft[fk];
          delete state[fk];
        });
      }
      localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
      window.gatFormsState = state;
    } catch (e) {}

    if (oldIdbRec) {
      const updatedRec = Object.assign({}, oldIdbRec, {
        docId: newDocId,
        slotKey: slot,
        ownerParty: newOwner,
        updatedAt: Date.now()
      });
      clearTombstone(newOwner, slot, newDocId);
      addTombstone(targetDoc.ownerParty, slot, oldDocId);
      await idbPutDoc(updatedRec);
      const db = await openVaultIdb();
      if (db && oldDocId !== newDocId) {
        await new Promise(function(res) {
          try {
            const tx = db.transaction(STORE_NAME, "readwrite");
            tx.objectStore(STORE_NAME).delete(oldDocId);
            tx.oncomplete = function() { db.close(); res(true); };
            tx.onerror = function() { db.close(); res(false); };
          } catch (e) { db.close(); res(false); }
        });
      }
    }

    ["gat_scanned_docs_v1", "gat_scanned_docs"].forEach(function(k) {
      try {
        const arr = JSON.parse(localStorage.getItem(k) || "[]");
        if (Array.isArray(arr)) {
          arr.forEach(function(sc) {
            if (!sc) return;
            const scSlot = normalizeSlotKey(sc.slotKey || sc.docType || sc.docTitle);
            if (scSlot === slot) {
              sc.ownerParty = newOwner;
              sc.tzRole = newOwner === "partner" ? "spouse" : "applicant";
            }
          });
          localStorage.setItem(k, JSON.stringify(arr));
        }
      } catch (e) {}
    });

    await window.reconcileCoupleRolesAcrossForms();

    const uid = getActiveUid();
    const preservedScan = targetDoc.rawScanResult || (oldIdbRec && oldIdbRec.rawScanResult) || null;
    if (uid && uid !== "anon") {
      await fetch(getApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "save_uploaded_doc",
          uid: uid,
          waPhone: localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "",
          deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || "",
          docId: newDocId,
          copyFromDocId: oldDocId,
          slotKey: slot,
          ownerParty: newOwner,
          docType: targetDoc.docType || slot,
          docTitle: targetDoc.docTitle || slot.toUpperCase(),
          issuingCountry: targetDoc.issuingCountry || "",
          isComplete: targetDoc.isComplete !== false,
          incompleteReasons: targetDoc.incompleteReasons || [],
          hasApostille: Boolean(targetDoc.hasApostille),
          hasSefach: Boolean(targetDoc.hasSefach),
          isLongForm: targetDoc.isLongForm !== false,
          expiryDateIso: targetDoc.expiryDateIso || "",
          rawScanResult: preservedScan,
          files: (oldIdbRec && Array.isArray(oldIdbRec.pages)) ? oldIdbRec.pages : []
        })
      }).catch(function() {});
      if (oldDocId !== newDocId) {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "delete_uploaded_doc",
            uid: uid,
            waPhone: localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "",
            deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || "",
            docId: oldDocId
          })
        }).catch(function() {});
      }
    }

    if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
    if (typeof window.renderModalVaultListIfOpen === "function") window.renderModalVaultListIfOpen();
    const openModal = document.getElementById("gat-new-user-doc-modal");
    if (openModal && typeof window.showNewUserDocUploadModal === "function") {
      const curF = (window.gatFormsState && window.gatFormsState.pf_active_form) || "ash3";
      window.showNewUserDocUploadModal(curF, null, true);
    }
    if (typeof window.mountUnifiedPibaFormsEngine === "function") {
      window.mountUnifiedPibaFormsEngine();
    }
  };

  window.showSlotLockedDeleteFirstModal = function(docTitle) {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    let old = document.getElementById("gat-slot-locked-modal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "gat-slot-locked-modal";
    m.dir = l === "he" ? "rtl" : "ltr";
    m.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;";
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    m.innerHTML =
      '<div style="background:#ffffff;border:3px solid #64748b;border-radius:16px;max-width:450px;width:100%;padding:20px;box-shadow:0 20px 45px rgba(0,0,0,0.4);color:#0f172a;">' +
        '<div style="font-weight:900;font-size:1rem;color:#0f172a;margin-bottom:8px;">' + lt.lockedAlertTitle + '</div>' +
        (docTitle ? '<div style="font-size:0.83rem;font-weight:800;color:#0284c7;margin-bottom:8px;">📄 ' + docTitle + '</div>' : '') +
        '<div style="font-size:0.83rem;color:#334155;font-weight:700;line-height:1.48;margin-bottom:14px;">' + lt.lockedAlertBody + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          '<button type="button" onclick="document.getElementById(\'gat-slot-locked-modal\').remove();if(document.getElementById(\'gat-new-user-doc-modal\'))document.getElementById(\'gat-new-user-doc-modal\').remove();if(typeof window.openGatProfileModal===\'function\')window.openGatProfileModal();" style="width:100%;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;border:none;border-radius:10px;padding:11px 14px;font-size:0.84rem;font-weight:900;cursor:pointer;">' + lt.openProfileBtn + '</button>' +
          '<button type="button" onclick="document.getElementById(\'gat-slot-locked-modal\').remove()" style="width:100%;background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;border-radius:10px;padding:9px 14px;font-size:0.82rem;font-weight:800;cursor:pointer;">' + lt.cancelBtn + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
  };

  function applyGreyLockToButton(btn, docObj, lt) {
    if (!btn || !docObj) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = String(btn.textContent || "").replace(/✓/g, "").replace(/🔒.*$/, "").trim();
      btn.dataset.origStyle = btn.getAttribute("style") || "";
    }
    const baseText = btn.dataset.origLabel;
    btn.style.cssText = "width:100%;padding:11px 13px;border-radius:10px;border:2px solid #cbd5e1;background:#e2e8f0;color:#64748b;font-size:0.81rem;font-weight:800;cursor:not-allowed;text-align:start;display:flex;flex-direction:column;gap:3px;box-shadow:none;opacity:0.92;";
    btn.innerHTML =
      '<div style="text-decoration:line-through;color:#64748b;font-weight:800;">' + baseText + '</div>' +
      '<div style="font-size:0.73rem;color:#475569;font-weight:900;">' + lt.lockedSuffix + '</div>';
    btn.onclick = function(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      window.showSlotLockedDeleteFirstModal(docObj.docTitle || baseText);
      return false;
    };
    const incState = computeDocumentIncompleteState(docObj);
    if (incState.isInc && btn.parentNode) {
      const safeId = String(docObj.docId || "").replace(/'/g, "\\'");
      const subBar = document.createElement("div");
      subBar.className = "gat-slot-inc-subbar";
      subBar.style.cssText = "background:#fef2f2;border:2px solid #dc2626;border-radius:9px;padding:7px 10px;margin-top:4px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;";
      subBar.innerHTML =
        '<span style="font-size:0.73rem;font-weight:900;color:#b91c1c;">' + lt.incWarn + '</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" onclick="window.showIncompleteDocDetails(\'' + safeId + '\')" style="background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:900;cursor:pointer;">' + lt.seeWhyBtn + '</button>' +
          '<button type="button" onclick="window.triggerGatVaultUpload(\'' + safeId + '\', true)" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:900;cursor:pointer;">' + lt.addPageBtn + '</button>' +
        '</div>';
      btn.insertAdjacentElement("afterend", subBar);
    }
  }

  window.lockUploadedDocButtonsInModal = async function(selectedParty) {
    const modal = document.getElementById("gat-new-user-doc-modal");
    if (!modal) return;
    const party = selectedParty || window._gatActiveUploadOwner || "me";
    const docs = await window.fetchMergedVaultDocsList();
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const uploadedBySlot = {};

    docs.forEach(function(d) {
      if (!d) return;
      const nSlot = normalizeSlotKey(d.slotKey || d.docType || d.docTitle || d.docId);
      const dOwner = (String(d.ownerParty || "").toLowerCase() === "partner" || String(d.docId || "").startsWith("partner_")) ? "partner" : "me";
      if (nSlot === "marriage") uploadedBySlot["marriage"] = d;
      else if (dOwner === party) uploadedBySlot[nSlot] = d;
    });

    modal.querySelectorAll(".gat-slot-inc-subbar").forEach(function(el) { el.remove(); });
    const btnsWrap = document.getElementById("gat-nu-buttons-wrap");
    if (btnsWrap) {
      Array.from(btnsWrap.querySelectorAll("button")).forEach(function(btn, idx) {
        const txt = String(btn.dataset.origLabel || btn.textContent || "").toLowerCase();
        let bSlot = "";
        if (/teudat|zehut|תעודת זהות|ספח|sefach/.test(txt)) bSlot = "tz";
        else if (/birth|לידה|naissance|nacimiento|geburt|рожд/.test(txt)) bSlot = "birth";
        else if (/passport|דרכון|passeport|pasaporte|reisepass|паспорт/.test(txt) || idx === 0) bSlot = "passport";
        if (bSlot && uploadedBySlot[bSlot]) applyGreyLockToButton(btn, uploadedBySlot[bSlot], lt);
      });
    }
    const marWrap = document.getElementById("gat-nu-marriage-wrap");
    if (marWrap) {
      const mBtn = marWrap.querySelector("button");
      if (mBtn && uploadedBySlot["marriage"]) applyGreyLockToButton(mBtn, uploadedBySlot["marriage"], lt);
    }
  };

  window.saveScannedDocToVault = async function(meta, encodedFiles, isAppend) {
    if (!meta) return;
    const rawFiles = Array.isArray(encodedFiles) ? encodedFiles : (Array.isArray(meta.files) ? meta.files : []);
    if (!rawFiles.length) return;
    const owner = (String(meta.ownerParty || "").toLowerCase() === "partner") ? "partner" : "me";
    const slot = normalizeSlotKey(meta.slotKey || meta.docType || meta.docTitle || "doc");
    const docId = canonicalSlotId(owner, slot);

    clearTombstone(owner, slot, docId);

    const cleanPages = rawFiles.map(function(f, idx) {
      return { idx: idx, mimeType: f.mimeType || "image/jpeg", base64Data: String(f.base64Data || "").replace(/^data:[^;]+;base64,/, "") };
    }).filter(function(p) { return Boolean(p.base64Data); });

    let existing = await idbGetDoc(docId);
    let mergedPages = cleanPages;
    if (existing && Array.isArray(existing.pages) && existing.pages.length > 0 && (isAppend || cleanPages.length > existing.pages.length)) {
      const seenB64 = new Set();
      mergedPages = (isAppend ? existing.pages.concat(cleanPages) : cleanPages).filter(function(p) {
        const sig = String(p.base64Data || "").slice(0, 120);
        if (seenB64.has(sig)) return false;
        seenB64.add(sig);
        return true;
      }).map(function(p, i) { return Object.assign({}, p, { idx: i }); });
    }

    const mergedFields = Object.assign({}, (existing && existing.contributedFields) || {}, meta.contributedFields || {});
    const incCheck = computeDocumentIncompleteState(Object.assign({}, meta, { slotKey: slot, pageCount: mergedPages.length }));

    const record = {
      docId: docId, slotKey: slot, ownerParty: owner,
      docType: meta.docType || slot,
      docTitle: meta.docTitle || slot.toUpperCase(),
      issuingCountry: meta.issuingCountry || "",
      pageCount: mergedPages.length,
      isComplete: !incCheck.isInc,
      incompleteReasons: incCheck.reasons,
      hasApostille: Boolean(meta.hasApostille || (!incCheck.isInc && slot === "marriage")),
      hasUnderlyingBody: meta.hasUnderlyingBody !== false,
      hasSefach: Boolean(meta.hasSefach || (!incCheck.isInc && slot === "tz")),
      isLongForm: meta.isLongForm !== false,
      expiryDateIso: meta.expiryDateIso || "",
      contributedFields: mergedFields,
      rawScanResult: meta.rawScanResult || (existing && existing.rawScanResult) || null,
      updatedAt: Date.now(),
      pages: mergedPages
    };
    await idbPutDoc(record);

    const uid = getActiveUid();
    if (uid && uid !== "anon") {
      try {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "save_uploaded_doc", uid: uid, waPhone: localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "", deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || "", rawScanResult: record.rawScanResult || null, docId: docId, slotKey: record.slotKey, ownerParty: record.ownerParty,
            docType: record.docType, docTitle: record.docTitle, issuingCountry: record.issuingCountry,
            isComplete: record.isComplete, incompleteReasons: record.incompleteReasons,
            hasApostille: record.hasApostille, hasSefach: record.hasSefach, isLongForm: record.isLongForm,
            expiryDateIso: record.expiryDateIso, appendPages: false, files: mergedPages
          })
        });
      } catch (e) {}
    }
    await window.reconcileCoupleRolesAcrossForms();
    if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
    if (typeof window.renderModalVaultListIfOpen === "function") window.renderModalVaultListIfOpen();
    if (typeof window.lockUploadedDocButtonsInModal === "function") window.lockUploadedDocButtonsInModal(owner);
  };

  window.saveDocToGatVault = function(meta) {
    if (!meta) return;
    return window.saveScannedDocToVault(meta, meta.files || [], false);
  };

  window.fetchMergedVaultDocsList = async function() {
    const tombstones = getTombstones();
    const allDeletedAt = Number(tombstones.__all_deleted_at || 0);
    const idbList = await idbGetAllDocs();
    const map = {};

    function considerDoc(item, isMetaOnly) {
      if (!item) return;
      const owner = (String(item.ownerParty || "").toLowerCase() === "partner" || String(item.docId || "").startsWith("partner_")) ? "partner" : "me";
      const slot = normalizeSlotKey(item.slotKey || item.docType || item.docTitle || item.docId);
      const cid = canonicalSlotId(owner, slot);
      const itemTs = Number(item.updatedAt || (item.ts ? new Date(item.ts).getTime() : 0) || 0);

      const delTs = Math.max(Number(tombstones[cid] || 0), Number(tombstones[item.docId] || 0), allDeletedAt);
      if (delTs && itemTs > 0 && itemTs <= delTs) return;

      const incState = computeDocumentIncompleteState(Object.assign({}, item, { slotKey: slot }));
      const normalized = Object.assign({}, item, {
        docId: cid,
        slotKey: slot,
        ownerParty: owner,
        isComplete: !incState.isInc,
        incompleteReasons: incState.reasons,
        metadataOnly: Boolean(isMetaOnly && (!map[cid] || map[cid].metadataOnly))
      });
      if (!map[cid] || !isMetaOnly || (itemTs > (map[cid].updatedAt || 0))) {
        map[cid] = Object.assign({}, map[cid] || {}, normalized);
      }
    }

    idbList.forEach(function(item) { considerDoc(item, false); });

    try {
      const scans = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || "[]");
      if (Array.isArray(scans)) {
        scans.forEach(function(sc) {
          if (!sc) return;
          considerDoc({
            docId: canonicalSlotId(sc.ownerParty || "me", sc.docType || sc.docTitle),
            slotKey: normalizeSlotKey(sc.docType || sc.docTitle),
            ownerParty: sc.ownerParty || "me",
            docType: sc.docType || "certificate",
            docTitle: sc.docTitle || sc.docType || "",
            pageCount: 1,
            isComplete: sc.isComplete !== false,
            incompleteReasons: sc.incompleteReasons || [],
            hasApostille: sc.hasApostille === true,
            hasSefach: Boolean(sc.hasSefach),
            isLongForm: sc.isLongFormBothParents !== false,
            expiryDateIso: sc.expiryDateIso || "",
            updatedAt: sc.ts ? new Date(sc.ts).getTime() : 0
          }, true);
        });
      }
    } catch (e) {}

    const uid = getActiveUid();
    if (uid && uid !== "anon") {
      try {
        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "list_uploaded_docs", uid: uid, waPhone: localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "", deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || "" })
        });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.items)) {
          data.items.forEach(function(srvItem) {
            considerDoc(srvItem, srvItem.storageEngine !== "r2");
          });
        }
      } catch (e) {}
    }

    return Object.values(map).sort(function(a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  };

  window.deleteGatVaultDoc = async function(docId, slotKey, ownerParty, skipConfirm) {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    if (!skipConfirm && !confirm(lt.confirmDelOne)) return;
    const targetOwner = (String(ownerParty || "").toLowerCase() === "partner" || String(docId || "").startsWith("partner_")) ? "partner" : "me";
    const targetSlot = normalizeSlotKey(slotKey || docId);
    const cid = canonicalSlotId(targetOwner, targetSlot);

    addTombstone(targetOwner, targetSlot, docId);

    const deletedRec = (await idbGetDoc(cid)) || (await idbGetDoc(docId));
    await idbDeleteMatchingSlot(docId, targetOwner, targetSlot, false);

    ["gat_scanned_docs_v1", "gat_scanned_docs", "gat_vault_docs_meta"].forEach(function(k) {
      try {
        const arr = JSON.parse(localStorage.getItem(k) || "[]");
        if (Array.isArray(arr)) {
          const filtered = arr.filter(function(sc) {
            if (!sc) return false;
            const scOwner = (String(sc.ownerParty || "").toLowerCase() === "partner" || sc.tzRole === "spouse") ? "partner" : "me";
            const scSlot = normalizeSlotKey(sc.slotKey || sc.docType || sc.docTitle || sc.docId);
            if (targetSlot === "marriage" && scSlot === "marriage") return false;
            if (scSlot === targetSlot && scOwner === targetOwner) return false;
            if (sc.docId && (sc.docId === docId || sc.docId === cid)) return false;
            return true;
          });
          localStorage.setItem(k, JSON.stringify(filtered));
        }
      } catch (e) {}
    });

    try {
      const remainingIdbDocs = await idbGetAllDocs();
      const remainingScans = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || "[]");
      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}");
      const state = window.gatFormsState || {};

      if (remainingIdbDocs.length === 0 && remainingScans.length === 0) {
        Object.keys(draft).forEach(function(fk) {
          if (fk !== "pf_active_form" && fk !== "pf_target_branch") {
            delete draft[fk];
            delete state[fk];
          }
        });
        localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
        window.gatFormsState = state;
      } else {
        if (deletedRec && deletedRec.contributedFields) {
          Object.keys(deletedRec.contributedFields).forEach(function(fk) { delete draft[fk]; delete state[fk]; });
        }
        if (targetSlot === "marriage") {
          ["pf_marriage_date", "pf_marriage_place_he", "pf_marriage_details", "pf_marital"].forEach(function(fk) { delete draft[fk]; delete state[fk]; });
        } else if (targetSlot === "tz") {
          ["pf_tz", "pf_id_num", "pf_hebrew_dob", "pf_il_addr_he", "pf_sp_tz"].forEach(function(fk) { delete draft[fk]; delete state[fk]; });
        } else if (targetSlot === "passport") {
          ["pf_surname_en", "pf_given_en", "pf_pass_num", "pf_pass_issue_date", "pf_pass_exp_date", "pf_sp_surname_en", "pf_sp_given_en", "pf_sp_pass_num"].forEach(function(fk) { delete draft[fk]; delete state[fk]; });
        }
        localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
        window.gatFormsState = state;
        await window.reconcileCoupleRolesAcrossForms();
      }
    } catch (recErr) {}

    if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
    if (typeof window.renderModalVaultListIfOpen === "function") window.renderModalVaultListIfOpen();

    const allUids = getAllActiveUids();
    if (allUids.length) {
      try {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "delete_uploaded_doc",
            uid: allUids[0],
            uids: allUids,
            docId: docId || cid,
            slotKey: targetSlot,
            ownerParty: targetOwner
          })
        });
      } catch (e) {}
    }

    const openModal = document.getElementById("gat-new-user-doc-modal");
    if (openModal && typeof window.showNewUserDocUploadModal === "function") {
      const curF = (window.gatFormsState && window.gatFormsState.pf_active_form) || "ash3";
      window.showNewUserDocUploadModal(curF, null, true);
    } else if (typeof window.mountUnifiedPibaFormsEngine === "function") {
      window.mountUnifiedPibaFormsEngine();
    }
  };

  window.deleteAllGatVaultDocs = async function() {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    if (!confirm(lt.confirmDelAll)) return;
    clearAllTombstonesMarkAllDeleted();
    await idbDeleteMatchingSlot("", "me", "", true);
    ["gat_scanned_docs_v1", "gat_scanned_docs", "gat_vault_docs_meta"].forEach(function(k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });
    try {
      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}");
      const cleanDraft = {};
      if (draft.pf_active_form) cleanDraft.pf_active_form = draft.pf_active_form;
      if (draft.pf_target_branch) cleanDraft.pf_target_branch = draft.pf_target_branch;
      localStorage.setItem("gat_form_draft_v1", JSON.stringify(cleanDraft));
      window.gatFormsState = Object.assign({}, cleanDraft);
    } catch (e) {}

    const allUids = getAllActiveUids();
    if (allUids.length) {
      try {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "delete_uploaded_doc", uid: allUids[0], uids: allUids, docId: "all", deleteAll: true })
        });
      } catch (e) {}
    }

    if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
    if (typeof window.renderModalVaultListIfOpen === "function") window.renderModalVaultListIfOpen();
    const openModal = document.getElementById("gat-new-user-doc-modal");
    if (openModal && typeof window.showNewUserDocUploadModal === "function") {
      const curF = (window.gatFormsState && window.gatFormsState.pf_active_form) || "ash3";
      window.showNewUserDocUploadModal(curF, null, true);
    }
    if (typeof window.mountUnifiedPibaFormsEngine === "function") {
      window.mountUnifiedPibaFormsEngine();
    }
  };

  window.setProfileUploadOwner = function(party) {
    window._gatProfileUploadOwner = (party === "partner") ? "partner" : "me";
    if (typeof window.renderGatProfileVaultList === "function") window.renderGatProfileVaultList();
  };

  window.triggerGatVaultUpload = function(targetDocId, isAppend) {
    // 1. Synchronous fast-path check so iOS Safari NEVER blocks `inp.click()` across an `await`!
    const isLogged = typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn();
    const hasLocalForms = (typeof window.hasFormsEngineAccess === "function")
      ? window.hasFormsEngineAccess()
      : (localStorage.getItem("gat_pro_unlocked") === "true" || localStorage.getItem("gat_pro_unlocked") === "1");

    if (!hasLocalForms && !isLogged) {
      const pm = document.getElementById("gat-profile-modal");
      if (pm) pm.remove();
      if (typeof window.openProPaywall === "function") {
        window.openProPaywall("", "forms");
      } else {
        window.location.href = "/pricing/?sku=forms_90d_89";
      }
      return;
    }

    let inp = document.getElementById("gat-prof-vault-file-inp");
    if (!inp) {
      inp = document.createElement("input");
      inp.type = "file";
      inp.id = "gat-prof-vault-file-inp";
      inp.accept = "image/*,application/pdf,.pdf,.heic,.heif";
      inp.multiple = true;
      inp.style.display = "none";
      document.body.appendChild(inp);
    }

    inp.onchange = async function() {
      if (!inp.files || !inp.files.length) return;
      const selectedFiles = Array.from(inp.files).slice(0, 6);
      inp.value = "";

      // If logged-in user hadn't synced entitlement locally yet, verify now (after file selection!)
      if (typeof window.hasFormsEngineAccess === "function" && !window.hasFormsEngineAccess()) {
        if (typeof window.verifyServerEntitlementBeforePaywall === "function") {
          const okLive = await window.verifyServerEntitlementBeforePaywall(window.hasFormsEngineAccess);
          if (!okLive) {
            const pm = document.getElementById("gat-profile-modal");
            if (pm) pm.remove();
            if (typeof window.openProPaywall === "function") window.openProPaywall("", "forms");
            return;
          }
        }
      }

      const l = getCurLang();
      const lt = LOCK_I18N[l] || LOCK_I18N.en;
      window._gatUploadInProgress = true;
      window.showGatUploadSpinner(lt.spinTitle, 120);

      try {
        const newFilesArr = [];
        for (let i = 0; i < selectedFiles.length; i++) {
          const f = selectedFiles[i];
          const comp = await window.fileToCompressedBase64(f);
          if (comp && comp.base64Data) newFilesArr.push(comp);
          if (typeof window.updateGatUploadProgress === "function") {
            window.updateGatUploadProgress(10 + Math.round(((i + 1) / selectedFiles.length) * 16));
          }
        }
        if (!newFilesArr.length) throw new Error("Could not read selected file on this device.");
        if (typeof window.updateGatUploadProgress === "function") window.updateGatUploadProgress(30);

        const parsedTarget = targetDocId ? String(targetDocId).split("_") : [];
        const hintOwner = parsedTarget.length >= 2 ? parsedTarget[0] : (window._gatProfileUploadOwner || "me");
        const hintSlot = parsedTarget.length >= 2 ? parsedTarget.slice(1).join("_") : "";
        window._gatActiveUploadOwner = hintOwner;

        let combinedFilesForAudit = newFilesArr.slice();
        if (isAppend && targetDocId) {
          const existingDoc = await idbGetDoc(targetDocId);
          if (existingDoc && Array.isArray(existingDoc.pages) && existingDoc.pages.length > 0) {
            combinedFilesForAudit = existingDoc.pages.map(function(p) {
              return { mimeType: p.mimeType || "image/jpeg", base64Data: p.base64Data };
            }).concat(newFilesArr).slice(0, 6);
          }
        }

        const activeUid = getActiveUid();
        const waPh = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
        const devTok = localStorage.getItem("gat_device_auth_tok") || "";

        const abortCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const abortTmr = setTimeout(function() { if (abortCtrl) abortCtrl.abort(); }, 120000);

        let res;
        try {
          res = await fetch(getApiUrl(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: abortCtrl ? abortCtrl.signal : undefined,
            body: JSON.stringify({
              mimeType: combinedFilesForAudit[0].mimeType,
              base64Data: combinedFilesForAudit[0].base64Data,
              files: combinedFilesForAudit,
              mode: "audit_and_autofill",
              slotKey: hintSlot,
              ownerParty: hintOwner,
              uid: activeUid,
              waPhone: waPh,
              deviceAuthToken: devTok,
              lang: l
            })
          });
        } finally {
          clearTimeout(abortTmr);
        }

        let data = null;
        try {
          data = await res.json();
        } catch (parseErr) {
          throw new Error("Upload too large or interrupted (HTTP " + res.status + "). Please try uploading 1–2 pages at a time.");
        }
        if (typeof window.updateGatUploadProgress === "function") window.updateGatUploadProgress(94);
        if (!res.ok || !data || !data.ok || !data.result) {
          throw new Error((data && (data.error || data.details)) || ("Server scan error (HTTP " + res.status + ")"));
        }

        const r = data.result;
        const detectedSlot = normalizeSlotKey(hintSlot || r.doc_type || r.doc_title_detected || "doc");
        const detectedOwner = detectedSlot === "marriage" ? "me" : hintOwner;
        const finalDocId = canonicalSlotId(detectedOwner, detectedSlot);

        await window.saveScannedDocToVault({
          docId: finalDocId,
          slotKey: detectedSlot,
          ownerParty: detectedOwner,
          docType: r.doc_type || detectedSlot,
          docTitle: r.doc_title_detected || detectedSlot.toUpperCase(),
          issuingCountry: r.issuing_country || "",
          isComplete: r.is_complete !== false,
          incompleteReasons: Array.isArray(r.incomplete_reasons) ? r.incomplete_reasons : [],
          hasApostille: r.has_apostille_visible === true,
          hasUnderlyingBody: r.has_underlying_certificate_body !== false,
          hasSefach: Boolean(r.has_full_sefach_visible === true || r.israeli_address_he),
          isLongForm: r.is_long_form_both_parents !== false,
          expiryDateIso: r.expiry_date_iso || r.passport_expiry_date || "",
          rawScanResult: r
        }, combinedFilesForAudit, Boolean(isAppend));

        window._gatUploadInProgress = false;
        window.hideGatUploadSpinner();

        if (typeof window.forceRefreshLivePibaFormDom === "function") {
          window.forceRefreshLivePibaFormDom();
        } else if (typeof window.mountUnifiedPibaFormsEngine === "function") {
          window.mountUnifiedPibaFormsEngine();
        }
        const openModal = document.getElementById("gat-new-user-doc-modal");
        if (openModal && typeof window.showNewUserDocUploadModal === "function") {
          const curF = (window.gatFormsState && (window.gatFormsState.activeForm || window.gatFormsState.pf_active_form)) || "ash3";
          window.showNewUserDocUploadModal(curF, null, true);
        }
      } catch (e) {
        window._gatUploadInProgress = false;
        window.hideGatUploadSpinner(true);
        const errTxt = (e && e.name === "AbortError")
          ? "Upload timed out after 120s (2 minutes) on mobile network. Please try a clearer photo or Wi-Fi."
          : String((e && e.message) || e || "Upload error");
        console.error("Mobile Vault upload error:", e);
        const listBox = document.getElementById("gat-prof-docs-list");
        if (listBox) {
          let errDiv = document.getElementById("gat-vault-mobile-err");
          if (!errDiv) {
            errDiv = document.createElement("div");
            errDiv.id = "gat-vault-mobile-err";
            listBox.parentNode.insertBefore(errDiv, listBox);
          }
          errDiv.style.cssText = "background:#fef2f2;border:2px solid #dc2626;color:#991b1b;padding:10px 12px;border-radius:10px;font-size:0.8rem;font-weight:800;margin-bottom:10px;line-height:1.4;";
          errDiv.textContent = "⚠️ " + errTxt;
        } else {
          alert("⚠️ " + errTxt);
        }
      }
      if (typeof window.renderGatProfileVaultList === "function") await window.renderGatProfileVaultList();
      if (typeof window.renderModalVaultListIfOpen === "function") await window.renderModalVaultListIfOpen();
    };

    window._gatFilePickerOpenAt = Date.now();
    inp.click();
  };

  window.showIncompleteDocDetails = async function(docId) {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const docs = await window.fetchMergedVaultDocsList();
    const d = docs.find(function(x) { return x && x.docId === docId; });
    const incState = computeDocumentIncompleteState(d);
    const reasons = incState.reasons.length ? incState.reasons : [lt.rsnMarApos];
    let old = document.getElementById("gat-incomplete-doc-modal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "gat-incomplete-doc-modal";
    m.dir = l === "he" ? "rtl" : "ltr";
    m.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(15,23,42,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;";
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    const safeId = String(docId || "").replace(/'/g, "\\'");
    m.innerHTML =
      '<div style="background:#fff;border:3px solid #dc2626;border-radius:16px;max-width:480px;width:100%;padding:20px;box-shadow:0 20px 45px rgba(0,0,0,0.4);color:#0f172a;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
          '<div style="font-weight:900;font-size:0.98rem;color:#b91c1c;">' + lt.whyModalTitle + '</div>' +
          '<button type="button" onclick="document.getElementById(\'gat-incomplete-doc-modal\').remove()" style="background:none;border:none;font-size:1.2rem;font-weight:900;cursor:pointer;color:#64748b;">✕</button>' +
        '</div>' +
        '<div style="font-size:0.84rem;font-weight:800;color:#0f172a;margin-bottom:8px;">📄 ' + ((d && d.docTitle) || docId) + '</div>' +
        '<ul style="margin:0 0 12px 18px;padding:0;font-size:0.81rem;color:#991b1b;font-weight:700;line-height:1.45;">' +
          reasons.map(function(r) { return '<li style="margin-bottom:6px;">' + r + '</li>'; }).join("") +
        '</ul>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" onclick="document.getElementById(\'gat-incomplete-doc-modal\').remove();window.triggerGatVaultUpload(\'' + safeId + '\', true)" style="flex:1;background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 14px;font-size:0.82rem;font-weight:900;cursor:pointer;">' + lt.upMissingBtn + '</button>' +
          '<button type="button" onclick="document.getElementById(\'gat-incomplete-doc-modal\').remove();window.viewGatVaultDoc(\'' + safeId + '\')" style="background:#0284c7;color:#fff;border:none;border-radius:9px;padding:10px 14px;font-size:0.82rem;font-weight:900;cursor:pointer;">' + lt.viewScanBtn + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
  };

  async function getFullDocPagesWithR2Fallback(docId) {
    let rec = await idbGetDoc(docId);
    if (rec && Array.isArray(rec.pages) && rec.pages.length > 0) return rec;
    const allUids = getAllActiveUids();
    for (let i = 0; i < allUids.length; i++) {
      try {
        const res = await fetch(getApiUrl(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "get_uploaded_doc", uid: allUids[i], docId: docId }) });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.pages) && data.pages.length > 0) {
          rec = Object.assign({}, data.meta || { docId: docId }, { pages: data.pages });
          await idbPutDoc(rec);
          return rec;
        }
      } catch (e) {}
    }
    return rec;
  }

  window.viewGatVaultDoc = async function(docId) {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const rec = await getFullDocPagesWithR2Fallback(docId);
    if (!rec || !Array.isArray(rec.pages) || !rec.pages.length) {
      alert(lt.legacyReupAlert);
      return;
    }
    let old = document.getElementById("gat-vault-viewer-modal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "gat-vault-viewer-modal";
    m.dir = l === "he" ? "rtl" : "ltr";
    m.style.cssText = "position:fixed;inset:0;z-index:2147483645;background:rgba(4,18,38,0.88);backdrop-filter:blur(5px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;";
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    const pagesHtml = rec.pages.map(function(p, idx) {
      const mime = p.mimeType || "image/jpeg";
      const src = "data:" + mime + ";base64," + p.base64Data;
      const pLbl = lt.pageOf.replace("{i}", String(idx + 1)).replace("{n}", String(rec.pages.length));
      if (mime.indexOf("pdf") !== -1) return '<div style="margin-bottom:14px;"><div style="font-size:0.76rem;font-weight:800;color:#94a3b8;margin-bottom:4px;">' + pLbl + ' (PDF)</div><iframe src="' + src + '" style="width:100%;height:70vh;border:none;border-radius:10px;background:#fff;"></iframe></div>';
      return '<div style="margin-bottom:14px;"><div style="font-size:0.76rem;font-weight:800;color:#94a3b8;margin-bottom:4px;">' + pLbl + '</div><img src="' + src + '" style="max-width:100%;height:auto;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,0.4);" /></div>';
    }).join("");
    m.innerHTML =
      '<div style="width:100%;max-width:680px;max-height:90dvh;background:#082548;border:2px solid #0284c7;border-radius:18px;display:flex;flex-direction:column;overflow:hidden;">' +
        '<div style="padding:12px 16px;background:#04152d;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="font-weight:900;font-size:0.92rem;">📄 ' + (rec.docTitle || rec.docType || "") + ' (' + rec.pages.length + 'p)</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" onclick="window.downloadGatVaultDoc(\'' + String(docId).replace(/'/g, "\\'") + '\')" style="background:#0f766e;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-size:0.76rem;font-weight:900;cursor:pointer;">' + lt.saveBtn + '</button>' +
            '<button type="button" onclick="document.getElementById(\'gat-vault-viewer-modal\').remove()" style="background:rgba(255,255,255,0.15);color:#fff;border:none;width:30px;height:30px;border-radius:50%;font-weight:900;cursor:pointer;">✕</button>' +
          '</div>' +
        '</div>' +
        '<div style="padding:14px;overflow-y:auto;text-align:center;-webkit-overflow-scrolling:touch;">' + pagesHtml + '</div>' +
      '</div>';
    document.body.appendChild(m);
  };

  window.downloadGatVaultDoc = async function(docId) {
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const rec = await getFullDocPagesWithR2Fallback(docId);
    if (!rec || !Array.isArray(rec.pages) || !rec.pages.length) {
      alert(lt.legacyReupAlert);
      return;
    }
    rec.pages.forEach(function(p, idx) {
      const mime = p.mimeType || "image/jpeg";
      const ext = mime.indexOf("pdf") !== -1 ? "pdf" : (mime.indexOf("png") !== -1 ? "png" : "jpg");
      const a = document.createElement("a");
      a.href = "data:" + mime + ";base64," + p.base64Data;
      a.download = String(rec.docTitle || rec.docId || "document").replace(/[^a-zA-Z0-9_-]/g, "_") + "_p" + (idx + 1) + "." + ext;
      document.body.appendChild(a); a.click(); a.remove();
    });
  };

  function buildUnifiedVaultCardsHtml(docs, lt) {
    let html = '<div style="font-size:0.71rem;font-weight:800;color:#0369a1;margin-bottom:6px;">💡 ' + lt.tapSwitchHint + '</div>';
    html += '<div style="display:flex;flex-direction:column;gap:7px;">';
    docs.forEach(function(d) {
      const safeId = String(d.docId || "").replace(/'/g, "\\'");
      const safeSlot = String(d.slotKey || d.docType || "").replace(/'/g, "\\'");
      const safeOwner = String(d.ownerParty || "me").replace(/'/g, "\\'");
      const nSlot = normalizeSlotKey(d.slotKey || d.docType || d.docTitle || d.docId);
      const incState = computeDocumentIncompleteState(d);
      const isInc = incState.isInc;

      const ownerSelectHtml = (nSlot === "marriage")
        ? '<span style="background:#f3e8ff;color:#6b21a8;border:1px solid #d8b4fe;padding:2px 7px;border-radius:6px;font-size:0.69rem;font-weight:900;">' + lt.bothOpt + '</span>'
        : '<select onchange="window.changeVaultDocOwner(\'' + safeId + '\', this.value)" style="background:#e0f2fe;color:#0369a1;border:1.5px solid #0284c7;padding:3px 8px;border-radius:7px;font-size:0.74rem;font-weight:900;cursor:pointer;width:auto;display:inline-block;">' +
            '<option value="me"' + (d.ownerParty !== "partner" ? ' selected' : '') + '>' + lt.meOpt + '</option>' +
            '<option value="partner"' + (d.ownerParty === "partner" ? ' selected' : '') + '>' + lt.partnerOpt + '</option>' +
          '</select>';

      const statusBadge = isInc
        ? '<button type="button" onclick="window.showIncompleteDocDetails(\'' + safeId + '\')" style="background:#fef2f2;color:#dc2626;border:1.5px solid #dc2626;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:900;cursor:pointer;">' + lt.incBadgeBtn + '</button>'
        : '<span style="background:#dcfce7;color:#166534;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:900;">' + lt.compBadge + '</span>';

      html += '<div style="background:' + (isInc ? '#fff5f5' : '#ffffff') + ';border:1.5px solid ' + (isInc ? '#fca5a5' : '#cbd5e1') + ';border-radius:9px;padding:8px 10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="font-size:0.78rem;font-weight:800;color:#0f172a;display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
          ownerSelectHtml +
          '<span>' + (d.docTitle || d.docType || "") + '</span><span style="color:#64748b;font-size:0.7rem;">(' + (d.pageCount || 1) + 'p)</span>' + statusBadge +
        '</div><div style="display:flex;align-items:center;gap:5px;">' +
          (d.metadataOnly ? '<span style="font-size:0.68rem;color:#64748b;font-weight:800;">' + lt.delToReup + '</span>' :
            '<button type="button" onclick="window.viewGatVaultDoc(\'' + safeId + '\')" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:800;cursor:pointer;">' + lt.viewBtn + '</button>' +
            '<button type="button" onclick="window.downloadGatVaultDoc(\'' + safeId + '\')" style="background:#0f766e;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:800;cursor:pointer;">' + lt.saveBtn + '</button>' +
            '<button type="button" onclick="window.triggerGatVaultUpload(\'' + safeId + '\', true)" style="background:' + (isInc ? '#dc2626' : '#e2e8f0') + ';color:' + (isInc ? '#fff' : '#0f172a') + ';border:none;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:800;cursor:pointer;">' + lt.pageBtn + '</button>'
          ) +
          '<button type="button" onclick="window.deleteGatVaultDoc(\'' + safeId + '\', \'' + safeSlot + '\', \'' + safeOwner + '\')" style="background:#fef2f2;color:#dc2626;border:1px solid #fecaca;border-radius:6px;padding:4px 8px;font-size:0.7rem;font-weight:800;cursor:pointer;">🗑️</button>' +
        '</div></div>';
    });
    html += '</div>';
    return html;
  }

  window.renderGatProfileVaultList = async function() {
    const listBox = document.getElementById("gat-prof-docs-list");
    if (!listBox) return;
    const docs = await window.fetchMergedVaultDocsList();
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    const curProfParty = window._gatProfileUploadOwner || "me";

    let html = "";
    if (docs.length > 0) {
      html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
        '<div style="font-size:0.78rem;font-weight:900;color:#082548;">' + lt.profVaultHdr.replace("{n}", String(docs.length)) + '</div>' +
        '<button type="button" onclick="window.deleteAllGatVaultDocs()" style="background:#fef2f2;color:#dc2626;border:1.5px solid #fca5a5;border-radius:7px;padding:4px 9px;font-size:0.7rem;font-weight:900;cursor:pointer;">' + lt.delAllBtn.replace("{n}", String(docs.length)) + '</button>' +
      '</div>';
      html += buildUnifiedVaultCardsHtml(docs, lt);
    } else {
      html += '<div style="padding:12px;background:#f8fafc;border:1.5px dashed #cbd5e1;border-radius:10px;text-align:center;font-size:0.79rem;color:#64748b;font-weight:700;">' + lt.emptyVaultMsg + '</div>';
    }

    html += '<div style="margin-top:12px;padding-top:10px;border-top:1.5px solid #e2e8f0;">' +
      '<div style="font-size:0.76rem;font-weight:900;color:#0f172a;margin-bottom:6px;">👤 ' + lt.profPartyLbl + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        '<button type="button" onclick="window.setProfileUploadOwner(\'me\')" style="padding:9px 10px;border-radius:9px;border:2px solid ' + (curProfParty === "me" ? "#0284c7" : "#cbd5e1") + ';background:' + (curProfParty === "me" ? "#e0f2fe" : "#f8fafc") + ';color:' + (curProfParty === "me" ? "#0369a1" : "#475569") + ';font-size:0.78rem;font-weight:900;cursor:pointer;">' + (curProfParty === "me" ? "☑️ " : "⬜ ") + lt.meOpt + '</button>' +
        '<button type="button" onclick="window.setProfileUploadOwner(\'partner\')" style="padding:9px 10px;border-radius:9px;border:2px solid ' + (curProfParty === "partner" ? "#0284c7" : "#cbd5e1") + ';background:' + (curProfParty === "partner" ? "#e0f2fe" : "#f8fafc") + ';color:' + (curProfParty === "partner" ? "#0369a1" : "#475569") + ';font-size:0.78rem;font-weight:900;cursor:pointer;">' + (curProfParty === "partner" ? "☑️ " : "⬜ ") + lt.partnerOpt + '</button>' +
      '</div>' +
    '</div>';

    if (typeof window.buildGatAll8FormsProfileHtml === "function") {
      html += window.buildGatAll8FormsProfileHtml();
    }
    listBox.innerHTML = html;
  };

  window.renderModalVaultListIfOpen = async function() {
    const banner = document.getElementById("gat-nu-already-banner");
    if (!banner || typeof window.fetchMergedVaultDocsList !== "function") return;
    const docs = await window.fetchMergedVaultDocsList();
    if (!docs || !docs.length) { banner.style.display = "none"; return; }
    const l = getCurLang();
    const lt = LOCK_I18N[l] || LOCK_I18N.en;
    banner.style.display = "block";
    banner.style.cssText = "background:#f8fafc;border:2px solid #0284c7;border-radius:12px;padding:10px 12px;margin-bottom:12px;";
    let html = '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
      '<div style="font-size:0.8rem;font-weight:900;color:#082548;">' + lt.vaultBannerHdr.replace("{n}", String(docs.length)) + '</div>' +
      '<button type="button" onclick="window.deleteAllGatVaultDocs()" style="background:#fef2f2;color:#dc2626;border:1.5px solid #fca5a5;border-radius:7px;padding:4px 9px;font-size:0.7rem;font-weight:900;cursor:pointer;">' + lt.delAllBtn.replace("{n}", String(docs.length)) + '</button>' +
    '</div>';
    html += buildUnifiedVaultCardsHtml(docs, lt);
    banner.innerHTML = html;
  };

  setTimeout(function() {
    window.reconcileCoupleRolesAcrossForms().then(function() {
      if (typeof window.mountUnifiedPibaFormsEngine === "function" && !document.getElementById("gat-new-user-doc-modal")) {
        window.mountUnifiedPibaFormsEngine();
      }
    });
  }, 400);
})();
} catch (_gatBlkErr_27) {
  console.error('[GAT Block 27 Runtime Boundary Caught Error]:', _gatBlkErr_27);
}


/* ==================== [GAT ISOLATED BLOCK 28 (L9886..L11117)] ==================== */
try {
// === GAT CONSULTATIVE SALES & DOSSIER UI V5 START ===
(function initGatConsultativeSalesAndDossierV6() {
  if (window._gatConsultativeSalesV6Active) return;
  window._gatConsultativeSalesV6Active = true;

  const DOSSIER_CACHE_KEY = "gat_ai_dossier_cache_v1";
  const ANON_ID_KEY = "gat_anon_partner_id";
  const DRAWER_POS_KEY = "gat_hd_drawer_pos_v1";
  const VISIT_BOOT_KEY = "gat_visit_booted_v6";
  const IS_RETURNING_VISIT_KEY = "gat_is_returning_visit_v6";
  const SENT_THIS_VISIT_KEY = "gat_sent_msg_this_visit_v6";
  const ROLLING_KEYS = ["gat_hd_rolling_v2", "gat_helpdesk_hist_v2"];
  const VALID_LANGS = ["en", "he", "fr", "es", "de", "ru"];

  window._gatTrapModalRegistry = window._gatTrapModalRegistry || {};
  window._gatStartingNewTopic = false;
  window._gatDossierSyncedOnce = false;
  window.matchPreAiInstantRoute = function() { return null; };

  function getActiveLang() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (VALID_LANGS.includes(pathLang)) return pathLang;
    const spL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (VALID_LANGS.includes(spL)) return spL;
    const l = String(window.appLang || window.gatLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return VALID_LANGS.includes(l) ? l : "en";
  }

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function getOrCreateAnonPartnerId() {
    try {
      let id = localStorage.getItem(ANON_ID_KEY) || "";
      if (!id || id.length < 8) {
        id = "anon_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(ANON_ID_KEY, id);
      }
      return id;
    } catch (e) { return "anon_session"; }
  }

  function getResolvedUid() {
    try {
      if (window.gatUid && window.gatUid !== "anon" && window.gatUid !== "guest") return window.gatUid;
      const wa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
      const digits = String(wa).replace(/\D/g, "");
      if (digits.length >= 8) return "wa_" + digits;
      const storedUid = localStorage.getItem("gat_uid") || "";
      if (storedUid && storedUid !== "anon" && storedUid !== "guest") return storedUid;
    } catch (e) {}
    return "anon";
  }

  function escHtml(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function cleanLocalFirstName(raw) {
    const s = String(raw || "").trim().replace(/\s+/g, " ");
    if (!s || s.length < 2) return "";
    const first = s.split(" ")[0].replace(/[^A-Za-z\u00C0-\u024F\u0400-\u04FF\u0590-\u05FF'-]/g, "");
    if (!first || first.length < 2 || first.length > 28) return "";
    if (/^(guest|anon|anonymous|user|test|admin|unknown|null|undefined|applicant)$/i.test(first)) return "";
    return first.charAt(0).toUpperCase() + first.slice(1);
  }

  function loadCachedDossier() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(DOSSIER_CACHE_KEY) || "{}") || {}; } catch (e) { d = {}; }
    if (!d.firstName) {
      try {
        const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}") || {};
        const st = window.gatFormsState || {};
        const cands = [
          st.pf_given_name_en, st.pf_first_name, draft.pf_given_name_en,
          draft.pf_first_name, draft.pf_full_name_en, draft.pf_given_he,
          localStorage.getItem("gat_last_payer_name")
        ];
        for (let i = 0; i < cands.length; i++) {
          const fn = cleanLocalFirstName(cands[i]);
          if (fn) { d.firstName = fn; break; }
        }
      } catch (e) {}
    }
    if (!d.firstName) {
      try {
        const scans = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || "[]") || [];
        for (let j = 0; j < scans.length; j++) {
          const sc = scans[j];
          if (sc && sc.ownerParty !== "partner") {
            const fn2 = cleanLocalFirstName(sc.givenNameEn || sc.firstName || sc.fullNameEn || sc.givenNameHe);
            if (fn2) { d.firstName = fn2; break; }
          }
        }
      } catch (e) {}
    }
    d.discussedTopics = Array.isArray(d.discussedTopics) ? d.discussedTopics : [];
    d.recommendedSkus = Array.isArray(d.recommendedSkus) ? d.recommendedSkus : [];
    return d;
  }

  // Lock First-Visit vs Returning-Visit state once per browser session
  (function initVisitSessionFlag() {
    try {
      if (!sessionStorage.getItem(VISIT_BOOT_KEY)) {
        const initialDossier = loadCachedDossier();
        const hadPriorBeforeThisVisit = Boolean(
          Number(initialDossier.turnCount || 0) > 0 ||
          (Array.isArray(initialDossier.discussedTopics) && initialDossier.discussedTopics.length > 0)
        );
        sessionStorage.setItem(IS_RETURNING_VISIT_KEY, hadPriorBeforeThisVisit ? "1" : "0");
        sessionStorage.setItem(VISIT_BOOT_KEY, "1");
      }
    } catch (e) {}
  })();

  function isTrueReturningVisit() {
    try {
      return sessionStorage.getItem(IS_RETURNING_VISIT_KEY) === "1";
    } catch (e) { return false; }
  }

  function saveCachedDossier(newDossier, vaultSummary) {
    try {
      const cur = loadCachedDossier();
      const merged = Object.assign({}, cur, newDossier || {});
      if (vaultSummary) merged.vaultSummary = vaultSummary;
      localStorage.setItem(DOSSIER_CACHE_KEY, JSON.stringify(merged));
      return merged;
    } catch (e) { return newDossier || {}; }
  }

  function getScreenHistory() {
    for (let i = 0; i < ROLLING_KEYS.length; i++) {
      try {
        const arr = JSON.parse(localStorage.getItem(ROLLING_KEYS[i]) || "[]");
        if (Array.isArray(arr) && arr.length > 0) return arr.slice(-10);
      } catch (e) {}
    }
    return [];
  }

  function setScreenHistory(arr) {
    const trimmed = Array.isArray(arr) ? arr.slice(-10) : [];
    window._gatHelpdeskHistory = trimmed;
    ROLLING_KEYS.forEach(function(k) {
      try { localStorage.setItem(k, JSON.stringify(trimmed)); } catch (e) {}
    });
  }

  const V6_I18N = {
    en: {
      s1Hello: "👋 <strong>Shalom{NAME}! I'm your personal Giyur &amp; Aliyah Spok.</strong>",
      s1Sub: "Would you like help today with <strong>Giyur (Conversion)</strong>, <strong>Aliyah / Spousal Visa</strong>, or <strong>Both</strong> — or just type any question below?",
      optGiyurLbl: "🕍 Help with Giyur (Shul, Beit Din & Conversion)",
      optGiyurQ: "I'd like help with Giyur (Conversion & Beit Din).",
      optAliyahLbl: "✈️ Help with Aliyah or Spousal Visa",
      optAliyahQ: "I'd like help with Aliyah or a Spousal / Partner Visa.",
      optBothLbl: "💍 Both — Giyur + Aliyah / Partner Track",
      optBothQ: "I need help with both Giyur and Aliyah / Israeli Partner status.",
      retHelloName: "👋 <strong>Welcome back, {NAME}!</strong>",
      retHelloAnon: "👋 <strong>Welcome back!</strong>",
      retSub: "Your track notes are saved in your account. Want to <strong>pick up where we left off</strong>, view your recommended pass, or <strong>start something new</strong>?",
      contPrefix: "▶️ Continue: ",
      contPrompt: "Let's continue where we left off on: {TOPIC}. What is my best next step?",
      vaultIncBtn: "⚠️ {N} Incomplete Document(s) in Vault — Review & Fix",
      vaultIncQ: "Help me check and fix my incomplete uploaded documents in my Vault.",
      recPassBtn: "💎 View Recommended Pass Details on Pricing Page →",
      newTopicBtn: "✨ Start Something New (Giyur, Aliyah, or Both)",
      tapWhyChip: "Tap Why →",
      trapBadgeHdr: "🚨 INSIDER WARNING & PROTECTION",
      secRule: "📜 1. How It Actually Works",
      secRisk: "🛑 2. The Common Mistake People Make Alone",
      secFix: "✅ 3. How GiyurAliyahTrack Makes You Bulletproof",
      modalPricing: "💎 See Full Pass Details & What's Included →",
      modalConcierge: "🤝 Request $0 Upfront Concierge Quote →",
      modalAsk: "💬 Back to Chat",
      ph: "Ask anything about shul, Giyur, Aliyah, forms, or passes...",
      dragTip: "Drag header to move window"
    },
    he: {
      s1Hello: "👋 <strong>שלום{NAME}! אני השותף האישי שלכם למסלול הגיור והעלייה.</strong>",
      s1Sub: "תרצו עזרה היום בנושא <strong>גיור (קהילה ובית הדין)</strong>, <strong>עלייה / אשרת בני זוג</strong>, או <strong>שניהם יחד</strong> — או פשוט הקלידו כל שאלה למטה?",
      optGiyurLbl: "🕍 עזרה בגיור (קהילה, תפילות ובית הדין)",
      optGiyurQ: "אשמח לעזרה בנושא גיור והכנה לבית הדין.",
      optAliyahLbl: "✈️ עזרה בעלייה או הליך מדורג לבני זוג",
      optAliyahQ: "אשמח לעזרה בנושא עלייה או אשרת בני זוג במשרד הפנים.",
      optBothLbl: "💍 שניהם יחד — גיור + עלייה / בן זוג ישראלי",
      optBothQ: "אני צריך עזרה בשילוב של גיור ועלייה / הסדרת מעמד עם בן או בת זוג.",
      retHelloName: "👋 <strong>ברוכים השבים, {NAME}!</strong>",
      retHelloAnon: "👋 <strong>ברוכים השבים!</strong>",
      retSub: "הנושאים שדיברנו עליהם שמורים בחשבון שלכם. תרצו <strong>להמשיך מאיפה שעצרנו</strong>, לצפות בחבילה המומלצת, או <strong>להתחיל נושא חדש</strong>?",
      contPrefix: "◀️ המשך: ",
      contPrompt: "בוא נמשיך מאיפה שעצרנו בנושא: {TOPIC}. מה הצעד הבא שלי?",
      vaultIncBtn: "⚠️ {N} מסמכים חסרים בכספת — לחצו לבדיקה",
      vaultIncQ: "עזור לי לבדוק ולהשלים את המסמכים החסרים בכספת שלי.",
      recPassBtn: "💎 צפייה בפרטי החבילה המומלצת בעמוד המחירים ←",
      newTopicBtn: "✨ התחלת נושא חדש (גיור, עלייה או שניהם)",
      tapWhyChip: "למה? לחצו ←",
      trapBadgeHdr: "🚨 אזהרת מומחים והגנה על התיק",
      secRule: "📜 1. איך זה באמת עובד בשטח",
      secRisk: "🛑 2. הטעות הנפוצה שעולה ביוקר",
      secFix: "✅ 3. איך המערכת שלנו מכינה ומגנה עליכם",
      modalPricing: "💎 לצפייה בפירוט החבילה המלא בעמוד המחירים ←",
      modalConcierge: "🤝 בקשת הצעת מחיר ללא עלות מראש ($0) ←",
      modalAsk: "💬 חזרה לצ׳אט",
      ph: "שאלו כל דבר על בית כנסת, גיור, עלייה, טפסים או חבילות...",
      dragTip: "גררו את הכותרת להזזת החלון"
    },
    fr: {
      s1Hello: "👋 <strong>Chalom{NAME} ! Je suis votre Partenaire Giyur &amp; Aliyah.</strong>",
      s1Sub: "Souhaitez-vous de l'aide pour le <strong>Giyur (Conversion)</strong>, l'<strong>Aliyah / Visa Conjoint</strong>, ou <strong>les deux</strong> — ou posez votre question ci-dessous ?",
      optGiyurLbl: "🕍 Aide pour le Giyur (Synagogue, Prières & Beit Din)",
      optGiyurQ: "Je souhaite de l'aide pour le Giyur (conversion et Beit Din).",
      optAliyahLbl: "✈️ Aide pour l'Aliyah ou Visa Conjoint",
      optAliyahQ: "Je souhaite de l'aide pour l'Aliyah ou un visa conjoint au Misrad HaPanim.",
      optBothLbl: "💍 Les deux — Giyur + Aliyah / Partenaire",
      optBothQ: "J'ai besoin d'aide à la fois pour le Giyur et l'Aliyah / statut conjoint.",
      retHelloName: "👋 <strong>Bon retour, {NAME} !</strong>",
      retHelloAnon: "👋 <strong>Bon retour !</strong>",
      retSub: "Vos notes sont sauvegardées. Voulez-vous <strong>reprendre où nous étions</strong>, voir votre pass recommandé, ou <strong>démarrer un nouveau sujet</strong> ?",
      contPrefix: "▶️ Reprendre : ",
      contPrompt: "Reprenons sur : {TOPIC}. Quelle est ma prochaine étape ?",
      vaultIncBtn: "⚠️ {N} document(s) incomplet(s) dans le Coffre",
      vaultIncQ: "Aidez-moi à corriger mes documents incomplets dans le Coffre.",
      recPassBtn: "💎 Voir le détail du Pass recommandé →",
      newTopicBtn: "✨ Nouveau sujet (Giyur, Aliyah ou les deux)",
      tapWhyChip: "Pourquoi ? →",
      trapBadgeHdr: "🚨 POINT DE VIGILANCE ESSENTIEL",
      secRule: "📜 1. Comment cela fonctionne réellement",
      secRisk: "🛑 2. L'erreur fréquente en démarche seule",
      secFix: "✅ 3. Comment GiyurAliyahTrack vous prépare",
      modalPricing: "💎 Voir tout ce qui est inclus sur la page Tarifs →",
      modalConcierge: "🤝 Demander un devis Conciergerie (0 $ d'avance) →",
      modalAsk: "💬 Retour au chat",
      ph: "Posez votre question sur la synagogue, le Giyur, l'Aliyah...",
      dragTip: "Glissez l'en-tête pour déplacer"
    },
    es: {
      s1Hello: "👋 <strong>¡Shalom{NAME}! Soy tu Socio de Giyur y Aliyah.</strong>",
      s1Sub: "¿Quieres ayuda hoy con <strong>Giyur (Conversión)</strong>, <strong>Aliyah / Visa de Pareja</strong>, o <strong>Ambos</strong> — o escribe tu pregunta abajo?",
      optGiyurLbl: "🕍 Ayuda con Giyur (Sinagoga, Rezos y Beit Din)",
      optGiyurQ: "Me gustaría recibir ayuda con Giyur (Conversión y Beit Din).",
      optAliyahLbl: "✈️ Ayuda con Aliyah o Visa de Pareja",
      optAliyahQ: "Me gustaría recibir ayuda con Aliyah o la Visa de Pareja en Misrad HaPanim.",
      optBothLbl: "💍 Ambos — Giyur + Aliyah / Pareja",
      optBothQ: "Necesito ayuda tanto con Giyur como con Aliyah / estatus de pareja.",
      retHelloName: "👋 <strong>¡Bienvenido/a de nuevo, {NAME}!</strong>",
      retHelloAnon: "👋 <strong>¡Bienvenido/a de nuevo!</strong>",
      retSub: "Tus notas siguen guardadas. ¿Quieres <strong>retomar donde quedamos</strong>, ver tu pase recomendado, o <strong>empezar algo nuevo</strong>?",
      contPrefix: "▶️ Continuar: ",
      contPrompt: "Continuemos sobre: {TOPIC}. ¿Cuál es mi siguiente paso?",
      vaultIncBtn: "⚠️ {N} documento(s) incompleto(s) en tu Bóveda",
      vaultIncQ: "Ayúdame a revisar mis documentos incompletos en mi Bóveda.",
      recPassBtn: "💎 Ver detalles del Pase recomendado en Precios →",
      newTopicBtn: "✨ Empezar un tema nuevo (Giyur, Aliyah o Ambos)",
      tapWhyChip: "Ver por qué →",
      trapBadgeHdr: "🚨 CLAVE INSIDER Y PROTECCIÓN",
      secRule: "📜 1. Cómo funciona en la vida real",
      secRisk: "🛑 2. El error común al hacerlo sin guía",
      secFix: "✅ 3. Cómo te prepara GiyurAliyahTrack",
      modalPricing: "💎 Ver todo lo que incluye en la página de Precios →",
      modalConcierge: "🤝 Solicitar presupuesto sin pago inicial ($0 hoy) →",
      modalAsk: "💬 Volver al chat",
      ph: "Pregunta sobre sinagoga, Giyur, Aliyah, formularios o pases...",
      dragTip: "Arrastra la barra para mover"
    },
    de: {
      s1Hello: "👋 <strong>Schalom{NAME}! Ich bin Ihr persönlicher Giyur &amp; Aliyah Track-Partner.</strong>",
      s1Sub: "Möchten Sie Hilfe bei <strong>Giur (Konversion)</strong>, <strong>Aliyah / Partner-Visum</strong> oder <strong>Beidem</strong> — oder tippen Sie Ihre Frage unten ein?",
      optGiyurLbl: "🕍 Hilfe bei Giur (Synagoge, Gebete & Beit Din)",
      optGiyurQ: "Ich möchte Hilfe beim Thema Giur (Konversion & Beit Din).",
      optAliyahLbl: "✈️ Hilfe bei Aliyah oder Ehepartner-Visum",
      optAliyahQ: "Ich möchte Hilfe bei Aliyah oder dem Partner-Visum beim Misrad HaPanim.",
      optBothLbl: "💍 Beides — Giur + Aliyah / Partner-Track",
      optBothQ: "Ich brauche Hilfe sowohl bei Giur als auch bei Aliyah / Partnerstatus.",
      retHelloName: "👋 <strong>Willkommen zurück, {NAME}!</strong>",
      retHelloAnon: "👋 <strong>Willkommen zurück!</strong>",
      retSub: "Ihre Notizen sind gespeichert. Möchten Sie <strong>weitermachen, wo wir aufgehört haben</strong>, oder <strong>etwas Neues starten</strong>?",
      contPrefix: "▶️ Weiter mit: ",
      contPrompt: "Machen wir weiter bei: {TOPIC}. Was ist mein nächster Schritt?",
      vaultIncBtn: "⚠️ {N} unvollständige(s) Dokument(e) im Tresor",
      vaultIncQ: "Hilf mir, meine unvollständigen Dokumente im Tresor zu prüfen.",
      recPassBtn: "💎 Empfohlenen Pass auf der Preisseite ansehen →",
      newTopicBtn: "✨ Neues Thema starten (Giur, Aliyah oder Beides)",
      tapWhyChip: "Warum? →",
      trapBadgeHdr: "🚨 INSIDER-HINWEIS & SCHUTZ",
      secRule: "📜 1. Wie es in der Praxis wirklich läuft",
      secRisk: "🛑 2. Der häufigste Anfängerfehler",
      secFix: "✅ 3. Wie GiyurAliyahTrack Sie vorbereitet",
      modalPricing: "💎 Alle Leistungen auf der Preisseite ansehen →",
      modalConcierge: "🤝 Kostenloses Angebot ($0 vorab) anfordern →",
      modalAsk: "💬 Zurück zum Chat",
      ph: "Frage zu Synagoge, Giur, Aliyah, Formularen oder Pässen...",
      dragTip: "Kopfzeile ziehen zum Verschieben"
    },
    ru: {
      s1Hello: "👋 <strong>Шалом{NAME}! Я ваш персональный партнёр по гиюру и репатриации.</strong>",
      s1Sub: "Вам нужна помощь с <strong>Гиюром (община и Бейт-Дин)</strong>, <strong>Алиёй / Визой супругов (СТУПРО)</strong> или <strong>обеими задачами</strong> — или просто напишите вопрос ниже?",
      optGiyurLbl: "🕍 Помощь с гиюром (синагога, молитвы и Бейт-Дин)",
      optGiyurQ: "Мне нужна помощь с гиюром и подготовкой к Бейт-Дину.",
      optAliyahLbl: "✈️ Помощь с Алиёй или визой супругов (СТУПРО)",
      optAliyahQ: "Мне нужна помощь с репатриацией (Алиёй) или визой партнёра в МВД.",
      optBothLbl: "💍 Оба направления — Гиюр + Алия / Партнёр",
      optBothQ: "Мне нужна помощь сразу и с гиюром, и с Алиёй / статусом супруга.",
      retHelloName: "👋 <strong>С возвращением, {NAME}!</strong>",
      retHelloAnon: "👋 <strong>С возвращением!</strong>",
      retSub: "Заметки вашего трека сохранены. Хотите <strong>продолжить с места остановки</strong>, посмотреть рекомендованный пакет или <strong>начать новую тему</strong>?",
      contPrefix: "▶️ Продолжить: ",
      contPrompt: "Давайте продолжим тему: {TOPIC}. Какой мой следующий шаг?",
      vaultIncBtn: "⚠️ Неполных документов в сейфе: {N} — проверить",
      vaultIncQ: "Помогите проверить и исправить неполные документы в моём сейфе.",
      recPassBtn: "💎 Посмотреть состав рекомендованного тарифа →",
      newTopicBtn: "✨ Начать новую тему (Гиюр, Алия или оба)",
      tapWhyChip: "Почему? →",
      trapBadgeHdr: "🚨 ВАЖНЫЙ НЮАНС И ЗАЩИТА",
      secRule: "📜 1. Как это работает на самом деле",
      secRisk: "🛑 2. Частая ошибка без подготовки",
      secFix: "✅ 3. Как GiyurAliyahTrack помогает вам",
      modalPricing: "💎 Посмотреть полный состав тарифа на странице цен →",
      modalConcierge: "🤝 Запросить расчёт консьержа ($0 предоплата) →",
      modalAsk: "💬 Вернуться в чат",
      ph: "Напишите вопрос про синагогу, гиюр, Алию, анкеты или тарифы...",
      dragTip: "Потяните заголовок для перемещения"
    }
  };

  function injectV6Styles() {
    if (document.getElementById("gat-sales-v6-css")) return;
    const st = document.createElement("style");
    st.id = "gat-sales-v6-css";
    st.textContent = `
      #gat-hd-fab { z-index: 2147483638 !important; }
      #gat-hd-drawer { z-index: 2147483640 !important; }
      #gat-hd-drawer .gat-hd-head {
        cursor: grab !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        touch-action: none !important;
      }
      #gat-hd-drawer .gat-hd-head:active { cursor: grabbing !important; }
      .gat-hd-copy-btn {
        background: rgba(255,255,255,0.18);
        color: #ffffff;
        border: 1px solid rgba(129,212,250,0.45);
        width: 30px;
        height: 30px;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 900;
        cursor: pointer !important;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gat-hd-copy-btn:hover { background: rgba(255,255,255,0.28); }
      #gat-hd-msgs,
      #gat-hd-msgs .gat-hd-bubble,
      #gat-hd-msgs .gat-hd-bubble p,
      #gat-hd-msgs .gat-hd-bubble span,
      #gat-hd-msgs .gat-hd-bubble div,
      #gat-hd-msgs .gat-hd-bubble strong,
      #gat-hd-msgs .gat-hd-bubble em,
      #gat-hd-msgs .gat-hd-bubble a,
      #gat-statutory-trap-modal,
      #gat-statutory-trap-modal * {
        -webkit-user-select: text !important;
        user-select: text !important;
      }
      #gat-hd-msgs a, #gat-hd-msgs button { cursor: pointer !important; }
      .gat-hd-bubble.bot {
        position: relative !important;
        max-width: 96% !important;
        background: #ffffff !important;
        border: 1.5px solid #cbd5e1 !important;
        border-radius: 14px !important;
        padding: 12px 13px !important;
        color: #0f172a !important;
        box-shadow: 0 3px 10px rgba(15,23,42,0.06) !important;
      }
      .gat-bub-copy-mini {
        float: right;
        margin: -2px -2px 4px 6px;
        background: #f1f5f9;
        color: #475569;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        padding: 2px 6px;
        font-size: 0.68rem;
        font-weight: 800;
        cursor: pointer !important;
        line-height: 1.2;
      }
      html[dir="rtl"] .gat-bub-copy-mini {
        float: left;
        margin: -2px 6px 4px -2px;
      }
      .gat-bub-copy-mini:hover { background: #e2e8f0; color: #0f172a; }
      .gat-v5-reply { font-size: 0.855rem; line-height: 1.55; color: #0f172a; }
      .gat-v5-reply p { margin: 0 0 7px 0; line-height: 1.48; }
      .gat-v5-reply p:last-child { margin-bottom: 0; }
      .gat-v5-num {
        display: block;
        margin: 7px 0; padding: 8px 10px;
        background: #f8fafc; border-inline-start: 3px solid #0284c7; border-radius: 8px;
        line-height: 1.52;
      }
      .gat-v5-bul {
        display: block;
        margin: 6px 0; padding: 6px 10px;
        background: #f8fafc; border-inline-start: 2.5px solid #38bdf8; border-radius: 7px;
        line-height: 1.52;
      }
      .gat-v5-trap-pill {
        width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin: 7px 0; padding: 8px 10px; border-radius: 10px;
        background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
        border: 1.8px solid #dc2626; color: #991b1b;
        font-size: 0.8rem; font-weight: 900; text-align: start; cursor: pointer !important;
        box-shadow: 0 3px 10px rgba(220,38,38,0.14); transition: transform 0.14s ease;
      }
      .gat-v5-trap-pill:hover { transform: translateY(-1px); background: #fee2e2; }
      .gat-v5-trap-chip {
        flex-shrink: 0; background: #dc2626; color: #ffffff;
        padding: 3px 8px; border-radius: 999px; font-size: 0.7rem; font-weight: 900; white-space: nowrap;
      }
      .gat-v5-inline-link {
        display: inline-block; margin: 3px 2px; padding: 4px 10px;
        border-radius: 8px; font-size: 0.79rem; font-weight: 900; text-decoration: none;
      }
      
      .gat-hd-bubble, .gat-hd-bubble.bot, .gat-v5-prose, .gat-v5-body { max-height: none !important; overflow-y: visible !important; overflow: visible !important; }
      .gat-v5-trap-pill { margin: 6px 0 2px 0 !important; padding: 7px 10px !important; font-size: 0.78rem !important; border-radius: 9px !important; }
      .gat-v5-actions { margin-top: 8px !important; padding-top: 8px !important; border-top: 1px solid #e2e8f0 !important; display: flex !important; flex-direction: column !important; gap: 6px !important; }
      .gat-v5-btn { padding: 8px 11px !important; font-size: 0.8rem !important; border-radius: 9px !important; }

      .gat-v5-actions {
        margin-top: 8px; padding-top: 8px; border-top: 1.5px dashed #cbd5e1;
        display: flex; flex-direction: column; gap: 6px;
      }
      .gat-v5-btn {
        width: 100%; text-align: start; padding: 8px 11px; border-radius: 10px;
        font-size: 0.795rem; font-weight: 850; line-height: 1.34; cursor: pointer !important;
        transition: transform 0.12s ease, box-shadow 0.12s ease;
      }
      .gat-v5-btn:hover { transform: translateY(-1px); }
      .gat-v5-btn.ask { background: #f0f9ff; border: 1.5px solid #38bdf8; color: #082548; }
      .gat-v5-btn.app { background: #fffbeb; border: 1.5px solid #f59e0b; color: #78350f; }
      .gat-v5-btn.close-cta {
        background: linear-gradient(135deg, #059669 0%, #047857 100%);
        border: 1.5px solid #047857; color: #ffffff;
        box-shadow: 0 4px 12px rgba(5,150,105,0.26);
      }
    `;
    document.head.appendChild(st);
  }

  // Make open #gat-hd-drawer draggable via its top .gat-hd-head bar!
  function setDrawerXY(drw, x, y) {
    const w = drw.offsetWidth || Math.min(390, window.innerWidth - 16);
    const h = drw.offsetHeight || 500;
    const clampedX = Math.max(4, Math.min(window.innerWidth - w - 4, x));
    const clampedY = Math.max(4, Math.min(window.innerHeight - Math.min(h, 64), y));
    drw.style.setProperty("left", Math.round(clampedX) + "px", "important");
    drw.style.setProperty("top", Math.round(clampedY) + "px", "important");
    drw.style.setProperty("right", "auto", "important");
    drw.style.setProperty("bottom", "auto", "important");
    drw.style.setProperty("margin", "0", "important");
    return { x: Math.round(clampedX), y: Math.round(clampedY) };
  }

  function restoreSavedDrawerPos(drw) {
    if (!drw || drw.style.display === "none" && !drw.classList.contains("open")) return;
    try {
      const raw = localStorage.getItem(DRAWER_POS_KEY);
      if (!raw) return;
      const pos = JSON.parse(raw);
      if (typeof pos.x === "number" && typeof pos.y === "number") {
        setDrawerXY(drw, pos.x, pos.y);
      }
    } catch (e) {}
  }

  function makeDrawerHeaderDraggable() {
    const drw = document.getElementById("gat-hd-drawer");
    if (!drw || drw.dataset.v6Draggable === "1") return;
    const head = drw.querySelector(".gat-hd-head");
    if (!head) return;
    drw.dataset.v6Draggable = "1";

    const titleEl = head.querySelector(".gat-hd-head-title");
    if (titleEl && titleEl.textContent.indexOf("⠿") === -1) {
      titleEl.textContent = "⠿ " + titleEl.textContent;
      const ui = V6_I18N[getActiveLang()] || V6_I18N.en;
      head.title = ui.dragTip;
    }

    let dragging = false;
    let moved = false;
    let startX = 0, startY = 0, origX = 0, origY = 0;

    function startDrag(cx, cy, target) {
      if (target && target.closest && target.closest("button, a, input, select, textarea")) return false;
      const rect = drw.getBoundingClientRect();
      dragging = true;
      moved = false;
      startX = cx;
      startY = cy;
      origX = rect.left;
      origY = rect.top;
      drw.style.transition = "none";
      return true;
    }

    function moveDrag(cx, cy, ev) {
      if (!dragging) return;
      const dx = cx - startX;
      const dy = cy - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (!moved) return;
      if (ev && ev.cancelable) ev.preventDefault();
      setDrawerXY(drw, origX + dx, origY + dy);
    }

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      if (moved) {
        const rect = drw.getBoundingClientRect();
        try {
          localStorage.setItem(DRAWER_POS_KEY, JSON.stringify({ x: Math.round(rect.left), y: Math.round(rect.top) }));
        } catch (e) {}
      }
    }

    head.addEventListener("mousedown", function(e) {
      if (e.button !== 0) return;
      if (!startDrag(e.clientX, e.clientY, e.target)) return;
      function onMm(ev) { moveDrag(ev.clientX, ev.clientY, ev); }
      function onMu() {
        window.removeEventListener("mousemove", onMm);
        window.removeEventListener("mouseup", onMu);
        endDrag();
      }
      window.addEventListener("mousemove", onMm);
      window.addEventListener("mouseup", onMu);
    });

    head.addEventListener("touchstart", function(e) {
      if (!e.touches || !e.touches[0]) return;
      startDrag(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });

    head.addEventListener("touchmove", function(e) {
      if (!dragging || !e.touches || !e.touches[0]) return;
      moveDrag(e.touches[0].clientX, e.touches[0].clientY, e);
      e.stopPropagation();
    }, { passive: false });

    head.addEventListener("touchend", function() { endDrag(); }, { passive: true });

    window.addEventListener("resize", function() {
      if (drw.classList.contains("open")) restoreSavedDrawerPos(drw);
    });
  }

  // Reliable clipboard copy + transcript serializer
  async function writeClipboardReliable(str) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = str;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e2) { return false; }
  }

  function serializeBubbleElement(bub, idx) {
    if (bub.classList.contains("user")) {
      return "[" + idx + "] USER:\n" + String(bub.textContent || "").trim();
    }
    const clone = bub.cloneNode(true);
    clone.querySelectorAll(".gat-bub-copy-mini").forEach(function(b) { b.remove(); });

    clone.querySelectorAll(".gat-v5-trap-pill").forEach(function(pill) {
      const oc = String(pill.getAttribute("onclick") || "");
      const m = oc.match(/openGatStatutoryTrapModal\(['"]([^'"]+)['"]\)/);
      const reg = (m && m[1] && window._gatTrapModalRegistry && window._gatTrapModalRegistry[m[1]]) || null;
      const lbl = String(pill.textContent || "").replace(/\s+/g, " ").trim();
      let rep = "\n  [TRAP PILL] " + lbl;
      if (reg) {
        rep += "\n    • Rule: " + reg.rule + "\n    • Risk: " + reg.risk + "\n    • Fix: " + reg.fix + " (SKU: " + reg.sku + ")";
      }
      pill.replaceWith(document.createTextNode(rep + "\n"));
    });

    const btnLines = [];
    clone.querySelectorAll("button").forEach(function(btn) {
      const lbl = String(btn.textContent || "").replace(/\s+/g, " ").trim();
      if (lbl) btnLines.push("  [BUTTON] " + lbl);
      btn.remove();
    });

    clone.querySelectorAll("a").forEach(function(a) {
      const lbl = String(a.textContent || "").replace(/\s+/g, " ").trim();
      const href = String(a.getAttribute("href") || "").trim();
      a.replaceWith(document.createTextNode("[" + lbl + "](" + href + ")"));
    });

    clone.querySelectorAll("p, .gat-v5-num, .gat-v5-bul, br, div").forEach(function(el) {
      if (el.tagName === "BR") el.replaceWith(document.createTextNode("\n"));
      else el.appendChild(document.createTextNode("\n"));
    });

    const bodyTxt = String(clone.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
    return "[" + idx + "] BOT:\n" + bodyTxt + (btnLines.length ? "\n" + btnLines.join("\n") : "");
  }

  window.copyFullGatChatTranscript = async function(btnEl) {
    const msgs = document.getElementById("gat-hd-msgs");
    const lines = [
      "=== GAT TRACKING PARTNER TRANSCRIPT ===",
      "URL: " + window.location.href + " | Lang: " + getActiveLang() + " | UID: " + getResolvedUid(),
      "----------------------------------------"
    ];
    if (msgs) {
      Array.from(msgs.querySelectorAll(".gat-hd-bubble")).forEach(function(b, i) {
        lines.push(serializeBubbleElement(b, i + 1));
        lines.push("");
      });
    }
    lines.push("========================================");
    const ok = await writeClipboardReliable(lines.join("\n"));
    if (btnEl) {
      const prev = btnEl.getAttribute("data-orig") || "📋";
      btnEl.setAttribute("data-orig", prev);
      btnEl.innerHTML = ok ? "✅" : "⚠️";
      btnEl.style.background = ok ? "#10b981" : "#ef4444";
      setTimeout(function() {
        btnEl.innerHTML = prev;
        btnEl.style.background = "";
      }, 1500);
    }
  };

  window.copySingleGatBubble = async function(miniBtn) {
    const bub = miniBtn && miniBtn.closest(".gat-hd-bubble");
    if (!bub) return;
    const ok = await writeClipboardReliable(serializeBubbleElement(bub, 1));
    miniBtn.textContent = ok ? "✅" : "⚠️";
    setTimeout(function() { miniBtn.textContent = "📋"; }, 1400);
  };

  function ensureCopyAndDragControls() {
    injectV6Styles();
    makeDrawerHeaderDraggable();

    const topBtns = document.querySelector("#gat-hd-drawer .gat-hd-top-btns");
    if (topBtns && !document.getElementById("gat-hd-copy-all-btn")) {
      const cpBtn = document.createElement("button");
      cpBtn.type = "button";
      cpBtn.id = "gat-hd-copy-all-btn";
      cpBtn.className = "gat-hd-copy-btn";
      cpBtn.title = "Copy full chat transcript";
      cpBtn.innerHTML = "📋";
      topBtns.insertBefore(cpBtn, topBtns.firstChild);
    }

    document.querySelectorAll("#gat-hd-msgs .gat-hd-bubble.bot").forEach(function(bub) {
      if (bub.querySelector(".gat-bub-copy-mini")) return;
      if (String(bub.textContent || "").trim().length < 15) return;
      const mini = document.createElement("button");
      mini.type = "button";
      mini.className = "gat-bub-copy-mini";
      mini.title = "Copy this reply";
      mini.textContent = "📋";
      bub.insertBefore(mini, bub.firstChild);
    });
  }

  function buildLocalizedPricingUrl(sku) {
    const l = getActiveLang();
    const cleanSku = String(sku || "suite_solo_life_399").trim();
    if (cleanSku.indexOf("concierge_") === 0) {
      return (l === "en" ? "" : "/" + l) + "/concierge-booking/?sku=" + encodeURIComponent(cleanSku) + "&lang=" + encodeURIComponent(l);
    }
    return (l === "en" ? "" : "/" + l) + "/pricing/?sku=" + encodeURIComponent(cleanSku) + "&lang=" + encodeURIComponent(l);
  }

  window.executeGatSalesActionV5 = function(kind, target) {
    const l = getActiveLang();
    const k = String(kind || "").toLowerCase();
    const tgt = String(target || "").trim();

    if (k === "pricing" || k === "sku" || k === "paywall") {
      const cleanTgt = tgt || "suite_solo_life_399";
      if (cleanTgt.indexOf("concierge_") !== 0 && typeof window.spotlightGatPricingSkuLive === "function") {
        window.spotlightGatPricingSkuLive(cleanTgt, false);
        return;
      }
      window.location.href = buildLocalizedPricingUrl(cleanTgt);
      return;
    }
    if (k === "concierge") {
      const cSku = tgt.indexOf("concierge_") === 0 ? tgt : "concierge_rabbi_349";
      window.location.href = (l === "en" ? "" : "/" + l) + "/concierge-booking/?sku=" + encodeURIComponent(cSku) + "&lang=" + encodeURIComponent(l);
      return;
    }
    if (k === "obs" || k === "term") {
      if (typeof window.gatNavigateAndMinimize === "function") {
        window.gatNavigateAndMinimize(k, tgt, true);
        return;
      }
    }
    let mod = tgt || "hebrew-engine";
    let form = "";
    if (mod.indexOf(":") !== -1) {
      const sp = mod.split(":");
      mod = sp[0]; form = sp[1] || "";
    }
    if (mod === "forms") mod = "hebrew-engine";
    if (mod === "beit_din" || mod === "beit-din") mod = "beit-din-150";
    if (mod === "couples") mod = "couples-sync";
    if (mod === "songs") mod = "songs-prayers";

    if (window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function") {
      window.openMod(mod);
      if (form && window.gatFormsState) {
        window.gatFormsState.activeForm = form;
        if (typeof window.mountUnifiedPibaFormsEngine === "function") window.mountUnifiedPibaFormsEngine();
      }
      if (typeof window.toggleGatHelpdesk === "function") window.toggleGatHelpdesk(false, true);
    } else {
      window.location.href = "/app/?module=" + encodeURIComponent(mod) + (form ? "&form=" + encodeURIComponent(form) : "") + "&lang=" + encodeURIComponent(l);
    }
  };

  window.openGatStatutoryTrapModal = function(trapId) {
    const item = window._gatTrapModalRegistry && window._gatTrapModalRegistry[trapId];
    if (!item) return;
    const l = getActiveLang();
    const ui = V6_I18N[l] || V6_I18N.en;
    const dir = l === "he" ? "rtl" : "ltr";
    const sku = item.sku || "bd_suite_life_249";
    const isConcierge = sku.indexOf("concierge_") === 0;
    const destUrl = buildLocalizedPricingUrl(sku);

    const existing = document.getElementById("gat-statutory-trap-modal");
    if (existing) existing.remove();

    const bd = document.createElement("div");
    bd.id = "gat-statutory-trap-modal";
    bd.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(4,18,38,0.84);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:16px;";
    bd.innerHTML =
      '<div dir="' + dir + '" style="background:#ffffff;border:2.5px solid #dc2626;border-radius:18px;max-width:480px;width:100%;max-height:90dvh;overflow-y:auto;padding:20px 18px;color:#0f172a;box-shadow:0 24px 60px rgba(0,0,0,0.6);font-family:-apple-system,BlinkMacSystemFont,sans-serif;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">' +
          '<span style="background:#fef2f2;color:#dc2626;border:1.5px solid #fca5a5;padding:4px 10px;border-radius:999px;font-size:0.72rem;font-weight:900;">' + escHtml(ui.trapBadgeHdr) + '</span>' +
          '<button type="button" id="gat-trap-x-btn" style="background:#f1f5f9;border:none;width:30px;height:30px;border-radius:8px;font-weight:900;cursor:pointer;color:#334155;">✕</button>' +
        '</div>' +
        '<h3 style="margin:0 0 14px 0;font-size:1.08rem;font-weight:900;color:#991b1b;line-height:1.35;">' + escHtml(item.title) + '</h3>' +
        '<div style="background:#f8fafc;border-inline-start:3.5px solid #0284c7;border-radius:10px;padding:11px 12px;margin-bottom:10px;">' +
          '<div style="font-size:0.76rem;font-weight:900;color:#0369a1;margin-bottom:4px;">' + escHtml(ui.secRule) + '</div>' +
          '<div style="font-size:0.84rem;line-height:1.5;color:#1e293b;">' + escHtml(item.rule) + '</div>' +
        '</div>' +
        '<div style="background:#fff5f5;border-inline-start:3.5px solid #dc2626;border-radius:10px;padding:11px 12px;margin-bottom:10px;">' +
          '<div style="font-size:0.76rem;font-weight:900;color:#b91c1c;margin-bottom:4px;">' + escHtml(ui.secRisk) + '</div>' +
          '<div style="font-size:0.84rem;line-height:1.5;color:#7f1d1d;">' + escHtml(item.risk) + '</div>' +
        '</div>' +
        '<div style="background:#ecfdf5;border-inline-start:3.5px solid #059669;border-radius:10px;padding:11px 12px;margin-bottom:16px;">' +
          '<div style="font-size:0.76rem;font-weight:900;color:#047857;margin-bottom:4px;">' + escHtml(ui.secFix) + '</div>' +
          '<div style="font-size:0.84rem;line-height:1.5;color:#064e3b;">' + escHtml(item.fix) + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          '<a href="' + escHtml(destUrl) + '" style="display:block;text-align:center;background:linear-gradient(135deg,#059669,#047857);color:#ffffff;text-decoration:none;padding:13px 14px;border-radius:11px;font-size:0.88rem;font-weight:900;box-shadow:0 4px 14px rgba(5,150,105,0.3);">' + escHtml(isConcierge ? ui.modalConcierge : ui.modalPricing) + '</a>' +
          '<button type="button" id="gat-trap-back-btn" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;padding:10px 12px;border-radius:10px;font-size:0.82rem;font-weight:800;cursor:pointer;">' + escHtml(ui.modalAsk) + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bd);
    bd.onclick = function(e) { if (e.target === bd) bd.remove(); };
    document.getElementById("gat-trap-x-btn").onclick = function() { bd.remove(); };
    document.getElementById("gat-trap-back-btn").onclick = function() { bd.remove(); };
  };

  window.gatFormatSalesReplyV5 = function(rawReply) {
    if (!rawReply) return "";
    const l = getActiveLang();
    const ui = V6_I18N[l] || V6_I18N.en;
    let txt = String(rawReply).replace(/\[\[STATE:[^\]]*\]\]/gi, "").trim();

    const trapPills = [];
    const actions = [];

    // Extract [[TRAP:...]] cleanly out of prose so we deterministically place it right AFTER Paragraph 1!
    txt = txt.replace(/\[\[TRAP:([^\]]+)\]\]/gi, function(_, inner) {
      const parts = String(inner).split("|");
      const key = (parts[0] || "trap").trim();
      const title = (parts[1] || key).trim();
      const rule = (parts[2] || title).trim();
      const risk = (parts[3] || "").trim();
      const fix = (parts[4] || "").trim();
      const sku = (parts[5] || "bd_suite_life_249").trim();
      const trapId = "trap_" + Date.now().toString(36) + "_" + trapPills.length + "_" + Math.random().toString(36).slice(2, 6);
      window._gatTrapModalRegistry[trapId] = { key: key, title: title, rule: rule, risk: risk, fix: fix, sku: sku };
      trapPills.push(
        '<button type="button" class="gat-v5-trap-pill" onclick="window.openGatStatutoryTrapModal(\'' + trapId + '\')">' +
          '<span>🚨 ' + escHtml(title) + '</span> ' +
          '<span class="gat-v5-trap-chip">' + escHtml(ui.tapWhyChip) + '</span>' +
        '</button>'
      );
      return "\n\n";
    });

    txt = txt.replace(/\[\[ASK:([^|\r\n]+)\|([\s\S]*?)\]\]/gi, function(_, q, lbl) {
      actions.push({ type: "ask", q: String(q || "").trim(), label: String(lbl || "").trim() });
      return "";
    });

    txt = txt.replace(/\[\[ACT:([^|\r\n]+)\|([^|\r\n]*)\|([\s\S]*?)\]\]/gi, function(_, kind, target, lbl) {
      actions.push({ type: "act", kind: String(kind || "").trim(), target: String(target || "").trim(), label: String(lbl || "").trim() });
      return "";
    });

    txt = txt.replace(/\[\[NAV:([^|\r\n]+)\|([^|\r\n]*)(?:\|([\s\S]*?))?\]\]/gi, function(_, m1, m2, m3) {
      actions.push({ type: "act", kind: String(m1 || "").trim(), target: String(m2 || "").trim(), label: String(m3 || "").trim() || ("🔎 " + ui.modalPricing) });
      return "";
    }).trim();

    txt = txt.replace(/^[ \t]*[*+-][ \t]+/gm, "• ");

    const uList = [];
    txt = txt.replace(/<u>([\s\S]*?)<\/u>/gi, function(_, inner) {
      const ut = "__GAT_U_TOK_" + uList.length + "__";
      uList.push(inner);
      return ut;
    });

    txt = txt
      .replace(/([.!?])\s+(\d+\.\s+\*\*)/g, "$1\n\n$2")
      .replace(/([.!?])\s+(\*\*[A-Z\u0590-\u05FF\u0400-\u04FF][^*]{2,42}:\*\*)/g, "$1\n\n$2");

    let safe = escHtml(txt);

    uList.forEach(function(inner, idx) {
      safe = safe.replace(
        "__GAT_U_TOK_" + idx + "__",
        '<span style="text-decoration:underline;text-decoration-color:#dc2626;text-decoration-thickness:2px;font-weight:800;color:#991b1b;background:#fef2f2;padding:1px 5px;border-radius:5px;">' + escHtml(inner) + '</span>'
      );
    });

    safe = safe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(_, label, url) {
      const cleanUrl = String(url || "").trim();
      const isCheckout = /pricing|concierge/i.test(cleanUrl);
      return '<a href="' + cleanUrl + '" style="color:#0284c7;font-weight:800;text-decoration:underline;text-underline-offset:2px;background:transparent;padding:0;border:none;box-shadow:none;display:inline;">' + label + '</a>';
    });

    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#082548;font-weight:900;">$1</strong>');
    safe = safe.replace(/(^|[^*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?!\*)/g, '$1<em style="color:#0369a1;font-style:italic;font-weight:700;">$2</em>');

    const rawBlocks = safe.split(/\n{2,}/).map(function(b) { return b.trim(); }).filter(Boolean);
    const renderedBlocks = rawBlocks.map(function(trimmed) {
      const lines = trimmed.split(/\n/).filter(Boolean);
      const outLines = lines.map(function(ln) {
        const nMatch = ln.match(/^\s*(\d+\.)\s+([\s\S]+)$/);
        if (nMatch) {
          return '<div class="gat-v5-num"><strong style="color:#0284c7;font-weight:900;">' + nMatch[1] + ' </strong>' + nMatch[2] + '</div>';
        }
        if (/^\s*•\s+/.test(ln)) {
          return '<div class="gat-v5-bul"><strong style="color:#0284c7;font-weight:900;">• </strong>' + ln.replace(/^\s*•\s+/, "") + '</div>';
        }
        return '<p>' + ln + '</p>';
      }).join("");
      return '<div style="margin-bottom:6px;">' + outLines + '</div>';
    });

    // Keep answer prose 100% uninterrupted, then attach Trap Pill(s) cleanly at the bottom of the answer right above the action options
    let htmlBody = renderedBlocks.join("") + (trapPills.length > 0 ? '<div style="margin-top:8px;">' + trapPills.join("") + '</div>' : "");

    let actionsHtml = "";
    if (actions.length > 0) {
      actionsHtml = '<div class="gat-v5-actions">';
      actions.forEach(function(a) {
        if (a.type === "ask") {
          const sq = a.q.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
          actionsHtml += '<button type="button" class="gat-v5-btn ask" onclick="window.sendGatHelpdeskMsg(\'' + sq + '\')">' + escHtml(a.label) + '</button>';
        } else {
          const sk = a.kind.replace(/'/g, "\\'");
          const st = a.target.replace(/'/g, "\\'");
          const isClose = (a.kind === "pricing" || a.kind === "concierge" || a.kind === "sku" || a.label.indexOf("⚡") !== -1);
          const cls = isClose ? "close-cta" : "app";
          actionsHtml += '<button type="button" class="gat-v5-btn ' + cls + '" onclick="window.executeGatSalesActionV5(\'' + sk + '\', \'' + st + '\')">' + escHtml(a.label) + '</button>';
        }
      });
      actionsHtml += '</div>';
    }

    return '<div class="gat-v5-reply" data-v5-rendered="1">' + htmlBody + actionsHtml + '</div>';
  };
  window.gatStartNewPartnerTopic = function() {
    window._gatStartingNewTopic = true;
    setScreenHistory([]);
    window.renderGatSmartWelcomeCard(true);
  };

  window.renderGatSmartWelcomeCard = function(forceSession1) {
    if (window._gatAiMsgInFlight) return;
    ensureCopyAndDragControls();
    const msgs = document.getElementById("gat-hd-msgs");
    if (!msgs) return;
    const inp = document.getElementById("gat-hd-input");
    const l = getActiveLang();
    const ui = V6_I18N[l] || V6_I18N.en;
    if (inp) inp.placeholder = ui.ph;

    const hist = getScreenHistory();
    if (hist.length > 0 && !forceSession1) {
      msgs.innerHTML = "";
      hist.forEach(function(m) {
        if (!m || !m.text) return;
        const b = document.createElement("div");
        const isBot = (m.role === "model" || m.role === "assistant" || m.role === "ai");
        b.className = "gat-hd-bubble " + (isBot ? "bot" : "user");
        if (isBot) b.innerHTML = window.gatFormatSalesReplyV5(m.text);
        else b.textContent = m.text;
        msgs.appendChild(b);
      });
      ensureCopyAndDragControls();
      return;
    }

    const d = loadCachedDossier();
    const hasSeenIntroForever = (function() {
      try { return localStorage.getItem("gat_spok_intro_completed_v5") === "1"; } catch (e) { return false; }
    })();
    const showReturningCard = !forceSession1 && !window._gatStartingNewTopic && (
      hasSeenIntroForever ||
      (isTrueReturningVisit() && ((Array.isArray(d.discussedTopics) && d.discussedTopics.length > 0) || Number(d.turnCount || 0) > 0))
    );

    const card = document.createElement("div");
    card.className = "gat-hd-bubble bot";

    if (showReturningCard) {
      const helloHtml = d.firstName
        ? ui.retHelloName.replace("{NAME}", escHtml(d.firstName))
        : ui.retHelloAnon;
      let btns = '<div class="gat-v5-actions">';
      (d.discussedTopics || []).slice(0, 3).forEach(function(tp) {
        const promptTxt = ui.contPrompt.replace("{TOPIC}", tp).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        btns += '<button type="button" class="gat-v5-btn ask" onclick="window.sendGatHelpdeskMsg(\'' + promptTxt + '\')">' + escHtml(ui.contPrefix + tp) + '</button>';
      });
      const incCount = (d.vaultSummary && Number(d.vaultSummary.incompleteCount || 0)) || 0;
      if (incCount > 0) {
        const incQ = ui.vaultIncQ.replace(/'/g, "\\'");
        btns += '<button type="button" class="gat-v5-btn app" style="background:#fef2f2;border-color:#dc2626;color:#991b1b;" onclick="window.sendGatHelpdeskMsg(\'' + incQ + '\')">' + escHtml(ui.vaultIncBtn.replace("{N}", String(incCount))) + '</button>';
      }
      if (d.recommendedSkus && d.recommendedSkus[0]) {
        const topSku = d.recommendedSkus[0].replace(/'/g, "\\'");
        const kind = topSku.indexOf("concierge_") === 0 ? "concierge" : "pricing";
        btns += '<button type="button" class="gat-v5-btn close-cta" onclick="window.executeGatSalesActionV5(\'' + kind + '\', \'' + topSku + '\')">' + escHtml(ui.recPassBtn) + '</button>';
      }
      btns += '<button type="button" class="gat-v5-btn app" onclick="window.gatStartNewPartnerTopic()">' + escHtml(ui.newTopicBtn) + '</button>';
      btns += '</div>';
      card.innerHTML = '<div class="gat-v5-reply"><p>' + helloHtml + '</p><p>' + ui.retSub + '</p>' + btns + '</div>';
    } else {
      const nameInsert = d.firstName ? (", " + escHtml(d.firstName)) : "";
      const hello1 = ui.s1Hello.replace("{NAME}", nameInsert);
      const q1 = ui.optGiyurQ.replace(/'/g, "\\'");
      const q2 = ui.optAliyahQ.replace(/'/g, "\\'");
      const q3 = ui.optBothQ.replace(/'/g, "\\'");
      let resumeFirstVisitBtn = "";
      if (!forceSession1 && Array.isArray(d.discussedTopics) && d.discussedTopics[0]) {
        const tp0 = d.discussedTopics[0];
        const p0 = ui.contPrompt.replace("{TOPIC}", tp0).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        resumeFirstVisitBtn = '<button type="button" class="gat-v5-btn app" onclick="window.sendGatHelpdeskMsg(\'' + p0 + '\')">' + escHtml(ui.contPrefix + tp0) + '</button>';
      }
      card.innerHTML =
        '<div class="gat-v5-reply">' +
          '<p>' + hello1 + '</p>' +
          '<p>' + ui.s1Sub + '</p>' +
          '<div class="gat-v5-actions">' +
            '<button type="button" class="gat-v5-btn ask" onclick="window.sendGatHelpdeskMsg(\'' + q1 + '\')">' + escHtml(ui.optGiyurLbl) + '</button>' +
            '<button type="button" class="gat-v5-btn ask" onclick="window.sendGatHelpdeskMsg(\'' + q2 + '\')">' + escHtml(ui.optAliyahLbl) + '</button>' +
            '<button type="button" class="gat-v5-btn close-cta" onclick="window.sendGatHelpdeskMsg(\'' + q3 + '\')">' + escHtml(ui.optBothLbl) + '</button>' +
            resumeFirstVisitBtn +
          '</div>' +
        '</div>';
    }

    msgs.innerHTML = "";
    msgs.appendChild(card);
    ensureCopyAndDragControls();
  };

  async function syncServerDossierInBackground() {
    if (window._gatDossierSyncedOnce) return;
    window._gatDossierSyncedOnce = true;
    try {
      const res = await fetch(getApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "get_ai_partner_dossier",
          uid: getResolvedUid(),
          anonPartnerId: getOrCreateAnonPartnerId(),
          lang: getActiveLang()
        })
      });
      const data = await res.json();
      if (data && data.ok && data.dossier) {
        saveCachedDossier(data.dossier, data.vaultSummary);
        try {
          if (sessionStorage.getItem(SENT_THIS_VISIT_KEY) !== "1" && Number(data.dossier.turnCount || 0) > 0) {
            sessionStorage.setItem(IS_RETURNING_VISIT_KEY, "1");
          }
        } catch (e) {}
        if (getScreenHistory().length === 0) {
          window.renderGatSmartWelcomeCard(false);
        }
      }
    } catch (e) {}
  }

  window.clearGatHelpdesk = function() {
    window._gatStartingNewTopic = false;
    setScreenHistory([]);
    window.renderGatSmartWelcomeCard(false);
  };

  window.sendGatHelpdeskMsg = async function(optionalText, overrideMod, overrideForm) {
    ensureCopyAndDragControls();
    const inp = document.getElementById("gat-hd-input");
    const msgs = document.getElementById("gat-hd-msgs");
    const text = String(optionalText || (inp ? inp.value : "") || "").trim();
    if (!text || !msgs) return;
    if (!optionalText && inp) inp.value = "";

    try { sessionStorage.setItem(SENT_THIS_VISIT_KEY, "1"); } catch (e) {}

    const curHist = getScreenHistory();
    if (curHist.length === 0) {
      msgs.innerHTML = "";
      const ctxTitle = window._gatActiveAiContextBanner || (window.__gatActiveBlueprint && window.__gatActiveBlueprint.trackTitle) || "";
      if (ctxTitle) {
        const ctxDiv = document.createElement("div");
        ctxDiv.style.cssText = "background:#f0f9ff;border:1.5px solid #38bdf8;border-radius:12px;padding:9px 12px;margin-bottom:8px;font-size:0.78rem;font-weight:900;color:#082548;";
        ctxDiv.textContent = "🎯 " + ctxTitle;
        msgs.appendChild(ctxDiv);
      }
    }

    const uBub = document.createElement("div");
    uBub.className = "gat-hd-bubble user";
    uBub.textContent = text;
    msgs.appendChild(uBub);

    const loadingBub = document.createElement("div");
    loadingBub.className = "gat-hd-bubble bot";
    loadingBub.innerHTML = '<div class="gat-hd-typing-indicator" aria-label="Thinking">' + '<span class="gat-hd-typing-spark">✨</span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '</div>';
    msgs.appendChild(loadingBub);
    msgs.scrollTop = msgs.scrollHeight;

    const wasStartingNew = Boolean(window._gatStartingNewTopic);
    window._gatStartingNewTopic = false;

    try {
      const st = window.gatFormsState || {};
      const res = await fetch(getApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "helpdesk_chat",
          uid: getResolvedUid(),
          anonPartnerId: getOrCreateAnonPartnerId(),
          lang: getActiveLang(),
          pagePath: window.location.pathname + window.location.search,
          currentMod: overrideMod || window.currentMod || "",
          currentForm: overrideForm || window.activePibaFormKey || st.activeForm || "",
          startingNewTopic: wasStartingNew,
          trackBlueprint: window.__gatActiveBlueprint || null,
          formSnapshot: {
            activeForm: overrideForm || window.activePibaFormKey || st.activeForm || "",
            pf_current_visa_type: st.pf_current_visa_type || "",
            pf_visa_expiry_date: st.pf_visa_expiry_date || "",
            pf_entry_date_il: st.pf_entry_date_il || "",
            pf_marital: st.pf_marital || st.pf_marital_status || "",
            pf_birth_country: st.pf_birth_country || ""
          },
          message: text,
          history: curHist
        })
      });
      const data = await res.json();
      const rawReply = (data && (data.reply || data.answer)) || "Please try again.";
      if (data && data.dossier) {
        saveCachedDossier(data.dossier, data.vaultSummary);
      }
      loadingBub.innerHTML = window.gatFormatSalesReplyV5(rawReply);
      ensureCopyAndDragControls();
      setScreenHistory(curHist.concat([
        { role: "user", text: text },
        { role: "model", text: rawReply }
      ]));
    } catch (err) {
      loadingBub.innerHTML = "⚠️ 📲 Please try again.";
    }
    setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 10); }, 25);
  };

  // Capture-phase event routing: Copy handled FIRST, completely separate from Clear!
  document.addEventListener("click", function(ev) {
    const inlinePricingLink = ev.target && ev.target.closest && ev.target.closest("a.gat-v5-inline-link");
    if (inlinePricingLink && typeof window.spotlightGatPricingSkuLive === "function") {
      const hrefStr = String(inlinePricingLink.getAttribute("href") || "");
      const mSku = hrefStr.match(/[?&]sku=([a-zA-Z0-9_]+)/);
      if (hrefStr.indexOf("/pricing/") !== -1 && mSku && mSku[1] && mSku[1].indexOf("concierge_") !== 0) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        window.spotlightGatPricingSkuLive(mSku[1], false);
        return;
      }
    }
    const copyAllBtn = ev.target && ev.target.closest && ev.target.closest("#gat-hd-copy-all-btn");
    if (copyAllBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.copyFullGatChatTranscript(copyAllBtn);
      return;
    }
    const copyMiniBtn = ev.target && ev.target.closest && ev.target.closest(".gat-bub-copy-mini");
    if (copyMiniBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.copySingleGatBubble(copyMiniBtn);
      return;
    }
    const clearBtn = ev.target && ev.target.closest && ev.target.closest(".gat-hd-clear-btn");
    if (clearBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.clearGatHelpdesk();
      return;
    }
    const sendBtn = ev.target && ev.target.closest && ev.target.closest("#gat-hd-send");
    if (sendBtn) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.sendGatHelpdeskMsg();
      return;
    }
    const fab = ev.target && ev.target.closest && ev.target.closest("#gat-hd-fab");
    if (fab) {
      setTimeout(function() {
        ensureCopyAndDragControls();
        const drw = document.getElementById("gat-hd-drawer");
        if (drw && drw.classList.contains("open")) restoreSavedDrawerPos(drw);
        syncServerDossierInBackground();
        if (getScreenHistory().length === 0) window.renderGatSmartWelcomeCard(false);
      }, 40);
    }
  }, true);

  document.addEventListener("keydown", function(ev) {
    if (ev.target && ev.target.id === "gat-hd-input" && ev.key === "Enter" && !ev.shiftKey) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.sendGatHelpdeskMsg();
    }
  }, true);

  const origToggle = window.toggleGatHelpdesk;
  if (typeof origToggle === "function") {
    window.toggleGatHelpdesk = function(open) {
      const r = origToggle.apply(this, arguments);
      if (open) {
        ensureCopyAndDragControls();
        const drw = document.getElementById("gat-hd-drawer");
        if (drw) restoreSavedDrawerPos(drw);
        syncServerDossierInBackground();
        window.renderGatSmartWelcomeCard(false);
      }
      return r;
    };
  }

  const origRefresh = window.refreshGatHelpdeskI18n;
  window.refreshGatHelpdeskI18n = function() {
    if (typeof origRefresh === "function") origRefresh.apply(this, arguments);
    if (getScreenHistory().length === 0) window.renderGatSmartWelcomeCard(false);
  };

  if (typeof MutationObserver !== "undefined") {
    let _cpT = null; const obs = new MutationObserver(function() { const d = document.getElementById('gat-hd-drawer'); if (!d || !d.classList.contains('open') || _cpT) return; _cpT = setTimeout(function(){ _cpT = null; ensureCopyAndDragControls(); }, 260); });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    else document.addEventListener("DOMContentLoaded", function() { obs.observe(document.body, { childList: true, subtree: true }); });
  }

  function bootV6() {
    ensureCopyAndDragControls();
    window.renderGatSmartWelcomeCard(false);
    const drw = document.getElementById("gat-hd-drawer");
    if (drw && drw.classList.contains("open")) {
      restoreSavedDrawerPos(drw);
      syncServerDossierInBackground();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { setTimeout(bootV6, 80); });
  } else {
    setTimeout(bootV6, 80);
  }
})();
} catch (_gatBlkErr_28) {
  console.error('[GAT Block 28 Runtime Boundary Caught Error]:', _gatBlkErr_28);
}


/* ==================== [GAT ISOLATED BLOCK 29 (L11118..L11291)] ==================== */
try {
// === GAT CONSULTATIVE SALES & DOSSIER UI V5 END ===

// === GAT LIVE AUTOFILL SYNC & DEDUPE V1 START ===
(function initGatLiveAutofillSyncV1() {
  if (window._gatLiveAutofillSyncV1) return;
  window._gatLiveAutofillSyncV1 = true;

  function normSlotSimple(raw) {
    const s = String(raw || "").toLowerCase();
    if (/marriage|נישואין|mariage|matrimonio|heirat|брак/.test(s)) return "marriage";
    if (/teudat|zehut|sefach|ספח|תעודת זהות|\btz\b/.test(s)) return "tz";
    if (/passport|דרכון|passeport|pasaporte|reisepass|паспорт/.test(s)) return "passport";
    if (/birth|לידה|naissance|nacimiento|geburt|рождении/.test(s)) return "birth";
    if (/police|criminal|fbi|acro|rcmp|יושר|פלילי|casier|antecedentes|führungszeugnis|судимости/.test(s)) return "police";
    if (/single|marital|רווקות|פנויות|célibat|soltería|ledigkeit/.test(s)) return "single";
    if (/divorce|גירושין/.test(s)) return "divorce";
    return s.replace(/[^a-z0-9_]/g, "") || "doc";
  }

  window.dedupeScannedDocsForOwnerSlot = function(ownerParty, rawSlot) {
    const targetOwner = (String(ownerParty || "").toLowerCase() === "partner") ? "partner" : "me";
    const targetSlot = normSlotSimple(rawSlot);
    if (!targetSlot || targetSlot === "doc") return;
    ["gat_scanned_docs_v1", "gat_scanned_docs"].forEach(function(k) {
      try {
        const arr = JSON.parse(localStorage.getItem(k) || "[]");
        if (!Array.isArray(arr) || !arr.length) return;
        const filtered = arr.filter(function(sc) {
          if (!sc) return false;
          const scOwner = (sc.ownerParty === "partner" || sc.tzRole === "spouse") ? "partner" : "me";
          const scSlot = normSlotSimple(sc.slotKey || sc.docType || sc.docTitle || (sc.passportNumber ? "passport" : ""));
          if (targetSlot === "marriage" && scSlot === "marriage") return false;
          return !(scOwner === targetOwner && scSlot === targetSlot);
        });
        localStorage.setItem(k, JSON.stringify(filtered));
      } catch (e) {}
    });
  };

  window.forceRefreshLivePibaFormDom = function(allowFullRemount) {
    try {
      const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}") || {};
      window.gatFormsState = Object.assign({}, draft, window.gatFormsState || {});
      localStorage.setItem("gat_form_draft_v1", JSON.stringify(window.gatFormsState));

      const boundInputs = document.querySelectorAll("#pf-dynamic-body .pf-bound-input");
      if (!allowFullRemount && boundInputs.length > 0) {
        boundInputs.forEach(function(el) {
          if (!el.id || !(el.id in window.gatFormsState)) return;
          if (document.activeElement === el) return;
          const v = window.gatFormsState[el.id];
          if (el.type === "checkbox") {
            el.checked = Boolean(v);
          } else if (v !== undefined && v !== null && String(el.value) !== String(v)) {
            el.value = String(v);
          }
        });
        return;
      }

      const sy = window.scrollY || 0;
      if (typeof window.mountUnifiedPibaFormsEngine === "function") {
        window.mountUnifiedPibaFormsEngine();
      }
      if (typeof window.restoreSavedFormDraft === "function") {
        window.restoreSavedFormDraft(window.gatFormsState, true);
      }
      if (sy > 0) window.scrollTo(0, sy);
    } catch (e) {
      console.warn("forceRefreshLivePibaFormDom warning:", e);
    }
  };

  // Intercept /api/auditDoc audit_and_autofill responses directly so new OCR values
  // immediately overwrite any stale passport/date fields in gatFormsState + live DOM!
  const prevFetch = window.fetch;
  if (typeof prevFetch === "function") {
    window.fetch = async function(input, init) {
      let reqBodyObj = null;
      try {
        const uStr = typeof input === "string" ? input : (input && input.url) || "";
        if (uStr.indexOf("auditDoc") !== -1 && init && typeof init.body === "string" && init.body.indexOf("audit_and_autofill") !== -1) {
          reqBodyObj = JSON.parse(init.body);
          if (reqBodyObj && reqBodyObj.mode === "audit_and_autofill") {
            window.dedupeScannedDocsForOwnerSlot(reqBodyObj.ownerParty || "me", reqBodyObj.slotKey || "");
          }
        }
      } catch (e) {}

      const resp = await prevFetch.apply(this, arguments);

      if (reqBodyObj && reqBodyObj.mode === "audit_and_autofill" && resp && resp.clone) {
        resp.clone().json().then(function(data) {
          if (!data || !data.ok || !data.result) return;
          const r = data.result;
          const owner = (String(reqBodyObj.ownerParty || "").toLowerCase() === "partner") ? "partner" : "me";
          const slot = normSlotSimple(reqBodyObj.slotKey || r.doc_type || r.doc_title_detected || "");
          window.dedupeScannedDocsForOwnerSlot(owner, slot);

          const draft = JSON.parse(localStorage.getItem("gat_form_draft_v1") || "{}") || {};
          const st = window.gatFormsState || {};
          const writeVal = function(k, val) {
            if (val !== undefined && val !== null && String(val).trim() !== "") {
              const cv = String(val).trim();
              draft[k] = cv;
              st[k] = cv;
            }
          };

          if (slot === "passport") {
            const pNum = String(r.passport_number || "").trim().toUpperCase().replace(/\s+/g, "");
            const pIss = r.issue_date_iso || r.passport_issue_date || "";
            const pExp = r.expiry_date_iso || r.passport_expiry_date || "";
            if (owner === "partner") {
              writeVal("pf_sp_pass_num", pNum);
              writeVal("pf_sp_pass_issue", pIss);
              writeVal("pf_sp_pass_exp", pExp);
              writeVal("pf_sp_dob", r.date_of_birth);
              writeVal("pf_sp_surname_en", r.surname_en);
              writeVal("pf_sp_given_en", r.given_en);
            } else {
              writeVal("pf_pass_num", pNum);
              writeVal("pf_pass_issue_date", pIss);
              writeVal("pf_pass_exp_date", pExp);
              writeVal("pf_dob", r.date_of_birth);
              writeVal("pf_surname_en", r.surname_en);
              writeVal("pf_given_en", r.given_en);
              if (r.surname_he) writeVal("pf_surname_he", r.surname_he);
              if (r.given_he) writeVal("pf_given_he", r.given_he);
            }
          }
          localStorage.setItem("gat_form_draft_v1", JSON.stringify(draft));
          window.gatFormsState = st;

          // Keep one clean latest record per (owner, slot) in gat_scanned_docs_v1
          try {
            const scansArr = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || "[]") || [];
            const cleaned = scansArr.filter(function(sc) {
              if (!sc) return false;
              const scO = (sc.ownerParty === "partner" || sc.tzRole === "spouse") ? "partner" : "me";
              const scS = normSlotSimple(sc.slotKey || sc.docType || sc.docTitle || (sc.passportNumber ? "passport" : ""));
              return !(scO === owner && scS === slot);
            });
            cleaned.unshift({
              slotKey: slot,
              ownerParty: owner,
              tzRole: owner === "partner" ? "spouse" : "applicant",
              docType: r.doc_type || slot,
              docTitle: r.doc_title_detected || slot,
              surnameEn: r.surname_en || "",
              givenEn: r.given_en || "",
              surnameHe: r.surname_he || "",
              givenHe: r.given_he || "",
              dob: r.date_of_birth || "",
              passportNumber: String(r.passport_number || "").trim().toUpperCase().replace(/\s+/g, ""),
              issueDateIso: r.issue_date_iso || r.passport_issue_date || "",
              expiryDateIso: r.expiry_date_iso || r.passport_expiry_date || "",
              birthCountry: r.birth_country_city_he || r.country_or_city_of_birth || "",
              citizenship: r.citizenship_he || r.citizenship || "",
              updatedAt: Date.now()
            });
            localStorage.setItem("gat_scanned_docs_v1", JSON.stringify(cleaned.slice(0, 16)));
          } catch (e) {}

          // Refresh DOM immediately and again after async Vault writes settle
          setTimeout(window.forceRefreshLivePibaFormDom, 30);
          setTimeout(window.forceRefreshLivePibaFormDom, 220);
          setTimeout(window.forceRefreshLivePibaFormDom, 650);
        }).catch(function() {});
      }
      return resp;
    };
  }
})();
} catch (_gatBlkErr_29) {
  console.error('[GAT Block 29 Runtime Boundary Caught Error]:', _gatBlkErr_29);
}
/* === GAT_SCROLL_POPUP_AUTH_AND_ONCE_GUARD_V1 START === */
window.isGatUserAuthenticatedForAutoFill = function() {
  try {
    var wa = (localStorage.getItem("gat_wa_phone") || localStorage.getItem("gat_verified_phone") || localStorage.getItem("gat_user_phone") || "").trim();
    var pc = (localStorage.getItem("gat_pass_code") || localStorage.getItem("gat_passcode") || "").trim();
    var tk = (localStorage.getItem("gat_wa_token") || localStorage.getItem("gat_auth_token") || "").trim();
    return Boolean((wa && wa.length >= 7) || (pc && pc.length >= 4) || tk);
  } catch (e) {
    return false;
  }
};

(function enforceScrollPopupOnceAndLoggedInOnly() {
  var SCROLL_ONCE_KEY = "gat_scroll_autofill_popup_shown_once_v2";

  function wrapModalFn(fnName) {
    var orig = window[fnName];
    if (typeof orig !== "function" || orig.__gatScrollWrapped) return;
    var wrapped = function() {
      var isExplicitClick = (Date.now() - (window.__gatLastUserClickTs || 0)) < 1200 || window.__gatExplicitUserOpenedDocModal === true;
      if (!isExplicitClick) {
        // Automatic scroll or timer trigger: MUST be logged in AND can only ever happen ONCE
        if (!window.isGatUserAuthenticatedForAutoFill()) return;
        if (localStorage.getItem(SCROLL_ONCE_KEY) === "1") return;
        localStorage.setItem(SCROLL_ONCE_KEY, "1");
      }
      window.__gatExplicitUserOpenedDocModal = false;
      return orig.apply(this, arguments);
    };
    wrapped.__gatScrollWrapped = true;
    window[fnName] = wrapped;
  }

  function guardAutoFillDomPopups() {
    var ids = ["gat-new-user-doc-modal", "gat-autofill-toast", "gat-spok-autofill-modal", "gat-doc-prompt-modal"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) {
        var isExplicit = (Date.now() - (window.__gatLastUserClickTs || 0)) < 1500;
        if (!isExplicit) {
          if (!window.isGatUserAuthenticatedForAutoFill() || localStorage.getItem(SCROLL_ONCE_KEY) === "1") {
            el.remove();
          } else {
            localStorage.setItem(SCROLL_ONCE_KEY, "1");
          }
        }
      }
    }
  }

  ["openNewUserDocModal", "showNewUserDocModal", "openDocVaultModal", "triggerScrollDocPrompt"].forEach(wrapModalFn);
  setInterval(function() {
    ["openNewUserDocModal", "showNewUserDocModal", "openDocVaultModal", "triggerScrollDocPrompt"].forEach(wrapModalFn);
    guardAutoFillDomPopups();
  }, 350);
})();
/* === GAT_SCROLL_POPUP_AUTH_AND_ONCE_GUARD_V1 END === */

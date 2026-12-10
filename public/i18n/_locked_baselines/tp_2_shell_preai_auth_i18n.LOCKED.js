/* ==========================================================================
 * Giyur Aliyah Track — Modular Isolated Bundle: tp_2_shell_preai_auth_i18n.js
 * Blocks: 17..26 | Crash-Isolated with Per-Block try/catch Firewalls
 * ========================================================================== */

/* ==================== [GAT ISOLATED BLOCK 17 (L3921..L5376)] ==================== */
try {
// ============================================================================
(function initUnifiedGatShellAndProfileVault() {
  const SHELL_I18N = {
    en: {
      profBtnTitle: "My Profile, Uploaded Docs & Settings",
      profModalTitle: "👤 My Profile, Document Vault & Settings",
      statusSynced: "🟢 Cloud Synced Across Devices",
      statusGuest: "🟠 Guest Device (Tap to Link WhatsApp / Pass Code)",
      secDocs: "📂 1. My Uploaded Documents Vault (View & Download)",
      secDocsSub: "Your scanned Passports, Israeli TZ + Sefach, Birth & Marriage Certificates are stored in your encrypted Cloud + Device Vault:",
      uploadNewBtn: "➕ Upload / Scan New Document to Vault",
      noDocsYet: "No documents uploaded yet. Upload your Passport, Israeli TZ + Sefach, Birth Certificate, or Marriage Certificate to auto-fill your 8 PIBA forms and keep them ready for inspection.",
      btnView: "👁️ View",
      btnDownload: "⬇️ Download",
      btnAddPage: "➕ Add Page",
      btnDelete: "🗑️",
      ownerMe: "🌍 Foreign Applicant (Step 1)",
      ownerPartner: "🇮🇱 Israeli Spouse / Sponsor (Step 3)",
      secForms: "📄 2. My 8 Official Stamped Hebrew PIBA Forms",
      secFormsSub: "Tap any form to open or download your stamped PDF:",
      openFormsBtn: "📄 Open PIBA Forms Engine & PDF Stamper →",
      secAccount: "🔑 3. Account, Pass Tier & Device Sync",
      tierLbl: "Current Pass Status:",
      passCodeLbl: "Permanent Pass Code:",
      syncBtn: "📲 Sync Devices / Log In / Recovery",
      upgradeBtn: "💎 View All 23 Passes & Concierge Pricing",
      secSettings: "⚙️ 4. Settings, Language & Support",
      langLbl: "Interface & Form Explanation Language:",
      reportBtn: "🛠️ Report a Problem / Bug",
      waSupportBtn: "💬 Direct WhatsApp Support",
      resetDraftsBtn: "🧹 Reset Local Form Inputs",
      resetConfirm: "Reset local form inputs on this device?",
      nav0: "Start", nav1: "Tracks", nav2: "Savings", nav3: "Rabbi", nav4: "Tracker",
      hamProfile: "👤 My Profile & Uploaded Docs",
      hamSync: "📲 Sync Devices & Pass Code",
      hamPricing: "💎 All 23 Services & Pricing",
      hamSec1: "🛠️ INTERACTIVE COMMAND CENTER (/APP)",
      hamHome: "🏠 Home & 3-Track Diagnostic Playbook",
      hamForms: "📸 Statutory Hebrew & 8 PIBA Forms",
      hamBd: "🕍 700 Beit Din Exam Flashcards",
      hamCouples: "📱 300-Q 2-Phone Couples Sync",
      hamSongs: "🎵 56 Shabbat Songs, Prayers & Brachot",
      hamLetters: "✍️ Reference Letters & Event Log",
      hamTracker: "📊 Live 180-Day & 30-Day Deadline Tracker",
      hamSec2: "🤝 VETTED CONCIERGE & PARTNER SHIELDS",
      hamVetted: "🤝 Vetted Notary, Rabbi, Kallah & Lawyer Desk",
      hamFx: "💸 Pay Rent in ₪ & Save ~2.5% on Currency Wires",
      hamHealth: "🏥 60–90 Day Bridge Health Insurance (No TZ)",
      hamSec3: "🚨 STATUTORY PLAYBOOKS & SURVIVAL GUIDES",
      hamGoBag: "🚨 Pre-Flight Go-Bag & Emergency Aliyah",
      hamFiveDocs: "✈️ 5 Apostilled Docs & 24-Mo Sal Klita Rules",
      hamVc: "⚖️ Va'adat Charigim (Form Ash/1) Guide",
      hamSurvival: "💼 Tourist Survival: Remote Work & Housing",
      hamAbout: "ℹ️ What We Are — And What We Are NOT",
      hamShare: "🔗 Share This Exact Page",
      hamInstall: "📲 Install App to Home Screen"
    },
    he: {
      profBtnTitle: "הפרופיל שלי, מסמכים שהועלו והגדרות",
      profModalTitle: "👤 הפרופיל שלי, כספת מסמכים והגדרות",
      statusSynced: "🟢 מסונכרן בענן בין המכשירים",
      statusGuest: "🟠 מכשיר אורח (לחצו לחיבור וואטסאפ / קוד גישה)",
      secDocs: "📂 1. המסמכים שהעליתי (צפייה והורדה)",
      secDocsSub: "הדרכונים, ת״ז + ספח, תעודות הלידה והנישואין שהעליתם שמורים בכספת האישית שלכם לצפייה ולהורדה מכל מכשיר:",
      uploadNewBtn: "➕ העלאת / סריקת מסמך חדש לכספת",
      noDocsYet: "טרם הועלו מסמכים. העלו דרכון, ת״ז + ספח, תעודת לידה או תעודת נישואין למילוי אוטומטי של 8 טפסי משרד הפנים ולשמירה בכספת.",
      btnView: "👁️ צפייה",
      btnDownload: "⬇️ הורדה",
      btnAddPage: "➕ הוסף עמוד",
      btnDelete: "🗑️",
      ownerMe: "מבקש/ת ראשי/ת (אני)",
      ownerPartner: "בן/בת זוג / מזמין",
      secForms: "📄 2. שמונת טפסי משרד הפנים (PIBA) המוכנים שלי",
      secFormsSub: "לחצו לפתיחה או הורדה של כל טופס מוחתם בעברית:",
      openFormsBtn: "📄 פתיחת מנוע 8 טפסי משרד הפנים ←",
      secAccount: "🔑 3. חשבון, סוג מנוי וסנכרון מכשירים",
      tierLbl: "סטטוס גישה נוכחי:",
      passCodeLbl: "קוד גישה קבוע:",
      syncBtn: "📲 סנכרון מכשירים / התחברות / שחזור",
      upgradeBtn: "💎 כל 23 המסלולים והמחירים",
      secSettings: "⚙️ 4. הגדרות, שפה ותמיכה",
      langLbl: "שפת ממשק והסברים:",
      reportBtn: "🛠️ דיווח על תקלה טכנית",
      waSupportBtn: "💬 תמיכה ישירה בוואטסאפ ",
      resetDraftsBtn: "🧹 איפוס נתוני טפסים במכשיר זה",
      resetConfirm: "האם לאפס את נתוני הטפסים השמורים במכשיר זה?",
      nav0: "התחלה", nav1: "מסלולים", nav2: "חיסכון", nav3: "רבנים", nav4: "מעקב",
      hamProfile: "👤 הפרופיל שלי והמסמכים שהועלו",
      hamSync: "📲 סנכרון מכשירים וקוד גישה",
      hamPricing: "💎 כל 23 השירותים והמחירים",
      hamSec1: "🛠️ מרכז השליטה והכלים (/APP)",
      hamHome: "🏠 דף הבית ואבחון מסלול אישי",
      hamForms: "📸 מנוע עברית ו-8 טפסי משרד הפנים",
      hamBd: "🕍 700 כרטיסיות הכנה לבית הדין",
      hamCouples: "📱 300 שאלות שימוע זוגי ב-2 טלפונים",
      hamSongs: "🎵 56 שירי שבת, תפילות וברכות",
      hamLetters: "✍️ יומן קהילה ומכתבי המלצה ועדות",
      hamTracker: "📊 מחשבון 180 יום ומעקב זמנים",
      hamSec2: "🤝 ליווי אנושי מאומת והגנות פיננסיות",
      hamVetted: "🤝 נוטריון סרט אדום, רב מלווה, מדריכת כלה ועו״ד",
      hamFx: "💸 תשלום שכ״ד ב-₪ וחיסכון 2.5% בהעברות מט״ח",
      hamHealth: "🏥 ביטוח בריאות גישור ל-60–90 יום (ללא ת״ז)",
      hamSec3: "🚨 מדריכי חוק ונהלי משרד הפנים",
      hamGoBag: "🚨 תיק חירום לטיסה ועלייה מתוך ישראל",
      hamFiveDocs: "✈️ 5 מסמכי האפוסטיל וכלל 24 חודשי סל קליטה",
      hamVc: "⚖️ מדריך ועדת חריגים (טופס אש/1)",
      hamSurvival: "💼 הישרדות כתייר: עבודה מרחוק ומגורים",
      hamAbout: "ℹ️ מי אנחנו — ומה אנחנו לא",
      hamShare: "🔗 שיתוף עמוד זה",
      hamInstall: "📲 התקנת האפליקציה למסך הבית"
    },
    fr: {
      profBtnTitle: "Mon Profil, Documents Importés & Paramètres",
      profModalTitle: "👤 Mon Profil, Coffre de Documents & Paramètres",
      statusSynced: "🟢 Synchronisé dans le Cloud",
      statusGuest: "🟠 Appareil Invité (Appuyez pour lier WhatsApp / Code)",
      secDocs: "📂 1. Mes Documents Importés (Voir & Télécharger)",
      secDocsSub: "Vos passeports, TZ + Sefach, actes de naissance et de mariage scannés sont sauvegardés ici :",
      uploadNewBtn: "➕ Importer / Scanner un Nouveau Document",
      noDocsYet: "Aucun document importé pour l'instant. Importez votre passeport, TZ + Sefach, acte de naissance ou de mariage pour pré-remplir vos 8 formulaires PIBA.",
      btnView: "👁️ Voir",
      btnDownload: "⬇️ Télécharger",
      btnAddPage: "➕ Page",
      btnDelete: "🗑️",
      ownerMe: "Demandeur Principal (Moi)",
      ownerPartner: "Conjoint / Partenaire",
      secForms: "📄 2. Mes 8 Formulaires Officiels PIBA en Hébreu",
      secFormsSub: "Ouvrez ou téléchargez vos formulaires PDF pré-remplis :",
      openFormsBtn: "📄 Ouvrir le Moteur des 8 Formulaires PIBA →",
      secAccount: "🔑 3. Compte, Pass & Synchronisation",
      tierLbl: "Statut du Pass :",
      passCodeLbl: "Code d'Accès Permanent :",
      syncBtn: "📲 Synchroniser les Appareils / Connexion",
      upgradeBtn: "💎 Voir les 23 Services & Tarifs",
      secSettings: "⚙️ 4. Paramètres, Langue & Support",
      langLbl: "Langue de l'interface :",
      reportBtn: "🛠️ Signaler un problème technique",
      waSupportBtn: "💬 Support WhatsApp Direct",
      resetDraftsBtn: "🧹 Réinitialiser le brouillon local",
      resetConfirm: "Réinitialiser les champs de formulaire sur cet appareil ?",
      nav0: "Début", nav1: "Parcours", nav2: "Économies", nav3: "Rabbin", nav4: "Suivi",
      hamProfile: "👤 Mon Profil & Mes Documents",
      hamSync: "📲 Synchroniser Appareils & Code",
      hamPricing: "💎 Les 23 Services & Tarifs",
      hamSec1: "🛠️ CENTRE DE COMMANDE (/APP)",
      hamHome: "🏠 Accueil & Diagnostic des 3 Parcours",
      hamForms: "📸 Moteur Hébreu & 8 Formulaires PIBA",
      hamBd: "🕍 700 Cartes d'Examen Beit Din",
      hamCouples: "📱 300 Questions Couples sur 2 Téléphones",
      hamSongs: "🎵 56 Chants de Chabbat, Prières & Brakhot",
      hamLetters: "✍️ Journal d'Activités & Lettres de Référence",
      hamTracker: "📊 Suivi des Délais 180 Jours & 30 Jours",
      hamSec2: "🤝 CONCIERGERIE VÉRIFIÉE & BOUCLIERS",
      hamVetted: "🤝 Notaire Ruban Rouge, Rabbin, Kallah & Avocat",
      hamFx: "💸 Payer le Loyer en ₪ & Économiser ~2,5% (Change)",
      hamHealth: "🏥 Assurance Santé Pont 60–90 Jours (Sans TZ)",
      hamSec3: "🚨 GUIDES LÉGAUX & SURVIE EN ISRAËL",
      hamGoBag: "🚨 Sac d'Urgence Pré-Vol & Aliyah sur Place",
      hamFiveDocs: "✈️ Les 5 Actes Apostillés & Règle des 24 Mois",
      hamVc: "⚖️ Guide Va'adat Charigim (Formulaire Ash/1)",
      hamSurvival: "💼 Survie Touriste : Télétravail & Logement",
      hamAbout: "ℹ️ Qui Nous Sommes — Et Ce Que Nous Ne Sommes PAS",
      hamShare: "🔗 Partager Cette Page",
      hamInstall: "📲 Installer l'Application"
    },
    es: {
      profBtnTitle: "Mi Perfil, Documentos Subidos y Ajustes",
      profModalTitle: "👤 Mi Perfil, Bóveda de Documentos y Ajustes",
      statusSynced: "🟢 Sincronizado en la Nube",
      statusGuest: "🟠 Dispositivo Invitado (Toque para vincular WhatsApp)",
      secDocs: "📂 1. Mis Documentos Subidos (Ver y Descargar)",
      secDocsSub: "Sus pasaportes, TZ + Sefach, partidas de nacimiento y matrimonio escaneados se guardan aquí:",
      uploadNewBtn: "➕ Subir / Escanear Nuevo Documento",
      noDocsYet: "Aún no ha subido documentos. Suba su pasaporte, TZ + Sefach, partida de nacimiento o matrimonio para autocompletar los 8 formularios PIBA.",
      btnView: "👁️ Ver",
      btnDownload: "⬇️ Descargar",
      btnAddPage: "➕ Página",
      btnDelete: "🗑️",
      ownerMe: "Solicitante Principal (Yo)",
      ownerPartner: "Pareja / Cónyuge",
      secForms: "📄 2. Mis 8 Formularios Oficiales PIBA en Hebreo",
      secFormsSub: "Abra o descargue sus PDFs oficiales sellados:",
      openFormsBtn: "📄 Abrir Motor de 8 Formularios PIBA →",
      secAccount: "🔑 3. Cuenta, Pase y Sincronización",
      tierLbl: "Estado de su Pase:",
      passCodeLbl: "Código de Acceso Permanente:",
      syncBtn: "📲 Sincronizar Dispositivos / Iniciar Sesión",
      upgradeBtn: "💎 Ver los 23 Servicios y Precios",
      secSettings: "⚙️ 4. Ajustes, Idioma y Soporte",
      langLbl: "Idioma de la interfaz:",
      reportBtn: "🛠️ Reportar un problema técnico",
      waSupportBtn: "💬 Soporte WhatsApp Directo",
      resetDraftsBtn: "🧹 Borrar borrador local",
      resetConfirm: "¿Borrar los datos del formulario en este dispositivo?",
      nav0: "Inicio", nav1: "Vías", nav2: "Ahorro", nav3: "Rabino", nav4: "Plazos",
      hamProfile: "👤 Mi Perfil y Documentos Subidos",
      hamSync: "📲 Sincronizar Dispositivos y Código",
      hamPricing: "💎 Los 23 Servicios y Precios",
      hamSec1: "🛠️ CENTRO DE MANDO INTERACTIVO (/APP)",
      hamHome: "🏠 Inicio y Diagnóstico de las 3 Vías",
      hamForms: "📸 Motor Hebreo y 8 Formularios PIBA",
      hamBd: "🕍 700 Tarjetas de Examen Beit Din",
      hamCouples: "📱 300 Preguntas de Pareja en 2 Teléfonos",
      hamSongs: "🎵 56 Canciones de Shabat, Rezos y Berajot",
      hamLetters: "✍️ Registro de Eventos y Cartas de Referencia",
      hamTracker: "📊 Reloj de 180 Días y 30 Días",
      hamSec2: "🤝 CONSERJERÍA VERIFICADA Y ESCUDOS",
      hamVetted: "🤝 Notario Cinta Roja, Rabino, Kalá y Abogado",
      hamFx: "💸 Pagar Alquiler en ₪ y Ahorrar ~2.5% en Divisas",
      hamHealth: "🏥 Seguro Médico Puente 60–90 Días (Sin TZ)",
      hamSec3: "🚨 GUÍAS LEGALES Y SUPERVIVENCIA",
      hamGoBag: "🚨 Maleta de Emergencia Pre-Vuelo y Aliyá",
      hamFiveDocs: "✈️ Los 5 Documentos Apostillados y Regla 24 Meses",
      hamVc: "⚖️ Guía Va'adat Jariguim (Formulario Ash/1)",
      hamSurvival: "💼 Supervivencia Turista: Trabajo Remoto y Vivienda",
      hamAbout: "ℹ️ Qué Somos — Y Qué NO Somos",
      hamShare: "🔗 Compartir Esta Página",
      hamInstall: "📲 Instalar Aplicación"
    },
    de: {
      profBtnTitle: "Mein Profil, Hochgeladene Dokumente & Einstellungen",
      profModalTitle: "👤 Mein Profil, Dokumenten-Tresor & Einstellungen",
      statusSynced: "🟢 In der Cloud synchronisiert",
      statusGuest: "🟠 Gastgerät (Tippen zum Verknüpfen mit WhatsApp)",
      secDocs: "📂 1. Meine Hochgeladenen Dokumente (Ansehen & Download)",
      secDocsSub: "Ihre gescannten Reisepässe, TZ + Sefach, Geburts- und Heiratsurkunden sind hier gespeichert:",
      uploadNewBtn: "➕ Neues Dokument Hochladen / Scannen",
      noDocsYet: "Noch keine Dokumente hochgeladen. Laden Sie Reisepass, TZ + Sefach, Geburts- oder Heiratsurkunde hoch, um alle 8 PIBA-Formulare vorauszufüllen.",
      btnView: "👁️ Ansehen",
      btnDownload: "⬇️ Download",
      btnAddPage: "➕ Seite",
      btnDelete: "🗑️",
      ownerMe: "Hauptantragsteller (Ich)",
      ownerPartner: "Partner / Ehepartner",
      secForms: "📄 2. Meine 8 Offiziellen PIBA-Formulare",
      secFormsSub: "Öffnen oder laden Sie Ihre ausgefüllten PDFs herunter:",
      openFormsBtn: "📄 8-Formulare-Engine & PDF-Stamper öffnen →",
      secAccount: "🔑 3. Konto, Pass-Status & Geräte-Sync",
      tierLbl: "Aktueller Pass-Status:",
      passCodeLbl: "Permanenter Pass-Code:",
      syncBtn: "📲 Geräte synchronisieren / Login",
      upgradeBtn: "💎 Alle 23 Services & Preise ansehen",
      secSettings: "⚙️ 4. Einstellungen, Sprache & Support",
      langLbl: "Sprache der Oberfläche:",
      reportBtn: "🛠️ Technisches Problem melden",
      waSupportBtn: "💬 Direkter WhatsApp-Support",
      resetDraftsBtn: "🧹 Lokale Formulardaten zurücksetzen",
      resetConfirm: "Lokale Formulardaten auf diesem Gerät zurücksetzen?",
      nav0: "Start", nav1: "Wege", nav2: "Sparen", nav3: "Rabbiner", nav4: "Fristen",
      hamProfile: "👤 Mein Profil & Dokumente",
      hamSync: "📲 Geräte synchronisieren & Code",
      hamPricing: "💎 Alle 23 Services & Preise",
      hamSec1: "🛠️ INTERAKTIVES KOMMANDOZENTRUM (/APP)",
      hamHome: "🏠 Startseite & 3-Wege-Diagnose",
      hamForms: "📸 Hebräisch-Engine & 8 PIBA-Formulare",
      hamBd: "🕍 700 Beit-Din-Prüfungskarten",
      hamCouples: "📱 300 Paar-Fragen (2-Handy-Sync)",
      hamSongs: "🎵 56 Schabbat-Lieder, Gebete & Brachot",
      hamLetters: "✍️ Ereignis-Logbuch & Empfehlungsschreiben",
      hamTracker: "📊 180-Tage- & 30-Tage-Fristen-Tracker",
      hamSec2: "🤝 GEPRÜFTE CONCIERGE & SCHUTZSCHILDE",
      hamVetted: "🤝 Rotband-Notar, Rabbiner, Kallah & Anwalt",
      hamFx: "💸 Miete in ₪ zahlen & ~2,5% Wechselkurs sparen",
      hamHealth: "🏥 60–90 Tage Überbrückungs-Krankenversicherung",
      hamSec3: "🚨 GESETZLICHE LEITFÄDEN & ÜBERLEBEN",
      hamGoBag: "🚨 Notfall-Handgepäck & In-Israel-Alija",
      hamFiveDocs: "✈️ Die 5 Apostille-Urkunden & 24-Monate-Regel",
      hamVc: "⚖️ Va'adat Charigim (Formular Asch/1) Guide",
      hamSurvival: "💼 Touristen-Survival: Remote-Arbeit & Wohnen",
      hamAbout: "ℹ️ Was Wir Sind — Und Was Wir NICHT Sind",
      hamShare: "🔗 Diese Seite teilen",
      hamInstall: "📲 App zum Startbildschirm hinzufügen"
    },
    ru: {
      profBtnTitle: "Мой профиль, загруженные документы и настройки",
      profModalTitle: "👤 Мой профиль, сейф документов и настройки",
      statusSynced: "🟢 Синхронизировано в облаке",
      statusGuest: "🟠 Гостевое устройство (нажмите для привязки WhatsApp)",
      secDocs: "📂 1. Мои загруженные документы (Просмотр и скачивание)",
      secDocsSub: "Ваши паспорта, Теудат Зеут + Сефах, свидетельства о рождении и браке сохранены здесь для доступа с любого устройства:",
      uploadNewBtn: "➕ Загрузить / сканировать новый документ",
      noDocsYet: "Документы ещё не загружены. Загрузите загранпаспорт, ТЗ + Сефах, свидетельство о рождении или браке для автозаполнения 8 анкет МВД.",
      btnView: "👁️ Открыть",
      btnDownload: "⬇️ Скачать",
      btnAddPage: "➕ Стр.",
      btnDelete: "🗑️",
      ownerMe: "Основной заявитель (Я)",
      ownerPartner: "Партнёр / Супруг(а)",
      secForms: "📄 2. Мои 8 официальных анкет МВД (PIBA) на иврите",
      secFormsSub: "Откройте или скачайте заполненные PDF-бланки:",
      openFormsBtn: "📄 Открыть генератор 8 анкет МВД →",
      secAccount: "🔑 3. Аккаунт, тариф и синхронизация устройств",
      tierLbl: "Текущий статус доступа:",
      passCodeLbl: "Постоянный код доступа:",
      syncBtn: "📲 Синхронизация устройств / Вход",
      upgradeBtn: "💎 Все 23 сервиса и тарифы",
      secSettings: "⚙️ 4. Настройки, язык и поддержка",
      langLbl: "Язык интерфейса и подсказок:",
      reportBtn: "🛠️ Сообщить о технической проблеме",
      waSupportBtn: "💬 Прямая поддержка в WhatsApp",
      resetDraftsBtn: "🧹 Сбросить черновик анкет на устройстве",
      resetConfirm: "Сбросить введённые данные анкет на этом устройстве?",
      nav0: "Старт", nav1: "Пути", nav2: "Экономия", nav3: "Раввин", nav4: "Сроки",
      hamProfile: "👤 Мой профиль и загруженные документы",
      hamSync: "📲 Синхронизация устройств и Код",
      hamPricing: "💎 Все 23 сервиса и тарифы",
      hamSec1: "🛠️ ИНТЕРАКТИВНЫЙ ЦЕНТР УПРАВЛЕНИЯ (/APP)",
      hamHome: "🏠 Главная и диагностика 3 маршрутов",
      hamForms: "📸 Генератор иврита и 8 анкет МВД (PIBA)",
      hamBd: "🕍 700 карточек экзамена Бейт-Дина",
      hamCouples: "📱 300 вопросов для пар (синхронизация 2 телефонов)",
      hamSongs: "🎵 56 субботних песен, молитв и благословений",
      hamLetters: "✍️ Дневник событий и рекомендательные письма",
      hamTracker: "📊 Трекер сроков 180 дней и 30 дней",
      hamSec2: "🤝 ПРОВЕРЕННЫЕ СПЕЦИАЛИСТЫ И ЗАЩИТА",
      hamVetted: "🤝 Нотариус, раввин-куратор, мадрихат калла и адвокат",
      hamFx: "💸 Оплата аренды в ₪ и экономия ~2.5% на переводах",
      hamHealth: "🏥 Временная медстраховка на 60–90 дней (без ТЗ)",
      hamSec3: "🚨 ПРАВОВЫЕ ГИДЫ И ВЫЖИВАНИЕ В ИЗРАИЛЕ",
      hamGoBag: "🚨 Тревожный чемоданчик до вылета и репатриация",
      hamFiveDocs: "✈️ 5 документов с апостилем и правило 24 месяцев",
      hamVc: "⚖️ Гид по Ваадат Харигим (форма Аш/1)",
      hamSurvival: "💼 Выживание по турвизе: удалённая работа и жильё",
      hamAbout: "ℹ️ Кто мы — и чем мы НЕ являемся",
      hamShare: "🔗 Поделиться этой страницей",
      hamInstall: "📲 Установить приложение на экран"
    }
  };

  function curLang() {
    const qL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (SHELL_I18N[qL]) return qL;
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (SHELL_I18N[pathLang]) return pathLang;
    const savedL = String(localStorage.getItem("gat_lang") || localStorage.getItem("zehut_lang") || window.appLang || window.gatLang || window.lang || "en").slice(0, 2).toLowerCase();
    return SHELL_I18N[savedL] ? savedL : "en";
  }

  window.goToLocalizedPricing = function(e, optionalSku) {
    if (e && e.preventDefault) e.preventDefault();
    const lg = curLang();
    localStorage.setItem("gat_lang", lg);
    localStorage.setItem("zehut_lang", lg);
    const base = (lg === "en") ? "/pricing/" : ("/" + lg + "/pricing/");
    const qs = optionalSku ? ("?sku=" + encodeURIComponent(optionalSku) + "&lang=" + lg) : ("?lang=" + lg);
    window.location.href = base + qs;
    return false;
  };

  window.goToLocalizedConcierge = function(e, optionalSku) {
    if (e && e.preventDefault) e.preventDefault();
    const lg = curLang();
    localStorage.setItem("gat_lang", lg);
    localStorage.setItem("zehut_lang", lg);
    const base = (lg === "en") ? "/concierge-booking/" : ("/" + lg + "/concierge-booking/");
    const qs = optionalSku ? ("?sku=" + encodeURIComponent(optionalSku) + "&lang=" + lg) : ("?lang=" + lg);
    window.location.href = base + qs;
    return false;
  };

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function getCurrentUid() {
    if (window.gatUid) return window.gatUid;
    try {
      if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
        return firebase.auth().currentUser.uid;
      }
    } catch (e) {}
    return localStorage.getItem("gat_uid") || "";
  }

  function isUserCloudSynced() {
    if (typeof window.isGatUserLoggedIn === "function") return window.isGatUserLoggedIn();
    return Boolean(localStorage.getItem("gat_permanent_pass_code") || localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone"));
  }

  // ==========================================================================
  // LOCAL INDEXEDDB CACHE + FIRESTORE CLOUD DOCUMENT VAULT
  // ==========================================================================
  const IDB_NAME = "gat_doc_vault_db";
  const IDB_STORE = "uploaded_docs";

  function openVaultIdb() {
    return new Promise(function(resolve, reject) {
      if (!window.indexedDB) return resolve(null);
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function(e) {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "docId" });
        }
      };
      req.onsuccess = function(e) { resolve(e.target.result); };
      req.onerror = function() { resolve(null); };
    });
  }

  async function idbPutDoc(record) {
    const db = await openVaultIdb();
    if (!db) return;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(record);
        tx.oncomplete = function() { resolve(true); };
        tx.onerror = function() { resolve(false); };
      } catch (e) { resolve(false); }
    });
  }

  async function idbGetAllDocs() {
    const db = await openVaultIdb();
    if (!db) return [];
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).getAll();
        req.onsuccess = function() { resolve(req.result || []); };
        req.onerror = function() { resolve([]); };
      } catch (e) { resolve([]); }
    });
  }

  async function idbGetDoc(docId) {
    const db = await openVaultIdb();
    if (!db) return null;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(docId);
        req.onsuccess = function() { resolve(req.result || null); };
        req.onerror = function() { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  async function idbDeleteDoc(docId) {
    const db = await openVaultIdb();
    if (!db) return;
    return new Promise(function(resolve) {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(docId);
        tx.oncomplete = function() { resolve(true); };
        tx.onerror = function() { resolve(false); };
      } catch (e) { resolve(false); }
    });
  }

  window.saveDocToGatVault = async function(opts) {
    if (!opts) return null;
    const ownerParty = opts.ownerParty || "me";
    const slotKey = opts.slotKey || "doc";
    const docId = String(opts.docId || (ownerParty + "_" + slotKey)).replace(/[^a-zA-Z0-9_:-]/g, "");
    const files = Array.isArray(opts.files) ? opts.files : [];
    const existing = await idbGetDoc(docId);
    const mergedPages = (opts.appendPages && existing && Array.isArray(existing.pages))
      ? existing.pages.concat(files)
      : files;

    const record = {
      docId: docId,
      slotKey: slotKey,
      ownerParty: ownerParty,
      docType: opts.docType || (existing && existing.docType) || slotKey,
      docTitle: opts.docTitle || (existing && existing.docTitle) || "Uploaded Document",
      issuingCountry: opts.issuingCountry || (existing && existing.issuingCountry) || "",
      pageCount: mergedPages.length || 1,
      hasApostille: opts.hasApostille !== undefined ? opts.hasApostille : (existing ? existing.hasApostille : true),
      hasSefach: opts.hasSefach !== undefined ? opts.hasSefach : (existing ? existing.hasSefach : false),
      isLongForm: opts.isLongForm !== undefined ? opts.isLongForm : (existing ? existing.isLongForm : true),
      expiryDateIso: opts.expiryDateIso || (existing && existing.expiryDateIso) || "",
      rawScanResult: opts.rawScanResult || (existing && existing.rawScanResult) || null,
      updatedAt: Date.now(),
      pages: mergedPages
    };

    await idbPutDoc(record);
    window.refreshGatProfileBadge();

    const uid = getCurrentUid();
    if (uid && uid !== "anon" && !opts.alreadySavedOnServer && files.length > 0) {
      try {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "save_uploaded_doc",
            uid: uid,
            docId: docId,
            slotKey: slotKey,
            ownerParty: ownerParty,
            docType: record.docType,
            docTitle: record.docTitle,
            issuingCountry: record.issuingCountry,
            hasApostille: record.hasApostille,
            hasSefach: record.hasSefach,
            isLongForm: record.isLongForm,
            expiryDateIso: record.expiryDateIso,
            appendPages: Boolean(opts.appendPages),
            files: files
          })
        });
      } catch (e) {}
    }
    return record;
  };

  window.fetchMergedVaultDocsList = async function() {
    const localList = await idbGetAllDocs();
    const map = {};
    localList.forEach(function(item) {
      if (item && item.docId) map[item.docId] = item;
    });

    const uid = getCurrentUid();
    if (uid && uid !== "anon") {
      try {
        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "list_uploaded_docs", uid: uid, waPhone: localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "", deviceAuthToken: localStorage.getItem("gat_device_auth_tok") || "" })
        });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.items)) {
          data.items.forEach(function(remoteItem) {
            if (!remoteItem || !remoteItem.docId) return;
            const loc = map[remoteItem.docId];
            if (!loc || (remoteItem.updatedAt || 0) > (loc.updatedAt || 0)) {
              map[remoteItem.docId] = Object.assign({}, loc || {}, remoteItem);
            }
          });
        }
      } catch (e) {}
    }

    // Also include metadata entries from gat_scanned_docs if any were scanned before Vault was added
    try {
      const legacyScans = JSON.parse(localStorage.getItem("gat_scanned_docs_v1") || localStorage.getItem("gat_scanned_docs") || "[]");
      if (Array.isArray(legacyScans)) {
        legacyScans.forEach(function(sc, idx) {
          if (!sc) return;
          const lid = (sc.ownerParty || "me") + "_" + (sc.docType || ("scan_" + idx));
          if (!map[lid]) {
            map[lid] = {
              docId: lid,
              slotKey: sc.docType || "doc",
              ownerParty: sc.ownerParty || "me",
              docType: sc.docType || "certificate",
              docTitle: sc.docTitle || sc.docType || "Scanned Document",
              pageCount: 1,
              hasApostille: sc.hasApostille !== false,
              hasSefach: Boolean(sc.hasSefach || sc.israeliAddrHe),
              isLongForm: sc.isLongFormBothParents !== false,
              expiryDateIso: sc.expiryDateIso || "",
              updatedAt: sc.ts ? new Date(sc.ts).getTime() : Date.now(),
              metadataOnly: true
            };
          }
        });
      }
    } catch (e) {}

    return Object.values(map).sort(function(a, b) {
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  };

  async function ensureVaultDocPagesLoaded(docId) {
    const loc = await idbGetDoc(docId);
    if (loc && Array.isArray(loc.pages) && loc.pages.length > 0) {
      return loc;
    }
    const uid = getCurrentUid();
    if (uid && uid !== "anon") {
      try {
        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "get_uploaded_doc", uid: uid, docId: docId })
        });
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.pages) && data.pages.length > 0) {
          const fullRec = Object.assign({}, data.meta || {}, { docId: docId, pages: data.pages });
          await idbPutDoc(fullRec);
          return fullRec;
        }
      } catch (e) {}
    }
    return loc;
  }

  window.viewGatVaultDoc = async function(docId) {
    const rec = await ensureVaultDocPagesLoaded(docId);
    if (!rec || !Array.isArray(rec.pages) || rec.pages.length === 0) {
      alert("This document's fields were extracted earlier before file storage was active. Tap '➕ Add Page' to attach the image/PDF file to your vault.");
      return;
    }
    let viewer = document.getElementById("gat-vault-lightbox");
    if (viewer) viewer.remove();
    viewer = document.createElement("div");
    viewer.id = "gat-vault-lightbox";
    viewer.style.cssText = "position:fixed;inset:0;z-index:100005;background:rgba(8,37,72,0.92);display:flex;flex-direction:column;align-items:center;padding:16px;overflow-y:auto;";
    const pagesHtml = rec.pages.map(function(pg, idx) {
      const mime = pg.mimeType || "image/jpeg";
      const src = "data:" + mime + ";base64," + pg.base64Data;
      if (mime === "application/pdf") {
        return '<div style="width:100%;max-width:680px;background:#fff;border-radius:12px;padding:14px;margin-bottom:14px;text-align:center;">' +
          '<div style="font-weight:900;color:#082548;margin-bottom:8px;">📄 Page ' + (idx + 1) + ' (PDF)</div>' +
          '<a href="' + src + '" download="' + (rec.docTitle || 'document').replace(/[^a-zA-Z0-9_-]/g, '_') + '_p' + (idx + 1) + '.pdf" style="display:inline-block;background:#0284c7;color:#fff;padding:10px 18px;border-radius:10px;font-weight:900;text-decoration:none;">⬇️ Download PDF</a>' +
        '</div>';
      }
      return '<div style="width:100%;max-width:680px;background:#0f172a;border:1.5px solid #334155;border-radius:14px;padding:10px;margin-bottom:14px;text-align:center;">' +
        '<div style="font-size:0.78rem;font-weight:800;color:#38bdf8;margin-bottom:6px;">Page ' + (idx + 1) + ' of ' + rec.pages.length + ' — ' + (rec.docTitle || '') + '</div>' +
        '<img src="' + src + '" alt="Document Page ' + (idx + 1) + '" style="max-width:100%;height:auto;border-radius:8px;display:block;margin:0 auto;" />' +
      '</div>';
    }).join("");

    viewer.innerHTML =
      '<div style="width:100%;max-width:680px;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;color:#fff;">' +
        '<div style="font-weight:900;font-size:1rem;">📂 ' + (rec.docTitle || "Document Preview") + ' (' + rec.pages.length + 'p)</div>' +
        '<button type="button" onclick="document.getElementById(\'gat-vault-lightbox\').remove()" style="background:#ef4444;color:#fff;border:none;border-radius:999px;padding:6px 14px;font-weight:900;cursor:pointer;">✕ Close</button>' +
      '</div>' +
      pagesHtml;
    document.body.appendChild(viewer);
  };

  window.downloadGatVaultDoc = async function(docId) {
    const rec = await ensureVaultDocPagesLoaded(docId);
    if (!rec || !Array.isArray(rec.pages) || rec.pages.length === 0) {
      alert("Tap '➕ Add Page' to attach the image/PDF file first.");
      return;
    }
    rec.pages.forEach(function(pg, idx) {
      const mime = pg.mimeType || "image/jpeg";
      const ext = mime === "application/pdf" ? "pdf" : "jpg";
      const a = document.createElement("a");
      a.href = "data:" + mime + ";base64," + pg.base64Data;
      const safeName = String(rec.docTitle || rec.docId || "gat_document").replace(/[^a-zA-Z0-9_\u0590-\u05FF-]/g, "_");
      a.download = safeName + (rec.pages.length > 1 ? ("_page" + (idx + 1)) : "") + "." + ext;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  };

  window.deleteGatVaultDoc = async function(docId) {
    if (!confirm("Delete this document from your vault?")) return;
    await idbDeleteDoc(docId);
    const uid = getCurrentUid();
    if (uid && uid !== "anon") {
      try {
        await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "delete_uploaded_doc", uid: uid, docId: docId })
        });
      } catch (e) {}
    }
    window.renderGatProfileVaultList();
  };

  window.triggerGatVaultUpload = function(existingDocId, appendPages) {
    let inp = document.getElementById("gat-profile-vault-file-inp");
    if (!inp) {
      inp = document.createElement("input");
      inp.type = "file";
      inp.id = "gat-profile-vault-file-inp";
      inp.accept = "image/*,.pdf";
      inp.multiple = true;
      inp.style.display = "none";
      document.body.appendChild(inp);
    }
    inp.onchange = async function() {
      if (!inp.files || !inp.files.length) return;
      const listBox = document.getElementById("gat-prof-docs-list");
      if (listBox) {
        listBox.innerHTML = '<div style="padding:14px;background:#f0f9ff;border:1.5px solid #0284c7;border-radius:10px;text-align:center;font-weight:800;color:#0369a1;">⏳ Uploading, scanning & syncing to your Cloud Vault...</div>';
      }
      try {
        const filesArr = [];
        for (let i = 0; i < Math.min(inp.files.length, 6); i++) {
          const f = inp.files[i];
          if (typeof window.fileToCompressedBase64 === "function") {
            filesArr.push(await window.fileToCompressedBase64(f));
          } else {
            const b64 = await new Promise(function(res, rej) {
              const r = new FileReader();
              r.onload = function() { res(String(r.result).split(",")[1] || ""); };
              r.onerror = rej;
              r.readAsDataURL(f);
            });
            filesArr.push({ mimeType: f.type || "image/jpeg", base64Data: b64 });
          }
        }
        if (existingDocId && appendPages) {
          await window.saveDocToGatVault({
            docId: existingDocId,
            files: filesArr,
            appendPages: true
          });
        } else {
          const primary = filesArr[0];
          const uid = getCurrentUid();
          const resp = await fetch(getApiUrl(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              mode: "audit_and_autofill",
              mimeType: primary.mimeType,
              base64Data: primary.base64Data,
              files: filesArr,
              uid: uid,
              lang: curLang()
            })
          });
          const data = await resp.json();
          const r = (data && data.result) || {};
          await window.saveDocToGatVault({
            docId: (data && data.savedDocId) || ("me_" + (r.doc_type || "doc") + "_" + Date.now()),
            slotKey: r.doc_type || "doc",
            ownerParty: "me",
            docType: r.doc_type || "certificate",
            docTitle: r.doc_title_detected || r.doc_type || inp.files[0].name || "Uploaded Document",
            issuingCountry: r.issuing_country || "",
            hasApostille: r.has_apostille_visible !== false,
            hasSefach: Boolean(r.has_full_sefach_visible || r.israeli_address_he),
            isLongForm: r.is_long_form_both_parents !== false,
            expiryDateIso: r.expiry_date_iso || "",
            rawScanResult: r,
            files: filesArr,
            alreadySavedOnServer: Boolean(data && data.savedDocId)
          });
        }
      } catch (e) {
        console.warn("Vault upload error:", e);
      }
      inp.value = "";
      window.renderGatProfileVaultList();
    };
    window._gatFilePickerOpenAt = Date.now();
    inp.click();
  };

  window.renderGatProfileVaultList = async function() {
    const listBox = document.getElementById("gat-prof-docs-list");
    if (!listBox) return;
    const l = curLang();
    const t = SHELL_I18N[l] || SHELL_I18N.en;
    const docs = await window.fetchMergedVaultDocsList();
    if (!docs.length) {
      listBox.innerHTML = '<div style="background:#f8fafc;border:1.5px dashed #cbd5e1;border-radius:11px;padding:13px;font-size:0.8rem;color:#475569;font-weight:700;text-align:center;line-height:1.45;">' + t.noDocsYet + '</div>';
      return;
    }
    listBox.innerHTML = docs.map(function(d) {
      const isPartner = d.ownerParty === "partner";
      const ownerBadge = isPartner ? t.ownerPartner : t.ownerMe;
      const statusPills = [];
      statusPills.push('<span style="background:#e0f2fe;color:#0369a1;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;">' + (d.pageCount || 1) + 'p</span>');
      if (/birth|marriage|police|single/i.test(String(d.docType))) {
        if (d.hasApostille === false) {
          statusPills.push('<span style="background:#fef2f2;color:#b91c1c;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;">⚠️ Missing Apostille</span>');
        } else {
          statusPills.push('<span style="background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;">✅ Apostille OK</span>');
        }
      }
      if (/teudat|zehut|israeli_id|tz/i.test(String(d.docType))) {
        if (!d.hasSefach) {
          statusPills.push('<span style="background:#fffbeb;color:#b45309;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;">⚠️ Add Unfolded Sefach</span>');
        } else {
          statusPills.push('<span style="background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:999px;font-size:0.68rem;font-weight:800;">✅ Full Sefach</span>');
        }
      }
      return '<div style="background:#ffffff;border:1.5px solid #e2e8f0;border-radius:12px;padding:11px 12px;margin-bottom:8px;box-shadow:0 2px 6px rgba(8,37,72,0.04);">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">' +
          '<div>' +
            '<div style="font-weight:900;font-size:0.86rem;color:#082548;">📄 ' + (d.docTitle || d.docType || "Document") + '</div>' +
            '<div style="font-size:0.72rem;color:#64748b;font-weight:700;">👤 ' + ownerBadge + (d.expiryDateIso ? (' • Exp: ' + d.expiryDateIso) : '') + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:4px;">' + statusPills.join("") + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">' +
          '<button type="button" onclick="window.viewGatVaultDoc(\'' + d.docId + '\')" style="flex:1;background:#082548;color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:0.76rem;font-weight:800;cursor:pointer;">' + t.btnView + '</button>' +
          '<button type="button" onclick="window.downloadGatVaultDoc(\'' + d.docId + '\')" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px 10px;font-size:0.76rem;font-weight:800;cursor:pointer;">' + t.btnDownload + '</button>' +
          '<button type="button" onclick="window.triggerGatVaultUpload(\'' + d.docId + '\', true)" style="background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font-size:0.75rem;font-weight:800;cursor:pointer;">' + t.btnAddPage + '</button>' +
          '<button type="button" onclick="window.deleteGatVaultDoc(\'' + d.docId + '\')" style="background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:8px;padding:7px 9px;font-size:0.75rem;font-weight:800;cursor:pointer;">' + t.btnDelete + '</button>' +
        '</div>' +
      '</div>';
    }).join("");
  };

  // ==========================================================================
  // OPEN PROFILE, CLOUD DOCUMENT VAULT & SETTINGS MODAL
  // ==========================================================================
  window.openGatProfileModal = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    const appDr = document.getElementById("app-drawer");
    if (appDr) appDr.classList.remove("open");

    let modal = document.getElementById("gat-profile-modal");
    if (modal) modal.remove();

    const l = curLang();
    const t = SHELL_I18N[l] || SHELL_I18N.en;
    const isRtl = l === "he";
    const synced = isUserCloudSynced();
    const passCode = localStorage.getItem("gat_permanent_pass_code") || "—";
    const tierKey = localStorage.getItem("gat_tier") || (localStorage.getItem("gat_pro_unlocked") === "1" ? "pro" : "free");
    const tierLabel = tierKey === "free" ? "Free Preview Mode" : tierKey.toUpperCase().replace(/_/g, " ");

    const pibaForms = [
      ["ash1", "טופס אש/1 (Va'adat Charigim)"],
      ["ash3", "טופס אש/3 (Visa Extension / A/2)"],
      ["ash6", "טופס אש/6 (Spousal Status 6p)"],
      ["ash456", "טופס אש/456 (In-Israel Aliyah)"],
      ["mr14a", "טופס מר/14א׳ (First Teudat Zehut)"],
      ["mr14b", "טופס מר/14ב׳ (Passport Declaration)"],
      ["nespach_alef", "נספח א׳ (13-Clause Affidavit)"],
      ["sec_cv", "קורות חיים (11p Security CV)"]
    ];

    const formsGridHtml = pibaForms.map(function(pf) {
      return '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove(); if(window.location.pathname.indexOf(\'/app\')===0 && typeof window.openMod===\'function\'){ window.openMod(\'hebrew-engine\'); if(typeof window.selectPibaForm===\'function\') window.selectPibaForm(\'' + pf[0] + '\'); } else { window.location.href=\'/app/?module=hebrew-engine&form=' + pf[0] + '\'; }" style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:9px;padding:8px 9px;font-size:0.75rem;font-weight:800;color:#082548;text-align:start;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:4px;">' +
        '<span>' + pf[1] + '</span><span style="color:#0284c7;">→</span>' +
      '</button>';
    }).join("");

    const langBtnsHtml = ["en", "he", "fr", "es", "de", "ru"].map(function(lg) {
      const active = lg === l;
      return '<button type="button" onclick="if(typeof window.selectLangDirect===\'function\') window.selectLangDirect(\'' + lg + '\'); else if(typeof window.setLang===\'function\') window.setLang(\'' + lg + '\'); setTimeout(window.openGatProfileModal, 80);" style="padding:7px 10px;border-radius:8px;border:1.5px solid ' + (active ? '#0284c7' : '#cbd5e1') + ';background:' + (active ? '#0284c7' : '#fff') + ';color:' + (active ? '#fff' : '#082548') + ';font-weight:900;font-size:0.78rem;cursor:pointer;">' + lg.toUpperCase() + '</button>';
    }).join("");

    modal = document.createElement("div");
    modal.id = "gat-profile-modal"; modal.setAttribute("data-nosnippet", "");
    modal.dir = isRtl ? "rtl" : "ltr";
    modal.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(8,37,72,0.72);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;padding:0;";
    modal.onclick = function(ev) { if (ev.target === modal) modal.remove(); };

    modal.innerHTML =
      '<div style="width:100%;max-width:540px;max-height:90dvh;background:#ffffff;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -12px 40px rgba(8,37,72,0.35);">' +
        '<div style="background:linear-gradient(135deg,#082548 0%,#0b3b59 100%);color:#ffffff;padding:15px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0;">' +
          '<div>' +
            '<div style="font-size:1.02rem;font-weight:900;">' + t.profModalTitle + '</div>' +
            '<div onclick="document.getElementById(\'gat-profile-modal\').remove(); if(typeof window.openDeviceSyncModal===\'function\') window.openDeviceSyncModal(); else window.location.href=\'/app/?sync=1\';" style="font-size:0.75rem;font-weight:800;color:' + (synced ? '#4ade80' : '#fbbf24') + ';cursor:pointer;margin-top:2px;">' + (synced ? t.statusSynced : t.statusGuest) + '</div>' +
          '</div>' +
          '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove()" style="background:rgba(255,255,255,0.14);color:#ffffff;border:none;width:34px;height:34px;border-radius:50%;font-size:1rem;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div style="padding:16px;overflow-y:auto;display:flex;flex-direction:column;gap:16px;-webkit-overflow-scrolling:touch;">' +
          // Section 1: Uploaded Documents Vault
          '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px;">' +
            '<div style="font-weight:900;font-size:0.92rem;color:#082548;margin-bottom:4px;">' + t.secDocs + '</div>' +
            '<div style="font-size:0.76rem;color:#475569;margin-bottom:10px;line-height:1.4;">' + t.secDocsSub + '</div>' +
            '<div id="gat-prof-docs-list"></div>' +
            '<button type="button" onclick="window.triggerGatVaultUpload(null, false)" style="margin-top:8px;width:100%;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:none;border-radius:10px;padding:10px 14px;font-size:0.83rem;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + t.uploadNewBtn + '</button>' +
          '</div>' +

          // Section 2: 8 Stamped PIBA Forms
          '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px;">' +
            '<div style="font-weight:900;font-size:0.92rem;color:#082548;margin-bottom:4px;">' + t.secForms + '</div>' +
            '<div style="font-size:0.76rem;color:#475569;margin-bottom:9px;">' + t.secFormsSub + '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:9px;">' + formsGridHtml + '</div>' +
            '<a href="/app/?module=hebrew-engine" style="display:block;text-align:center;background:#082548;color:#ffffff;text-decoration:none;padding:10px 14px;border-radius:10px;font-size:0.82rem;font-weight:900;">' + t.openFormsBtn + '</a>' +
          '</div>' +

          // Section 3: Account, Pass Tier & Sync
          '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px;">' +
            '<div style="font-weight:900;font-size:0.92rem;color:#082548;margin-bottom:8px;">' + t.secAccount + '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;background:#ffffff;border:1px solid #cbd5e1;border-radius:9px;padding:8px 11px;margin-bottom:7px;font-size:0.8rem;">' +
              '<span style="color:#475569;font-weight:700;">' + t.tierLbl + '</span>' +
              '<span style="font-weight:900;color:#059669;">' + tierLabel + '</span>' +
            '</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;background:#ffffff;border:1px solid #cbd5e1;border-radius:9px;padding:8px 11px;margin-bottom:10px;font-size:0.8rem;">' +
              '<span style="color:#475569;font-weight:700;">' + t.passCodeLbl + '</span>' +
              '<span style="font-family:monospace;font-weight:900;font-size:0.9rem;color:#082548;letter-spacing:0.08em;">' + passCode + '</span>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr;gap:7px;">' +
              '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove(); if(typeof window.openDeviceSyncModal===\'function\') window.openDeviceSyncModal(); else window.location.href=\'/app/?sync=1\';" style="width:100%;background:linear-gradient(135deg,#082548 0%,#03A9F4 100%);color:#ffffff;border:none;border-radius:10px;padding:10px 14px;font-size:0.83rem;font-weight:900;cursor:pointer;">' + t.syncBtn + '</button>' +
              '<a href="' + (l === "en" ? "/pricing/" : ("/" + l + "/pricing/")) + '" style="display:block;text-align:center;background:linear-gradient(135deg,#059669 0%,#047857 100%);color:#ffffff;text-decoration:none;border-radius:10px;padding:10px 14px;font-size:0.83rem;font-weight:900;">' + t.upgradeBtn + '</a>' +
            '</div>' +
          '</div>' +

          // Section 4: Settings & Guided Navigator (No redundant language bar or direct phone links)
          '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:13px;">' +
            '<div style="font-weight:900;font-size:0.92rem;color:#082548;margin-bottom:8px;">⚙️ 4. Settings & Smart Navigator</div>' +
            '<div style="display:grid;grid-template-columns:1fr;gap:7px;">' +
              '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove(); if(typeof window.toggleGatHelpdesk===\'function\') window.toggleGatHelpdesk(true);" style="width:100%;background:#f0f9ff;color:#0369a1;border:1.5px solid #7dd3fc;border-radius:9px;padding:9px 12px;font-size:0.8rem;font-weight:900;cursor:pointer;">✨ Ask 24/7 Smart Site Navigator & Helpdesk</button>' +
              '<button type="button" onclick="if(confirm(\'' + t.resetConfirm.replace(/'/g, "\\'") + '\')){ if(typeof window.resetAllFormsAsNewVisitor===\'function\') window.resetAllFormsAsNewVisitor(true); else { localStorage.removeItem(\'gat_forms_draft_v1\'); window.location.reload(); } }" style="width:100%;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:9px;padding:8px 12px;font-size:0.76rem;font-weight:800;cursor:pointer;">' + t.resetDraftsBtn + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    window.renderGatProfileVaultList();
  };

  // ==========================================================================
  // TOP APPBAR `👤 PROFILE` ICON WITH LIVE `🟢 / 🟠` BADGE DOT
  // ==========================================================================
  window.refreshGatProfileBadge = function() {
    const dot = document.getElementById("appbar-profile-dot");
    if (!dot) return;
    const synced = isUserCloudSynced();
    dot.style.background = synced ? "#22c55e" : "#f59e0b";
    dot.title = synced ? "Cloud Synced" : "Guest Device";
  };

  function ensureTopAppbarProfileBtn() {
    const shareBtn = document.getElementById("appbar-share-btn") || document.querySelector(".appbar-share-btn");
    const rightContainer = (shareBtn && shareBtn.parentElement) || document.querySelector(".app-header > div:last-child, header.topbar > div:last-child");
    if (!rightContainer) return;

    rightContainer.style.display = "flex";
    rightContainer.style.alignItems = "center";
    rightContainer.style.gap = "5px";

    let profBtn = document.getElementById("appbar-profile-btn");
    if (!profBtn) {
      profBtn = document.createElement("button");
      profBtn.type = "button";
      profBtn.id = "appbar-profile-btn";
      profBtn.className = "appbar-profile-btn";
      profBtn.setAttribute("aria-label", "Profile, Uploaded Docs & Settings");
      profBtn.style.cssText = "position:relative;background:transparent !important;border:none !important;box-shadow:none !important;color:#ffffff !important;width:36px;height:36px;padding:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;";
      profBtn.innerHTML =
        '<svg viewBox="0 0 24 24" style="width:24px;height:24px;stroke:#ffffff;stroke-width:2.1;fill:none;stroke-linecap:round;stroke-linejoin:round;">' +
          '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
          '<circle cx="12" cy="7" r="4"></circle>' +
        '</svg>' +
        '<span id="appbar-profile-dot" style="position:absolute;top:4px;right:4px;width:9px;height:9px;border-radius:50%;background:#f59e0b;border:1.5px solid #082548;"></span>';
      profBtn.onclick = function(e) { window.openGatProfileModal(e); };
      if (shareBtn) {
        profBtn.style.setProperty('margin-inline-end', '-5px', 'important');
        rightContainer.insertBefore(profBtn, shareBtn);
      } else {
        rightContainer.insertBefore(profBtn, rightContainer.firstChild);
      }
    }
    if (!document.getElementById("gat-top-search-trigger-btn")) {
      var sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.id = "gat-top-search-trigger-btn";
      sBtn.setAttribute("aria-label", "Search Site & Ask Spok");
      sBtn.title = "Search Site & Ask Spok";
      sBtn.style.cssText = "background:transparent !important;border:none !important;box-shadow:none !important;color:#ffffff !important;width:38px !important;height:40px !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;cursor:pointer !important;padding:0 !important;margin-inline-start:auto !important;margin-inline-end:-7px !important;flex-shrink:0 !important;";
      sBtn.innerHTML = '<svg viewBox="0 0 24 24" style="width:25px;height:25px;stroke:#ffffff;stroke-width:2.35;fill:none;stroke-linecap:round;stroke-linejoin:round;"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';
      sBtn.onclick = function(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (typeof window.gatOpenSpokDrawerNow === "function") window.gatOpenSpokDrawerNow();
        else if (typeof window.toggleGatHelpdesk === "function") window.toggleGatHelpdesk(true);
        setTimeout(function() {
          var inp = document.getElementById("gat-hd-input") || document.getElementById("gat-spok-input");
          if (inp) inp.focus();
        }, 50);
      };
      rightContainer.insertBefore(sBtn, profBtn);
    }
    window.refreshGatProfileBadge();
  }

  // ==========================================================================
  // UNIFIED 18-ITEM HAMBURGER MENU (`#app-drawer`) + RETIRE LEFT `❯` PULL-TAB
  // ==========================================================================
  window.gatNavAction = function(type, val) {
    const appDr = document.getElementById("app-drawer");
    if (appDr) appDr.classList.remove("open");
    const leftDr = document.getElementById("left-drawer");
    if (leftDr) leftDr.classList.remove("open");

    const l = curLang();
    const homeUrl = l === "en" ? "/" : ("/" + l + "/");

    if (type === "tab") {
      const tabIdx = Number(val) || 0;
      if (tabIdx === 4 && typeof window.isGatOnboardingComplete === "function" && !window.isGatOnboardingComplete()) {
        if (typeof window.showGatTrackerGatePopup === "function") {
          window.showGatTrackerGatePopup();
          return;
        }
      }
      if (typeof window.switchTab === "function" && document.getElementById("view-" + tabIdx)) {
        window.switchTab(tabIdx);
      } else {
        window.location.href = homeUrl + "?tab=" + tabIdx;
      }
      return;
    }
    if (type === "term") {
      if (typeof window.openTerm === "function" && document.getElementById("obstacle-sheet")) {
        window.openTerm(val);
      } else {
        window.location.href = homeUrl + "?term=" + encodeURIComponent(val);
      }
      return;
    }
    if (type === "obs") {
      if (typeof window.openObstacle === "function" && document.getElementById("obstacle-sheet")) {
        window.openObstacle(Number(val) || 0);
      } else {
        window.location.href = homeUrl + "?obs=" + encodeURIComponent(val);
      }
      return;
    }
    if (type === "mod") {
      if (window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function") {
        window.openMod(val);
      } else {
        window.location.href = "/app/?module=" + encodeURIComponent(val);
      }
      return;
    }
  };

  window.gatAutoExpandHashDossier = function(optionalHash) {
    var h = optionalHash || window.location.hash || "";
    if (!h || h.charAt(0) !== "#") return;

    // 1. Specific Survival Accordion Item (#surv-legal-aid-6405, #surv-food-formula, #surv-milgam-rent, #surv-meuhedet-doctors, #surv-remote-work, #surv-emerg-aliyah)
    if (h.indexOf("#surv-") === 0) {
      var targetItem = document.querySelector(h);
      if (targetItem) {
        var outerDet = targetItem.closest("details.gat-2026-dossier-accordion") || document.getElementById("gat-jump-survival");
        if (outerDet && outerDet.tagName === "DETAILS") {
          outerDet.open = true;
        }
        // Close all other survival accordion siblings so ONLY the requested section is open!
        var allSurvItems = document.querySelectorAll("details.gat-surv-acc-item");
        for (var i = 0; i < allSurvItems.length; i++) {
          allSurvItems[i].open = (allSurvItems[i] === targetItem);
        }
        targetItem.open = true;
        setTimeout(function() {
          try {
            targetItem.scrollIntoView({ behavior: "smooth", block: "start" });
            targetItem.style.transition = "box-shadow 0.3s ease";
            targetItem.style.boxShadow = "0 0 0 4px rgba(2, 132, 199, 0.35), 0 8px 24px rgba(8, 37, 72, 0.18)";
            setTimeout(function() { targetItem.style.boxShadow = ""; }, 2200);
          } catch (e) {}
        }, 70);
      }
      return;
    }

    // 2. Outer Dossier Hash (#gat-jump-survival, #gat-jump-traps, #gat-jump-statutory)
    if (h === "#gat-jump-survival" || h === "#gat-jump-traps" || h === "#gat-jump-statutory") {
      var target = document.querySelector(h);
      if (target) {
        var det = target.tagName === "DETAILS" ? target : (target.closest("details") || target.querySelector("details"));
        if (det) det.open = true;
        setTimeout(function() {
          try { (det || target).scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
        }, 70);
      }
    }
  };
  window.addEventListener("hashchange", function() { window.gatAutoExpandHashDossier(); });
  window.addEventListener("DOMContentLoaded", function() { setTimeout(window.gatAutoExpandHashDossier, 60); });
  window.addEventListener("load", function() { setTimeout(window.gatAutoExpandHashDossier, 120); });

  window.gatFollowDrawerLink = function(ev, targetHref) {
    window.toggleDrawer(false);
    try {
      sessionStorage.setItem("gat_skip_intro_once", "1");
      sessionStorage.setItem("gat_session_entered_v1", "1");
    } catch (e) {}
    if (!targetHref) return true;
    try {
      var u = new URL(targetHref, window.location.origin);
      var curP = (window.location.pathname || "/").replace(/\/index\.html$/i, "").replace(/\/+$/, "") || "/";
      var dstP = (u.pathname || "/").replace(/\/index\.html$/i, "").replace(/\/+$/, "") || "/";
      if (curP === dstP && u.hash) {
        if (ev && ev.preventDefault) ev.preventDefault();
        if (window.location.hash !== u.hash) {
          window.history.pushState(null, "", u.pathname + u.search + u.hash);
        }
        window.gatAutoExpandHashDossier(u.hash);
        return false;
      }
    } catch (e) {}
    return true;
  };

  window.renderUnifiedHamburgerDrawer = function() {
    const leftHandle = document.getElementById("left-edge-handle");
    if (leftHandle) leftHandle.style.setProperty("display", "none", "important");
    const leftDr = document.getElementById("left-drawer");
    if (leftDr) leftDr.style.setProperty("display", "none", "important");

    let appDr = document.getElementById("app-drawer");
    if (!appDr) {
      appDr = document.createElement("div");
      appDr.id = "app-drawer"; appDr.setAttribute("data-nosnippet", "");
      appDr.className = "drawer-backdrop";
      appDr.onclick = function(e) { if (e.target === appDr) window.toggleDrawer(false); };
      appDr.innerHTML = '<aside class="drawer-panel"></aside>';
      document.body.appendChild(appDr);
    }
    let panel = appDr.querySelector(".drawer-panel, nav.drawer-panel, aside");
    if (!panel) {
      panel = document.createElement("aside");
      panel.className = "drawer-panel";
      appDr.appendChild(panel);
    }

    const l = curLang();
    const t = SHELL_I18N[l] || SHELL_I18N.en;
    const synced = isUserCloudSynced();
    const rowStyle = "display:flex;align-items:center;gap:9px;width:100%;padding:10px 11px;border:none;border-bottom:1px solid #f1f5f9;background:#ffffff;color:#082548;font-size:0.84rem;font-weight:800;text-align:start;cursor:pointer;text-decoration:none;line-height:1.34;border-radius:8px;margin-bottom:4px;";

    const accTitles = {
      en: [
        "🛡️ 1. Emergency & Survival Hub",
        "🛠️ 2. Interactive Tools, Forms & Exam Vaults",
        "🧭 3. Statutory Playbooks & Vetted Concierge"
      ],
      he: [
        "🛡️ 1. מרכז חירום והישרדות (אנטישמיות, *6405, מזון ומאוחדת)",
        "🛠️ 2. כלים, 8 טפסים בעברית וסימולטורים (/app/)",
        "🧭 3. מדריכי המסלולים וליווי מומחים"
      ],
      fr: [
        "🛡️ 1. Urgence & Survie (Antisémitisme, *6405, Aide & Meuhedet)",
        "🛠️ 2. Outils Interactifs, 8 Formulaires & Simulateurs",
        "🧭 3. Guides Statutaires & Conciergerie Agréée"
      ],
      es: [
        "🛡️ 1. Emergencia y Supervivencia (Antisemitismo, *6405, Comida y Meuhedet)",
        "🛠️ 2. Herramientas, 8 Formularios en Hebreo y Simuladores",
        "🧭 3. Guías Normativas y Concierge Acreditado"
      ],
      de: [
        "🛡️ 1. Notfall & Überleben (Antisemitismus, *6405, Hilfe & Meuhedet)",
        "🛠️ 2. Interaktive Tools, 8 Hebräische Formulare & Simulatoren",
        "🧭 3. Gesetzes-Playbooks & Geprüfter Concierge"
      ],
      ru: [
        "🛡️ 1. Экстренная Алия и Выживание (*6405, Помощь и Меухедет)",
        "🛠️ 2. Инструменты, 8 бланков МВД и Тренажёры (/app/)",
        "🧭 3. Руководства по трекам и Проверенные эксперты"
      ]
    }[l] || [
      "🛡️ 1. Emergency & Survival Hub",
      "🛠️ 2. Interactive Tools, Forms & Exam Vaults",
      "🧭 3. Statutory Playbooks & Vetted Concierge"
    ];

    const emergUrl = ({
      en: "/emergency-aliyah-go-bag-shinui-maamad/",
      he: "/he/aliyat-cherum-tik-mismachim-shinui-maamad/",
      fr: "/fr/aliyah-urgence-dossier-apostille-shinui-maamad/",
      es: "/es/aliya-emergencia-carpeta-apostilla-shinui-maamad/",
      de: "/de/notfall-alija-apostille-dokumente-shinui-maamad/",
      ru: "/ru/ekstrennaya-repatriaciya-dokumenty-shinuj-maamad/"
    })[l] || "/emergency-aliyah-go-bag-shinui-maamad/";

    const survUrl = ({
      en: "/tourist-visa-israel-remote-work-housing-giyur/",
      he: "/he/ashrat-tayar-avoda-merachok-megurim-bituach-refui/",
      fr: "/fr/visa-touriste-israel-teletravail-logement-assurance-sante/",
      es: "/es/visa-turista-israel-trabajo-remoto-alojamiento-seguro-medico/",
      de: "/de/touristenvisum-israel-fernstudium-wohnung-krankenversicherung/",
      ru: "/ru/turisticheskaya-viza-izrail-udalennaya-rabota-zhile-strahovka/"
    })[l] || "/tourist-visa-israel-remote-work-housing-giyur/";

    panel.innerHTML =
      '<div>' +
        '<div class="drawer-brand-center" style="margin:0 0 10px 0;padding:4px 10px 12px 10px;border-bottom:1.5px solid #e2e8f0;text-align:center;display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="font-size:1.22rem;font-weight:900;color:#082548;direction:ltr;">Giyur<span style="color:#03A9F4;">Aliyah</span>Track</div>' +
          '<button type="button" onclick="window.toggleDrawer(false)" style="background:#f1f5f9;color:#082548;border:none;width:30px;height:30px;border-radius:8px;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +

        // Top 3 Action Pills: Profile & Docs Vault, Sync Devices, All 23 Services & Pricing
        '<div style="display:flex;flex-direction:column;gap:7px;margin-bottom:12px;">' +
          '<button type="button" onclick="window.openGatProfileModal(event)" style="width:100%;background:#082548;color:#ffffff;border:2px solid #03A9F4;border-radius:11px;padding:10px 12px;font-size:0.84rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">' +
            '<span>' + t.hamProfile + '</span>' +
            '<span style="font-size:0.75rem;">' + (synced ? '🟢' : '🟠') + ' →</span>' +
          '</button>' +
          '<button type="button" onclick="window.toggleDrawer(false); if(typeof window.openDeviceSyncModal===\'function\') window.openDeviceSyncModal();" style="width:100%;background:linear-gradient(135deg,#0284c7 0%,#03A9F4 100%);color:#ffffff;border:none;border-radius:11px;padding:10px 12px;font-size:0.83rem;font-weight:900;cursor:pointer;text-align:start;">' +
            '<span>' + t.hamSync + '</span>' +
          '</button>' +
          '<a href="' + (l === "en" ? "/pricing/" : ("/" + l + "/pricing/")) + '" style="display:flex;align-items:center;justify-content:space-between;width:100%;background:#f0f9ff;color:#082548;border:1.5px solid #38bdf8;border-radius:11px;padding:9px 12px;font-size:0.83rem;font-weight:900;text-decoration:none;">' +
            '<span>' + t.hamPricing + '</span><span>→</span>' +
          '</a>' +
        '</div>' +

        // ACCORDION 1: 🛡️ Emergency & Survival Hub (Each item anchored to its own collapsible section!)
        '<details open style="margin-bottom:10px;background:#fff1f2 !important;border:2px solid #e11d48 !important;border-radius:12px;padding:9px 11px;">' +
          '<summary style="cursor:pointer;font-size:0.85rem;font-weight:900;color:#9f1239 !important;-webkit-text-fill-color:#9f1239 !important;line-height:1.35;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            '<span>' + accTitles[0] + '</span><span>▾</span>' +
          '</summary>' +
          '<div style="margin-top:9px;display:flex;flex-direction:column;gap:6px;">' +
            '<a href="' + emergUrl + '" onclick="return window.gatFollowDrawerLink(event, this.href);" style="display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:9px;background:#ffffff;border:1.5px solid #f43f5e;color:#9f1239 !important;-webkit-text-fill-color:#9f1239 !important;font-size:0.79rem;font-weight:900;text-decoration:none;line-height:1.34;">' +
              '<span>🚨</span><span>' + (l === "he" ? "עליית חירום מחו״ל (אנטישמיות מסוכנת — תיק מסמכים וטופס אש/456)" : "Emergency Aliyah from Outside Israel (Dangerous Antisemitism Go-Bag & Ash/456)") + '</span>' +
            '</a>' +
            '<a href="' + survUrl + '#surv-legal-aid-6405" onclick="return window.gatFollowDrawerLink(event, this.href);" style="display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:9px;background:#ffffff;border:1.5px solid #0284c7;color:#082548 !important;-webkit-text-fill-color:#082548 !important;font-size:0.79rem;font-weight:800;text-decoration:none;line-height:1.34;">' +
              '<span>⚖️</span><span>' + (l === "he" ? "עורך דין חינם מהמדינה *6405 (הסיוע המשפטי — שבות וביטוח לאומי)" : "Free *6405 State Lawyers (Ministry of Justice Legal Aid)") + '</span>' +
            '</a>' +
            '<a href="' + survUrl + '#surv-food-formula" onclick="return window.gatFollowDrawerLink(event, this.href);" style="display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:9px;background:#ffffff;border:1.5px solid #059669;color:#082548 !important;-webkit-text-fill-color:#082548 !important;font-size:0.79rem;font-weight:800;text-decoration:none;line-height:1.34;">' +
              '<span>🍼</span><span>' + (l === "he" ? "תמ״ל לתינוקות וסלי מזון (2HELP בנק תמ״ל ופתחון לב *5068)" : "Food & Baby Formula (2HELP Formula Bank & Pitchon Lev *5068)") + '</span>' +
            '</a>' +
            '<a href="' + survUrl + '#surv-milgam-rent" onclick="return window.gatFollowDrawerLink(event, this.href);" style="display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:9px;background:#ffffff;border:1.5px solid #d97706;color:#082548 !important;-webkit-text-fill-color:#082548 !important;font-size:0.79rem;font-weight:800;text-decoration:none;line-height:1.34;">' +
              '<span>🏠</span><span>' + (l === "he" ? "מגן סיוע בשכר דירה מלג״ם וקצבת נכות בביטוח לאומי" : "Milgam Rent Subsidy Shield & Bituach Leumi Disability Protection") + '</span>' +
            '</a>' +
            '<a href="' + survUrl + '#surv-meuhedet-doctors" onclick="return window.gatFollowDrawerLink(event, this.href);" style="display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:9px;background:#ffffff;border:1.5px solid #0284c7;color:#082548 !important;-webkit-text-fill-color:#082548 !important;font-size:0.79rem;font-weight:800;text-decoration:none;line-height:1.34;">' +
              '<span>🏥</span><span>' + (l === "he" ? "רופא לתיירים ומעקב הריון ללא ת״ז (מאוחדת *3833)" : "Meuhedet *3833 Tourist Doctors & Pregnancy Care (No Teudat Zehut)") + '</span>' +
            '</a>' +
          '</div>' +
        '</details>' +

        // ACCORDION 2: 🛠️ Interactive Command Center (/app/)
        '<details style="margin-bottom:10px;background:#f0f9ff !important;border:2px solid #0284c7 !important;border-radius:12px;padding:9px 11px;">' +
          '<summary style="cursor:pointer;font-size:0.85rem;font-weight:900;color:#082548 !important;-webkit-text-fill-color:#082548 !important;line-height:1.35;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            '<span>' + accTitles[1] + '</span><span>▾</span>' +
          '</summary>' +
          '<div class="drawer-list" style="margin-top:9px;display:flex;flex-direction:column;gap:4px;">' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'mod\', \'hebrew-engine\')">' + t.hamForms + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'mod\', \'beit-din-150\')">' + t.hamBd + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'mod\', \'couples-sync\')">' + t.hamCouples + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'mod\', \'songs-prayers\')">' + t.hamSongs + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'mod\', \'rabbi-letters\')">' + t.hamLetters + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'tab\', 4)">' + t.hamTracker + '</button>' +
          '</div>' +
        '</details>' +

        // ACCORDION 3: 🧭 Core Track Playbooks & Vetted Concierge
        '<details style="margin-bottom:10px;background:#f8fafc !important;border:2px solid #059669 !important;border-radius:12px;padding:9px 11px;">' +
          '<summary style="cursor:pointer;font-size:0.85rem;font-weight:900;color:#082548 !important;-webkit-text-fill-color:#082548 !important;line-height:1.35;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            '<span>' + accTitles[2] + '</span><span>▾</span>' +
          '</summary>' +
          '<div class="drawer-list" style="margin-top:9px;display:flex;flex-direction:column;gap:4px;">' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'tab\', 0)">' + t.hamHome + '</button>' +
            '<a href="' + (l === "en" ? "/concierge-booking/" : ("/" + l + "/concierge-booking/")) + '" style="' + rowStyle + '">' + t.hamVetted + '</a>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'term\', \'five_docs\')">' + t.hamFiveDocs + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'term\', \'vaadat_charigim\')">' + t.hamVc + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'term\', \'fx_shield\')">' + t.hamFx + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'term\', \'bridge_health\')">' + t.hamHealth + '</button>' +
            '<button type="button" style="' + rowStyle + '" onclick="window.gatNavAction(\'tab\', 3)">' + t.hamAbout + '</button>' +
          '</div>' +
        '</details>' +
      '</div>' +

      '<div style="margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;display:flex;flex-direction:column;gap:7px;">' +
        '<button type="button" onclick="window.toggleDrawer(false); if(typeof window.shareExactCurrentPage===\'function\') window.shareExactCurrentPage(event);" style="width:100%;background:#e0f2fe;color:#0284c7;border:1.5px solid #38bdf8;padding:11px;border-radius:11px;font-size:0.84rem;font-weight:900;cursor:pointer;">🔗 ' + (t.hamShare || t.shareTitle || ({en:"Share This Exact Page",he:"שתפו עמוד זה בדיוק",fr:"Partager cette page exacte",es:"Compartir esta página exacta",de:"Genau diese Seite teilen",ru:"Поделиться этой страницей"})[l] || "Share This Exact Page") + '</button>' +
        '<button type="button" class="btn-install-navy" onclick="window.gatTriggerInstallApp(event)">' + t.hamInstall + '</button>' +
      '</div>';
  };

  window.toggleDrawer = function(forceOpen) {
    window.renderUnifiedHamburgerDrawer();
    const drw = document.getElementById("app-drawer");
    if (!drw) return false;
    const next = typeof forceOpen === "boolean" ? forceOpen : !drw.classList.contains("open");
    drw.classList.toggle("open", next);
    return false;
  };
  window.toggleLeftDrawer = window.toggleDrawer;

  // ==========================================================================
  // UNIFIED 5-TAB BOTTOM NAVIGATION BAR ACROSS /APP/, /PRICING/, /CONCIERGE-BOOKING/
  // ==========================================================================
  function ensureUniversalBottomNav() {
    const l = curLang();
    const t = SHELL_I18N[l] || SHELL_I18N.en;
    let bNav = document.querySelector("nav.bottom-nav");

    if (!document.getElementById("gat-universal-bottom-nav-css")) {
      const st = document.createElement("style");
      st.id = "gat-universal-bottom-nav-css";
      st.textContent = `
        #left-edge-handle, #left-drawer { display: none !important; }
        nav.bottom-nav,
        .bottom-nav,
        nav.gat-injected-bottom-nav {
          position: fixed !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100% !important;
          height: calc(68px + env(safe-area-inset-bottom, 0px)) !important;
          padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px)) !important;
          background: #082548 !important;
          background-color: #082548 !important;
          border-top: 1px solid rgba(255, 255, 255, 0.14) !important;
          display: flex !important;
          justify-content: space-around !important;
          align-items: center !important;
          z-index: 9500 !important;
          box-shadow: 0 -6px 24px rgba(4, 18, 38, 0.45), 0 80px 0 80px #082548 !important;
          transform: translate3d(0, 0, 0) !important;
          -webkit-transform: translate3d(0, 0, 0) !important;
        }
        nav.bottom-nav .nav-tab,
        .bottom-nav .nav-tab,
        nav.gat-injected-bottom-nav .nav-tab {
          flex: 1 !important;
          background: transparent !important;
          border: none !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 4px !important;
          padding: 4px 2px !important;
          color: rgba(255, 255, 255, 0.72) !important;
          font-size: 0.71rem !important;
          font-weight: 700 !important;
          cursor: pointer !important;
        }
        nav.bottom-nav .nav-tab.active,
        .bottom-nav .nav-tab.active,
        nav.gat-injected-bottom-nav .nav-tab.active {
          color: #38bdf8 !important;
          font-weight: 800 !important;
        }
        nav.bottom-nav .nt-pill,
        .bottom-nav .nt-pill,
        nav.gat-injected-bottom-nav .nt-pill {
          width: 56px !important;
          height: 34px !important;
          border-radius: 12px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: transparent !important;
        }
        nav.bottom-nav .nav-tab.active .nt-pill,
        .bottom-nav .nav-tab.active .nt-pill,
        nav.gat-injected-bottom-nav .nav-tab.active .nt-pill {
          background: #ffffff !important;
          background-color: #ffffff !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25) !important;
        }
        nav.bottom-nav .nt-pill svg,
        .bottom-nav .nt-pill svg,
        nav.gat-injected-bottom-nav .nt-pill svg {
          width: 20px !important;
          height: 20px !important;
          fill: rgba(255, 255, 255, 0.78) !important;
        }
        nav.bottom-nav .nav-tab.active .nt-pill svg,
        .bottom-nav .nav-tab.active .nt-pill svg,
        nav.gat-injected-bottom-nav .nav-tab.active .nt-pill svg {
          fill: #0288E8 !important;
        }
        body.gat-has-injected-bottom-nav {
          padding-bottom: calc(82px + env(safe-area-inset-bottom, 0px)) !important;
        }
        body.gat-has-injected-bottom-nav #gat-hd-fab {
          bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
        }
      `;
      document.head.appendChild(st);
    }

    if (!bNav) {
      bNav = document.createElement("nav");
      bNav.className = "bottom-nav gat-injected-bottom-nav";
      bNav.setAttribute("aria-label", "Primary App Navigation");
      document.body.classList.add("gat-has-injected-bottom-nav");
      const p = window.location.pathname;
      const isSavings = p.indexOf("/pricing") === 0;
      const isRabbi = p.indexOf("/concierge") === 0;
      const isApp = p.indexOf("/app") === 0;

      bNav.innerHTML =
        '<button type="button" class="nav-tab" onclick="window.gatNavAction(\'tab\', 0)">' +
          '<div class="nt-pill"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#fff"/></svg></div>' +
          '<span class="nt-label" data-gat-bnav="0">' + t.nav0 + '</span>' +
        '</button>' +
        '<button type="button" class="nav-tab" onclick="window.gatNavAction(\'tab\', 1)">' +
          '<div class="nt-pill"><svg viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="2"/><rect x="2" y="6" width="3" height="12" rx="1"/><rect x="19" y="6" width="3" height="12" rx="1"/></svg></div>' +
          '<span class="nt-label" data-gat-bnav="1">' + t.nav1 + '</span>' +
        '</button>' +
        '<button type="button" class="nav-tab' + (isSavings ? ' active' : '') + '" onclick="if(window.location.pathname.indexOf(\'/pricing\')!==-1){window.scrollTo({top:0,behavior:\'smooth\'});}else{window.gatNavAction(\'tab\', 2);}">' +
          '<div class="nt-pill"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg></div>' +
          '<span class="nt-label" data-gat-bnav="2">' + t.nav2 + '</span>' +
        '</button>' +
        '<button type="button" class="nav-tab' + (isRabbi ? ' active' : '') + '" onclick="window.gatNavAction(\'tab\', 3)">' +
          '<div class="nt-pill"><svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg></div>' +
          '<span class="nt-label" data-gat-bnav="3">' + t.nav3 + '</span>' +
        '</button>' +
        '<button type="button" class="nav-tab' + (isApp ? ' active' : '') + '" onclick="window.gatNavAction(\'tab\', 4)">' +
          '<div class="nt-pill"><svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 5.5l1.4 2.4h2.8l-1.4 2.4 1.4 2.4h-2.8L12 18.1l-1.4-2.4H7.8l1.4-2.4-1.4-2.4h2.8L12 8.5z"/></svg></div>' +
          '<span class="nt-label" data-gat-bnav="4">' + t.nav4 + '</span>' +
        '</button>';
      document.body.appendChild(bNav);
    } else {
      [0, 1, 2, 3, 4].forEach(function(idx) {
        const sp = bNav.querySelector('[data-gat-bnav="' + idx + '"]');
        if (sp) sp.textContent = t["nav" + idx];
      });
    }
  }

  function handleUrlQueryDeepLinks() {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabP = params.get("tab");
      const termP = params.get("term");
      const obsP = params.get("obs");
      if (tabP !== null) {
        var tNum = Number(tabP) || 0;
        // Strip ?tab= from URL immediately so repeat bootUnifiedShell timers (350ms/1200ms) don't re-trigger
        try {
          params.delete("tab");
          var cleanQs = params.toString();
          window.history.replaceState({}, document.title, window.location.pathname + (cleanQs ? "?" + cleanQs : "") + (window.location.hash || ""));
        } catch (e) {}
        setTimeout(function() {
          if (tNum === 4) {
            if (typeof window.isGatOnboardingComplete === "function" && !window.isGatOnboardingComplete()) {
              if (typeof window.showGatTrackerGatePopup === "function") window.showGatTrackerGatePopup();
            } else if (typeof window.gatForceOpenSmartTrackerNow === "function") {
              window.gatForceOpenSmartTrackerNow();
            }
          } else if (typeof window.gatOpenTab === "function") {
            window.gatOpenTab(tNum);
          } else if (typeof window.switchTab === "function") {
            window.switchTab(tNum);
          }
        }, 120);
      }
      if (termP && typeof window.openTerm === "function") {
        setTimeout(function() { window.openTerm(termP); }, 180);
      }
      if (obsP !== null && typeof window.openObstacle === "function") {
        setTimeout(function() { window.openObstacle(Number(obsP) || 0); }, 180);
      }
    } catch (e) {}
  }

  function bootUnifiedShell() {
    ensureTopAppbarProfileBtn();
    window.renderUnifiedHamburgerDrawer();
    ensureUniversalBottomNav();
    handleUrlQueryDeepLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootUnifiedShell);
  } else {
    bootUnifiedShell();
  }
  setTimeout(bootUnifiedShell, 350);
  setTimeout(bootUnifiedShell, 1200);
})();


// ============================================================================
// SMART 22-INTENT PRE-AI SITE NAVIGATOR, AUTO-ROUTER & "CRY FOR HELP" CATCHER
} catch (_gatBlkErr_17) {
  console.error('[GAT Block 17 Runtime Boundary Caught Error]:', _gatBlkErr_17);
}


/* ==================== [GAT ISOLATED BLOCK 18 (L5377..L6319)] ==================== */
try {
// ============================================================================
(function initSmartPreAiNavigatorAndCryCatcher() {
  function getLangCode() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].includes(pathLang)) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  function getApiEndpoint() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  // 1. Remove direct WhatsApp icon from Helpdesk header so users go through Pre-AI first
  function hideDirectWaHeaderBtn() {
    const waLink = document.getElementById("gat-hd-wa");
    if (waLink) waLink.style.setProperty("display", "none", "important");
  }
  setInterval(hideDirectWaHeaderBtn, 800);

  // 2. Universal Cross-Page & Same-Page Navigator (Popups, Tabs, Forms, Modules, Pages)
  window.gatExecuteSmartNav = function(targetSpec, shouldMinimizeDrawer) {
    if (!targetSpec) return;
    const parts = String(targetSpec).split("|");
    const kind = (parts[0] || "").trim();
    const arg = (parts[1] || "").trim();
    const l = getLangCode();
    const homeBase = l === "en" ? "/" : ("/" + l + "/");
    const isOnHomeHub = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
    const isOnAppPage = window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function";

    if (shouldMinimizeDrawer && typeof window.toggleGatHelpdesk === "function") {
      window.toggleGatHelpdesk(false, true);
    }

    if (kind === "obs") {
      if (isOnHomeHub && typeof window.openObstacle === "function") {
        window.openObstacle(Number(arg) || 0);
      } else {
        window.location.href = homeBase + "?obs=" + encodeURIComponent(arg || "0");
      }
      return;
    }
    if (kind === "term") {
      if (isOnHomeHub && typeof window.openTerm === "function") {
        window.openTerm(arg || "go_bag");
      } else {
        window.location.href = homeBase + "?term=" + encodeURIComponent(arg || "go_bag");
      }
      return;
    }
    if (kind === "tab") {
      const tIdx = Number(arg) || 0;
      if (isOnHomeHub && typeof window.switchTab === "function") {
        window.switchTab(tIdx);
      } else {
        window.location.href = homeBase + "?tab=" + tIdx;
      }
      return;
    }
    if (kind === "profile") {
      if (typeof window.openGatProfileModal === "function") {
        window.openGatProfileModal();
      }
      return;
    }
    if (kind === "sync") {
      if (typeof window.openDeviceSyncModal === "function") {
        window.openDeviceSyncModal();
      } else {
        window.location.href = "/app/?sync=1";
      }
      return;
    }
    if (kind === "pricing") {
      const targetUrl = (l === "en" ? "/pricing/" : ("/" + l + "/pricing/")) + (arg ? ("?sku=" + encodeURIComponent(arg) + "&lang=" + l) : ("?lang=" + l));
      if (window.location.pathname.indexOf("/pricing") === 0 && !arg) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.href = targetUrl;
      }
      return;
    }
    if (kind === "concierge") {
      const targetUrl = (l === "en" ? "/concierge-booking/" : ("/" + l + "/concierge-booking/")) + (arg ? ("?sku=" + encodeURIComponent(arg) + "&lang=" + l) : ("?lang=" + l));
      if (window.location.pathname.indexOf("/concierge-booking") === 0 && !arg) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.href = targetUrl;
      }
      return;
    }

    // Otherwise `kind` is an /app/ module (`hebrew-engine`, `beit-din-150`, `couples-sync`, `songs-prayers`, `rabbi-letters`, `vetted-team`)
    let modName = kind;
    if (modName === "beit-din") modName = "beit-din-150";
    if (modName === "couples-sim") modName = "couples-sync";

    if (isOnAppPage) {
      window.openMod(modName);
      if (arg) {
        window.activePibaFormKey = arg;
        setTimeout(function() {
          if (typeof window.selectPibaForm === "function") window.selectPibaForm(arg);
          else if (typeof window.switchActivePibaForm === "function") window.switchActivePibaForm(arg);
          else {
            const btn = document.querySelector('[data-form-key="' + arg + '"], button[onclick*="\'' + arg + '\'"]');
            if (btn && typeof btn.click === "function") btn.click();
          }
        }, 80);
      }
    } else {
      window.location.href = "/app/?module=" + encodeURIComponent(modName) + (arg ? ("&form=" + encodeURIComponent(arg)) : "");
    }
  };

  // Override gatNavigateAndMinimize globally so all [[NAV:mod|form|label]] buttons & welcome cards use gatExecuteSmartNav
  window.gatNavigateAndMinimize = function(modName, formKey, shouldMinimize) {
    window.gatExecuteSmartNav((modName || "hebrew-engine") + "|" + (formKey || ""), shouldMinimize !== false);
  };

  // Check URL on load for ?module= or ?mod= and ?form= on /app/
  setTimeout(function() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const mParam = sp.get("module") || sp.get("mod");
      const fParam = sp.get("form");
      if (window.location.pathname.indexOf("/app") === 0 && mParam && typeof window.openMod === "function") {
        window.openMod(mParam);
        if (fParam) {
          setTimeout(function() {
            if (typeof window.selectPibaForm === "function") window.selectPibaForm(fParam);
            else {
              const btn = document.querySelector('[data-form-key="' + fParam + '"], button[onclick*="\'' + fParam + '\'"]');
              if (btn && typeof btn.click === "function") btn.click();
            }
          }, 180);
        }
      }
    } catch (e) {}
  }, 250);

  // 3. Complete Catalog of Site Destinations & Localized Labels for Primary + Ranked Backup Links
  const NAV_LABELS = {
    "hebrew-engine|ash6": {
      en: "📄 Open Form Ash/6 Spousal Dossier Engine (6p)",
      he: "📄 פתיחת מנוע טופס אש/6 לבני זוג (6 עמ׳)",
      fr: "📄 Ouvrir le Formulaire Conjoint Ash/6 (6p)",
      es: "📄 Abrir Formulario Cónyuges Ash/6 (6p)",
      de: "📄 Ehepartner-Formular Asch/6 öffnen (6S.)",
      ru: "📄 Открыть генератор анкеты ССТ Аш/6 (6 стр.)"
    },
    "hebrew-engine|ash1": {
      en: "📄 Open Form Ash/1 (Va'adat Charigim Entry Visa)",
      he: "📄 פתיחת טופס אש/1 (ועדת חריגים)",
      fr: "📄 Ouvrir le Formulaire Ash/1 (Va'adat Charigim)",
      es: "📄 Abrir Formulario Ash/1 (Va'adat Jariguim)",
      de: "📄 Formular Asch/1 (Ausnahmeausschuss) öffnen",
      ru: "📄 Открыть анкету Аш/1 (Ваадат Харигим)"
    },
    "hebrew-engine|ash3": {
      en: "📄 Open Form Ash/3 (Visa Extension / A/2 Student)",
      he: "📄 פתיחת טופס אש/3 (הארכת אשרה / א/2)",
      fr: "📄 Ouvrir le Formulaire Ash/3 (Prolongation Visa)",
      es: "📄 Abrir Formulario Ash/3 (Prórroga de Visa)",
      de: "📄 Formular Asch/3 (Visumverlängerung) öffnen",
      ru: "📄 Открыть анкету Аш/3 (Продление визы)"
    },
    "hebrew-engine|ash456": {
      en: "📄 Open Form Ash/456 (In-Israel Aliyah / Shinui Ma'amad)",
      he: "📄 פתיחת טופס אש/456 (עלייה מתוך ישראל)",
      fr: "📄 Ouvrir le Formulaire Ash/456 (Aliyah en Israël)",
      es: "📄 Abrir Formulario Ash/456 (Aliyá en Israel)",
      de: "📄 Formular Asch/456 (In-Israel-Alija) öffnen",
      ru: "📄 Открыть анкету Аш/456 (Репатриация в Израиле)"
    },
    "hebrew-engine|mr14a": {
      en: "🪪 Open Form MR/14a (First Teudat Zehut & Sefach)",
      he: "🪪 פתיחת טופס מר/14א׳ (תעודת זהות ראשונה וספח)",
      fr: "🪪 Ouvrir le Formulaire MR/14a (Première Teudat Zehut)",
      es: "🪪 Abrir Formulario MR/14a (Primera Teudat Zehut)",
      de: "🪪 Formular MR/14a (Erste Teudat Zehut) öffnen",
      ru: "🪪 Открыть анкету МР/14а (Первый Теудат Зеут)"
    },
    "hebrew-engine|nespach_alef": {
      en: "⚖️ Open Nespach Alef (13-Clause Partner Affidavit)",
      he: "⚖️ פתיחת תצהיר נספח א׳ לבני זוג",
      fr: "⚖️ Ouvrir Nespach Alef (Affidavit 13 Clauses)",
      es: "⚖️ Abrir Nespach Alef (Declaración 13 Cláusulas)",
      de: "⚖️ Nespach Alef (13-Klausel-Affidavit) öffnen",
      ru: "⚖️ Открыть Неспах Алеф (Декларация партнёров)"
    },
    "hebrew-engine|sec_cv": {
      en: "🛡️ Open 11-Page Nativ / Security CV Auto-Filler",
      he: "🛡️ פתיחת שאלון קורות חיים (11 עמ׳)",
      fr: "🛡️ Ouvrir le CV de Sécurité Nativ (11 pages)",
      es: "🛡️ Abrir CV de Seguridad Nativ (11 páginas)",
      de: "🛡️ Sicherheits-Lebenslauf (11 Seiten) öffnen",
      ru: "🛡️ Открыть анкету безопасности Натив (11 стр.)"
    },
    "beit-din-150|": {
      en: "🕍 Open 700 Beit Din Tribunal Flashcards & Simulator",
      he: "🕍 פתיחת סימולטור 700 שאלות בית הדין",
      fr: "🕍 Ouvrir les 700 Cartes d'Examen Beit Din",
      es: "🕍 Abrir las 700 Tarjetas del Tribunal Beit Din",
      de: "🕍 700 Beit-Din-Prüfungskarten öffnen",
      ru: "🕍 Открыть 700 карточек экзамена Бейт-Дина"
    },
    "couples-sync|": {
      en: "📱 Open 300-Question 2-Phone Couples Interrogation Sync",
      he: "📱 פתיחת סימולטור 300 שאלות שימוע זוגי ב-2 טלפונים",
      fr: "📱 Ouvrir les 300 Questions Couples (Sync 2 Téléphones)",
      es: "📱 Abrir 300 Preguntas de Pareja (Sync 2 Teléfonos)",
      de: "📱 300 Paar-Fragen (2-Handy-Sync) öffnen",
      ru: "📱 Открыть 300 вопросов СТУПРО (2 телефона)"
    },
    "songs-prayers|": {
      en: "🎵 Open 56 Shabbat Songs, Prayers & Brachot Karaoke",
      he: "🎵 פתיחת 56 שירי שבת, תפילות וברכות",
      fr: "🎵 Ouvrir les 56 Chants de Chabbat & Prières",
      es: "🎵 Abrir 56 Canciones de Shabat y Rezos",
      de: "🎵 56 Schabbat-Lieder & Gebete öffnen",
      ru: "🎵 Открыть 56 субботних песен и молитв"
    },
    "rabbi-letters|": {
      en: "✍️ Open Activity Logger & Rabbi Reference Letter Builder",
      he: "✍️ פתיחת יומן פעילות ומחולל מכתבי המלצה מרב",
      fr: "✍️ Ouvrir le Journal d'Activités & Lettres du Rabbin",
      es: "✍️ Abrir Registro de Actividades y Cartas Rabínicas",
      de: "✍️ Aktivitäts-Logger & Rabbiner-Empfehlungen öffnen",
      ru: "✍️ Открыть дневник общины и письма от раввина"
    },
    "profile|vault": {
      en: "📂 Open My Profile & Uploaded Documents Vault",
      he: "📂 פתיחת הפרופיל שלי וכספת המסמכים שהועלו",
      fr: "📂 Ouvrir Mon Profil & Coffre de Documents",
      es: "📂 Abrir Mi Perfil y Bóveda de Documentos",
      de: "📂 Mein Profil & Dokumenten-Tresor öffnen",
      ru: "📂 Открыть мой профиль и сейф документов"
    },
    "sync|modal": {
      en: "📲 Open Device Sync, Pass Code & Account Recovery",
      he: "📲 פתיחת סנכרון מכשירים ושחזור קוד גישה",
      fr: "📲 Ouvrir Synchronisation & Récupération de Code",
      es: "📲 Abrir Sincronización y Recuperación de Código",
      de: "📲 Geräte-Sync & Pass-Code-Wiederherstellung öffnen",
      ru: "📲 Открыть синхронизацию устройств и код доступа"
    },
    "concierge|": {
      en: "🤝 Open Vetted Notary, Rabbi, Kallah & Lawyer Desk ($0 Quote)",
      he: "🤝 פתיחת מוקד נוטריון, רב מלווה, מדריכת כלה ועו״ד",
      fr: "🤝 Ouvrir Conciergerie Notaire, Rabbin, Kallah & Avocat",
      es: "🤝 Abrir Conserjería Notario, Rabino, Kalá y Abogado",
      de: "🤝 Notar-, Rabbiner-, Kallah- & Anwalts-Desk öffnen",
      ru: "🤝 Открыть запись к нотариусу, раввину, калле и адвокату"
    },
    "pricing|": {
      en: "💎 View All 23 Digital Passes & Concierge Pricing",
      he: "💎 צפייה בכל 23 המסלולים והמחירים",
      fr: "💎 Voir les 23 Pass Numériques & Tarifs",
      es: "💎 Ver los 23 Pases Digitales y Precios",
      de: "💎 Alle 23 Digital-Pässe & Preise ansehen",
      ru: "💎 Посмотреть все 23 тарифа и услуги"
    },
    "obs|0": {
      en: "📖 Guide: Private Beit Din (Gush Etzion / Bnei Brak) Trap",
      he: "📖 מדריך: מלכודת גיור פרטי (גוש עציון / בני ברק)",
      fr: "📖 Guide : Le Piège des Beit Din Privés (Gush Etzion)",
      es: "📖 Guía: La Trampa del Beit Din Privado (Gush Etzion)",
      de: "📖 Leitfaden: Privat-Beit-Din-Falle (Gush Etzion)",
      ru: "📖 Гид: Ловушка частных Бейт-Динов (Гуш-Эцион)"
    },
    "obs|1": {
      en: "📖 Guide: The 5 Mandatory Apostilled Docs & 180-Day Clock",
      he: "📖 מדריך: 5 מסמכי האפוסטיל ושעון 180 הימים",
      fr: "📖 Guide : Les 5 Actes Apostillés & Horloge de 180 Jours",
      es: "📖 Guía: Los 5 Documentos Apostillados y Reloj de 180 Días",
      de: "📖 Leitfaden: Die 5 Apostille-Dokumente & 180-Tage-Frist",
      ru: "📖 Гид: 5 документов с апостилем и часы 180 дней"
    },
    "obs|2": {
      en: "📖 Guide: Post-Mikvah 9-Month Community Rule & Ishur Giyur",
      he: "📖 מדריך: כלל 9 חודשי קהילה ואישור גיור ברבנות",
      fr: "📖 Guide : Règle des 9 Mois post-Mikvé & Ishur Giyur",
      es: "📖 Guía: Regla de 9 Meses tras la Mikve e Ishur Giyur",
      de: "📖 Leitfaden: 9-Monate-Gemeinderegel & Ishur Giyur",
      ru: "📖 Гид: Правило 9 месяцев после миквы и Ишур Гиюр"
    },
    "obs|3": {
      en: "📖 Guide: Passing Va'adat Charigim Before Your 90-Day Visa Ends",
      he: "📖 מדריך: מעבר ועדת חריגים לפני תום 90 ימי אשרת תייר",
      fr: "📖 Guide : Réussir la Va'adat Charigim avant 90 Jours",
      es: "📖 Guía: Aprobar Va'adat Jariguim antes de 90 Días",
      de: "📖 Leitfaden: Va'adat Charigim vor 90 Tagen bestehen",
      ru: "📖 Гид: Прохождение Ваадат Харигим до истечения 90 дней"
    },
    "obs|4": {
      en: "📖 Guide: Snap & Decode Any Hebrew Clerk Deficiency Sheet",
      he: "📖 מדריך: פענוח דרישת מסמכים של פקיד משרד הפנים",
      fr: "📖 Guide : Décoder Toute Lettre Hébraïque du Guichet",
      es: "📖 Guía: Decodificar Cualquier Carta Hebrea del Funcionario",
      de: "📖 Leitfaden: Jedes hebräische Sachbearbeiter-Schreiben dekodieren",
      ru: "📖 Гид: Расшифровка любого письма чиновника МВД"
    },
    "obs|5": {
      en: "📖 Guide: Why BOTH Partners Must Study (Rabbi & Madrichat Kallah)",
      he: "📖 מדריך: חובת לימוד לשני בני הזוג (רב מלווה ומדריכת כלה)",
      fr: "📖 Guide : Pourquoi les DEUX Conjoints Doivent Étudier",
      es: "📖 Guía: Por Qué AMBOS Miembros de la Pareja Deben Estudiar",
      de: "📖 Leitfaden: Warum BEIDE Partner lernen müssen",
      ru: "📖 Гид: Почему учиться обязаны ОБА партнёра"
    },
    "obs|6": {
      en: "📖 Guide: How Misrad HaPanim's Separated-Room Interview Works",
      he: "📖 מדריך: כיצד עובד השימוע הזוגי הנפרד במשרד הפנים",
      fr: "📖 Guide : L'Interrogatoire Séparé des Couples au Misrad HaPanim",
      es: "📖 Guía: Cómo Funciona el Interrogatorio en Salas Separadas",
      de: "📖 Leitfaden: Das getrennte Paar-Interview im Misrad HaPanim",
      ru: "📖 Гид: Как проходит перекрёстный допрос в разных кабинетах"
    },
    "obs|7": {
      en: "📖 Guide: Applying With an Old Arrest / Criminal Record Rehab",
      he: "📖 מדריך: הגשת בקשה עם רישום פלילי ישן / שיקום",
      fr: "📖 Guide : Dossier de Réhabilitation (Casier / Antécédents)",
      es: "📖 Guía: Dossier de Rehabilitación (Antecedentes Penales)",
      de: "📖 Leitfaden: Rehabilitations-Dossier bei Vorstrafen",
      ru: "📖 Гид: Досье реабилитации при наличии старой судимости"
    },
    "obs|8": {
      en: "📖 Guide: Tourist Financial & Housing Survival (Legal Remote Work)",
      he: "📖 מדריך: הישרדות כלכלית ומגורים כתייר (עבודה מרחוק כחוק)",
      fr: "📖 Guide : Survie Financière & Logement sous Visa Touriste",
      es: "📖 Guía: Supervivencia Financiera y Vivienda como Turista",
      de: "📖 Leitfaden: Finanz- & Wohn-Survival mit Touristenvisum",
      ru: "📖 Гид: Финансовое выживание и жильё по турвизе B/2"
    },
    "term|go_bag": {
      en: "🚨 Guide: 7-Day Pre-Flight Go-Bag & Emergency Aliyah Checklist",
      he: "🚨 מדריך: תיק מסמכי חירום לטיסה (Go-Bag) ועלייה מהירה",
      fr: "🚨 Guide : Sac d'Urgence Pré-Vol (Go-Bag) & Aliyah",
      es: "🚨 Guía: Maleta de Emergencia Pre-Vuelo (Go-Bag) y Aliyá",
      de: "🚨 Leitfaden: Pre-Flight Go-Bag & Notfall-Alija",
      ru: "🚨 Гид: Тревожная папка Go-Bag перед вылетом"
    },
    "term|five_docs": {
      en: "✈️ Guide: 5 Apostilled Docs, 180d Clock & 24-Mo Sal Klita Rule",
      he: "✈️ מדריך: 5 מסמכי האפוסטיל וכלל 24 חודשי סל קליטה",
      fr: "✈️ Guide : Les 5 Actes Apostillés & Règle Sal Klita 24 Mois",
      es: "✈️ Guía: 5 Documentos Apostillados y Regla Sal Klita 24 Meses",
      de: "✈️ Leitfaden: 5 Apostille-Urkunden & 24-Monate-Sal-Klita-Regel",
      ru: "✈️ Гид: 5 документов с апостилем и правило 24 мес. Саль Клита"
    },
    "term|spousal_deep_dive": {
      en: "💍 Guide: Nohal 5.2.0008 / 5.2.0009 5-Year Graduated Spousal Playbook",
      he: "💍 מדריך: נוהל 5.2.0008 / 5.2.0009 — ההליך המדורג לבני זוג",
      fr: "💍 Guide : Procédure Graduée Conjoints Nohal 5.2.0008 / 5.2.0009",
      es: "💍 Guía: Procedimiento Gradual de Parejas Nohal 5.2.0008 / 5.2.0009",
      de: "💍 Leitfaden: Stufenverfahren für Paare Nohal 5.2.0008 / 5.2.0009",
      ru: "💍 Гид: Полный план СТУПРО (Ноаль 5.2.0008 / 5.2.0009)"
    },
    "term|newborn_sefach": {
      en: "👶 Guide: Newborn Baby Teudat Zehut Sefach & 300-Day DNA Rule",
      he: "👶 מדריך: רישום יילוד בספח תעודת הזהות וכלל 300 הימים",
      fr: "👶 Guide : Inscrire Votre Bébé sur le Sefach & Règle des 300 Jours",
      es: "👶 Guía: Inscribir a su Bebé en el Sefach y Regla de 300 Días",
      de: "👶 Leitfaden: Neugeborenes im TZ-Sefach & 300-Tage-Regel",
      ru: "👶 Гид: Внесение новорождённого в Сефах ТЗ и правило 300 дней"
    },
    "term|fx_shield": {
      en: "💸 Guide: Pay Israeli Landlords in ₪ & Save ~2.5% Without a TZ",
      he: "💸 מדריך: תשלום שכר דירה ב-₪ וחיסכון 2.5% בהעברת מט״ח ללא ת״ז",
      fr: "💸 Guide : Payer Votre Loyer en ₪ & Économiser ~2,5% Sans TZ",
      es: "💸 Guía: Pagar Alquiler en ₪ y Ahorrar ~2.5% Sin TZ",
      de: "💸 Leitfaden: Miete in ₪ zahlen & ~2,5% sparen ohne TZ",
      ru: "💸 Гид: Оплата аренды в ₪ и экономия ~2.5% без Теудат Зеута"
    },
    "term|bridge_health": {
      en: "🏥 Guide: 60–90 Day Tourist-to-Oleh Medical Insurance Bridge",
      he: "🏥 מדריך: ביטוח בריאות גישור ל-60–90 יום (מכבי / כללית)",
      fr: "🏥 Guide : Assurance Santé Pont 60–90 Jours (Maccabi / Clalit)",
      es: "🏥 Guía: Seguro Médico Puente de 60–90 Días (Maccabi / Clalit)",
      de: "🏥 Leitfaden: 60–90 Tage Überbrückungs-Krankenversicherung",
      ru: "🏥 Гид: Мостовая медстраховка на 60–90 дней (Маккаби / Клалит)"
    },
    "term|dahan_truth": {
      en: "⚖️ Guide: Non-Orthodox 'Dahan Ruling' vs. Chief Rabbinate Marriage",
      he: "⚖️ מדריך: פסק דין דהן מול הכרה לנישואין ברבנות הראשית",
      fr: "⚖️ Guide : Arrêt Dahan vs. Mariage au Grand Rabbinat",
      es: "⚖️ Guía: Fallo Dahan vs. Matrimonio en el Gran Rabinato",
      de: "⚖️ Leitfaden: Dahan-Urteil vs. Hochzeit über das Oberrabbinat",
      ru: "⚖️ Гид: Решение Дахан против брака в Главном раввинате"
    },
    "term|overseas_giyur": {
      en: "🌍 Guide: Overseas Conversions (RCA / Consistoire / London) & Ishur Giyur",
      he: "🌍 מדריך: גיור בחו״ל (RCA / קונסיסטואר / לונדון) ואישור גיור",
      fr: "🌍 Guide : Conversions à l'Étranger (Consistoire / RCA) & Ishur Giyur",
      es: "🌍 Guía: Conversiones en el Extranjero (RCA) e Ishur Giyur",
      de: "🌍 Leitfaden: Auslandskonversionen (ORD / RCA) & Ishur Giyur",
      ru: "🌍 Гид: Зарубежный гиюр (RCA / ФЕОР) и Ишур Гиюр"
    },
    "term|community_letters": {
      en: "✍️ Guide: Getting 5–8+ Orthodox Rabbi & Host Family Reference Letters",
      he: "✍️ מדריך: השגת 5–8+ מכתבי המלצה מרב וקהילה אורתודוקסית",
      fr: "✍️ Guide : Obtenir 5 à 8+ Lettres de Recommandation (Rabbin & Famille)",
      es: "✍️ Guía: Conseguir 5–8+ Cartas de Recomendación de Rabino y Familia",
      de: "✍️ Leitfaden: 5–8+ Empfehlungsschreiben von Rabbiner & Gastfamilie",
      ru: "✍️ Гид: Как собрать 5–8+ писем от раввина и принимающих семей"
    }
  };

  function getNavLabel(spec, l) {
    const entry = NAV_LABELS[spec];
    if (!entry) return spec;
    return entry[l] || entry.en;
  }

  // 4. 22-Intent Weighted Knowledge & Routing Matrix
  const INTENTS = [
    {
      id: "vault_upload_docs",
      rx: /(upload|uploaded|my doc|view doc|download doc|where are my doc|sefach|ספח|תעודת זהות|ת"ז|marr?iage cert|תעודת נישואין|birth cert|תעודת לידה|partner.?s? passport|auto.?fill|scan doc|איפה המסמכים|העלאת מסמכים|להוריד מסמך|mes documents|acte de mariage|partidas? de nacimiento|certificado de matrimonio|meine dokumente|heiratsurkunde|мои документы|свидетельство о браке|сефах)/i,
      weight: 10,
      primary: "profile|vault",
      backups: ["hebrew-engine|ash6", "obs|1", "hebrew-engine|mr14a"],
      reply: {
        "en": "📂 **Opening Your Document Vault & Auto-Fill Scanner!**\n\n• **View / Download Uploaded Docs:** Tap your **👤 Profile** icon in the top bar anytime to view, download, or add pages to your uploaded Passports, Israeli TZ + unfolded Sefach (`ספח`), Birth Certificates, and Marriage Certificate.\n• **Multi-Page & Apostille Check:** You can select multiple pages at once (e.g., Marriage Certificate + separate Apostille page, or front TZ + unfolded Sefach) and they auto-populate across all 8 PIBA forms.",
        "he": "📂 **פותח את כספת המסמכים ומנוע המילוי האוטומטי שלך!**\n\n• **צפייה והורדה של מסמכים שהועלו:** דרך אייקון **👤 הפרופיל** בסרגל העליון תוכלו לצפות, להוריד או להוסיף עמודים לדרכונים, ת״ז + ספח פתוח, תעודות לידה ותעודת נישואין.\n• **בדיקת אפוסטיל ומסמכים מרובי עמודים:** ניתן לבחור מספר עמודים יחד והנתונים יוזנו אוטומטית לכל 8 טפסי משרד הפנים.",
        "fr": "📂 **Ouverture de votre coffre-fort de documents et du scanner de remplissage automatique !**\n\n• **Consulter / Télécharger les documents téléversés :** Appuyez sur l'icône **👤 Profil** dans la barre supérieure à tout moment pour consulter, télécharger ou ajouter des pages à vos passeports, TZ israélienne + Sefach déplié (`ספח`), actes de naissance et certificat de mariage téléversés.\n• **Vérification multi-pages et apostille :** Vous pouvez sélectionner plusieurs pages à la fois (par ex. certificat de mariage + page d'apostille séparée, ou recto de la TZ + Sefach déplié) et elles se pré-rempliront automatiquement dans les 8 formulaires de la PIBA.",
        "es": "📂 **¡Abriendo su bóveda de documentos y escáner de autorrelleno!**\n\n• **Ver / Descargar documentos subidos:** Toque el icono de su **👤 Perfil** en la barra superior en cualquier momento para ver, descargar o agregar páginas a sus pasaportes subidos, Teudat Zeut israelí + Sefaj desplegado (`ספח`), certificados de nacimiento y certificado de matrimonio.\n• **Verificación de múltiples páginas y apostilla:** Puede seleccionar varias páginas a la vez (por ejemplo, certificado de matrimonio + página de apostilla separada, o anverso del TZ + Sefaj desplegado) y se autorellenarán en los 8 formularios de PIBA.",
        "de": "📂 **Ihr Dokumententresor & Auto-Fill-Scanner werden geöffnet!**\n\n• **Hochgeladene Dokumente ansehen / herunterladen:** Tippen Sie jederzeit oben in der Leiste auf Ihr **👤 Profil**-Symbol, um Ihre hochgeladenen Reisepässe, israelische TZ + entfalteten Sefach (`ספח`), Geburtsurkunden und Heiratsurkunde anzusehen, herunterzuladen oder Seiten hinzuzufügen.\n• **Mehrseitige Dokumente & Apostillen-Prüfung:** Sie können mehrere Seiten gleichzeitig auswählen (z. B. Heiratsurkunde + separate Apostillen-Seite oder TZ-Vorderseite + entfalteter Sefach), und diese werden automatisch in alle 8 PIBA-Formulare übernommen.",
        "ru": "📂 **Открываем ваше хранилище документов и сканер автозаполнения!**\n\n• **Просмотр / Скачивание загруженных документов:** Нажмите на иконку **👤 Профиль** на верхней панели в любое время, чтобы просмотреть, скачать или добавить страницы к загруженным загранпаспортам, израильскому Теудат-Зеут + развернутому Сефаху (`ספח`), свидетельствам о рождении и свидетельству о браке.\n• **Многостраничные документы и проверка апостиля:** Вы можете выбрать несколько страниц одновременно (например, свидетельство о браке + отдельный лист с апостилем, или лицевая сторона ТЗ + развернутый Сефах), и данные автоматически заполнят все 8 бланков МВД (PIBA)."
}
    },
    {
      id: "form_ash6_spousal",
      rx: /(ash\s*\/?\s*6|אש\s*\/?\s*6|аш\s*\/?\s*6|5\.2\.0008|5\.2\.0009|spousal visa|spouse visa|stupro|ступро|הליך מדורג|מעמד לבן זוג|married to israeli|israeli husband|israeli wife|common.?law|ידועים בציבור|utah marriage|utah zoom|חתונת יוטה|נישואי יוטה|visa conjoint|visa cónyuge|ehepartner visum|виза супруг)/i,
      weight: 9,
      primary: "hebrew-engine|ash6",
      backups: ["term|spousal_deep_dive", "couples-sync|", "hebrew-engine|nespach_alef"],
      reply: {
        "en": "💍 **Opening the Spousal Residency Track (*Nohal 5.2.0008 / 5.2.0009* — Form Ash/6)!**\n\n• **Married Couples (*Nohal 5.2.0008*):** File the 6-page **Form Ash/6** (includes Utah Zoom civil marriages under Supreme Court ruling *AAA 7368/22*). Note: Under **Sec. ד.2.ה**, if your Apostilled Marriage Certificate lists your prior status as *Single*, you are exempt from a separate Single-Status certificate!\n• **Unmarried Couples (*Nohal 5.2.0009*):** Also sign the 13-clause **Nespach Alef** affidavit.\n• **Dual-Track Right (Sec. ג.10):** You can run your Spousal Visa AND State Rabbanut Conversion simultaneously!",
        "he": "💍 **פותח את מסלול בני זוג ומנוע טופס אש/6 (נוהל 5.2.0008 / 5.2.0009)!**\n\n• **זוגות נשואים (נוהל 5.2.0008):** מגישים את **טופס אש/6** (כולל נישואי יוטה בזום לפי פס״ד עע״מ 7368/22). לפי **סעיף ד.2.ה**, אם בתעודת הנישואין המאומתת באפוסטיל מצוין מצב קודם 'רווק/ה', יש פטור מתעודת רווקות נפרדת!\n• **ידועים בציבור (נוהל 5.2.0009):** חותמים גם על תצהיר **נספח א׳**.\n• **הליכים במקביל (סעיף ג.10):** ניתן לנהל תיק חיים משותפים ותיק גיור ממלכתי במקביל!",
        "fr": "💍 **Ouverture de la procédure de résidence pour conjoints (*Nohal 5.2.0008 / 5.2.0009* — Formulaire Ash/6) !**\n\n• **Couples mariés (*Nohal 5.2.0008*) :** Déposez le **Formulaire Ash/6** de 6 pages (inclut les mariages civils par Zoom en Utah conformément à l'arrêt de la Cour suprême *AAA 7368/22*). Remarque : Selon la **Sec. ד.2.ה**, si votre certificat de mariage apostillé mentionne votre statut antérieur comme *Célibataire*, vous êtes dispensé(e) d'un certificat de célibat séparé !\n• **Couples non mariés (*Nohal 5.2.0009*) :** Signez également la déclaration sur l'honneur en 13 clauses **Nespach Alef**.\n• **Droit à la double procédure (Sec. ג.10) :** Vous pouvez mener de front votre visa de conjoint ET votre conversion auprès du Rabbinat d'État !",
        "es": "💍 **¡Apertura de la vía de residencia conyugal (*Nohal 5.2.0008 / 5.2.0009* — Formulario Ash/6)!**\n\n• **Parejas casadas (*Nohal 5.2.0008*):** Presenten el **Formulario Ash/6** de 6 páginas (incluye matrimonios civiles por Zoom en Utah bajo el fallo de la Corte Suprema *AAA 7368/22*). Nota: Conforme a la **Sec. ד.2.ה**, si su certificado de matrimonio con apostilla indica su estado civil anterior como *Soltero/a*, ¡está exento de presentar un certificado de soltería por separado!\n• **Parejas no casadas (*Nohal 5.2.0009*):** Firman además la declaración jurada de 13 cláusulas **Nespach Alef**.\n• **Derecho a doble vía (Sec. ג.10):** ¡Puede tramitar su visa conyugal Y su conversión ante el Rabinato Estatal simultáneamente!",
        "de": "💍 **Eröffnung des Verfahrens zum Ehegatten-Aufenthaltsstatus (*Nohal 5.2.0008 / 5.2.0009* — Formular Ash/6)!**\n\n• **Verheiratete Paare (*Nohal 5.2.0008*):** Reichen Sie das 6-seitige **Formular Ash/6** ein (schließt Utah-Zoom-Zivilehen gemäß dem Urteil des Obersten Gerichtshofs *AAA 7368/22* ein). Hinweis: Gemäß **Sec. ד.2.ה** sind Sie von einer separaten Ledigkeitsbescheinigung befreit, wenn Ihre mit Apostille versehene Heiratsurkunde Ihren vorherigen Status als *Ledig* ausweist!\n• **Nicht verheiratete Paare (*Nohal 5.2.0009*):** Unterzeichnen zusätzlich die eidesstattliche Erklärung **Nespach Alef** mit 13 Klauseln.\n• **Recht auf Parallelverfahren (Sec. ג.10):** Sie können Ihr Ehegatten-Visum UND Ihren staatlichen Rabbinats-Gijur gleichzeitig betreiben!",
        "ru": "💍 **Открытие ступенчатой процедуры СТУПРО для супругов (*Nohal 5.2.0008 / 5.2.0009* — Форма Ash/6)!**\n\n• **Супруги в браке (*Nohal 5.2.0008*):** Подают 6-страничную **Форму Ash/6** (включая гражданские браки в Юте через Zoom согласно прецеденту Верховного суда *AAA 7368/22*). Примечание: Согласно **Sec. ד.2.ה**, если в вашем свидетельстве о браке с апостилем указан предыдущий статус *Холост/Не замужем*, вы освобождаетесь от отдельной справки о семейном положении!\n• **Сожители / Едуим бе-цибур (*Nohal 5.2.0009*):** Также подписывают декларацию **Nespach Alef** из 13 пунктов.\n• **Право на параллельные процессы (Sec. ג.10):** Вы можете одновременно вести дело по СТУПРО в МВД И процесс гиюра в государственном Раввинате!"
}
    },
    {
      id: "form_ash456_shinui",
      rx: /(ash\s*\/?\s*456|אש\s*\/?\s*456|аш\s*\/?\s*456|shinui ma.?amad|שינוי מעמד|5\.2\.0001|aliyah from inside israel|in.?israel aliyah|sal klita|סל קליטה|24 month|24 חודשים|עלייה מתוך הארץ|репатриация в израиле|шинуй маамад|саль клита)/i,
      weight: 9,
      primary: "hebrew-engine|ash456",
      backups: ["term|five_docs", "hebrew-engine|mr14a", "term|bridge_health"],
      reply: {
        "en": "✈️ **Opening In-Israel Aliyah (*Shinui Ma'amad* • *Nohal 5.2.0001* — Form Ash/456)!**\n\n• **Zero Fee Exemption:** Under *Nohal 5.2.0001 Sec. ג.7*, tourists changing status to *Oleh* are **exempt** from the 955₪ fee.\n• **🚨 The 24-Month *Sal Klita* Trap:** Exceeding **24 cumulative months** inside Israel in the 3 years prior to receiving your *Teudat Oleh* permanently disqualifies you from the ~21,700₪ *Sal Klita* cash grant!",
        "he": "✈️ **פותח את מסלול עלייה מתוך ישראל (שינוי מעמד • נוהל 5.2.0001 — טופס אש/456)!**\n\n• **פטור מאגרה:** לפי סעיף ג.7 לנוהל 5.2.0001, מבקשי מעמד עולה פטורים מאגרת 955 ₪.\n• **🚨 מלכודת 24 החודשים של סל קליטה:** שהייה מצטברת של מעל 24 חודשים בישראל ב-3 השנים שקדמו לקבלת מעמד עולה שוללת לצמיתות את מענק סל הקליטה (~21,700 ₪)!",
        "fr": "✈️ **Ouverture de l'Aliyah depuis Israël (*Shinui Ma'amad* • *Nohal 5.2.0001* — Formulaire Ash/456) !**\n\n• **Exonération totale de frais :** En vertu du *Nohal 5.2.0001 Sec. ג.7*, les touristes changeant de statut vers celui d'*Oleh* sont **exemptés** des frais de 955₪.\n• **🚨 Le piège des 24 mois du *Sal Klita* :** Dépasser **24 mois cumulés** en Israël au cours des 3 années précédant l'obtention de votre *Teudat Oleh* vous disqualifie définitivement de la subvention financière du *Sal Klita* d'environ 21 700₪ !",
        "es": "✈️ **¡Apertura de Aliá desde Israel (*Shinui Ma'amad* • *Nohal 5.2.0001* — Formulario Ash/456)!**\n\n• **Exención total de tarifas:** Según el *Nohal 5.2.0001 Sec. ג.7*, los turistas que cambian su estatus a *Oleh* están **exentos** de la tarifa de 955₪.\n• **🚨 La trampa de los 24 meses del *Sal Klita*:** ¡Superar **24 meses acumulativos** dentro de Israel en los 3 años previos a recibir su *Teudat Oleh* lo descalifica permanentemente de la subvención monetaria de ~21,700₪ del *Sal Klita*!",
        "de": "✈️ **Eröffnung der Alija aus Israel (*Shinui Ma'amad* • *Nohal 5.2.0001* — Formular Ash/456)!**\n\n• **Befreiung von Gebühren:** Gemäß *Nohal 5.2.0001 Sec. ג.7* sind Touristen, die ihren Status zu *Oleh* ändern, von der Gebühr von 955₪ **befreit**.\n• **🚨 Die 24-Monate-*Sal Klita*-Falle:** Ein kumulierter Aufenthalt von mehr als **24 Monaten** in Israel innerhalb der 3 Jahre vor Erhalt Ihrer *Teudat Oleh* disqualifiziert Sie dauerhaft von dem *Sal Klita*-Zuschuss von ca. 21.700₪!",
        "ru": "✈️ **Открытие процедуры репатриации внутри Израиля (*Шинуй маамад* • *Нохаль 5.2.0001* — бланк Аш/456)!**\n\n• **Освобождение от уплаты пошлины:** Согласно *Нохаль 5.2.0001 Sec. ג.7*, туристы, меняющие статус на *Оле*, **освобождаются** от пошлины в размере 955₪.\n• **🚨 Ловушка 24 месяцев для корзины абсорбции (*Саль клита*):** Нахождение в Израиле суммарно более **24 месяцев** за 3 года, предшествующих получению *Теудат оле*, навсегда лишает вас права на денежные выплаты корзины абсорбции (*Саль клита*) в размере ~21,700₪!"
}
    },
    {
      id: "form_ash1_vc",
      rx: /(ash\s*\/?\s*1|אש\s*\/?\s*1|аш\s*\/?\s*1|va.?adat charigim|va.?adat jariguim|וועדת חריגים|ועדת חריגים|ваадат харигим|exceptions committee|commission des exceptions|comité de excepciones|convert on a tourist visa|b\/2 visa conversion)/i,
      weight: 9,
      primary: "obs|3",
      backups: ["hebrew-engine|ash1", "hebrew-engine|ash3", "obs|1"],
      reply: {
        "en": "🏛️ **Opening the *Va'adat Charigim* (Exceptions Committee — Form Ash/1) Playbook!**\n\nTourists on a B/2 visa must clear the Exceptions Committee before their 90-day visa expires by submitting **Form Ash/1**, **Form Ash/3**, a Hebrew *Michtav Hesber* (Explanation Letter), **5–8+ Orthodox Rabbi & Host Family letters**, and all **5 Apostilled homeland documents**.",
        "he": "🏛️ **פותח את מדריך ועדת חריגים (טופס אש/1) למבקשי גיור באשרת תייר!**\n\nתיירים באשרת ב/2 חייבים לעבור את ועדת החריגים לפני תום 90 הימים באמצעות הגשת **טופס אש/1**, **טופס אש/3**, מכתב הסבר מנומק בעברית, **5–8+ מכתבי המלצה מרבנים ומשפחות מארחות**, וכל **5 תעודות האפוסטיל**.",
        "fr": "🏛️ **Ouverture du guide de la *Va'adat Charigim* (Commission des dérogations — Formulaire Ash/1) !**\n\nLes touristes sous visa B/2 doivent obtenir l'approbation de la Commission des dérogations avant l'expiration de leur visa de 90 jours en soumettant le **Formulaire Ash/1**, le **Formulaire Ash/3**, une *Michtav Hesber* (lettre d'explication) en hébreu, **5 à 8+ lettres de rabbins orthodoxes et de familles d'accueil**, ainsi que l'ensemble des **5 documents du pays d'origine apostillés**.",
        "es": "🏛️ **¡Abriendo la guía de la *Va'adat Jariguim* (Comité de Excepciones — Formulario Ash/1)!**\n\nLos turistas con visa B/2 deben recibir la aprobación del Comité de Excepciones antes de que venza su visa de 90 días, presentando el **Formulario Ash/1**, el **Formulario Ash/3**, una *Mijtav Hesber* (carta de explicación) en hebreo, **5–8+ cartas de rabinos ortodoxos y familias anfitrionas**, y todos los **5 documentos apostillados del país de origen**.",
        "de": "🏛️ **Eröffnung des Leitfadens für das *Va'adat Charigim* (Ausnahmekomitee — Formular Ash/1)!**\n\nTouristen mit einem B/2-Visum müssen vor Ablauf ihres 90-Tage-Visums das Ausnahmekomitee durchlaufen, indem sie das **Formular Ash/1**, das **Formular Ash/3**, einen hebräischen *Michtav Hesber* (Erklärungsbrief), **5–8+ Empfehlungsschreiben von orthodoxen Rabbinern & Gastfamilien** sowie alle **5 apostillierten Dokumente aus dem Herkunftsland** einreichen.",
        "ru": "🏛️ **Открываем руководство по прохождению *Ваадат Харигим* (Комиссии по исключительным случаям — Форма Ash/1)!**\n\nТуристы с визой B/2 обязаны пройти Комиссию по исключительным случаям до истечения срока их 90-дневной визы, подав **Форму Ash/1**, **Форму Ash/3**, *Михтав Хесбер* (разъяснительное письмо) на иврите, **5–8+ рекомендательных писем от ортодоксальных раввинов и принимающих семей**, а также все **5 апостилированных документов из страны исхода**."
}
    },
    {
      id: "form_ash3_ext",
      rx: /(ash\s*\/?\s*3|אש\s*\/?\s*3|аш\s*\/?\s*3|extend visa|visa extension|הארכת אשרה|הארכת ויזה|a\/2 visa|א\/2|student visa|prolonger visa|prórroga de visa|продление визы|b\/2 extension)/i,
      weight: 8,
      primary: "hebrew-engine|ash3",
      backups: ["obs|3", "hebrew-engine|ash1", "obs|8"],
      reply: {
        "en": "📄 **Opening Form Ash/3 (Visa Extension / Change to A/2 Student or B/1 Visa)!**\n\nUse our bilingual Hebrew/English **Form Ash/3** engine to extend your B/2 tourist permit or switch to an **A/2 Conversion Ulpan Student Visa** without overstaying your 90-day clock.",
        "he": "📄 **פותח את מנוע טופס אש/3 (הארכת אשרת שהייה / החלפה לאשרת תלמיד א/2 או ב/1)!**\n\nמלאו והורידו את **טופס אש/3** המוחתם בעברית ובאנגלית להארכת אשרת תייר ב/2 או מעבר לאשרת לימודי גיור א/2.",
        "fr": "📄 **Ouverture du formulaire Ash/3 (Prolongation de visa / Changement vers visa étudiant A/2 ou B/1) !**\n\nUtilisez notre moteur bilingue hébreu/anglais pour le **Formulaire Ash/3** afin de prolonger votre permis touristique B/2 ou de passer à un **Visa étudiant d'Oulpan de conversion A/2** sans dépasser votre délai de 90 jours.",
        "es": "📄 **¡Abriendo el Formulario Ash/3 (Extensión de visa / Cambio a visa de estudiante A/2 o B/1)!**\n\nUtilice nuestro motor bilingüe hebreo/inglés del **Formulario Ash/3** para extender su permiso de turista B/2 o cambiar a una **Visa de estudiante de Ulpán de conversión A/2** sin exceder su límite de 90 días.",
        "de": "📄 **Formular Ash/3 wird geöffnet (Visumverlängerung / Wechsel zu A/2-Studentenvisum oder B/1-Visum)!**\n\nNutzen Sie unser zweisprachiges hebräisch-englisches Tool für das **Formular Ash/3**, um Ihre B/2-Touristenerlaubnis zu verlängern oder zu einem **A/2-Gijur-Ulpan-Studentenvisum** zu wechseln, ohne Ihre 90-Tage-Frist zu überschreiten.",
        "ru": "📄 **Открытие бланка Ash/3 (Продление визы / Смена статуса на студенческую визу А/2 или визу Б/1)!**\n\nВоспользуйтесь нашим двуязычным (иврит/английский) генератором **бланка Ash/3**, чтобы продлить туристическую визу Б/2 или перейти на **студенческую визу А/2 для прохождения ульпана гиюра** без нарушения 90-дневного срока пребывания."
}
    },
    {
      id: "form_mr14_tz",
      rx: /(mr\s*\/?\s*14|מר\s*\/?\s*14|мр\s*\/?\s*14|first teudat zehut|תעודת זהות ראשונה|biometric tz|ת"ז ביומטרית|dual citizenship declaration|mr14a|mr14b)/i,
      weight: 8,
      primary: "hebrew-engine|mr14a",
      backups: ["term|newborn_sefach", "hebrew-engine|ash456", "profile|vault"],
      reply: {
        "en": "🪪 **Opening Form MR/14a & MR/14b (First Biometric Teudat Zehut & Passport Declaration)!**\n\nRemember: Leave the Clerk Remarks box on **MR/14a** and the Specimen Signature box on **MR/14b** blank until you are sitting directly in front of the Misrad HaPanim clerk!",
        "he": "🪪 **פותח את טופס מר/14א׳ ומר/14ב׳ (רישום לתעודת זהות ראשונה והצהרת דרכון)!**\n\nחשוב: השאירו את משבצת הערות הפקיד במר/14א׳ ואת משבצת דוגמת החתימה במר/14ב׳ ריקות עד למעמד החתימה מול הפקיד בלשכה!",
        "fr": "🪪 **Ouverture du formulaire MR/14a et MR/14b (Première Teoudat Zehout biométrique et déclaration de passeport) !**\n\nN'oubliez pas : laissez la case réservée aux remarques de l'employé sur le formulaire **MR/14a** et la case du spécimen de signature sur le formulaire **MR/14b** vides jusqu'à ce que vous soyez assis directement devant l'employé du Misrad HaPanim !",
        "es": "🪪 **¡Apertura del formulario MR/14a y MR/14b (Primer Teudat Zehut biométrico y declaración de pasaporte)!**\n\nRecuerde: ¡Deje la casilla de observaciones del funcionario en el **MR/14a** y la casilla de muestra de firma en el **MR/14b** en blanco hasta que esté sentado directamente frente al funcionario del Misrad HaPanim!",
        "de": "🪪 **Öffnen des Formulars MR/14a & MR/14b (Erste biometrische Teudat Zehut & Passerklärung)!**\n\nDenken Sie daran: Lassen Sie das Feld für Anmerkungen des Sachbearbeiters auf **MR/14a** und das Feld für die Unterschriftsprobe auf **MR/14b** leer, bis Sie direkt vor dem Sachbearbeiter des Misrad HaPanim sitzen!",
        "ru": "🪪 **Открытие бланка MR/14a и MR/14b (Первый биометрический Теудат-зеут и декларация на загранпаспорт)!**\n\nПомните: оставьте графу примечаний служащего (הערות הפקיד) в **MR/14a** и графу образца подписи в **MR/14b** пустыми до тех пор, пока не будете сидеть непосредственно перед пкидом в Мисрад ха-Паним!"
}
    },
    {
      id: "form_sec_cv",
      rx: /(security cv|nativ cv|11.?page|קורות חיים|שאלון נתיב|שאלון ביטחוני|анкета безопасности|натив)/i,
      weight: 8,
      primary: "hebrew-engine|sec_cv",
      backups: ["hebrew-engine|ash6", "hebrew-engine|ash456", "obs|1"],
      reply: {
        "en": "🛡️ **Opening the 11-Page Nativ / Misrad HaPanim Security CV Auto-Filler!**\n\nOur engine populates all 11 pages of the Hebrew Security & Biography questionnaire (including landscape family tables, travel history, and employment lines) from your single dossier.",
        "he": "🛡️ **פותח את מנוע שאלון קורות חיים (11 עמודים) של נתיב ומשרד הפנים!**\n\nהמערכת ממלאת עבורכם את כל 11 עמודי השאלון בעברית תקנית (כולל טבלאות בני משפחה, היסטוריית נסיעות ותעסוקה).",
        "fr": "🛡️ **Ouverture du remplisseur automatique du CV de sécurité Nativ / Misrad HaPanim de 11 pages !**\n\nNotre moteur remplit les 11 pages du questionnaire biographique et de sécurité en hébreu (y compris les tableaux familiaux au format paysage, l'historique des voyages et les lignes d'emploi) à partir de votre dossier unique.",
        "es": "🛡️ **¡Abriendo el rellenador automático del CV de seguridad de 11 páginas de Nativ / Misrad HaPanim!**\n\nNuestro motor completa las 11 páginas del cuestionario biográfico y de seguridad en hebreo (incluidas las tablas familiares en formato horizontal, el historial de viajes y las líneas de empleo) a partir de su expediente único.",
        "de": "🛡️ **Start des automatischen Ausfüllers für den 11-seitigen Nativ / Misrad HaPanim Sicherheits-Lebenslauf!**\n\nUnsere Engine füllt alle 11 Seiten des hebräischen Sicherheits- & Biografie-Fragebogens (einschließlich Familientabellen im Querformat, Reisehistorie und Beschäftigungsverlauf) aus Ihrem einzigen Dossier aus.",
        "ru": "🛡️ **Открываем автозаполнение 11-страничной анкеты резюме / безопасности для Натив / Мисрад ха-Паним!**\n\nНаша система заполняет все 11 страниц анкеты безопасности и биографии на иврите (включая горизонтальные таблицы членов семьи, историю поездок и трудовой стаж) на основе вашего единого досье."
}
    },
    {
      id: "apostille_5docs_180d",
      rx: /(apostill?e|אפוסטיל|апостил|180.?day|180 ימים|180 дней|6.?month clock|5 doc|five doc|long.?form birth|תעודת לידה מורחבת|fbi check|acro|police check|תעודת יושר|single status|תמצית רווקות|fe de solter|capacité à mariage|führungszeugnis|справка о несудимости)/i,
      weight: 9,
      primary: "obs|1",
      backups: ["term|five_docs", "term|go_bag", "concierge|"],
      reply: {
        "en": "📜 **Opening the 5 Mandatory Apostilled Documents & 180-Day Clock Guide!**\n\n1. **The 5 Required Originals:** (1) Long-Form Birth Cert listing **both parents**, (2) Single-Status Proof (or Marriage Cert listing prior status as *Single* under *Nohal 5.2.0008 Sec. ד.2.ה*), (3) Prior Divorce/Death certs, (4) Name-Change certs, and (5) Federal Fingerprint Criminal Check (US FBI w/ Federal Dept of State Apostille, UK ACRO, FR Bulletin n°3, etc.).\n2. **Strict 180-Day Expiry:** Police and marital certificates expire **180 days** from issue!\n3. **Never Surrender Originals:** Show originals at the window only for visual inspection and hand the clerk a photocopy or **Red-Ribbon Notarial Translation**.",
        "he": "📜 **פותח את מדריך 5 תעודות האפוסטיל ושעון 180 הימים!**\n\n1. **5 תעודות המקור הנדרשות:** (1) תעודת לידה מורחבת עם שמות שני ההורים, (2) תעודת רווקות (או תעודת נישואין המציינת מצב קודם 'רווק/ה' לפי סעיף ד.2.ה), (3) תעודות גירושין/פטירה קודמות, (4) תעודות שינוי שם, (5) תעודת יושר פדרלית (כגון FBI עם אפוסטיל פדרלי) מכל מדינת אזרחות ומגורים מעל שנה מגיל 14.\n2. **תוקף 180 יום:** תעודות יושר ורווקות פגות תוקף לאחר 180 יום בדיוק!\n3. **לעולם אל תמסרו תעודת מקור לפקיד:** הציגו מקור לעיון בלבד ומסרו העתק או אישור תרגום נוטריוני בסרט אדום.",
        "fr": "📜 **Ouverture du guide des 5 documents apostillés obligatoires et du compte à rebours de 180 jours !**\n\n1. **Les 5 originaux obligatoires :** (1) Acte de naissance intégral mentionnant les **deux parents**, (2) Certificat de célibat (ou acte de mariage mentionnant le statut antérieur de *célibataire* selon le *Nohal 5.2.0008 Sec. ד.2.ה*), (3) Actes de divorce/décès antérieurs, (4) Certificats de changement de nom, et (5) Casier judiciaire fédéral avec empreintes digitales (FBI américain avec apostille fédérale du Dept of State, ACRO britannique, Bulletin n°3 français, etc.).\n2. **Validité stricte de 180 jours :** Les casiers judiciaires et certificats d'état civil expirent **180 jours** après leur délivrance !\n3. **Ne remettez jamais les originaux :** Présentez les originaux au guichet uniquement pour contrôle visuel et remettez à l'agent une photocopie ou une **traduction notariée avec ruban rouge**.",
        "es": "📜 **¡Abriendo la guía de los 5 documentos apostillados obligatorios y el reloj de 180 días!**\n\n1. **Los 5 originales obligatorios:** (1) Certificado literal/completo de nacimiento que mencione a **ambos padres**, (2) Certificado de soltería (o certificado de matrimonio que indique el estado previo de *soltero/a* según la *Nohal 5.2.0008 Sec. ד.2.ה*), (3) Certificados de divorcio/defunción anteriores, (4) Certificados de cambio de nombre, y (5) Certificado federal de antecedentes penales con huellas dactilares (FBI de EE. UU. con apostilla del Departamento de Estado federal, ACRO del Reino Unido, FR Bulletin n°3, etc.).\n2. **Caducidad estricta de 180 días:** ¡Los certificados penales y de estado civil vencen a los **180 días** de su emisión!\n3. **Nunca entregue los originales:** Muestre los originales en la ventanilla solo para inspección visual y entregue al funcionario una fotocopia o una **traducción notarial con cinta roja**.",
        "de": "📜 **Leitfaden zu den 5 obligatorischen apostillierten Dokumenten & der 180-Tage-Frist geöffnet!**\n\n1. **Die 5 erforderlichen Originale:** (1) Ausführliche Geburtsurkunde mit Angabe **beider Elternteile**, (2) Ledigkeitsbescheinigung (oder Heiratsurkunde, die den vorherigen Status als *ledig* gemäß *Nohal 5.2.0008 Sec. ד.2.ה* ausweist), (3) Frühere Scheidungs-/Sterbeurkunden, (4) Namensänderungsurkunden und (5) Bundesweites polizeiliches Führungszeugnis mit Fingerabdrücken (US-FBI mit Bundes-Apostille des Dept of State, UK ACRO, FR Bulletin n°3 usw.).\n2. **Strikte 180-Tage-Gültigkeit:** Führungszeugnisse und Personenstandsurkunden verfallen **180 Tage** nach Ausstellung!\n3. **Niemals Originale abgeben:** Zeigen Sie Originale am Schalter nur zur visuellen Überprüfung vor und übergeben Sie dem Sachbearbeiter eine Fotokopie oder eine **notarielle Übersetzung mit rotem Band**.",
        "ru": "📜 **Открываем руководство по 5 обязательным документам с апостилем и правилу 180 дней!**\n\n1. **5 обязательных оригиналов документов:** (1) Полноформатное свидетельство о рождении с указанием **обоих родителей**, (2) Справка о семейном положении / свидетельство о несостоянии в браке (или свидетельство о браке с указанием предыдущего статуса *«холост/незамужем»* согласно *Nohal 5.2.0008 Sec. ד.2.ה*), (3) Предыдущие свидетельства о разводе/смерти, (4) Свидетельства о перемене имени, и (5) Федеральная справка о несудимости с отпечатками пальцев (US FBI с федеральным апостилем Dept of State, британский ACRO, французский Bulletin n°3 и т. д.).\n2. **Строгий срок действия 180 дней:** Справки о несудимости и семейном положении действуют ровно **180 дней** с даты выдачи!\n3. **Никогда не отдавайте оригиналы:** Предъявляйте оригиналы в окне МВД (Мисрад а-Пним) только для визуальной сверки, а чиновнику отдавайте ксерокопию или **нотариальный перевод с красной лентой**."
}
    },
    {
      id: "go_bag_pre_flight",
      rx: /(go.?bag|pre.?flight|before flying|emergency aliyah|תיק חירום|לפני טיסה|тревожный чемоданчик|перед вылетом)/i,
      weight: 9,
      primary: "term|go_bag",
      backups: ["obs|1", "term|fx_shield", "term|bridge_health"],
      reply: {
        "en": "🚨 **Opening the 7-Day Pre-Flight Go-Bag & Emergency Aliyah Checklist!**\n\nNever board your flight to Israel without pulling **double-original, double-Apostilled** copies of your Birth Certificate, Police Check (<180d), Marital Proof, and Orthodox *Ishur Yahadut* into your carry-on bag.",
        "he": "🚨 **פותח את רשימת תיק החירום לטיסה (Go-Bag) ועלייה מתוך ישראל!**\n\nאל תעלו על טיסה לישראל לפני שהוצאתם ידנית 2 עותקים מקוריים ומאומתים באפוסטיל של תעודת הלידה המורחבת, תעודת היושר (<180 יום), תמצית הרווקות/נישואין ואישור היהדות.",
        "fr": "🚨 **Ouverture de la check-list du sac d'urgence (Go-Bag) et de l'Aliyah 7 jours avant le vol !**\n\nN'embarquez jamais sur votre vol pour Israël sans avoir placé des copies en **double original, doublement apostillées** de votre acte de naissance, extrait de casier judiciaire (<180j), justificatif de situation matrimoniale et *Ishur Yahadut* orthodoxe dans votre bagage à main.",
        "es": "🚨 **¡Abriendo la lista de verificación de emergencia para el equipaje de mano (Go-Bag) y Aliyá a 7 días del vuelo!**\n\nNunca suba a su vuelo hacia Israel sin guardar en su equipaje de mano copias en **doble original, con doble apostilla** de su certificado de nacimiento, certificado de antecedentes penales (<180d), constancia de estado civil e *Ishur Yahadut* ortodoxo.",
        "de": "🚨 **Öffnen der 7-Tage-Pre-Flight-Notfalltasche (Go-Bag) & Aliyah-Checkliste!**\n\nGehen Sie niemals an Bord Ihres Fluges nach Israel, ohne **doppelte Originale mit doppelter Apostille** Ihrer Geburtsurkunde, des Führungszeugnisses (<180 Tage), des Familienstandsnachweises und des orthodoxen *Ishur Yahadut* in Ihr Handgepäck zu packen.",
        "ru": "🚨 **Открываем чек-лист экстренного чемоданчика (Go-Bag) и репатриации за 7 дней до вылета!**\n\nНикогда не садитесь на рейс в Израиль, не положив в ручную кладь **двойные оригиналы с двойным апостилем** свидетельства о рождении, справки о несудимости (<180 дней), документов о семейном положении и ортодоксального *Ишур Яхадут* (*Ishur Yahadut*)."
}
    },
    {
      id: "beit_din_700_cards",
      rx: /(beit din question|beit din exam|700 card|700 question|curveball|ma.?amad beit din|שאלות בית הדין|מבחן בית הדין|כרטיסיות בית דין|вопросы бейт.?дина|экзамен бейт)/i,
      weight: 9,
      primary: "beit-din-150|",
      backups: ["songs-prayers|", "obs|5", "rabbi-letters|"],
      reply: {
        "en": "🕍 **Opening the 700-Card Ma'amad Beit Din Simulator!**\n\nPractice all 4 packs (200 Core Halacha, 200 Dayanim Curveballs, 150 Men's Pack, and 150 Women's Pack) with native Hebrew audio pronunciation and exact answers Dayanim expect to hear.",
        "he": "🕍 **פותח את סימולטור 700 השאלות למעמד בית הדין!**\n\nתרגלו את כל 4 החבילות (200 שאלות ליבה, 200 שאלות מתקילות של דיינים, 150 לגברים ו-150 לנשים) עם הגייה קולית בעברית.",
        "fr": "🕍 **Ouverture du simulateur de Ma'amad Beit Din à 700 cartes !**\n\nEntraînez-vous sur les 4 packs (200 Halakha fondamentale, 200 questions pièges des Dayanim, 150 pack Hommes et 150 pack Femmes) avec prononciation audio en hébreu authentique et les réponses exactes que les Dayanim attendent d'entendre.",
        "es": "🕍 **¡Abriendo el simulador de Ma'amad Beit Din de 700 tarjetas!**\n\nPractica los 4 paquetes (200 de Halajá fundamental, 200 preguntas capciosas de Dayanim, 150 para hombres y 150 para mujeres) con pronunciación de audio en hebreo nativo y las respuestas exactas que los Dayanim esperan escuchar.",
        "de": "🕍 **Eröffnung des 700-Karten-Simulators für das Ma'amad Beit Din!**\n\nÜben Sie alle 4 Pakete (200 Kern-Halacha, 200 Fangfragen der Dayanim, 150 Männer-Paket und 150 Frauen-Paket) mit muttersprachlicher hebräischer Audio-Aussprache und den genauen Antworten, die die Dayanim erwarten.",
        "ru": "🕍 **Открываем тренажер из 700 карточек для Маамад Бейт Дин!**\n\nПрактикуйте все 4 набора (200 вопросов по базовой Галахе, 200 каверзных вопросов от даянов, 150 для мужчин и 150 для женщин) с правильным аудиопроизношением на иврите и точными ответами, которые ожидают услышать даяны."
}
    },
    {
      id: "songs_prayers_56",
      rx: /(shabbat song|karaoke|prayer|shacharit|brachot|blessings|shema|שירי שבת|תפילות|ברכות|שחרית|שמע ישראל|субботние песни|молитвы|брахот|chants de chabbat)/i,
      weight: 9,
      primary: "songs-prayers|",
      backups: ["beit-din-150|", "obs|5", "rabbi-letters|"],
      reply: {
        "en": "🎵 **Opening the 56 Shabbat Songs, Morning Prayers & Essential Brachot Karaoke Trainer!**\n\nFollow word-by-word highlighted Hebrew + 6-language phonetic transliteration so you can sing and recite every blessing fluently at the Beit Din.",
        "he": "🎵 **פותח את מאמן הקריוקי ל-56 שירי שבת, תפילות שחרית וברכות!**\n\nתרגלו מילה-במילה עם הדגשה מסונכרנת והגייה מדויקת למעמד בית הדין.",
        "fr": "🎵 **Ouverture de l'entraîneur karaoké des 56 chants de Chabbat, prières du matin et bénédictions essentielles !**\n\nSuivez l'hébreu surligné mot à mot + la translittération phonétique en 6 langues pour chanter et réciter chaque bénédiction avec fluidité devant le Beit Din.",
        "es": "🎵 **¡Abriendo el entrenador de karaoke de 56 canciones de Shabat, rezos matutinos y bendiciones esenciales!**\n\nSiga el hebreo resaltado palabra por palabra + la transliteración fonética en 6 idiomas para que pueda cantar y recitar cada bendición con fluidez ante el Beit Din.",
        "de": "🎵 **Eröffnung des Karaoke-Trainers für 56 Schabbat-Lieder, Morgengebete und grundlegende Brachot!**\n\nFolgen Sie dem Wort für Wort hervorgehobenen Hebräisch + der phonetischen Transliteration in 6 Sprachen, damit Sie jeden Segensspruch vor dem Beit Din fließend singen und vortragen können.",
        "ru": "🎵 **Открываем караоке-тренажер для 56 субботних песен (Шаббат), утренних молитв (Шахарит) и основных благословений (Брахот)!**\n\nСледите за синхронным выделением каждого слова на иврите + фонетической транслитерацией на 6 языках, чтобы бегло петь и произносить каждую браху на заседании Бейт Дина."
}
    },
    {
      id: "couples_300_sync",
      rx: /(300 question|80 question|couples? interview|separated? room|two phone|2 phone|שימוע זוגי|ראיון זוגי|חדרים נפרדים|300 שאלות|допрос для пар|разных кабинетах|300 вопросов|interrogatoire couple)/i,
      weight: 9,
      primary: "couples-sync|",
      backups: ["obs|6", "hebrew-engine|ash6", "term|spousal_deep_dive"],
      reply: {
        "en": "📱 **Opening the 300-Question Separated-Room Couples Interrogation Sync!**\n\nBefore Misrad HaPanim puts you and your partner in separate rooms to ask 80 daily-life questions, practice on 2 phones and instantly spot any mismatched answers.",
        "he": "📱 **פותח את סימולטור 300 השאלות לשימוע זוגי בחדרים נפרדים (סנכרון 2 טלפונים)!**\n\nתרגלו יחד משני טלפונים וגלו כל אי-התאמה בתשובות לפני הראיון במשרד הפנים.",
        "fr": "📱 **Ouverture de la synchronisation du questionnaire d'interrogatoire de couple en pièces séparées (300 questions) !**\n\nAvant que le Misrad HaPanim ne vous place, vous et votre partenaire, dans des pièces séparées pour vous poser 80 questions sur votre vie quotidienne, entraînez-vous sur 2 téléphones et repérez instantanément toute divergence dans vos réponses.",
        "es": "📱 **¡Abriendo la sincronización del interrogatorio de pareja en salas separadas de 300 preguntas!**\n\nAntes de que Misrad HaPanim los ubique a ti y a tu pareja en salas separadas para hacerles 80 preguntas sobre su vida cotidiana, practiquen en 2 teléfonos y detecten al instante cualquier respuesta discrepante.",
        "de": "📱 **Öffnen der Synchronisation für die Paar-Befragung in getrennten Räumen (300 Fragen)!**\n\nBevor Misrad HaPanim Sie und Ihren Partner in getrennte Räume setzt, um Ihnen 80 Fragen zum Alltag zu stellen, üben Sie auf 2 Telefonen und erkennen Sie sofort abweichende Antworten.",
        "ru": "📱 **Открываем синхронизацию симулятора собеседования для пар в раздельных комнатах (300 вопросов)!**\n\nПрежде чем Мисрад ха-Паним разведет вас с партнером по разным комнатам для проверки по 80 бытовым вопросам, потренируйтесь на 2 телефонах и мгновенно выявите любые несовпадения в ответах."
}
    },
    {
      id: "rabbi_community_letters",
      rx: /(rabbi letter|host family letter|community letter|reference letter|activity log|michtav|מכתב רב|מכתבי המלצה|משפחה מארחת|יומן פעילות|письмо от раввина|рекомендательн|lettre du rabbin)/i,
      weight: 8,
      primary: "rabbi-letters|",
      backups: ["term|community_letters", "obs|5", "concierge|"],
      reply: {
        "en": "✍️ **Opening the Activity Logger & Orthodox Rabbi / Host Family Letter Builder!**\n\nLog your Shabbat meals, classes, and synagogue attendance with the iPhone-wheel logger to generate custom Hebrew recommendation letters on official formatting (including mandatory passport & ID numbers).",
        "he": "✍️ **פותח את יומן הפעילות הקהילתי ומחולל מכתבי ההמלצה מרב ומשפחה מארחת!**\n\nתעדו סעודות שבת, שיעורים ותפילות והפיקו טיוטות מכתבים תקניות בעברית הכוללות מספרי דרכון ות״ז כנדרש.",
        "fr": "✍️ **Ouverture du journal d'activité et du générateur de lettres de recommandation de rabbin orthodoxe / famille d'accueil !**\n\nEnregistrez vos repas de Chabbat, cours et présences à la synagogue grâce au sélecteur de style iPhone pour générer des lettres de recommandation personnalisées en hébreu au format officiel (incluant les numéros obligatoires de passeport et de pièce d'identité).",
        "es": "✍️ **¡Abriendo el registro de actividad y el generador de cartas de recomendación de rabino ortodoxo / familia anfitriona!**\n\nRegistre sus comidas de Shabat, clases y asistencia a la sinagoga con el selector estilo iPhone para generar cartas de recomendación personalizadas en hebreo con formato oficial (incluyendo los números obligatorios de pasaporte y documento de identidad).",
        "de": "✍️ **Aktivitätsprotokoll & Generator für Empfehlungsschreiben von orthodoxen Rabbinern / Gastfamilien wird geöffnet!**\n\nErfassen Sie Ihre Schabbat-Mahlzeiten, Shiurim/Unterrichtsstunden und Synagogenbesuche mit dem iPhone-Drehrad-Logger, um individuelle hebräische Empfehlungsschreiben im offiziellen Format zu erstellen (einschließlich obligatorischer Pass- und ID-Nummern).",
        "ru": "✍️ **Открываем журнал активности и генератор рекомендательных писем от ортодоксального раввина / принимающей семьи!**\n\nФиксируйте трапезы Шаббата, уроки торы и посещение синагоги с помощью колеса прокрутки в стиле iPhone, чтобы сформировать персонализированные рекомендательные письма на иврите установленного образца (включая обязательные номера загранпаспортов и Теудат Зеут)."
}
    },
    {
      id: "vetted_concierge_team",
      rx: /(notary|red.?ribbon|נוטריון|סרט אדום|sponsoring rabbi|רב מלווה|madrichat kallah|מדריכת כלה|lawyer escort|immigration lawyer|עורך דין|עו"ד|ליווי ללשכה|notaire|avocat|нотариус|адвокат|раввин)/i,
      weight: 8,
      primary: "concierge|",
      backups: ["obs|5", "pricing|", "obs|1"],
      reply: {
        "en": "🤝 **Opening the Vetted Concierge Desk ($0 Upfront Quote)!**\n\nRequest regional matching (Jerusalem, Tel Aviv, Center, Haifa/Safed/North, South) for:\n• **🎀 Red-Ribbon Israeli Notarial Hebrew Translations** ($249–$799)\n• **🕍 Vetted Rabbanut Sponsoring Rabbi** ($349) & **🕯️ Madrichat Kallah** ($249)\n• **⚖️ 1-Hour Licensed Lawyer Day-Of Appointment Escort** ($649–$799)",
        "he": "🤝 **פותח את מוקד הליווי האנושי המאומת (הצעת מחיר ללא עלות מראש)!**\n\nתיאום אזורי (ירושלים, תל אביב והמרכז, חיפה/צפת והצפון, דרום) עבור:\n• **🎀 תרגום נוטריוני בעברית בסרט אדום** ($249–$799)\n• **🕍 רב מלווה מוכר ע״י הרבנות** ($349) ו-**🕯️ מדריכת כלה מוסמכת** ($249)\n• **⚖️ ליווי עורך דין מומחה לדיני הגירה לשעה בלשכת משרד הפנים** ($649–$799)",
        "fr": "🤝 **Ouverture du service de conciergerie vérifié (Devis initial à 0 $) !**\n\nDemandez une mise en relation régionale (Jérusalem, Tel Aviv, Centre, Haïfa/Safed/Nord, Sud) pour :\n• **🎀 Traductions notariées israéliennes en hébreu avec ruban rouge** ($249–$799)\n• **🕍 Rabbin accompagnateur agréé par le Rabbinat** ($349) & **🕯️ Madrichat Kallah** ($249)\n• **⚖️ Accompagnement d'une heure le jour du rendez-vous par un avocat agréé** ($649–$799)",
        "es": "🤝 **¡Apertura del servicio de conserjería verificado (cotización inicial de $0)!**\n\nSolicite asignación regional (Jerusalén, Tel Aviv, Centro, Haifa/Safed/Norte, Sur) para:\n• **🎀 Traducciones notariales israelíes al hebreo con cinta roja** ($249–$799)\n• **🕍 Rabino patrocinador verificado por el Rabinato** ($349) y **🕯️ Madrijat Kalá** ($249)\n• **⚖️ Acompañamiento de 1 hora el día de la cita con abogado colegiado** ($649–$799)",
        "de": "🤝 **Eröffnung des geprüften Concierge-Desk (Unverbindliches Kostenvoranschlag für 0 $)!**\n\nFordern Sie ein regionales Matching (Jerusalem, Tel Aviv, Zentrum, Haifa/Safed/Nord, Süd) an für:\n• **🎀 Israelische notarielle Übersetzungen ins Hebräische mit rotem Band** ($249–$799)\n• **🕍 Geprüfter, vom Rabbinat anerkannter begleitender Rabbiner** ($349) & **🕯️ Madrichat Kallah** ($249)\n• **⚖️ 1-stündige Begleitung am Termintag durch einen zugelassenen Anwalt** ($649–$799)",
        "ru": "🤝 **Открытие проверенной консьерж-службы (расчет стоимости — $0 авансом)!**\n\nЗапросите региональный подбор специалистов (Иерусалим, Тель-Авив, Центр, Хайфа/Цфат/Север, Юг) для:\n• **🎀 Израильские нотариальные переводы на иврит с красной лентой** ($249–$799)\n• **🕍 Проверенный раввин-спонсор, признанный Раввинатом** ($349) и **🕯️ Мадрихат кала** ($249)\n• **⚖️ 1 час сопровождения лицензированным адвокатом в день подачи в МВД** ($649–$799)"
}
    },
    {
      id: "criminal_record_rehab",
      rx: /(criminal record|arrest|dui|expunged|felony|misdemeanor|רישום פלילי|עבר פלילי|מעצר|судимость|casier judiciaire|antecedentes penales|vorstrafe)/i,
      weight: 9,
      primary: "obs|7",
      backups: ["concierge|", "obs|1", "hebrew-engine|ash456"],
      reply: {
        "en": "🛡️ **Opening the Criminal Record Rehabilitation Playbook!**\n\nNever check 'Clean Record' if you have an old, minor, or expunged arrest—Misrad HaPanim rejections for 'concealment' freeze files for 2+ years. Disclose upfront with our statutory Hebrew Rehabilitation Dossier.",
        "he": "🛡️ **פותח את מדריך השיקום והגשת בקשה עם רישום פלילי ישן!**\n\nלעולם אל תסמנו 'ללא עבר פלילי' אם קיים רישום ישן או שנמחק — דחייה בגין 'הסתרת מידע' מקפיאה תיקים לשנתיים. הגישו גילוי נאות ומכתב הסבר שיקומי בעברית.",
        "fr": "🛡️ **Ouverture du guide pratique de réhabilitation du casier judiciaire !**\n\nNe cochez jamais « Casier vierge » si vous avez une arrestation ancienne, mineure ou effacée — les refus de Misrad HaPanim pour « dissimulation » gèlent les dossiers pendant plus de 2 ans. Déclarez-le dès le départ avec notre dossier statutaire de réhabilitation en hébreu.",
        "es": "🛡️ **¡Abriendo el manual de rehabilitación de antecedentes penales!**\n\nNunca marques 'Sin antecedentes penales' si tienes un arresto antiguo, menor o cancelado; los rechazos de Misrad HaPanim por 'ocultación' congelan los expedientes durante más de 2 años. Decláralo desde el principio con nuestro dossier legal de rehabilitación en hebreo.",
        "de": "🛡️ **Das Handbuch zur Rehabilitierung des Führungszeugnisses wird geöffnet!**\n\nKreuzen Sie niemals „Keine Vorstrafen“ an, wenn Sie eine alte, geringfügige oder getilgte Festnahme haben – Ablehnungen durch Misrad HaPanim wegen „Verschweigen von Tatsachen“ frieren Akten für 2+ Jahre ein. Legen Sie es von Anfang an mit unserem gesetzlichen Rehabilitierungsdossier auf Hebräisch offen.",
        "ru": "🛡️ **Открываем регламент реабилитации судимости (Criminal Record Rehabilitation Playbook)!**\n\nНикогда не ставьте отметку «Отсутствие судимости», если у вас был старый, незначительный или погашенный/аннулированный привод или судимость — отказ Мисрад ха-Паним (МВД) по причине «сокрытия информации» замораживает дело на 2+ года. Раскрывайте данные сразу с нашим официальным реабилитационным досье на иврите."
}
    },
    {
      id: "newborn_baby_sefach",
      rx: /(newborn|baby|pregnant|pregnancy|birth in israel|300.?day|dna test|רישום יילוד|תינוק|לידה בישראל|בדיקת רקמות|300 יום|новорожден|ребенок в сефах)/i,
      weight: 9,
      primary: "term|newborn_sefach",
      backups: ["term|spousal_deep_dive", "hebrew-engine|mr14a", "concierge|"],
      reply: {
        "en": "👶 **Opening the Newborn Baby Teudat Zehut Sefach & 300-Day Rule Playbook (*Nohal 5.2.0004*)!**\n\nLearn how to register your Israeli-born baby onto the Teudat Zehut Sefach without getting trapped in a Family Court DNA order (*Tzav B'dikat Rekamot*).",
        "he": "👶 **פותח את מדריך רישום יילוד בספח תעודת הזהות וכלל 300 הימים (נוהל 5.2.0004)!**\n\nכיצד לרשום תינוק שנולד בישראל בספח תעודת הזהות ללא עיכוב של צו בדיקת רקמות בבית המשפט למשפחה.",
        "fr": "👶 **Ouverture du guide d'enregistrement du nouveau-né sur le Sefach de la Teoudat Zehout & de la règle des 300 jours (*Nohal 5.2.0004*) !**\n\nDécouvrez comment enregistrer votre bébé né en Israël sur le Sefach de la Teoudat Zehout sans vous retrouver piégé par une ordonnance de test ADN du tribunal aux affaires familiales (*Tzav B'dikat Rekamot*).",
        "es": "👶 **¡Abriendo la guía de inscripción del recién nacido en el Séfaj de la Teudat Zehut y la regla de los 300 días (*Nohal 5.2.0004*)!**\n\nAprenda cómo registrar a su bebé nacido en Israel en el Séfaj de la Teudat Zehut sin quedar atrapado en una orden de prueba de ADN del Tribunal de Familia (*Tzav B'dikat Rekamot*).",
        "de": "👶 **Öffnen des Leitfadens zur Eintragung von Neugeborenen in den Teudat-Zehut-Sefach & der 300-Tage-Regel (*Nohal 5.2.0004*)!**\n\nErfahren Sie, wie Sie Ihr in Israel geborenes Baby im Sefach der Teudat Zehut eintragen lassen, ohne in die Falle einer DNA-Testanordnung des Familiengerichts (*Tzav B'dikat Rekamot*) zu geraten.",
        "ru": "👶 **Открываем руководство по внесению новорожденного в сефах Теудат-зеут и правилу 300 дней (*Nohal 5.2.0004*)!**\n\nУзнайте, как вписать ребенка, рожденного в Израиле, в сефах Теудат-зеут без попадания под судебный ордер по семейным делам на генетическую экспертизу ДНК (*Tzav B'dikat Rekamot*)."
}
    },
    {
      id: "fx_rent_and_health",
      rx: /(pay rent|transfer money|currency|isratransfer|bank account|wire transfer|שכר דירה|העברת כסף|מט"ח|חשבון בנק|health insurance|kupat cholim|maccabi|clalit|ביטוח בריאות|קופת חולים|מכבי|כללית|медстраховка|оплата аренды)/i,
      weight: 8,
      primary: "term|fx_shield",
      backups: ["term|bridge_health", "obs|8", "term|go_bag"],
      reply: {
        "en": "💸🏥 **Opening the Aliyah Currency Rent Bridge & 60–90 Day Medical Insurance Shield!**\n\n• **Pay Rent in ₪ Without a TZ:** Wire funds and pay your Israeli landlord in Shekels while saving ~2.5% over bank fees.\n• **60–90 Day Medical Bridge:** Get Maccabi/Clalit-network coverage ($1.80–$3/day) while waiting for your Teudat Zehut.",
        "he": "💸🏥 **פותח את גשר המט״ח לתשלום שכר דירה ב-₪ ומגן ביטוח הבריאות ל-60–90 יום!**\n\n• **תשלום שכ״ד ב-₪ ללא ת״ז:** העברת כספים לתשלום שכר דירה בשקלים בחיסכון של כ-2.5% מעמלות הבנקים.\n• **ביטוח בריאות גישור:** כיסוי רפואי ברשת מכבי/כללית בזמן ההמתנה לתעודת זהות.",
        "fr": "💸🏥 **Activation de la passerelle de change pour le loyer de l'Aliyah & Bouclier d'assurance médicale de 60–90 jours !**\n\n• **Payer le loyer en ₪ sans Teoudat Zehout (TZ) :** Transférez des fonds et payez votre propriétaire israélien en shekels tout en économisant environ 2,5 % par rapport aux frais bancaires.\n• **Passerelle médicale de 60–90 jours :** Bénéficiez d'une couverture sur le réseau Maccabi/Clalit (1,80 $–3 $/jour) en attendant votre Teoudat Zehout.",
        "es": "💸🏥 **¡Apertura del puente de divisas para el alquiler de la Aliyá y escudo de seguro médico de 60–90 días!**\n\n• **Pagar el alquiler en ₪ sin Teudat Zehut (TZ):** Transfiera fondos y pague a su arrendador israelí en shekels ahorrando un ~2.5% frente a las comisiones bancarias.\n• **Puente médico de 60–90 días:** Obtenga cobertura de la red Maccabi/Clalit ($1.80–$3/día) mientras espera su Teudat Zehut.",
        "de": "💸🏥 **Eröffnung der Aliyah-Währungsbrücke für Mietzahlungen & 60–90-tägiger Krankenversicherungsschutz!**\n\n• **Miete in ₪ ohne Teudat Zehut (TZ) zahlen:** Überweisen Sie Gelder und zahlen Sie Ihrem israelischen Vermieter in Schekel – bei einer Ersparnis von ca. 2,5 % gegenüber den Bankgebühren.\n• **60–90-tägige medizinische Übergangsabdeckung:** Erhalten Sie Versicherungsschutz im Maccabi/Clalit-Netzwerk ($1.80–$3/Tag), während Sie auf Ihre Teudat Zehut warten.",
        "ru": "💸🏥 **Открытие валютного моста для оплаты аренды при репатриации и страховой щит на первые 60–90 дней!**\n\n• **Оплата аренды в ₪ без Теудат-зеут (ТЗ):** Переводите средства и оплачивайте аренду израильскому арендодателю напрямую в шекелях, экономя около 2.5% по сравнению с банковскими комиссиями.\n• **Медицинский мост на 60–90 дней:** Оформите страховое покрытие в сети больничных касс «Макаби»/«Клалит» ($1.80–$3/день) на период ожидания получения Теудат-зеут."
}
    },
    {
      id: "tourist_survival_work",
      rx: /(work on a tourist|remote work|sustain myself|afford rent|housing|dorm|volunteer|עבודה מרחוק|להתפרנס כתייר|מגורים|התנדבות|удаленная работа|выживание туриста)/i,
      weight: 8,
      primary: "obs|8",
      backups: ["obs|3", "term|fx_shield", "term|bridge_health"],
      reply: {
        "en": "💼 **Opening the Tourist Financial & Housing Survival Guide!**\n\nWorking locally in Israel on a B/2 visa is illegal and kills your file—learn how applicants legally sustain themselves via overseas remote work and slash rent through dorm/caretaker housing.",
        "he": "💼 **פותח את מדריך ההישרדות הכלכלית והמגורים לתיירים בהליך גיור/מעמד!**\n\nעבודה מקומית בישראל באשרת תייר פוסלת את התיק — גלו כיצד להתפרנס כחוק מעבודה מרחוק בחו״ל ולצמצם הוצאות דיור.",
        "fr": "💼 **Ouverture du guide de survie financière et de logement pour touristes !**\n\nTravailler localement en Israël avec un visa B/2 est illégal et détruit votre dossier — découvrez comment les candidats subviennent légalement à leurs besoins grâce au travail à distance à l'étranger et réduisent leur loyer via des logements en dortoir ou de gardiennage.",
        "es": "💼 **¡Abriendo la guía de supervivencia financiera y de vivienda para turistas!**\n\nTrabajar localmente en Israel con una visa B/2 es ilegal y destruye tu expediente; descubre cómo los solicitantes se sustentan legalmente mediante el trabajo remoto en el extranjero y reducen el alquiler a través de dormitorios o viviendas de cuidadores.",
        "de": "💼 **Der Leitfaden zum finanziellen Überleben und Wohnen für Touristen wird geöffnet!**\n\nLokales Arbeiten in Israel mit einem B/2-Visum ist illegal und zerstört Ihre Akte – erfahren Sie, wie sich Antragsteller durch Remote-Arbeit im Ausland legal finanzieren und die Miete durch Wohnheime/Hausmeisterunterkünfte drastisch senken.",
        "ru": "💼 **Открываем руководство по финансовому выживанию и поиску жилья для туристов!**\n\nРабота в Израиле по визе B/2 (Б/2) незаконна и ставит крест на вашем деле (тике) — узнайте, как кандидаты легально обеспечивают себя удаленной работой за границей и сокращают расходы на аренду благодаря проживанию в общежитиях или в качестве смотрителей (хаусситтеров)."
}
    },
    {
      id: "clerk_letter_decoder",
      rx: /(clerk letter|clerk sheet|deficiency|drishat mismachim|30.?day|45.?day|hebrew letter from misrad|דרישת מסמכים|מכתב מפקיד|פענוח מכתב|письмо от чиновника|требование документов)/i,
      weight: 8,
      primary: "obs|4",
      backups: ["tab|4", "hebrew-engine|ash6", "concierge|"],
      reply: {
        "en": "📸 **Opening the Hebrew Clerk Deficiency Sheet Decoder & 30/45-Day Deadline Tracker!**\n\nSnap any Hebrew printout handed to you by a Misrad HaPanim clerk to get an instant translation and start your 25-day safe countdown.",
        "he": "📸 **פותח את מפענח דרישות המסמכים של פקידי משרד הפנים ומחשבון מועדי ההגשה!**\n\nצלמו כל דף דרישת מסמכים שקיבלתם בלשכה לפענוח מיידי והפעלת שעון עצר להגשה בטוחה.",
        "fr": "📸 **Ouverture du Décodeur de Fiche d'Insuffisance du Greffier en Hébreu & Suivi des Délais de 30/45 Jours !**\n\nPrenez en photo n'importe quel document imprimé en hébreu qui vous a été remis par un agent du Misrad HaPanim pour obtenir une traduction instantanée et lancer votre compte à rebours de sécurité de 25 jours.",
        "es": "📸 **¡Abriendo el Decodificador de Requerimientos de Documentos del Funcionario en Hebreo y Seguimiento de Plazos de 30/45 Días!**\n\nFotografíe cualquier documento impreso en hebreo entregado por un funcionario de Misrad HaPanim para obtener una traducción instantánea y activar su cuenta regresiva segura de 25 días.",
        "de": "📸 **Öffnen des Dekodierers für hebräische Sachbearbeiter-Mängellisten & Fristen-Trackers für 30/45 Tage!**\n\nFotografieren Sie jeden hebräischen Ausdruck, den Sie von einem Misrad HaPanim-Mitarbeiter erhalten haben, um eine sofortige Übersetzung zu erhalten und Ihren sicheren 25-Tage-Countdown zu starten.",
        "ru": "📸 **Открываем декодер бланка требований (дефицит-листа) чиновников на иврите и трекер сроков 30/45 дней!**\n\nСфотографируйте любую распечатку на иврите, выданную чиновником в Мисрад ха-Паним, чтобы получить мгновенный перевод и запустить безопасный 25-дневный обратный отсчет."
}
    },
    {
      id: "pricing_passes",
      rx: /(price|pricing|cost|how much|90.?day|lifetime pass|revolut|buy|purchase|unlock|כמה עולה|מחיר|מחירון|תשלום|רכישה|combien coûte|tarif|precio|cuánto cuesta|preis|сколько стоит|цена|тариф)/i,
      weight: 8,
      primary: "pricing|",
      backups: ["concierge|", "hebrew-engine|ash6", "beit-din-150|"],
      reply: {
        "en": "💎 **Opening the Modular Pricing & 23 Services Hub!**\n\nZero monthly subscriptions—unlock only what fits your track:\n• **📄 Statutory Hebrew Forms Engine (All 8 PIBA PDFs):** $89 (90-Day) / $149 (Lifetime)\n• **🕍 Beit Din 700-Q & 56 Songs Suite:** $149 (90-Day) / $249 (Lifetime) — or individual packs from $49\n• **📱 Couples 300-Q 2-Phone Sync:** $129 (90-Day) / $229 (Lifetime)\n• **👑 Full VIP Suites:** $249–$649",
        "he": "💎 **פותח את עמוד המסלולים והמחירים המודולריים (23 שירותים)!**\n\nללא מנויים חודשיים — פתחו רק את המנוע הדרוש לכם:\n• **📄 מנוע 8 טפסי משרד הפנים בעברית:** $89 (ל-90 יום) / $149 (לכל החיים)\n• **🕍 חבילת 700 שאלות בית דין ו-56 שירים:** $149 (ל-90 יום) / $249 (לכל החיים)\n• **📱 סימולטור 300 שאלות שימוע זוגי ב-2 טלפונים:** $129 (ל-90 יום) / $229 (לכל החיים)\n• **👑 חבילות VIP מלאות:** $249–$649",
        "fr": "💎 **Ouverture de la plateforme des tarifs modulaires et des 23 services !**\n\nZéro abonnement mensuel — débloquez uniquement ce qui correspond à votre parcours :\n• **📄 Moteur de formulaires officiels en hébreu (les 8 PDF PIBA) :** $89 (90 jours) / $149 (À vie)\n• **🕍 Suite Beit Din 700 questions & 56 chants :** $149 (90 jours) / $249 (À vie) — ou packs individuels dès $49\n• **📱 Synchro 2 téléphones Couples 300 questions :** $129 (90 jours) / $229 (À vie)\n• **👑 Suites VIP complètes :** $249–$649",
        "es": "💎 **¡Apertura del centro de precios modulares y 23 servicios!**\n\nCero suscripciones mensuales: desbloquea solo lo que se adapte a tu trámite:\n• **📄 Motor de formularios oficiales en hebreo (los 8 PDF de PIBA):** $89 (90 días) / $149 (De por vida)\n• **🕍 Suite Beit Din 700 preguntas y 56 canciones:** $149 (90 días) / $249 (De por vida) — o paquetes individuales desde $49\n• **📱 Sincronización en 2 teléfonos para parejas 300 preguntas:** $129 (90 días) / $229 (De por vida)\n• **👑 Suites VIP completas:** $249–$649",
        "de": "💎 **Eröffnung des modularen Preis- & 23-Services-Hubs!**\n\nKeine monatlichen Abonnements – schalten Sie nur das frei, was zu Ihrem Verfahren passt:\n• **📄 Generator für behördliche hebräische Formulare (alle 8 PIBA-PDFs):** $89 (90 Tage) / $149 (Lebenslang)\n• **🕍 Beit-Din-Paket mit 700 Fragen & 56 Liedern:** $149 (90 Tage) / $249 (Lebenslang) — oder Einzelpakete ab $49\n• **📱 2-Handy-Sync für Paare mit 300 Fragen:** $129 (90 Tage) / $229 (Lebenslang)\n• **👑 Komplette VIP-Pakete:** $249–$649",
        "ru": "💎 **Открытие хаба модульных тарифов и 23 сервисов!**\n\nНикаких ежемесячных подписок — открывайте доступ только к тому, что нужно для вашего трека:\n• **📄 Генератор официальных бланков МВД на иврите (все 8 PDF-форм PIBA):** $89 (на 90 дней) / $149 (бессрочно)\n• **🕍 Комплект для Бейт Дина: 700 вопросов и 56 песен:** $149 (на 90 дней) / $249 (бессрочно) — или отдельные блоки от $49\n• **📱 Синхронизация на 2 телефонах: 300 вопросов для парного собеседования:** $129 (на 90 дней) / $229 (бессрочно)\n• **👑 Полные VIP-пакеты:** $249–$649"
}
    },
    {
      id: "sync_pass_code",
      rx: /(sync device|pass code|6.?char|lost phone|switch phone|login|log in|restore account|סנכרון מכשירים|קוד גישה|איבדתי טלפון|התחברות|синхронизац|код доступа|потерял телефон)/i,
      weight: 9,
      primary: "sync|modal",
      backups: ["profile|vault", "pricing|", "hebrew-engine|ash6"],
      reply: {
        "en": "📲 **Opening Device Sync & Pass Code Recovery!**\n\nLink your WhatsApp number or enter your Permanent Pass Code (or Passport Number) to sync your unlocked passes, form drafts, and uploaded documents across all your devices.",
        "he": "📲 **פותח את חלון סנכרון המכשירים ושחזור קוד הגישה!**\n\nחברו את מספר הוואטסאפ שלכם או הזינו את קוד הגישה הקבוע (או מספר דרכון) לסנכרון מלא של הטפסים והמסמכים בין כל המכשירים.",
        "fr": "📲 **Ouverture de la synchronisation des appareils et de la récupération du code d'accès !**\n\nAssociez votre numéro WhatsApp ou saisissez votre code d'accès permanent (ou votre numéro de passeport) pour synchroniser vos pass débloqués, vos brouillons de formulaires et vos documents téléchargés sur tous vos appareils.",
        "es": "📲 **¡Abriendo la sincronización de dispositivos y recuperación del código de acceso!**\n\nVincula tu número de WhatsApp o introduce tu código de acceso permanente (o número de pasaporte) para sincronizar tus pases desbloqueados, borradores de formularios y documentos subidos en todos tus dispositivos.",
        "de": "📲 **Öffnen der Gerätesynchronisierung & Passcode-Wiederherstellung!**\n\nVerknüpfen Sie Ihre WhatsApp-Nummer oder geben Sie Ihren permanenten Pass-Code (oder Ihre Reisepassnummer) ein, um Ihre freigeschalteten Pässe, Formular-Entwürfe und hochgeladenen Dokumente auf all Ihren Geräten zu synchronisieren.",
        "ru": "📲 **Открываем окно синхронизации устройств и восстановления постоянного кода доступа!**\n\nПривяжите свой номер WhatsApp или введите ваш постоянный код доступа (или номер загранпаспорта) для синхронизации открытых доступов, черновиков анкет и загруженных документов между всеми вашими устройствами."
}
    }
  ];

  // 5. Natural-Language "Cry for Help" Detector (Catches ANY phrasing of a bug, stuck issue, or cry for help)
  const CRY_FOR_HELP_RX = /(not working|doesn.?t work|doesnt work|won.?t work|broken|bug|glitch|error|stuck|wrong field|didn.?t populate|didnt populate|doesn.?t populate|doesnt populate|can.?t upload|cant upload|won.?t upload|failed|crash|freeze|frozen|paid but|already paid|still locked|didn.?t unlock|need a human|talk to a person|speak to someone|real person|help me please|i.?m lost|im lost|so confused|frustrated|urgent help|call me|contact me|something is wrong|issue with|problem with|report a problem|תקלה|בעיה|לא עובד|לא מתמלא|לא מצליח|נתקע|שגיאה|שילמתי ו|עדיין נעול|נציג אנושי|לדבר עם מישהו|תעזרו לי|הלכתי לאיבוד|דחוף|problème|ne fonctionne pas|bloqué|erreur|payé mais|parler à quelqu|no funciona|error|bloqueado|pagué pero|hablar con alguien|funktioniert nicht|fehler|blockiert|bezahlt aber|не работает|ошибка|не загружается|не заполняется|оплатил но|заблокировано|помогите|связаться|человек)/i;

  window.submitPreAiCryForHelp = async function(encodedProblem) {
    const inpEl = document.getElementById("gat-cry-wa-inp");
    const noteEl = document.getElementById("gat-cry-extra-inp");
    const btnEl = document.getElementById("gat-cry-send-btn");
    const stEl = document.getElementById("gat-cry-status");
    const waVal = inpEl ? inpEl.value.trim() : (localStorage.getItem("gat_wa_phone") || "");
    const extraVal = noteEl ? noteEl.value.trim() : "";
    const fullDesc = [decodeURIComponent(encodedProblem || ""), extraVal].filter(Boolean).join(" | ");

    if (!waVal || waVal.replace(/\D/g, "").length < 7) {
      if (inpEl) {
        inpEl.style.borderColor = "#dc2626";
        inpEl.focus();
      }
      if (stEl) {
        stEl.style.display = "block";
        stEl.style.color = "#b91c1c";
        stEl.textContent = "⚠️ Please enter a valid WhatsApp number (with country code) so we can reach you if needed.";
      }
      return;
    }

    try { localStorage.setItem("gat_wa_phone", waVal); } catch (e) {}
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = "⏳ Dispatching...";
    }
    try {
      const res = await fetch(getApiEndpoint(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "report_problem",
          category: "pre_ai_cry_for_help",
          description: fullDesc || "User requested assistance in Pre-AI chat",
          contact: waVal,
          uid: window.gatUid || localStorage.getItem("gat_uid") || "anon",
          lang: getLangCode(),
          pageUrl: window.location.href,
          currentMod: window.currentMod || "landing",
          currentForm: window.activePibaFormKey || "",
          screen: window.innerWidth + "x" + window.innerHeight,
          formSnapshot: window.gatFormsState || {}
        })
      });
      const data = await res.json();
      if (stEl) {
        stEl.style.display = "block";
        stEl.style.color = "#15803d";
        stEl.innerHTML = "✅ <strong>Logged (#" + ((data && data.ticketId) || "OK") + ")!</strong> Your issue and WhatsApp (" + waVal + ") have been forwarded to our technical desk. Keep using the links above—if personal intervention is needed, we will message you on WhatsApp.";
      }
      if (btnEl) btnEl.style.display = "none";
    } catch (err) {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = "🚀 Send to Technical Desk";
      }
      if (stEl) {
        stEl.style.display = "block";
        stEl.style.color = "#b91c1c";
        stEl.textContent = "⚠️ Could not send right now—please check your connection.";
      }
    }
  };

  function buildCryForHelpWidgetTag(userText) {
    return "[[CRY_HELP:" + encodeURIComponent(String(userText || "").slice(0, 500)) + "]]";
  }

  // Upgrade matchPreAiInstantRoute with:
  // 1) Legacy Fiance & Conversion exact routes (with ranked backup links)
  // 2) 22-Intent Weighted Scorer (with #1 Primary Nav + Ordered Backup Links)
  // 3) Natural-Language "Cry for Help" Catcher
  window.matchPreAiInstantRoute = function(rawText, lang) {
    const q = String(rawText || "").trim();
    const ql = q.toLowerCase();
    if (!ql || ql.length > 500) return null;
    const l = getLangCode();
    const pack = (window.GAT_6LANG_PACK && (window.GAT_6LANG_PACK[l] || window.GAT_6LANG_PACK.en)) || {};
    const P = pack.pre_ai || {};
    const isCryForHelp = CRY_FOR_HELP_RX.test(ql);

    // A. Explicit Fiance Triage Button Taps
    if (q.indexOf("FIANCE_IL:") !== -1 || ql.indexOf("fiance_israeli") !== -1) {
      return { routeKey: "fiance_il", reply: P.fiance_il, autoNav: "hebrew-engine|ash6" };
    }
    if (q.indexOf("FIANCE_FJ:") !== -1 || ql.indexOf("fiance_foreign_jew") !== -1) {
      return { routeKey: "fiance_fj", reply: P.fiance_fj, autoNav: "term|go_bag" };
    }
    if (q.indexOf("FIANCE_OT:") !== -1 || ql.indexOf("fiance_other") !== -1) {
      return { routeKey: "fiance_ot", reply: P.fiance_ot, autoNav: "term|overseas_giyur" };
    }

    // B. Private / Overseas Conversion + Marriage Triage
    const hasPrivateOrGiyur = /(gush etzion|גוש עציון|гуш.?эцион|giyur k.?halacha|גיור כהלכה|гиюр ке.?галаха|bnei brak|בני ברק|бней.?брак|karelitz|קרליץ|карелиц|private beit din|private conversion|בית דין פרטי|גיור פרטי|частный гиюр|частный бейт|conversion privée|conversión privada|privater giur|chabad|חב"ד|хабад|badatz|בד"ץ|overseas conversion|converted abroad|rca|consistoire)/.test(ql);
    const hasMarriageOrFiance = /(marry|marriage|fiance|fiancée|finace|wedding|partner|boyfriend|girlfriend|husband|wife|going home|goinghome|חתונה|להתחתן|ארוס|ארוסה|בן זוג|בת זוג|marier|mariage|fiancé|conjoint|casar|casarme|boda|prometido|pareja|heiraten|hochzeit|verlobt|жениться|выйти замуж|свадьб|жених|невест|супруг)/.test(ql);

    if (hasPrivateOrGiyur && hasMarriageOrFiance && P.fiance_ask) {
      return {
        routeKey: "fiance_ask",
        reply: P.fiance_ask + (isCryForHelp ? ("\n\n" + buildCryForHelpWidgetTag(q)) : ""),
        autoNav: ""
      };
    }
    if (hasPrivateOrGiyur && P.priv_bd) {
      return {
        routeKey: "priv_bd",
        reply: P.priv_bd + (isCryForHelp ? ("\n\n" + buildCryForHelpWidgetTag(q)) : ""),
        autoNav: "obs|0"
      };
    }
    if (/(reform conversion|conservative conversion|masorti|non-orthodox|dahan|פסק דין דהן|פס"ד דהן|גיור רפורמי|גיור קונסרבטיבי|дахан|реформист|консервативн|réformé|massorti|reformista|conservador)/.test(ql) && P.dahan) {
      return {
        routeKey: "dahan",
        reply: P.dahan + (isCryForHelp ? ("\n\n" + buildCryForHelpWidgetTag(q)) : ""),
        autoNav: "term|dahan_truth"
      };
    }

    // C. Score All 22 Site Intents
    const scored = [];
    INTENTS.forEach(function(it) {
      const matches = ql.match(new RegExp(it.rx.source, "gi"));
      if (matches && matches.length > 0) {
        scored.push({
          intent: it,
          score: (matches.length * it.weight)
        });
      }
    });
    scored.sort(function(a, b) { return b.score - a.score; });

    if (scored.length > 0) {
      const winner = scored[0].intent;
      const replyBody = (winner.reply && (winner.reply[l] || winner.reply.en)) || "";

      // Build ordered list of Primary + Ranked Backups (excluding duplicates)
      const orderedNavSpecs = [winner.primary];
      scored.slice(1).forEach(function(sItem) {
        if (orderedNavSpecs.indexOf(sItem.intent.primary) === -1) {
          orderedNavSpecs.push(sItem.intent.primary);
        }
      });
      (winner.backups || []).forEach(function(bk) {
        if (orderedNavSpecs.indexOf(bk) === -1) {
          orderedNavSpecs.push(bk);
        }
      });

      const navTags = orderedNavSpecs.slice(0, 4).map(function(spec, idx) {
        const prefix = idx === 0 ? "🎯 Best Match: " : ("🔗 Backup #" + idx + ": ");
        return "[[NAV:" + spec + "|" + prefix + getNavLabel(spec, l) + "]]";
      }).join("\n");

      return {
        routeKey: winner.id,
        reply: replyBody + "\n\n" + navTags + (isCryForHelp ? ("\n\n" + buildCryForHelpWidgetTag(q)) : ""),
        autoNav: winner.primary
      };
    }

    // D. Pure "Cry for Help" / Stuck User / Bug Report (even if no specific module keyword was named)
    if (isCryForHelp) {
      const cryHeader = l === "he"
        ? "🛠️ **זיהינו שנתקלתם בבעיה או שאתם זקוקים לעזרה!**\n\n1. קודם כל, הנה הקישורים המהירים לכל המנועים המרכזיים באתר למקרה שחיפשתם אחד מהם.\n2. **אם עדיין משהו לא עובד או נתקע:** הזינו את מספר הוואטסאפ שלכם בתיבה למטה — המערכת תשלח מיד את פרטי הבעיה שכתבתם לצוות הפיתוח שלנו, ואם יידרש טיפול אישי נחזור אליכם בוואטסאפ:"
        : "🛠️ **I Caught Your Cry for Help!**\n\n1. First, here are quick-jump links to our core engines in case you are looking for a specific tool.\n2. **Still stuck or found a bug?** Drop your WhatsApp number below—our system will immediately dispatch what you just wrote to our engineering desk, and if human intervention is needed after our automated checks, we will reach out to you on WhatsApp:";
      const fallbackNavs = [
        "[[NAV:profile|vault|🎯 1. Open My Profile & Uploaded Docs Vault]]",
        "[[NAV:hebrew-engine|ash6|🔗 2. Open 8 PIBA Hebrew Forms Engine]]",
        "[[NAV:sync|modal|🔗 3. Sync Devices / Recover Pass Code]]"
      ].join("\n");
      return {
        routeKey: "cry_for_help",
        reply: cryHeader + "\n\n" + fallbackNavs + "\n\n" + buildCryForHelpWidgetTag(q),
        autoNav: ""
      };
    }

    // E. Lost Visitor / General "Where do I start / What do I need" Query
    if (/(where do i start|how does this work|what do i need|lost|help|guide|איפה מתחילים|איך זה עובד|מה אני צריך|comment commencer|por dónde empiezo|wie fange ich an|с чего начать)/i.test(ql)) {
      const startHeader = l === "he"
        ? "🧭 **ברוכים הבאים! כך תמצאו בדיוק את מה שאתם צריכים ב-30 שניות:**\n\nפתחנו עבורכם את אבחון 3 המסלולים בדף הבית. בחרו את המסלול שלכם או דלגו ישירות לאחד הכלים הבאים (מדורגים לפי התאמה):"
        : "🧭 **Here Is How to Find Exactly What You Need in 30 Seconds:**\n\nWe've opened the 3-Track Diagnostic Playbook for you—or tap any of our top modules below (ordered by match):";
      const startNavs = [
        "[[NAV:tab|0|🎯 1. Start: 3-Button Track Diagnostic Playbook]]",
        "[[NAV:hebrew-engine|ash6|🔗 2. Auto-Fill All 8 Hebrew PIBA Forms]]",
        "[[NAV:obs|1|🔗 3. The 5 Mandatory Apostilled Docs & 180d Clock]]",
        "[[NAV:pricing||🔗 4. View All 23 Digital Passes & Concierge Pricing]]"
      ].join("\n");
      return {
        routeKey: "general_start",
        reply: startHeader + "\n\n" + startNavs,
        autoNav: "tab|0"
      };
    }

    return null;
  };
})();


// ============================================================================
// UNIFIED PRE-AI & PAID-MEMBER ROUTER + CROSS-PAGE AUTO-NAVIGATOR (V2)
} catch (_gatBlkErr_18) {
  console.error('[GAT Block 18 Runtime Boundary Caught Error]:', _gatBlkErr_18);
}


/* ==================== [GAT ISOLATED BLOCK 19 (L6320..L6763)] ==================== */
try {
// ============================================================================
(function initUnifiedSmartRouterV2() {
  function getLangCode() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].includes(pathLang)) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  function getApiEndpoint() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  // Check if current user holds an active paid pass
  window.isGatUserPaid = function() {
    try {
      if (typeof window.isProUnlocked === "function" && window.isProUnlocked()) return true;
      if (typeof window.hasFormsEngineAccess === "function" && window.hasFormsEngineAccess()) return true;
      if (localStorage.getItem("gat_pro_unlocked") === "1") return true;
      const tier = String(localStorage.getItem("gat_tier") || "").trim();
      if (tier && tier !== "free" && tier !== "guest" && tier !== "none") return true;
    } catch (e) {}
    return false;
  };

  // Dock/peek mode so when auto-nav opens a popup or form behind the chat, the user can see BOTH!
  function ensurePeekModeStyles() {
    if (document.getElementById("gat-hd-peek-css")) return;
    const st = document.createElement("style");
    st.id = "gat-hd-peek-css";
    st.textContent = `
      #gat-hd-drawer.gat-hd-peek {
        height: min(370px, 52dvh) !important;
        box-shadow: 0 -8px 34px rgba(8, 37, 72, 0.45) !important;
      }
      #gat-hd-wa { display: none !important; }
    `;
    document.head.appendChild(st);
  }

  // Execute Same-Page OR Cross-Page Navigation
  window.gatExecuteSmartNav = function(targetSpec, shouldMinimizeDrawer, isAutoTriggered) {
    ensurePeekModeStyles();
    if (!targetSpec) return;
    const parts = String(targetSpec).split("|");
    const kind = (parts[0] || "").trim();
    const arg = (parts[1] || "").trim();
    const l = getLangCode();
    const homeBase = l === "en" ? "/" : ("/" + l + "/");
    const isOnHomeHub = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
    const isOnAppPage = window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function";

    const drw = document.getElementById("gat-hd-drawer");
    if (shouldMinimizeDrawer && typeof window.toggleGatHelpdesk === "function") {
      window.toggleGatHelpdesk(false, true);
    } else if (isAutoTriggered && drw && drw.classList.contains("open")) {
      drw.classList.add("gat-hd-peek");
    }

    function redirectWithChatRestore(url) {
      try {
        if (isAutoTriggered) {
          sessionStorage.setItem("gat_reopen_hd_after_nav", "1");
        }
      } catch (e) {}
      setTimeout(function() {
        window.location.href = url;
      }, isAutoTriggered ? 320 : 10);
    }

    if (kind === "obs") {
      if (isOnHomeHub && typeof window.openObstacle === "function") {
        window.openObstacle(Number(arg) || 0);
      } else {
        redirectWithChatRestore(homeBase + "?obs=" + encodeURIComponent(arg || "0"));
      }
      return;
    }
    if (kind === "term") {
      if (isOnHomeHub && typeof window.openTerm === "function") {
        window.openTerm(arg || "go_bag");
      } else {
        redirectWithChatRestore(homeBase + "?term=" + encodeURIComponent(arg || "go_bag"));
      }
      return;
    }
    if (kind === "tab") {
      const tIdx = Number(arg) || 0;
      if (isOnHomeHub && typeof window.switchTab === "function") {
        window.switchTab(tIdx);
      } else {
        redirectWithChatRestore(homeBase + "?tab=" + tIdx);
      }
      return;
    }
    if (kind === "profile") {
      if (typeof window.openGatProfileModal === "function") {
        window.openGatProfileModal();
      }
      return;
    }
    if (kind === "sync") {
      if (typeof window.openDeviceSyncModal === "function") {
        window.openDeviceSyncModal();
      } else {
        redirectWithChatRestore("/app/?sync=1");
      }
      return;
    }
    if (kind === "pricing") {
      const targetUrl = (l === "en" ? "/pricing/" : ("/" + l + "/pricing/")) + (arg ? ("?sku=" + encodeURIComponent(arg) + "&lang=" + l) : ("?lang=" + l));
      if (window.location.pathname.indexOf("/pricing") === 0 && !arg) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        redirectWithChatRestore(targetUrl);
      }
      return;
    }
    if (kind === "concierge") {
      const targetUrl = (l === "en" ? "/concierge-booking/" : ("/" + l + "/concierge-booking/")) + (arg ? ("?sku=" + encodeURIComponent(arg) + "&lang=" + l) : ("?lang=" + l));
      if (window.location.pathname.indexOf("/concierge-booking") === 0 && !arg) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        redirectWithChatRestore(targetUrl);
      }
      return;
    }

    // Otherwise `kind` is an /app/ module (`hebrew-engine`, `beit-din-150`, `couples-sync`, `songs-prayers`, `rabbi-letters`, `vetted-team`)
    let modName = kind;
    if (modName === "beit-din") modName = "beit-din-150";
    if (modName === "couples-sim") modName = "couples-sync";

    if (isOnAppPage) {
      window.openMod(modName);
      if (arg) {
        window.activePibaFormKey = arg;
        setTimeout(function() {
          if (typeof window.selectPibaForm === "function") window.selectPibaForm(arg);
          else if (typeof window.switchActivePibaForm === "function") window.switchActivePibaForm(arg);
          else {
            const btn = document.querySelector('[data-form-key="' + arg + '"], button[onclick*="\'' + arg + '\'"]');
            if (btn && typeof btn.click === "function") btn.click();
          }
        }, 90);
      }
    } else {
      redirectWithChatRestore("/app/?module=" + encodeURIComponent(modName) + (arg ? ("&form=" + encodeURIComponent(arg)) : ""));
    }
  };

  window.gatNavigateAndMinimize = function(modName, formKey, shouldMinimize) {
    window.gatExecuteSmartNav((modName || "hebrew-engine") + "|" + (formKey || ""), shouldMinimize !== false, false);
  };

  // Restore chat drawer in peek mode if we just auto-navigated across pages
  setTimeout(function() {
    try {
      if (sessionStorage.getItem("gat_reopen_hd_after_nav") === "1") {
        sessionStorage.removeItem("gat_reopen_hd_after_nav");
        ensurePeekModeStyles();
        if (typeof window.toggleGatHelpdesk === "function") {
          window.toggleGatHelpdesk(true);
          const drw = document.getElementById("gat-hd-drawer");
          if (drw) drw.classList.add("gat-hd-peek");
        }
      }
    } catch (e) {}
  }, 420);

  // Build "What We Unlock for You When You Upgrade" response for Unpaid Visitors asking execution/custom questions
  function buildUnpaidUpgradeGateResponse(userQuery, l, bestNavSpec) {
    const primarySpec = bestNavSpec || (window.location.pathname.indexOf("/app") === 0 ? ("hebrew-engine|" + (window.activePibaFormKey || "ash6")) : "pricing|");
    if (l === "he") {
      const bodyHe = [
        "🔓 **שמחים לעזור! כדי שנוכל למלא איתכם את השדות, לתרגם לעברית תקנית של משרד הפנים ולהכין עבורכם ניסוחים מותאמים אישית, נדרש מנוי פעיל.**",
        "",
        "המדריכים ואבחון המסלולים באתר פתוחים ב-100% בחינם. **ברגע שתשדרגו לאחד המסלולים שלנו, אני והמערכת נלווה אתכם אישית צעד-אחר-צעד:**",
        "• 📄 **מילוי והחתמת כל 8 טפסי משרד הפנים (PIBA):** העלאת תעודות ומילוי אוטומטי בעברית תקנית בטפסי אש/1, אש/3, אש/6, אש/456, מר/14א׳, מר/14ב׳, נספח א׳ ושאלון קורות חיים ($89 ל-90 יום / $149 לכל החיים).",
        "• ✍️ **ניסוח מכתבי הסבר (מכתב הסבר / הארכת מועד / שיקום) ומכתבי רב ומשפחה מארחת:** מותאמים אישית לתיק שלכם.",
        "• 🕍 **הכנה מלאה לבית הדין:** כל 700 השאלות (כולל 200 שאלות מתקילות של דיינים) + 56 שירי שבת, תפילות וברכות ($149 ל-90 יום / $249 לכל החיים, או חבילות בודדות החל מ-$49).",
        "• 📱 **אימון שימוע זוגי ב-2 טלפונים (300 שאלות):** סנכרון חי בינכם וזיהוי סתירות לפני הראיון בלשכה ($129 ל-90 יום / $229 לכל החיים).",
        "• 🤝 **ליווי אנושי מאומת (הצעת מחיר ב-$0 מראש):** נוטריון סרט אדום, רב מלווה מוכר, מדריכת כלה, או עורך דין מלווה ללשכה.",
        "",
        "[[NAV:pricing||💎 1. צפייה בכל 23 המסלולים ושדרוג מיידי]]",
        "[[NAV:" + primarySpec + "|📄 2. פתיחת הכלי הרלוונטי לתצוגה מקדימה]]",
        "[[NAV:concierge||🤝 3. בקשת הצעת מחיר לנוטריון / רב / עו״ד]]",
        "[[NAV:sync|modal|📲 4. כבר רכשתם? לחצו לסנכרון מכשירים וקוד גישה]]"
      ].join("\n");
      return { routeKey: "unpaid_upgrade_gate", reply: bodyHe, autoNav: primarySpec };
    }

    const bodyEn = [
      "🔓 **I Can Walk You Through Every Detail of That Once You Upgrade Your Pass!**",
      "",
      "All of our statutory playbooks, track diagnostics, and preview cards are 100% free. **As soon as you unlock a pass, I step in to help you execute your file hands-on:**",
      "• 📄 **Fill, Translate & Stamp All 8 Official Hebrew PIBA Forms:** Upload your documents once to auto-fill Forms `Ash/1`, `Ash/3`, `Ash/6`, `Ash/456`, `MR/14a`, `MR/14b`, `Nespach Alef`, and the 11-page `Security CV` in official Clerk Hebrew ($89 90-Day / $149 Lifetime).",
      "• ✍️ **Draft Custom Hebrew Letters & Explanations:** Generate your formal Hebrew *Michtav Hesber* (Explanation Letter), 30-Day Extension Request, Criminal Record Rehabilitation Letter, and Orthodox Rabbi/Host Family reference drafts.",
      "• 🕍 **Master the Beit Din Tribunal (700 Questions & 56 Songs):** Unlock all 4 flashcard decks (Core 200, +200 Curveballs, Men's 150, Women's 150) + all 56 Shabbat Songs, Prayers & Brachot ($149 90-Day / $249 Lifetime, or sub-packs from $49).",
      "• 📱 **Sync on 2 Phones for the 300-Question Couples Interview:** Practice from opposite sides of the couch and catch every mismatch before Misrad HaPanim separates you ($129 90-Day / $229 5-Year Lifetime).",
      "• 👑 **Full Dual-Track VIP Suites ($249–$649) & Vetted Human Team ($0 Upfront Quote):** Red-Ribbon Israeli Notary, Sponsoring Rabbi, Madrichat Kallah, and 1-Hour Lawyer Branch Escort.",
      "",
      "[[NAV:pricing||💎 1. View All 23 Passes & Upgrade Now]]",
      "[[NAV:" + primarySpec + "|🎯 2. Open Tool Preview on Screen]]",
      "[[NAV:concierge||🤝 3. Request Vetted Notary / Rabbi / Lawyer Quote ($0 Upfront)]]",
      "[[NAV:sync|modal|📲 4. Already Upgraded? Sync Devices / Enter Pass Code]]"
    ].join("\n");
    return { routeKey: "unpaid_upgrade_gate", reply: bodyEn, autoNav: primarySpec };
  }

  // Detect broad "Which form do I need?" / "I want to make Aliyah" / "How do I start?" questions
  const WHICH_FORM_RX = /(what form|which form|all forms|8 forms|fill out|forms do i need|איזה טופס|אילו טפסים|למלא טופס|quel formulaire|qué formulario|welches formular|какую анкету|какие анкеты|какую форму)/i;
  const GENERAL_ALIYAH_RX = /(make aliyah|making aliyah|want aliyah|how to aliyah|aliyah process|לעשות עלייה|רוצה לעלות|הליך עלייה|faire son aliyah|hacer aliyá|alija machen|сделать алию|репатриироваться)/i;
  const HANDS_ON_EXECUTION_RX = /(help me fill|how do i fill|what do i put in|what should i write|translate this|translate my|write my letter|draft a letter|draft my|check my answer|in box|in field|section \d|page \d|לעזור לי למלא|מה לכתוב ב|תרגם לי|תכתוב לי מכתב|איך ממלאים את שדה|помогите заполнить|что писать в|переведи|напиши письмо)/i;

  const origMatchPreAi = window.matchPreAiInstantRoute;

  window.matchPreAiInstantRoute = function(rawText, lang) {
    const q = String(rawText || "").trim();
    const ql = q.toLowerCase();
    if (!ql) return null;
    const l = getLangCode();
    const paid = window.isGatUserPaid();

    // 1. Always catch explicit Fiance Triage button taps (FIANCE_IL:, FIANCE_FJ:, FIANCE_OT:)
    if (/^(FIANCE_IL:|FIANCE_FJ:|FIANCE_OT:)/i.test(q) && typeof origMatchPreAi === "function") {
      return origMatchPreAi(rawText, lang);
    }

    // 2. Always catch Human Escalation / Paid-Unlock / Bug / Cry for Help (for both paid and unpaid users)
    if (/(human|person|agent|representative|someone|operator|talk to|speak to|speak with|paid|unlock|still locked|didn.?t unlock|didnt unlock|can.?t unlock|cant unlock|revolut|receipt|not working|doesn.?t work|doesnt work|won.?t work|broken|bug|glitch|error|stuck|wrong field|didn.?t populate|didnt populate|doesn.?t populate|doesnt populate|can.?t upload|cant upload|won.?t upload|נציג|אנושי|בן אדם|מישהו|לדבר עם|שילמתי|נעול|לפתוח|תקלה|בעיה|לא עובד|לא מתמלא|נתקע|שגיאה|humain|personne|payé|bloqué|problème|humano|persona|pagué|bloqueado|problema|mensch|jemand|bezahlt|fehler|человек|оператор|оплатил|заблокирован|не работает|ошибка)/i.test(ql)) {
      if (typeof origMatchPreAi === "function") {
        const hit = origMatchPreAi(rawText, lang);
        if (hit) return hit;
      }
    }

    // 3. IF USER IS PAID: Step out of the way so our calibrated backend assistant answers their specific question!
    if (paid) {
      return null;
    }

    // 4. IF USER IS UNPAID:
    //    4A. If they ask for hands-on form filling, translation, or letter writing -> Show Upgrade Gate + Open Tool Preview!
    if (HANDS_ON_EXECUTION_RX.test(ql)) {
      let bestTarget = "hebrew-engine|ash6";
      if (/ash\s*\/?\s*1|charigim|חריגים/i.test(ql)) bestTarget = "hebrew-engine|ash1";
      else if (/ash\s*\/?\s*3|extension|הארכת/i.test(ql)) bestTarget = "hebrew-engine|ash3";
      else if (/456|shinui|aliyah|עלייה/i.test(ql)) bestTarget = "hebrew-engine|ash456";
      else if (/mr\s*\/?\s*14|zehut|זהות/i.test(ql)) bestTarget = "hebrew-engine|mr14a";
      else if (/nespach|נספח/i.test(ql)) bestTarget = "hebrew-engine|nespach_alef";
      else if (/security|cv|קורות חיים/i.test(ql)) bestTarget = "hebrew-engine|sec_cv";
      else if (/rabbi|letter|מכתב/i.test(ql)) bestTarget = "rabbi-letters|";
      return buildUnpaidUpgradeGateResponse(q, l, bestTarget);
    }

    //    4B. "What form do I need to fill out?" -> Complete 8-Form Breakdown + Auto-Nav to Forms Engine
    if (WHICH_FORM_RX.test(ql)) {
      const formGuideEn = [
        "📄 **Which Official Misrad HaPanim (PIBA) Form Do You Need? (Opening the 8-Form Engine for You Now):**",
        "",
        "• **💍 Married to an Israeli Citizen (*Nohal 5.2.0008*):** File **Form Ash/6** (6-page Spousal Dossier) + **11-Page Security CV**.",
        "• **💑 Unmarried Partner of an Israeli (*Nohal 5.2.0009*):** File **Form Ash/6** + **Nespach Alef** (13-Clause Affidavit) + **Security CV**.",
        "• **🏛️ Tourist Applying for State Giyur (*Va'adat Charigim*):** File **Form Ash/1** + **Form Ash/3** (Visa Extension / A/2 Student) + Hebrew *Michtav Hesber*.",
        "• **✈️ Making Aliyah from Inside Israel (*Shinui Ma'amad* • *Nohal 5.2.0001*):** File **Form Ash/456** + **Form MR/14a** (First Teudat Zehut) + **Form MR/14b** (Passport Declaration).",
        "",
        "[[NAV:hebrew-engine|ash6|🎯 1. Open Statutory Hebrew 8-Forms Engine]]",
        "[[NAV:obs|1|🔗 2. Backup: The 5 Mandatory Apostilled Homeland Docs]]",
        "[[NAV:pricing||🔗 3. Backup: Unlock 8-Forms Auto-Filler ($89 90-Day / $149 Lifetime)]]",
        "[[NAV:concierge||🔗 4. Backup: Book Red-Ribbon Notary or 1-Hr Lawyer Escort]]"
      ].join("\n");
      const formGuideHe = [
        "📄 **איזה טופס של משרד הפנים (PIBA) אתם צריכים למלא? (פותח עבורכם את מנוע 8 הטפסים):**",
        "",
        "• **💍 נשואים לאזרח/ית ישראלי/ת (נוהל 5.2.0008):** **טופס אש/6** (6 עמ׳) + **שאלון קורות חיים (11 עמ׳)**.",
        "• **💑 ידועים בציבור (נוהל 5.2.0009):** **טופס אש/6** + **תצהיר נספח א׳** + **שאלון קורות חיים**.",
        "• **🏛️ תיירים המבקשים גיור ממלכתי (ועדת חריגים):** **טופס אש/1** + **טופס אש/3** (הארכת אשרה / א/2) + מכתב הסבר.",
        "• **✈️ עלייה מתוך ישראל (שינוי מעמד • נוהל 5.2.0001):** **טופס אש/456** + **טופס מר/14א׳** (ת״ז ראשונה) + **טופס מר/14ב׳**.",
        "",
        "[[NAV:hebrew-engine|ash6|🎯 1. פתיחת מנוע 8 טפסי משרד הפנים בעברית]]",
        "[[NAV:obs|1|🔗 2. מדריך: 5 תעודות האפוסטיל ושעון 180 הימים]]",
        "[[NAV:pricing||🔗 3. פתיחת מנוי מנוע הטפסים ($89 ל-90 יום / $149 לכל החיים)]]",
        "[[NAV:concierge||🔗 4. הזמנת תרגום נוטריוני או ליווי עו״ד ללשכה]]"
      ].join("\n");
      return {
        routeKey: "which_form_guide",
        reply: l === "he" ? formGuideHe : formGuideEn,
        autoNav: "hebrew-engine|ash6"
      };
    }

    //    4C. "I want to make Aliyah" / General Aliyah Route
    if (GENERAL_ALIYAH_RX.test(ql) && !/(gush etzion|private|dahan|spousal|married)/i.test(ql)) {
      const aliyahEn = [
        "✈️ **Your Complete Aliyah Playbook (Abroad Go-Bag vs. In-Israel *Shinui Ma'amad*):**",
        "",
        "1. **Still Abroad?** Pull all **5 double-Apostilled civil documents** (Long-Form Birth Cert with both parents, FBI/Police Check <180d, Single/Marital Proof, Orthodox *Ishur Yahadut*) into your carry-on Go-Bag before boarding.",
        "2. **Already in Israel on a Tourist Visa (*Shinui Ma'amad* • *Nohal 5.2.0001*)?** File **Form Ash/456** (exempt from the 955₪ fee under Sec. ג.7) + **MR/14a & MR/14b**. Watch out for the **24-Month *Sal Klita* Cliff** (>24 cumulative months in Israel in the last 3 years forfeits ~21,700₪)!",
        "",
        "[[NAV:term|five_docs|🎯 1. Best Match: 5 Apostilled Docs & 24-Mo Sal Klita Guide]]",
        "[[NAV:hebrew-engine|ash456|🔗 2. Backup: Open Form Ash/456 & MR/14 In-Israel Aliyah Engine]]",
        "[[NAV:term|go_bag|🔗 3. Backup: 7-Day Pre-Flight Go-Bag Checklist]]",
        "[[NAV:term|fx_shield|🔗 4. Backup: Pay Rent in ₪ & 60–90d Bridge Health Insurance]]"
      ].join("\n");
      const aliyahHe = [
        "✈️ **המדריך המלא לעלייה לישראל (תיק חירום מחו״ל או שינוי מעמד מתוך ישראל):**",
        "",
        "1. **עדיין בחו״ל?** הוציאו ידנית את כל **5 תעודות המקור עם חותמת אפוסטיל** (תעודת לידה מורחבת עם שמות שני ההורים, תעודת יושר <180 יום, תמצית רווקות/נישואין ואישור יהדות אורתודוקסי) לפני הטיסה.",
        "2. **כבר בישראל (שינוי מעמד • נוהל 5.2.0001)?** הגישו **טופס אש/456** (פטור מאגרת 955 ₪ לפי סעיף ג.7) + **טופס מר/14א׳ ומר/14ב׳**. שימו לב לכלל **24 החודשים של סל קליטה**!",
        "",
        "[[NAV:term|five_docs|🎯 1. התאמה מלאה: מדריך 5 תעודות האפוסטיל וכלל 24 חודשי סל קליטה]]",
        "[[NAV:hebrew-engine|ash456|🔗 2. פתיחת מנוע טופס אש/456 ומר/14 לעלייה מתוך ישראל]]",
        "[[NAV:term|go_bag|🔗 3. רשימת תיק חירום לטיסה (Go-Bag)]]",
        "[[NAV:term|fx_shield|🔗 4. תשלום שכ״ד ב-₪ וביטוח בריאות גישור ל-60–90 יום]]"
      ].join("\n");
      return {
        routeKey: "general_aliyah_guide",
        reply: l === "he" ? aliyahHe : aliyahEn,
        autoNav: "term|five_docs"
      };
    }

    //    4D. Run the 22-Intent Weighted Scorer
    if (typeof origMatchPreAi === "function") {
      const scoredHit = origMatchPreAi(rawText, lang);
      if (scoredHit) return scoredHit;
    }

    //    4E. Catch-All for Any Other Unpaid Question (Zero Paid Backend Calls for Unpaid Visitors!)
    return buildUnpaidUpgradeGateResponse(q, l, "tab|0");
  };

  // Unified sendGatHelpdeskMsg that runs on BOTH `/` and `/app/` and executes Auto-Nav!
  window.sendGatHelpdeskMsg = async function(optionalText, overrideMod, overrideForm) {
    ensurePeekModeStyles();
    const l = getLangCode();
    const inp = document.getElementById("gat-hd-input");
    const msgs = document.getElementById("gat-hd-msgs");
    const text = (optionalText || (inp ? inp.value : "")).trim();
    if (!text || !msgs) return;
    if (!optionalText && inp) inp.value = "";

    const uBub = document.createElement("div");
    uBub.className = "gat-hd-bubble user";
    uBub.textContent = text.replace(/^(FIANCE_IL:|FIANCE_FJ:|FIANCE_OT:|\[fiance_[^\]]+\])\s*/i, "");
    msgs.appendChild(uBub);

    const loadingBub = document.createElement("div");
    loadingBub.className = "gat-hd-bubble bot";
    loadingBub.innerHTML = '<div class="gat-hd-typing-indicator" aria-label="Thinking">' + '<span class="gat-hd-typing-spark">✨</span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '<span class="gat-hd-typing-dot"></span>' + '</div>';
    msgs.appendChild(loadingBub);
    msgs.scrollTop = msgs.scrollHeight;

    const tObj = { jumpReadBtn: l === "he" ? "📖 מזער וצפה בעמוד (לחצו ✨ לחזרה)" : "📖 Minimize & Read Page (Tap ✨ to Resume)" };
    const preAiHit = window.matchPreAiInstantRoute(text, l);

    if (preAiHit) {
      const cleanUserText = uBub.textContent;
      const parsedPre = (window.gatParseReplyAndBuildHtml || function(r){ return { html: r }; })(preAiHit.reply, tObj);
      loadingBub.innerHTML = parsedPre.html;
      try {
        const nextHistPre = (window._gatHelpdeskHistory || []).concat([
          { role: "user", text: cleanUserText },
          { role: "model", text: preAiHit.reply, routeKey: preAiHit.routeKey || "" }
        ]).slice(-10);
        window._gatHelpdeskHistory = nextHistPre;
        localStorage.setItem("gat_helpdesk_hist_v2", JSON.stringify(nextHistPre));
      } catch (e) {}

      // Execute Auto-Navigation (Same-Page OR Cross-Page) when `autoNav` is set!
      const targetSpec = preAiHit.autoNav || (parsedPre.navMod ? (parsedPre.navMod + "|" + (parsedPre.navForm || "")) : "");
      if (targetSpec && typeof window.gatExecuteSmartNav === "function") {
        window.gatExecuteSmartNav(targetSpec, false, true);
      }
      setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 8); }, 30);
      return;
    }

    // Paid Member Backend Call
    try {
      const res = await fetch(getApiEndpoint(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "helpdesk_chat",
          uid: window.gatUid || localStorage.getItem("gat_uid") || "anon",
          lang: l,
          currentMod: overrideMod || window.currentMod || "landing",
          currentForm: overrideForm || window.activePibaFormKey || "ash1",
          formSnapshot: (function() {
            const st = window.gatFormsState || {};
            return {
              activeForm: overrideForm || window.activePibaFormKey || "ash1",
              visaType: st.pf_current_visa_type || "",
              visaExpiry: st.pf_visa_expiry_date || "",
              entryDate: st.pf_entry_date_il || "",
              maritalStatus: st.pf_marital || st.pf_marital_status || "",
              countryOfBirth: st.pf_birth_country || ""
            };
          })(),
          message: text,
          history: window._gatHelpdeskHistory || []
        })
      });
      const data = await res.json();
      const rawReply = (data && data.reply) ? data.reply : "";
      const parsed = (window.gatParseReplyAndBuildHtml || function(r){ return { html: r }; })(rawReply, tObj);
      loadingBub.innerHTML = parsed.html;

      try {
        const nextHist = (window._gatHelpdeskHistory || []).concat([
          { role: "user", text: text },
          { role: "model", text: rawReply }
        ]).slice(-10);
        window._gatHelpdeskHistory = nextHist;
        localStorage.setItem("gat_helpdesk_hist_v2", JSON.stringify(nextHist));
      } catch (e) {}

      const autoSpec = (parsed.navMod && parsed.navMod !== "paywall" && parsed.navMod !== "pricing" && parsed.navMod !== "concierge")
        ? (parsed.navMod + "|" + (parsed.navForm || ""))
        : (window._lastScoredAutoNavSpec || "");
      if (autoSpec && typeof window.gatExecuteSmartNav === "function") {
        const spParts = String(autoSpec).split("|");
        const spKind = spParts[0];
        const onHome = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
        const onApp = window.location.pathname.indexOf("/app") === 0 && typeof window.openMod === "function";
        if ((onHome && ["obs", "term", "tab"].includes(spKind)) || (onApp && !["obs", "term", "tab", "pricing", "concierge"].includes(spKind))) {
          window.gatExecuteSmartNav(autoSpec, false, true);
        }
      }
    } catch (err) {
      const fallback = buildUnpaidUpgradeGateResponse(text, l, "tab|0");
      const parsedFb = (window.gatParseReplyAndBuildHtml || function(r){ return { html: r }; })(fallback.reply, tObj);
      loadingBub.innerHTML = parsedFb.html;
    }
    setTimeout(function() { msgs.scrollTop = Math.max(0, loadingBub.offsetTop - 8); }, 30);
  };
})();


// ============================================================================
// SINGLE SOURCE OF TRUTH FOR LOGIN, UID, PASS CODE & CLOUD SYNC (window.GAT_AUTH)
} catch (_gatBlkErr_19) {
  console.error('[GAT Block 19 Runtime Boundary Caught Error]:', _gatBlkErr_19);
}


/* ==================== [GAT ISOLATED BLOCK 20 (L6764..L6990)] ==================== */
try {
// ============================================================================
(function initGatUnifiedAuthAuthority() {
  function normWaDigits(raw) {
    let d = String(raw || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.length === 10 && d.indexOf("05") === 0) d = "972" + d.slice(1);
    else if (d.length === 9 && d.indexOf("5") === 0) d = "972" + d;
    return d.length >= 8 ? d : "";
  }

  // Mirror all legacy & current localStorage keys so every script sees the exact same state
  window.syncAllGatAuthStorageKeys = function(opts) {
    opts = opts || {};
    try {
      // 1. WhatsApp Phone
      const rawWa = opts.waPhone || localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
      const wa = normWaDigits(rawWa);
      if (wa) {
        localStorage.setItem("gat_verified_wa_phone", wa);
        localStorage.setItem("gat_wa_phone", wa);
      }

      // 2. Pass Code
      const rawCode = String(opts.passCode || localStorage.getItem("gat_permanent_pass_code") || localStorage.getItem("gat_pass_code") || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (rawCode && rawCode.length >= 5) {
        localStorage.setItem("gat_permanent_pass_code", rawCode);
        localStorage.setItem("gat_pass_code", rawCode);
      }

      // 3. Master UID (Never let an anonymous random UID overwrite a verified `wa_...` UID!)
      let storedUid = opts.uid || localStorage.getItem("gat_uid") || window.gatUid || "";
      if (wa && (!storedUid || storedUid.indexOf("wa_") !== 0)) {
        storedUid = "wa_" + wa;
      }
      if (storedUid && storedUid !== "anon") {
        localStorage.setItem("gat_uid", storedUid);
        window.gatUid = storedUid;
      }

      // 4. Email (if Google / backup email linked)
      const em = opts.email || localStorage.getItem("gat_user_email") || "";
      if (em && em.indexOf("@") !== -1) {
        localStorage.setItem("gat_user_email", em.trim());
      }

      // 5. Custom Token (for cross-page Firebase Auth sign-in)
      if (opts.customToken) {
        localStorage.setItem("gat_auth_custom_token", opts.customToken);
      }

      // 6. Pro Unlocked & Tier Mirroring
      const rawPro = opts.unlocked !== undefined ? Boolean(opts.unlocked) : (
        localStorage.getItem("gat_pro_unlocked") === "true" ||
        localStorage.getItem("gat_pro_unlocked") === "1"
      );
      if (rawPro) {
        localStorage.setItem("gat_pro_unlocked", "true");
      }
      const rawTier = opts.tier || localStorage.getItem("gat_pro_tier") || localStorage.getItem("gat_unlocked_tier") || localStorage.getItem("gat_tier") || "";
      if (rawTier && rawTier !== "free" && rawTier !== "guest") {
        localStorage.setItem("gat_pro_tier", rawTier);
        localStorage.setItem("gat_unlocked_tier", rawTier);
        localStorage.setItem("gat_tier", rawTier);
      }
      if (opts.deviceAuthToken) {
        localStorage.setItem("gat_device_auth_tok", opts.deviceAuthToken);
      }
      if (opts.entitlementsMap && typeof opts.entitlementsMap === "object" && Object.keys(opts.entitlementsMap).length > 0) {
        localStorage.setItem("gat_entitlements_v2", JSON.stringify(opts.entitlementsMap));
        localStorage.setItem("gat_entitlements_map", JSON.stringify(opts.entitlementsMap));
      } else if (rawPro && rawTier && !localStorage.getItem("gat_entitlements_v2")) {
        const synth = {};
        synth[rawTier] = { exp: 0, ts: Date.now() };
        localStorage.setItem("gat_entitlements_v2", JSON.stringify(synth));
        localStorage.setItem("gat_entitlements_map", JSON.stringify(synth));
      }
    } catch (e) {}
  };

  // Definitive check: Is the user logged into a real account (WhatsApp, Pass Code, or Google)?
  window.isGatUserLoggedIn = function() {
    try {
      window.syncAllGatAuthStorageKeys();
      const wa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
      if (wa && wa.length >= 8) return true;
      const code = localStorage.getItem("gat_permanent_pass_code") || localStorage.getItem("gat_pass_code") || "";
      if (code && code.length >= 5) return true;
      const uid = localStorage.getItem("gat_uid") || window.gatUid || "";
      if (uid && uid.indexOf("wa_") === 0) return true;
      const em = localStorage.getItem("gat_user_email") || "";
      if (em && em.indexOf("@") !== -1) return true;
      if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
        const u = firebase.auth().currentUser;
        if (!u.isAnonymous) return true;
        if (u.uid && u.uid.indexOf("wa_") === 0) return true;
      }
    } catch (e) {}
    return false;
  };

  window.getGatUserDisplayLabel = function() {
    try {
      window.syncAllGatAuthStorageKeys();
      const wa = localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "";
      const code = localStorage.getItem("gat_permanent_pass_code") || "";
      const em = localStorage.getItem("gat_user_email") || "";
      const u = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth().currentUser : null;
      const emailStr = em || (u && u.email) || "";
      const parts = [];
      if (wa) parts.push("+" + wa);
      else if (emailStr) parts.push(emailStr);
      if (code) parts.push("Pass: " + code);
      if (parts.length > 0) return parts.join(" • ");
      const uid = localStorage.getItem("gat_uid") || window.gatUid || "";
      if (uid && uid.indexOf("wa_") === 0) return "+" + uid.slice(3);
    } catch (e) {}
    return "";
  };

  // Restore full server session if the user has a Pass Code or Verified WhatsApp in localStorage
  window.restoreGatSessionFromServerIfNeeded = async function() {
    window.syncAllGatAuthStorageKeys();
    if (!window.isGatUserLoggedIn()) return;
    if (window._gatRestoringSession) return;
    window._gatRestoringSession = true;
    try {
      const uid = localStorage.getItem("gat_uid") || window.gatUid || "";
      const wa = localStorage.getItem("gat_verified_wa_phone") || "";
      const code = localStorage.getItem("gat_permanent_pass_code") || "";
      const apiUrl = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
        ? "https://giyuraliyahtrack.com/api/auditDoc"
        : "/api/auditDoc";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "restore_wa_session",
          uid: uid,
          waPhone: wa,
          passCode: code
        })
      });
      const data = await res.json();
      if (data && data.ok && data.masterUid) {
        window.syncAllGatAuthStorageKeys({
          uid: data.masterUid,
          waPhone: data.whatsappDigits || wa,
          passCode: data.passCode || code,
          customToken: data.customToken || "",
          unlocked: data.userData && data.userData.unlocked,
          tier: data.userData && data.userData.tier
        });
        if (data.customToken && typeof firebase !== "undefined" && firebase.auth) {
          const curU = firebase.auth().currentUser;
          if (!curU || curU.isAnonymous || curU.uid !== data.masterUid) {
            try { await firebase.auth().signInWithCustomToken(data.customToken); } catch (e) {}
          }
        }
        if (data.userData && typeof window.applyMergedServerDossierToLocal === "function") {
          window.applyMergedServerDossierToLocal(data.userData);
        }
        window.refreshAllGatAuthIndicators();
      }
    } catch (e) {}
  };

  // Refresh EVERY badge, dot, header, and banner across the page so there is ZERO contradiction!
  window.refreshAllGatAuthIndicators = function() {
    window.syncAllGatAuthStorageKeys();
    const loggedIn = window.isGatUserLoggedIn();
    const label = window.getGatUserDisplayLabel();
    const isPro = (typeof window.isGatUserPaid === "function" && window.isGatUserPaid());

    // 1. Top Appbar Profile Dot
    const dot = document.getElementById("appbar-profile-dot");
    if (dot) {
      dot.style.background = loggedIn ? "#22c55e" : "#f59e0b";
      dot.title = loggedIn ? ("Signed In: " + label) : "Guest Device (Tap to Sync)";
    }

    // 2. Sync Modal Account Badge (#sync-acct-badge & #top-sync-lbl)
    const badge = document.getElementById("sync-acct-badge");
    const topLbl = document.getElementById("top-sync-lbl");
    if (badge) {
      if (loggedIn) {
        badge.innerHTML = "✅ <strong>Signed In &amp; Cloud Synced:</strong> " + (label || "Active Account") +
          (isPro ? ' <span style="background:#059669;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.72rem;margin-inline-start:6px;">PRO</span>' : '');
      } else if (typeof window.deviceHasActiveDataOrPass === "function" && window.deviceHasActiveDataOrPass()) {
        badge.innerHTML = "🟠 <strong>Saved on This Device Only</strong> — Link your WhatsApp or save your Pass Code below to sync across devices.";
      }
    }
    if (topLbl && loggedIn && label) {
      topLbl.textContent = label.split("•")[0].trim();
    }

    // 3. Hide any "Not logged in?" banners when the user IS logged in!
    document.querySelectorAll("[id*='pw-sync-banner'], .pw-sync-banner").forEach(function(el) {
      el.style.display = loggedIn ? "none" : "";
    });

    // 4. Update Master Dossier Card Title in forms_vault.js so it reflects real sync status
    const dosCard = document.getElementById("pf-master-dossier-bar");
    if (dosCard) {
      const hEl = dosCard.querySelector("h3, .dos-title-el, div[style*='font-weight:900']");
      if (hEl && /Synced to Server|מסונכרן לשרת|Synchronisé|Sincronizado|Synchronisiert|Синхронизация|Saved on This Device/i.test(hEl.textContent || "")) {
        const baseTitle = (hEl.textContent || "").replace(/\s*\((?:Synced to Server|Cloud Synced[^)]*|Saved on This Device[^)]*|מסונכרן[^)]*)\)/gi, "").trim();
        hEl.textContent = baseTitle + (loggedIn ? (" (🟢 Cloud Synced" + (label ? ": " + label.split("•")[0].trim() : "") + ")") : " (🟠 Local Device Draft — Tap 👤 to Sync)");
      }
    }
  };

  window.syncAllGatAuthStorageKeys();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      window.refreshAllGatAuthIndicators();
      setTimeout(window.restoreGatSessionFromServerIfNeeded, 250);
    });
  } else {
    window.refreshAllGatAuthIndicators();
    setTimeout(window.restoreGatSessionFromServerIfNeeded, 250);
  }
  setInterval(window.refreshAllGatAuthIndicators, 2500);
})();


// ============================================================================
// CROSS-PAGE INDEXEDDB + LOCALSTORAGE AUTH DETECTOR & GATED PROFILE MODAL (V3)
} catch (_gatBlkErr_20) {
  console.error('[GAT Block 20 Runtime Boundary Caught Error]:', _gatBlkErr_20);
}


/* ==================== [GAT ISOLATED BLOCK 21 (L6991..L7443)] ==================== */
try {
// ============================================================================
(function initCrossPageAuthAndGatedProfileV3() {
  function getLangCode() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].includes(pathLang)) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  function getApiUrl() {
    return (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "https://giyuraliyahtrack.com/api/auditDoc"
      : "/api/auditDoc";
  }

  function normWaDigits(raw) {
    let d = String(raw || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.length === 10 && d.indexOf("05") === 0) d = "972" + d.slice(1);
    else if (d.length === 9 && d.indexOf("5") === 0) d = "972" + d;
    return d.length >= 8 ? d : "";
  }

  // Keep #gat-hd-fab above .bottom-nav on EVERY page (including / where .bottom-nav is native)
  function ensureFabAboveBottomNavCss() {
    if (document.getElementById("gat-fab-above-bnav-css")) return;
    const st = document.createElement("style");
    st.id = "gat-fab-above-bnav-css";
    st.textContent = `
      #gat-hd-fab {
        bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important;
      }
    `;
    document.head.appendChild(st);
  }
  ensureFabAboveBottomNavCss();

  // Inspect Firebase Auth's IndexedDB (`firebaseLocalStorageDb`) directly so pages like `/`
  // and `/pricing/` (which don't load firebase-auth.js) STILL see the logged-in user from `/app/`!
  window.inspectFirebaseAuthIndexedDb = function() {
    return new Promise(function(resolve) {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = window.indexedDB.open("firebaseLocalStorageDb");
        req.onerror = function() { resolve(null); };
        req.onsuccess = function(e) {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("firebaseLocalStorage")) {
            db.close();
            return resolve(null);
          }
          try {
            const tx = db.transaction("firebaseLocalStorage", "readonly");
            const store = tx.objectStore("firebaseLocalStorage");
            const getAllReq = store.getAll();
            getAllReq.onsuccess = function() {
              const rows = getAllReq.result || [];
              db.close();
              for (let i = 0; i < rows.length; i++) {
                const val = rows[i] && rows[i].value;
                if (val && typeof val === "object" && val.uid) {
                  const isReal = (val.isAnonymous === false) || (String(val.uid).indexOf("wa_") === 0) || Boolean(val.email) || Boolean(val.phoneNumber);
                  if (isReal) {
                    return resolve({
                      uid: String(val.uid),
                      email: val.email || "",
                      phone: val.phoneNumber || (String(val.uid).indexOf("wa_") === 0 ? String(val.uid).slice(3) : "")
                    });
                  }
                }
              }
              resolve(null);
            };
            getAllReq.onerror = function() { db.close(); resolve(null); };
          } catch (txErr) {
            db.close();
            resolve(null);
          }
        };
      } catch (err) {
        resolve(null);
      }
    });
  };

  // Enhanced check: Is the user logged into a real account?
  window.isGatUserLoggedIn = function() {
    try {
      if (localStorage.getItem("gat_explicit_logged_out") === "1") return false;
      const wa = normWaDigits(localStorage.getItem("gat_verified_wa_phone") || localStorage.getItem("gat_wa_phone") || "");
      if (wa && wa.length >= 8) return true;
      const code = String(localStorage.getItem("gat_permanent_pass_code") || localStorage.getItem("gat_pass_code") || "").trim();
      if (code && code.length >= 5) return true;
      const uid = String(localStorage.getItem("gat_uid") || window.gatUid || "").trim();
      if (uid && uid.indexOf("wa_") === 0) return true;
      const em = String(localStorage.getItem("gat_user_email") || "").trim();
      if (em && em.indexOf("@") !== -1) return true;
      const admTok = String(localStorage.getItem("gat_admin_session_tok") || "").trim();
      if (admTok && admTok.length > 10) return true;
      if (localStorage.getItem("gat_pro_unlocked") === "true" || localStorage.getItem("gat_pro_unlocked") === "1") return true;
      const entV2 = localStorage.getItem("gat_entitlements_v2") || localStorage.getItem("gat_entitlements_map") || "";
      if (entV2 && entV2 !== "{}" && entV2.length > 4) return true;
      if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
        const u = firebase.auth().currentUser;
        if (!u.isAnonymous || (u.uid && u.uid.indexOf("wa_") === 0)) return true;
      }
    } catch (e) {}
    return false;
  };

  // Boot check: Pull from Firebase Auth IndexedDB or Admin Session Token if localStorage was missing keys
  async function syncCrossPageIdentityOnBoot() {
    if (localStorage.getItem("gat_explicit_logged_out") === "1") return;
    const idbUser = await window.inspectFirebaseAuthIndexedDb();
    if (idbUser && idbUser.uid) {
      if (typeof window.syncAllGatAuthStorageKeys === "function") {
        window.syncAllGatAuthStorageKeys({
          uid: idbUser.uid,
          waPhone: idbUser.phone,
          email: idbUser.email
        });
      }
    }
    const admTok = localStorage.getItem("gat_admin_session_tok") || "";
    const wa = localStorage.getItem("gat_verified_wa_phone") || "";
    const code = localStorage.getItem("gat_permanent_pass_code") || "";
    const uid = localStorage.getItem("gat_uid") || "";

    if ((admTok || wa || code || (uid && uid.indexOf("wa_") === 0)) && (!code || !wa)) {
      try {
        const res = await fetch(getApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "restore_wa_session",
            uid: uid,
            waPhone: wa,
            passCode: code,
            adminSessionToken: admTok
          })
        });
        const data = await res.json();
        if (data && data.ok && data.masterUid) {
          if (typeof window.syncAllGatAuthStorageKeys === "function") {
            window.syncAllGatAuthStorageKeys({
              uid: data.masterUid,
              waPhone: data.whatsappDigits || wa,
              passCode: data.passCode || code,
              customToken: data.customToken || "",
              unlocked: data.userData && data.userData.unlocked,
              tier: data.userData && data.userData.tier
            });
          }
          if (data.userData && typeof window.applyMergedServerDossierToLocal === "function") {
            window.applyMergedServerDossierToLocal(data.userData);
          }
        }
      } catch (e) {}
    }
    if (typeof window.refreshAllGatAuthIndicators === "function") {
      window.refreshAllGatAuthIndicators();
    }
  }
  syncCrossPageIdentityOnBoot();

  // Log Out helper
  window.gatLogOutUser = async function() {
    if (!confirm("Log out of your account on this device?")) return;
    try {
      localStorage.setItem("gat_explicit_logged_out", "1");
      [
        "gat_verified_wa_phone", "gat_wa_phone", "gat_permanent_pass_code", "gat_pass_code",
        "gat_uid", "gat_user_email", "gat_auth_custom_token", "gat_pro_unlocked",
        "gat_pro_tier", "gat_unlocked_tier", "gat_tier", "gat_entitlements_v2",
        "gat_entitlements_map", "gat_admin_session_tok"
      ].forEach(function(k) { localStorage.removeItem(k); });
      window.gatUid = "";
      if (typeof firebase !== "undefined" && firebase.auth) {
        await firebase.auth().signOut();
      }
    } catch (e) {}
    if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
    const m = document.getElementById("gat-profile-modal");
    if (m) window.openGatProfileModal();
  };

  // Inline WhatsApp Send/Verify OTP & PassCode (Dead-Socket-Proof XHR + Auto-Retry + Non-Blocking Token)
  function postGatAuthXhr(url, payload, timeoutMs) {
    return new Promise(function(resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("POST", url + (url.indexOf("?") === -1 ? "?" : "&") + "_ts=" + Date.now(), true);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.setRequestHeader("Cache-Control", "no-cache");
      xhr.timeout = timeoutMs || 8000;
      xhr.onload = function() {
        var d = null;
        try { d = JSON.parse(xhr.responseText || "{}"); } catch (e) {}
        if (!d) return reject(new Error("Server error (HTTP " + xhr.status + ")"));
        resolve({ okHttp: xhr.status >= 200 && xhr.status < 300, data: d });
      };
      xhr.onerror = function() { reject(new Error("Network connection interrupted")); };
      xhr.ontimeout = function() { reject(new Error("Connection timed out")); };
      xhr.send(JSON.stringify(payload));
    });
  }

  async function postGatAuthReliable(payload) {
    var url = getApiUrl();
    try { return await postGatAuthXhr(url, payload, 7000); }
    catch (e1) { return await postGatAuthXhr(url, payload, 9500); }
  }

  function applyVerifiedLoginNow(rec, uData, customToken) {
    window.__gatExplicitLogout = false;
    window.__gatLoginWriteAllowed = true;
    try { sessionStorage.removeItem("gat_wa_otp_pending_v1"); } catch (e) {}
    try { localStorage.removeItem("gat_explicit_logged_out"); } catch (e) {}
    try { localStorage.removeItem("gat_deleted_vault_slots_v1"); } catch (e) {}
    if (typeof window.persistGatAuthVault === "function") window.persistGatAuthVault(rec);
    if (typeof window.syncAllGatAuthStorageKeys === "function") window.syncAllGatAuthStorageKeys(rec);
    if (uData && typeof window.applyMergedServerDossierToLocal === "function") {
      try { window.applyMergedServerDossierToLocal(uData); } catch (e) {}
    }
    if (uData && uData.trackBlueprint && typeof window.applyServerTrackBlueprint === "function") {
      try { window.applyServerTrackBlueprint(uData.trackBlueprint); } catch (e) {}
    }
    if (typeof window.refreshAllGatAuthIndicators === "function") window.refreshAllGatAuthIndicators();
    if (typeof window.gatSyncTopNavbarAuthDot === "function") window.gatSyncTopNavbarAuthDot();
    if (customToken && typeof firebase !== "undefined" && firebase.auth) {
      Promise.race([
        firebase.auth().signInWithCustomToken(customToken),
        new Promise(function(r) { setTimeout(r, 2500); })
      ]).catch(function() {});
    }
    setTimeout(function() { window.__gatLoginWriteAllowed = false; }, 10000);
  }

  window.gatProfSendWaOtp = async function() {
    const inp = document.getElementById("gat-prof-wa-inp");
    const btn = document.getElementById("gat-prof-wa-send-btn");
    const otpBox = document.getElementById("gat-prof-wa-otp-box");
    const msg = document.getElementById("gat-prof-login-msg");
    const rawPhone = inp ? inp.value.trim() : "";
    const digits = normWaDigits(rawPhone);
    if (!digits || digits.length < 8) {
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ Please enter your WhatsApp number."; }
      if (inp) inp.focus();
      return;
    }
    window.__gatLoginWriteAllowed = true;
    if (btn) { btn.disabled = true; btn.textContent = "⏳ Sending 4-Digit Code to WhatsApp..."; }
    try {
      const r = await postGatAuthReliable({ mode: "wa_send_login", phone: digits, lang: (typeof window.getUnifiedGatLang === "function" ? window.getUnifiedGatLang() : getLangCode()) });
      const data = r.data || {};
      if (!r.okHttp || !data.ok) throw new Error(data.error || "Could not send WhatsApp code");
      if (otpBox) otpBox.style.display = "block";
      try { sessionStorage.setItem("gat_wa_otp_pending_v1", JSON.stringify({ phone: rawPhone, masked: data.maskedPhone || ("+" + digits), modal: "profile", ts: Date.now() })); } catch (e) {}
      const codeInp = document.getElementById("gat-prof-wa-code-inp");
      if (codeInp) { codeInp.value = ""; if (!("ontouchstart" in window) && !(navigator.maxTouchPoints > 0)) codeInp.focus(); }
      if (msg) {
        msg.style.display = "block"; msg.style.color = "#047857";
        msg.innerHTML = "✅ Sent to your WhatsApp (<b>" + (data.maskedPhone || ("+" + digits)) + "</b>)! Enter the 4-digit code below (or tap the 1-Click Magic Link):";
      }
      if (btn) { btn.disabled = false; btn.textContent = "↺ Re-Send Code to WhatsApp"; }
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = "📲 Send 4-Digit Login Code to My WhatsApp →"; }
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ " + (err.message || "Error sending code"); }
    }
  };

  let _profOtpInFlight = false;
  window.gatProfVerifyWaOtp = async function() {
    if (_profOtpInFlight) return;
    const inp = document.getElementById("gat-prof-wa-inp");
    const codeInp = document.getElementById("gat-prof-wa-code-inp");
    const btn = document.getElementById("gat-prof-wa-verify-btn");
    const msg = document.getElementById("gat-prof-login-msg");
    let rawPhone = inp ? inp.value : "";
    if (!rawPhone) {
      try { const p = JSON.parse(sessionStorage.getItem("gat_wa_otp_pending_v1") || "null"); if (p && p.phone) { rawPhone = p.phone; if (inp) inp.value = rawPhone; } } catch (e) {}
    }
    const digits = normWaDigits(rawPhone);
    const code = codeInp ? codeInp.value.trim().replace(/\D/g, "") : "";
    if (!digits || code.length < 4) {
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ Please enter the 4-digit code sent to your WhatsApp."; }
      return;
    }
    _profOtpInFlight = true;
    window.__gatLoginWriteAllowed = true;
    if (codeInp) codeInp.blur();
    if (btn) { btn.disabled = true; btn.textContent = "⏳ Verifying & Loading Your Profile..."; }
    try {
      const r = await postGatAuthReliable({
        mode: "wa_verify_login", phone: digits, code: code,
        prevAnonUid: window.gatUid || localStorage.getItem("gat_uid") || "",
        lang: (typeof window.getUnifiedGatLang === "function" ? window.getUnifiedGatLang() : getLangCode())
      });
      const data = r.data || {};
      if (!r.okHttp || !data.ok) throw new Error(data.error || "Invalid or expired code — tap Re-Send Code above");
      const uData = data.userData || {};
      applyVerifiedLoginNow({
        uid: data.masterUid || ("wa_" + digits),
        waPhone: data.whatsappDigits || digits,
        passCode: data.permanentPassCode || data.passCode || uData.permanentPassCode || "",
        customToken: data.customToken || "",
        deviceAuthToken: data.deviceAuthToken || "",
        adminSessionToken: data.adminSessionToken || "",
        unlocked: data.unlocked !== undefined ? data.unlocked : uData.unlocked,
        tier: data.tier || uData.tier || "",
        entitlementsMap: data.entitlementsMap || uData.entitlementsMap || null
      }, uData, data.customToken);
      window.openGatProfileModal();
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = "✅ Verify Code & Open My Profile →"; }
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ " + (err.message || "Verification failed — tap Verify again"); }
    } finally {
      _profOtpInFlight = false;
    }
  };

  let _profPassInFlight = false;
  window.gatProfClaimPassCode = async function() {
    if (_profPassInFlight) return;
    const inp = document.getElementById("gat-prof-passcode-inp");
    const btn = document.getElementById("gat-prof-passcode-btn");
    const msg = document.getElementById("gat-prof-login-msg");
    const clean = String((inp && inp.value) || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (clean.length < 5) {
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ Please enter your Permanent Pass Code."; }
      if (inp) inp.focus();
      return;
    }
    _profPassInFlight = true;
    window.__gatLoginWriteAllowed = true;
    if (btn) { btn.disabled = true; btn.textContent = "⏳ Connecting Profile..."; }
    try {
      const r = await postGatAuthReliable({ mode: "claim_pass", passCode: clean, targetUid: window.gatUid || localStorage.getItem("gat_uid") || "" });
      const data = r.data || {};
      if (!r.okHttp || !data.ok) throw new Error(data.error || "Invalid Pass Code");
      const uData = data.userData || data.mergedData || {};
      const mUid = data.masterUid || uData.uid || "";
      const waDig = data.whatsappDigits || uData.whatsappDigits || (mUid.indexOf("wa_") === 0 ? mUid.slice(3) : "");
      applyVerifiedLoginNow({
        uid: mUid, waPhone: waDig, passCode: clean,
        customToken: data.customToken || "", deviceAuthToken: data.deviceAuthToken || "", adminSessionToken: data.adminSessionToken || "",
        unlocked: data.unlocked !== undefined ? data.unlocked : uData.unlocked,
        tier: data.tier || uData.tier || "", entitlementsMap: data.entitlementsMap || uData.entitlementsMap || null
      }, uData, data.customToken);
      window.openGatProfileModal();
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = "🔑 Connect →"; }
      if (msg) { msg.style.display = "block"; msg.style.color = "#b91c1c"; try { msg.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch(e){} msg.textContent = "⚠️ " + (err.message || "Could not verify Pass Code"); }
    } finally {
      _profPassInFlight = false;
    }
  };

  // Override `window.openGatProfileModal` so:
  // - If NOT logged in (`!window.isGatUserLoggedIn()`): Shows ONLY the Login / Create Profile gate!
  // - If LOGGED IN (`window.isGatUserLoggedIn() === true`): Shows the full Member Profile (Uploaded Docs Vault, 8 PIBA Forms, Pass Code, Settings)!
  const origOpenProfileModal = window.openGatProfileModal;
  window.openGatProfileModal = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    const appDr = document.getElementById("app-drawer");
    if (appDr) appDr.classList.remove("open");

    if (typeof window.syncAllGatAuthStorageKeys === "function") window.syncAllGatAuthStorageKeys();

    // If user IS logged in, render the full Member Profile modal (and add a clean Log Out button)
    if (window.isGatUserLoggedIn()) {
      origOpenProfileModal(e);
      const modal = document.getElementById("gat-profile-modal");
      if (modal) {
        const statusLine = modal.querySelector("div[style*='#4ade80'], div[style*='#fbbf24']");
        const label = (typeof window.getGatUserDisplayLabel === "function" && window.getGatUserDisplayLabel()) || "";
        if (statusLine) {
          statusLine.style.color = "#4ade80";
          statusLine.innerHTML = "🟢 Signed In &amp; Cloud Synced" + (label ? (": <b>" + label + "</b>") : "") +
            ' • <span onclick="event.stopPropagation(); window.gatLogOutUser();" style="text-decoration:underline;color:#fca5a5;cursor:pointer;">Log Out</span>';
        }
      }
      return;
    }

    // USER IS NOT LOGGED IN -> Show ONLY the "Log In / Create Your Profile" screen (hide Vault/Forms content until logged in!)
    let existing = document.getElementById("gat-profile-modal");
    if (existing) existing.remove();

    const l = getLangCode();
    const isRtl = l === "he";
    const modal = document.createElement("div");
    modal.id = "gat-profile-modal"; modal.setAttribute("data-nosnippet", "");
    modal.dir = isRtl ? "rtl" : "ltr";
    modal.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(8,37,72,0.76);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;padding:0;";
    modal.onclick = function(ev) { if (ev.target === modal) modal.remove(); };

    const titleTxt = l === "he" ? "👤 התחברות / יצירת פרופיל אישי" : "👤 Log In or Create Your Profile";
    const subTxt = l === "he"
      ? "התחברו באמצעות וואטסאפ או קוד גישה כדי לפתוח את הפרופיל האישי, כספת המסמכים שהועלו ו-8 טפסי משרד הפנים שלכם:"
      : "Log in with your WhatsApp or Permanent Pass Code to access your Personal Profile, Uploaded Documents Vault, and 8 Stamped PIBA Forms:";

    modal.innerHTML =
      '<div style="width:100%;max-width:500px;max-height:90dvh;background:#ffffff;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -12px 40px rgba(8,37,72,0.4);">' +
        '<div style="background:linear-gradient(135deg,#082548 0%,#0b3b59 100%);color:#ffffff;padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0;">' +
          '<div>' +
            '<div style="font-size:1.05rem;font-weight:900;">' + titleTxt + '</div>' +
            '<div style="font-size:0.75rem;font-weight:800;color:#fbbf24;margin-top:2px;">🟠 Not Logged In — Sign in below to unlock your profile</div>' +
          '</div>' +
          '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove()" style="background:rgba(255,255,255,0.14);color:#ffffff;border:none;width:34px;height:34px;border-radius:50%;font-size:1rem;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div style="padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;-webkit-overflow-scrolling:touch;">' +
          '<div style="font-size:0.84rem;color:#334155;font-weight:700;line-height:1.45;">' + subTxt + '</div>' +
          '<div id="gat-prof-login-msg" style="display:none;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1.5px solid #cbd5e1;font-size:0.8rem;font-weight:800;line-height:1.4;"></div>' +

          // Option 1: WhatsApp Login / Create Profile
          '<div style="background:#f0fdf4;border:2px solid #16a34a;border-radius:14px;padding:14px;">' +
            '<div style="font-weight:900;font-size:0.9rem;color:#14532d;margin-bottom:4px;">📲 1. Log In or Create Profile with WhatsApp</div>' +
            '<div style="font-size:0.76rem;color:#166534;margin-bottom:9px;font-weight:600;">We\'ll send a 4-digit code &amp; 1-Tap Magic Link to your WhatsApp to sync your forms and documents across all devices:</div>' +
            '<input type="tel" id="gat-prof-wa-inp" placeholder="e.g. 052-123-4567 or +1-555-234-5678" style="width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid #86efac;background:#ffffff;font-size:16px;font-weight:700;color:#0f172a;margin-bottom:8px;" />' +
            '<button type="button" id="gat-prof-wa-send-btn" onclick="window.gatProfSendWaOtp()" style="width:100%;background:linear-gradient(135deg,#16a34a 0%,#15803d 100%);color:#ffffff;border:none;border-radius:10px;padding:11px 14px;font-size:0.85rem;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(22,163,74,0.25);">📲 Send 4-Digit Login Code to My WhatsApp →</button>' +
            '<div id="gat-prof-wa-otp-box" style="display:none;margin-top:10px;padding-top:10px;border-top:1.5px dashed #86efac;">' +
              '<input type="text" id="gat-prof-wa-code-inp" maxlength="6" inputmode="numeric" placeholder="Enter 4-Digit Code" style="width:100%;padding:10px 12px;border-radius:10px;border:2px solid #0284c7;background:#ffffff;font-size:1.1rem;font-weight:900;text-align:center;letter-spacing:0.25em;color:#082548;margin-bottom:8px;" />' +
              '<button type="button" id="gat-prof-wa-verify-btn" onclick="window.gatProfVerifyWaOtp()" style="width:100%;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:none;border-radius:10px;padding:11px 14px;font-size:0.86rem;font-weight:900;cursor:pointer;">✅ Verify Code &amp; Open My Profile →</button>' +
            '</div>' +
          '</div>' +

          // Option 2: 6-Character Permanent Pass Code
          '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:14px;">' +
            '<div style="font-weight:900;font-size:0.88rem;color:#082548;margin-bottom:4px;">🔑 2. Have a Permanent Pass Code?</div>' +
            '<div style="font-size:0.75rem;color:#475569;margin-bottom:8px;font-weight:600;">Enter your Permanent Pass Code from your other phone or computer:</div>' +
            '<div style="display:flex;gap:7px;">' +
              '<input type="text" id="gat-prof-passcode-inp" maxlength="8" placeholder="e.g. K7M-9P4" style="flex:1;padding:9px 11px;border-radius:10px;border:1.5px solid #94a3b8;background:#ffffff;font-family:monospace;font-size:16px;font-weight:900;text-transform:uppercase;letter-spacing:0.12em;color:#082548;" />' +
              '<button type="button" id="gat-prof-passcode-btn" onclick="window.gatProfClaimPassCode()" style="background:#082548;color:#ffffff;border:none;border-radius:10px;padding:9px 14px;font-size:0.82rem;font-weight:900;cursor:pointer;white-space:nowrap;">🔑 Connect →</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
  };
})();


// ============================================================================
// 100% 6-LANGUAGE LOCALIZATION FOR PROFILE GATE, CRY-FOR-HELP & PRE-AI ROUTER
} catch (_gatBlkErr_21) {
  console.error('[GAT Block 21 Runtime Boundary Caught Error]:', _gatBlkErr_21);
}


/* ==================== [GAT ISOLATED BLOCK 22 (L7444..L7709)] ==================== */
try {
// ============================================================================
(function initGat6LangCompleteLocalization() {
  function getLang6() {
    const pathLang = (window.location.pathname.split("/")[1] || "").toLowerCase();
    if (["en", "he", "fr", "es", "de", "ru"].includes(pathLang)) return pathLang;
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  const PROF_GATE_I18N = {
    en: {
      title: "👤 Log In or Create Your Profile",
      notLoggedSub: "🟠 Not Logged In — Sign in below to unlock your profile",
      lead: "Log in with your WhatsApp or Permanent Pass Code to access your Personal Profile, Uploaded Documents Vault, and 8 Stamped PIBA Forms:",
      waHead: "📲 1. Log In or Create Profile with WhatsApp",
      waSub: "We'll send a 4-digit code & 1-Tap Magic Link to your WhatsApp to sync your forms and documents across all devices:",
      waPh: "e.g. 052-123-4567 or +1-555-234-5678",
      waBtn: "📲 Send 4-Digit Login Code to My WhatsApp →",
      waSending: "⏳ Sending 4-Digit Code to WhatsApp...",
      waResend: "↺ Re-Send Code to WhatsApp",
      otpPh: "Enter 4-Digit Code",
      otpBtn: "✅ Verify Code & Open My Profile →",
      otpVerifying: "⏳ Verifying & Loading Your Profile...",
      passHead: "🔑 2. Have a Permanent Pass Code?",
      passSub: "Enter your Permanent Pass Code from your other phone or computer:",
      passPh: "e.g. K7M-9P4",
      passBtn: "🔑 Connect →",
      passConnecting: "⏳ Connecting Profile...",
      signedInLbl: "🟢 Signed In & Cloud Synced",
      logOutLbl: "Log Out",
      logOutConfirm: "Log out of your account on this device?",
      errPhone: "⚠️ Please enter a valid WhatsApp number.",
      errOtp: "⚠️ Please enter the 4-digit code sent to your WhatsApp.",
      errPass: "⚠️ Please enter your Permanent Pass Code.",
      sentWa: "✅ Sent to your WhatsApp ({p})! Enter the 4-digit code below (or tap the 1-Click Magic Link in your WhatsApp):",
      sec4Title: "⚙️ 4. Settings & Smart Navigator",
      sec4NavBtn: "✨ Ask 24/7 Smart Site Navigator & Helpdesk"
    },
    he: {
      title: "👤 התחברות / יצירת פרופיל אישי",
      notLoggedSub: "🟠 לא מחובר — התחברו למטה לפתיחת הפרופיל האישי",
      lead: "התחברו באמצעות וואטסאפ או קוד גישה קבוע כדי לפתוח את הפרופיל האישי, כספת המסמכים שהועלו ו-8 טפסי משרד הפנים שלכם:",
      waHead: "📲 1. התחברות או יצירת פרופיל באמצעות וואטסאפ",
      waSub: "נשלח קוד בן 4 ספרות וקישור מהיר לוואטסאפ שלכם לסנכרון מלא של הטפסים והמסמכים בין כל המכשירים:",
      waPh: "לדוגמה: 052-123-4567",
      waBtn: "📲 שלח קוד התחברות (4 ספרות) לוואטסאפ שלי ←",
      waSending: "⏳ שולח קוד בן 4 ספרות לוואטסאפ...",
      waResend: "↺ שלח שוב קוד לוואטסאפ",
      otpPh: "הזינו קוד בן 4 ספרות",
      otpBtn: "✅ אימות קוד ופתיחת הפרופיל שלי ←",
      otpVerifying: "⏳ מאמת וטוען את הפרופיל...",
      passHead: "🔑 2. יש לכם קוד גישה קבוע?",
      passSub: "הזינו את קוד הגישה הקבוע מהטלפון או מהמחשב השני שלכם:",
      passPh: "למשל K7M-9P4",
      passBtn: "🔑 התחבר ←",
      passConnecting: "⏳ מתחבר לפרופיל...",
      signedInLbl: "🟢 מחובר ומסונכרן בענן",
      logOutLbl: "התנתק",
      logOutConfirm: "האם להתנתק מהחשבון במכשיר זה?",
      errPhone: "⚠️ נא להזין מספר וואטסאפ תקין.",
      errOtp: "⚠️ נא להזין את הקוד בן 4 הספרות שנשלח לוואטסאפ.",
      errPass: "⚠️ נא להזין קוד גישה קבוע (למשל K7M-9P4).",
      sentWa: "✅ נשלח לוואטסאפ שלך ({p})! הזינו את הקוד בן 4 הספרות למטה (או לחצו על הקישור הישיר בהודעה):",
      sec4Title: "⚙️ 4. הגדרות וניווט חכם",
      sec4NavBtn: "✨ פתיחת עוזר הניווט והתמיכה 24/7"
    },
    fr: {
      title: "👤 Connexion / Créer Votre Profil",
      notLoggedSub: "🟠 Non connecté — Connectez-vous ci-dessous pour débloquer votre profil",
      lead: "Connectez-vous avec votre WhatsApp ou votre Code d'Accès Permanent pour accéder à votre Profil, votre Coffre de Documents et vos 8 Formulaires PIBA :",
      waHead: "📲 1. Connexion ou Création de Profil via WhatsApp",
      waSub: "Nous vous enverrons un code à 4 chiffres et un lien direct sur WhatsApp pour synchroniser vos formulaires et documents :",
      waPh: "ex. +33-6-12-34-56-78 ou 052-123-4567",
      waBtn: "📲 Recevoir le Code à 4 Chiffres sur WhatsApp →",
      waSending: "⏳ Envoi du code sur WhatsApp...",
      waResend: "↺ Renvoyer le code sur WhatsApp",
      otpPh: "Code à 4 chiffres",
      otpBtn: "✅ Valider & Ouvrir Mon Profil →",
      otpVerifying: "⏳ Vérification en cours...",
      passHead: "🔑 2. Vous avez un Code d'Accès Permanent ?",
      passSub: "Entrez le code permanent depuis votre autre téléphone ou ordinateur :",
      passPh: "ex. K7M-9P4",
      passBtn: "🔑 Connecter →",
      passConnecting: "⏳ Connexion...",
      signedInLbl: "🟢 Connecté & Synchronisé",
      logOutLbl: "Déconnexion",
      logOutConfirm: "Se déconnecter de cet appareil ?",
      errPhone: "⚠️ Veuillez entrer un numéro WhatsApp valide.",
      errOtp: "⚠️ Veuillez entrer le code à 4 chiffres reçu sur WhatsApp.",
      errPass: "⚠️ Veuillez entrer votre Code Permanent (ex. K7M-9P4).",
      sentWa: "✅ Envoyé sur votre WhatsApp ({p}) ! Entrez le code à 4 chiffres ci-dessous :",
      sec4Title: "⚙️ 4. Paramètres & Navigateur Intelligent",
      sec4NavBtn: "✨ Ouvrir le Navigateur & Assistance 24/7"
    },
    es: {
      title: "👤 Iniciar Sesión / Crear su Perfil",
      notLoggedSub: "🟠 Sin sesión — Inicie sesión abajo para abrir su perfil",
      lead: "Inicie sesión con su WhatsApp o Código de Acceso Permanente para acceder a su Perfil, Bóveda de Documentos y 8 Formularios PIBA:",
      waHead: "📲 1. Iniciar Sesión o Crear Perfil con WhatsApp",
      waSub: "Le enviaremos un código de 4 dígitos y un enlace directo a su WhatsApp para sincronizar sus formularios y documentos:",
      waPh: "ej. +34-600-000-000 o 052-123-4567",
      waBtn: "📲 Enviar Código de 4 Dígitos a mi WhatsApp →",
      waSending: "⏳ Enviando código a WhatsApp...",
      waResend: "↺ Reenviar código a WhatsApp",
      otpPh: "Código de 4 dígitos",
      otpBtn: "✅ Verificar Código y Abrir Mi Perfil →",
      otpVerifying: "⏳ Verificando...",
      passHead: "🔑 2. ¿Tiene un Código de Acceso Permanente?",
      passSub: "Ingrese su Código Permanente desde su otro teléfono u ordenador:",
      passPh: "ej. K7M-9P4",
      passBtn: "🔑 Conectar →",
      passConnecting: "⏳ Conectando...",
      signedInLbl: "🟢 Conectado y Sincronizado",
      logOutLbl: "Cerrar sesión",
      logOutConfirm: "¿Cerrar sesión en este dispositivo?",
      errPhone: "⚠️ Ingrese un número de WhatsApp válido.",
      errOtp: "⚠️ Ingrese el código de 4 dígitos enviado a su WhatsApp.",
      errPass: "⚠️ Ingrese su Código Permanente (ej. K7M-9P4).",
      sentWa: "✅ ¡Enviado a su WhatsApp ({p})! Ingrese el código de 4 dígitos abajo:",
      sec4Title: "⚙️ 4. Ajustes y Navegador Inteligente",
      sec4NavBtn: "✨ Abrir Navegador y Asistencia 24/7"
    },
    de: {
      title: "👤 Anmelden / Profil Erstellen",
      notLoggedSub: "🟠 Nicht angemeldet — Unten anmelden, um Ihr Profil zu öffnen",
      lead: "Melden Sie sich mit WhatsApp oder Ihrem permanenten Pass-Code an, um auf Ihr Profil, Ihren Dokumenten-Tresor und alle 8 PIBA-Formulare zuzugreifen:",
      waHead: "📲 1. Mit WhatsApp Anmelden oder Profil Erstellen",
      waSub: "Wir senden Ihnen einen 4-stelligen Code & Direktlink per WhatsApp, um Ihre Formulare und Dokumente zu synchronisieren:",
      waPh: "z.B. +49-170-1234567 oder 052-123-4567",
      waBtn: "📲 4-Stelligen Code an mein WhatsApp senden →",
      waSending: "⏳ Code wird gesendet...",
      waResend: "↺ Code erneut senden",
      otpPh: "4-stelliger Code",
      otpBtn: "✅ Code bestätigen & Profil öffnen →",
      otpVerifying: "⏳ Wird überprüft...",
      passHead: "🔑 2. Haben Sie einen permanenten Pass-Code?",
      passSub: "Geben Sie Ihren Pass-Code von Ihrem anderen Handy oder PC ein:",
      passPh: "z.B. K7M-9P4",
      passBtn: "🔑 Verbinden →",
      passConnecting: "⏳ Verbinde...",
      signedInLbl: "🟢 Angemeldet & Cloud-Synchronisiert",
      logOutLbl: "Abmelden",
      logOutConfirm: "Auf diesem Gerät abmelden?",
      errPhone: "⚠️ Bitte geben Sie eine gültige WhatsApp-Nummer ein.",
      errOtp: "⚠️ Bitte geben Sie den 4-stelligen WhatsApp-Code ein.",
      errPass: "⚠️ Bitte geben Sie Ihren permanenten Pass-Code ein.",
      sentWa: "✅ An Ihr WhatsApp ({p}) gesendet! Geben Sie unten den 4-stelligen Code ein:",
      sec4Title: "⚙️ 4. Einstellungen & Smart-Navigator",
      sec4NavBtn: "✨ 24/7 Smart-Navigator & Hilfe öffnen"
    },
    ru: {
      title: "👤 Вход / Создание личного профиля",
      notLoggedSub: "🟠 Вы не вошли — авторизуйтесь ниже для доступа к профилю",
      lead: "Войдите через WhatsApp или по постоянному коду доступа, чтобы открыть ваш профиль, сейф загруженных документов и 8 анкет МВД (PIBA):",
      waHead: "📲 1. Войти или создать профиль через WhatsApp",
      waSub: "Мы отправим 4-значный код и быструю ссылку в ваш WhatsApp для синхронизации анкет и документов на всех устройствах:",
      waPh: "напр. 052-123-4567 или +7-...",
      waBtn: "📲 Отправить 4-значный код в мой WhatsApp →",
      waSending: "⏳ Отправка кода в WhatsApp...",
      waResend: "↺ Отправить код повторно",
      otpPh: "Введите 4-значный код",
      otpBtn: "✅ Подтвердить код и открыть профиль →",
      otpVerifying: "⏳ Проверка и загрузка...",
      passHead: "🔑 2. Есть постоянный постоянный код доступа?",
      passSub: "Введите ваш постоянный код с другого телефона или компьютера:",
      passPh: "напр. K7M-9P4",
      passBtn: "🔑 Подключить →",
      passConnecting: "⏳ Подключение...",
      signedInLbl: "🟢 Вход выполнен (Синхронизировано в облаке)",
      logOutLbl: "Выйти",
      logOutConfirm: "Выйти из аккаунта на этом устройстве?",
      errPhone: "⚠️ Пожалуйста, введите корректный номер WhatsApp.",
      errOtp: "⚠️ Введите 4-значный код, отправленный в ваш WhatsApp.",
      errPass: "⚠️ Введите ваш постоянный код доступа.",
      sentWa: "✅ Отправлено в ваш WhatsApp ({p})! Введите 4-значный код ниже:",
      sec4Title: "⚙️ 4. Настройки и умный навигатор",
      sec4NavBtn: "✨ Открыть навигатор по сайту и помощь 24/7"
    }
  };

  window.GAT_PROF_GATE_I18N = PROF_GATE_I18N;

  // Re-bind openGatProfileModal to use 100% localized PROF_GATE_I18N in all 6 languages
  const prevOpenProf = window.openGatProfileModal;
  window.openGatProfileModal = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();
    const appDr = document.getElementById("app-drawer");
    if (appDr) appDr.classList.remove("open");
    if (typeof window.syncAllGatAuthStorageKeys === "function") window.syncAllGatAuthStorageKeys();

    const l = getLang6();
    const pg = PROF_GATE_I18N[l] || PROF_GATE_I18N.en;
    const isRtl = l === "he";

    if (typeof window.isGatUserLoggedIn === "function" && window.isGatUserLoggedIn()) {
      prevOpenProf(e);
      const modal = document.getElementById("gat-profile-modal");
      if (modal) {
        const statusLine = modal.querySelector("div[style*='#4ade80'], div[style*='#fbbf24']");
        const label = (typeof window.getGatUserDisplayLabel === "function" && window.getGatUserDisplayLabel()) || "";
        if (statusLine) {
          statusLine.style.color = "#4ade80";
          statusLine.innerHTML = pg.signedInLbl + (label ? (": <b>" + label + "</b>") : "") +
            ' • <span onclick="event.stopPropagation(); window.gatLogOutUser();" style="text-decoration:underline;color:#fca5a5;cursor:pointer;">' + pg.logOutLbl + '</span>';
        }
        // Localize Section 4 title & button
        modal.querySelectorAll("div").forEach(function(d) {
          if (d.textContent === "⚙️ 4. Settings & Smart Navigator") d.textContent = pg.sec4Title;
        });
        modal.querySelectorAll("button").forEach(function(b) {
          if (b.textContent.indexOf("Ask 24/7 Smart Site Navigator") !== -1) b.textContent = pg.sec4NavBtn;
        });
      }
      return;
    }

    let existing = document.getElementById("gat-profile-modal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "gat-profile-modal"; modal.setAttribute("data-nosnippet", "");
    modal.dir = isRtl ? "rtl" : "ltr";
    modal.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(8,37,72,0.76);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center;padding:0;";
    modal.onclick = function(ev) { if (ev.target === modal) modal.remove(); };

    modal.innerHTML =
      '<div style="width:100%;max-width:500px;max-height:90dvh;background:#ffffff;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -12px 40px rgba(8,37,72,0.4);">' +
        '<div style="background:linear-gradient(135deg,#082548 0%,#0b3b59 100%);color:#ffffff;padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0;">' +
          '<div>' +
            '<div style="font-size:1.05rem;font-weight:900;">' + pg.title + '</div>' +
            '<div style="font-size:0.75rem;font-weight:800;color:#fbbf24;margin-top:2px;">' + pg.notLoggedSub + '</div>' +
          '</div>' +
          '<button type="button" onclick="document.getElementById(\'gat-profile-modal\').remove()" style="background:rgba(255,255,255,0.14);color:#ffffff;border:none;width:34px;height:34px;border-radius:50%;font-size:1rem;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div style="padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;-webkit-overflow-scrolling:touch;">' +
          '<div style="font-size:0.84rem;color:#334155;font-weight:700;line-height:1.45;">' + pg.lead + '</div>' +
          '<div id="gat-prof-login-msg" style="display:none;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1.5px solid #cbd5e1;font-size:0.8rem;font-weight:800;line-height:1.4;"></div>' +
          '<div style="background:#f0fdf4;border:2px solid #16a34a;border-radius:14px;padding:14px;">' +
            '<div style="font-weight:900;font-size:0.9rem;color:#14532d;margin-bottom:4px;">' + pg.waHead + '</div>' +
            '<div style="font-size:0.76rem;color:#166534;margin-bottom:9px;font-weight:600;">' + pg.waSub + '</div>' +
            '<input type="tel" id="gat-prof-wa-inp" placeholder="' + pg.waPh + '" style="width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid #86efac;background:#ffffff;font-size:16px;font-weight:700;color:#0f172a;margin-bottom:8px;" />' +
            '<button type="button" id="gat-prof-wa-send-btn" onclick="window.gatProfSendWaOtp()" style="width:100%;background:linear-gradient(135deg,#16a34a 0%,#15803d 100%);color:#ffffff;border:none;border-radius:10px;padding:11px 14px;font-size:0.85rem;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(22,163,74,0.25);">' + pg.waBtn + '</button>' +
            '<div id="gat-prof-wa-otp-box" style="display:none;margin-top:10px;padding-top:10px;border-top:1.5px dashed #86efac;">' +
              '<input type="text" id="gat-prof-wa-code-inp" maxlength="6" inputmode="numeric" placeholder="' + pg.otpPh + '" style="width:100%;padding:10px 12px;border-radius:10px;border:2px solid #0284c7;background:#ffffff;font-size:1.1rem;font-weight:900;text-align:center;letter-spacing:0.25em;color:#082548;margin-bottom:8px;" />' +
              '<button type="button" id="gat-prof-wa-verify-btn" onclick="window.gatProfVerifyWaOtp()" style="width:100%;background:linear-gradient(135deg,#0284c7 0%,#0369a1 100%);color:#ffffff;border:none;border-radius:10px;padding:11px 14px;font-size:0.86rem;font-weight:900;cursor:pointer;">' + pg.otpBtn + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:14px;">' +
            '<div style="font-weight:900;font-size:0.88rem;color:#082548;margin-bottom:4px;">' + pg.passHead + '</div>' +
            '<div style="font-size:0.75rem;color:#475569;margin-bottom:8px;font-weight:600;">' + pg.passSub + '</div>' +
            '<div style="display:flex;gap:7px;">' +
              '<input type="text" id="gat-prof-passcode-inp" maxlength="8" placeholder="' + pg.passPh + '" style="flex:1;padding:9px 11px;border-radius:10px;border:1.5px solid #94a3b8;background:#ffffff;font-family:monospace;font-size:16px;font-weight:900;text-transform:uppercase;letter-spacing:0.12em;color:#082548;" />' +
              '<button type="button" id="gat-prof-passcode-btn" onclick="window.gatProfClaimPassCode()" style="background:#082548;color:#ffffff;border:none;border-radius:10px;padding:9px 14px;font-size:0.82rem;font-weight:900;cursor:pointer;white-space:nowrap;">' + pg.passBtn + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
  };
})();


// ============================================================================
// UNIVERSAL CROSS-PAGE LANGUAGE SYNCHRONIZER (/, /app/, /pricing/, /concierge-booking/)
} catch (_gatBlkErr_22) {
  console.error('[GAT Block 22 Runtime Boundary Caught Error]:', _gatBlkErr_22);
}


/* ==================== [GAT ISOLATED BLOCK 23 (L7710..L7770)] ==================== */
try {
// ============================================================================
(function initUniversalCrossPageLangSync() {
  const VALID_LANGS = ["en", "he", "fr", "es", "de", "ru"];

  window.getUnifiedGatLang = function() {
    try {
      const qL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
      if (VALID_LANGS.indexOf(qL) !== -1) return qL;
      const m = window.location.pathname.match(/^\/(he|fr|es|de|ru)(\/|$)/i);
      if (m) return m[1].toLowerCase();
      if (window.location.pathname.indexOf("/app") !== 0) {
        const docL = String(document.documentElement.lang || "").slice(0, 2).toLowerCase();
        if (VALID_LANGS.indexOf(docL) !== -1) return docL;
      }
      const sL = (localStorage.getItem("gat_lang") || localStorage.getItem("zehut_lang") || "").toLowerCase();
      if (VALID_LANGS.indexOf(sL) !== -1) return sL;
    } catch (e) {}
    return "en";
  };

  function syncPageToUnifiedLang() {
    const lg = window.getUnifiedGatLang();
    try {
      localStorage.setItem("gat_lang", lg);
      localStorage.setItem("zehut_lang", lg);
      window.lang = lg;
      window.appLang = lg;
      window.gatLang = lg;
    } catch (e) {}

    // 1. If on /pricing/, apply setPricingLang(lg) if not already matching
    if (typeof window.setPricingLang === "function" && window.pLang !== lg) {
      try { window.setPricingLang(lg); } catch (e) {}
    }
    // 2. If on /app/, apply setAppLang(lg) if not already matching
    if (window.location.pathname.indexOf("/app") === 0 && typeof window.setAppLang === "function" && document.documentElement.lang !== lg) {
      try { document.documentElement.lang = lg; window.setAppLang(lg); } catch (e) {}
    }
    // 3. Update top Globe badge text (EN/HE/FR/ES/DE/RU) across all pages
    document.querySelectorAll("#globe-lang-btn span, #globe-lang-lbl, #appbar-lang-label, .lang-btn span").forEach(function(el) {
      if (el.textContent.trim().toUpperCase() !== lg.toUpperCase()) {
        el.textContent = lg.toUpperCase();
      }
    });
    // 4. Refresh Unified Hamburger & Bottom Nav labels
    if (typeof window.renderUnifiedHamburgerDrawer === "function") {
      window.renderUnifiedHamburgerDrawer();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncPageToUnifiedLang);
  } else {
    syncPageToUnifiedLang();
  }
  setTimeout(syncPageToUnifiedLang, 120);
})();


// ============================================================================
// EXACT HOMEPAGE DEEP-NAVY .BOTTOM-NAV STYLING & 6-LANGUAGE TAB SYNC EVERYWHERE
} catch (_gatBlkErr_23) {
  console.error('[GAT Block 23 Runtime Boundary Caught Error]:', _gatBlkErr_23);
}


/* ==================== [GAT ISOLATED BLOCK 24 (L7771..L7940)] ==================== */
try {
// ============================================================================
(function enforceHomepageBottomNavEverywhere() {
  const BNAV_LABELS_6LANG = {
    en: ["Start", "Tracks", "Savings", "Rabbi", "Tracker"],
    he: ["התחלה", "מסלולים", "חיסכון", "רבנים", "מעקב"],
    fr: ["Début", "Parcours", "Économies", "Rabbin", "Suivi"],
    es: ["Inicio", "Vías", "Ahorro", "Rabino", "Plazos"],
    de: ["Start", "Wege", "Sparen", "Rabbiner", "Fristen"],
    ru: ["Старт", "Треки", "Экономия", "Раввин", "Трекер"]
  };

  function getActiveLang() {
    if (typeof window.getUnifiedGatLang === "function") return window.getUnifiedGatLang();
    const qL = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (BNAV_LABELS_6LANG[qL]) return qL;
    const m = window.location.pathname.match(/^\/(he|fr|es|de|ru)(\/|$)/i);
    if (m && BNAV_LABELS_6LANG[m[1].toLowerCase()]) return m[1].toLowerCase();
    const sL = (localStorage.getItem("gat_lang") || localStorage.getItem("zehut_lang") || window.appLang || window.gatLang || window.lang || "en").slice(0, 2).toLowerCase();
    return BNAV_LABELS_6LANG[sL] ? sL : "en";
  }

  function injectExactHomepageBottomNavCss() {
    let st = document.getElementById("gat-exact-homepage-bnav-css");
    if (!st) {
      st = document.createElement("style");
      st.id = "gat-exact-homepage-bnav-css";
      document.head.appendChild(st);
    }
    st.textContent = `
      nav.bottom-nav,
      .bottom-nav,
      nav.gat-injected-bottom-nav {
        position: fixed !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: 100% !important;
        height: calc(68px + env(safe-area-inset-bottom, 0px)) !important;
        padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px)) !important;
        background: #082548 !important;
        background-color: #082548 !important;
        border-top: 1px solid rgba(255, 255, 255, 0.14) !important;
        display: flex !important;
        justify-content: space-around !important;
        align-items: center !important;
        z-index: 9500 !important;
        box-shadow: 0 -6px 24px rgba(4, 18, 38, 0.45), 0 80px 0 80px #082548 !important;
        transform: translate3d(0, 0, 0) !important;
        -webkit-transform: translate3d(0, 0, 0) !important;
      }
      nav.bottom-nav .nav-tab,
      .bottom-nav .nav-tab,
      nav.gat-injected-bottom-nav .nav-tab {
        flex: 1 !important;
        background: transparent !important;
        border: none !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 4px !important;
        padding: 4px 2px !important;
        color: rgba(255, 255, 255, 0.72) !important;
        font-size: 0.72rem !important;
        font-weight: 700 !important;
        cursor: pointer !important;
        text-decoration: none !important;
        box-shadow: none !important;
      }
      nav.bottom-nav .nav-tab.active,
      .bottom-nav .nav-tab.active,
      nav.gat-injected-bottom-nav .nav-tab.active {
        color: #38bdf8 !important;
        font-weight: 800 !important;
      }
      nav.bottom-nav .nt-pill,
      .bottom-nav .nt-pill,
      nav.gat-injected-bottom-nav .nt-pill {
        width: 56px !important;
        height: 34px !important;
        border-radius: 12px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: transparent !important;
        transition: none !important;
      }
      nav.bottom-nav .nav-tab.active .nt-pill,
      .bottom-nav .nav-tab.active .nt-pill,
      nav.gat-injected-bottom-nav .nav-tab.active .nt-pill {
        background: #ffffff !important;
        background-color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22) !important;
      }
      nav.bottom-nav .nt-pill svg,
      .bottom-nav .nt-pill svg,
      nav.gat-injected-bottom-nav .nt-pill svg {
        width: 20px !important;
        height: 20px !important;
        fill: rgba(255, 255, 255, 0.78) !important;
      }
      nav.bottom-nav .nav-tab.active .nt-pill svg,
      .bottom-nav .nav-tab.active .nt-pill svg,
      nav.gat-injected-bottom-nav .nav-tab.active .nt-pill svg {
        fill: #0288E8 !important;
      }
      nav.bottom-nav .nt-label,
      .bottom-nav .nt-label,
      nav.gat-injected-bottom-nav .nt-label {
        color: inherit !important;
        font-size: 0.71rem !important;
        line-height: 1.1 !important;
        white-space: nowrap !important;
      }
    `;
  }

  window.syncHomepageBottomNavEverywhere = function() {
    injectExactHomepageBottomNavCss();
    const lg = getActiveLang();
    const lbls = BNAV_LABELS_6LANG[lg] || BNAV_LABELS_6LANG.en;
    const navs = document.querySelectorAll("nav.bottom-nav, .bottom-nav");
    const isHomeHub = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
    const path = window.location.pathname;

    navs.forEach(function(navEl) {
      const tabs = navEl.querySelectorAll(".nav-tab");
      tabs.forEach(function(tabBtn, idx) {
        const lblEl = tabBtn.querySelector(".nt-label, span");
        if (lblEl && lbls[idx]) {
          lblEl.textContent = lbls[idx];
        }
        // Highlight correct active tab on non-hub pages (/pricing/, /concierge-booking/, /app/)
        if (!isHomeHub) {
          const shouldBeActive =
            (idx === 2 && path.indexOf("/pricing") !== -1) ||
            (idx === 3 && path.indexOf("/concierge") !== -1) ||
            (idx === 4 && path.indexOf("/app") !== -1);
          tabBtn.classList.toggle("active", shouldBeActive);
        }
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.syncHomepageBottomNavEverywhere);
  } else {
    window.syncHomepageBottomNavEverywhere();
  }
  setTimeout(window.syncHomepageBottomNavEverywhere, 100);
  setTimeout(window.syncHomepageBottomNavEverywhere, 450);

  // Also hook language changes so bottom-nav labels update immediately when switching Globe language
  ["setPricingLang", "setLang", "setAppLang", "selectLangDirect", "pickAppbarLang"].forEach(function(fn) {
    const orig = window[fn];
    if (typeof orig === "function" && !orig._bnavHooked) {
      const wrapped = function() {
        const res = orig.apply(this, arguments);
        setTimeout(window.syncHomepageBottomNavEverywhere, 30);
        return res;
      };
      wrapped._bnavHooked = true;
      window[fn] = wrapped;
    }
  });
})();


// ============================================================================
// INLINE DOM STYLE ENFORCER FOR .BOTTOM-NAV (BEATS ALL STYLESHEETS 100%)
} catch (_gatBlkErr_24) {
  console.error('[GAT Block 24 Runtime Boundary Caught Error]:', _gatBlkErr_24);
}


/* ==================== [GAT ISOLATED BLOCK 25 (L7941..L8025)] ==================== */
try {
// ============================================================================
(function forceInlineDeepNavyBottomNav() {
  const LABELS = {
    en: ["Start", "Tracks", "Savings", "Rabbi", "Tracker"],
    he: ["התחלה", "מסלולים", "חיסכון", "רבנים", "מעקב"],
    fr: ["Début", "Parcours", "Économies", "Rabbin", "Suivi"],
    es: ["Inicio", "Vías", "Ahorro", "Rabino", "Plazos"],
    de: ["Start", "Wege", "Sparen", "Rabbiner", "Fristen"],
    ru: ["Старт", "Треки", "Экономия", "Раввин", "Трекер"]
  };

  function getLg() {
    if (typeof window.getUnifiedGatLang === "function") return window.getUnifiedGatLang();
    const s = (localStorage.getItem("gat_lang") || localStorage.getItem("zehut_lang") || "en").slice(0, 2).toLowerCase();
    return LABELS[s] ? s : "en";
  }

  window.paintBottomNavDeepNavyInline = function() {
    const lg = getLg();
    const lbls = LABELS[lg] || LABELS.en;
    const isHomeHub = Boolean(document.getElementById("view-0") && typeof window.switchTab === "function");
    const path = window.location.pathname;

    document.querySelectorAll("nav.bottom-nav, .bottom-nav, nav.gat-injected-bottom-nav").forEach(function(nav) {
      nav.style.setProperty("background", "#082548", "important");
      nav.style.setProperty("background-color", "#082548", "important");
      nav.style.setProperty("border-top", "1px solid rgba(255,255,255,0.14)", "important");
      nav.style.setProperty("box-shadow", "0 -6px 24px rgba(4,18,38,0.45), 0 80px 0 80px #082548", "important");

      const tabs = nav.querySelectorAll(".nav-tab");
      tabs.forEach(function(tab, idx) {
        if (!isHomeHub) {
          const active =
            (idx === 2 && path.indexOf("/pricing") !== -1) ||
            (idx === 3 && path.indexOf("/concierge") !== -1) ||
            (idx === 4 && path.indexOf("/app") !== -1);
          tab.classList.toggle("active", active);
        }
        const isAct = tab.classList.contains("active");
        tab.style.setProperty("background", "transparent", "important");
        tab.style.setProperty("color", isAct ? "#38bdf8" : "rgba(255,255,255,0.72)", "important");
        tab.style.setProperty("font-weight", isAct ? "800" : "700", "important");

        const pill = tab.querySelector(".nt-pill");
        if (pill) {
          pill.style.setProperty("width", "56px", "important");
          pill.style.setProperty("height", "34px", "important");
          pill.style.setProperty("border-radius", "12px", "important");
          pill.style.setProperty("background", isAct ? "#ffffff" : "transparent", "important");
          pill.style.setProperty("background-color", isAct ? "#ffffff" : "transparent", "important");
          pill.style.setProperty("box-shadow", isAct ? "0 4px 12px rgba(0,0,0,0.25)" : "none", "important");
          const svg = pill.querySelector("svg");
          if (svg) {
            svg.style.setProperty("width", "20px", "important");
            svg.style.setProperty("height", "20px", "important");
            svg.style.setProperty("fill", isAct ? "#0288E8" : "rgba(255,255,255,0.78)", "important");
            const poly = svg.querySelector("polygon");
            if (poly) poly.setAttribute("fill", isAct ? "#ffffff" : "#082548");
          }
        }
        const lblEl = tab.querySelector(".nt-label, span");
        if (lblEl && lbls[idx]) {
          lblEl.textContent = lbls[idx];
          lblEl.style.setProperty("color", isAct ? "#38bdf8" : "rgba(255,255,255,0.72)", "important");
        }
      });
    });
  };

  window.paintBottomNavDeepNavyInline();
  document.addEventListener("click", function(e) {
    if (e.target && e.target.closest && e.target.closest(".nav-tab")) {
      setTimeout(window.paintBottomNavDeepNavyInline, 0);
    }
  }, false);
  document.addEventListener("DOMContentLoaded", window.paintBottomNavDeepNavyInline);
  setTimeout(window.paintBottomNavDeepNavyInline, 120);
  setTimeout(window.paintBottomNavDeepNavyInline, 400);
  setTimeout(window.paintBottomNavDeepNavyInline, 1300);
  setInterval(window.paintBottomNavDeepNavyInline, 1500);
})();


// ============================================================================
// GEMINI 3.8 #1 SALES CLOSER ROUTER + INSTANT BACKGROUND AUTO-NAV (V4)
} catch (_gatBlkErr_25) {
  console.error('[GAT Block 25 Runtime Boundary Caught Error]:', _gatBlkErr_25);
}


/* ==================== [GAT ISOLATED BLOCK 26 (L8026..L8087)] ==================== */
try {
// ============================================================================
(function initSalesCloserRouterV4() {
  const prevMatchPreAi = window.matchPreAiInstantRoute;

  function getLang6() {
    if (typeof window.getUnifiedGatLang === "function") return window.getUnifiedGatLang();
    const l = String(window.appLang || window.lang || localStorage.getItem("gat_lang") || "en").slice(0, 2).toLowerCase();
    return ["en", "he", "fr", "es", "de", "ru"].includes(l) ? l : "en";
  }

  function checkAndIncrementGuestChatQuota() {
    if (typeof window.isGatUserPaid === "function" && window.isGatUserPaid()) return true;
    try {
      const today = new Date().toISOString().slice(0, 10);
      const raw = JSON.parse(localStorage.getItem("gat_closer_quota_v1") || "{}");
      const count = (raw.day === today) ? (Number(raw.count) || 0) : 0;
      if (count >= 18) return false;
      localStorage.setItem("gat_closer_quota_v1", JSON.stringify({ day: today, count: count + 1 }));
      return true;
    } catch (e) {
      return true;
    }
  }

  window.matchPreAiInstantRoute = function(rawText, lang) {
    const q = String(rawText || "").trim();
    const ql = q.toLowerCase();
    window._lastScoredAutoNavSpec = "";
    if (!ql) return null;

    // 1. Explicit Fiancé Triage Button Clicks
    if (/^(FIANCE_IL:|FIANCE_FJ:|FIANCE_OT:)/i.test(q) && typeof prevMatchPreAi === "function") {
      return prevMatchPreAi(rawText, lang);
    }

    // 2. Urgent Paid-Unlock / Technical Bug / Human Request -> Instant WhatsApp Escalation Box
    const urgentHumanOrBugRx = /(paid but|already paid|still locked|didn.?t unlock|didnt unlock|can.?t unlock|cant unlock|speak to a human|talk to a human|talk to a person|speak to someone|real person|live agent|not working|doesn.?t work|doesnt work|broken|bug|glitch|stuck|שילמתי ו|עדיין נעול|נציג אנושי|לדבר עם בן אדם|תקלה|לא עובד|payé mais|parler à un humain|pagué pero|hablar con un humano|bezahlt aber|оплатил но|поговорить с человеком|не работает)/i;
    if (urgentHumanOrBugRx.test(ql) && typeof prevMatchPreAi === "function") {
      return prevMatchPreAi(rawText, lang);
    }

    // 3. Score the #1 matching destination for instant background Auto-Nav
    if (typeof prevMatchPreAi === "function") {
      const localHit = prevMatchPreAi(rawText, lang);
      if (localHit && localHit.autoNav) {
        window._lastScoredAutoNavSpec = localHit.autoNav;
      }
    }

    // 4. Enforce 18-message/day guest quota
    if (!checkAndIncrementGuestChatQuota() && typeof prevMatchPreAi === "function") {
      return prevMatchPreAi("help me fill out this form", getLang6());
    }

    // Return null so `window.sendGatHelpdeskMsg` routes the question to Gemini 3.8 Sales Closer!
    return null;
  };
})();


// ============================================================================
// UNIFIED DOCUMENT VAULT BRIDGE (100% 6-LANGUAGE LOCALIZED: EN/HE/FR/ES/DE/RU)
} catch (_gatBlkErr_26) {
  console.error('[GAT Block 26 Runtime Boundary Caught Error]:', _gatBlkErr_26);
}


/* === GAT_SMART_PWA_INSTALL_V1 === */
try {
(function() {
  if (window.__gatSmartPwaV1) return;
  window.__gatSmartPwaV1 = true;
  window.addEventListener("beforeinstallprompt", function(e) { e.preventDefault(); window.__gatDeferredPwa = e; });
  window.addEventListener("appinstalled", function() { window.__gatDeferredPwa = null; var m = document.getElementById("gat-pwa-modal"); if (m) m.remove(); });
  try {
    var _iosSw=/iPad|iPhone|iPod/i.test(navigator.userAgent||"")||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1); if ("serviceWorker" in navigator && _iosSw) { navigator.serviceWorker.getRegistrations().then(function(rs){for(var i=0;i<rs.length;i++)rs[i].unregister();}).catch(function(){}); } else if ("serviceWorker" in navigator && /^(giyuraliyahtrack\.com|www\.giyuraliyahtrack\.com|giyur-aliyah-track\.web\.app|localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
      navigator.serviceWorker.register("/pwa-sw.js", { scope: "/" }).catch(function(){});
    }
  } catch (e) {}

  var L = {
    en: ["📲 Add App Icon to Home Screen", "In your browser's URL / address bar:", "1. Tap the <strong>Share icon</strong> in your <strong>URL bar</strong> <em>(if you see <strong>⋯</strong>, tap <strong>⋯</strong> → <strong>Share</strong>)</em>.", "2. <strong>Scroll down</strong> the menu and tap <strong>“Add to Home Screen ➕”</strong>.", "3. Tap <strong>“Add”</strong> in the top-right corner.", "1. Tap the <strong>⋮ menu</strong> (3 dots) in Chrome.", "2. Tap <strong>“Install app”</strong> or <strong>“Add to Home screen”</strong>.", "✅ Already installed on your Home Screen!", "Got It"],
    he: ["📲 הוספת אייקון למסך הבית", "משורת הכתובת (URL) בדפדפן:", "1. לחצו על <strong>כפתור השיתוף</strong> בשורת הכתובת <em>(אם מופיעות <strong>⋯</strong>, לחצו על <strong>⋯</strong> ואז <strong>שיתוף / Share</strong>)</em>.", "2. <strong>גללו למטה</strong> בתפריט ולחצו על <strong>״הוספה למסך הבית ➕״</strong>.", "3. לחצו על <strong>״הוסף״ (Add)</strong> בפינה העליונה.", "1. לחצו על <strong>תפריט ⋮</strong> בפינה העליונה ב-Chrome.", "2. בחרו ב-<strong>״התקנת אפליקציה״</strong> או <strong>״הוספה למסך הבית״</strong>.", "✅ האפליקציה כבר מותקנת במסך הבית!", "הבנתי"],
    fr: ["📲 Ajouter l’icône à l’écran d’accueil", "Depuis la barre d’adresse (URL) :", "1. Appuyez sur l’<strong>icône Partager</strong> dans la <strong>barre URL</strong> <em>(ou <strong>⋯</strong> → <strong>Partager</strong>)</em>.", "2. <strong>Faites défiler vers le bas</strong> et appuyez sur <strong>« Sur l’écran d’accueil ➕ »</strong>.", "3. Appuyez sur <strong>« Ajouter »</strong> en haut à droite.", "1. Appuyez sur le <strong>menu ⋮</strong> en haut à droite de Chrome.", "2. Sélectionnez <strong>« Installer l’application »</strong>.", "✅ Déjà installée sur votre écran d’accueil !", "Compris"],
    es: ["📲 Añadir icono a la pantalla de inicio", "Desde la barra de direcciones (URL):", "1. Pulsa el <strong>icono Compartir</strong> en la <strong>barra URL</strong> <em>(o <strong>⋯</strong> → <strong>Compartir</strong>)</em>.", "2. <strong>Desplázate hacia abajo</strong> y pulsa <strong>«Añadir a pantalla de inicio ➕»</strong>.", "3. Pulsa <strong>«Añadir»</strong> arriba a la derecha.", "1. Pulsa el <strong>menú ⋮</strong> arriba a la derecha en Chrome.", "2. Selecciona <strong>«Instalar aplicación»</strong>.", "✅ ¡Ya está instalada en tu pantalla de inicio!", "Entendido"],
    de: ["📲 App-Icon zum Home-Bildschirm", "Über die URL-/Adressleiste:", "1. Tippen Sie auf das <strong>Teilen-Symbol</strong> in der <strong>URL-Leiste</strong> <em>(oder <strong>⋯</strong> → <strong>Teilen</strong>)</em>.", "2. <strong>Scrollen Sie nach unten</strong> und wählen Sie <strong>„Zum Home-Bildschirm ➕“</strong>.", "3. Tippen Sie oben rechts auf <strong>„Hinzufügen“</strong>.", "1. Tippen Sie oben rechts in Chrome auf <strong>⋮</strong>.", "2. Wählen Sie <strong>„App installieren“</strong>.", "✅ Bereits auf Ihrem Startbildschirm installiert!", "Verstanden"],
    ru: ["📲 Добавить иконку на экран «Домой»", "Из адресной строки (URL) браузера:", "1. Нажмите <strong>«Поделиться»</strong> в <strong>адресной строке URL</strong> <em>(или <strong>⋯</strong> → <strong>Поделиться</strong>)</em>.", "2. <strong>Прокрутите меню вниз</strong> и нажмите <strong>«На экран «Домой» ➕»</strong>.", "3. Нажмите <strong>«Добавить»</strong> в правом верхнем углу.", "1. Нажмите <strong>меню ⋮</strong> в правом верхнем углу Chrome.", "2. Выберите <strong>«Установить приложение»</strong>.", "✅ Уже установлено на вашем главном экране!", "Понятно"]
  };

  window.gatTriggerInstallApp = async function(ev) {
    if (ev) { if (ev.preventDefault) ev.preventDefault(); if (ev.stopPropagation) ev.stopPropagation(); }
    if (typeof window.toggleDrawer === "function") window.toggleDrawer(false);
    ["app-drawer", "left-drawer"].forEach(function(id) { var d = document.getElementById(id); if (d) d.classList.remove("open"); });

    if (window.__gatDeferredPwa) {
      try { var p = window.__gatDeferredPwa; window.__gatDeferredPwa = null; await p.prompt(); return; } catch (e) {}
    }

    var mPath = (location.pathname || "/").match(/^\/(he|fr|es|de|ru)(?:\/|$)/i);
    var lg = (mPath && mPath[1].toLowerCase()) || (localStorage.getItem("gat_lang") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    var t = L[lg] || L.en;
    var rtl = (lg === "he");
    var ua = navigator.userAgent || "";
    var isIos = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var isStandalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || Boolean(navigator.standalone);

    var old = document.getElementById("gat-pwa-modal"); if (old) old.remove();
    var ico = '<span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:7px;background:#e0f2fe;border:1.5px solid #38bdf8;vertical-align:middle;margin:0 4px;"><svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:#0284c7;stroke-width:2.3;fill:none;stroke-linecap:round;stroke-linejoin:round;"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg></span>';
    var box = function(s) { return '<div style="background:#f8fafc;border:1.5px solid #bae6fd;border-radius:12px;padding:10px 12px;font-size:0.85rem;color:#0f172a;line-height:1.45;">' + s + '</div>'; };
    var body = isStandalone
      ? '<div style="background:#f0fdf4;border:1.5px solid #86efac;border-radius:12px;padding:13px;font-weight:800;color:#166534;">' + t[7] + '</div>'
      : '<p style="margin:0 0 10px;font-size:0.83rem;color:#475569;font-weight:700;">' + t[1] + '</p><div style="display:flex;flex-direction:column;gap:9px;">' + (isIos ? (box(ico + " " + t[2]) + box(t[3]) + box(t[4])) : (box(t[5]) + box(t[6]))) + '</div>';

    var md = document.createElement("div");
    md.id = "gat-pwa-modal";
    md.dir = rtl ? "rtl" : "ltr";
    md.style.cssText = "position:fixed;inset:0;z-index:2147483646;background:rgba(8,37,72,0.72);display:flex;align-items:flex-end;justify-content:center;padding:12px;";
    md.onclick = function(e) { if (e.target === md) md.remove(); };
    md.innerHTML = '<div style="width:100%;max-width:430px;background:#fff;border:2px solid #03A9F4;border-radius:20px;padding:17px 16px;box-shadow:0 20px 50px rgba(8,37,72,0.45);margin-bottom:env(safe-area-inset-bottom,6px);text-align:' + (rtl ? "right" : "left") + ';"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;"><div style="font-size:1rem;font-weight:900;color:#082548;">' + t[0] + '</div><button type="button" onclick="document.getElementById(\'gat-pwa-modal\').remove()" style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;width:30px;height:30px;font-weight:900;cursor:pointer;color:#0f172a;">✕</button></div>' + body + '<button type="button" onclick="document.getElementById(\'gat-pwa-modal\').remove()" style="margin-top:13px;width:100%;background:linear-gradient(135deg,#082548 0%,#03A9F4 100%);color:#fff;border:1.5px solid #38bdf8;border-radius:12px;padding:12px;font-size:0.92rem;font-weight:900;cursor:pointer;">' + t[8] + '</button></div>';
    document.body.appendChild(md);
  };

  document.addEventListener("click", function(ev) {
    var b = ev.target && ev.target.closest && ev.target.closest(".btn-install-navy");
    if (b) { ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); window.gatTriggerInstallApp(ev); }
  }, true);
})();
} catch (e) {}

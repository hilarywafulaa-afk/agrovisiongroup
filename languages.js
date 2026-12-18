export const LANGUAGES = {
  en: {
    label: "English",
    dir: "ltr",
    common: {
      slogan: "Knowledge That Grows",
      searchPlaceholder: "Search records, ledger, guides, health benefits, vets...",
      searchBtn: "Search",
      loginBtn: "Log in",
      joinBtn: "Join Free",
      navHome: "Home",
      navLibrary: "PDF Library",
      navRecords: "Farm Records",
      navMoney: "Money & Accounts",
      navCrops: "Crops & Soil",
      navServices: "Services",
      navMarket: "Marketplace",
      navGallery: "Gallery & Chat",
      navHelp: "WhatsApp Help",
      themeDark: "Dark Mode",
      themeLight: "Light Mode",
      footWa: "Chat on WhatsApp",
      footTerms: "Terms & Conditions",
      footAbout: "About & Governance",
      cookieTitle: "We use cookies and cache",
      cookieDesc: "We use cookies and local cache to remember your language, theme, and speed up page loading across your farm records.",
      cookieAccept: "Accept All",
      cookieEssential: "Essential Only",
      cookieSettings: "Cookie Settings"
    },
    index: {
      heroBadge: "Built for Farmers Worldwide",
      reachLine: "Empowering growers from East Africa and Madagascar to farming communities worldwide",
      heroTitle: "Keep your farm records online and know if your farm is making money",
      heroCta1: "Start your farm records",
      heroCta3: "Product Health Benefits",
      libTitle: "PDF library & starter bundles",
      buyPdf: "Buy PDF",
      downloadPdf: "Download PDF",
      seeAllGuides: "See all PDFs, bundles & templates",
      seeAllBtn: "See all",
      showLessBtn: "Show less",
      chatBtn: "Send message",
      chatNamePh: "Your name (e.g. John - Kitale)",
      chatMsgPh: "Share a farming tip or ask a question"
    },
    library: {
      pageTitle: "Agrovision PDF Library & Starter Bundles",
      filterAll: "All Guides & Bundles",
      filterBundles: "Starter Bundles",
      filterUploaded: "Uploaded via Admin",
      filterCore: "4 Core Guides",
      buyPdf: "Buy PDF",
      downloadPdf: "Download PDF"
    },
    admin: {
      pageTitle: "Agrovision Admin Portal",
      signInHeading: "Administrator Sign In",
      signInBtn: "Sign in",
      uploadHeading: "Upload Photo, Video, or PDF Guide",
      uploadBtn: "Upload & Publish",
      logoutBtn: "Log out"
    }
  },
  sw: {
    label: "Kiswahili",
    dir: "ltr",
    common: {
      slogan: "Maarifa Yanayokuza",
      searchPlaceholder: "Tafuta rekodi, leja, miongozo, faida za kiafya, madaktari...",
      searchBtn: "Tafuta",
      loginBtn: "Ingia",
      joinBtn: "Jiunge Bure",
      navHome: "Nyumbani",
      navLibrary: "Maktaba ya PDF",
      navRecords: "Rekodi za Shamba",
      navMoney: "Fedha na Akaunti",
      navCrops: "Mazao na Udongo",
      navServices: "Huduma",
      navMarket: "Soko",
      navGallery: "Picha na Gumzo",
      navHelp: "Msaada WhatsApp",
      themeDark: "Mandhari ya Giza",
      themeLight: "Mandhari ya Mwanga",
      footWa: "Piga gumzo WhatsApp",
      footTerms: "Sheria na Masharti",
      footAbout: "Kuhusu & Uongozi",
      cookieSettings: "Mipangilio ya Vidakuzi"
    },
    index: {
      heroBadge: "Imejengwa kwa Wakulima Duniani",
      reachLine: "Kuwawezesha wakulima kutoka Afrika Mashariki na Madagaska hadi jamii za kilimo duniani",
      heroTitle: "Hifadhi rekodi za shamba mtandaoni na ujue kama unaleta faida",
      heroCta1: "Anza rekodi za shamba",
      heroCta3: "Faida za Kiafya za Mazao",
      libTitle: "Maktaba ya PDF na vifurushi",
      buyPdf: "Nunua PDF",
      downloadPdf: "Pakua PDF",
      seeAllGuides: "Ona PDF, vifurushi na violezo vyote",
      seeAllBtn: "Ona zote",
      showLessBtn: "Onyesha chache",
      chatBtn: "Tuma ujumbe",
      chatNamePh: "Jina lako (mf. John - Kitale)",
      chatMsgPh: "Shiriki kidokezo cha kilimo au uliza swali"
    },
    library: {
      pageTitle: "Maktaba ya PDF ya Agrovision",
      filterAll: "Miongozo na Vifurushi Vyote",
      filterBundles: "Vifurushi vya Msimu",
      filterUploaded: "Vilivyopakiwa na Admin",
      filterCore: "Miongozo 4 Mikuu",
      buyPdf: "Nunua PDF",
      downloadPdf: "Pakua PDF"
    },
    admin: {
      pageTitle: "Tovuti ya Admin ya Agrovision",
      signInHeading: "Kuingia kwa Msimamizi",
      signInBtn: "Ingia",
      uploadHeading: "Pakia Picha, Video, au Mwongozo wa PDF",
      uploadBtn: "Pakia na Chapisha",
      logoutBtn: "Toka"
    }
  }
};

export function getLang() {
  try {
    const m = document.cookie.match(/(?:^|; )agro_lang=([^;]+)/);
    const saved = (m && decodeURIComponent(m[1])) || localStorage.getItem("agro_lang") || "en";
    return LANGUAGES[saved] ? saved : "en";
  } catch {
    return "en";
  }
}

export function getLangPack(lang = "en") {
  return LANGUAGES[lang] || LANGUAGES.en;
}

export function getDict(lang = getLang(), pageKey = "index") {
  return getMergedPageStrings(lang, pageKey);
}

export function t(lang, page, key, fallback = "") {
  const pack = getLangPack(lang);
  return (
    pack?.[page]?.[key] ??
    pack?.common?.[key] ??
    LANGUAGES.en?.[page]?.[key] ??
    LANGUAGES.en?.common?.[key] ??
    fallback
  );
}

export function getMergedPageStrings(lang, pageKey) {
  const enCommon = LANGUAGES.en?.common || {};
  const enPage = LANGUAGES.en?.[pageKey] || {};
  const cur = getLangPack(lang);
  return { ...enCommon, ...enPage, ...(cur?.common || {}), ...(cur?.[pageKey] || {}) };
}

export function applySiteLanguage(lang, pageKey, { selectEl, themeBtn } = {}) {
  const code = LANGUAGES[lang] ? lang : "en";
  const pack = getLangPack(code);
  const strings = getMergedPageStrings(code, pageKey);
  document.documentElement.lang = code;
  document.documentElement.dir = pack.dir || "ltr";
  try {
    localStorage.setItem("agro_lang", code);
    document.cookie = `agro_lang=${encodeURIComponent(code)}; max-age=15552000; path=/; SameSite=Lax`;
  } catch (_) {}
  if (selectEl) selectEl.value = code;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = strings[el.getAttribute("data-i18n")];
    if (typeof val === "string" && val.length) el.textContent = val;
  });
  if (themeBtn) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? t(code, pageKey, "themeLight", "Light Mode") : t(code, pageKey, "themeDark", "Dark Mode");
  }
  window.dispatchEvent(new CustomEvent("agro:langchange", { detail: { lang: code, pack, strings } }));
  return strings;
}

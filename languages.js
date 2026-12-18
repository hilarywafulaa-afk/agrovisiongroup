export function getLangPack(lang = "en") {
  return LANGUAGES[lang] || LANGUAGES.en;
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
  const curCommon = cur?.common || {};
  const curPage = cur?.[pageKey] || {};
  return { ...enCommon, ...enPage, ...curCommon, ...curPage };
}

export function applySiteLanguage(lang, pageKey, { selectEl, themeBtn } = {}) {
  const code = LANGUAGES[lang] ? lang : "en";
  const pack = getLangPack(code);
  const strings = getMergedPageStrings(code, pageKey);

  document.documentElement.lang = code;
  document.documentElement.dir = pack.dir || (code === "ar" ? "rtl" : "ltr");

  try {
    localStorage.setItem("agro_lang", code);
    document.cookie = `agro_lang=${encodeURIComponent(code)}; max-age=15552000; path=/; SameSite=Lax`;
  } catch (_) {}

  if (selectEl) selectEl.value = code;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = strings[key];
    if (typeof val === "string" && val.length) {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = strings[key];
    if (typeof val === "string" && val.length) {
      el.setAttribute("placeholder", val);
    }
  });

  if (themeBtn) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark
      ? t(code, pageKey, "themeLight", "Light Mode")
      : t(code, pageKey, "themeDark", "Dark Mode");
  }

  window.dispatchEvent(
    new CustomEvent("agro:langchange", { detail: { lang: code, pack, strings } })
  );
  return strings;
}

const THEME_KEY = "agro_theme";
const COOKIE_MAX_AGE = 15552000; // 180 days

export function getTheme() {
  try {
    const m = document.cookie.match(/(?:^|; )agro_theme=([^;]+)/);
    const saved = (m && decodeURIComponent(m[1])) || localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (_) {}
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(theme, { persist = true } = {}) {
  const mode = theme === "dark" ? "dark" : "light";
  if (mode === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  document.documentElement.style.colorScheme = mode;

  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, mode);
      document.cookie = `${THEME_KEY}=${encodeURIComponent(mode)}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  window.dispatchEvent(new CustomEvent("agro:themechange", { detail: { theme: mode } }));
  return mode;
}

export function toggleTheme() {
  return applyTheme(getTheme() === "dark" ? "light" : "dark");
}

export function bindThemeToggle(buttonEl, { lightLabel = "Light Mode", darkLabel = "Dark Mode" } = {}) {
  if (!buttonEl) return;
  const syncLabel = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    buttonEl.textContent = isDark ? lightLabel : darkLabel;
    buttonEl.setAttribute("aria-pressed", String(isDark));
  };
  syncLabel();
  buttonEl.addEventListener("click", () => {
    toggleTheme();
    syncLabel();
  });
  window.addEventListener("agro:themechange", syncLabel);
  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY && (e.newValue === "dark" || e.newValue === "light")) {
      applyTheme(e.newValue, { persist: false });
      syncLabel();
    }
  });
}

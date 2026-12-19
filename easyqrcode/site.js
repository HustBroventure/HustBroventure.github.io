const LANGS = ["zh-Hans", "zh-Hant", "en"];

function detectLang() {
  const params = new URLSearchParams(location.search);
  const fromQuery = params.get("lang");
  if (LANGS.includes(fromQuery)) return fromQuery;
  const stored = localStorage.getItem("easyqrcode-lang");
  if (LANGS.includes(stored)) return stored;
  const preferred = navigator.language || "en";
  if (preferred.startsWith("zh-Hant") || preferred.startsWith("zh-TW") || preferred.startsWith("zh-HK") || preferred.startsWith("zh-MO")) {
    return "zh-Hant";
  }
  if (preferred.startsWith("zh")) return "zh-Hans";
  return "en";
}

function withLang(href, lang) {
  const url = new URL(href, location.href);
  url.searchParams.set("lang", lang);
  return url.pathname + url.search + url.hash;
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem("easyqrcode-lang", lang);
  document.querySelectorAll("[data-lang]").forEach((node) => {
    node.hidden = node.getAttribute("data-lang") !== lang;
  });
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-set-lang") === lang));
  });
  const titleNode = document.querySelector(`[data-lang="${lang}"][data-title]`);
  if (titleNode) document.title = titleNode.getAttribute("data-title");
  document.querySelectorAll("[data-keep-lang]").forEach((link) => {
    link.setAttribute("href", withLang(link.getAttribute("href"), lang));
  });
  history.replaceState(null, "", withLang(location.href, lang));
}

document.addEventListener("DOMContentLoaded", () => {
  const lang = detectLang();
  applyLang(lang);
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => applyLang(button.getAttribute("data-set-lang")));
  });
});

// Idioma compartido por los cuatro sitios. El HTML está en español y cada
// elemento lleva su versión en inglés en data-en. ?lang=en abre en inglés.
let lang = new URLSearchParams(location.search).get("lang");
try { lang = lang || localStorage.getItem("lang"); } catch {}
lang = lang === "en" ? "en" : "es";
try { localStorage.setItem("lang", lang); } catch {} // se mantiene al pasar de un sitio a otro
const t = (es, en) => (lang === "en" ? en : es);

function applyLang() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-en]")) {
    el.dataset.es ??= el.innerHTML;
    el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.es;
  }
  const btn = document.getElementById("lang");
  btn.textContent = t("English", "Español");
  document.title = document.documentElement.dataset[lang === "en" ? "titleEn" : "titleEs"];
  document.dispatchEvent(new Event("lang"));
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  try { localStorage.setItem("lang", lang); } catch {}
  history.replaceState(null, "", location.pathname + location.hash);
  applyLang();
});

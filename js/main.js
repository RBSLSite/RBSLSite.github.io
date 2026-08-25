/* 언어 상태: "ko" | "en" (브라우저에 저장되어 유지됩니다) */
function currentLang() {
  try { return localStorage.getItem("rbsl-lang") || "ko"; } catch (e) { return "ko"; }
}
function applyLang(lang) {
  document.body.classList.toggle("lang-en", lang === "en");
  document.documentElement.lang = lang;
  var btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "en" ? "한국어" : "EN";
  renderLists(lang);
}

function renderLists(lang) {
  var en = lang === "en";


}


document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-btn");
  var gnb = document.querySelector("nav.gnb");
  if (btn && gnb) {
    btn.addEventListener("click", function () { gnb.classList.toggle("open"); });
  }

  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = currentLang() === "en" ? "ko" : "en";
      try { localStorage.setItem("rbsl-lang", next); } catch (e) {}
      applyLang(next);
    });
  }
  applyLang(currentLang());
});

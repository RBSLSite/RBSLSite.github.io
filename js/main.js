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

/* 스크롤 시 콘텐츠가 파트 단위로 한 번에 나타나는 효과 */
document.addEventListener("DOMContentLoaded", function () {
  var targets = document.querySelectorAll("section.block > .wrap");
  if (!targets.length) return;
  targets.forEach(function (el) { el.classList.add("reveal"); });

  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  targets.forEach(function (el) { io.observe(el); });
});

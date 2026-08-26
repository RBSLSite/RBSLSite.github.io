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

/* 스크롤 시 요소가 부드럽게 나타나는 효과 (섹션별 시차 적용) */
document.addEventListener("DOMContentLoaded", function () {
  var targets = document.querySelectorAll(
    "section.block .sec-head, section.block .card, section.block .member-card, " +
    ".prof-layout > div, section.block > .wrap > p"
  );
  if (!targets.length) return;

  /* 같은 섹션 안에서는 순서대로 살짝 늦게 나타나도록 */
  var counters = new Map();
  targets.forEach(function (el) {
    var sec = el.closest("section") || document.body;
    var n = counters.get(sec) || 0;
    counters.set(sec, n + 1);
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min(n * 80, 320) + "ms";
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  targets.forEach(function (el) { io.observe(el); });
});

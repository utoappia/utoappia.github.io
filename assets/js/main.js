(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Language (EN / 繁中) ---------- */
  var META = {
    en: {
      title: "Utoappia — Apps rooted in timeless traditions",
      desc: "Utoappia (烏托應用邦) is an independent studio building calm, carefully crafted iOS and Android apps: Board Game Coach, 心誠則靈, Chrono-Acupuncture (子午靈龜) and 五運六氣."
    },
    zh: {
      title: "烏托應用邦 Utoappia — 以科技傳承經典智慧",
      desc: "烏托應用邦（Utoappia）是一間獨立應用工作室，作品包括 Board Game Coach 棋類教練、心誠則靈、子午靈龜與五運六氣，支援 iOS 與 Android。"
    }
  };
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-zh]"));
  nodes.forEach(function (el) { el.setAttribute("data-en", el.innerHTML); });

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  function setLang(lang) {
    var zh = lang === "zh";
    nodes.forEach(function (el) { el.innerHTML = el.getAttribute(zh ? "data-zh" : "data-en"); });
    root.lang = zh ? "zh-Hant" : "en";
    document.title = META[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", META[lang].desc);
  }

  var params = new URLSearchParams(location.search);
  var initial = params.get("lang");
  if (initial !== "en" && initial !== "zh") initial = store("utoappia-lang");
  if (initial !== "en" && initial !== "zh") {
    var langs = navigator.languages || [navigator.language || "en"];
    initial = /^zh/i.test(langs[0] || "") ? "zh" : "en";
  }
  if (initial === "zh") setLang("zh");

  var toggle = document.querySelector(".lang-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = /^zh/.test(root.lang) ? "en" : "zh";
    setLang(next);
    store("utoappia-lang", next);
  });

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  // Anything already on screen reveals right away (don't wait on the observer).
  items = items.filter(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      requestAnimationFrame(function () { el.classList.add("in"); });
      return false;
    }
    return true;
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

/* Ilham Sulaksono — SRE Portfolio
   Theme persistence · scroll reveals · count-up metrics · nav state · mobile menu */
(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────────── Theme ───────────── */
  var THEME_KEY = "ilham-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f3f1ea" : "#0a0b0e");
  }

  // Resolve saved theme (default dark) before paint to avoid flash.
  try {
    var saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === "light" || saved === "dark" ? saved : "dark");
  } catch (e) {
    applyTheme("dark");
  }

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ───────────── Reveal on scroll ───────────── */
  var reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = el.getAttribute("data-d");
          if (delay !== null) el.style.setProperty("--d", delay);
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ───────────── Count-up metrics ───────────── */
  function animateCount(el) {
    var to = parseInt(el.getAttribute("data-to"), 10) || 0;
    if (prefersReduced) { el.textContent = String(to); return; }
    var dur = 1200, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = String(Math.round(eased * to));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll(".count");
  if (counters.length) {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }
  }

  /* ───────────── Nav state on scroll ───────────── */
  var nav = document.getElementById("nav");
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    if (nav) {
      if (y > 8) nav.classList.add("scrolled"); else nav.classList.remove("scrolled");
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ───────────── Mobile menu ───────────── */
  var menuBtn = document.getElementById("menuToggle");
  var navLinks = document.querySelector(".nav-links");
  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ───────────── Active nav link on scroll ───────────── */
  var sections = document.querySelectorAll("main section[id]");
  var linkMap = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    linkMap[a.getAttribute("href")] = a;
  });
  if (sections.length && "IntersectionObserver" in window && !prefersReduced) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = "#" + entry.target.id;
          Object.keys(linkMap).forEach(function (k) { linkMap[k].classList.remove("active"); });
          if (linkMap[id]) linkMap[id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* ───────────── Year ───────────── */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

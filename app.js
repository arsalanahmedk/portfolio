// Arsalan Ahmed Khan — Portfolio interactions.
// No backend, no tracking, no data leaves the browser.

(function () {
  "use strict";

  // ---- Theme: saved choice wins, otherwise the system preference ----
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  try {
    var saved = window.localStorage.getItem("ak-theme");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.setAttribute("data-theme", "dark");
    }
  } catch (e) { /* private mode: keep the default light theme */ }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { window.localStorage.setItem("ak-theme", next); } catch (e) {}
    });
  }

  // ---- Mobile menu ----
  var menuToggle = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---- Rotating role words in the hero ----
  var roles = ["AI tools", "web apps", "Python software", "ML projects"];
  var rotator = document.getElementById("roleRotator");
  var index = 0;
  if (rotator) {
    window.setInterval(function () {
      index = (index + 1) % roles.length;
      rotator.textContent = roles[index];
    }, 2600);
  }

  // ---- Reveal sections as they scroll into view ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // ---- Highlight the nav link for the section in view ----
  var sections = ["about", "projects", "skills", "education", "contact"];
  var linkById = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    linkById[a.getAttribute("href").slice(1)] = a;
  });
  function setActive() {
    var current = "";
    var pos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= pos) { current = id; }
    });
    Object.keys(linkById).forEach(function (id) {
      linkById[id].classList.toggle("active", id === current);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  // ---- Footer year ----
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }
})();

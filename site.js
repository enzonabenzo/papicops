// Préchargement, menu mobile, apparition au défilement
(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  // Compteur 0 → 100 % (une seule fois par visite)
  var loader = document.querySelector(".loader");
  var count = loader && loader.querySelector(".count");
  var seen = sessionStorage.getItem("papicops-seen");
  if (loader && !seen && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var n = 0;
    var t = setInterval(function () {
      n += Math.ceil(Math.random() * 9);
      if (n >= 100) { n = 100; clearInterval(t); setTimeout(finish, 250); }
      count.textContent = n + "%";
    }, 40);
  } else {
    if (loader) loader.remove();
    requestAnimationFrame(function () { root.classList.add("ready"); });
  }
  function finish() {
    sessionStorage.setItem("papicops-seen", "1");
    loader.classList.add("done");
    root.classList.add("ready");
    setTimeout(function () { loader.remove(); }, 1000);
  }

  // Mode sombre
  var toggles = document.querySelectorAll("[data-theme-toggle]");
  function label() {
    var dark = root.getAttribute("data-theme") === "dark";
    toggles.forEach(function (b) { b.textContent = dark ? "Mode clair" : "Mode sombre"; });
  }
  toggles.forEach(function (b) {
    b.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") !== "dark";
      if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
      localStorage.setItem("papicops-theme", dark ? "dark" : "light");
      label();
    });
  });
  label();

  // Menu
  var overlay = document.querySelector(".overlay");
  document.querySelectorAll("[data-menu]").forEach(function (b) {
    b.addEventListener("click", function () { overlay.classList.toggle("open"); });
  });
  if (overlay) overlay.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { overlay.classList.remove("open"); });
  });

  // Apparition au défilement
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  // En-tête collé en haut une fois le bandeau passé
  addEventListener("scroll", function () {
    document.body.classList.toggle("scrolled", scrollY > 40);
  }, { passive: true });

  // Image manquante → bloc vide
  document.querySelectorAll("img[data-ph]").forEach(function (img) {
    img.addEventListener("error", function () {
      var d = document.createElement("div");
      d.className = "placeholder label";
      d.textContent = img.getAttribute("data-ph");
      img.replaceWith(d);
    });
    if (img.complete && !img.naturalWidth) img.dispatchEvent(new Event("error"));
  });
})();

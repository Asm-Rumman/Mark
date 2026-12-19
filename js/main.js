/* Islamic Aid Bangladesh homepage: language switcher, donation card, mobile menu.
   Text for every language lives in js/i18n.js. */
(function () {
  "use strict";

  var STORAGE_KEY = "iab-lang";
  var RTL = { ar: true };
  var LANGS = ["en", "tr", "ar", "bn"];
  var EMAIL = "islamicaidbd@yahoo.com";

  var lang = "en";
  var cause = 1; // 1 Zakat, 2 Orphan, 3 Qurbani, 4 General

  function t(key) {
    var d = window.I18N[lang];
    if (d && d[key] !== undefined) return d[key];
    return window.I18N.en[key] || "";
  }

  function pickInitialLanguage() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    if (saved && LANGS.indexOf(saved) > -1) return saved;
    var nav = ((navigator.language || "en") + "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : "en";
  }

  function renderCause() {
    var buttons = document.querySelectorAll("[data-cause]");
    for (var i = 0; i < buttons.length; i++) {
      var on = Number(buttons[i].getAttribute("data-cause")) === cause;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    document.getElementById("cause-blurb").textContent = t("c" + cause + "b");
    var cta = document.getElementById("cause-cta");
    cta.textContent = t("c" + cause + "c");
    var label = t("c" + cause + "l");
    var subject = label + " " + t("pledge");
    var body = t("mail0") + "\n\n" + t("mail1") + ": " + label + "\n" +
      t("mail2") + ":\n" + t("mail3") + ":\n" + t("mail4") + ":\n";
    cta.setAttribute("href", "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body));
  }

  function applyLanguage(code, save) {
    lang = code;
    var root = document.documentElement;
    root.setAttribute("lang", code);
    root.setAttribute("dir", RTL[code] ? "rtl" : "ltr");
    document.title = t("docTitle");

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = t(nodes[i].getAttribute("data-i18n"));
      if (value) nodes[i].textContent = value;
    }
    var aria = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < aria.length; j++) {
      aria[j].setAttribute("aria-label", t(aria[j].getAttribute("data-i18n-aria")));
    }
    // Step numbers use Bangla digits in Bangla
    var digits = code === "bn" ? ["১", "২", "৩"] : ["1", "2", "3"];
    var steps = document.querySelectorAll(".step-n");
    for (var s = 0; s < steps.length; s++) steps[s].setAttribute("data-n", digits[s]);

    var langButtons = document.querySelectorAll("[data-lang]");
    for (var k = 0; k < langButtons.length; k++) {
      langButtons[k].setAttribute("aria-pressed", langButtons[k].getAttribute("data-lang") === code ? "true" : "false");
    }
    renderCause();
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* storage blocked: ignore */ }
    }
  }

  document.addEventListener("click", function (event) {
    var langBtn = event.target.closest("[data-lang]");
    if (langBtn) { applyLanguage(langBtn.getAttribute("data-lang"), true); return; }
    var causeBtn = event.target.closest("[data-cause]");
    if (causeBtn) { cause = Number(causeBtn.getAttribute("data-cause")); renderCause(); return; }
    var menuBtn = event.target.closest(".menu-btn");
    if (menuBtn) {
      var nav = document.getElementById("nav");
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }
    if (event.target.closest(".nav a")) {
      document.getElementById("nav").classList.remove("open");
      document.querySelector(".menu-btn").setAttribute("aria-expanded", "false");
    }
  });

  applyLanguage(pickInitialLanguage(), false);
})();

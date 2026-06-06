/* ============================================================
   MAIN.JS — Original Thai-Imbiss
   Sprache (DE/EN), Menü-Rendering, Live-Öffnungsstatus,
   Cookie-Banner, mobile Navigation.
   Klassisches Script (kein Build-Step nötig).
   ============================================================ */

(function () {
  "use strict";

  // ----- Konstanten -----------------------------------------
  var LS_LANG = "oti_lang";
  var LS_COOKIE = "oti_cookie_consent";
  var DEFAULT_LANG = "de";

  /* Öffnungszeiten — indexiert nach JS getDay():
     0=Sonntag, 1=Montag, ... 6=Samstag.
     open=false => geschlossen. Zeiten in Minuten ab Mitternacht
     werden zur Laufzeit aus "start"/"end" (HH:MM) berechnet. */
  var HOURS = [
    { key: "day.sun", open: false },                       // 0 So
    { key: "day.mon", open: false },                       // 1 Mo
    { key: "day.tue", open: true, start: "11:30", end: "20:30" }, // 2 Di
    { key: "day.wed", open: true, start: "11:30", end: "20:30" }, // 3 Mi
    { key: "day.thu", open: true, start: "11:30", end: "20:30" }, // 4 Do
    { key: "day.fri", open: true, start: "11:30", end: "20:30" }, // 5 Fr
    { key: "day.sat", open: true, start: "13:30", end: "20:30" }, // 6 Sa
  ];
  // Anzeige-Reihenfolge Mo–So
  var DISPLAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

  // ----- Hilfsfunktionen ------------------------------------
  function t(key) {
    var lang = getLang();
    var dict = window.TRANSLATIONS[lang] || window.TRANSLATIONS[DEFAULT_LANG];
    return (dict && dict[key]) || key;
  }

  function getLang() {
    var stored = null;
    try {
      stored = localStorage.getItem(LS_LANG);
    } catch (e) {}
    return stored === "en" || stored === "de" ? stored : DEFAULT_LANG;
  }

  function setLang(lang) {
    try {
      localStorage.setItem(LS_LANG, lang);
    } catch (e) {}
  }

  function toMinutes(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  // ----- i18n: Texte anwenden -------------------------------
  function applyTranslations() {
    var lang = getLang();
    document.documentElement.setAttribute("lang", lang);

    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    // Attribute übersetzen: data-i18n-attr="aria-label:key;title:key"
    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    attrNodes.forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var kv = pair.split(":");
        if (kv.length === 2) el.setAttribute(kv[0].trim(), t(kv[1].trim()));
      });
    });

    // Sprachblöcke (z.B. Impressum/Datenschutz) ein-/ausblenden
    var blocks = document.querySelectorAll("[data-lang-block]");
    blocks.forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-block") !== lang;
    });

    // Sprach-Toggle aktiven Zustand setzen
    var btns = document.querySelectorAll("[data-lang-btn]");
    btns.forEach(function (b) {
      var isActive = b.getAttribute("data-lang-btn") === lang;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  // ----- Menü rendern ---------------------------------------
  function renderMenu() {
    var root = document.getElementById("menu-grid");
    if (!root || !window.MENU_DATA) return;
    var lang = getLang();
    var html = "";

    window.MENU_DATA.forEach(function (cat) {
      html += '<div class="menu-card" data-reveal>';
      html +=
        '<div class="menu-card__head">' +
        '<span class="menu-card__icon" aria-hidden="true">' +
        cat.icon +
        "</span>" +
        '<h3 class="menu-card__title">' +
        escapeHtml(cat.title[lang]) +
        "</h3>" +
        "</div>";

      if (cat.note) {
        html +=
          '<p class="menu-card__note">' + escapeHtml(cat.note[lang]) + "</p>";
      }

      html += '<ul class="dish-list">';
      cat.items.forEach(function (item) {
        // Preis rechts: einzelner Preis ODER "ab X" bei Varianten
        var priceHtml = "";
        if (item.price) {
          priceHtml = escapeHtml(item.price);
        } else if (item.variants && item.variants.length) {
          priceHtml =
            '<small>' + t("menu.from") + "</small> " +
            escapeHtml(item.variants[0].price);
        }

        html += '<li class="dish">';
        html +=
          '<div class="dish__main">' +
          '<span class="dish__name">' +
          (item.no ? '<span class="dish__no">' + escapeHtml(item.no) + ".</span> " : "") +
          escapeHtml(item.name[lang]) +
          renderAllergens(item.allergens) +
          renderTags(item.tags) +
          "</span>" +
          '<span class="dish__price">' +
          priceHtml +
          "</span>" +
          "</div>";
        if (item.desc) {
          html +=
            '<p class="dish__desc">' + escapeHtml(item.desc[lang]) + "</p>";
        }

        // Protein-Varianten (A–F) als übersichtliche Liste
        if (item.variants && item.variants.length) {
          html += '<ul class="variant-list">';
          item.variants.forEach(function (v) {
            html +=
              "<li><span>" +
              escapeHtml(v.label[lang]) +
              '</span><span class="variant-price">' +
              escapeHtml(v.price) +
              "</span></li>";
          });
          html += "</ul>";
        }

        html += "</li>";
      });
      html += "</ul>";

      html += "</div>";
    });

    root.innerHTML = html;
    // Neu gerenderte Karten direkt sichtbar machen
    root.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function renderAllergens(all) {
    if (!all) return "";
    return '<span class="dish__allergens">' + escapeHtml(all) + "</span>";
  }

  function renderTags(tags) {
    if (!tags || !tags.length) return "";
    return tags
      .map(function (tag) {
        return (
          '<span class="tag tag--' + tag + '">' + t("tag." + tag) + "</span>"
        );
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ----- Öffnungszeiten-Tabelle + Live-Status ---------------
  function renderHours() {
    var tbody = document.getElementById("hours-body");
    if (!tbody) return;
    var now = new Date();
    var todayIdx = now.getDay();
    var rows = "";

    DISPLAY_ORDER.forEach(function (idx) {
      var d = HOURS[idx];
      var isToday = idx === todayIdx;
      var timeText = d.open ? d.start + " – " + d.end : t("hours.closed");
      rows +=
        '<tr class="hours-row' +
        (isToday ? " hours-row--today" : "") +
        '">' +
        '<th scope="row">' +
        t(d.key) +
        (isToday
          ? ' <span class="today-pill">' + t("hours.today") + "</span>"
          : "") +
        "</th>" +
        "<td" +
        (d.open ? "" : ' class="is-closed"') +
        ">" +
        timeText +
        "</td>" +
        "</tr>";
    });
    tbody.innerHTML = rows;

    renderStatus();
  }

  // Live-Status: geöffnet / geschlossen (+ nächste Info)
  function computeStatus() {
    var now = new Date();
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var today = HOURS[day];

    if (today.open && mins >= toMinutes(today.start) && mins < toMinutes(today.end)) {
      return { open: true, untilKey: "status.openUntil", time: today.end };
    }
    // Heute noch nicht geöffnet?
    if (today.open && mins < toMinutes(today.start)) {
      return { open: false, nextKey: "status.opensAt", time: today.start };
    }
    // Nächsten geöffneten Tag suchen
    for (var i = 1; i <= 7; i++) {
      var idx = (day + i) % 7;
      if (HOURS[idx].open) {
        return {
          open: false,
          nextKey: "status.opensTomorrow",
          time: t(HOURS[idx].key) + " " + HOURS[idx].start,
        };
      }
    }
    return { open: false };
  }

  function renderStatus() {
    var s = computeStatus();
    var els = document.querySelectorAll("[data-status]");
    els.forEach(function (el) {
      el.classList.remove("status--open", "status--closed");
      el.classList.add(s.open ? "status--open" : "status--closed");

      var dot = '<span class="status__dot" aria-hidden="true"></span>';
      var label = s.open ? t("status.open") : t("status.closed");
      var extra = "";
      if (s.open && s.time) extra = " · " + t(s.untilKey) + " " + s.time;
      else if (!s.open && s.time)
        extra = " · " + t(s.nextKey) + " " + s.time;

      el.innerHTML = dot + "<span>" + label + extra + "</span>";
    });
  }

  // ----- Sprach-Umschaltung ---------------------------------
  function initLangToggle() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-btn");
        if (lang === getLang()) return;
        setLang(lang);
        rerenderAll();
      });
    });
  }

  function rerenderAll() {
    applyTranslations();
    renderMenu();
    renderHours();
  }

  // ----- Mobile Navigation ----------------------------------
  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("nav-links");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }
    function open() {
      menu.classList.add("is-open");
      toggle.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
    }

    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) close();
      else open();
    });

    // Bei Klick auf einen Anker-Link schließen
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });

    // Schließen mit ESC
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  // ----- Navbar Scroll-Schatten -----------------------------
  function initNavbarScroll() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    function onScroll() {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ----- Cookie-Banner --------------------------------------
  function getConsent() {
    try {
      return localStorage.getItem(LS_COOKIE);
    } catch (e) {
      return null;
    }
  }
  function setConsent(value) {
    try {
      localStorage.setItem(LS_COOKIE, value);
    } catch (e) {}
  }

  function initCookieBanner() {
    var banner = document.getElementById("cookie-banner");
    var consent = getConsent();

    if (consent === "accepted") {
      loadMap();
    }
    if (!banner) return;

    if (consent === "accepted" || consent === "declined") {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;

    var accept = document.getElementById("cookie-accept");
    var decline = document.getElementById("cookie-decline");
    if (accept)
      accept.addEventListener("click", function () {
        setConsent("accepted");
        banner.hidden = true;
        loadMap();
      });
    if (decline)
      decline.addEventListener("click", function () {
        setConsent("declined");
        banner.hidden = true;
      });
  }

  // Google-Map erst nach Zustimmung laden (DSGVO-freundlich)
  function loadMap() {
    var frame = document.getElementById("map-frame");
    var placeholder = document.getElementById("map-placeholder");
    if (frame && frame.getAttribute("data-src") && !frame.getAttribute("src")) {
      frame.setAttribute("src", frame.getAttribute("data-src"));
    }
    if (placeholder) placeholder.hidden = true;
  }

  // Manuelles Laden der Karte (Button im Platzhalter)
  function initMapPlaceholder() {
    var btn = document.getElementById("map-load-btn");
    if (btn)
      btn.addEventListener("click", function () {
        setConsent("accepted");
        var banner = document.getElementById("cookie-banner");
        if (banner) banner.hidden = true;
        loadMap();
      });
  }

  // ----- Footer-Jahr ----------------------------------------
  function initYear() {
    var el = document.getElementById("footer-year");
    if (el) el.textContent = new Date().getFullYear();
  }

  // ----- Reveal-Animation beim Scrollen ---------------------
  function initReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  // ----- Init -----------------------------------------------
  function init() {
    applyTranslations();
    renderMenu();
    renderHours();
    initLangToggle();
    initMobileNav();
    initNavbarScroll();
    initCookieBanner();
    initMapPlaceholder();
    initReveal();
    initYear();
    // Status minütlich aktualisieren
    setInterval(renderStatus, 60 * 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

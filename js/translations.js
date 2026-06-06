/* ============================================================
   ÜBERSETZUNGEN — Deutsch (Standard) & Englisch
   ------------------------------------------------------------
   Im HTML wird über  data-i18n="key"  auf einen Schlüssel
   verwiesen. main.js setzt den passenden Text je Sprache.
   Für Attribute:  data-i18n-attr="aria-label:key"
   ============================================================ */

const TRANSLATIONS = {
  de: {
    // --- Navigation ---
    "nav.home": "Start",
    "nav.menu": "Menü",
    "nav.hours": "Öffnungszeiten",
    "nav.contact": "Kontakt",
    "nav.call": "Anrufen",

    // --- Hero ---
    "hero.badge": "★ 4,9 · 287 Google-Rezensionen",
    "hero.title": "Authentische Thai-Küche aus Böblingen",
    "hero.subtitle":
      "Frisch im Wok zubereitet – aromatische Currys, knuspriges Pad Thai und echtes thailändisches Streetfood zum Mitnehmen.",
    "hero.cta.call": "Anrufen / Bestellen",
    "hero.cta.route": "Route planen",
    "hero.location": "Heinkelstraße 9, 71034 Böblingen · in der Game Zone Casino",

    // --- Status ---
    "status.open": "Jetzt geöffnet",
    "status.closed": "Aktuell geschlossen",
    "status.openUntil": "Geöffnet bis",
    "status.opensAt": "Öffnet",
    "status.opensTomorrow": "Öffnet wieder",

    // --- Menü ---
    "menu.kicker": "Unsere Karte",
    "menu.title": "Speisekarte",
    "menu.disclaimer": "Auszug aus unserer Speisekarte · Änderungen vorbehalten.",
    "menu.allergenNote":
      "Buchstaben & Zahlen (z. B. a1, b, c …) kennzeichnen Allergene und Zusatzstoffe – Legende auf Anfrage.",
    "menu.from": "ab",
    "menu.proteins": "Protein-Auswahl:",

    // Tags
    "tag.vegan": "vegan",
    "tag.veggie": "vegetarisch",
    "tag.spicy": "scharf",
    "tag.new": "neu",

    // --- Öffnungszeiten ---
    "hours.kicker": "Wann wir für dich da sind",
    "hours.title": "Öffnungszeiten",
    "hours.today": "Heute",
    "hours.closed": "Geschlossen",
    "day.mon": "Montag",
    "day.tue": "Dienstag",
    "day.wed": "Mittwoch",
    "day.thu": "Donnerstag",
    "day.fri": "Freitag",
    "day.sat": "Samstag",
    "day.sun": "Sonntag",

    // --- Kontakt ---
    "contact.kicker": "Besuch uns",
    "contact.title": "Standort & Kontakt",
    "contact.addressLabel": "Adresse",
    "contact.addressNote": "In der „Game Zone Casino“",
    "contact.phoneLabel": "Telefon",
    "contact.hoursLabel": "Öffnungszeiten",
    "contact.cta.route": "In Google Maps öffnen",
    "contact.cta.whatsapp": "WhatsApp",
    "contact.mapTitle": "Karte: Standort Original Thai-Imbiss",

    // --- Footer ---
    "footer.tagline": "Authentische thailändische Küche & Streetfood in Böblingen.",
    "footer.contact": "Kontakt",
    "footer.hours": "Öffnungszeiten",
    "footer.legal": "Rechtliches",
    "footer.imprint": "Impressum",
    "footer.privacy": "Datenschutz",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.madeNote": "Vorschau-Website – Logo & finale Inhalte folgen.",

    // --- Cookie-Banner ---
    "cookie.text":
      "Wir verwenden nur technisch notwendige Cookies sowie – nach deiner Zustimmung – die eingebettete Google-Karte. Mehr dazu in der Datenschutzerklärung.",
    "cookie.accept": "Akzeptieren",
    "cookie.decline": "Ablehnen",

    // --- Sprache ---
    "lang.switch": "Sprache wechseln",

    // --- Rechtsseiten gemeinsam ---
    "legal.back": "← Zurück zur Startseite",
  },

  en: {
    // --- Navigation ---
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.hours": "Opening Hours",
    "nav.contact": "Contact",
    "nav.call": "Call",

    // --- Hero ---
    "hero.badge": "★ 4.9 · 287 Google reviews",
    "hero.title": "Authentic Thai Cuisine in Böblingen",
    "hero.subtitle":
      "Freshly cooked in the wok – aromatic curries, crispy Pad Thai and real Thai street food to take away.",
    "hero.cta.call": "Call / Order",
    "hero.cta.route": "Get Directions",
    "hero.location": "Heinkelstraße 9, 71034 Böblingen · inside Game Zone Casino",

    // --- Status ---
    "status.open": "Open now",
    "status.closed": "Currently closed",
    "status.openUntil": "Open until",
    "status.opensAt": "Opens",
    "status.opensTomorrow": "Opens again",

    // --- Menu ---
    "menu.kicker": "Our Menu",
    "menu.title": "Menu",
    "menu.disclaimer": "Excerpt from our menu · subject to change.",
    "menu.allergenNote":
      "Letters & numbers (e.g. a1, b, c …) indicate allergens and additives – legend on request.",
    "menu.from": "from",
    "menu.proteins": "Choice of protein:",

    // Tags
    "tag.vegan": "vegan",
    "tag.veggie": "vegetarian",
    "tag.spicy": "spicy",
    "tag.new": "new",

    // --- Opening Hours ---
    "hours.kicker": "When we're here for you",
    "hours.title": "Opening Hours",
    "hours.today": "Today",
    "hours.closed": "Closed",
    "day.mon": "Monday",
    "day.tue": "Tuesday",
    "day.wed": "Wednesday",
    "day.thu": "Thursday",
    "day.fri": "Friday",
    "day.sat": "Saturday",
    "day.sun": "Sunday",

    // --- Contact ---
    "contact.kicker": "Visit us",
    "contact.title": "Location & Contact",
    "contact.addressLabel": "Address",
    "contact.addressNote": "Inside “Game Zone Casino”",
    "contact.phoneLabel": "Phone",
    "contact.hoursLabel": "Opening Hours",
    "contact.cta.route": "Open in Google Maps",
    "contact.cta.whatsapp": "WhatsApp",
    "contact.mapTitle": "Map: location of Original Thai-Imbiss",

    // --- Footer ---
    "footer.tagline": "Authentic Thai cuisine & street food in Böblingen.",
    "footer.contact": "Contact",
    "footer.hours": "Opening Hours",
    "footer.legal": "Legal",
    "footer.imprint": "Imprint",
    "footer.privacy": "Privacy Policy",
    "footer.rights": "All rights reserved.",
    "footer.madeNote": "Preview website – logo & final content to follow.",

    // --- Cookie banner ---
    "cookie.text":
      "We only use technically necessary cookies and – with your consent – the embedded Google Map. Learn more in our privacy policy.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline",

    // --- Language ---
    "lang.switch": "Switch language",

    // --- Shared legal pages ---
    "legal.back": "← Back to home",
  },
};

if (typeof window !== "undefined") {
  window.TRANSLATIONS = TRANSLATIONS;
}

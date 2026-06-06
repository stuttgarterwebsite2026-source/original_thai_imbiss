# Original Thai-Imbiss — One-Page Website

Professionelle, zweisprachige (DE/EN) Vorschau-Website für den **Original
Thai-Imbiss**, Heinkelstraße 9, 71034 Böblingen (in der Game Zone Casino).

Reine **HTML/CSS/JS**-Lösung – kein Build-Schritt, keine Abhängigkeiten.
Einfach im Browser öffnen oder über einen kleinen lokalen Server starten.

---

## 📁 Ordnerstruktur

```
Original Thai-Imbiss/
├── index.html            # Startseite (Hero, Menü, Öffnungszeiten, Kontakt)
├── impressum.html        # Impressum (§5 TMG) – DE/EN, mit Platzhaltern
├── datenschutz.html      # Datenschutzerklärung (DSGVO) – DE/EN
├── css/
│   └── styles.css        # gesamtes Design (Mobile-First, warme Thai-Farben)
├── js/
│   ├── translations.js   # alle Texte DE/EN  ← Texte hier anpassen
│   ├── menu-data.js      # Beispiel-Menükarte ← Gerichte & Preise hier ändern
│   └── main.js           # Logik: Sprache, Menü, Live-Status, Cookies, Nav
├── logo/
│   └── PLATZHALTER-LOGO-HIER.txt   # Anleitung zum Logo-Austausch
└── README.md
```

---

## 🚀 Lokal starten

**Option A – einfach Doppelklick:**
`index.html` im Browser öffnen. Funktioniert sofort.

**Option B – lokaler Server (empfohlen, für saubere Pfade):**

```bash
# im Projektordner ausführen:
python3 -m http.server 8000
# danach im Browser öffnen:
# http://localhost:8000
```

Alternativen: `npx serve` oder die VS-Code-Erweiterung „Live Server“.

---

## ✏️ Was du leicht selbst anpassen kannst

| Möchtest du ändern…           | Datei                  |
|-------------------------------|------------------------|
| Gerichte, Beschreibungen, **Preise** | `js/menu-data.js` |
| Texte / Übersetzungen (DE & EN) | `js/translations.js` |
| Öffnungszeiten                | `js/main.js` → `HOURS` |
| Farben & Design               | `css/styles.css` → `:root` |
| Logo                          | `logo/` (siehe Anleitung dort) |
| Impressum-Pflichtangaben      | `impressum.html` (gelb markierte Platzhalter) |
| Verantwortlicher Datenschutz  | `datenschutz.html` (gelb markierte Platzhalter) |

---

## ✅ Enthaltene Funktionen

- **Sticky Navbar** mit Logo-Platzhalter, Ankerlinks & Sprach-Toggle (DE | EN)
- **Hero** mit appetitlichem Thai-Food-Bild, 4,9-Sterne-Badge, Anruf- & Route-Buttons
- **Beispiel-Menükarte** in Kategorien (Vorspeisen, Suppen, Currys, Wok & Nudeln,
  Getränke, Desserts) inkl. dezenter „Beispielkarte“-Kennzeichnung
- **Öffnungszeiten** als Tabelle mit **automatischer Hervorhebung des heutigen Tags**
  und **Live-Status** „Jetzt geöffnet / Geschlossen“ (inkl. „Öffnet bis / Öffnet …“)
- **Kontakt** mit `tel:`-Link, WhatsApp-Button und Google-Maps-Einbettung
  (lädt **DSGVO-freundlich erst nach Zustimmung**)
- **Zweisprachigkeit** komplett ohne Neuladen, Sprache in `localStorage` gespeichert
- **Cookie-Banner** (Akzeptieren / Ablehnen), Auswahl gespeichert
- **Impressum & Datenschutz** zweisprachig über denselben Toggle
- **Responsive / Mobile-First**, dezente Scroll-Animationen, `prefers-reduced-motion`

---

## ⚠️ Vor dem Livegang noch erledigen

1. **Logo** einsetzen (Ordner `logo/`).
2. **Menüpreise & Gerichte** final eintragen (`js/menu-data.js`).
3. **Impressum**: gelb markierte Platzhalter `[…]` vollständig ausfüllen
   (Name/Firma, Inhaber, ggf. USt-IdNr., E-Mail).
4. **Datenschutz**: Verantwortlichen & E-Mail eintragen; bei Bedarf juristisch prüfen lassen.
5. Optional: **Google Fonts lokal** einbinden (datensparsamer) und Hero-Bild
   durch ein eigenes Foto des Imbisses ersetzen.

> Hinweis: Die verwendeten Food-Bilder stammen von Unsplash (frei nutzbar) und
> dienen als Platzhalter; sie können durch eigene Fotos ersetzt werden.

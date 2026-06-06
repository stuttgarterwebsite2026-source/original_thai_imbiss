/* ============================================================
   MENÜ-DATEN — Original Thai-Imbiss
   ------------------------------------------------------------
   Übernommen von der Original-Speisekarte (Fotos).
   Hinweis: Auf den Vorlagen waren die Nummern 1–7, 20–31 sowie
   die Extras 60–66 sichtbar. Fehlende Nummern (8–19, 32–59,
   Getränke & Desserts) können hier jederzeit ergänzt werden.

   So pflegst du die Karte:
   - "no"       : Nummer auf der Karte
   - "name"     : Gerichtname (DE / EN)
   - "desc"     : Beschreibung (DE / EN)
   - "price"    : EINZELPREIS als String, z.B. "5,00 €"
   - "variants" : Protein-Varianten (A–F) mit je eigenem Preis
   - "allergens": Allergen-/Zusatzstoff-Buchstaben (z.B. "b, c, d")
   - "tags"     : "vegan" | "veggie" | "spicy" | "new"

   TIPP: Die meisten Wok-/Curry-Gerichte (20–31) nutzen dieselben
   Varianten/Preise. Diese sind einmal in STANDARD_VARIANTS
   hinterlegt – Preis ändern = an EINER Stelle ändern.
   ============================================================ */

// Standard-Protein-Varianten A–F (für Gerichte 20–31)
var STANDARD_VARIANTS = [
  { label: { de: "A · Vegetarisch mit Tofu", en: "A · Vegetarian with tofu" }, price: "9,90 €" },
  { label: { de: "B · Hähnchenfleisch", en: "B · Chicken" }, price: "10,90 €" },
  { label: { de: "C · Knuspriges Hähnchen", en: "C · Crispy chicken" }, price: "11,50 €" },
  { label: { de: "D · Rindfleisch", en: "D · Beef" }, price: "11,50 €" },
  { label: { de: "E · Garnelen (5 Stück)", en: "E · Prawns (5 pcs)" }, price: "12,50 €" },
  { label: { de: "F · Knusprige Ente", en: "F · Crispy duck" }, price: "13,50 €" },
];

const MENU_DATA = [
  {
    id: "vorspeisen",
    icon: "🥢",
    title: { de: "Vorspeisen", en: "Starters" },
    items: [
      {
        no: 1,
        name: { de: "Po Pier Pak", en: "Po Pier Pak" },
        desc: {
          de: "Vegetarische Frühlingsrollen mit Gemüse, Glasnudeln, Karotten & Spitzkohl – 5 Stück",
          en: "Vegetarian spring rolls with vegetables, glass noodles, carrots & pointed cabbage – 5 pcs",
        },
        price: "5,00 €",
        allergens: "d, a1",
        tags: ["veggie"],
      },
      {
        no: 2,
        name: { de: "Po Pier Gai", en: "Po Pier Gai" },
        desc: {
          de: "Frühlingsrollen mit Hähnchenfleisch, Gemüse, Glasnudeln, Karotten & Spitzkohl – 5 Stück",
          en: "Spring rolls with chicken, vegetables, glass noodles, carrots & pointed cabbage – 5 pcs",
        },
        price: "5,00 €",
        allergens: "d, a1",
      },
      {
        no: 3,
        name: { de: "Frittierte Wan Tan", en: "Fried Wontons" },
        desc: {
          de: "Mit Hähnchen und Garnelen – 7 Stück",
          en: "With chicken and prawns – 7 pcs",
        },
        price: "5,00 €",
        allergens: "a1, b, d, g",
      },
      {
        no: 4,
        name: { de: "Gai Satay", en: "Gai Satay" },
        desc: {
          de: "Hühnerfleischspieße mit Erdnusssoße – 3 Spieße",
          en: "Chicken skewers with peanut sauce – 3 skewers",
        },
        price: "6,00 €",
        allergens: "c, e",
      },
    ],
  },
  {
    id: "suppen",
    icon: "🍜",
    title: { de: "Suppen", en: "Soups" },
    items: [
      {
        no: 5,
        name: { de: "Wan Tan Suppe", en: "Wonton Soup" },
        desc: {
          de: "Gefüllt mit Hähnchen und Garnelen",
          en: "Filled with chicken and prawns",
        },
        price: "5,90 €",
        allergens: "a1, b, d, g",
      },
      {
        no: 6,
        name: { de: "Tom Yam Gai", en: "Tom Yam Gai" },
        desc: {
          de: "Hühnersuppe mit Chilipaste, Champignons, Thai-Gewürzen & Kokosmilch",
          en: "Chicken soup with chili paste, mushrooms, Thai spices & coconut milk",
        },
        price: "5,90 €",
        allergens: "b, a1",
        tags: ["spicy"],
      },
      {
        no: 7,
        name: { de: "Tom Yam Gung", en: "Tom Yam Gung" },
        desc: {
          de: "Garnelensuppe (5 Stück) mit Chilipaste, Champignons, Thai-Gewürzen & Kokosmilch",
          en: "Prawn soup (5 pcs) with chili paste, mushrooms, Thai spices & coconut milk",
        },
        price: "6,50 €",
        allergens: "b, a1",
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "nudeln-reis",
    icon: "🍚",
    title: { de: "Gebratene Nudeln & Reis", en: "Fried Noodles & Rice" },
    note: {
      de: "Jeweils mit Wahl des Proteins (A–F).",
      en: "Each with your choice of protein (A–F).",
    },
    items: [
      {
        no: 20,
        name: { de: "Pad Thai", en: "Pad Thai" },
        desc: {
          de: "Gebratene Reisnudeln mit Ei, Lauchzwiebel, Sojasprossen, Erdnüssen & Gemüse",
          en: "Fried rice noodles with egg, spring onion, bean sprouts, peanuts & vegetables",
        },
        allergens: "b, c, d",
        variants: STANDARD_VARIANTS,
      },
      {
        no: 21,
        name: { de: "Pad Mie Sua", en: "Pad Mie Sua" },
        desc: {
          de: "Gebratene Eiernudeln mit Ei, Lauchzwiebel, Sojasprossen & Gemüse",
          en: "Fried egg noodles with egg, spring onion, bean sprouts & vegetables",
        },
        allergens: "a1, b, d, i",
        variants: STANDARD_VARIANTS,
      },
      {
        no: 22,
        name: { de: "Kao Pad", en: "Kao Pad" },
        desc: {
          de: "Gebratener Reis mit Ei, Frühlingszwiebeln, Erbsen & Karotten",
          en: "Fried rice with egg, spring onions, peas & carrots",
        },
        allergens: "a1, b, d, i",
        variants: STANDARD_VARIANTS,
      },
    ],
  },
  {
    id: "currys",
    icon: "🍛",
    title: { de: "Currys", en: "Curries" },
    note: {
      de: "Mit Reis serviert · jeweils mit Wahl des Proteins (A–F).",
      en: "Served with rice · each with your choice of protein (A–F).",
    },
    items: [
      {
        no: 23,
        name: { de: "Gäng Phed – Rotes Curry", en: "Gäng Phed – Red Curry" },
        desc: {
          de: "Rotes Curry mit Kokosmilch, Bambus, Thai-Aubergine, Zucchini, Paprika, Chinakohl & Basilikum",
          en: "Red curry with coconut milk, bamboo, Thai aubergine, zucchini, bell pepper, Chinese cabbage & basil",
        },
        allergens: "e",
        variants: STANDARD_VARIANTS,
        tags: ["spicy"],
      },
      {
        no: 24,
        name: { de: "Gäng Kirau Waan – Grünes Curry", en: "Gäng Kirau Waan – Green Curry" },
        desc: {
          de: "Grünes Curry mit Kokosmilch, Bambus, Thai-Aubergine, Zucchini, Paprika, Chinakohl & Basilikum",
          en: "Green curry with coconut milk, bamboo, Thai aubergine, zucchini, bell pepper, Chinese cabbage & basil",
        },
        allergens: "e",
        variants: STANDARD_VARIANTS,
        tags: ["spicy"],
      },
      {
        no: 25,
        name: { de: "Gäng Maas Saa Maan – Massaman", en: "Gäng Maas Saa Maan – Massaman" },
        desc: {
          de: "Massaman-Curry mit Kokosmilch, Erdnüssen, Kartoffeln & Zwiebeln",
          en: "Massaman curry with coconut milk, peanuts, potatoes & onions",
        },
        allergens: "c, e",
        variants: STANDARD_VARIANTS,
      },
      {
        no: 26,
        name: { de: "Gäng Ka Lee – Gelbes Curry", en: "Gäng Ka Lee – Yellow Curry" },
        desc: {
          de: "Gelbes Curry mit Kokosmilch, Kartoffeln, Zwiebeln, Brokkoli & Paprika",
          en: "Yellow curry with coconut milk, potatoes, onions, broccoli & bell pepper",
        },
        allergens: "e",
        variants: STANDARD_VARIANTS,
      },
    ],
  },
  {
    id: "wok",
    icon: "🍳",
    title: { de: "Wok-Pfannengerichte", en: "Wok Dishes" },
    note: {
      de: "Jeweils mit Wahl des Proteins (A–F).",
      en: "Each with your choice of protein (A–F).",
    },
    items: [
      {
        no: 27,
        name: { de: "Pad Ka Prau", en: "Pad Ka Prau" },
        desc: {
          de: "Schwarze Austern-/Sojasoße mit Basilikum, Knoblauch, Champignons, grünen Bohnen, Chili & Paprika",
          en: "Black oyster/soy sauce with basil, garlic, mushrooms, green beans, chili & bell pepper",
        },
        allergens: "a1, d, i",
        variants: STANDARD_VARIANTS,
        tags: ["spicy"],
      },
      {
        no: 28,
        name: { de: "Pad Ka Thierm Prig Thai", en: "Pad Ka Thierm Prig Thai" },
        desc: {
          de: "Schwarze Austern-/Sojasoße mit Knoblauch, grünen Bohnen, Lauchzwiebel, Karotten, Chinakohl & Pfeffer",
          en: "Black oyster/soy sauce with garlic, green beans, spring onion, carrots, Chinese cabbage & pepper",
        },
        allergens: "a1, d, i",
        variants: STANDARD_VARIANTS,
      },
      {
        no: 29,
        name: { de: "Pad Med Mamuang", en: "Pad Med Mamuang" },
        desc: {
          de: "Schwarze Austern-/Sojasoße mit Zwiebeln, Cashewkernen, Chilipaste, Karotten, Paprika & Champignons",
          en: "Black oyster/soy sauce with onions, cashews, chili paste, carrots, bell pepper & mushrooms",
        },
        allergens: "a1, d, k",
        variants: STANDARD_VARIANTS,
        tags: ["spicy"],
      },
      {
        no: 30,
        name: { de: "Pad Pak", en: "Pad Pak" },
        desc: {
          de: "Mit verschiedenem Gemüse und Austern-/Sojasoße",
          en: "With assorted vegetables and oyster/soy sauce",
        },
        allergens: "a1, d, i, b",
        variants: STANDARD_VARIANTS,
      },
      {
        no: 31,
        name: { de: "Pad Pirau Waan", en: "Pad Pirau Waan" },
        desc: {
          de: "Süß-saure Soße mit Zwiebeln, Tomaten, Gurken, Erbsen, Ananas, Paprika, Lauchzwiebeln & Karotten",
          en: "Sweet & sour sauce with onions, tomatoes, cucumber, peas, pineapple, bell pepper, spring onions & carrots",
        },
        allergens: "a1",
        variants: STANDARD_VARIANTS,
      },
    ],
  },
  {
    id: "extras",
    icon: "➕",
    title: { de: "Extras", en: "Extras" },
    items: [
      {
        no: 60,
        name: { de: "Portion Reis", en: "Portion of Rice" },
        price: "2,00 €",
      },
      {
        no: 61,
        name: { de: "Gebratene Nudeln / Reis mit Ei", en: "Fried Noodles / Rice with Egg" },
        price: "5,50 €",
        allergens: "b, d, i",
      },
      {
        no: 62,
        name: { de: "Spiegelei", en: "Fried Egg" },
        price: "1,60 €",
        allergens: "b",
      },
      {
        no: 63,
        name: { de: "Soße: Süßsauer & Erdnuss", en: "Sauce: Sweet & Sour and Peanut" },
        price: "1,00 €",
        allergens: "c",
      },
      {
        no: 64,
        name: { de: "Knuspriges Hähnchenfleisch", en: "Crispy Chicken" },
        price: "6,90 €",
        allergens: "a1",
      },
      {
        no: 65,
        name: { de: "Knusprige Ente", en: "Crispy Duck" },
        price: "8,50 €",
        allergens: "a1",
      },
      {
        no: 66,
        name: { de: "Gebratene Garnelen – 5 Stück extra", en: "Fried Prawns – 5 pcs extra" },
        price: "5,50 €",
        allergens: "g",
      },
    ],
  },
];

// Verfügbar für main.js (klassisches Script-Tag, kein Modul-Build nötig)
if (typeof window !== "undefined") {
  window.MENU_DATA = MENU_DATA;
}

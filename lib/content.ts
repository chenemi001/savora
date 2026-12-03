/**
 * All editable SAVORA copy lives here, so the components stay purely presentational.
 * Contact details are placeholders — replace them with the restaurant's real details.
 */

export const site = {
  name: "SAVORA",
  tagline: "Fine dining · Est. 2019",
  address: ["28 Linden Row", "Old Town, London"],
  phone: "+44 20 7946 0123",
  email: "reservations@savora.co",
  hours: [
    { days: "Tue — Thu", time: "17:30 — 23:00" },
    { days: "Fri — Sat", time: "17:00 — 00:00" },
    { days: "Sunday", time: "12:00 — 21:00" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
} as const;

/** Order matters: each chapter is also a camera keyframe in the 3D restaurant. */
export const chapters = [
  { id: "home", label: "Arrival" },
  { id: "story", label: "Our Story" },
  { id: "menu", label: "Menu" },
  { id: "experience", label: "Experience" },
  { id: "reserve", label: "Reserve" },
] as const;

export const navLinks = [
  { id: "story", label: "Story" },
  { id: "menu", label: "Menu" },
  { id: "experience", label: "Experience" },
  { id: "reserve", label: "Reservations" },
] as const;

export type Dish = {
  name: string;
  description: string;
  price: number;
  tags?: ("V" | "VG" | "GF" | "Signature")[];
};

export type MenuCategory = {
  id: string;
  label: string;
  note: string;
  items: Dish[];
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    note: "To open the evening",
    items: [
      {
        name: "Hand-dived Scallop",
        description: "Brown butter, yuzu kosho, crisp sea herbs",
        price: 24,
        tags: ["GF", "Signature"],
      },
      {
        name: "Charred Leek",
        description: "Smoked crème fraîche, hazelnut, aged vinegar",
        price: 18,
        tags: ["V", "GF"],
      },
      {
        name: "Beef Tartare",
        description: "Cured egg yolk, shallot, cornichon, rye crisp",
        price: 22,
      },
      {
        name: "Heirloom Tomato",
        description: "Stracciatella, twelve-year balsamic, basil oil",
        price: 19,
        tags: ["V"],
      },
    ],
  },
  {
    id: "mains",
    label: "Main Courses",
    note: "The heart of the table",
    items: [
      {
        name: "Dry-aged Duck",
        description: "Morello cherry jus, roasted celeriac, bitter leaves",
        price: 46,
        tags: ["GF", "Signature"],
      },
      {
        name: "Wild Sea Bass",
        description: "Saffron beurre blanc, fennel, Champagne grapes",
        price: 42,
        tags: ["GF"],
      },
      {
        name: "Wagyu Striploin",
        description: "Black garlic, bone marrow crumb, pommes Anna",
        price: 68,
      },
      {
        name: "Wild Mushroom Risotto",
        description: "Carnaroli rice, 24-month Parmigiano, truffle",
        price: 34,
        tags: ["V", "GF"],
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    note: "A slower finish",
    items: [
      {
        name: "Burnt Honey Tart",
        description: "Crème fraîche, bee pollen, thyme",
        price: 16,
        tags: ["V", "Signature"],
      },
      {
        name: "Dark Chocolate Soufflé",
        description: "Madagascan vanilla bean ice cream",
        price: 18,
        tags: ["V"],
      },
      {
        name: "Poached Pear",
        description: "Champagne sabayon, almond praline",
        price: 15,
        tags: ["V", "GF"],
      },
      {
        name: "Cheese Selection",
        description: "Three seasonal cheeses, quince, walnut bread",
        price: 21,
        tags: ["V"],
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    note: "Poured with intent",
    items: [
      {
        name: "Savora Old Fashioned",
        description: "Brown-butter bourbon, demerara, smoked orange",
        price: 19,
        tags: ["Signature"],
      },
      {
        name: "Blanc de Blancs",
        description: "Grower Champagne, by the glass",
        price: 24,
      },
      {
        name: "Rosemary Negroni",
        description: "Gin, bitter aperitivo, rosemary-smoked vermouth",
        price: 18,
      },
      {
        name: "Garden Spritz",
        description: "Zero-proof — verjus, elderflower, tonic",
        price: 12,
        tags: ["VG"],
      },
    ],
  },
];

export const experiences = [
  {
    no: "01",
    title: "The Marble Bar",
    body: "Begin with an aperitif beneath hand-blown glass, as the kitchen wakes behind you.",
  },
  {
    no: "02",
    title: "The Dining Room",
    body: "Plaster arches, walnut and linen. Forty-eight seats, softly lit, never rushed.",
  },
  {
    no: "03",
    title: "The Chef's Table",
    body: "Eight seats, nine courses and one story, told plate by plate at the pass.",
  },
] as const;

export const stats = [
  { value: "48", label: "Seats" },
  { value: "9", label: "Course tasting" },
  { value: "420", label: "Wine labels" },
  { value: "2019", label: "Since" },
] as const;

export const reservationTimes = [
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
] as const;

export const occasions = [
  "None",
  "Birthday",
  "Anniversary",
  "Business dinner",
  "Proposal",
  "Celebration",
] as const;

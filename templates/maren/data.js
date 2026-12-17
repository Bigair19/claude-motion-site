/* MAREN Atelier — template content. Replace everything here with your own. */
window.M = {
  brand: "MAREN",
  tagline: "Interior architecture studio",
  phone: "+1 (646) 555-0182",
  email: "hello@maren.studio",

  /* hero light dial: same room, three times of day */
  light: [
    { t: "07:20", label: "Morning", img: "img/h-morning.jpg", note: "Cool north light, linen drawn back." },
    { t: "18:40", label: "Golden hour", img: "img/h-golden.jpg", note: "Low sun across travertine." },
    { t: "22:10", label: "Evening", img: "img/h-night.jpg", note: "Fire, lamps and concealed light." }
  ],

  stats: [
    { n: 12, suf: "+", label: "Years shaping private homes and hospitality interiors." },
    { n: 140, suf: "+", label: "Villas, penthouses and suites delivered across three continents." },
    { n: 96, suf: "%", label: "Of clients return or refer us for their next space." }
  ],

  projects: [
    { name: "Haus Lärche", type: "Alpine villa", year: 2026, place: "Tyrol, Austria", area: 420, weeks: 38,
      img: "img/h-golden.jpg", text: "A double-height living room built around the view, with travertine underfoot and smoked oak overhead.",
      mats: ["#D9CBB4", "#4A3628", "#EFE9DF", "#8C8C84"] },
    { name: "Penthouse Nord", type: "Penthouse", year: 2025, place: "Copenhagen, Denmark", area: 260, weeks: 24,
      img: "img/p-penthouse.jpg", text: "Walnut, plaster and one long stone table, tuned for evenings above the city.",
      mats: ["#3B2A20", "#E6DCCB", "#CBB89C", "#1E2430"] },
    { name: "Casa Lume", type: "Coastal house", year: 2024, place: "Mallorca, Spain", area: 310, weeks: 30,
      img: "img/p-coast.jpg", text: "Lime-washed loggias, built-in stone seating and shade designed hour by hour.",
      mats: ["#F1ECE2", "#C9B79A", "#A0582F", "#6E7B5C"] },
    { name: "The Fern Library", type: "Private library", year: 2024, place: "Oregon, USA", area: 90, weeks: 16,
      img: "img/p-library.jpg", text: "A smoked-oak reading room set into the forest, built for rain.",
      mats: ["#2C2420", "#8A5A3B", "#B08A4F", "#4F5B43"] },
    { name: "Hotel Saline", type: "Boutique hotel", year: 2023, place: "Marseille, France", area: 1800, weeks: 52,
      img: "img/p-hotel.jpg", text: "Twenty-two suites carved from pink lime plaster, each with a stone bath under the sky.",
      mats: ["#D59A80", "#E9DCCD", "#9C4A2E", "#BFA98A"] }
  ],

  materials: [
    { id: "trav", name: "Travertine", origin: "Tivoli, Italy", finish: "Honed, unfilled", img: "img/m-travertine.jpg", c: "#D8CAB3" },
    { id: "oak", name: "Smoked oak", origin: "Slavonia, Croatia", finish: "Oiled, wire-brushed", img: "img/m-oak.jpg", c: "#4C3728" },
    { id: "bouc", name: "Bouclé wool", origin: "Biella, Italy", finish: "Natural, undyed", img: "img/m-boucle.jpg", c: "#EEE8DD" },
    { id: "brz", name: "Brushed bronze", origin: "Hand-finished in studio", finish: "Living, unlacquered", img: "img/m-bronze.jpg", c: "#9A7442" }
  ],

  services: [
    { n: "01", title: "Interior Architecture", sub: "Whole homes", img: "img/s-kitchen.jpg", text: "Walls, light, joinery and flow, drawn together from the first sketch." },
    { n: "02", title: "Space Planning", sub: "Layouts that work", img: "img/s-model.jpg", text: "Plans and models that test every room before anything is built." },
    { n: "03", title: "Furniture & Styling", sub: "Curated pieces", img: "img/s-styling.jpg", text: "Custom pieces, sourced objects and art, placed with restraint." },
    { n: "04", title: "Renovation", sub: "Old bones, new life", img: "img/s-loft.jpg", text: "We keep what has character and rebuild what doesn't." }
  ],

  process: [
    { n: "01", title: "Listen", text: "A walk-through of your space and the way you live in it, followed by a written brief.", wk: "Week 1–2" },
    { n: "02", title: "Draw", text: "Plans, a physical model and a material board you can touch, revised until it feels right.", wk: "Week 3–8" },
    { n: "03", title: "Build", text: "We manage makers and site, and hand over a finished, styled home.", wk: "Week 9+" }
  ],

  stories: [
    { place: "Tyrol, Austria", project: "Haus Lärche", img: "img/h-morning.jpg", who: "Henrik", role: "Owner", rate: "4.9",
      q: "They designed the room around the view and the light. Every evening still feels like the first one." },
    { place: "Copenhagen, Denmark", project: "Penthouse Nord", img: "img/p-penthouse.jpg", who: "Astrid", role: "Owner", rate: "5.0",
      q: "Calm, decisive and precise. The model they built in week four is exactly the home we live in now." },
    { place: "Mallorca, Spain", project: "Casa Lume", img: "img/p-coast.jpg", who: "Mateo", role: "Owner", rate: "4.9",
      q: "They planned the shade hour by hour. We eat outside from April to November." },
    { place: "Marseille, France", project: "Hotel Saline", img: "img/p-hotel.jpg", who: "Claire", role: "General manager", rate: "4.8",
      q: "Guests photograph the baths more than the sea. That says everything about the work." }
  ],

  faq: [
    { q: "How long does a project take?", a: "Most homes take 12–40 weeks from brief to handover, depending on scope, materials and building work." },
    { q: "Do you work internationally?", a: "Yes. We work across Europe and North America and travel to site at every key stage." },
    { q: "Can you renovate an existing space?", a: "Often our favourite work. We survey first, keep what has character and rebuild around it." },
    { q: "What does a project include?", a: "Interior architecture, joinery design, lighting, furniture, styling and site management, scaled to your brief." },
    { q: "How do we start?", a: "Send a few lines about your space. We reply within two working days to book a first walk-through." }
  ],

  strip: ["img/p-coast.jpg", "img/s-styling.jpg", "img/p-library.jpg", "img/h-night.jpg", "img/s-kitchen.jpg", "img/p-hotel.jpg", "img/a-stair.jpg", "img/p-penthouse.jpg"]
};

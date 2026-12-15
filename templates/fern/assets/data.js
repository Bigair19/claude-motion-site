/* Fernhill Bakery — edit text, prices, hours and contact details here. Images live in /img. */
window.FH = {
  name: "Fernhill",
  phone: "+1 (555) 014 2290",
  email: "hello@fernhillbakery.com",
  address: "48 Millbrook Lane, Old Town",
  hours: { open: 6, close: 18, label: "Mon – Sun · 6 AM – 6 PM" },
  map: { lat: 51.5055, lng: -0.0910, zoom: 16 },   // set to your bakery’s location
  batchEvery: 2,           // a fresh batch comes out every N hours from opening
  hero: { h1a: "Freshly baked.", h1b: "Made to gather.", sub: "Small-batch breads, pastries and celebration cakes, baked every morning. Order for pickup in minutes or plan something sweet for your next event." },
  pastries: [ // hero cutouts: image, menu item they add to the box, size (% of hero width), start x/y (%)
    { img: "img/c-croissant.webp", item: 5, w: 15, x: 7, y: 20 },
    { img: "img/c-donut.webp", item: 3, w: 11, x: 80, y: 30 },
    { img: "img/c-sprinkle.webp", item: 3, w: 13, x: 9, y: 60 },
    { img: "img/c-puff.webp", item: 4, w: 14, x: 74, y: 62 }
  ],
  strip: ["Mon – Sun · 6 AM – 6 PM", "Pickup in 15 minutes", "Baked fresh daily", "Local delivery", "Catering available", "Wedding & party cakes"],
  menu: [
    { n: "Strawberry Mille-Feuille", cat: "Pastry", p: 7.5, o: 9, img: "img/m1.webp", tag: "Bestseller", left: 6 },
    { n: "Chocolate Drip Celebration Cake", cat: "Cakes", p: 42, o: 50, img: "img/m2.webp", tag: "Bestseller", left: 3 },
    { n: "Honey Glazed Brioche Loaf", cat: "Bread", p: 6.5, o: 8, img: "img/m3.webp", tag: "Bestseller", left: 9 },
    { n: "Chocolate Sprinkle Donut", cat: "Donuts", p: 3.5, o: 4.5, img: "img/m8.webp", tag: "New", left: 14 },
    { n: "Vanilla Cream Puff", cat: "Pastry", p: 6.5, o: 8, img: "img/m4.webp", left: 8 },
    { n: "Classic Butter Croissant", cat: "Pastry", p: 4, o: 5, img: "img/m5.webp", left: 20 },
    { n: "Summer Berry Tartlet", cat: "Pastry", p: 6.75, o: 8.5, img: "img/m6.webp", left: 7 },
    { n: "Lemon & Berry Tart", cat: "Cakes", p: 36, o: 44, img: "img/m7.webp", left: 2 }
  ],
  about: {
    title: "The small-batch bakery",
    text: "Good bread takes time. We skip the shortcuts and stick to slow methods: long-fermented sourdough, croissants laminated by hand and fillings made in our own kitchen. Everything is baked here every morning, for this neighbourhood.",
    img: "img/about.webp",
    stats: [["36 h", "Slow sourdough ferment"], ["100%", "Butter in every croissant"], ["200+", "Events catered"], ["2016", "Baking since"]]
  },
  events: { title: "Let’s plan your event", text: "Planning a wedding, an office breakfast or a birthday? Tell us about it and we’ll come back with a menu and a quote.", img: "img/event.webp", perGuest: 2.5 },
  faq: [
    ["What time do you open, and when do you sell out?", "We open at 6 AM every day. Croissants and donuts usually go first, so come before noon for the full counter."],
    ["How do I order for pickup or delivery?", "Add items to your box on this page and choose a pickup time. Local delivery is available within 5 km."],
    ["Do you have gluten-free or vegan options?", "Yes, there’s a small daily selection. Ask at the counter or mention it in your order notes."],
    ["How do I place a large order for an event?", "Use the event form below, or call us. We need about 72 hours’ notice for orders over 50 pieces."],
    ["What makes small-batch baking different?", "We bake several small rounds through the day instead of one big batch, so what you buy is always fresh."]
  ],
  manager: ["Ingrid Moll", "Shop manager & community care"],
  quotes: [
    ["Elena Rostova", "Stunning cake, incredible flavour and on-time delivery to the venue. A total dream."],
    ["Marcus Vance", "Our guests couldn’t stop talking about the pastry table. As good as it looked."],
    ["Julian Reyes", "They made our office breakfast feel special. Flawless from order to setup."],
    ["Clara Sterling", "Best chocolate croissant in town, and the staff remember your order."],
    ["Henrik Dahl", "The sourdough is worth the early alarm. Crust like it should be."],
    ["Sofia Marchetti", "Ordered a box for my mum’s birthday. Beautifully packed, gone in minutes."]
  ],
  gallery: ["img/g1.webp", "img/g2.webp", "img/g3.webp", "img/g4.webp"],
  socials: [["Instagram", "#"], ["TikTok", "#"], ["Facebook", "#"]]
};

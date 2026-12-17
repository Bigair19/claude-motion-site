/* halo — template content. Replace everything here with your own. */
window.H = {
  brand: "halo",
  ribbon: ["baked at 5am", "glazed by hand", "real fruit & cocoa", "boxes of 6 & 12", "delivered warm", "never frozen"],

  flavours: [
    { id: "cocoa", word: "COCOA", name: "dark cocoa curl", price: 4.5, note: "baked this morning", bg: "#3A1F17", fg: "#FFE7D1", acc: "#F08A4B", img: "img/d-cocoa.webp",
      p: "Our original. Dunked in 70% dark chocolate and finished with hand-shaved cocoa curls." },
    { id: "pista", word: "PISTA", name: "pistachio crunch", price: 4.9, note: "contains nuts", bg: "#B7D07A", fg: "#2C3A12", acc: "#3A1F17", img: "img/d-pista.webp",
      p: "Silky pistachio glaze loaded with roasted, salted pistachios and a little white chocolate drizzle." },
    { id: "rasp", word: "RASPBERRY", name: "raspberry pop", price: 4.9, note: "limited batch", bg: "#E8436A", fg: "#FFF3E2", acc: "#FFD15C", img: "img/d-rasp.webp",
      p: "Real raspberry glaze, freeze-dried berry pieces and sugar pearls that crack when you bite." },
    { id: "honey", word: "HONEY", name: "honey glazed", price: 3.9, note: "the classic", bg: "#F3B23C", fg: "#3A1F17", acc: "#E8436A", img: "img/d-honey.webp",
      p: "Pillowy yeast dough under a thin, shattering honey glaze. The one that started it all." }
  ],

  boxes: [ { n: "the six", size: 6, price: 24, note: "the everyday fix" }, { n: "the dozen", size: 12, price: 44, note: "save $10 · most loved", hot: true } ],

  promise: [
    { t: "real cocoa", p: "70% dark, never compound. Melted by hand each morning.", img: "img/d-cocoa.webp" },
    { t: "baked at 5am", p: "Small batches, real ovens, actual humans. Never frozen.", img: "img/d-honey.webp" },
    { t: "glazed twice", p: "One coat to set it, a second to make it shine.", img: "img/d-rasp.webp" },
    { t: "delivered warm", p: "Insulated boxes and local riders, at your door within hours.", img: "img/d-pista.webp" }
  ],

  reviews: [
    { q: "Honestly ruined every other donut for me. The cocoa one is dangerous.", who: "maya r.", f: "dark cocoa curl", c: "#FFF3E2" },
    { q: "I drove forty minutes for a box of six. I'd do it again tomorrow.", who: "tasha w.", f: "raspberry pop", c: "#F7B7C6" },
    { q: "The pistachio crunch is the best thing I've eaten this year. Easily.", who: "nina s.", f: "pistachio crunch", c: "#D5E6A6" },
    { q: "Arrived warm. WARM. I don't know how and I don't want to know.", who: "jordan t.", f: "the dozen", c: "#FBD58A" }
  ],

  faq: [
    { q: "How fresh are they?", a: "Baked at 5am and glazed the same morning. Nothing sits overnight, ever." },
    { q: "Do you deliver to me?", a: "We deliver across the city in insulated boxes. Pop your postcode in at checkout to check." },
    { q: "What's the order cutoff?", a: "Order by 2pm for same-day delivery. After that, yours gets baked first thing tomorrow." },
    { q: "Can I mix flavours?", a: "Always. Every box is build-your-own, so pick any combo you like." },
    { q: "What about allergens?", a: "Full allergen info is on every product page. Pistachio crunch contains nuts." }
  ]
};

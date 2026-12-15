/* TUTTI nail club — all site content lives here. Edit text, shades, prices, hours and photos in this one file.
   Photos sit in assets/img. Swap a file (same name) or change the path here. */
window.SITE = {
  brand: "TUTTI",
  city: "Melbourne",
  address: "88 Gertrude Street, Fitzroy VIC 3065",
  phone: "+61 3 0000 0000",
  phoneHref: "+61300000000",
  insta: "@tutti.nails",
  hours: "Tue–Sun · 10am–8pm",
  est: 2026,
  tagline: "Gel, art & builder sets in Fitzroy.",
  nav: [["About", "#about"], ["Sets", "#sets"], ["Menu", "#menu"], ["Build a set", "#build"], ["FAQ", "#faq"]],

  hero: { top: "TINY ART,", big: "LOUD HANDS.", photo: "assets/img/pill.webp", blob: "assets/img/blob.webp", alt: "Woman on a pink backdrop holding out two pastel macarons, nails painted white, lime and grey" },
  stickers: ["GEL ART", "CHROME", "FRENCH", "BUILDER", "CAT-EYE", "DOTS"],

  shades: [
    { n: "Plum", h: "#540C2F", d: "deep plum" },
    { n: "Bubblegum", h: "#FF8FD8", d: "loud pink" },
    { n: "Lime Fizz", h: "#C8EB5C", d: "soft-neon lime" },
    { n: "Peach", h: "#FF8769", d: "warm coral" },
    { n: "Milk", h: "#F4E9E2", d: "milky nude" },
    { n: "Cherry", h: "#C8102E", d: "classic red" },
    { n: "Lilac", h: "#B79CFF", d: "cool lilac" },
    { n: "Ink", h: "#141414", d: "glossy black" },
    { n: "Sky", h: "#7CC6FF", d: "pool blue" },
    { n: "Butter", h: "#FFE27A", d: "butter yellow" },
    { n: "Mint", h: "#8EE3C8", d: "fresh mint" },
    { n: "Cocoa", h: "#7A4A3A", d: "hot cocoa" }
  ],
  arts: ["Solid", "French", "Dots", "Checker", "Stars", "Chrome", "Cat-eye", "Swirl"],
  shapes: ["Almond", "Round", "Square", "Coffin"],

  about: "This studio runs on one rule: never rush a set. A chat, a cuticle ritual and a cold drink, every single visit.",

  sets: [
    { n: "Hand-painted", tag: ["Art", "Most booked"], d: "Two hours, one brush, zero stickers. Every line drawn at the table.", bg: "#FFCCF3", img: "assets/img/s1.webp", alt: "Almond nails with neon brush strokes and a hand-drawn line portrait" },
    { n: "Marble french", tag: ["French", "Signature"], d: "A milky base with an emerald marble tip that swirls a little differently on every nail.", bg: "#FF8769", img: "assets/img/s2.webp", alt: "Long almond nails with green and white marble french tips over red roses" },
    { n: "Retro swirl", tag: ["Gel", "Graphic"], d: "Sky-blue and tangerine waves, glossy and a little bit loud. Our most-shared set.", bg: "#540C2F", img: "assets/img/s3.webp", alt: "Short nails painted with blue and orange abstract waves" },
    { n: "Chrome detail", tag: ["Chrome", "Builder"], d: "Mirror chrome and fine line work over builder gel, for a finish that lasts.", bg: "#CFE685", img: "assets/img/s4.webp", alt: "Long stiletto nails with metallic chrome and line art on white satin" },
    { n: "Rainbow tips", tag: ["Art", "Fun"], d: "Ten nails, ten tiny paintings. Bring a colour story and we will draw it out.", bg: "#BFD3FF", img: "assets/img/s5.webp", alt: "Short nails with colourful striped tips on a black jumper" }
  ],

  promise: ["What do people feel", "when they look down", "at their hands?", "We want the answer", "to be:"],

  menu: [
    { c: "Gel", img: "assets/img/m1.webp", items: [["Classic gel", "60 min", 55], ["Gel french", "75 min", 65], ["Removal + redo", "90 min", 70]] },
    { c: "Art", img: "assets/img/m2.webp", items: [["Hand-painted", "90–120 min", 110], ["Chrome set", "75 min", 85], ["Cat-eye", "75 min", 80]] },
    { c: "Builder", img: "assets/img/m3.webp", items: [["Overlay", "90 min", 90], ["Extensions", "120 min", 125], ["Infill", "75 min", 75]] },
    { c: "Care", img: "assets/img/m4.webp", items: [["TUTTI manicure", "45 min", 45], ["Bite-free plan", "4 visits", 180], ["Pedicure", "60 min", 70]] }
  ],
  menuNote: "Every service includes cuticle care, shaping, a hand massage and a double-cured top coat. Prices in AUD.",

  steps: [
    { t: "Prep.", d: "Shaping, cuticle work and a warm soak. The part nobody sees and everybody feels.", img: "assets/img/r1.webp", chip: "Base coat" },
    { t: "Colour.", d: "Thin, even coats, cured between each. That’s how a set lasts.", img: "assets/img/r2.webp", chip: "Colour coat" },
    { t: "Art.", d: "French tips, swirls, line work, whatever you brought on your phone. Painted by hand.", img: "assets/img/r3.webp", chip: "Brush work" },
    { t: "Seal.", d: "A double-cured top coat that locks everything in and makes it shine.", img: "assets/img/r4.webp", chip: "Top coat, sealed" }
  ],

  journal: [
    { t: "Painted by hand, start to finish.", tag: "Hand-painted", img: "assets/img/j1.webp", c: "#FFCCF3" },
    { t: "Pink on pink, but make it graphic.", tag: "Gel", img: "assets/img/j2.webp", c: "#FF8769" },
    { t: "Ten colours, one hand.", tag: "Art", img: "assets/img/j3.webp", c: "#CFE685" },
    { t: "Cherry red never really left.", tag: "Classic", img: "assets/img/j4.webp", c: "#BFD3FF" },
    { t: "Our shade wall, by the dozen.", tag: "Shades", img: "assets/img/j5.webp", c: "#FFE58A" }
  ],

  faq: [
    ["How long does gel last?", "Around three to four weeks, depending on your nails and what you get up to with your hands."],
    ["Is removal included?", "Removal of our own work is included when you rebook. Removal of work from another studio is a small add-on."],
    ["Can I bring my own design?", "Please do. Screenshots, sketches, a vibe. We’ll match it or suggest a twist that suits your nails."],
    ["Do you take walk-ins?", "When a chair is free, yes. Booking ahead is the safest way to get your favourite artist."],
    ["What if I need to cancel?", "Free changes up to 24 hours before. After that we may keep your deposit."],
    ["Do you do pedicures?", "Yes, with the same care and the same shades as our manicures."]
  ],

  studio: { img: "assets/img/studio.webp", alt: "Pink table with a round mirror, a monstera leaf and bottles of red polish", t: "Come sit at our table.", d: "Four chairs, good light, cold drinks and a playlist you will ask about." },

  feed: ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "g10"].map(k => "assets/img/" + k + ".webp"),

  offer: "15% off your first set"
};

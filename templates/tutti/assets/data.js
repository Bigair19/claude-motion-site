/* TUTTI nail club — all site content lives here. Edit text, shades, prices and hours in this one file. */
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
  nav: [["About", "#about"], ["Shades", "#shades"], ["Menu", "#menu"], ["Gallery", "#gallery"], ["FAQ", "#faq"]],

  hero: { top: "TINY ART,", big: "LOUD HANDS." },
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
    { n: "Hand-painted", tag: ["Art", "Most booked"], d: "Two hours, one brush, zero stickers. Every line drawn at the table.", bg: "#FFCCF3", nails: [["Almond", 0, "Swirl", 2], ["Almond", 1, "Dots", 0], ["Almond", 2, "Stars", 0], ["Almond", 0, "Swirl", 9], ["Almond", 6, "Dots", 4]] },
    { n: "Checker gel", tag: ["Gel", "Graphic"], d: "Graphic, glossy and a little bit loud. Our most-shared set.", bg: "#CFE685", nails: [["Square", 7, "Checker", 4], ["Square", 4, "Checker", 7], ["Square", 7, "Checker", 4], ["Square", 4, "Checker", 7], ["Square", 7, "Checker", 4]] },
    { n: "Lime french", tag: ["French", "Signature"], d: "A modern french tip in our signature soft-neon lime.", bg: "#F5EFE9", nails: [["Almond", 4, "French", 2], ["Almond", 4, "French", 2], ["Almond", 4, "French", 2], ["Almond", 4, "French", 2], ["Almond", 4, "French", 2]] },
    { n: "Chrome detail", tag: ["Chrome", "Builder"], d: "Mirror chrome over builder gel for a finish that lasts.", bg: "#FF8769", nails: [["Coffin", 6, "Chrome", 4], ["Coffin", 8, "Chrome", 4], ["Coffin", 1, "Chrome", 4], ["Coffin", 9, "Chrome", 4], ["Coffin", 10, "Chrome", 4]] },
    { n: "Milk & glaze", tag: ["Nude", "Care"], d: "The quiet classic: milky base, glass-like top coat.", bg: "#B79CFF", nails: [["Round", 4, "Solid", 4], ["Round", 4, "Solid", 4], ["Round", 4, "Cat-eye", 0], ["Round", 4, "Solid", 4], ["Round", 4, "Solid", 4]] },
    { n: "Cherry pop", tag: ["Gel", "Seasonal"], d: "Glossy cherry with tiny hand-painted hearts, for summer.", bg: "#7CC6FF", nails: [["Almond", 5, "Solid", 5], ["Almond", 4, "Dots", 5], ["Almond", 5, "Solid", 5], ["Almond", 4, "Dots", 5], ["Almond", 5, "Solid", 5]] }
  ],

  promise: ["What do people feel", "when they look down", "at their hands?", "We want the answer", "to be:"],

  menu: [
    { c: "Gel", items: [["Classic gel", "60 min", 55], ["Gel french", "75 min", 65], ["Removal + redo", "90 min", 70]] },
    { c: "Art", items: [["Hand-painted", "90–120 min", 110], ["Chrome set", "75 min", 85], ["Cat-eye", "75 min", 80]] },
    { c: "Builder", items: [["Overlay", "90 min", 90], ["Extensions", "120 min", 125], ["Infill", "75 min", 75]] },
    { c: "Care", items: [["TUTTI manicure", "45 min", 45], ["Bite-free plan", "4 visits", 180], ["Pedicure", "60 min", 70]] }
  ],
  menuNote: "Every service includes cuticle care, shaping, a hand massage and a double-cured top coat. Prices in AUD.",

  steps: [
    { t: "Prep.", d: "Shaping, cuticle work and a warm soak. The part nobody sees and everybody feels." },
    { t: "Colour.", d: "Thin, even coats, cured between each. That’s how a set lasts four weeks." },
    { t: "Art.", d: "French tips, stars, dots, whatever you brought on your phone. Painted by hand." },
    { t: "Seal.", d: "A double-cured top coat that locks everything in and makes it shine." }
  ],

  gallery: [
    { n: "Painted by hand, start to finish.", tag: "Hand-painted", s: ["Almond", 1, "Swirl", 9], bg: "#FFCCF3" },
    { n: "Lime french, most booked.", tag: "French", s: ["Almond", 4, "French", 2], bg: "#540C2F" },
    { n: "Checkerboard, but glossy.", tag: "Checker", s: ["Square", 7, "Checker", 4], bg: "#CFE685" },
    { n: "Tiny stars, big night.", tag: "Art", s: ["Coffin", 0, "Stars", 9], bg: "#FF8769" },
    { n: "Bring your inspo, we’ll match it.", tag: "Custom", s: ["Round", 6, "Dots", 4], bg: "#F5EFE9" },
    { n: "Mirror, mirror.", tag: "Chrome", s: ["Coffin", 8, "Chrome", 4], bg: "#141414" },
    { n: "Milk & glaze, the classic.", tag: "Nude", s: ["Round", 4, "Cat-eye", 0], bg: "#B79CFF" },
    { n: "Butter dots, all summer.", tag: "Dots", s: ["Square", 9, "Dots", 7], bg: "#7CC6FF" }
  ],

  faq: [
    ["How long does gel last?", "Around three to four weeks, depending on your nails and what you get up to with your hands."],
    ["Is removal included?", "Removal of our own work is included when you rebook. Removal of work from another studio is a small add-on."],
    ["Can I bring my own design?", "Please do. Screenshots, sketches, a vibe. We’ll match it or suggest a twist that suits your nails."],
    ["Do you take walk-ins?", "When a chair is free, yes. Booking ahead is the safest way to get your favourite artist."],
    ["What if I need to cancel?", "Free changes up to 24 hours before. After that we may keep your deposit."],
    ["Do you do pedicures?", "Yes, with the same care and the same shades as our manicures."]
  ],

  offer: "15% off your first set"
};

/* LOBB. — retro court & track drop. Edit products, prices, dates and copy here. Images live in /img. */
window.LB = {
  brand: "LOBB.",
  capsule: "Rally Capsule 01",
  drop: "2026-12-19T10:00:00Z",          // drop date & time (ISO, UTC)
  dropLabel: "Friday 19 December, 10:00 GMT",
  hero: {
    kicker: "Rally Capsule 01 · 12 pieces · one run",
    lines: ["BACK IN", "PLAY."],
    words: ["BACK", "IN", "PLAY."],          // big word left, LED plate, big word right
    tvs: [[0, 3], [2, 5], [1, 4]],            // which products (by position in the list below) each hero TV flicks between
    sub: "Court and track kit from 1984, remade in recycled poly and soft cotton. Made once, never restocked.",
    marquee: "NOW SERVING: RALLY CAPSULE 01 ★ COURT 1 ★ DOORS OPEN FRIDAY 10:00 GMT ★ ONE RUN OF 3,000 ★ NEVER RESTOCKED ★ "
  },
  // live 3D toys in the hero: [centre x %, centre y % (negative = px up from the bottom), width px] for desktop and mobile, plus resting turn in degrees.
  // Shapes: arch, pill, sparkle, terrazzo, squiggle, band, tennis. img is the still used if WebGL is unavailable.
  props: [
    { id: "arch", img: "img/s-arch.webp", d: [11, 17, 190], m: [27, -300, 150], r: -8 },
    { id: "pill", img: "img/s-pill.webp", d: [88, 15, 140], m: [76, -312, 100], r: 20 },
    { id: "sparkle", img: "img/s-sparkle.webp", d: [95, 40, 100], m: [88, 15, 60], r: 10 },
    { id: "terrazzo", img: "img/s-terrazzo.webp", d: [81, 68, 84], m: [53, -215, 70], r: 0 },
    { id: "squiggle", img: "img/s-squiggle.webp", d: [70, 21, 140], m: [22, -158, 130], r: -14 },
    { id: "band", img: "img/s-band.webp", d: [5, 60, 110], m: [80, -172, 96], r: 0 },
    { id: "tennis", img: "img/o-ball.webp", d: [33, 13, 64], m: [92, -255, 44], r: 0 }
  ],
  products: [
    { id: "sock", no: "01", n: "Court Crew Sock", type: "Socks · 3-pack", p: 16, img: "img/p1.webp", c: ["#EFEBE3", "#F0472C", "#2340E0"], sz: ["S", "M", "L"], tone: "#F0472C", fab: "Organic cotton, ribbed", d: "The knee-high tube sock from the ’84 club kit, double stripe back where it belongs." },
    { id: "skate", no: "02", n: "Rink Runner", type: "Quad skate", p: 129, img: "img/p2.webp", c: ["#EFEBE3", "#2340E0"], sz: ["4", "5", "6", "7", "8", "9"], tone: "#2340E0", fab: "Chrome-free suede", d: "Suede boot, cherry wheels and a toe stop that actually stops. Built for the rink and the boardwalk." },
    { id: "club", no: "03", n: "Club Track Set", type: "Jacket + pant", p: 96, img: "img/p3.webp", c: ["#F0472C", "#111114"], sz: ["XS", "S", "M", "L", "XL"], tone: "#FFD23F", fab: "Recycled poly tricot", d: "The full-zip warm-up in rally red, cut boxy like the original with sleeves that stay put." },
    { id: "paddock", no: "04", n: "Paddock Suit", type: "Jacket + pant", p: 92, img: "img/p4.webp", c: ["#1F5E3B", "#EFEBE3"], sz: ["XS", "S", "M", "L", "XL"], tone: "#8FE3C6", fab: "Recycled poly taffeta", d: "Racing green with a cream stripe. Swishes just enough. Pockets that zip, finally." },
    { id: "lr84", no: "05", n: "LR-84", type: "Court shoe", p: 95, img: "img/p5.webp", c: ["#EFEBE3", "#F0472C", "#8FE3C6"], sz: ["5", "6", "7", "8", "9", "10", "11"], tone: "#F2B6C8", fab: "Suede, gum sole", d: "The court shoe from 1984, re-lasted with a gum sole and a heel that doesn’t rub." },
    { id: "polo", no: "06", n: "Baseline Polo", type: "Piqué polo", p: 48, img: "img/p6.webp", c: ["#F6F2EA", "#FFD23F"], sz: ["XS", "S", "M", "L", "XL"], tone: "#2340E0", fab: "Organic cotton piqué", d: "Cotton piqué with a soft collar, cut a touch longer so it stays tucked through a long rally." }
  ],
  // the channel guide: every piece in the capsule
  roll: [
    ["Court Crew Sock", "Socks", "img/p1.webp"], ["Rink Runner", "Skate", "img/p2.webp"], ["Club Track Set", "Tracksuit", "img/p3.webp"],
    ["Paddock Suit", "Tracksuit", "img/p4.webp"], ["LR-84", "Shoe", "img/p5.webp"], ["Baseline Polo", "Polo", "img/p6.webp"],
    ["Service Dress", "Dress", "img/r4.webp"], ["Volley Crop", "Top", "img/r5.webp"], ["Studio Legging", "Legging", "img/r3.webp"],
    ["Shell Suit ’86", "Tracksuit", "img/r1.webp"], ["Rally Visor", "Visor", "img/court.webp"], ["Lounge Set", "Set", "img/r2.webp"]
  ],
  story: {
    kicker: "The story so far",
    title: ["SIDE A,", "SIDE B."],  // shown above the stats
    steps: [
      // [code, year, title, text, photo, photo caption]
      ["A1", "1984", "Two sisters, one sewing machine", "The first club tracksuits are cut on a kitchen table and sold from a car boot at the Riverside Park courts.", "img/r1.webp", "Riverside Park, 1984"],
      ["A2", "1986", "The shell suit summer", "Every court in town is wearing the stripe. The car boot becomes a stall, the stall becomes a shop.", "img/r3.webp", "Club track day, 1986"],
      ["A3", "1991", "Lights out", "The workshop closes. The patterns go into a shoebox and the shoebox goes into the loft.", "img/court.webp", "Last match on Court 1, 1991"],
      ["B1", "2026", "Rewind and replay", "We found the shoebox. Capsule 01 remakes twelve of those pieces properly, once.", "img/p3.webp", "Capsule 01, 2026"]
    ],
    stats: [["42", "Years on court"], ["12", "Pieces in Capsule 01"], ["3,000", "Made, then never again"]]
  },
  booth: {
    kicker: "Photo booth, 1984",
    title: ["THE LOUDEST", "DECADE IN SPORT"],
    text: "Tube socks to the knee. Shell suits that crackled. Courts the colour of a swimming pool. Capsule 01 takes the pieces people actually wore and makes them properly again.",
    strips: [
      ["img/r1.webp", "img/r3.webp", "img/p3.webp", "img/r5.webp"],
      ["img/r2.webp", "img/p4.webp", "img/r4.webp", "img/court.webp"],
      ["img/p6.webp", "img/p2.webp", "img/p5.webp", "img/r3.webp"]
    ]
  },
  sizes: {
    tops: { cols: ["Chest", "Length", "Sleeve", "Fits UK"], rows: [["XS", 104, 66, 58, "6–8"], ["S", 110, 68, 60, "8–10"], ["M", 116, 70, 62, "10–12"], ["L", 122, 72, 64, "12–14"], ["XL", 128, 74, 66, "14–16"], ["XXL", 134, 76, 67, "16–18"]] },
    bottoms: { cols: ["Waist", "Hip", "Inseam", "Fits UK"], rows: [["XS", 66, 92, 78, "6–8"], ["S", 72, 98, 79, "8–10"], ["M", 78, 104, 80, "10–12"], ["L", 84, 110, 81, "12–14"], ["XL", 90, 116, 82, "14–16"], ["XXL", 96, 122, 83, "16–18"]] }
  },
  // fit finder: extra room added to the body measurement for each fit, in cm
  ease: { tops: { Snug: 6, True: 12, Boxy: 20 }, bottoms: { Snug: 4, True: 8, Boxy: 14 } },
  perks: ["Free UK returns for 30 days", "Free repairs for 10 years", "Ships from Bristol on 22 December"],
  faq: [
    ["When does the drop go live?", "Friday 19 December at 10:00 GMT. The scoreboard switches to the shop on the minute. Tap ‘Remind me’ and we’ll email you once, ten minutes before."],
    ["Will anything be restocked?", "No. Every piece is made once, in a single run of 3,000. When a size is gone, it’s gone."],
    ["How does sizing compare to the originals?", "The originals ran small and boxy. We kept the boxy and fixed the small. The fit finder remembers your size while you shop."],
    ["What are the pieces made from?", "Recycled polyester for the track pieces, organic cotton for socks and polos, chrome-free suede for the skate and shoe."],
    ["Do you ship outside the UK?", "Yes, to the EU, US, Canada and Australia. Duties are shown at checkout so there are no surprises at the door."]
  ],
  socials: [["Instagram", "#"], ["TikTok", "#"], ["YouTube", "#"]],
  email: "rally@lobb.club"
};

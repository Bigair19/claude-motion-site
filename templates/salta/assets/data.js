/* Salta — daily electrolyte hydration. Edit products, prices and copy here. Images live in /img. */
window.SA = {
  brand: "Salta",
  currency: "€",
  flavours: [
    { id: "yuzu", short: "Yuzu", name: "Yuzu & Lime", word: "Yuzu", notes: "bright, zesty, a little floral", price: 39, img: "img/pouch-yuzu.webp", fruit: "img/i-yuzu.webp",
      tint: "#E8EFD2", tint2: "#D6E3B3", ink: "#1E3B2A", accent: "#9CB85A" },
    { id: "watermelon", short: "Watermelon", name: "Watermelon & Mint", word: "Melon", notes: "juicy, cool, softly sweet", price: 39, img: "img/pouch-watermelon.webp", fruit: "img/i-watermelon.webp",
      tint: "#F7DEDA", tint2: "#F1C6C0", ink: "#6E1F33", accent: "#E0727F" },
    { id: "bloodorange", short: "Blood Orange", name: "Blood Orange", word: "Orange", notes: "sunny, tangy, a hint of bitter peel", price: 39, img: "img/pouch-bloodorange.webp", fruit: "img/i-bloodorange.webp",
      tint: "#F8E3D2", tint2: "#F2CDB2", ink: "#6B2E17", accent: "#E08852" },
    { id: "coconut", short: "Coconut", name: "Coconut & Sea Salt", word: "Coconut", notes: "clean, creamy, just salty enough", price: 39, img: "img/pouch-coconut.webp", fruit: "img/i-coconut.webp",
      tint: "#F2ECE0", tint2: "#E6DCC8", ink: "#1F2A44", accent: "#B79E77" }
  ],
  pack: "300 g · 30 sticks",
  perDay: 1.30,
  hero: { title: ["Hydration that", "tastes like", "fruit."], sub: "Four electrolytes, real fruit and a pinch of sea salt in one stick. Tear, pour, shake. No added sugar.",
    rating: "4.8 from 2,140 reviews" },
  facts: ["4 electrolytes", "0 g added sugar", "real fruit powder", "vegan", "30 sticks a pouch", "made in Lisbon", "batch tested", "recyclable pouch"],
  inside: {
    kicker: "Keep scrolling. Watch it dissolve.",
    title: ["What's in", "one stick."],
    steps: [
      ["01", "What's inside", "Four electrolytes,", "real fruit.", "Sodium from sea salt, potassium from coconut water, magnesium and calcium, with freeze-dried fruit for the flavour. Every dose is printed on the pack."],
      ["02", "One stick", "Tear it,", "tip it.", "One stick is one serving. No scoops, no measuring, nothing to spill in your bag."],
      ["03", "Your glass", "Shake for", "ten seconds.", "500 ml of cold water, a quick shake, done. Before a run, after the gym or at your desk at three."]
    ],
    chips: [["Sea salt", "Sodium", "img/i-coconut.webp"], ["Yuzu", "Vitamin C", "img/i-yuzu.webp"], ["Watermelon", "Flavour", "img/i-watermelon.webp"], ["Blood orange", "Flavour", "img/i-bloodorange.webp"]],
    img: "img/stick-glass.webp"
  },
  manifesto: "Most electrolyte drinks taste like a chemistry set. Ours tastes like yuzu, or watermelon and mint, or blood orange, or a coconut on the beach. One stick, one glass, ten seconds. That's the whole habit.",
  day: {
    kicker: "From the Salta kitchen, Lisbon",
    title: ["One pouch.", "Thirty days."],
    cards: [
      ["07:10", "Kitchen, first glass", "Clara · Watermelon", "img/life-kitchen.webp"],
      ["13:30", "The 3 pm slump, early", "Desk · Yuzu", "img/stick-glass.webp"],
      ["18:40", "After the gym", "Theo · Yuzu", "img/life-gym.webp"],
      ["Day 14", "Packed for the beach", "Inés · Blood Orange", "img/life-beach.webp"],
      ["Day 27", "The next pouch ships", "Before the last stick", "img/group.webp"]
    ]
  },
  plan: { cadences: [[30, "Every 30 days"], [45, "Every 45 days"], [60, "Every 60 days"]], subscribeOff: 0.15, sticks: 30 },
  reviews: [
    ["4 months", "Finally an electrolyte I actually look forward to. The watermelon one is dangerous.", "Clara, Lisbon · Watermelon"],
    ["7 months", "One stick in my bottle before spin class. No crash, no weird aftertaste.", "Theo, Amsterdam · Yuzu"],
    ["2 months", "The sticks live in my work bag. Three pm, water glass, done.", "Maya, London · Blood Orange"],
    ["9 months", "Coconut and sea salt after long runs. It's the only one that isn't sweet.", "Jonas, Berlin · Coconut"],
    ["5 months", "Switched to every 45 days in a minute. Easy to manage.", "Sam, Dublin · Mixed"],
    ["3 months", "Took a pouch to Mallorca. Saved me on the hottest days.", "Elena, Madrid · Blood Orange"]
  ],
  faq: [
    ["How many sticks should I have a day?", "One is plenty for most days. On long runs, hot days or after a big session, have a second."],
    ["Is there any sugar in it?", "No added sugar. A little sweetness comes from the fruit powder and a touch of stevia leaf."],
    ["Can I mix flavours in one plan?", "Yes. Build a plan with any mix of the four flavours, as long as it adds up to 30 sticks."],
    ["How does the subscription work?", "Pick 30, 45 or 60 days. Skip, pause or cancel any time from your account in two clicks."],
    ["Where do you ship?", "Across the EU and the UK. Shipping is free on every plan."]
  ],
  email: "hello@salta.co"
};

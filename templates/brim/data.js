/* brim content. Edit flavours, prices and copy here; the page renders from it. */
window.B = {
  /* bottle = img/b/<id>.webp, fruit = img/fruit/<name>.webp */
  flavours: [
    { id: "berry", name: "Wild Berry", word: "Berry", bg: "#C4B2EE", deep: "#4B2E83", cap: "#7A52C7", price: 4.5,
      notes: "Blueberry · raspberry · apple", fruits: ["blueberry", "raspberry", "blueberry", "raspberry", "blueberry"], kcal: 128, fruitPct: 100 },
    { id: "kiwi", name: "Kiwi Lime", word: "Kiwi", bg: "#C6DF8E", deep: "#3B5A12", cap: "#7FA83A", price: 4.5,
      notes: "Kiwi · green apple · lime", fruits: ["kiwi", "kiwislice", "lime", "kiwislice", "lime"], kcal: 112, fruitPct: 100 },
    { id: "mango", name: "Mango Passion", word: "Mango", bg: "#FFC678", deep: "#8A4A00", cap: "#F09A1C", price: 4.5,
      notes: "Mango · passion fruit · orange", fruits: ["mango", "passion", "mango", "passion", "mango"], kcal: 141, fruitPct: 100 },
    { id: "straw", name: "Strawberry Rose", word: "Straw", bg: "#FFADC0", deep: "#8C1D3F", cap: "#E2557B", price: 4.5,
      notes: "Strawberry · apple · rose", fruits: ["strawberry", "strawhalf", "strawberry", "strawhalf", "strawberry"], kcal: 134, fruitPct: 100 },
    { id: "banana", name: "Banana Oat", word: "Banana", bg: "#F6DE8A", deep: "#6B5200", cap: "#D9AE2C", price: 4.5,
      notes: "Banana · oat · date", fruits: ["banana", "banana", "banana", "banana", "banana"], kcal: 152, fruitPct: 96 },
    { id: "green", name: "Garden Green", word: "Green", bg: "#A9DDBF", deep: "#14553A", cap: "#3FA06D", price: 4.5,
      notes: "Apple · spinach · cucumber · lime", fruits: ["apple", "mint", "apple", "mint", "apple"], kcal: 98, fruitPct: 100 }
  ],
  stats: [
    { n: 100, suf: "%", label: "whole fruit, nothing from concentrate" },
    { n: 0, suf: " g", label: "added sugar, ever" },
    { n: 24, suf: " h", label: "from orchard to your fridge" }
  ],
  steps: [
    { n: "01", t: "Picked ripe", d: "We buy fruit the week it's ready, from growers we know by name.", bg: "#C6DF8E" },
    { n: "02", t: "Pressed cold", d: "Whole fruit, pressed slowly and kept cold so nothing cooks. No water, no concentrate.", bg: "#FFC678" },
    { n: "03", t: "Bottled the same day", d: "Sealed, dated and on a cold truck by evening. On your doorstep by breakfast.", bg: "#FFADC0" }
  ],
  plans: [
    { name: "Sampler", per: 24, n: 6, perks: ["Any mix of flavours", "Skip or pause anytime", "Delivery $4"] },
    { name: "Regular", per: 44, n: 12, hot: true, perks: ["Any mix of flavours", "Skip or pause anytime", "Free delivery"] },
    { name: "Office", per: 80, n: 24, perks: ["Two drops a week", "Fridge-ready crates", "Free delivery"] }
  ],
  reviews: [
    { q: "Tastes like the fruit, not like a carton. The berry ones are gone by Tuesday.", who: "Ines, Lisbon", f: "berry" },
    { q: "I keep two in the office fridge. Thick enough to count as lunch.", who: "Tom, Leeds", f: "mango" },
    { q: "Kiwi lime at 7am wakes me up better than coffee. Mostly.", who: "Priya, Toronto", f: "kiwi" },
    { q: "My kids think it's a milkshake. I'm not telling them.", who: "Sam, Melbourne", f: "straw" },
    { q: "The only green drink I actually look forward to.", who: "Leo, Berlin", f: "green" },
    { q: "Banana oat is breakfast on the walk to the train.", who: "Ana, Madrid", f: "banana" }
  ],
  faq: [
    ["How long does a bottle keep?", "Five days in the fridge, unopened. Once open, drink it within a day. The date is printed on the cap."],
    ["Is there any added sugar?", "None. The sweetness is all fruit. We never add sugar, syrup, juice concentrate or water."],
    ["Can I change my box?", "Yes. Swap flavours, change size, skip a week or pause from your account, up to two days before delivery."],
    ["Where do you deliver?", "Most of the city and surrounding towns, six days a week. Enter your postcode at checkout to check."],
    ["Are the bottles recyclable?", "Yes, they are 100% recycled plastic and fully recyclable. Rinse, cap on, into the recycling."]
  ]
};

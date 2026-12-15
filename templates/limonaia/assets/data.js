window.LIMO = {
  brand: "Limonaia",
  products: [
    { id: "marmalade", kind: "jar", name: "Lemon Marmalade", sub: "Amalfi lemons, bitter peel", w: "250 g", price: 9, tag: "#FFD447", fill: "#F3BE2E", note: "Thick-cut peel, slow-boiled in copper. Toast, yoghurt, glazes." },
    { id: "curd", kind: "jar", name: "Lemon Curd", sub: "Silky, sharp, buttery", w: "220 g", price: 10, tag: "#FFF1B8", fill: "#F6DF6E", note: "Whisked by hand in small batches. Tarts, pancakes, a spoon." },
    { id: "bloodorange", kind: "jar", name: "Blood Orange", sub: "Marmalade with a deep blush", w: "250 g", price: 10, tag: "#FF9C6B", fill: "#D9562A", note: "Winter oranges and a squeeze of lemon. Duck, cheese, croissants." },
    { id: "honey", kind: "jar", name: "Lemon Honey", sub: "Wildflower honey, lemon zest", w: "300 g", price: 12, tag: "#FFE08A", fill: "#E5A21F", note: "Raw wildflower honey with fresh zest. Tea, ricotta, roast carrots." },
    { id: "oil", kind: "oil", name: "Lemon Olive Oil", sub: "Cold-pressed with whole lemons", w: "500 ml", price: 22, tag: "#E9F0A8", fill: "#CDB52E", note: "Olives and lemons crushed together. Fish, greens, warm bread." },
    { id: "chili", kind: "oil", name: "Chili Lemon Oil", sub: "Calabrian chili, lemon peel", w: "250 ml", price: 14, tag: "#FF8A66", fill: "#D3401C", note: "Gentle heat, bright finish. Pizza, eggs, burrata." },
    { id: "syrup", kind: "oil", name: "Limoncello Syrup", sub: "For spritz, cake and ice", w: "350 ml", price: 16, tag: "#FFF6B0", fill: "#F0DC3E", note: "Alcohol-free. Soda, drizzle cake, granita." },
    { id: "preserved", kind: "preserve", name: "Preserved Lemons", sub: "Salted, sliced, ready to cook", w: "400 g", price: 11, tag: "#DFF0C0", fill: "#EFCB3F", note: "Sea salt and time. Tagines, dressings, roast chicken." }
  ],
  steps: [
    { t: "Picked", d: "Sfusato lemons, hand-cut from terraced groves above the sea." },
    { t: "Peeled", d: "Zest and pith separated the same morning, nothing wasted." },
    { t: "Cooked", d: "Small copper pans, low heat, stirred until it sets." },
    { t: "Jarred", d: "Filled hot, sealed, labelled and sent out in a week." }
  ],
  recipes: [
    { t: "Lemon curd tartlets", time: "25 min", uses: 1, ing: ["6 tart shells", "1 jar Lemon Curd", "Mint leaves", "Icing sugar"], how: ["Warm the shells for 5 minutes.", "Spoon in the curd and smooth the tops.", "Chill 10 minutes, then dust and add mint."], plate: "#FFF1B8" },
    { t: "Chili lemon burrata", time: "10 min", uses: 5, ing: ["1 burrata", "3 tbsp Chili Lemon Oil", "Sea salt", "Grilled bread"], how: ["Tear the burrata onto a plate.", "Pour over the oil and add salt.", "Serve with bread, straight away."], plate: "#FFD6C7" },
    { t: "Limoncello spritz", time: "3 min", uses: 6, ing: ["30 ml Limoncello Syrup", "Soda water", "Ice", "Lemon wheel"], how: ["Fill a glass with ice.", "Add the syrup and top with soda.", "Stir once and add a lemon wheel."], plate: "#D9E8FF" }
  ],
  reviews: [
    { n: "Margot L.", c: "Lyon", s: 5, t: "The marmalade has real bite. I've stopped buying any other kind." },
    { n: "Tomás R.", c: "Seville", s: 5, t: "Chili lemon oil on eggs every morning. The bottle is gone in two weeks." },
    { n: "Ingrid S.", c: "Oslo", s: 5, t: "Gave the crate as a gift and got three messages asking where it was from." },
    { n: "Hannah K.", c: "Bristol", s: 4, t: "Lemon curd is sharper than shop curd, in the best way." },
    { n: "Luca B.", c: "Turin", s: 5, t: "Preserved lemons are perfectly salted. My tagine finally tastes right." },
    { n: "Ella W.", c: "Melbourne", s: 5, t: "The syrup makes a spritz that tastes like a holiday." }
  ],
  crate: { size: 3, off: 0.15 }
};

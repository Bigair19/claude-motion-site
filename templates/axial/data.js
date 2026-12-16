// AXIAL — everyday accessories. Names, prices, places, people and copy are placeholders: replace before selling.
window.AXIAL = {
  brand: "AXIAL",
  currency: "$",
  hero: { a: "Quiet", b: "luxury" },
  products: [
    { id: "hunter", name: "The Gold Hunter", cat: "Timepieces", price: 4800, img: "p-watch", note: "18k gold-tone case, hand-finished dial" },
    { id: "cognac", name: "Cognac Top-Handle", cat: "Leather goods", price: 2450, img: "p-cognac", note: "Polished calfskin, brushed gunmetal buckles" },
    { id: "aurum", name: "Aurum Round", cat: "Eyewear", price: 640, img: "p-sun", note: "Fine gold-tone frame, gradient lenses" },
    { id: "noir", name: "Noir Barrel Bag", cat: "Leather goods", price: 1890, img: "p-noir", note: "Black calfskin, engraved silver clasp" }
  ],
  promise: { kicker: "The house", text: "We make few things, slowly. Each piece is cut, stitched and finished by hand, then signed by the atelier that made it, so it can be carried for a lifetime and passed on after.", who: "Theo Lund", role: "house ambassador" },
  cats: [["Leather goods", "c-bags"], ["Timepieces", "b2"], ["Eyewear", "c-eyewear"], ["The salon", "store"]],
  way: ["Crafted in Lisbon", "Complimentary engraving", "Lifetime care"],
  season: { id: "hunter", text: "A hunter-case pocket watch on a suede presentation stand. Hand-finished, quietly heavy, and made to be handed down.", specs: [["Case", "Gold-tone, 48 mm"], ["Dial", "Enamel, Roman"], ["Stand", "Suede, included"]],
    spots: [{ x: 47, y: 30, t: "Enamel Roman dial" }, { x: 30, y: 52, t: "Hinged hunter lid" }, { x: 70, y: 74, t: "Suede presentation stand" }] },
  perks: [
    { i: "truck", t: "Complimentary delivery", d: "Insured, signed-for delivery in our signature box." },
    { i: "return", t: "Private appointments", d: "View any piece in person at the Lisbon salon." },
    { i: "tool", t: "Lifetime care", d: "Cleaning, conditioning and repair for as long as you own it." }
  ],
  store: { kicker: "The salon", place: "Lisbon, Portugal" },
  strip: ["s1", "amb", "s3", "c-eyewear", "s2", "c-bags", "s5", "c-watches"],
  stories: [
    { img: "b2", tag: "timepieces", date: "Oct 28, 2026", read: "4 min read", t: "The quiet dial", d: "Why the most considered watches say the least, and how to choose one you will keep for decades." },
    { img: "amb", tag: "atelier", date: "Oct 21, 2026", read: "6 min read", t: "Inside the atelier", d: "A morning with the hands that cut, stitch and burnish every piece we make." },
    { img: "b3", tag: "leather", date: "Oct 14, 2026", read: "5 min read", t: "How to care for calfskin", d: "Conditioning, storage and the small habits that let fine leather age beautifully." }
  ],
  club: { off: "15%" },
  footer: { line: "Leather goods, timepieces and eyewear, made by hand in Lisbon and meant to be kept for a lifetime." }
};

// STRATA — store data. Prices, stock and copy are placeholders: replace before selling.
window.STRATA = {
  brand: "STRATA",
  handle: "@strata.wear",
  currency: "$",
  discount: { threshold: 200, rate: 0.2 },
  announce: [
    "Free standard shipping on every order",
    "Free returns within 30 days",
    "20% off orders of $200 or more"
  ],
  slides: [
    { img: "hero-1", label: "Outerwear", title: "Between<br>seasons", copy: "Shells that move with the weather, not against it. Seam-sealed, quiet and built to layer.", link: "#new" },
    { img: "hero-2", label: "Nightshift", title: "Lights<br>on, rain on", copy: "Reflective trims and storm hoods for the walk home after dark.", link: "#best" },
    { img: "hero-3", label: "Weatherline", title: "Made for<br>grey days", copy: "Hydrophobic face fabrics, taped seams and hoods that stay put in the wind.", link: "#collections" },
    { img: "hero-4", label: "Transit", title: "Carry less,<br>move more", copy: "Packs and layers sized for the daily loop: bike, train, street.", link: "#kit" }
  ],
  categories: [
    { id: "tops", name: "Tops", img: "c-tops" },
    { id: "bottoms", name: "Bottoms", img: "c-bottoms" },
    { id: "outerwear", name: "Outerwear", img: "c-outer" },
    { id: "accessories", name: "Accessories", img: "c-acc" }
  ],
  collections: ["Weatherline", "Transit", "Nightshift", "Base"],
  products: [
    { id: "shade-tee", name: "Shade Heavy Tee", cat: "tops", img: "p-tee", price: 78, badges: ["New"], colors: ["#111111", "#3a3a3a", "#d9d4c7"], sizes: ["XS","S","M","L","XL"], group: "new", spec: "260 gsm cotton · boxy fit" },
    { id: "cloud-hoodie", name: "Cloud Loop Hoodie", cat: "tops", img: "p-hoodie", price: 145, badges: ["New"], colors: ["#eef0f2", "#111111"], sizes: ["XS","S","M","L","XL"], group: "new", spec: "Loopback fleece · dropped shoulder" },
    { id: "grid-cargo", name: "Grid Cargo Pant", cat: "bottoms", img: "p-cargo", price: 175, badges: ["New","Best seller"], colors: ["#1b1d1c", "#4a4f45"], sizes: ["28","30","32","34","36"], group: "new", spec: "Ripstop · 8 pockets · articulated knee" },
    { id: "storm-shell", name: "Storm Shell Jacket", cat: "outerwear", img: "p-shell", price: 245, badges: ["New"], colors: ["#14232b", "#0d0d0d"], sizes: ["S","M","L","XL"], group: "new", spec: "3-layer shell · taped seams" },
    { id: "field-jacket", name: "Field Overshirt", cat: "outerwear", img: "p-field", price: 195, badges: ["Best seller"], colors: ["#6b6a5f", "#1a1a1a"], sizes: ["S","M","L","XL"], group: "best", spec: "Waxed cotton blend · snap front" },
    { id: "rain-parka", name: "Long Rain Parka", cat: "outerwear", img: "p-parka", price: 265, was: 310, badges: ["Sale","Best seller"], colors: ["#16241f", "#0d0d0d"], sizes: ["S","M","L","XL"], group: "best", spec: "Mid-thigh length · storm hood" },
    { id: "ember-hoodie", name: "Ember Fleece Hoodie", cat: "tops", img: "p-ember", price: 128, was: 150, badges: ["Sale"], colors: ["#b06a4c", "#111111"], sizes: ["S","M","L","XL"], group: "best", spec: "Brushed back fleece · oversized" },
    { id: "rolltop", name: "Rolltop Pack 24L", cat: "accessories", img: "p-rolltop", price: 185, badges: ["Best seller"], colors: ["#16181d"], sizes: ["One size"], group: "best", spec: "Coated nylon · 16\" laptop sleeve" },
    { id: "base-3", name: "Base Tee 3-Pack", cat: "tops", img: "p-pack3", price: 95, badges: ["New"], colors: ["#0d0d0d", "#2b2b2b"], sizes: ["XS","S","M","L","XL"], group: "kit", spec: "Three tees · organic jersey" },
    { id: "daypack", name: "City Daypack 18L", cat: "accessories", img: "p-daypack", price: 165, badges: [], colors: ["#111111"], sizes: ["One size"], group: "kit", spec: "Magnetic buckle · bottle pocket" },
    { id: "trail-jacket", name: "Trail Field Jacket", cat: "outerwear", img: "p-olive", price: 210, badges: [], colors: ["#4b4a33", "#111111"], sizes: ["S","M","L","XL"], group: "kit", spec: "Water-repellent canvas · 4 pockets" },
    { id: "funnel-coach", name: "Funnel Neck Coach Jacket", cat: "outerwear", img: "p-cowl", price: 225, badges: ["Best seller"], colors: ["#2c2924", "#0d0d0d"], sizes: ["S","M","L","XL"], group: "kit", spec: "Two-tone panels · funnel collar" }
  ],
  hotspots: {
    "feat-new": [ { x: 50, y: 46, p: "storm-shell" }, { x: 47, y: 76, p: "grid-cargo" } ],
    "feat-best": [ { x: 50, y: 40, p: "rain-parka" }, { x: 40, y: 74, p: "field-jacket" } ]
  },
  journal: [
    { img: "j-1", date: "12.04.26", tag: "Field notes", title: "Rain as a design brief", teaser: "Why every STRATA shell starts with a week of walking in the worst weather we can find." },
    { img: "j-2", date: "11.18.26", tag: "City", title: "Moving through cities", teaser: "" },
    { img: "j-3", date: "10.30.26", tag: "Process", title: "The night shift edit", teaser: "" },
    { img: "j-4", date: "10.09.26", tag: "Care", title: "Keeping a shell working", teaser: "" }
  ],
  insta: ["ig-1","ig-2","ig-3","ig-4","ig-5","ig-6","ig-7","ig-8"]
};

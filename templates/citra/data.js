/* citra — template content. Replace everything here with your own. */
window.C = {
  brand: "citra",
  announce: ["Free shipping on orders over $50", "New: Chill Eye Stick is here", "Earn points on every order", "Derm-tested and fragrance-free"],

  products: [
    { id: "serum", name: "Sea Glass Serum", sub: "Hyaluronic + vitamin C glow serum", price: 38, rate: 4.9, rev: "3.2k", tag: "Bestseller", img: "img/p-serum.jpg", c: "#2FB7B0" },
    { id: "cream", name: "Cloud Melt Cream", sub: "Whipped ceramide moisturizer", price: 34, rate: 4.8, rev: "2.1k", tag: "New", img: "img/p-cream.jpg", c: "#7FD3C8" },
    { id: "cleanser", name: "Citrus Jelly Cleanser", sub: "Bouncy gel cleanser, zero squeak", price: 24, rate: 4.8, rev: "1.6k", tag: "", img: "img/p-cleanser.jpg", c: "#FF8A3D" },
    { id: "spf", name: "Tide SPF 45", sub: "Invisible, dewy-finish sunscreen", price: 32, rate: 4.9, rev: "4.1k", tag: "Award winner", img: "img/p-spf.jpg", c: "#FFB547" }
  ],
  drop: { name: "Chill Eye Stick", price: 22, img: "img/p-eyestick.jpg" },

  needs: [
    { k: "Dry", s: "Feels tight by noon", img: "img/n-dry.jpg", pick: "cream" },
    { k: "Dull", s: "Needs its glow back", img: "img/n-dull.jpg", pick: "serum" },
    { k: "Texture", s: "Bumpy, rough patches", img: "img/n-texture.jpg", pick: "cleanser" },
    { k: "Sensitive", s: "Reacts to everything", img: "img/n-sensitive.jpg", pick: "cream" },
    { k: "Sun care", s: "Out in it every day", img: "img/n-sun.jpg", pick: "spf" }
  ],

  routine: [ { step: "Cleanse", id: "cleanser" }, { step: "Treat", id: "serum" }, { step: "Protect", id: "spf" } ],
  bundleSave: 15,

  ingredients: [
    { n: "Hyaluronic acid", p: "Pulls water into your skin at three different depths.", lvl: 92 },
    { n: "Vitamin C", p: "Brightens dull spots and evens tone, gently.", lvl: 74 },
    { n: "Ceramides", p: "Seal your skin barrier so the moisture stays put.", lvl: 86 }
  ],

  reviews: [
    { q: "My skin hasn't looked this bouncy since 2019. The serum is basically a glass of water for my face.", who: "Elena K.", prod: "Sea Glass Serum", skin: "Combination skin" },
    { q: "Finally an SPF that doesn't leave me looking like a ghost. Zero cast, all glow.", who: "Maya R.", prod: "Tide SPF 45", skin: "Oily skin" },
    { q: "Cloud Melt sinks in instantly and my makeup sits better on top. I'm three jars deep.", who: "Jordan L.", prod: "Cloud Melt Cream", skin: "Dry skin" },
    { q: "The cleanser smells like nothing and feels like jelly. My skin stopped feeling tight after washing.", who: "Sofia M.", prod: "Citrus Jelly Cleanser", skin: "Sensitive skin" }
  ],

  journal: [
    { t: "Why your skin feels tighter in winter", p: "Dry air pulls water out of your skin. Here's how to put it back and keep it there.", img: "img/j-towel.jpg", min: 4 },
    { t: "How much SPF is actually enough?", p: "Two finger-lengths for face and neck, every morning, even when it's cloudy.", img: "img/j-spf.jpg", min: 3 },
    { t: "Layering order, finally explained", p: "Thinnest to thickest is the short version. The long version saves you a few products.", img: "img/j-flatlay.jpg", min: 5 }
  ]
};

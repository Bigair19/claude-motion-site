/* daex: every editable piece of content lives here */
window.D = {
  brand: "daex",
  specs: [
    { n: 3.1, d: 1, suf: " s", label: "0 to 100 km/h" },
    { n: 260, d: 0, suf: " km", label: "city range" },
    { n: 180, d: 0, suf: " km/h", label: "top speed" },
    { n: 40, d: 0, suf: " min", label: "10 to 80% fast charge" }
  ],
  /* x,y are fractions of the motorcycle cut-out */
  hotspots: [
    { id: "dash", x: .754, y: .178, t: "Round TFT", d: "5 inch, glare free, nothing you do not need" },
    { id: "batt", x: .567, y: .555, t: "17.3 kWh pack", d: "Structural, liquid cooled, 8 year warranty" },
    { id: "motor", x: .404, y: .697, t: "Axial flux motor", d: "82 kW peak, 220 Nm at the wheel" },
    { id: "brake", x: .842, y: .745, t: "Dual radial brakes", d: "320 mm discs with cornering ABS" }
  ],
  impact: [
    { n: 68, suf: "%", label: "lower running cost per kilometre than a petrol bike" },
    { n: 0, suf: " g", label: "tailpipe emissions, on every single ride" }
  ],
  details: [
    { img: "img/s/dash.webp", t: "Everything at a glance", d: "A round TFT that shows speed, range and the road ahead. Nothing else." },
    { img: "img/s/motor.webp", t: "Silent torque", d: "An axial flux motor the size of a dinner plate. Full pull from zero." },
    { img: "img/s/brake.webp", t: "Stops like it means it", d: "Dual radial calipers, 320 mm discs and lean sensitive ABS." }
  ],
  modes: [
    { id: "eco", name: "Eco", k: 1.18, top: 110 },
    { id: "street", name: "Street", k: 1, top: 150 },
    { id: "sport", name: "Sport", k: .74, top: 180 }
  ],
  maxRange: 260,
  places: [
    { km: 25, name: "Office and back" },
    { km: 90, name: "Lake loop" },
    { km: 150, name: "Coast road" },
    { km: 230, name: "Mountain pass" }
  ],
  models: [
    { id: "ice", name: "One", colour: "Glacier", hex: "#A9C8DD", price: "$16,900", note: "Ice blue panels, tan saddle" },
    { id: "sand", name: "One", colour: "Dune", hex: "#D8C3A0", price: "$16,900", note: "Desert sand panels, cocoa saddle" },
    { id: "night", name: "One R", colour: "Night", hex: "#8E96A3", price: "$18,400", note: "Graphite panels, sport tune" }
  ],
  review: { q: "I sold my petrol bike after one weekend. The silence makes every street feel new, and I still get to work faster.", who: "Mara Lindqvist", where: "Rider since 2025, Stockholm" }
};

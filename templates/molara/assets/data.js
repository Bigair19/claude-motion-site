/* Molara — all site content lives here. Edit text, numbers, prices and images in this one file. */
window.SITE = {
  brand: "Molara",
  city: "Rotterdam",
  tz: "Europe/Amsterdam",
  phone: "+31 10 000 0000",
  phoneHref: "+31100000000",
  email: "hello@molara.dental",
  address: ["Westersingel 18", "3014 GN Rotterdam"],
  hours: [[1, 5, "08:00", "18:00"], [6, 6, "09:00", "14:00"]], // [fromDay, toDay, open, close], 0 = Sunday
  hoursText: ["Mon – Fri · 08:00 – 18:00", "Sat · 09:00 – 14:00", "Sun · closed"],
  rating: { score: "4.9", count: "1,100+", label: "Google reviews" },
  nav: [["Treatments", "treatments.html"], ["Technology", "index.html#technology"], ["Team", "about.html#team"], ["Pricing", "index.html#pricing"], ["Contact", "contact.html"]],

  hero: {
    title: ["Brighter smiles.", "<em>Precisely</em> planned."],
    lead: "Calm, digital-first dentistry for the whole family. Every plan starts with a 3D scan you can see, rotate and understand.",
    modes: [
      { k: "Enamel", hud: [["Surface", "Live render"], ["Shade", "B1"]] },
      { k: "X-ray", hud: [["Pulp chamber", "Visible"], ["Root canals", "3"]] },
      { k: "Scan", hud: [["Capture", "Sweeping"], ["Mesh", "Building"]] }
    ]
  },

  about: {
    text: "Molara is a calm, modern dental studio where precise planning meets an unhurried visit. We scan before we drill, show you everything on screen, and explain each step in plain words.",
    stats: [{ n: 11, s: "+", t: "Years of practice" }, { n: 7800, s: "+", t: "Smiles treated" }, { n: 4.9, d: 1, t: "Average Google rating" }, { n: 6, t: "Specialist dentists" }]
  },

  treatments: [
    { id: "checkups", t: "Check-ups & cleaning", d: "A gentle exam, a professional clean and a clear plan for your smile, twice a year.", svg: "probe", min: 45, from: 75, steps: ["Health check and questions", "Gum and bite assessment", "Scale and polish", "Your written plan"] },
    { id: "whitening", t: "Teeth whitening", d: "Safe, in-studio whitening for a naturally brighter smile in a single visit.", svg: "shade", min: 75, from: 290, steps: ["Shade reading", "Gum protection", "Two whitening cycles", "New shade check"] },
    { id: "crowns", t: "Fillings & crowns", d: "Tooth-coloured repairs designed on screen and milled while you wait.", svg: "crown", min: 120, from: 180, steps: ["3D scan of the tooth", "Crown designed on screen", "Ceramic milled in studio", "Fitted and polished"] },
    { id: "implants", t: "Dental implants", d: "Permanent replacements for missing teeth, placed with a 3D-printed guide.", svg: "implant", min: 90, from: 1950, steps: ["Low-dose 3D X-ray", "Digital placement plan", "Guided implant placement", "Crown after healing"] },
    { id: "aligners", t: "Clear aligners", d: "Near-invisible aligners, with every stage previewed before you start.", svg: "aligner", min: 60, from: 2400, steps: ["Full-arch 3D scan", "Movement simulation", "Aligner sets made", "Six-week check-ins"] },
    { id: "rootcanal", t: "Root canal care", d: "Microscope-guided treatment that saves your natural tooth, comfortably.", svg: "canal", min: 90, from: 520, steps: ["X-ray of the canals", "Gentle numbing", "Cleaning and sealing", "Protective crown plan"] }
  ],
  services: [
    ["General dentistry", "Everyday care that keeps teeth and gums healthy."],
    ["Children’s dentistry", "Patient, playful care for growing smiles."],
    ["Cosmetic dentistry", "Whitening, bonding and veneers, previewed on screen first."],
    ["Restorative dentistry", "Crowns, bridges and implants that look and feel natural."],
    ["Orthodontics", "Clear aligners planned with a full movement simulation."],
    ["Emergency care", "Same-day appointments for pain, injuries and urgent problems."]
  ],

  tech: [
    { k: "3D intraoral scanner", d: "No moulds. A quick wand scan builds a full 3D model of your teeth while you watch.", mode: 2, spec: [["0.02 mm", "scan accuracy"], ["3 min", "full arch"]] },
    { k: "Low-dose 3D X-ray", d: "See roots, nerves and bone in three dimensions before any implant or root canal.", mode: 1, spec: [["80%", "less radiation"], ["10 s", "scan time"]] },
    { k: "Same-day crown studio", d: "We design and mill your ceramic crown in the studio. No temporary crown, no second visit.", mode: 0, spec: [["1", "visit"], ["2 hrs", "start to finish"]] }
  ],

  shades: ["A3.5", "A3", "A2", "A1", "B1", "0M3", "0M1"],

  visit: [
    { t: "A friendly welcome", d: "A short talk about your health, any worries and what you want from your smile.", m: 10 },
    { t: "Full examination", d: "Teeth, gums and bite: the full picture, not a quick look.", m: 15 },
    { t: "Digital X-rays", d: "Low-dose images shown on screen and explained in plain words.", m: 10 },
    { t: "3D smile scan", d: "A wand, not a tray of putty. Watch your teeth appear in 3D.", m: 10 },
    { t: "Clean & polish", d: "A gentle hygienist clean, then we walk through your plan together.", m: 15 }
  ],
  visitPrice: 95,

  team: [
    { n: "Dr. Hanna Vermeer", r: "Lead dentist & founder", c: "Family care", img: "d1", y: 15, sc: "4.9", rv: 380 },
    { n: "Dr. Leila Moradi", r: "Family & children’s dentist", c: "Family care", img: "d2", y: 9, sc: "4.9", rv: 302 },
    { n: "Dr. Pieter de Wit", r: "Orthodontist", c: "Specialists", img: "d3", y: 18, sc: "5.0", rv: 241 },
    { n: "Dr. Yusuf Demir", r: "Implant & root canal specialist", c: "Specialists", img: "d4", y: 12, sc: "4.8", rv: 188 }
  ],

  reviews: [
    { q: "I’d avoided dentists for years. Nobody rushed me, they showed me my scan and it honestly didn’t hurt.", n: "Sanne B.", s: "Check-up & cleaning", since: 2023, img: "r2" },
    { q: "Seeing the implant planned in 3D before anything happened made me trust the whole process.", n: "Marco L.", s: "Dental implant", since: 2022, img: "r1" },
    { q: "My daughter actually looks forward to her visits now. The team is wonderfully patient.", n: "Emma K.", s: "Family dentistry", since: 2021, img: "r4" },
    { q: "Calm, spotless and always on time. My aligners finished sooner than they first predicted.", n: "Jonas V.", s: "Clear aligners", since: 2024, img: "r3" }
  ],

  plans: [
    { t: "Child", s: "12 and younger", p: 27, f: ["2 cleans a year", "1–2 dentist exams a year", "Digital X-rays included", "Fluoride treatment", "20% off other treatments"] },
    { t: "Adult", s: "13 and older", p: 33, hot: true, f: ["2 cleans a year", "1–2 dentist exams a year", "Digital X-rays included", "2 emergency exams a year", "20% off other treatments"] },
    { t: "Gum care", s: "For gum disease", p: 46, f: ["3–4 gum-care cleans a year", "1–2 dentist exams a year", "Digital X-rays included", "2 emergency exams a year", "20% off other treatments"] }
  ],
  planNotes: ["Spread treatment over 12 months, interest-free", "Cancel anytime", "Written quote before any treatment"],

  faq: [
    ["Costs", "How much does a first visit cost?", "Your first visit is a fixed price and includes the exam, X-rays, a 3D scan and a clean. Deep cleaning is quoted separately if you need it."],
    ["Costs", "Can I spread the cost of treatment?", "Yes. Larger treatments can be spread over 12 months, interest-free, once you have your written quote."],
    ["Costs", "Do you work with my insurer?", "We send itemised invoices that most insurers accept. Our front desk can check your policy before your visit."],
    ["Your visit", "What happens at my first visit?", "About an hour with your dentist and hygienist: a talk, an exam, digital X-rays, a 3D scan and a clean, then a written plan."],
    ["Your visit", "Do I need a referral?", "No. You can book directly with us, online or by phone."],
    ["Your visit", "Is there parking nearby?", "Yes. There is a public garage two minutes away, and bicycle parking right outside."],
    ["Comfort", "I’m nervous about the dentist. Can you help?", "Tell us when you book. We plan longer appointments, explain every step first and agree a signal to pause at any time."],
    ["Comfort", "What if I have a dental emergency?", "Call us first thing. We keep same-day slots for pain, swelling and injuries."]
  ],

  contactTopics: ["Check-up", "Whitening", "Implants", "Aligners", "Emergency", "Something else"]
};

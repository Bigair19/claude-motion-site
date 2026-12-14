/* Calma — all site content lives here. Edit text, prices, hours and images in this one file. */
window.SITE = {
  brand: "Calma",
  city: "Ghent",
  tz: "Europe/Brussels",
  phone: "+32 9 000 00 00",
  phoneHref: "+3290000000",
  email: "hello@calma.dental",
  address: ["Kouter 21", "9000 Ghent"],
  // opening hours by weekday (0 = Sunday): [open, close] or null
  hours: { 0: null, 1: ["08:00", "18:30"], 2: ["08:00", "18:30"], 3: ["08:00", "18:30"], 4: ["08:00", "20:00"], 5: ["08:00", "17:00"], 6: ["09:00", "13:00"] },
  hoursText: ["Mon – Wed · 08:00 – 18:30", "Thu · 08:00 – 20:00", "Fri · 08:00 – 17:00", "Sat · 09:00 – 13:00", "Sun · closed"],
  rating: { score: "4.9", count: "860+", label: "patient reviews" },
  nav: [["Treatments", "treatments.html"], ["Your visit", "index.html#visit"], ["Team", "about.html#team"], ["Prices", "index.html#prices"], ["Contact", "contact.html"]],

  hero: {
    chip: "Now booking new patients",
    title: ["Calm dentistry,", "booked in <em>a minute</em>."],
    lead: "Gentle, unhurried care for the whole family in the centre of Ghent. Pick a time that suits you, and we’ll handle the rest.",
    services: [
      { k: "Check-up", min: 30, who: "d1" },
      { k: "Clean", min: 45, who: "d2" },
      { k: "Whitening", min: 75, who: "d2" },
      { k: "Emergency", min: 30, who: "d4" }
    ]
  },

  marquee: ["Family dentistry", "Gentle cleans", "Same-day emergencies", "Evening hours on Thursday", "Clear aligners", "Whitening", "Nervous patients welcome", "Children from age 2"],

  treatments: [
    { k: "Check-ups", t: "Check-ups & cleans", d: "A thorough exam and a gentle hygienist clean, with a short written plan to take home.", min: "30–45 min", p: "from €65", svg: "probe" },
    { k: "Whitening", t: "Teeth whitening", d: "In-studio whitening with your shade measured before and after, in one relaxed visit.", min: "75 min", p: "from €280", svg: "shade" },
    { k: "Repairs", t: "Fillings & crowns", d: "Tooth-coloured repairs that match your smile and are built to last.", min: "45–120 min", p: "from €90", svg: "crown" },
    { k: "Implants", t: "Dental implants", d: "Permanent replacements for missing teeth, planned carefully from the first scan.", min: "90 min", p: "from €1,850", svg: "implant" },
    { k: "Aligners", t: "Clear aligners", d: "Discreet aligners with regular check-ins, from the first scan to the final smile.", min: "60 min", p: "from €2,300", svg: "aligner" },
    { k: "Kids", t: "Children’s dentistry", d: "Short, playful visits that help children feel at home in the dentist’s chair.", min: "20–30 min", p: "from €0*", svg: "kid" }
  ],
  treatNote: "*Children’s check-ups are fully covered for most Belgian health insurance members.",

  comfort: [
    ["Headphones & blankets", "Bring your own playlist or borrow ours. Weighted blankets on request."],
    ["Agreed stop signal", "Raise a hand and we pause. Every time, no questions asked."],
    ["Longer first visits", "Nervous patients get extra time, booked in quieter hours."],
    ["Prices before treatment", "A clear written estimate before anything starts."]
  ],

  visit: [
    { t: "Arrive", d: "A quiet waiting room, tea and no forms on paper." },
    { t: "Talk", d: "We ask about your health, worries and what you’d like." },
    { t: "Check", d: "A gentle exam of teeth, gums and bite, with X-rays if needed." },
    { t: "Clean", d: "Your hygienist cleans and polishes, at your pace." },
    { t: "Plan", d: "You leave with a clear plan and prices in writing." }
  ],

  team: [
    { n: "Dr. Hanna Peeters", r: "Founder & general dentist", img: "d1" },
    { n: "Dr. Leila Haddad", r: "Hygienist & whitening", img: "d2" },
    { n: "Dr. Marc Verhoeven", r: "Orthodontist", img: "d3" },
    { n: "Dr. Yusuf Kaya", r: "Implants & emergencies", img: "d4" }
  ],

  reviews: [
    { q: "The calmest dental visit I’ve ever had. They explained everything and never rushed me.", n: "Sofie D.", img: "r2" },
    { q: "Booked online at 11pm, was in the chair the next morning with a broken tooth fixed by lunch.", n: "Thomas V.", img: "r1" },
    { q: "My son asks when he can go back. That says it all.", n: "Lotte M.", img: "r4" },
    { q: "Clear prices, friendly people, and the Thursday evening slots are a lifesaver.", n: "Kevin B.", img: "r3" },
    { q: "I hadn’t been to a dentist in eight years. They made it easy.", n: "Ines R.", img: "r5" },
    { q: "Whitening was quick and the result looks natural, not fake.", n: "Mira L.", img: "r2" }
  ],

  prices: [
    { g: "Everyday care", items: [["Check-up", "€65"], ["Check-up & clean", "€110"], ["Emergency visit", "€75"], ["Child check-up", "€0*"]] },
    { g: "Cosmetic", items: [["In-studio whitening", "€280"], ["Home whitening kit", "€220"], ["Composite bonding, per tooth", "€160"], ["Clear aligners", "from €2,300"]] },
    { g: "Restorative", items: [["White filling", "from €90"], ["Ceramic crown", "€780"], ["Root canal treatment", "from €480"], ["Single implant", "from €1,850"]] }
  ],

  faq: [
    ["Are you taking new patients?", "Yes. You can book a first visit online in about a minute, or call the front desk."],
    ["What if I’m nervous about the dentist?", "Tell us when you book. We plan a longer first visit in a quieter hour and agree a stop signal before we begin."],
    ["Do you see children?", "Yes, from age two. Children’s visits are short and friendly, and usually fully covered by health insurance."],
    ["Can I get an emergency appointment?", "We keep same-day slots every weekday for pain, swelling and broken teeth. Call us first thing."],
    ["How do I pay?", "By card or bank app after your visit. We give you an itemised receipt for your health insurer."]
  ]
};

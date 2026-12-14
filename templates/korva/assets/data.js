/* Korva® Studio — all site content lives here. Edit text, numbers, prices and images in this one file. */
window.SITE = {
  brand: "Korva",
  city: "Vienna",
  tz: "Europe/Vienna",
  est: 2018,
  version: "1.0.7",
  email: "hello@korva.studio",
  phone: "+43 1 000 0000",
  phoneHref: "+4310000000",
  ceo: { n: "Elena Varga", r: "CEO", img: "ceo" },
  nav: [["Work", "work.html"], ["About", "about.html"], ["Journal", "index.html#news"], ["Contact", "contact.html"]],
  slots: { month: "Jan", left: 2, of: 6 },

  hero: {
    lead: "We align strategy, design and engineering into one high-performance loop. Your vision, built with precision and conversion-first logic.",
    disciplines: ["Design", "Development", "Marketing"],
    // illustrative A/B readouts shown while dragging the split (replace with your own measured numbers)
    metrics: [
      { k: "Conversion rate", a: 1.8, b: 4.6, d: 1, s: "%" },
      { k: "Bounce rate", a: 68, b: 31, d: 0, s: "%" },
      { k: "Time to first action", a: 9.4, b: 2.1, d: 1, s: "s" }
    ],
    launched: 30
  },

  strategy: {
    title: ["Strategy", "before", "pixels"],
    text: "People decide whether they trust a site before they read a word of it. That trust is built in milliseconds, out of spacing, type, image quality and structure.",
    stat: ["12+", "Industries where our sites outperform their benchmarks"]
  },

  build: { title: ["We", "build", "websites"], sub: "Where the next step feels obvious, natural and impossible to overthink." },

  work: [
    { n: "Calma", t: ["Web design", "Development"], y: 2026, img: "w_calma", d: "A calm dental studio with a breathing hero and seven-day booking." },
    { n: "Molara", t: ["3D", "Development"], y: 2026, img: "w_molara", d: "A digital-first clinic built around a real-time 3D tooth." },
    { n: "Merrow", t: ["Branding", "Web design"], y: 2026, img: "w_merrow", d: "An editorial growth studio with a pinned case-study reel." },
    { n: "Sasha Lind", t: ["Portfolio", "Development"], y: 2026, img: "w_lind", d: "A spatial film-editor portfolio with rooms you can switch." },
    { n: "Kessa", t: ["Branding", "Web design"], y: 2026, img: "w_kessa", d: "A studio portfolio with a 3D helix of work and a playground." }
  ],

  why: [
    { n: 4.9, d: 1, s: "+", t: "Average client rating on Google & Clutch", cta: "Our reviews" },
    { n: 82, d: 0, s: "%", t: "Of new business comes from direct referrals", cta: "Start a project" }
  ],

  servicesIntro: "Every project starts with understanding how your customers make decisions, and what is stopping them from making one right now.",
  services: [
    { t: "Strategy & Research", p: 2600, a: "We open every project with an audit of your customer journey, find the moments where people lose context or delay a decision, then restructure the flow so each next step feels obvious.", b: "Drop-offs shrink before design even begins, and choosing you becomes the path of least resistance." },
    { t: "Design & Prototyping", p: 3600, a: "We turn insight into high-fidelity interfaces that put clarity first. Every key flow is tested as a clickable prototype before a line of code is written.", b: "You see the finished product early, iterate quickly and build only what works." },
    { t: "Development", p: 4200, a: "Clean, fast and scalable builds on modern frameworks, with accessibility and performance treated as features rather than afterthoughts.", b: "A site that loads fast everywhere and gives your team a solid base to grow on." },
    { t: "Support & Growth", p: 1100, a: "Monitoring, updates and performance tuning after launch, plus a steady rhythm of experiments based on real visitor data.", b: "Your site keeps improving alongside the business instead of slowly going stale." },
    { t: "SEO", p: 900, a: "Technical foundations, content structure and search intent mapping that help the right people find you.", b: "A traffic source that grows in value over time, without paying for every click." }
  ],

  how: {
    stats: [
      { n: 30, d: 0, s: "+", t: "Projects shipped with measurable conversion lift" },
      { n: 2.4, d: 1, s: "s", t: "Average time to first meaningful action" },
      { n: 82, d: 0, s: "%", t: "Of clients come from direct referrals" }
    ],
    title: "Every result here started with a problem worth solving.",
    text: "We don’t chase volume. We take on projects where our process makes a measurable difference, and most clients stay for years.",
    who: { n: "Jonas Keller", r: "Head of Growth", img: "p2" }
  },

  faq: [
    ["Do you write the copy, or do I provide it?", "Either works. You can bring your own content, or our copywriters write clear, search-friendly copy shaped around your goals."],
    ["Can I see the design before you build it?", "Always. Development starts only after you have reviewed and approved the full design in Figma."],
    ["What happens after launch?", "We stay. You get post-launch support, training for your team and optional ongoing growth work."],
    ["What if I’m not happy with the result?", "We work in milestones: wireframes, design, development. Your sign-off at each stage keeps the final product aligned with what you want."]
  ],

  quote: "The hardest part of building a website isn’t the code. It’s knowing what to leave out. Every element that doesn’t serve the visitor is working against you.",

  pricing: {
    plans: [
      { t: "Foundation", d: "A solid site on a proven structure. Launch-ready, no extras.", p: 4400 },
      { t: "Growth", d: "Strategy, copy guidance and a site built to convert.", p: 8900, hot: true },
      { t: "Scale", d: "End-to-end digital infrastructure.", p: 14800 }
    ],
    rows: [
      ["Strategy & behaviour audit", "—", "✓", "✓"],
      ["Number of pages", "Up to 5", "Up to 12", "Unlimited"],
      ["Conversion wireframes", "—", "✓", "✓"],
      ["Copywriting support", "—", "Direction", "Full"],
      ["Brand identity system", "—", "—", "✓"],
      ["A/B testing setup", "Basic", "Advanced", "Advanced + reports"],
      ["Timeline", "3–4 weeks", "5–7 weeks", "Custom"],
      ["Ongoing support", "—", "30 days", "12 months"]
    ]
  },

  stories: [
    { q: "We launched in two weeks and had paying customers by week three. Other agencies took months to deliver half of this.", n: "Sofie Andersen", r: "Co-founder, Northwind", img: "c1" },
    { q: "They removed more than they added, and our demo requests doubled. Best money we spent this year.", n: "Martin Hale", r: "CEO, Fieldnote", img: "c2" },
    { q: "Clear process, honest feedback and a site our sales team actually sends to people.", n: "Claire Novak", r: "Head of Marketing, Brightline", img: "c3" }
  ],

  news: [
    { t: "Why most redesigns fail, and what to do instead", d: "Mar 31, 2026", img: "n1" },
    { t: "How to write a landing page that actually converts", d: "Mar 31, 2026", img: "n2" },
    { t: "The one layout change that cut our client’s bounce rate", d: "Mar 30, 2026", img: "n3" },
    { t: "Small defaults, big outcomes: notes on behavioural design", d: "Mar 25, 2026", img: "n4" }
  ],

  budgets: ["< €5k", "€5–10k", "€10–20k", "€20k+"],
  needs: ["Website", "Landing page", "Branding", "Product UI", "SEO"]
};

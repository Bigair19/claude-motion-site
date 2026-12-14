/* Merrow® — all site content lives here. Edit text, numbers and images in this one file. */
window.SITE = {
  brand: "Merrow",
  city: "Antwerp",
  tz: "Europe/Brussels",
  email: "hello@merrow.studio",
  phone: "+32 3 000 00 00",
  address: "Kloosterstraat 64, 2000 Antwerp",
  year: 2026,
  est: 2018,
  nav: [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Services", "services.html"],
    ["Work", "work.html"],
    ["Journal", "journal.html"],
    ["Contact", "contact.html"]
  ],
  social: [["Instagram", "https://instagram.com"], ["LinkedIn", "https://linkedin.com"], ["Behance", "https://behance.net"]],

  hero: {
    chip: "A growth marketing studio",
    title: ["The craft and calculus", "of being <em>remembered</em>"],
    lead: "Merrow measures what most agencies guess. Strategy, creative and media, built with care and proven in the numbers.",
    stat: ["3.1x", "average client growth in the first year"],
    notes: [
      { label: "Positioning", x: 18, y: 26 },
      { label: "Creative", x: 74, y: 40 },
      { label: "Measurement", x: 30, y: 70 }
    ]
  },

  clients: ["Vantor", "Oaklin", "Brume", "Quell", "Tidewell", "Arden", "Solvay & Co", "Northcote"],

  manifesto: "Merrow is a growth studio that treats marketing as a craft, and measures it like an <em>instrument</em>.",

  services: [
    { t: "Growth Strategy", tags: ["Audits", "Positioning", "Roadmaps", "Research"], img: "laurel", d: "We chart where you stand and where you could be, then turn research into a plan your whole team can steer by." },
    { t: "Performance Media", tags: ["Paid search", "Paid social", "Programmatic", "Retargeting"], img: "wing", d: "Campaigns across search and social, tuned week by week so every euro sits where it earns the most." },
    { t: "SEO & Content", tags: ["Technical SEO", "Keywords", "Editorial", "Links"], img: "hand", d: "Sound technical foundations and writing with substance, so the right people find you and keep returning." },
    { t: "Analytics & CRO", tags: ["Attribution", "Dashboards", "A/B tests", "Tracking"], img: "arch", d: "Clean measurement, honest attribution and steady testing, so each decision rests on data you can trust." }
  ],
  servicesNote: "Half studio, half instrument room. From positioning to paid media, every move is made in the open and checked against the numbers.",

  why: {
    img: "isle",
    cap: ["Built on measured craft", "Strategy, creative and media under one roof."],
    text: "Independent by choice, exacting about results. Clear thinking, with the numbers to show what moved and why.",
    stats: [
      { n: 40, s: "+", t: "Awards", d: "For work that performs as well as it looks" },
      { n: 260, s: "+", t: "Campaigns", d: "Shipped with strategy, creative and media in step" },
      { n: 90, s: "+", t: "Brands", d: "Who stay on as long-term growth partners" }
    ]
  },

  work: [
    { id: "oakhart", n: "Oakhart Skincare", s: "Launch & performance campaign", img: "bloom", cat: "Media", k: "+182%", kl: "first-quarter revenue", y: 2026, d: "A launch built around one clear promise, then scaled across paid social with weekly creative tests." },
    { id: "lune", n: "Lune Atelier", s: "Positioning & lead generation", img: "loop", cat: "Strategy", k: "3.4x", kl: "qualified leads", y: 2025, d: "We rewrote the story, rebuilt the funnel and cut cost per lead while volume rose." },
    { id: "sable", n: "Sable Gallery", s: "Editorial & paid media", img: "tapestry", cat: "Content", k: "+96%", kl: "ticketed visits", y: 2025, d: "An editorial programme that turned each exhibition into a season of stories worth sharing." },
    { id: "northcote", n: "Northcote Group", s: "SEO & growth strategy", img: "dune", cat: "SEO", k: "+310%", kl: "organic sessions", y: 2024, d: "Technical repair, a content system and a roadmap that compounding search traffic could follow." },
    { id: "corin", n: "Corin Architects", s: "Brand site & analytics", img: "arch", cat: "Analytics", k: "2.2x", kl: "enquiry rate", y: 2024, d: "A calmer site, honest tracking and steady experiments on every enquiry path." },
    { id: "halloran", n: "Halloran Prize", s: "Awareness campaign", img: "laurel", cat: "Media", k: "+140%", kl: "entries received", y: 2023, d: "A season-long campaign that brought new entrants to a hundred-year-old prize." }
  ],

  proof: [
    { n: 220, s: "%", t: "Average revenue lift across launches" },
    { n: 70, s: "+", t: "Brands shaped since the studio opened" },
    { n: 97, s: "%", t: "Client retention, year over year" }
  ],

  process: [
    { w: "Weeks 1–2", t: "Discovery & Diagnosis", d: "A candid audit of your brand and metrics that shows where the real opportunity lies." },
    { w: "Weeks 3–6", t: "Strategy & Build", d: "A focused plan of positioning, creative and campaigns made to move the numbers." },
    { w: "Ongoing", t: "Launch & Scale", d: "We ship, measure and refine in the open, compounding what works into lasting growth." }
  ],

  quotes: [
    { q: "Clear process, sharp execution and steady delivery. They turned a knot of requirements into a system we actually use.", n: "Lena Fischer", r: "CMO, Oakhart Skincare" },
    { q: "For the first time, our creative and our media were planned in the same room. The results followed within a quarter.", n: "Daniel Kowalski", r: "Founder, Lune Atelier" },
    { q: "They respect the work and they respect the numbers. Rare to find both in one team.", n: "Marta Lindqvist", r: "Director, Sable Gallery" },
    { q: "Every report told us what moved and why. No jargon, no vanity metrics, just decisions.", n: "Oliver Grant", r: "VP Marketing, Northcote Group" }
  ],

  pricing: {
    modes: ["Per project", "Monthly"],
    plans: [
      { t: "Foundation", f: ["Technical SEO audit & fixes", "Analytics & conversion tracking", "Keyword & competitor research"], p: [2600, 1900], c: "Start a project" },
      { t: "Growth", f: ["Paid search & paid social", "On-page SEO & content engine", "Monthly performance reporting"], p: [5200, 3900], c: "Start a project", hot: true },
      { t: "Scale", f: ["Full-funnel paid media", "CRO & landing page testing", "Dedicated growth strategist"], p: [11500, 8800], c: "Book an intro" }
    ],
    cur: "€"
  },

  team: [
    { n: "Ines Vandaele", r: "Founder & Creative Director", d: "Sets the creative course and keeps every project true to its brief.", img: "t1" },
    { n: "Samir Haddad", r: "Head of Strategy", d: "Turns tangled ambitions into sharp plans the whole team can follow.", img: "t2" },
    { n: "Clara Holt", r: "Design Lead", d: "Cares about the small details that make work feel effortless.", img: "t3" },
    { n: "Pieter Maes", r: "Growth Lead", d: "Finds the channels and stories that carry a brand further.", img: "t4" }
  ],

  posts: [
    { id: "discipline", c: "Strategy", dt: "May 18, 2026", t: "Why discipline beats novelty in brand building", x: "Trends fade quickly. The brands that compound attention commit to a system and refuse to chase every new format.", img: "laurel", min: 6 },
    { id: "signals", c: "Measurement", dt: "Apr 2, 2026", t: "The signals that actually predict growth", x: "Vanity numbers feel good and say little. These are the signals we watch to know whether the work is working.", img: "hand", min: 8 },
    { id: "same-room", c: "Craft", dt: "Feb 21, 2026", t: "Creative and media belong in the same room", x: "When makers and buyers never talk, you get beautiful ads nobody sees, or efficient ads nobody remembers.", img: "wing", min: 5 },
    { id: "audit", c: "Measurement", dt: "Jan 9, 2026", t: "A one-hour audit for any analytics setup", x: "Five checks we run before trusting a single dashboard, and what to fix first when they fail.", img: "arch", min: 7 },
    { id: "brief", c: "Strategy", dt: "Nov 27, 2025", t: "The one-page brief that saves a quarter", x: "Most briefs are too long to be read and too vague to be useful. Ours fits on a page and settles arguments.", img: "isle", min: 4 },
    { id: "slow-seo", c: "Craft", dt: "Oct 3, 2025", t: "Slow SEO: writing for the second visit", x: "Search brings people once. Substance brings them back. How we plan editorial for the return visit.", img: "tapestry", min: 6 }
  ],
  postBody: [
    "Every marketing team feels the pull of the new. A new platform, a new format, a new way to be seen. Most of that pull is noise, and the brands that grow steadily tend to ignore it.",
    "## Commit to a system",
    "A system is a small set of choices you repeat until they become recognisable: one promise, one tone, a few formats you get very good at. Repetition is not boring to your audience. It is how they learn who you are.",
    "## Measure the right thing",
    "Pick two or three numbers that describe real progress and look at them every week. When a number moves, ask why before you ask what next.",
    "## Leave room to test",
    "Discipline does not mean standing still. Keep a fixed share of budget for experiments, and promote only the ones that beat the system on its own terms."
  ],

  faq: [
    ["What kind of projects do you take on?", "We partner with founders and teams on growth strategy, performance media, SEO and content, and analytics. Most engagements run from a focused sprint to a multi-month retainer."],
    ["How does an engagement begin?", "Every engagement opens with discovery, where we align on goals, audience and constraints. From there we shape a clear roadmap before any campaign goes live."],
    ["What is your pricing model?", "Fixed-scope project fees and monthly retainers. After a first call we send a tailored proposal with clear deliverables and timelines."],
    ["Who will I work with?", "The people doing the work. A lead strategist and a channel specialist stay with you from kickoff to launch."],
    ["How long does a project take?", "Strategy sprints take two to three weeks. Full campaign and channel builds usually run six to twelve weeks, depending on scope."],
    ["Do you support clients after launch?", "Yes. Many clients stay on a retainer for iteration, content and growth experiments once the first launch is live."]
  ],

  contact: {
    title: "Let’s build something people <em>remember</em>",
    perks: [["Free growth audit", "Write to us and we’ll send back a short list of quick wins, with no commitment."], ["Talk to strategists", "No account layers. You speak directly with the people running your campaigns."]]
  },

  about: {
    title: "A studio that <em>measures</em> its craft",
    lead: "Merrow was founded in Antwerp in 2018 by people who were tired of choosing between beautiful work and accountable work.",
    story: ["We started as three people around one table: a strategist, a designer and an analyst. That table is still the centre of the studio, and every project still passes across it.", "Today we are a small, senior team working with brands across Europe. We stay small on purpose, so the people who pitch the work are the people who do it."],
    values: [["Measure twice", "We agree on what success looks like before we make anything, and we report against it honestly."], ["Make it last", "Short-term spikes are easy. We build systems that keep paying back after the campaign ends."], ["Work in the open", "Shared dashboards, shared docs, no black boxes. You always know what we are doing and why."]]
  }
};

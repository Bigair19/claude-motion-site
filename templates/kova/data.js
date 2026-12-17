/* KOVA — template content. Replace everything here with your own. */
window.K = {
  brand: "KOVA",
  tagline: "Your money, sorted before you spend it.",
  email: "hello@kova.money",

  vaults: [
    { id: "main", name: "Main", note: "Day to day", amt: 4200, card: "img/card-copper.webp", c: "#E07A3F",
      text: "Everything not assigned to another vault lands here. It's the only money that moves without a rule." },
    { id: "tax", name: "Tax", note: "Locked until Sep 30", amt: 2800, card: "img/card-steel.webp", c: "#8FA6C8",
      text: "28% of every client payment, set aside the second it arrives. April stops being a surprise." },
    { id: "travel", name: "Travel", note: "Goal · $3,000", amt: 1100, card: "img/card-sage.webp", c: "#9DB39A",
      text: "A goal with a date. KOVA tops it up on the 1st and tells you if you're on pace." },
    { id: "biz", name: "Business", note: "Card source", amt: 3600, card: "img/card-plum.webp", c: "#B48AC9",
      text: "Software, hosting and contractors. Business stays business, and your accountant gets a clean export." }
  ],

  sources: [
    { name: "Client payout", sub: "Today · USD", amt: 3200 },
    { name: "Bank transfer", sub: "EUR → USD", amt: 840 },
    { name: "Invoice #241", sub: "Paid · Mon", amt: 1500 },
    { name: "Marketplace", sub: "Weekly payout", amt: 610 }
  ],

  rules: [ { vault: "tax", pct: 28, why: "Set aside for quarterly tax" }, { vault: "biz", pct: 14, why: "Software, hosting, contractors" }, { vault: "travel", pct: 8, why: "Goal: $3,000 by June" } ],

  /* payments that stream through the rules section */
  stream: [
    { name: "Invoice #241", from: "Northwind Studio · USD", amt: 1500 },
    { name: "Client payout", from: "Retainer · Halden & Co.", amt: 3200 },
    { name: "Bank transfer", from: "EUR → USD · Marlow GmbH", amt: 840 },
    { name: "Marketplace", from: "Weekly payout", amt: 610 },
    { name: "Invoice #242", from: "Fieldnote Labs · USD", amt: 2250 }
  ],

  /* the scattered tools that gather into the phone */
  tiles: [
    { t: "Client payout", v: "+$3,200", i: "in", viz: "spark", vault: "main" },
    { t: "Tax savings", v: "28% set aside", i: "pie", viz: "ring", vault: "tax" },
    { t: "Business account", v: "$3,600", i: "brief", viz: "bars", vault: "biz" },
    { t: "Subscriptions", v: "12 active · $320/mo", i: "repeat", viz: "stack", vault: "up" },
    { t: "Personal card", v: "•••• 4821", i: "card", viz: "chip", vault: "src" },
    { t: "Savings goal", v: "$1,100 of $3,000", i: "target", viz: "prog", vault: "travel" },
    { t: "Invoices", v: "3 unpaid", i: "doc", viz: "pills", vault: "main" },
    { t: "Bank transfer", v: "EUR → USD", i: "swap", viz: "fx", vault: "main" },
    { t: "Budget sheet", v: "Last edited 3 wks ago", i: "grid", viz: "cells", vault: "up" },
    { t: "Receipts", v: "47 unsorted", i: "receipt", viz: "count", vault: "biz" }
  ],

  features: [
    { k: "Earn", h: "Earn in any currency", p: "Client payouts, transfers and invoices settle into one account, in 30+ currencies." },
    { k: "Spend", h: "Spend with intent", p: "Every purchase is tagged to a vault the moment it happens." },
    { k: "Save", h: "Save without thinking", p: "Set a rule once. KOVA moves money aside on every payment." },
    { k: "Track", h: "Track where it goes", p: "Expenses sort themselves by category and client." },
    { k: "Plan", h: "Plan what comes next", p: "See what your balance will really look like next month." }
  ],

  spend: { bank: 11700, main: 4200, items: [ ["Quarterly taxes", 1180], ["Subscriptions", 320], ["Goal transfer", 340], ["Contractor payment", 220] ] },

  who: ["Freelancers", "Designers", "Developers", "Consultants", "Creators", "Agency owners", "Founders", "Photographers", "Writers"],

  /* capability matrix: 2 = yes, 1 = partly, 0 = no */
  compare: {
    cols: ["KOVA", "Banks", "Neobanks", "Expense apps", "Accounting"],
    rows: [
      ["Many currencies in one account", [2, 1, 2, 0, 0]],
      ["Auto-split every payment by rule", [2, 0, 1, 0, 0]],
      ["Tax set aside as you earn", [2, 0, 0, 0, 1]],
      ["One card, spend from any vault", [2, 0, 1, 0, 0]],
      ["Expenses sorted by client", [2, 0, 0, 2, 2]],
      ["Safe-to-spend, not just a balance", [2, 0, 0, 0, 0]]
    ]
  },

  security: [
    { h: "Encrypted everywhere", p: "Data is encrypted in transit and at rest, on every device." },
    { h: "Funds held separately", p: "Held with insured partner banks, never on our balance sheet." },
    { h: "Yours alone", p: "Two-factor sign-in and device approval on every login and payout." }
  ],

  faq: [
    { q: "Is KOVA a bank?", a: "No. KOVA is a financial platform. Your money is held with insured partner banks." },
    { q: "What about my accountant?", a: "Invite them with read-only access, or send a clean monthly export by category and client." },
    { q: "Which currencies are supported?", a: "Receive in 30+ currencies and hold balances in USD, EUR and GBP." },
    { q: "How much does it cost?", a: "Free to start. Pro is $12 a month once you pass $5,000 in monthly income." },
    { q: "Can I cancel anytime?", a: "Yes. Close your account in the app and move your balance out in one tap." }
  ]
};

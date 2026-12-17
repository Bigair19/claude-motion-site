/* KILN — edit content here. All figures are sample placeholders. */
window.KL = {
  brand: "KILN",
  sources: [
    { n: "Market prices", d: "Live quotes across asset classes" },
    { n: "Your holdings", d: "Read-only account connections" },
    { n: "Macro data", d: "Rates, inflation and calendar events" },
    { n: "News", d: "Filtered for the assets you hold" },
    { n: "Risk profile", d: "Your goals, horizon and limits" },
    { n: "Fees & tax", d: "Costs counted before any suggestion" }
  ],
  classes: [
    { n: "Equities", c: "#ff7a2f", mix: [25, 45, 65] },
    { n: "Bonds", c: "#ffb37a", mix: [45, 30, 15] },
    { n: "Real assets", c: "#d9480f", mix: [15, 15, 12] },
    { n: "Cash", c: "#7a3a1c", mix: [15, 10, 8] }
  ],
  features: [
    { t: "Adaptive models", d: "Suggestions update as markets and your goals change.", i: "wave" },
    { t: "Rebalancing alerts", d: "Know when your mix drifts from the plan you set.", i: "cycle" },
    { t: "Live insights", d: "Clear dashboards for every holding, in real time.", i: "bars" },
    { t: "Rules you control", d: "Set limits once. Nothing happens without your approval.", i: "lock" },
    { t: "Risk lens", d: "See exposure by sector, region and currency at a glance.", i: "lens" },
    { t: "Plain reports", d: "Monthly reports written for people, not analysts.", i: "doc" }
  ],
  stats: [
    { v: 24, s: "/7", l: "Portfolio monitoring" },
    { v: 6, s: "", l: "Asset classes covered" },
    { v: 2, p: "<", s: "s", l: "Signal refresh time" }
  ],
  plans: [
    { n: "Starter", m: 12, y: 9, f: ["1 portfolio", "Weekly insights", "Drift alerts", "Email support"] },
    { n: "Pro", m: 39, y: 31, f: ["5 portfolios", "Live insights", "Rebalancing plans", "Risk lens", "Priority support"], hot: 1 },
    { n: "Advisor", m: 129, y: 103, f: ["Unlimited portfolios", "Client reports", "Team seats", "API access", "Dedicated manager"] }
  ],
  quotes: [
    { q: "I finally understand where my risk sits. The drift alerts alone changed how I review my portfolio.", n: "Clara Weiss", r: "Product designer", a: "a1" },
    { q: "The monthly report is the first one I actually read end to end.", n: "Owen Hart", r: "Engineer", a: "a2" },
    { q: "It suggests, I decide. That balance is exactly what I wanted.", n: "Henrik Olsen", r: "Wealth advisor", a: "a3" },
    { q: "Seeing exposure by region made a blind spot obvious in minutes.", n: "Tomás Rivera", r: "Founder", a: "a4" },
    { q: "Clean, calm and fast. It feels like a tool, not a casino.", n: "Maya Lindqvist", r: "Operations lead", a: "a5" },
    { q: "Client reports used to take me a day. Now I review a draft and send it.", n: "Henrik Olsen", r: "Wealth advisor", a: "a3" },
    { q: "The approval step means nothing ever moves without me.", n: "Clara Weiss", r: "Product designer", a: "a1" },
    { q: "Fees and tax are shown before every suggestion. That honesty matters.", n: "Owen Hart", r: "Engineer", a: "a2" }
  ],
  faq: [
    ["Is KILN financial advice?", "No. KILN gives information and suggestions to help you think. Every decision is yours, and nothing is executed without your approval. Speak to a licensed advisor for personal advice."],
    ["Can KILN move my money?", "No. Account connections are read-only. KILN shows suggestions; you act on them with your own broker if you choose."],
    ["How does KILN pick suggestions?", "Models weigh live prices, your holdings, macro data and your risk profile, then show their reasoning and the costs involved."],
    ["Is my data secure?", "Data is encrypted in transit and at rest, and you can disconnect accounts and delete your data at any time."],
    ["Can I cancel any time?", "Yes. Plans are monthly or yearly, and you can cancel from settings in a few clicks."]
  ]
};

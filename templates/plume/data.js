/* PLUME — edit content here. All figures are sample placeholders. */
window.PL = {
  brand: "Plume",
  cards: [
    { t: "Everyday", k: "Debit", n: "•••• 4021", bal: 2480.55, g: "linear-gradient(135deg,#ffd3c2,#f7a8c4 55%,#e48bb4)" },
    { t: "Rewards", k: "Credit", n: "•••• 7788", bal: 612.1, g: "linear-gradient(135deg,#d9ccff,#b9a4ff 55%,#8f7bf0)" },
    { t: "Savings", k: "Pot", n: "•••• 0193", bal: 9340.0, g: "linear-gradient(135deg,#fff1c9,#ffd49a 55%,#f5ae78)" }
  ],
  sources: ["Current", "Savings", "Credit", "Travel", "Joint"],
  cats: [
    { n: "Groceries", v: 420, c: "#f7a8c4" }, { n: "Rent", v: 1200, c: "#b9a4ff" }, { n: "Transport", v: 160, c: "#ffc9a8" },
    { n: "Eating out", v: 240, c: "#e48bb4" }, { n: "Subscriptions", v: 86, c: "#8f7bf0" }, { n: "Other", v: 190, c: "#d6d3e4" }
  ],
  steps: [
    { t: "Connect", d: "Link your accounts and cards in a few taps. Read-only, encrypted, and you can disconnect anytime.", l: ["Add accounts in seconds", "Bank-grade encryption", "Read-only access"] },
    { t: "Learn", d: "Every transaction is sorted automatically, so patterns and forgotten subscriptions stand out.", l: ["Auto-categorised spending", "Subscription finder", "Weekly summaries"] },
    { t: "Plan", d: "Set budgets and savings goals that adjust as your month unfolds.", l: ["Flexible budgets", "Goal pots", "Bill reminders"] },
    { t: "Grow", d: "Track your net worth over time and see your progress month by month.", l: ["Net worth timeline", "Goal progress", "Monthly reports"] }
  ],
  quotes: [
    { q: "Everything is finally in one place. I stopped guessing where my money goes.", n: "Clara W.", r: "Designer", p: "p1" },
    { q: "Freezing a card from the lock screen saved me a very stressful evening.", n: "Owen H.", r: "Engineer", p: "p2" },
    { q: "The subscription finder paid for the app in its first week.", n: "Henrik O.", r: "Teacher", p: "p3" },
    { q: "Splitting the joint account view from my own spending is so clean.", n: "Tomás R.", r: "Founder", p: "p4" },
    { q: "Calm is the word. It shows what matters and nothing else.", n: "Maya L.", r: "Producer", p: "p5" }
  ],
  plans: [
    { n: "Starter", m: 0, y: 0, tag: "Explore the essentials", f: ["Up to 3 accounts", "Basic spending insights", "Monthly summary", "Email support"] },
    { n: "Pro", m: 9, y: 7, tag: "Smarter money management", f: ["Unlimited accounts", "Advanced insights", "Real-time alerts", "Card controls", "Priority support"], hot: 1 },
    { n: "Plus", m: 19, y: 15, tag: "Full financial picture", f: ["Everything in Pro", "Multi-currency", "Net worth tracking", "Statement exports", "Dedicated support"] }
  ],
  compare: [
    ["Linked accounts", "3", "Unlimited", "Unlimited"], ["Spending insights", "Basic", "Advanced", "Advanced"], ["Real-time alerts", 0, 1, 1],
    ["Card freeze & lock", 0, 1, 1], ["Multi-currency", 0, 0, 1], ["Export statements", 0, 0, 1], ["Support", "Email", "Priority", "Dedicated"]
  ],
  faq: [
    ["Is Plume free to use?", "Yes. The Starter plan is free forever. Pro and Plus add more accounts and features."],
    ["Is Plume a bank?", "No. Plume connects to the accounts you already have and shows them in one place."],
    ["Can I link multiple accounts?", "Yes. Starter links up to three; Pro and Plus link as many as you like."],
    ["Is my data safe?", "Connections are read-only and encrypted. You can disconnect and delete your data at any time."],
    ["Can I freeze a card?", "On Pro and Plus you can freeze or lock supported cards from the app in one tap."],
    ["Does it work in other currencies?", "Plus shows balances and spending across currencies in one view."]
  ]
};

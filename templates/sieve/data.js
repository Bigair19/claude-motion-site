/* SIEVE — edit content here. All figures are demo placeholders. */
window.SV = {
  brand: "SIEVE",
  email: "hello@sieve.dev",
  statement: [["Overnight,", 0], ["2,940", 1], ["payments", 0], ["were", 0], ["flagged.", 0], ["Subscriptions,", 2], ["payroll,", 2], ["a", 2], ["bakery’s", 2], ["busy", 2], ["Saturday.", 2], ["Only", 0], ["37", 1], ["were", 0], ["real,", 1], ["and", 0], ["each", 0], ["one", 0], ["reached", 0], ["your", 0], ["team", 0], ["already", 1], ["investigated.", 1]],
  alerts: [
    { id: "AL-7712", who: "Morrow Bikes Ltd", what: "Card refunds to 9 new cards in 2 hours", amt: "$4,860", agent: "escalate", why: "Refund cycling: new cards, same device." },
    { id: "AL-7713", who: "Juniper Payroll", what: "Batch transfer to 212 accounts", amt: "$318,400", agent: "clear", why: "Matches 26 prior monthly payroll runs." },
    { id: "AL-7714", who: "Kestle Imports", what: "5 wires just under reporting limit", amt: "$48,900", agent: "escalate", why: "Structuring pattern across 6 days." },
    { id: "AL-7715", who: "Oak & Ember Bakery", what: "Weekend sales 3× usual", amt: "$9,240", agent: "clear", why: "Seasonal spike, same customers, local cards." },
    { id: "AL-7716", who: "Vantor Media", what: "New payee in a high-risk region", amt: "$22,000", agent: "escalate", why: "Payee shares a director with a sanctioned firm." },
    { id: "AL-7717", who: "Halcyon Gyms", what: "Spike in failed card payments", amt: "$1,120", agent: "clear", why: "Expired cards after a bank reissue." }
  ],
  evidence: [
    { k: "E1", t: "5 wires of $9,700–$9,950", s: "Payments ledger" },
    { k: "E2", t: "Declared turnover: $60k / year", s: "Onboarding file" },
    { k: "E3", t: "Director also runs Ostrel Trading", s: "Company registry" },
    { k: "E4", t: "Ostrel Trading: partial sanctions match", s: "Screening" },
    { k: "E5", t: "Customs fraud probe, 2025", s: "News archive" }
  ],
  narrative: [
    ["Between 3 and 9 March, Kestle Imports sent five wires, each just under the reporting threshold", "E1"],
    [", far above its declared turnover of $60,000 a year", "E2"],
    [". Its director also runs Ostrel Trading", "E3"],
    [", which partly matches a sanctions list entry", "E4"],
    [". Public reporting links Ostrel to a customs fraud probe", "E5"],
    [". We recommend filing a suspicious activity report.", ""]
  ],
  agents: [
    { n: "Triage", d: "Works every alert the moment it lands." },
    { n: "Profile", d: "Refreshes customer files when something changes." },
    { n: "Screen", d: "Checks names against sanctions and watchlists." },
    { n: "Media", d: "Reads news and filters out name collisions." },
    { n: "Draft", d: "Writes the case narrative with citations." }
  ],
  log: [
    ["02:14:07", "Triage", "Opened case CS-2209 from rule WIRE-04", "AL-7714"],
    ["02:14:19", "Profile", "Linked 3 accounts to one owner", "KY-118"],
    ["02:14:33", "Screen", "Partial match on Ostrel Trading, score 0.81", "SC-77"],
    ["02:14:51", "Media", "Kept 2 of 168 articles, discarded name collisions", "NW-40"],
    ["02:15:06", "Triage", "Mapped wires to 3 new counterparties", "PY-903"],
    ["02:15:24", "Draft", "Drafted narrative with 5 citations", "SR-061"],
    ["02:15:25", "System", "Assigned to an analyst for sign-off", "CS-2209"],
    ["02:16:02", "Triage", "Closed AL-7713: recurring payroll", "AL-7713"]
  ],
  stats: [
    { v: "4:30", l: "Median time to decision (min)" },
    { v: "1.3%", l: "Of alerts escalated to a human" },
    { v: "100%", l: "Decisions signed by an analyst" },
    { v: "0", l: "Audit findings on agent work" }
  ],
  systems: ["Core banking", "Card processor", "Customer files", "Data warehouse", "Case manager", "Team chat", "Cloud storage", "Ticketing"],
  quotes: [
    { q: "Our analysts stopped drowning. The queue that took all week now takes a morning, and every case arrives with its evidence.", n: "Client name", r: "Head of Risk, a digital bank", img: "q1" },
    { q: "The audit trail is the part our regulators liked most. Every step is there, signed and replayable.", n: "Client name", r: "Compliance Lead, a payments firm", img: "q2" },
    { q: "It reads like our own team wrote it. We just review and sign.", n: "Client name", r: "MLRO, a credit union", img: "q3" }
  ],
  tiers: [ { upto: 5000, name: "Growth", per: 0.6, base: 900 }, { upto: 50000, name: "Scale", per: 0.35, base: 2400 }, { upto: 1e9, name: "Enterprise", per: 0, base: 0 } ]
};

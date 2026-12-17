/* VERNIER — edit content here */
window.VRN = {
  brand: "VERNIER",
  email: "hello@vernier.studio",
  phone: "+00 000 000 0000",
  person: { name: "Ines Varga", role: "Founder", img: "p1" },
  feats: ["Cut admin time", "Systems built around your stack", "From lead intake to reporting"],
  areas: [
    { t: "Lead capture & qualification", d: "Filter high-intent leads instantly, without manual review.", ic: "lead" },
    { t: "CRM updates & routing", d: "Every lead logged, scored and sent to the right person.", ic: "crm" },
    { t: "Document & data processing", d: "Turn invoices, forms and PDFs into clean, usable data.", ic: "doc" },
    { t: "Reporting & internal ops", d: "Dashboards that update themselves, no copy and paste.", ic: "rep" }
  ],
  steps: [
    { t: "Audit your workflow", k: "Data in", d: "We map your tools, hand-offs and data flows to find where time and accuracy are lost." },
    { t: "Design the system", k: "Decision", d: "We define the logic, the tools and the checks needed to automate the work safely." },
    { t: "Build & integrate", k: "Execution", d: "We build the automation and connect it to the tools your team already uses." },
    { t: "Launch, test, refine", k: "Result", d: "We launch, monitor every run and keep improving the system over time." }
  ],
  results: [
    { v: "3x", n: 3, max: 5, l: "Faster lead response", d: "Instant routing and drafted replies mean every lead hears back in minutes." },
    { v: "20+", n: 20, max: 40, l: "Hours saved weekly", d: "Repetitive admin handed to systems, so the team works on clients instead." },
    { v: "60%", n: 60, max: 100, l: "Less manual data entry", d: "Forms, emails and documents flow into your systems on their own." }
  ],
  cases: [
    { n: "Northwind Supply", d: "An e-commerce team handling high volumes of orders and inquiries. Automated triage and order updates cut their response time sharply.", img: "c1", m: [["Manual triage", "Removed"], ["Response time", "Minutes"], ["Order updates", "Automatic"]] },
    { n: "Halden & Co", d: "A property agency drowning in viewing requests. Lead scoring and calendar booking now run without anyone touching them.", img: "c2", m: [["Viewing requests", "Auto-booked"], ["Lead scoring", "Instant"], ["Follow-ups", "Scheduled"]] },
    { n: "Atlas Studio", d: "A creative studio losing hours to briefs and invoices. Intake forms and billing are now one connected flow.", img: "c3", m: [["Briefs", "Structured"], ["Invoices", "Generated"], ["Admin", "Lighter"]] }
  ],
  industries: [
    { t: "SaaS", ic: "saas", l: ["Lead capture", "Onboarding", "Support routing", "Product workflows"] },
    { t: "Agencies", ic: "agency", l: ["Client intake", "Lead qualification", "Project workflows", "Reporting"] },
    { t: "Real estate", ic: "home", l: ["Inquiries", "Lead scoring", "Viewing follow-ups", "Internal reporting"] },
    { t: "Healthcare", ic: "care", l: ["Appointments", "Patient intake", "Follow-ups", "Internal coordination"] },
    { t: "E-commerce", ic: "cart", l: ["Order processing", "Customer support", "Cart recovery", "Inventory updates"] },
    { t: "Professional services", ic: "brief", l: ["Onboarding", "Document handling", "Scheduling", "Billing workflows"] }
  ],
  tools: ["CRM", "Email", "Docs", "Chat", "Sheets", "Calendar", "Payments", "Forms"],
  manual: { "Lead capture & qualification": ["Open inbox", "Copy lead details", "Check website", "Score by hand", "Paste into CRM", "Assign to rep"], "CRM updates & routing": ["Export call notes", "Find the record", "Update fields", "Ping the owner", "Set follow-up"], "Document & data processing": ["Download attachment", "Read the PDF", "Retype fields", "Check totals", "File it"], "Reporting & internal ops": ["Pull 4 exports", "Merge sheets", "Fix formulas", "Build charts", "Email the deck"] },
  why: [
    { t: "Strategy before automation", d: "We fix the process first, then automate it." },
    { t: "Built around your stack", d: "No rip-and-replace. We connect what you already use." },
    { t: "Fast implementation", d: "First workflows live in weeks, not quarters." }
  ],
  quotes: [
    { q: "VERNIER understood our process in one call and delivered exactly what we needed. Our team got its afternoons back.", n: "Client name", r: "Founder, Northwind Supply", img: "p2" },
    { q: "The lead routing alone paid for the project. Everything is logged, nothing slips.", n: "Client name", r: "Director, Halden & Co", img: "p3" },
    { q: "Clear, calm and fast. They built it around our tools instead of selling us new ones.", n: "Client name", r: "Studio Lead, Atlas Studio", img: "c4" }
  ],
  plans: [
    { upto: 1, tag: "Basic", who: "For small teams trying their first automations", m: 190, a: 152, f: ["Workflow discovery", "One automation", "Tool integrations", "Email support"] },
    { upto: 5, tag: "Growth", pop: true, who: "For companies ready for multiple automations", m: 850, a: 680, f: ["Multiple automations", "Advanced integrations", "Custom workflows", "Priority support"] },
    { upto: 99, tag: "Extended", who: "For larger teams with advanced needs", m: 5200, a: 4160, f: ["End-to-end automation", "AI agents & assistants", "Enterprise integrations", "Dedicated support"] }
  ],
  faq: [
    { q: "What types of businesses benefit most?", a: "Any team doing the same manual steps every week: agencies, SaaS, e-commerce, property and service firms." },
    { q: "Do we need technical knowledge?", a: "No. We handle the build and give your team simple controls and documentation." },
    { q: "Which tools can you connect?", a: "Most CRMs, email, chat, spreadsheets, calendars, payment and form tools with an API or webhooks." },
    { q: "How long does a project take?", a: "A first workflow usually goes live in two to four weeks. Larger systems are delivered in stages." },
    { q: "Can AI work with our existing software?", a: "Yes. AI steps sit inside your current workflow and hand results back to the tools you already use." },
    { q: "Is our data safe?", a: "We use your own accounts, least-access permissions and keep a log of every run." }
  ]
};

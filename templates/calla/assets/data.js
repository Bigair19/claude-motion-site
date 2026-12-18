window.CA = {
  rows: [['Invoice follow-ups', 64, '98%', '22h'], ['Contract renewals', 152, '99%', '13h'], ['Churn alerts', 37, '95%', '11h'], ['Vendor onboarding', 41, '97%', '9h'], ['Weekly sales report', 4, '100%', '6h']],
  task: 'Chase overdue invoices every morning with a friendly reminder, and ask me before anything over $5,000.',
  feed: [['Invoice follow-ups', 'Sent 3 reminders', '2m ago'], ['Lead routing', 'Assigned Acme Corp to Enterprise', '6m ago'], ['Contract renewals', 'Drafted renewal for Brightline', '11m ago'], ['Expense review', 'Flagged a duplicate receipt', '18m ago'], ['Weekly sales report', 'Posted to the team channel', '24m ago'], ['Support triage', 'Closed 12 how-to tickets', '31m ago']],
  build: [
    { k: /report|numbers|sales|kpi|week/, name: 'Weekly numbers', apps: ['Sheets', 'Chat'], steps: ['Pull last week from your sheet', 'Compare with the week before', 'Write three lines on what changed', 'Post it to the team channel on Friday'] },
    { k: /invoice|pay|chase|bill/, name: 'Invoice chaser', apps: ['Payments', 'Mail'], steps: ['Find invoices past due', 'Draft a friendly reminder', 'Ask you about anything over the limit', 'Send and log each reminder'] },
    { k: /lead|crm|sales call|demo/, name: 'Lead router', apps: ['CRM', 'Mail'], steps: ['Read each new lead', 'Score it against your best customers', 'Assign the right owner', 'Draft a first reply'] },
    { k: /support|ticket|customer|reply/, name: 'Support triage', apps: ['Help desk', 'Docs'], steps: ['Read new tickets', 'Answer the common ones from your docs', 'Route the rest by topic', 'Summarise the day at 6pm'] },
    { k: /.*/, name: 'Custom agent', apps: ['Mail', 'Docs'], steps: ['Understand the request', 'Find the data it needs', 'Do the work in your tools', 'Ask before anything leaves'] }
  ],
  bsugg: ['Every Friday, send the sales numbers to the team', 'Chase unpaid invoices every morning', 'Answer the common support tickets'],
  quotes: [['We set up three agents in an afternoon. The invoice one paid for the year in a month.', 'Maya Lindqvist', 'Finance lead, Orbitly'], ['Approvals are the reason we trust it. Nothing big goes out without one of us.', 'Theo Marchetti', 'COO, Aerix'], ['Our Monday report writes itself now. I just read it.', 'Ines Calder', 'Head of Ops, Flare']],
  plans: [
    { n: 'Free', m: 0, d: 'For trying it out.', f: ['2 agents', '100 runs a month', 'Community help'] },
    { n: 'Team', m: 39, d: 'For small teams.', f: ['15 agents', '5,000 runs a month', 'Approvals and audit log', 'All integrations'], hot: true },
    { n: 'Business', m: 129, d: 'For growing companies.', f: ['Unlimited agents', '50,000 runs a month', 'Single sign-on', 'Priority support'] }
  ],
  faq: [
    ['How long does setup take?', 'Most teams connect their tools and launch a first agent in under fifteen minutes.'],
    ['Can agents act without asking?', 'Only inside the limits you set. Anything sensitive waits for an approval from your team.'],
    ['Which tools does Calla work with?', 'Mail, chat, docs, sheets, CRMs, help desks and payments, plus anything with an API.'],
    ['Is my data used for training?', 'No. Your data is only used to run your agents.']
  ]
};

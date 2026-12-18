window.N = {
  prompts: [
    { text: 'Clear my inbox and draft replies to anything urgent', steps: ['Read 214 new emails', 'Flagged 9 as urgent', 'Drafted 9 replies in your tone', 'Archived 168 newsletters', 'Waiting for your approval'] },
    { text: 'Prep a brief for tomorrow’s 10:00 with Harbor & Co', steps: ['Pulled last 6 meeting notes', 'Checked open deals in the CRM', 'Summarised 3 recent support tickets', 'Wrote a one-page brief', 'Added it to the calendar invite'] },
    { text: 'Reconcile last week’s card spend against receipts', steps: ['Matched 61 of 64 transactions', 'Found 3 missing receipts', 'Emailed the 3 cardholders', 'Updated the expense sheet', 'Done in 2m 14s'] }
  ],
  rows: [
    ['Inbox triage', 'Atlas', 'Done', '2m'], ['Invoice follow-ups', 'Ledger', 'Waiting', '6m'], ['Weekly KPI digest', 'Pulse', 'Running', '1m'],
    ['Lead enrichment', 'Scout', 'Done', '4m'], ['Ticket summaries', 'Relay', 'Done', '3m'], ['Contract renewals', 'Ledger', 'Queued', '—']
  ],
  log: ['09:14 read thread #4821', '09:14 drafted reply', '09:15 waiting for approval', '09:16 approved by you', '09:16 sent to client', '09:17 filed under Billing'],
  uses: [
    { tab: 'Sales', title: 'Pipeline hygiene', time: 'Every Monday · 07:00', steps: [['Pulls every open deal from the CRM', '12s'], ['Flags deals with no activity in 14 days', '4s'], ['Drafts a check-in for each owner', '38s'], ['Posts a summary to the team channel', '2s']] },
    { tab: 'Support', title: 'Ticket first reply', time: 'When a ticket lands', steps: [['Reads the ticket and past history', '3s'], ['Finds the matching help article', '2s'], ['Drafts a reply with next steps', '9s'], ['Routes edge cases to a human', '1s']] },
    { tab: 'Operations', title: 'Vendor onboarding', time: 'When a form is submitted', steps: [['Checks the form for missing fields', '2s'], ['Creates the vendor in finance', '6s'], ['Requests tax documents by email', '3s'], ['Opens a task for procurement', '1s']] },
    { tab: 'Finance', title: 'Month-end close', time: 'Last day of the month · 18:00', steps: [['Exports transactions from the bank feed', '20s'], ['Matches receipts and invoices', '1m 40s'], ['Lists anything unmatched', '5s'], ['Prepares the close checklist', '8s']] }
  ],
  quotes: [
    ['We handed our follow-ups to an agent in week one. Nobody wants them back.', 'Maya Lindqvist', 'Head of Sales, Northfold', 'p1'],
    ['The approvals step is what sold us. It works alone until it shouldn’t.', 'Theo Marchetti', 'COO, Ravel Studio', 'p2'],
    ['Month-end used to take three of us two days. Now it is a Tuesday morning.', 'Ines Calder', 'Finance Lead, Holloway', 'p3'],
    ['Support first replies went from hours to minutes without hiring.', 'Owen Pryce', 'Support Manager, Quill', 'p4'],
    ['It reads like it was written by someone on the team. That is the point.', 'Clara Voss', 'Founder, Meridian Labs', 'p5']
  ],
  plans: [
    { name: 'Starter', m: 29, d: 'For one person handing off the busywork.', f: ['3 agents', '500 runs a month', 'Mail, calendar and docs', 'Approval on every send'] },
    { name: 'Team', m: 99, d: 'For small teams sharing agents and schedules.', f: ['15 agents', '5,000 runs a month', 'All integrations', 'Shared workspaces', 'Audit log export'], pop: true },
    { name: 'Scale', m: 149, d: 'For teams that need control and support.', f: ['Unlimited agents', '20,000 runs a month', 'Single sign-on', 'Custom approval rules', 'Priority support'] }
  ],
  faq: [
    ['What can an agent actually do?', 'Anything you could do with the access you give it: read and draft mail, update records, file documents, post to channels and fill in forms. It cannot reach anything you have not connected.'],
    ['Will it send things without asking?', 'Only if you allow it. By default every outbound action waits for your approval, and you can relax that step by step.'],
    ['Is my data used to train models?', 'No. Your workspace data is used to run your agents and nothing else.'],
    ['How long does setup take?', 'Most teams connect their tools and brief a first agent in under fifteen minutes.'],
    ['Can I cancel any time?', 'Yes. Plans are month to month unless you choose yearly billing.']
  ]
};

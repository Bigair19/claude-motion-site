window.OD = {
  /* node positions in % of the canvas: desktop [x,y], mobile [x,y] */
  nodes: [
    { id: 'trig', k: 'Trigger', t: 'New form lead', d: [2, 42], m: [26, 2], ic: 'cursor', log: ['Webhook received', 'lead #4821 · Dana K. · 42 employees'], ms: 40 },
    { id: 'enrich', k: 'Search', t: 'Enrich company', d: [20, 14], m: [26, 18], ic: 'search', log: ['Looked up company data', 'industry: logistics · region: EU'], ms: 620 },
    { id: 'ai', k: 'AI step', t: 'Score the lead', d: [40, 42], m: [26, 34], ic: 'gear', log: ['Model scored lead', 'score 82 / 100 · reason: budget + team size'], ms: 1180 },
    { id: 'crm', k: 'Action', t: 'Create CRM deal', d: [60, 12], m: [2, 53], ic: 'code', log: ['Deal created in CRM', 'stage: qualified · owner: Sam'], ms: 310 },
    { id: 'mail', k: 'Action', t: 'Draft intro email', d: [60, 70], m: [52, 53], ic: 'chat', log: ['Draft written and queued', 'subject: "Quick idea for your routes"'], ms: 940 },
    { id: 'notify', k: 'Notify', t: 'Ping sales channel', d: [80, 42], m: [26, 74], ic: 'chat', log: ['Team notified', 'message posted to #sales-hot'], ms: 120 }
  ],
  edges: [['trig', 'enrich'], ['enrich', 'ai'], ['ai', 'crm'], ['ai', 'mail'], ['crm', 'notify'], ['mail', 'notify']],
  services: [['cursor', 'Lead routing', 'Forms, chat and inbound email scored, enriched and assigned in seconds.'], ['chat', 'Support triage', 'Tickets tagged, answered from your docs, or handed to a human with context.'], ['code', 'Internal tools', 'Small dashboards and scripts that glue your apps together.'], ['gear', 'Back office', 'Invoices, onboarding packs and reports that used to take a Friday.'], ['search', 'Research agents', 'Competitor, pricing and prospect research delivered every Monday.']],
  nums: [['40+', 'workflows live'], ['11k', 'hours saved / yr'], ['99.2%', 'run success']],
  inputs: [['team', 'People doing the task', 2, 40, 1, 8, ''], ['hours', 'Hours each, per week', 1, 20, 1, 6, 'h'], ['rate', 'Cost per hour', 20, 150, 5, 45, '$']],
  steps: [['01', 'Audit', 'Two weeks shadowing your team. We list every loop and price each one.'], ['02', 'Build', 'We ship the top three workflows in a month, with a human check on every risky step.'], ['03', 'Babysit', 'Monitoring, fixes and monthly reports. If a run fails, we know before you do.']],
  plans: [{ n: 'Audit', p: '$2,400', s: 'one time', f: ['Two week process audit', 'Priced automation roadmap', 'One quick-win workflow'], hi: false }, { n: 'Build', p: '$6,800', s: 'per month', f: ['Up to 3 new workflows a month', 'Human review steps', 'Weekly demo call', 'Monitoring included'], hi: true }, { n: 'Run', p: '$1,200', s: 'per month', f: ['Monitoring and alerts', 'Fixes within one day', 'Monthly savings report'], hi: false }],
  faq: [['Which tools do you work with?', 'Most modern CRMs, help desks, spreadsheets, email and chat tools. If it has an API or a webhook, we can usually connect it.'], ['Is our data safe?', 'Workflows run in your own accounts where possible. We sign a data processing agreement and never train models on your data.'], ['What if the AI gets it wrong?', 'Risky steps have a human approval or a confidence threshold. Everything is logged so you can see why a decision was made.'], ['Can we take it in-house later?', 'Yes. You own every workflow and we hand over documentation and a walkthrough.']]
};

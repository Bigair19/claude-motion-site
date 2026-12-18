window.UM = {
  agents: [
    { n: 'Support', c: '#FF8A3D', job: 'Drafting a reply to ticket #4821' },
    { n: 'Research', c: '#F6C35B', job: 'Reading 3 policy pages' },
    { n: 'Billing', c: '#FF5A36', job: 'Checking 14 refunds against policy' },
    { n: 'Sales', c: '#FFB37A', job: 'Scoring 120 new leads' },
    { n: 'Ops', c: '#E8E2D8', job: 'Syncing inventory with the store' },
    { n: 'Legal', c: '#C9A27A', job: 'Reviewing a contract clause' },
    { n: 'Data', c: '#FFD9A8', job: 'Building the weekly report' }
  ],
  routes: {
    refund: [['Support', 'Answer 14 refund tickets'], ['Research', 'Check 3 policy edge cases'], ['Billing', 'Issue refunds under $200']],
    report: [['Data', 'Pull last week from the warehouse'], ['Research', 'Explain the two biggest changes'], ['Support', 'Post the summary to the team']],
    lead: [['Sales', 'Score the new leads'], ['Research', 'Enrich the top 20'], ['Support', 'Draft intro emails for approval']],
    contract: [['Legal', 'Flag risky clauses'], ['Research', 'Compare with last year'], ['Billing', 'Check the payment terms']],
    any: [['Research', 'Understand the request'], ['Ops', 'Find the right tools'], ['Support', 'Draft the result for review']]
  },
  suggestions: ['Send the refund backlog to whoever is free', 'Build the weekly report and post it', 'Follow up with every new lead from today', 'Check the new contract before Friday'],
  trace: [['plan', 0, 140, 210], ['search_docs', 140, 520, 940], ['read_ticket', 300, 720, 610], ['draft_reply', 720, 1480, 2400], ['policy_check', 1480, 1700, 300], ['approval', 1700, 2300, 0], ['send_reply', 2300, 2650, 420]],
  plans: [
    { n: 'Satellite', p: '$0', d: 'For one person and a few agents.', f: ['5 agents', '1,000 runs a month', 'Community support'] },
    { n: 'Orbit', p: '$79', d: 'For teams running a real fleet.', f: ['50 agents', '25,000 runs a month', 'Guardrails and approvals', 'Trace replay'], hot: true },
    { n: 'Gravity', p: 'Custom', d: 'For companies with many fleets.', f: ['Unlimited agents', 'Single sign-on', 'Private deployment', 'Dedicated engineer'] }
  ],
  faq: [
    ['Which agents can Umbra run?', 'Agents you build with any model or framework. Umbra routes the work, keeps state and applies the rules; it does not lock you into one model.'],
    ['What happens when an agent is unsure?', 'It asks. Low-confidence steps and anything over your limits wait for a person, with the full context attached.'],
    ['Can I replay a run on a new model?', 'Yes. Every trace can be replayed in a sandbox on another model, and you can compare the two runs side by side.'],
    ['Where does my data live?', 'In your region, encrypted at rest. Gravity customers can run Umbra inside their own cloud.']
  ]
};

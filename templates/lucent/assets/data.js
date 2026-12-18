window.LU = {
  asks: [
    {
      q: 'Which renewals need my sign-off this quarter?',
      read: [48, 6], secs: '4.2',
      trace: ['Searched 48 contracts renewing before March 31', 'Matched each against 6 pricing policies', 'Checked annual increases against the 8% cap', 'Flagged anything over the cap for a person'],
      a: 'Three renewals need you. <b>Northwind</b> is over the increase cap <sup data-s="0">1</sup>, <b>Halcyon</b> auto-renews in 21 days <sup data-s="2">2</sup> and <b>Brightline</b> is ready to send <sup data-s="1">3</sup>.',
      rows: [['Northwind', '$153,000', 'Over cap', 'Decide'], ['Halcyon', '$48,200', 'Auto-renews in 21d', 'Review'], ['Brightline', '$31,900', 'Ready', 'Send']]
    },
    {
      q: 'Did we pay any invoice twice last month?',
      read: [312, 2], secs: '3.1',
      trace: ['Pulled 312 invoices paid in November', 'Grouped by supplier, amount and date', 'Compared against 2 payment runs', 'Found one possible duplicate'],
      a: 'One possible duplicate. <b>Brightline</b> invoice 8821 appears in both payment runs <sup data-s="1">1</sup>. Everything else reconciles <sup data-s="0">2</sup>.',
      rows: [['Brightline', '$4,200', 'Paid twice?', 'Hold']]
    },
    {
      q: 'Summarise our exposure on the Halcyon contract.',
      read: [1, 3], secs: '2.4',
      trace: ['Opened the Halcyon order form and MSA', 'Read 3 linked amendments', 'Listed renewal, liability and notice terms'],
      a: 'Low exposure. It auto-renews unless notice is given 30 days before term end <sup data-s="2">1</sup>, and liability is capped at fees paid <sup data-s="0">2</sup>.',
      rows: [['Halcyon', '$48,200', 'Notice by Jan 9', 'Remind me']]
    }
  ],
  docs: [
    { n: 'Northwind MSA.pdf', p: 'Page 6 · §4.2', t: 'Fees may be reviewed annually. <mark>Annual increases shall not exceed eight percent (8%)</mark> of the prior term fees.' },
    { n: 'Renewal calendar.xlsx', p: 'Sheet Q1 · row 14', t: 'Brightline · renewal drafted · <mark>ready for signature</mark> · owner Priya N.' },
    { n: 'Halcyon order form.pdf', p: 'Page 2 · Term', t: 'Renews automatically <mark>unless notice is given 30 days before the end of term</mark>.' }
  ],
  logos: ['Northwind', 'Halvard', 'Aster Holdings', 'Kestrel', 'Orbis', 'Halcyon', 'Meridian & Co'],
  ints: ['◆', '✉', '▤', '☁', '⌘', '◎', '▦', '⚑'],
  feed: [['Refund of $4,200 · above limit', 'ask'], ['Contract renewed · Northwind', 'done'], ['Lead routed to Sam', 'done'], ['Meeting notes filed', 'done'], ['Ticket #2081 triaged', 'done'], ['Invoice matched to PO', 'done'], ['Release notes drafted', 'done']],
  members: [['Maya Kerr', 'Admin'], ['Priya Nair', 'Editor'], ['Theo Lund', 'Viewer']],
  outcomes: [['1,284', 'reviews cleared before lunch', 'Head of Compliance, Aster Holdings'], ['78%', 'faster claim triage', 'Claims lead, Orbis'], ['31 h', 'back every week', 'Finance ops, Kestrel'], ['0', 'missed renewal notices this year', 'Legal ops, Meridian & Co'], ['4 min', 'average first answer', 'Risk team, Halvard']],
  faq: {
    Security: [['Where is our data stored?', 'In the EU or US region you choose, encrypted at rest and in transit.'], ['Do you train on our data?', 'Never. Your files are only used to answer your team.'], ['Do you sign a DPA?', 'Yes, every customer gets one on day one.']],
    Accuracy: [['How do I know an answer is right?', 'Every claim links to the exact page and line it came from.'], ['What happens with an exception?', 'It waits for a person. Lucent never approves exceptions alone.']],
    Setup: [['How long does setup take?', 'Most teams connect their tools and ask a first question within an hour.'], ['Do you support SSO?', 'Yes, SAML SSO and SCIM on every plan.']],
    Pricing: [['Is there a free pilot?', 'Yes, 14 days with your own data and no credit card.'], ['How is Lucent priced?', 'Per seat for the people who sign off. Agents are included.']]
  },
  kitems: [['Northwind MSA.pdf', 'Contract'], ['Halcyon order form.pdf', 'Contract'], ['Access policy 4.2', 'Policy'], ['Priya Nair', 'Person · Finance'], ['Renewal calendar.xlsx', 'Sheet'], ['Q3 report.pdf', 'Report'], ['Theo Lund', 'Person · Sales']]
};

window.LD = {
  live: ['Order #4821 packed and labelled', 'Refund approved for Mia L.', 'Low stock alert: Linen tote, 6 left', 'Reply drafted for a late delivery', 'Order #4822 captured from the store', 'Supplier reorder sent for Canvas cap'],
  nodes: [['Captured', '⊕'], ['Checked', '✓'], ['Packed', '▣'], ['Shipped', '➚'], ['Delivered', '⌂']],
  names: ['Mia L.', 'Theo R.', 'Ines C.', 'Owen P.', 'Clara V.', 'Rhea S.', 'Arun D.'],
  items: ['Linen tote', 'Canvas cap', 'Wool scarf', 'Ceramic mug', 'Travel kit', 'Field notebook'],
  ask: [
    ['Which orders are late?', '3 orders are past their ship date. Two are waiting on stock for the Wool scarf; one has a wrong address. I drafted apology emails for all three.'],
    ['What should I reorder?', 'Linen tote (6 left, selling 14 a day) and Canvas cap (11 left). A reorder of 200 totes covers the next two weeks.'],
    ['How did we do this week?', 'Revenue is up 12% on last week. Returns are down to 2.1%, and the average time to ship fell to 2h 14m.']
  ],
  agents: [
    ['Support agent', 'Answers order questions in your tone and hands tricky ones to a person.', ['Replies drafted', '1,204'], 'bubbles'],
    ['Fulfilment agent', 'Checks, packs and labels every order, and flags anything odd before it ships.', ['Orders shipped', '3,982'], 'cluster'],
    ['Returns agent', 'Approves simple returns on the spot and keeps refunds inside your rules.', ['Returns handled', '312'], 'check']
  ],
  starts: [['Answer “where is my order?”', 'Agents look up tracking and reply in seconds.'], ['Catch order exceptions', 'Wrong addresses and failed payments flagged before they ship.'], ['Reorder before you run out', 'Stock watched daily, reorders drafted for approval.']],
  plans: [
    { n: 'Starter', m: 49, d: 'For a growing store with one team.', f: ['2 agents', '2,000 orders a month', 'Email and chat support'] },
    { n: 'Growth', m: 149, d: 'For busy stores and small teams.', f: ['6 agents', '15,000 orders a month', 'Approvals and audit log', 'Priority support'], hot: true },
    { n: 'Scale', m: 399, d: 'For brands with many channels.', f: ['Unlimited agents', 'Unlimited orders', 'Custom workflows', 'Dedicated success manager'] }
  ],
  faq: [
    ['Which stores does Ledra work with?', 'Most hosted store platforms, plus custom stores through our API. Setup usually takes an afternoon.'],
    ['Will agents act without asking?', 'Only inside the limits you set. Refunds, discounts and anything unusual wait for a person by default.'],
    ['Can I see what an agent did?', 'Yes. Every action is logged with the reason, the data it used and who approved it.'],
    ['Is there a free trial?', 'Yes, 14 days on any plan, no card needed.']
  ]
};

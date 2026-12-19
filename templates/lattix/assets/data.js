window.TS = {
  spans: [
    { k: 'ROUTER', t: 'gpt-router · picked "support-agent"', s: 0, d: .32 },
    { k: 'RETRIEVE', t: 'vector · 6 chunks from help-center', s: .32, d: .58 },
    { k: 'TOOL CALL', t: 'orders.lookup(#40218)', s: .9, d: .78 },
    { k: 'VERIFY', t: 'policy check · refund rules', s: 1.68, d: .34 },
    { k: 'RESPOND', t: 'stream · 182 tokens', s: 2.02, d: .46 }
  ],
  stats: [['40+', 'Scripts per team', 'Every agent ships its own runner.'], ['5', 'Places logs end up', 'Or none, when it matters.'], ['$0', 'Budget limits', 'Token spend has no ceiling.'], ['0', 'Traces when it fails', 'You hear about it from users.']],
  steps: [
    ['Connect', 'Point your agents at Lattix with one line. Any framework, any model provider.', 'npm i @lattix/agent'],
    ['Route', 'Pick a model per task, add fallbacks and retries, and set budgets without touching code.', 'route("support").fallback("small")'],
    ['Trace', 'Every run is recorded as a readable trace with costs, inputs and outputs.', 'lattix trace --live'],
    ['Fix', 'Replay a failed run with a new prompt or tool, then ship the fix to everyone.', 'lattix replay run_8f21c']
  ],
  plans: [
    { n: 'Hobby', m: 0, d: 'For side projects and first agents.', f: ['3 agents', '50k traced runs a month', '7-day trace history', 'Community support'] },
    { n: 'Team', m: 49, d: 'For teams running agents in production.', f: ['Unlimited agents', '2M traced runs a month', 'Budgets and fallbacks', '30-day history', 'Slack alerts'], hot: true },
    { n: 'Scale', m: 299, d: 'For companies with many teams and rules.', f: ['Everything in Team', 'SSO and audit log', 'Private deployment', '1-year history', 'Support with an SLA'] }
  ],
  log: [
    ['v2.4', 'Dec 16', 'Replay with edits', 'Open any failed run, change the prompt or tool, and replay it in place.'],
    ['v2.3', 'Dec 09', 'Budget guard', 'Per-agent monthly caps with automatic reroute to cheaper models.'],
    ['v2.2', 'Dec 02', 'Trace search', 'Search millions of runs by tool, cost, latency or user.'],
    ['v2.1', 'Nov 24', 'Slack alerts', 'Get a message the moment an agent starts failing, with the trace attached.']
  ]
};

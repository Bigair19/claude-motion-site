window.GL = {
  people: [['IC', 'Imogen Clarke', 'Renewal terms for 2027', true], ['LK', 'Leo Kaplan', 'Offsite venue, final two options', false], ['MS', 'Mara Sato', 'Design review moved to Thursday?', false], ['JB', 'Jonas Berg', 'Invoice INV-2291 is 9 days late', false]],
  drafts: [
    { to: 'Imogen Clarke', re: 'Renewal terms for 2027', body: 'Hi Imogen, thanks for sending these over. Before we sign, could we move the start date to March and keep the current seat price? Happy to jump on a call this week.', why: 'Asked because this email mentions pricing.' },
    { to: 'Leo Kaplan', re: 'Offsite venue, final two options', body: 'Hi Leo, the lakeside option works best for us. Could you hold 14 rooms for 12 to 14 May and send the deposit terms?', why: 'Asked because this commits a budget.' },
    { to: 'Jonas Berg', re: 'Invoice INV-2291 is 9 days late', body: 'Hi Jonas, a friendly nudge on INV-2291. Could you let us know when we should expect payment?', why: 'Asked because this goes to a customer.' }
  ],
  phone: [
    [['Inbox triage', 'Drafting 4 replies', 'Needs you', 'n', 62, 'Step 3 of 5', '6 drafts'], ['Weekly revenue report', 'Reading 3 sheets', 'Running', '', 40, 'Step 2 of 4', '1m left'], ['Competitor watch', 'Tracking pricing pages', 'Running', '', 78, 'Step 4 of 5', 'Writing'], ['Lead enrichment', 'Checking 120 new leads', 'Running', '', 22, 'Step 1 of 3', '4m left']],
    [['Morning summary', 'Every day at 9:00', 'Daily', 's', 0, 'Next in 11h', 'Chat'], ['Invoice chaser', 'Mondays at 8:00', 'Weekly', 's', 0, 'Next in 3d', 'Mail'], ['KPI digest', 'Fridays at 16:00', 'Weekly', 's', 0, 'Next in 6d', 'Docs']],
    [['Contract renewals', 'Finished in 3m 12s', 'Done', '', 100, '12 emails', 'Yesterday'], ['Ticket summaries', 'Finished in 1m 48s', 'Done', '', 100, '34 tickets', 'Yesterday'], ['Hiring pipeline', 'Finished in 5m 02s', 'Done', '', 100, '8 candidates', 'Mon']]
  ],
  tools: ['Figma', 'React', 'Next.js', 'Tailwind', 'Vite', 'TypeScript', 'Storybook', 'Radix', 'Framer', 'Astro'],
  prompts: ['Summarise this week’s sales in a chart', 'Draft replies to every urgent email', 'Plan a launch for the spring drop'],
  code: [
    { name: 'terminal', text: '# from your Glacé download\nnpm install ./glace-react\n\n# icons and themes come with it' },
    { name: 'app.css', text: '@import "glace-react/styles.css";\n\n:root {\n  --glace-accent: var(--lagoon);\n}' },
    { name: 'Run.tsx', text: 'import { Button } from "glace-react"\nimport { Play } from "glace-react/icons"\n\n<Button leading={<Play />}>\n  Run agent\n</Button>' }
  ],
  screens: ['Sign in', 'Onboarding', 'Home', 'Chat', 'Model picker', 'Images', 'Voice', 'Agents', 'Agent run', 'Schedules', 'Library', 'Settings', 'Usage', 'Pricing'],
  quotes: [
    ['We rebuilt our dashboard in a weekend. The glass stays readable even on busy charts.', 'Rhea Lindqvist', 'Product designer, Tessel'],
    ['The props in Figma match the props in code. Handoff meetings got very short.', 'Owen Marsh', 'Frontend lead, Quorum'],
    ['Switching from Graphite to Coral for a client pitch took one click.', 'Ines Calder', 'Founder, Brightfold'],
    ['Real content in every screen means no more lorem ipsum in reviews.', 'Theo Varga', 'Design lead, Hollow Labs']
  ],
  faq: [
    ['What exactly do I get?', 'The Glacé Figma file with components, variants, variables, text styles and the icon set, plus 48 desktop and mobile screens built only from the kit, and the React and CSS library.'],
    ['Do I need a paid Figma plan?', 'No. The file opens on any plan. Publishing it as a team library needs a plan that supports libraries.'],
    ['Can I change the colours?', 'Yes. The accent is one variable with four ready modes. Add your own mode and the whole kit follows.'],
    ['Can I use it for client work?', 'Yes, in as many personal and client projects as you like. You can’t resell the kit itself.'],
    ['Will I get updates?', 'Yes. New components, screens and fixes are included at no extra cost.']
  ]
};

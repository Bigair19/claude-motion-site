window.PU = {
  tasks: [
    { t: 'Find five competitor launches', k: 'tilly', out: 'Competitor launches.doc' },
    { t: 'Forecast spring demand', k: 'sprout', out: 'Demand forecast.sheet' },
    { t: 'Write the launch email', k: 'bram', out: 'Launch email.doc' },
    { t: 'Sync the files to Drive', k: 'pip', out: '12 files synced' },
    { t: 'Plan the launch week', k: 'marlo', out: 'Launch week plan' }
  ],
  scene: { tilly: [19.6, 75.6, 15.8], marlo: [33.3, 73.4, 15.4], pip: [49.4, 74.4, 19.2], sprout: [66.1, 73.8, 14.9], bram: [81.6, 73.2, 16.2] },
  crew: [
    { key: 'tilly', name: 'Tilly', role: 'Research', hi: 'Hi, I’m Tilly. I dig up the facts.', give: 'Research in minutes, with every source linked.', x: 19.5, y: 60, w: 586, h: 760, color: '#3E8BA8' },
    { key: 'marlo', name: 'Marlo', role: 'Lead', hi: 'Hi, I’m Marlo. I run the crew.', give: 'One brief, and the whole crew knows what to do.', x: 33.5, y: 52, w: 597, h: 772, color: '#D9A21F', lead: true },
    { key: 'pip', name: 'Pip', role: 'Connector', hi: 'Hi, I’m Pip. I tie your apps together.', give: 'Works inside the apps you already use.', x: 49.5, y: 60, w: 645, h: 586, color: '#E79AAE' },
    { key: 'sprout', name: 'Sprout', role: 'Analyst', hi: 'Hi, I’m Sprout. I stack up the numbers.', give: 'Numbers checked, charted and explained.', x: 66, y: 62, w: 587, h: 531, color: '#8DB33A' },
    { key: 'bram', name: 'Bram', role: 'Writer', hi: 'Hi, I’m Bram. I wrap it all up.', give: 'Finished documents, not rough drafts.', x: 81.5, y: 60, w: 607, h: 651, color: '#D45A2C' }
  ],
  cases: [
    { tab: 'Write', prompt: 'Turn these interview notes into a two-page case study, then save it to Docs and share it with the team.', files: ['Interview notes.txt'], apps: ['Docs', 'Chat'], title: 'Writing your case study', time: '01:48', steps: ['Read the notes', 'Pulled out three key results', 'Drafted two pages in your tone', 'Shared it with the team'], out: 'Case study.doc', where: 'Docs' },
    { tab: 'Analyse', prompt: 'Find out why churn went up last month and give me a one-slide answer I can show on Monday.', files: ['Accounts.csv', 'Tickets.csv'], apps: ['Sheets', 'CRM'], title: 'Looking into churn', time: '02:36', steps: ['Joined accounts with tickets', 'Found the biggest change', 'Checked it against pricing', 'Built one clear slide'], out: 'Churn answer.slide', where: 'Drive' },
    { tab: 'Plan', prompt: 'Plan a team offsite for 14 people in May under our budget, and put the agenda in everyone’s calendar.', files: ['Budget.sheet'], apps: ['Calendar', 'Mail'], title: 'Planning the offsite', time: '03:10', steps: ['Shortlisted five venues', 'Compared dates and prices', 'Built a two-day agenda', 'Sent the invites'], out: 'Offsite plan.doc', where: 'Calendar' }
  ],
  voices: [
    { q: 'What I value most is handing work over and still having a say in how it ends. It frees me up for the parts only I can do.', b: 'I rewrote the brief every time the work changed.', n: 'I give direction once and refine it in one chat.', who: ['Nadia Brooks', 'Founder, Fernknit'], c: 'tilly' },
    { q: 'Our weekly report used to eat a whole Friday. Now it is waiting in Docs before I finish my coffee.', b: 'Copying numbers between four tools every week.', n: 'Sprout pulls them, Bram writes it, I approve.', who: ['Arun Shah', 'Studio lead, Tensil'], c: 'sprout' },
    { q: 'The crew asks before anything leaves. That is the reason the whole team trusts it.', b: 'Worried an AI would email clients by itself.', n: 'Every send waits for a click from one of us.', who: ['Elena Ruiz', 'Operations lead, Twillo'], c: 'bram' }
  ],
  plans: [
    { name: 'Plus', price: '$49', note: '/ month', tag: 'More room to work.', feats: ['3 crews', 'More tasks at once', '25 GB of files and knowledge', 'Priority processing'], cta: 'Start a free week' },
    { name: 'Business', price: '$499', note: '/ month', tag: 'One workspace, working together.', feats: ['Up to 10 crews', 'Flexible usage', 'Shared files and knowledge', 'Specialist agents and custom setup'], cta: 'Talk to us', dark: true }
  ],
  compare: [['Crews you can create', '3', 'Up to 10'], ['Tasks at once', '10', 'Flexible'], ['Files and knowledge', '25 GB', 'Shared, 1 TB'], ['Shared team workspace', false, true], ['Connected apps', true, true], ['Task processing', 'Priority', 'Priority'], ['Specialist agents', false, true], ['Custom crew setup', false, true]],
  faq: [
    ['Do I have to pick every agent and task myself?', 'No. Tell your lead the goal and it brings in the right specialists, keeps them in step and brings back the finished work for you to check.'],
    ['Can the crew use my apps and files?', 'Yes. Connect the apps and folders you want them to use. They work inside those tools and report back here.'],
    ['Does every request need the whole crew?', 'No. Your lead handles small requests alone and only calls in specialists when the job needs them.'],
    ['Will anything be sent without me?', 'Only if you allow it. By default every email, post or file share waits for your approval.']
  ]
};

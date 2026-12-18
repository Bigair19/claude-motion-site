/* Quarry · all content lives here. Edit names, prices, features, files and answers in this one file. */
window.Q={
brand:'Quarry',email:'hello@quarry.build',repo:'quarry-saas',
ticker:'LAUNCH WEEK · 40% OFF EITHER EDITION · ENDS 31 DECEMBER',
words:['AUTH','BILLING','SEATS','WEBHOOKS','EMAILS','I18N','ROLES','ORGS','PASSKEYS','INVOICES','ANALYTICS','ADMIN','FLAGS','AUDIT','MIGRATIONS','SEEDS','CI','PREVIEWS','DEPLOY','AGENTS.MD','SKILLS','RATE LIMITS','CSP','QUEUES','CRON','SEARCH','UPLOADS','TRIALS','COUPONS','TAX'],
receipt:[
 ['DAY 01','~8 HRS',[['Auth, sessions and magic links','~4'],['Roles, orgs and invites','~3'],['Password reset that works','~1']]],
 ['DAY 02','~8 HRS',[['Subscriptions and seats','~4'],['Webhooks that do not double charge','~3'],['Invoices and tax','~1']]],
 ['DAY 03','~8 HRS',[['Email templates and previews','~3'],['Locale routing and currencies','~3'],['The same 14 components, again','~2']]],
 ['DAY 04','~8 HRS',[['Admin, impersonation, flags','~4'],['Rate limits and CSP headers','~2'],['Lint, format, git hooks','~2']]],
 ['DAY 05','~6 HRS',[['CI, preview deploys, env sync','~4'],['Every prompt: the agent redesigns it','~2']]]],
features:[
 ['Agent-native','AGENTS.md and fourteen scoped skills load the conventions before the first prompt, so your coding agent builds inside the decisions instead of inventing new ones.','robot'],
 ['Auth, finished','Email, magic links, passkeys and social sign-in. Organisations, roles and invites with the edge cases already handled.','shield'],
 ['Billing that bills','Subscriptions, seats, trials, coupons and tax. Idempotent webhooks, so nobody gets charged twice at 2am.','card'],
 ['Emails people open','Twelve transactional templates with live previews, a sending queue and plain-text fallbacks.','mail'],
 ['Every language','Locale routing, translated emails and currency formats. Add a language in one line.','globe'],
 ['Analytics in','Typed events, a funnel view and a revenue dashboard that reads straight from billing.','bars'],
 ['An admin you would use','Search users, impersonate safely, toggle feature flags and see the audit trail.','gear'],
 ['Secure by default','Rate limits, strict headers, encrypted secrets and an audit log on every sensitive action.','lock'],
 ['Data layer, solved','Typed queries, versioned migrations and seed scripts that build a realistic demo account.','stack'],
 ['Ship on day one','CI, preview deploys per branch and a one-command production deploy with env sync.','rocket']],
tree:[
 ['AGENTS.md','md'],['README.md','md'],['package.json','json'],
 ['app/',[['(auth)/sign-in/page.tsx','tsx'],['(app)/dashboard/page.tsx','tsx'],['api/webhooks/billing.ts','ts']]],
 ['features/',[['billing/plans.ts','ts'],['billing/seats.ts','ts'],['emails/welcome.tsx','tsx'],['i18n/locales.ts','ts']]],
 ['skills/',[['add-feature.md','md'],['add-email.md','md'],['add-locale.md','md']]],
 ['scripts/',[['setup.ts','ts'],['seed.ts','ts']]]],
files:{
'README.md':`# Quarry

A production SaaS starter. Auth, billing, emails, i18n,
admin and deploys, decided once and committed.

## Start
- pnpm install
- pnpm setup      # creates keys, webhooks and .env
- pnpm dev

## What is inside
- App router with server components
- Organisations, roles and invites
- Subscriptions, seats, trials and tax
- Twelve email templates with previews
- Locale routing for any number of languages
- Admin with impersonation and feature flags
- AGENTS.md and fourteen skills for coding agents`,
'AGENTS.md':`# Rules for agents

Read this before writing code.

1. Features live in /features/<name>. Never in /app.
2. Every table change is a migration. Never edit the schema by hand.
3. Money is stored in cents. Always.
4. New emails start from skills/add-email.md.
5. Ask before adding a dependency.

Check your work: pnpm check && pnpm test`,
'package.json':`{
  "name": "quarry-saas",
  "private": true,
  "scripts": {
    "dev": "quarry dev",
    "setup": "tsx scripts/setup.ts",
    "seed": "tsx scripts/seed.ts",
    "check": "tsc --noEmit && lint",
    "test": "vitest run"
  }
}`,
'app/(auth)/sign-in/page.tsx':`import { SignIn } from "@/features/auth";

export default function Page() {
  return <SignIn methods={["email", "passkey", "magic-link"]} />;
}`,
'app/(app)/dashboard/page.tsx':`import { getOrg } from "@/features/orgs";
import { Revenue } from "@/features/analytics";

export default async function Dashboard() {
  const org = await getOrg();
  return <Revenue orgId={org.id} range="30d" />;
}`,
'app/api/webhooks/billing.ts':`import { verify, once } from "@/features/billing";

// Idempotent: the same event is never applied twice.
export async function POST(req: Request) {
  const event = await verify(req);
  return once(event.id, () => apply(event));
}`,
'features/billing/plans.ts':`export const plans = {
  starter: { price: 1900, seats: 3, trialDays: 14 },
  growth:  { price: 4900, seats: 10, trialDays: 14 },
  scale:   { price: 0, seats: Infinity, contact: true },
} as const; // prices in cents`,
'features/billing/seats.ts':`export function canInvite(org, plan) {
  return org.members.length < plans[plan].seats;
}`,
'features/emails/welcome.tsx':`export default function Welcome({ name }) {
  return (
    <Email preview="Your workspace is ready">
      <Heading>Welcome, {name}</Heading>
      <Button href="/dashboard">Open your dashboard</Button>
    </Email>
  );
}`,
'features/i18n/locales.ts':`export const locales = ["en", "fr", "de", "es", "pt", "ja"];
export const fallback = "en";`,
'skills/add-feature.md':`# Skill: add a feature

1. Create features/<name>/ with index.ts
2. Add a route in app/ that imports it
3. Write one test beside the code
4. Run pnpm check`,
'skills/add-email.md':`# Skill: add an email

Copy features/emails/welcome.tsx, keep the preview line short,
add the plain-text version and register it in emails/index.ts.`,
'skills/add-locale.md':`# Skill: add a locale

Add the code to features/i18n/locales.ts and run pnpm i18n:sync.`,
'scripts/setup.ts':`// Interactive setup: keys, webhooks, .env
await createKeys();
await registerWebhooks();
await writeEnv();
console.log("Ready. Run pnpm dev");`,
'scripts/seed.ts':`// A realistic demo org with members, invoices and events
await seed({ orgs: 1, members: 6, months: 12 });`},
work:[
 ['Daex','Electric motorcycles','2026','3 awards','img/p1.webp'],
 ['Silq','Haircare store','2026','2 awards','img/p2.webp'],
 ['Yuelan','Restaurant bookings','2026','4 awards','img/p3.webp'],
 ['Halden','Property sales','2026','1 award','img/p4.webp'],
 ['Tallgrass','Personal finance','2026','2 awards','img/p5.webp'],
 ['Sola','Wellness studio','2025','1 award','img/p6.webp']],
commits:[
 ['a41f9c2','Mara Lindholm','Indie founder','Shipped billing on a Tuesday. It used to take me the whole sprint.'],
 ['7be20d1','Theo Varga','Agency lead','Our agents stopped inventing folder structures. That alone paid for it.'],
 ['c93a5e8','Ines Carvalho','Staff engineer','The webhook handling is better than what we had in production.'],
 ['1d06b4f','Oskar Brandt','Freelancer','Three client projects on it this year. Same rules, zero surprises.']],
plans:{solo:{p:249,was:415,n:'Solo edition',f:['The full repository','Unlimited personal and client projects','Lifetime updates','AGENTS.md and fourteen skills','Email support from the maintainer']},
       team:{p:699,was:1165,n:'Team edition',f:['Everything in Solo','Up to 10 developers','Private team channel','Architecture review call','Priority fixes']}},
faq:[
 ['What exactly do I get?','Access to the private repository, every future update and the agent skills. Clone it, rename it, ship it.'],
 ['Does it work with coding agents?','Yes. AGENTS.md and the skills folder are read by any coding agent that supports project rules.'],
 ['Can I use it for client work?','Yes, on unlimited projects. You just cannot resell the starter itself.'],
 ['How do updates work?','Pull from the main branch whenever you like. Breaking changes come with a migration note.'],
 ['Is there a refund?','You see the whole repository before you buy in the browser above, so sales are final.'],
 ['What is it not?','It is not a no-code tool or a hosted service. You own and run the code.']]
};

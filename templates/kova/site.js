(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.K, RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE = matchMedia('(pointer:fine)').matches;
const MOB = () => innerWidth <= 700;
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const icon = n => `<svg><use href="#i-${n}"/></svg>`;
const VM = Object.fromEntries(D.vaults.map(v => [v.id, v]));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* smooth scroll: eased wheel and trackpad; touch keeps native momentum */
let lenis = null;
if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .09, smoothWheel: true }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.length < 2) return;
  e.preventDefault(); document.body.classList.remove('mopen'); const el = h === '#top' ? 0 : $(h);
  lenis ? lenis.scrollTo(el, { duration: 1.5 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
});
$('#burger').addEventListener('click', () => document.body.classList.toggle('mopen'));

/* ================= HERO: card leaves the hand, splits into vaults ================= */
const deck = $('#deck');
deck.innerHTML = D.vaults.map(v => `<div class="dk"><img src="${v.card}" alt=""><div class="dt"><div class="r1"><span>KOVA</span><span>${v.name.toUpperCase()}</span></div><b>${money(v.amt)}</b></div></div>`).join('');
const dks = $$('.dk', deck), hero = $('#hero'), hcopy = $('#hcopy'), handw = $('#handw'), dcap = $('#dcap');
function heroScene(vh) {
  const r = hero.getBoundingClientRect(); const p = clamp(-r.top / (r.height - vh));
  const a = clamp(p / .28); hcopy.style.transform = `translateY(${-a * 22}vh)`; hcopy.style.opacity = 1 - a * 1.2;
  const b = clamp((p - .12) / .25);
  handw.style.transform = `translateX(-46%) translateY(${b * 40}vh) scale(${1 - b * .1})`; handw.style.opacity = 1 - clamp((p - .2) / .15);
  const c = clamp((p - .14) / .3), s = clamp((p - .45) / .35), mob = MOB();
  const spreadX = mob ? 0 : Math.min(innerWidth * .2, 290), spreadY = mob ? vh * .12 : vh * .06;
  dks.forEach((d, i) => {
    const k = i - 1.5;
    const sx = k * spreadX * ease(s), sy = (mob ? k * spreadY - vh * .04 : Math.abs(k) * spreadY - spreadY) * ease(s);
    const rot = (1 - ease(c)) * -78 + (mob ? k * 2 : k * 7) * ease(s);
    const sc = (.62 + .38 * ease(c)) * (1 - (mob ? .3 : .38) * ease(s));
    d.style.opacity = i === 0 ? clamp(c * 4) : clamp(s * 3);
    d.style.transform = `translate(${sx}px,${(1 - ease(c)) * vh * .18 + sy}px) rotate(${rot}deg) scale(${sc})`;
    d.style.zIndex = 10 - i;
  });
  const q = clamp((p - .72) / .15); dcap.style.opacity = q; dcap.style.transform = `translateY(${(1 - q) * 20}px)`;
}

/* ================= GATHER: real tools collapse into one phone ================= */
const vizHTML = {
  spark: '<svg viewBox="0 0 100 16" preserveAspectRatio="none"><path class="sp" d="M0 14 L14 12 L26 13 L38 8 L50 10 L62 5 L76 6 L88 2 L100 3"/></svg>',
  ring: '<span class="rg"></span><span class="rgt">Q3 · $2,800</span>',
  bars: '<span class="bars"><i style="height:6px"></i><i style="height:10px"></i><i style="height:8px"></i><i style="height:13px"></i><i style="height:9px"></i><i style="height:16px"></i></span>',
  stack: '<span class="stk"><i></i><i></i><i></i><i></i></span><span class="dg">+8 more</span>',
  chip: '<span class="chp"></span><span class="dg">Exp 08/29</span>',
  prog: '<span class="pr"><i></i></span><span class="dg">37%</span>',
  pills: '<span class="pl">#238</span><span class="pl">#239</span><span class="pl ok">#240</span>',
  fx: '<span class="fx">1 EUR = 1.08 USD</span>',
  cells: '<span class="cl">' + Array.from({ length: 16 }, (_, i) => `<i class="${[3, 9, 12].includes(i) ? 'h' : ''}"></i>`).join('') + '</span>',
  count: '<span class="rc"><i></i><i></i><i></i><i></i></span><span class="cnt">To sort</span>'
};
$('#tiles').innerHTML = D.tiles.map(t => `<div class="tile"><div class="th"><span class="ti">${icon(t.i)}</span><span class="tt">${t.t}</span></div><div class="tv">${t.v}</div><div class="viz">${vizHTML[t.viz]}</div></div>`).join('');
const tiles = $$('.tile');
const spots = [[-.36, -.08], [.34, -.12], [-.3, .22], [.33, .17], [-.43, .07], [.43, .03], [-.2, -.17], [.21, -.2], [-.13, .34], [.2, .33]];
const gtxt = $('#gtxt'); gtxt.innerHTML = gtxt.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
const gw = $$('.wd', gtxt);
$('#pv').innerHTML = D.vaults.map(v => `<div class="r" data-id="${v.id}" style="--c:${v.c}"><span>${v.name.toUpperCase()}</span><b data-to="${v.amt}">$0</b><i class="f"></i></div>`).join('');
$('#pup').innerHTML = [['Quarterly taxes', 'Sep 15', 1180], ['Subscriptions', 'Monthly', 320], ['Contractor', 'Sep 28', 220]].map(u => `<div class="u"><span>${u[0]}<small>${u[1]}</small></span><b>−${money(u[2])}</b></div>`).join('');
const gather = $('#gather'), phone = $('#phone'), gend = $('#gend');
const pvr = $$('.pv .r'), pup = $$('.pup .u'), pbig = $('#pbig'), pspark = $('#pspark'), ptoast = $('#ptoast'), psrc = $('#psrc');
function gatherScene(vh) {
  const r = gather.getBoundingClientRect(); const p = clamp(-r.top / (r.height - vh));
  const n = Math.round(clamp(p / .25) * gw.length); gw.forEach((w, i) => w.classList.toggle('lit', i < n));
  const m = ease(clamp((p - .22) / .38)); const W = innerWidth, mob = MOB(), t = performance.now();
  tiles.forEach((c, i) => {
    const [x, y] = spots[i]; const fx = x * W * (mob ? .74 : .95), fy = y * vh * (mob ? 1.05 : 1) + (mob && y < 0 ? vh * .1 : 0);
    const fl = Math.sin(t / 1500 + i * 1.3) * 5 * (1 - m);
    c.style.transform = `translate(-50%,-50%) translate(${fx * (1 - m)}px,${fy * (1 - m) + fl}px) scale(${1 - m * .55})`;
    c.style.opacity = 1 - clamp((m - .75) / .25);
  });
  phone.style.transform = `translateY(${(1 - ease(clamp((p - (mob ? .24 : .1)) / (mob ? .3 : .35)))) * (mob ? 70 : 30)}vh) scale(${.94 + .06 * m})`;
  gtxt.style.opacity = 1 - clamp((p - .3) / .08);
  // inside the phone, as you keep scrolling
  const k = clamp((p - .5) / .4);
  pvr.forEach((row, i) => {
    const on = k > i * .12; row.classList.toggle('on', on);
    const v = clamp((k - i * .12) / .25); const to = +row.querySelector('b').dataset.to;
    row.querySelector('b').textContent = money(to * ease(v)); row.querySelector('.f').style.width = (v * to / 4200 * 100) + '%';
  });
  pbig.textContent = money(2140 * ease(clamp((k - .1) / .45)));
  pspark.style.strokeDashoffset = 400 * (1 - clamp((k - .2) / .5));
  ptoast.classList.toggle('on', k > .55 && k < .9);
  pvr.forEach(row => row.classList.toggle('hot', k > .55 && k < .9));
  const src = k > .78 ? 'biz' : 'main'; psrc.textContent = VM[src].name.toUpperCase(); psrc.style.setProperty('--c', VM[src].c);
  pup.forEach((u, i) => u.classList.toggle('on', k > .62 + i * .1));
  const q = clamp((p - .86) / .1); gend.style.opacity = q; gend.style.transform = `translateY(${(1 - q) * 20}px)`;
}

/* ================= RULES: the split engine ================= */
const rules = D.rules.map(r => ({ ...r }));
const order = ['tax', 'biz', 'travel', 'main'];
const mainPct = () => 100 - rules.reduce((a, r) => a + r.pct, 0);
const pctOf = id => id === 'main' ? mainPct() : rules.find(r => r.vault === id).pct;
$('#rlist').innerHTML = rules.map((r, i) => { const v = VM[r.vault]; return `<div class="rule" style="--c:${v.c}"><div class="rtop"><b>${v.name}</b><span><i data-i="${i}">${r.pct}</i>%</span></div><small>${r.why}</small><input type="range" min="0" max="40" value="${r.pct}" data-i="${i}" aria-label="${v.name} percentage"></div>`; }).join('');
function syncRules() {
  $$('.rule input').forEach(inp => { const r = rules[inp.dataset.i]; inp.style.setProperty('--f', (r.pct / 40 * 100) + '%'); $(`.rtop i[data-i="${inp.dataset.i}"]`).textContent = r.pct; });
  $('#rmain').textContent = mainPct();
  $$('#prism .sg').forEach(sg => { const p = pctOf(sg.dataset.id); sg.style.setProperty('--p', p); });
}
$$('.rule input').forEach(inp => inp.addEventListener('input', () => {
  const i = +inp.dataset.i; let v = +inp.value; const others = rules.reduce((a, r, k) => a + (k === i ? 0 : r.pct), 0);
  v = Math.min(v, 90 - others); inp.value = v; rules[i].pct = v; syncRules();
}));
$('#prism').innerHTML = order.map(id => `<div class="sg" data-id="${id}" style="--c:${VM[id].c}"><span></span></div>`).join('');
const totals = Object.fromEntries(order.map(id => [id, VM[id].amt]));
$('#cols').innerHTML = order.map(id => `<div class="col" data-id="${id}" style="--c:${VM[id].c}"><span class="ch">${VM[id].name}</span><b>${money(totals[id])}</b><div class="gb"><i></i></div><span class="dl"></span></div>`).join('');
syncRules();
function paintCols() { const mx = Math.max(...Object.values(totals)) * 1.1; $$('.col').forEach(c => { const id = c.dataset.id; c.querySelector('.gb i').style.setProperty('--w', (totals[id] / mx * 100) + '%'); }); }
paintCols();
function tween(el, from, to, ms = 700) { const t0 = performance.now(); const st = t => { const k = clamp((t - t0) / ms); el.textContent = money(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
let si = 0, count = 0, running = false, rulesOn = false;
const prism = $('#prism'), ticket = $('#ticket');
async function splitOne() {
  running = true; const s = D.stream[si++ % D.stream.length];
  $('#tkname').textContent = s.name; $('#tksub').textContent = s.from; $('#tkamt').textContent = '+' + money(s.amt);
  ticket.classList.remove('on'); await wait(60); ticket.classList.add('on'); await wait(650);
  const parts = order.map(id => ({ id, pct: pctOf(id), amt: s.amt * pctOf(id) / 100 }));
  $$('.sg', prism).forEach((sg, i) => { sg.querySelector('span').textContent = parts[i].pct >= 9 ? money(parts[i].amt) : ''; });
  prism.className = 'prism'; await wait(30); prism.classList.add('fill'); await wait(800);
  prism.classList.add('split'); await wait(1100);
  prism.classList.add('drop');
  parts.forEach(pt => {
    const col = $(`.col[data-id="${pt.id}"]`); const from = totals[pt.id]; totals[pt.id] += pt.amt;
    col.querySelector('.dl').textContent = '+' + money(pt.amt); col.classList.add('hit'); tween(col.querySelector('b'), from, totals[pt.id]);
    setTimeout(() => col.classList.remove('hit'), 1500);
  });
  paintCols();
  count++; $('#lcount').textContent = `${count} payment${count > 1 ? 's' : ''} split today`;
  const lg = document.createElement('div'); lg.className = 'lg';
  lg.innerHTML = `<span class="n">${s.name}<small>${new Date().toTimeString().slice(0, 5)}</small></span><span class="a">+${money(s.amt)}</span><span class="sp">${parts.map(pt => `<i style="--c:${VM[pt.id].c};flex:${pt.pct}"></i>`).join('')}</span>`;
  const log = $('#log'); log.prepend(lg); while (log.children.length > 3) log.lastChild.remove();
  await wait(900); prism.className = 'prism'; ticket.classList.remove('on'); await wait(500);
  running = false;
}
new IntersectionObserver(es => { rulesOn = es[0].isIntersecting; }, { threshold: .25 }).observe($('#rules'));
(async function loop() { while (true) { if (rulesOn && !running && !RM) await splitOne(); await wait(rulesOn ? 900 : 400); } })();

/* ================= SYSTEM ================= */
$('#bvEarn').innerHTML = D.sources.slice(0, 3).map((s, i) => `<div class="row" style="transition-delay:${i * 110}ms"><span class="ri p">${icon('in')}</span><div>${s.name}<small>${s.sub}</small></div><b class="pos">+${money(s.amt)}</b></div>`).join('');
$('#bvSpend').innerHTML = [['Design software', 'Software · 09:12', '−$15.00', 'biz'], ['Cloud hosting', 'Hosting · 11:40', '−$42.10', 'biz'], ['Groceries', 'Card · 18:05', '−$86.40', 'main']].map((s, i) => `<div class="row" style="transition-delay:${i * 110}ms"><span class="ri">${icon('out')}</span><div>${s[0]}<small>${s[1]}</small></div><span class="tag" style="--c:${VM[s[3]].c}">${VM[s[3]].name.toUpperCase()}</span><b>${s[2]}</b></div>`).join('');
const segs = [['Tax', 28, VM.tax.c], ['Goal', 12, VM.travel.c], ['Free', 60, '#5a534b']];
const C = 2 * Math.PI * 60; let off = 0;
$('#bvSave').innerHTML = `<div class="donut"><svg viewBox="0 0 150 150"><circle class="c0" cx="75" cy="75" r="60"/>${segs.map(s => { const len = C * s[1] / 100 - 4; const h = `<circle class="seg" cx="75" cy="75" r="60" stroke="${s[2]}" data-len="${len}" stroke-dashoffset="${-off}"/>`; off += C * s[1] / 100; return h; }).join('')}</svg><div class="ctr"><p class="pk">Set aside</p><b>$2,800</b></div></div><div class="dleg">${segs.map(s => `<span style="--c:${s[2]}">${s[0]} ${s[1]}%</span>`).join('')}</div>`;
$('#bvTrack').innerHTML = [['Software', 412], ['Travel', 260], ['Contractors', 180], ['Meals', 95], ['Other', 60]].map(c => `<div class="cat"><span>${c[0]}</span><div class="t"><i data-w="${c[1] / 412 * 100}"></i></div><b>$${c[1]}</b></div>`).join('');
$('#bvPlan').innerHTML = `<div class="plan"><div class="pb"><p class="pk">Projected · Nov</p><b>$16,240</b></div><svg viewBox="0 0 300 120" preserveAspectRatio="none"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2EEE8" stop-opacity=".12"/><stop offset="1" stop-color="#F2EEE8" stop-opacity="0"/></linearGradient></defs><path class="ar" d="M0 100 C40 92 60 96 90 80 S140 70 160 62 L160 120 L0 120Z"/><path class="ln1" d="M0 100 C40 92 60 96 90 80 S140 70 160 62"/><path class="ln2" d="M160 62 C200 50 230 46 300 20"/><circle class="dotp" cx="160" cy="62" r="3.5"/></svg><div class="ax"><span>Sep</span><span>Today</span><span>Nov</span></div></div>`;
function bentoIn(el) {
  $$('.seg', el).forEach(s => s.style.strokeDasharray = `${s.dataset.len} 400`);
  $$('.cat .t i', el).forEach((i, k) => setTimeout(() => i.style.width = i.dataset.w + '%', k * 90));
}

/* ================= VAULTS ================= */
$('#vimgs').innerHTML = D.vaults.map((v, i) => `<img src="${v.card}" alt="${v.name} vault card" class="${i === 0 ? 'on' : ''}">`).join('');
$('#vtabs').innerHTML = D.vaults.map((v, i) => `<button role="tab" data-i="${i}" class="${i === 0 ? 'on' : ''}">${v.name}</button>`).join('');
$('#vbar').innerHTML = D.vaults.map((v, i) => `<i style="--c:${v.c};flex:${v.amt}" class="${i === 0 ? 'on' : ''}"></i>`).join('');
let vi = 0, rollT;
function roll(el, from, to) { cancelAnimationFrame(rollT); const t0 = performance.now(); const st = t => { const k = clamp((t - t0) / 700); el.textContent = money(from + (to - from) * ease(k)); if (k < 1) rollT = requestAnimationFrame(st); }; rollT = requestAnimationFrame(st); }
function setVault(i) {
  const prev = D.vaults[vi]; vi = i; const v = D.vaults[i];
  $$('#vimgs img').forEach((im, k) => im.classList.toggle('on', k === i));
  $$('#vtabs button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
  $$('#vbar i').forEach((b, k) => b.classList.toggle('on', k === i));
  $('#vname').textContent = v.name.toUpperCase(); $('#vnote').textContent = v.note; $('#vtext').textContent = v.text;
  roll($('#vamt'), prev.amt, v.amt);
  const c = $('#vcard'); c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip');
}
$('#vtext').textContent = D.vaults[0].text;
$$('#vtabs button').forEach(b => b.addEventListener('click', () => setVault(+b.dataset.i)));
const vcard = $('#vcard');
if (FINE) { vcard.addEventListener('pointermove', e => { const r = vcard.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; vcard.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`; }); vcard.addEventListener('pointerleave', () => vcard.style.transform = ''); }

/* ================= SAFE TO SPEND ================= */
const S = D.spend; const steps = [['Your bank shows', S.bank, ''], ['Available in Main', S.main, '']].concat(S.items.map(x => [x[0], -x[1], 'neg']));
const safe = S.main - S.items.reduce((a, x) => a + x[1], 0);
$('#srows').innerHTML = steps.map(s => `<div class="srow ${s[2]}"><span>${s[0]}</span><b>${s[1] < 0 ? '−' + money(-s[1]) : money(s[1])}</b></div>`).join('') + `<div class="srow fin"><span>Safe to spend</span><b>${money(safe)}</b></div>`;
const srows = $$('.srow'), snum = $('#snum'), smeter = $('#smeter'), slabel = $('#slabel'), safeSec = $('#safe');
let shown = S.bank;
function safeScene(vh) {
  const r = safeSec.getBoundingClientRect(); const p = clamp((-r.top + vh * .1) / (r.height - vh * 1.1));
  const n = Math.floor(p * (srows.length + .4)); srows.forEach((s, i) => s.classList.toggle('on', i < n));
  let val = S.bank; if (n >= 2) val = S.main; for (let k = 0; k < S.items.length; k++) if (n >= 3 + k) val -= S.items[k][1];
  if (val !== shown) { tween(snum, shown, val, 450); shown = val; }
  smeter.style.transform = `scaleX(${val / S.bank})`;
  const done = n >= srows.length; snum.classList.toggle('done', done); smeter.classList.toggle('done', done);
  slabel.textContent = done ? 'Safe to spend this month' : (n >= 2 ? 'After what is already promised' : 'Your bank shows');
}

/* ================= CALCULATOR ================= */
const crange = $('#crange'); const cr = [{ id: 'tax', pct: 28 }, { id: 'biz', pct: 14 }, { id: 'travel', pct: 8 }, { id: 'main', pct: 50 }];
$('#cbar').innerHTML = cr.map(c => `<i style="--c:${VM[c.id].c};flex:${c.pct}"></i>`).join('');
$('#clegend').innerHTML = cr.map(c => `<div style="--c:${VM[c.id].c}"><p class="pk">${VM[c.id].name} · ${c.pct}%</p><b>$0</b></div>`).join('');
function calc() {
  const v = +crange.value; crange.style.setProperty('--f', (v - crange.min) / (crange.max - crange.min) * 100 + '%');
  $('#cinc').textContent = money(v);
  const tax = v > 12000 ? 32 : v > 6000 ? 28 : 22; cr[0].pct = tax; cr[3].pct = 100 - tax - cr[1].pct - cr[2].pct;
  $$('#cbar i').forEach((d, i) => d.style.flex = cr[i].pct);
  $$('#clegend div').forEach((d, i) => { d.querySelector('.pk').textContent = `${VM[cr[i].id].name} · ${cr[i].pct}%`; d.querySelector('b').textContent = money(v * cr[i].pct / 100); });
  $('#csafe').textContent = money(Math.max(0, v * cr[3].pct / 100 - 450));
}
crange.addEventListener('input', calc); calc();
$('#mrow').innerHTML = D.who.concat(D.who).map(w => `<span>${w}</span>`).join('');

/* ================= COMPARE MATRIX ================= */
const M = D.compare; const mark = v => v === 2 ? '<svg class="mk y"><use href="#i-check"/></svg>' : v === 1 ? '<svg class="mk p"><use href="#i-dash"/></svg>' : '<svg class="mk n"><use href="#i-x"/></svg>';
$('#matrix').innerHTML = `<div class="mx hd"><div>Capability</div>${M.cols.map((c, i) => `<div class="${i === 0 ? 'k' : ''}">${c}</div>`).join('')}</div>` +
  M.rows.map((r, ri) => `<div class="mx mxrow" style="--dl:${ri * 90}ms"><div>${r[0]}</div>${r[1].map((v, i) => `<div class="${i === 0 ? 'k' : ''}" style="--dl:${ri * 90 + i * 60}ms">${mark(v)}</div>`).join('')}</div>`).join('');

/* ================= SECURITY + FAQ + FORM ================= */
const secIcons = ['lock', 'bank', 'key'];
$('#secs').innerHTML = D.security.map((s, i) => `<div class="sec"><span class="si">${icon(secIcons[i])}</span><div><b>${s.h}</b><p>${s.p}</p></div></div>`).join('');
$('#qs').innerHTML = D.faq.map((f, i) => `<div class="q${i === 0 ? ' open' : ''}"><button aria-expanded="${i === 0}">${f.q}<i></i></button><div class="qa"><div><p>${f.a}</p></div></div></div>`).join('');
$$('.q button').forEach(b => b.addEventListener('click', () => { const q = b.parentElement, o = !q.classList.contains('open'); $$('.q').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', false); }); if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', true); } }));
$('#form').addEventListener('submit', e => { e.preventDefault(); const m = $('#fmsg'); m.textContent = "You're on the list. We'll write when it's your turn."; m.style.color = 'var(--pos)'; e.target.reset(); });

/* ================= reveals ================= */
$$('.h2,.access .h1').forEach(h => {
  let i = 0; const walk = n => [...n.childNodes].forEach(ch => {
    if (ch.nodeType === 3) { const f = document.createDocumentFragment(); ch.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; } const o = document.createElement('span'); o.className = 'sw-w'; o.innerHTML = `<span style="--i:${i++}">${w}</span>`; f.appendChild(o); }); ch.replaceWith(f); }
    else if (ch.nodeType === 1) walk(ch);
  }); walk(h); h.classList.add('split');
});
const stag = sel => $$(sel).forEach((el, i) => { el.classList.add('up'); el.style.setProperty('--d', i % 5); });
stag('.shead .lead'); stag('.b'); stag('.sec'); stag('.q'); stag('.clegend div');
['.rpanel', '.live', '.vstage', '.calc', '.receipt'].forEach(s => $(s) && $(s).classList.add('up'));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); if (t.classList.contains('b')) bentoIn(t); io.unobserve(t);
}), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
$$('.split,.up,.matrix').forEach(el => io.observe(el));

/* ================= scroll loop ================= */
let tick = false;
function frame() { tick = false; const vh = innerHeight; heroScene(vh); gatherScene(vh); safeScene(vh); }
const req = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
lenis ? lenis.on('scroll', req) : 0; addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
(function idle() { const r = gather.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) gatherScene(innerHeight); requestAnimationFrame(idle); })();

const hi = $('.handw img'); const ready = new Promise(r => hi.complete ? r() : (hi.onload = hi.onerror = r));
Promise.all([ready, wait(250)]).then(() => document.body.classList.add('go'));
frame();
})();

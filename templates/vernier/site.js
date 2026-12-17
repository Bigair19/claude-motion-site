(() => {
const D = window.VRN, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const n2 = i => String(i + 1).padStart(2, '0'), fine = matchMedia('(pointer:fine)').matches;
let lenis = null;

/* ---------- icons (original line + pixel marks) ---------- */
const I = {
  lead: '<rect class="s" x="2" y="10" width="34" height="34"/><rect class="p" x="16" y="2" width="22" height="22"/><g class="dt">' + [0,1,2,3,4].map(i => `<rect x="${2 + i * 7}" y="48" width="2" height="2"/>`).join('') + '</g>',
  crm: '<g class="dt">' + [0,1,2,3,4,5].map(i => [0,1,2,3,4].map(j => `<rect x="${i * 7}" y="${8 + j * 7}" width="2" height="2"/>`).join('')).join('') + '</g><rect class="p" x="26" y="0" width="14" height="14"/><rect class="s" x="2" y="30" width="12" height="12"/>',
  doc: '<path class="s" d="M4 2h26l10 10v38H4z"/><rect class="p" x="12" y="18" width="18" height="18"/><path class="s" d="M44 27h10M50 22l5 5-5 5" style="stroke:#e8500e"/>',
  rep: '<path class="s" d="M2 46l12-14 10 8 22-26" style="stroke:#e8500e;stroke-width:2"/><rect class="p" x="2" y="4" width="8" height="8"/><rect x="40" y="34" width="8" height="8" fill="#cfccc6"/><path class="s" d="M38 12h10v10"/>'
};
const ico = k => `<div class="ic"><svg viewBox="0 0 56 56">${I[k]}</svg></div>`;
const S = {
  saas: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>', agency: '<path d="M4 18l5-8 4 5 3-4 4 7z"/><circle cx="17" cy="7" r="2"/>',
  home: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>', care: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  cart: '<path d="M3 4h3l2 11h11l2-8H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V4h6v3M3 13h18"/>',
  CRM: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>', Email: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/>', Docs: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/>',
  Chat: '<path d="M4 5h16v11H9l-5 4z"/>', Sheets: '<rect x="3" y="4" width="18" height="16"/><path d="M3 10h18M3 15h18M10 4v16"/>', Calendar: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  Payments: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>', Forms: '<rect x="4" y="3" width="16" height="18"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  p1: '<circle cx="12" cy="8" r="3"/><path d="M6 20c1-4 11-4 12 0"/>', p2: '<circle cx="7" cy="9" r="2.5"/><circle cx="17" cy="9" r="2.5"/><circle cx="12" cy="8" r="2.5"/><path d="M3 19c1-3 7-3 9 0M12 19c1-3 7-3 9 0"/>', p3: '<path d="M3 20h18M5 20V9h4v11M10 20V4h4v16M15 20v-8h4v8"/>'
};
const sv = (k, vb = 24) => `<svg viewBox="0 0 ${vb} ${vb}">${S[k]}</svg>`;

/* ---------- persona + feats ---------- */
$$('.pn').forEach(p => p.textContent = `${D.person.name}, ${D.person.role}`);

/* ---------- dot fields (generated, map-like) ---------- */
function dots(cv, seed) {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio), w = r.width, h = r.height; if (!w || !h) return;
  cv.width = w * dpr; cv.height = h * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr); c.fillStyle = '#c3c1bb';
  const g = 6;
  for (let y = 0; y < h; y += g) for (let x = 0; x < w; x += g) {
    const nx = x / w, ny = y / h;
    const v = Math.sin(nx * 7.1 + seed) * .5 + Math.sin(nx * 17.3 - ny * 4 + seed * 2) * .3 + Math.sin(ny * 9 + nx * 3 + seed) * .4 + Math.sin(nx * 31 + ny * 23) * .15;
    const band = Math.exp(-Math.pow((ny - .55 - Math.sin(nx * 5 + seed) * .12) / .28, 2));
    const t = v * .5 + band - .45; if (t > 0) { const s = Math.min(2.2, .6 + t * 2.6); c.globalAlpha = Math.min(1, .25 + t); c.fillRect(x, y, s, s); }
  }
}
const drawDots = () => { [['#dots1', 1.3], ['#dots2', 4.1], ['#dots3', 2.2]].forEach(([s, k]) => $(s) && dots($(s), k)); };

/* ---------- hero: chaos to order, driven by a caliper ---------- */
const LANES = { Leads: ['New lead · web form', 'Demo request', 'Pricing inquiry', 'Callback request', 'Referral intro', 'Event signup', 'Lead from LinkedIn', 'Newsletter signup'],
  Docs: ['invoice_0423.pdf', 'contract_v3.docx', 'receipt.jpg', 'PO-1182.pdf', 'W-9 form', 'brief_FINAL_2.doc', 'quote request.pdf', 'timesheet.xlsx'],
  CRM: ['Update deal stage', 'Log call notes', 'Assign owner', 'Merge duplicate', 'Set follow-up', 'Tag account', 'Add contact', 'Close-lost reason'],
  Reports: ['Weekly KPIs', 'Pipeline export', 'Ad spend recap', 'Support SLA', 'Cash forecast', 'Team hours', 'Churn sheet', 'Board numbers'] };
const LK = Object.keys(LANES), field = $('#field');
$('#lanes').innerHTML = LK.map(l => `<div class="lane"><span>${l}</span><b>0/8</b></div>`).join('');
const TK = []; LK.forEach((l, li) => LANES[l].forEach((t, ti) => TK.push({ t, li, ti, min: 4 + ((li * 8 + ti) * 7) % 13 })));
let sd = 7; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
TK.forEach(k => { k.cx = rnd(); k.cy = rnd(); k.cr = (rnd() - .5) * 34; k.d = rnd() * .62; k.ph = rnd() * 6.28; });
field.insertAdjacentHTML('beforeend', TK.map((k, i) => `<div class="tk" data-i="${i}"><i>✓</i>${k.t}<span class="m">${k.min}m</span></div>`).join(''));
const tks = $$('.tk'), lanesEl = $$('.lane');
let K = 0, KT = 0, fw = 0, fh = 0, cw = 0, drag = false, auto = true, heroVis = true, t0 = performance.now();
function heroLayout() { fw = field.clientWidth; fh = field.clientHeight; cw = (fw - 24) / 4; tks.forEach(el => { el.style.maxWidth = cw + 'px'; el._w = el.offsetWidth; }); calScale(); }
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function heroDraw(t) {
  let done = 0, left = 0; const per = [0, 0, 0, 0], rowH = fw < 520 ? 31 : 36;
  tks.forEach((el, i) => { const k = TK[i], q = Math.min(1, Math.max(0, (K - k.d) / .38)), e = ease(q), fl = 1 - e;
    const wob = Math.sin(t / 900 + k.ph) * 6 * fl, wob2 = Math.cos(t / 1100 + k.ph) * 5 * fl;
    const x0 = k.cx * (fw - el._w), y0 = 34 + k.cy * (fh - 70), x1 = k.li * (cw + 8), y1 = 30 + k.ti * rowH;
    el.style.transform = `translate(${(x0 + (x1 - x0) * e + wob).toFixed(1)}px,${(y0 + (y1 - y0) * e + wob2).toFixed(1)}px) rotate(${(k.cr * fl).toFixed(1)}deg)`;
    const isDone = q > .92; if (isDone !== el._d) { el._d = isDone; el.classList.toggle('done', isDone); }
    if (isDone) { done++; per[k.li]++; } else left += k.min; });
  lanesEl.forEach((l, i) => { l.querySelector('b').textContent = per[i] + '/8'; l.style.setProperty('--lo', (.25 + .75 * Math.min(1, K * 1.6)).toFixed(2)); });
  $('#rq').textContent = TK.length - done; $('#rd').textContent = done; $('#rt').textContent = (left / 60).toFixed(1) + 'h';
}
const cal = $('#cal'), jaw = $('#jaw'), cals = $('#cals');
function calScale() { const w = cal.clientWidth; let s = ''; for (let k = 0; k <= 100; k++) { const x = k / 100 * w; s += `<i style="left:${x}px;height:${k % 10 ? (k % 5 ? 6 : 11) : 18}px"></i>`; if (k % 10 === 0) s += `<em style="left:${Math.min(w - 10, Math.max(10, x))}px">${k}</em>`; } cals.innerHTML = s; }
function setCal() { const w = cal.clientWidth - jaw.offsetWidth; jaw.style.setProperty('--jx', (K * w) + 'px'); jaw.setAttribute('aria-valuenow', Math.round(K * 100)); $('#cpct').textContent = Math.round(K * 100) + '% automated'; }
const fromX = x => { const r = cal.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left - jaw.offsetWidth / 2) / (r.width - jaw.offsetWidth))); };
cal.addEventListener('pointerdown', e => { drag = true; auto = false; cal.classList.add('drag'); cal.setPointerCapture(e.pointerId); KT = fromX(e.clientX); });
cal.addEventListener('pointermove', e => { if (drag) KT = fromX(e.clientX); });
cal.addEventListener('pointerup', () => { drag = false; cal.classList.remove('drag'); });
jaw.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { auto = false; KT = Math.min(1, KT + .05); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { auto = false; KT = Math.max(0, KT - .05); } });
new IntersectionObserver(es => heroVis = es[0].isIntersecting).observe($('#hero'));
function heroLoop(t) {
  if (heroVis) {
    if (auto) { const s = (t - t0) / 1000; if (s < 1.6) KT = 0; else if (s < 6.4) KT = (s - 1.6) / 4.8; else if (s < 10) KT = 1; else if (s < 13) KT = 1 - (s - 10) / 3 * .7; else { t0 = t - 1600 - 4.8 * .3 * 1000; } }
    K += (KT - K) * .08; setCal(); heroDraw(t);
  }
  requestAnimationFrame(heroLoop);
}

/* ---------- typed reveal ---------- */
$$('.tw').forEach(t => { t.innerHTML = t.textContent.split('').map(c => `<span class="ch">${c === ' ' ? ' ' : c}</span>`).join(''); });

/* ---------- 02 manual vs automated ---------- */
$('#swg').innerHTML = D.areas.map((a, i) => { const m = D.manual[a.t] || []; return `<div class="swc" data-n="${m.length}">
  <div class="top">${ico(a.ic)}<button class="sw" aria-label="Toggle manual or automated"><span>Manual</span><span>Auto</span></button></div>
  <span class="mono">${a.t}</span>
  <div class="steps2">${m.map((s, j) => `<div class="s2"><span>${n2(j)} ${s}</span><i>${3 + (j * 7) % 9} min</i></div>`).join('')}<div class="s2 au"><span>✔ Handled by VERNIER</span><i>0 min</i></div></div>
  <div class="tm"><b>${m.reduce((t, _, j) => t + 3 + (j * 7) % 9, 0)} min</b><p>${a.d}</p></div></div>`; }).join('');
$$('.swc').forEach(c => { const b = c.querySelector('.tm b'), man = c.querySelector('.tm b').textContent; c.querySelector('.sw').addEventListener('click', () => { const on = c.classList.toggle('auto'); b.textContent = on ? '0 min' : man; }); });
let swAuto = false;
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting && !swAuto) { swAuto = true; $$('.swc').forEach((c, i) => setTimeout(() => c.querySelector('.sw').click(), 900 + i * 500)); o.disconnect(); } }), { threshold: .35 }).observe($('#swg'));

/* ---------- 03 pinned pipeline ---------- */
const NODES = [['Trigger', 'Form or email', 4, 8], ['AI step', 'Read & extract', 36, 8], ['Logic', 'Score & decide', 36, 44], ['Core', 'VERNIER', 68, 26, 1], ['Action', 'Update CRM', 68, 64], ['Action', 'Notify team', 36, 78]];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]];
const pipe = $('#pipe'), pw = $('#pwire');
pipe.insertAdjacentHTML('beforeend', NODES.map((n, i) => `<div class="node${n[4] ? ' core2' : ''}" style="left:${n[2]}%;top:${n[3]}%"><i></i>${n[0]}<b>${n[1]}</b></div>`).join(''));
const nodes = $$('.node'), LOG = ['trigger armed', 'model connected', 'rules compiled', 'core online', 'crm sync ok', 'alerts ok'];
function layoutPipe() { const r = pipe.getBoundingClientRect(); pw.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
  const c = nodes.map(n => { const b = n.getBoundingClientRect(); return [b.left - r.left, b.top - r.top, b.width, b.height]; });
  pw.innerHTML = EDGES.map(([a, b]) => { const A = c[a], B = c[b]; const x1 = A[0] + A[2], y1 = A[1] + A[3] / 2, x2 = B[0], y2 = B[1] + B[3] / 2;
    const d = x2 > x1 + 10 ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1},${(x1 + x2) / 2} ${y2},${x2} ${y2}` : `M${A[0] + A[2] / 2} ${A[1] + A[3]} L${B[0] + B[2] / 2} ${B[1]}`; return `<path d="${d}"/>`; }).join('');
  $$('#pwire path').forEach(p => p.style.setProperty('--l', p.getTotalLength())); }
$('#pstep').innerHTML = D.steps.map((s, i) => `<div><b>.${n2(i)} ${s.k}</b>${s.t}<p>${s.d}</p></div>`).join('');
const psteps = $$('#pstep div'), plog = $('#plog');
let plogN = 0;
function pipeFx(p) {
  const k = Math.floor(p * 7.2); nodes.forEach((n, i) => n.classList.toggle('on', i < k)); $$('#pwire path').forEach((e, i) => e.classList.toggle('on', EDGES[i][1] < k));
  psteps.forEach((s, i) => s.classList.toggle('on', p >= i / 4 + .02));
  const want = Math.min(LOG.length, k); if (want !== plogN) { plogN = want; plog.innerHTML = LOG.slice(0, want).slice(-4).map(l => `<span>› ${l} <b>✔</b></span>`).join(''); }
}

/* ---------- 04 vernier scales + roi ---------- */
$('#scales').innerHTML = D.results.map(r => `<div class="vs" data-n="${r.n}" data-max="${r.max}"><div class="lbl"><b>${r.v}</b><span class="mono">${r.l}</span><p>${r.d}</p></div>
  <div class="ruler"><div class="main"></div><div class="jaw">${Array.from({ length: 11 }, (_, k) => `<i style="left:${k * 9}%"></i>`).join('')}<span>${r.v}</span></div></div></div>`).join('');
function rulers() { $$('.vs').forEach(v => { const m = v.querySelector('.main'), w = m.clientWidth, mx = +v.dataset.max; let h = '';
  for (let k = 0; k <= 50; k++) { const x = k / 50 * w; h += `<i style="left:${x}px;height:${k % 10 ? (k % 5 ? 8 : 14) : 22}px"></i>`; if (k % 10 === 0) h += `<em style="left:${x}px">${Math.round(mx * k / 50)}</em>`; }
  m.innerHTML = h; v.dataset.w = w; if (v.classList.contains('in')) setJaw(v); }); }
const setJaw = v => v.querySelector('.jaw').style.setProperty('--x', (+v.dataset.n / +v.dataset.max * (+v.dataset.w)) + 'px');
const vio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); setJaw(e.target); vio.unobserve(e.target); } }), { threshold: .5 });
$$('.vs').forEach(v => vio.observe(v));
const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
function roi() { const h = +$('#ih').value, c = +$('#ic').value, p = +$('#ip').value / 100;
  $('#rh').textContent = h; $('#rc').textContent = '$' + c; $('#rp').textContent = Math.round(p * 100) + '%';
  const wk = h * p, yr = wk * 50; $('#oh').textContent = (Math.round(wk * 10) / 10).toString(); $('#oy').textContent = Math.round(yr).toLocaleString('en-US'); $('#ov').textContent = fmt(yr * c); }
$$('#roi input').forEach(i => i.addEventListener('input', roi)); roi();


/* ---------- 05 case files ---------- */
const C = D.cases; let ci = -1;
$('#files').innerHTML = `<div class="ftabs" id="ftabs">${C.map((c, i) => `<button data-i="${i}">File ${n2(i)} · ${c.n}</button>`).join('')}</div><div class="cfb" id="fbody"><span class="clip"></span><div class="fimg"><img id="fimg" alt=""></div><div class="ftx"><span class="mono fno" id="fno"></span><h3 id="fh"></h3><p id="fp"></p><div class="stamps" id="fst"></div></div></div>`;
const fb = $('#fbody');
function showFile(i) { if (i === ci) return; ci = i; const c = C[i]; $$('#ftabs button').forEach((b, j) => b.classList.toggle('on', j === i)); fb.classList.add('sw'); fb.classList.remove('in');
  setTimeout(() => { $('#fimg').src = `img/${c.img}.png`; $('#fimg').alt = c.n; $('#fno').textContent = `Case file ${n2(i)} / ${n2(C.length - 1)}`; $('#fh').textContent = c.n; $('#fp').textContent = c.d;
    $('#fst').innerHTML = c.m.map((m, j) => `<span class="stamp" style="--r:${[-4, 3, -2][j]}deg;transition-delay:${.15 + j * .15}s">${m[0]}<b>${m[1]}</b></span>`).join('');
    fb.classList.remove('sw'); requestAnimationFrame(() => requestAnimationFrame(() => fb.classList.add('in'))); }, 280); }
$$('#ftabs button').forEach(b => b.addEventListener('click', () => showFile(+b.dataset.i))); showFile(0);

/* ---------- 06 switchboard ---------- */
const IN = D.industries; let ii = 0;
$('#ilist').innerHTML = IN.map((d, i) => `<button data-i="${i}"><span>${d.t}</span><i></i></button>`).join('');
const board = $('#board'), bw = $('#bwire'), bnodes = $('#bnodes');
function showInd(i) { ii = i; const d = IN[i]; $$('#ilist button').forEach((b, j) => b.classList.toggle('on', j === i)); $('#bico').innerHTML = sv(d.ic); $('#bname').textContent = d.t;
  bnodes.innerHTML = d.l.map(x => `<div class="bn">${x}</div>`).join(''); const bn = $$('.bn'); bn.forEach((n, j) => setTimeout(() => n.classList.add('on'), 60 + j * 90)); setTimeout(wireBoard, 20); }
let bpaths = [];
function wireBoard() { const r = board.getBoundingClientRect(), s = $('.bsrc .ib').getBoundingClientRect(), co = $('.bcore').getBoundingClientRect();
  bw.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); const sx = s.right - r.left, sy = s.top - r.top + s.height / 2, cx = co.left - r.left, cy = co.top - r.top + co.height / 2;
  bw.innerHTML = $$('.bn').map(n => { const b = n.getBoundingClientRect(), x1 = b.left - r.left, y = b.top - r.top + b.height / 2, x2 = b.right - r.left;
    return `<path d="M${sx} ${sy} C${(sx + x1) / 2} ${sy},${(sx + x1) / 2} ${y},${x1} ${y}"/>` + (co.width ? `<path d="M${x2} ${y} C${(x2 + cx) / 2} ${y},${(x2 + cx) / 2} ${cy},${cx} ${cy}"/>` : ''); }).join('') + '<g id="bpk"></g>';
  bpaths = $$('#bwire path'); }
$$('#ilist button').forEach(b => b.addEventListener('click', () => showInd(+b.dataset.i)));
let bVis = false; new IntersectionObserver(es => bVis = es[0].isIntersecting).observe(board);
setInterval(() => { if (!bVis || !bpaths.length) return; const step = bpaths.length > 4 ? 2 : 1, k = Math.floor(Math.random() * (bpaths.length / step)) * step, p1 = bpaths[k], p2 = bpaths[k + 1], bn = $$('.bn')[k / step | 0];
  const run = (p, cb) => { const L = p.getTotalLength(), c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 3.5); $('#bpk').appendChild(c); p.classList.add('on'); const t0 = performance.now();
    const f = t => { const q = Math.min(1, (t - t0) / 700), pt = p.getPointAtLength(L * q); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); if (q < 1) requestAnimationFrame(f); else { c.remove(); p.classList.remove('on'); cb && cb(); } }; requestAnimationFrame(f); };
  run(p1, () => { bn && bn.classList.add('hot'); setTimeout(() => bn && bn.classList.remove('hot'), 500); p2 && run(p2); }); }, 900);
showInd(0);

/* ---------- 07 stack builder ---------- */
const T = D.tools, picked = new Set(), ORDER = ['Forms', 'Email', 'Docs', 'Calendar', 'CRM', 'Sheets', 'Payments', 'Chat'];
const SRC = { Forms: 'new form entries', Email: 'incoming emails', Docs: 'new documents', Calendar: 'booked meetings', CRM: 'new CRM records', Sheets: 'new sheet rows', Payments: 'new payments', Chat: 'chat requests' };
const ACT = { Forms: 'pre-filled forms', Email: 'drafted email replies', Docs: 'generated docs', Calendar: 'meetings booked', CRM: 'records logged in CRM', Sheets: 'rows synced to Sheets', Payments: 'invoices sent', Chat: 'the team pinged in Chat' };
$('#tools').innerHTML = T.map(t => `<button class="tb" data-t="${t}"><i>${sv(t)}</i>${t}</button>`).join('');
function plan() { const p = ORDER.filter(t => picked.has(t)), ch = $('#chips');
  ch.innerHTML = p.length ? p.map(t => `<span class="chip">${t}</span>`).join('') + '<span class="chip c">+ VERNIER</span>' : '<span class="mono ph">Nothing picked yet</span>';
  let s = 'Pick a few tools and we’ll sketch how VERNIER connects them.';
  if (p.length === 1) s = `We’ll plug into <em>${p[0]}</em> and take its repetitive work off your plate.`;
  if (p.length > 1) { const src = p[0], rest = p.slice(1); s = `${SRC[src][0].toUpperCase() + SRC[src].slice(1)} → read by AI → ${rest.map(t => `<em>${ACT[t]}</em>`).join(' → ')}. One flow, ${p.length} tools, zero copy and paste.`; }
  $('#plan').innerHTML = s; }
$$('.tb').forEach(b => b.addEventListener('click', () => { const t = b.dataset.t; picked.has(t) ? picked.delete(t) : picked.add(t); b.classList.toggle('on', picked.has(t)); plan(); }));
['Forms', 'CRM', 'Chat'].forEach(t => { picked.add(t); $(`.tb[data-t="${t}"]`).classList.add('on'); }); plan();

/* ---------- 08 principles on a ruler ---------- */
$('#rules').innerHTML = D.why.map((w, i) => `<div class="rl rv"><span class="no">.${n2(i)}</span><h3>${w.t}</h3><p>${w.d}</p></div>`).join('');

/* ---------- 09 chat ---------- */
const Q = D.quotes, cb = $('#cbody');
function chatRun() { let t = 0; cb.innerHTML = '';
  Q.forEach((q, i) => { setTimeout(() => { cb.insertAdjacentHTML('beforeend', `<div class="msg ty"><img src="img/${q.img}.png" alt=""><div><div class="mh"><b>${q.n}</b>${q.r}</div><div class="typing"><i></i><i></i><i></i></div></div></div>`); }, t);
    t += 1100; setTimeout(() => { const m = cb.querySelector('.msg.ty'); if (m) { m.classList.remove('ty'); m.querySelector('.typing').outerHTML = `<p>${q.q}</p>`; } }, t); t += 900; });
  setTimeout(() => cb.insertAdjacentHTML('beforeend', `<div class="msg me"><div class="mb"><div class="mh"><b>VERNIER</b>auto-reply</div><p>Thank you. Logged, tagged and shared with the team ✔</p></div><span class="mav"><svg><use href="#mk"/></svg></span></div>`), t + 400); }
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { chatRun(); o.disconnect(); } }), { threshold: .3 }).observe($('#chat'));

/* ---------- 10 pricing configurator ---------- */
let per = 'm';
$('#pscale').innerHTML = D.plans.map((p, i) => `<span>${p.tag} · ${i ? (D.plans[i - 1].upto + 1) + (p.upto > 50 ? '+' : '–' + p.upto) : '1'} workflow${i ? 's' : ''}</span>`).join('');
function price() { const w = +$('#wf').value, i = D.plans.findIndex(p => w <= p.upto), p = D.plans[i];
  $('#wv').textContent = w; $('#ptag').textContent = p.tag + (p.pop ? ' · popular' : ''); $('#pprice').textContent = '$' + (per === 'm' ? p.m : p.a).toLocaleString('en-US');
  $('#punit').textContent = '/month' + (per === 'a' ? ', billed yearly' : ''); $('#pwho').textContent = p.who;
  if ($('#pfeat').dataset.i != i) { $('#pfeat').dataset.i = i; $('#pfeat').innerHTML = p.f.map((f, j) => `<li style="animation-delay:${j * .06}s">${f}</li>`).join(''); }
  $$('#pscale span').forEach((s, j) => s.classList.toggle('on', j === i)); }
$('#wf').addEventListener('input', price);
$$('#tog button').forEach(b => b.addEventListener('click', () => { per = b.dataset.p; $$('#tog button').forEach(x => x.classList.toggle('on', x === b)); price(); })); price();

/* ---------- 11 faq search ---------- */
const FQ = D.faq, fres = $('#fres'), fqs = $('#fqs');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function faq() { const q = fqs.value.trim().toLowerCase(), words = q.split(/\s+/).filter(w => w.length > 1);
  const list = FQ.filter(f => !words.length || words.every(w => (f.q + ' ' + f.a).toLowerCase().includes(w)));
  const hl = s => words.length ? s.replace(new RegExp(`(${words.map(esc).join('|')})`, 'gi'), '<mark>$1</mark>') : s;
  fres.innerHTML = list.map(f => `<div class="fr2"><h4><span>${hl(f.q)}</span><i>›</i></h4><div class="fa"><p>${hl(f.a)}</p></div></div>`).join('');
  $('.cmdk').classList.toggle('empty', !list.length);
  $$('.fr2').forEach((r, i) => { r.addEventListener('click', () => { const on = !r.classList.contains('op'); r.classList.toggle('op', on); const a = r.querySelector('.fa'); a.style.height = on ? a.scrollHeight + 'px' : '0px'; }); if (words.length && i === 0) r.click(); }); }
fqs.addEventListener('input', faq); faq();
addEventListener('keydown', e => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); fqs.focus(); } });

/* ---------- contacts + menu ---------- */
const cm = $('#cmail'); cm.textContent = D.email; cm.href = 'mailto:' + D.email; $('#cphone').textContent = D.phone;
$('#burger').addEventListener('click', () => $('#hd').classList.toggle('open'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
$$('.rv').forEach(x => io.observe(x));

/* ---------- smooth scroll + scroll fx ---------- */
if (window.Lenis && !matchMedia('(prefers-reduced-motion:reduce)').matches) { lenis = new Lenis({ lerp: .09, smoothWheel: true }); const f = t => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); $('#hd').classList.remove('open'); const h = a.getAttribute('href'), el = h === '#top' ? 0 : $(h); lenis ? lenis.scrollTo(el, { offset: -20 }) : (el ? el.scrollIntoView({ behavior: 'smooth' }) : scrollTo({ top: 0, behavior: 'smooth' })); });
const tws = $$('.tw'), darks = $$('.dark'), hd = $('#hd'), pin = $('#process');
function fx() {
  const vh = innerHeight;
  hd.classList.toggle('inv', darks.some(d => { const r = d.getBoundingClientRect(); return r.top < 50 && r.bottom > 50; }));
  tws.forEach(t => { const r = t.getBoundingClientRect(), k = Math.min(1, Math.max(0, (vh * .9 - r.top) / (vh * .35))), ch = t.children, n = Math.round(k * ch.length); for (let i = 0; i < ch.length; i++) ch[i].classList.toggle('on', i < n); });
  const r = pin.getBoundingClientRect(), pinned = pin.offsetHeight > vh * 1.5;
  const p = pinned ? Math.min(1, Math.max(0, -r.top / (r.height - vh))) : Math.min(1, Math.max(0, (vh * .8 - r.top) / (r.height * .8)));
  pipeFx(p);
}
lenis && lenis.on('scroll', fx); addEventListener('scroll', fx, { passive: true });
addEventListener('resize', () => { drawDots(); heroLayout(); layoutPipe(); rulers(); wireBoard(); fx(); });
const boot = () => { drawDots(); heroLayout(); layoutPipe(); rulers(); wireBoard(); fx(); };
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { boot(); requestAnimationFrame(heroLoop); });
})();

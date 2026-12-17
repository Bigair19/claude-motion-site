(() => {
const D = window.SV, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = n => Math.round(n).toLocaleString('en-US');

/* ---------- 5x7 dot-matrix glyphs ---------- */
const G = {
 '0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],
 '2':['01110','10001','00001','00010','00100','01000','11111'],'3':['11110','00001','00001','01110','00001','00001','11110'],
 '4':['00010','00110','01010','10010','11111','00010','00010'],'5':['11111','10000','11110','00001','00001','10001','01110'],
 '6':['00110','01000','10000','11110','10001','10001','01110'],'7':['11111','00001','00010','00100','01000','01000','01000'],
 '8':['01110','10001','10001','01110','10001','10001','01110'],'9':['01110','10001','10001','01111','00001','00010','01100'],
 ',':['00000','00000','00000','00000','00000','00100','01000'],'.':['00000','00000','00000','00000','00000','00000','00100'],
 ':':['00000','00100','00000','00000','00000','00100','00000'],'%':['11001','11010','00010','00100','01000','01011','10011'],
 '$':['00100','01111','10100','01110','00101','11110','00100'],'/':['00001','00010','00010','00100','01000','01000','10000'],
 'y':['00000','00000','10001','10001','01111','00001','01110'],' ':['000','000','000','000','000','000','000'],
 'S':['01111','10000','10000','01110','00001','00001','11110'],'I':['11111','00100','00100','00100','00100','00100','11111'],
 'E':['11111','10000','10000','11110','10000','10000','11111'],'V':['10001','10001','10001','10001','01010','01010','00100']
};
function pixSVG(t) {
  let x = 0, r = '';
  for (const ch of String(t)) {
    const g = G[ch] || G[' '];
    g.forEach((row, y) => [...row].forEach((c, i) => { if (c === '1') r += `<rect x="${x + i}" y="${y}" width=".82" height=".82"/>`; }));
    x += g[0].length + 1;
  }
  return `<svg viewBox="0 0 ${Math.max(1, x - 1)} 7" style="aspect-ratio:${Math.max(1, x - 1)}/7">${r}</svg>`;
}
function pix(el, t) { if (!el) return; if (el._t === t) return; el._t = t; el.innerHTML = pixSVG(t); el.setAttribute('aria-label', t); }
$$('.pxn').forEach(e => pix(e, e.textContent.trim()));

/* ---------- smooth scroll ---------- */
let lenis = null;
if (window.Lenis && !RM) {
  lenis = new Lenis({ lerp: .085, smoothWheel: true, syncTouch: true, syncTouchLerp: .08 });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return;
  e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -10, duration: 1.3 }) : t.scrollIntoView({ behavior: 'smooth' });
}));
const inView = (el, cb, th = .25) => { const io = new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting, e)), { threshold: th }); io.observe(el); };

/* ---------- HERO: the sieve ---------- */
(() => {
  const cv = $('#rain'), cx = cv.getContext('2d'), hero = $('#hero'), card = $('#hcard');
  let W, H, dpr, meshY, x0, ps = [], caught = [], mouse = { x: -999, y: -999 }, live = true;
  let screened = 0, fell = 0, hits = 0, last = 0, cardAt = null, ai = 0;
  const esc = D.alerts.filter(a => a.agent === 'escalate');
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const m = W < 700; x0 = m ? 0 : W * .42; meshY = m ? H * .7 : H * .56;
    caught = caught.filter(c => c.x > x0);
  }
  size(); addEventListener('resize', size);
  const GAP = 12;
  function spawn() {
    const sig = Math.random() < .022;
    ps.push({ x: x0 + 20 + Math.random() * (W - x0 - 40), y: -10, vy: 1.4 + Math.random() * 1.6, sig, r: sig ? 3.2 : 1.8 + Math.random() * .8, a: 1 });
  }
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  hero.addEventListener('pointerleave', () => mouse.x = -999);
  inView(hero, v => live = v, 0);
  function showCard(c) {
    const a = esc[ai++ % esc.length];
    $('#hcn').textContent = a.who; $('#hcp').textContent = a.what.split(' ').slice(0, 3).join(' ');
    pix($('#hcs'), String(70 + Math.floor(Math.random() * 28)));
    const cw = 250, left = clamp(c.x + 20, x0, W - cw - 16), top = clamp(meshY - 220, 90, H - 260);
    card.style.left = left + 'px'; card.style.top = top + 'px'; card.classList.add('on'); cardAt = c;
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (!live) return;
    const n = RM ? 0 : (W < 700 ? 2 : 4);
    for (let i = 0; i < n; i++) spawn();
    cx.clearRect(0, 0, W, H);
    // mesh
    cx.fillStyle = 'rgba(21,21,21,.55)';
    for (let x = x0 + 6; x < W; x += GAP) { cx.fillRect(x, meshY, 6, 2); }
    cx.fillStyle = 'rgba(21,21,21,.16)';
    for (let x = x0 + 6; x < W; x += GAP) for (let k = 1; k < 4; k++) cx.fillRect(x + 2, meshY + k * 7, 2, 2);
    // particles
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 9000) { const f = (9000 - d2) / 9000; p.x += dx / Math.sqrt(d2 + 1) * f * 3; }
      p.y += p.vy; p.vy += .03;
      if (p.sig && p.y >= meshY - p.r) {
        ps.splice(i, 1); screened++; hits++;
        const c = { x: p.x, y: meshY - 5, t0: t }; caught.push(c); if (caught.length > 7) caught.shift();
        if (t - last > 2600) { last = t; showCard(c); }
        continue;
      }
      if (p.y > meshY && !p.done) { p.done = 1; screened++; fell++; }
      if (p.y > meshY) p.a -= .02;
      if (p.y > H + 10 || p.a <= 0) { ps.splice(i, 1); continue; }
      cx.globalAlpha = p.a; cx.fillStyle = p.sig ? '#f05a1e' : (p.y > meshY ? '#a8a49d' : '#3a3936');
      const s = p.r * 1.6; cx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    cx.globalAlpha = 1;
    caught.forEach(c => {
      const k = ((t - c.t0) / 1400) % 1;
      cx.strokeStyle = `rgba(240,90,30,${.6 * (1 - k)})`; cx.lineWidth = 1.2;
      cx.setLineDash([2, 3]); cx.beginPath(); cx.arc(c.x, c.y, 8 + k * 26, 0, 6.283); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#f05a1e'; cx.fillRect(c.x - 4, c.y - 4, 8, 8);
    });
    if (cardAt && caught.includes(cardAt)) {
      const b = card.getBoundingClientRect(), hb = hero.getBoundingClientRect();
      const ax = b.left - hb.left + (b.left - hb.left > cardAt.x ? 0 : b.width), ay = b.top - hb.top + b.height;
      cx.strokeStyle = 'rgba(21,21,21,.5)'; cx.setLineDash([3, 3]); cx.beginPath(); cx.moveTo(cardAt.x, cardAt.y); cx.lineTo(ax, ay); cx.stroke(); cx.setLineDash([]);
    } else card.classList.remove('on');
    if (t % 6 < 1 || true) { pix($('#ms'), fmt(screened)); pix($('#mf'), fmt(fell)); pix($('#mc'), fmt(hits)); }
  }
  requestAnimationFrame(tick);
})();

/* ---------- STATEMENT ---------- */
(() => {
  const el = $('#stmt');
  el.innerHTML = D.statement.map(([w, k]) => `<span class="w${k === 1 ? ' s' : k === 2 ? ' n' : ''}">${w}</span>`).join(' ');
  const ws = $$('.w', el);
  const upd = () => {
    const b = el.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh * .85 - b.top) / (b.height + vh * .45), 0, 1);
    const n = Math.round(p * ws.length * 1.08);
    ws.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  addEventListener('scroll', upd, { passive: true }); upd();
})();

/* ---------- 01 TRIAGE ---------- */
(() => {
  const deck = $('#deck'), TOTAL = 2940, ESC = 37;
  let idx = 0, worked = 0, agreed = 0, left = TOTAL, running = false;
  const pgc = $('#pgc'), pge = $('#pge');
  function cardHTML(a) {
    return `<div class="t"><span class="mono">${a.id}</span><span class="mono">Rule hit</span></div><h3>${a.who}</h3>
      <div class="row mono"><span>Pattern</span><b>${a.what}</b></div><div class="row mono"><span>Amount</span><b>${a.amt}</b></div>
      <div class="hint mono">Drag ← clear · escalate →</div><i class="stampx sc">Cleared</i><i class="stampx se">Escalated</i>`;
  }
  function build() {
    deck.innerHTML = '';
    for (let k = 2; k >= 0; k--) {
      const a = D.alerts[(idx + k) % D.alerts.length], c = document.createElement('div');
      c.className = 'al'; c.innerHTML = cardHTML(a); c.dataset.k = k;
      c.style.transform = `translateY(${k * 14}px) scale(${1 - k * .04})`; c.style.zIndex = 10 - k; c.style.opacity = k > 1 ? .6 : 1;
      deck.appendChild(c);
    }
    bind(deck.lastElementChild);
  }
  function addSq(g, n) { for (let i = 0; i < n; i++) { const s = document.createElement('i'); g.appendChild(s); } }
  function decide(dir) {
    if (running) return;
    const top = deck.lastElementChild, a = D.alerts[idx % D.alerts.length], call = dir > 0 ? 'escalate' : 'clear';
    worked++; left--; const ok = call === a.agent; if (ok) agreed++;
    const v = $('#verdict'); v.className = 'verdict mono ' + (ok ? 'ok' : 'no');
    v.textContent = (ok ? 'Same call as the agent. ' : 'The agent disagreed. ') + a.why;
    $(dir > 0 ? '.se' : '.sc', top).style.opacity = 1;
    top.style.transform = `translateX(${dir * 140}%) rotate(${dir * 18}deg)`; top.style.opacity = 0;
    addSq(dir > 0 ? pge : pgc, 1);
    pix($('#tw'), fmt(worked)); pix($('#ta'), fmt(agreed)); pix($('#tl'), fmt(left));
    idx++; setTimeout(build, 380);
  }
  function bind(c) {
    let sx = 0, dx = 0, on = false;
    c.addEventListener('pointerdown', e => { on = true; sx = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
    c.addEventListener('pointermove', e => {
      if (!on) return; dx = e.clientX - sx; c.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
      $('.se', c).style.opacity = clamp(dx / 120, 0, 1); $('.sc', c).style.opacity = clamp(-dx / 120, 0, 1);
    });
    const end = () => { if (!on) return; on = false; c.style.transition = ''; if (Math.abs(dx) > 90) decide(Math.sign(dx)); else { c.style.transform = ''; $$('.stampx', c).forEach(s => s.style.opacity = 0); } };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  }
  $('#bclear').onclick = () => decide(-1); $('#besc').onclick = () => decide(1);
  addEventListener('keydown', e => {
    const b = $('#triage').getBoundingClientRect(); if (b.top > innerHeight * .5 || b.bottom < innerHeight * .5) return;
    if (e.key === 'ArrowLeft') decide(-1); if (e.key === 'ArrowRight') decide(1);
  });
  $('#brun').onclick = () => {
    if (running) return; running = true; $('#brun').lastChild.textContent = 'Agents running…';
    const startL = left, escNow = pge.children.length, clrNow = pgc.children.length;
    const tE = Math.max(escNow, Math.round(ESC / 2)), tC = Math.max(clrNow, 120);
    const t0 = performance.now(), dur = 2600;
    deck.querySelectorAll('.al').forEach((c, i) => { c.style.transition = 'transform .6s var(--e), opacity .4s'; c.style.transform = `translateY(-30px) scale(.9)`; c.style.opacity = 0; });
    (function step(t) {
      const p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      left = Math.round(startL * (1 - e)); pix($('#tl'), fmt(left));
      while (pge.children.length < escNow + (tE - escNow) * e) addSq(pge, 1);
      while (pgc.children.length < clrNow + (tC - clrNow) * e) addSq(pgc, 1);
      if (p < 1) requestAnimationFrame(step);
      else {
        const v = $('#verdict'); v.className = 'verdict mono ok';
        v.textContent = `Queue cleared. 37 cases escalated with evidence attached. Each square ≈ 20 alerts.`;
        deck.innerHTML = `<div class="al" style="justify-content:center;align-items:flex-start;cursor:default"><span class="mono" style="color:#888">Queue · 06:00</span><h3>37 cases are ready for review.</h3><span class="mono" style="color:#888">2,903 cleared, every one logged.</span></div>`;
        $('#brun').lastChild.textContent = 'Reset the queue';
        $('#brun').onclick = () => location.reload();
      }
    })(t0);
  };
  build();
})();

/* ---------- 02 EVIDENCE BOARD ---------- */
(() => {
  const pins = $('#pins'), nar = $('#nar'), svg = $('#strings'), eb = $('#eb');
  pins.innerHTML = D.evidence.map((e, i) => `<div class="pin" data-k="${e.k}" style="--r:${[-1.6, 1.2, -.8, 1.8, -1.2][i]}deg"><span class="k mono">${e.k}</span><b>${e.t}</b><span class="mono">${e.s}</span></div>`).join('');
  nar.innerHTML = D.narrative.map(([t, k]) => k ? `<span class="s" data-k="${k}">${t}<sup>${k}</sup></span>` : `<span>${t}</span>`).join('');
  let cur = null, auto = null, autoI = 0;
  function draw(k) {
    cur = k; svg.innerHTML = ''; $$('.pin').forEach(p => p.classList.toggle('on', p.dataset.k === k)); $$('.nar .s').forEach(s => s.classList.toggle('on', s.dataset.k === k));
    if (!k) return;
    const eb_ = eb.getBoundingClientRect(), p = $(`.pin[data-k="${k}"]`).getBoundingClientRect(), s = $(`.nar .s[data-k="${k}"] sup`).getBoundingClientRect();
    const m = innerWidth <= 1000;
    const x1 = m ? p.left - eb_.left + 19 : p.right - eb_.left - 6, y1 = m ? p.bottom - eb_.top - 6 : p.top - eb_.top + 19;
    const x2 = s.left - eb_.left + s.width / 2, y2 = s.top - eb_.top + s.height / 2;
    const sag = Math.abs(x2 - x1) * .18 + 40;
    const d = `M${x1},${y1} C${x1 + (m ? 0 : 60)},${y1 + sag} ${x2 - (m ? 0 : 60)},${y2 + sag} ${x2},${y2}`;
    svg.setAttribute('viewBox', `0 0 ${eb_.width} ${eb_.height}`);
    svg.innerHTML = `<path d="${d}"/><circle cx="${x1}" cy="${y1}" r="3"/><circle cx="${x2}" cy="${y2}" r="3"/>`;
    const path = $('path', svg), L = path.getTotalLength(); path.style.setProperty('--l', L);
    requestAnimationFrame(() => requestAnimationFrame(() => path.classList.add('on')));
  }
  const keys = D.evidence.map(e => e.k);
  $$('.nar .s, .pin').forEach(el => {
    el.addEventListener('pointerenter', () => { clearInterval(auto); auto = null; draw(el.dataset.k); });
    el.addEventListener('click', () => { clearInterval(auto); auto = null; draw(el.dataset.k); });
  });
  inView(eb, v => {
    if (v && !auto && !cur) { auto = setInterval(() => draw(keys[autoI++ % keys.length]), 1800); draw(keys[autoI++]); }
    if (!v && auto) { clearInterval(auto); auto = null; cur = null; draw(null); }
  }, .35);
  addEventListener('resize', () => cur && draw(cur));
  $('#sign').onclick = e => { const b = e.currentTarget; b.classList.toggle('done'); b.textContent = b.classList.contains('done') ? 'Signed · filed 06:12' : 'Approve & file · analyst only'; };
})();

/* ---------- 03 NIGHT SHIFT ---------- */
(() => {
  const g = $('#gantt'), now = $('#now');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const lanes = D.agents.map((a, li) => {
    const bl = []; let x = rnd() * .04;
    while (x < .97) { const w = .01 + rnd() * (li === 4 ? .05 : .025); if (x + w > 1) break; bl.push([x, w, rnd() < .1]); x += w + .004 + rnd() * (li === 4 ? .08 : .03); }
    return bl;
  });
  g.insertAdjacentHTML('afterbegin', D.agents.map((a, i) => `<div class="ln"><div class="n"><b>${a.n}</b><span>${a.d}</span></div><div class="lane">${lanes[i].map(([x, w, h]) => `<i style="left:${x * 100}%;width:${w * 100}%" data-x="${x}" class="${h ? 'h' : ''}"></i>`).join('')}</div></div>`).join(''));
  $('#gx').innerHTML = ['00:00', '02:00', '04:00', '06:00', '08:00'].map(t => `<span>${t}</span>`).join('');
  const bars = $$('.lane i', g);
  const upd = () => {
    const b = g.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh * .8 - b.top) / (b.height + vh * .3), 0, 1);
    const lane = $('.lane', g).getBoundingClientRect(), gl = lane.left - b.left;
    now.style.left = (gl + p * lane.width) + 'px';
    const mins = Math.round(p * 480); $('#nowt').textContent = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
    bars.forEach(i => { const on = +i.dataset.x <= p; i.classList.toggle('on', on); i.classList.toggle('hot', on && i.classList.contains('h')); });
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
})();

/* ---------- 04 REPLAY ---------- */
(() => {
  const L = D.log, chain = $('#chain'), lt = $('#logt'), sc = $('#scrub');
  chain.innerHTML = L.map((r, i) => `<div class="blk"><span>#${String(i + 1).padStart(2, '0')}</span><span>0x${(0x9f3a + i * 0x2b13).toString(16).slice(0, 4)}</span></div>`).join('');
  lt.innerHTML = L.map(r => `<div class="lr"><span>${r[0]}</span><span class="a">${r[1]}</span><span class="w">${r[2]}</span><span class="r">${r[3]}</span></div>`).join('');
  const rows = $$('.lr', lt), blks = $$('.blk', chain);
  const secs = L.map(r => { const [h, m, s] = r[0].split(':').map(Number); return h * 3600 + m * 60 + s; });
  let p = 0;
  function set(v) {
    p = clamp(v, 0, 1); sc.style.setProperty('--p', p * 100 + '%');
    const n = Math.round(p * L.length);
    rows.forEach((r, i) => { r.classList.toggle('on', i < n); r.classList.toggle('cur', i === n - 1); });
    blks.forEach((b, i) => b.classList.toggle('on', i < n));
    pix($('#rs'), String(n));
    const el = n ? secs[n - 1] - secs[0] : 0; pix($('#re'), `${Math.floor(el / 60)}:${String(el % 60).padStart(2, '0')}`);
  }
  let drag = false, played = false;
  const at = e => { const b = $('.track', sc).getBoundingClientRect(); set((e.clientX - b.left) / b.width); };
  sc.addEventListener('pointerdown', e => { drag = true; played = true; sc.setPointerCapture(e.pointerId); at(e); });
  sc.addEventListener('pointermove', e => drag && at(e));
  sc.addEventListener('pointerup', () => drag = false);
  inView(sc, v => {
    if (!v || played) return; played = true; const t0 = performance.now();
    (function s(t) { if (drag) return; const q = clamp((t - t0) / 3600, 0, 1); set(q); if (q < 1) requestAnimationFrame(s); })(t0);
  }, .6);
  set(0);
})();

/* ---------- 05 STATS: dots assemble ---------- */
(() => {
  const g = $('#sgrid');
  g.innerHTML = D.stats.map(s => `<div class="sc"><canvas></canvas><span class="mono">${s.l}</span></div>`).join('');
  $$('.sc', g).forEach((c, i) => {
    const cv = $('canvas', c), cx = cv.getContext('2d'), txt = D.stats[i].v;
    let pts = [], t0 = null, W, H, cell;
    function layout() {
      const dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = H / 7; pts = []; let x = 0;
      for (const ch of txt) { const gl = G[ch] || G[' ']; gl.forEach((row, y) => [...row].forEach((v, k) => { if (v === '1') pts.push({ tx: (x + k) * cell, ty: y * cell, sx: Math.random() * W, sy: Math.random() * H * 1.6 - H * .3, d: Math.random() * .35 }); })); x += gl[0].length + 1; }
    }
    function draw(t) {
      const p = t0 === null ? 0 : (t - t0) / 1300; cx.clearRect(0, 0, W, H);
      let done = true;
      pts.forEach(q => {
        const k = clamp((p - q.d) / .65, 0, 1), e = 1 - Math.pow(1 - k, 4); if (k < 1) done = false;
        cx.fillStyle = k < 1 ? '#f05a1e' : '#151515'; cx.globalAlpha = t0 === null ? .12 : .25 + .75 * e;
        cx.fillRect(q.sx + (q.tx - q.sx) * e, q.sy + (q.ty - q.sy) * e, cell * .82, cell * .82);
      });
      cx.globalAlpha = 1; if (!done) requestAnimationFrame(draw);
    }
    layout(); draw(0);
    addEventListener('resize', () => { layout(); draw(performance.now() + 1e5); t0 = t0 === null ? null : -1e5; });
    inView(c, v => { if (v && t0 === null) { t0 = performance.now(); requestAnimationFrame(draw); } }, .4);
    c.addEventListener('pointerenter', () => { if (t0 !== null) { pts.forEach(q => { q.sx = Math.random() * W; q.sy = Math.random() * H; }); t0 = performance.now(); requestAnimationFrame(draw); } });
  });
})();

/* ---------- 06 SYSTEMS ---------- */
(() => {
  const S = D.systems, half = Math.ceil(S.length / 2), labs = ['reads', 'reads', 'reads', 'reads', 'writes', 'writes', 'writes', 'writes'];
  const mk = (arr, off) => arr.map((s, i) => `<div class="sy"><i></i><b>${s}</b><span class="mono">${labs[i + off]}</span></div>`).join('');
  $('#sysl').innerHTML = mk(S.slice(0, half), 0); $('#sysr').innerHTML = mk(S.slice(half), half);
  const w = $('.sysw'), svg = $('#pipes'), hub = $('.hub'), items = $$('.sy', w);
  let paths = [], pk = [], live = false;
  function layout() {
    const b = w.getBoundingClientRect(), h = hub.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    paths = items.map((it, i) => {
      const r = it.getBoundingClientRect(), left = i < half;
      const x1 = left ? r.right - b.left : r.left - b.left, y1 = r.top - b.top + r.height / 2;
      const x2 = left ? h.left - b.left : h.right - b.left, y2 = h.top - b.top + h.height / 2 + (i % half - 1.5) * 10;
      const mx = (x1 + x2) / 2; return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    });
    svg.innerHTML = paths.map(d => `<path d="${d}"/>`).join('') + '<g id="pk"></g>';
  }
  layout(); addEventListener('resize', layout);
  inView(w, v => live = v, .1);
  let lastSp = 0;
  (function tick(t) {
    requestAnimationFrame(tick); if (!live || innerWidth <= 700) return;
    if (t - lastSp > 260) { lastSp = t; const i = Math.floor(Math.random() * items.length); pk.push({ i, t0: t, rev: i >= half }); items[i].classList.add('hot'); setTimeout(() => items[i].classList.remove('hot'), 500); }
    const ps = $$('#pipes path'); const g = $('#pk'); if (!g) return;
    pk = pk.filter(p => t - p.t0 < 1400);
    g.innerHTML = pk.map(p => { const el = ps[p.i]; if (!el) return ''; const L = el.getTotalLength(); let q = (t - p.t0) / 1400; if (p.rev) q = 1 - q; const pt = el.getPointAtLength(q * L); return `<circle cx="${pt.x}" cy="${pt.y}" r="3"/>`; }).join('');
  })(0);
})();

/* ---------- 07 VOICES ---------- */
(() => {
  const Q = D.quotes, img = $('#vimg');
  img.innerHTML = Q.map((q, i) => `<img src="img/${q.img}.png" alt="" class="${i ? '' : 'on'}" loading="lazy">`).join('');
  let i = 0, timer;
  function show(n) {
    i = (n + Q.length) % Q.length; const q = Q[i];
    $$('img', img).forEach((m, k) => m.classList.toggle('on', k === i));
    const p = $('#vqq'); p.innerHTML = q.q.split(' ').map((w, k) => `<span style="opacity:0;transition:opacity .4s ${k * 22}ms">${w}</span>`).join(' ');
    requestAnimationFrame(() => requestAnimationFrame(() => $$('span', p).forEach(s => s.style.opacity = 1)));
    $('#vqn').textContent = q.n; $('#vqr').textContent = q.r; $('#vc').textContent = `0${i + 1} / 0${Q.length}`;
  }
  const go = d => { clearInterval(timer); show(i + d); timer = setInterval(() => show(i + 1), 7000); };
  $('#vp').onclick = () => go(-1); $('#vn').onclick = () => go(1);
  show(0); timer = setInterval(() => show(i + 1), 7000);
})();

/* ---------- 08 PRICING ---------- */
(() => {
  const r = $('#qr'), T = D.tiers;
  $('#qt').innerHTML = `<div><b>Growth</b>Up to 5,000 alerts</div><div><b>Scale</b>Up to 50,000 alerts</div><div><b>Enterprise</b>Beyond, custom terms</div>`;
  const tiers = $$('#qt div');
  function upd() {
    const v = +r.value, n = Math.round(500 * Math.pow(400, v / 100) / 100) * 100;
    r.style.setProperty('--f', v + '%'); pix($('#qv'), fmt(n));
    const ti = T.findIndex(t => n <= t.upto), t = T[ti];
    tiers.forEach((d, k) => d.classList.toggle('on', k === ti));
    $('#qn').textContent = t.name;
    if (t.per) { pix($('#qp'), '$' + fmt(Math.round((t.base + n * t.per) / 10) * 10)); $('#qu').textContent = '/ month, estimated'; }
    else { pix($('#qp'), '$' + fmt(0).replace('0', '') + 'Custom'.replace(/./g, '')); $('#qp').innerHTML = '<span style="font:400 1em/1 D;letter-spacing:-.04em">Let’s talk</span>'; $('#qp')._t = null; $('#qu').textContent = 'parallel run included'; }
  }
  r.addEventListener('input', upd); upd();
})();

/* ---------- FOOTER: dot-matrix wordmark ---------- */
(() => {
  const cv = $('#wm'), cx = cv.getContext('2d');
  let pts = [], W, H, cell, mouse = { x: -999, y: -999 }, live = false;
  function layout() {
    const dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const txt = 'SIEVE', cols = txt.length * 6 - 1; cell = Math.min(W / cols, H / 7); const ox = (W - cols * cell) / 2;
    pts = []; let x = 0;
    for (const ch of txt) { G[ch].forEach((row, y) => [...row].forEach((v, k) => { if (v === '1') { const tx = ox + (x + k) * cell, ty = y * cell; pts.push({ tx, ty, x: tx, y: ty, vx: 0, vy: 0 }); } })); x += 6; }
  }
  layout(); addEventListener('resize', layout);
  cv.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  cv.addEventListener('pointerleave', () => mouse.x = -999);
  cv.addEventListener('click', () => pts.forEach(p => { p.vx += (Math.random() - .5) * 40; p.vy += (Math.random() - .5) * 40; }));
  inView(cv, v => live = v, 0);
  (function tick() {
    requestAnimationFrame(tick); if (!live) return;
    cx.clearRect(0, 0, W, H); const R = cell * 3;
    pts.forEach(p => {
      const dx = p.x + cell / 2 - mouse.x, dy = p.y + cell / 2 - mouse.y, d = Math.hypot(dx, dy);
      if (d < R) { const f = (R - d) / R * 2.2; p.vx += dx / (d + 1) * f; p.vy += dy / (d + 1) * f; }
      p.vx += (p.tx - p.x) * .06; p.vy += (p.ty - p.y) * .06; p.vx *= .82; p.vy *= .82; p.x += p.vx; p.y += p.vy;
      const off = Math.hypot(p.x - p.tx, p.y - p.ty);
      cx.fillStyle = off > 3 ? '#f05a1e' : '#ecebe7'; cx.fillRect(p.x + cell * .06, p.y + cell * .06, cell * .88, cell * .88);
    });
  })();
})();
})();

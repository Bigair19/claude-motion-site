(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let VW = innerWidth, VH = innerHeight; addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; });
  const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < VH; };

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20 }); } }));

  /* ---------- device: rises on scroll, glass tiles float in depth under the cursor */
  const dev = $('#dev'), tiles = $$('.tile'), screen = $('#screen');
  let mx = 0, my = 0, tx = 0, ty = 0;
  screen.addEventListener('pointermove', e => { const r = screen.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  screen.addEventListener('pointerleave', () => { mx = my = 0; });
  const devTick = () => {
    if (!vis(dev)) return;
    const r = dev.getBoundingClientRect(), p = clamp((VH - r.top) / (VH * .9));
    dev.style.transform = `perspective(1600px) rotateX(${((1 - p) * 20).toFixed(2)}deg) scale(${(.92 + p * .08).toFixed(3)})`;
    tx += (mx - tx) * .08; ty += (my - ty) * .08;
    if (matchMedia('(hover:hover)').matches) tiles.forEach(t => { const z = +t.dataset.z; t.style.transform = `translate3d(${(tx * z * .5).toFixed(1)}px,${(ty * z * .5).toFixed(1)}px,0) rotateX(${(-ty * 8).toFixed(2)}deg) rotateY(${(tx * 8).toFixed(2)}deg)`; });
  };

  /* ---------- counters */
  const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now(); const k = now => { const t = clamp((now - st) / 1500); b.textContent = Math.round(n * (1 - Math.pow(1 - t, 3))).toLocaleString() + s; if (t < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); }), { threshold: .4 });
  $$('[data-n]').forEach(b => cio.observe(b));

  /* ---------- live updates */
  const live = $('#live'); let li = 0;
  const pushLive = () => { const items = [...live.children]; if (items.length >= 3) items[0].remove(); const e = document.createElement('li'); e.textContent = LD.live[li++ % LD.live.length]; live.appendChild(e); };
  for (let i = 0; i < 3; i++) pushLive();
  setInterval(() => { if (vis(live)) pushLive(); }, 2600);

  /* ---------- statement */
  const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span>${w}</span>`).join(' '); const bw = $$('span', big);
  const bigTick = () => { const r = big.getBoundingClientRect(); if (r.bottom < -50 || r.top > VH + 50) return; const p = clamp((VH * .82 - r.top) / (r.height + VH * .3)); const n = Math.round(p * bw.length); bw.forEach((s, i) => s.classList.toggle('on', i < n)); };

  /* ---------- better: sticky list swaps the glass render */
  const bl = $$('#blist li'), bi = $$('#bimg img'); let bc = 0;
  const setB = i => { bc = i; bl.forEach((l, j) => l.classList.toggle('on', j === i)); bi.forEach((m, j) => m.classList.toggle('on', j === i)); };
  bl.forEach((l, i) => l.addEventListener('click', () => setB(i)));
  const bTick = () => { let best = bc, bd = 1e9; bl.forEach((l, i) => { const r = l.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - VH * .55); if (d < bd) { bd = d; best = i; } }); if (best !== bc && bd < VH * .4) setB(best); };

  /* ---------- workflow: orders travel through glass nodes */
  const nodes = $('#nodes');
  nodes.innerHTML = `<svg aria-hidden="true"><path id="np"/></svg>` + LD.nodes.map(([n, ic]) => `<div class="node"><div class="ic glass3d still">${ic}</div><span>${n}</span><em>0 today</em></div>`).join('');
  const nEls = $$('.node', nodes), counts = LD.nodes.map((_, i) => 218 - i * 31);
  nEls.forEach((n, i) => $('em', n).textContent = counts[i] + ' today');
  const np = $('#np');
  const layoutPath = () => { const r = nodes.getBoundingClientRect(); const pts = nEls.map(n => { const b = $('.ic', n).getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; }); const svg = $('svg', nodes); svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); svg.style.height = r.height + 'px'; svg.style.top = 0; svg.style.transform = 'none'; np.setAttribute('d', pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ')); return pts; };
  let pts = layoutPath(); addEventListener('resize', () => pts = layoutPath());
  const feed = $('#feed'); let oid = 4823, otot = 218;
  const addFeed = (txt, sub) => { const d = document.createElement('div'); d.innerHTML = `<span>${txt}</span><em>${sub}</em>`; feed.prepend(d); while (feed.children.length > 5) feed.lastElementChild.remove(); };
  ['Order #4820 delivered', 'Order #4821 shipped', 'Order #4822 packed'].forEach((t, i) => addFeed(t, `${i * 3 + 2} min ago`));
  let busy = false;
  const order = async () => {
    if (busy) return; busy = true; pts = layoutPath();
    const id = oid++, who = LD.names[id % LD.names.length], what = LD.items[id % LD.items.length];
    const pc = document.createElement('i'); pc.className = 'parcel'; nodes.appendChild(pc);
    addFeed(`Order #${id} · ${what}`, `${who} · just now`);
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i]; pc.style.transition = i ? 'transform .7s cubic-bezier(.6,0,.3,1)' : 'none'; pc.style.transform = `translate(${x}px,${y - nodes.getBoundingClientRect().height / 2}px)`;
      await wait(i ? 720 : 30);
      const ic = $('.ic', nEls[i]); ic.classList.add('lit'); counts[i]++; $('em', nEls[i]).textContent = counts[i] + ' today';
      setTimeout(() => ic.classList.remove('lit'), 700);
    }
    otot++; $('#otot').textContent = otot; addFeed(`Order #${id} delivered`, 'just now');
    pc.style.opacity = 0; setTimeout(() => pc.remove(), 400); busy = false;
  };
  $('#order').onclick = order;
  setInterval(() => { if (vis(nodes) && !busy) order(); }, 6500);

  /* ---------- ask */
  const alog = $('#alog'), ain = $('#ain');
  const say = async (q, a) => {
    alog.insertAdjacentHTML('beforeend', `<p class="me">${q.replace(/</g, '&lt;')}</p>`); alog.scrollTop = 1e6;
    const p = document.createElement('p'); p.className = 'ai'; p.textContent = '…'; alog.appendChild(p); await wait(500); p.textContent = '';
    for (const ch of a) { p.textContent += ch; alog.scrollTop = 1e6; await wait(10); }
  };
  $('#achips').innerHTML = LD.ask.map(([q]) => `<button type="button">${q}</button>`).join('');
  $$('#achips button').forEach((b, i) => b.onclick = () => say(LD.ask[i][0], LD.ask[i][1]));
  $('#aform').addEventListener('submit', e => { e.preventDefault(); const v = ain.value.trim(); if (!v) return; ain.value = ''; const t = v.toLowerCase(); const hit = LD.ask.find(([q]) => q.toLowerCase().split(' ').some(w => w.length > 4 && t.includes(w.replace(/\W/g, '')))); say(v, hit ? hit[1] : 'On it. I checked orders, stock and the inbox: nothing needs you right now, and I will flag anything that changes.'); });

  /* ---------- agents + start cards */
  $('#acards').innerHTML = LD.agents.map(([n, d, [k, v], img]) => `<article class="ac glass3d still"><div class="ai2"><img src="img/${img}.webp" alt="" loading="lazy"></div><div class="ab"><b>${n}</b><p>${d}</p><div class="am"><span>${k}</span><b>${v}</b></div></div></article>`).join('');
  $$('.ac').forEach(c => { c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`; }); c.addEventListener('pointerleave', () => c.style.transform = ''); });
  $('#scards').innerHTML = LD.starts.map(([b, p], i) => `<div class="scard glass3d still"><i>0${i + 1}</i><div><b>${b}</b><p>${p}</p></div></div>`).join('');

  /* ---------- pricing */
  let yearly = 0;
  const renderP = () => $('#plans').innerHTML = LD.plans.map(p => `<div class="plan glass3d still${p.hot ? ' hot' : ''}"><span class="pn">${p.n}</span><span class="pp">$${yearly ? Math.round(p.m * .8) : p.m}<small>/ month${yearly ? ', yearly' : ''}</small></span><span class="pd">${p.d}</span><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a href="#pricing">${p.hot ? 'Start free trial' : 'Get started'}</a></div>`).join('');
  $$('#bill button').forEach(b => b.onclick = () => { $$('#bill button').forEach(x => x.classList.toggle('on', x === b)); yearly = +b.dataset.y; renderP(); });
  renderP();

  /* ---------- faq */
  $('#qa').innerHTML = LD.faq.map(([q, a]) => `<div class="qi glass3d still"><button type="button">${q}<i>+</i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');

  const loop = () => { devTick(); bigTick(); bTick(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();

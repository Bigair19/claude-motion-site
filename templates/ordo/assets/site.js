(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -90 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- workflow board */
  const canvas = $('#canvas'), edgesEl = $('#edges'), N = OD.nodes, byId = {};
  const mob = () => innerWidth <= 900;
  $('#nodes').innerHTML = N.map(n => `<div class="node" data-id="${n.id}" tabindex="0" aria-label="${n.k}: ${n.t}"><span class="st"></span><div class="nh"><img src="img/${n.ic}-g.webp" alt="" width="34" height="34"><div><span class="k mono">${n.k}</span><b>${n.t}</b></div></div><span class="ms mono"></span></div>`).join('');
  $$('.node').forEach(el => byId[el.dataset.id] = el);
  const pos = {}; const layout = () => { const m = mob(); N.forEach(n => { pos[n.id] = (m ? n.m : n.d).slice(); place(n.id); }); drawEdges(); };
  const place = id => { const el = byId[id], p = pos[id]; el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; };
  const anchor = (id, out) => { const el = byId[id], x = el.offsetLeft, y = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
    if (mob()) return out ? [x + w / 2, y + h] : [x + w / 2, y]; return out ? [x + w, y + h / 2] : [x, y + h / 2]; };
  const pathD = (a, b) => { if (mob()) { const my = (a[1] + b[1]) / 2; return `M${a[0]},${a[1]} C${a[0]},${my} ${b[0]},${my} ${b[0]},${b[1]}`; } const mx = (a[0] + b[0]) / 2; return `M${a[0]},${a[1]} C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`; };
  function drawEdges() { edgesEl.innerHTML = OD.edges.map(([a, b]) => `<path data-e="${a}-${b}" d="${pathD(anchor(a, 1), anchor(b, 0))}"/>`).join('') + '<g id="pk"></g>'; }
  /* dragging nodes */
  let drag = null;
  $('#nodes').addEventListener('pointerdown', e => { const el = e.target.closest('.node'); if (!el || running) return; const r = canvas.getBoundingClientRect(); drag = { id: el.dataset.id, x: e.clientX, y: e.clientY, p0: pos[el.dataset.id].slice(), W: r.width, H: r.height }; el.classList.add('dragging'); el.setPointerCapture(e.pointerId); $('#dragHint').style.opacity = 0; });
  $('#nodes').addEventListener('pointermove', e => { if (!drag) return; const el = byId[drag.id], p = pos[drag.id];
    p[0] = Math.max(0, Math.min(100 - el.offsetWidth / drag.W * 100, drag.p0[0] + (e.clientX - drag.x) / drag.W * 100)); p[1] = Math.max(0, Math.min(100 - el.offsetHeight / drag.H * 100, drag.p0[1] + (e.clientY - drag.y) / drag.H * 100)); place(drag.id); drawEdges(); });
  const up = () => { if (!drag) return; byId[drag.id].classList.remove('dragging'); drag = null; };
  $('#nodes').addEventListener('pointerup', up); $('#nodes').addEventListener('pointercancel', up);
  if (!FINE) { $('#nodes').style.pointerEvents = 'none'; $('#dragHint').textContent = 'Press run to watch it work'; }
  layout(); addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } layout(); });

  /* running */
  const log = $('#log'), fstate = $('#fstate');
  const stamp = ms => { const d = new Date(Date.UTC(2026, 0, 1, 9, 41, 0) + ms); return d.toISOString().slice(11, 19); };
  const addLog = (ms, main, sub, cls = '') => { const li = document.createElement('li'); li.innerHTML = `<span class="t">${stamp(ms)}</span><span class="${cls}">${main}</span>${sub ? `<span class="s">${sub}</span>` : ''}`; log.appendChild(li); while (log.children.length > 9) log.firstChild.remove(); };
  const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
  const packet = (a, b) => new Promise(res => { const p = $(`path[data-e="${a}-${b}"]`); if (!p) return res(); p.classList.add('on'); if (RM) return res();
    const L = p.getTotalLength(), c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 6); $('#pk').appendChild(c); const t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 520), pt = p.getPointAtLength(L * (1 - Math.pow(1 - k, 2))); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); if (k < 1) requestAnimationFrame(f); else { c.remove(); res(); } }; requestAnimationFrame(f); });
  let running = false, runs = 1284;
  const runNode = async (id, clock) => { const n = N.find(x => x.id === id), el = byId[id]; el.classList.add('nrun'); $('.ms', el).textContent = 'running'; await wait(Math.min(900, 300 + n.ms * .5)); el.classList.remove('nrun'); el.classList.add('nok'); $('.ms', el).textContent = n.ms + ' ms'; addLog(clock + n.ms, `✓ ${n.log[0]}`, n.log[1], 'g'); return n.ms; };
  $('#run').addEventListener('click', async () => {
    if (running) return; running = true; $('#run').disabled = true; log.innerHTML = ''; fstate.className = 'ok on'; fstate.textContent = 'running';
    $$('.node').forEach(el => { el.classList.remove('nok', 'nrun'); $('.ms', el).textContent = ''; }); drawEdges();
    let clock = 0; addLog(0, 'Run started · lead-qualifier.flow');
    clock += await runNode('trig', clock); await packet('trig', 'enrich');
    clock += await runNode('enrich', clock); await packet('enrich', 'ai');
    clock += await runNode('ai', clock); addLog(clock, 'Branch · score ≥ 70 → fast lane', '', '');
    await Promise.all([packet('ai', 'crm'), packet('ai', 'mail')]);
    const [a, b] = await Promise.all([runNode('crm', clock), runNode('mail', clock)]); clock += Math.max(a, b);
    await Promise.all([packet('crm', 'notify'), packet('mail', 'notify')]);
    clock += await runNode('notify', clock);
    addLog(clock, `Run complete in ${(clock / 1000).toFixed(2)} s`, '', 'g');
    const saved = 11.5, cost = .004; let k0 = performance.now(); const cnt = t => { const k = Math.min(1, (t - k0) / 700); $('#tsaved').textContent = (saved * k).toFixed(1); $('#tcost').textContent = '$' + (cost * k).toFixed(3); if (k < 1) requestAnimationFrame(cnt); }; requestAnimationFrame(cnt);
    runs++; $('#runs').textContent = 'runs today ' + runs.toLocaleString('en-US'); fstate.className = 'ok done'; fstate.textContent = 'success'; running = false; $('#run').disabled = false;
  });
  /* run when the board is in view, then again every few seconds while it stays visible */
  let boardOn = false, manual = false;
  new IntersectionObserver(es => es.forEach(e => { boardOn = e.isIntersecting; if (boardOn && !running && !manual) setTimeout(() => { if (boardOn && !running) $('#run').click(); }, 400); }), { threshold: .35 }).observe(canvas);
  $('#run').addEventListener('pointerdown', () => manual = true);
  setInterval(() => { if (boardOn && !running && !manual && !RM) $('#run').click(); }, 9000);

  /* floating glass icons: drift with the pointer and the scroll */
  const fls = $$('.fl'); let fx = 0, fy = 0, tfx = 0, tfy = 0;
  addEventListener('pointermove', e => { tfx = e.clientX / innerWidth - .5; tfy = e.clientY / innerHeight - .5; }, { passive: true });
  const fl = () => { fx += (tfx - fx) * .06; fy += (tfy - fy) * .06; const sy = Math.min(scrollY, 900);
    fls.forEach(f => { const d = +f.dataset.d; f.style.transform = `translate3d(${fx * d}px,${fy * d - sy * d / 60}px,0) rotate(${fx * d / 3}deg)`; }); requestAnimationFrame(fl); };
  if (!RM) requestAnimationFrame(fl);

  /* ---------- glass logo tilt */
  const g = $('#glass'); if (FINE) { g.addEventListener('pointermove', e => { const r = g.getBoundingClientRect(); g.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 18 + 'deg'); g.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 18 + 'deg'); }); g.addEventListener('pointerleave', () => { g.style.setProperty('--rx', '0deg'); g.style.setProperty('--ry', '0deg'); }); }
  $('#nums').innerHTML = OD.nums.map(n => `<div><b>${n[0]}</b><span class="mono">${n[1]}</span></div>`).join('');

  /* ---------- services */
  $('#sgrid').innerHTML = OD.services.map(s => `<article class="sc"><div class="im"><img src="img/${s[0]}-g.webp" alt="" loading="lazy" width="900" height="900"></div><div class="bd"><h3>${s[1]}</h3><p>${s[2]}</p></div></article>`).join('');

  /* ---------- ROI calculator */
  $('#inputs').innerHTML = OD.inputs.map(i => `<div class="inp"><label for="r-${i[0]}">${i[1]}<output id="o-${i[0]}"></output></label><input type="range" id="r-${i[0]}" min="${i[2]}" max="${i[3]}" step="${i[4]}" value="${i[5]}"></div>`).join('');
  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
  const roi = () => { const v = Object.fromEntries(OD.inputs.map(i => [i[0], +$('#r-' + i[0]).value])); OD.inputs.forEach(i => $('#o-' + i[0]).textContent = (i[6] === '$' ? '$' : '') + v[i[0]] + (i[6] === 'h' ? ' h' : ''));
    const hNow = v.team * v.hours * 48, hNew = hNow * .25, saved = (hNow - hNew) * v.rate, fee = 2400 + 6800 * 3; const weekly = saved / 48;
    $('#save').textContent = fmt(saved); $('#h1').textContent = Math.round(hNow).toLocaleString('en-US') + ' h'; $('#h2').textContent = Math.round(hNew).toLocaleString('en-US') + ' h';
    $('#b2').style.setProperty('--w', '25%'); $('#hrs').textContent = Math.round(hNow - hNew).toLocaleString('en-US'); $('#pay').textContent = weekly > 0 ? Math.max(1, Math.ceil(fee / weekly)) : '–'; };
  $('#inputs').addEventListener('input', roi); roi();

  $('#steps').innerHTML = OD.steps.map(s => `<li><b>${s[0]}</b><h3>${s[1]}</h3><p>${s[2]}</p></li>`).join('');
  $('#plans').innerHTML = OD.plans.map(p => `<article class="plan${p.hi ? ' hi' : ''}"><h3>${p.n}</h3><p class="p">${p.p}<span>${p.s}</span></p><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a class="btn" href="#cta">Choose ${p.n}</a></article>`).join('');
  $('#faq').innerHTML = OD.faq.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="oq${i}">${q[0]}</button><div class="a" id="oq${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#faq').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  $('#cform').addEventListener('submit', e => { e.preventDefault(); const v = e.target.e.value, m = $('#cmsg'); m.textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Thanks. We will email two time slots within a day.' : 'That email looks unfinished.'; if (/^\S+@\S+\.\S+$/.test(v)) e.target.reset(); });
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let VW = innerWidth, VH = innerHeight;
  addEventListener('resize', () => { VW = innerWidth; VH = innerHeight; });

  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20 }); } }));

  /* ---------- colourful backdrop that scrolls with the page, so every glass surface has colour to bend */
  const mesh = $('#mesh');
  const COLS = ['186,170,255', '255,180,160', '140,210,245', '255,214,140', '170,235,200', '255,160,205'];
  const buildMesh = () => { const H = document.body.scrollHeight; let html = ''; let k = 0; for (let y = -200; y < H; y += 520) { for (let s = 0; s < 2; s++) { const c = COLS[k++ % COLS.length]; const x = (s ? 55 : -15) + ((k * 37) % 30); const sz = 46 + (k * 13) % 24; html += `<i style="left:${x}vw;top:${y + (s ? 260 : 0)}px;width:${sz}vw;height:${sz}vw;background:radial-gradient(closest-side,rgba(${c},.85),rgba(${c},0))"></i>`; } } mesh.innerHTML = html; mesh.style.height = H + 'px'; };
  addEventListener('load', buildMesh); setTimeout(buildMesh, 300);

  /* ---------- drag helper */
  const draggable = (node, onMove, onStart) => {
    let sx, sy, ox, oy, down = false;
    node.addEventListener('pointerdown', e => { if (e.target.closest('input,label,button') && !e.target.closest('#grip')) return; down = true; node.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; [ox, oy] = onStart(); e.preventDefault(); });
    node.addEventListener('pointermove', e => { if (down) onMove(ox + e.clientX - sx, oy + e.clientY - sy); });
    const up = () => down = false; node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
  };

  /* ---------- magnifying lens over the headline */
  const stage = $('#hstage'), ht = $('#ht'), lens = $('#lens'), lin = $('#lin');
  const K = 1.45;
  let lx = 0, ly = 0, held = false, idleT = 0;
  const placeLens = () => {
    const S = lens.offsetWidth;
    lx = clamp(lx, -S * .3, stage.offsetWidth - S * .7); ly = clamp(ly, -S * .3, stage.offsetHeight - S * .7);
    lens.style.transform = `translate3d(${lx}px,${ly}px,0)`;
    const cx = lx + S / 2, cy = ly + S / 2;
    lin.style.width = stage.offsetWidth + 'px';
    lin.style.transform = `translate(${S / 2 - cx * K}px,${S / 2 - cy * K}px) scale(${K})`;
  };
  draggable(lens, (x, y) => { held = true; lx = x; ly = y; placeLens(); }, () => [lx, ly]);
  const lensIdle = t => {
    if (!held && !reduce) {
      const S = lens.offsetWidth, W = stage.offsetWidth, H = stage.offsetHeight;
      lx = W * .5 - S / 2 + Math.sin(t / 2600) * W * .34; ly = H * .5 - S / 2 + Math.sin(t / 1900) * H * .22;
      placeLens();
    }
  };
  placeLens();

  /* ---------- floating chips */
  $$('[data-drag]').forEach((c, i) => {
    const st = { x: 0, y: 0 };
    draggable(c, (x, y) => { st.x = x; st.y = y; c.dataset.held = 1; }, () => [st.x, st.y]);
    c._st = st; c._ph = i * 1.7;
  });
  const chips = $$('[data-drag]');
  const chipTick = t => chips.forEach(c => { const f = c.dataset.held ? 0 : 1; c.style.transform = `translate3d(${c._st.x}px,${c._st.y + Math.sin(t / 1300 + c._ph) * 7 * f}px,0) rotate(${Math.sin(t / 1700 + c._ph) * 2 * f}deg)`; });

  /* ---------- dashboard: run, approvals, phone, magnifier */
  const dwrap = $('#dwrap');
  let magDirty = true;
  const dashTick = () => { const r = dwrap.getBoundingClientRect(); if (r.top > VH || r.bottom < 0) return; const p = clamp((VH - r.top) / (VH * .85)); dwrap.style.transform = `rotateX(${((1 - p) * 18).toFixed(2)}deg) scale(${(.92 + p * .08).toFixed(3)})`; };
  // steps open/close
  $$('#steps .st').forEach(st => $('.sh', st).onclick = () => { st.classList.toggle('open'); magDirty = true; });
  // drafting people
  const people = $('#people');
  people.innerHTML = GL.people.map(([i, n, sub, u]) => `<div class="pp"><span class="ini">${i}</span><div><b>${n}</b>${u ? '<span class="urg">Urgent</span>' : ''}<small>Re: ${sub}</small></div><span class="ps">Queued</span></div>`).join('');
  const pst = $$('.ps', people);
  const STAT = [['w', 'Waiting for approval'], ['d', 'Drafted'], ['g', 'Writing…'], ['', 'Queued']];
  let running = true, stopped = false, elapsed = 72, tok = 18240, phase = 0;
  const setPeople = () => pst.forEach((p, i) => { const k = clamp(phase - i, 0, 3); const st = i === 0 && phase >= 1 ? STAT[0] : k >= 2 ? STAT[1] : k === 1 ? STAT[2] : STAT[3]; p.className = 'ps ' + st[0]; p.textContent = st[1]; });
  setPeople();
  const fmt = s => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
  setInterval(() => {
    if (!running || stopped) return;
    elapsed++; tok += 37 + Math.round(Math.random() * 40);
    $('#relapsed').textContent = fmt(elapsed); $('#rtok').textContent = tok.toLocaleString(); $('#rcost').textContent = '$' + (tok * .000023).toFixed(2);
    $('#dtime').textContent = (34 + elapsed - 72) + 's';
    if (elapsed % 3 === 0) { phase = (phase + 1) % 7; setPeople(); magDirty = true; }
  }, 1000);
  const rstate = $('#rstate'), pause = $('#pause'), stop = $('#stop'), dashEl = $('#dash');
  pause.onclick = () => {
    if (stopped) { stopped = false; running = true; elapsed = 0; phase = 0; setPeople(); $('#runno').textContent = 'Run #' + (2051 + Math.floor(Math.random() * 40)); rstate.className = 'live'; rstate.textContent = 'Running'; pause.textContent = 'Pause'; stop.style.display = ''; dashEl.classList.remove('paused'); return; }
    running = !running; rstate.className = 'live' + (running ? '' : ' paused'); rstate.textContent = running ? 'Running' : 'Paused'; pause.textContent = running ? 'Pause' : 'Resume'; dashEl.classList.toggle('paused', !running); magDirty = true;
  };
  stop.onclick = () => { stopped = true; running = false; rstate.className = 'live stopped'; rstate.textContent = 'Stopped'; pause.textContent = 'Run again'; stop.style.display = 'none'; dashEl.classList.add('paused'); magDirty = true; };
  // approvals
  let ai = 0; const sent = new Set();
  const apc = $('#apcontent'), apok = $('#apok'), apedit = $('#apedit');
  const showDraft = () => {
    const left = GL.drafts.filter((_, i) => !sent.has(i)).length;
    if (!left) { apc.innerHTML = `<div class="apdone apc"><b>All caught up</b>Every draft has been sent.<br><button class="sm lgi" type="button" id="apreset" style="margin-top:14px">Show them again</button></div>`; $('#apn').textContent = '0 left'; apok.style.display = apedit.style.display = 'none'; $('#apreset').onclick = () => { sent.clear(); ai = 0; showDraft(); }; magDirty = true; return; }
    while (sent.has(ai)) ai = (ai + 1) % GL.drafts.length;
    const d = GL.drafts[ai];
    apc.innerHTML = `<div class="apc"><p class="apmeta"><span>To</span>${d.to}<br><span>Subject</span>Re: ${d.re}</p><p class="apbody" id="apbody">${d.body}</p><p class="why">${d.why}</p></div>`;
    const ids = [...Array(GL.drafts.length).keys()].filter(i => !sent.has(i)); $('#apn').textContent = `${ids.indexOf(ai) + 1} of ${left}`;
    apok.style.display = apedit.style.display = ''; apedit.textContent = 'Edit'; magDirty = true;
  };
  const step = dir => { const ids = [...Array(GL.drafts.length).keys()].filter(i => !sent.has(i)); if (!ids.length) return; ai = ids[(ids.indexOf(ai) + dir + ids.length) % ids.length]; showDraft(); };
  $('#apnext').onclick = () => step(1); $('#apprev').onclick = () => step(-1);
  apedit.onclick = () => { const b = $('#apbody'); const on = b.getAttribute('contenteditable') === 'true'; b.setAttribute('contenteditable', on ? 'false' : 'true'); apedit.textContent = on ? 'Edit' : 'Done'; if (!on) { b.focus(); } };
  apok.onclick = () => { const b = $('#apbody'); if (b) GL.drafts[ai].body = b.textContent; sent.add(ai); apok.textContent = 'Sent ✓'; setTimeout(() => { apok.textContent = 'Approve and send'; step(1); showDraft(); }, 700); };
  showDraft();
  // phone
  const plist = $('#plist'), ptabs = $$('#ptabs button');
  const showPhone = k => { ptabs.forEach((b, i) => b.classList.toggle('on', i === k)); plist.innerHTML = GL.phone[k].map(([n, s, badge, cls, pr, f1, f2], i) => `<div class="pc lgi" style="animation-delay:${i * .06}s"><div class="pt"><div><b>${n}</b><small>${s}</small></div><span class="bd ${cls}">${badge}</span></div>${pr ? `<div class="pr"><i style="width:${pr}%"></i></div>` : ''}<div class="pf"><span>${f1}</span><span>${f2}</span></div></div>`).join(''); };
  ptabs.forEach((b, i) => b.onclick = () => showPhone(i)); showPhone(0);
  setInterval(() => { if (!running) return; $$('#plist .pr i').forEach(i => { const w = parseFloat(i.style.width); if (w < 100) i.style.width = Math.min(96, w + Math.random() * 6) + '%'; }); }, 1400);
  $('#thinkt').onchange = e => { $('#rmodel').textContent = e.target.checked ? 'Aster 2 Pro' : 'Aster 2'; };
  // floating cards drag
  $$('.flo').forEach(f => { const st = { x: 0, y: 0 }; const base = f.classList.contains('badge') ? 'translateX(-50%) ' : ''; draggable(f, (x, y) => { st.x = x; st.y = y; f.style.transform = `${base}translate(${x}px,${y}px)`; }, () => [st.x, st.y]); });
  // magnifier
  const mag = $('#mag'), magin = $('#magin'); const MK = 1.9; let magOn = false, lastClone = 0;
  const reclone = () => { const c = $('#dash').cloneNode(true); c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id')); c.removeAttribute('id'); const ph = $('#phone').cloneNode(true); ph.removeAttribute('id'); ph.querySelectorAll('[id]').forEach(n => n.removeAttribute('id')); magin.innerHTML = ''; magin.appendChild(c); magin.appendChild(ph); magin.style.width = dwrap.offsetWidth + 'px'; magin.style.height = dwrap.offsetHeight + 'px'; c.style.margin = 0; magDirty = false; lastClone = performance.now(); };
  const canHover = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (canHover) {
    dwrap.addEventListener('pointermove', e => {
      if (e.target.closest('.flo,button,input,label,[contenteditable=true]')) { mag.classList.remove('on'); magOn = false; return; }
      const r = dwrap.getBoundingClientRect(), sx = r.width / dwrap.offsetWidth, x = (e.clientX - r.left) / sx, y = (e.clientY - r.top) / sx;
      if (magDirty || performance.now() - lastClone > 1500) reclone();
      const R = 115; mag.style.left = (x - R) + 'px'; mag.style.top = (y - R) + 'px';
      magin.style.transform = `translate(${R - x * MK}px,${R - y * MK}px) scale(${MK})`;
      if (!magOn) { mag.classList.add('on'); magOn = true; }
    });
    dwrap.addEventListener('pointerleave', () => { mag.classList.remove('on'); magOn = false; });
  }

  /* ---------- counters */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now();
    const step = now => { const k = clamp((now - st) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString() + s; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  $$('[data-n]').forEach(b => io.observe(b));

  /* ---------- marquee */
  const mq = $('#mq'); const tl = GL.tools.map(t => `<span class="lgi">${t}</span>`).join(''); mq.innerHTML = tl + tl;

  /* ---------- recipe */
  const stack = $('#stack'); stack.addEventListener('click', () => stack.classList.toggle('open'));
  const root = document.documentElement;
  $$('#themes button').forEach(b => b.onclick = () => { $$('#themes button').forEach(x => x.classList.toggle('on', x === b)); root.style.setProperty('--acc', b.dataset.c); });
  const typed = $('#typed'); let pi = 0;
  const typeLoop = async () => { while (true) { const s = GL.prompts[pi++ % GL.prompts.length]; for (let i = 0; i <= s.length; i++) { typed.textContent = s.slice(0, i); await new Promise(r => setTimeout(r, 40)); } await new Promise(r => setTimeout(r, 1800)); for (let i = s.length; i >= 0; i -= 2) { typed.textContent = s.slice(0, i); await new Promise(r => setTimeout(r, 14)); } } };
  typeLoop();

  /* ---------- components */
  const sel = $('#sel'); $('.sb', sel).onclick = e => { e.stopPropagation(); sel.classList.toggle('open'); };
  $$('li', sel).forEach(li => li.onclick = () => { $('#selv').textContent = li.dataset.v; sel.classList.remove('open'); });
  addEventListener('click', () => sel.classList.remove('open'));
  const runLis = $$('#run li');
  const runLoop = async () => { while (true) { runLis.forEach(l => l.className = ''); for (const l of runLis) { l.className = 'go'; await new Promise(r => setTimeout(r, 1100)); l.className = 'ok'; } await new Promise(r => setTimeout(r, 2200)); } };
  runLoop();
  const cr = $('#cr'); cr.oninput = () => $('#crv').textContent = cr.value + '%';
  const appr = $('#appr'); $$('button', appr).forEach((b, i) => b.onclick = () => { appr.dataset.msg = i ? 'Approved · sending now' : 'Denied · draft kept'; appr.classList.add('done'); $$('button', appr).forEach(x => x.style.display = 'none'); setTimeout(() => { appr.classList.remove('done'); $$('button', appr).forEach(x => x.style.display = ''); }, 2600); });
  const otp = $$('#otp input');
  otp.forEach((o, i) => { o.addEventListener('input', () => { o.value = o.value.replace(/\D/g, ''); if (o.value && otp[i + 1]) otp[i + 1].focus(); const full = otp.every(x => x.value); $('#otp').classList.toggle('ok', full); $('#otpm').textContent = full ? 'Verified' : 'Type any 6 digits'; }); o.addEventListener('keydown', e => { if (e.key === 'Backspace' && !o.value && otp[i - 1]) otp[i - 1].focus(); }); });
  let cred = 72; $('#topup').onclick = () => { cred = cred >= 100 ? 40 : Math.min(100, cred + 10); $('#credv').textContent = cred + '%'; $('#credb').style.width = cred + '%'; };
  const tags = $('#tags'), tagin = $('#tagin');
  const bindX = s => $('i', s).onclick = () => s.remove();
  $$('span', tags).forEach(bindX);
  tagin.addEventListener('keydown', e => { if (e.key === 'Enter' && tagin.value.trim()) { const s = document.createElement('span'); s.className = 'lgi'; s.innerHTML = `${tagin.value.trim().replace(/</g, '&lt;')}<i>×</i>`; tags.insertBefore(s, tagin); bindX(s); tagin.value = ''; } });
  const stars = $$('#stars button'); const sm = ['Not useful', 'Could be better', 'Okay', 'Good', 'Spot on'];
  stars.forEach((s, i) => s.onclick = () => { stars.forEach((x, j) => x.classList.toggle('on', j <= i)); $('#starm').textContent = sm[i]; });
  $('#mic').onclick = () => $('#mic').classList.toggle('on');

  /* ---------- extra component behaviour */
  $$('.cc').forEach(cc => { const s2 = $('.sel', cc); if (s2) $('.sb', s2).addEventListener('click', () => cc.classList.toggle('top', s2.classList.contains('open'))); });
  addEventListener('click', () => $$('.cc.top').forEach(c => c.classList.remove('top')));
  const grip = $('#grip'), rs = $('#rs');
  draggable(grip, x => { rs.style.width = clamp(x, 170, rs.parentElement.offsetWidth) + 'px'; }, () => [rs.offsetWidth, 0]);
  const runag = $('#runag');
  runag.onclick = () => { if (runag.classList.contains('busy')) return; runag.classList.add('busy'); runag.textContent = 'Running…'; setTimeout(() => { runag.classList.remove('busy'); runag.textContent = 'Done ✓'; setTimeout(() => runag.textContent = 'Run agent', 1400); }, 1600); };
  $$('.crow .tgl').forEach(b => b.onclick = () => b.classList.toggle('on'));
  const cfx = $('#cfx'); const files = ['brief.pdf', 'sales.csv', 'notes.md']; let fi = 0;
  $('#cadd').onclick = () => { const s3 = document.createElement('span'); s3.textContent = '＋ ' + files[fi++ % files.length]; cfx.appendChild(s3); if (cfx.children.length > 3) cfx.firstElementChild.remove(); };
  $('#csend').onclick = () => { const mode = $$('.crow .tgl.on').map(b => b.textContent.toLowerCase()); $('#creply').textContent = `Sent: “${typed.textContent || GL.prompts[0]}”${mode.length ? ' with ' + mode.join(' and ') : ''}. Answer on its way.`; };

  /* ---------- code */
  const pre = $('#codepre');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hl = s => s.split('\n').map(l => l.trim().startsWith('#') ? `<span class="c">${esc(l)}</span>` : esc(l).replace(/("[^"]*")/g, '<span class="s">$1</span>').replace(/\b(import|from|npm|install)\b(?![^<]*<\/span>)/g, '<span class="k">$1</span>')).join('\n');
  const showCode = k => { $$('.steps3 button').forEach((b, i) => b.classList.toggle('on', i === k)); $('#tname').textContent = GL.code[k].name; pre.innerHTML = hl(GL.code[k].text); };
  $$('.steps3 button').forEach((b, i) => b.onclick = () => showCode(i)); showCode(0);
  $('#copy').onclick = () => { const k = $$('.steps3 button').findIndex(b => b.classList.contains('on')); navigator.clipboard && navigator.clipboard.writeText(GL.code[k].text).catch(() => {}); $('#copy').textContent = 'Copied'; setTimeout(() => $('#copy').textContent = 'Copy', 1400); };

  /* ---------- screens row */
  const srow = $('#srow');
  srow.innerHTML = GL.screens.map((s, i) => `<div class="scr lgi"><div class="sv"><div class="sbr"></div><div class="sc">${i % 3 === 0 ? '<i class="w"></i>' : ''}<i style="width:${50 + (i * 17) % 40}%"></i><i></i><i style="width:${40 + (i * 23) % 50}%"></i>${i % 3 !== 0 ? '<i class="w"></i>' : ''}<i class="a"></i></div></div><p>${s}<span>${i % 2 ? 'Mobile' : 'Desktop'}</span></p></div>`).join('');
  let dn = false, sx0 = 0, sl0 = 0;
  srow.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dn = true; sx0 = e.clientX; sl0 = srow.scrollLeft; srow.style.cursor = 'grabbing'; });
  addEventListener('pointermove', e => { if (dn) srow.scrollLeft = sl0 - (e.clientX - sx0); });
  addEventListener('pointerup', () => { dn = false; srow.style.cursor = ''; });

  /* ---------- quotes + faq */
  $('#qgrid').innerHTML = GL.quotes.map(([q, n, r]) => `<figure class="qq lgi"><p>“${q}”</p><div class="who"><i></i><div><b>${n}</b><small>${r}</small></div></div></figure>`).join('');
  $('#qa').innerHTML = GL.faq.map(([q, a]) => `<div class="qi lgi"><button type="button">${q}<i></i></button><div class="ans"><p>${a}</p></div></div>`).join('');
  $$('.qi').forEach(q => $('button', q).onclick = () => { const o = q.classList.contains('open'); $$('.qi').forEach(x => x.classList.remove('open')); if (!o) q.classList.add('open'); });
  $('.qi').classList.add('open');

  const loop = t => { lensIdle(t); chipTick(t); dashTick(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  addEventListener('resize', placeLens);
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  let lastW = innerWidth; const setVh = () => root.style.setProperty('--vh', innerHeight / 100 + 'px'); setVh();
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; setVh(); } dayFx(); });
  let lenis = null;
  if (window.Lenis && !RM) { lenis = new Lenis({ lerp: .1, syncTouch: false }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); const t = id.length > 1 && $(id); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  /* ---------- the day dial */
  const day = $('#day'), stick = $('#stick'), nav = $('#nav'), sun = $('#sun'), H0 = 5, H1 = 23;
  const ang = h => ((h - 12) / 24) * Math.PI * 2 - Math.PI / 2; /* noon at the top */
  const hx = (a, r) => [200 + Math.cos(a) * r, 200 + Math.sin(a) * r];
  let tk = '';
  for (let h = 0; h < 24; h++) { const a = ang(h), big = h % 6 === 0, [x1, y1] = hx(a, 182 - (big ? 12 : 6)), [x2, y2] = hx(a, 182); tk += `<line class="tk" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; if (big) { const [lx, ly] = hx(a, 150); tk += `<text class="tl" x="${lx}" y="${ly}">${String(h).padStart(2, '0')}</text>`; } }
  $('#ticks').innerHTML = tk;
  $('#prog').style.transform = `rotate(${ang(H0) * 180 / Math.PI}deg)`;
  const hexRgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const mix = (a, b, t) => { const A = hexRgb(a), B = hexRgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
  const skyAt = h => { const K = LM.sky; let i = 0; while (i < K.length - 2 && h > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [mix(a[1], b[1], t), mix(a[2], b[2], t), h >= 20.2]; };
  let curK = -1, firstTxt = true;
  const setRitual = (k) => {
    if (k === curK) return; curK = k; $$('#win img').forEach(im => im.classList.toggle('on', +im.dataset.k === Math.max(0, k)));
    const box = $('.dtxt'); box.classList.add('swap');
    setTimeout(() => {
      if (k < 0) { $('#dh').innerHTML = 'A whole day, in <em>three small rituals.</em>'; $('#ds').textContent = 'Scroll or drag the sun to move through the day. Each part of it has its own sachet.'; $('#dtags').innerHTML = ''; }
      else { const r = LM.rit[k]; $('#dh').innerHTML = `${r.n}. <em>${r.t}</em>`; $('#ds').textContent = r.d; $('#dtags').innerHTML = r.tags.map((t, i) => `<span style="--k:${i}">${t}</span>`).join(''); }
      box.classList.remove('swap');
    }, firstTxt ? 0 : 260); firstTxt = false;
  };
  let hour = H0;
  const render = h => {
    hour = h; const a = ang(h), d = $('#dial'), R = d.clientWidth * 182 / 400, c = d.clientWidth / 2;
    sun.style.transform = `translate(${c + Math.cos(a) * R}px,${c + Math.sin(a) * R}px)`;
    $('#prog').setAttribute('stroke-dasharray', `${(h - H0) / 24 * 100} 100`);
    const hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 15) * 15; $('#clock').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const [t, b, dark] = skyAt(h); stick.style.setProperty('--st', t); stick.style.setProperty('--sb', b); stick.style.setProperty('--night', Math.max(0, Math.min(1, (h - 20) / 2)));
    stick.style.setProperty('--dk', dark ? '#FBF4EC' : '#2E2A26'); sun.classList.toggle('moon', h >= 19.5);
    root.style.setProperty('--nk', dark ? '#FBF4EC' : '#2E2A26'); root.style.setProperty('--nb', dark ? '#1E2238' : '#F8F3EA');
    setRitual(h < 6.2 ? -1 : LM.rit.findIndex(r => h >= r.h[0] && h < r.h[1]) );
    $('#sh').style.opacity = h > 6 ? 0 : .6;
  };
  const dayP = () => { const r = day.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / (day.offsetHeight - innerHeight))); };
  const dayFx = () => { if (dragging) return; render(H0 + dayP() * (H1 - H0 - .01)); nav.classList.toggle('solid', day.getBoundingClientRect().bottom < 70); };
  /* drag the sun: maps angle to hour, then scrolls the page to match */
  let dragging = false;
  const fromPointer = e => { const r = $('#dial').getBoundingClientRect(); let a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); let h = ((a + Math.PI / 2) / (Math.PI * 2)) * 24 + 12; h = ((h % 24) + 24) % 24; if (h < H0) h = h < 2.5 ? H1 - .01 : H0; return Math.min(H1 - .01, h); };
  sun.addEventListener('pointerdown', e => { dragging = true; sun.setPointerCapture(e.pointerId); });
  sun.addEventListener('pointermove', e => { if (!dragging) return; const h = fromPointer(e); render(h); const y = day.offsetTop + (h - H0) / (H1 - H0) * (day.offsetHeight - innerHeight); lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); });
  const end = () => { dragging = false; }; sun.addEventListener('pointerup', end); sun.addEventListener('pointercancel', end);
  sun.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const h = Math.max(H0, Math.min(H1 - .01, hour + (e.key === 'ArrowRight' ? 1 : -1))); const y = day.offsetTop + (h - H0) / (H1 - H0) * (day.offsetHeight - innerHeight); lenis ? lenis.scrollTo(y) : scrollTo(0, y); });
  addEventListener('scroll', dayFx, { passive: true }); dayFx();

  /* ---------- ritual cards */
  const fmt = h => `${String(h).padStart(2, '0')}:00`;
  $('#rcards').innerHTML = LM.rit.map(r => `<article class="rc" style="--c:${r.col}"><div class="im"><img src="img/${r.img}.webp" alt="Lumet ${r.n}" loading="lazy" width="1500" height="1484"><span class="time">${fmt(r.h[0])} to ${fmt(r.h[1])}</span></div><div class="bd"><h3>${r.n}</h3><p>${r.d}</p><ul>${r.ing.map(i => { const p = i.split(/ (?=[\d.]+ ?[a-zµ])/); return `<li><span>${p[0]}</span><b>${p[1] || ''}</b></li>`; }).join('')}</ul><p class="pr"><i></i>$${r.p.toFixed(2)} a sachet</p></div></article>`).join('');

  /* ---------- weekly organiser */
  const grid = $('#grid'), tray = $('#tray'), state = {};
  const PK = k => { const r = LM.rit.find(x => x.k === k); return `<span class="pk" style="--c:${r.col}" title="${r.n}"></span>`; };
  tray.innerHTML = LM.rit.map(r => `<button type="button" class="sach" data-k="${r.k}" aria-pressed="false" style="--c:${r.col}"><span class="pk"></span>${r.n}</button>`).join('');
  let g = '<span class="corner"></span>' + LM.days.map(d => `<span class="h">${d}</span>`).join('');
  LM.slots.forEach((s, si) => { g += `<span class="rl">${s}</span>` + LM.days.map((d, di) => `<button type="button" class="slot" data-id="${si}-${di}" style="--hint:${LM.rit[si].col}" aria-label="${d} ${s.toLowerCase()}, empty"></button>`).join(''); });
  grid.innerHTML = g;
  const draw = () => {
    $$('.slot', grid).forEach(sl => { const k = state[sl.dataset.id]; sl.classList.toggle('full', !!k); sl.innerHTML = k ? PK(k) : ''; const [si, di] = sl.dataset.id.split('-'); sl.setAttribute('aria-label', `${LM.days[di]} ${LM.slots[si].toLowerCase()}, ${k ? LM.rit.find(r => r.k === k).n + '. Tap to remove' : 'empty'}`); });
    const n = Object.values(state).filter(Boolean).length; $('#bn').textContent = n; $('#bp').setAttribute('stroke-dasharray', `${n / 21 * 100} 100`);
    let tot = 0; $('#bl').innerHTML = LM.rit.map(r => { const c = Object.values(state).filter(k => k === r.k).length; tot += c * r.p; return `<li style="--c:${r.col}"><i></i>${r.n}<b>${c}</b></li>`; }).join('');
    $('#bt').textContent = '$' + tot.toFixed(2); $('#bm').textContent = '';
  };
  let armed = null;
  const arm = k => { armed = armed === k ? null : k; $$('.sach', tray).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === armed)); grid.classList.toggle('armed', !!armed); };
  grid.addEventListener('click', e => { const sl = e.target.closest('.slot'); if (!sl) return; const id = sl.dataset.id; if (armed) { state[id] = armed; } else if (state[id]) { delete state[id]; } draw(); });
  /* pointer drag from the tray */
  let drag = null, ghost = null, over = null;
  tray.addEventListener('pointerdown', e => { const b = e.target.closest('.sach'); if (!b) return; drag = { k: b.dataset.k, x: e.clientX, y: e.clientY, moved: false, b }; b.setPointerCapture(e.pointerId); });
  tray.addEventListener('pointermove', e => {
    if (!drag) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    if (!drag.moved) { drag.moved = true; ghost = document.createElement('div'); ghost.className = 'ghostp'; ghost.innerHTML = PK(drag.k); ghost.firstChild.style.width = '46px'; ghost.firstChild.style.height = '58px'; document.body.appendChild(ghost); }
    ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
    const el = document.elementFromPoint(e.clientX, e.clientY), sl = el && el.closest('.slot'); if (over && over !== sl) over.classList.remove('over'); over = sl; if (sl) sl.classList.add('over');
  });
  const drop = () => { if (!drag) return; if (drag.moved) { if (over) { state[over.dataset.id] = drag.k; over.classList.remove('over'); draw(); } ghost && ghost.remove(); ghost = null; } else arm(drag.k); drag = null; over = null; };
  tray.addEventListener('pointerup', drop); tray.addEventListener('pointercancel', drop);
  tray.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.sach')) { e.preventDefault(); arm(e.target.closest('.sach').dataset.k); } });
  $('#fill').addEventListener('click', () => { LM.slots.forEach((s, si) => LM.days.forEach((d, di) => state[`${si}-${di}`] = LM.rit[si].k)); draw(); });
  $('#clear').addEventListener('click', () => { Object.keys(state).forEach(k => delete state[k]); draw(); });
  $('#order').addEventListener('click', () => { const n = Object.values(state).filter(Boolean).length; $('#bm').textContent = n ? `Packed: ${n} sachets, labelled by day. Ships Monday.` : 'Place at least one sachet first.'; });
  state['0-0'] = 'g'; state['0-1'] = 'g'; state['2-0'] = 'n'; draw();

  /* ---------- facts + faq */
  $('#facts').innerHTML = LM.facts.map(f => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('');
  $$('.pin').forEach(p => p.tabIndex = 0);
  $('#faql').innerHTML = LM.faq.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="lq${i}">${q[0]}</button><div class="a" id="lq${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#faql').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
})();

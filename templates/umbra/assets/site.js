(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  let VW = innerWidth, VH = innerHeight;

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); } }));

  /* ---------- the black hole, drawn live with WebGL */
  const cv = $('#gl'), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  const hero = $('.hero'), stage = $('#stage');
  let heroOn = true; new IntersectionObserver(es => heroOn = es[0].isIntersecting).observe(hero);
  const FS = `
precision highp float;
uniform vec2 R; uniform float T, Z, INC, SPIN; uniform vec2 M;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * n(p); p = p * 2.03 + 1.7; a *= .5; } return s; }
vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
vec3 stars(vec2 p){
  vec3 c = vec3(0.);
  for (int k = 0; k < 2; k++){
    float sc = k == 0 ? 60. : 140.;
    vec2 g = floor(p * sc), f = fract(p * sc) - .5;
    float r = h(g + float(k) * 7.);
    vec2 o = vec2(h(g + 1.3), h(g + 4.1)) - .5;
    float d = length(f - o * .7);
    float b = step(.92, r) * smoothstep(.09, 0., d) * (k == 0 ? 1.2 : .6);
    c += b * mix(vec3(1., .85, .7), vec3(.75, .85, 1.), h(g + 9.));
  }
  return c;
}
vec3 ramp(float t){ return mix(mix(vec3(.35, .05, 0.), vec3(1., .42, .08), smoothstep(0., .5, t)), vec3(1., .93, .78), smoothstep(.45, 1., t)); }
float diskTex(vec2 d, float dr){
  vec2 q = rot(d, -T * .35 / (dr * 3. + .25) + SPIN);
  float f = fbm(q * 7.) * .7 + fbm(vec2(dr * 26., atan(q.y, q.x) * 2.)) * .5;
  return f;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * R) / R.y;
  uv /= Z;
  float rs = .13;
  float r = length(uv);
  vec2 m = (M - .5 * R) / R.y / Z;
  vec2 dm = uv - m; float rm = length(dm);
  vec2 bg = uv * (1. + rs * rs * 2.2 / (r * r + 1e-4)) ;
  bg += dm * .0014 / (rm * rm + .0015);
  vec3 col = stars(bg * .8 + vec2(T * .003, 0.)) * smoothstep(rs * 1.05, rs * 2.2, r);
  col += vec3(.06, .025, .01) * smoothstep(1.2, 0., r);
  // tilted disk
  float si = INC;
  vec2 d = vec2(uv.x, uv.y / si);
  float dr = length(d);
  float rin = rs * 1.45, rout = rs * 4.6;
  float band = smoothstep(rin, rin * 1.25, dr) * (1. - smoothstep(rout * .55, rout, dr));
  float tex = diskTex(d, dr);
  float dop = 1. + .75 * (-d.x / (dr + 1e-4));
  float heat = clamp(band * (tex * 1.25) * (1.3 - dr / rout) * dop, 0., 1.6);
  vec3 disk = ramp(clamp(heat, 0., 1.)) * heat * 1.6;
  // lensed far side: a bright arc hugging the shadow
  float lr = rs * 1.42, lw = rs * .38;
  float lb = exp(-pow((r - lr) / lw, 2.)) ;
  vec2 lq = rot(uv, -T * .5 + SPIN);
  float lt = fbm(lq * 14. + 3.) * .9 + .3;
  float ld = 1. + .7 * (-uv.x / (r + 1e-4));
  float lens = lb * lt * ld * (.55 + .45 * smoothstep(-.2, .9, abs(uv.y) / (r + 1e-4)));
  vec3 arc = ramp(clamp(lens, 0., 1.)) * lens * 1.5;
  // photon ring
  float pr = exp(-pow((r - rs * 1.04) / (rs * .03), 2.)) * (1.1 + .5 * (-uv.x / (r + 1e-4)));
  float outside = smoothstep(rs * .985, rs * 1.015, r);
  bool front = uv.y < 0.;
  col = col * outside + arc * outside + vec3(1., .82, .62) * pr * outside;
  if (front) col += disk; else col += disk * outside;
  col = 1. - exp(-col * 1.35);
  col = pow(col, vec3(.95));
  gl_FragColor = vec4(col, 1.);
}`;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  let U = {}, glOK = !!gl;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); glOK = false; } return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['R', 'T', 'Z', 'INC', 'SPIN', 'M'].forEach(k => U[k] = gl.getUniformLocation(pg, k));
  }
  let SC = 1, QS = 1, slow = 0;
  const TOUCH = matchMedia('(hover: none)').matches;
  let lastW = 0;
  const sizeGL = force => {
    VW = innerWidth; VH = innerHeight;
    // phones: the address bar changes the height while scrolling; re-creating the canvas then makes it flash, so only react to width changes
    if (!force && TOUCH && lastW === cv.clientWidth && cv.width) return;
    lastW = cv.clientWidth;
    const cap = TOUCH ? 720 : 1100;
    SC = Math.min(1, cap / Math.max(cv.clientWidth, 1)) * Math.min(devicePixelRatio, TOUCH ? 1 : 1.25) * QS;
    cv.width = Math.round(cv.clientWidth * SC); cv.height = Math.round(cv.clientHeight * SC);
    if (gl) gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    sizeO();
  };

  // interaction: drag to tilt and spin, cursor bends the stars
  let inc = .24, tInc = .24, spin = 0, tSpin = 0, mx = -9999, my = -9999, dragging = false, sx = 0, sy = 0, si0 = 0, ss0 = 0;
  cv.addEventListener('pointerdown', e => { dragging = true; cv.classList.add('drag'); sx = e.clientX; sy = e.clientY; si0 = tInc; ss0 = tSpin; $('#drag').style.opacity = 0; });
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (dragging) { tSpin = ss0 + (e.clientX - sx) * .006; tInc = clamp(si0 + (e.clientY - sy) * .0012, .07, .62); } }, { passive: true });
  addEventListener('pointerup', () => { dragging = false; cv.classList.remove('drag'); });

  /* ---------- agents orbiting the hole (2D overlay) */
  const oc = $('#orbits'), ox = oc.getContext('2d');
  const sizeO = () => { const d = Math.min(devicePixelRatio, 1.5); oc.width = oc.clientWidth * d; oc.height = oc.clientHeight * d; ox.setTransform(d, 0, 0, d, 0, 0); };
  const sats = UM.agents.map((a, i) => ({ ...a, ang: i / UM.agents.length * Math.PI * 2, rad: 2.3 + (i % 3) * .55, sp: .18 + (i % 4) * .03, fall: 0, sx: 0, sy: 0 }));
  const sparks = [];
  oc.style.pointerEvents = 'none';
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) return;
    let best = null, bd = 40; sats.forEach(s => { const d = Math.hypot(s.sx - x, s.sy - y); if (d < bd) { bd = d; best = s; } });
    if (best && !best.fall) { best.fall = .001; $('#pinline').textContent = `${best.n} sent a task into the core`; }
  });

  /* ---------- hero scroll: fall toward the horizon */
  const h1a = $('.h1a'), h1b = $('.h1b'), hl = $('.hl'), cue = $('.cue'), flash = $('#flash'), inside = $('#inside'), dist = $('#dist'), incl = $('#incl');
  let zoom = 1, lt = performance.now();
  const frame = now => {
    const raw = now - lt, dt = Math.min(.05, raw / 1000); lt = now;
    if (!TOUCH && heroOn && raw > 24) { if (++slow > 20 && QS > .45) { QS *= .8; slow = 0; sizeGL(true); } } else slow = Math.max(0, slow - 1);
    if (heroOn) {
      const r = hero.getBoundingClientRect(), SH = stage.clientHeight, p = clamp(-r.top / (hero.offsetHeight - SH));
      const tz = 1 + Math.pow(smooth(0, .82, p), 2.2) * 26; zoom += (tz - zoom) * .12;
      inc += (tInc - inc) * .08; spin += (tSpin - spin) * .08;
      h1a.style.transform = `translate3d(${-p * 30}vw,0,0)`; h1b.style.transform = `translate3d(${p * 30}vw,0,0)`;
      const fo = 1 - smooth(.05, .3, p); h1a.style.opacity = h1b.style.opacity = hl.style.opacity = cue.style.opacity = fo;
      hl.style.pointerEvents = fo < .2 ? 'none' : '';
      flash.style.opacity = smooth(.72, .86, p);
      inside.style.opacity = smooth(.8, .9, p);
      dist.innerHTML = `r = ${(24 / zoom).toFixed(2)} r<sub>s</sub>`;
      incl.textContent = `tilt ${Math.round(inc / .62 * 45)}°`;
      if (glOK && p < .9) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); gl.uniform2f(U.R, gl.drawingBufferWidth, gl.drawingBufferHeight); gl.uniform1f(U.T, now / 1000); gl.uniform1f(U.Z, zoom); gl.uniform1f(U.INC, inc); gl.uniform1f(U.SPIN, spin);
        const rr = cv.getBoundingClientRect(); gl.uniform2f(U.M, (mx - rr.left) * gl.drawingBufferWidth / rr.width, (rr.bottom - my) * gl.drawingBufferHeight / rr.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      // orbiting agents
      const W = oc.clientWidth, H = oc.clientHeight, cx = W / 2, cy = H / 2, unit = H * .13 * zoom;
      ox.clearRect(0, 0, W, H);
      if (p < .5) {
        ox.font = '500 12px Geist, sans-serif'; ox.textBaseline = 'middle';
        sats.forEach(s => {
          if (s.fall) { s.fall = Math.min(1, s.fall + dt * .55); if (s.fall >= 1) { s.fall = 0; s.rad = 2.3 + Math.random() * 1.1; sparks.push({ t: 0 }); } }
          const rad = s.rad * (1 - (s.fall ? Math.pow(s.fall, .7) * .86 : 0));
          s.ang += dt * s.sp * (s.fall ? 4 : 1) / Math.max(.4, rad * .5);
          const x = cx + Math.cos(s.ang + spin) * rad * unit / 1 * .9, y = cy + Math.sin(s.ang + spin) * rad * unit * inc * 1.05;
          const behind = Math.sin(s.ang + spin) < 0 && Math.hypot(x - cx, (y - cy) / Math.max(inc, .1)) < unit * 1.05;
          s.sx = x; s.sy = y;
          const a = (1 - smooth(.15, .45, p)) * (behind ? .15 : 1) * (s.fall ? 1 - s.fall * .8 : 1);
          ox.globalAlpha = a;
          ox.fillStyle = s.c; ox.beginPath(); ox.arc(x, y, 3.2, 0, 7); ox.fill();
          ox.fillStyle = 'rgba(241,235,227,.85)'; ox.fillText(s.n, x + 8, y);
        });
        ox.globalAlpha = 1;
        sparks.forEach(sp => { sp.t += dt; const a = Math.max(0, 1 - sp.t / .8); ox.strokeStyle = `rgba(255,170,90,${a})`; ox.lineWidth = 2; ox.beginPath(); ox.arc(cx, cy, unit * (1.05 + sp.t * .9), 0, 7); ox.stroke(); });
        while (sparks.length && sparks[0].t > .8) sparks.shift();
      }
    }
    requestAnimationFrame(frame);
  };
  sizeGL(true); addEventListener('resize', () => sizeGL());
  if (!glOK) stage.style.background = 'radial-gradient(circle at 50% 50%,#000 12%,#ff8a3d 13%,#3a1404 22%,#000 40%)';
  requestAnimationFrame(frame);

  /* ---------- fleet orbit with gravity */
  const satsEl = $('#sats'), orbit = $('#orbit'), gv = $('#gv');
  const fleet = UM.agents.map((a, i) => { const e = document.createElement('div'); e.className = 'sat'; e.innerHTML = `<i style="background:${a.c}"></i>${a.n}<span class="job">${a.job}</span>`; satsEl.appendChild(e); return { e, ang: i / UM.agents.length * Math.PI * 2, ring: i % 3, hover: false }; });
  fleet.forEach(f => { f.e.addEventListener('pointerenter', () => f.hover = true); f.e.addEventListener('pointerleave', () => f.hover = false); });
  let grav = .55, orbOn = false; new IntersectionObserver(es => orbOn = es[0].isIntersecting).observe(orbit);
  gv.oninput = () => { grav = gv.value / 100; $('#gvv').textContent = gv.value + '%'; };
  const pins = UM.agents.map(a => `${a.n} is ${a.job.charAt(0).toLowerCase() + a.job.slice(1)}`); let pi = 0;
  setInterval(() => { if (orbOn) $('#pinline').textContent = pins[pi++ % pins.length]; }, 2600);
  let olt = performance.now();
  const orbitTick = now => {
    const dt = Math.min(.05, (now - olt) / 1000); olt = now;
    if (orbOn) {
      const S = orbit.clientWidth / 600, base = [130, 200, 270];
      fleet.forEach(f => {
        const rr = base[f.ring] * (1.05 - grav * .45);
        if (!f.hover) f.ang += dt * (.25 + grav * .9) * (300 / rr) * .35;
        const x = 300 + Math.cos(f.ang) * rr, y = 300 + Math.sin(f.ang) * rr;
        f.e.style.transform = `translate3d(${x * S}px,${y * S}px,0) translate(-50%,-50%)`;
      });
    }
    requestAnimationFrame(orbitTick);
  };
  requestAnimationFrame(orbitTick);

  /* ---------- console */
  const routes = $('#routes'), q = $('#q'), pstate = $('#pstate'), eta = $('#eta');
  let tok = 0;
  const pick = text => { const t = text.toLowerCase(); return /refund|ticket|support/.test(t) ? 'refund' : /report|week|summary|kpi/.test(t) ? 'report' : /lead|sales|follow/.test(t) ? 'lead' : /contract|legal|clause/.test(t) ? 'contract' : 'any'; };
  const run = async text => {
    const my = ++tok; q.textContent = text; pstate.textContent = 'planning'; routes.innerHTML = ''; eta.textContent = '';
    const plan = UM.routes[pick(text)];
    for (const [a, job] of plan) { await new Promise(r => setTimeout(r, 420)); if (my !== tok) return; routes.insertAdjacentHTML('beforeend', `<li><b>${a}</b><span>${job}</span><i></i></li>`); }
    pstate.textContent = 'running'; const m = 8 + Math.round(text.length / 4) % 30; eta.textContent = `ETA ${m} min · $${(m * .021).toFixed(2)} · ${plan.length} agents`;
    const lis = $$('li', routes);
    for (const li of lis) { await new Promise(r => setTimeout(r, 900)); if (my !== tok) return; li.classList.add('ok'); }
    pstate.textContent = 'done, waiting for your review';
  };
  $('#sugg').innerHTML = UM.suggestions.map(s => `<button type="button">${s}</button>`).join('');
  $$('#sugg button').forEach(b => b.onclick = () => run(b.textContent));
  $('#ask').addEventListener('submit', e => { e.preventDefault(); const v = $('#askin').value.trim(); if (v) { run(v); $('#askin').value = ''; } });
  $$('#ttabs button').forEach(b => b.onclick = () => { $$('#ttabs button').forEach(x => x.classList.toggle('on', x === b)); const k = b.textContent; if (k === 'Approve') lenis.scrollTo('#guard', { offset: -20 }); if (k === 'Trace' || k === 'Replay') lenis.scrollTo('#traces', { offset: -20 }); });
  let started = false; new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; run(UM.suggestions[0]); } }, { threshold: .4 }).observe($('.term'));

  /* ---------- hold to approve */
  const hold = $('#hold'), hfill = $('#hfill'), ht = $('#ht'); let hp = 0, holding = false, hdone = false;
  const startH = e => { if (hdone) { hdone = false; hp = 0; hold.classList.remove('done'); ht.textContent = 'Hold to approve'; } holding = true; e.preventDefault(); };
  const stopH = () => holding = false;
  hold.addEventListener('pointerdown', startH); addEventListener('pointerup', stopH); hold.addEventListener('pointerleave', stopH);
  hold.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') startH(e); }); hold.addEventListener('keyup', stopH);
  $('#rej').onclick = () => { hp = 0; hdone = false; hold.classList.remove('done'); ht.textContent = 'Rejected · Billing will hold the refunds'; setTimeout(() => ht.textContent = 'Hold to approve', 2200); };
  let hlt = performance.now();
  const holdTick = now => { const dt = (now - hlt) / 1000; hlt = now; if (!hdone) { hp = clamp(hp + (holding ? dt / 1.2 : -dt * 2)); hfill.style.transform = `scaleX(${hp})`; if (holding) ht.textContent = hp < 1 ? 'Keep holding…' : ht.textContent; if (hp >= 1) { hdone = true; holding = false; hold.classList.add('done'); ht.textContent = 'Approved · refunds going out'; } else if (!holding && hp === 0) ht.textContent = 'Hold to approve'; } requestAnimationFrame(holdTick); };
  requestAnimationFrame(holdTick);

  /* ---------- trace waterfall with scrubber */
  const wf = $('#wf'), END = 2650;
  wf.innerHTML = UM.trace.map(([n, a, b]) => `<div class="wr"><span>${n}</span><div class="tr"><i class="bar" style="left:${a / END * 100}%;width:${(b - a) / END * 100}%"></i></div></div>`).join('') + '<i class="cursor" id="cur"></i>';
  const wrs = $$('.wr', wf), cur = $('#cur'), scrub = $('#scrub');
  const setT = ms => {
    wrs.forEach((w, i) => { const [, a, b] = UM.trace[i]; w.classList.toggle('on', ms >= b); w.classList.toggle('now', ms >= a && ms < b); });
    const tr = $('.tr', wrs[0]); const left = tr.offsetLeft, width = tr.offsetWidth; cur.style.left = (left + ms / END * width) + 'px';
    const tokens = UM.trace.reduce((s, [, a, b, t]) => s + (ms >= b ? t : ms > a ? t * (ms - a) / (b - a) : 0), 0);
    $('#tel').textContent = (ms / 1000).toFixed(2) + 's'; $('#ttok').textContent = Math.round(tokens).toLocaleString(); $('#tcost').textContent = '$' + (tokens * .0000035).toFixed(3);
  };
  scrub.oninput = () => { playing = false; setT(scrub.value / 1000 * END); };
  let playing = false, pt = 0;
  const play = () => { playing = true; pt = performance.now(); const step = now => { if (!playing) return; const ms = Math.min(END, (now - pt) * .9); scrub.value = ms / END * 1000; setT(ms); if (ms < END) requestAnimationFrame(step); else playing = false; }; requestAnimationFrame(step); };
  $('#replay').onclick = play; setT(0);
  new IntersectionObserver(es => { if (es[0].isIntersecting && scrub.value == 0) play(); }, { threshold: .5 }).observe(wf);
  addEventListener('resize', () => setT(scrub.value / 1000 * END));

  /* ---------- numbers */
  const nio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; nio.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', st = performance.now(); const k = now => { const t = clamp((now - st) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - t, 3))) + s; if (t < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); }), { threshold: .5 });
  $$('.numbers b').forEach(b => nio.observe(b));

  /* ---------- pricing + faq */
  $('#plans').innerHTML = UM.plans.map(p => `<div class="plan${p.hot ? ' hot' : ''}"><span class="pn mono">${p.n}</span><span class="pp">${p.p}${/\d/.test(p.p) ? '<small>/ month</small>' : ''}</span><span class="pd">${p.d}</span><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a href="#pricing">${p.hot ? 'Start free trial' : p.p === 'Custom' ? 'Talk to an engineer' : 'Start free'}</a></div>`).join('');
  $('#qa').innerHTML = UM.faq.map(([qq, a]) => `<div class="qi"><button type="button">${qq}<span>+</span></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');

  /* ---------- final: particles spiralling in */
  const fc = $('#fin'), fx = fc.getContext('2d'); let fOn = false; new IntersectionObserver(es => fOn = es[0].isIntersecting).observe(fc);
  const P = Array.from({ length: 420 }, () => ({ a: Math.random() * 7, r: .2 + Math.random() * .9, s: .2 + Math.random() * .6 }));
  const sizeF = () => { fc.width = fc.clientWidth; fc.height = fc.clientHeight; }; sizeF(); addEventListener('resize', sizeF);
  let flt = performance.now();
  const fin = now => { const dt = Math.min(.05, (now - flt) / 1000); flt = now; if (fOn) { const W = fc.width, H = fc.height, cx = W / 2, cy = H / 2, R0 = Math.max(W, H) * .6; fx.fillStyle = 'rgba(5,4,3,.22)'; fx.fillRect(0, 0, W, H); P.forEach(p => { p.a += dt * p.s / (p.r + .08); p.r -= dt * .05 * p.s; if (p.r < .06) { p.r = .9 + Math.random() * .2; p.a = Math.random() * 7; } const x = cx + Math.cos(p.a) * p.r * R0, y = cy + Math.sin(p.a) * p.r * R0 * .42; const hot = 1 - p.r; fx.fillStyle = `rgba(255,${140 + hot * 100 | 0},${60 + hot * 120 | 0},${.25 + hot * .7})`; fx.fillRect(x, y, 1.6 + hot * 1.4, 1.6 + hot * 1.4); }); fx.fillStyle = '#000'; fx.beginPath(); fx.ellipse(cx, cy, R0 * .07, R0 * .07, 0, 0, 7); fx.fill(); } requestAnimationFrame(fin); };
  requestAnimationFrame(fin);
})();

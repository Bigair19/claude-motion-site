(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let VH = innerHeight; addEventListener('resize', () => VH = innerHeight);
  const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < VH; };

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80 }); } }));
  $('#annx').onclick = () => $('#ann').remove();

  /* ---------- a school of liquid glass fish swimming over the photo (WebGL) */
  const panel = $('#panel'), cv = $('#lens'), gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false });
  const NF = 8;
  const FS = `
precision highp float;
#define NF ${NF}
uniform sampler2D TX; uniform vec2 R, IMG; uniform float S;
uniform vec4 F[NF]; uniform vec4 G[NF]; uniform vec3 C[NF];
vec2 cover(vec2 uv){ float ra = R.x / R.y, ia = IMG.x / IMG.y; vec2 s = ra > ia ? vec2(1., ia / ra) : vec2(ra / ia, 1.); return (uv - .5) * s + .5; }
float sdE(vec2 p, vec2 r){ float k = length(p / r); return (k - 1.) * min(r.x, r.y); }
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
vec2 fish(vec2 p, vec4 f, vec4 g){
  vec2 d = p - f.xy; float c = cos(f.z), s = sin(f.z);
  vec2 q = vec2(c * d.x + s * d.y, -s * d.x + c * d.y) / (f.w * S);
  q.y += sin(g.x - q.x * .05) * smoothstep(10., -80., q.x) * 9.;
  vec2 b = q; b.y *= 1. + smoothstep(10., -60., q.x) * 1.1;
  float body = sdE(b - vec2(4., 0.), vec2(60., 32.));
  vec2 t = q - vec2(-64., 0.);
  float tail = max(sdE(t + vec2(10., 0.), vec2(26., 38.)), -sdE(t + vec2(34., 0.), vec2(22., 26.)));
  tail = max(tail, t.x - 4.);
  float top = sdE(q - vec2(-6., 30.), vec2(24., 10.));
  float pec = sdE(q - vec2(14., -22.), vec2(12., 6.));
  float r = smin(smin(smin(body, tail, 15.), top, 8.), pec, 6.);
  float eye = length(q - vec2(40., 9.)) - 4.2;
  return vec2(r, eye) * f.w * S;
}
float field(vec2 p, out vec3 tint, out float eye){
  float d = 1e5; vec3 acc = vec3(0.); float wsum = 0.; eye = 1e5;
  for (int i = 0; i < NF; i++){
    float rough = length(p - F[i].xy) - 105. * F[i].w * S;
    vec2 fi = rough > 40. * S ? vec2(rough, 1e5) : fish(p, F[i], G[i]); float di = fi.x;
    d = smin(d, di, 18. * S);
    eye = min(eye, fi.y);
    float w = exp(-max(di, 0.) / (18. * S)); acc += C[i] * w; wsum += w;
  }
  tint = acc / max(wsum, 1e-4);
  return d;
}
float fieldOnly(vec2 p){ vec3 t; float e; return field(p, t, e); }
vec3 tex(vec2 uv){ return texture2D(TX, cover(clamp(uv, 0., 1.))).rgb; }
void main(){
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / R; uv.y = 1. - uv.y;
  vec3 base = tex(uv);
  vec3 tint; float eye; float d = field(px, tint, eye);
  if (d > 30. * S) { gl_FragColor = vec4(base, 1.); return; }
  float e = 1.5;
  vec2 n = normalize(vec2(fieldOnly(px + vec2(e, 0.)) - d, fieldOnly(px + vec2(0., e)) - d) + 1e-5);
  float band = 22. * S;
  float k = smoothstep(-band, 0., d);
  vec2 off = -n * pow(k, 2.) * 34. * S / R; off.y = -off.y;
  vec2 m = uv + (uv - .5) * -.03;
  vec3 ref = vec3(tex(m + off).r, tex(m + off * 1.2).g, tex(m + off * 1.4).b);
  ref = mix(ref, ref * tint * 1.35 + tint * .12, .55);
  float light = clamp(dot(n, normalize(vec2(-.6, .8))), 0., 1.);
  float rim = smoothstep(-3. * S, 0., d) * (1. - smoothstep(0., 1.5, d));
  ref += rim * (.35 + .65 * light) * .85;
  ref += pow(k, 5.) * light * .22;
  float inside = 1. - smoothstep(-.8, .8, d);
  float shadow = smoothstep(26. * S, 0., d) * (1. - inside) * .14;
  ref = mix(ref, vec3(.12, .1, .12), (1. - smoothstep(-1., 1., eye)) * .85 * inside);
  gl_FragColor = vec4(mix(base * (1. - shadow), ref, inside), 1.);
}`;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  let U = {}, ok = !!gl, imgReady = false, IW = 1, IH = 1;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); ok = false; } return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['TX', 'R', 'IMG', 'S', 'F', 'G', 'C'].forEach(k => U[k] = gl.getUniformLocation(pg, k));
    const img = new Image(); img.src = $('.fallback').currentSrc || $('.fallback').src;
    img.onload = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); IW = img.naturalWidth; IH = img.naturalHeight; imgReady = true; };
  }
  if (!ok) cv.style.display = 'none';
  if (matchMedia('(hover: none)').matches) $('.hint').innerHTML = '<span>◐</span> Tap the photo to scatter the glass fish';
  const hexv = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const COLS = ['#FF7A59', '#7FB2E5', '#FFC09A', '#B9A3E8', '#8ED6B8', '#F49AB6', '#FFE08A', '#9CC4F0'].map(hexv);
  const colArr = new Float32Array(COLS.flat());
  let DP = 1, QS = 1, ft = 16, lastF = performance.now(), W = 1, H = 1;
  const size = () => { DP = Math.min(devicePixelRatio, 1.5) * Math.min(1, 950 / Math.max(1, cv.clientWidth)) * QS; cv.width = Math.round(cv.clientWidth * DP); cv.height = Math.round(cv.clientHeight * DP); W = cv.width; H = cv.height; if (gl) gl.viewport(0, 0, W, H); };
  size(); addEventListener('resize', size);
  // fish live in panel CSS pixels; converted to canvas pixels when drawn
  const fishes = Array.from({ length: NF }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .1, vy: (Math.random() - .5) * .1, a: 0, ph: Math.random() * 6, sz: .7 + (i % 4) * .14 + Math.random() * .12, seed: Math.random() * 100 }));
  let mx = .5, my = .5, hover = false, pmx = .5, pmy = .5, scatterT = 0, sx = .5, sy = .5, lastT = performance.now();
  const rel = e => { const r = panel.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  panel.addEventListener('pointermove', e => { [mx, my] = rel(e); hover = true; });
  panel.addEventListener('pointerleave', () => hover = false);
  panel.addEventListener('pointerdown', e => { if (e.target.closest('.app')) return; [sx, sy] = rel(e); scatterT = 1; });
  const Fa = new Float32Array(NF * 4), Ga = new Float32Array(NF * 4);
  const tick = now => {
    const dt = Math.min(.033, (now - lastT) / 1000); lastT = now;
    ft = ft * .92 + (now - lastF) * .08; lastF = now;
    if (ft > 24 && QS > .5) { QS = Math.max(.5, QS - .15); ft = 16; size(); }
    if (ok && imgReady && vis(panel)) {
      const t = now / 1000, asp = W / H;
      const cmv = Math.hypot(mx - pmx, my - pmy) / Math.max(dt, .001); pmx = mx; pmy = my;
      scatterT *= Math.pow(.2, dt);
      fishes.forEach((f, i) => {
        // wander target on a slow loop of its own
        let tx = .5 + Math.cos(t * .11 + f.seed) * .42 + Math.sin(t * .07 + f.seed * 2) * .05;
        let ty = .5 + Math.sin(t * .13 + f.seed * 1.7) * .4;
        if (hover) { const ang = i / NF * 6.283 + t * .6; tx = mx + Math.cos(ang) * .2; ty = my + Math.sin(ang) * .2 * asp; }
        let ax = (tx - f.x) * .6, ay = (ty - f.y) * .6;
        // keep apart
        fishes.forEach(o => { if (o === f) return; const dx = f.x - o.x, dy = (f.y - o.y) / asp, d2 = dx * dx + dy * dy; if (d2 < .006) { ax += dx / (d2 + .001) * .004; ay += dy / (d2 + .001) * .004; } });
        // dart away from a fast cursor or a click
        if (hover && cmv > 1.2) { const dx = f.x - mx, dy = (f.y - my) / asp, d = Math.hypot(dx, dy); if (d < .16) { ax += dx / d * 3; ay += dy / d * 3; } }
        if (scatterT > .05) { const dx = f.x - sx, dy = (f.y - sy) / asp, d = Math.hypot(dx, dy) + .02; ax += dx / d * scatterT * 6; ay += dy / d * scatterT * 6; }
        f.vx += ax * dt; f.vy += ay * dt;
        const sp = Math.hypot(f.vx, f.vy), mxs = .32 + scatterT * .6, mns = .04;
        if (sp > mxs) { f.vx *= mxs / sp; f.vy *= mxs / sp; } else if (sp < mns) { f.vx *= mns / (sp + 1e-5); f.vy *= mns / (sp + 1e-5); }
        f.x += f.vx * dt; f.y += f.vy * dt;
        f.x = Math.min(1.08, Math.max(-.08, f.x)); f.y = Math.min(1.08, Math.max(-.08, f.y));
        const ta = Math.atan2(-f.vy * H, f.vx * W); let da = ta - f.a; da = Math.atan2(Math.sin(da), Math.cos(da)); f.a += da * Math.min(1, dt * 5);
        f.ph += dt * (4 + Math.hypot(f.vx, f.vy) * 30);
        Fa.set([f.x * W, H - f.y * H, f.a, f.sz], i * 4); Ga.set([f.ph, 0, 0, 0], i * 4);
      });
      const S = Math.max(.55, Math.min(1.05, cv.clientWidth / 1300)) * DP;
      gl.uniform1i(U.TX, 0); gl.uniform2f(U.R, W, H); gl.uniform2f(U.IMG, IW, IH); gl.uniform1f(U.S, S);
      gl.uniform4fv(U.F, Fa); gl.uniform4fv(U.G, Ga); gl.uniform3fv(U.C, colArr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* ---------- meet banner: drifting sky, words rise, agents report back along glowing wires */
  const meet = $('#meet'), mp = $('#mpanel'), mimg = $('#mimg'), wires = $('#wires'), mmk = $('#mmk'), chips = $$('.chip', mp);
  new IntersectionObserver(es => { if (es[0].isIntersecting && !meet.classList.contains('in')) { meet.classList.add('in'); setTimeout(buildWires, 1500); } }, { threshold: .3 }).observe(mp);
  let wpaths = [], dots = [], mxp = 0, myp = 0, cmx = 0, cmy = 0;
  const buildWires = () => {
    const R = mp.getBoundingClientRect(), m = mmk.getBoundingClientRect();
    const ox = m.left + m.width / 2 - R.left, oy = m.top + m.height / 2 - R.top;
    wires.innerHTML = chips.map(c => { const r = c.getBoundingClientRect(), tx = r.left - R.left, ty = r.top + r.height / 2 - R.top, mid = (ox + tx) / 2; return `<path d="M${ox} ${oy} C${mid} ${oy} ${mid} ${ty} ${tx} ${ty}"/>`; }).join('') + chips.map(() => '<circle class="wd" r="3.5" cx="-20" cy="-20"/>').join('');
    wpaths = $$('path', wires); dots = $$('.wd', wires).map((el, i) => ({ el, t: -1 - i * .7, len: wpaths[i].getTotalLength() }));
  };
  document.fonts.ready.then(() => setTimeout(buildWires, 1800)); addEventListener('resize', () => setTimeout(buildWires, 200));
  mp.addEventListener('pointermove', e => { const r = mp.getBoundingClientRect(); mxp = (e.clientX - r.left) / r.width - .5; myp = (e.clientY - r.top) / r.height - .5; });
  mp.addEventListener('pointerleave', () => { mxp = myp = 0; });
  const msgs = [n => `${n} invoices chased`, (n, k) => ['Weekly report ready', 'Board summary drafted', 'Q4 numbers checked', 'Churn list updated'][k % 4], n => `${n} replies drafted`];
  const cnt = [14, 0, 9];
  const arrive = i => { // a dot reached chip i: it updates
    const c = chips[i], t = $('.ct', c); cnt[i] += i === 1 ? 1 : 1 + (Math.random() * 3 | 0);
    c.classList.add('bump'); t.classList.remove('flip'); void t.offsetWidth; t.textContent = msgs[i](cnt[i], cnt[i]); t.classList.add('flip');
    mmk.classList.add('ping'); setTimeout(() => { c.classList.remove('bump'); mmk.classList.remove('ping'); }, 380);
  };
  let lastM = performance.now();
  const meetTick = now => {
    const dt = Math.min(.05, (now - lastM) / 1000); lastM = now;
    const r = mp.getBoundingClientRect();
    if (r.bottom > 0 && r.top < VH) {
      const sp = (r.top + r.height / 2 - VH / 2) / VH;
      cmx += (mxp - cmx) * .06; cmy += (myp - cmy) * .06;
      mimg.style.transform = `scale(1.14) translate3d(${(-cmx * 2.2).toFixed(2)}%,${(sp * 5 - cmy * 2).toFixed(2)}%,0)`;
      chips.forEach((c, i) => c.style.translate = `${(cmx * (14 + i * 8)).toFixed(1)}px ${(cmy * (10 + i * 6)).toFixed(1)}px`);
      if (meet.classList.contains('in') && dots.length) dots.forEach((d, i) => {
        d.t += dt * .42;
        if (d.t >= 0 && d.t <= 1) { const p = wpaths[i].getPointAtLength(d.t * d.len); d.el.setAttribute('cx', p.x.toFixed(1)); d.el.setAttribute('cy', p.y.toFixed(1)); }
        if (d.t > 1) { d.el.setAttribute('cx', -20); arrive(i); d.t = -1.2 - Math.random() * 1.6; }
      });
    }
    requestAnimationFrame(meetTick);
  };
  requestAnimationFrame(meetTick);

  /* ---------- dashboard */
  $('#rows').innerHTML = CA.rows.map(([a, r, s, v]) => `<div class="tr"><span>${a}</span><span>${r}</span><span>${s}</span><span>${v}</span></div>`).join('');
  const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const b = e.target, n = +b.dataset.n, s = b.dataset.s || '', pre = b.dataset.p || '', st = performance.now(); const k = now => { const t = clamp((now - st) / 1500); b.textContent = pre + Math.round(n * (1 - Math.pow(1 - t, 3))).toLocaleString() + s; if (t < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); }), { threshold: .4 });
  $$('[data-n]').forEach(b => cio.observe(b));

  $$('.ap button').forEach(b => b.onclick = () => { b.classList.add('done'); b.textContent = 'Approved ✓'; });
  $$('.seg i').forEach(x => x.onclick = () => $$('.seg i').forEach(y => y.classList.toggle('on', y === x)));

  /* ---------- new agent card types itself */
  const wd = $('#wd'); let typed = false;
  const typeTask = async () => { wd.textContent = ''; for (const ch of CA.task) { wd.textContent += ch; await wait(24); } };
  new IntersectionObserver(es => { if (es[0].isIntersecting && !typed) { typed = true; typeTask(); } }, { threshold: .5 }).observe(wd);
  const steps = ['Next: connect apps', 'Next: set limits', 'Ready to launch']; let si = 0;
  $('#cont').onclick = () => { si = (si + 1) % 3; $('#nstep').textContent = steps[si]; $$('#newagent .dots i').forEach((d, i) => d.classList.toggle('on', i <= si)); $('#cont').textContent = si === 2 ? 'Launch ✦' : 'Continue →'; if (si === 0) typeTask(); };

  /* ---------- approval */
  $('#appr .okb').onclick = () => { $('#res').textContent = 'Approved. Reminder sent to Northwind Ltd.'; $('#res').style.color = '#2f8f5b'; };
  $('#appr .dec').onclick = () => { $('#res').textContent = 'Declined. The agent will skip this one.'; $('#res').style.color = '#b4452a'; };

  /* ---------- live activity */
  const feed = $('#feed'); let fi = 0;
  const pushF = () => { const [a, b, c] = CA.feed[fi++ % CA.feed.length]; const li = document.createElement('li'); li.innerHTML = `<b>${a}</b><em>just now</em><span>${b}</span>`; feed.prepend(li); while (feed.children.length > 6) feed.lastElementChild.remove(); };
  for (let i = 0; i < 5; i++) pushF();
  setInterval(() => { if (vis(feed)) pushF(); }, 2400);

  /* ---------- build an agent */
  const bout = $('#bout');
  const build = async text => {
    const B = CA.build.find(b => b.k.test(text.toLowerCase()));
    bout.innerHTML = `<div class="bh"><span class="mk"><i></i><i></i><i></i><i></i></span><b>${B.name}</b></div><p style="color:#6E6A64;font-size:14px;margin-top:6px">“${text.replace(/</g, '&lt;')}”</p><div class="bapps"></div><ol class="bsteps"></ol>`;
    for (const a of B.apps) { await wait(250); $('.bapps', bout).insertAdjacentHTML('beforeend', `<span>${a}</span>`); }
    for (const s of B.steps) { await wait(380); $('.bsteps', bout).insertAdjacentHTML('beforeend', `<li>${s}</li>`); }
    await wait(300); bout.insertAdjacentHTML('beforeend', '<span class="blive">Agent ready · waiting for your first approval</span>');
  };
  $('#bsugg').innerHTML = CA.bsugg.map(s => `<button type="button">${s}</button>`).join('');
  $$('#bsugg button').forEach(b => b.onclick = () => { $('#bin').value = b.textContent; build(b.textContent); });
  $('#bform').addEventListener('submit', e => { e.preventDefault(); const v = $('#bin').value.trim(); if (v) build(v); });

  /* ---------- quotes, pricing, faq */
  $('#qg').innerHTML = CA.quotes.map(([q, n, r]) => `<figure class="qq"><p>“${q}”</p><div class="w"><i></i><div>${n}<small>${r}</small></div></div></figure>`).join('');
  let yearly = 0; const bill = $('#bill'), pill = $('i', bill);
  const renderP = () => $('#plans').innerHTML = CA.plans.map(p => `<div class="plan${p.hot ? ' hot' : ''}"><span class="pn">${p.n}</span><span class="pp">$${yearly ? Math.round(p.m * .8) : p.m}<small>/ user / month</small></span><span class="pd">${p.d}</span><ul>${p.f.map(f => `<li>${f}</li>`).join('')}</ul><a href="#pricing">${p.m ? 'Start free trial' : 'Start for free'}</a></div>`).join('');
  const movePill = () => { const b = $('button.on', bill); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
  $$('button', bill).forEach(b => b.onclick = () => { $$('button', bill).forEach(x => x.classList.toggle('on', x === b)); yearly = +b.dataset.y; renderP(); movePill(); });
  renderP(); document.fonts.ready.then(movePill); movePill(); addEventListener('resize', movePill);
  $('#qa').innerHTML = CA.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<i>+</i></button><div class="ans"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');
})();

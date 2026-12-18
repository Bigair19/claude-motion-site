(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const HOVER = matchMedia('(hover: hover)').matches;
  let VH = innerHeight; addEventListener('resize', () => VH = innerHeight);
  const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > -50 && r.top < VH + 50; };

  const lenis = new Lenis({ lerp: .1, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80 }); } }));

  /* =========================================================
     A tooth made of liquid glass, raymarched in WebGL.
     It can grow an implant, wear a clear aligner or whiten.
     ========================================================= */
  const FS = `
precision highp float;
uniform vec2 R; uniform float T, YAW, PIT, IMP, ALN, WHT; uniform vec3 TINT;
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }
float sdRoundBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float sdCap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - r; }
float sdRC(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 ba = b - a; float l2 = dot(ba, ba), rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1. / l2;
  vec3 pa = p - a; float y = dot(pa, ba), z = y - l2; vec3 xv = pa * l2 - ba * y;
  float x2 = dot(xv, xv), y2 = y * y * l2, z2 = z * z * l2, k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
float crown(vec3 p){
  float d = sdRoundBox(p - vec3(0., .4, 0.), vec3(.6, .32, .48), .3);
  float c = min(min(length(p - vec3(.34, .78, .23)) - .3, length(p - vec3(-.34, .78, .23)) - .3), min(length(p - vec3(.34, .78, -.22)) - .29, length(p - vec3(-.34, .78, -.22)) - .29));
  d = smin(d, c, .2);
  d = smax(d, -sdCap(p, vec3(-.6, 1.02, 0.), vec3(.6, 1.02, 0.), .1), .14);
  d = smax(d, -sdCap(p, vec3(0., 1.02, -.55), vec3(0., 1.02, .55), .08), .12);
  return d;
}
float roots(vec3 p){
  vec3 q = p; q.x += sin(p.y * 2.2) * .04;
  float a = sdRC(q, vec3(.27, .1, 0.), vec3(.22, -.78, .03), .25, .07);
  float b = sdRC(q, vec3(-.27, .1, 0.), vec3(-.24, -.74, -.03), .25, .07);
  return smin(a, b, .12);
}
float screw(vec3 p){
  float r = .17 + .035 * sin(p.y * 30. + atan(p.z, p.x));
  float d = max(length(p.xz) - r, abs(p.y + .38) - .42);
  d = smin(d * .6, sdCap(p, vec3(0., -.78, 0.), vec3(0., -.8, 0.), .1), .05);
  return min(d, max(length(p.xz) - .2, abs(p.y - .02) - .08));
}
vec2 map(vec3 p){
  p.yz *= rot(PIT); p.xz *= rot(YAW);
  p.y += sin(T * 1.1) * .03;
  float cr = crown(p);
  float rt = mix(roots(p), screw(p), IMP);
  float tooth = smin(cr, rt, mix(.16, .05, IMP));
  float sh = max(abs(cr - .075) - .016, .1 - p.y) + (1. - ALN) * .6;
  return sh < tooth ? vec2(sh, 1.) : vec2(tooth, 0.);
}
vec3 env(vec3 d){
  vec3 c = mix(vec3(.07, .14, .3), vec3(.45, .63, .9), smoothstep(-.55, .15, d.y));
  c = mix(c, vec3(.92, .96, 1.), smoothstep(.3, .95, d.y));
  c += vec3(1.) * smoothstep(.955, .985, dot(d, normalize(vec3(.62, .38, .68)))) * 1.6;
  c += vec3(.85, .92, 1.) * smoothstep(.045, .0, abs(d.x + .42)) * smoothstep(-.1, .3, d.y) * .9;
  c += vec3(1., .72, .82) * pow(max(dot(d, normalize(vec3(-.75, -.05, .55))), 0.), 4.) * .45;
  c += vec3(.6, .85, 1.) * pow(max(dot(d, normalize(vec3(.2, -.3, -1.))), 0.), 3.) * .3;
  return c;
}
vec3 nrm(vec3 p){ const vec2 k = vec2(1., -1.); float e = .002; return normalize(k.xyy * map(p + k.xyy * e).x + k.yyx * map(p + k.yyx * e).x + k.yxy * map(p + k.yxy * e).x + k.xxx * map(p + k.xxx * e).x); }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * R) / R.y;
  vec3 ro = vec3(0., .12, 3.3), rd = normalize(vec3(uv * 1.05, -1.6));
  float b = dot(ro, rd), c = dot(ro, ro) - 1.55 * 1.55, disc = b * b - c;
  if (disc < 0.) { gl_FragColor = vec4(0.); return; }
  float sq = sqrt(disc), t = max(-b - sq, 0.), tEnd = -b + sq, md = 1e5; vec2 h = vec2(1.); bool hit = false;
  for (int i = 0; i < 52; i++) { h = map(ro + rd * t); md = min(md, h.x); if (h.x < .0015) { hit = true; break; } t += h.x * .9; if (t > tEnd) break; }
  if (!hit) { float a = smoothstep(.012, 0., md) * .6; gl_FragColor = vec4(vec3(.9, .95, 1.) * a, a); return; }
  vec3 p = ro + rd * t, n = nrm(p);
  float fr = pow(1. - max(dot(n, -rd), 0.), 3.);
  vec3 tint = vec3(.92, .97, 1.08);
  vec3 refr = env(refract(rd, n, .72)) * tint;
  vec3 refl = env(reflect(rd, n));
  float fc = max(dot(n, -rd), 0.);
  vec3 col = mix(refr * (.68 + .42 * fc) * vec3(1.02, 1.02, 1.04), refl, .06 + fr * .9);
  col += vec3(1., .82, .9) * pow(1. - fc, 6.) * .35;
  col += (.5 + .5 * cos(6.283 * (fr * 1.4 + vec3(0., .33, .67)))) * fr * .18;
  col = mix(col, vec3(.8, .88, 1.), .12 * (1. - fr));
  vec3 L = normalize(vec3(.5, .75, .45));
  vec3 por = TINT * (.6 + .4 * max(dot(n, L), 0.)) + pow(max(dot(reflect(rd, n), L), 0.), 40.) * .9 + fr * .25 * env(reflect(rd, n));
  col = mix(col, por, WHT * .82);
  if (h.y > .5) { col = mix(env(refract(rd, n, .9)), refl, .25 + fr * .6) * vec3(.95, 1., 1.05); col += .06; }
  gl_FragColor = vec4(col, 1.);
}`;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const teeth = [];
  const makeTooth = el => {
    const cv = $('canvas', el), gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return null;
    let ok = true; const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); ok = false; } return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ['R', 'T', 'YAW', 'PIT', 'IMP', 'ALN', 'WHT', 'TINT'].forEach(k => U[k] = gl.getUniformLocation(pg, k));
    const T = { el, cv, gl, U, ok, qs: 1, yaw: .6, tyaw: .6, pit: .12, tpit: .12, vy: 0, imp: 0, aln: 0, wht: 0, timp: 0, taln: 0, twht: 0, tint: [1, .96, .86], ttint: [1, .96, .86], drag: null, last: 0 };
    T.size = () => { const w = el.clientWidth, d = Math.min(devicePixelRatio, 1, 430 / Math.max(w, 1)) * T.qs; cv.width = Math.round(w * d); cv.height = Math.round(el.clientHeight * d); gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); };
    T.size();
    el.addEventListener('pointerdown', e => { T.drag = { x: e.clientX, y: e.clientY, yaw: T.tyaw, pit: T.tpit, pt: performance.now() }; if (e.pointerType === 'mouse') el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!T.drag) return; const dx = e.clientX - T.drag.x, dy = e.clientY - T.drag.y; if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) return; T.tyaw = T.drag.yaw + dx * .012; T.tpit = clamp(T.drag.pit + dy * .006, -.5, .7); });
    addEventListener('pointerup', () => T.drag = null);
    teeth.push(T); return T;
  };
  const SHADES = { B1: [1, .99, .95], A1: [1, .97, .9], B2: [.99, .96, .86], D2: [.97, .94, .86], A2: [.99, .94, .82], C1: [.96, .94, .86], C2: [.95, .91, .8], D4: [.94, .9, .78], A3: [.97, .9, .74], D3: [.94, .89, .76], B3: [.97, .9, .7], 'A3.5': [.95, .86, .68], B4: [.95, .87, .64], C3: [.9, .85, .72], A4: [.91, .81, .62], C4: [.86, .78, .62] };
  const t1 = makeTooth($('#t1')), t2 = makeTooth($('#t2')), t3 = makeTooth($('#t3'));
  if (t3) { t3.twht = 1; t3.tyaw = -.4; }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => teeth.forEach(t => t.size()), 150); });
  let lt = performance.now(), ft = 16, lf = lt;
  const loop = now => {
    const dt = Math.min(.05, (now - lt) / 1000); lt = now;
    ft = ft * .92 + (now - lf) * .08; lf = now;
    teeth.forEach(T => {
      if (!T.ok || !vis(T.el)) return;
      if (ft > 26 && T.qs > .55 && now - T.last > 1500) { T.qs = Math.max(.55, T.qs - .15); T.size(); T.last = now; ft = 16; }
      if (!T.drag) T.tyaw += dt * .35;
      const k = 1 - Math.exp(-dt * 6);
      T.yaw += (T.tyaw - T.yaw) * k; T.pit += (T.tpit - T.pit) * k;
      T.imp += (T.timp - T.imp) * (1 - Math.exp(-dt * 4)); T.aln += (T.taln - T.aln) * (1 - Math.exp(-dt * 4)); T.wht += (T.twht - T.wht) * (1 - Math.exp(-dt * 4));
      for (let i = 0; i < 3; i++) T.tint[i] += (T.ttint[i] - T.tint[i]) * k;
      const g = T.gl, U = T.U;
      g.uniform2f(U.R, g.drawingBufferWidth, g.drawingBufferHeight); g.uniform1f(U.T, now / 1000); g.uniform1f(U.YAW, T.yaw); g.uniform1f(U.PIT, T.pit);
      g.uniform1f(U.IMP, T.imp); g.uniform1f(U.ALN, T.aln); g.uniform1f(U.WHT, T.wht); g.uniform3f(U.TINT, T.tint[0], T.tint[1], T.tint[2]);
      g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3);
    });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  if (!HOVER) $('.hint').textContent = 'Swipe sideways to turn the tooth';

  /* ---------- treatments carousel drives the second tooth */
  const car = $('#car'), dots = $('#dots'); let ti = 1;
  car.innerHTML = AL.treat.map((t, i) => `<article class="g tc" data-i="${i}"><span class="go">→</span><h3>${t.t}</h3><p>${t.d}</p><div class="tags">${t.tags.map(x => `<span>${x}</span>`).join('')}</div></article>`).join('');
  dots.innerHTML = AL.treat.map((_, i) => `<button type="button" aria-label="${AL.treat[i].t}"></button>`).join('');
  const cards = $$('.tc', car);
  const showT = i => {
    ti = (i + cards.length) % cards.length;
    const W = car.clientWidth, off = Math.min(W * .36, 420);
    cards.forEach((c, k) => { let d = k - ti; if (d > 2) d -= cards.length; if (d < -2) d += cards.length; const a = Math.abs(d); c.style.transform = `translateX(calc(-50% + ${d * off}px)) scale(${1 - a * .14})`; c.style.opacity = a > 1 ? 0 : a ? .5 : 1; c.style.filter = a ? 'blur(1.5px)' : ''; c.style.zIndex = 10 - a; c.style.pointerEvents = a > 1 ? 'none' : ''; });
    $$('button', dots).forEach((b, k) => b.classList.toggle('on', k === ti));
    const m = AL.treat[ti].m; if (t2) { t2.timp = m === 1 ? 1 : 0; t2.taln = m === 2 ? 1 : 0; t2.twht = m === 3 ? 1 : 0; t2.ttint = [1, .99, .97]; }
    $('#tcap').textContent = AL.treat[ti].cap;
  };
  cards.forEach(c => c.onclick = () => showT(+c.dataset.i));
  $$('button', dots).forEach((b, k) => b.onclick = () => showT(k));
  let sx = null; car.addEventListener('pointerdown', e => sx = e.clientX); car.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) showT(ti + (e.clientX < sx ? 1 : -1)); sx = null; });
  showT(1); addEventListener('resize', () => showT(ti));
  let auto = setInterval(() => { if (vis(car)) showT(ti + 1); }, 4800); car.addEventListener('pointerdown', () => clearInterval(auto));

  /* ---------- shade finder tints the third tooth */
  const sr = $('#srange'), names = AL.shades;
  $('#sscale').innerHTML = `<span>Lighter · ${names[0]}</span><span>Darker · ${names[names.length - 1]}</span>`;
  const shade = () => { const i = +sr.value, n = names[i], goal = Math.max(0, i - (i > 9 ? 6 : i > 4 ? 4 : 2)); $('#sname').textContent = n; $('#sgoal').textContent = names[goal]; $('#ssess').textContent = i > 9 ? 3 : i > 4 ? 2 : 1; $('#sstep').textContent = (i - goal) + ' shade' + (i - goal === 1 ? '' : 's'); if (t3) t3.ttint = SHADES[n]; };
  sr.addEventListener('input', shade); shade();

  /* ---------- clinics and booking */
  let clinic = null, day = null, time = null;
  $('#cgrid').innerHTML = AL.clinics.map(([c, a, ad], i) => `<div class="g cl tilt" data-i="${i}"><small>${a}</small><b>${c}</b><p>${ad}</p><span class="pk">Book here →</span></div>`).join('');
  $('#bcl').innerHTML = AL.clinics.map(([c], i) => `<button type="button" data-i="${i}">${c}</button>`).join('');
  const pickClinic = i => { clinic = i; $$('.cl').forEach(c => c.classList.toggle('on', +c.dataset.i === i)); $$('#bcl button').forEach(b => b.classList.toggle('on', +b.dataset.i === i)); $('#bclinic').textContent = `${AL.clinics[i][0]}, ${AL.clinics[i][2]}`; renderTimes(); sum(); };
  $$('.cl').forEach(c => c.onclick = () => { pickClinic(+c.dataset.i); lenis.scrollTo('#book', { offset: -80 }); });
  $$('#bcl button').forEach(b => b.onclick = () => pickClinic(+b.dataset.i));
  const now = new Date(), wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ds = []; for (let i = 1; ds.length < 7; i++) { const d = new Date(now); d.setDate(now.getDate() + i); if (d.getDay() !== 0) ds.push(d); }
  $('#days').innerHTML = ds.map((d, i) => `<button type="button" data-i="${i}"><small>${wd[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('');
  $$('#days button').forEach(b => b.onclick = () => { day = +b.dataset.i; $$('#days button').forEach(x => x.classList.toggle('on', x === b)); time = null; renderTimes(); sum(); });
  const renderTimes = () => { $('#times').innerHTML = AL.times.map((t, i) => { const taken = day !== null && ((i * 7 + day * 3 + (clinic || 0)) % 5 === 0); return `<button type="button" class="${taken ? 'x' : ''}${time === i ? ' on' : ''}" data-i="${i}">${t}</button>`; }).join(''); $$('#times button').forEach(b => b.onclick = () => { time = +b.dataset.i; renderTimes(); sum(); }); };
  const sum = () => { const ok = clinic !== null && day !== null && time !== null; const d = day !== null ? ds[day] : null; $('#bsum span').textContent = ok ? `${AL.clinics[clinic][0]} · ${wd[d.getDay()]} ${d.getDate()} ${mo[d.getMonth()]} · ${AL.times[time]}` : clinic === null ? 'Choose a clinic, a day and a time' : day === null ? 'Now choose a day' : 'Now choose a time'; $('#bconf').disabled = !ok; $('#bsum').classList.toggle('ok', ok); };
  renderTimes(); sum();
  $('#bconf').onclick = () => { const s = $('#bsum span').textContent; $('#bsum').innerHTML = `<span>✓ Booked: ${s}. A confirmation is on its way by email.</span>`; };

  /* ---------- reviews, faq, tilt */
  const rv = AL.reviews.map(([q, n]) => `<div class="g rc"><p>“${q}”</p><span>★★★★★ · ${n}</span></div>`).join(''); $('#rv').innerHTML = rv + rv;
  $('#qa').innerHTML = AL.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<i>+</i></button><div class="an"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');
  if (HOVER) $$('.tilt').forEach(el => { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`; }); el.addEventListener('pointerleave', () => el.style.transform = ''); });
})();

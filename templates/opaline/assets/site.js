(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const HOVER = matchMedia('(hover: hover)').matches;
  let VW = innerWidth, VH = innerHeight;
  const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < VH; };

  const lenis = new Lenis({ lerp: .09, smoothWheel: true, syncTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  const drawer = $('#drawer'), menu = $('#menu');
  menu.onclick = () => { drawer.classList.toggle('open'); menu.classList.toggle('open'); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); drawer.classList.remove('open'); menu.classList.remove('open'); lenis.scrollTo(t, { offset: -40 }); } }));

  /* ---------- backdrop: warm dark field with the photographs behind their sections; a frosted copy dresses every glass panel */
  const bg = $('#bg'), bgc = $('#bgc'), IM = {};
  ['portrait', 'room', 'serum', 'doctor', 'after'].forEach(k => { const i = new Image(); i.src = `img/${k}.webp`; i.onload = () => sched(); IM[k] = i; });
  let DOCW = 1, DOCH = 1, pt;
  const sched = () => { clearTimeout(pt); pt = setTimeout(paint, 80); };
  const cover = (c, img, x, y, w, h, px = .5, py = .5) => { const s = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * s, ih = img.naturalHeight * s; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(img, x + (w - iw) * px, y + (h - ih) * py, iw, ih); c.restore(); };
  const paint = () => {
    DOCW = document.documentElement.clientWidth; bg.style.height = '0px'; DOCH = document.documentElement.scrollHeight; bg.style.height = DOCH + 'px';
    const SC = .5, w = Math.round(DOCW * SC), h = Math.round(DOCH * SC); bgc.width = w; bgc.height = h;
    const c = bgc.getContext('2d'); c.fillStyle = '#0D0B0A'; c.fillRect(0, 0, w, h);
    const R = el => { const r = el.getBoundingClientRect(); return [r.left * SC, (r.top + scrollY) * SC, r.width * SC, r.height * SC]; };
    const place = (sel, key, px, py, a = 1) => { const el = $(sel), img = IM[key]; if (!el || !img.complete || !img.naturalWidth) return; const [x, y, ww, hh] = R(el); c.globalAlpha = a; cover(c, img, x, y, ww, hh, px, py); c.globalAlpha = 1; };
    place('.hpic', 'portrait', .6, .3); place('.pimg', 'room', .5, .5); place('.eimg', 'doctor', .62, .3); place('.bimg', 'after', .5, .4); place('.cimg', 'serum', .5, .5, .4);
    for (let i = 0; i < Math.ceil(DOCH / 700); i++) { const x = ((i * .41 + .2) % 1) * w, y = (i * 700 + 350) * SC, r = 420 * SC, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(217,181,126,.13)'); g.addColorStop(1, 'rgba(217,181,126,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    const hp = $('.hpic').getBoundingClientRect(); const fg = c.createLinearGradient(hp.left * SC, 0, (hp.left + hp.width * .45) * SC, 0); fg.addColorStop(0, '#0D0B0A'); fg.addColorStop(1, 'rgba(13,11,10,0)'); c.fillStyle = fg; c.fillRect(hp.left * SC - 2, 0, hp.width * .45 * SC + 2, (hp.bottom + scrollY) * SC);
    const f = document.createElement('canvas'), fw = Math.round(w / 2), fh = Math.round(h / 2); f.width = fw; f.height = fh;
    const fc = f.getContext('2d'); fc.filter = 'blur(16px) saturate(1.2) brightness(1.1)'; fc.drawImage(bgc, -24, -24, fw + 48, fh + 48);
    const url = f.toDataURL('image/jpeg', .8);
    $$('.g').forEach(el => { if (el.classList.contains('fixed') || el.classList.contains('knob')) return; const r = el.getBoundingClientRect(); el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = `${DOCW}px ${DOCH}px`; el.style.backgroundPosition = `${-r.left}px ${-(r.top + scrollY)}px`; });
  };
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { VW = innerWidth; VH = innerHeight; paint(); }, 200); });
  document.fonts.ready.then(sched); setTimeout(paint, 1600);

  if (HOVER) $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.transform = `perspective(1000px) rotateX(${((.5 - y) * 5).toFixed(2)}deg) rotateY(${((x - .5) * 6).toFixed(2)}deg)`; el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  });

  /* ---------- hero: a drop of liquid glass that looks into the portrait (WebGL) */
  const hpic = $('#hpic'), cv = $('#lens'), gl = cv.getContext('webgl', { antialias: true });
  const FS = `
precision highp float;
uniform sampler2D TX; uniform vec2 R, IMG, P1, P2, V, POS; uniform float S;
vec2 cover(vec2 uv){ float ra = R.x / R.y, ia = IMG.x / IMG.y; vec2 s = ra > ia ? vec2(1., ia / ra) : vec2(ra / ia, 1.); vec2 o = (1. - s) * POS; return uv * s + o; }
float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float field(vec2 p){
  vec2 d = p - P1; float sp = length(V); vec2 dir = sp > .001 ? V / sp : vec2(1., 0.);
  float st = clamp(sp * .0008, 0., .4);
  vec2 q = vec2(dot(d, dir), dot(d, vec2(-dir.y, dir.x))); q.x /= 1. + st; q.y /= 1. - st * .5;
  float a = sdBox(q, vec2(105., 150.) * S, 105. * S);
  float b = length(p - P2) - 38. * S;
  return smin(a, b, 50. * S);
}
vec3 tex(vec2 uv){ return texture2D(TX, cover(clamp(uv, 0., 1.))).rgb; }
void main(){
  vec2 px = gl_FragCoord.xy; vec2 uv = px / R; uv.y = 1. - uv.y;
  float d = field(px); vec3 base = tex(uv);
  float e = 1.5; vec2 n = normalize(vec2(field(px + vec2(e, 0.)) - field(px - vec2(e, 0.)), field(px + vec2(0., e)) - field(px - vec2(0., e))) + 1e-5);
  float k = smoothstep(-26. * S, 0., d);
  vec2 off = -n * pow(k, 2.) * 40. * S / R; off.y = -off.y;
  vec2 c = P1 / R; c.y = 1. - c.y; vec2 m = c + (uv - c) * .86;
  vec3 ref = vec3(tex(m + off).r, tex(m + off * 1.2).g, tex(m + off * 1.4).b);
  ref = ref * vec3(1.06, 1.02, .96) + vec3(.03, .02, .0);
  float light = clamp(dot(n, normalize(vec2(-.6, .8))), 0., 1.);
  float rim = smoothstep(-3. * S, 0., d) * (1. - smoothstep(0., 1.5, d));
  ref += rim * (.3 + .7 * light) * vec3(1., .93, .8) * .9 + pow(k, 6.) * light * .2;
  float inside = 1. - smoothstep(-.8, .8, d);
  float sh = smoothstep(24. * S, 0., d) * (1. - inside) * .25;
  gl_FragColor = vec4(mix(base * (1. - sh), ref, inside), 1.);
}`;
  let ok = !!gl, U = {}, ready = false, IW = 1, IH = 1;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); ok = false; } return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    ['TX', 'R', 'IMG', 'P1', 'P2', 'V', 'POS', 'S'].forEach(k => U[k] = gl.getUniformLocation(pg, k));
    const img = new Image(); img.src = 'img/portrait.webp';
    img.onload = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); IW = img.naturalWidth; IH = img.naturalHeight; ready = true; };
  }
  if (!ok) cv.style.display = 'none';
  if (!HOVER) $('#hint').textContent = 'Drag across the portrait to look through the glass';
  let DP = 1, QS = 1, ftm = 16, lf = performance.now();
  const size = () => { DP = Math.min(devicePixelRatio, 1.5) * Math.min(1, 1100 / Math.max(1, cv.clientWidth)) * QS; cv.width = Math.round(cv.clientWidth * DP); cv.height = Math.round(cv.clientHeight * DP); if (gl) gl.viewport(0, 0, cv.width, cv.height); };
  size(); addEventListener('resize', size);
  let tx = 0, ty = 0, p1x = 0, p1y = 0, v1x = 0, v1y = 0, p2x = 0, p2y = 0, v2x = 0, v2y = 0, hov = false, init = false, lt = performance.now();
  hpic.addEventListener('pointermove', e => { const r = hpic.getBoundingClientRect(); tx = (e.clientX - r.left) * DP; ty = (e.clientY - r.top) * DP; hov = true; });
  hpic.addEventListener('pointerleave', () => hov = false);
  const lens = now => {
    const dt = Math.min(.033, (now - lt) / 1000); lt = now;
    ftm = ftm * .92 + (now - lf) * .08; lf = now;
    if (ftm > 24 && QS > .5) { QS = Math.max(.5, QS - .15); ftm = 16; size(); init = false; }
    if (ok && ready && vis(hpic)) {
      const W = cv.width, H = cv.height, S = Math.max(.5, Math.min(1.1, cv.clientWidth / 1100)) * DP;
      if (!init) { p1x = p2x = W * .6; p1y = p2y = H * .4; init = true; }
      if (!hov) { const t = now / 1000; tx = W * (.58 + Math.cos(t * .35) * .16); ty = H * (.38 + Math.sin(t * .5) * .14); }
      v1x += ((tx - p1x) * 110 - v1x * 15) * dt; v1y += ((ty - p1y) * 110 - v1y * 15) * dt; p1x += v1x * dt; p1y += v1y * dt;
      v2x += ((p1x - p2x) * 55 - v2x * 10) * dt; v2y += ((p1y - p2y) * 55 - v2y * 10) * dt; p2x += v2x * dt; p2y += v2y * dt;
      gl.uniform1i(U.TX, 0); gl.uniform2f(U.R, W, H); gl.uniform2f(U.IMG, IW, IH); gl.uniform2f(U.POS, .6, .3); gl.uniform1f(U.S, S);
      gl.uniform2f(U.P1, p1x, H - p1y); gl.uniform2f(U.P2, p2x, H - p2y); gl.uniform2f(U.V, v1x, -v1y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(lens);
  };
  requestAnimationFrame(lens);

  /* ---------- words light up as you read */
  const words = $('#words');
  const wrapW = node => { [...node.childNodes].forEach(n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) f.appendChild(document.createTextNode(t)); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.appendChild(s); } }); n.replaceWith(f); } else wrapW(n); }); };
  wrapW(words); const ws = $$('.w', words);
  const pimg = $('.pimg img');
  const scrollFx = () => {
    const r = words.getBoundingClientRect(), p = clamp((VH * .85 - r.top) / (r.height + VH * .35), 0, 1), n = Math.round(p * ws.length);
    ws.forEach((w, i) => w.classList.toggle('on', i < n));
    const pr = pimg.parentElement.getBoundingClientRect(); if (pr.bottom > 0 && pr.top < VH) pimg.style.transform = `scale(1.12) translateY(${((pr.top + pr.height / 2 - VH / 2) / VH * -6).toFixed(2)}%)`;
    requestAnimationFrame(scrollFx);
  };
  requestAnimationFrame(scrollFx);

  /* ---------- treatment library */
  const lib = $('#lib'), sets = $('#sets'), pill = $('i', sets);
  const showSet = k => { lib.innerHTML = OP.sets[k].map(([n, t, s], i) => `<a class="g tc tilt" href="#consult" style="animation-delay:${i * .06}s"><span class="n">${n}</span><h3>${t}</h3><small>${s}</small><span class="ln"></span></a>`).join(''); paint(); if (HOVER) $$('.tc', lib).forEach(el => { el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.transform = `perspective(1000px) rotateX(${((.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - .5) * 7).toFixed(2)}deg)`; el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); }); el.addEventListener('pointerleave', () => el.style.transform = ''); }); $$('a', lib).forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo('#consult', { offset: -40 }); $('#tsel').value = $('h3', a).textContent; })); };
  const movePill = () => { const b = $('button.on', sets); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
  $$('button', sets).forEach(b => b.onclick = () => { $$('button', sets).forEach(x => x.classList.toggle('on', x === b)); movePill(); showSet(+b.dataset.s); });
  showSet(0); document.fonts.ready.then(movePill); movePill();

  /* ---------- method */
  const dread = $('#dread'), mdesc = $('#mdesc'), dcase = $('#dcase');
  const showStep = i => { const S = OP.steps[i]; $$('#msteps button').forEach((b, k) => b.classList.toggle('on', k === i)); mdesc.textContent = S.d; dcase.textContent = S.c; dread.innerHTML = S.r.map(([l, v]) => `<div class="dr"><div><span>${l}</span><b>${v}%</b></div><i style="--v:0%"></i></div>`).join(''); requestAnimationFrame(() => requestAnimationFrame(() => $$('i', dread).forEach((el, k) => el.style.setProperty('--v', S.r[k][1] + '%')))); };
  $$('#msteps button').forEach(b => b.onclick = () => showStep(+b.dataset.i));
  showStep(0);
  let mi = 0, auto = setInterval(() => { if (vis($('#dossier'))) { mi = (mi + 1) % 3; showStep(mi); } }, 5200);
  $('#msteps').addEventListener('click', () => clearInterval(auto));

  /* ---------- before / after with a glass handle */
  const ba = $('.bimg'), chips = $('#chips');
  let bx = 50, btx = 50, dragging = false;
  const setX = e => { const r = ba.getBoundingClientRect(); btx = clamp((e.clientX - r.left) / r.width * 100, 3, 97); };
  ba.addEventListener('pointerdown', e => { dragging = true; ba.setPointerCapture(e.pointerId); setX(e); });
  ba.addEventListener('pointermove', e => { if (dragging || e.pointerType === 'mouse') setX(e); });
  ba.addEventListener('pointerup', () => dragging = false);
  const baTick = () => { bx += (btx - bx) * .14; ba.style.setProperty('--x', bx.toFixed(2) + '%'); requestAnimationFrame(baTick); };
  requestAnimationFrame(baTick);
  new IntersectionObserver(es => { if (es[0].isIntersecting) { btx = 20; setTimeout(() => btx = 78, 700); setTimeout(() => btx = 50, 1500); } }, { threshold: .5 }).observe(ba);
  chips.innerHTML = OP.cases.map((c, i) => `<button type="button" class="${i ? '' : 'on'}">${c[0]}</button>`).join('');
  $$('button', chips).forEach((b, i) => b.onclick = () => { $$('button', chips).forEach(x => x.classList.toggle('on', x === b)); const [, t, m, pos] = OP.cases[i]; $('#bcase').textContent = t; $('#bmeta').textContent = m; $$('img', ba).forEach(im => { im.style.objectPosition = pos; im.style.transform = `scale(${1 + i * .12})`; }); btx = 25; setTimeout(() => btx = 50, 500); });

  /* ---------- faq + form */
  $('#qa').innerHTML = OP.faq.map(([q, a]) => `<div class="qi"><button type="button">${q}<i>+</i></button><div class="an"><div><p>${a}</p></div></div></div>`).join('');
  $$('.qi').forEach(x => $('button', x).onclick = () => { const o = x.classList.contains('open'); $$('.qi').forEach(y => y.classList.remove('open')); if (!o) x.classList.add('open'); });
  $('.qi').classList.add('open');
  $('#tsel').innerHTML = '<option value="">Choose a treatment</option>' + OP.sets.flat().map(([, t]) => `<option>${t}</option>`).join('');
  $('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target; f.style.minHeight = f.offsetHeight + 'px'; f.innerHTML = '<div class="sent"><h3>Thank <em>you.</em></h3><p>Our medical team will call you within one working day to arrange your private consultation.</p></div>'; });
})();

/* SIPSY live hero bottle — spins on drag, follows the cursor, turns with scroll, relabels on flavour change.
   Built to site/assets/hero3d.js with esbuild (three.js is bundled, MIT). */
import * as THREE from 'three';
import { bottle, relabel, studioEnv, FLAVOURS } from './model.js';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function start() {
  const host = document.querySelector('#b3d'); if (!host) return;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); R.setClearColor(0, 0); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(R.domElement);
  const sc = new THREE.Scene(); sc.environment = studioEnv(R);
  const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(-4, 5, 6); sc.add(key);
  const rim = new THREE.DirectionalLight(0xfff0e0, 1.4); rim.position.set(5, 2, -3); sc.add(rim); sc.add(new THREE.HemisphereLight(0xffffff, 0x8a7a70, .5));
  const cam = new THREE.PerspectiveCamera(22, 1, .1, 100);
  const b = bottle(FLAVOURS[0]); b.position.y = -2.56; const piv = new THREE.Group(); piv.add(b); sc.add(piv);
  const st = { yaw: -.3, vy: 0, mx: 0, my: 0, drag: false, spinT: -1, pending: null, on: true };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(w, h, false); cam.aspect = w / h;
    const fov = THREE.MathUtils.degToRad(11); cam.position.set(0, .2, Math.max(5.6 / (2 * Math.tan(fov)), 2.4 / cam.aspect / (2 * Math.tan(fov)))); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(size).observe(host); new IntersectionObserver(e => st.on = e[0].isIntersecting).observe(host);
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth - .5; st.my = e.clientY / innerHeight - .5; });
  let lx = 0; host.addEventListener('pointerdown', e => { st.drag = true; lx = e.clientX; host.setPointerCapture(e.pointerId); host.classList.add('drag'); });
  host.addEventListener('pointermove', e => { if (!st.drag) return; const d = (e.clientX - lx) * .012; st.yaw += d; st.vy = d; lx = e.clientX; });
  const up = () => { st.drag = false; host.classList.remove('drag'); }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  let last = performance.now();
  (function frame(t) { requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; if (!st.on) return;
    if (!st.drag) { st.yaw += st.vy; st.vy *= Math.pow(.05, dt); if (!RM) st.yaw += dt * .3; }
    let spin = 0; if (st.spinT >= 0) { st.spinT += dt / .8; const u = Math.min(1, st.spinT), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; spin = e * Math.PI * 2;
      if (u >= .5 && st.pending !== null) { relabel(b, FLAVOURS[st.pending]); st.pending = null; } if (u >= 1) { st.spinT = -1; st.yaw += Math.PI * 2; spin = 0; } }
    piv.rotation.y = st.yaw + spin + st.mx * .5 + scrollY * .004; piv.rotation.x += (st.my * .25 - piv.rotation.x) * Math.min(1, dt * 4);
    piv.rotation.z = Math.sin(t / 1500) * .06; piv.position.y = RM ? 0 : Math.sin(t / 1000) * .1;
    R.render(sc, cam); })(last);
  window.SIPSY3D = { set(i) { if (RM) relabel(b, FLAVOURS[i]); else { st.pending = i; st.spinT = 0; } } };
  document.documentElement.classList.add('gl');
}
document.fonts.ready.then(start);

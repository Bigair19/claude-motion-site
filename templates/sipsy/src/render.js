import * as THREE from 'three';
import { bottle, fruit, studioEnv, FLAVOURS } from './model.js';
const W = 2100, H = 3000;
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
R.setSize(W, H); R.setClearColor(0, 0); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(R.domElement);
const env = studioEnv(R);
function shot(obj, w = W, h = H) {
  R.setSize(w, h);
  const sc = new THREE.Scene(); sc.environment = env;
  const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(-4, 5, 6); sc.add(key);
  const rim = new THREE.DirectionalLight(0xfff0e0, 1.4); rim.position.set(5, 2, -3); sc.add(rim);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x8a7a70, .5)); sc.add(obj);
  const box = new THREE.Box3().setFromObject(obj), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  const cam = new THREE.PerspectiveCamera(22, w / h, .1, 100); const d = Math.max(s.y * 1.08, s.x * 1.08 * h / w) / (2 * Math.tan(11 * Math.PI / 180)) + s.z / 2;
  cam.position.set(c.x, c.y + s.y * .06, c.z + d); cam.lookAt(c); R.render(sc, cam); return R.domElement.toDataURL('image/png');
}
window.renderP = async (i, yaw = -.25) => { await document.fonts.ready; const b = bottle(FLAVOURS[i]); b.rotation.y = yaw; return shot(b); };
window.renderF = async (kind, rx = .9, ry = .3, rz = .2) => { const f = fruit(kind); f.rotation.set(rx, ry, rz); return shot(f, 1600, 1600); };
window.ready = true;

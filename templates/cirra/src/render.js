import * as THREE from 'three';
import { build, studioEnv, PRODUCTS } from './model.js';
const W = 2100, H = 3000;
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
R.setSize(W, H); R.setClearColor(0, 0); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NeutralToneMapping;
document.body.appendChild(R.domElement);
const env = studioEnv(R);
window.renderP = async (i, yaw = -.22) => {
  await document.fonts.ready;
  const sc = new THREE.Scene(); sc.environment = env;
  const key = new THREE.DirectionalLight(0xfff0f4, 1.6); key.position.set(-4, 5, 6); sc.add(key);
  const rim = new THREE.DirectionalLight(0xe8ecff, 1.3); rim.position.set(5, 2, -3); sc.add(rim);
  sc.add(new THREE.HemisphereLight(0xffffff, 0xd8c8e0, .6));
  const m = build(PRODUCTS[i]); m.rotation.y = yaw; sc.add(m);
  const box = new THREE.Box3().setFromObject(m), s = box.getSize(new THREE.Vector3());
  const cam = new THREE.PerspectiveCamera(22, W / H, .1, 100); const d = Math.max(s.y * 1.1, s.x * 1.1 * H / W) / (2 * Math.tan(11 * Math.PI / 180)) + s.z / 2; cam.position.set(0, s.y * .1, d); cam.lookAt(0, 0, 0);
  R.render(sc, cam); return R.domElement.toDataURL('image/png');
};
window.ready = true;

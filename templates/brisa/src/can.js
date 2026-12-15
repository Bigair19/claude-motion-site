/* BRISA can — built in code with three.js. Shared by the live hero and the still renderer. */
import * as THREE from 'three';

export function studioEnv(R) {
  const pm = new THREE.PMREMGenerator(R), sc = new THREE.Scene(); sc.background = new THREE.Color('#2b2d33');
  const panel = (w, h, pos, int, col = '#ffffff') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m); };
  panel(3, 12, [-7, 2, 5], 3.4); panel(2, 12, [7, 1, 3], 2.4, '#fff3e0'); panel(12, 2, [0, 8, 2], 1.6); panel(10, 3, [0, -7, 4], .6, '#dfe8f5'); panel(4, 8, [0, 2, -8], 1.4, '#cfe7ff');
  return pm.fromScene(sc, .02).texture;
}

function wave(x, y0, w, amp, len, phase) { x.beginPath(); for (let i = 0; i <= w; i += 6) { const yy = y0 + Math.sin((i / len) * Math.PI * 2 + phase) * amp; i ? x.lineTo(i, yy) : x.moveTo(i, yy); } x.stroke(); }

export function labelCanvas(f, W = 2048, H = 1024) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  // body colour with a soft vertical band
  x.fillStyle = f.c1; x.fillRect(0, 0, W, H);
  // sun disc behind the flavour name (front is centred at W/2)
  x.fillStyle = f.c2; x.beginPath(); x.arc(W * .545, H * .3, H * .19, 0, Math.PI * 2); x.fill();
  // waves round the whole can
  x.strokeStyle = f.c3; x.lineCap = 'round';
  [[.74, 22, 9], [.81, 22, 9], [.88, 22, 9]].forEach(([y, a, lw], i) => { x.lineWidth = lw * 2; wave(x, H * y, W, a, W / 8, i * 1.2); });
  // vertical wordmark up the front-left
  x.save(); x.translate(W * .448, H * .93); x.rotate(-Math.PI / 2);
  x.fillStyle = f.ink; try { x.fontStretch = 'condensed'; } catch (e) {} x.font = '800 290px "Bricolage Grotesque"'; x.textBaseline = 'alphabetic';
  try { x.letterSpacing = '-6px'; } catch (e) {}
  x.fillText('BRISA', 0, 0); x.restore();
  // flavour name
  x.fillStyle = f.ink; x.textBaseline = 'top';
  try { x.fontStretch = 'condensed'; } catch (e) {}
  const nx = W * .478, maxw = W * .14;
  let fs = 92; const fit = () => { x.font = `800 ${fs}px "Bricolage Grotesque"`; return f.lines.every(l => x.measureText(l).width <= maxw); };
  while (!fit() && fs > 50) fs -= 2;
  f.lines.forEach((l, i) => x.fillText(l, nx, H * .14 + i * fs * 1.02));
  try { x.fontStretch = 'normal'; } catch (e) {}
  x.font = '400 28px "Silkscreen"'; x.fillText('SPARKLING WATER', nx, H * .14 + f.lines.length * fs * 1.02 + 18);
  x.fillText(f.ml + ' ML', nx, H * .62);
  // back panel: small type
  x.font = '400 26px "Silkscreen"'; x.globalAlpha = .85;
  ['CARBONATED WATER,', 'NATURAL FLAVOURS,', f.ingr, '', 'BEST SERVED COLD.', 'OPEN. SIP. BREATHE.'].forEach((l, i) => x.fillText(l, W * .06, H * .14 + i * 40));
  x.font = '800 64px "Bricolage Grotesque"'; x.fillText('★ ' + f.no, W * .06, H * .5);
  x.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}

export function buildCan(f) {
  const g = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({ color: '#dfe3e8', metalness: 1, roughness: .22, clearcoat: .3 });
  const metalDark = new THREE.MeshPhysicalMaterial({ color: '#c3c8cf', metalness: 1, roughness: .32 });
  const prof = [[0, .06], [.74, .0], [.86, .03], [.95, .14], [1, .3], [1, 3.3], [.985, 3.42], [.9, 3.62], [.84, 3.74], [.835, 3.8], [.865, 3.84], [.86, 3.88], [.82, 3.88], [.8, 3.83], [.79, 3.79], [0, 3.79]].map(p => new THREE.Vector2(p[0], p[1]));
  const shell = new THREE.Mesh(new THREE.LatheGeometry(prof, 160), metal); g.add(shell);
  const tex = labelCanvas(f);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.004, 1.004, 3.0, 200, 1, true),
    new THREE.MeshPhysicalMaterial({ map: tex, metalness: .35, roughness: .34, clearcoat: .8, clearcoatRoughness: .2 }));
  body.position.y = 1.8; body.rotation.y = Math.PI; g.add(body);
  // ring pull
  const ring = new THREE.Shape(); ring.absarc(0, 0, .3, 0, Math.PI * 2);
  const hole = new THREE.Path(); hole.absarc(-.05, 0, .16, 0, Math.PI * 2); ring.holes.push(hole);
  const tabG = new THREE.ExtrudeGeometry(ring, { depth: .03, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 3, curveSegments: 48 });
  const tab = new THREE.Mesh(tabG, metalDark); tab.rotation.x = -Math.PI / 2; tab.position.set(.08, 3.8, .2); g.add(tab);
  const rivet = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .04, 32), metalDark); rivet.position.set(0, 3.81, 0); g.add(rivet);
  const mouth = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .005, 48), new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 1, roughness: .5 }));
  mouth.scale.z = .6; mouth.position.set(0, 3.796, -.42); g.add(mouth);
  g.position.y = -1.95; // centre on origin
  const wrap = new THREE.Group(); wrap.add(g); wrap.userData.tex = tex; wrap.userData.body = body;
  return wrap;
}

export function relabel(can, f) { const b = can.userData.body; b.material.map.dispose(); b.material.map = labelCanvas(f); b.material.needsUpdate = true; }

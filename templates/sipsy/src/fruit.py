# realistic fruit cutouts: crop -> AI upscale x4 -> blue-screen key with spill removal -> transparent webp
import sys, subprocess, numpy as np, cv2, os
from PIL import Image
BG = np.array([255, 71, 0], np.float32)  # BGR of #0047FF
def key(img):
    f = img.astype(np.float32); d = np.linalg.norm(f - BG, axis=2)
    a = np.clip((d - 70) / 90, 0, 1)
    # spill: pull blue down toward max(r,g) on semi-transparent / edge pixels
    b, g, r = f[..., 0], f[..., 1], f[..., 2]; m = np.maximum(r, g)
    spill = np.clip(b - m, 0, None); f[..., 0] = b - spill
    a = cv2.erode(a, np.ones((5, 5), np.uint8)); a = cv2.GaussianBlur(a, (0, 0), 1.2)
    return f.clip(0, 255).astype(np.uint8), (a * 255).astype(np.uint8)
for src in sys.argv[1:]:
    n = os.path.basename(src)[3:-4]; img = cv2.imread(src)
    _, a = key(img); ys, xs = np.where(a > 30); p = 14
    y0, y1, x0, x1 = max(0, ys.min() - p), min(img.shape[0], ys.max() + p), max(0, xs.min() - p), min(img.shape[1], xs.max() + p)
    crop = img[y0:y1, x0:x1]; h, w = crop.shape[:2]
    open('/tmp/fr_in.raw', 'wb').write(cv2.cvtColor(crop, cv2.COLOR_BGR2RGB).tobytes())
    subprocess.run(['node', '/home/claude/upsc/upm.mjs', '/tmp/fr_in.raw', str(w), str(h), '/tmp/fr_out.raw', '4'], check=True, cwd='/home/claude/upsc', capture_output=True)
    up = cv2.cvtColor(np.frombuffer(open('/tmp/fr_out.raw', 'rb').read(), np.uint8).reshape(h * 4, w * 4, 3), cv2.COLOR_RGB2BGR)
    rgb, al = key(up)
    out = np.dstack([cv2.cvtColor(rgb, cv2.COLOR_BGR2RGB), al])
    im = Image.fromarray(out, 'RGBA'); im.thumbnail((1600, 1600), Image.LANCZOS); out = np.asarray(im)
    im.save(f'/home/claude/sipsy/site/img/fr-{n}.webp', quality=90, method=6)
    print(n, out.shape)

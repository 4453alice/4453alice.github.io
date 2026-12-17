// A small version of the homepage staircase for the inner pages' bar, drawn
// like an axonometric sketch (paper faces, ink edges, hatched sides), turning slowly.
import * as THREE from './vendor/three.module.min.js';

const link = document.querySelector('.mini-stairs');
if (link) {
  const canvas = link.querySelector('canvas');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { renderer = null; }
  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    camera.position.set(40, 40, 40); camera.lookAt(0, 0, 0);

    const SIDES = [8, 7, 4, 3], STEPS = 22, R = 4, RISE = R / STEPS, DEPTH = 2.4;
    const cells = []; { const d = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let x = 0, z = 0, i = 0;
      SIDES.forEach((n, s) => { for (let k = 0; k < n; k++) { cells.push({ x, z, top: i * RISE }); x += d[s][0]; z += d[s][1]; i++; } }); }

    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 32, 32);
    g.strokeStyle = 'rgba(50,45,35,0.35)'; g.lineWidth = 1.4;
    for (let k = -32; k < 64; k += 6) { g.beginPath(); g.moveTo(k, 32); g.lineTo(k + 32, 0); g.stroke(); }
    const hatch = new THREE.CanvasTexture(c); hatch.wrapS = hatch.wrapT = THREE.RepeatWrapping; hatch.repeat.set(1, 6);
    const light = new THREE.MeshBasicMaterial({ map: hatch, color: 0xf1f1f0 });
    const dark = new THREE.MeshBasicMaterial({ map: hatch, color: 0xcfccc3 });
    const top = new THREE.MeshBasicMaterial({ color: 0xf6f5f1 });
    const mats = [light, dark, top, top, dark, light];
    const edge = new THREE.LineBasicMaterial({ color: 0x322d23, transparent: true, opacity: 0.4 });

    const spin = new THREE.Group(), root = new THREE.Group(); spin.add(root); scene.add(spin);
    const xs = cells.map((q) => q.x), zs = cells.map((q) => q.z);
    root.position.set(-(Math.min(...xs) + Math.max(...xs)) / 2, -R / 2, -(Math.min(...zs) + Math.max(...zs)) / 2);
    for (const q of cells) {
      const geo = new THREE.BoxGeometry(1, DEPTH, 1).translate(q.x, q.top - DEPTH / 2, q.z);
      root.add(new THREE.Mesh(geo, mats));
      root.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edge));
    }
    // frame the whole staircase at every angle: the widest it gets is its turning circle
    camera.updateMatrixWorld();
    const pts = [];
    for (const q of cells) for (const y of [q.top, q.top - DEPTH]) for (const dx of [-0.5, 0.5]) for (const dz of [-0.5, 0.5]) pts.push(new THREE.Vector3(q.x + dx + root.position.x, y + root.position.y, q.z + dz + root.position.z));
    const rad = Math.max(...pts.map((v) => Math.hypot(v.x, v.z)));
    const ys = []; for (let a = 0; a < 6.28; a += 0.2) for (const v of pts) {
      const w = new THREE.Vector3(v.x * Math.cos(a) + v.z * Math.sin(a), v.y, -v.x * Math.sin(a) + v.z * Math.cos(a)).applyMatrix4(camera.matrixWorldInverse); ys.push(w.y); }
    const yTop = Math.max(...ys), yBot = Math.min(...ys), half = Math.max(rad, (yTop - yBot) / 2) * 1.06, mid = (yTop + yBot) / 2;
    camera.left = -half; camera.right = half; camera.top = mid + half; camera.bottom = mid - half; camera.updateProjectionMatrix();

    const size = () => { const r = link.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); };
    size(); new ResizeObserver(size).observe(link);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let yaw = 0, prev = performance.now(), visible = true;
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
    (function tick(now) {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (!reduce) yaw += dt * 0.35;   // a full turn about every 18 s
      spin.rotation.y = yaw;
      if (visible) renderer.render(scene, camera);
      requestAnimationFrame(tick);
    })(prev);
  }
}

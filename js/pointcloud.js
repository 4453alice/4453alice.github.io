// More About Me: an abstract point-cloud figure that turns between four InBody
// check-ins, easing into a quarter turn for each, like the homepage staircase.
import * as THREE from './vendor/three.module.min.js';

const DATA = [
  { date: 'Feb 10, 2025', long: 'February 10, 2025', w: 52.2, m: 23.3, f: 10.0 },
  { date: 'Apr 27, 2025', long: 'April 27, 2025', w: 52.7, m: 24.7, f: 8.0 },
  { date: 'Mar 1, 2026', long: 'March 1, 2026', w: 53.3, m: 24.6, f: 8.8 },
  { date: 'May 1, 2026', long: 'May 1, 2026', w: 52.5, m: 25.1, f: 7.4 },
].map((d) => ({ ...d, p: Math.round((d.f / d.w) * 1000) / 10 }));

const wrap = document.querySelector('.cloud');
const sec = document.getElementById('gym');
if (wrap && sec) {
  let started = false;
  const go = () => { if (!started) { started = true; requestAnimationFrame(() => init()); } };
  sec.addEventListener('activate', go);
  if (!sec.hidden) go();
  render(0);   // fill the readings even before the figure loads
}

function render(i) {
  const d = DATA[i], prev = DATA[i - 1];
  document.querySelector('.r-date').textContent = d.date;
  for (const k of ['w', 'm', 'f', 'p']) {
    document.querySelector(`.v[data-k="${k}"]`).textContent = d[k].toFixed(1);
    const delta = prev ? d[k] - prev[k] : null;
    document.querySelector(`.d[data-k="${k}"]`).textContent = delta === null ? 'first' : (delta > 0 ? '+' : delta < 0 ? '−' : '±') + Math.abs(delta).toFixed(1);
  }
  document.querySelectorAll('.dates button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  // ring the highest skeletal muscle reading in coloured pencil
  const key = document.querySelector('.r-list .key');
  if (key) {
    const best = Math.max(...DATA.map((x) => x.m));
    key.classList.remove('peak'); void key.offsetWidth;
    key.classList.toggle('peak', d.m === best);
  }
  if (wrap) { wrap.setAttribute('aria-valuenow', String(i + 1)); wrap.setAttribute('aria-valuetext', d.long); }
}

function body() {
  // capsules and ellipsoids that roughly make a standing figure (metres, y up)
  const parts = [];
  const cap = (a, b, ra, rb, zs = 1) => parts.push({ a: new THREE.Vector3(...a), b: new THREE.Vector3(...b), ra, rb, zs });
  cap([0, 1.42, 0], [0, 1.5, 0], 0.048, 0.045);                 // neck
  cap([0, 1.18, 0], [0, 1.4, 0], 0.15, 0.165, 0.62);           // chest
  cap([0, 1.0, 0], [0, 1.18, 0], 0.122, 0.145, 0.68);          // waist
  cap([0, 0.84, 0], [0, 1.0, 0], 0.16, 0.13, 0.72);            // hips
  for (const s of [-1, 1]) {
    cap([s * 0.19, 1.38, 0], [s * 0.26, 1.1, 0], 0.047, 0.038);   // upper arm
    cap([s * 0.26, 1.1, 0], [s * 0.3, 0.86, 0.02], 0.036, 0.027);  // forearm
    cap([s * 0.3, 0.86, 0.02], [s * 0.31, 0.74, 0.03], 0.026, 0.02, 0.6); // hand
    cap([s * 0.09, 0.86, 0], [s * 0.1, 0.48, 0], 0.078, 0.05);   // thigh
    cap([s * 0.1, 0.48, 0], [s * 0.09, 0.08, -0.01], 0.05, 0.032); // shin
    cap([s * 0.09, 0.05, -0.02], [s * 0.1, 0.03, 0.13], 0.032, 0.028, 0.8); // foot
  }
  const pts = [];
  let seed = 7;
  { const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 150; k++) {   // head
      const u = rr() * 2 - 1, a = rr() * Math.PI * 2, q = Math.sqrt(1 - u * u);
      pts.push(new THREE.Vector3(q * Math.cos(a) * 0.088, 1.6 + u * 0.112, q * Math.sin(a) * 0.098));
    } } const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const p of parts) {
    const len = p.a.distanceTo(p.b), area = len * Math.PI * (p.ra + p.rb) + Math.PI * p.ra * p.ra;
    const n = Math.max(10, Math.round(area * 1000));
    const ax = new THREE.Vector3().subVectors(p.b, p.a).normalize();
    const u = new THREE.Vector3(1, 0, 0); if (Math.abs(ax.x) > 0.9) u.set(0, 0, 1);
    const v1 = new THREE.Vector3().crossVectors(ax, u).normalize(), v2 = new THREE.Vector3().crossVectors(ax, v1);
    for (let k = 0; k < n; k++) {
      const t = r() * 1.15 - 0.075, a = r() * Math.PI * 2;
      const tc = Math.min(1, Math.max(0, t)), rad = (p.ra + (p.rb - p.ra) * tc) * (t < 0 || t > 1 ? Math.sqrt(Math.max(0, 1 - ((t < 0 ? -t : t - 1) / 0.075) ** 2)) : 1);
      const q = new THREE.Vector3().copy(p.a).addScaledVector(ax, tc * len + (t < 0 ? t * len * 0.4 : t > 1 ? (t - 1) * len * 0.4 : 0));
      q.addScaledVector(v1, Math.cos(a) * rad).addScaledVector(v2, Math.sin(a) * rad);
      q.z *= p.zs;
      pts.push(q);
    }
  }
  return pts;
}

function init() {
  const canvas = wrap.querySelector('.cloud-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(0, 1.0, 4.5); camera.lookAt(0, 0.84, 0);
  const fig = new THREE.Group(); scene.add(fig);

  const pts = body();
  const pos = new Float32Array(pts.length * 3); pts.forEach((p, i) => p.toArray(pos, i * 3));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  fig.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8a9286, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0.85 })));
  // a few heavier nodes, and fine threads to near neighbours
  const big = pts.filter((_, i) => i % 5 === 0), bg = new THREE.BufferGeometry().setFromPoints(big);
  fig.add(new THREE.Points(bg, new THREE.PointsMaterial({ color: 0x66705f, size: 3.6, sizeAttenuation: false })));
  const seg = [];
  for (let i = 0; i < pts.length; i++) {
    const near = [];
    for (let j = 0; j < pts.length; j++) if (j !== i) { const d = pts[i].distanceToSquared(pts[j]); if (d < 0.009) near.push([d, j]); }
    near.sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => seg.push(pts[i], pts[j]));
  }
  fig.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg), new THREE.LineBasicMaterial({ color: 0x9da598, transparent: true, opacity: 0.32 })));
  // a floor ring with four marks, one per check-in
  const ring = []; for (let k = 0; k <= 96; k++) { const a = (k / 96) * Math.PI * 2; ring.push(new THREE.Vector3(Math.sin(a) * 0.42, 0, Math.cos(a) * 0.42)); }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ring), new THREE.LineBasicMaterial({ color: 0xb9bdb4, transparent: true, opacity: 0.7 })));
  const marks = new THREE.Group(); fig.add(marks);
  const markMat = [0, 1, 2, 3].map(() => new THREE.PointsMaterial({ color: 0xb9bdb4, size: 7, sizeAttenuation: false }));
  [0, 1, 2, 3].forEach((k) => {
    const a = -k * Math.PI / 2;   // the mark that faces the viewer is the current check-in
    marks.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(Math.sin(-a) * 0.42, 0, Math.cos(-a) * 0.42)]), markMat[k]));
  });

  const Q = Math.PI / 2;
  let yaw = 0, target = 0, vel = 0, dragging = false, lastX = 0, lastT = 0, idx = 0;
  // turns on its own, slowly; any touch pauses it for a few seconds
  const SPIN = 0.2;   // radians per second, about eight seconds per check-in
  let resumeAt = 0;
  const hold = () => { resumeAt = performance.now() + 4500; };
  const setIdx = (i) => { i = ((i % 4) + 4) % 4; if (i !== idx) { idx = i; render(i); } markMat.forEach((m, k) => m.color.set(k === i ? 0x9f5f58 : 0xb9bdb4)); };
  setIdx(0); markMat[0].color.set(0x9f5f58);
  const goTo = (i) => { const cur = Math.round(target / Q); let d = (((i - cur) % 4) + 4) % 4; if (d === 3) d = -1; target = (cur + d) * Q; setIdx(i); };

  canvas.parentElement.addEventListener('pointerdown', (e) => { hold(); dragging = true; lastX = e.clientX; lastT = e.timeStamp; vel = 0; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dt = Math.max(1, e.timeStamp - lastT);
    yaw += dx * 0.012; target = yaw; vel = vel * 0.6 + (dx * 0.012 / dt) * 1000 * 0.4;
    lastX = e.clientX; lastT = e.timeStamp;
    setIdx(Math.round(yaw / Q));
  });
  const release = (e) => {
    if (!dragging) return; dragging = false;
    if (e.timeStamp - lastT > 160) vel = 0;
    const k = Math.round((yaw + Math.max(-3, Math.min(3, vel)) * 0.25) / Q);
    target = k * Q; setIdx(k); hold();
  };
  wrap.addEventListener('pointerup', release); wrap.addEventListener('pointercancel', release);
  wrap.addEventListener('keydown', (e) => {
    hold();
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { goTo(idx + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { goTo(idx - 1); e.preventDefault(); }
  });
  document.querySelectorAll('.dates button').forEach((b) => b.addEventListener('click', () => { hold(); goTo(+b.dataset.i); }));

  const resize = () => {
    const r = wrap.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  };
  resize(); new ResizeObserver(resize).observe(wrap);

  let prev = performance.now(), visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(wrap);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function tick(now) {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    if (!dragging && !reduce && visible && now > resumeAt) {
      // drift: the target moves on steadily, and the readings follow the side facing you
      target += SPIN * dt;
      setIdx(Math.round(target / Q));
    }
    if (!dragging) yaw += (target - yaw) * (reduce ? 1 : 1 - Math.pow(0.004, dt));
    fig.rotation.y = yaw;
    if (visible) renderer.render(scene, camera);
    requestAnimationFrame(tick);
  })(prev);
}

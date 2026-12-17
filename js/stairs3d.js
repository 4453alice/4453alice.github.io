// Home page: rotatable 3D staircase loop. If WebGL or this module fails,
// the static SVG staircase in index.html stays on screen.
import * as THREE from './vendor/three.module.min.js';

const stage = document.querySelector('.stage3d');
const canvas = stage.querySelector('canvas');
const leaderSvg = stage.querySelector('.leaders');
const fitbox = stage.querySelector('.fitbox');
const labels = [...stage.querySelectorAll('.label')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (e) {
  throw new Error('WebGL unavailable');
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
camera.position.set(40, 40, 40);
camera.lookAt(0, 0, 0);
camera.updateMatrixWorld();

scene.add(new THREE.HemisphereLight(0xffffff, 0x6f6c43, 0.8));
const sun = new THREE.DirectionalLight(0xfffbf0, 2.0);
sun.position.set(0.25, 1, 0.85);
scene.add(sun);

// ---------- geometry ----------
// A Penrose staircase: one ring of stone columns that climbs a step at every
// column and still seems to close on itself. The trick only works through an
// orthographic camera looking along (1, 1, 1): the ring is really a spiral
// whose end sits exactly in front of its start, offset by (R, R, R).
// Drag it away from that angle and the gap shows.
const SIDES = [8, 7, 4, 3];          // columns along +x, +z, -x, -z
const STEPS = SIDES.reduce((a, b) => a + b, 0);
const R = SIDES[0] - SIDES[2];       // = SIDES[1] - SIDES[3], the hidden offset
const RISE = R / STEPS;              // height of one step
const DEPTH = 14;                    // how far each column reaches down (past the screen edge)

const cells = [];
{
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  let x = 0, z = 0, i = 0;
  SIDES.forEach((n, side) => {
    for (let k = 0; k < n; k++) {
      cells.push({ x, z, top: i * RISE, side, k });
      x += dirs[side][0]; z += dirs[side][1]; i++;
    }
  });
}

// Light at the top of each column, fading out towards its foot.
function shade(geo, top) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp(1 - (top - pos.getY(i)) / 7, 0, 1);
    const v = 0.35 + 0.65 * Math.pow(t, 1.4);
    colors[i * 3] = v; colors[i * 3 + 1] = v; colors[i * 3 + 2] = v;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

const STONE = new THREE.Color(0xe6e2d8);
const stone = new THREE.MeshLambertMaterial({ color: STONE, vertexColors: true });
const lineMat = new THREE.LineBasicMaterial({ color: 0x344945, transparent: true, opacity: 0.45 });
const root = new THREE.Group();
const spin = new THREE.Group();
spin.add(root);
scene.add(spin);

// centre the ring on the rotation axis
{
  const xs = cells.map((c) => c.x), zs = cells.map((c) => c.z);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  root.position.set(-cx, -R / 2, -cz);
}

// Corner columns are the four links.
const cornerIndex = { about: 0, work: SIDES[0], more: SIDES[0] + SIDES[1], projects: SIDES[0] + SIDES[1] + SIDES[2] };
const keyOfIndex = {};
for (const [key, i] of Object.entries(cornerIndex)) keyOfIndex[i] = key;

const pillars = {};
const pickables = [];
cells.forEach((c, i) => {
  const group = new THREE.Group();
  group.position.set(c.x, 0, c.z);
  const geo = shade(new THREE.BoxGeometry(1, DEPTH, 1).translate(0, c.top - DEPTH / 2, 0), c.top);
  const key = keyOfIndex[i];
  const mat = key ? new THREE.MeshLambertMaterial({ color: STONE.clone(), vertexColors: true, emissive: 0xf3efd2, emissiveIntensity: 0 }) : stone;
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);
  const edgeMat = key ? lineMat.clone() : lineMat;
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, DEPTH, 1).translate(0, c.top - DEPTH / 2, 0)), edgeMat));
  root.add(group);
  if (key) {
    mesh.userData.key = key;
    pickables.push(mesh);
    pillars[key] = { group, mesh, mat, edgeMat, anchor: new THREE.Vector3(0, c.top + 0.01, 0), lift: 0, glow: 0, kick: 0 };
  }
});
const INK = new THREE.Color(0x344945), LIT = new THREE.Color(0xfbf6dc);
const BRIGHT = new THREE.Color(0xfffdf2);

// ---------- sizing ----------
function viewExtent() {
  const pts = [];
  root.updateMatrixWorld(true);
  for (const c of cells) {
    for (const y of [c.top, c.top - 2.4]) {
      for (const sx of [-0.5, 0.5]) for (const sz of [-0.5, 0.5]) {
        pts.push(root.localToWorld(new THREE.Vector3(c.x + sx, y, c.z + sz)).applyMatrix4(camera.matrixWorldInverse));
      }
    }
  }
  const xs = pts.map((v) => v.x), ys = pts.map((v) => v.y);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}
const extent = viewExtent();

let width = 1, height = 1;
function resize() {
  const r = canvas.getBoundingClientRect();   // the canvas fills the whole window
  width = Math.max(1, r.width); height = Math.max(1, r.height);
  renderer.setSize(width, height, false);
  const f = fitbox.getBoundingClientRect();
  const fx = f.left - r.left, fy = f.top - r.top;
  const objW = extent.maxX - extent.minX, objH = extent.maxY - extent.minY;
  const s = Math.min(f.width / objW, f.height / objH);
  const cx = (extent.minX + extent.maxX) / 2, cy = (extent.minY + extent.maxY) / 2;
  const fcx = fx + f.width / 2, fcy = fy + f.height / 2;
  camera.left = cx - fcx / s;
  camera.right = camera.left + width / s;
  camera.top = cy + fcy / s;
  camera.bottom = camera.top - height / s;
  camera.updateProjectionMatrix();
  layoutLabels();
}
new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

// ---------- leader lines ----------
const NS = 'http://www.w3.org/2000/svg';
const lines = {}, dots = {};
for (const el of labels) {
  const key = el.dataset.key;
  lines[key] = document.createElementNS(NS, 'path');
  lines[key].setAttribute('class', 'leader');
  dots[key] = document.createElementNS(NS, 'circle');
  dots[key].setAttribute('r', '5');
  dots[key].setAttribute('class', 'dot');
  leaderSvg.append(lines[key], dots[key]);
}

const tmp = new THREE.Vector3();
function toScreen(v) {
  v.project(camera);
  return [(v.x + 1) / 2 * width, (1 - v.y) / 2 * height];
}
function project(key) {
  const p = pillars[key];
  tmp.copy(p.anchor);
  tmp.y += p.lift;
  p.group.localToWorld(tmp);
  const [x, y] = toScreen(tmp);
  return { x, y };
}

// Each line is straight. Where a straight line would not reach the label
// well, it takes one slight bend (no sharper than 160 degrees inside) and
// runs its last short stretch level into the title.
let place = {};
function drawLeaders() {
  leaderSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const f = (n) => n.toFixed(1);
  for (const key of Object.keys(lines)) {
    const d = project(key), p = place[key];
    if (!p) continue;
    const mid = p.ex == null ? '' : ` L${f(p.ex)},${f(p.ey)}`;
    lines[key].setAttribute('d', `M${f(d.x)},${f(d.y)}${mid} L${f(p.ax)},${f(p.ay)}`);
    dots[key].setAttribute('cx', f(d.x));
    dots[key].setAttribute('cy', f(d.y));
  }
}

// ---------- label placement ----------
// When the staircase comes to rest, map where it covers the screen, find the
// open spaces around it, and choose the four label spots that keep the labels
// off the stairs, near their pillars, spread evenly, with no lines crossing.
const CELL = 10, GAP = 14, TAIL = 34;
const MAX_TURN = THREE.MathUtils.degToRad(20);   // a bend may turn at most 20 degrees (160 degrees inside)

function hull(pts) {
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const p of pts) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop(); lower.push(p); }
  for (const p of pts.reverse()) { while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop(); upper.push(p); }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}
function inside(poly, x, y) {
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) return false;
  }
  return true;
}

// Coverage grid: 1 where stairs show, fading where the canvas mask fades them,
// and a high value over the header, Contact and the edges of the window.
function coverage() {
  const cols = Math.ceil(width / CELL), rows = Math.ceil(height / CELL);
  const occ = new Float32Array(cols * rows);
  const phone = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
  const m1 = phone ? 0.75 : 0.92;
  scene.updateMatrixWorld(true);
  // the whole outline of the staircase, courtyard included, counts as covered
  const pts = [];
  for (const c of cells) {
    for (const y of [c.top, c.top - DEPTH]) for (const sx of [-0.5, 0.5]) for (const sz of [-0.5, 0.5]) {
      tmp.set(c.x + sx, y, c.z + sz);
      root.localToWorld(tmp);
      pts.push(toScreen(tmp));
    }
  }
  const poly = hull(pts);
  for (let j = 0; j < rows; j++) {
    const cy = (j + 0.5) * CELL;
    if (cy / height >= m1) break;          // the stairs have faded out below here
    for (let i = 0; i < cols; i++) if (inside(poly, (i + 0.5) * CELL, cy)) occ[j * cols + i] = 1;
  }
  const block = (l, t, r, b) => {
    for (let j = Math.max(0, Math.floor(t / CELL)); j <= Math.min(rows - 1, Math.floor(b / CELL)); j++)
      for (let i = Math.max(0, Math.floor(l / CELL)); i <= Math.min(cols - 1, Math.floor(r / CELL)); i++) occ[j * cols + i] = 50;
  };
  const edge = phone ? 8 : 18;
  block(0, 0, edge, height); block(width - edge, 0, width, height);
  block(0, 0, width, edge); block(0, height - edge, width, height);
  for (const sel of ['header > div', '.location', '.contact-button', '.stage3d .hint']) {
    const el = document.querySelector(sel);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width) block(r.left - 16, r.top - 12, r.right + 16, r.bottom + 12);
  }
  // summed-area table for quick rectangle totals
  const S = new Float32Array((cols + 1) * (rows + 1));
  for (let j = 0; j < rows; j++) {
    let run = 0;
    for (let i = 0; i < cols; i++) {
      run += occ[j * cols + i];
      S[(j + 1) * (cols + 1) + i + 1] = S[j * (cols + 1) + i + 1] + run;
    }
  }
  return (l, t, r, b) => {
    const i0 = THREE.MathUtils.clamp(Math.floor(l / CELL), 0, cols), i1 = THREE.MathUtils.clamp(Math.ceil(r / CELL), 0, cols);
    const j0 = THREE.MathUtils.clamp(Math.floor(t / CELL), 0, rows), j1 = THREE.MathUtils.clamp(Math.ceil(b / CELL), 0, rows);
    const n = Math.max(1, (i1 - i0) * (j1 - j0));
    const w = cols + 1;
    return (S[j1 * w + i1] - S[j0 * w + i1] - S[j1 * w + i0] + S[j0 * w + i0]) / n;
  };
}

function measure(el) {
  el.style.left = '0px'; el.style.top = '0px';
  el.classList.remove('align-r', 'align-c');
  const t = el.querySelector('.t');
  return { w: el.offsetWidth, h: el.offsetHeight, tm: t.offsetTop + t.offsetHeight / 2 };
}

// best way to join the dot to a label box at (x, y): a straight line if it
// meets the label from a sensible direction, otherwise one slight bend with
// a short level stretch into the title
function attach(d, x, y, m) {
  const sides = [
    { ax: x - GAP, ay: y + m.tm, nx: 1, ny: 0, align: '', limit: 68 },
    { ax: x + m.w + GAP, ay: y + m.tm, nx: -1, ny: 0, align: 'align-r', limit: 68 },
    { ax: x + m.w / 2, ay: y - GAP, nx: 0, ny: 1, align: 'align-c', limit: 50, vertical: true },
    { ax: x + m.w / 2, ay: y + m.h + GAP, nx: 0, ny: -1, align: 'align-c', limit: 50, vertical: true },
  ];
  const turn = (vx, vy, nx, ny) => Math.acos(THREE.MathUtils.clamp((vx * nx + vy * ny) / Math.hypot(vx, vy), -1, 1));
  let best = null;
  const offer = (o) => { if (!best || o.cost < best.cost) best = o; };
  for (const o of sides) {
    const dx = o.ax - d.x, dy = o.ay - d.y, len = Math.hypot(dx, dy);
    if (len < 40) continue;
    const lenCost = Math.max(0, len - 230) * 0.5 + (o.vertical ? 25 : 0);
    // straight
    if (turn(dx, dy, o.nx, o.ny) <= THREE.MathUtils.degToRad(o.limit)) {
      offer({ ...o, ex: null, ey: null, segs: [[o.ax, o.ay]], cost: lenCost });
    }
    // one slight bend, then level into the title (sides only)
    if (!o.vertical) {
      const ex = o.ax - o.nx * TAIL, ey = o.ay;
      const vx = ex - d.x, vy = ey - d.y;
      if (Math.hypot(vx, vy) >= 30 && turn(vx, vy, o.nx, 0) <= MAX_TURN) {
        offer({ ...o, ex, ey, segs: [[ex, ey], [o.ax, o.ay]], cost: lenCost + 35 });
      }
    }
  }
  return best;
}

function segHits(a, b, c, e) {
  const d = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return d(c, e, a) * d(c, e, b) < 0 && d(a, b, c) * d(a, b, e) < 0;
}
function segHitsBox(a, b, r) {
  const c = [[r.l, r.t], [r.r, r.t], [r.r, r.b], [r.l, r.b]];
  for (let i = 0; i < 4; i++) if (segHits(a, b, c[i], c[(i + 1) % 4])) return true;
  return false;
}

function segments(c) {
  const pts = [c.dot, ...c.segs];
  return pts.slice(1).map((p, i) => [pts[i], p]);
}
function pathsCross(a, b) {
  for (const [p, q] of segments(a)) for (const [r, t] of segments(b)) if (segHits(p, q, r, t)) return true;
  return false;
}
function pathHitsBox(c, r) {
  return segments(c).some(([p, q]) => segHitsBox(p, q, r));
}

function layoutLabels() {
  const cover = coverage();
  const keys = labels.map((el) => el.dataset.key);
  const sizes = labels.map(measure);
  const phone = width < 600;
  const step = phone ? 6 : 12;
  const dotsNow = keys.map((key) => project(key));
  function pools(px, py, maxCover) {
    return keys.map((key, n) => {
      const d = dotsNow[n], m = sizes[n];
      const cands = [];
      for (let y = 0; y + m.h <= height; y += step) {
        for (let x = 0; x + m.w <= width; x += step) {
          const c = cover(x - px, y - py, x + m.w + px, y + m.h + py);
          if (c > maxCover) continue;
          const a = attach(d, x, y, m);
          if (!a) continue;
          cands.push({ x, y, w: m.w, h: m.h, ...a, dot: [d.x, d.y], score: c * 20000 + a.cost });
        }
      }
      cands.sort((p, q) => p.score - q.score);
      const keep = [];
      for (const c of cands) {
        if (keep.every((k) => Math.hypot(k.x - c.x, k.y - c.y) > (phone ? 40 : 60))) keep.push(c);
        if (keep.length >= 20) break;
      }
      return keep;
    });
  }
  // strict first: clear of the stairs with breathing room; relax only if nothing fits
  const tries = phone ? [[10, 8, 0.0005], [4, 4, 0.0005], [4, 4, 0.12], [0, 0, 2]] : [[22, 14, 0.0005], [10, 8, 0.0005], [6, 6, 0.12], [0, 0, 2]];
  let best = null;
  for (const [px, py, mc] of tries) {
    best = choose(pools(px, py, mc));
    if (best) break;
  }
  if (!best) return;

  place = {};
  labels.forEach((el, n) => {
    const c = best[n];
    el.style.left = c.x + 'px';
    el.style.top = c.y + 'px';
    el.classList.toggle('align-r', c.align === 'align-r');
    el.classList.toggle('align-c', c.align === 'align-c');
    place[keys[n]] = c;
  });
}

function choose(pools) {
  if (pools.some((p) => !p.length)) return null;
  const cxs = width / 2, cys = height / 2, diag = Math.hypot(width, height);
  const box = (c, pad) => ({ l: c.x - pad, t: c.y - pad, r: c.x + c.w + pad, b: c.y + c.h + pad });
  const overlap = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  let best = null, bestCost = Infinity;
  const pick = [];
  (function search(n, cost) {
    if (cost >= bestCost) return;
    if (n === pools.length) {
      // balance: labels spread round the screen, not bunched to one side
      const mx = pick.reduce((s, c) => s + c.x + c.w / 2, 0) / n, my = pick.reduce((s, c) => s + c.y + c.h / 2, 0) / n;
      let minD = Infinity;
      const quads = new Set();
      for (let i = 0; i < n; i++) {
        const ci = pick[i];
        quads.add((ci.x + ci.w / 2 < cxs ? 0 : 1) + (ci.y + ci.h / 2 < cys ? 0 : 2));
        for (let j = i + 1; j < n; j++) {
          const cj = pick[j];
          minD = Math.min(minD, Math.hypot(ci.x + ci.w / 2 - cj.x - cj.w / 2, ci.y + ci.h / 2 - cj.y - cj.h / 2));
        }
      }
      const total = cost + Math.hypot(mx - cxs, my - cys) / diag * 2500 + Math.max(0, 0.5 - minD / diag) * 4000 + (4 - quads.size) * 450;
      if (total < bestCost) { bestCost = total; best = pick.slice(); }
      return;
    }
    for (const c of pools[n]) {
      let extra = 0, ok = true;
      const bc = box(c, 14);
      for (let i = 0; i < n; i++) {
        const o = pick[i];
        if (overlap(bc, box(o, 14))) { ok = false; break; }
        if (pathsCross(c, o)) extra += 4000;
        if (pathHitsBox(c, box(o, 4)) || pathHitsBox(o, bc)) extra += 2500;
      }
      if (!ok) continue;
      pick.push(c);
      search(n + 1, cost + c.score + extra);
      pick.pop();
    }
  })(0, 0);
  return best;
}

// ---------- interaction ----------
let active = null;
function setActive(key) {
  if (active === key) return;
  if (key && pillars[key]) pillars[key].kick = reduceMotion ? 0 : 1;
  active = key;
  for (const el of labels) el.classList.toggle('is-active', el.dataset.key === key);
  canvas.style.cursor = key ? 'pointer' : 'grab';
}

const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function pick(clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  return hit ? hit.object.userData.key : null;
}

let yaw = 0, spinSpeed = 0, dragging = false, moved = 0, lastX = 0, lastT = 0, downKey = null, coasting = false;
const touch = window.matchMedia('(hover: none)');

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; moved = 0; lastX = e.clientX; lastT = e.timeStamp; spinSpeed = 0; coasting = false;
  downKey = pick(e.clientX, e.clientY);
  canvas.setPointerCapture(e.pointerId);
  canvas.style.cursor = 'grabbing';
  stage.classList.add('dragging');
});
canvas.addEventListener('pointermove', (e) => {
  if (dragging) {
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    if (moved > 4) startRotating();
    const delta = dx * 0.008;
    yaw += delta;
    const dtMove = Math.max(1, e.timeStamp - lastT) / 1000;
    lastT = e.timeStamp;
    spinSpeed = 0.7 * spinSpeed + 0.3 * (delta / dtMove);   // radians per second
  } else if (!touch.matches) {
    setActive(pick(e.clientX, e.clientY));
  }
});
let rotateTimer = 0;
function startRotating() {
  clearTimeout(rotateTimer);
  document.body.classList.add('rotating');
}
function endDrag(e) {
  if (!dragging) return;
  dragging = false;
  if (moved > 4) {
    // keep turning a little with the drag's momentum, then come to rest
    if (e && e.timeStamp - lastT > 160) spinSpeed = 0;
    spinSpeed = THREE.MathUtils.clamp(spinSpeed, -5, 5);
    coasting = true;
  }
  stage.classList.remove('dragging');
  if (!touch.matches && e && e.type === 'pointerup') setActive(pick(e.clientX, e.clientY));
  canvas.style.cursor = active ? 'pointer' : 'grab';
  if (moved < 6 && downKey) {
    const link = labels.find((el) => el.dataset.key === downKey);
    setActive(downKey);
    leaveTo(downKey, link.href);
  }
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', () => { if (!dragging && !touch.matches) setActive(null); });

for (const el of labels) {
  const key = el.dataset.key;
  el.addEventListener('pointerenter', () => setActive(key));
  el.addEventListener('pointerleave', () => setActive(null));
  el.addEventListener('focus', () => setActive(key));
  el.addEventListener('blur', () => setActive(null));
}
window.addEventListener('pageshow', () => { setActive(null); resetLeave(); });

// ---------- leaving: the camera moves in on the chosen pillar, then the page goes ----------
let leaving = null;
const veil = document.createElement('div');
veil.className = 'leave-veil';
document.body.appendChild(veil);
function leaveTo(key, href) {
  if (leaving) return;
  if (reduceMotion) { window.location.href = href; return; }
  const a = pillars[key].group.localToWorld(pillars[key].anchor.clone()).applyMatrix4(camera.matrixWorldInverse);
  leaving = { start: performance.now(), href, cx: a.x, cy: a.y, L: camera.left, R: camera.right, T: camera.top, B: camera.bottom, key };
  document.body.classList.add('leaving');
  veil.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 820, easing: 'ease-in', fill: 'forwards' });
  setTimeout(() => { window.location.href = href; }, 840);
}
function resetLeave() {
  if (!leaving) return;
  leaving = null;
  document.body.classList.remove('leaving');
  veil.getAnimations().forEach((x) => x.cancel());
  resize();
}
for (const el of labels) {
  el.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   // new tab: leave it alone
    e.preventDefault();
    leaveTo(el.dataset.key, el.href);
  });
}

// ---------- loop ----------
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!dragging && coasting) {
    yaw += spinSpeed * dt;
    spinSpeed *= Math.pow(0.03, dt);
    if (Math.abs(spinSpeed) < 0.05) {
      coasting = false; spinSpeed = 0;
      spin.rotation.y = yaw;
      layoutLabels();
      clearTimeout(rotateTimer);
      rotateTimer = setTimeout(() => document.body.classList.remove('rotating'), 100);
    }
  }
  spin.rotation.y = yaw;

  for (const [key, p] of Object.entries(pillars)) {
    const on = key === active ? 1 : 0;
    p.glow += (on - p.glow) * (1 - Math.pow(0.01, dt));
    // small bounce: a quick hop that settles slightly raised
    p.kick = Math.max(0, p.kick - dt * 1.1);
    const hop = reduceMotion ? 0 : Math.sin((1 - p.kick) * Math.PI) * p.kick * 0.28;
    const restLift = reduceMotion ? 0 : 0.12 * p.glow;
    p.lift = restLift + hop;
    p.group.position.y = p.lift;
    p.mat.color.lerpColors(STONE, BRIGHT, p.glow);
    p.mat.emissiveIntensity = 0.12 * p.glow;
    p.edgeMat.color.lerpColors(INK, LIT, p.glow);
    p.edgeMat.opacity = 0.45 + 0.4 * p.glow;
  }

  if (leaving) {
    const t = Math.min(1, (performance.now() - leaving.start) / 820);
    const z = 1 + 7 * (t * t * (3 - 2 * t));   // zoom in up to 8x on the pillar
    const L = leaving;
    camera.left = L.cx + (L.L - L.cx) / z; camera.right = L.cx + (L.R - L.cx) / z;
    camera.top = L.cy + (L.T - L.cy) / z; camera.bottom = L.cy + (L.B - L.cy) / z;
    camera.updateProjectionMatrix();
    for (const [k, p] of Object.entries(pillars)) if (k === L.key) p.glow = Math.max(p.glow, 1);
  }
  renderer.render(scene, camera);
  drawLeaders();
  requestAnimationFrame(frame);
}

document.body.classList.add('has-3d');
stage.hidden = false;
resize();
requestAnimationFrame(frame);

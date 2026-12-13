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

scene.add(new THREE.HemisphereLight(0xffffff, 0x6f6c43, 0.95));
const sun = new THREE.DirectionalLight(0xfffbf0, 1.6);
sun.position.set(0.25, 1, 0.85);
scene.add(sun);

// ---------- geometry ----------
const L = 8;          // distance between pillar centres
const P = 2;          // pillar width
const W = 1.6;        // stair width
const N = 14;         // steps per flight
const RISE = 1;       // height gained per flight
const FLOOR = -3.2;   // where pillars fade out

const corners = {
  about:    { x: 0, z: 0, top: 3 },
  work:     { x: L, z: 0, top: 2 },
  projects: { x: 0, z: L, top: 2 },
  more:     { x: L, z: L, top: 1 },
};

// Brighter near the top, fading into the background below.
function shade(geo) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.smoothstep(y, FLOOR + 0.2, 3.2);
    const v = 0.5 + 0.5 * t;
    colors[i * 3] = v; colors[i * 3 + 1] = v; colors[i * 3 + 2] = v;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function box(w, h, d, x, y, z) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return shade(g);
}

const stone = new THREE.MeshLambertMaterial({ color: 0xe6e2d8, vertexColors: true });
const lineMat = new THREE.LineBasicMaterial({ color: 0x344945, transparent: true, opacity: 0.45 });
const edgesOf = (w, h, d, x, y, z) => new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d).translate(x, y, z)), lineMat);
const root = new THREE.Group();
root.position.set(-L / 2, -1, -L / 2);
const spin = new THREE.Group();
spin.add(root);
scene.add(spin);

// Flights: each climbs RISE from the lower pillar to the higher one.
function flight(from, to) {
  const a = corners[from], b = corners[to];
  const dx = Math.sign(b.x - a.x), dz = Math.sign(b.z - a.z);
  const run = L - P;
  const tread = run / N;
  for (let i = 0; i < N; i++) {
    const along = P / 2 + (i + 0.5) * tread;
    const top = a.top + ((i + 1) * RISE) / N;
    const bottom = a.top - 1.4 + (i * RISE) / N;
    const cx = a.x + dx * along, cz = a.z + dz * along;
    const w = dx ? tread + 0.002 : W;
    const d = dz ? tread + 0.002 : W;
    root.add(new THREE.Mesh(box(w, top - bottom, d, cx, (top + bottom) / 2, cz), stone));
    root.add(edgesOf(w, top - bottom, d, cx, (top + bottom) / 2, cz));
  }
}
flight('more', 'work');
flight('more', 'projects');
flight('work', 'about');
flight('projects', 'about');

// Pillars: on hover the whole block lights up, as if lit from inside.
const pillars = {};
for (const [key, c] of Object.entries(corners)) {
  const group = new THREE.Group();
  group.position.set(c.x, 0, c.z);
  const h = c.top - FLOOR;
  const geo = box(P, h, P, 0, FLOOR + h / 2, 0);
  const mat = new THREE.MeshLambertMaterial({ color: 0xe6e2d8, vertexColors: true, emissive: 0xf1edc4, emissiveIntensity: 0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.key = key;
  group.add(mesh);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x344945, transparent: true, opacity: 0.45 });
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(P, h, P).translate(0, FLOOR + h / 2, 0)), edgeMat));
  root.add(group);
  pillars[key] = { group, mesh, mat, edgeMat, anchor: new THREE.Vector3(0, c.top + 0.02, 0), lift: 0, glow: 0, kick: 0 };
}
const INK = new THREE.Color(0x344945), LIT = new THREE.Color(0xfff8d8);
const pickables = Object.values(pillars).map((p) => p.mesh);

// ---------- sizing ----------
// Fit the staircase (at its resting angle) into the .fitbox area.
// Ignore the faded pillar bottoms when fitting: use the visible height range.
function viewExtent() {
  const pts = [];
  root.updateMatrixWorld(true);
  for (const p of Object.values(pillars)) {
    for (const y of [p.anchor.y, -1.6]) {
      for (const sx of [-P / 2, P / 2]) for (const sz of [-P / 2, P / 2]) {
        pts.push(p.group.localToWorld(new THREE.Vector3(sx, y, sz)).applyMatrix4(camera.matrixWorldInverse));
      }
    }
  }
  const xs = pts.map((v) => v.x), ys = pts.map((v) => v.y);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}
const extent = viewExtent();

let width = 1, height = 1;
function resize() {
  const r = stage.getBoundingClientRect();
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
  needsLayout = true;
}
let needsLayout = true;
new ResizeObserver(resize).observe(stage);

// ---------- leader lines ----------
const NS = 'http://www.w3.org/2000/svg';
const lines = {}, dots = {};
for (const el of labels) {
  const key = el.dataset.key;
  lines[key] = document.createElementNS(NS, 'polyline');
  lines[key].setAttribute('class', 'leader');
  dots[key] = document.createElementNS(NS, 'circle');
  dots[key].setAttribute('r', '5');
  dots[key].setAttribute('class', 'dot');
  leaderSvg.append(lines[key], dots[key]);
}

const tmp = new THREE.Vector3();
function project(key) {
  const p = pillars[key];
  tmp.copy(p.anchor);
  tmp.y += p.lift;
  p.group.localToWorld(tmp);
  tmp.project(camera);
  return { x: (tmp.x + 1) / 2 * width, y: (1 - tmp.y) / 2 * height };
}

let labelBoxes = {};
function measureLabels() {
  const r = stage.getBoundingClientRect();
  for (const el of labels) {
    const b = el.getBoundingClientRect();
    const t = el.querySelector('.t').getBoundingClientRect();
    labelBoxes[el.dataset.key] = { left: b.left - r.left, right: b.right - r.left, top: b.top - r.top, bottom: b.bottom - r.top, midY: t.top - r.top + t.height / 2 };
  }
  leaderSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
}

function drawLeaders() {
  if (needsLayout) { measureLabels(); needsLayout = false; }
  for (const key of Object.keys(lines)) {
    const d = project(key), b = labelBoxes[key];
    let pts;
    if (d.x > b.left - 12 && d.x < b.right + 12) {
      // label sits above or below the pillar
      const y = b.bottom < d.y ? b.bottom + 10 : b.top - 10;
      pts = [[d.x, d.y], [d.x, y]];
    } else {
      const right = b.left > d.x;
      const ax = right ? b.left - 14 : b.right + 14;
      const ex = right ? ax - 36 : ax + 36;
      pts = [[d.x, d.y], [ex, b.midY], [ax, b.midY]];
    }
    lines[key].setAttribute('points', pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' '));
    dots[key].setAttribute('cx', d.x.toFixed(1));
    dots[key].setAttribute('cy', d.y.toFixed(1));
  }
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

let yaw = 0, vel = 0, dragging = false, moved = 0, lastX = 0, downKey = null;
const touch = window.matchMedia('(hover: none)');

canvas.addEventListener('pointerdown', (e) => {
  dragging = true; moved = 0; lastX = e.clientX;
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
    vel = delta;
  } else if (!touch.matches) {
    setActive(pick(e.clientX, e.clientY));
  }
});
let rotateTimer = 0, waitingToSettle = false;
function startRotating() {
  clearTimeout(rotateTimer);
  waitingToSettle = false;
  document.body.classList.add('rotating');
}
function endDrag(e) {
  if (!dragging) return;
  dragging = false;
  if (moved > 4) waitingToSettle = true;
  stage.classList.remove('dragging');
  if (!touch.matches && e && e.type === 'pointerup') setActive(pick(e.clientX, e.clientY));
  canvas.style.cursor = active ? 'pointer' : 'grab';
  if (moved < 6 && downKey) {
    const link = labels.find((el) => el.dataset.key === downKey);
    if (touch.matches) {
      setActive(downKey);
      setTimeout(() => { window.location.href = link.href; }, 450);
    } else {
      window.location.href = link.href;
    }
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
window.addEventListener('pageshow', () => setActive(null));

// ---------- loop ----------
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!dragging) {
    // drift, then ease back to the resting angle the short way round
    yaw += vel;
    vel *= Math.pow(0.02, dt);
    yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    if (Math.abs(vel) < 0.002) yaw += (0 - yaw) * (1 - Math.pow(0.003, dt));
    // labels come back half a second after the staircase has settled
    if (waitingToSettle && Math.abs(yaw) < 0.004 && Math.abs(vel) < 0.002) {
      waitingToSettle = false;
      yaw = 0;
      rotateTimer = setTimeout(() => document.body.classList.remove('rotating'), 500);
    }
  }
  spin.rotation.y = yaw;

  for (const [key, p] of Object.entries(pillars)) {
    const on = key === active ? 1 : 0;
    p.glow += (on - p.glow) * (1 - Math.pow(0.0005, dt));
    // small bounce: a quick hop that settles slightly raised
    p.kick = Math.max(0, p.kick - dt * 2.2);
    const hop = reduceMotion ? 0 : Math.sin((1 - p.kick) * Math.PI) * p.kick * 0.22;
    const restLift = reduceMotion ? 0 : 0.1 * p.glow;
    p.lift = restLift + hop;
    p.group.position.y = p.lift;
    p.mat.emissiveIntensity = 0.55 * p.glow;
    p.edgeMat.color.lerpColors(INK, LIT, p.glow);
    p.edgeMat.opacity = 0.45 + 0.4 * p.glow;
  }

  renderer.render(scene, camera);
  drawLeaders();
  requestAnimationFrame(frame);
}

document.body.classList.add('has-3d');
stage.hidden = false;
resize();
requestAnimationFrame(frame);

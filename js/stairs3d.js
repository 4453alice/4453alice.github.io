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
let needsLayout = true;
new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);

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
  const r = canvas.getBoundingClientRect();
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


// ---------- label placement ----------
// Four fixed slots around the staircase. When the staircase stops turning,
// each label moves to the slot that suits its pillar, choosing the pairing
// with no crossing leader lines and the shortest lines overall.
const DEFAULT_SLOT = { about: 0, work: 1, projects: 2, more: 3 };
function slotAnchors() {
  const r = stage.getBoundingClientRect();
  const X = (f) => r.left + f * r.width, Y = (f) => r.top + f * r.height;
  if (window.innerWidth / window.innerHeight < 0.8) {
    return [[X(0.5), Y(0) + 40], [X(0.8), Y(0.87) - 30], [X(0.2), Y(0.87) - 30], [X(0.5), Y(1) - 30]];
  }
  return [[X(0.63), Y(0.01) + 20], [X(0.8), Y(0.33) + 20], [X(0.025) + 200, Y(0.31) + 20], [X(0.63), Y(0.82) + 20]];
}
function crosses(p1, p2, p3, p4) {
  const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  return d(p3, p4, p1) * d(p3, p4, p2) < 0 && d(p1, p2, p3) * d(p1, p2, p4) < 0;
}
function permutations(list) {
  if (list.length <= 1) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest]));
}
function layoutLabels() {
  scene.updateMatrixWorld(true);
  const keys = labels.map((el) => el.dataset.key);
  let assignment = DEFAULT_SLOT;
  const atRest = Math.abs(Math.atan2(Math.sin(yaw), Math.cos(yaw))) < 0.02;
  if (!atRest) {
    const c = canvas.getBoundingClientRect();
    const dots = keys.map((k) => { const d = project(k); return [d.x + c.left, d.y + c.top]; });
    const anchors = slotAnchors();
    let best = null, bestCost = Infinity;
    for (const perm of permutations([0, 1, 2, 3])) {
      let cost = 0;
      for (let i = 0; i < 4; i++) cost += Math.hypot(dots[i][0] - anchors[perm[i]][0], dots[i][1] - anchors[perm[i]][1]);
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
        if (crosses(dots[i], anchors[perm[i]], dots[j], anchors[perm[j]])) cost += 100000;
      }
      if (cost < bestCost) { bestCost = cost; best = perm; }
    }
    assignment = Object.fromEntries(keys.map((k, i) => [k, best[i]]));
  }
  labels.forEach((el) => {
    for (let n = 0; n < 4; n++) el.classList.toggle('slot-' + n, assignment[el.dataset.key] === n);
  });
  needsLayout = true;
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

  renderer.render(scene, camera);
  drawLeaders();
  requestAnimationFrame(frame);
}

document.body.classList.add('has-3d');
stage.hidden = false;
resize();
requestAnimationFrame(frame);

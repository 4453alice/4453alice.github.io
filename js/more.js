// More About Me: section toggles, the turning card, the hikes map, photos that
// appear once uploaded, and two loose pencil-sketch animations.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- learning: each card clears to show the sport ----------
  // hover (or a first tap on a touchscreen) clears the photo and shows the name;
  // a click, or a second tap, plays a short practice video inside the card
  const cards = [...document.querySelectorAll('.card')];
  const hoverable = window.matchMedia('(hover: hover)');
  const stop = (c) => { c.classList.remove('playing'); c.setAttribute('aria-pressed', 'false'); const v = c.querySelector('video'); if (v) v.pause(); };
  const play = (c) => {
    cards.forEach((x) => { if (x !== c) { stop(x); x.classList.remove('on'); } });
    const v = c.querySelector('video');
    if (!v.src) v.src = v.dataset.src;
    c.classList.add('playing', 'on'); c.setAttribute('aria-pressed', 'true');
    v.currentTime = 0; v.play().catch(() => {});
  };
  cards.forEach((c) => {
    const toggle = () => {
      if (c.classList.contains('playing')) { stop(c); return; }
      if (!hoverable.matches && !c.classList.contains('on')) { cards.forEach((x) => { stop(x); x.classList.remove('on'); }); c.classList.add('on'); return; }
      play(c);
    };
    c.addEventListener('click', toggle);
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
  // leaving the section stops any video
  document.querySelectorAll('.node, .p-back, .p-prev, .p-next').forEach((b) => b.addEventListener('click', () => cards.forEach(stop)));

  // ---------- photos show up as soon as the files exist ----------
  document.querySelectorAll('.ph[data-src]').forEach((fig) => {
    const img = fig.querySelector('img');
    const base = fig.dataset.src.replace(/\.jpg$/, '');
    const tries = ['.jpg', '.jpeg', '.png', '.JPG', '.PNG'];
    let k = 0;
    img.addEventListener('load', () => { img.hidden = false; fig.classList.add('loaded'); });
    img.addEventListener('error', () => { if (++k < tries.length) img.src = base + tries[k]; });
    img.decoding = 'async';   // not lazy: a hidden image would never be loaded
    img.src = base + tries[0];
  });

  // a looping, silent video plays while its hike is open and on screen
  document.querySelectorAll('.ph.vid').forEach((fig) => {
    const v = fig.querySelector('video');
    v.addEventListener('loadeddata', () => { v.hidden = false; fig.classList.add('loaded'); });
    v.src = fig.dataset.video; v.muted = true; v.autoplay = true;
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause(); }).observe(fig);
  });

  // ---------- hikes map ----------
  const pins = [...document.querySelectorAll('.pin')];
  const hikes = [...document.querySelectorAll('.hike')];
  const hint = document.querySelector('.h-hint');
  const pick = (key) => {
    pins.forEach((p) => p.classList.toggle('on', p.dataset.h === key));
    hikes.forEach((h) => { h.hidden = h.dataset.h !== key; });
    if (hint) hint.hidden = true;
  };
  pins.forEach((p) => {
    p.addEventListener('click', () => pick(p.dataset.h));
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(p.dataset.h); } });
  });

  // ---------- pencil sketch animations ----------
  const INK = '43,38,32';
  const rng = (seed) => { let s = (seed * 9301 + 49297) % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const ease = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, t) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], t)) : (typeof a === 'number' ? a + (b - a) * t : a);
  const lerpObj = (a, b, t) => { const o = {}; for (const k in a) o[k] = lerp(a[k], b[k], t); return o; };
  function track(keys, L, t) {   // keys: [[time, value], ...], looping
    for (let i = 0; i < keys.length; i++) {
      const [t0, v0] = keys[i], [t1raw, v1] = keys[(i + 1) % keys.length];
      const t1 = i === keys.length - 1 ? t1raw + L : t1raw;
      if (t >= t0 && t < t1) { const u = ease((t - t0) / (t1 - t0)); return typeof v0 === 'object' && !Array.isArray(v0) ? lerpObj(v0, v1, u) : lerp(v0, v1, u); }
    }
    return keys[0][1];
  }

  // ballet: explicit 3D joints, figure faces the viewer (+z), y up, floor at 0
  const B = {
    plie: { head: [0, 1.55, 0.02], neck: [0, 1.4, 0], lsh: [-0.18, 1.36, 0], rsh: [0.18, 1.36, 0], lel: [-0.32, 1.12, 0.18], rel: [0.42, 1.18, 0.05], lha: [-0.08, 1.03, 0.3], rha: [0.6, 1.08, 0.1],
      pel: [0, 0.82, 0], lhip: [-0.1, 0.82, 0], rhip: [0.1, 0.82, 0], lkn: [-0.16, 0.43, 0.17], rkn: [0.18, 0.43, -0.12], lft: [-0.12, 0.02, 0.25], rft: [0.12, 0.02, -0.22] },
    passe: { head: [0, 1.68, 0.01], neck: [0, 1.52, 0], lsh: [-0.18, 1.48, 0], rsh: [0.18, 1.48, 0], lel: [-0.3, 1.27, 0.2], rel: [0.3, 1.27, 0.2], lha: [-0.06, 1.17, 0.32], rha: [0.06, 1.17, 0.32],
      pel: [0, 0.95, 0], lhip: [-0.1, 0.95, 0], rhip: [0.1, 0.95, 0], lkn: [-0.05, 0.52, 0.02], rkn: [0.4, 0.74, 0.12], lft: [-0.03, 0.08, 0], rft: [-0.02, 0.55, 0.04] },
    arab: { head: [0.04, 1.62, 0.12], neck: [0.03, 1.46, 0.08], lsh: [-0.15, 1.43, 0.08], rsh: [0.2, 1.43, 0.04], lel: [-0.42, 1.52, 0.14], rel: [0.44, 1.4, -0.05], lha: [-0.6, 1.72, 0.2], rha: [0.68, 1.44, -0.12],
      pel: [0, 0.9, 0], lhip: [-0.1, 0.9, 0], rhip: [0.1, 0.9, 0], lkn: [-0.08, 0.47, 0.04], rkn: [0.13, 0.76, -0.4], lft: [-0.06, 0.02, 0.03], rft: [0.16, 0.66, -0.82] },
  };
  const BL = 5.6;
  const balletPose = (t) => {
    const p = track([[0, B.plie], [0.9, B.plie], [1.45, B.passe], [3.6, B.passe], [4.3, B.arab], [4.95, B.arab]], BL, t);
    const turn = t < 1.3 ? 0 : t < 3.65 ? ease((t - 1.3) / 2.35) * Math.PI * 4 : 0;
    const c = Math.cos(turn), s = Math.sin(turn), f = {};
    for (const k in p) { const [x, y, z] = p[k]; f[k] = [x * c + z * s, y, -x * s + z * c]; }
    return [f];
  };

  // judo: each judoka built from a few angles (pelvis, heading, spine lean, whole-body roll, limbs)
  function judoka(o) {
    const ch = Math.cos(o.phi), sh = Math.sin(o.phi);
    const W = (u, y, s) => [o.x + u * ch - s * sh, y, u * sh + s * ch];
    const sp = o.spine + o.rot;
    const nu = 0.55 * Math.sin(sp), ny = o.y + 0.55 * Math.cos(sp);
    const hu = nu + 0.17 * Math.sin(sp), hy = ny + 0.17 * Math.cos(sp);
    const dir = (a) => [Math.sin(a - o.rot), -Math.cos(a - o.rot)];
    const f = { pel: W(0, o.y, 0), neck: W(nu, ny, 0), head: W(hu, hy, 0) };
    [['l', 0.17, 0.1, 0], ['r', -0.17, -0.1, 1]].forEach(([n, ss, hs, i]) => {
      f[n + 'sh'] = W(nu, ny, ss); f[n + 'hip'] = W(0, o.y, hs);
      const [a1, b1] = o.arms[i], [a2, b2] = o.legs[i];
      const d1 = dir(a1), d2 = dir(b1), d3 = dir(a2), d4 = dir(b2);
      const el = [nu + 0.28 * d1[0], ny + 0.28 * d1[1]], ha = [el[0] + 0.26 * d2[0], el[1] + 0.26 * d2[1]];
      const kn = [0.43 * d3[0], o.y + 0.43 * d3[1]], ft = [kn[0] + 0.43 * d4[0], kn[1] + 0.43 * d4[1]];
      f[n + 'el'] = W(el[0], el[1], ss * 1.2); f[n + 'ha'] = W(ha[0], ha[1], ss * 0.9);
      f[n + 'kn'] = W(kn[0], kn[1], hs * 1.1); f[n + 'ft'] = W(ft[0], ft[1], hs * 1.2);
    });
    return f;
  }
  const PI = Math.PI;
  const stand = (x, phi) => ({ x, y: 0.9, phi, spine: 0.12, rot: 0, arms: [[1.0, 1.45], [0.85, 1.3]], legs: [[0.15, 0.05], [-0.12, -0.08]] });
  const JL = 6.2;
  const T = [[0, stand(-0.36, 0)], [0.9, stand(-0.3, 0)],
    [1.7, { x: -0.02, y: 0.8, phi: PI, spine: 0.3, rot: 0, arms: [[1.4, 1.8], [0.9, 1.5]], legs: [[0.35, -0.1], [-0.75, -0.75]] }],
    [2.5, { x: -0.08, y: 0.72, phi: PI * 1.08, spine: 0.55, rot: 0, arms: [[0.6, 0.3], [0.4, 0.1]], legs: [[0.45, -0.05], [-0.85, -0.85]] }],
    [3.3, { x: -0.12, y: 0.82, phi: PI * 1.05, spine: 0.7, rot: 0, arms: [[0.25, 0.05], [0.6, 0.9]], legs: [[0.25, 0.0], [-0.3, -0.3]] }],
    [5.4, { x: -0.12, y: 0.82, phi: PI * 1.05, spine: 0.65, rot: 0, arms: [[0.25, 0.05], [0.6, 0.9]], legs: [[0.25, 0.0], [-0.3, -0.3]] }]];
  const U = [[0, stand(0.36, PI)], [0.9, stand(0.32, PI)],
    [1.7, { x: 0.28, y: 0.88, phi: PI, spine: 0.55, rot: 0.2, arms: [[1.2, 1.3], [1.0, 1.2]], legs: [[0.35, 0.2], [-0.1, -0.1]] }],
    [2.5, { x: -0.05, y: 1.15, phi: PI, spine: 0.3, rot: 2.4, arms: [[0.8, 0.6], [1.6, 1.9]], legs: [[0.1, 0.0], [-0.25, -0.2]] }],
    [3.3, { x: -0.7, y: 0.14, phi: PI, spine: 0.1, rot: 4.71, arms: [[0.6, 0.9], [1.4, 1.6]], legs: [[0.15, 0.05], [-0.1, 0.2]] }],
    [5.4, { x: -0.7, y: 0.14, phi: PI, spine: 0.1, rot: 4.71, arms: [[0.6, 0.9], [1.4, 1.6]], legs: [[0.15, 0.05], [-0.1, 0.2]] }]];
  const judoPose = (t) => {
    const hold = (keys) => track(keys, JL, Math.min(t, 5.4)) ;
    return [judoka(hold(T)), judoka(hold(U))];
  };
  const judoAlpha = (t) => Math.min(1, t / 0.35, t > 5.5 ? (JL - t) / 0.7 : 1);

  const BONES = [['neck', 'pel', 1.4], ['lsh', 'rsh', 1], ['lhip', 'rhip', 0.9], ['lsh', 'lhip', 0.5], ['rsh', 'rhip', 0.5],
    ['lsh', 'lel', 1], ['lel', 'lha', 1], ['rsh', 'rel', 1], ['rel', 'rha', 1], ['lhip', 'lkn', 1.2], ['lkn', 'lft', 1.1], ['rhip', 'rkn', 1.2], ['rkn', 'rft', 1.1], ['neck', 'head', 0.8]];

  function sketcher(canvas, cfg) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1;
    const size = () => {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    };
    let cam = 0;
    const proj = (p) => {
      const c = Math.cos(cam), s = Math.sin(cam);
      const x = p[0] * c - p[2] * s, z = p[0] * s + p[2] * c, k = 5 / (5 - z), S = Math.min(W / cfg.span, H / 2.1);
      return [W / 2 + (x + cfg.cx) * S * k, H * 0.9 - p[1] * S * k];
    };
    const stroke = (a, b, r, w, al) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      const n = 2 + Math.floor(r() * 2.4);
      for (let k = 0; k < n; k++) {
        const o1 = (r() - 0.15) * 0.22, o2 = (r() - 0.15) * 0.26, bend = (r() - 0.5) * L * 0.28;
        const ax = a[0] - dx * o1 + (r() - 0.5) * 2.5, ay = a[1] - dy * o1 + (r() - 0.5) * 2.5;
        const bx = b[0] + dx * o2 + (r() - 0.5) * 2.5, by = b[1] + dy * o2 + (r() - 0.5) * 2.5;
        ctx.beginPath(); ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo((ax + bx) / 2 + nx * bend, (ay + by) / 2 + ny * bend, bx, by);
        ctx.lineWidth = w * (0.45 + r() * 0.9); ctx.strokeStyle = `rgba(${INK},${al * (0.3 + r() * 0.55)})`; ctx.stroke();
      }
    };
    const loop = (c, rx, ry, r, al, turns = 1.3) => {
      ctx.beginPath(); const a0 = r() * 6.28, n = 30;
      for (let i = 0; i <= n * turns; i++) { const a = a0 + (i / n) * 6.28, q = 1 + (r() - 0.5) * 0.18; ctx.lineTo(c[0] + Math.cos(a) * rx * q, c[1] + Math.sin(a) * ry * q); }
      ctx.lineWidth = 0.7 + r() * 0.5; ctx.strokeStyle = `rgba(${INK},${al * 0.55})`; ctx.stroke();
    };
    // a sketch: several loose passes per limb, gesture ovals, one long line of action
    const oval = (a, b, r, al, wide) => {
      const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang + (r() - 0.5) * 0.2);
      loop([0, 0], L * (1.05 + r() * 0.25), wide * (0.7 + r() * 0.6), r, al, 1 + r() * 0.4); ctx.restore();
    };
    const figure = (f, seed, al) => {
      const r = rng(seed), P = {};
      for (const k in f) P[k] = proj(f[k]);
      const S = Math.min(W / cfg.span, H / 2.1);
      // line of action: head through the pelvis to the supporting foot
      const sup = P.lft[1] > P.rft[1] ? P.lft : P.rft;
      ctx.beginPath(); ctx.moveTo(P.head[0], P.head[1]);
      ctx.bezierCurveTo(P.neck[0] + (r() - 0.5) * 8, P.neck[1], P.pel[0] + (r() - 0.5) * 10, P.pel[1], sup[0], sup[1]);
      ctx.lineWidth = 1.3; ctx.strokeStyle = `rgba(${INK},${al * 0.5})`; ctx.stroke();
      for (const [a, b, w] of BONES) { stroke(P[a], P[b], r, w * 1.1, al); if (w >= 1 && r() < 0.45) stroke(P[a], P[b], r, w * 0.6, al * 0.6); }
      for (const [a, b] of [['lsh', 'lel'], ['rsh', 'rel'], ['lhip', 'lkn'], ['rhip', 'rkn'], ['lkn', 'lft'], ['rkn', 'rft']]) if (r() < 0.55) oval(P[a], P[b], r, al * 0.55, S * 0.05);
      loop(P.head, S * 0.085, S * 0.1, r, al);
      if (r() < 0.6) loop(P.head, S * 0.1, S * 0.12, r, al * 0.5, 0.8);
      oval(P.neck, P.pel, r, al * 0.6, S * 0.14);
      // a few dark, crunchy marks at the pelvis, like a pencil pressed harder
      for (let k = 0; k < 3; k++) { const q = [P.pel[0] + (r() - 0.5) * S * 0.12, P.pel[1] + (r() - 0.5) * S * 0.06]; stroke(q, [q[0] + (r() - 0.3) * S * 0.12, q[1] + (r() - 0.5) * S * 0.05], r, 1.6, al * 0.9); }
    };
    const ground = (seed) => {
      const r = rng(seed), y = proj([0, 0, 0])[1];
      stroke([W * 0.12, y + 2], [W * 0.88, y + 1], r, 0.8, 0.5);
    };
    let start = performance.now(), raf = 0, running = false;
    const draw = (now) => {
      const L = cfg.L, t = reduce ? cfg.still : ((now - start) / 1000) % L;
      cam = cfg.cam + (reduce ? 0 : Math.sin((now - start) / 1000 * 2 * PI / (L * 2)) * cfg.camAmp);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const boil = Math.floor(now / 140);
      const A = cfg.alpha ? cfg.alpha(t) : 1;
      // a faint arc traced by one joint across the loop
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) { const tt = cfg.trace[0] + (cfg.trace[1] - cfg.trace[0]) * i / 60; const q = proj(cfg.pose(tt)[cfg.trace[2]][cfg.trace[3]]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
      ctx.lineWidth = 0.8; ctx.strokeStyle = `rgba(${INK},0.22)`; ctx.stroke();
      ground(boil % 3 + 50);
      if (!reduce) [[0.2, 0.16], [0.1, 0.3]].forEach(([g, a], gi) => cfg.pose((t - g + L) % L).forEach((f, i) => figure(f, boil * 31 + i * 7 + gi * 101, a * A)));
      cfg.pose(t).forEach((f, i) => figure(f, boil * 17 + i * 5, A));
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    size(); draw(performance.now());
    new ResizeObserver(() => { size(); if (!running) draw(performance.now()); }).observe(canvas);
    new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running && !reduce) raf = requestAnimationFrame(draw);
    }).observe(canvas);
  }

  const cfgs = {
    ballet: { L: BL, pose: balletPose, span: 2.0, cx: 0, cam: 0.35, camAmp: 0.35, still: 4.6, trace: [1.4, 3.6, 0, 'rha'] },
    judo: { L: JL, pose: judoPose, span: 2.7, cx: 0.1, cam: 0.45, camAmp: 0.3, still: 2.5, alpha: judoAlpha, trace: [0.9, 3.4, 1, 'rft'] },
  };
  document.querySelectorAll('canvas.sketch').forEach((c) => sketcher(c, cfgs[c.dataset.sketch]));



  // ---------- the stage: a network of six glimpses ----------
  const main = document.querySelector('.more-main');
  const intro = document.querySelector('.more-intro');
  const net = document.querySelector('.net');
  const svgNS = 'http://www.w3.org/2000/svg';
  const edgesG = net.querySelector('.edges'), dotsG = net.querySelector('.dots');
  const links = [...net.querySelectorAll('.node')];
  const ids = links.map((a) => a.dataset.id);
  const panel = document.getElementById('panel');
  const sections = ids.map((id) => document.getElementById(id));
  const mobile = window.matchMedia('(max-width: 760px)');
  const LAYOUT = {
    wide: [[0.12, 0.3], [0.36, 0.12], [0.6, 0.38], [0.84, 0.1], [0.22, 0.86], [0.7, 0.9]],
    tall: [[0.1, 0.05], [0.58, 0.19], [0.16, 0.37], [0.52, 0.54], [0.12, 0.72], [0.56, 0.92]],
  };
  const EDGES = [[0, 1], [0, 2], [1, 2], [0, 4], [1, 4], [2, 3], [2, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
  const lines = EDGES.map(() => edgesG.appendChild(document.createElementNS(svgNS, 'line')));
  const circles = ids.map(() => { const c = dotsG.appendChild(document.createElementNS(svgNS, 'circle')); c.setAttribute('r', 6); return c; });
  let current = null, geom = null, tweenRaf = 0;

  const fitStage = () => { main.style.setProperty('--stage-h', (window.innerHeight - main.getBoundingClientRect().top - window.scrollY) + 'px'); };
  function target(reading) {
    const pad = parseFloat(getComputedStyle(main).paddingLeft), W = main.clientWidth, H = main.clientHeight;
    const hb = intro.offsetTop + intro.offsetHeight;
    if (mobile.matches) {
      if (reading) return { x: pad + 6, y: hb + 14, w: W - pad * 2 - 30, h: 64, lay: LAYOUT.wide.map(([x, y]) => [x * 0.68, y]) };
      const y = hb + 28; return { x: pad, y, w: W - pad * 2 - 150, h: H - y - 80, lay: LAYOUT.tall };
    }
    if (reading) { const y = hb + 36, col = W * 0.3 - pad; return { x: pad, y, w: Math.max(120, col - 150), h: Math.min(H - y - 40, 560), lay: LAYOUT.tall }; }
    const y = hb + 40, w = W - pad * 2 - 190; return { x: pad, y, w, h: Math.min(H - y - 80, w * 0.42), lay: LAYOUT.wide };
  }
  function draw(g) {
    geom = g;
    Object.assign(net.style, { left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px' });
    const P = g.lay.map(([fx, fy]) => [fx * g.w, fy * g.h]);
    EDGES.forEach(([a, b], k) => { const l = lines[k]; l.setAttribute('x1', P[a][0]); l.setAttribute('y1', P[a][1]); l.setAttribute('x2', P[b][0]); l.setAttribute('y2', P[b][1]); });
    circles.forEach((c, i) => { c.setAttribute('cx', P[i][0]); c.setAttribute('cy', P[i][1]); });
    links.forEach((a, i) => { a.style.left = P[i][0] + 'px'; a.style.top = P[i][1] + 'px'; });
  }
  function tween(to, ms = 850) {
    cancelAnimationFrame(tweenRaf);
    const from = geom, t0 = performance.now();
    if (!from || reduce) { draw(to); return; }
    const L = (a, b, t) => a + (b - a) * t;
    (function step(now) {
      const t = Math.min(1, (now - t0) / ms), u = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      draw({ x: L(from.x, to.x, u), y: L(from.y, to.y, u), w: L(from.w, to.w, u), h: L(from.h, to.h, u), lay: from.lay.map((p, i) => [L(p[0], to.lay[i][0], u), L(p[1], to.lay[i][1], u)]) });
      if (t < 1) tweenRaf = requestAnimationFrame(step); else draw(to);
    })(t0);
  }
  // the title block shrinks or grows in place (first, last, invert, play)
  function flipIntro(change) {
    const a = intro.getBoundingClientRect(); change(); const b = intro.getBoundingClientRect();
    if (reduce) return;
    intro.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.6,0,.2,1)' });
  }
  const mark = (id) => {
    const i = ids.indexOf(id);
    links.forEach((a, k) => a.classList.toggle('on', k === i));
    circles.forEach((c, k) => c.classList.toggle('on', k === i));
    lines.forEach((l, k) => l.classList.toggle('on', EDGES[k].includes(i)));
  };
  links.forEach((a, i) => {
    a.addEventListener('mouseenter', () => circles[i].classList.add('hot'));
    a.addEventListener('mouseleave', () => circles[i].classList.remove('hot'));
    a.addEventListener('click', (e) => { e.preventDefault(); go(ids[i]); });
  });

  function reveal(sec, fromDot) {
    sections.forEach((s) => { s.hidden = s !== sec; });
    panel.hidden = false; panel.scrollTop = 0;
    panel.querySelector('.p-count').textContent = `${ids.indexOf(sec.id) + 1} / ${ids.length}`;
    sec.dispatchEvent(new Event('activate'));
    sec.querySelector('h2').focus({ preventScroll: true });
    if (reduce) return;
    // a dot leaves the network and lands on the section number; the section unfolds from there
    const d = fromDot.getBoundingClientRect(), n = sec.querySelector('.me-num').getBoundingClientRect(), p = panel.getBoundingClientRect();
    const sx = d.left + d.width / 2, sy = d.top + d.height / 2, ex = n.left + 10, ey = n.top + n.height / 2;
    const fly = document.body.appendChild(document.createElement('span')); fly.className = 'flyer';
    fly.animate([{ transform: `translate(${sx}px, ${sy}px)` }, { transform: `translate(${(sx + ex) / 2}px, ${Math.min(sy, ey) - 40}px)`, offset: 0.5 }, { transform: `translate(${ex}px, ${ey}px) scale(1.4)` }],
      { duration: 560, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).onfinish = () => fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).onfinish = () => fly.remove();
    fly.style.left = '0'; fly.style.top = '0';
    const cx = ex - p.left, cy = ey - p.top, R = Math.hypot(Math.max(cx, p.width - cx), Math.max(cy, p.height - cy));
    panel.animate([{ clipPath: `circle(0px at ${cx}px ${cy}px)`, opacity: 1 }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)`, opacity: 1 }],
      { duration: 900, delay: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
  }

  function apply(id) {
    if (id === current) return;
    const sec = id && document.getElementById(id);
    if (id && !sec) return;
    if (!id) {   // back to the overview
      const done = () => { panel.hidden = true; sections.forEach((s) => { s.hidden = true; }); };
      if (reduce) done(); else panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).onfinish = (e) => { done(); e.target.cancel(); };
      flipIntro(() => main.classList.remove('reading'));
      tween(target(false)); current = null; mark(null);
      return;
    }
    const wasReading = !!current;
    current = id; mark(id);
    const dot = circles[ids.indexOf(id)];
    if (!wasReading) {
      flipIntro(() => main.classList.add('reading'));
      const t = target(true); tween(t);
      if (mobile.matches) main.style.setProperty('--panel-top', (t.y + t.h + 26) + 'px');
      setTimeout(() => reveal(sec, dot), reduce ? 0 : 860);
    } else if (reduce) reveal(sec, dot);
    else panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).onfinish = (e) => { e.target.cancel(); reveal(sec, dot); };
  }
  function go(id) {
    const hash = id ? '#' + id : '';
    if (location.hash !== hash) history.pushState(null, '', hash || location.pathname);
    apply(id);
  }
  window.addEventListener('popstate', () => apply(location.hash.slice(1) || null));
  panel.querySelector('.p-back').addEventListener('click', () => go(null));
  panel.querySelector('.p-prev').addEventListener('click', () => go(ids[(ids.indexOf(current) + 5) % 6]));
  panel.querySelector('.p-next').addEventListener('click', () => go(ids[(ids.indexOf(current) + 1) % 6]));
  intro.querySelector('.home-link').addEventListener('click', (e) => { if (current) { e.preventDefault(); go(null); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) go(null); });

  // first visit: the dots appear and the lines join them one by one
  fitStage();
  const start = location.hash.slice(1);
  draw(target(false));
  if (start && ids.includes(start)) apply(start);
  else if (!reduce) {
    net.classList.add('drawing');
    circles.forEach((c) => { c.style.opacity = 0; });
    const seen = new Set();
    const pop = (i, at) => { if (seen.has(i)) return; seen.add(i); circles[i].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: at, fill: 'forwards' }).onfinish = () => { circles[i].style.opacity = ''; }; };
    EDGES.forEach(([a, b], k) => {
      const l = lines[k], len = Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value), at = 300 + k * 190;
      pop(a, at - 120); pop(b, at + 420);
      l.style.strokeDasharray = len; l.style.strokeDashoffset = len;
      l.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 560, delay: at, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
        .onfinish = (e) => { l.style.strokeDasharray = ''; l.style.strokeDashoffset = ''; e.target.cancel(); };
    });
    setTimeout(() => net.classList.remove('drawing'), 300 + EDGES.length * 190 + 500);
  }
  window.addEventListener('resize', () => { fitStage(); draw(target(!!current)); if (mobile.matches && current) main.style.setProperty('--panel-top', (geom.y + geom.h + 26) + 'px'); });
})();

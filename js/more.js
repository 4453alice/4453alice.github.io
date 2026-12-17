// More About Me: section toggles, the turning card, the hikes map, photos that
// appear once uploaded, and two loose pencil-sketch animations.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- sections open from their titles ----------
  const openSection = (btn, open) => {
    const box = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(open));
    box.classList.toggle('open', open);
    btn.dispatchEvent(new CustomEvent('toggled', { detail: open }));
  };
  document.querySelectorAll('.me-title').forEach((btn) => btn.addEventListener('click', () => openSection(btn, btn.getAttribute('aria-expanded') !== 'true')));

  const card = document.querySelector('.card');
  if (card) card.addEventListener('click', () => card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true')));

  // the network index opens a section and brings it into view
  const nodes = [...document.querySelectorAll('.node')];
  const dots = [...document.querySelectorAll('.net .dots circle')];
  nodes.forEach((a, i) => {
    a.addEventListener('mouseenter', () => dots[i] && dots[i].classList.add('on'));
    a.addEventListener('mouseleave', () => dots[i] && dots[i].classList.remove('on'));
    a.addEventListener('click', (e) => {
      const sec = document.querySelector(a.getAttribute('href'));
      if (!sec) return;
      e.preventDefault();
      const btn = sec.querySelector('.me-title');
      if (btn && btn.getAttribute('aria-expanded') !== 'true') openSection(btn, true);
      if (sec.id === 'learning' && card) card.setAttribute('aria-pressed', 'true');
      sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + sec.id);
    });
  });

  // ---------- photos show up as soon as the files exist ----------
  document.querySelectorAll('.ph[data-src]').forEach((fig) => {
    const img = fig.querySelector('img');
    const base = fig.dataset.src.replace(/\.jpg$/, '');
    const tries = ['.jpg', '.jpeg', '.png', '.JPG', '.PNG'];
    let k = 0;
    img.addEventListener('load', () => { img.hidden = false; fig.classList.add('loaded'); });
    img.addEventListener('error', () => { if (++k < tries.length) img.src = base + tries[k]; });
    img.loading = 'lazy';
    img.src = base + tries[0];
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

  // hairline under the navigation once the page scrolls beneath it
  const nav = document.querySelector('.site-nav');
  const stick = () => nav && nav.classList.toggle('stuck', window.scrollY > 8);
  window.addEventListener('scroll', stick, { passive: true }); stick();

  // a link straight to a section opens it
  if (location.hash) { const a = document.querySelector(`.node[href="${location.hash}"]`); if (a) setTimeout(() => a.click(), 300); }
})();

// Projects page: draw the golden spiral map, place the seven stops, and open
// each project in a reading panel 61.8% of the screen wide.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.querySelector('.map-art');
  const stops = [...document.querySelectorAll('.stop')];
  if (!svg || !stops.length) return;
  const el = (tag, attrs, parent = svg) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };

  // golden rectangle 1000 × 618, split into seven squares that shrink by φ
  const squares = [[0, 0, 618], [618, 0, 382], [764, 382, 236], [618, 472, 146], [618, 382, 90], [708, 382, 56], [730, 438, 34]];
  el('rect', { x: 0, y: 0, width: 1000, height: 618, class: 'grid' });
  for (const [x, y, s] of squares) el('rect', { x, y, width: s, height: s, class: 'grid' });
  // faint construction lines carried across the page, like a layout grid
  for (const x of [382, 618, 764]) el('line', { x1: x, y1: -30, x2: x, y2: 648, class: 'grid faint' });
  for (const y of [236, 382, 472]) el('line', { x1: -30, y1: y, x2: 1030, y2: y, class: 'grid faint' });
  const plus = (x, y) => { el('line', { x1: x - 6, y1: y, x2: x + 6, y2: y, class: 'plus' }); el('line', { x1: x, y1: y - 6, x2: x, y2: y + 6, class: 'plus' }); };
  for (const [x, y, s] of squares.slice(0, 4)) { plus(x + s, y); plus(x, y + s); }
  plus(1000, 618); plus(0, 0);
  el('text', { x: 0, y: -12, class: 'note' }).textContent = '1 : 1.618';
  el('text', { x: 1000, y: 640, class: 'note', 'text-anchor': 'end' }).textContent = 'φ';

  const spiral = el('path', { class: 'spiral', pathLength: 1,
    d: 'M0,618 A618,618 0 0 1 618,0 A382,382 0 0 1 1000,382 A236,236 0 0 1 764,618 A146,146 0 0 1 618,472 A90,90 0 0 1 708,382 A56,56 0 0 1 764,438 A34,34 0 0 1 730,472' });

  // one stop at the middle of each square's arc; labels set in the open space
  const dots = [[181, 181], [888, 112], [931, 549], [661, 575], [644, 408], [748, 398], [754, 462]];
  // label box: left, top, width (in map units), right-aligned?, where the leader meets it
  const boxes = [
    [236, 196, 260, false, 'l'], [590, 118, 276, true, 'r'], [1040, 500, 210, false, 'l'],
    [372, 518, 240, true, 'r'], [372, 380, 240, true, 'r'], [640, 250, 220, false, 'b'], [792, 394, 196, false, 'l'],
  ];
  const leaders = [], dotEls = [];
  stops.forEach((a, i) => {
    const [bx, by, bw, right] = boxes[i];
    a.style.left = (bx / 10) + '%';
    a.style.top = (by / 6.18) + '%';
    a.style.width = (bw / 10) + '%';
    a.classList.toggle('r', right);
    leaders[i] = el('line', { class: 'leader' });
    dotEls[i] = el('circle', { cx: dots[i][0], cy: dots[i][1], r: 6, class: 'dot' });
  });
  // leaders run from each dot to the nearest edge of its label, measured live
  function lead() {
    const m = svg.getBoundingClientRect();
    if (!m.width) return;
    const k = 1000 / m.width;
    stops.forEach((a, i) => {
      const r = a.getBoundingClientRect();
      const side = boxes[i][4];
      const L = (r.left - m.left) * k, R = (r.right - m.left) * k, T = (r.top - m.top) * k, B = (r.bottom - m.top) * k;
      const t = a.querySelector('.t').getBoundingClientRect(), tm = ((t.top + t.bottom) / 2 - m.top) * k;
      const [x2, y2] = side === 'l' ? [L - 8, tm] : side === 'r' ? [R + 8, tm] : side === 't' ? [Math.min(Math.max(dots[i][0], L + 10), R - 10), T - 8] : [L + (R - L) / 2, B + 8];
      Object.entries({ x1: dots[i][0], y1: dots[i][1], x2, y2 }).forEach(([key, v]) => leaders[i].setAttribute(key, v.toFixed(1)));
    });
  }
  // fit the whole map on the first screen: as wide as the space below it allows
  const map = document.querySelector('.map');
  function fit() {
    if (window.innerWidth <= 760) { map.style.width = ''; return; }
    const room = window.innerHeight - (map.getBoundingClientRect().top + window.scrollY) - 28;
    const avail = map.parentElement.clientWidth - parseFloat(getComputedStyle(map.parentElement).paddingLeft) * 2 - 15 * 16;
    map.style.width = Math.max(560, Math.min(avail, room * 1.618)) + 'px';
  }
  fit();
  window.addEventListener('resize', fit);
  lead();
  new ResizeObserver(lead).observe(svg);
  if (document.fonts) document.fonts.ready.then(lead);

  // the spiral draws itself once, then the stops appear in order
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    spiral.style.strokeDasharray = 1; spiral.style.strokeDashoffset = 1;
    spiral.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 2200, easing: 'cubic-bezier(.3,.6,.2,1)', fill: 'forwards' });
    [...dotEls, ...leaders, ...stops].forEach((n) => { n.style.opacity = 0; });
    stops.forEach((a, i) => {
      const at = 500 + i * 230;
      for (const n of [dotEls[i], leaders[i], a]) n.animate([{ opacity: 0 }, { opacity: n === leaders[i] ? 0.75 : 1 }], { delay: at, duration: 600, fill: 'forwards' });
      setTimeout(() => { [dotEls[i], leaders[i], a].forEach((n) => { n.style.opacity = ''; n.getAnimations().forEach((x) => x.cancel()); }); }, at + 700);
    });
  }

  // a misted light drifts along the spiral from the lower left, then rests and returns;
  // stops it passes give a small flash
  const flash = (i) => { const d = dotEls[i]; d.classList.remove('flash'); void d.getBBox(); d.classList.add('flash'); };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    // the line itself changes colour: a short stretch shifts from teal to #EDF1F2 at its
    // centre and back, built from stacked dashes of the same path so the change is gradual
    const LAYERS = 16, SPAN = 0.09;   // fraction of the spiral the colour change covers
    const tints = [];
    for (let k = 1; k <= LAYERS; k++) {
      tints.push(el('path', { d: spiral.getAttribute('d'), pathLength: 1, class: 'tint',
        'stroke-dasharray': `${(SPAN * k / LAYERS).toFixed(4)} 2`, opacity: 0 }));
    }
    const total = spiral.getTotalLength();
    const RUN = 30000, REST = 4000, START = 2600;   // milliseconds
    const passed = new Set();
    const ease = (t) => 1 - Math.pow(1 - t, 1.6);   // unhurried, settling into the centre
    let t0 = performance.now() + START;
    (function tick(now) {
      const t = (now - t0) / RUN;
      if (t >= 0 && t <= 1) {
        const f = ease(t), p = spiral.getPointAtLength(f * total * 0.995);
        const fade = Math.min(1, t / 0.06, (1 - t) / 0.12);
        tints.forEach((n, k) => {
          const len = SPAN * (k + 1) / LAYERS;
          n.setAttribute('stroke-dashoffset', (-(f - len / 2)).toFixed(4));
          n.setAttribute('opacity', (0.18 * fade).toFixed(3));   // sixteen layers stack to nearly solid #EDF1F2 at the centre
        });
        dots.forEach(([x, y], i) => { if (!passed.has(i) && Math.hypot(x - p.x, y - p.y) < 18) { passed.add(i); flash(i); } });
      } else if (t > 1) {
        tints.forEach((n) => n.setAttribute('opacity', 0));
        if (now - t0 > RUN + REST) { t0 = now; passed.clear(); }
      }
      requestAnimationFrame(tick);
    })(performance.now());
  }

  // the nearest stop flashes when the pointer comes close to it
  let near = -1;
  document.querySelector('.map').addEventListener('pointermove', (e) => {
    const m = svg.getBoundingClientRect(), k = m.width / 1000;
    let best = -1, bd = 60;
    dots.forEach(([x, y], i) => { const d = Math.hypot(m.left + x * k - e.clientX, m.top + y * k - e.clientY); if (d < bd) { bd = d; best = i; } });
    if (best !== near) { near = best; if (best >= 0) flash(best); }
  });
  document.querySelector('.map').addEventListener('pointerleave', () => { near = -1; });

  const mark = (i, on) => { dotEls[i].classList.toggle('on', on); leaders[i].classList.toggle('on', on); stops[i].classList.toggle('on', on); };
  stops.forEach((a, i) => {
    a.addEventListener('mouseenter', () => { mark(i, true); flash(i); });
    a.addEventListener('mouseleave', () => { if (current !== i) mark(i, false); });
    a.addEventListener('focus', () => mark(i, true));
    a.addEventListener('blur', () => { if (current !== i) mark(i, false); });
  });

  // reading panel
  const drawer = document.getElementById('drawer');
  const veil = document.querySelector('.drawer-veil');
  const scroller = drawer.querySelector('.drawer-scroll');
  const articles = [...drawer.querySelectorAll('.project')];
  const count = drawer.querySelector('.d-count');
  let current = -1, opener = null;

  function open(i, push = true) {
    i = (i + articles.length) % articles.length;
    if (current >= 0) mark(current, false);
    articles.forEach((a, k) => { a.hidden = k !== i; });
    current = i; mark(i, true);
    count.textContent = `${i + 1} / ${articles.length}`;
    if (drawer.hidden) {
      opener = document.activeElement;
      drawer.hidden = false; veil.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => { drawer.classList.add('show'); veil.classList.add('show'); }));
    }
    scroller.scrollTop = 0;
    const h = articles[i].querySelector('h2');
    h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    if (push) history.replaceState(null, '', '#' + articles[i].id);
  }
  function close() {
    if (drawer.hidden) return;
    drawer.classList.remove('show'); veil.classList.remove('show');
    document.documentElement.style.overflow = '';
    if (current >= 0) mark(current, false);
    current = -1;
    history.replaceState(null, '', location.pathname);
    setTimeout(() => { drawer.hidden = true; veil.hidden = true; }, 600);
    if (opener) opener.focus({ preventScroll: true });
  }
  stops.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(i); }));
  drawer.querySelector('.d-close').addEventListener('click', close);
  drawer.querySelector('.d-prev').addEventListener('click', () => open(current - 1));
  drawer.querySelector('.d-next').addEventListener('click', () => open(current + 1));
  veil.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (drawer.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {   // keep keyboard focus inside the panel
      const f = [...drawer.querySelectorAll('button, a[href], [tabindex="-1"]')].filter((n) => n.offsetParent && !n.closest('[hidden]'));
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  const fromHash = () => { const i = articles.findIndex((a) => '#' + a.id === location.hash); if (i >= 0) open(i, false); };
  window.addEventListener('hashchange', fromHash);
  fromHash();

  drawer.querySelectorAll('.toggle').forEach((btn) => {
    const box = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const openIt = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(openIt));
      box.classList.toggle('open', openIt);
    });
  });

  // hairline under the navigation once the page scrolls beneath it
  const nav = document.querySelector('.site-nav');
  const stick = () => nav && nav.classList.toggle('stuck', window.scrollY > 8);
  window.addEventListener('scroll', stick, { passive: true }); stick();
})();

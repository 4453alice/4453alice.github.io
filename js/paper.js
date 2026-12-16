// About and Work pages: one fine coloured line that wanders down the page through the
// gutters between columns, swinging out in the open space between sections,
// and draws itself as the reader scrolls.
(() => {
  const main = document.querySelector('main.paper-flow');
  if (!main) return;
  const svg = main.querySelector('.flow-line');
  const path = svg.querySelector('path');
  const blocks = [...main.querySelectorAll('.block')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // small seeded wobble so the line looks drawn by hand
  let seed = 11;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };

  function anchors() {
    const box = main.getBoundingClientRect();
    const W = box.width;
    const narrow = window.innerWidth <= 760;
    const pts = [];
    const gutterOf = (b) => {
      if (narrow) return parseFloat(getComputedStyle(main).paddingLeft) * 0.45;
      const l = b.querySelector('.cell-left').getBoundingClientRect();
      const r = b.querySelector('.cell-right').getBoundingClientRect();
      const [a, c] = l.left < r.left ? [l, r] : [r, l];   // whichever column is on the left
      return (a.right + c.left) / 2 - box.left;
    };
    const mirrored = !!main.closest('.work');   // Work runs the layout the other way round
    pts.push([W * (narrow ? 0.7 : mirrored ? 0.22 : 0.78), 0]);
    blocks.forEach((b, i) => {
      const r = b.getBoundingClientRect();
      const top = r.top - box.top, bottom = r.bottom - box.top;
      if (b.classList.contains('outro')) return;     // the last stretch heads for the dot
      const g = gutterOf(b);
      if (i === 0) {
        // enter over the empty top of the right column, then settle into the gutter
        const first = b.querySelector('.cell-right > *:not(.spacer)');
        const story = first ? first.getBoundingClientRect().top - box.top : top + 200;
        pts.push([W * (narrow ? 0.82 : mirrored ? 0.3 : 0.72), top + (story - top) * 0.35]);
        pts.push([g + (narrow ? 0 : 6), story - 30]);
      } else {
        pts.push([g, top - 40]);
      }
      const firstEl = b.querySelector('.cell-right > *:not(.spacer)');
      const from = i === 0 ? (firstEl ? firstEl.getBoundingClientRect().top - box.top : top + 200) : top;
      const span = bottom - from;
      const n = Math.max(2, Math.round(span / 170));
      for (let k = 1; k <= n; k++) pts.push([g + rand() * (narrow ? 5 : 12), from + (span * k) / (n + 1)]);
      pts.push([g + rand() * 6, bottom + 10]);
      const next = blocks[i + 1];
      if (next) {
        // swing out through the empty space before the next section
        const gapTop = bottom, gapBottom = next.getBoundingClientRect().top - box.top;
        const out = narrow ? (i % 2 === 0 ? W * 0.55 : g) : g + (i % 2 === 0 ? 1 : -1) * W * 0.2;
        pts.push([out, (gapTop + gapBottom) / 2 + rand() * 20]);
      }
    });
    // finish at the vermilion dot
    const dot = main.querySelector('.end-dot').getBoundingClientRect();
    pts.push([dot.left + dot.width / 2 - box.left, dot.top + dot.height / 2 - box.top]);
    return { pts, W, H: main.scrollHeight };
  }

  // Catmull-Rom through the anchors, with a faint tremor along the way
  function build() {
    seed = 11;
    const { pts, W, H } = anchors();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const P = [pts[0], ...pts, pts[pts.length - 1]];
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < P.length - 2; i++) {
      const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
      const t = 0.5 / 3;
      const c1 = [p1[0] + (p2[0] - p0[0]) * t + rand() * 3, p1[1] + (p2[1] - p0[1]) * t];
      const c2 = [p2[0] - (p3[0] - p1[0]) * t + rand() * 3, p2[1] - (p3[1] - p1[1]) * t];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    path.setAttribute('d', d);
    draw();
  }

  function draw() {
    if (reduce) { path.style.strokeDashoffset = 0; return; }
    const box = main.getBoundingClientRect();
    const seen = window.innerHeight * 0.85 - box.top;
    const progress = Math.min(1, Math.max(0.04, seen / box.height));
    path.style.strokeDashoffset = String(1 - progress);
  }

  // sections ease in as they arrive
  const parts = main.querySelectorAll('.intro .cell-left > *, .intro .cell-right > *:not(.spacer), .chapter .cell-right > *, .numeral, .outro > *');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    parts.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }

  // course lists open and close; the line follows as the page grows
  main.querySelectorAll('.toggle').forEach((btn) => {
    const box = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      box.classList.toggle('open', open);
    });
    box.addEventListener('transitionend', build);
  });

  // a hairline under the navigation once the page scrolls beneath it
  const nav = document.querySelector('.paper .site-nav');
  const stick = () => nav && nav.classList.toggle('stuck', window.scrollY > 8);

  build();
  stick();
  let raf = 0;
  window.addEventListener('scroll', stick, { passive: true });
  window.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }, { passive: true });
  new ResizeObserver(() => build()).observe(main);
  if (document.fonts) document.fonts.ready.then(build);
})();

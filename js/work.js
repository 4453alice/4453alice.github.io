// Work page: set each image beside the paragraph it belongs to, below the
// numeral; photos glide in two seconds after the company name appears, and a
// product's sketch comes out when its text is opened.
(() => {
  const media = [...document.querySelectorAll('.work .side .media')];
  if (!media.length) return;
  const narrow = window.matchMedia('(max-width: 760px)');

  function place() {
    const bySide = new Map();
    for (const el of media) {
      const side = el.closest('.side');
      if (el.dataset.for && !el.classList.contains('shown')) continue;   // closed product: its sketch waits
      if (narrow.matches) { el.style.top = ''; continue; }
      const anchor = document.getElementById(el.dataset.align);
      const sideTop = side.getBoundingClientRect().top;
      const numeral = side.querySelector('.numeral');
      let floor = numeral.getBoundingClientRect().bottom - sideTop + 48;   // clear of the numeral's rule
      if (bySide.has(side)) floor = Math.max(floor, bySide.get(side) + 40);  // clear of the image above
      const top = Math.max(floor, anchor.getBoundingClientRect().top - sideTop);
      el.style.top = top + 'px';
      bySide.set(side, top + el.getBoundingClientRect().height);
    }
    // let each side column grow to hold its images, so nothing spills into the next section
    document.querySelectorAll('.work .side').forEach((side) => {
      side.style.minHeight = !narrow.matches && bySide.has(side) ? bySide.get(side) + 'px' : '';
    });
  }

  // opening a product's text brings its sketch out beside it
  document.querySelectorAll('.work .product .toggle').forEach((btn) => {
    const fig = document.querySelector(`.sketch[data-for="${btn.getAttribute('aria-controls')}"]`);
    if (!fig) return;
    btn.addEventListener('click', () => {
      requestAnimationFrame(() => {
        fig.classList.toggle('shown', btn.getAttribute('aria-expanded') === 'true');
        place();
      });
    });
    document.getElementById(btn.getAttribute('aria-controls')).addEventListener('transitionend', place);
  });

  // the photos glide out two seconds after the company name comes into view
  const DELAY = 2000;
  const reveal = (section) => section.querySelectorAll('.side .media:not([data-for])').forEach((el) => el.classList.add('in'));
  if ('IntersectionObserver' in window) {
    const timers = new Map();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const section = e.target.closest('.job');
        const isTitle = e.target.classList.contains('spaced');
        // photos on screen but the name already scrolled past (a jump straight down): show them soon
        if (!isTitle && section.querySelector('.spaced').getBoundingClientRect().bottom > 0) continue;
        io.unobserve(e.target);
        const wait = isTitle ? DELAY : 600;
        const due = Date.now() + wait;
        if (timers.has(section) && timers.get(section).due <= due) continue;
        if (timers.has(section)) clearTimeout(timers.get(section).id);
        timers.set(section, { due, id: setTimeout(() => reveal(section), wait) });
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.work .job .spaced, .work .job .side .media:not([data-for])').forEach((el) => io.observe(el));
  } else document.querySelectorAll('.work .job').forEach(reveal);

  // photo carousels: the centre photo is sharp and front-facing; hovering,
  // tapping or swiping brings a side photo round to the centre
  document.querySelectorAll('.work .carousel').forEach((box) => {
    const panels = [...box.querySelectorAll('.shot')];
    const n = panels.length;
    let centre = 0, busy = false;
    const render = () => panels.forEach((p, i) => {
      const slot = (i - centre + n) % n;   // 0 centre, 1 right, 2 left
      p.dataset.slot = String(slot);
      p.setAttribute('aria-hidden', slot === 0 ? 'false' : 'true');
    });
    const go = (i) => {
      i = (i + n) % n;
      if (i === centre || busy) return;
      centre = i; busy = true; render();
      setTimeout(() => { busy = false; }, 850);   // ignore panels sliding under a still pointer
    };
    panels.forEach((p, i) => {
      p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && p.dataset.slot !== '0') go(i); });
      p.addEventListener('click', () => { if (p.dataset.slot !== '0') go(i); });
    });
    let x0 = null;
    box.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    box.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 30) go(centre + (dx < 0 ? 1 : -1));
    });
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(centre + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(centre - 1); e.preventDefault(); }
    });
    render();
  });

  place();
  new ResizeObserver(place).observe(document.querySelector('main'));
  window.addEventListener('load', place);
})();

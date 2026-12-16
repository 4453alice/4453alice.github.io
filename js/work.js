// Work page: set each image beside the paragraph it belongs to, below the
// numeral, and let it glide in sideways when it comes into view.
(() => {
  const media = [...document.querySelectorAll('.work .side .media')];
  if (!media.length) return;
  const narrow = window.matchMedia('(max-width: 760px)');

  function place() {
    const bySide = new Map();
    for (const el of media) {
      const side = el.closest('.side');
      if (el.dataset.for && !el.classList.contains('shown')) continue;   // closed product: its sketch waits
      if (narrow.matches) { el.style.top = ''; side.style.minHeight = ''; continue; }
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
    document.querySelectorAll('.work .side').forEach((side) => { side.style.minHeight = bySide.has(side) ? bySide.get(side) + 'px' : ''; });
  }

  media.forEach((el) => { if (!el.classList.contains('stack') && !el.dataset.for) el.classList.add('slide'); });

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
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    media.filter((el) => !el.dataset.for).forEach((el) => io.observe(el));
  } else media.forEach((el) => el.classList.add('in'));

  place();
  new ResizeObserver(place).observe(document.querySelector('main'));
  window.addEventListener('load', place);
})();

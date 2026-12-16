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
    for (const [side, bottom] of bySide) side.style.minHeight = bottom + 'px';
  }

  media.forEach((el) => { if (!el.classList.contains('stack')) el.classList.add('slide'); });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    media.forEach((el) => io.observe(el));
  } else media.forEach((el) => el.classList.add('in'));

  place();
  new ResizeObserver(place).observe(document.querySelector('main'));
  window.addEventListener('load', place);
})();

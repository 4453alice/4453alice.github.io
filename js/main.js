// Mobile menu on inner pages.
const button = document.querySelector('.menu-button');
if (button) {
  const menu = document.getElementById(button.getAttribute('aria-controls'));
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
}

// Home page: on touch screens, show the bounce and glow before following the link.
const pillars = document.querySelectorAll('.pillar-link');
const touch = window.matchMedia('(hover: none)');
pillars.forEach((link) => {
  link.addEventListener('click', (e) => {
    if (!touch.matches || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    pillars.forEach((p) => p.classList.remove('active'));
    link.classList.add('active');
    setTimeout(() => { window.location.href = link.getAttribute('href'); }, 450);
  });
});
// Clear the highlight when returning with the back button.
window.addEventListener('pageshow', () => pillars.forEach((p) => p.classList.remove('active')));

// Home page: Contact button slides up a small panel with email and LinkedIn.
const contactButton = document.querySelector('.contact-button');
if (contactButton) {
  const box = contactButton.closest('.contact');
  const panel = document.getElementById(contactButton.getAttribute('aria-controls'));
  panel.hidden = false;
  const isOpen = () => box.classList.contains('open');
  const setContact = (open) => {
    box.classList.toggle('open', open);
    contactButton.setAttribute('aria-expanded', String(open));
  };
  contactButton.addEventListener('click', (e) => { e.stopPropagation(); setContact(!isOpen()); });
  document.addEventListener('click', (e) => { if (isOpen() && !box.contains(e.target)) setContact(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setContact(false); contactButton.focus(); }
  });
}

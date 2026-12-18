const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

const menuIsOpen = () => menu.getAttribute('aria-expanded') === 'true';

document.documentElement.classList.add('menu-ready');
menu.addEventListener('click', () => setMenu(!menuIsOpen()));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menuIsOpen()) return;
  setMenu(false);
  menu.focus();
});

document.addEventListener('click', (event) => {
  if (menuIsOpen() && !event.target.closest('.header-inner')) setMenu(false);
});

// Reset the mobile disclosure when the desktop navigation takes over.
matchMedia('(min-width: 1001px)').addEventListener('change', () => setMenu(false));

// Общее мобильное меню на всех страницах медиа.
const burger = document.querySelector('#burger');
const nav = document.querySelector('#main-nav');

if (burger && nav) {
  const mobile = window.matchMedia('(max-width: 760px)');

  function setOpen(open) {
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.hidden = mobile.matches && !open;
  }

  function syncMenu() {
    burger.hidden = !mobile.matches;
    setOpen(false);
  }

  burger.addEventListener('click', () => {
    setOpen(burger.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && mobile.matches) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      burger.focus();
    }
  });

  mobile.addEventListener('change', syncMenu);
  syncMenu();
}

// общее мобильное меню
const burger = document.querySelector('#burger');
const links = document.querySelectorAll('.header__link');

burger.addEventListener('click', () => {
  burger.classList.toggle('header__burger--active');
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('header__burger--active');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.classList.contains('header__burger--active')) {
    burger.classList.remove('header__burger--active');
    burger.focus();
  }
});

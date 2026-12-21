import '../stylesheets/style.css';
import './footer.js';

import photoOriginal from '../images/styleguide/photo-original.webp';
import photoCyan from '../images/styleguide/photo-cyan.webp';
import photoMagenta from '../images/styleguide/photo-magenta.webp';
import photoYellow from '../images/styleguide/photo-yellow.webp';
import photoDark from '../images/styleguide/photo-dark.webp';

// при открытии страницы начинаем с самого верха
history.scrollRestoration = 'manual';

if (location.hash) {
  history.replaceState(null, '', location.pathname + location.search);
}

window.scrollTo(0, 0);

// боковое меню

const sidebar = document.querySelector('.styleguide-nav');
const links = document.querySelectorAll('.styleguide-nav__link');
const burger = document.querySelector('.styleguide-nav__burger');

burger.addEventListener('click', () => {
  burger.classList.toggle('styleguide-nav__burger--active');
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('styleguide-nav__burger--active');
  });
});

document.addEventListener('click', (event) => {
  if (!sidebar.contains(event.target)) {
    burger.classList.remove('styleguide-nav__burger--active');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.classList.contains('styleguide-nav__burger--active')) {
    burger.classList.remove('styleguide-nav__burger--active');
    burger.focus();
  }
});

// активный пункт меню при прокрутке

const main = document.querySelector('.styleguide__main');

function updateNavigation() {
  let activeLink = links[0];
  let offset = 100;

  if (burger.offsetWidth > 0) {
    offset = sidebar.offsetHeight + 20;
  }

  links.forEach((link) => {
    const section = document.querySelector(link.hash);
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= offset) {
      activeLink = link;
    }

    link.classList.remove('styleguide-nav__link--active');
  });

  if (main.getBoundingClientRect().bottom <= window.innerHeight) {
    activeLink = links[links.length - 1];
  }

  activeLink.classList.add('styleguide-nav__link--active');
}

window.addEventListener('scroll', updateNavigation);
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);

updateNavigation();

// анимация ползунков

const character = document.querySelector('.brand-character');
const sliders = character.querySelectorAll('.brand-character__slider');

let sliderIndex = 0;
let sliderTimer;

function resetSliders() {
  clearTimeout(sliderTimer);
  sliderIndex = 0;

  sliders.forEach((slider) => {
    slider.classList.remove('brand-character__slider--filled');
  });
}

function animateSliders() {
  if (sliderIndex < sliders.length) {
    sliders[sliderIndex].classList.add('brand-character__slider--filled');

    sliderIndex++;

    if (sliderIndex === sliders.length) {
      sliderTimer = setTimeout(animateSliders, 4900);
    } else {
      sliderTimer = setTimeout(animateSliders, 1600);
    }
  } else {
    resetSliders();
    sliderTimer = setTimeout(animateSliders, 400);
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    resetSliders();

    if (entries[0].intersectionRatio >= 0.22) {
      sliderTimer = setTimeout(animateSliders, 300);
    }
  },
  { threshold: 0.22 }
);

observer.observe(character);

// переключение фотографий

const photoButtons = document.querySelectorAll('.photo-style__button');
const photoImage = document.querySelector('#photo-image');

const photos = [
  photoOriginal,
  photoCyan,
  photoMagenta,
  photoYellow,
  photoDark,
];

photoButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    photoButtons.forEach((item) => {
      item.classList.remove('photo-style__button--active');
      item.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('photo-style__button--active');
    button.setAttribute('aria-pressed', 'true');

    photoImage.src = photos[index];
    photoImage.alt = button.textContent.trim() + ' — пример фотостиля';
  });
});

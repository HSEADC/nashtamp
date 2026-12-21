// общее мобильное меню
const burger = document.querySelector('#burger');
const links = document.querySelectorAll('.header__link');

const content = document.querySelectorAll('.header--sticky ~ :is(main, footer)');
const mobile = window.matchMedia('(max-width: 47.5em)');

function setMenu(open) {
  burger.classList.toggle('header__burger--active', open);
  burger.setAttribute('aria-expanded', String(open));
  content.forEach((element) => {
    element.inert = open;
  });
}

burger.addEventListener('click', () => {
  setMenu(!burger.classList.contains('header__burger--active'));
});

links.forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

mobile.addEventListener('change', () => setMenu(false));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.classList.contains('header__burger--active')) {
    setMenu(false);
    burger.focus();
  }
});

window.addEventListener('pageshow', (event) => {
  if (event.persisted) setMenu(false);
});

export function initScrollbar(name) {
  // полоса прокрутки
  const root = document.documentElement;
  const content = document.querySelector('.page__content');
  const scrollbar = document.querySelector(`.${name}__scrollbar`);
  const thumb = document.querySelector(`.${name}__thumb`);
  let scrollRange = 0;
  const startHeight = 0.4;
  let grabOffset = 0;

  function updateScrollbar() {
    if (!scrollRange) return;

    const progress = Math.min(1, Math.max(0, window.scrollY / scrollRange));
    thumb.style.height = `${(startHeight + progress * (1 - startHeight)) * 100}%`;
  }

  function resizeScrollbar() {
    scrollRange = Math.max(0, root.scrollHeight - root.clientHeight);
    root.classList.toggle(`${name}--scrollable`, scrollRange > 0);
    const top = content.offsetTop;
    document.body.style.setProperty('--paper-top', `${top}px`);
    document.body.style.setProperty('--paper-bottom', `${top + content.offsetHeight}px`);
    updateScrollbar();
  }

  thumb.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;

    grabOffset = thumb.getBoundingClientRect().bottom - event.clientY;
    thumb.setPointerCapture(event.pointerId);
  });

  thumb.addEventListener('pointermove', (event) => {
    if (!thumb.hasPointerCapture(event.pointerId) || !scrollRange) return;

    const thumbRange = scrollbar.clientHeight * (1 - startHeight);

    const bottom = event.clientY + grabOffset;
    const progress = 1 - (scrollbar.clientHeight - bottom) / thumbRange;
    window.scrollTo(0, progress * scrollRange);
  });

  window.addEventListener('scroll', updateScrollbar, { passive: true });
  window.addEventListener('resize', resizeScrollbar);
  new ResizeObserver(resizeScrollbar).observe(document.body);
  resizeScrollbar();
}


if (document.body.matches('.page--dictionary, .page--article')) {
  const bar = document.createElement('div');
  bar.className = 'home__scrollbar';
  bar.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'home__thumb';
  bar.append(thumb);
  document.body.append(bar);
  initScrollbar('home');
}

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (document.body.matches('.page--home, .page--about, .page--dictionary')) {
  const root = document.documentElement;
  const mouse = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let frame = 0;
  let previousTime;

  function interpolate(time) {
    const elapsed = previousTime === undefined ? 16 : time - previousTime;
    previousTime = time;
    const easing = 1 - Math.exp(-elapsed / 85);
    x += (targetX - x) * easing;
    y += (targetY - y) * easing;
    const settled = Math.hypot(targetX - x, targetY - y) < 0.001;
    if (settled) {
      x = targetX;
      y = targetY;
    }
    root.style.setProperty('--decor-x', x);
    root.style.setProperty('--decor-y', y);
    frame = settled ? 0 : requestAnimationFrame(interpolate);
  }

  function schedule() {
    if (frame) return;
    previousTime = undefined;
    frame = requestAnimationFrame(interpolate);
  }

  function reset() {
    targetX = 0;
    targetY = 0;
    if (x || y || frame) schedule();
  }

  function clearMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    x = y = targetX = targetY = 0;
    root.style.removeProperty('--decor-x');
    root.style.removeProperty('--decor-y');
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') {
      if (x || y || frame) clearMotion();
      return;
    }
    if (!motion.matches || !mouse.matches) return;

    targetX = Math.max(-1, Math.min(1, event.clientX / window.innerWidth * 2 - 1));
    targetY = Math.max(-1, Math.min(1, event.clientY / window.innerHeight * 2 - 1));
    const distance = Math.max(1, Math.hypot(targetX, targetY));
    targetX /= distance;
    targetY /= distance;
    schedule();
  }, { passive: true });

  root.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  motion.addEventListener('change', clearMotion);
  mouse.addEventListener('change', clearMotion);

  const mission = document.querySelector('.about__mission');
  if (mission && motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      mission.classList.add('is-visible');
      observer.disconnect();
    });
    observer.observe(mission);
  }
}

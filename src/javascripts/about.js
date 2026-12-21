import './footer.js';
import './navigation.js';

// полоса прокрутки
const root = document.documentElement;
const content = document.querySelector('.page__content');
const scrollbar = document.querySelector('.about__scrollbar');
const thumb = document.querySelector('.about__thumb');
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
  root.classList.toggle('about--scrollable', scrollRange > 0);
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

// Однократное раскрытие графики при появлении в окне
if ('IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('about--animated');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  });

  document.querySelectorAll('.about__trails, .about__card').forEach((element) => {
    observer.observe(element);
  });

  window.addEventListener('load', () => {
    document.querySelector('.about__hero').classList.add('is-visible');
  }, { once: true });
}

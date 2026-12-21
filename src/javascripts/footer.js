// отправка формы через formspree
const form = document.querySelector('.footer__form');
const status = document.querySelector('.footer__status');
const submit = document.querySelector('.footer__submit');
const email = document.querySelector('.footer__input');

email.addEventListener('invalid', () => {
  status.textContent = 'Введи корректный e-mail, например name@example.com.';
});

email.addEventListener('input', () => {
  if (!submit.disabled) {
    status.textContent = '';
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) {
    return;
  }

  submit.disabled = true;
  status.textContent = 'Отправляем…';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });

    const result = await response.json();

    if (response.ok && result.ok === true) {
      status.textContent = 'Спасибо! Сообщим об обновлениях.';
      form.reset();
    } else {
      status.textContent = 'Не получилось отправить. Попробуй ещё раз.';
    }
  } catch {
    status.textContent = 'Не получилось отправить. Проверь соединение и попробуй ещё раз.';
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
  }
});


// Видимый курсор следует за системной активной точкой без интерполяции координат.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const cursor = document.createElement('div');
cursor.className = 'site-cursor';
cursor.setAttribute('aria-hidden', 'true');
document.body.append(cursor);
for (let index = 0; index < 4; index += 1) cursor.append(document.createElement('span'));

function hideCursor() {
  document.documentElement.classList.remove('has-site-cursor');
}

window.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType !== 'mouse') {
    hideCursor();
    return;
  }
  const target = document.elementFromPoint(event.clientX, event.clientY);
  if (!target || target.closest('input, textarea, select, [contenteditable], [class$="__thumb"], button:disabled')) {
    hideCursor();
    return;
  }
  cursor.style.translate = `${event.clientX - 25}px ${event.clientY - 25}px`;
  cursor.classList.toggle('site-cursor--footer', Boolean(target.closest('.footer')));
  cursor.classList.toggle('site-cursor--pointer', Boolean(target.closest('a, button, .home__item, .home__cards .article-card')));
  document.documentElement.classList.add('has-site-cursor');
}, { passive: true });

document.addEventListener('pointerleave', hideCursor);
window.addEventListener('blur', hideCursor);
finePointer.addEventListener('change', hideCursor);
document.addEventListener('pointercancel', hideCursor);

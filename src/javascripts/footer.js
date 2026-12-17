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

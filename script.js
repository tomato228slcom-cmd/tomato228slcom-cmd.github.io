(function () {
  'use strict';

  // --- Мобильное меню ---
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      toggle.setAttribute('aria-label', open ? 'Открыть меню' : 'Закрыть меню');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Год в футере ---
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // --- Отправка формы через Formspree ---
  var form = document.getElementById('booking-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  var submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var originalText = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Отправляем…';
    status.textContent = '';
    status.className = 'form-status';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json().catch(function () { return {}; });
      })
      .then(function () {
        form.reset();
        status.textContent =
          'Спасибо! Заявка отправлена. Мы свяжемся с вами в ближайшее время.';
        status.classList.add('is-success');
      })
      .catch(function () {
        status.textContent =
          'Не удалось отправить заявку. Позвоните по телефону или напишите в Telegram.';
        status.classList.add('is-error');
      })
      .finally(function () {
        submit.disabled = false;
        submit.textContent = originalText;
      });
  });
})();

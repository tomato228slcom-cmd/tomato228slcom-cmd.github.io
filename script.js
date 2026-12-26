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

  // --- Форма: отправка на почту без Formspree ---
  var form = document.getElementById('booking-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  var submit = form.querySelector('button[type="submit"]');

  function openMailClient(data) {
    var subject = 'Заявка с сайта — ' + (data.get('name') || 'пациент');
    var body = [
      'Имя родителя: ' + (data.get('name') || ''),
      'Телефон: ' + (data.get('phone') || ''),
      'Возраст ребёнка: ' + (data.get('child_age') || '—'),
      'Что беспокоит / вопрос: ' + (data.get('message') || '—'),
      'Удобный способ связи: ' + (data.get('channel') || '')
    ].join('\n');

    window.location.href = 'mailto:barkolga26@yandex.ru?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var data = new FormData(form);
    var action = form.getAttribute('action') || '';

    // Если Formspree ещё не настроен — сразу открываем почту
    if (action.indexOf('XXXXXXXX') !== -1 || action === '') {
      status.textContent = 'Открываю почту для отправки заявки на barkolga26@yandex.ru… Если почта не открылась — позвоните: +7 (926) 149-75-49.';
      status.className = 'form-status is-success';
      openMailClient(data);
      return;
    }

    // Если Formspree настроен — пробуем отправить, при ошибке открываем почту
    var originalText = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Отправляем…';
    status.textContent = '';
    status.className = 'form-status';

    fetch(action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        status.textContent = 'Спасибо! Заявка отправлена. Мы свяжемся с вами в ближайшее время.';
        status.classList.add('is-success');
      })
      .catch(function () {
        status.textContent = 'Открываю почту для отправки заявки…';
        status.classList.add('is-success');
        openMailClient(data);
      })
      .finally(function () {
        submit.disabled = false;
        submit.textContent = originalText;
      });
  });
})();

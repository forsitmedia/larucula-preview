(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.getElementById('main-navigation');

  function setMenu(open) {
    if (!header || !toggle || !navigation) return;
    header.classList.toggle('menu-open', open);
    navigation.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle) toggle.addEventListener('click', function () {
    setMenu(!header.classList.contains('menu-open'));
  });
  if (navigation) navigation.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });

  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dots span'));
  let activeSlide = 0;
  function showSlide(index) {
    slides.forEach(function (slide, i) {
      const active = i === index;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.alt = active ? slide.dataset.alt : '';
    });
    dots.forEach(function (dot, i) { dot.classList.toggle('active', i === index); });
  }
  if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(function () {
      activeSlide = (activeSlide + 1) % slides.length;
      showSlide(activeSlide);
    }, 5000);
  }

  const form = document.querySelector('.booking-form');
  if (form) {
    const placeButtons = Array.from(form.querySelectorAll('.place-options button'));
    const restaurantInput = form.querySelector('[name="restaurant"]');
    const sameDayPhone = form.querySelector('[data-selected-phone]');
    placeButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        placeButtons.forEach(function (item) {
          item.classList.toggle('selected', item === button);
          item.setAttribute('aria-pressed', String(item === button));
        });
        restaurantInput.value = button.dataset.restaurant;
        sameDayPhone.href = 'tel:' + button.dataset.tel;
        sameDayPhone.textContent = button.dataset.phone;
      });
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      form.hidden = true;
      document.querySelector('.booking-success').hidden = false;
      document.querySelector('.booking-success').focus();
    });
    const reset = document.querySelector('[data-new-booking]');
    if (reset) reset.addEventListener('click', function () {
      form.reset();
      form.hidden = false;
      document.querySelector('.booking-success').hidden = true;
      form.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  }

  const dateInput = document.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
})();

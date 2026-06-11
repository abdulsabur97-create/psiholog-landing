// Лендинг психолога — интерактив (vanilla JS)
(function () {
  'use strict';

  // --- Хедер: фон при скролле ---
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 24) { header.classList.add('scrolled'); }
    else { header.classList.remove('scrolled'); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Tubelight-навбар: активный пункт + скользящая «лампа» ---
  var nav = document.getElementById('tubelightNav');
  var lamp = document.getElementById('tubelightLamp');
  var items = Array.prototype.slice.call(nav.querySelectorAll('.tubelight-item'));

  function moveLamp(item) {
    if (!item) { return; }
    lamp.style.left = item.offsetLeft + 'px';
    lamp.style.width = item.offsetWidth + 'px';
  }
  function setActive(item) {
    if (!item) { return; }
    items.forEach(function (i) { i.classList.toggle('active', i === item); });
    moveLamp(item);
  }

  // стартовая «лампа» под первым пунктом
  setActive(items[0]);
  // пересчёт после загрузки шрифтов и при ресайзе (текст ↔ иконки)
  window.addEventListener('load', function () { moveLamp(nav.querySelector('.tubelight-item.active')); });
  window.addEventListener('resize', function () { moveLamp(nav.querySelector('.tubelight-item.active')); });

  items.forEach(function (item) {
    item.addEventListener('click', function () { setActive(item); });
  });

  // --- Активный пункт по секции при скролле ---
  var linkById = {};
  items.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    if (document.getElementById(id)) { linkById[id] = a; }
  });
  var watched = Object.keys(linkById).map(function (id) { return document.getElementById(id); });
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { setActive(linkById[entry.target.id]); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  watched.forEach(function (s) { sectionObserver.observe(s); });

  // --- FAQ аккордеон ---
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // --- Reveal-анимации на скролле ---
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  if (reduced) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }
})();

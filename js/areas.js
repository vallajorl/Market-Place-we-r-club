/* Carrusel de "Gestión de áreas" en Para el club.
   Pestañas, flechas, puntos y deslizar con el dedo cambian a la vez la
   captura, la descripción y los ticks. Los enlaces antiguos
   (/club/#socios, #material…) abren su área. */
(function () {
  var root = document.querySelector('[data-areas]');
  if (!root) return;
  var tabs = [].slice.call(root.querySelectorAll('.areas__tab'));
  var panels = [].slice.call(root.querySelectorAll('.areas__panel'));
  var slides = [].slice.call(root.querySelectorAll('.areas__slide'));
  var dots = [].slice.call(root.querySelectorAll('.areas__dot'));
  var track = root.querySelector('.areas__track');
  var ids = ['socios', 'material', 'actividades', 'merchandising', 'escuela'];
  var cur = 0;

  function go(i, focus) {
    var n = tabs.length;
    i = (i + n) % n;
    cur = i;
    track.style.transform = 'translateX(' + (-100 * i) + '%)';
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach(function (p, k) { p.hidden = k !== i; });
    slides.forEach(function (s, k) { if (k === i) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
    dots.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    var active = tabs[i];
    var bar = active.parentNode;
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
  }

  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { go(k); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
    });
  });
  [].forEach.call(root.querySelectorAll('.areas__arrow'), function (b) {
    b.addEventListener('click', function () { go(cur + Number(b.getAttribute('data-dir'))); });
  });

  var x0 = null;
  track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  function fromHash() {
    var k = ids.indexOf(location.hash.slice(1));
    if (k >= 0) go(k);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();

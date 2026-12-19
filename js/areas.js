/* Carruseles de Para el club ("Gestión de áreas" y "CRM de contabilidad").
   Pestañas, flechas, puntos y deslizar con el dedo cambian a la vez la
   captura, la descripción y los ticks. Cada carrusel lleva anclas
   (.areas__anchor) con el id de cada vista: los enlaces como
   /club/#socios o /club/#conciliacion abren esa vista. */
(function () {
  var roots = [].slice.call(document.querySelectorAll('[data-areas]'));
  var setters = [];

  roots.forEach(function (root) {
    var tabs = [].slice.call(root.querySelectorAll('.areas__tab'));
    var panels = [].slice.call(root.querySelectorAll('.areas__panel'));
    var slides = [].slice.call(root.querySelectorAll('.areas__slide'));
    var dots = [].slice.call(root.querySelectorAll('.areas__dot'));
    var track = root.querySelector('.areas__track');
    var ids = [].map.call(root.querySelectorAll('.areas__anchor'), function (a) { return a.id; });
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
      var bar = tabs[i].parentNode;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tabs[i].offsetLeft - (bar.clientWidth - tabs[i].offsetWidth) / 2, behavior: 'smooth' });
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

    setters.push(function (id) {
      var k = ids.indexOf(id);
      if (k >= 0) go(k);
    });
  });

  function fromHash() {
    var id = location.hash.slice(1);
    setters.forEach(function (set) { set(id); });
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();

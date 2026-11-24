// Hero de la home: va cambiando el tipo de club ("club de montaña", "peña"…).
// Es decorativo: el texto completo está en un <span class="sr-only"> para lectores
// de pantalla. Si el usuario prefiere menos movimiento, no rota.
(function () {
  const el = document.querySelector('.rotator[data-words]');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const words = el.dataset.words.split('|');
  const em = el.querySelector('em');
  let i = 0;
  setInterval(() => {
    el.classList.add('is-out');
    setTimeout(() => {
      i = (i + 1) % words.length;
      em.textContent = words[i];
      el.classList.remove('is-out');
    }, 250);
  }, 2600);
})();

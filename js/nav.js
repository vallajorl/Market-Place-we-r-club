// Menú principal: en pantallas estrechas se abre y cierra con el botón.
// Los desplegables ("Para tu club", "Funcionalidades") se abren al pasar el
// ratón en escritorio (CSS) y con clic o teclado en cualquier pantalla (aquí).
(function () {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (!open) closeDrops();
  }

  // --- Desplegables ---
  const dropBtns = [...menu.querySelectorAll('.nav__drop-btn')];

  function setDrop(btn, open) {
    const drop = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (drop) drop.classList.toggle('is-open', open);
  }
  function closeDrops(except) {
    dropBtns.forEach((b) => { if (b !== except) setDrop(b, false); });
  }

  // Primer clic: abre el desplegable. Segundo clic con el desplegable
  // abierto: lleva a la página de esa sección (/socio/, /club/…).
  dropBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-expanded') === 'true') {
        const page = btn.closest('.nav__item')?.dataset.section;
        if (page) { location.href = page; return; }
      }
      closeDrops(btn);
      setDrop(btn, true);
    });
  });

  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.nav__item')) closeDrops();
  });

  // Marca la sección actual en el botón del desplegable.
  menu.querySelectorAll('.nav__item[data-section]').forEach((item) => {
    if (location.pathname.startsWith(item.dataset.section)) item.classList.add('is-current');
  });

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (ev) => { if (ev.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    const openBtn = dropBtns.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (openBtn) { closeDrops(); openBtn.focus(); return; }
    if (menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();

// Contacto: los botones "Pide una demo" enlazan a /contacto/?motivo=demo.
// Con ese parámetro se elige el motivo en el formulario y se adapta el título.
(function () {
  const motivo = new URLSearchParams(location.search).get('motivo');
  const select = document.getElementById('f-reason');
  if (!motivo || !select) return;
  const option = [...select.options].find((o) => o.value === motivo);
  if (!option) return;
  select.value = motivo;

  if (motivo === 'demo') {
    const title = document.getElementById('contact-form-title');
    const msg = document.getElementById('f-msg');
    if (title) title.textContent = 'Pide una demo.';
    if (msg) msg.placeholder = 'Cuéntanos cómo es vuestro club, cuántos socios tenéis y qué os gustaría ver en la demo.';
    // En móvil el formulario queda debajo de los canales: lo acercamos.
    // Se espera a que cargue todo (fuentes incluidas) para medir bien.
    const form = document.getElementById('contact-form');
    const bring = () => {
      if (form && form.getBoundingClientRect().top > innerHeight * 0.8) {
        form.scrollIntoView({ block: 'start' });
      }
    };
    if (document.readyState === 'complete') bring();
    else addEventListener('load', bring, { once: true });
  }
})();

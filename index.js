/* RIBOLDI TECH - JavaScript principal
   Funciones: menú adaptable y envío de solicitudes de presupuesto por WhatsApp.
*/

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5493364273260';

  // Menú para celulares: admite distintos nombres habituales de clases e IDs.
  const menuButton = document.querySelector(
    '#menu-toggle, #menuToggle, .menu-toggle, .menu-btn, [data-menu-toggle]'
  );
  const navigation = document.querySelector(
    '#nav-links, #navLinks, .nav-links, .navbar-menu, .navigation'
  );

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('active');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navigation.classList.remove('active');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Busca el formulario de contacto/presupuesto.
  const quoteForm = document.querySelector(
    '#presupuestoForm, #formPresupuesto, #contactForm, #contact-form, #consultaForm, form[data-quote-form]'
  );

  if (quoteForm) {
    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(quoteForm);
      const getValue = (...keys) => {
        for (const key of keys) {
          const value = formData.get(key);
          if (value !== null && String(value).trim() !== '') {
            return String(value).trim();
          }
        }
        return '';
      };

      const nombre = getValue('nombre', 'name', 'nombreCompleto');
      const telefono = getValue('telefono', 'teléfono', 'phone', 'celular');
      const email = getValue('email', 'correo');
      const servicio = getValue('servicio', 'service', 'tipoServicio');
      const mensaje = getValue('mensaje', 'message', 'consulta', 'descripcion');

      if (!nombre || !telefono || !servicio) {
        alert('Por favor, completá tu nombre, teléfono y el servicio que necesitás.');
        return;
      }

      const whatsappMessage = [
        'Hola, RIBOLDI TECH. Quiero solicitar un presupuesto.',
        '',
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        email ? `Correo: ${email}` : '',
        `Servicio solicitado: ${servicio}`,
        mensaje ? `Detalles: ${mensaje}` : ''
      ].filter(Boolean).join('\n');

      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    });
  }

  // Actualiza automáticamente el año del pie de página si existe ese elemento.
  const yearElement = document.querySelector('#current-year, #year, [data-current-year]');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
})();

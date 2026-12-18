const WHATSAPP_PHONE = "5493364273260";

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Año automático en el footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Barra de progreso de scroll y estado del header
  const progressBar = document.getElementById("scrollProgress");
  const header = document.querySelector(".site-header");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Transiciones de entrada (reveal) con respaldo si el observer no dispara
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const showElement = (el) => {
    if (el.classList.contains("is-visible")) return;
    const siblings = Array.from(el.parentElement?.querySelectorAll(".reveal") || []);
    const index = Math.max(siblings.indexOf(el), 0);
    el.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
    el.classList.add("is-visible");
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          showElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));

    // Respaldo: si algo quedó visible o cerca del viewport al cargar/scrollear, lo muestra
    const revealNearViewport = () => {
      const triggerY = window.innerHeight * 1.05;
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top <= triggerY) {
          showElement(el);
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", revealNearViewport, { passive: true });
    window.addEventListener("resize", revealNearViewport, { passive: true });
    setTimeout(revealNearViewport, 250);
  } else {
    reveals.forEach(showElement);
  }

  // 5. Seguimiento por código -> WhatsApp
  const trackingForm = document.getElementById("trackingForm");
  trackingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("trackingCode");
    const code = input?.value.trim().toUpperCase();
    if (!code) return;

    const msg = `Hola RIBOLDI TECH, quiero consultar el estado de mi equipo. Código de seguimiento: ${code}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  // 6. Opiniones con emojis
  const ratingButtons = document.querySelectorAll(".rating-option");
  const ratingFeedback = document.getElementById("ratingFeedback");
  const ratingMessages = {
    "Malo": "Lamentamos que no haya sido la mejor experiencia. Si querés, contanos por WhatsApp cómo podemos mejorar.",
    "Bueno": "¡Gracias por tu calificación! Seguimos trabajando para mejorar cada detalle.",
    "Muy bueno": "¡Qué alegría saberlo! Gracias por confiar en RIBOLDI TECH.",
    "Excelente": "¡Muchas gracias por elegirnos! Nos motiva a seguir dando lo mejor."
  };

  ratingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      ratingButtons.forEach((b) => {
        b.classList.remove("is-selected");
        b.setAttribute("aria-pressed", "false");
      });

      btn.classList.add("is-selected");
      btn.setAttribute("aria-pressed", "true");

      const value = btn.dataset.rating || "";
      if (ratingFeedback) {
        ratingFeedback.classList.remove("is-updated");
        void ratingFeedback.offsetWidth;
        ratingFeedback.textContent = ratingMessages[value] || `Calificaste tu experiencia como "${value}". ¡Gracias!`;
        ratingFeedback.classList.add("is-updated");
      }
    });
  });

  // 7. Formulario de presupuesto -> WhatsApp
  const quoteForm = document.getElementById("quoteForm");
  quoteForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(quoteForm);
    const nombre = String(data.get("nombre") || "").trim();
    const telefono = String(data.get("telefono") || "").trim();
    const equipo = String(data.get("equipo") || "").trim();
    const servicio = String(data.get("servicio") || "").trim();
    const detalle = String(data.get("detalle") || "").trim();

    const msg = [
      "Hola RIBOLDI TECH, quiero solicitar un presupuesto:",
      `• Nombre: ${nombre}`,
      `• Teléfono: ${telefono}`,
      `• Equipo: ${equipo}`,
      `• Servicio: ${servicio}`,
      detalle ? `• Detalle: ${detalle}` : null
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });
});

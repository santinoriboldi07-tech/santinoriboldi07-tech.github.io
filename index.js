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

  // 4. Carrusel simple del hero (5 diapositivas)
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroCounter = document.getElementById("heroSlideCounter");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");

  if (heroSlides.length > 0) {
    let currentSlide = 0;

    const renderHeroSlide = (index) => {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === currentSlide);
      });
      if (heroCounter) {
        heroCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(heroSlides.length).padStart(2, "0")}`;
      }
    };

    heroPrev?.addEventListener("click", () => renderHeroSlide(currentSlide - 1));
    heroNext?.addEventListener("click", () => renderHeroSlide(currentSlide + 1));
    renderHeroSlide(0);
  }

  // 5. Transiciones de entrada (reveal) con respaldo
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

  // 6. Seguimiento semi-automático (ordenes.json + respaldo WhatsApp)
  const trackingForm = document.getElementById("trackingForm");
  const trackingResult = document.getElementById("trackingResult");

  trackingForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("trackingCode");
    const code = input?.value.trim().toUpperCase();
    if (!code || !trackingResult) return;

    const waMsg = `Hola RIBOLDI TECH, quiero consultar el estado de mi equipo. Código de seguimiento: ${code}`;
    const waUrl = buildWhatsAppUrl(waMsg);

    trackingResult.hidden = false;
    trackingResult.innerHTML = `<small>Buscando orden ${code}...</small>`;

    try {
      const res = await fetch(`ordenes.json?v=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) throw new Error("No se pudo cargar ordenes.json");
      const orders = await res.json();
      const order = orders[code];

      if (!order) {
        trackingResult.innerHTML = `
          <div>No encontramos el código <b>${code}</b> en el listado público.</div>
          <a class="tracking-wa-link" href="${waUrl}" target="_blank" rel="noopener">Consultar por WhatsApp ↗</a>
        `;
        return;
      }

      const step = Math.min(Math.max(Number(order.paso) || 1, 1), 4);
      const bars = [1, 2, 3, 4]
        .map((n) => `<span class="${n <= step ? "is-done" : ""}"></span>`)
        .join("");

      trackingResult.innerHTML = `
        <div class="tracking-result-top">
          <b>${code} · ${order.equipo || "Equipo"}</b>
          <span class="tracking-badge">${order.estado || "En proceso"}</span>
        </div>
        <div class="tracking-steps" aria-label="Progreso ${step} de 4">${bars}</div>
        ${order.nota ? `<small>${order.nota}</small>` : ""}
        <div class="tracking-result-top">
          <small>Actualizado: ${order.actualizado || "—"}</small>
          <a class="tracking-wa-link" href="${waUrl}" target="_blank" rel="noopener">Escribir por WhatsApp ↗</a>
        </div>
      `;
    } catch {
      window.open(waUrl, "_blank", "noopener");
      trackingResult.innerHTML = `
        <div>Abrimos WhatsApp con tu consulta para <b>${code}</b>.</div>
        <a class="tracking-wa-link" href="${waUrl}" target="_blank" rel="noopener">Abrir WhatsApp de nuevo ↗</a>
      `;
    }
  });

  // 7. Opiniones con emojis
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

  // 8. Formulario de presupuesto -> WhatsApp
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

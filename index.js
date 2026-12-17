const WHATSAPP_NUMBER = "5493364383170";

// MENÚ PARA CELULARES
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// ANIMACIONES AL DESPLAZARSE
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay =
          `${Math.min(index % 4, 3) * 90}ms`;

        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.13,
    rootMargin: "0px 0px -45px 0px"
  });

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("revealed"));
}

// BARRA DE PROGRESO
const progress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;

  if (progress) {
    progress.style.width = `${amount}%`;
  }
}, { passive: true });

// CONSULTA DE SEGUIMIENTO
document.getElementById("trackingForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const code = document.getElementById("trackingCode").value.trim();

  if (!code) return;

  const message =
    `Hola, RIBOLDI TECH. Quisiera consultar el estado de mi servicio. Mi código de seguimiento es: ${code}.`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
});

// OPINIONES
const ratingFeedback = document.getElementById("ratingFeedback");

document.querySelectorAll(".rating-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".rating-option").forEach(option => {
      option.classList.remove("selected");
    });

    button.classList.add("selected");

    const rating = button.dataset.rating;

    try {
      localStorage.setItem("riboldiTechRating", rating);
    } catch (_) {}

    if (ratingFeedback) {
      ratingFeedback.textContent =
        `¡Gracias! Seleccionaste: ${rating}. Tu opinión nos ayuda a mejorar.`;
    }
  });
});

// FORMULARIO DE PRESUPUESTO
document.getElementById("quoteForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);

  const message = [
    "Hola, RIBOLDI TECH. Quiero solicitar un presupuesto.",
    `Nombre: ${form.get("nombre")}`,
    `Teléfono: ${form.get("telefono")}`,
    `Equipo: ${form.get("equipo")}`,
    `Servicio: ${form.get("servicio")}`,
    `Detalle: ${form.get("detalle") || "Sin detalles adicionales"}`
  ].join("\n");

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
});

// AÑO AUTOMÁTICO
document.getElementById("year").textContent =
  new Date().getFullYear();

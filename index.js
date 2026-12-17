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
// ==================================
// INTERACCIÓN 3D - RIBOLDI TECH
// ==================================

const hardwareScene = document.getElementById("hardwareScene");
const heroVisual = document.querySelector(".hero-visual");

if (hardwareScene && heroVisual) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reduceMotion) {
    heroVisual.addEventListener("pointermove", event => {
      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 13;
      const rotateX = (0.5 - y) * 10;

      hardwareScene.style.setProperty(
        "--tilt-x",
        `${rotateX}deg`
      );

      hardwareScene.style.setProperty(
        "--tilt-y",
        `${rotateY}deg`
      );
    });

    heroVisual.addEventListener("pointerleave", () => {
      hardwareScene.style.setProperty("--tilt-x", "0deg");
      hardwareScene.style.setProperty("--tilt-y", "0deg");
    });
  }
}
/* ==================================
   BOTONES 3D - RIBOLDI TECH
================================== */

button,
.btn,
a.button,
input[type="submit"] {
  position: relative;
  transform: translateY(0);
  transition:
    transform .22s ease,
    box-shadow .22s ease,
    background-color .22s ease;
  box-shadow:
    0 5px 0 rgba(13, 48, 76, .28),
    0 9px 18px rgba(13, 48, 76, .13);
  cursor: pointer;
}

/* Elevación al pasar el cursor */
@media (hover: hover) {
  button:hover,
  .btn:hover,
  a.button:hover,
  input[type="submit"]:hover {
    transform: translateY(-4px);
    box-shadow:
      0 9px 0 rgba(13, 48, 76, .25),
      0 15px 24px rgba(13, 48, 76, .18);
  }
}

/* Efecto al presionar */
button:active,
.btn:active,
a.button:active,
input[type="submit"]:active {
  transform: translateY(3px);
  box-shadow:
    0 2px 0 rgba(13, 48, 76, .25),
    0 4px 9px rgba(13, 48, 76, .12);
}

/* Botones secundarios */
.btn-secondary,
button.secondary {
  box-shadow:
    0 4px 0 rgba(70, 120, 155, .22),
    0 8px 15px rgba(13, 48, 76, .08);
}

/* Accesibilidad */
@media (prefers-reduced-motion: reduce) {
  button,
  .btn,
  a.button,
  input[type="submit"] {
    transition: none;
  }
}

const WHATSAPP_NUMBER = "5493364273260";

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Menú para celulares
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Cerrar menú al seleccionar una sección
mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");

    if (menuToggle) {
      menuToggle.textContent = "☰";
    }
  });
});

// Formulario de presupuesto
document.querySelector("#quoteForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const message = [
    "Hola RIBOLDI TECH. Quisiera solicitar un presupuesto.",
    "",
    `Nombre: ${data.get("name")}`,
    `Teléfono: ${data.get("phone") || "No indicado"}`,
    `Equipo: ${data.get("device")}`,
    `Servicio: ${data.get("service")}`,
    `Problema: ${data.get("message")}`
  ].join("\n");

  openWhatsApp(message);
});

// Seguimiento de reparaciones
document.querySelector("#trackingForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const code = document.querySelector("#trackingCode").value.trim();

  if (!code) return;

  const message =
    `Hola RIBOLDI TECH. Quisiera consultar el estado de mi reparación. Mi código de seguimiento es: ${code}.`;

  openWhatsApp(message);
});

// Año automático en el pie de página
document.querySelector("#year").textContent = new Date().getFullYear();

// Animaciones suaves al desplazarse
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// Marcar la sección activa en el menú
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
  sectionObserver.observe(section);
});

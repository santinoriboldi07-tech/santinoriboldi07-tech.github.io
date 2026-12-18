// Seguimiento por código -> WhatsApp (+54 9 3364273260)
const trackingForm = document.getElementById("trackingForm");
trackingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("trackingCode");
  const code = input?.value.trim().toUpperCase();
  if (!code) return;

  const msg = `Hola RIBOLDI TECH, quiero consultar el estado de mi equipo. Código de seguimiento: ${code}`;
  window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
});

// Opiniones con emojis (Malo, Bueno, Muy bueno, Excelente)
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
      void ratingFeedback.offsetWidth; // reinicia la transición
      ratingFeedback.textContent = ratingMessages[value] || `Calificaste tu experiencia como "${value}". ¡Gracias!`;
      ratingFeedback.classList.add("is-updated");
    }
  });
});

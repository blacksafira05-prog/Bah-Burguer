document.addEventListener("DOMContentLoaded", () => {
  const anoSpan = document.querySelector("[data-year]");
  if (anoSpan) {
    anoSpan.textContent = String(new Date().getFullYear());
  }

  const imagens = document.querySelectorAll("img[data-fallback]");
  imagens.forEach((img) => {
    img.addEventListener("error", () => {
      const fallback = img.getAttribute("data-fallback");
      if (fallback && img.getAttribute("src") !== fallback) {
        img.setAttribute("src", fallback);
      }
    });
  });

  const form = document.getElementById("form-contato-bah");
  const feedback = document.getElementById("feedback-contato");

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nome = document.getElementById("contato-nome").value.trim();
      feedback.textContent = `Obrigado, ${nome || "cliente"}! Sua mensagem foi registrada. BAH BURGUER FAZ BEM!`;
      feedback.style.display = "block";
      form.reset();
    });
  }
});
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
});

const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = input.value.trim();

  if (codigo === "1234") {
    message.textContent = "¡Código correcto! Entrando...";
    message.style.color = "green";

    setTimeout(function() {
      window.location.href = "jokuk.html";
    }, 500);

  } else {
    message.textContent = "Búsqueda no encontrada. Inténtalo de nuevo.";
    message.style.color = "red";
  }
});

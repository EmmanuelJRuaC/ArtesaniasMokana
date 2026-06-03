const year = document.getElementById("copyright");

if (year) {
  year.innerHTML = `© ${new Date().getFullYear()} Artesanias Mokana. Todos los derechos reservados.`;
}

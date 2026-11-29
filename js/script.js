// Galería: pestañas por panel + flechas. Agrega <img data-grupo="..."> en el HTML y funciona sola.
const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const carrusel = document.querySelector(".carrusel");
if (carrusel) {
  const todas = Array.from(carrusel.querySelectorAll("img"));
  const pestanas = document.querySelectorAll(".tab");
  const pie = document.getElementById("pie-imagen");
  let grupo = todas[0].dataset.grupo, lista = [], actual = 0, pausa = false;
  function mostrar(pos) {
    todas.forEach(i => i.classList.remove("activa"));
    actual = (pos + lista.length) % lista.length;
    lista[actual].classList.add("activa");
    pie.textContent = lista[actual].alt + (lista.length > 1 ? " (" + (actual + 1) + " de " + lista.length + ")" : "");
  }
  function elegir(g) {
    grupo = g;
    lista = todas.filter(i => i.dataset.grupo === g);
    pestanas.forEach(t => t.classList.toggle("activo", t.dataset.grupo === g));
    carrusel.querySelectorAll(".flecha").forEach(f => (f.hidden = lista.length < 2));
    mostrar(0);
  }
  pestanas.forEach(t => t.addEventListener("click", () => elegir(t.dataset.grupo)));
  carrusel.querySelector(".siguiente").addEventListener("click", () => mostrar(actual + 1));
  carrusel.querySelector(".anterior").addEventListener("click", () => mostrar(actual - 1));
  if (!reducir) {
    carrusel.addEventListener("mouseenter", () => (pausa = true));
    carrusel.addEventListener("mouseleave", () => (pausa = false));
    setInterval(() => { if (!pausa && lista.length > 1) mostrar(actual + 1); }, 5000);
  }
  elegir(grupo);
}

// Modo claro / oscuro (recuerda la elección)
const raiz = document.documentElement, boton = document.getElementById("tema");
let guardado = null;
try { guardado = localStorage.getItem("tema"); } catch (e) {}
function aplicar(oscuro) {
  raiz.dataset.theme = oscuro ? "dark" : "light";
  boton.textContent = oscuro ? "☀" : "☾";
  boton.setAttribute("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
}
aplicar(guardado ? guardado === "oscuro" : window.matchMedia("(prefers-color-scheme: dark)").matches);
boton.addEventListener("click", function () {
  const nuevo = raiz.dataset.theme !== "dark";
  aplicar(nuevo);
  try { localStorage.setItem("tema", nuevo ? "oscuro" : "claro"); } catch (e) {}
});
document.getElementById("anio").textContent = new Date().getFullYear();

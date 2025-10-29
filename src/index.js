import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", () => {
  const btnBuscar = document.getElementById("btnBuscar");
  const textoInput = document.getElementById("texto");
  const busquedaInput = document.getElementById("busqueda");
  const resultadoDiv = document.getElementById("resultado");
  const reemplazoInput = document.getElementById("reemplazo");

  btnBuscar.addEventListener("click", () => {
    const texto = textoInput.value;
    const palabra = busquedaInput.value;

    if (!texto || !palabra) {
      resultadoDiv.innerHTML = "⚠️ Por favor, escribe el texto y la palabra a buscar.";
      return;
    }

    const indices = buscarCoincidencias(texto, palabra);

    if (indices.length === 0) {
      resultadoDiv.innerHTML = `❌ No se encontraron coincidencias para "<b>${palabra}</b>".`;
    } else {
      const textoResaltado = resaltarCoincidencias(texto, palabra);
      resultadoDiv.innerHTML = `
        ✅ Se encontraron <b>${indices.length}</b> coincidencia(s) de "<b>${palabra}</b>".<br><br>
        <b>Posiciones:</b> ${indices.join(", ")}<br><br>
        <b>Texto resaltado:</b><br><br>
        ${textoResaltado}
      `;
    }
  });
    btnReemplazar.addEventListener("click", () => {
    const texto = textoInput.value;
    const palabraBuscada = busquedaInput.value;
    const palabraNueva = reemplazoInput.value;

    if (!texto || !palabraBuscada || !palabraNueva) {
      resultadoDiv.innerHTML = "⚠️ Debes escribir el texto, la palabra a buscar y la palabra nueva.";
      return;
    }

    const nuevoTexto = reemplazarPalabra(texto, palabraBuscada, palabraNueva);
    textoInput.value = nuevoTexto;

    resultadoDiv.innerHTML = `✅ Se reemplazaron todas las coincidencias de "<b>${palabraBuscada}</b>" por "<b>${palabraNueva}</b>"`;
  });
});

// Función para buscar coincidencias
function buscarCoincidencias(texto, palabra) {
  const indices = [];
  let posicion = texto.indexOf(palabra);

  while (posicion !== -1) {
    indices.push(posicion);
    posicion = texto.indexOf(palabra, posicion + 1);
  }

  return indices;
}

// Función para resaltar coincidencias
function resaltarCoincidencias(texto, palabra) {
  const regex = new RegExp(palabra, "g");
  return texto.replace(regex, `<span class="resaltado">${palabra}</span>`);
}
export function reemplazarPalabra(textoOriginal, palabraBuscada, palabraNueva) {
    if (!palabraBuscada) return textoOriginal; // Si está vacío, no hacer nada

    // Crear expresión regular con flags: g = global, i = case-insensitive (opcional)
    const regex = new RegExp(palabraBuscada, "g");
    return textoOriginal.replace(regex, palabraNueva);
}
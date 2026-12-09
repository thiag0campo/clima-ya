const button = document.querySelector('#search-button');
const message = document.querySelector('#message');

// Escribe mensajes de carga, resultado o error en el mismo lugar de la página.
export function showMessage(text) {
  message.textContent = text;
}

// Desactiva los controles mientras se espera una respuesta para evitar acciones repetidas.
export function setLoading(isLoading) {
  // disabled bloquea un botón; el texto también informa que la búsqueda está en curso.
  button.disabled = isLoading;
  button.textContent = isLoading ? 'Buscando...' : 'Buscar';
  // Mientras se consulta, tampoco se permite cambiar la unidad.
  document.querySelectorAll('#unit-selector button').forEach((unitButton) => {
  unitButton.disabled = isLoading;
});
}
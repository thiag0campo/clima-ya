const card = document.querySelector('#weather');

// Crea un elemento HTML y coloca el texto sin interpretarlo como código HTML.
function createText(tag, text, className = '') {
  // createElement crea una etiqueta nueva, por ejemplo <p> o <h2>.
  const element = document.createElement(tag);
  element.textContent = text;
  // className conecta el elemento con estilos CSS, si se indicó una clase.
  element.className = className;
  return element;
}

// Actualiza la tarjeta con los datos preparados por weatherService.
export function renderWeather(weather) {
  // Reemplaza el contenido viejo por elementos nuevos con la información recibida.
  card.replaceChildren(
    createText('h2', weather.name),
    createText('p', weather.location),
  createText('p', weather.temperature, 'temperature'),
    createText('p', weather.description),
    createText('p', `Viento: ${weather.wind}`),
    createText('p', `Hora de la medición: ${weather.time}`),
  );
  // hidden=false vuelve visible la tarjeta que estaba oculta en el HTML.
  card.hidden = false;
}

// Oculta la tarjeta sin borrar los datos que contiene.
export function hideWeather() {
  card.hidden = true;
}
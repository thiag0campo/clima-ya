const card = document.querySelector('#weather');

function createText(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

export function renderWeather(weather) {
  card.replaceChildren(
    createText('h2', weather.name),
    createText('p', weather.location),
    createText('p', weather.temperature),
    createText('p', weather.description),
    createText('p', `Viento: ${weather.wind}`),
    createText('p', `Hora de la medición: ${weather.time}`),
  );
  card.hidden = false;
}

export function hideWeather() {
  card.hidden = true;
}
import { CONFIG } from './config.js';
import { searchCities } from './api/geocodingAPI.js';
import { renderResults, hideResults } from './ui/resultsList.js';
import { getWeather } from './services/weatherService.js';
import { renderWeather, hideWeather } from './ui/weatherCard.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
const message = document.querySelector('#message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
    hideResults();
    hideWeather();

  const name = input.value.trim();

  if (name.length < CONFIG.MIN_QUERY_LENGTH) {
    message.textContent = 'Escribe al menos 2 caracteres.';
    return;
  }

  try {
    const cities = await searchCities(name);

    if (cities.length === 0) {
      message.textContent = 'No se encontró ninguna ciudad con ese nombre.';
      return;
    }

if (cities.length === 1) {
  selectCity(cities[0]);
  return;
}

renderResults(cities, selectCity);
  } catch (error) {
    console.error(error);
    message.textContent = 'No fue posible buscar la ciudad. Intenta de nuevo.';
  }
});

async function selectCity(city) {
  hideResults();
  message.textContent = '';

  try {
    const weather = await getWeather(city);
    renderWeather(weather);
  } catch (error) {
    console.error(error);
    message.textContent = 'No fue posible obtener el clima. Intenta de nuevo.';
  }
}
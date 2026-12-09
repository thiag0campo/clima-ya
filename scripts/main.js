import { CONFIG } from './config.js';
import { searchCities } from './api/geocodingAPI.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
const message = document.querySelector('#message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';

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

    console.table(cities);
  } catch (error) {
    console.error(error);
    message.textContent = 'No fue posible buscar la ciudad. Intenta de nuevo.';
  }
});
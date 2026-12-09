import { CONFIG } from './config.js';
import { searchCities } from './api/geocodingAPI.js';
import { getWeather } from './services/weatherService.js';
import { renderResults, hideResults } from './ui/resultsList.js';
import { renderWeather, hideWeather } from './ui/weatherCard.js';
import { showMessage, setLoading } from './ui/status.js';
import { getHistory, addToHistory, removeFromHistory } from './services/HistoryService.js';
import { renderHistory } from './ui/historyList.js';
import { getUnit, saveUnit } from './services/unitService.js';
import { markUnit, onUnitChange } from './ui/unitSelector.js';
import { renderGusts, hideGusts } from './ui/gustCard.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
let currentCity = null;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  showMessage('');
  hideResults();
  hideWeather();
  hideGusts();
  currentCity = null;

  const name = input.value.trim();

  if (name.length < CONFIG.MIN_QUERY_LENGTH) {
    showMessage('Escribe al menos 2 caracteres.');
    return;
  }

  setLoading(true);
  showMessage('Buscando ciudades...');

  try {
    const cities = await searchCities(name);

    if (cities.length === 0) {
      showMessage('No se encontró ninguna ciudad con ese nombre.');
      return;
    }

    showMessage('');

    if (cities.length === 1) {
      // Sin await, el finally reactivaría el botón antes de tiempo
      await selectCity(cities[0]);
      return;
    }

    renderResults(cities, selectCity);
  } catch (error) {
    console.error(error);
    showMessage('No fue posible buscar la ciudad. Intenta de nuevo.');
  } finally {
    setLoading(false);
  }
});

async function selectCity(city) {
    currentCity = city;
  hideResults();
  hideWeather();
  hideGusts();
  setLoading(true);
  showMessage('Cargando información del clima...');

  try {
   const weather = await getWeather(city, getUnit());
    renderWeather(weather);
    renderGusts(weather);
    addToHistory(city);
updateHistory();
    showMessage('');
  } catch (error) {
    console.error(error);
    showMessage('No fue posible obtener el clima. Intenta de nuevo.');
  } finally {
    setLoading(false);
  }
}

function updateHistory() {
  renderHistory(getHistory(), selectCity, (id) => {
    removeFromHistory(id);
    updateHistory();
  });
}

updateHistory();

onUnitChange((unit) => {
  saveUnit(unit);
  markUnit(unit);
  if (currentCity) selectCity(currentCity);
});

markUnit(getUnit());
// import permite usar aquí funciones que están definidas en otros archivos.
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

// querySelector busca en el HTML un elemento que tenga el id indicado.
const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
// Se conserva la última ciudad para volver a pedir su clima al cambiar la unidad.
let currentCity = null;

// addEventListener espera a que ocurra el evento "submit" del formulario.
// async permite usar await dentro de esta función mientras llegan respuestas de Internet.
form.addEventListener('submit', async (event) => {
  // Evita que el navegador recargue la página al enviar el formulario.
  event.preventDefault();
  showMessage('');
  // Se limpian los datos anteriores para no confundirlos con la búsqueda nueva.
  hideResults();
  hideWeather();
  hideGusts();
  currentCity = null;

  // trim() elimina espacios accidentales antes y después del nombre escrito.
  const name = input.value.trim();

  if (name.length < CONFIG.MIN_QUERY_LENGTH) {
    showMessage('Escribe al menos 2 caracteres.');
    // return termina esta función; no se consulta la API con un nombre muy corto.
    return;
  }

  setLoading(true);
  showMessage('Buscando ciudades...');

  // try reúne los pasos que pueden fallar, por ejemplo una conexión a Internet.
  try {
    // await pausa esta función hasta que la búsqueda responda.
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

    // Se pasa selectCity como función para llamarla cuando se elija un resultado.
    renderResults(cities, selectCity);
  } catch (error) {
    // catch se ejecuta si la petición o el procesamiento de resultados falla.
    console.error(error);
    showMessage('No fue posible buscar la ciudad. Intenta de nuevo.');
  } finally {
    // finally se ejecuta tanto si la búsqueda funciona como si ocurre un error.
    setLoading(false);
  }
});

// Obtiene y muestra el clima para una ciudad elegida en la lista o el historial.
async function selectCity(city) {
    currentCity = city;
  // Al elegir otra ciudad, se ocultan primero los datos que pertenecían a la anterior.
  hideResults();
  hideWeather();
  hideGusts();
  setLoading(true);
  showMessage('Cargando información del clima...');

  try {
   const weather = await getWeather(city, getUnit());
    // Las funciones de UI dibujan en el HTML los datos que devolvió el servicio.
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
  // renderHistory recibe los datos y las acciones para los botones de cada fila.
  renderHistory(getHistory(), selectCity, (id) => {
    removeFromHistory(id);
    updateHistory();
  });
}

// Carga el historial guardado al iniciar la aplicación.
updateHistory();

// Al cambiar la unidad, vuelve a consultar el clima para la ciudad seleccionada.
onUnitChange((unit) => {
  saveUnit(unit);
  markUnit(unit);
  if (currentCity) selectCity(currentCity);
});

markUnit(getUnit());
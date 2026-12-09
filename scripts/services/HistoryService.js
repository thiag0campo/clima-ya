import { CONFIG } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

// Recupera el historial y descarta entradas que no tengan los datos necesarios.
export function getHistory() {
  // Si todavía no hay historial, el valor inicial es una lista vacía.
  const history = readJSON(CONFIG.HISTORY_KEY, []);

  // El JSON puede ser válido pero no tener la forma esperada
  if (!Array.isArray(history)) return [];

  // filter crea una lista nueva que incluye solo ciudades con datos utilizables.
  return history.filter(
    // ?. evita intentar leer name si la entrada está vacía; Number.isFinite valida coordenadas.
    (city) => city?.name && Number.isFinite(city.latitude) && Number.isFinite(city.longitude),
  );
}

export function addToHistory(city) {
  // Primero quita la versión anterior de esta ciudad para no guardar duplicados.
  const others = getHistory().filter((item) => item.id !== city.id);
  // La ciudad consultada queda primero y el historial conserva solo los más recientes.
  // ...others copia el resto de la lista; slice limita cuántas ciudades se guardan.
  const history = [city, ...others].slice(0, CONFIG.MAX_HISTORY);
  writeJSON(CONFIG.HISTORY_KEY, history);
}

export function removeFromHistory(id) {
  // Se guarda una lista nueva sin la ciudad cuyo identificador coincide.
  const history = getHistory().filter((item) => item.id !== id);
  writeJSON(CONFIG.HISTORY_KEY, history);
}
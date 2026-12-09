import { CONFIG } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

export function getHistory() {
  const history = readJSON(CONFIG.HISTORY_KEY, []);

  // El JSON puede ser válido pero no tener la forma esperada
  if (!Array.isArray(history)) return [];

  return history.filter(
    (city) => city?.name && Number.isFinite(city.latitude) && Number.isFinite(city.longitude),
  );
}

export function addToHistory(city) {
  const others = getHistory().filter((item) => item.id !== city.id);
  const history = [city, ...others].slice(0, CONFIG.MAX_HISTORY);
  writeJSON(CONFIG.HISTORY_KEY, history);
}

export function removeFromHistory(id) {
  const history = getHistory().filter((item) => item.id !== id);
  writeJSON(CONFIG.HISTORY_KEY, history);
}
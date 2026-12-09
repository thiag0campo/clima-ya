import { CONFIG } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

export function getUnit() {
  const unit = readJSON(CONFIG.UNIT_KEY, CONFIG.DEFAULT_UNIT);
  // Cualquier valor extraño vuelve a la unidad por defecto
  return unit === 'fahrenheit' ? 'fahrenheit' : CONFIG.DEFAULT_UNIT;
}

export function saveUnit(unit) {
  writeJSON(CONFIG.UNIT_KEY, unit);
}
import { CONFIG } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

// Lee la unidad guardada y valida que sea una de las opciones admitidas.
export function getUnit() {
  const unit = readJSON(CONFIG.UNIT_KEY, CONFIG.DEFAULT_UNIT);
  // Cualquier valor extraño vuelve a la unidad por defecto
  // El operador ? : elige entre Fahrenheit y la unidad predeterminada.
  return unit === 'fahrenheit' ? 'fahrenheit' : CONFIG.DEFAULT_UNIT;
}

// Guarda la opción para conservarla después de cerrar o recargar la página.
export function saveUnit(unit) {
  writeJSON(CONFIG.UNIT_KEY, unit);
}
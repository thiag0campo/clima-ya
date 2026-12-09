import { CONFIG } from '../config.js';

export async function searchCities(name) {
  const params = new URLSearchParams({
    name,
    count: CONFIG.MAX_RESULTS,
    language: CONFIG.LANGUAGE,
  });

  const response = await fetch(`${CONFIG.GEOCODING_URL}?${params}`);

  // fetch no lanza error con respuestas 400 o 500
  if (!response.ok) {
    throw new Error(`Error de la API: ${response.status}`);
  }

  const data = await response.json();

  // Si no hay coincidencias, la respuesta no trae "results"
  return data.results ?? [];
}
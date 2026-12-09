import { CONFIG } from '../config.js';

// Busca coincidencias de ciudades usando el servicio de geocodificación.
export async function searchCities(name) {
  // URLSearchParams codifica los valores para construir una dirección web válida.
  // name es lo que escribió la persona; count y language vienen de CONFIG.
  const params = new URLSearchParams({
    name,
    count: CONFIG.MAX_RESULTS,
    language: CONFIG.LANGUAGE,
  });

  // fetch envía la solicitud; la dirección incluye los parámetros de búsqueda.
  const response = await fetch(`${CONFIG.GEOCODING_URL}?${params}`);

  // fetch no lanza error con respuestas 400 o 500
  if (!response.ok) {
    throw new Error(`Error de la API: ${response.status}`);
  }

  const data = await response.json();

  // Si no hay coincidencias, la respuesta no trae "results"; se devuelve una lista vacía.
  // El operador ?? usa [] solo cuando results no existe o es null.
  return data.results ?? [];
}
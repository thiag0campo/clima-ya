import { CONFIG } from '../config.js';

// Pide a Open-Meteo el clima actual usando las coordenadas de la ciudad.
export async function getCurrentWeather(latitude, longitude, unit) {
  // La API necesita latitud y longitud, no solo el nombre de la ciudad.
  const params = new URLSearchParams({
    latitude,
    longitude,
    temperature_unit: unit,
    // Solo se solicitan los datos que la aplicación muestra en pantalla.
    current: 'temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m',
    // Devuelve la hora local de la ciudad, no la UTC
    timezone: 'auto',
  });

  const response = await fetch(`${CONFIG.FORECAST_URL}?${params}`);

  // fetch solo rechaza por errores de red; también validamos errores HTTP.
  if (!response.ok) {
    throw new Error(`Error de la API: ${response.status}`);
  }

  // Convierte el cuerpo de la respuesta en un objeto JavaScript.
  return response.json();
}
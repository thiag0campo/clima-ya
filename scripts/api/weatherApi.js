import { CONFIG } from '../config.js';

export async function getCurrentWeather(latitude, longitude, unit) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    temperature_unit: unit,
    current: 'temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m',
    // Devuelve la hora local de la ciudad, no la UTC
    timezone: 'auto',
  });

  const response = await fetch(`${CONFIG.FORECAST_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Error de la API: ${response.status}`);
  }

  return response.json();
}
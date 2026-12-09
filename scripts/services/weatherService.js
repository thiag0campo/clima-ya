import { CONFIG, WEATHER_CODES } from '../config.js';
import { getCurrentWeather } from '../api/weatherApi.js';

export async function getWeather(city, unit) {
  const data = await getCurrentWeather(city.latitude, city.longitude, unit);
  const { current, current_units: units } = data;

  return {
    name: city.name,
    location: [city.admin1, city.country].filter(Boolean).join(', '),
    temperature: `${current.temperature_2m} ${units.temperature_2m}`,
    description: WEATHER_CODES[current.weather_code] ?? 'Codigo no reconocido',
    wind: `${current.wind_speed_10m} ${units.wind_speed_10m}`,
   gusts: `${current.wind_gusts_10m} ${units.wind_gusts_10m}`,
isGustAlert: current.wind_gusts_10m > CONFIG.GUST_ALERT_KMH,
    // Se corta el texto para no convertirlo a la zona horaria del navegador
    time: current.time.split('T')[1],
  };
}
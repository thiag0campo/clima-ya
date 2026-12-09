import { CONFIG, WEATHER_CODES } from '../config.js';
import { getCurrentWeather } from '../api/weatherApi.js';

// Une la respuesta meteorológica con la ciudad y prepara textos para la interfaz.
export async function getWeather(city, unit) {
  const data = await getCurrentWeather(city.latitude, city.longitude, unit);
  // Extrae dos partes de la respuesta; current_units se renombra a units.
  const { current, current_units: units } = data;

  // Normaliza los datos de la API para que la interfaz no dependa de su formato.
  return {
    name: city.name,
    // Algunas ciudades no tienen región; filter(Boolean) quita esos valores vacíos.
    location: [city.admin1, city.country].filter(Boolean).join(', '),
    // Las comillas invertidas permiten combinar datos con texto en una sola cadena.
    temperature: `${current.temperature_2m} ${units.temperature_2m}`,
    // Busca el texto del código; si aún no está en la tabla, muestra un aviso alternativo.
    description: WEATHER_CODES[current.weather_code] ?? 'Codigo no reconocido',
    wind: `${current.wind_speed_10m} ${units.wind_speed_10m}`,
   gusts: `${current.wind_gusts_10m} ${units.wind_gusts_10m}`,
// Esta comparación produce true o false y decide si se muestra una alerta.
isGustAlert: current.wind_gusts_10m > CONFIG.GUST_ALERT_KMH,
    // Se corta el texto para no convertirlo a la zona horaria del navegador
    time: current.time.split('T')[1],
  };
}
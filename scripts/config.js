export const CONFIG = {
  // CONFIG reúne valores que se reutilizan en varios archivos.
  // Estas direcciones pertenecen a los servicios externos de Open-Meteo.
  GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search',
  FORECAST_URL: 'https://api.open-meteo.com/v1/forecast',
  // Estas claves son los nombres con que el navegador guarda los datos.
  HISTORY_KEY: 'climaya-history',
  MAX_HISTORY: 5, // Cantidad máxima de ciudades que se conservan en el historial.
  MIN_QUERY_LENGTH: 2,
  MAX_RESULTS: 10,
  LANGUAGE: 'es',
  UNIT_KEY: 'climaya-unit',
  DEFAULT_UNIT: 'celsius',
  // El umbral se compara con las ráfagas devueltas por la API en km/h.
  GUST_ALERT_KMH: 40,
};

// En este objeto, cada número identifica un tipo de clima de Open-Meteo.
// El texto asociado es la descripción en español que se muestra en la página.
export const WEATHER_CODES = {
  0: 'Cielo despejado',
  1: 'Mayormente despejado',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Niebla',
  48: 'Niebla',
  51: 'Llovizna ligera',
  53: 'Llovizna moderada',
  55: 'Llovizna intensa',
  56: 'Llovizna helada ligera',
  57: 'Llovizna helada intensa',
  61: 'Lluvia ligera',
  63: 'Lluvia moderada',
  65: 'Lluvia fuerte',
  66: 'Lluvia helada ligera',
  67: 'Lluvia helada fuerte',
  71: 'Nevada ligera',
  73: 'Nevada moderada',
  75: 'Nevada fuerte',
  77: 'Granos de nieve',
  80: 'Chubascos ligeros',
  81: 'Chubascos moderados',
  82: 'Chubascos violentos',
  85: 'Chubascos de nieve ligeros',
  86: 'Chubascos de nieve fuertes',
  95: 'Tormenta eléctrica',
  96: 'Tormenta eléctrica con granizo ligero',
  99: 'Tormenta eléctrica con granizo fuerte',
};
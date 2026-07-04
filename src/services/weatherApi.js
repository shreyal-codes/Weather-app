const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

// WMO weather interpretation codes -> label + condition family (used for icon/background theme)
export const WEATHER_CODES = {
  0: { label: 'Clear sky', family: 'clear' },
  1: { label: 'Mainly clear', family: 'clear' },
  2: { label: 'Partly cloudy', family: 'cloudy' },
  3: { label: 'Overcast', family: 'cloudy' },
  45: { label: 'Fog', family: 'fog' },
  48: { label: 'Depositing rime fog', family: 'fog' },
  51: { label: 'Light drizzle', family: 'rain' },
  53: { label: 'Moderate drizzle', family: 'rain' },
  55: { label: 'Dense drizzle', family: 'rain' },
  56: { label: 'Light freezing drizzle', family: 'rain' },
  57: { label: 'Dense freezing drizzle', family: 'rain' },
  61: { label: 'Slight rain', family: 'rain' },
  63: { label: 'Moderate rain', family: 'rain' },
  65: { label: 'Heavy rain', family: 'rain' },
  66: { label: 'Light freezing rain', family: 'rain' },
  67: { label: 'Heavy freezing rain', family: 'rain' },
  71: { label: 'Slight snow fall', family: 'snow' },
  73: { label: 'Moderate snow fall', family: 'snow' },
  75: { label: 'Heavy snow fall', family: 'snow' },
  77: { label: 'Snow grains', family: 'snow' },
  80: { label: 'Slight rain showers', family: 'rain' },
  81: { label: 'Moderate rain showers', family: 'rain' },
  82: { label: 'Violent rain showers', family: 'rain' },
  85: { label: 'Slight snow showers', family: 'snow' },
  86: { label: 'Heavy snow showers', family: 'snow' },
  95: { label: 'Thunderstorm', family: 'storm' },
  96: { label: 'Thunderstorm, slight hail', family: 'storm' },
  99: { label: 'Thunderstorm, heavy hail', family: 'storm' },
}

export function describeCode(code) {
  return WEATHER_CODES[code] ?? { label: 'Unknown', family: 'cloudy' }
}

/**
 * Look up a city name and return its top match with coordinates.
 * Throws a friendly error if nothing is found.
 */
export async function geocodeCity(name) {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(name)}&count=5&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Could not reach the location service.')
  const data = await res.json()
  if (!data.results || data.results.length === 0) {
    throw new Error(`No place found matching "${name}".`)
  }
  return data.results
}

/**
 * Fetch current conditions + 5-day daily forecast for a coordinate pair.
 */
export async function getForecast(latitude, longitude, tempUnit = 'celsius') {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    temperature_unit: tempUnit,
    wind_speed_unit: 'kmh',
    timezone: 'auto',
    forecast_days: 6,
  })
  const res = await fetch(`${FORECAST_URL}?${params.toString()}`)
  if (!res.ok) throw new Error('Could not reach the weather service.')
  return res.json()
}

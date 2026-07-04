import WeatherIcon from './WeatherIcon'
import { describeCode } from '../services/weatherApi'

export default function CurrentWeather({ place, current, unit }) {
  const { label, family } = describeCode(current.weather_code)
  const unitSymbol = unit === 'celsius' ? 'C' : 'F'

  return (
    <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
      <WeatherIcon family={family} size={120} />
      <div>
        <div className="brand-eyebrow">
          {place.name}
          {place.admin1 ? `, ${place.admin1}` : ''} · {place.country}
        </div>
        <div className="hero-temp display-text">
          {Math.round(current.temperature_2m)}
          <span className="hero-unit">°{unitSymbol}</span>
        </div>
        <div className="fs-5 mb-3">{label}</div>
        <div className="d-flex flex-wrap gap-2">
          <span className="stat-chip">Feels like {Math.round(current.apparent_temperature)}°{unitSymbol}</span>
          <span className="stat-chip">Humidity {current.relative_humidity_2m}%</span>
          <span className="stat-chip">Wind {Math.round(current.wind_speed_10m)} km/h</span>
        </div>
      </div>
    </div>
  )
}

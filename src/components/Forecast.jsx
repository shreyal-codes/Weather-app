import WeatherIcon from './WeatherIcon'
import { describeCode } from '../services/weatherApi'

const DAY_FORMATTER = new Intl.DateTimeFormat('en-US', { weekday: 'short' })

export default function Forecast({ daily, unit }) {
  const unitSymbol = unit === 'celsius' ? 'C' : 'F'
  // Skip index 0 (today, already shown in the hero) — show the next 5 days.
  const days = daily.time.slice(1, 6)

  return (
    <div>
      <h2 className="brand-eyebrow mb-2">5-day outlook</h2>
      <div className="forecast-ticker">
        {days.map((date, i) => {
          const idx = i + 1
          const { family } = describeCode(daily.weather_code[idx])
          return (
            <div className="forecast-card" key={date}>
              <div className="forecast-day">{DAY_FORMATTER.format(new Date(date))}</div>
              <WeatherIcon family={family} size={44} />
              <div className="mono small mt-1">
                {Math.round(daily.temperature_2m_max[idx])}° / {Math.round(daily.temperature_2m_min[idx])}°{unitSymbol}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

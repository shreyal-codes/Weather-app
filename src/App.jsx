import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import UnitToggle from './components/UnitToggle'
import { getForecast, describeCode } from './services/weatherApi'
import './App.css'

export default function App() {
  const [place, setPlace] = useState(null)
  const [weather, setWeather] = useState(null)
  const [unit, setUnit] = useState('celsius')
  const [status, setStatus] = useState('idle') // idle | loading | error | ready
  const [errorMessage, setErrorMessage] = useState('')

  async function loadWeather(selectedPlace, selectedUnit) {
    setStatus('loading')
    setErrorMessage('')
    try {
      const data = await getForecast(selectedPlace.latitude, selectedPlace.longitude, selectedUnit)
      setWeather(data)
      setPlace(selectedPlace)
      setStatus('ready')
    } catch (err) {
      setErrorMessage(err.message || 'Something went wrong fetching the forecast.')
      setStatus('error')
    }
  }

  function handleSelectPlace(selectedPlace) {
    loadWeather(selectedPlace, unit)
  }

  function handleUnitChange(nextUnit) {
    setUnit(nextUnit)
    if (place) loadWeather(place, nextUnit)
  }

  const skyClass = weather ? `sky-${describeCode(weather.current.weather_code).family}` : 'sky-default'

  return (
    <div className={`app-shell ${skyClass}`}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-2">
          <div>
            
            <h1 className="brand-title">Skyline</h1>
          </div>
          {status === 'ready' && <UnitToggle unit={unit} onChange={handleUnitChange} />}
        </div>

        <SearchBar onSelectPlace={handleSelectPlace} />

        <div className="mt-5">
          {status === 'idle' && (
            <p className="empty-state">
              Search any city to see current conditions and a 5-day outlook. 
            </p>
          )}

          {status === 'loading' && (
            <div className="d-flex align-items-center gap-2" role="status">
              <div className="spinner-border spinner-border-sm" aria-hidden="true"></div>
              <span>Fetching the forecast…</span>
            </div>
          )}

          {status === 'error' && (
            <div className="alert alert-warning mb-0" role="alert">
              {errorMessage} Try another city name.
            </div>
          )}

           {status === 'ready' && weather && place && (
            <>
              <CurrentWeather place={place} current={weather.current} unit={unit} />
              <Forecast daily={weather.daily} unit={unit} />
            </>
          )}

          
        </div>
      </div>
    </div>
  )
}

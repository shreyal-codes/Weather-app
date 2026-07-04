import { useEffect, useRef, useState } from 'react'
import { geocodeCity } from '../services/weatherApi'

export default function SearchBar({ onSelectPlace }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await geocodeCity(query.trim())
        setSuggestions(results)
        setOpen(true)
      } catch {
        setSuggestions([])
      }
    }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  function handlePick(place) {
    setQuery(`${place.name}${place.admin1 ? ', ' + place.admin1 : ''}`)
    setOpen(false)
    onSelectPlace(place)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (suggestions.length > 0) handlePick(suggestions[0])
  }

  return (
    <div className="instrument-panel">
      <form onSubmit={handleSubmit} role="search">
        <label htmlFor="city-search" className="visually-hidden">
          Search for a city
        </label>
        <input
          id="city-search"
          type="text"
          className="form-control form-control-lg instrument-input"
          placeholder="Search a city — e.g. Indore, Tokyo, Nairobi"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          autoComplete="off"
        />
      </form>
      {open && suggestions.length > 0 && (
        <ul className="suggestion-list list-unstyled mb-0" role="listbox">
          {suggestions.map((place) => (
            <li
              key={place.id}
              className="suggestion-item"
              role="option"
              tabIndex={0}
              onClick={() => handlePick(place)}
              onKeyDown={(e) => e.key === 'Enter' && handlePick(place)}
            >
              {place.name}
              {place.admin1 ? `, ${place.admin1}` : ''} — {place.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function UnitToggle({ unit, onChange }) {
  return (
    <div className="unit-toggle" role="group" aria-label="Temperature unit">
      <button
        type="button"
        className={unit === 'celsius' ? 'active' : ''}
        onClick={() => onChange('celsius')}
        aria-pressed={unit === 'celsius'}
      >
        °C
      </button>
      <button
        type="button"
        className={unit === 'fahrenheit' ? 'active' : ''}
        onClick={() => onChange('fahrenheit')}
        aria-pressed={unit === 'fahrenheit'}
      >
        °F
      </button>
    </div>
  )
}

export default function WeatherIcon({ family = 'clear', size = 96 }) {
  const common = { width: size, height: size, viewBox: '0 0 96 96', xmlns: 'http://www.w3.org/2000/svg' }

  if (family === 'clear') {
    return (
      <svg {...common} aria-hidden="true">
        <g className="icon-sun-rays" stroke="#F2B705" strokeWidth="3" strokeLinecap="round">
          <line x1="48" y1="6" x2="48" y2="18" />
          <line x1="48" y1="78" x2="48" y2="90" />
          <line x1="6" y1="48" x2="18" y2="48" />
          <line x1="78" y1="48" x2="90" y2="48" />
          <line x1="16.5" y1="16.5" x2="25" y2="25" />
          <line x1="71" y1="71" x2="79.5" y2="79.5" />
          <line x1="16.5" y1="79.5" x2="25" y2="71" />
          <line x1="71" y1="25" x2="79.5" y2="16.5" />
        </g>
        <circle cx="48" cy="48" r="20" fill="#F2B705" />
      </svg>
    )
  }

  if (family === 'snow') {
    return (
      <svg {...common} aria-hidden="true">
        <path className="icon-cloud-drift" d="M28 54a16 16 0 1 1 3-31.7A20 20 0 0 1 70 34a14 14 0 0 1-2 27.9H28Z" fill="#F7F9FB" />
        <g stroke="#4FB0C6" strokeWidth="2.5" strokeLinecap="round">
          <line x1="34" y1="70" x2="34" y2="80" />
          <line x1="48" y1="72" x2="48" y2="86" />
          <line x1="62" y1="70" x2="62" y2="80" />
        </g>
      </svg>
    )
  }

  if (family === 'rain') {
    return (
      <svg {...common} aria-hidden="true">
        <path className="icon-cloud-drift" d="M28 52a16 16 0 1 1 3-31.7A20 20 0 0 1 70 32a14 14 0 0 1-2 27.9H28Z" fill="#DCE6EE" />
        <g stroke="#4FB0C6" strokeWidth="3" strokeLinecap="round">
          <line x1="34" y1="68" x2="30" y2="82" />
          <line x1="48" y1="68" x2="44" y2="86" />
          <line x1="62" y1="68" x2="58" y2="82" />
        </g>
      </svg>
    )
  }

  if (family === 'storm') {
    return (
      <svg {...common} aria-hidden="true">
        <path className="icon-cloud-drift" d="M26 48a16 16 0 1 1 3-31.7A20 20 0 0 1 68 28a14 14 0 0 1-2 27.9H26Z" fill="#9AA3B2" />
        <polygon points="46,58 34,80 46,80 40,92 58,66 46,66" fill="#F2B705" />
      </svg>
    )
  }

  if (family === 'fog') {
    return (
      <svg {...common} aria-hidden="true">
        <g stroke="#F7F9FB" strokeWidth="4" strokeLinecap="round" opacity="0.85">
          <line x1="16" y1="38" x2="80" y2="38" />
          <line x1="24" y1="50" x2="88" y2="50" />
          <line x1="12" y1="62" x2="76" y2="62" />
        </g>
      </svg>
    )
  }

  // cloudy (default)
  return (
    <svg {...common} aria-hidden="true">
      <circle cx="38" cy="42" r="16" fill="#F2B705" opacity="0.9" />
      <path
        className="icon-cloud-drift"
        d="M30 62a18 18 0 1 1 4-35.6A22 22 0 0 1 76 40a16 16 0 0 1-2 31.9H30Z"
        fill="#F7F9FB"
      />
    </svg>
  )
}

# Skyline — Weather App

A responsive weather lookup built with **React**, **Bootstrap 5**, and the free **Open-Meteo API** (no API key required). Search any city to see live conditions and a 5-day outlook, with a background that shifts to match the sky.

## Features

- City search with live autocomplete suggestions (debounced geocoding lookup)
- Current conditions: temperature, feels-like, humidity, wind speed
- 5-day forecast strip with per-day highs/lows
- Celsius / Fahrenheit toggle
- Dynamic background and animated icon that change with the weather condition (clear, cloudy, rain, snow, fog, storm)
- Loading, empty, and error states
- Fully responsive, keyboard-accessible, respects reduced-motion preference

## Tech stack

React 18 · Vite · Bootstrap 5 · Open-Meteo Geocoding & Forecast API

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    SearchBar.jsx        city search + suggestions
    CurrentWeather.jsx    hero readout
    Forecast.jsx          5-day ticker strip
    UnitToggle.jsx         °C / °F switch
    WeatherIcon.jsx        animated condition icon
  services/
    weatherApi.js          Open-Meteo API calls + WMO code mapping
  App.jsx
  main.jsx
```

## Notes for deployment

This app makes client-side calls to Open-Meteo, which is free and doesn't require an API key or CORS proxy, so it deploys as-is to any static host (Vercel, Netlify, GitHub Pages).

## Resume blurb (optional)

> Built a responsive weather dashboard (React, Bootstrap, REST API integration) featuring live city search, unit conversion, and dynamic theming driven by real-time weather data.

# WorldWeather — ARS Edition

Weather dashboard rebuilt on the **ARS (Advance Rendering System)** framework.

## Features

- **Location tab** — geolocation weather, search, humidity, wind, visibility, pressure, sunrise/sunset, clouds, min/max, **air quality (AQI, PM2.5, PM10, CO, NO₂, O₃)**
- **World tab** — live weather + local clocks for **500 cities** (36 per screen, infinite scroll, lazy weather loading, 15‑min cache); tap a card to open it on Location
- **Liquid glass UI** — frosted panels, soft orbs, sticky glass nav
- **ARS multi-file structure** — shell + page fragments + engine modules (no single-file monolith)

## Structure

```text
WeatherARS/
├── index.html          # App shell
├── pages.json          # Routes
├── CSS/main.css        # Liquid glass theme
├── Engine/
│   ├── cache.js
│   ├── renderer.js
│   ├── hover.js
│   └── preloader.js
├── JS/
│   ├── app.js          # Boot + nav
│   ├── cities.js       # 500-city list (compact, edit here to add more)
│   ├── router.js       # Hash routing
│   └── weather-core.js # OpenWeather API helpers
├── page/
│   ├── location.html
│   └── world.html
└── Media/
```

## Run

```bash
cd WeatherARS
python3 -m http.server 8000
```

Open `http://localhost:8000` (or `#location` / `#world`).

A local HTTP server is required so `fetch()` can load `pages.json` and page fragments.

## API

Uses OpenWeather Current Weather + Air Pollution APIs. The key lives in `JS/weather-core.js` — replace it with your own key from [openweathermap.org](https://openweathermap.org/api) for production use.

## ARS notes

- Routes are declared in `pages.json` and registered at boot.
- Navigation is hash-based (`#location`, `#world`).
- Page HTML is cached in memory; other routes preload in the background after the first load.
- Engine scripts must stay above `router.js` / `app.js` in `index.html`.

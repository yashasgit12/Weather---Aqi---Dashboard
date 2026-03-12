# 🌤️ Weather & Air Quality Prediction Dashboard

A **live, real-time** weather & AQI dashboard powered by OpenWeatherMap API — built with React 18 + Vite. Search any city in the world and get instant weather data, air quality metrics, 7-day forecasts, and rain probability charts.

![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-4-646cff?style=flat-square&logo=vite)
![API](https://img.shields.io/badge/OpenWeatherMap-API-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🚀 Live Demo

> Deploy to Vercel in 2 minutes — see deployment section below.

---

## 📊 Features

| Feature | Description |
|---|---|
| **Live Weather** | Real-time temp, feels-like, humidity, wind, pressure, visibility |
| **AQI Gauge** | Semi-circular SVG gauge with live AQI from OpenWeatherMap |
| **5 Pollutants** | PM2.5, PM10, O₃, NO₂, SO₂ with animated bars & WHO thresholds |
| **7-Day Forecast** | SVG temperature trend chart (high/low bands) |
| **Rain Probability** | 7-day precipitation outlook chart |
| **City Search** | Search any city worldwide |
| **Auto-Refresh** | Data refreshes every 10 minutes automatically |
| **Sunrise/Sunset** | Daily solar timings |

---

## ⚡ Getting Started

### 1. Get a Free API Key
1. Go to [openweathermap.org/api](https://openweathermap.org/api)
2. Sign up (free) → **My API Keys** → copy your key
3. Free tier includes current weather + 5-day forecast + air pollution ✓

### 2. Run Locally
```bash
git clone https://github.com/YOUR_USERNAME/weather-aqi-dashboard.git
cd weather-aqi-dashboard
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) → paste your API key when prompted.

---

## 🚢 Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
```
Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys.

## 🚢 Deploy to Netlify (Free)

```bash
npm run build
# Drag & drop the dist/ folder at netlify.com/drop
```

---

## 🗂️ Project Structure

```
weather-aqi-dashboard/
├── src/
│   ├── components/
│   │   ├── CurrentWeather.jsx   # Live conditions card
│   │   ├── AQIGauge.jsx         # SVG semi-circular gauge
│   │   ├── PollutantBars.jsx    # Animated pollutant bars
│   │   ├── ForecastChart.jsx    # 7-day SVG line chart
│   │   ├── RainForecast.jsx     # Rain probability bars
│   │   ├── SearchBar.jsx        # City search
│   │   └── ApiKeySetup.jsx      # First-run setup screen
│   ├── services/
│   │   └── weatherAPI.js        # OpenWeatherMap API calls + transform
│   ├── hooks/
│   │   └── useWeather.js        # Custom React hook (fetch + auto-refresh)
│   ├── data/
│   │   └── weatherData.js       # Fallback mock data
│   ├── utils/helpers.js
│   ├── App.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔌 API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `GET /geo/1.0/direct` | City → coordinates |
| `GET /data/2.5/weather` | Current conditions |
| `GET /data/2.5/forecast` | 5-day / 3-hour forecast |
| `GET /data/2.5/air_pollution` | AQI + pollutant data |

All free on the OpenWeatherMap free tier.

---

## 🛠️ Tech Stack

- **React 18** — hooks, component architecture
- **Vite 4** — dev server & bundler
- **SVG** — custom charts (no chart library needed)
- **CSS Custom Properties** — design token system
- **OpenWeatherMap API** — live weather + AQI
- **Google Fonts** — Playfair Display + JetBrains Mono

---

## 📄 License

MIT © 2024

/**
 * weatherAPI.js
 * Fetches live weather + AQI data from OpenWeatherMap
 * Free tier API — https://openweathermap.org/api
 */

const BASE = "https://api.openweathermap.org/data/2.5";
const GEO  = "https://api.openweathermap.org/geo/1.0";

/**
 * Get coordinates from city name
 */
export async function getCoords(city, apiKey) {
  const res = await fetch(`${GEO}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`);
  if (!res.ok) throw new Error("City not found");
  const data = await res.json();
  if (!data.length) throw new Error("City not found");
  return { lat: data[0].lat, lon: data[0].lon, name: data[0].name, country: data[0].country };
}

/**
 * Get current weather
 */
export async function getCurrentWeather(lat, lon, apiKey) {
  const res = await fetch(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
  if (!res.ok) throw new Error("Weather fetch failed");
  return res.json();
}

/**
 * Get 5-day / 3-hour forecast
 */
export async function getForecast(lat, lon, apiKey) {
  const res = await fetch(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
  if (!res.ok) throw new Error("Forecast fetch failed");
  return res.json();
}

/**
 * Get Air Pollution data (AQI + pollutants)
 */
export async function getAirQuality(lat, lon, apiKey) {
  const res = await fetch(`${BASE}/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`);
  if (!res.ok) throw new Error("AQI fetch failed");
  return res.json();
}

/**
 * Transforms raw API responses into dashboard-ready shape
 */
export function transformWeatherData(current, forecastRaw, aqiRaw, geoInfo) {
  // ── Current ──
  const sunriseTime = new Date(current.sys.sunrise * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const sunsetTime  = new Date(current.sys.sunset  * 1000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  // ── AQI ──
  const aqiIndex = aqiRaw.list[0].main.aqi; // 1–5 scale from OWM
  const owmToAqi = { 1: 25, 2: 75, 3: 125, 4: 175, 5: 250 };
  const aqi = owmToAqi[aqiIndex] ?? 25;
  const components = aqiRaw.list[0].components;

  // ── 7-day forecast (one entry per day at noon) ──
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Group by date
  const byDate = {};
  forecastRaw.list.forEach((item) => {
    const d = new Date(item.dt * 1000);
    const key = d.toDateString();
    if (!byDate[key]) byDate[key] = [];
    byDate[key].push(item);
  });

  const forecast = Object.entries(byDate).slice(0, 7).map(([dateStr, items]) => {
    const d = new Date(dateStr);
    const highs = items.map((i) => i.main.temp_max);
    const lows  = items.map((i) => i.main.temp_min);
    const rains = items.map((i) => Math.round((i.pop || 0) * 100));
    const hums  = items.map((i) => i.main.humidity);
    const cond  = items[Math.floor(items.length / 2)].weather[0].main;

    const iconMap = {
      Clear: "☀️", Clouds: "⛅", Rain: "🌧️", Drizzle: "🌦️",
      Thunderstorm: "⛈️", Snow: "❄️", Mist: "🌫️", Fog: "🌫️",
    };

    return {
      day:      days[d.getDay()],
      date:     `${months[d.getMonth()]} ${d.getDate()}`,
      high:     parseFloat(Math.max(...highs).toFixed(1)),
      low:      parseFloat(Math.min(...lows).toFixed(1)),
      rain:     Math.round(rains.reduce((a, b) => a + b, 0) / rains.length),
      humidity: Math.round(hums.reduce((a, b) => a + b, 0) / hums.length),
      icon:     iconMap[cond] || "🌤️",
      condition: cond,
    };
  });

  return {
    current: {
      temp:       parseFloat(current.main.temp.toFixed(1)),
      feelsLike:  parseFloat(current.main.feels_like.toFixed(1)),
      humidity:   current.main.humidity,
      wind:       parseFloat((current.wind.speed * 3.6).toFixed(1)), // m/s → km/h
      windDir:    degreesToCompass(current.wind.deg),
      uv:         0, // UV requires separate One Call API
      visibility: parseFloat((current.visibility / 1000).toFixed(1)),
      pressure:   current.main.pressure,
      aqi,
      aqiLabel:   getAQILabel(aqi),
      pm10:       parseFloat(components.pm10?.toFixed(1) || 0),
      sunrise:    sunriseTime,
      sunset:     sunsetTime,
      condition:  current.weather[0].main,
      description:current.weather[0].description,
      city:       geoInfo.name,
      country:    geoInfo.country,
      lat:        geoInfo.lat,
      lon:        geoInfo.lon,
      updatedAt:  new Date(),
    },
    pollutants: [
      { name: "PM2.5", value: parseFloat(components.pm2_5?.toFixed(1)  || 0), max: 50,  unit: "μg/m³", status: getAQILabel(components.pm2_5  / 50  * 100), description: "Fine particulate matter" },
      { name: "PM10",  value: parseFloat(components.pm10?.toFixed(1)   || 0), max: 100, unit: "μg/m³", status: getAQILabel(components.pm10   / 100 * 100), description: "Coarse particulate matter" },
      { name: "O₃",   value: parseFloat(components.o3?.toFixed(1)     || 0), max: 180, unit: "μg/m³", status: getAQILabel(components.o3    / 180 * 100), description: "Ground-level ozone" },
      { name: "NO₂",  value: parseFloat(components.no2?.toFixed(1)    || 0), max: 200, unit: "μg/m³", status: getAQILabel(components.no2   / 200 * 100), description: "Nitrogen dioxide" },
      { name: "SO₂",  value: parseFloat(components.so2?.toFixed(1)    || 0), max: 350, unit: "μg/m³", status: getAQILabel(components.so2   / 350 * 100), description: "Sulfur dioxide" },
    ],
    forecast,
  };
}

// ── Helpers ──
function degreesToCompass(deg) {
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function getAQILabel(val) {
  if (val <= 50)  return "Good";
  if (val <= 100) return "Moderate";
  if (val <= 150) return "Unhealthy (SG)";
  if (val <= 200) return "Unhealthy";
  if (val <= 300) return "Very Unhealthy";
  return "Hazardous";
}

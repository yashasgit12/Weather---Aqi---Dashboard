import { getUVInfo } from "../utils/helpers";

/**
 * CurrentWeather - Displays current conditions card
 */
export default function CurrentWeather({ data }) {
  const uvInfo = getUVInfo(data.uv);

  const metrics = [
    { label: "Feels Like",   value: `${data.feelsLike}°C`,    icon: "🌡️" },
    { label: "Humidity",     value: `${data.humidity}%`,       icon: "💧" },
    { label: "Wind",         value: `${data.wind} km/h ${data.windDir}`, icon: "💨" },
    { label: "UV Index",     value: `${data.uv} — ${uvInfo.label}`, icon: "☀️", accent: uvInfo.color },
    { label: "Visibility",   value: `${data.visibility} km`,   icon: "👁️" },
    { label: "Pressure",     value: `${data.pressure} hPa`,    icon: "🔵" },
    { label: "Sunrise",      value: data.sunrise,               icon: "🌅" },
    { label: "Sunset",       value: data.sunset,                icon: "🌇" },
  ];

  return (
    <div className="card current-weather">
      <div className="current-main">
        <div className="current-temp-block">
          <span className="weather-icon-large">{data.condition.includes("Cloud") ? "⛅" : "☀️"}</span>
          <div>
            <div className="temp-display">{data.temp}°C</div>
            <div className="condition-label">{data.condition}</div>
            <div className="location-label">{data.city}, {data.country}</div>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((m) => (
          <div className="metric-tile" key={m.label}>
            <span className="metric-icon">{m.icon}</span>
            <div>
              <div className="metric-value" style={m.accent ? { color: m.accent } : {}}>
                {m.value}
              </div>
              <div className="metric-label">{m.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useWeather } from "./hooks/useWeather";
import CurrentWeather from "./components/CurrentWeather";
import AQIGauge from "./components/AQIGauge";
import PollutantBars from "./components/PollutantBars";
import ForecastChart from "./components/ForecastChart";
import RainForecast from "./components/RainForecast";
import SearchBar from "./components/SearchBar";
import ApiKeySetup from "./components/ApiKeySetup";

const STORAGE_KEY = "owm_api_key";
const DEFAULT_CITY = "Bengaluru";

export default function App() {
  const [time,   setTime]   = useState(new Date());
  const [city,   setCity]   = useState(DEFAULT_CITY);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || "");

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const { data, loading, error, refetch, lastUpdated } = useWeather(city, apiKey);

  const handleSaveKey = (key) => {
    localStorage.setItem(STORAGE_KEY, key);
    setApiKey(key);
  };

  const handleClearKey = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey("");
  };

  if (!apiKey) return <ApiKeySetup onSave={handleSaveKey} />;

  if (loading && !data) return (
    <div className="app">
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-blue" /><div className="blob blob-teal" /><div className="blob blob-purple" />
      </div>
      <div className="loader-wrap">
        <div className="loader-spinner" />
        <div className="loader-text">Fetching live weather for <strong>{city}</strong>…</div>
      </div>
    </div>
  );

  if (error && !data) return (
    <div className="app">
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-blue" /><div className="blob blob-teal" /><div className="blob blob-purple" />
      </div>
      <div className="loader-wrap">
        <div className="error-icon">⚠️</div>
        <div className="error-text">{error}</div>
        <button className="retry-btn" onClick={refetch}>Retry</button>
        <button className="retry-btn outline" onClick={handleClearKey}>Change API Key</button>
      </div>
    </div>
  );

  const { current, pollutants, forecast } = data;

  return (
    <div className="app">
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-blue" /><div className="blob blob-teal" /><div className="blob blob-purple" />
      </div>
      <div className="container">
        <header className="header">
          <div>
            <div className="header-eyebrow">ATMOSPHERIC INTELLIGENCE · LIVE</div>
            <h1 className="header-title">{current.city}, {current.country}</h1>
            <p className="header-subtitle">
              {time.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              &nbsp;·&nbsp;
              <span className="live-clock">
                {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
            </p>
          </div>
          <div className="header-right">
            <SearchBar onSearch={setCity} currentCity={current.city} />
            <div className="header-actions">
              <div className="header-badge"><span className="live-dot" />LIVE</div>
              <button className="refresh-btn" onClick={refetch} title="Refresh">↻</button>
              <button className="key-btn" onClick={handleClearKey} title="Change API key">🔑</button>
            </div>
          </div>
        </header>

        {error && data && (
          <div className="warn-banner">⚠️ Using cached data — {error}</div>
        )}

        <div className="grid-top">
          <CurrentWeather data={current} />
          <AQIGauge aqi={current.aqi} pm10={current.pm10} />
        </div>
        <div className="grid-mid">
          <ForecastChart forecast={forecast} />
          <PollutantBars pollutants={pollutants} />
        </div>
        <RainForecast forecast={forecast} />

        <footer className="footer">
          <span>Updated: {lastUpdated?.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) ?? "—"}</span>
          <span>·</span><span>Auto-refreshes every 10 min</span>
          <span>·</span>
          <a href="https://openweathermap.org" target="_blank" rel="noreferrer" className="footer-link">
            Powered by OpenWeatherMap
          </a>
        </footer>
      </div>
    </div>
  );
}

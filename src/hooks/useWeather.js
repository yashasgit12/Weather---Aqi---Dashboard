/**
 * useWeather.js
 * Custom React hook — fetches & manages live weather state
 */

import { useState, useEffect, useCallback } from "react";
import {
  getCoords,
  getCurrentWeather,
  getForecast,
  getAirQuality,
  transformWeatherData,
} from "../services/weatherAPI";

export function useWeather(city, apiKey) {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAll = useCallback(async () => {
    if (!apiKey || !city) return;
    setLoading(true);
    setError(null);
    try {
      const geo      = await getCoords(city, apiKey);
      const [current, forecast, aqi] = await Promise.all([
        getCurrentWeather(geo.lat, geo.lon, apiKey),
        getForecast(geo.lat, geo.lon, apiKey),
        getAirQuality(geo.lat, geo.lon, apiKey),
      ]);
      setData(transformWeatherData(current, forecast, aqi, geo));
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  }, [city, apiKey]);

  // Initial fetch
  useEffect(() => { fetchAll(); }, [fetchAll]);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    const interval = setInterval(fetchAll, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return { data, loading, error, refetch: fetchAll, lastUpdated };
}

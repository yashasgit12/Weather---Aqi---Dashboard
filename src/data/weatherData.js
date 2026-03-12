// Weather & Air Quality Mock Data
// In a real application, replace this with API calls to:
// - OpenWeatherMap (https://openweathermap.org/api)
// - OpenAQ (https://openaq.org/)
// - WeatherAPI (https://www.weatherapi.com/)

export const weatherData = {
  current: {
    temp: 23.8,
    feelsLike: 22.1,
    humidity: 67,
    wind: 14,
    windDir: "NE",
    uv: 6,
    visibility: 12,
    pressure: 1013,
    aqi: 42,
    aqiLabel: "Good",
    pm10: 11,
    sunrise: "06:24",
    sunset: "18:47",
    condition: "Partly Cloudy",
    city: "Bengaluru",
    country: "IN",
    lat: 12.9716,
    lon: 77.5946,
  },
  pollutants: [
    { name: "PM2.5", value: 8,  max: 50,  unit: "μg/m³", status: "Good",     description: "Fine particulate matter" },
    { name: "PM10",  value: 11, max: 100, unit: "μg/m³", status: "Good",     description: "Coarse particulate matter" },
    { name: "O₃",   value: 34, max: 180, unit: "μg/m³", status: "Good",     description: "Ground-level ozone" },
    { name: "NO₂",  value: 19, max: 200, unit: "μg/m³", status: "Good",     description: "Nitrogen dioxide" },
    { name: "SO₂",  value: 6,  max: 350, unit: "μg/m³", status: "Good",     description: "Sulfur dioxide" },
  ],
  forecast: [
    { day: "Mon", date: "Jun 9",  high: 25.0, low: 18.2, rain: 10, humidity: 62, icon: "☀️",  condition: "Sunny" },
    { day: "Tue", date: "Jun 10", high: 24.3, low: 17.8, rain: 25, humidity: 68, icon: "⛅",  condition: "Partly Cloudy" },
    { day: "Wed", date: "Jun 11", high: 22.2, low: 16.5, rain: 60, humidity: 82, icon: "🌧️", condition: "Rainy" },
    { day: "Thu", date: "Jun 12", high: 22.8, low: 17.1, rain: 45, humidity: 76, icon: "🌦️", condition: "Light Rain" },
    { day: "Fri", date: "Jun 13", high: 23.5, low: 17.9, rain: 20, humidity: 70, icon: "⛅",  condition: "Partly Cloudy" },
    { day: "Sat", date: "Jun 14", high: 24.8, low: 18.4, rain: 8,  humidity: 63, icon: "☀️",  condition: "Sunny" },
    { day: "Sun", date: "Jun 15", high: 25.0, low: 18.7, rain: 5,  humidity: 60, icon: "☀️",  condition: "Clear" },
  ],
  aqiScale: [
    { range: "0–50",   label: "Good",            color: "#4ade80", description: "Air quality is satisfactory" },
    { range: "51–100", label: "Moderate",         color: "#facc15", description: "Acceptable; some pollutants" },
    { range: "101–150",label: "Unhealthy (SG)",   color: "#fb923c", description: "Sensitive groups affected" },
    { range: "151–200",label: "Unhealthy",        color: "#f87171", description: "Everyone may be affected" },
    { range: "201–300",label: "Very Unhealthy",   color: "#c084fc", description: "Health alert" },
    { range: "301+",   label: "Hazardous",        color: "#fb7185", description: "Emergency conditions" },
  ],
};

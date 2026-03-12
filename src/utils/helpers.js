/**
 * Utility functions for Weather & AQI Dashboard
 */

/**
 * Returns color based on AQI value
 * @param {number} val - AQI value
 * @returns {string} hex color
 */
export const getAQIColor = (val) => {
  if (val <= 50)  return "#4ade80";
  if (val <= 100) return "#facc15";
  if (val <= 150) return "#fb923c";
  if (val <= 200) return "#f87171";
  if (val <= 300) return "#c084fc";
  return "#fb7185";
};

/**
 * Returns AQI label based on value
 * @param {number} val - AQI value
 * @returns {string} label
 */
export const getAQILabel = (val) => {
  if (val <= 50)  return "Good";
  if (val <= 100) return "Moderate";
  if (val <= 150) return "Unhealthy for Sensitive Groups";
  if (val <= 200) return "Unhealthy";
  if (val <= 300) return "Very Unhealthy";
  return "Hazardous";
};

/**
 * Returns rain intensity label based on probability
 * @param {number} prob - Rain probability (0–100)
 * @returns {string} label
 */
export const getRainLabel = (prob) => {
  if (prob <= 10)  return "Very Low";
  if (prob <= 30)  return "Low";
  if (prob <= 50)  return "Moderate";
  if (prob <= 70)  return "High";
  return "Very High";
};

/**
 * Returns UV risk level
 * @param {number} uv - UV index
 * @returns {{ label: string, color: string }}
 */
export const getUVInfo = (uv) => {
  if (uv <= 2)  return { label: "Low",      color: "#4ade80" };
  if (uv <= 5)  return { label: "Moderate", color: "#facc15" };
  if (uv <= 7)  return { label: "High",     color: "#fb923c" };
  if (uv <= 10) return { label: "Very High",color: "#f87171" };
  return           { label: "Extreme",   color: "#c084fc" };
};

/**
 * Converts wind degrees to compass direction
 * @param {number} deg - Wind direction in degrees
 * @returns {string} compass direction
 */
export const degreesToCompass = (deg) => {
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  return dirs[Math.round(deg / 45) % 8];
};

/**
 * Format temperature with unit
 * @param {number} temp - Temperature value
 * @param {string} unit - 'C' or 'F'
 * @returns {string}
 */
export const formatTemp = (temp, unit = "C") => {
  if (unit === "F") return `${((temp * 9) / 5 + 32).toFixed(1)}°F`;
  return `${temp.toFixed(1)}°C`;
};

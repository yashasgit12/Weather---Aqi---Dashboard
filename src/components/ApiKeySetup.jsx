import { useState } from "react";

/**
 * ApiKeySetup — shown when no API key is configured
 */
export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState("");

  return (
    <div className="setup-overlay">
      <div className="setup-card">
        <div className="setup-icon">🔑</div>
        <h2 className="setup-title">Connect Live Weather Data</h2>
        <p className="setup-desc">
          Enter your free <strong>OpenWeatherMap API key</strong> to get real-time weather & AQI data.
        </p>

        <ol className="setup-steps">
          <li>Go to <a href="https://openweathermap.org/api" target="_blank" rel="noreferrer">openweathermap.org/api</a></li>
          <li>Sign up for free → My API Keys</li>
          <li>Copy your key and paste below</li>
        </ol>

        <div className="setup-input-row">
          <input
            className="setup-input"
            type="text"
            placeholder="e.g. a1b2c3d4e5f6..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && key.trim() && onSave(key.trim())}
          />
          <button
            className="setup-btn"
            onClick={() => key.trim() && onSave(key.trim())}
            disabled={!key.trim()}
          >
            Connect
          </button>
        </div>

        <p className="setup-note">
          ✓ Free tier · ✓ No credit card · ✓ Key stored locally in your browser
        </p>
      </div>
    </div>
  );
}

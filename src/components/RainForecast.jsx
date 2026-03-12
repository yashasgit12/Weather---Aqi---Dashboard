import { getRainLabel } from "../utils/helpers";

/**
 * RainForecast - Rain probability bars across 7 days
 */
export default function RainForecast({ forecast }) {
  const getRainColor = (prob) => {
    if (prob <= 20) return "#38bdf8";
    if (prob <= 45) return "#818cf8";
    return "#6366f1";
  };

  return (
    <div className="card">
      <div className="card-title">Rain Probability — 7 Days</div>
      <div className="card-subtitle">Plan outdoor activities & travel based on precipitation outlook</div>

      <div className="rain-bars-grid">
        {forecast.map((d) => {
          const color = getRainColor(d.rain);
          return (
            <div className="rain-col" key={d.day}>
              <div className="rain-pct-label" style={{ color }}>{d.rain}%</div>
              <div className="rain-track">
                <div
                  className="rain-fill"
                  style={{
                    height: `${d.rain}%`,
                    background: `linear-gradient(180deg, ${color}, ${color}44)`,
                  }}
                />
              </div>
              <div className="rain-day">{d.icon}</div>
              <div className="rain-day-label">{d.day}</div>
              <div className="rain-intensity" style={{ color, fontSize: 9 }}>
                {getRainLabel(d.rain)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

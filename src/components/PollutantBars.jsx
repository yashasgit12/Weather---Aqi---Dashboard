import { getAQIColor } from "../utils/helpers";

/**
 * PollutantBars - Animated horizontal bars for each pollutant
 */
export default function PollutantBars({ pollutants }) {
  return (
    <div className="card">
      <div className="card-title">Pollutant Breakdown</div>
      <div className="pollutant-list">
        {pollutants.map((p) => {
          const pct = Math.min((p.value / p.max) * 100, 100);
          const color = getAQIColor((p.value / p.max) * 300);
          return (
            <div className="pollutant-item" key={p.name}>
              <div className="pollutant-header">
                <div>
                  <span className="pollutant-name">{p.name}</span>
                  <span className="pollutant-desc"> · {p.description}</span>
                </div>
                <div className="pollutant-reading" style={{ color }}>
                  {p.value} <span className="pollutant-unit">{p.unit}</span>
                </div>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${color}88, ${color})`,
                  }}
                />
              </div>
              <div className="bar-labels">
                <span>0</span>
                <span className="status-badge" style={{ background: `${color}22`, color }}>
                  {p.status}
                </span>
                <span>{p.max} max</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

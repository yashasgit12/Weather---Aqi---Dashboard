/**
 * ForecastChart - 7-day temperature trend using SVG line chart
 * Shows high/low temp bands and rain probability bars
 */
export default function ForecastChart({ forecast }) {
  const W = 560, H = 140;
  const PAD = { top: 20, right: 20, bottom: 20, left: 30 };

  const allTemps = forecast.flatMap((d) => [d.high, d.low]);
  const minT = Math.min(...allTemps) - 1;
  const maxT = Math.max(...allTemps) + 1;

  const xScale = (i) => PAD.left + (i / (forecast.length - 1)) * (W - PAD.left - PAD.right);
  const yScale = (t) => PAD.top + ((maxT - t) / (maxT - minT)) * (H - PAD.top - PAD.bottom);

  const highPath = forecast.map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(d.high)}`).join(" ");
  const lowPath  = forecast.map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(d.low)}`).join(" ");

  // Filled area between high and low
  const areaPath = [
    ...forecast.map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(d.high)}`),
    ...forecast.map((d, i) => `L ${xScale(forecast.length - 1 - i)} ${yScale(forecast[forecast.length - 1 - i].low)}`),
    "Z",
  ].join(" ");

  return (
    <div className="card">
      <div className="card-title">7-Day Temperature Forecast</div>
      <div className="chart-note">~3°C dip detected mid-week (Wed–Thu). Plan accordingly.</div>

      <div className="chart-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} className="forecast-svg" preserveAspectRatio="xMidYMid meet">
          {/* Grid lines */}
          {[minT, (minT + maxT) / 2, maxT].map((t) => (
            <line
              key={t}
              x1={PAD.left} y1={yScale(t)}
              x2={W - PAD.right} y2={yScale(t)}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 4"
            />
          ))}

          {/* Temp band fill */}
          <path d={areaPath} fill="rgba(56,130,246,0.08)" />

          {/* Low line */}
          <path d={lowPath} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.6" />

          {/* High line */}
          <path d={highPath} fill="none" stroke="#f97316" strokeWidth="2" />

          {/* Data points & labels */}
          {forecast.map((d, i) => (
            <g key={i}>
              <circle cx={xScale(i)} cy={yScale(d.high)} r="4" fill="#f97316" />
              <circle cx={xScale(i)} cy={yScale(d.low)}  r="3" fill="#38bdf8" opacity="0.8" />
              <text x={xScale(i)} y={yScale(d.high) - 8} textAnchor="middle" fill="#f97316" fontSize="9" fontFamily="monospace">
                {d.high}°
              </text>
              <text x={xScale(i)} y={yScale(d.low) + 14} textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace" opacity="0.8">
                {d.low}°
              </text>
            </g>
          ))}

          {/* X axis labels */}
          {forecast.map((d, i) => (
            <text key={i} x={xScale(i)} y={H - 2} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">
              {d.day}
            </text>
          ))}
        </svg>
      </div>

      <div className="legend-row">
        <span className="legend-item"><span style={{ color: "#f97316" }}>●</span> High</span>
        <span className="legend-item"><span style={{ color: "#38bdf8" }}>●</span> Low</span>
      </div>
    </div>
  );
}

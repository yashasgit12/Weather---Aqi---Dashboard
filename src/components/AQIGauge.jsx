import { getAQIColor, getAQILabel } from "../utils/helpers";

/**
 * AQIGauge - Semi-circular AQI gauge with animated needle
 */
export default function AQIGauge({ aqi, pm10 }) {
  const color = getAQIColor(aqi);
  const label = getAQILabel(aqi);

  // Calculate needle angle: 0 → -90deg, 300 → +90deg
  const angle = ((aqi / 300) * 180) - 90;

  const segments = [
    { color: "#4ade80", pct: 16.7 },
    { color: "#a3e635", pct: 16.7 },
    { color: "#facc15", pct: 16.7 },
    { color: "#fb923c", pct: 16.7 },
    { color: "#f87171", pct: 16.7 },
    { color: "#c084fc", pct: 16.5 },
  ];

  return (
    <div className="card aqi-card">
      <div className="card-title">Air Quality Index</div>

      <div className="gauge-wrapper">
        <svg viewBox="0 0 200 110" className="gauge-svg">
          {/* Background arc segments */}
          {segments.map((seg, i) => {
            const startDeg = i * 30 - 180;
            const endDeg   = startDeg + 30;
            const toRad = (d) => (d * Math.PI) / 180;
            const r = 80;
            const cx = 100, cy = 100;
            const x1 = cx + r * Math.cos(toRad(startDeg));
            const y1 = cy + r * Math.sin(toRad(startDeg));
            const x2 = cx + r * Math.cos(toRad(endDeg));
            const y2 = cy + r * Math.sin(toRad(endDeg));
            return (
              <path
                key={i}
                d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                fill={seg.color}
                opacity={0.25}
              />
            );
          })}

          {/* Outer arc outline */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />

          {/* Needle */}
          <g transform={`rotate(${angle}, 100, 100)`}>
            <line
              x1="100" y1="100"
              x2="100" y2="28"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="5" fill={color} />
          </g>

          {/* Center text */}
          <text x="100" y="88" textAnchor="middle" fill={color} fontSize="22" fontWeight="bold" fontFamily="Georgia">
            {aqi}
          </text>
          <text x="100" y="102" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">
            AQI
          </text>
        </svg>

        <div className="aqi-status" style={{ color }}>
          {label}
        </div>
        <div className="aqi-sub">PM10: {pm10} μg/m³ · Real-time monitoring</div>
      </div>
    </div>
  );
}

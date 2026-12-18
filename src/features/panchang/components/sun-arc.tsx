/** Arc geometry: the Sun travels a half-ellipse from the left horizon point to the right one */
const CX = 160;
const BASE = 132;
const RX = 136;
const RY = 104;
const START = `${CX - RX} ${BASE}`;

function pointAt(progress: number) {
  const theta = Math.PI * (1 - progress);
  return { x: CX + RX * Math.cos(theta), y: BASE - RY * Math.sin(theta) };
}

/**
 * Sunrise → sunset arc. `progress` (0–1) places the Sun; null when the viewed day
 * isn't today or the Sun is below the horizon.
 */
export function SunArc({ progress, label }: { progress: number | null; label: string }) {
  const sunAt = progress === null ? null : pointAt(progress);
  const arc = `M${START} A${RX} ${RY} 0 0 1 ${CX + RX} ${BASE}`;

  return (
    <svg viewBox="0 0 320 150" className="w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5993f" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f5993f" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sun-glow">
          <stop offset="0%" stopColor="#f28c28" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f28c28" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d={`${arc} Z`} fill="url(#sky)" />
      <path d={arc} fill="none" stroke="#d9631e" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" />
      {sunAt && (
        <path d={`M${START} A${RX} ${RY} 0 0 1 ${sunAt.x.toFixed(2)} ${sunAt.y.toFixed(2)}`} fill="none" stroke="#d9631e" strokeWidth="3" strokeLinecap="round" />
      )}
      <line x1="8" x2="312" y1={BASE} y2={BASE} stroke="#e3cfb2" strokeWidth="1.5" />
      {/* Midday tick */}
      <line x1={CX} x2={CX} y1={BASE - RY - 6} y2={BASE - RY + 4} stroke="#bfa88e" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx={CX - RX} cy={BASE} r="4" fill="#f28c28" />
      <circle cx={CX + RX} cy={BASE} r="4" fill="#6b0f1a" />
      {sunAt && (
        <g>
          <circle cx={sunAt.x} cy={sunAt.y} r="22" fill="url(#sun-glow)" />
          <circle cx={sunAt.x} cy={sunAt.y} r="9" fill="#f28c28" stroke="#fff" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

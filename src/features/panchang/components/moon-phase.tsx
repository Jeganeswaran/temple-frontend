import { cn } from "@/lib/cn";

interface MoonPhaseProps {
  /** Lit fraction of the disc, 0–1 */
  illumination: number;
  waxing: boolean;
  className?: string;
}

/** The Moon's disc as seen from the northern hemisphere: lit on the right while waxing */
export function MoonPhase({ illumination: k, waxing, className }: MoonPhaseProps) {
  const rx = 45 * Math.abs(1 - 2 * k);
  const limbSweep = waxing ? 1 : 0;
  const terminatorSweep = waxing ? (k < 0.5 ? 0 : 1) : k < 0.5 ? 1 : 0;
  const lit = `M50 5 A45 45 0 0 ${limbSweep} 50 95 A${rx.toFixed(2)} 45 0 0 ${terminatorSweep} 50 5 Z`;

  return (
    <svg viewBox="0 0 100 100" className={cn("drop-shadow-[0_0_24px_rgb(243_217_139/0.35)]", className)} aria-hidden="true">
      <defs>
        <radialGradient id="moon-lit" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#fffbf0" />
          <stop offset="70%" stopColor="#f3d98b" />
          <stop offset="100%" stopColor="#d4a73c" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="rgb(255 255 255 / 0.08)" stroke="rgb(243 217 139 / 0.35)" strokeWidth="1" />
      {k > 0.995 ? <circle cx="50" cy="50" r="45" fill="url(#moon-lit)" /> : k > 0.005 && <path d={lit} fill="url(#moon-lit)" />}
    </svg>
  );
}

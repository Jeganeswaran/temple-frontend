/* Brand-specific line icons and artwork (generic icons come from lucide-react). */
import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

type IconProps = SVGProps<SVGSVGElement>;

const lineIcon = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function TempleIcon({ className, ...props }: IconProps) {
  return (
    <svg {...lineIcon} className={cn("size-[18px]", className)} aria-hidden="true" {...props}>
      <path d="M4 20h16M6 20v-8M18 20v-8M4 12l8-7 8 7" />
      <path d="M10 20v-4a2 2 0 0 1 4 0v4" />
    </svg>
  );
}

export function DiyaIcon({ className, ...props }: IconProps) {
  return (
    <svg {...lineIcon} className={cn("size-[18px]", className)} aria-hidden="true" {...props}>
      <path d="M12 3c2 2.4 2 4.6 0 6-2-1.4-2-3.6 0-6Z" />
      <path d="M3 13h18c-.8 3.8-4.6 6-9 6s-8.2-2.2-9-6Z" />
      <path d="M9 21h6" />
    </svg>
  );
}

export function SunriseIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden="true" {...props}>
      <path d="M8 28a12 12 0 0 1 24 0" />
      <path d="M20 6v5M8.5 12.5l3 3M31.5 12.5l-3 3M3 28h34M10 34h20" />
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={cn("size-9 shrink-0", className)} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="none" stroke="#F3D98B" strokeWidth="1.5" />
      <path d="M20 6 L24 14 L22 14 L26 22 L23 22 L28 32 L12 32 L17 22 L14 22 L18 14 L16 14 Z" fill="#F3D98B" />
    </svg>
  );
}

const PETAL_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/** Decorative mandala drawn behind the inner-page heroes */
export function Mandala({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="#F3D98B" strokeWidth="1">
        {[190, 160, 120, 70].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} />
        ))}
        {PETAL_ANGLES.map((a) => (
          <path key={a} d="M200 40 C225 90 225 120 200 160 C175 120 175 90 200 40Z" transform={`rotate(${a} 200 200)`} />
        ))}
      </g>
    </svg>
  );
}

export function Lotus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 220" aria-hidden="true">
      <g stroke="#fff" strokeWidth="1.5" opacity=".95">
        <path d="M150 190 C80 180 30 140 20 100 C70 110 120 140 150 190Z" fill="#FFB6C8" />
        <path d="M150 190 C220 180 270 140 280 100 C230 110 180 140 150 190Z" fill="#FFB6C8" />
        <path d="M150 190 C95 160 70 110 80 60 C120 85 145 140 150 190Z" fill="#FFE1EA" />
        <path d="M150 190 C205 160 230 110 220 60 C180 85 155 140 150 190Z" fill="#FFE1EA" />
        <path d="M150 190 C120 140 120 70 150 20 C180 70 180 140 150 190Z" fill="#fff" />
      </g>
    </svg>
  );
}

/** Animated oil lamp (flame flickers unless reduced motion is requested) */
export function DiyaLamp() {
  return (
    <svg width="110" height="90" viewBox="0 0 110 90" aria-hidden="true">
      <defs>
        <linearGradient id="diyaFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset=".6" stopColor="#FFB13B" />
          <stop offset="1" stopColor="#E5531C" />
        </linearGradient>
      </defs>
      <ellipse cx="55" cy="30" rx="16" ry="22" fill="#F28C28" opacity=".25" className="origin-bottom motion-safe:animate-flicker" />
      <path className="origin-bottom motion-safe:animate-flicker" d="M55 8 C66 24 64 40 55 46 C46 40 44 24 55 8Z" fill="url(#diyaFlame)" />
      <path d="M10 52 Q55 95 100 52 Q80 60 55 60 Q30 60 10 52Z" fill="#D4A73C" />
    </svg>
  );
}

/** Title underline swash used in the home hero */
export function Swash({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 9 Q100 -1 198 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

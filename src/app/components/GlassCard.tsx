import type { ReactNode } from 'react';

const COLS = 18;
const ROWS = 10;

/** Squares gathered in the top right corner, thinning out towards the opposite one. */
const squares = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const noise = (seed: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const far = Math.hypot((COLS - 1 - x) / COLS, y / ROWS);
  return { x, y, on: noise(1) < 0.85 * (1 - far) ** 1.1, heat: Math.round((0.35 + 0.65 * noise(2)) * 100) / 100 };
}).filter((s) => s.on);

function Corner({ className }: { className: string }) {
  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      fill="currentColor"
      aria-hidden="true"
      className={`absolute w-[288px] text-crimson md:w-[432px] ${className}`}
    >
      {squares.map(({ x, y, heat }) => (
        <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" opacity={heat} />
      ))}
    </svg>
  );
}

/** A frosted text box. The squares behind it give the glass something to blur. */
export default function GlassCard({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className="relative isolate">
      {/* Reaches one square past the box and cuts off the rest, so it never widens the page. */}
      <div className="absolute -inset-4 -z-10 overflow-hidden md:-inset-6">
        <Corner className="right-0 top-0" />
        <Corner className="bottom-0 left-0 rotate-180" />
      </div>
      <div className={`glass glass-box ${className}`}>{children}</div>
    </div>
  );
}

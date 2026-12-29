const COLS = 10;
const ROWS = 6;

/** A few squares for the end of a glass control, thinning out to the left. */
const squares = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const noise = (seed: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };
  return {
    x,
    y,
    on: noise(4) < 0.1 + 0.75 * (x / (COLS - 1)) ** 1.6,
    heat: Math.round((0.45 + 0.55 * noise(2)) * 100) / 100,
  };
}).filter((s) => s.on);

/** Sits behind a 48px glass control and reaches one square past its right end. The parent needs `relative isolate`. */
export default function PixelBits({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none absolute -right-3 -top-3 -z-10 h-[72px] w-[120px] text-crimson ${className}`}
    >
      {squares.map(({ x, y, heat }) => (
        <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" opacity={heat} />
      ))}
    </svg>
  );
}

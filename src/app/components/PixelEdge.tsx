const COLS = 80;
const ROWS = 5;

/** Squares that thicken into the crimson band below them. */
const squares = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return { x, y, on: n - Math.floor(n) < ((y + 1) / (ROWS + 1)) ** 1.4 };
}).filter((s) => s.on);

export default function PixelEdge() {
  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="block h-[120px] w-full text-crimson"
      fill="currentColor"
    >
      {squares.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" />
      ))}
    </svg>
  );
}

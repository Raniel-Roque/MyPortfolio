const sun = [
  '.....#.....',
  '.#...#...#.',
  '...........',
  '....###....',
  '...#####...',
  '##.#####.##',
  '...#####...',
  '....###....',
  '...........',
  '.#...#...#.',
  '.....#.....',
];

const moon = [
  '...........',
  '...###.....',
  '..###......',
  '.###.......',
  '.###.......',
  '.###.......',
  '.####....#.',
  '..########.',
  '...######..',
  '....####...',
  '...........',
];

const squares = sun
  .flatMap((row, y) =>
    Array.from(row, (cell, x) => {
      const inSun = cell === '#';
      const inMoon = moon[y][x] === '#';
      const kind = inSun && inMoon ? '' : inSun ? 'sun' : inMoon ? 'moon' : null;
      return { x, y, kind };
    }),
  )
  .filter((s) => s.kind !== null);

/** A sun in the dark theme and a moon in the light one. Squares they share stay; the others trade places. */
export default function ThemeIcon() {
  return (
    <svg
      viewBox="0 0 11 11"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="theme-icon h-[22px] w-[22px]"
    >
      {squares.map(({ x, y, kind }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          className={kind || undefined}
          style={{ transitionDelay: `${(x + y) * 14}ms` }}
        />
      ))}
    </svg>
  );
}

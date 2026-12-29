// 9 by 9 squares: # is the text colour, o is the accent, a dot is a faint empty square.
const icons = {
  terminal: [
    '#########',
    '#.......#',
    '#.#.....#',
    '#..#....#',
    '#...#...#',
    '#..#....#',
    '#.#..oo.#',
    '#.......#',
    '#########',
  ],
  window: [
    '#########',
    '#o.#.#..#',
    '#########',
    '#.......#',
    '#.###.#.#',
    '#.###.#.#',
    '#.###.#.#',
    '#.......#',
    '#########',
  ],
  folder: [
    '.........',
    '####.....',
    '#...#####',
    '#.......#',
    '#.......#',
    '#.ooo...#',
    '#.......#',
    '#########',
    '.........',
  ],
  briefcase: [
    '.........',
    '...###...',
    '..#...#..',
    '#########',
    '#.......#',
    '####o####',
    '#.......#',
    '#.......#',
    '#########',
  ],
  chip: [
    '..#.#.#..',
    '.#######.',
    '##.....##',
    '.#.ooo.#.',
    '##.ooo.##',
    '.#.ooo.#.',
    '##.....##',
    '.#######.',
    '..#.#.#..',
  ],
  trophy: [
    '..#####..',
    '#########',
    '#.#####.#',
    '#.##o##.#',
    '.#######.',
    '..#####..',
    '....#....',
    '....#....',
    '..#####..',
  ],
  medal: [
    '..#####..',
    '.#.....#.',
    '.#..o..#.',
    '.#.ooo.#.',
    '.#..o..#.',
    '.#.....#.',
    '..#####..',
    '..##.##..',
    '..#...#..',
  ],
  envelope: [
    '.........',
    '#########',
    '##.....##',
    '#.#...#.#',
    '#..#.#..#',
    '#...#...#',
    '#.......#',
    '#########',
    '.........',
  ],
};

export type PixelIconName = keyof typeof icons;

/** A picture made of the site's squares, set before a main heading and sized by its text. */
export default function PixelIcon({ name, className = '' }: { name: PixelIconName; className?: string }) {
  return (
    <svg viewBox="0 0 9 9" fill="currentColor" aria-hidden="true" className={`pixel-icon ${className}`}>
      {icons[name].flatMap((row, y) =>
        Array.from(row, (cell, x) => (
          <rect
            key={`${x}-${y}`}
            x={x + 0.08}
            y={y + 0.08}
            width="0.84"
            height="0.84"
            className={cell === 'o' ? 'lit-square' : cell === '.' ? 'empty-square' : undefined}
            // Squares arrive in a scattered order while the heading types.
            style={{ animationDelay: `${((x * 5 + y * 7) % 11) * 32}ms` }}
          />
        )),
      )}
    </svg>
  );
}

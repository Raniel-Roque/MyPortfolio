export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (n: number) => 1 - (1 - n) ** 3;

/** The same "random" number for a cell every time, so the grid never reshuffles. */
export function noise(x: number, y: number, seed: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

export const motionQuery = '(prefers-reduced-motion: reduce)';
export const prefersStill = () => window.matchMedia(motionQuery).matches;

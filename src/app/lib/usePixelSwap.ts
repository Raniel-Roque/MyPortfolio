import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { clamp, ease, noise, prefersStill } from './pixels';

type Options = {
  /** Which way the squares travel. Going back through the list reverses it. */
  axis: 'x' | 'y';
  /** Fills the space around a picture with white. Without it that space stays clear. */
  paper?: boolean;
  /** Length of a change, in ms. */
  time: number;
};

type Box = { x: number; y: number; w: number; h: number };

/**
 * Changes the picture in a frame by breaking it into crimson squares that form the next one.
 * The frame holds one <img data-picture> per picture, all object-contain. The canvas covers them only during a change.
 */
export function usePixelSwap(
  frame: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  index: number | null,
  { axis, paper = false, time }: Options,
) {
  const shown = useRef<number | null>(null);
  const request = useRef(0);

  useLayoutEffect(() => {
    const before = shown.current;
    shown.current = index;
    const box = frame.current;
    const cover = canvas.current;
    const ctx = cover?.getContext('2d');
    if (!box || !cover || !ctx || index === null || before === null || before === index || prefersStill()) return;

    const images = box.querySelectorAll<HTMLImageElement>('img[data-picture]');
    const to = images[index];
    const width = box.clientWidth;
    const height = box.clientHeight;
    if (!to || !width || !height) return;

    const style = getComputedStyle(box);
    const color = (name: string) => `rgb(${style.getPropertyValue(name)})`;
    const [gap, hot] = [color('--page'), color('--crimson')];
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pitch = window.innerWidth < 768 ? 16 : 24;
    const inset = pitch * 0.1;
    const snap = (n: number) => Math.round(n * ratio);

    const sheet = () => {
      const made = document.createElement('canvas');
      made.width = snap(width);
      made.height = snap(height);
      return made;
    };

    /** The whole frame as it looks at rest with this picture in it. */
    const compose = (img: HTMLImageElement | undefined) => {
      const made = sheet();
      const c = made.getContext('2d');
      const area: Box = { x: 0, y: 0, w: 0, h: 0 };
      if (!c) return { made, area };
      c.scale(ratio, ratio);
      if (paper) {
        c.fillStyle = '#fff';
        c.fillRect(0, 0, width, height);
      }
      if (img?.naturalWidth) {
        const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
        area.w = img.naturalWidth * scale;
        area.h = img.naturalHeight * scale;
        area.x = (width - area.w) / 2;
        area.y = (height - area.h) / 2;
        c.drawImage(img, area.x, area.y, area.w, area.h);
      }
      return { made, area };
    };

    // A click during a change starts from what is on screen at that moment.
    let old: ReturnType<typeof compose>;
    if (cover.dataset.on !== undefined && cover.width === snap(width) && cover.height === snap(height)) {
      const made = sheet();
      made.getContext('2d')?.drawImage(cover, 0, 0);
      old = { made, area: { x: 0, y: 0, w: width, h: height } };
    } else old = compose(images[before]);

    cancelAnimationFrame(request.current);
    cover.width = snap(width);
    cover.height = snap(height);
    ctx.drawImage(old.made, 0, 0);
    cover.dataset.on = '';

    // From the last picture on to the first still counts as forward.
    const step = index - before;
    const wraps = images.length > 2 && Math.abs(step) === images.length - 1;
    const forward = wraps ? step < 0 : step > 0;

    const begin = () => {
      const next = compose(to);
      const start = performance.now();
      const inside = (a: Box, x: number, y: number) =>
        paper || (x + pitch > a.x && x < a.x + a.w && y + pitch > a.y && y < a.y + a.h);

      // Only squares that are changing get drawn. The rest already show the old picture or the new one.
      const settled = new Set<number>();
      const draw = (now: number) => {
        const t = clamp((now - start) / time);
        if (t >= 1) {
          delete cover.dataset.on;
          return;
        }
        let square = -1;
        for (let y = 0, r = 0; y < height; y += pitch, r++) {
          for (let x = 0, c = 0; x < width; x += pitch, c++) {
            square++;
            if (settled.has(square)) continue;
            const along = axis === 'x' ? x / width : y / height;
            const delay = 0.55 * ((forward ? along : 1 - along) * 0.7 + noise(c, r, 5) * 0.3);
            const u = clamp((t - delay) / 0.45);
            if (u === 0) continue;
            const x1 = snap(x);
            const y1 = snap(y);
            const w = Math.min(snap(x + pitch), cover.width) - x1;
            const h = Math.min(snap(y + pitch), cover.height) - y1;
            if (w <= 0 || h <= 0) continue;
            const from = u < 0.5 ? old.made : next.made;
            const v = Math.abs(u * 2 - 1);
            ctx.globalAlpha = 1;
            ctx.clearRect(x1, y1, w, h);
            const empty = !(inside(old.area, x, y) || inside(next.area, x, y));
            if (u === 1 || empty) settled.add(square);
            if (empty) continue;
            if (u === 1) {
              ctx.drawImage(from, x1, y1, w, h, x1, y1, w, h);
              continue;
            }
            // v runs from 1 (a piece of the picture) to 0 (a crimson square) and back.
            const k = ease(v);
            const edge = snap(inset * (1 - k));
            if (paper) {
              ctx.fillStyle = gap;
              ctx.fillRect(x1, y1, w, h);
            }
            ctx.fillStyle = hot;
            ctx.globalAlpha = 0.55 + 0.45 * noise(c, r, 2);
            ctx.fillRect(x1 + edge, y1 + edge, w - edge * 2, h - edge * 2);
            ctx.globalAlpha = k;
            ctx.drawImage(from, x1, y1, w, h, x1, y1, w, h);
          }
        }
        ctx.globalAlpha = 1;
        request.current = requestAnimationFrame(draw);
      };
      request.current = requestAnimationFrame(draw);
    };

    // The old picture stays until the new one has loaded.
    const cancel = () => delete cover.dataset.on;
    let current = true;
    // Unpacking a large picture takes a moment. It happens off the main thread first, but never holds the change up for long.
    const prepare = () => {
      const wait = new Promise((done) => window.setTimeout(done, 200));
      Promise.race([to.decode().catch(() => {}), wait]).then(() => current && begin());
    };
    if (to.complete && !to.naturalWidth) cancel();
    else if (to.complete) prepare();
    else {
      to.addEventListener('load', prepare);
      to.addEventListener('error', cancel);
    }
    return () => {
      current = false;
      to.removeEventListener('load', prepare);
      to.removeEventListener('error', cancel);
    };
  }, [frame, canvas, index, axis, paper, time]);

  // A resized frame no longer matches its squares, so the change ends early.
  useEffect(() => {
    const end = () => {
      cancelAnimationFrame(request.current);
      delete canvas.current?.dataset.on;
    };
    window.addEventListener('resize', end);
    return () => {
      window.removeEventListener('resize', end);
      cancelAnimationFrame(request.current);
    };
  }, [canvas]);
}

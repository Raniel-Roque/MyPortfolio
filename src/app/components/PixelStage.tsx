'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { Project } from '../data/projects';
import { clamp, ease, motionQuery, noise, prefersStill } from '../lib/pixels';

type App = { project: Project; shot: number; name: string; result: string };

const HOLD = 5500; // How long a finished app stays, in ms.
const BUILD = 1700; // How long the squares take to form the next one.

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

type Cell = { x: number; y: number; hot: number; beat: number; warm: number };

/** Draws the grid behind the opening. During a change it also builds the app screen out of the same squares. */
function createGrid(section: HTMLElement, canvas: HTMLCanvasElement, frame: HTMLElement, still: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let cells: Cell[] = [];
  let pitch = 24;
  let ratio = 1;
  let cols = 0;
  let width = 0;
  let height = 0;
  let screen = { x: 0, y: 0, w: 0, h: 0 };
  let colors = { cell: '', hot: '' };
  let change: { from: HTMLImageElement | null; to: HTMLImageElement; start: number } | null = null;
  let request = 0;
  let last = 0;
  let visible = true;

  const readColors = () => {
    const style = getComputedStyle(section);
    colors = { cell: `rgb(${style.getPropertyValue('--cell')})`, hot: `rgb(${style.getPropertyValue('--crimson')})` };
  };

  const measure = () => {
    const box = section.getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    screen = { x: f.left - box.left, y: f.top - box.top, w: f.width, h: f.height };
    pitch = width < 768 ? 16 : 24;
    pictures.clear();

    // Squares behind text stay plain so the words are easy to read.
    const quiet = Array.from(section.querySelectorAll('[data-quiet]'), (el) => {
      const r = el.getBoundingClientRect();
      return [r.left - box.left - 12, r.top - box.top - 12, r.right - box.left + 12, r.bottom - box.top + 12];
    });

    // The grid starts from the screen's corner, so the squares and the screen line up.
    const left = (screen.x % pitch) - pitch;
    const top = (screen.y % pitch) - pitch;
    cols = Math.ceil((width - left) / pitch);
    const rows = Math.ceil((height - top) / pitch);
    cells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = left + c * pitch;
        const y = top + r * pitch;
        const reading = quiet.some(([x1, y1, x2, y2]) => x + pitch > x1 && x < x2 && y + pitch > y1 && y < y2);
        const share = 0.02 + 0.42 * clamp((x / width - 0.35) / 0.65) ** 2;
        const hot = !reading && noise(c, r, 1) < share ? 0.25 + 0.75 * noise(c, r, 2) : 0;
        cells.push({ x, y, hot, beat: noise(c, r, 3), warm: 0 });
      }
    }
  };

  /** The picture at the screen's exact size. Slicing the image itself is unreliable, because browsers pick different file sizes. */
  const pictures = new Map<HTMLImageElement, HTMLCanvasElement>();
  const picture = (img: HTMLImageElement) => {
    let copy = pictures.get(img);
    if (!copy) {
      copy = document.createElement('canvas');
      copy.width = Math.max(1, Math.round(screen.w * ratio));
      copy.height = Math.max(1, Math.round(screen.h * ratio));
      copy.getContext('2d')?.drawImage(img, 0, 0, copy.width, (copy.width * img.naturalHeight) / img.naturalWidth);
      pictures.set(img, copy);
    }
    return copy;
  };

  const snap = (n: number) => Math.round(n * ratio) / ratio;

  const square = (x: number, y: number, size: number) => {
    const inset = (pitch - size) / 2;
    ctx.fillRect(x + inset, y + inset, size, size);
  };

  /** v goes from 0 (a plain square) through 0.5 (a crimson square) to 1 (a piece of the app). */
  const tile = (img: HTMLImageElement | null, v: number, x: number, y: number) => {
    const plain = pitch * 0.8;
    ctx.globalAlpha = 1;
    ctx.fillStyle = colors.cell;
    square(x, y, plain);
    if (!img || v <= 0) return;
    ctx.fillStyle = colors.hot;
    if (v < 0.5) {
      ctx.globalAlpha = v * 2;
      square(x, y, plain);
      return;
    }
    const k = ease((v - 0.5) * 2);
    if (k < 1) square(x, y, plain + (pitch - plain) * k);
    // Whole device pixels, so finished pieces meet without a seam.
    const x1 = snap(x);
    const y1 = snap(y);
    const w = Math.min(snap(x + pitch), screen.x + screen.w) - x1;
    const h = Math.min(snap(y + pitch), screen.y + screen.h) - y1;
    if (w <= 0 || h <= 0) return;
    ctx.globalAlpha = k;
    ctx.drawImage(picture(img), (x1 - screen.x) * ratio, (y1 - screen.y) * ratio, w * ratio, h * ratio, x1, y1, w, h);
  };

  const draw = (now: number) => {
    const t = change ? clamp((now - change.start) / BUILD) : 1;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    const plain = pitch * 0.8;
    let warm = false;
    const pieces: { v: number; img: HTMLImageElement | null; x: number; y: number }[] = [];
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const inside =
        cell.x >= screen.x - 1 &&
        cell.x < screen.x + screen.w - 1 &&
        cell.y >= screen.y - 1 &&
        cell.y < screen.y + screen.h - 1;
      if (inside) {
        // A finished screen covers these squares.
        if (!change) continue;
        const delay = 0.55 * ((cell.x - screen.x) / screen.w) * 0.6 + 0.55 * cell.beat * 0.4;
        const u = clamp((t - delay) / 0.45);
        const leaving = u < 0.5;
        pieces.push({
          img: leaving ? change.from : change.to,
          v: leaving ? 1 - u * 2 : u * 2 - 1,
          x: cell.x,
          y: cell.y,
        });
        continue;
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.cell;
      square(cell.x, cell.y, plain);
      const pulse = still ? 0.75 : 0.6 + 0.4 * Math.sin(now / (900 + 1400 * cell.beat) + cell.beat * 40);
      const heat = Math.max(cell.hot * pulse, cell.warm);
      if (heat > 0.02) {
        ctx.globalAlpha = heat;
        ctx.fillStyle = colors.hot;
        square(cell.x, cell.y, plain);
      }
      if (cell.warm > 0.02) {
        cell.warm *= 0.93;
        warm = true;
      } else cell.warm = 0;
    }
    if (pieces.length) {
      // Pieces at the edge must not spill out of the screen.
      ctx.save();
      ctx.beginPath();
      ctx.rect(screen.x, screen.y, screen.w, screen.h);
      ctx.clip();
      for (const piece of pieces) tile(piece.img, piece.v, piece.x, piece.y);
      ctx.restore();
    }
    if (change && t >= 1) {
      change = null;
      delete frame.dataset.building;
    }
    return warm;
  };

  let busy = false;
  const loop = (now: number) => {
    request = 0;
    // Idle squares only need a few frames a second.
    if (change || busy || now - last > 90) {
      last = now;
      busy = draw(now);
    }
    if (visible && !still) request = requestAnimationFrame(loop);
  };
  const run = () => {
    if (still) draw(0);
    else if (!request) request = requestAnimationFrame(loop);
  };

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || still) return;
    const box = section.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    for (const cell of cells) {
      const far = Math.hypot(cell.x + pitch / 2 - x, cell.y + pitch / 2 - y);
      if (far < pitch * 2.4) cell.warm = Math.max(cell.warm, 0.8 * (1 - far / (pitch * 2.6)));
    }
    busy = true;
  };

  // Sizing a canvas clears it, so it is drawn again in the same step.
  const refresh = () => {
    readColors();
    measure();
    draw(still ? 0 : performance.now());
  };
  const sizes = new ResizeObserver(refresh);
  sizes.observe(section);
  sizes.observe(frame);
  const theme = new MutationObserver(() => {
    readColors();
    if (still) draw(0);
  });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) run();
  });
  seen.observe(section);
  section.addEventListener('pointermove', onPointer);
  refresh();
  run();

  return {
    /** Takes over the frame with the app that was showing, until begin() is called. */
    hold(from: HTMLImageElement | null, to: HTMLImageElement) {
      if (still) return;
      change = { from, to, start: Infinity };
      frame.dataset.building = '';
      draw(performance.now());
    },
    begin() {
      if (!change) return;
      change.start = performance.now();
      run();
    },
    cancel() {
      change = null;
      delete frame.dataset.building;
    },
    stop() {
      cancelAnimationFrame(request);
      sizes.disconnect();
      theme.disconnect();
      seen.disconnect();
      section.removeEventListener('pointermove', onPointer);
      delete frame.dataset.building;
    },
  };
}

export default function PixelStage({ apps, title, children }: { apps: App[]; title: ReactNode; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const still = useSyncExternalStore(subscribeMotion, prefersStill, () => false);
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const grid = useRef<ReturnType<typeof createGrid>>(null);
  const shown = useRef<number | null>(null);
  const app = apps[index];

  useLayoutEffect(() => {
    if (!section.current || !canvas.current || !frame.current) return;
    const made = createGrid(section.current, canvas.current, frame.current, still);
    grid.current = made;
    return () => {
      made?.stop();
      grid.current = null;
      shown.current = null;
    };
  }, [still]);

  // Build the chosen app once its picture has loaded. The hold comes before the browser paints, so the new picture never flashes.
  useLayoutEffect(() => {
    const images = frame.current?.querySelectorAll('img');
    const to = images?.[index];
    if (!images || !to) return;
    const from = shown.current === null ? null : images[shown.current];
    if (from === to) return;
    const box = frame.current;
    grid.current?.hold(from, to);
    shown.current = index;
    if (box) box.dataset.ready = '';
    const begin = () => grid.current?.begin();
    const cancel = () => grid.current?.cancel();
    if (to.complete) {
      if (to.naturalWidth) begin();
      else cancel();
      return;
    }
    to.addEventListener('load', begin);
    to.addEventListener('error', cancel);
    return () => {
      to.removeEventListener('load', begin);
      to.removeEventListener('error', cancel);
    };
  }, [index, still]);

  useEffect(() => {
    if (!playing || held || still) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % apps.length), HOLD + BUILD);
    return () => window.clearTimeout(timer);
  }, [index, playing, held, still, apps.length]);

  const choose = (i: number) => {
    setPlaying(false);
    setIndex(i);
  };

  return (
    <section ref={section} className="relative isolate overflow-hidden pb-14 pt-10 md:pt-14 lg:pb-20">
      <canvas ref={canvas} aria-hidden="true" className="grid-fade absolute inset-0 -z-10 h-full w-full" />
      <div className="wrap">
        <div data-quiet className="w-fit">
          {title}
        </div>
        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[4fr_8fr] lg:gap-14">
          <div data-quiet className="self-start">
            {children}
          </div>
          <div
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            <div ref={frame} className="stage relative aspect-[2.22] overflow-hidden">
              {apps.map((a, i) => (
                <Image
                  key={a.project.slug}
                  src={a.project.shots[a.shot].src}
                  alt={i === index ? `${a.project.title}: ${a.project.shots[a.shot].caption}` : ''}
                  aria-hidden={i !== index}
                  fill
                  preload={i === 0}
                  loading={i === 0 ? undefined : 'eager'}
                  sizes="(min-width: 1024px) 780px, 100vw"
                  className={`object-cover object-top ${i === index ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <Link
                href={`/projects/${app.project.slug}`}
                aria-label={`View project: ${app.project.title}`}
                className="absolute inset-0 focus-visible:-outline-offset-4"
              />
            </div>
            <div data-quiet className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div role="group" aria-label="Apps built for Brookside" className="choices">
                {apps.map((a, i) => (
                  <button
                    key={a.name}
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => choose(i)}
                    className="choice"
                  >
                    {a.name}
                  </button>
                ))}
              </div>
              {!still && (
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="square-button"
                  aria-label={playing ? 'Pause the changing apps' : 'Play the changing apps'}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M7 4.5v15l12-7.5z" />}
                  </svg>
                </button>
              )}
              <p className="w-full font-semibold">{app.result}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

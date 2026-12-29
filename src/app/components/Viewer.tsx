'use client';

import Image from 'next/image';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import type { Shot } from '../data/projects';
import { findOnPage, flightPath } from '../lib/flight';
import { prefersStill } from '../lib/pixels';
import { usePixelSwap } from '../lib/usePixelSwap';

type Props = {
  shots: Shot[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const OPEN = 360;
const CLOSE = 280;
const curve = 'cubic-bezier(0.16, 1, 0.3, 1)';

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * Every picture opens in the same frame, whatever its size or shape. It grows out of the picture on the page and goes
 * back there on close. The native dialog handles focus trapping and focus return.
 */
export default function Viewer({ shots, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const closing = useRef(0);
  const away = useRef<HTMLImageElement | null>(null);
  const press = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const [zoom, setZoom] = useState<{ w: number; h: number } | null>(null);
  // The other pictures load once the first has landed, so they do not slow it down.
  const [landed, setLanded] = useState(false);
  const open = index !== null;
  const shot = index === null ? null : shots[index];

  usePixelSwap(frame, canvas, index, { axis: 'x', time: 560 });

  /** Hides the page's copy while the picture travels, so there are never two. */
  const lift = (img: HTMLImageElement | null) => {
    if (away.current) away.current.style.visibility = '';
    if (img) img.style.visibility = 'hidden';
    away.current = img;
  };

  /** Fades everything but the picture, the dark background included. */
  const fade = (to: 0 | 1, duration: number) => {
    const box = dialog.current;
    if (!box) return;
    const options: KeyframeAnimationOptions = { duration, easing: 'ease-out', fill: to ? 'none' : 'forwards' };
    box.querySelectorAll('[data-chrome]').forEach((el) => el.animate({ opacity: to ? [0, 1] : [1, 0] }, options));
  };

  useLayoutEffect(() => {
    const box = dialog.current;
    if (!box || !open) return;
    const root = document.documentElement;
    // Keeps the page from shifting when its scrollbar goes away.
    root.style.paddingRight = `${window.innerWidth - root.clientWidth}px`;
    root.style.overflow = 'hidden';
    root.dataset.viewing = '';
    const source = shot && findOnPage(shot.src);
    if (!box.open) box.showModal();

    const picture = stage.current;
    if (picture && shot && !prefersStill()) {
      fade(1, 300);
      if (source) {
        // The page's copy fills in until the larger file has loaded.
        picture.style.background = `url(${JSON.stringify(source.currentSrc)}) center / contain no-repeat`;
        box.dataset.flying = '';
        const flight = picture.animate(flightPath(source, picture, shot), { duration: OPEN, easing: curve });
        lift(source);
        const land = () => {
          if (closing.current) return;
          delete box.dataset.flying;
          lift(null);
          setLanded(true);
        };
        flight.finished.then(land, land);
      } else {
        const appear = () => setLanded(true);
        picture.animate({ opacity: [0, 1] }, { duration: 300 }).finished.then(appear, appear);
      }
    }
    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
      delete root.dataset.viewing;
    };
    // Runs when the viewer opens, not when the picture changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const reset = () => setZoom(null);
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, []);

  // Keep the current thumbnail in view.
  useEffect(() => {
    const row = strip.current;
    const thumb = index === null ? null : (row?.children[index] as HTMLElement | undefined);
    if (row && thumb)
      row.scrollTo({
        left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2,
        behavior: prefersStill() ? 'instant' : 'smooth',
      });
  }, [index]);

  const go = (to: number) => {
    if (closing.current || to === index) return;
    if (stage.current) stage.current.style.background = '';
    setZoom(null);
    onChange(to);
  };
  const move = (step: number) => {
    if (index !== null) go((index + step + shots.length) % shots.length);
  };

  // The browser's close event can arrive late, even after the viewer has opened again, so closing never waits for it.
  const finish = () => {
    const box = dialog.current;
    window.clearTimeout(closing.current);
    closing.current = 0;
    lift(null);
    if (box?.open) box.close();
    box?.getAnimations().forEach((a) => a.cancel());
    delete box?.dataset.flying;
    setZoom(null);
    setLanded(false);
    onChange(null);
  };

  const close = () => {
    const box = dialog.current;
    const picture = stage.current;
    if (!box || !picture || !shot || closing.current) return;
    if (prefersStill()) return finish();
    const target = zoom ? undefined : findOnPage(shot.src);
    fade(0, CLOSE);
    if (target) {
      box.dataset.flying = '';
      picture.animate(flightPath(target, picture, shot).reverse(), {
        duration: CLOSE,
        easing: 'cubic-bezier(0.5, 0, 0.1, 1)',
        fill: 'forwards',
      });
      lift(target);
    } else picture.animate({ opacity: [1, 0] }, { duration: CLOSE * 0.7, fill: 'forwards' });
    closing.current = window.setTimeout(finish, CLOSE);
  };

  /** Zooms towards a point in the frame, or its middle. */
  const toggleZoom = (at?: { x: number; y: number }) => {
    const view = scroller.current;
    if (!view || !shot || closing.current || canvas.current?.dataset.on !== undefined) return;
    if (zoom) return setZoom(null);
    const { clientWidth: W, clientHeight: H } = view;
    const times = window.innerWidth < 640 ? 2.5 : 2;
    const fit = Math.min(W / shot.w, H / shot.h) * times;
    point.current = { x: (at?.x ?? W / 2) - W / 2, y: (at?.y ?? H / 2) - H / 2, times };
    setZoom({ w: Math.max(W, shot.w * fit), h: Math.max(H, shot.h * fit) });
  };
  const point = useRef({ x: 0, y: 0, times: 2 });
  const zoomed = useRef<{ x: number; y: number } | null>(null);

  // The picture has its new size here. Scroll to the chosen point, then animate from where the picture was.
  useLayoutEffect(() => {
    const view = scroller.current;
    const picture = stage.current;
    if (!view || !picture) return;
    const { x, y, times } = point.current;
    const { clientWidth: W, clientHeight: H } = view;
    const animate = (dx: number, dy: number, scale: number) => {
      if (!prefersStill())
        picture.animate(
          { transform: [`translate(${dx}px, ${dy}px) scale(${scale})`, 'none'] },
          { duration: 420, easing: curve },
        );
    };
    if (zoom) {
      view.scrollTo({
        left: zoom.w / 2 + x * times - x - W / 2,
        top: zoom.h / 2 + y * times - y - H / 2,
        behavior: 'instant',
      });
      animate(W / 2 + view.scrollLeft - zoom.w / 2, H / 2 + view.scrollTop - zoom.h / 2, 1 / times);
      const track = () =>
        (zoomed.current = { x: zoom.w / 2 - view.scrollLeft - W / 2, y: zoom.h / 2 - view.scrollTop - H / 2 });
      track();
      view.addEventListener('scroll', track);
      return () => view.removeEventListener('scroll', track);
    }
    if (zoomed.current && canvas.current?.dataset.on === undefined) animate(zoomed.current.x, zoomed.current.y, times);
    zoomed.current = null;
  }, [zoom]);

  const onKeyDown = (e: KeyboardEvent) => {
    const x = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const y = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!x && !y) return;
    if (zoom) {
      e.preventDefault();
      scroller.current?.scrollBy({ left: x * 120, top: y * 120, behavior: prefersStill() ? 'instant' : 'smooth' });
    } else if (x && shots.length > 1) move(x);
  };

  /** True for the empty space beside a picture that does not fill the frame. */
  const isBeside = (e: MouseEvent<HTMLDivElement>) => {
    if (zoom || !shot) return false;
    const r = e.currentTarget.getBoundingClientRect();
    const fit = Math.min(r.width / shot.w, r.height / shot.h);
    return (
      Math.abs(e.clientX - r.left - r.width / 2) > (shot.w * fit) / 2 ||
      Math.abs(e.clientY - r.top - r.height / 2) > (shot.h * fit) / 2
    );
  };

  // A mouse drags a zoomed picture. A finger swipes between pictures, or scrolls a zoomed one natively.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const view = e.currentTarget;
    press.current = { x: e.clientX, y: e.clientY, left: view.scrollLeft, top: view.scrollTop, moved: false };
    if (zoom && e.pointerType === 'mouse') view.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.cursor = isBeside(e) ? 'default' : '';
    const p = press.current;
    if (!p || !e.buttons) return;
    if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 5) p.moved = true;
    if (zoom && e.pointerType === 'mouse') {
      e.currentTarget.scrollTo({ left: p.left + p.x - e.clientX, top: p.top + p.y - e.clientY, behavior: 'instant' });
    }
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || zoom || e.pointerType === 'mouse' || shots.length < 2) return;
    const dx = e.clientX - p.x;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - p.y)) move(dx < 0 ? 1 : -1);
  };
  const onPictureClick = (e: MouseEvent<HTMLDivElement>) => {
    if (press.current?.moved) return;
    if (isBeside(e)) return close();
    const r = e.currentTarget.getBoundingClientRect();
    toggleZoom({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  /** The current picture, and the ones a single step away. */
  const isNear = (i: number) => {
    if (index === null || i === index) return true;
    const steps = Math.abs(i - index);
    return landed && Math.min(steps, shots.length - steps) === 1;
  };

  return (
    <dialog
      ref={dialog}
      className="viewer dark"
      aria-label="Image viewer"
      onClose={(e) => index !== null && !e.currentTarget.open && finish()}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={onKeyDown}
    >
      {shot && index !== null && (
        <>
          <div data-chrome className="viewer-veil" />
          <div className="relative flex h-full flex-col gap-3 p-4 sm:gap-4 sm:px-8 sm:py-5">
            <div data-chrome className="flex min-h-[3.25rem] items-center gap-2">
              <p className="min-w-0 flex-1 pr-2 font-semibold leading-snug sm:text-lg" aria-live="polite">
                {shot.caption}
                {shots.length > 1 && (
                  <span className="ml-3 whitespace-nowrap text-base font-normal tabular-nums text-mute">{`${index + 1} of ${shots.length}`}</span>
                )}
              </p>
              <button
                type="button"
                className="square-button"
                aria-label={zoom ? 'Zoom out' : 'Zoom in'}
                onClick={() => toggleZoom()}
              >
                <Icon
                  d={
                    zoom
                      ? 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M20 20l-4.9-4.9M8 10.5h5'
                      : 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M20 20l-4.9-4.9M8 10.5h5M10.5 8v5'
                  }
                />
              </button>
              <button type="button" className="square-button" aria-label="Close" onClick={close}>
                <Icon d="M6 6l12 12M18 6L6 18" />
              </button>
            </div>
            <div className="viewer-space" onClick={(e) => e.target === e.currentTarget && close()}>
              <div ref={frame} className="viewer-frame">
                <div
                  ref={scroller}
                  className={`viewer-scroll ${zoom ? 'cursor-zoom-out overflow-auto' : 'cursor-zoom-in overflow-hidden'}`}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onClick={onPictureClick}
                >
                  <div
                    ref={stage}
                    className="relative h-full w-full"
                    style={zoom ? { width: zoom.w, height: zoom.h } : undefined}
                  >
                    {shots.map((s, i) => (
                      <Image
                        key={s.src}
                        data-picture
                        src={s.src}
                        alt={i === index ? s.caption : ''}
                        aria-hidden={i !== index}
                        fill
                        draggable={false}
                        loading={isNear(i) ? 'eager' : 'lazy'}
                        sizes={
                          zoom && i === index ? '(max-width: 639px) 250vw, 2400px' : '(min-width: 1280px) 1200px, 100vw'
                        }
                        className={`select-none object-contain ${i === index ? '' : 'opacity-0'} ${isNear(i) ? '' : 'hidden'}`}
                      />
                    ))}
                  </div>
                </div>
                <canvas ref={canvas} data-chrome aria-hidden="true" className="pixel-cover" />
              </div>
            </div>
            {shots.length > 1 && (
              <div data-chrome className="viewer-strip flex items-center justify-center gap-3">
                <button type="button" className="square-button" aria-label="Previous picture" onClick={() => move(-1)}>
                  <Icon d="M15 5l-7 7 7 7" />
                </button>
                <div ref={strip} className="relative flex min-w-0 gap-2 overflow-x-auto p-1.5 [scrollbar-width:none]">
                  {shots.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Show ${s.caption}`}
                      aria-current={i === index || undefined}
                      onClick={() => go(i)}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden bg-panel outline outline-2 transition-[opacity,outline-color] focus-visible:outline-white ${
                        i === index ? 'outline-crimson' : 'opacity-60 outline-transparent hover:opacity-100'
                      }`}
                    >
                      <Image src={s.src} alt="" fill sizes="64px" className="object-cover object-top" />
                    </button>
                  ))}
                </div>
                <button type="button" className="square-button" aria-label="Next picture" onClick={() => move(1)}>
                  <Icon d="M9 5l7 7-7 7" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}

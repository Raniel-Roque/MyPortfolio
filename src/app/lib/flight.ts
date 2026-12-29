import type { Shot } from '../data/projects';

/** The picture on the page that shows this shot now, if it is on screen. */
export function findOnPage(src: string) {
  return Array.from(document.querySelectorAll<HTMLImageElement>('img[data-shot]')).find((img) => {
    if (img.dataset.shot !== src || !img.offsetParent || img.getAttribute('aria-hidden') === 'true') return false;
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  });
}

/**
 * Two keyframes: the viewer's picture exactly over the same picture on the page, and at rest in the viewer.
 * A picture the page crops is also clipped. The others only move and scale, which the graphics card does by itself.
 */
export function flightPath(img: HTMLImageElement, stage: HTMLElement, shot: Shot): [Keyframe, Keyframe] {
  const r = img.getBoundingClientRect();
  const style = getComputedStyle(img);
  const padX = parseFloat(style.paddingLeft);
  const view = { x: r.left + padX, y: r.top, w: r.width - padX * 2, h: r.height };
  const cover = style.objectFit === 'cover';
  const size = (cover ? Math.max : Math.min)(view.w / shot.w, view.h / shot.h);
  const x = view.x + (view.w - shot.w * size) / 2;
  const y = cover ? view.y : view.y + (view.h - shot.h * size) / 2;

  const s = stage.getBoundingClientRect();
  const fit = Math.min(s.width / shot.w, s.height / shot.h);
  const left = (s.width - shot.w * fit) / 2;
  const top = (s.height - shot.h * fit) / 2;
  const scale = size / fit;
  const page: Keyframe = {
    transformOrigin: '0 0',
    transform: `translate(${x - s.left - left * scale}px, ${y - s.top - top * scale}px) scale(${scale})`,
  };
  const rest: Keyframe = { transformOrigin: '0 0', transform: 'none' };

  // Cropped edges, measured in the stage's own pixels.
  const cropX = Math.max(0, view.x - x) / scale;
  const cropBottom = Math.max(0, y + shot.h * size - (view.y + view.h)) / scale;
  if (cropX > 1 || cropBottom > 1) {
    page.clipPath = `inset(${top}px ${left + cropX}px ${top + cropBottom}px ${left + cropX}px)`;
    rest.clipPath = `inset(${top}px ${left}px)`;
  }
  return [page, rest];
}

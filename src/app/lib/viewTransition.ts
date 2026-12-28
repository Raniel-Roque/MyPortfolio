import { flushSync } from 'react-dom';

let latest: ViewTransition | null = null;

/** Runs a DOM update inside a view transition, or plainly where motion is reduced or unsupported. */
export function withViewTransition(kind: 'theme' | 'filter', update: () => void) {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !document.startViewTransition) {
    update();
    return;
  }
  root.dataset.transition = kind;
  const transition = document.startViewTransition(() => flushSync(update));
  latest = transition;
  const clear = () => {
    // A quick second click replaces this transition. Leave its marker alone.
    if (latest === transition) delete root.dataset.transition;
  };
  // Rejects when a newer transition skips this one, which is expected.
  transition.ready.catch(() => {});
  transition.finished.then(clear, clear);
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersStill } from '../lib/pixels';
import PixelIcon, { type PixelIconName } from './PixelIcon';

// Kept until the page reloads, so a heading does not type again after a visit to a project.
const played = new Set<string>();

const PACE = 32; // Longest time per letter, in ms.
const LIMIT = 880; // Longest time for a whole heading.
const REST = 530; // How long the cursor stays after the last letter.

type Props = { text: string; as?: 'h1' | 'h2'; icon?: PixelIconName; className?: string };

/**
 * A heading that types itself the first time it is seen, then stays as plain text.
 * The untyped part keeps its space, so nothing around it moves.
 */
export default function Typed({ text, as: Tag = 'h2', icon, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [count, setCount] = useState<number | 'waiting' | 'done'>(() => (played.has(text) ? 'done' : 'waiting'));

  useEffect(() => {
    const heading = ref.current;
    if (!heading || played.has(text) || prefersStill()) return;
    let timer = 0;
    const type = () => {
      played.add(text);
      const pace = Math.min(PACE, LIMIT / text.length);
      const start = performance.now();
      const step = () => {
        const typed = Math.min(text.length, Math.floor((performance.now() - start) / pace));
        setCount(typed);
        timer = typed < text.length ? window.setTimeout(step, pace) : window.setTimeout(() => setCount('done'), REST);
      };
      step();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        type();
      },
      { rootMargin: '-64px 0px -12% 0px' },
    );
    // A heading already on screen, such as the name at the top, starts right away.
    const box = heading.getBoundingClientRect();
    if (box.bottom > 64 && box.top < window.innerHeight * 0.88) timer = window.setTimeout(type);
    else observer.observe(heading);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [text]);

  return (
    <Tag ref={ref} className={className} aria-label={count === 'done' ? undefined : text}>
      {icon && (
        <PixelIcon
          name={icon}
          className={count === 'waiting' ? 'typed-wait' : typeof count === 'number' ? 'arriving' : ''}
        />
      )}
      {count === 'done' && text}
      {count === 'waiting' && <span className="typed-wait">{text}</span>}
      {typeof count === 'number' && (
        <>
          <span className={`typed ${count === text.length ? 'typed-end' : ''}`}>{text.slice(0, count)}</span>
          <span className="invisible">{text.slice(count)}</span>
        </>
      )}
    </Tag>
  );
}

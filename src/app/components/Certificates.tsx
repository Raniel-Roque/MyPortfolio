'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { certificates } from '../data/certificates';
import { usePixelSwap } from '../lib/usePixelSwap';
import ExpandMark from './ExpandMark';
import Viewer from './Viewer';

export default function Certificates() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const frame = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  usePixelSwap(frame, canvas, selected, { axis: 'y', paper: true, time: 900 });
  const cert = certificates[selected];
  const shots = certificates.map((c) => ({ src: c.src, w: c.w, h: c.h, caption: c.title }));

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <button
        ref={frame}
        type="button"
        onClick={() => setOpen(selected)}
        className="shot relative aspect-[1.46] cursor-zoom-in self-start transition-shadow hover:ring-2 hover:ring-accent"
        aria-label={`Enlarge certificate: ${cert.title}`}
      >
        {certificates.map((c, i) => (
          <Image
            key={c.src}
            data-picture
            data-shot={c.src}
            src={c.src}
            alt={i === selected ? `Certificate for ${c.title}` : ''}
            aria-hidden={i !== selected}
            fill
            sizes="(min-width: 1024px) 580px, 100vw"
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority="low"
            className={`bg-white object-contain ${i === selected ? '' : 'opacity-0'}`}
          />
        ))}
        <canvas ref={canvas} aria-hidden="true" className="pixel-cover" />
        <ExpandMark place="right-3 top-3" />
      </button>
      <ul className="-my-1">
        {certificates.map((c, i) => (
          <li key={c.src}>
            <button
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`flex min-h-12 w-full rounded-control items-baseline justify-between gap-6 px-4 py-3 text-left ${
                i === selected ? 'row-on' : 'text-mute transition-colors hover:text-ink'
              }`}
            >
              <span className="font-medium">{c.title}</span>
              <span className="shrink-0 text-sm tabular-nums">{c.date}</span>
            </button>
          </li>
        ))}
      </ul>
      <Viewer
        shots={shots}
        index={open}
        onChange={(i) => {
          setOpen(i);
          if (i !== null) setSelected(i);
        }}
      />
    </div>
  );
}

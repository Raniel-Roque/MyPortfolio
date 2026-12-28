'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Shot } from '../data/projects';
import Viewer from './Viewer';

/** Each row shares one height: a shot's width grows with its aspect ratio, so nothing is cropped. */
export default function Gallery({ shots, rows }: { shots: Shot[]; rows: number[][] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="space-y-8 md:space-y-10">
        {rows.map((row, r) => (
          <div key={r} className="flex flex-wrap gap-x-4 gap-y-8 md:flex-nowrap md:gap-x-6">
            {row.map((i) => {
              const shot = shots[i];
              const ratio = shot.w / shot.h;
              return (
                <figure
                  key={shot.src}
                  data-reveal
                  className={`min-w-0 md:w-auto md:basis-0 ${ratio < 0.6 ? 'w-[calc(50%-0.5rem)] max-w-[calc(50%-0.5rem)] md:max-w-none' : 'w-full'}`}
                  style={{ flexGrow: ratio }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="shot block w-full cursor-zoom-in transition-shadow hover:ring-2 hover:ring-accent"
                    aria-label={`Enlarge: ${shot.caption}`}
                  >
                    <Image
                      data-shot={shot.src}
                      src={shot.src}
                      alt={shot.caption}
                      width={shot.w}
                      height={shot.h}
                      sizes={row.length === 1 ? '(min-width: 1240px) 1180px, 100vw' : '(min-width: 768px) 60vw, 100vw'}
                      loading={r === 0 ? 'eager' : 'lazy'}
                      className="h-auto w-full"
                    />
                  </button>
                  <figcaption className="mt-3 text-mute">{shot.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
      <Viewer shots={shots} index={open} onChange={setOpen} />
    </>
  );
}

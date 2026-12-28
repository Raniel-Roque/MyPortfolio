'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { Shot } from '../data/projects';

type Props = {
  shots: Shot[];
  index: number | null;
  onChange: (index: number | null) => void;
};

/** Full-size image viewer. The native dialog handles Escape, focus trapping and focus return. */
export default function Viewer({ shots, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const shot = index === null ? null : shots[index];
  const move = (step: number) => {
    if (index !== null) onChange((index + step + shots.length) % shots.length);
  };

  const control =
    'flex min-h-11 items-center rounded-full px-4 font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-white';

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label="Image viewer"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}
    >
      {shot && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-3 py-3 sm:px-6">
            <p className="px-1" aria-live="polite">{shot.caption}</p>
            <button type="button" className={control} onClick={() => onChange(null)}>
              Close
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-4" onClick={() => onChange(null)}>
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.caption}
              width={shot.w}
              height={shot.h}
              sizes="100vw"
              className="swap max-h-full w-auto object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          {shots.length > 1 && (
            <div className="flex items-center justify-center gap-2 py-3">
              <button type="button" className={control} onClick={() => move(-1)}>
                Previous
              </button>
              <button type="button" className={control} onClick={() => move(1)}>
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

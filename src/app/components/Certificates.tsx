'use client';

import Image from 'next/image';
import { useState } from 'react';
import { certificates } from '../data/certificates';
import Viewer from './Viewer';

export default function Certificates() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const cert = certificates[selected];
  const shots = certificates.map((c) => ({ src: c.src, w: c.w, h: c.h, caption: c.title }));

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <button
        type="button"
        onClick={() => setOpen(selected)}
        className="shot aspect-[3/2] cursor-zoom-in self-start transition-shadow hover:ring-2 hover:ring-accent"
        aria-label={`Enlarge certificate: ${cert.title}`}
      >
        <Image
          key={cert.src}
          src={cert.src}
          alt={`Certificate for ${cert.title}`}
          width={cert.w}
          height={cert.h}
          sizes="(min-width: 1024px) 580px, 100vw"
          className="swap h-full w-full bg-white object-contain"
        />
      </button>
      <ul className="-my-1">
        {certificates.map((c, i) => (
          <li key={c.src}>
            <button
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`flex min-h-12 w-full items-baseline justify-between gap-6 rounded-lg px-4 py-3 text-left transition-colors ${
                i === selected ? 'bg-panel text-ink' : 'text-mute hover:text-ink'
              }`}
            >
              <span className="font-medium">{c.title}</span>
              <span className="shrink-0 text-sm">{c.date}</span>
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

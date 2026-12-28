'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

type Card = { title: string; note: string; href?: string; src: string; alt: string; fit: string };

const cards: Card[] = [
  {
    title: 'Raniel Roque',
    note: 'Tarlac, Philippines',
    src: '/assets/images/MyPhoto.jpg',
    alt: 'Raniel Roque in a barong and graduation sash',
    // Zoomed so the crop sits inside the studio's printed border.
    fit: 'object-cover object-top scale-[1.34] origin-[50%_19%]',
  },
  {
    title: 'DDSS',
    note: "A guard's view on a phone",
    href: '/projects/ddss',
    src: '/assets/images/ddss/Mobile.png',
    alt: 'Digital Disinfection Slip System: incoming trips on a phone',
    fit: 'object-cover object-top',
  },
  {
    title: 'Last Slice',
    note: 'A scene from the game',
    href: '/projects/last-slice',
    src: '/assets/images/last-slice/Preview3.png',
    alt: 'Last Slice: a hand-drawn character in a red cap, thinking',
    fit: 'object-cover',
  },
  {
    title: 'IntelliFire',
    note: 'The miniature building',
    href: '/projects/intellifire',
    src: '/assets/images/intellifire/Miniature.jpg',
    alt: 'IntelliFire: miniature building with toy figures',
    fit: 'object-cover',
  },
];

const count = cards.length;

function placeOf(i: number, index: number) {
  const at = (i - index + count) % count;
  if (at === 0) return 'front';
  if (at === 1) return 'second';
  if (at === count - 1) return 'third';
  return 'waiting';
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export default function Deck() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const card = cards[index];
  const move = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <div role="group" aria-label="Portrait and work" className="mx-auto w-full max-w-[21rem] sm:max-w-[24rem]">
      <div
        className="relative mx-auto aspect-[4/5] w-[84%] cursor-pointer touch-pan-y select-none sm:w-full"
        onPointerDown={(e) => {
          start.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const distance = e.clientX - start.current;
          start.current = null;
          // A tap or a swipe left shows the next card. A swipe right goes back.
          move(distance > 40 ? -1 : 1);
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        {cards.map((c, i) => (
          <div key={c.title} className="deck-card" data-at={placeOf(i, index)} aria-hidden={i !== index}>
            <Image
              src={c.src}
              alt={i === index ? c.alt : ''}
              fill
              preload={i === 0}
              draggable={false}
              sizes="(min-width: 640px) 520px, 420px"
              className={c.fit}
            />
          </div>
        ))}
      </div>
      <div className="mt-9 flex items-center justify-between gap-3">
        <button type="button" onClick={() => move(-1)} className="round-button shrink-0" aria-label="Previous card">
          <Chevron flip />
        </button>
        <div className="min-w-0 text-center" aria-live="polite">
          {card.href ? (
            <Link href={card.href} className="text-link">
              {card.title}
            </Link>
          ) : (
            <p className="font-semibold">{card.title}</p>
          )}
          <p className="mt-0.5 text-mute">{card.note}</p>
        </div>
        <button type="button" onClick={() => move(1)} className="round-button shrink-0" aria-label="Next card">
          <Chevron />
        </button>
      </div>
    </div>
  );
}

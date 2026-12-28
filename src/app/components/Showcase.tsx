'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/projects';
import Viewer from './Viewer';

type Item = { project: Project; screens: { shot: number; label: string }[] };

function Screens({
  items,
  current,
  chosen,
  onChoose,
  onOpen,
}: {
  items: Item[];
  current: Item;
  chosen: Record<string, number>;
  onChoose: (screen: number) => void;
  onOpen: () => void;
}) {
  const active = chosen[current.project.slug] ?? 0;
  const shot = current.project.shots[current.screens[active].shot];

  return (
    <div>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge: ${current.project.title}, ${shot.caption}`}
        className="shot relative block aspect-[2.07] w-full cursor-zoom-in shadow-[0_30px_70px_-30px_rgb(5_8_20/0.7)]"
      >
        {items.flatMap(({ project, screens }) =>
          screens.map((screen, i) => {
            const on = project === current.project && i === active;
            const s = project.shots[screen.shot];
            return (
              <Image
                key={s.src}
                src={s.src}
                alt={on ? `${project.title}: ${s.caption}` : ''}
                aria-hidden={!on}
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className={`screen object-contain ${on ? 'screen-on' : ''}`}
              />
            );
          }),
        )}
      </button>
      <div role="group" aria-label={`Screens in ${current.project.title}`} className="choices mt-5">
        {current.screens.map((screen, i) => (
          <button key={screen.label} type="button" aria-pressed={i === active} onClick={() => onChoose(i)} className="choice">
            {screen.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** On wide screens the app's screen stays in place while the text scrolls past and picks the app. */
export default function Showcase({ items }: { items: Item[] }) {
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [open, setOpen] = useState<{ item: Item; index: number } | null>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setAt(steps.indexOf(entry.target));
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const choose = (item: Item, screen: number) => setChosen((c) => ({ ...c, [item.project.slug]: screen }));
  const enlarge = (item: Item) => setOpen({ item, index: chosen[item.project.slug] ?? 0 });

  return (
    <div className="lg:grid lg:grid-cols-[4fr_8fr] lg:gap-14">
      <div ref={list} className="space-y-20 lg:space-y-0">
        {items.map((item, i) => (
          <article
            key={item.project.slug}
            className={`transition-opacity duration-500 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center ${i === at ? '' : 'lg:opacity-60'}`}
          >
            <h3 className="text-2xl leading-tight md:text-3xl">{item.project.title}</h3>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">{item.project.short}</p>
            <Link
              href={`/projects/${item.project.slug}`}
              aria-label={`View project: ${item.project.title}`}
              className="text-link mt-4 inline-flex min-h-11 items-center self-start"
            >
              View project
            </Link>
            <div className="mt-6 lg:hidden">
              <Screens items={[item]} current={item} chosen={chosen} onChoose={(s) => choose(item, s)} onOpen={() => enlarge(item)} />
            </div>
          </article>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[max(6.5rem,calc(50vh-15rem))] pb-10">
          <Screens items={items} current={items[at]} chosen={chosen} onChoose={(s) => choose(items[at], s)} onOpen={() => enlarge(items[at])} />
        </div>
      </div>
      <Viewer
        shots={open ? open.item.screens.map((s) => open.item.project.shots[s.shot]) : []}
        index={open ? open.index : null}
        onChange={(index) => {
          if (index === null || !open) return setOpen(null);
          setOpen({ item: open.item, index });
          choose(open.item, index);
        }}
      />
    </div>
  );
}

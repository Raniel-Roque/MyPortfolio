'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Project, Shot } from '../data/projects';
import ExpandMark from './ExpandMark';
import Icon from './Icon';
import PixelBits from './PixelBits';
import Viewer from './Viewer';

type Item = { project: Project; name: string; result: string; screens: { shot: number; label: string }[] };

/** The frame shows the top part of a shot. A phone shot keeps space at its sides. Enlarging shows all of it. */
function fit({ w, h }: Shot) {
  if (w / h < 0.6) return 'object-cover object-top px-[25%]';
  return 'object-cover object-top';
}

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
        className="shot relative block aspect-[2.22] w-full cursor-zoom-in"
      >
        {items.flatMap(({ project, screens }) =>
          screens.map((screen, i) => {
            const on = project === current.project && i === active;
            const s = project.shots[screen.shot];
            return (
              <Image
                key={s.src}
                data-shot={s.src}
                src={s.src}
                alt={on ? `${project.title}: ${s.caption}` : ''}
                aria-hidden={!on}
                fill
                // The opening already loads each app's first screen, at this same size, so showing it at once costs nothing.
                loading={i === 0 ? 'eager' : 'lazy'}
                sizes="(min-width: 1024px) 780px, 100vw"
                className={`screen ${fit(s)} ${on ? 'screen-on' : ''}`}
              />
            );
          }),
        )}
        <ExpandMark />
      </button>
      <div role="group" aria-label={`Screens in ${current.project.title}`} className="choices mt-5">
        {current.screens.map((screen, i) => (
          <button
            key={screen.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => onChoose(i)}
            className="choice"
          >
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
  const goTo = (i: number) => list.current?.children[i]?.scrollIntoView({ block: 'center' });
  const enlarge = (item: Item) => setOpen({ item, index: chosen[item.project.slug] ?? 0 });

  return (
    <div className="lg:grid lg:grid-cols-[4fr_8fr] lg:gap-14">
      <div ref={list} className="space-y-20 lg:space-y-0">
        {items.map((item, i) => (
          <article key={item.project.slug} className="lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center">
            {/* Only the text dims. Fading the glass button too would switch its blur off. */}
            <div className={`transition-opacity duration-500 ${i === at ? '' : 'lg:opacity-75'}`}>
              <h3 className="type-item">{item.project.title}</h3>
              <p className="mt-2 text-mute">{item.project.date}</p>
              <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">{item.project.short}</p>
              <p className="mt-3 max-w-[44ch] text-lg font-semibold leading-relaxed">{item.result}</p>
            </div>
            <div className="group relative isolate mt-7 w-fit">
              <PixelBits className="transition-transform duration-300 group-hover:-translate-x-6" />
              <Link
                href={`/projects/${item.project.slug}`}
                aria-label={`View project: ${item.project.title}`}
                className="button button-glass"
              >
                View project
                <Icon name="right" className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-9 lg:hidden">
              <Screens
                items={[item]}
                current={item}
                chosen={chosen}
                onChoose={(s) => choose(item, s)}
                onOpen={() => enlarge(item)}
              />
            </div>
          </article>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[max(6.5rem,calc(50vh-17rem))] pb-10">
          <div className="relative isolate mb-5 w-fit">
            <PixelBits />
            <div role="group" aria-label="Choose an app" className="button-glass flex rounded-bar p-[3px]">
              {items.map((item, i) => (
                <button
                  key={item.project.slug}
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => goTo(i)}
                  className={`min-h-11 rounded-control px-4 font-semibold transition-colors ${i === at ? 'bg-crimson text-white' : 'text-ink hover:text-accent'}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <Screens
            items={items}
            current={items[at]}
            chosen={chosen}
            onChoose={(s) => choose(items[at], s)}
            onOpen={() => enlarge(items[at])}
          />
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

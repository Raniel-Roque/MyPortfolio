'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import GlassCard from './GlassCard';
import Icon from './Icon';

const usedIn = (skill: string) => projects.filter((p) => p.tech.includes(skill));
const isUsed = (skill: string) => usedIn(skill).length > 0;

function Results({ skill }: { skill: string }) {
  return (
    <GlassCard className="p-5 sm:p-7">
      <h3 className="type-label">Built with {skill}</h3>
      <ul key={skill} className="mt-4 space-y-1">
        {usedIn(skill).map((project, i) => {
          const cover = project.shots[project.cover];
          return (
            <li key={project.slug} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
              <Link
                href={`/projects/${project.slug}`}
                className="group -mx-2 flex items-center gap-4 rounded-control p-2 font-medium transition-colors hover:bg-line/50 hover:text-accent"
              >
                <Image
                  src={cover.src}
                  alt=""
                  width={cover.w}
                  height={cover.h}
                  sizes="96px"
                  className={`h-14 w-24 shrink-0 ${project.coverFit === 'contain' ? 'bg-[#4b4673] object-contain' : 'object-cover object-left-top'}`}
                />
                <span className="min-w-0 break-words">{project.title}</span>
                <Icon
                  name="right"
                  className="ml-auto h-[18px] w-[18px] transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </GlassCard>
  );
}

export default function SkillExplorer() {
  const [skill, setSkill] = useState('Laravel');
  const pressed = useRef<{ button: HTMLElement; top: number } | null>(null);

  // On phones the results open inside the list. Keep the pressed skill where it was when the old results close above it.
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { button, top } = pressed.current;
    pressed.current = null;
    const shift = button.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
  }, [skill]);

  const choose = (item: string, button: HTMLElement) => {
    if (item === skill) return;
    pressed.current = { button, top: button.getBoundingClientRect().top };
    setSkill(item);
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
      <p className="sr-only" aria-live="polite">
        {skill}:{' '}
        {usedIn(skill)
          .map((p) => p.title)
          .join(', ')}
      </p>
      <dl className="min-w-0 space-y-8">
        {skills.map(({ name, items }) => (
          <div key={name}>
            <dt className="font-semibold text-mute">{name}</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-5 text-lg">
              {items.filter(isUsed).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === skill}
                  onClick={(e) => choose(item, e.currentTarget)}
                  className={`skill min-h-11 min-w-11 text-left font-semibold ${item === skill ? 'text-accent' : 'text-ink hover:text-accent'}`}
                >
                  {item}
                </button>
              ))}
            </dd>
            {items.some((item) => !isUsed(item)) && (
              <dd className="mt-1 leading-relaxed text-mute">
                Also: {items.filter((item) => !isUsed(item)).join(', ')}
              </dd>
            )}
            {items.includes(skill) && (
              <dd className="mb-10 mt-8 lg:hidden">
                <Results skill={skill} />
              </dd>
            )}
          </div>
        ))}
      </dl>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <Results skill={skill} />
        </div>
      </div>
    </div>
  );
}

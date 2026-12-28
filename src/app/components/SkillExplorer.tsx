'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { projects } from '../data/projects';
import { skills } from '../data/skills';

const usedIn = (skill: string) => projects.filter((p) => p.tech.includes(skill));

function Results({ skill }: { skill: string }) {
  return (
    <div className="card p-5 sm:p-7">
      <h3 className="text-xl">Built with {skill}</h3>
      <ul key={skill} className="mt-4 space-y-1">
        {usedIn(skill).map((project, i) => {
          const cover = project.shots[project.cover];
          return (
            <li key={project.slug} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
              <Link
                href={`/projects/${project.slug}`}
                className="-mx-2 flex items-center gap-4 rounded-xl p-2 font-medium transition-colors hover:bg-line/50 hover:text-accent"
              >
                <Image
                  src={cover.src}
                  alt=""
                  width={cover.w}
                  height={cover.h}
                  sizes="96px"
                  className={`h-14 w-24 shrink-0 rounded-lg ${project.coverFit === 'contain' ? 'bg-[#4b4673] object-contain' : 'object-cover object-left-top'}`}
                />
                <span className="min-w-0 break-words">{project.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function SkillExplorer() {
  const [skill, setSkill] = useState('Laravel');

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
      <p className="sr-only" aria-live="polite">
        {skill}: {usedIn(skill).map((p) => p.title).join(', ')}
      </p>
      <dl className="min-w-0 space-y-8">
        {skills.map(({ name, items }) => (
          <div key={name}>
            <dt className="font-semibold text-mute">{name}</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-5 text-lg">
              {items.map((item) =>
                usedIn(item).length > 0 ? (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={item === skill}
                    onClick={() => setSkill(item)}
                    className={`skill min-h-11 font-semibold ${item === skill ? 'text-accent' : 'text-ink hover:text-accent'}`}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={item} className="flex min-h-11 items-center">
                    {item}
                  </span>
                ),
              )}
            </dd>
            {items.includes(skill) && (
              <dd className="mt-3 lg:hidden">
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

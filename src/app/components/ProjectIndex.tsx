'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '../data/projects';
import Icon from './Icon';

const fit = (project: Project) => (project.coverFit === 'contain' ? 'bg-[#4b4673] object-contain' : 'object-cover');

/** Large names on the left. The picture follows the pointer or keyboard. On phones each name has its own picture. */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [at, setAt] = useState(0);
  const current = projects[at];

  return (
    <div className="lg:grid lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-14">
      <ul className="space-y-12 lg:space-y-0">
        {projects.map((project, i) => {
          const cover = project.shots[project.cover];
          return (
            <li
              key={project.slug}
              className="group relative lg:border-t lg:border-line lg:last:border-b"
              onPointerEnter={() => setAt(i)}
            >
              <div className="shot mb-5 aspect-[3/2] lg:hidden">
                <Image
                  src={cover.src}
                  alt={`${project.title}: ${cover.caption}`}
                  width={cover.w}
                  height={cover.h}
                  sizes="100vw"
                  className={`h-full w-full ${fit(project)}`}
                />
              </div>
              <Link
                href={`/projects/${project.slug}`}
                onFocus={() => setAt(i)}
                className={`type-page flex items-center justify-between gap-5 transition-colors after:absolute after:inset-0 lg:py-7 ${
                  i === at ? 'lg:text-accent' : 'lg:text-mute'
                }`}
              >
                {project.title}
                <Icon
                  name="right"
                  className={`h-[0.65em] w-[0.65em] transition-[transform,opacity] duration-300 ${i === at ? '' : 'lg:-translate-x-3 lg:opacity-0'}`}
                />
              </Link>
              <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-mute lg:hidden">{project.short}</p>
              <p className="mt-3 text-mute lg:hidden">
                {project.client}, {project.date}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="hidden lg:block" aria-hidden="true">
        <div className="shot relative aspect-[3/2]">
          {projects.map((project, i) => (
            <Image
              key={project.slug}
              src={project.shots[project.cover].src}
              alt=""
              fill
              sizes="(min-width: 1024px) 520px, 1px"
              // The first picture can be what a reader lands on, so it does not wait for scrolling.
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority="low"
              className={`screen ${fit(project)} ${i === at ? 'screen-on' : ''}`}
            />
          ))}
        </div>
        <div key={current.slug} className="swap mt-5 min-h-[7.5rem]">
          <p className="text-lg leading-relaxed">{current.short}</p>
          <p className="mt-2 text-mute">
            {current.client}, {current.date}
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { projects, type Kind } from '../data/projects';
import { withViewTransition } from '../lib/viewTransition';

const filters: { value: Kind | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web apps' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'hardware', label: 'Hardware' },
  { value: 'game', label: 'Games' },
];

// The choice lives in the address, so Back from a project returns to the same list.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

function readFilter() {
  const type = new URLSearchParams(window.location.search).get('type');
  return filters.find((f) => f.value === type)?.value ?? 'all';
}

export default function ProjectList() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => 'all' as const);
  const shown = projects.filter((p) => filter === 'all' || p.kinds.includes(filter));

  const choose = (value: Kind | 'all') => {
    withViewTransition('filter', () => {
      window.history.replaceState(null, '', value === 'all' ? '/work' : `/work?type=${value}`);
      listeners.forEach((listener) => listener());
    });
  };

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="choices mt-8">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={f.value === filter}
            onClick={() => choose(f.value)}
            className="choice sm:px-5"
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="mt-5 text-mute" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>
      <ul className="mt-8 space-y-14 md:space-y-20">
        {shown.map((project, i) => {
          const cover = project.shots[project.cover];
          return (
            <li
              key={project.slug}
              className="group relative grid gap-6 md:grid-cols-2 md:items-center md:gap-14"
              style={{ viewTransitionName: `project-${project.slug}` }}
            >
              <div className="shot aspect-video">
                <Image
                  src={cover.src}
                  alt={`${project.title}: ${cover.caption}`}
                  width={cover.w}
                  height={cover.h}
                  sizes="(min-width: 768px) 590px, 100vw"
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className={`zoom h-full w-full ${project.coverFit === 'contain' ? 'bg-[#4b4673] object-contain' : 'object-cover object-left-top'}`}
                />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl">
                  <Link href={`/projects/${project.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-accent">
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[48ch] text-lg leading-relaxed text-mute">{project.short}</p>
                <p className="mt-4 text-mute">
                  {project.client}, {project.date}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

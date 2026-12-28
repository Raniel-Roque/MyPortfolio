'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { RESUME } from '../data/site';
import { withViewTransition } from '../lib/viewTransition';

const links = [
  { id: 'projects', href: '/#projects', label: 'Projects' },
  { id: 'experience', href: '/#experience', label: 'Experience' },
  { id: 'skills', href: '/#skills', label: 'Skills' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

function toggleTheme() {
  const root = document.documentElement;
  withViewTransition('theme', () => {
    const dark = root.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  });
}

export default function Navigation() {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);
  const home = pathname === '/';

  // On the home page the menu follows the part being read.
  useEffect(() => {
    if (!home) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setSection(links.find((link) => visible.has(link.id))?.id ?? null);
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const link of links) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [home]);

  const current = home ? section : 'projects';

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-page">
        <div className="wrap flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex min-h-11 items-center gap-2 text-lg font-bold tracking-[-0.03em]">
            Raniel Roque
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-crimson" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
          <a href={RESUME} download className="flex min-h-11 items-center px-2 font-medium transition-colors hover:text-accent">
            Resume
          </a>
          <button type="button" onClick={toggleTheme} className="square-button" aria-label="Switch between light and dark theme">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden h-5 w-5 dark:block" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 dark:hidden" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
            </svg>
          </button>
          </div>
        </div>
      </header>
      {/* Bottom of the screen on phones, centered in the header from md up. */}
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 md:bottom-auto md:top-[1.125rem]">
        <div className="pointer-events-auto flex max-w-full overflow-x-auto border border-line bg-panel p-1 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] [scrollbar-width:none] md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              aria-current={current === link.id ? (home ? 'location' : 'true') : undefined}
              className="menu-link text-[0.9375rem] max-[359px]:px-2 max-[359px]:text-sm sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}

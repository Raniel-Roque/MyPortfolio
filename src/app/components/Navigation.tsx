'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { withViewTransition } from '../lib/viewTransition';

const links = [
  { id: 'projects', href: '/work', label: 'Projects' },
  { id: 'experience', href: '/#experience', label: 'Experience' },
  { id: 'skills', href: '/#skills', label: 'Skills' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

/** The new theme opens as a circle from the button. */
function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const box = e.currentTarget.getBoundingClientRect();
  root.style.setProperty('--from-x', `${box.x + box.width / 2}px`);
  root.style.setProperty('--from-y', `${box.y + box.height / 2}px`);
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
      <header className="fixed inset-x-0 top-0 z-50 bg-page/90 backdrop-blur-md sm:bg-transparent sm:bg-gradient-to-b sm:from-page sm:via-page/85 sm:to-transparent sm:pb-5 sm:backdrop-blur-none">
        <div className="wrap flex h-16 items-center justify-between sm:h-20">
          <Link href="/" className="flex min-h-11 items-center text-lg font-semibold">
            Raniel Roque
          </Link>
          <button type="button" onClick={toggleTheme} className="round-button" aria-label="Switch between light and dark theme">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden h-5 w-5 dark:block" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 dark:hidden" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
            </svg>
          </button>
        </div>
      </header>
      {/* Bottom of the screen on phones, centered in the header from sm up. */}
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 sm:bottom-auto sm:top-3.5">
        <div className="pointer-events-auto flex max-w-full overflow-x-auto rounded-full border border-line bg-panel p-1 shadow-[0_12px_30px_-12px_rgb(5_8_20/0.5)] [scrollbar-width:none]">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              aria-current={current === link.id ? (home ? 'location' : 'page') : undefined}
              className="choice flex items-center px-3 text-[0.9375rem] sm:px-4 sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
